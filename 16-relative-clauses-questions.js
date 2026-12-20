const RC_QUESTION_BANK = [
  {
    "level": "A1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsanları Tanımlama (Defining - who / that)",
    "tr": "Trende ağır bavuluma yardım eden genç yolcu çok cana yakındı.",
    "ua": "Молоди́й пасажи́р, яки́й допомі́г мені́ з важко́ю валі́зою в по́тязі, був ду́же приві́тним.",
    "uaPron": "moloDIY pasaJIR yaKIY dopoMİH meNİ z vajKOyu vaLİzoyu v POtyazi buv DUje prıVİTnım",
    "correctIndex": 0,
    "options": [
      {
        "en": "The young passenger who helped me with my heavy suitcase on the train was very friendly.",
        "pron": "dı yang PEsıncır huu helpt mii vid may HEvi SUUTkeys on dı treyn vaz VEri FRENDli",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "The young passenger which helped me with my heavy suitcase on the train was very friendly.",
        "pron": "dı yang PEsıncır viç helpt mii vid may HEvi SUUTkeys on dı treyn vaz VEri FRENDli",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsanları tanımlarken 'which' kullanılmaz; kişiler için 'who' veya 'that' kullanılmalıdır."
      },
      {
        "en": "The young passenger who he helped me with my heavy suitcase on the train was very friendly.",
        "pron": "dı yang PEsıncır huu hii helpt mii vid may HEvi SUUTkeys on dı treyn vaz VEri FRENDli",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'who' zaten yolcunun yerini tuttuğu için cümle içinde tekrar 'he' zamiri eklenmez."
      },
      {
        "en": "The young passenger where helped me with my heavy suitcase on the train was very friendly.",
        "pron": "dı yang PEsıncır veer helpt mii vid may HEvi SUUTkeys on dı treyn vaz VEri FRENDli",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'where' yalnızca mekanları tanımlamak için kullanılır, insanlar için kullanılmaz."
      },
      {
        "en": "The young passenger whose helped me with my heavy suitcase on the train was very friendly.",
        "pron": "dı yang PEsıncır huuz helpt mii vid may HEvi SUUTkeys on dı treyn vaz VEri FRENDli",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından mutlaka bir isim gelir; doğrudan fiilin ('helped') önüne gelmez."
      }
    ],
    "expTR": "İnsanları tanımlayan sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır; arkasına tekrar 'he/she' zamiri getirilmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, and do not repeat a subject pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that'), і займенник 'he/she' після нього не повторюється."
  },
  {
    "level": "A1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Nesneleri Tanımlama (Defining - which / that)",
    "tr": "Dün sahil yanındaki küçük dükkândan aldığın mavi sırt çantası nerede?",
    "ua": "Де си́ній рюкза́к, яки́й ти купи́в учо́ра в мале́нькій крамни́ці бі́ля бе́рега?",
    "uaPron": "de Sİniy ryukZAK yaKIY tı kuPIV uÇOra v maLENkiy kramNİtsi Bİlya BEreha",
    "correctIndex": 1,
    "options": [
      {
        "en": "Where is the blue backpack who you bought at the small shop near the coast yesterday?",
        "pron": "veer iz dı bluu BEKpek huu yuu boot et dı smool şap niır dı koust YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'backpack' (sırt çantası) cansız bir nesnedir; insanlar için kullanılan 'who' yerine 'which' veya 'that' gelmelidir."
      },
      {
        "en": "Where is the blue backpack which you bought at the small shop near the coast yesterday?",
        "pron": "veer iz dı bluu BEKpek viç yuu boot et dı smool şap niır dı koust YEStırdey",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "Where is the blue backpack which you bought it at the small shop near the coast yesterday?",
        "pron": "veer iz dı bluu BEKpek viç yuu boot it et dı smool şap niır dı koust YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'which' zaten sırt çantasını temsil ettiği için cümle sonunda tekrar 'it' nesnesi kullanılmaz."
      },
      {
        "en": "Where is the blue backpack where you bought at the small shop near the coast yesterday?",
        "pron": "veer iz dı bluu BEKpek veer yuu boot et dı smool şap niır dı koust YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Çanta bir mekan değil nesnedir; 'where' yerine 'which' veya 'that' kullanılmalıdır."
      },
      {
        "en": "Where the blue backpack is which you bought at the small shop near the coast yesterday?",
        "pron": "veer dı bluu BEKpek iz viç yuu boot et dı smool şap niır dı koust YEStırdey",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- soru cümlelerinde 'is' yardımcı fiili özneden önce ('Where is the blue backpack...') gelmelidir."
      }
    ],
    "expTR": "Nesneleri tanımlarken 'which' veya 'that' kullanılır ve sıfat cümleciğinin içine tekrar 'it' zamiri eklenmez.",
    "expEN": "Use 'which' or 'that' to define objects, and never add a redundant 'it' inside the relative clause.",
    "expUA": "Для означення предметів вживається 'which' або 'that', а зайвий займенник 'it' усередину підрядного речення не додається."
  },
  {
    "level": "A1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsanları Tanımlama - Nesne Konumu (who / that)",
    "tr": "Spor salonunda tanıştığım antrenör bize harika esneme hareketleri öğretti.",
    "ua": "Тре́нер, яко́го я зустрі́в у спортза́лі, навчи́в нас чудо́вих вправ на розтя́жку.",
    "uaPron": "TREner yaKOho ya zustRİV u sportZAli navÇIV nas çuDOvıh vprav na rozTYAJku",
    "correctIndex": 2,
    "options": [
      {
        "en": "The coach which I met at the gym taught us great stretching exercises.",
        "pron": "dı kouç viç ay met et dı cim toot as greyt STREÇing EKşırsayzız",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'coach' (antrenör) bir insandır; nesneler için kullanılan 'which' yerine 'who' veya 'that' gelmelidir."
      },
      {
        "en": "The coach who I met him at the gym taught us great stretching exercises.",
        "pron": "dı kouç huu ay met him et dı cim toot as greyt STREÇing EKşırsayzız",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sıfat cümleciğinde 'who' zaten antrenörü ifade eder; fiilden sonra tekrar 'him' zamiri konulmaz."
      },
      {
        "en": "The coach who I met at the gym taught us great stretching exercises.",
        "pron": "dı kouç huu ay met et dı cim toot as greyt STREÇing EKşırsayzız",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "The coach whose I met at the gym taught us great stretching exercises.",
        "pron": "dı kouç huuz ay met et dı cim toot as greyt STREÇing EKşırsayzız",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir; burada sahiplik değil doğrudan kişiyi tanımlama ('who') vardır."
      },
      {
        "en": "The coach what I met at the gym taught us great stretching exercises.",
        "pron": "dı kouç vat ay met et dı cim toot as greyt STREÇing EKşırsayzız",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İngilizce sıfat cümleciklerinde bir ismin ardından 'what' bağlacı kullanılmaz."
      }
    ],
    "expTR": "İnsanları tanımlarken 'who' kullanılır ve fiilden sonra aynı kişiyi gösteren 'him / her' zamiri tekrar edilmez.",
    "expEN": "When defining people with 'who', never repeat object pronouns like 'him' or 'her' after the verb.",
    "expUA": "Означаючи людей за допомогою 'who', не повторюйте займенники 'him' або 'her' після дієслова."
  },
  {
    "level": "A1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Olumsuz Cümle & Nesne Tanımlama (which / that)",
    "tr": "Havaalanı bekleme salonunda ücretsiz Wi-Fi sunmayan kafeleri sevmiyoruz.",
    "ua": "Нам не подо́баються кафе́ в за́лі очі́кування аеропо́рту, які́ не пропону́ють безкошто́вний Wi-Fi.",
    "uaPron": "nam ne poDObayutsya kaFE v ZAli oÇİkuvannya aeroPORtu yaKİ ne propoNUyut bezkoşTOVnıy vay-fay",
    "correctIndex": 3,
    "options": [
      {
        "en": "We do not like cafes in the airport lounge who do not offer free Wi-Fi.",
        "pron": "vii duu nat layk kaFEYZ in dı EERport launc huu duu nat Ofır frii VAY-fay",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'cafes' (kafeler) insan değildir; 'who' yerine 'which' veya 'that' kullanılmalıdır."
      },
      {
        "en": "We do not like cafes in the airport lounge which they do not offer free Wi-Fi.",
        "pron": "vii duu nat layk kaFEYZ in dı EERport launc viç dey duu nat Ofır frii VAY-fay",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'which' zaten kafelerin yerini tuttuğu için tekrar 'they' öznesi eklenmez."
      },
      {
        "en": "We do not like cafes in the airport lounge where do not offer free Wi-Fi.",
        "pron": "vii duu nat layk kaFEYZ in dı EERport launc veer duu nat Ofır frii VAY-fay",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'where' bağlacından hemen sonra fiil gelmez; kafenin bir özelliğini özne olarak tanımlarken 'which / that' kullanılır."
      },
      {
        "en": "We do not like cafes in the airport lounge which do not offer free Wi-Fi.",
        "pron": "vii duu nat layk kaFEYZ in dı EERport launc viç duu nat Ofır frii VAY-fay",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "We not like cafes in the airport lounge which do not offer free Wi-Fi.",
        "pron": "vii nat layk kaFEYZ in dı EERport launc viç duu nat Ofır frii VAY-fay",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zamanda olumsuz cümle kurarken 'do not' yardımcı fiili atlanamaz."
      }
    ],
    "expTR": "Bir mekanın veya nesnenin özne konumundaki özelliğini tanımlarken 'where' değil 'which / that' kullanılır.",
    "expEN": "When a place or thing acts as the subject of the relative clause (followed directly by a verb), use 'which' or 'that', not 'where'.",
    "expUA": "Коли місце або предмет виступає підметом підрядного речення (одразу йде дієслово), вживається 'which' або 'that', а не 'where'."
  },
  {
    "level": "A1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu & İnsan Tanımlama (Who is the person who...)",
    "tr": "Feribot iskelesinde turistlere güler yüzle bilet satan görevli kim?",
    "ua": "Хто той працівни́к на поро́мній приста́ні, яки́й із усмі́шкою продає́ квитки́ тури́стам?",
    "uaPron": "hto toy pratsıvNIK na poROMniy PRIStani yaKIY iz usMİŞkoyu prodaYE kvıtKI tuRIStam",
    "correctIndex": 4,
    "options": [
      {
        "en": "Who is the staff member at the ferry pier which sells tickets to tourists with a smile?",
        "pron": "huu iz dı stef MEMbır et dı FEri piır viç selz Tİkıts tu TUUrists vid ı smayl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsanları tanımlarken 'which' kullanılmaz; 'who' veya 'that' gelmelidir."
      },
      {
        "en": "Who is the staff member at the ferry pier who he sells tickets to tourists with a smile?",
        "pron": "huu iz dı stef MEMbır et dı FEri piır huu hii selz Tİkıts tu TUUrists vid ı smayl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'who' bağlacından sonra tekrar 'he' öznesi eklenmez."
      },
      {
        "en": "Who the staff member is at the ferry pier who sells tickets to tourists with a smile?",
        "pron": "huu dı stef MEMbır iz et dı FEri piır huu selz Tİkıts tu TUUrists vid ı smayl",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'is' yardımcı fiili özneden ('the staff member') önce gelmelidir."
      },
      {
        "en": "Who is the staff member at the ferry pier whose sells tickets to tourists with a smile?",
        "pron": "huu iz dı stef MEMbır et dı FEri piır huuz selz Tİkıts tu TUUrists vid ı smayl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik içindir ve arkasından isim ister; fiilin ('sells') önüne 'who' gelmelidir."
      },
      {
        "en": "Who is the staff member at the ferry pier who sells tickets to tourists with a smile?",
        "pron": "huu iz dı stef MEMbır et dı FEri piır huu selz Tİkıts tu TUUrists vid ı smayl",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      }
    ],
    "expTR": "İnsanları soran Wh- sorularında özne tanımlanırken 'who + fiil' (who sells) yapısı kullanılır.",
    "expEN": "In Wh- questions identifying a person, use 'who + verb' (who sells) without repeating a pronoun.",
    "expUA": "У спеціальних питаннях про людину для уточнення підмета вживається 'who + дієслово' (who sells)."
  },
  {
    "level": "A1",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan Tanımlama (Places - where)",
    "tr": "Geçen yaz arkadaşlarımızla taze meyve suyu içtiğimiz samimi kafeyi hatırlıyor musun?",
    "ua": "Ти пам'ята́єш за́тишне кафе́, де ми мину́лого лі́та пили́ сві́жий сік із дру́зями?",
    "uaPron": "tı pamyaTAyeş ZAtışne kaFE de mı mıNUlaho Lİta pıLI SVİjıy sik iz DRUzyamı",
    "correctIndex": 0,
    "options": [
      {
        "en": "Do you remember the cozy cafe where we drank fresh juice with our friends last summer?",
        "pron": "duu yuu riMEMbır dı KOUzi kaFEY veer vii drenk freş cuus vid aur frendz last SAmır",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "Do you remember the cozy cafe which we drank fresh juice with our friends last summer?",
        "pron": "duu yuu riMEMbır dı KOUzi kaFEY viç vii drenk freş cuus vid aur frendz last SAmır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Kafenin içinde bir eylem yapıldığı için ('in which' yoksa) tek başına 'which' değil 'where' kullanılmalıdır."
      },
      {
        "en": "Do you remember the cozy cafe where we drank fresh juice there last summer?",
        "pron": "duu yuu riMEMbır dı KOUzi kaFEY veer vii drenk freş cuus deır last SAmır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'where' zaten 'orada' anlamını içerdiği için cümle sonuna tekrar 'there' eklenmez."
      },
      {
        "en": "Do you remember the cozy cafe who we drank fresh juice with our friends last summer?",
        "pron": "duu yuu riMEMbır dı KOUzi kaFEY huu vii drenk freş cuus vid aur frendz last SAmır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'who' insanlar içindir; mekanlarda eylem yerini belirtmek için 'where' kullanılır."
      },
      {
        "en": "Do you remember the cozy cafe when we drank fresh juice with our friends last summer?",
        "pron": "duu yuu riMEMbır dı KOUzi kaFEY ven vii drenk freş cuus vid aur frendz last SAmır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'when' zaman ifadeleri içindir; mekan ('cafe') tanımlanırken 'where' kullanılmalıdır."
      }
    ],
    "expTR": "Bir yerin içinde gerçekleşen eylemi anlatırken 'where' kullanılır ('in which' yoksa tek başına 'which' kullanılmaz ve cümleye 'there' eklenmez).",
    "expEN": "Use 'where' when an action happens inside a place (do not use bare 'which' or add 'there' at the end).",
    "expUA": "Коли дія відбувається всередині певного місця, вживається 'where' (без 'there' у кінці речення)."
  },
  {
    "level": "A1",
    "sentenceType": "PLACES_TIME",
    "category": "Zaman Tanımlama (Time - when)",
    "tr": "Pazar sabahı sahil parkında birlikte koştuğumuz en huzurlu zamandır.",
    "ua": "Неді́льний ра́нок — це найспокійні́ший час, коли́ ми ра́зом бі́гаємо в прибере́жному па́рку.",
    "uaPron": "neDİLniy RAnok — tse nayspokiyNİşıy ças koLI mı RAzom Bİhayemo v prıbeREJnomu PARku",
    "correctIndex": 1,
    "options": [
      {
        "en": "Sunday morning is the most peaceful time where we run together in the seaside park.",
        "pron": "SANdey MOORning iz dı moust PİİSful taym veer vii ran tıGEdır in dı Sİİsayd paark",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'time' (zaman) bir mekan değil zaman kavramıdır; 'where' yerine 'when' kullanılmalıdır."
      },
      {
        "en": "Sunday morning is the most peaceful time when we run together in the seaside park.",
        "pron": "SANdey MOORning iz dı moust PİİSful taym ven vii ran tıGEdır in dı Sİİsayd paark",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "Sunday morning is the most peaceful time who we run together in the seaside park.",
        "pron": "SANdey MOORning iz dı moust PİİSful taym huu vii ran tıGEdır in dı Sİİsayd paark",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'who' yalnızca insanlar için kullanılır; zaman ifadeleri için 'when' gelir."
      },
      {
        "en": "Sunday morning is the most peaceful time when we run together then in the seaside park.",
        "pron": "SANdey MOORning iz dı moust PİİSful taym ven vii ran tıGEdır den in dı Sİİsayd paark",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'when' bağlacı kullanıldığında cümle içinde tekrar 'then' zarfı eklenmez."
      },
      {
        "en": "Sunday morning is the most peaceful time whose we run together in the seaside park.",
        "pron": "SANdey MOORning iz dı moust PİİSful taym huuz vii ran tıGEdır in dı Sİİsayd paark",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir, zaman bağlacı olarak kullanılmaz."
      }
    ],
    "expTR": "Gün, saat, mevsim veya 'the time / the day' gibi zaman kavramlarını tanımlarken 'when' bağlacı kullanılır.",
    "expEN": "Use 'when' to define time expressions such as 'the time', 'the day', or 'Sunday morning'.",
    "expUA": "Для означення часових понять, таких як 'the time' чи 'Sunday morning', вживається сполучник 'when'."
  },
  {
    "level": "A1",
    "sentenceType": "PLACES_TIME",
    "category": "Sahiplik Tanımlama (Possession - whose)",
    "tr": "Yağmurda spor ayakkabıları ıslanan koşucuya hep birlikte tezahürat yaptık.",
    "ua": "Ми всі ра́зом підтри́мували бігуна́, чиї́ кросі́вки промо́кли під доще́м.",
    "uaPron": "mı vsi RAzom pidTRImuvalı bihuNA çıYİ kroSİVkı proMOKlı pid doşÇEM",
    "correctIndex": 2,
    "options": [
      {
        "en": "We all cheered for the runner who's sneakers got wet in the rain.",
        "pron": "vii ool çiırd for dı RAnır huuz SNİİkırz gat vet in dı reyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'who's' kelimesi 'who is' veya 'who has' kısaltmasıdır; sahiplik ('-nın / -nin') bildirmek için 'whose' yazılmalıdır."
      },
      {
        "en": "We all cheered for the runner which sneakers got wet in the rain.",
        "pron": "vii ool çiırd for dı RAnır viç SNİİkırz gat vet in dı reyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Koşucunun ayakkabıları anlamında sahiplik kurmak için 'which' değil 'whose' kullanılır."
      },
      {
        "en": "We all cheered for the runner whose sneakers got wet in the rain.",
        "pron": "vii ool çiırd for dı RAnır huuz SNİİkırz gat vet in dı reyn",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "We all cheered for the runner whose his sneakers got wet in the rain.",
        "pron": "vii ool çiırd for dı RAnır huuz hiz SNİİkırz gat vet in dı reyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' zaten sahiplik bildirdiği için hemen arkasına tekrar 'his' iyelik sıfatı konulmaz."
      },
      {
        "en": "We all cheered for the runner where sneakers got wet in the rain.",
        "pron": "vii ool çiırd for dı RAnır veer SNİİkırz gat vet in dı reyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'where' yer bildirir; sahiplik ilişkisi kurmak için 'whose' gereklidir."
      }
    ],
    "expTR": "Sahiplik ('koşucunun ayakkabıları') bildirirken 'whose + isim' (whose sneakers) kullanılır; 'who's' (who is) ile karıştırılmamalıdır.",
    "expEN": "Use 'whose + noun' (whose sneakers) to show possession; do not confuse it with 'who's' (who is/has).",
    "expUA": "Для вираження приналежності вживається 'whose + іменник' (whose sneakers); не плутайте з 'who's' (who is)."
  },
  {
    "level": "A1",
    "sentenceType": "PLACES_TIME",
    "category": "Wh- Sorusu & Mekan Tanımlama (Where is the station where...)",
    "tr": "Hızlı trenlerin her saat başı kalktığı merkez tren garı nerede?",
    "ua": "Де центра́льний вокза́л, звідки́ щогоди́ни вируша́ють швидкісні́ по́тяги?",
    "uaPron": "de tsentRALnıy vokZAL zvidKI şçohoDInı vıruŞAyut şvıdkisNİ POtyahı",
    "correctIndex": 3,
    "options": [
      {
        "en": "Where is the central train station which express trains depart every hour?",
        "pron": "veer iz dı SENtrıl treyn STEYşın viç iksPRES treynz diPAART EVri aur",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İstasyonda gerçekleşen bir hareket ('depart') anlatıldığı için ('from which' yoksa) 'which' yerine 'where' kullanılmalıdır."
      },
      {
        "en": "Where is the central train station who express trains depart every hour?",
        "pron": "veer iz dı SENtrıl treyn STEYşın huu iksPRES treynz diPAART EVri aur",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'who' insanlar için kullanılır; istasyon bir mekandır ve 'where' gerektirir."
      },
      {
        "en": "Where is the central train station where express trains depart there every hour?",
        "pron": "veer iz dı SENtrıl treyn STEYşın veer iksPRES treynz diPAART deır EVri aur",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'where' varken cümle içinde tekrar 'there' kullanılmaz."
      },
      {
        "en": "Where is the central train station where express trains depart every hour?",
        "pron": "veer iz dı SENtrıl treyn STEYşın veer iksPRES treynz diPAART EVri aur",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "Where the central train station is where express trains depart every hour?",
        "pron": "veer dı SENtrıl treyn STEYşın iz veer iksPRES treynz diPAART EVri aur",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'is' yardımcı fiili özneden önce gelmelidir."
      }
    ],
    "expTR": "Mekanları tanımlarken içinde veya oradan gerçekleşen eylemi bağlamak için 'where' kullanılır.",
    "expEN": "Use 'where' to connect a place with the action that takes place there.",
    "expUA": "Використовуйте 'where', щоб поєднати місце з дією, яка там відбувається."
  },
  {
    "level": "A1",
    "sentenceType": "PLACES_TIME",
    "category": "Olumsuz Cümle & Sahiplik (whose)",
    "tr": "Pasaportu güncel olmayan yolcular uluslararası uçuşa binemezler.",
    "ua": "Пасажи́ри, чий па́спорт не є дійсним, не мо́жуть сі́сти на міжнаро́дний рейс.",
    "uaPron": "pasaJIrı çıy PASport ne ye DİYSnım ne MOjut SİStı na mijnarODnıy reys",
    "correctIndex": 4,
    "options": [
      {
        "en": "Passengers who's passport is not valid cannot board the international flight.",
        "pron": "PEsıncırz huuz PASport iz nat VElıd KEnat boord dı intırNEşınıl flayt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'who's' ('who is') değil, sahiplik bildiren 'whose' ('whose passport') yazılmalıdır."
      },
      {
        "en": "Passengers which passport is not valid cannot board the international flight.",
        "pron": "PEsıncırz viç PASport iz nat VElıd KEnat boord dı intırNEşınıl flayt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yolcuların pasaportu anlamında sahiplik için 'which' değil 'whose' kullanılır."
      },
      {
        "en": "Passengers whose their passport is not valid cannot board the international flight.",
        "pron": "PEsıncırz huuz deır PASport iz nat VElıd KEnat boord dı intırNEşınıl flayt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' kelimesinden hemen sonra tekrar 'their' iyelik sıfatı gelmez."
      },
      {
        "en": "Passengers where passport is not valid cannot board the international flight.",
        "pron": "PEsıncırz veer PASport iz nat VElıd KEnat boord dı intırNEşınıl flayt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'where' mekanlar içindir; sahiplik bildirmek için 'whose' kullanılır."
      },
      {
        "en": "Passengers whose passport is not valid cannot board the international flight.",
        "pron": "PEsıncırz huuz PASport iz nat VElıd KEnat boord dı intırNEşınıl flayt",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Whose + isim' kalıbı bir kişiye ait eşya veya belgeyi (whose passport) tanımlar; önüne veya arkasına başka iyelik sıfatı gelmez.",
    "expEN": "'Whose + noun' (whose passport) indicates possession; never add 'their/his/her' after 'whose'.",
    "expUA": "'Whose + іменник' (whose passport) вказує на приналежність; не додавайте 'their/his/her' після 'whose'."
  },
  {
    "level": "A1",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi - İnsan (Non-Defining - , who ... ,)",
    "tr": "Limanın yakınında yaşayan en iyi arkadaşım sabah koşularını çok sever.",
    "ua": "Мій найкра́щий друг, яки́й живе́ бі́ля га́вані, ду́же лю́бить ра́нкові пробі́жки.",
    "uaPron": "miy nayKRAşçıy druh yaKIY jıVE Bİlya HAvani DUje LYUbıt RANkovi proBİJkı",
    "correctIndex": 0,
    "options": [
      {
        "en": "My best friend, who lives near the harbor, loves morning runs.",
        "pron": "may best frend, huu livz niır dı HAARbır, lavz MOORning ranz",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "My best friend, that lives near the harbor, loves morning runs.",
        "pron": "may best frend, det livz niır dı HAARbır, lavz MOORning ranz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İki virgül arasında ekstra bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılmaz!"
      },
      {
        "en": "My best friend, which lives near the harbor, loves morning runs.",
        "pron": "may best frend, viç livz niır dı HAARbır, lavz MOORning ranz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsanlar için virgüllü yapılarda da 'which' değil 'who' kullanılır."
      },
      {
        "en": "My best friend, who he lives near the harbor, loves morning runs.",
        "pron": "may best frend, huu hii livz niır dı HAARbır, lavz MOORning ranz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'who' bağlacından sonra tekrar 'he' öznesi eklenmez."
      },
      {
        "en": "My best friend, whose lives near the harbor, loves morning runs.",
        "pron": "may best frend, huuz livz niır dı HAARbır, lavz MOORning ranz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik içindir; fiilin ('lives') önüne 'who' getirilmelidir."
      }
    ],
    "expTR": "Virgüllerle ayrılan Non-Defining sıfat cümleciklerinde insanlar için yalnızca 'who' kullanılır; 'that' kullanımı kesinlikle yasaktır.",
    "expEN": "In non-defining relative clauses (between commas), always use 'who' for people; 'that' is strictly forbidden.",
    "expUA": "В описових підрядних реченнях (між комами) для людей завжди вживається 'who'; слово 'that' суворо заборонено."
  },
  {
    "level": "A1",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi - Nesne (Non-Defining - , which ... ,)",
    "tr": "Her gün adaya giden yeni feribot çok temiz ve konforludur.",
    "ua": "Нови́й поро́м, яки́й щодня́ хо́дить на о́стрів, ду́же чи́стий і зручни́й.",
    "uaPron": "noVIY poROM yaKIY şçoDNYA HOdıt na OStriv DUje ÇIStıy i zruçNIY",
    "correctIndex": 1,
    "options": [
      {
        "en": "The new ferry, that goes to the island every day, is very clean and comfortable.",
        "pron": "dı nyuu FEri, det gouz tu dı AYlınd EVri dey, iz VEri kliin end KAMfırtıbıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Non-Defining cümlelerde 'that' kullanılamaz; nesneler için 'which' kullanılmalıdır."
      },
      {
        "en": "The new ferry, which goes to the island every day, is very clean and comfortable.",
        "pron": "dı nyuu FEri, viç gouz tu dı AYlınd EVri dey, iz VEri kliin end KAMfırtıbıl",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "The new ferry, who goes to the island every day, is very clean and comfortable.",
        "pron": "dı nyuu FEri, huu gouz tu dı AYlınd EVri dey, iz VEri kliin end KAMfırtıbıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'ferry' cansız bir araçtır; insanlar için kullanılan 'who' yerine 'which' gelmelidir."
      },
      {
        "en": "The new ferry, which it goes to the island every day, is very clean and comfortable.",
        "pron": "dı nyuu FEri, viç it gouz tu dı AYlınd EVri dey, iz VEri kliin end KAMfırtıbıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'which' bağlacından sonra tekrar 'it' öznesi eklenmez."
      },
      {
        "en": "The new ferry, where goes to the island every day, is very clean and comfortable.",
        "pron": "dı nyuu FEri, veer gouz tu dı AYlınd EVri dey, iz VEri kliin end KAMfırtıbıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Feribot cümleciğin öznesi ('goes') olduğu için 'where' değil 'which' kullanılmalıdır."
      }
    ],
    "expTR": "Virgüller arasında bir nesneye veya araca ek bilgi eklerken 'that' yerine her zaman 'which' kullanılır.",
    "expEN": "When adding extra information about a thing between commas, always use 'which' instead of 'that'.",
    "expUA": "Додаючи додаткову інформацію про предмет між комами, завжди вживайте 'which' замість 'that'."
  },
  {
    "level": "A1",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi - Şehir ve Yer (Non-Defining - , which ... ,)",
    "tr": "Harika deniz manzarasına sahip olan Lviv ve Odesa turistleri her mevsim büyüler.",
    "ua": "Оде́са, яка́ ма́є чудо́вий краєви́д на мо́ре, зачаро́вує тури́стів у бу́дь-яку́ по́ру ро́ку.",
    "uaPron": "oDEsa yaKA MAye çuDOvıy krayeVID na MOre zaçaROvuye tuRIStiv u BUD-yaKU POru ROku",
    "correctIndex": 2,
    "options": [
      {
        "en": "Odesa, that has a wonderful sea view, charms tourists in every season.",
        "pron": "oDEsı, det hez ı VANdırful sii vyuu, çaarmz TUUrists in EVri Sİİzın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Özel isimlerden sonra virgülle ayrılan Non-Defining yapılarda 'that' kesinlikle kullanılmaz."
      },
      {
        "en": "Odesa, who has a wonderful sea view, charms tourists in every season.",
        "pron": "oDEsı, huu hez ı VANdırful sii vyuu, çaarmz TUUrists in EVri Sİİzın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Şehir isimleri için 'who' değil 'which' kullanılır."
      },
      {
        "en": "Odesa, which has a wonderful sea view, charms tourists in every season.",
        "pron": "oDEsı, viç hez ı VANdırful sii vyuu, çaarmz TUUrists in EVri Sİİzın",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "Odesa, where has a wonderful sea view, charms tourists in every season.",
        "pron": "oDEsı, veer hez ı VANdırful sii vyuu, çaarmz TUUrists in EVri Sİİzın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'where' kelimesinden hemen sonra fiil ('has') gelmez; şehrin özelliğini özne olarak anlatırken 'which' kullanılır."
      },
      {
        "en": "Odesa, which it has a wonderful sea view, charms tourists in every season.",
        "pron": "oDEsı, viç it hez ı VANdırful sii vyuu, çaarmz TUUrists in EVri Sİİzın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'which' varken cümle içinde tekrar 'it' zamiri kullanılmaz."
      }
    ],
    "expTR": "Özel bir şehir ismine iki virgül arasında ek bilgi eklerken doğrudan fiil geliyorsa 'which' kullanılır ('that' veya 'where' kullanılmaz).",
    "expEN": "When adding extra information about a city name between commas followed directly by a verb, use 'which' (never 'that' or 'where').",
    "expUA": "Додаючи додаткову інформацію про місто між комами (коли одразу йде дієслово), вживайте 'which' (а не 'that' чи 'where')."
  },
  {
    "level": "A1",
    "sentenceType": "NON_DEFINING",
    "category": "Olumsuz Cümle & Virgüllü Ek Bilgi (Non-Defining)",
    "tr": "Yolculara her zaman gülümseyen uçuş görevlimiz uçuş sırasında hiç yorgun görünmüyor.",
    "ua": "Наша бортпрові́дниця, яка́ завжди́ усміха́ється пасажи́рам, зо́всім не вигляда́є втомленою під час польо́ту.",
    "uaPron": "NAşa bortproVİDnıtsya yaKA zavjDI usmiHAyetsya pasaJIram ZOVsim ne vıhlyaDAye VTOMlenoyu pid ças poLYOtu",
    "correctIndex": 3,
    "options": [
      {
        "en": "Our flight attendant, that always smiles at passengers, does not look tired during the flight.",
        "pron": "aur flayt ıTENdınt, det OOLveyz smaylz et PEsıncırz, daz nat luk TAYırd DUUring dı flayt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Non-Defining cümleciklerde 'that' kullanımı yasaktır; 'who' kullanılmalıdır."
      },
      {
        "en": "Our flight attendant, which always smiles at passengers, does not look tired during the flight.",
        "pron": "aur flayt ıTENdınt, viç OOLveyz smaylz et PEsıncırz, daz nat luk TAYırd DUUring dı flayt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsanlar için 'which' değil 'who' kullanılır."
      },
      {
        "en": "Our flight attendant, who she always smiles at passengers, does not look tired during the flight.",
        "pron": "aur flayt ıTENdınt, huu şii OOLveyz smaylz et PEsıncırz, daz nat luk TAYırd DUUring dı flayt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'who' bağlacından sonra tekrar 'she' zamiri eklenmez."
      },
      {
        "en": "Our flight attendant, who always smiles at passengers, does not look tired during the flight.",
        "pron": "aur flayt ıTENdınt, huu OOLveyz smaylz et PEsıncırz, daz nat luk TAYırd DUUring dı flayt",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "Our flight attendant, who always smiles at passengers, not look tired during the flight.",
        "pron": "aur flayt ıTENdınt, huu OOLveyz smaylz et PEsıncırz, nat luk TAYırd DUUring dı flayt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana cümlede Geniş Zaman olumsuzluğu kurarken 'does not' yardımcı fiili atlanamaz."
      }
    ],
    "expTR": "İki virgül arasında kişi hakkında ek bilgi verirken 'who' kullanılır ve ana cümlenin olumsuz fiil yapısı ('does not look') korunur.",
    "expEN": "Use 'who' between commas to give extra information about a person while keeping the main clause negative verb ('does not look').",
    "expUA": "Вживайте 'who' між комами для додаткової інформації про людину, зберігаючи заперечення головного речення ('does not look')."
  },
  {
    "level": "A1",
    "sentenceType": "NON_DEFINING",
    "category": "Wh- Sorusu & Virgüllü Ek Bilgi (Non-Defining)",
    "tr": "Havaalanı terminalinin tam karşısında bulunan şehir oteli neden bu kadar popüler?",
    "ua": "Чому́ міськи́й готе́ль, яки́й розташо́ваний пря́мо навпро́ти терміна́лу аеропо́рту, таки́й популя́рний?",
    "uaPron": "çoMU misKIY hoTEL yaKIY roztaŞOvanıy PRYAmo navPROtı termiNAlu aeroPORtu taKIY popuLYARnıy",
    "correctIndex": 4,
    "options": [
      {
        "en": "Why is the city hotel, that is right across from the airport terminal, so popular?",
        "pron": "vay iz dı Sİti houTEL, det iz rayt ıKROS from dı EERport TÖÖRmınıl, sou PApyulır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüller arasındaki Non-Defining cümleciklerde 'that' kesinlikle kullanılmaz; 'which' kullanılmalıdır."
      },
      {
        "en": "Why is the city hotel, who is right across from the airport terminal, so popular?",
        "pron": "vay iz dı Sİti houTEL, huu iz rayt ıKROS from dı EERport TÖÖRmınıl, sou PApyulır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'hotel' bir yapıdır; insanlar için kullanılan 'who' yerine 'which' gelmelidir."
      },
      {
        "en": "Why is the city hotel, where is right across from the airport terminal, so popular?",
        "pron": "vay iz dı Sİti houTEL, veer iz rayt ıKROS from dı EERport TÖÖRmınıl, sou PApyulır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'where' kelimesinden sonra doğrudan 'is' fiili gelmez; oteli özne olarak tanımlarken 'which' kullanılır."
      },
      {
        "en": "Why the city hotel is, which is right across from the airport terminal, so popular?",
        "pron": "vay dı Sİti houTEL iz, viç iz rayt ıKROS from dı EERport TÖÖRmınıl, sou PApyulır",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'is' yardımcı fiili özneden önce ('Why is the city hotel...') gelmelidir."
      },
      {
        "en": "Why is the city hotel, which is right across from the airport terminal, so popular?",
        "pron": "vay iz dı Sİti houTEL, viç iz rayt ıKROS from dı EERport TÖÖRmınıl, sou PApyulır",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      }
    ],
    "expTR": "Wh- sorularında da virgüllü ek bilgi cümlecikleri nesne ve yapılar için ', which ... ,' kalıbıyla kurulur ('that' kullanılmaz).",
    "expEN": "Even in Wh- questions, non-defining clauses for buildings and things use ', which ... ,' (never 'that').",
    "expUA": "Навіть у спеціальних питаннях описові підрядні речення для будівель і предметів вживаються з ', which ... ,' (ніколи 'that')."
  },
  /* ==========================================================================
     15-A1-B1 DEFINING & NON-DEFINING RELATIVE CLAUSES (SIFAT CÜMLECİKLERİ)
     Dosya Adı: relative-clauses-questions.js
     Bölüm: A1 — Paket 1 (Sorular: 1 - 5 / 50)
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama (Defining - who / that)",
    "tr": "Çocuğa yardım eden doktor bekliyor.",
    "ua": "Лі́кар, яки́й допомага́є дити́ні, чека́є.",
    "uaPron": "Lİkar yaKIY dopomaHAye dıTİni çeKAye",
    "correctIndex": 2,
    "options": [
      {
        "en": "The doctor which helps the child waits.",
        "pron": "dı DAKtır viç helps dı çayld veyts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "The doctor who he helps waits.",
        "pron": "dı DAKtır huu hii helps veyts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'he' zamiri bırakılmaz."
      },
      {
        "en": "The doctor who helps the child waits.",
        "pron": "dı DAKtır huu helps dı çayld veyts",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "The doctor where helps the child waits.",
        "pron": "dı DAKtır veer helps dı çayld veyts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "The doctor whose helps the child waits.",
        "pron": "dı DAKtır huuz helps dı çayld veyts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('helps') önüne gelmez."
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'he/she'."
  },
  {
    "level": "A1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Nesne Tanımlama ve Wh- Sorusu (Defining - that / which)",
    "tr": "Satın aldığın çanta nerede?",
    "ua": "Де су́мка, яку́ ти купи́в?",
    "uaPron": "de SUMka yaKU tı kuPIV",
    "correctIndex": 0,
    "options": [
      {
        "en": "Where is the bag that you bought?",
        "pron": "veer iz dı beg det yuu boot",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "Where is the bag who you bought?",
        "pron": "veer iz dı beg huu yuu boot",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir nesneyi ('bag') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "Where is the bag that bought it?",
        "pron": "veer iz dı beg det boot it",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten çantayı karşıladığı için cümle sonuna tekrar 'it' zamiri konulmaz."
      },
      {
        "en": "Where is the bag where you bought?",
        "pron": "veer iz dı beg veer yuu boot",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimlerinde kullanılan 'where' bağlacı nesneleri nitelemek için kullanılmaz."
      },
      {
        "en": "Where the bag is that you bought?",
        "pron": "veer dı beg iz det yuu boot",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- soru cümlelerinde 'is' yardımcı fiili özneden ('the bag') önce gelmelidir."
      }
    ],
    "expTR": "Cansız nesneleri nitelerken 'that' veya 'which' kullanılır ve ilgi cümleciğinin sonunda tekrar 'it' nesnesi bırakılmaz.",
    "expEN": "Use 'that' or 'which' to define objects, and never leave a redundant 'it' at the end of the clause.",
    "expUA": "Для означення предметів вживається 'that' або 'which', а зайвий займенник 'it' у кінці не додається."
  },
  {
    "level": "A1",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan İçinde Eylem (Places - where)",
    "tr": "Yürüdüğümüz parkı seviyorum.",
    "ua": "Мені́ подо́бається парк, де ми гуля́ємо.",
    "uaPron": "meNİ poDObayetsya park de mı huLYAyemo",
    "correctIndex": 4,
    "options": [
      {
        "en": "I like the park which we walk.",
        "pron": "ay layk dı paark viç vii vook",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which' Tuzağı: Parkın içinde yürüme eylemi gerçekleştiği için edatsız 'which' yerine 'where' gerekir."
      },
      {
        "en": "I like the park where walk there.",
        "pron": "ay layk dı paark veer vook deır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'where' kullanıldığında cümle içinde tekrar 'there' yer zarfı bırakılmaz."
      },
      {
        "en": "I like the park who we walk.",
        "pron": "ay layk dı paark huu vii vook",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; mekanlarda eylem yeri için 'where' kullanılır."
      },
      {
        "en": "I liking the park where we walk.",
        "pron": "ay LAYking dı paark veer vii vook",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'like' durum fiilidir ve yardımcı fiilsiz '-ing' takısıyla çekimlenmez."
      },
      {
        "en": "I like the park where we walk.",
        "pron": "ay layk dı paark veer vii vook",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      }
    ],
    "expTR": "Bir yer isminin içinde gerçekleşen eylemi bağlarken 'where' kullanılır ('in which' yoksa tek başına 'which' kullanılmaz).",
    "expEN": "Use 'where' when an action happens inside a place (do not use bare 'which' without a preposition).",
    "expUA": "Коли дія відбувається всередині певного місця, вживається 'where' (а не 'which' без прийменника)."
  },
  {
    "level": "A1",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi (Non-Defining - , who ... ,)",
    "tr": "Burada yaşayan kız kardeşim akşam yemeği pişirir.",
    "ua": "Моя́ сестра́, яка́ живе́ тут, готу́є вече́рю.",
    "uaPron": "moYA sesTRA yaKA jıVE tut hoTUye veÇEryu",
    "correctIndex": 1,
    "options": [
      {
        "en": "My sister, that lives here, cooks dinner.",
        "pron": "may SİStır, det livz hiır, kuks Dİnır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "My sister, who lives here, cooks dinner.",
        "pron": "may SİStır, huu livz hiır, kuks Dİnır",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "My sister, which lives here, cooks dinner.",
        "pron": "may SİStır, viç livz hiır, kuks Dİnır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken virgüllü yapılarda da 'which' değil 'who' kullanılır."
      },
      {
        "en": "My sister, who she lives here, cooks.",
        "pron": "may SİStır, huu şii livz hiır, kuks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra tekrar 'she' öznesi eklenmez."
      },
      {
        "en": "My sister, whose lives here, cooks dinner.",
        "pron": "may SİStır, huuz livz hiır, kuks Dİnır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sahiplik bildiren 'whose' doğrudan fiilin ('lives') önüne gelmez; kişi öznesi için 'who' gerekir."
      }
    ],
    "expTR": "İki virgül arasında bilinen bir kişiye ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'who' kullanılır.",
    "expEN": "When adding extra information about a known person between commas (Non-Defining), 'that' is forbidden; always use 'who'.",
    "expUA": "Додаючи додаткову інформацію про відому людину між комами (Non-Defining), вживайте лише 'who' ('that' заборонено)."
  },
  {
    "level": "A1",
    "sentenceType": "PLACES_TIME",
    "category": "Sahiplik İlişkisi (Possession - whose)",
    "tr": "Arabası burada olan arkadaşım bekliyor.",
    "ua": "Мій друг, чия́ маши́на тут, чека́є.",
    "uaPron": "miy druh çıYA maŞIna tut çeKAye",
    "correctIndex": 3,
    "options": [
      {
        "en": "My friend who's car is here waits.",
        "pron": "may frend huuz kaar iz hiır veyts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' ile 'who's' Karışıklığı: 'who's' ('who is / who has') kısaltmasıdır; sahiplik için 'whose' yazılmalıdır."
      },
      {
        "en": "My friend which car is here waits.",
        "pron": "may frend viç kaar iz hiır veyts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sahiplik bildirmek için nesne bağlacı 'which' değil 'whose' kullanılır."
      },
      {
        "en": "My friend whose his car is waits.",
        "pron": "may frend huuz hiz kaar iz veyts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' zaten sahiplik bildirdiği için arkasından tekrar 'his' iyelik sıfatı getirilmez."
      },
      {
        "en": "My friend whose car is here waits.",
        "pron": "may frend huuz kaar iz hiır veyts",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "My friend where car is here waits.",
        "pron": "may frend veer kaar iz hiır veyts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı sahiplik ilişkisi kurmak için kullanılmaz."
      }
    ],
    "expTR": "Sahiplik bildirirken 'whose + isim' ('whose car') kalıbı kullanılır; 'who's' (who is) ile karıştırılmamalıdır.",
    "expEN": "Use 'whose + noun' ('whose car') to show possession; do not confuse it with 'who's' (who is).",
    "expUA": "Для вираження приналежності вживається 'whose + іменник' ('whose car'); не плутайте з 'who's' (who is)."
  },
  {
    "level": "A1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Nesne Tanımlama (Defining - that / which)",
    "tr": "Onun istediği kitabı okuyoruz.",
    "ua": "Ми чита́ємо кни́гу, яку́ вона́ хо́че.",
    "uaPron": "mı çıTAyemo KNIhu yaKU voNA HOçe",
    "correctIndex": 1,
    "options": [
      {
        "en": "We read the book who she wants.",
        "pron": "vii riid dı buk huu şii vants",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir nesneyi ('book') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "We read the book that she wants.",
        "pron": "vii riid dı buk det şii vants",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "We read the book that wants it.",
        "pron": "vii riid dı buk det vants it",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten kitabı temsil ettiği için cümle sonunda tekrar 'it' zamiri bırakılmaz."
      },
      {
        "en": "We read the book where she wants.",
        "pron": "vii riid dı buk veer şii vants",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı kitap gibi nesneleri nitelemek için kullanılmaz."
      },
      {
        "en": "We reading the book that she wants.",
        "pron": "vii Rİİding dı buk det şii vants",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana cümlede yardımcı fiilsiz tek başına '-ing' (reading) kullanılmaz; Geniş Zaman için 'We read' gerekir."
      }
    ],
    "expTR": "Kitap gibi cansız nesneleri tanımlarken 'that' veya 'which' kullanılır ve cümlecik sonuna tekrar 'it' eklenmez.",
    "expEN": "Use 'that' or 'which' to define inanimate objects like 'book', and do not add a redundant 'it' at the end.",
    "expUA": "Для означення неістот, таких як 'book', вживається 'that' або 'which', без зайвого 'it' у кінці."
  },
  {
    "level": "A1",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan İçinde Eylem (Places - where)",
    "tr": "Onların ders çalıştığı okulu görüyorum.",
    "ua": "Я ба́чу шко́лу, де вони́ вча́ться.",
    "uaPron": "ya BAçu ŞKOlu de voNI VÇATsya",
    "correctIndex": 4,
    "options": [
      {
        "en": "I see the school which they study.",
        "pron": "ay sii dı skuul viç dey STAdi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which' Tuzağı: Okulun içinde ders çalışma eylemi gerçekleştiği için edatsız 'which' yerine 'where' gerekir."
      },
      {
        "en": "I see the school where study there.",
        "pron": "ay sii dı skuul veer STAdi deır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'where' bağlacı zaten 'orada' anlamını taşıdığı için cümle sonuna tekrar 'there' eklenmez."
      },
      {
        "en": "I see the school who they study.",
        "pron": "ay sii dı skuul huu dey STAdi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; mekanlarda eylem yeri için 'where' kullanılır."
      },
      {
        "en": "I see the school whose they study.",
        "pron": "ay sii dı skuul huuz dey STAdi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından isim ister; mekan bildirmek için 'where' kullanılmalıdır."
      },
      {
        "en": "I see the school where they study.",
        "pron": "ay sii dı skuul veer dey STAdi",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      }
    ],
    "expTR": "Bir yerin içinde gerçekleşen eylemi ('study') bağlarken 'where' kullanılır ve cümleye tekrar 'there' zarfı eklenmez.",
    "expEN": "Use 'where' when an action happens inside a place ('study'), and never add 'there' at the end of the clause.",
    "expUA": "Коли дія відбувається всередині певного місця ('study'), вживається 'where', без слова 'there' у кінці."
  },
  {
    "level": "A1",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi - Hayvan/Nesne (Non-Defining - , which ... ,)",
    "tr": "Burada uyuyan kedim su içer.",
    "ua": "Мій кіт, яки́й спить тут, п'є во́ду.",
    "uaPron": "miy kit yaKIY spıt tut pye VOdu",
    "correctIndex": 0,
    "options": [
      {
        "en": "My cat, which sleeps here, drinks water.",
        "pron": "may ket, viç sliips hiır, drinks VOtır",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "My cat, that sleeps here, drinks water.",
        "pron": "may ket, det sliips hiır, drinks VOtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "My cat, who sleeps here, drinks water.",
        "pron": "may ket, huu sliips hiır, drinks VOtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Hayvanlar ve nesneler için 'who' değil 'which' kullanılır."
      },
      {
        "en": "My cat, which it sleeps, drinks water.",
        "pron": "may ket, viç it sliips, drinks VOtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'which' bağlacından sonra tekrar 'it' öznesi eklenmez."
      },
      {
        "en": "My cat, where sleeps here, drinks water.",
        "pron": "may ket, veer sliips hiır, drinks VOtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı hayvanları veya nesneleri nitelemek için kullanılamaz."
      }
    ],
    "expTR": "İki virgül arasında hayvan veya nesnelere ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'which' kullanılır.",
    "expEN": "When adding extra information about an animal or thing between commas, 'that' is forbidden; always use 'which'.",
    "expUA": "Додаючи додаткову інформацію про тварину чи предмет між комами, вживайте лише 'which' ('that' заборонено)."
  },
  {
    "level": "A1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve İnsan Tanımlama (Who is the teacher who...)",
    "tr": "Bugün konuşan öğretmen kim?",
    "ua": "Хто той вчи́тель, яки́й сього́дні виступа́є?",
    "uaPron": "hto toy VÇItel yaKIY syoHODni vıstuPAye",
    "correctIndex": 2,
    "options": [
      {
        "en": "Who is the teacher which speaks today?",
        "pron": "huu iz dı Tİİçır viç spiiks tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Öğretmen bir insandır; 'which' yerine 'who' veya 'that' kullanılmalıdır."
      },
      {
        "en": "Who is the teacher who she speaks?",
        "pron": "huu iz dı Tİİçır huu şii spiiks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra tekrar 'she' öznesi bırakılmaz."
      },
      {
        "en": "Who is the teacher who speaks today?",
        "pron": "huu iz dı Tİİçır huu spiiks tıDEY",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "Who the teacher is who speaks today?",
        "pron": "huu dı Tİİçır iz huu spiiks tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- soru cümlelerinde 'is' yardımcı fiili özneden ('the teacher') önce gelmelidir."
      },
      {
        "en": "Who is the teacher where speaks today?",
        "pron": "huu iz dı Tİİçır veer spiiks tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'where' mekanlar içindir; insanları nitelemek için 'who' kullanılır."
      }
    ],
    "expTR": "İnsanları soran Wh- sorularında kişi öznesini tanımlamak için 'who + fiil' ('who speaks') yapısı kullanılır.",
    "expEN": "In Wh- questions about a person, use 'who + verb' ('who speaks') to define the subject.",
    "expUA": "У спеціальних питаннях про людину для уточнення підмета вживається 'who + дієслово' ('who speaks')."
  },
  /* ==========================================================================
     15-A1-B1 DEFINING & NON-DEFINING RELATIVE CLAUSES (SIFAT CÜMLECİKLERİ)
     Dosya Adı: relative-clauses-questions.js
     Bölüm: A1 — Paket 3 (Sorular: 11 - 15 / 50)
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "PLACES_TIME",
    "category": "Sahiplik İlişkisi (Possession - whose)",
    "tr": "Kalemi burada olan öğrenci yazıyor.",
    "ua": "У́чень, чия́ ру́чка тут, пи́ше.",
    "uaPron": "Uçen çıYA RUÇka tut PIşe",
    "correctIndex": 3,
    "options": [
      {
        "en": "The student who's pen is here writes.",
        "pron": "dı STUUdınt huuz pen iz hiır rayts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' ile 'who's' Karışıklığı: 'who's' ('who is / who has') kısaltmasıdır; sahiplik bildirmek için 'whose' yazılmalıdır."
      },
      {
        "en": "The student which pen is here writes.",
        "pron": "dı STUUdınt viç pen iz hiır rayts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Öğrencinin kalemi anlamında sahiplik kurmak için 'which' değil 'whose' kullanılır."
      },
      {
        "en": "The student whose his pen is writes.",
        "pron": "dı STUUdınt huuz hiz pen iz rayts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' zaten sahiplik bildirdiği için arkasına tekrar 'his' iyelik sıfatı konulmaz."
      },
      {
        "en": "The student whose pen is here writes.",
        "pron": "dı STUUdınt huuz pen iz hiır rayts",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "The student where pen is here writes.",
        "pron": "dı STUUdınt veer pen iz hiır rayts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı sahiplik ilişkisi kurmak için kullanılmaz."
      }
    ],
    "expTR": "Sahiplik bildirirken 'whose + isim' ('whose pen') kalıbı kullanılır; ses benzerliği olan 'who's' (who is) ile karıştırılmamalıdır.",
    "expEN": "Use 'whose + noun' ('whose pen') to indicate possession; do not confuse it with 'who's' (who is).",
    "expUA": "Для вираження приналежності вживається 'whose + іменник' ('whose pen'); не плутайте з 'who's' (who is)."
  },
  {
    "level": "A1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Hayvan ve Nesne Tanımlama (Defining - that / which)",
    "tr": "Elmayı yiyen köpek koşuyor.",
    "ua": "Соба́ка, яки́й їсть я́блуко, біжи́ть.",
    "uaPron": "soBAka yaKIY yist YAbluko biJIT",
    "correctIndex": 4,
    "options": [
      {
        "en": "The dog who eats the apple runs.",
        "pron": "dı dog huu iits dı Epıl ranz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Hayvanları ve nesneleri nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "The dog that it eats the apple.",
        "pron": "dı dog det it iits dı Epıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten köpeğin yerini tuttuğu için cümle içinde tekrar 'it' öznesi bırakılmaz."
      },
      {
        "en": "The dog where eats the apple runs.",
        "pron": "dı dog veer iits dı Epıl ranz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı hayvanları veya nesneleri nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "The dog whose eats the apple runs.",
        "pron": "dı dog huuz iits dı Epıl ranz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('eats') önüne gelmez."
      },
      {
        "en": "The dog that eats the apple runs.",
        "pron": "dı dog det iits dı Epıl ranz",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      }
    ],
    "expTR": "Hayvanları ve cansız varlıkları tanımlayan sıfat cümleciklerinde 'that' veya 'which' kullanılır; tekrar 'it' zamiri eklenmez.",
    "expEN": "Use 'that' or 'which' to define animals and things, without repeating the pronoun 'it' inside the clause.",
    "expUA": "Для означення тварин і предметів вживається 'that' або 'which' без повторення займенника 'it'."
  },
  {
    "level": "A1",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan İçinde Eylem (Places - where)",
    "tr": "Onun çalıştığı mağazayı seviyoruz.",
    "ua": "Нам подо́бається магази́н, де вона́ працю́є.",
    "uaPron": "nam poDObayetsya mahaZIN de voNA praTSYUye",
    "correctIndex": 1,
    "options": [
      {
        "en": "We like the store which she works.",
        "pron": "vii layk dı stoor viç şii vörks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which' Tuzağı: Mağazanın içinde çalışma eylemi gerçekleştiği için edatsız 'which' yerine 'where' gerekir."
      },
      {
        "en": "We like the store where she works.",
        "pron": "vii layk dı stoor veer şii vörks",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "We like the store where works there.",
        "pron": "vii layk dı stoor veer vörks deır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'where' zaten 'orada' anlamını taşıdığı için cümle sonuna tekrar 'there' eklenmez."
      },
      {
        "en": "We like the store who she works.",
        "pron": "vii layk dı stoor huu şii vörks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; mekanlarda eylem yeri için 'where' kullanılır."
      },
      {
        "en": "We liking the store where she works.",
        "pron": "vii LAYking dı stoor veer şii vörks",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'like' durum fiilidir ve yardımcı fiilsiz '-ing' takısıyla çekimlenmez."
      }
    ],
    "expTR": "Bir yer isminin içinde gerçekleşen eylemi ('works') bağlarken 'where' kullanılır ('in which' yoksa tek başına 'which' kullanılmaz).",
    "expEN": "Use 'where' when an action happens inside a place ('works'), rather than bare 'which'.",
    "expUA": "Коли дія відбувається всередині певного місця ('works'), вживається 'where', а не 'which' без прийменника."
  },
  {
    "level": "A1",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi (Non-Defining - , who ... ,)",
    "tr": "Kahvaltı pişiren annem çayı sever.",
    "ua": "Моя́ ма́ма, яка́ готу́є сніда́нок, лю́бить чай.",
    "uaPron": "moYA MAma yaKA hoTUye sniDAnok LYUbıt çay",
    "correctIndex": 3,
    "options": [
      {
        "en": "My mother, that cooks breakfast, loves tea.",
        "pron": "may MAdır, det kuks BREKfıst, lavz tii",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "My mother, which cooks breakfast, loves tea.",
        "pron": "may MAdır, viç kuks BREKfıst, lavz tii",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken virgüllü yapılarda da 'which' değil 'who' kullanılır."
      },
      {
        "en": "My mother, who she cooks, loves tea.",
        "pron": "may MAdır, huu şii kuks, lavz tii",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra tekrar 'she' öznesi eklenmez."
      },
      {
        "en": "My mother, who cooks breakfast, loves tea.",
        "pron": "may MAdır, huu kuks BREKfıst, lavz tii",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "My mother, whose cooks breakfast, loves tea.",
        "pron": "may MAdır, huuz kuks BREKfıst, lavz tii",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sahiplik bildiren 'whose' doğrudan fiilin ('cooks') önüne gelmez; kişi öznesi için 'who' gerekir."
      }
    ],
    "expTR": "İki virgül arasında bilinen bir kişiye ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'who' kullanılır.",
    "expEN": "When adding extra information about a known person between commas (Non-Defining), 'that' is forbidden; always use 'who'.",
    "expUA": "Додаючи додаткову інформацію про відому людину між комами (Non-Defining), вживайте лише 'who' ('that' заборонено)."
  },
  /* ==========================================================================
     15-A1-B1 DEFINING & NON-DEFINING RELATIVE CLAUSES (SIFAT CÜMLECİKLERİ)
     Dosya Adı: relative-clauses-questions.js
     Bölüm: A1 — Paket 4 (Sorular: 16 - 20 / 50)
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (What is the food that...)",
    "tr": "Yediğin yemek nedir?",
    "ua": "Яка́ ї́жа, яку́ ти їси́?",
    "uaPron": "yaKA Yİja yaKU tı yıSI",
    "correctIndex": 0,
    "options": [
      {
        "en": "What is the food that you eat?",
        "pron": "vat iz dı fuud det yuu iit",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "What is the food who you eat?",
        "pron": "vat iz dı fuud huu yuu iit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir varlığı ('food') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "What is the food that eat it?",
        "pron": "vat iz dı fuud det iit it",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten yemeği temsil ettiği için cümle sonuna tekrar 'it' zamiri konulmaz."
      },
      {
        "en": "What is the food where you eat?",
        "pron": "vat iz dı fuud veer yuu iit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı yemek gibi nesneleri nitelemek için kullanılmaz."
      },
      {
        "en": "What the food is that you eat?",
        "pron": "vat dı fuud iz det yuu iit",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- soru cümlelerinde 'is' yardımcı fiili özneden ('the food') önce gelmelidir."
      }
    ],
    "expTR": "Yiyecek ve nesneleri tanımlarken 'that' veya 'which' kullanılır; ilgi cümleciğinin sonunda tekrar 'it' zamiri bırakılmaz.",
    "expEN": "Use 'that' or 'which' to define food and objects, and do not leave a redundant 'it' at the end.",
    "expUA": "Для означення їжі та предметів вживається 'that' або 'which', без зайвого займенника 'it' у кінці."
  },
  {
    "level": "A1",
    "sentenceType": "PLACES_TIME",
    "category": "Sahiplik İlişkisi (Possession - whose)",
    "tr": "Telefonu burada olan erkek kardeşim arıyor.",
    "ua": "Мій брат, чий телефо́н тут, телефону́є.",
    "uaPron": "miy brat çıy teleFON tut telefoNUye",
    "correctIndex": 2,
    "options": [
      {
        "en": "My brother who's phone is here calls.",
        "pron": "may BRAdır huuz foun iz hiır koolz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' ile 'who's' Karışıklığı: 'who's' ('who is / who has') kısaltmasıdır; sahiplik bildirmek için 'whose' yazılmalıdır."
      },
      {
        "en": "My brother which phone is here calls.",
        "pron": "may BRAdır viç foun iz hiır koolz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Kardeşinin telefonu anlamında sahiplik kurmak için 'which' değil 'whose' kullanılır."
      },
      {
        "en": "My brother whose phone is here calls.",
        "pron": "may BRAdır huuz foun iz hiır koolz",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "My brother whose his phone is calls.",
        "pron": "may BRAdır huuz hiz foun iz koolz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' zaten sahiplik bildirdiği için arkasından tekrar 'his' iyelik sıfatı konulmaz."
      },
      {
        "en": "My brother where phone is here calls.",
        "pron": "may BRAdır veer foun iz hiır koolz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı sahiplik ilişkisi kurmak için kullanılmaz."
      }
    ],
    "expTR": "Sahiplik bildirirken 'whose + isim' ('whose phone') kalıbı kullanılır; 'who's' (who is) ile karıştırılmamalıdır.",
    "expEN": "Use 'whose + noun' ('whose phone') to indicate possession; do not confuse it with 'who's' (who is).",
    "expUA": "Для вираження приналежності вживається 'whose + іменник' ('whose phone'); не плутайте з 'who's' (who is)."
  },
  {
    "level": "A1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama (Defining - who / that)",
    "tr": "Odayı temizleyen öğrenci oturuyor.",
    "ua": "У́чень, яки́й прибира́є кімна́ту, сиди́ть.",
    "uaPron": "Uçen yaKIY prıbıRAye kimNAtu sıDİT",
    "correctIndex": 3,
    "options": [
      {
        "en": "The student which cleans the room sits.",
        "pron": "dı STUUdınt viç kliinz dı ruum sits",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "The student who he cleans the room.",
        "pron": "dı STUUdınt huu hii kliinz dı ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'he' zamiri bırakılmaz."
      },
      {
        "en": "The student where cleans the room sits.",
        "pron": "dı STUUdınt veer kliinz dı ruum sits",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "The student who cleans the room sits.",
        "pron": "dı STUUdınt huu kliinz dı ruum sits",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "The student whose cleans the room sits.",
        "pron": "dı STUUdınt huuz kliinz dı ruum sits",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('cleans') önüne gelmez."
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'he/she'."
  },
  {
    "level": "A1",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan İçinde Eylem (Places - where)",
    "tr": "Yemek pişirdiğimiz mutfağı temizliyoruz.",
    "ua": "Ми прибира́ємо ку́хню, де ми готу́ємо.",
    "uaPron": "mı prıbıRAyemo KUHnyu de mı hoTUyemo",
    "correctIndex": 0,
    "options": [
      {
        "en": "We clean the kitchen where we cook.",
        "pron": "vii kliin dı Kİçın veer vii kuk",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "We clean the kitchen which we cook.",
        "pron": "vii kliin dı Kİçın viç vii kuk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which' Tuzağı: Mutfağın içinde pişirme eylemi gerçekleştiği için edatsız 'which' yerine 'where' gerekir."
      },
      {
        "en": "We clean the kitchen where cook there.",
        "pron": "vii kliin dı Kİçın veer kuk deır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'where' zaten 'orada' anlamını taşıdığı için cümle sonuna tekrar 'there' eklenmez."
      },
      {
        "en": "We clean the kitchen who we cook.",
        "pron": "vii kliin dı Kİçın huu vii kuk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; mekanlarda eylem yeri için 'where' kullanılır."
      },
      {
        "en": "We cleaning the kitchen where we cook.",
        "pron": "vii KLİİning dı Kİçın veer vii kuk",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana cümlede yardımcı fiilsiz tek başına '-ing' (cleaning) kullanılmaz; Geniş Zaman için 'We clean' gerekir."
      }
    ],
    "expTR": "Bir yer isminin içinde gerçekleşen eylemi ('cook') bağlarken 'where' kullanılır ('in which' yoksa tek başına 'which' kullanılmaz).",
    "expEN": "Use 'where' when an action happens inside a place ('cook'), rather than bare 'which'.",
    "expUA": "Коли дія відбувається всередині певного місця ('cook'), вживається 'where', а не 'which' без прийменника."
  },
  /* ==========================================================================
     15-A1-B1 DEFINING & NON-DEFINING RELATIVE CLAUSES (SIFAT CÜMLECİKLERİ)
     Dosya Adı: relative-clauses-questions.js
     Bölüm: A1 — Paket 5 (Sorular: 21 - 25 / 50)
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi (Non-Defining - , who ... ,)",
    "tr": "Arabayı yıkayan babam oturuyor.",
    "ua": "Мій та́то, яки́й ми́є маши́ну, сиди́ть.",
    "uaPron": "miy TAto yaKIY MIye maŞInu sıDİT",
    "correctIndex": 2,
    "options": [
      {
        "en": "My father, that washes the car, sits.",
        "pron": "may FAAdır, det VAşız dı kaar, sits",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "My father, which washes the car, sits.",
        "pron": "may FAAdır, viç VAşız dı kaar, sits",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken virgüllü yapılarda da 'which' değil 'who' kullanılır."
      },
      {
        "en": "My father, who washes the car, sits.",
        "pron": "may FAAdır, huu VAşız dı kaar, sits",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "My father, who he washes, sits.",
        "pron": "may FAAdır, huu hii VAşız, sits",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra tekrar 'he' öznesi eklenmez."
      },
      {
        "en": "My father, whose washes the car, sits.",
        "pron": "may FAAdır, huuz VAşız dı kaar, sits",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sahiplik bildiren 'whose' doğrudan fiilin ('washes') önüne gelmez; kişi öznesi için 'who' gerekir."
      }
    ],
    "expTR": "İki virgül arasında bilinen bir kişiye ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'who' kullanılır.",
    "expEN": "When adding extra information about a known person between commas (Non-Defining), 'that' is forbidden; always use 'who'.",
    "expUA": "Додаючи додаткову інформацію про відому людину між комами (Non-Defining), вживайте лише 'who' ('that' заборонено)."
  },
  {
    "level": "A1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (Where is the bread that...)",
    "tr": "Satın aldığın ekmek nerede?",
    "ua": "Де хліб, яки́й ти купу́єш?",
    "uaPron": "de hlib yaKIY tı kuPUyeş",
    "correctIndex": 4,
    "options": [
      {
        "en": "Where is the bread who you buy?",
        "pron": "veer iz dı bred huu yuu bay",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir nesneyi ('bread') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "Where is the bread that buy it?",
        "pron": "veer iz dı bred det bay it",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten ekmeği temsil ettiği için cümle sonuna tekrar 'it' zamiri konulmaz."
      },
      {
        "en": "Where is the bread where you buy?",
        "pron": "veer iz dı bred veer yuu bay",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı ekmek gibi nesneleri nitelemek için kullanılmaz."
      },
      {
        "en": "Where the bread is that you buy?",
        "pron": "veer dı bred iz det yuu bay",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- soru cümlelerinde 'is' yardımcı fiili özneden ('the bread') önce gelmelidir."
      },
      {
        "en": "Where is the bread that you buy?",
        "pron": "veer iz dı bred det yuu bay",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      }
    ],
    "expTR": "Yiyecek ve cansız nesneleri tanımlarken 'that' veya 'which' kullanılır; ilgi cümleciğinin sonunda tekrar 'it' zamiri bırakılmaz.",
    "expEN": "Use 'that' or 'which' to define food and objects, and do not leave a redundant 'it' at the end.",
    "expUA": "Для означення їжі та предметів вживається 'that' або 'which', без зайвого займенника 'it' у кінці."
  },
  {
    "level": "A1",
    "sentenceType": "PLACES_TIME",
    "category": "Zaman Tanımlama (Time - when)",
    "tr": "Oyun oynadığımız sabahı seviyorum.",
    "ua": "Я люблю́ ра́нок, коли́ ми гра́ємо.",
    "uaPron": "ya lyubLYU RAnok koLI mı HRAyemo",
    "correctIndex": 1,
    "options": [
      {
        "en": "I love the morning where we play.",
        "pron": "ay lav dı MOORning veer vii pley",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. Zaman Bağlacı: 'morning' bir mekan değil zaman dilimidir; 'where' yerine 'when' kullanılmalıdır."
      },
      {
        "en": "I love the morning when we play.",
        "pron": "ay lav dı MOORning ven vii pley",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "I love the morning who we play.",
        "pron": "ay lav dı MOORning huu vii pley",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; zaman ifadeleri için 'when' kullanılır."
      },
      {
        "en": "I love the morning when play then.",
        "pron": "ay lav dı MOORning ven pley den",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'when' bağlacı kullanıldığında cümle sonuna tekrar 'then' zarfı eklenmez."
      },
      {
        "en": "I love the morning whose we play.",
        "pron": "ay lav dı MOORning huuz vii pley",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir, zaman bağlacı olarak kullanılmaz."
      }
    ],
    "expTR": "Sabah, akşam veya gün gibi zaman kavramlarını tanımlarken 'when' bağlacı kullanılır ve cümle sonuna tekrar 'then' eklenmez.",
    "expEN": "Use 'when' to define time expressions like 'morning', and never add a redundant 'then' at the end.",
    "expUA": "Для означення часових понять, таких як 'morning', вживається 'when', без зайвого 'then' у кінці."
  },
  {
    "level": "A1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama (Defining - who / that)",
    "tr": "Kapıyı açan çocuk geliyor.",
    "ua": "Дити́на, яка́ відчиня́є две́рі, іде́.",
    "uaPron": "dıTIna yaKA vidçıNYAye DVErı iDE",
    "correctIndex": 1,
    "options": [
      {
        "en": "The child which opens the door comes.",
        "pron": "dı çayld viç OUpınz dı door kamz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "The child who opens the door comes.",
        "pron": "dı çayld huu OUpınz dı door kamz",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "The child who he opens the door.",
        "pron": "dı çayld huu hii OUpınz dı door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'he' zamiri bırakılmaz."
      },
      {
        "en": "The child where opens the door comes.",
        "pron": "dı çayld veer OUpınz dı door kamz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "The child whose opens the door comes.",
        "pron": "dı çayld huuz OUpınz dı door kamz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('opens') önüne gelmez."
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'he/she'."
  },
  /* ==========================================================================
     15-A1-B1 DEFINING & NON-DEFINING RELATIVE CLAUSES (SIFAT CÜMLECİKLERİ)
     Dosya Adı: relative-clauses-questions.js
     Bölüm: A1 — Paket 6 (Sorular: 26 - 30 / 50)
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan İçinde Eylem (Places - where)",
    "tr": "Onun yaşadığı evi görüyorlar.",
    "ua": "Вони́ ба́чать буди́нок, де він живе́.",
    "uaPron": "voNI BAçat buDInok de vin jıVE",
    "correctIndex": 4,
    "options": [
      {
        "en": "They see the house which he lives.",
        "pron": "dey sii dı haus viç hii livz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which' Tuzağı: Evin içinde yaşama eylemi gerçekleştiği için edatsız 'which' yerine 'where' gerekir."
      },
      {
        "en": "They see the house where lives there.",
        "pron": "dey sii dı haus veer livz deır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'where' bağlacı zaten 'orada' anlamını taşıdığı için cümle sonuna tekrar 'there' eklenmez."
      },
      {
        "en": "They see the house who he lives.",
        "pron": "dey sii dı haus huu hii livz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; mekanlarda eylem yeri için 'where' kullanılır."
      },
      {
        "en": "They seeing the house where he lives.",
        "pron": "dey Sİİ-ing dı haus veer hii livz",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana cümlede yardımcı fiilsiz tek başına '-ing' (seeing) kullanılmaz; Geniş Zaman için 'They see' gerekir."
      },
      {
        "en": "They see the house where he lives.",
        "pron": "dey sii dı haus veer hii livz",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      }
    ],
    "expTR": "Bir yer isminin içinde gerçekleşen eylemi ('lives') bağlarken 'where' kullanılır ('in which' yoksa tek başına 'which' kullanılmaz).",
    "expEN": "Use 'where' when an action happens inside a place ('lives'), rather than bare 'which'.",
    "expUA": "Коли дія відбувається всередині певного місця ('lives'), вживається 'where', а не 'which' без прийменника."
  },
  {
    "level": "A1",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi (Non-Defining - , which ... ,)",
    "tr": "Okula giden otobüs bekliyor.",
    "ua": "Авто́бус, яки́й ї́де до шко́ли, чека́є.",
    "uaPron": "avTObus yaKIY Yİde do ŞKOlı çeKAye",
    "correctIndex": 0,
    "options": [
      {
        "en": "The bus, which goes to school, waits.",
        "pron": "dı bas, viç gouz tu skuul, veyts",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "The bus, that goes to school, waits.",
        "pron": "dı bas, det gouz tu skuul, veyts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "The bus, who goes to school, waits.",
        "pron": "dı bas, huu gouz tu skuul, veyts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız araçları ve nesneleri nitelerken 'who' değil 'which' kullanılır."
      },
      {
        "en": "The bus, which it goes, waits.",
        "pron": "dı bas, viç it gouz, veyts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'which' bağlacından sonra tekrar 'it' öznesi eklenmez."
      },
      {
        "en": "The bus, where goes to school, waits.",
        "pron": "dı bas, veer gouz tu skuul, veyts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı araçları veya nesneleri özne olarak nitelemek için kullanılmaz."
      }
    ],
    "expTR": "İki virgül arasında bilinen bir araca veya nesneye ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'which' kullanılır.",
    "expEN": "When adding extra information about a known vehicle or object between commas (Non-Defining), 'that' is forbidden; always use 'which'.",
    "expUA": "Додаючи додаткову інформацію про відомий транспорт або предмет між комами (Non-Defining), вживайте лише 'which' ('that' заборонено)."
  },
  {
    "level": "A1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (Where is the money that...)",
    "tr": "Ödediğin para nerede?",
    "ua": "Де гро́ші, які́ ти пла́тиш?",
    "uaPron": "de HROşi yaKİ tı PLAtış",
    "correctIndex": 3,
    "options": [
      {
        "en": "Where is the money who you pay?",
        "pron": "veer iz dı MAni huu yuu pey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir varlığı ('money') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "Where is the money that pay it?",
        "pron": "veer iz dı MAni det pey it",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten parayı temsil ettiği için cümle sonuna tekrar 'it' zamiri konulmaz."
      },
      {
        "en": "Where is the money where you pay?",
        "pron": "veer iz dı MAni veer yuu pey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı para gibi nesneleri nitelemek için kullanılmaz."
      },
      {
        "en": "Where is the money that you pay?",
        "pron": "veer iz dı MAni det yuu pey",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "Where the money is that you pay?",
        "pron": "veer dı MAni iz det yuu pey",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- soru cümlelerinde 'is' yardımcı fiili özneden ('the money') önce gelmelidir."
      }
    ],
    "expTR": "Para ve cansız nesneleri tanımlarken 'that' veya 'which' kullanılır; ilgi cümleciğinin sonunda tekrar 'it' zamiri bırakılmaz.",
    "expEN": "Use 'that' or 'which' to define money and objects, and do not leave a redundant 'it' at the end.",
    "expUA": "Для означення грошей та предметів вживається 'that' або 'which', без зайвого займенника 'it' у кінці."
  },
  {
    "level": "A1",
    "sentenceType": "PLACES_TIME",
    "category": "Zaman Tanımlama (Time - when)",
    "tr": "Ders çalıştığımız akşamı seviyorum.",
    "ua": "Мені́ подо́бається ве́чір, коли́ ми вчимо́ся.",
    "uaPron": "meNİ poDObayetsya VEçir koLI mı vçıMOSya",
    "correctIndex": 2,
    "options": [
      {
        "en": "I like the evening where we study.",
        "pron": "ay layk di İİVning veer vii STAdi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. Zaman Bağlacı: 'evening' bir mekan değil zaman dilimidir; 'where' yerine 'when' kullanılmalıdır."
      },
      {
        "en": "I like the evening who we study.",
        "pron": "ay layk di İİVning huu vii STAdi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; zaman ifadeleri için 'when' kullanılır."
      },
      {
        "en": "I like the evening when we study.",
        "pron": "ay layk di İİVning ven vii STAdi",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "I like the evening when study then.",
        "pron": "ay layk di İİVning ven STAdi den",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'when' bağlacı kullanıldığında cümle sonuna tekrar 'then' zarfı eklenmez."
      },
      {
        "en": "I like the evening whose we study.",
        "pron": "ay layk di İİVning huuz vii STAdi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir, zaman bağlacı olarak kullanılmaz."
      }
    ],
    "expTR": "Akşam, sabah veya gün gibi zaman kavramlarını tanımlarken 'when' bağlacı kullanılır ve cümle sonuna tekrar 'then' eklenmez.",
    "expEN": "Use 'when' to define time expressions like 'evening', and never add a redundant 'then' at the end.",
    "expUA": "Для означення часових понять, таких як 'evening', вживається 'when', без зайвого 'then' у кінці."
  },
  /* ==========================================================================
     15-A1-B1 DEFINING & NON-DEFINING RELATIVE CLAUSES (SIFAT CÜMLECİKLERİ)
     Dosya Adı: relative-clauses-questions.js
     Bölüm: A1 — Paket 7 (Sorular: 31 - 35 / 50)
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama (Defining - who / that)",
    "tr": "Pencereyi kapatan öğretmen oturuyor.",
    "ua": "Вчи́тель, яки́й зачиня́є вікно́, сиди́ть.",
    "uaPron": "VÇItel yaKIY zaçıNYAye vikNO sıDİT",
    "correctIndex": 4,
    "options": [
      {
        "en": "The teacher which closes the window sits.",
        "pron": "dı Tİİçır viç KLOUzız dı VİNdou sits",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "The teacher who he closes the window.",
        "pron": "dı Tİİçır huu hii KLOUzız dı VİNdou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'he' zamiri bırakılmaz."
      },
      {
        "en": "The teacher where closes the window sits.",
        "pron": "dı Tİİçır veer KLOUzız dı VİNdou sits",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "The teacher whose closes the window sits.",
        "pron": "dı Tİİçır huuz KLOUzız dı VİNdou sits",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('closes') önüne gelmez."
      },
      {
        "en": "The teacher who closes the window sits.",
        "pron": "dı Tİİçır huu KLOUzız dı VİNdou sits",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'he/she'."
  },
  {
    "level": "A1",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan İçinde Eylem (Places - where)",
    "tr": "Yaşadığımız şehri seviyoruz.",
    "ua": "Ми лю́бимо мі́сто, де ми живе́мо.",
    "uaPron": "mı LYUbımo MİSto de mı jıVEmo",
    "correctIndex": 0,
    "options": [
      {
        "en": "We love the city where we live.",
        "pron": "vii lav dı Sİti veer vii liv",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "We love the city which we live.",
        "pron": "vii lav dı Sİti viç vii liv",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which' Tuzağı: Şehrin içinde yaşama eylemi gerçekleştiği için edatsız 'which' yerine 'where' gerekir."
      },
      {
        "en": "We love the city where live there.",
        "pron": "vii lav dı Sİti veer liv deır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'where' zaten 'orada' anlamını taşıdığı için cümle sonuna tekrar 'there' eklenmez."
      },
      {
        "en": "We love the city who we live.",
        "pron": "vii lav dı Sİti huu vii liv",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; mekanlarda eylem yeri için 'where' kullanılır."
      },
      {
        "en": "We loving the city where we live.",
        "pron": "vii LAving dı Sİti veer vii liv",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'love' durum fiilidir ve yardımcı fiilsiz '-ing' takısıyla çekimlenmez."
      }
    ],
    "expTR": "Bir yer isminin içinde gerçekleşen eylemi ('live') bağlarken 'where' kullanılır ('in which' yoksa tek başına 'which' kullanılmaz).",
    "expEN": "Use 'where' when an action happens inside a place ('live'), rather than bare 'which'.",
    "expUA": "Коли дія відбувається всередині певного місця ('live'), вживається 'where', а не 'which' без прийменника."
  },
  {
    "level": "A1",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi (Non-Defining - , who ... ,)",
    "tr": "Burada çalışan doktor ayakta duruyor.",
    "ua": "Лі́кар, яки́й працю́є тут, стої́ть.",
    "uaPron": "Lİkar yaKIY praTSYUye tut stoYİT",
    "correctIndex": 2,
    "options": [
      {
        "en": "The doctor, that works here, stands.",
        "pron": "dı DAKtır, det vörks hiır, stendz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "The doctor, which works here, stands.",
        "pron": "dı DAKtır, viç vörks hiır, stendz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken virgüllü yapılarda da 'which' değil 'who' kullanılır."
      },
      {
        "en": "The doctor, who works here, stands.",
        "pron": "dı DAKtır, huu vörks hiır, stendz",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "The doctor, who he works, stands.",
        "pron": "dı DAKtır, huu hii vörks, stendz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra tekrar 'he' öznesi eklenmez."
      },
      {
        "en": "The doctor, whose works here, stands.",
        "pron": "dı DAKtır, huuz vörks hiır, stendz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sahiplik bildiren 'whose' doğrudan fiilin ('works') önüne gelmez; kişi öznesi için 'who' gerekir."
      }
    ],
    "expTR": "İki virgül arasında bilinen bir kişiye ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'who' kullanılır.",
    "expEN": "When adding extra information about a known person between commas (Non-Defining), 'that' is forbidden; always use 'who'.",
    "expUA": "Додаючи додаткову інформацію про відому людину між комами (Non-Defining), вживайте лише 'who' ('that' заборонено)."
  },
  {
    "level": "A1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (Where is the coffee that...)",
    "tr": "İstediğin kahve nerede?",
    "ua": "Де ка́ва, яку́ ти хо́чеш?",
    "uaPron": "de KAva yaKU tı HOçeş",
    "correctIndex": 1,
    "options": [
      {
        "en": "Where is the coffee who you want?",
        "pron": "veer iz dı KOfi huu yuu vant",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir içeceği ('coffee') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "Where is the coffee that you want?",
        "pron": "veer iz dı KOfi det yuu vant",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "Where is the coffee that want it?",
        "pron": "veer iz dı KOfi det vant it",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten kahveyi temsil ettiği için cümle sonuna tekrar 'it' zamiri konulmaz."
      },
      {
        "en": "Where is the coffee where you want?",
        "pron": "veer iz dı KOfi veer yuu vant",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı kahve gibi nesneleri nitelemek için kullanılmaz."
      },
      {
        "en": "Where the coffee is that you want?",
        "pron": "veer dı KOfi iz det yuu vant",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- soru cümlelerinde 'is' yardımcı fiili özneden ('the coffee') önce gelmelidir."
      }
    ],
    "expTR": "İçecek ve cansız nesneleri tanımlarken 'that' veya 'which' kullanılır; ilgi cümleciğinin sonunda tekrar 'it' zamiri bırakılmaz.",
    "expEN": "Use 'that' or 'which' to define drinks and objects, and do not leave a redundant 'it' at the end.",
    "expUA": "Для означення напоїв і предметів вживається 'that' або 'which', без зайвого займенника 'it' у кінці."
  },
  {
    "level": "A1",
    "sentenceType": "PLACES_TIME",
    "category": "Sahiplik İlişkisi (Possession - whose)",
    "tr": "Çantası burada olan çocuk bakıyor.",
    "ua": "Дити́на, чия́ су́мка тут, ди́виться.",
    "uaPron": "dıTIna çıYA SUMka tut DIvıtsya",
    "correctIndex": 3,
    "options": [
      {
        "en": "The child who's bag is here looks.",
        "pron": "dı çayld huuz beg iz hiır luks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' ile 'who's' Karışıklığı: 'who's' ('who is / who has') kısaltmasıdır; sahiplik bildirmek için 'whose' yazılmalıdır."
      },
      {
        "en": "The child which bag is here looks.",
        "pron": "dı çayld viç beg iz hiır luks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Çocuğun çantası anlamında sahiplik kurmak için 'which' değil 'whose' kullanılır."
      },
      {
        "en": "The child whose his bag is looks.",
        "pron": "dı çayld huuz hiz beg iz luks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' zaten sahiplik bildirdiği için arkasından tekrar 'his' iyelik sıfatı konulmaz."
      },
      {
        "en": "The child whose bag is here looks.",
        "pron": "dı çayld huuz beg iz hiır luks",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "The child where bag is here looks.",
        "pron": "dı çayld veer beg iz hiır luks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı sahiplik ilişkisi kurmak için kullanılmaz."
      }
    ],
    "expTR": "Sahiplik bildirirken 'whose + isim' ('whose bag') kalıbı kullanılır; 'who's' (who is) ile karıştırılmamalıdır.",
    "expEN": "Use 'whose + noun' ('whose bag') to indicate possession; do not confuse it with 'who's' (who is).",
    "expUA": "Для вираження приналежності вживається 'whose + іменник' ('whose bag'); не плутайте з 'who's' (who is)."
  },
  {
    "level": "A1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama (Defining - who / that)",
    "tr": "Kediyi izleyen kız kardeşim yürüyor.",
    "ua": "Моя́ сестра́, яка́ ди́виться на кота́, іде́.",
    "uaPron": "moYA sesTRA yaKA DIvıtsya na koTA iDE",
    "correctIndex": 0,
    "options": [
      {
        "en": "My sister who watches the cat walks.",
        "pron": "may SİStır huu VAçız dı ket vooks",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "My sister which watches the cat walks.",
        "pron": "may SİStır viç VAçız dı ket vooks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "My sister who she watches the cat.",
        "pron": "may SİStır huu şii VAçız dı ket",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'she' zamiri bırakılmaz."
      },
      {
        "en": "My sister where watches the cat walks.",
        "pron": "may SİStır veer VAçız dı ket vooks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "My sister whose watches the cat walks.",
        "pron": "may SİStır huuz VAçız dı ket vooks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('watches') önüne gelmez."
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'he/she'."
  },
  {
    "level": "A1",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan İçinde Eylem (Places - where)",
    "tr": "Ders çalıştığımız sınıfı biliyorlar.",
    "ua": "Вони́ зна́ють клас, де ми вчимо́ся.",
    "uaPron": "voNI ZNAyut klas de mı vçıMOSya",
    "correctIndex": 3,
    "options": [
      {
        "en": "They know the class which we study.",
        "pron": "dey nou dı kles viç vii STAdi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which' Tuzağı: Sınıfın içinde ders çalışma eylemi gerçekleştiği için edatsız 'which' yerine 'where' gerekir."
      },
      {
        "en": "They know the class where study there.",
        "pron": "dey nou dı kles veer STAdi deır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'where' zaten 'orada' anlamını taşıdığı için cümle sonuna tekrar 'there' eklenmez."
      },
      {
        "en": "They know the class who we study.",
        "pron": "dey nou dı kles huu vii STAdi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; mekanlarda eylem yeri için 'where' kullanılır."
      },
      {
        "en": "They know the class where we study.",
        "pron": "dey nou dı kles veer vii STAdi",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "They knowing the class where we study.",
        "pron": "dey NOUing dı kles veer vii STAdi",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'know' durum fiilidir (Stative Verb) ve yardımcı fiilsiz '-ing' takısıyla çekimlenmez."
      }
    ],
    "expTR": "Bir yer isminin içinde gerçekleşen eylemi ('study') bağlarken 'where' kullanılır ('in which' yoksa tek başına 'which' kullanılmaz).",
    "expEN": "Use 'where' when an action happens inside a place ('study'), rather than bare 'which'.",
    "expUA": "Коли дія відбувається всередині певного місця ('study'), вживається 'where', а не 'which' без прийменника."
  },
  {
    "level": "A1",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi (Non-Defining - , who ... ,)",
    "tr": "Dinleyen arkadaşım kitabı okuyor.",
    "ua": "Мій друг, яки́й слу́хає, чита́є кни́гу.",
    "uaPron": "miy druh yaKIY SLUhaye çıTAye KNIhu",
    "correctIndex": 1,
    "options": [
      {
        "en": "My friend, that listens, reads the book.",
        "pron": "may frend, det Lİsınz, riidz dı buk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "My friend, who listens, reads the book.",
        "pron": "may frend, huu Lİsınz, riidz dı buk",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "My friend, which listens, reads the book.",
        "pron": "may frend, viç Lİsınz, riidz dı buk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken virgüllü yapılarda da 'which' değil 'who' kullanılır."
      },
      {
        "en": "My friend, who he listens, reads.",
        "pron": "may frend, huu hii Lİsınz, riidz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra tekrar 'he' öznesi eklenmez."
      },
      {
        "en": "My friend, whose listens, reads the book.",
        "pron": "may frend, huuz Lİsınz, riidz dı buk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sahiplik bildiren 'whose' doğrudan fiilin ('listens') önüne gelmez; kişi öznesi için 'who' gerekir."
      }
    ],
    "expTR": "İki virgül arasında bilinen bir kişiye ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'who' kullanılır.",
    "expEN": "When adding extra information about a known person between commas (Non-Defining), 'that' is forbidden; always use 'who'.",
    "expUA": "Додаючи додаткову інформацію про відому людину між комами (Non-Defining), вживайте лише 'who' ('that' заборонено)."
  },
  {
    "level": "A1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (Where is the pen that...)",
    "tr": "İhtiyacın olan kalem nerede?",
    "ua": "Де ру́чка, яка́ тобі́ потрі́бна?",
    "uaPron": "de RUÇka yaKA toBİ potRİBna",
    "correctIndex": 4,
    "options": [
      {
        "en": "Where is the pen who you need?",
        "pron": "veer iz dı pen huu yuu niid",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir nesneyi ('pen') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "Where is the pen that need it?",
        "pron": "veer iz dı pen det niid it",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten kalemi temsil ettiği için cümle sonuna tekrar 'it' zamiri konulmaz."
      },
      {
        "en": "Where is the pen where you need?",
        "pron": "veer iz dı pen veer yuu niid",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı kalem gibi nesneleri nitelemek için kullanılmaz."
      },
      {
        "en": "Where the pen is that you need?",
        "pron": "veer dı pen iz det yuu niid",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- soru cümlelerinde 'is' yardımcı fiili özneden ('the pen') önce gelmelidir."
      },
      {
        "en": "Where is the pen that you need?",
        "pron": "veer iz dı pen det yuu niid",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      }
    ],
    "expTR": "Kalem ve cansız nesneleri tanımlarken 'that' veya 'which' kullanılır; ilgi cümleciğinin sonunda tekrar 'it' zamiri bırakılmaz.",
    "expEN": "Use 'that' or 'which' to define pens and objects, and do not leave a redundant 'it' at the end.",
    "expUA": "Для означення ручки та предметів вживається 'that' або 'which', без зайвого займенника 'it' у кінці."
  },
  /* ==========================================================================
     15-A1-B1 DEFINING & NON-DEFINING RELATIVE CLAUSES (SIFAT CÜMLECİKLERİ)
     Dosya Adı: relative-clauses-questions.js
     Bölüm: A1 — Paket 9 (Sorular: 41 - 45 / 50)
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "PLACES_TIME",
    "category": "Sahiplik İlişkisi (Possession - whose)",
    "tr": "Yemeği burada olan köpek yiyor.",
    "ua": "Соба́ка, чия́ ї́жа тут, їсть.",
    "uaPron": "soBAka çıYA Yİja tut yist",
    "correctIndex": 2,
    "options": [
      {
        "en": "The dog who's food is here eats.",
        "pron": "dı dog huuz fuud iz hiır iits",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' ile 'who's' Karışıklığı: 'who's' ('who is / who has') kısaltmasıdır; sahiplik bildirmek için 'whose' yazılmalıdır."
      },
      {
        "en": "The dog which food is here eats.",
        "pron": "dı dog viç fuud iz hiır iits",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Köpeğin yemeği anlamında sahiplik kurmak için 'which' değil 'whose' kullanılır."
      },
      {
        "en": "The dog whose food is here eats.",
        "pron": "dı dog huuz fuud iz hiır iits",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "The dog whose its food is eats.",
        "pron": "dı dog huuz its fuud iz iits",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' zaten sahiplik bildirdiği için arkasından tekrar 'its' iyelik sıfatı konulmaz."
      },
      {
        "en": "The dog where food is here eats.",
        "pron": "dı dog veer fuud iz hiır iits",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı sahiplik ilişkisi kurmak için kullanılmaz."
      }
    ],
    "expTR": "Sahiplik bildirirken 'whose + isim' ('whose food') kalıbı kullanılır; 'who's' (who is) ile karıştırılmamalıdır.",
    "expEN": "Use 'whose + noun' ('whose food') to indicate possession; do not confuse it with 'who's' (who is).",
    "expUA": "Для вираження приналежності вживається 'whose + іменник' ('whose food'); не плутайте з 'who's' (who is)."
  },
  {
    "level": "A1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama (Defining - who / that)",
    "tr": "Mektubu yazan erkek kardeşim bekliyor.",
    "ua": "Мій брат, яки́й пи́ше листа́, чека́є.",
    "uaPron": "miy brat yaKIY PIşe lısTA çeKAye",
    "correctIndex": 2,
    "options": [
      {
        "en": "My brother which writes the book waits.",
        "pron": "may BRAdır viç rayts dı buk veyts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "My brother who he writes the book.",
        "pron": "may BRAdır huu hii rayts dı buk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'he' zamiri bırakılmaz."
      },
      {
        "en": "My brother who writes the book waits.",
        "pron": "may BRAdır huu rayts dı buk veyts",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "My brother where writes the book waits.",
        "pron": "may BRAdır veer rayts dı buk veyts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "My brother whose writes the book waits.",
        "pron": "may BRAdır huuz rayts dı buk veyts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('writes') önüne gelmez."
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'he/she'."
  },
  {
    "level": "A1",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan İçinde Eylem (Places - where)",
    "tr": "Uyudukları odayı temizliyoruz.",
    "ua": "Ми прибира́ємо кімна́ту, де вони́ сплять.",
    "uaPron": "mı prıbıRAyemo kimNAtu de voNI splyat",
    "correctIndex": 4,
    "options": [
      {
        "en": "We clean the room which they sleep.",
        "pron": "vii kliin dı ruum viç dey sliip",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which' Tuzağı: Odanın içinde uyuma eylemi gerçekleştiği için edatsız 'which' yerine 'where' gerekir."
      },
      {
        "en": "We clean the room where sleep there.",
        "pron": "vii kliin dı ruum veer sliip deır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'where' zaten 'orada' anlamını taşıdığı için cümle sonuna tekrar 'there' eklenmez."
      },
      {
        "en": "We clean the room who they sleep.",
        "pron": "vii kliin dı ruum huu dey sliip",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; mekanlarda eylem yeri için 'where' kullanılır."
      },
      {
        "en": "We cleaning the room where they sleep.",
        "pron": "vii KLİİning dı ruum veer dey sliip",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana cümlede yardımcı fiilsiz tek başına '-ing' (cleaning) kullanılmaz; Geniş Zaman için 'We clean' gerekir."
      },
      {
        "en": "We clean the room where they sleep.",
        "pron": "vii kliin dı ruum veer dey sliip",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      }
    ],
    "expTR": "Bir yer isminin içinde gerçekleşen eylemi ('sleep') bağlarken 'where' kullanılır ('in which' yoksa tek başına 'which' kullanılmaz).",
    "expEN": "Use 'where' when an action happens inside a place ('sleep'), rather than bare 'which'.",
    "expUA": "Коли дія відбувається всередині певного місця ('sleep'), вживається 'where', а не 'which' без прийменника."
  },
  {
    "level": "A1",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi (Non-Defining - , which ... ,)",
    "tr": "Burada duran araba bugün temiz.",
    "ua": "Маши́на, яка́ стої́ть тут, сього́дні чи́ста.",
    "uaPron": "maŞIna yaKA stoYİT tut syoHODni ÇISta",
    "correctIndex": 0,
    "options": [
      {
        "en": "The car, which stands here, is clean.",
        "pron": "dı kaar, viç stendz hiır, iz kliin",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "The car, that stands here, is clean.",
        "pron": "dı kaar, det stendz hiır, iz kliin",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "The car, who stands here, is clean.",
        "pron": "dı kaar, huu stendz hiır, iz kliin",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız araçları ve nesneleri nitelerken 'who' değil 'which' kullanılır."
      },
      {
        "en": "The car, which it stands, is clean.",
        "pron": "dı kaar, viç it stendz, iz kliin",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'which' bağlacından sonra tekrar 'it' öznesi eklenmez."
      },
      {
        "en": "The car, where stands here, is clean.",
        "pron": "dı kaar, veer stendz hiır, iz kliin",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı araçları veya nesneleri özne olarak nitelemek için kullanılmaz."
      }
    ],
    "expTR": "İki virgül arasında bilinen bir araca veya nesneye ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'which' kullanılır.",
    "expEN": "When adding extra information about a known vehicle or object between commas (Non-Defining), 'that' is forbidden; always use 'which'.",
    "expUA": "Додаючи додаткову інформацію про відомий транспорт або предмет між комами (Non-Defining), вживайте лише 'which' ('that' заборонено)."
  },
  /* ==========================================================================
     15-A1-B1 DEFINING & NON-DEFINING RELATIVE CLAUSES (SIFAT CÜMLECİKLERİ)
     Dosya Adı: relative-clauses-questions.js
     Bölüm: A1 — Paket 10 (Sorular: 46 - 50 / 50) — A1 TAMAMLANDI
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (Where is the table that...)",
    "tr": "Yıkadığın masa nerede?",
    "ua": "Де стіл, яки́й ти ми́єш?",
    "uaPron": "de stil yaKIY tı MIyeş",
    "correctIndex": 1,
    "options": [
      {
        "en": "Where is the table who you wash?",
        "pron": "veer iz dı TEYbıl huu yuu vaş",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir eşyayı ('table') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "Where is the table that you wash?",
        "pron": "veer iz dı TEYbıl det yuu vaş",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "Where is the table that wash it?",
        "pron": "veer iz dı TEYbıl det vaş it",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten masayı temsil ettiği için cümle sonuna tekrar 'it' zamiri konulmaz."
      },
      {
        "en": "Where is the table where you wash?",
        "pron": "veer iz dı TEYbıl veer yuu vaş",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı masa gibi eşyaları nitelemek için kullanılmaz."
      },
      {
        "en": "Where the table is that you wash?",
        "pron": "veer dı TEYbıl iz det yuu vaş",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- soru cümlelerinde 'is' yardımcı fiili özneden ('the table') önce gelmelidir."
      }
    ],
    "expTR": "Masa ve eşyaları tanımlarken 'that' veya 'which' kullanılır; ilgi cümleciğinin sonunda tekrar 'it' zamiri bırakılmaz.",
    "expEN": "Use 'that' or 'which' to define tables and objects, and do not leave a redundant 'it' at the end.",
    "expUA": "Для означення столу та предметів вживається 'that' або 'which', без зайвого займенника 'it' у кінці."
  },
  {
    "level": "A1",
    "sentenceType": "PLACES_TIME",
    "category": "Sahiplik İlişkisi (Possession - whose)",
    "tr": "Yatağı burada olan kız kardeşim uyuyor.",
    "ua": "Моя́ сестра́, чиє́ лі́жко тут, спить.",
    "uaPron": "moYA sesTRA çıYE LİJko tut spıt",
    "correctIndex": 3,
    "options": [
      {
        "en": "My sister who's bed is here sleeps.",
        "pron": "may SİStır huuz bed iz hiır sliips",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' ile 'who's' Karışıklığı: 'who's' ('who is / who has') kısaltmasıdır; sahiplik bildirmek için 'whose' yazılmalıdır."
      },
      {
        "en": "My sister which bed is here sleeps.",
        "pron": "may SİStır viç bed iz hiır sliips",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Kardeşinin yatağı anlamında sahiplik kurmak için 'which' değil 'whose' kullanılır."
      },
      {
        "en": "My sister whose her bed is sleeps.",
        "pron": "may SİStır huuz hör bed iz sliips",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' zaten sahiplik bildirdiği için arkasından tekrar 'her' iyelik sıfatı konulmaz."
      },
      {
        "en": "My sister whose bed is here sleeps.",
        "pron": "may SİStır huuz bed iz hiır sliips",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "My sister where bed is here sleeps.",
        "pron": "may SİStır veer bed iz hiır sliips",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı sahiplik ilişkisi kurmak için kullanılmaz."
      }
    ],
    "expTR": "Sahiplik bildirirken 'whose + isim' ('whose bed') kalıbı kullanılır; 'who's' (who is) ile karıştırılmamalıdır.",
    "expEN": "Use 'whose + noun' ('whose bed') to indicate possession; do not confuse it with 'who's' (who is).",
    "expUA": "Для вираження приналежності вживається 'whose + іменник' ('whose bed'); не плутайте з 'who's' (who is)."
  },
  {
    "level": "A1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama (Defining - who / that)",
    "tr": "Annemi arayan doktor çalışıyor.",
    "ua": "Лі́кар, яки́й телефону́є мої́й ма́мі, працю́є.",
    "uaPron": "Lİkar yaKIY telefoNUye moYİY MAmi praTSYUye",
    "correctIndex": 3,
    "options": [
      {
        "en": "The doctor which calls my mother works.",
        "pron": "dı DAKtır viç koolz may MAdır vörks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "The doctor who he calls my mother.",
        "pron": "dı DAKtır huu hii koolz may MAdır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'he' zamiri bırakılmaz."
      },
      {
        "en": "The doctor where calls my mother works.",
        "pron": "dı DAKtır veer koolz may MAdır vörks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "The doctor who calls my mother works.",
        "pron": "dı DAKtır huu koolz may MAdır vörks",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "The doctor whose calls my mother works.",
        "pron": "dı DAKtır huuz koolz may MAdır vörks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('calls') önüne gelmez."
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'he/she'."
  },
  {
    "level": "A1",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan İçinde Eylem (Places - where)",
    "tr": "Onların yürüdüğü sokağı görüyoruz.",
    "ua": "Ми ба́чимо ву́лицю, де вони́ гуля́ють.",
    "uaPron": "mı BAçımo VUlıtsyu de voNI huLYAyut",
    "correctIndex": 0,
    "options": [
      {
        "en": "We see the street where they walk.",
        "pron": "vii sii dı striit veer dey vook",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "We see the street which they walk.",
        "pron": "vii sii dı striit viç dey vook",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which' Tuzağı: Sokağın içinde yürüme eylemi gerçekleştiği için edatsız 'which' yerine 'where' gerekir."
      },
      {
        "en": "We see the street where walk there.",
        "pron": "vii sii dı striit veer vook deır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'where' zaten 'orada' anlamını taşıdığı için cümle sonuna tekrar 'there' eklenmez."
      },
      {
        "en": "We see the street who they walk.",
        "pron": "vii sii dı striit huu dey vook",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; mekanlarda eylem yeri için 'where' kullanılır."
      },
      {
        "en": "We seeing the street where they walk.",
        "pron": "vii Sİİ-ing dı striit veer dey vook",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'see' durum fiilidir (Stative Verb) ve yardımcı fiilsiz '-ing' takısıyla çekimlenmez."
      }
    ],
    "expTR": "Bir yer isminin içinde gerçekleşen eylemi ('walk') bağlarken 'where' kullanılır ('in which' yoksa tek başına 'which' kullanılmaz).",
    "expEN": "Use 'where' when an action happens inside a place ('walk'), rather than bare 'which'.",
    "expUA": "Коли дія відбувається всередині певного місця ('walk'), вживається 'where', а не 'which' без прийменника."
  },
  /* ==========================================================================
     15-A1-B1 DEFINING & NON-DEFINING RELATIVE CLAUSES (SIFAT CÜMLECİKLERİ)
     Dosya Adı: relative-clauses-questions.js
     Bölüm: A2 — Paket 1 (Sorular: 1 - 5 / 50)
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi (Non-Defining - , who ... ,)",
    "tr": "Kahve içen babam bugün okuyor.",
    "ua": "Мій та́то, яки́й п'є ка́ву, сього́дні чита́є.",
    "uaPron": "miy TAto yaKIY pye KAvu syoHODni çıTAye",
    "correctIndex": 4,
    "options": [
      {
        "en": "My father, that drinks coffee, reads today.",
        "pron": "may FAAdır, det drinks KOfi, riidz tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "My father, which drinks coffee, reads today.",
        "pron": "may FAAdır, viç drinks KOfi, riidz tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken virgüllü yapılarda da 'which' değil 'who' kullanılır."
      },
      {
        "en": "My father, who he drinks coffee, reads.",
        "pron": "may FAAdır, huu hii drinks KOfi, riidz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra tekrar 'he' öznesi eklenmez."
      },
      {
        "en": "My father, whose drinks coffee, reads today.",
        "pron": "may FAAdır, huuz drinks KOfi, riidz tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sahiplik bildiren 'whose' doğrudan fiilin ('drinks') önüne gelmez; kişi öznesi için 'who' gerekir."
      },
      {
        "en": "My father, who drinks coffee, reads today.",
        "pron": "may FAAdır, huu drinks KOfi, riidz tıDEY",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      }
    ],
    "expTR": "İki virgül arasında bilinen bir kişiye ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'who' kullanılır.",
    "expEN": "When adding extra information about a known person between commas (Non-Defining), 'that' is forbidden; always use 'who'.",
    "expUA": "Додаючи додаткову інформацію про відому людину між комами (Non-Defining), вживайте лише 'who' ('that' заборонено)."
  },
  {
    "level": "A1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (Where is the chair that...)",
    "tr": "İhtiyacın olan sandalye nerede?",
    "ua": "Де стіле́ць, яки́й тобі́ потрі́бен?",
    "uaPron": "de stiLETS yaKIY toBİ potRİben",
    "correctIndex": 1,
    "options": [
      {
        "en": "Where is the chair who you need?",
        "pron": "veer iz dı çeır huu yuu niid",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir eşyayı ('chair') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "Where is the chair that you need?",
        "pron": "veer iz dı çeır det yuu niid",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "Where is the chair that need it?",
        "pron": "veer iz dı çeır det niid it",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten sandalyeyi temsil ettiği için cümle sonuna tekrar 'it' zamiri konulmaz."
      },
      {
        "en": "Where is the chair where you need?",
        "pron": "veer iz dı çeır veer yuu niid",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı sandalye gibi eşyaları nitelemek için kullanılmaz."
      },
      {
        "en": "Where the chair is that you need?",
        "pron": "veer dı çeır iz det yuu niid",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- soru cümlelerinde 'is' yardımcı fiili özneden ('the chair') önce gelmelidir."
      }
    ],
    "expTR": "Sandalye ve eşyaları tanımlarken 'that' veya 'which' kullanılır; ilgi cümleciğinin sonunda tekrar 'it' zamiri bırakılmaz.",
    "expEN": "Use 'that' or 'which' to define chairs and objects, and do not leave a redundant 'it' at the end.",
    "expUA": "Для означення стільця та предметів вживається 'that' або 'which', без зайвого займенника 'it' у кінці."
  },
  {
    "level": "A1",
    "sentenceType": "PLACES_TIME",
    "category": "Sahiplik İlişkisi (Possession - whose)",
    "tr": "Kitabı burada olan öğretmen konuşuyor.",
    "ua": "Вчи́тель, чия́ кни́га тут, гово́рить.",
    "uaPron": "VÇItel çıYA KNIha tut hoVOrıt",
    "correctIndex": 2,
    "options": [
      {
        "en": "The teacher who's book is here speaks.",
        "pron": "dı Tİİçır huuz buk iz hiır spiiks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' ile 'who's' Karışıklığı: 'who's' ('who is / who has') kısaltmasıdır; sahiplik bildirmek için 'whose' yazılmalıdır."
      },
      {
        "en": "The teacher which book is here speaks.",
        "pron": "dı Tİİçır viç buk iz hiır spiiks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Öğretmenin kitabı anlamında sahiplik kurmak için 'which' değil 'whose' kullanılır."
      },
      {
        "en": "The teacher whose book is here speaks.",
        "pron": "dı Tİİçır huuz buk iz hiır spiiks",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "The teacher whose his book is speaks.",
        "pron": "dı Tİİçır huuz hiz buk iz spiiks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' zaten sahiplik bildirdiği için arkasından tekrar 'his' iyelik sıfatı konulmaz."
      },
      {
        "en": "The teacher where book is here speaks.",
        "pron": "dı Tİİçır veer buk iz hiır spiiks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı sahiplik ilişkisi kurmak için kullanılmaz."
      }
    ],
    "expTR": "Sahiplik bildirirken 'whose + isim' ('whose book') kalıbı kullanılır; 'who's' (who is) ile karıştırılmamalıdır.",
    "expEN": "Use 'whose + noun' ('whose book') to indicate possession; do not confuse it with 'who's' (who is).",
    "expUA": "Для вираження приналежності вживається 'whose + іменник' ('whose book'); не плутайте з 'who's' (who is)."
  },
  {
    "level": "A1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama (Defining - who / that)",
    "tr": "Kapıyı açan arkadaşım gülümsüyor.",
    "ua": "Мій друг, яки́й відчиня́є две́рі, стої́ть.",
    "uaPron": "miy druh yaKIY vidçıNYAye DVErı stoYİT",
    "correctIndex": 1,
    "options": [
      {
        "en": "My friend which opens the door stands.",
        "pron": "may frend viç OUpınz dı door stendz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "My friend who opens the door stands.",
        "pron": "may frend huu OUpınz dı door stendz",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "My friend who he opens the door.",
        "pron": "may frend huu hii OUpınz dı door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'he' zamiri bırakılmaz."
      },
      {
        "en": "My friend where opens the door stands.",
        "pron": "may frend veer OUpınz dı door stendz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "My friend whose opens the door stands.",
        "pron": "may frend huuz OUpınz dı door stendz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('opens') önüne gelmez."
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'he/she'."
  },
  /* ==========================================================================
     15-A1-B1 DEFINING & NON-DEFINING RELATIVE CLAUSES (SIFAT CÜMLECİKLERİ)
     Dosya Adı: relative-clauses-questions.js
     Bölüm: A2 — Paket 2 (Sorular: 6 - 10 / 50)
     ========================================================================== */
  {
    "level": "A1",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan İçinde Eylem (Places - where)",
    "tr": "Koştukları parkı seviyoruz.",
    "ua": "Нам подо́бається парк, де вони́ бі́гають.",
    "uaPron": "nam poDObayetsya park de voNI Bİhayut",
    "correctIndex": 4,
    "options": [
      {
        "en": "We like the park which they run.",
        "pron": "vii layk dı paark viç dey ran",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which' Tuzağı: Parkın içinde koşma eylemi gerçekleştiği için edatsız 'which' yerine 'where' gerekir."
      },
      {
        "en": "We like the park where run there.",
        "pron": "vii layk dı paark veer ran deır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'where' zaten 'orada' anlamını taşıdığı için cümle sonuna tekrar 'there' eklenmez."
      },
      {
        "en": "We like the park who they run.",
        "pron": "vii layk dı paark huu dey ran",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; mekanlarda eylem yeri için 'where' kullanılır."
      },
      {
        "en": "We liking the park where they run.",
        "pron": "vii LAYking dı paark veer dey ran",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'like' durum fiilidir (Stative Verb) ve yardımcı fiilsiz '-ing' takısıyla çekimlenmez."
      },
      {
        "en": "We like the park where they run.",
        "pron": "vii layk dı paark veer dey ran",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      }
    ],
    "expTR": "Bir yer isminin içinde gerçekleşen eylemi ('run') bağlarken 'where' kullanılır ('in which' yoksa tek başına 'which' kullanılmaz).",
    "expEN": "Use 'where' when an action happens inside a place ('run'), rather than bare 'which'.",
    "expUA": "Коли дія відбувається всередині певного місця ('run'), вживається 'where', а не 'which' без прийменника."
  },
  {
    "level": "A1",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi (Non-Defining - , who ... ,)",
    "tr": "Öğle yemeği pişiren annem bekliyor.",
    "ua": "Моя́ ма́ма, яка́ готу́є обі́д, чека́є.",
    "uaPron": "moYA MAma yaKA hoTUye oBİD çeKAye",
    "correctIndex": 0,
    "options": [
      {
        "en": "My mother, who cooks lunch, waits.",
        "pron": "may MAdır, huu kuks lanç, veyts",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "My mother, that cooks lunch, waits.",
        "pron": "may MAdır, det kuks lanç, veyts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "My mother, which cooks lunch, waits.",
        "pron": "may MAdır, viç kuks lanç, veyts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken virgüllü yapılarda da 'which' değil 'who' kullanılır."
      },
      {
        "en": "My mother, who she cooks lunch, waits.",
        "pron": "may MAdır, huu şii kuks lanç, veyts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra tekrar 'she' öznesi eklenmez."
      },
      {
        "en": "My mother, whose cooks lunch, waits.",
        "pron": "may MAdır, huuz kuks lanç, veyts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sahiplik bildiren 'whose' doğrudan fiilin ('cooks') önüne gelmez; kişi öznesi için 'who' gerekir."
      }
    ],
    "expTR": "İki virgül arasında bilinen bir kişiye ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'who' kullanılır.",
    "expEN": "When adding extra information about a known person between commas (Non-Defining), 'that' is forbidden; always use 'who'.",
    "expUA": "Додаючи додаткову інформацію про відому людину між комами (Non-Defining), вживайте лише 'who' ('that' заборонено)."
  },
  {
    "level": "A1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (Where is the bag that...)",
    "tr": "İhtiyacın olan çanta nerede?",
    "ua": "Де су́мка, яка́ тобі́ потрі́бна?",
    "uaPron": "de SUMka yaKA toBİ potRİBna",
    "correctIndex": 3,
    "options": [
      {
        "en": "Where is the bag who you need?",
        "pron": "veer iz dı beg huu yuu niid",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir eşyayı ('bag') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "Where is the bag that need it?",
        "pron": "veer iz dı beg det niid it",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten çantayı temsil ettiği için cümle sonuna tekrar 'it' zamiri konulmaz."
      },
      {
        "en": "Where is the bag where you need?",
        "pron": "veer iz dı beg veer yuu niid",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı çanta gibi eşyaları nitelemek için kullanılmaz."
      },
      {
        "en": "Where is the bag that you need?",
        "pron": "veer iz dı beg det yuu niid",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "Where the bag is that you need?",
        "pron": "veer dı beg iz det yuu niid",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- soru cümlelerinde 'is' yardımcı fiili özneden ('the bag') önce gelmelidir."
      }
    ],
    "expTR": "Çanta ve eşyaları tanımlarken 'that' veya 'which' kullanılır; ilgi cümleciğinin sonunda tekrar 'it' zamiri bırakılmaz.",
    "expEN": "Use 'that' or 'which' to define bags and objects, and do not leave a redundant 'it' at the end.",
    "expUA": "Для означення сумки та предметів вживається 'that' або 'which', без зайвого займенника 'it' у кінці."
  },
  {
    "level": "A1",
    "sentenceType": "PLACES_TIME",
    "category": "Sahiplik İlişkisi (Possession - whose)",
    "tr": "Suyu burada olan kedi içiyor.",
    "ua": "Кіт, чия́ вода́ тут, п'є.",
    "uaPron": "kit çıYA voDA tut pye",
    "correctIndex": 2,
    "options": [
      {
        "en": "The cat who's water is here drinks.",
        "pron": "dı ket huuz VOtır iz hiır drinks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' ile 'who's' Karışıklığı: 'who's' ('who is / who has') kısaltmasıdır; sahiplik bildirmek için 'whose' yazılmalıdır."
      },
      {
        "en": "The cat which water is here drinks.",
        "pron": "dı ket viç VOtır iz hiır drinks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Kedinin suyu anlamında sahiplik kurmak için 'which' değil 'whose' kullanılır."
      },
      {
        "en": "The cat whose water is here drinks.",
        "pron": "dı ket huuz VOtır iz hiır drinks",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "The cat whose its water is drinks.",
        "pron": "dı ket huuz its VOtır iz drinks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' zaten sahiplik bildirdiği için arkasından tekrar 'its' iyelik sıfatı konulmaz."
      },
      {
        "en": "The cat where water is here drinks.",
        "pron": "dı ket veer VOtır iz hiır drinks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı sahiplik ilişkisi kurmak için kullanılmaz."
      }
    ],
    "expTR": "Sahiplik bildirirken 'whose + isim' ('whose water') kalıbı kullanılır; 'who's' (who is) ile karıştırılmamalıdır.",
    "expEN": "Use 'whose + noun' ('whose water') to indicate possession; do not confuse it with 'who's' (who is).",
    "expUA": "Для вираження приналежності вживається 'whose + іменник' ('whose water'); не плутайте з 'who's' (who is)."
  },
  /* ==========================================================================
     15-A1-B1 DEFINING & NON-DEFINING RELATIVE CLAUSES (SIFAT CÜMLECİKLERİ)
     Dosya Adı: relative-clauses-questions.js
     Bölüm: A2 — Paket 3 (Sorular: 11 - 15 / 50)
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama (Defining - who / that)",
    "tr": "Restoranda yemeğimizi getiren garson bize yardım etti.",
    "ua": "Офіціа́нт, яки́й прині́с на́шу ї́жу в рестора́ні, допомі́г нам.",
    "uaPron": "ofitsiANT yaKIY prıNİS NAşu Yİju v restoRAni dopoMİH nam",
    "correctIndex": 2,
    "options": [
      {
        "en": "The waiter which brought our food at the restaurant helped us.",
        "pron": "dı VEYtır viç broot aur fuud et dı REStırant helpt as",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "The waiter who he brought our food at the restaurant helped us.",
        "pron": "dı VEYtır huu hii broot aur fuud et dı REStırant helpt as",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'he' öznesi bırakılmaz."
      },
      {
        "en": "The waiter who brought our food at the restaurant helped us.",
        "pron": "dı VEYtır huu broot aur fuud et dı REStırant helpt as",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "The waiter where brought our food at the restaurant helped us.",
        "pron": "dı VEYtır veer broot aur fuud et dı REStırant helpt as",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "The waiter whose brought our food at the restaurant helped us.",
        "pron": "dı VEYtır huuz broot aur fuud et dı REStırant helpt as",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('brought') önüne gelmez."
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'he/she'."
  },
  {
    "level": "A2",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan İçinde Eylem (Places - where)",
    "tr": "Annemle babamın tatilleri sırasında kaldığı oteli ziyaret ettik.",
    "ua": "Ми відві́дали готе́ль, де мої́ батьки́ зупини́лися під час своєї́ відпу́стки.",
    "uaPron": "mı vidVİdalı hoTEL de moYİ batKI zupıNılısya pid ças svoYEyi vidPUSTkı",
    "correctIndex": 4,
    "options": [
      {
        "en": "We visited the hotel which my parents stayed during their vacation.",
        "pron": "vii Vİzıtıd dı houTEL viç may PErınts steyd DUUring deır veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which' Tuzağı: Otelin içinde konaklama eylemi gerçekleştiği için edatsız 'which' yerine 'where' gerekir."
      },
      {
        "en": "We visited the hotel where my parents stayed there during their vacation.",
        "pron": "vii Vİzıtıd dı houTEL veer may PErınts steyd deır DUUring deır veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'where' zaten 'orada' anlamını taşıdığı için cümle içine tekrar 'there' yer zarfı bırakılmaz."
      },
      {
        "en": "We visited the hotel who my parents stayed during their vacation.",
        "pron": "vii Vİzıtıd dı houTEL huu may PErınts steyd DUUring deır veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; mekanlarda eylem yeri için 'where' kullanılır."
      },
      {
        "en": "We visited the hotel whose my parents stayed during their vacation.",
        "pron": "vii Vİzıtıd dı houTEL huuz may PErınts steyd DUUring deır veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir; bir yerde gerçekleşen eylemi bağlamak için 'where' kullanılmalıdır."
      },
      {
        "en": "We visited the hotel where my parents stayed during their vacation.",
        "pron": "vii Vİzıtıd dı houTEL veer may PErınts steyd DUUring deır veyKEYşın",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      }
    ],
    "expTR": "Bir yer isminin içinde gerçekleşen eylemi ('stayed') bağlarken 'where' kullanılır ('in which' yoksa tek başına 'which' kullanılmaz).",
    "expEN": "Use 'where' when an action happens inside a place ('stayed'), rather than bare 'which'.",
    "expUA": "Коли дія відбувається всередині певного місця ('stayed'), вживається 'where', а не 'which' без прийменника."
  },
  {
    "level": "A2",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi (Non-Defining - , who ... ,)",
    "tr": "Şehirdeki bir ofiste çalışan kuzenim herkesi partiye davet etti.",
    "ua": "Мій двою́рідний брат, яки́й працю́є в о́фісі в мі́сті, запроси́в усіх на вечі́рку.",
    "uaPron": "miy dvoYUrıdnıy brat yaKIY praTSYUye v Ofisi v MİSti zaproSIV uSİH na veÇİRku",
    "correctIndex": 0,
    "options": [
      {
        "en": "My cousin, who works in an office in the city, invited everybody to the party.",
        "pron": "may KAzın, huu vörks in en Ofıs in dı Sİti, inVAYtıd EVribadi tu dı PAARti",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "My cousin, that works in an office in the city, invited everybody to the party.",
        "pron": "may KAzın, det vörks in en Ofıs in dı Sİti, inVAYtıd EVribadi tu dı PAARti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "My cousin, which works in an office in the city, invited everybody to the party.",
        "pron": "may KAzın, viç vörks in en Ofıs in dı Sİti, inVAYtıd EVribadi tu dı PAARti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken virgüllü yapılarda da 'which' değil 'who' kullanılır."
      },
      {
        "en": "My cousin, who he works in an office in the city, invited everybody to the party.",
        "pron": "may KAzın, huu hii vörks in en Ofıs in dı Sİti, inVAYtıd EVribadi tu dı PAARti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra tekrar 'he' öznesi eklenmez."
      },
      {
        "en": "My cousin, whose works in an office in the city, invited everybody to the party.",
        "pron": "may KAzın, huuz vörks in en Ofıs in dı Sİti, inVAYtıd EVribadi tu dı PAARti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sahiplik bildiren 'whose' doğrudan fiilin ('works') önüne gelmez; kişi öznesi için 'who' gerekir."
      }
    ],
    "expTR": "İki virgül arasında bilinen bir kişiye ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'who' kullanılır.",
    "expEN": "When adding extra information about a known person between commas (Non-Defining), 'that' is forbidden; always use 'who'.",
    "expUA": "Додаючи додаткову інформацію про відому людину між комами (Non-Defining), вживайте лише 'who' ('that' заборонено)."
  },
  {
    "level": "A2",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (Where did ... find the passport that...)",
    "tr": "Turist havaalanında kaybettiği pasaportu nerede buldu?",
    "ua": "Де тури́ст знайшо́в па́спорт, яки́й він загуби́в в аеропо́рті?",
    "uaPron": "de tuRIST znayŞOV PASport yaKIY vin zahuBIV v aeroPORti",
    "correctIndex": 3,
    "options": [
      {
        "en": "Where did the tourist find the passport who he lost at the airport?",
        "pron": "veer did dı TUUrıst faynd dı PASport huu hii lost et dı EERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir belgeyi ('passport') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "Where did the tourist find the passport that he lost it at the airport?",
        "pron": "veer did dı TUUrıst faynd dı PASport det hii lost it et dı EERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten pasaportu karşıladığı için cümle içine tekrar 'it' zamiri konulmaz."
      },
      {
        "en": "Where did the tourist find the passport where he lost at the airport?",
        "pron": "veer did dı TUUrıst faynd dı PASport veer hii lost et dı EERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimlerinde kullanılan 'where' bağlacı pasaport gibi nesneleri nitelemek için kullanılmaz."
      },
      {
        "en": "Where did the tourist find the passport that he lost at the airport?",
        "pron": "veer did dı TUUrıst faynd dı PASport det hii lost et dı EERport",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "Where the tourist found the passport that he lost at the airport?",
        "pron": "veer dı TUUrıst faund dı PASport det hii lost et dı EERport",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili ('Where did the tourist find...') kullanılmalıdır."
      }
    ],
    "expTR": "Pasaport gibi nesneleri tanımlarken 'that' veya 'which' kullanılır; ilgi cümleciğinin içine tekrar 'it' zamiri bırakılmaz.",
    "expEN": "Use 'that' or 'which' to define objects like 'passport', and never leave a redundant 'it' inside the clause.",
    "expUA": "Для означення предметів, таких як 'passport', вживається 'that' або 'which', без зайвого 'it' усередині."
  },
  {
    "level": "A2",
    "sentenceType": "PLACES_TIME",
    "category": "Sahiplik İlişkisi ve Olumsuz Cümle (Possession - whose)",
    "tr": "Yağmurda arabası duran şoför sokaktan ayrılmadı.",
    "ua": "Воді́й, чия́ маши́на зупини́лася під доще́м, не залиши́в ву́лицю.",
    "uaPron": "voDİY çıYA maŞIna zupıNılasya pid doşÇEM ne zalıŞIV VUlıtsyu",
    "correctIndex": 1,
    "options": [
      {
        "en": "The driver who's car stopped in the rain did not leave the street.",
        "pron": "dı DRAYvır huuz kaar stapt in dı reyn did nat liiv dı striit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' ile 'who's' Karışıklığı: 'who's' ('who is / who has') kısaltmasıdır; sahiplik bildirmek için 'whose' yazılmalıdır."
      },
      {
        "en": "The driver whose car stopped in the rain did not leave the street.",
        "pron": "dı DRAYvır huuz kaar stapt in dı reyn did nat liiv dı striit",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "The driver which car stopped in the rain did not leave the street.",
        "pron": "dı DRAYvır viç kaar stapt in dı reyn did nat liiv dı striit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Şoförün arabası anlamında sahiplik kurmak için 'which' değil 'whose' kullanılır."
      },
      {
        "en": "The driver whose his car stopped in the rain did not leave the street.",
        "pron": "dı DRAYvır huuz hiz kaar stapt in dı reyn did nat liiv dı striit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' zaten sahiplik bildirdiği için arkasına tekrar 'his' iyelik sıfatı konulmaz."
      },
      {
        "en": "The driver where car stopped in the rain did not leave the street.",
        "pron": "dı DRAYvır veer kaar stapt in dı reyn did nat liiv dı striit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı sahiplik ilişkisi kurmak için kullanılmaz."
      }
    ],
    "expTR": "Sahiplik bildirirken 'whose + isim' ('whose car') kalıbı kullanılır; 'who's' (who is / who has) ile karıştırılmamalıdır.",
    "expEN": "Use 'whose + noun' ('whose car') to indicate possession; do not confuse it with 'who's' (who is / who has).",
    "expUA": "Для вираження приналежності вживається 'whose + іменник' ('whose car'); не плутайте з 'who's' (who is / who has)."
  },
  {
    "level": "A2",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Nesne Tanımlama (Defining - that / which)",
    "tr": "Amcamın doğum günüm için gönderdiği güzel hediyeyi beğendim.",
    "ua": "Мені́ сподо́бався га́рний подару́нок, яки́й мій дя́дько надісла́в на мій день наро́дження.",
    "uaPron": "meNİ spoDObavsya HARnıy podaRUnok yaKIY miy DYADko nadisLAV na miy den naROJdennya",
    "correctIndex": 4,
    "options": [
      {
        "en": "I liked the nice gift who my uncle sent for my birthday.",
        "pron": "ay laykt dı nays gift huu may ANkıl sent for may BÖÖRTHdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir nesneyi ('gift') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "I liked the nice gift that my uncle sent it for my birthday.",
        "pron": "ay laykt dı nays gift det may ANkıl sent it for may BÖÖRTHdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten hediyeyi temsil ettiği için cümle içinde tekrar 'it' zamiri bırakılmaz."
      },
      {
        "en": "I liked the nice gift where my uncle sent for my birthday.",
        "pron": "ay laykt dı nays gift veer may ANkıl sent for may BÖÖRTHdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı hediye gibi nesneleri nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "I liked the nice gift whose my uncle sent for my birthday.",
        "pron": "ay laykt dı nays gift huuz may ANkıl sent for may BÖÖRTHdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; burada nesneyi bağlamak için 'that' veya 'which' gerekir."
      },
      {
        "en": "I liked the nice gift that my uncle sent for my birthday.",
        "pron": "ay laykt dı nays gift det may ANkıl sent for may BÖÖRTHdey",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      }
    ],
    "expTR": "Hediye gibi cansız nesneleri nitelerken 'that' veya 'which' kullanılır; ilgi cümleciğinin içine tekrar 'it' zamiri konulmaz.",
    "expEN": "Use 'that' or 'which' to define inanimate objects like 'gift', and never repeat 'it' inside the clause.",
    "expUA": "Для означення предметів, таких як 'gift', вживається 'that' або 'which' без повторення займенника 'it'."
  },
  {
    "level": "A2",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan İçinde Eylem (Places - where)",
    "tr": "Sınıf arkadaşlarımın taze kahve içtiği samimi kafede buluştuk.",
    "ua": "Ми зустрі́лися в за́тишному кафе́, де мої́ однокла́сники пили́ сві́жу ка́ву.",
    "uaPron": "mı zustRİlısya v ZAtışnomu kaFE de moYİ odnoKLASnıkı pıLI SVİju KAvu",
    "correctIndex": 1,
    "options": [
      {
        "en": "We met at the cozy cafe which my classmates drank fresh coffee.",
        "pron": "vii met et dı KOUzi kaFEY viç may KLESmeyts drenk freş KOfi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which' Tuzağı: Kafenin içinde kahve içme eylemi gerçekleştiği için edatsız 'which' yerine 'where' gerekir."
      },
      {
        "en": "We met at the cozy cafe where my classmates drank fresh coffee.",
        "pron": "vii met et dı KOUzi kaFEY veer may KLESmeyts drenk freş KOfi",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "We met at the cozy cafe where my classmates drank fresh coffee there.",
        "pron": "vii met et dı KOUzi kaFEY veer may KLESmeyts drenk freş KOfi deır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'where' zaten 'orada' anlamını taşıdığı için cümle sonuna tekrar 'there' eklenmez."
      },
      {
        "en": "We met at the cozy cafe who my classmates drank fresh coffee.",
        "pron": "vii met et dı KOUzi kaFEY huu may KLESmeyts drenk freş KOfi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; mekanlarda eylem yeri için 'where' kullanılır."
      },
      {
        "en": "We met at the cozy cafe whose my classmates drank fresh coffee.",
        "pron": "vii met et dı KOUzi kaFEY huuz may KLESmeyts drenk freş KOfi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir; bir mekanın içinde gerçekleşen eylemi bağlamak için 'where' kullanılmalıdır."
      }
    ],
    "expTR": "Bir mekanın içinde yapılan eylemi ('drank') tanımlarken 'where' kullanılır ('in which' yoksa tek başına 'which' kullanılmaz).",
    "expEN": "Use 'where' when an action happens inside a place ('drank'), rather than bare 'which'.",
    "expUA": "Коли дія відбувається всередині певного місця ('drank'), вживається 'where', а не 'which' без прийменника."
  },
  {
    "level": "A2",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi (Non-Defining - , who ... ,)",
    "tr": "Hastanede çalışan teyzem hafta sonu bize güzel bir hikâye anlattı.",
    "ua": "Моя́ ті́тка, яка́ працю́є в ліка́рні, розповіла́ нам га́рну істо́рію на вихідни́х.",
    "uaPron": "moYA TİTka yaKA praTSYUye v liKARni rozpoviLA nam HARnu isTOriyu na vıhidNIH",
    "correctIndex": 3,
    "options": [
      {
        "en": "My aunt, that works at the hospital, told us a nice story on the weekend.",
        "pron": "may ent, det vörks et dı HASpıtıl, tould as ı nays STOri on dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "My aunt, which works at the hospital, told us a nice story on the weekend.",
        "pron": "may ent, viç vörks et dı HASpıtıl, tould as ı nays STOri on dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken virgüllü yapılarda da 'which' değil 'who' kullanılır."
      },
      {
        "en": "My aunt, who she works at the hospital, told us a nice story on the weekend.",
        "pron": "may ent, huu şii vörks et dı HASpıtıl, tould as ı nays STOri on dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra tekrar 'she' öznesi eklenmez."
      },
      {
        "en": "My aunt, who works at the hospital, told us a nice story on the weekend.",
        "pron": "may ent, huu vörks et dı HASpıtıl, tould as ı nays STOri on dı VİİKend",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "My aunt, whose works at the hospital, told us a nice story on the weekend.",
        "pron": "may ent, huuz vörks et dı HASpıtıl, tould as ı nays STOri on dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sahiplik bildiren 'whose' doğrudan fiilin ('works') önüne gelmez; kişi öznesi için 'who' gerekir."
      }
    ],
    "expTR": "İki virgül arasında bilinen bir kişiye ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'who' kullanılır.",
    "expEN": "When adding extra information about a known person between commas (Non-Defining), 'that' is forbidden; always use 'who'.",
    "expUA": "Додаючи додаткову інформацію про відому людину між комами (Non-Defining), вживайте лише 'who' ('that' заборонено)."
  },
  {
    "level": "A2",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve İnsan Tanımlama (Who is the nurse who...)",
    "tr": "Yaşlı misafire ilaç veren hemşire kim?",
    "ua": "Хто та медсестра́, яка́ дала́ лі́ки лі́тньому го́стю?",
    "uaPron": "hto ta medsesTRA yaKA daLA Lİkı LİTnyomu HOstyu",
    "correctIndex": 0,
    "options": [
      {
        "en": "Who is the nurse who gave medicine to the guest?",
        "pron": "huu iz dı nörs huu geyv MEdısın tu dı gest",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "Who is the nurse which gave medicine to the guest?",
        "pron": "huu iz dı nörs viç geyv MEdısın tu dı gest",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Hemşire bir insandır; 'which' yerine 'who' veya 'that' kullanılmalıdır."
      },
      {
        "en": "Who is the nurse who she gave medicine to the guest?",
        "pron": "huu iz dı nörs huu şii geyv MEdısın tu dı gest",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra tekrar 'she' öznesi bırakılmaz."
      },
      {
        "en": "Who the nurse is who gave medicine to the guest?",
        "pron": "huu dı nörs iz huu geyv MEdısın tu dı gest",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- soru cümlelerinde 'is' yardımcı fiili özneden ('the nurse') önce gelmelidir."
      },
      {
        "en": "Who is the nurse where gave medicine to the guest?",
        "pron": "huu iz dı nörs veer geyv MEdısın tu dı gest",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'where' mekanlar içindir; insanları nitelemek için 'who' kullanılır."
      }
    ],
    "expTR": "İnsanları soran Wh- sorularında kişi öznesini tanımlamak için 'who + fiil' ('who gave') yapısı kullanılır.",
    "expEN": "In Wh- questions about a person, use 'who + verb' ('who gave') to define the subject.",
    "expUA": "У спеціальних питаннях про людину для уточнення підмета вживається 'who + дієслово' ('who gave')."
  },
  /* ==========================================================================
     15-A1-B1 DEFINING & NON-DEFINING RELATIVE CLAUSES (SIFAT CÜMLECİKLERİ)
     Dosya Adı: relative-clauses-questions.js
     Bölüm: A2 — Paket 5 (Sorular: 21 - 25 / 50)
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "PLACES_TIME",
    "category": "Sahiplik İlişkisi ve Olumsuz Cümle (Possession - whose)",
    "tr": "Bavulu tren istasyonunda olan komşum dün akşam seyahat etmedi.",
    "ua": "Мій сусі́д, чия́ валі́за на залізни́чному вокза́лі, не подорожува́в учо́ра вве́чері.",
    "uaPron": "miy suSİD çıYA vaLİza na zalizNIÇnomu vokZAli ne podorojuVAV uÇOra VVEçeri",
    "correctIndex": 2,
    "options": [
      {
        "en": "My neighbor who's suitcase is at the train station did not travel yesterday evening.",
        "pron": "may NEYbır huuz SUUTkeys iz et dı treyn STEYşın did nat TREvıl YEStırdey İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' ile 'who's' Karışıklığı: 'who's' ('who is / who has') kısaltmasıdır; sahiplik bildirmek için 'whose' yazılmalıdır."
      },
      {
        "en": "My neighbor which suitcase is at the train station did not travel yesterday evening.",
        "pron": "may NEYbır viç SUUTkeys iz et dı treyn STEYşın did nat TREvıl YEStırdey İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Komşunun bavulu anlamında sahiplik kurmak için 'which' değil 'whose' kullanılır."
      },
      {
        "en": "My neighbor whose suitcase is at the train station did not travel yesterday evening.",
        "pron": "may NEYbır huuz SUUTkeys iz et dı treyn STEYşın did nat TREvıl YEStırdey İİVning",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "My neighbor whose his suitcase is at the train station did not travel yesterday evening.",
        "pron": "may NEYbır huuz hiz SUUTkeys iz et dı treyn STEYşın did nat TREvıl YEStırdey İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' zaten sahiplik bildirdiği için arkasına tekrar 'his' iyelik sıfatı konulmaz."
      },
      {
        "en": "My neighbor where suitcase is at the train station did not travel yesterday evening.",
        "pron": "may NEYbır veer SUUTkeys iz et dı treyn STEYşın did nat TREvıl YEStırdey İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı sahiplik ilişkisi kurmak için kullanılmaz."
      }
    ],
    "expTR": "Sahiplik bildirirken 'whose + isim' ('whose suitcase') kalıbı kullanılır; 'who's' (who is / who has) ile karıştırılmamalıdır.",
    "expEN": "Use 'whose + noun' ('whose suitcase') to indicate possession; do not confuse it with 'who's' (who is / who has).",
    "expUA": "Для вираження приналежності вживається 'whose + іменник' ('whose suitcase'); не плутайте з 'who's' (who is / who has)."
  },
  {
    "level": "A2",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama (Defining - who / that)",
    "tr": "Süpermarkette paramızı alan kasiyer bize gülümsedi.",
    "ua": "Каси́р у суперма́ркеті, яки́й взяв на́ші гро́ші, усміхну́вся нам.",
    "uaPron": "kaSIR u superMARketi yaKIY vzyav NAşi HROşi usmihNUVsya nam",
    "correctIndex": 3,
    "options": [
      {
        "en": "The cashier at the supermarket which took our money smiled at us.",
        "pron": "dı keŞİİR et dı SUUpırmarkıt viç tuk aur MAni smayld et as",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "The cashier at the supermarket who he took our money smiled at us.",
        "pron": "dı keŞİİR et dı SUUpırmarkıt huu hii tuk aur MAni smayld et as",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'he' öznesi bırakılmaz."
      },
      {
        "en": "The cashier at the supermarket where took our money smiled at us.",
        "pron": "dı keŞİİR et dı SUUpırmarkıt veer tuk aur MAni smayld et as",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "The cashier at the supermarket who took our money smiled at us.",
        "pron": "dı keŞİİR et dı SUUpırmarkıt huu tuk aur MAni smayld et as",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "The cashier at the supermarket whose took our money smiled at us.",
        "pron": "dı keŞİİR et dı SUUpırmarkıt huuz tuk aur MAni smayld et as",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('took') önüne gelmez."
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'he/she'."
  },
  {
    "level": "A2",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan İçinde Eylem (Places - where)",
    "tr": "Oda arkadaşımın akşamları dinlendiği bahçeyi temizledik.",
    "ua": "Ми прибра́ли сад, де мій сусі́д по кімна́ті відпочива́є вечора́ми.",
    "uaPron": "mı prıbRAlı sad de miy suSİD po kimNAti vidpoçıVAye veçoRAmı",
    "correctIndex": 0,
    "options": [
      {
        "en": "We cleaned the garden where my roommate rests in the evening.",
        "pron": "vii kliind dı GAARdın veer may RUUMmeyt rests in di İİVning",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "We cleaned the garden which my roommate rests in the evening.",
        "pron": "vii kliind dı GAARdın viç may RUUMmeyt rests in di İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which' Tuzağı: Bahçenin içinde dinlenme eylemi gerçekleştiği için edatsız 'which' yerine 'where' gerekir."
      },
      {
        "en": "We cleaned the garden where my roommate rests there in the evening.",
        "pron": "vii kliind dı GAARdın veer may RUUMmeyt rests deır in di İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'where' zaten 'orada' anlamını taşıdığı için cümle içine tekrar 'there' yer zarfı bırakılmaz."
      },
      {
        "en": "We cleaned the garden who my roommate rests in the evening.",
        "pron": "vii kliind dı GAARdın huu may RUUMmeyt rests in di İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; mekanlarda eylem yeri için 'where' kullanılır."
      },
      {
        "en": "We cleaned the garden whose my roommate rests in the evening.",
        "pron": "vii kliind dı GAARdın huuz may RUUMmeyt rests in di İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir; bir yerde gerçekleşen eylemi bağlamak için 'where' kullanılmalıdır."
      }
    ],
    "expTR": "Bir yer isminin içinde gerçekleşen eylemi ('rests') bağlarken 'where' kullanılır ('in which' yoksa tek başına 'which' kullanılmaz).",
    "expEN": "Use 'where' when an action happens inside a place ('rests'), rather than bare 'which'.",
    "expUA": "Коли дія відбувається всередині певного місця ('rests'), вживається 'where', а не 'which' без прийменника."
  },
  {
    "level": "A2",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi (Non-Defining - , which ... ,)",
    "tr": "Mektubu ve e-postayı alan yeni dairemiz çok sessiz.",
    "ua": "На́ша нова́ кварти́ра, яка́ отриму́є листи́, ду́же ти́ха.",
    "uaPron": "NAşa noVA kvarTIra yaKA otRImuye lısTI DUje TIha",
    "correctIndex": 2,
    "options": [
      {
        "en": "Our new apartment, that has a big living room, is near the subway.",
        "pron": "aur nyuu ıPAARTmınt, det hez ı big Lİving ruum, iz niır dı SABvey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "Our new apartment, who has a big living room, is near the subway.",
        "pron": "aur nyuu ıPAARTmınt, huu hez ı big Lİving ruum, iz niır dı SABvey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız mekanları ve yapıları nitelerken 'who' değil 'which' kullanılır."
      },
      {
        "en": "Our new apartment, which has a big living room, is near the subway.",
        "pron": "aur nyuu ıPAARTmınt, viç hez ı big Lİving ruum, iz niır dı SABvey",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "Our new apartment, which it has a big living room, is near the subway.",
        "pron": "aur nyuu ıPAARTmınt, viç it hez ı big Lİving ruum, iz niır dı SABvey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'which' bağlacından sonra tekrar 'it' öznesi eklenmez."
      },
      {
        "en": "Our new apartment, where has a big living room, is near the subway.",
        "pron": "aur nyuu ıPAARTmınt, veer hez ı big Lİving ruum, iz niır dı SABvey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'where' kelimesinden sonra doğrudan fiil ('has') gelmez; yapının özelliğini özne olarak tanımlarken 'which' kullanılır."
      }
    ],
    "expTR": "İki virgül arasında bir yapıya doğrudan fiille ('has') ek bilgi eklerken 'that' veya 'where' değil 'which' kullanılır.",
    "expEN": "When adding extra information about a place between commas followed directly by a verb ('has'), use 'which' (never 'that' or 'where').",
    "expUA": "Додаючи додаткову інформацію про місце між комами (коли одразу йде дієслово 'has'), вживайте 'which' (а не 'that' чи 'where')."
  },
  /* ==========================================================================
     15-A1-B1 DEFINING & NON-DEFINING RELATIVE CLAUSES (SIFAT CÜMLECİKLERİ)
     Dosya Adı: relative-clauses-questions.js
     Bölüm: A2 — Paket 6 (Sorular: 26 - 30 / 50)
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (Which jacket did ... choose that...)",
    "tr": "Alışveriş merkezinde seçtiğin ceket ne renk?",
    "ua": "Яку́ ку́ртку, яку́ ти вибра́в у торго́вому це́нтрі, ти но́сиш?",
    "uaPron": "yaKU KURTku yaKU tı VIBrav u torHOvomu TSENtri tı NOsış",
    "correctIndex": 4,
    "options": [
      {
        "en": "Which jacket do you wear who you chose at the shopping mall?",
        "pron": "viç CEkıt duu yuu veer huu yuu çouz et dı ŞAping mool",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir kıyafeti ('jacket') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "Which jacket do you wear that you chose it at the shopping mall?",
        "pron": "viç CEkıt duu yuu veer det yuu çouz it et dı ŞAping mool",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten ceketi temsil ettiği için cümle içine tekrar 'it' zamiri konulmaz."
      },
      {
        "en": "Which jacket do you wear where you chose at the shopping mall?",
        "pron": "viç CEkıt duu yuu veer veer yuu çouz et dı ŞAping mool",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimlerinde kullanılan 'where' bağlacı ceket gibi eşyaları nitelemek için kullanılmaz."
      },
      {
        "en": "Which jacket you wear that you chose at the shopping mall?",
        "pron": "viç CEkıt yuu veer det yuu çouz et dı ŞAping mool",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında özneden önce 'do' yardımcı fiili ('Which jacket do you wear...') kullanılmalıdır."
      },
      {
        "en": "Which jacket do you wear that you chose at the shopping mall?",
        "pron": "viç CEkıt duu yuu veer det yuu çouz et dı ŞAping mool",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      }
    ],
    "expTR": "Kıyafet ve eşyaları tanımlarken 'that' veya 'which' kullanılır; ilgi cümleciğinin içine tekrar 'it' zamiri bırakılmaz.",
    "expEN": "Use 'that' or 'which' to define clothes and objects, and never leave a redundant 'it' inside the clause.",
    "expUA": "Для означення одягу та предметів вживається 'that' або 'which', без зайвого займенника 'it' усередині."
  },
  {
    "level": "A2",
    "sentenceType": "PLACES_TIME",
    "category": "Zaman Tanımlama ve Olumsuz Cümle (Time - when)",
    "tr": "Sınavı bitirdiğimiz tatil gününde hiç kimse ödev yapmadı.",
    "ua": "У свя́то, коли́ ми закінчи́ли і́спит, ніхто́ не роби́в дома́шнє завда́ння.",
    "uaPron": "u SVYAto koLI mı zakinÇIlı İSpıt nihTO ne roBIV doMAŞnye zavDANnya",
    "correctIndex": 1,
    "options": [
      {
        "en": "Nobody did homework on the holiday where we finished the exam.",
        "pron": "NOUbadi did HOUMvörk on dı HAlıdey veer vii Fİnişt di igZEM",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. Zaman Bağlacı: 'holiday' bir mekan değil zaman dilimidir; 'where' yerine 'when' kullanılmalıdır."
      },
      {
        "en": "Nobody did homework on the holiday when we finished the exam.",
        "pron": "NOUbadi did HOUMvörk on dı HAlıdey ven vii Fİnişt di igZEM",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "Nobody did homework on the holiday who we finished the exam.",
        "pron": "NOUbadi did HOUMvörk on dı HAlıdey huu vii Fİnişt di igZEM",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; zaman ifadeleri için 'when' kullanılır."
      },
      {
        "en": "Nobody did homework on the holiday when we finished the exam then.",
        "pron": "NOUbadi did HOUMvörk on dı HAlıdey ven vii Fİnişt di igZEM den",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'when' bağlacı kullanıldığında cümle sonuna tekrar 'then' zaman zarfı eklenmez."
      },
      {
        "en": "Nobody did homework on the holiday whose we finished the exam.",
        "pron": "NOUbadi did HOUMvörk on dı HAlıdey huuz vii Fİnişt di igZEM",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir, zaman bağlacı olarak kullanılmaz."
      }
    ],
    "expTR": "Tatil, hafta sonu veya gün gibi zaman kavramlarını tanımlarken 'when' bağlacı kullanılır ve cümle sonuna tekrar 'then' eklenmez.",
    "expEN": "Use 'when' to define time expressions like 'holiday', and never add a redundant 'then' at the end.",
    "expUA": "Для означення часових понять, таких як 'holiday', вживається 'when', без зайвого 'then' у кінці."
  },
  {
    "level": "A2",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama (Defining - who / that)",
    "tr": "Dairede yeni bir şarkı çalışan komşum çok iyi hissediyor.",
    "ua": "Мій сусі́д, яки́й репети́рує нову́ пі́сню у кварти́рі, почува́ється ду́же до́бре.",
    "uaPron": "miy suSİD yaKIY repeTIruye noVU Pİsnyu u kvarTIri poçuVAyetsya DUje DObre",
    "correctIndex": 2,
    "options": [
      {
        "en": "My neighbor which practices a new song in the apartment feels very good.",
        "pron": "may NEYbır viç PREKtısız ı nyuu song in di ıPAARTmınt fiilz VEri gud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "My neighbor who he practices a new song in the apartment feels very good.",
        "pron": "may NEYbır huu hii PREKtısız ı nyuu song in di ıPAARTmınt fiilz VEri gud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'he' öznesi bırakılmaz."
      },
      {
        "en": "My neighbor who practices a new song in the apartment feels very good.",
        "pron": "may NEYbır huu PREKtısız ı nyuu song in di ıPAARTmınt fiilz VEri gud",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "My neighbor where practices a new song in the apartment feels very good.",
        "pron": "may NEYbır veer PREKtısız ı nyuu song in di ıPAARTmınt fiilz VEri gud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "My neighbor whose practices a new song in the apartment feels very good.",
        "pron": "may NEYbır huuz PREKtısız ı nyuu song in di ıPAARTmınt fiilz VEri gud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('practices') önüne gelmez."
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'he/she'."
  },
  {
    "level": "A2",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan İçinde Eylem (Places - where)",
    "tr": "Güzel bir film izlediğimiz sinema salonunu hatırlıyor musun?",
    "ua": "Ти пам'ята́єш кінотеа́тр, де ми диви́лися га́рний фільм?",
    "uaPron": "tı pamyaTAyeş kinoteATR de mı dıVIlısya HARnıy film",
    "correctIndex": 4,
    "options": [
      {
        "en": "Do you remember the movie theater which we watched a good movie?",
        "pron": "duu yuu riMEMbır dı MUUvi THİİtır viç vii vaçt ı gud MUUvi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which' Tuzağı: Sinema salonunun içinde film izleme eylemi gerçekleştiği için edatsız 'which' yerine 'where' gerekir."
      },
      {
        "en": "Do you remember the movie theater where we watched a good movie there?",
        "pron": "duu yuu riMEMbır dı MUUvi THİİtır veer vii vaçt ı gud MUUvi deır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'where' zaten 'orada' anlamını taşıdığı için cümle sonuna tekrar 'there' yer zarfı bırakılmaz."
      },
      {
        "en": "Do you remember the movie theater who we watched a good movie?",
        "pron": "duu yuu riMEMbır dı MUUvi THİİtır huu vii vaçt ı gud MUUvi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; mekanlarda eylem yeri için 'where' kullanılır."
      },
      {
        "en": "Do you remember the movie theater whose we watched a good movie?",
        "pron": "duu yuu riMEMbır dı MUUvi THİİtır huuz vii vaçt ı gud MUUvi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir; bir mekanın içinde gerçekleşen eylemi bağlamak için 'where' kullanılmalıdır."
      },
      {
        "en": "Do you remember the movie theater where we watched a good movie?",
        "pron": "duu yuu riMEMbır dı MUUvi THİİtır veer vii vaçt ı gud MUUvi",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      }
    ],
    "expTR": "Bir yer isminin içinde gerçekleşen eylemi ('watched') bağlarken 'where' kullanılır ('in which' yoksa tek başına 'which' kullanılmaz).",
    "expEN": "Use 'where' when an action happens inside a place ('watched'), rather than bare 'which'.",
    "expUA": "Коли дія відбувається всередині певного місця ('watched'), вживається 'where', а не 'which' без прийменника."
  },
  /* ==========================================================================
     15-A1-B1 DEFINING & NON-DEFINING RELATIVE CLAUSES (SIFAT CÜMLECİKLERİ)
     Dosya Adı: relative-clauses-questions.js
     Bölüm: A2 — Paket 7 (Sorular: 31 - 35 / 50)
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi (Non-Defining - , which ... ,)",
    "tr": "Dün sabah gelen e-posta tatilimiz için iyi bir fikir veriyor.",
    "ua": "Електро́нний лист, яки́й надійшо́в учо́ра вра́нці, дає́ га́рну іде́ю для на́шої відпу́стки.",
    "uaPron": "elektRONnıy lıst yaKIY nadiyŞOV uÇOra VRANtsi daYE HARnu iDEyu dlya NAşoyi vidPUSTkı",
    "correctIndex": 1,
    "options": [
      {
        "en": "The email, that arrived yesterday morning, gives a good idea for our vacation.",
        "pron": "di İİmeyl, det ıRAYVD YEStırdey MOORning, givz ı gud ayDİİ-ı for aur veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "The email, which arrived yesterday morning, gives a good idea for our vacation.",
        "pron": "di İİmeyl, viç ıRAYVD YEStırdey MOORning, givz ı gud ayDİİ-ı for aur veyKEYşın",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "The email, who arrived yesterday morning, gives a good idea for our vacation.",
        "pron": "di İİmeyl, huu ıRAYVD YEStırdey MOORning, givz ı gud ayDİİ-ı for aur veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız nesneleri ve mesajları nitelerken 'who' değil 'which' kullanılır."
      },
      {
        "en": "The email, which it arrived yesterday morning, gives a good idea for our vacation.",
        "pron": "di İİmeyl, viç it ıRAYVD YEStırdey MOORning, givz ı gud ayDİİ-ı for aur veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'which' bağlacından sonra tekrar 'it' öznesi eklenmez."
      },
      {
        "en": "The email, where arrived yesterday morning, gives a good idea for our vacation.",
        "pron": "di İİmeyl, veer ıRAYVD YEStırdey MOORning, givz ı gud ayDİİ-ı for aur veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı nesneleri özne olarak nitelemek için kullanılamaz."
      }
    ],
    "expTR": "İki virgül arasında bilinen bir nesneye ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'which' kullanılır.",
    "expEN": "When adding extra information about a known object between commas (Non-Defining), 'that' is forbidden; always use 'which'.",
    "expUA": "Додаючи додаткову інформацію про відомий предмет між комами (Non-Defining), вживайте лише 'which' ('that' заборонено)."
  },
  {
    "level": "A2",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (Where are the shoes that...)",
    "tr": "Bavuluna koyduğun ayakkabılar nerede?",
    "ua": "Де взуття́, яке́ ти покла́в у свою́ валі́зу?",
    "uaPron": "de vzuTYA yaKE tı pokLAV u svoYU vaLİzu",
    "correctIndex": 3,
    "options": [
      {
        "en": "Where are the shoes who you packed in your suitcase?",
        "pron": "veer aar dı şuuz huu yuu pekt in yor SUUTkeys",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir eşyayı ('shoes') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "Where are the shoes that you packed them in your suitcase?",
        "pron": "veer aar dı şuuz det yuu pekt dem in yor SUUTkeys",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten ayakkabıları temsil ettiği için cümle içine tekrar 'them' zamiri konulmaz."
      },
      {
        "en": "Where are the shoes where you packed in your suitcase?",
        "pron": "veer aar dı şuuz veer yuu pekt in yor SUUTkeys",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimlerinde kullanılan 'where' bağlacı ayakkabı gibi eşyaları nitelemek için kullanılmaz."
      },
      {
        "en": "Where are the shoes that you packed in your suitcase?",
        "pron": "veer aar dı şuuz det yuu pekt in yor SUUTkeys",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "Where the shoes are that you packed in your suitcase?",
        "pron": "veer dı şuuz aar det yuu pekt in yor SUUTkeys",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- soru cümlelerinde 'are' yardımcı fiili özneden ('the shoes') önce gelmelidir."
      }
    ],
    "expTR": "Çoğul eşyaları ('shoes') tanımlarken 'that' veya 'which' kullanılır ve ilgi cümleciğinin içine tekrar 'them' zamiri bırakılmaz.",
    "expEN": "Use 'that' or 'which' to define plural objects ('shoes'), and never leave a redundant 'them' inside the clause.",
    "expUA": "Для означення предметів у множині ('shoes') вживається 'that' або 'which', без зайвого займенника 'them' усередині."
  },
  {
    "level": "A2",
    "sentenceType": "PLACES_TIME",
    "category": "Sahiplik İlişkisi ve Olumsuz Cümle (Possession - whose)",
    "tr": "Bileti çantada olan turist metroya binmedi.",
    "ua": "Тури́ст, чий квито́к був у су́мці, не пої́хав на метро́.",
    "uaPron": "tuRIST çıy kvıTOK buv u SUMtsi ne poYİhav na metRO",
    "correctIndex": 0,
    "options": [
      {
        "en": "The tourist whose ticket was in the bag did not take the subway.",
        "pron": "dı TUUrıst huuz Tİkıt vaz in dı beg did nat teyk dı SABvey",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "The tourist who's ticket was in the bag did not take the subway.",
        "pron": "dı TUUrıst huuz Tİkıt vaz in dı beg did nat teyk dı SABvey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' ile 'who's' Karışıklığı: 'who's' ('who is / who has') kısaltmasıdır; sahiplik bildirmek için 'whose' yazılmalıdır."
      },
      {
        "en": "The tourist which ticket was in the bag did not take the subway.",
        "pron": "dı TUUrıst viç Tİkıt vaz in dı beg did nat teyk dı SABvey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Turistin bileti anlamında sahiplik kurmak için 'which' değil 'whose' kullanılır."
      },
      {
        "en": "The tourist whose his ticket was in the bag did not take the subway.",
        "pron": "dı TUUrıst huuz hiz Tİkıt vaz in dı beg did nat teyk dı SABvey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' zaten sahiplik bildirdiği için arkasına tekrar 'his' iyelik sıfatı konulmaz."
      },
      {
        "en": "The tourist where ticket was in the bag did not take the subway.",
        "pron": "dı TUUrıst veer Tİkıt vaz in dı beg did nat teyk dı SABvey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı sahiplik ilişkisi kurmak için kullanılmaz."
      }
    ],
    "expTR": "Sahiplik bildirirken 'whose + isim' ('whose ticket') kalıbı kullanılır; 'who's' (who is / who has) ile karıştırılmamalıdır.",
    "expEN": "Use 'whose + noun' ('whose ticket') to indicate possession; do not confuse it with 'who's' (who is / who has).",
    "expUA": "Для вираження приналежності вживається 'whose + іменник' ('whose ticket'); не плутайте з 'who's' (who is / who has)."
  },
  {
    "level": "A2",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama (Defining - who / that)",
    "tr": "Marketin yakınında otobüsü süren şoför durdu.",
    "ua": "Воді́й, яки́й вів авто́бус бі́ля продукти́вного магази́ну, зупини́вся.",
    "uaPron": "voDİY yaKIY viv avTObus Bİlya produkTOvoho mahaZInu zupıNIVsya",
    "correctIndex": 4,
    "options": [
      {
        "en": "The driver which drove the bus near the grocery store stopped.",
        "pron": "dı DRAYvır viç drouv dı bas niır dı GROUsıri stoor stapt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "The driver who he drove the bus near the grocery store stopped.",
        "pron": "dı DRAYvır huu hii drouv dı bas niır dı GROUsıri stapt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'he' öznesi bırakılmaz."
      },
      {
        "en": "The driver where drove the bus near the grocery store stopped.",
        "pron": "dı DRAYvır veer drouv dı bas niır dı GROUsıri stapt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "The driver whose drove the bus near the grocery store stopped.",
        "pron": "dı DRAYvır huuz drouv dı bas niır dı GROUsıri stapt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('drove') önüne gelmez."
      },
      {
        "en": "The driver who drove the bus near the grocery store stopped.",
        "pron": "dı DRAYvır huu drouv dı bas niır dı GROUsıri stapt",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'he/she'."
  },
  /* ==========================================================================
     15-A1-B1 DEFINING & NON-DEFINING RELATIVE CLAUSES (SIFAT CÜMLECİKLERİ)
     Dosya Adı: relative-clauses-questions.js
     Bölüm: A2 — Paket 8 (Sorular: 36 - 40 / 50)
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan İçinde Eylem (Places - where)",
    "tr": "Annemle babamın her gün yiyecek aldığı market evimize yakın.",
    "ua": "Продукти́вий магази́н, де мої́ батьки́ щодня́ купу́ють ї́жу, знахо́диться бі́ля на́шого буди́нку.",
    "uaPron": "produkTOvıy mahaZIN de moYİ batKI şçoDNYA kuPUyut Yİju znaHOdıtsya Bİlya NAşoho buDInku",
    "correctIndex": 1,
    "options": [
      {
        "en": "The grocery store which my parents buy food every day is near our house.",
        "pron": "dı GROUsıri stoor viç may PErınts bay fuud EVri dey iz niır aur haus",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which' Tuzağı: Marketin içinde alışveriş eylemi gerçekleştiği için edatsız 'which' yerine 'where' gerekir."
      },
      {
        "en": "The grocery store where my parents buy food every day is near our house.",
        "pron": "dı GROUsıri stoor veer may PErınts bay fuud EVri dey iz niır aur haus",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "The grocery store where my parents buy food there every day is near our house.",
        "pron": "dı GROUsıri stoor veer may PErınts bay fuud deır EVri dey iz niır aur haus",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'where' zaten 'orada' anlamını taşıdığı için cümle içine tekrar 'there' yer zarfı bırakılmaz."
      },
      {
        "en": "The grocery store who my parents buy food every day is near our house.",
        "pron": "dı GROUsıri stoor huu may PErınts bay fuud EVri dey iz niır aur haus",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; mekanlarda eylem yeri için 'where' kullanılır."
      },
      {
        "en": "The grocery store whose my parents buy food every day is near our house.",
        "pron": "dı GROUsıri stoor huuz may PErınts bay fuud EVri dey is niır aur haus",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir; bir yerde gerçekleşen eylemi bağlamak için 'where' kullanılmalıdır."
      }
    ],
    "expTR": "Bir yer isminin içinde gerçekleşen eylemi ('buy') bağlarken 'where' kullanılır ('in which' yoksa tek başına 'which' kullanılmaz).",
    "expEN": "Use 'where' when an action happens inside a place ('buy'), rather than bare 'which'.",
    "expUA": "Коли дія відбувається всередині певного місця ('buy'), вживається 'where', а не 'which' без прийменника."
  },
  {
    "level": "A2",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi (Non-Defining - , which ... ,)",
    "tr": "Güzel bir penceresi olan yatak odam banyonun bitişiğindedir.",
    "ua": "Моя́ спа́льня, яка́ ма́є га́рне вікно́, знахо́диться по́руч із ва́нною кімна́тою.",
    "uaPron": "moYA SPALnya yaKA MAye HARne vikNO znaHOdıtsya POruç iz VANnoyu kimNAtoyu",
    "correctIndex": 3,
    "options": [
      {
        "en": "My bedroom, that has a nice window, is next to the bathroom.",
        "pron": "may BEDruum, det hez ı nays VİNdou, iz nekst tu dı BETHruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "My bedroom, who has a nice window, is next to the bathroom.",
        "pron": "may BEDruum, huu hez ı nays VİNdou, iz nekst tu dı BETHruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız mekanları ve odaları nitelerken 'who' değil 'which' kullanılır."
      },
      {
        "en": "My bedroom, which it has a nice window, is next to the bathroom.",
        "pron": "may BEDruum, viç it hez ı nays VİNdou, iz nekst tu dı BETHruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'which' bağlacından sonra tekrar 'it' öznesi eklenmez."
      },
      {
        "en": "My bedroom, which has a nice window, is next to the bathroom.",
        "pron": "may BEDruum, viç hez ı nays VİNdou, iz nekst tu dı BETHruum",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "My bedroom, where has a nice window, is next to the bathroom.",
        "pron": "may BEDruum, veer hez ı nays VİNdou, iz nekst tu dı BETHruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'where' kelimesinden sonra doğrudan fiil ('has') gelmez; odanın özelliğini özne olarak tanımlarken 'which' kullanılır."
      }
    ],
    "expTR": "İki virgül arasında bir odaya veya yapıya doğrudan fiille ('has') ek bilgi eklerken 'that' veya 'where' değil 'which' kullanılır.",
    "expEN": "When adding extra information about a room or place between commas followed directly by a verb ('has'), use 'which' (never 'that' or 'where').",
    "expUA": "Додаючи додаткову інформацію про кімнату чи місце між комами (коли одразу йде дієслово 'has'), вживайте 'which' (а не 'that' чи 'where')."
  },
  {
    "level": "A2",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (What was the food that...)",
    "tr": "Restoranda sipariş ettiğin yemek neydi?",
    "ua": "Яко́ю була́ ї́жа, яку́ ти замо́вив у рестора́ні?",
    "uaPron": "yaKOyu buLA Yİja yaKU tı zaMOvıv u restoRAni",
    "correctIndex": 0,
    "options": [
      {
        "en": "What was the food that you ordered at the restaurant?",
        "pron": "vat vaz dı fuud det yuu OORdırd et dı REStırant",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "What was the food who you ordered at the restaurant?",
        "pron": "vat vaz dı fuud huu yuu OORdırd et dı REStırant",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir varlığı ('food') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "What was the food that you ordered it at the restaurant?",
        "pron": "vat vaz dı fuud det yuu OORdırd it et dı REStırant",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten yemeği temsil ettiği için cümle içine tekrar 'it' zamiri konulmaz."
      },
      {
        "en": "What was the food where you ordered at the restaurant?",
        "pron": "vat vaz dı fuud veer yuu OORdırd et dı REStırant",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimlerinde kullanılan 'where' bağlacı yemek gibi nesneleri nitelemek için kullanılmaz."
      },
      {
        "en": "What the food was that you ordered at the restaurant?",
        "pron": "vat dı fuud vaz det yuu OORdırd et dı REStırant",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında 'was' yardımcı fiili özneden ('the food') önce gelmelidir."
      }
    ],
    "expTR": "Yiyecek ve cansız nesneleri tanımlarken 'that' veya 'which' kullanılır; ilgi cümleciğinin içine tekrar 'it' zamiri bırakılmaz.",
    "expEN": "Use 'that' or 'which' to define food and objects, and never leave a redundant 'it' inside the clause.",
    "expUA": "Для означення їжі та предметів вживається 'that' або 'which', без зайвого займенника 'it' усередині."
  },
  {
    "level": "A2",
    "sentenceType": "PLACES_TIME",
    "category": "Zaman Tanımlama ve Olumsuz Cümle (Time - when)",
    "tr": "Yağmurun durduğu hafta sonu evde kalmadık.",
    "ua": "Ми не залиши́лися вдо́ма на вихідни́х, коли́ припини́вся дощ.",
    "uaPron": "mı ne zalıŞIlısya VDOma na vıhidNIH koLI prıpıNIVsya doşç",
    "correctIndex": 2,
    "options": [
      {
        "en": "We did not stay home on the weekend where the rain stopped.",
        "pron": "vii did nat stey houm on dı VİİKend veer dı reyn stapt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. Zaman Bağlacı: 'weekend' bir mekan değil zaman dilimidir; 'where' yerine 'when' kullanılmalıdır."
      },
      {
        "en": "We did not stay home on the weekend who the rain stopped.",
        "pron": "vii did nat stey houm on dı VİİKend huu dı reyn stapt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; zaman ifadeleri için 'when' kullanılır."
      },
      {
        "en": "We did not stay home on the weekend when the rain stopped.",
        "pron": "vii did nat stey houm on dı VİİKend ven dı reyn stapt",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "We did not stay home on the weekend when the rain stopped then.",
        "pron": "vii did nat stey houm on dı VİİKend ven dı reyn stapt den",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'when' bağlacı kullanıldığında cümle sonuna tekrar 'then' zaman zarfı eklenmez."
      },
      {
        "en": "We did not stay home on the weekend whose the rain stopped.",
        "pron": "vii did nat stey houm on dı VİİKend huuz dı reyn stapt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir, zaman bağlacı olarak kullanılmaz."
      }
    ],
    "expTR": "Hafta sonu, gün veya tatil gibi zaman kavramlarını tanımlarken 'when' bağlacı kullanılır ve cümle sonuna tekrar 'then' eklenmez.",
    "expEN": "Use 'when' to define time expressions like 'weekend', and never add a redundant 'then' at the end.",
    "expUA": "Для означення часових понять, таких як 'weekend', вживається 'when', без зайвого 'then' у кінці."
  },
  /* ==========================================================================
     15-A1-B1 DEFINING & NON-DEFINING RELATIVE CLAUSES (SIFAT CÜMLECİKLERİ)
     Dosya Adı: relative-clauses-questions.js
     Bölüm: A2 — Paket 9 (Sorular: 41 - 45 / 50)
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama (Defining - who / that)",
    "tr": "Müzik dinlemeyi seven kuzenim bize neşeli bir şarkı gönderdi.",
    "ua": "Мій двою́рідний брат, яки́й лю́бить слу́хати му́зику, надісла́в нам весе́лу пі́сню.",
    "uaPron": "miy dvoYUrıdnıy brat yaKIY LYUbıt SLUhatı MUzıku nadisLAV nam veSElu Pİsnyu",
    "correctIndex": 3,
    "options": [
      {
        "en": "My cousin which loves listening to music sent us a happy song.",
        "pron": "may KAzın viç lavz Lİsınıng tu MYUUzik sent as ı HEpi song",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "My cousin who he loves listening to music sent us a happy song.",
        "pron": "may KAzın huu hii lavz Lİsınıng tu MYUUzik sent as ı HEpi song",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'he' öznesi bırakılmaz."
      },
      {
        "en": "My cousin where loves listening to music sent us a happy song.",
        "pron": "may KAzın veer lavz Lİsınıng tu MYUUzik sent as ı HEpi song",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "My cousin who loves listening to music sent us a happy song.",
        "pron": "may KAzın huu lavz Lİsınıng tu MYUUzik sent as ı HEpi song",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "My cousin whose loves listening to music sent us a happy song.",
        "pron": "may KAzın huuz lavz Lİsınıng tu MYUUzik sent as ı HEpi song",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('loves') önüne gelmez."
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'he/she'."
  },
  {
    "level": "A2",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan İçinde Eylem (Places - where)",
    "tr": "Hafta sonu yüzdüğümüz otel bahçesinde dinlendik.",
    "ua": "Ми відпочи́ли в готе́льному саду́, де ми пла́вали на вихідни́х.",
    "uaPron": "mı vidpoÇIlı v hoTELnomu saDU de mı PLAvalı na vıhidNIH",
    "correctIndex": 0,
    "options": [
      {
        "en": "We rested in the hotel garden where we swam on the weekend.",
        "pron": "vii REStıd in dı houTEL GAARdın veer vii svem on dı VİİKend",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "We rested in the hotel garden which we swam on the weekend.",
        "pron": "vii REStıd in dı houTEL GAARdın viç vii svem on dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which' Tuzağı: Bahçenin içinde yüzme eylemi gerçekleştiği için edatsız 'which' yerine 'where' gerekir."
      },
      {
        "en": "We rested in the hotel garden where we swam there on the weekend.",
        "pron": "vii REStıd in dı houTEL GAARdın veer vii svem deır on dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'where' zaten 'orada' anlamını taşıdığı için cümle içine tekrar 'there' yer zarfı bırakılmaz."
      },
      {
        "en": "We rested in the hotel garden who we swam on the weekend.",
        "pron": "vii REStıd in dı houTEL GAARdın huu vii svem on dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; mekanlarda eylem yeri için 'where' kullanılır."
      },
      {
        "en": "We rested in the hotel garden whose we swam on the weekend.",
        "pron": "vii REStıd in dı houTEL GAARdın huuz vii svem on dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir; bir yerde gerçekleşen eylemi bağlamak için 'where' kullanılmalıdır."
      }
    ],
    "expTR": "Bir yer isminin içinde gerçekleşen eylemi ('swam') bağlarken 'where' kullanılır ('in which' yoksa tek başına 'which' kullanılmaz).",
    "expEN": "Use 'where' when an action happens inside a place ('swam'), rather than bare 'which'.",
    "expUA": "Коли дія відбувається всередині певного місця ('swam'), вживається 'where', а не 'which' без прийменника."
  },
  {
    "level": "A2",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi (Non-Defining - , which ... ,)",
    "tr": "Sağlık için harika olan günlük egzersiz bize enerji veriyor.",
    "ua": "Щоде́нні впра́ви, які́ чудо́ві для здоро́в'я, даю́ть нам енергію.",
    "uaPron": "şçoDENni VPRAvı yaKİ çuDOvi dlya zdoROVya daYUT nam eNERhiyu",
    "correctIndex": 1,
    "options": [
      {
        "en": "Our morning exercise, that is great for health, helps everybody feel good.",
        "pron": "aur MOORning EKşırsayz, det iz greyt for helth, helps EVribadi fiil gud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "Our morning exercise, which is great for health, helps everybody feel good.",
        "pron": "aur MOORning EKşırsayz, viç iz greyt for helth, helps EVribadi fiil gud",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "Our morning exercise, who is great for health, helps everybody feel good.",
        "pron": "aur MOORning EKşırsayz, huu iz greyt for helth, helps EVribadi fiil gud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız kavramları ve aktiviteleri nitelerken 'who' değil 'which' kullanılır."
      },
      {
        "en": "Our morning exercise, which it is great for health, helps everybody feel good.",
        "pron": "aur MOORning EKşırsayz, viç it iz greyt for helth, helps EVribadi fiil gud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'which' bağlacından sonra tekrar 'it' öznesi eklenmez."
      },
      {
        "en": "Our morning exercise, where is great for health, helps everybody feel good.",
        "pron": "aur MOORning EKşırsayz, veer iz greyt for helth, helps EVribadi fiil gud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı soyut kavramları özne olarak nitelemek için kullanılamaz."
      }
    ],
    "expTR": "İki virgül arasında bilinen bir kavrama ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'which' kullanılır.",
    "expEN": "When adding extra information about a known concept between commas (Non-Defining), 'that' is forbidden; always use 'which'.",
    "expUA": "Додаючи додаткову інформацію про відоме поняття між комами (Non-Defining), вживайте лише 'which' ('that' заборонено)."
  },
  {
    "level": "A2",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (What was the game that...)",
    "tr": "Dün arkadaşlarınla oynadığın yeni oyun neydi?",
    "ua": "Яко́ю була́ нова́ гра, в яку́ ти вчо́ра грав із дру́зями?",
    "uaPron": "yaKOyu buLA noVA hra v yaKU tı VÇOra hrav iz DRUzyamı",
    "correctIndex": 4,
    "options": [
      {
        "en": "What was the new game who you played with your friends yesterday?",
        "pron": "vat vaz dı nyuu geym huu yuu pleyd vid yor frendz YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir varlığı ('game') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "What was the new game that you played it with your friends yesterday?",
        "pron": "vat vaz dı nyuu geym det yuu pleyd it vid yor frendz YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten oyunu temsil ettiği için cümle içine tekrar 'it' zamiri konulmaz."
      },
      {
        "en": "What was the new game where you played with your friends yesterday?",
        "pron": "vat vaz dı nyuu geym veer yuu pleyd vid yor frendz YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimlerinde kullanılan 'where' bağlacı oyun gibi kavramları nitelemek için kullanılmaz."
      },
      {
        "en": "What the new game was that you played with your friends yesterday?",
        "pron": "vat dı nyuu geym vaz det yuu pleyd vid yor frendz YEStırdey",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında 'was' yardımcı fiili özneden ('the new game') önce gelmelidir."
      },
      {
        "en": "What was the new game that you played with your friends yesterday?",
        "pron": "vat vaz dı nyuu geym det yuu pleyd vid yor frendz YEStırdey",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      }
    ],
    "expTR": "Oyun ve nesneleri tanımlarken 'that' veya 'which' kullanılır; ilgi cümleciğinin içine tekrar 'it' zamiri bırakılmaz.",
    "expEN": "Use 'that' or 'which' to define games and objects, and never leave a redundant 'it' inside the clause.",
    "expUA": "Для означення ігор та предметів вживається 'that' або 'which', без зайвого займенника 'it' усередині."
  },
  {
    "level": "A2",
    "sentenceType": "PLACES_TIME",
    "category": "Sahiplik İlişkisi ve Olumsuz Cümle (Possession - whose)",
    "tr": "Mesajı geç ulaşan misafir havaalanından henüz ayrılmadı.",
    "ua": "Гість, чиє́ повідо́млення надійшло́ пі́зно, ще не ви́їхав з аеропо́рту.",
    "uaPron": "hist çıYE poviDOMlennya nadiyŞLO PİZno şçe ne VIyihav z aeroPORtu",
    "correctIndex": 2,
    "options": [
      {
        "en": "The guest who's message arrived late did not leave the airport.",
        "pron": "dı gest huuz MEsıc ıRAYVD leyt did nat liiv dı EERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' ile 'who's' Karışıklığı: 'who's' ('who is / who has') kısaltmasıdır; sahiplik bildirmek için 'whose' yazılmalıdır."
      },
      {
        "en": "The guest which message arrived late did not leave the airport.",
        "pron": "dı gest viç MEsıc ıRAYVD leyt did nat liiv dı EERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Misafirin mesajı anlamında sahiplik kurmak için 'which' değil 'whose' kullanılır."
      },
      {
        "en": "The guest whose message arrived late did not leave the airport.",
        "pron": "dı gest huuz MEsıc ıRAYVD leyt did nat liiv dı EERport",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "The guest whose his message arrived late did not leave the airport.",
        "pron": "dı gest huuz hiz MEsıc ıRAYVD leyt did nat liiv dı EERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' zaten sahiplik bildirdiği için arkasına tekrar 'his' iyelik sıfatı konulmaz."
      },
      {
        "en": "The guest where message arrived late did not leave the airport.",
        "pron": "dı gest veer MEsıc ıRAYVD leyt did nat liiv dı EERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı sahiplik ilişkisi kurmak için kullanılmaz."
      }
    ],
    "expTR": "Sahiplik bildirirken 'whose + isim' ('whose message') kalıbı kullanılır; 'who's' (who is / who has) ile karıştırılmamalıdır.",
    "expEN": "Use 'whose + noun' ('whose message') to indicate possession; do not confuse it with 'who's' (who is / who has).",
    "expUA": "Для вираження приналежності вживається 'whose + іменник' ('whose message'); не плутайте з 'who's' (who is / who has)."
  },
  {
    "level": "A2",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama (Defining - who / that)",
    "tr": "Dün sokakta eski arabayı tamir eden biri su istedi.",
    "ua": "Хтось, хто вчо́ра полаго́див стару́ маши́ну на ву́лиці, попроси́в води́.",
    "uaPron": "htos hto VÇOra polaHOdıv staRU maŞInu na VUlıtsi poproSIV voDI",
    "correctIndex": 1,
    "options": [
      {
        "en": "Someone which fixed the old car in the street yesterday asked for water.",
        "pron": "SAMvan viç fikst di ould kaar in dı striit YEStırdey eskt for VOtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "Someone who fixed the old car in the street yesterday asked for water.",
        "pron": "SAMvan huu fikst di ould kaar in dı striit YEStırdey eskt for VOtır",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "Someone who he fixed the old car in the street yesterday asked for water.",
        "pron": "SAMvan huu hii fikst di ould kaar in dı striit YEStırdey eskt for VOtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'he' öznesi bırakılmaz."
      },
      {
        "en": "Someone where fixed the old car in the street yesterday asked for water.",
        "pron": "SAMvan veer fikst di ould kaar in dı striit YEStırdey eskt for VOtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "Someone whose fixed the old car in the street yesterday asked for water.",
        "pron": "SAMvan huuz fikst di ould kaar in dı striit YEStırdey eskt for VOtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('fixed') önüne gelmez."
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'he/she'."
  },
  {
    "level": "A2",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan İçinde Eylem (Places - where)",
    "tr": "Teyzem her gün sohbet ettiğimiz mutfakta kahvaltı hazırlar.",
    "ua": "Моя́ ті́тка готу́є сніда́нок на ку́хні, де ми щодня́ спілку́ємося.",
    "uaPron": "moYA TİTka hoTUye sniDAnok na KUHni de mı şçoDNYA spilKUyemosya",
    "correctIndex": 3,
    "options": [
      {
        "en": "My aunt prepares breakfast in the kitchen which we chat every day.",
        "pron": "may ent priPERZ BREKfıst in dı Kİçın viç vii çet EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which' Tuzağı: Mutfağın içinde sohbet etme eylemi gerçekleştiği için edatsız 'which' yerine 'where' gerekir."
      },
      {
        "en": "My aunt prepares breakfast in the kitchen where we chat there every day.",
        "pron": "may ent priPERZ BREKfıst in dı Kİçın veer vii çet deır EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'where' zaten 'orada' anlamını taşıdığı için cümle içine tekrar 'there' yer zarfı bırakılmaz."
      },
      {
        "en": "My aunt prepares breakfast in the kitchen who we chat every day.",
        "pron": "may ent priPERZ BREKfıst in dı Kİçın huu vii çet EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; mekanlarda eylem yeri için 'where' kullanılır."
      },
      {
        "en": "My aunt prepares breakfast in the kitchen where we chat every day.",
        "pron": "may ent priPERZ BREKfıst in dı Kİçın veer vii çet EVri dey",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "My aunt prepares breakfast in the kitchen whose we chat every day.",
        "pron": "may ent priPERZ BREKfıst in dı Kİçın huuz vii çet EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir; bir yerde gerçekleşen eylemi bağlamak için 'where' kullanılmalıdır."
      }
    ],
    "expTR": "Bir yer isminin içinde gerçekleşen eylemi ('chat') bağlarken 'where' kullanılır ('in which' yoksa tek başına 'which' kullanılmaz).",
    "expEN": "Use 'where' when an action happens inside a place ('chat'), rather than bare 'which'.",
    "expUA": "Коли дія відбувається всередині певного місця ('chat'), вживається 'where', а не 'which' без прийменника."
  },
  {
    "level": "A2",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi (Non-Defining - , who ... ,)",
    "tr": "Dün akşam tren istasyonuna varan oda arkadaşım ekmek ve çay getirdi.",
    "ua": "Мій сусі́д по кімна́ті, яки́й прибу́в на залізни́чний вокза́л учо́ра вве́чері, прині́с хліб і чай.",
    "uaPron": "miy suSİD po kimNAti yaKIY prıBUV na zalizNIÇnıy vokZAL uÇOra VVEçeri prıNİS hlib i çay",
    "correctIndex": 0,
    "options": [
      {
        "en": "My roommate, who arrived at the train station yesterday evening, brought bread and tea.",
        "pron": "may RUUMmeyt, huu ıRAYVD et dı treyn STEYşın YEStırdey İİVning, broot bred end tii",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "My roommate, that arrived at the train station yesterday evening, brought bread and tea.",
        "pron": "may RUUMmeyt, det ıRAYVD et dı treyn STEYşın YEStırdey İİVning, broot bred end tii",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "My roommate, which arrived at the train station yesterday evening, brought bread and tea.",
        "pron": "may RUUMmeyt, viç ıRAYVD et dı treyn STEYşın YEStırdey İİVning, broot bred end tii",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken virgüllü yapılarda da 'which' değil 'who' kullanılır."
      },
      {
        "en": "My roommate, who he arrived at the train station yesterday evening, brought bread and tea.",
        "pron": "may RUUMmeyt, huu hii ıRAYVD et dı treyn STEYşın YEStırdey İİVning, broot bred end tii",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra tekrar 'he' öznesi eklenmez."
      },
      {
        "en": "My roommate, whose arrived at the train station yesterday evening, brought bread and tea.",
        "pron": "may RUUMmeyt, huuz ıRAYVD et dı treyn STEYşın YEStırdey İİVning, broot bred end tii",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sahiplik bildiren 'whose' doğrudan fiilin ('arrived') önüne gelmez; kişi öznesi için 'who' gerekir."
      }
    ],
    "expTR": "İki virgül arasında bilinen bir kişiye ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'who' kullanılır.",
    "expEN": "When adding extra information about a known person between commas (Non-Defining), 'that' is forbidden; always use 'who'.",
    "expUA": "Додаючи додаткову інформацію про відому людину між комами (Non-Defining), вживайте лише 'who' ('that' заборонено)."
  },
  {
    "level": "A2",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (Which clothes do ... wear that...)",
    "tr": "Bugün mağazadan satın aldığın hangi kıyafetleri giyiyorsun?",
    "ua": "Яки́й о́дяг, яки́й ти купи́в сього́дні в магази́ні, ти но́сиш?",
    "uaPron": "yaKIY Odyah yaKIY tı kuPIV syoHODni v mahaZİni tı NOsış",
    "correctIndex": 2,
    "options": [
      {
        "en": "Which clothes do you wear who you bought at the store today?",
        "pron": "viç kloudz duu yuu veer huu yuu boot et dı stoor tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir eşyayı ('clothes') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "Which clothes do you wear that you bought them at the store today?",
        "pron": "viç kloudz duu yuu veer det yuu boot dem et dı stoor tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten kıyafetleri temsil ettiği için cümle içine tekrar 'them' zamiri konulmaz."
      },
      {
        "en": "Which clothes do you wear that you bought at the store today?",
        "pron": "viç kloudz duu yuu veer det yuu boot et dı stoor tıDEY",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "Which clothes do you wear where you bought at the store today?",
        "pron": "viç kloudz duu yuu veer veer yuu boot et dı stoor tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimlerinde kullanılan 'where' bağlacı kıyafet gibi eşyaları nitelemek için kullanılmaz."
      },
      {
        "en": "Which clothes you wear that you bought at the store today?",
        "pron": "viç kloudz yuu veer det yuu boot et dı stoor tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında özneden önce 'do' yardımcı fiili ('Which clothes do you wear...') kullanılmalıdır."
      }
    ],
    "expTR": "Kıyafet ve eşyaları tanımlarken 'that' veya 'which' kullanılır; ilgi cümleciğinin içine tekrar 'them' zamiri bırakılmaz.",
    "expEN": "Use 'that' or 'which' to define clothes and objects, and never leave a redundant 'them' inside the clause.",
    "expUA": "Для означення одягу та предметів вживається 'that' або 'which', без зайвого займенника 'them' усередині."
  },
  /* ==========================================================================
     15-A1-B1 DEFINING & NON-DEFINING RELATIVE CLAUSES (SIFAT CÜMLECİKLERİ)
     Dosya Adı: relative-clauses-questions.js
     Bölüm: B1 — Paket 1 (Sorular: 1 - 5 / 50)
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "PLACES_TIME",
    "category": "Zaman Tanımlama ve Olumsuz Cümle (Time - when)",
    "tr": "Karın başladığı tatil boyunca hiç kimse evden ayrılmadı.",
    "ua": "Ніхто́ не вихо́див із до́му під час свя́та, коли́ поча́вся сніг.",
    "uaPron": "nihTO ne vıHOdıv iz DOmu pid ças SVYAta koLI poÇAVsya snih",
    "correctIndex": 4,
    "options": [
      {
        "en": "Nobody left home during the holiday where the snow started.",
        "pron": "NOUbadi left houm DUUring dı HAlıdey veer dı snou STAARtıd",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. Zaman Bağlacı: 'holiday' bir mekan değil zaman dilimidir; 'where' yerine 'when' kullanılmalıdır."
      },
      {
        "en": "Nobody left home during the holiday who the snow started.",
        "pron": "NOUbadi left houm DUUring dı HAlıdey huu dı snou STAARtıd",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; zaman ifadeleri için 'when' kullanılır."
      },
      {
        "en": "Nobody left home during the holiday when the snow started then.",
        "pron": "NOUbadi left houm DUUring dı HAlıdey ven dı snou STAARtıd den",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'when' bağlacı kullanıldığında cümle sonuna tekrar 'then' zaman zarfı eklenmez."
      },
      {
        "en": "Nobody left home during the holiday whose the snow started.",
        "pron": "NOUbadi left houm DUUring dı HAlıdey huuz dı snou STAARtıd",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir, zaman bağlacı olarak kullanılmaz."
      },
      {
        "en": "Nobody left home during the holiday when the snow started.",
        "pron": "NOUbadi left houm DUUring dı HAlıdey ven dı snou STAARtıd",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      }
    ],
    "expTR": "Tatil, hafta sonu veya gün gibi zaman kavramlarını tanımlarken 'when' bağlacı kullanılır ve cümle sonuna tekrar 'then' eklenmez.",
    "expEN": "Use 'when' to define time expressions like 'holiday', and never add a redundant 'then' at the end.",
    "expUA": "Для означення часових понять, таких як 'holiday', вживається 'when', без зайвого 'then' у кінці."
  },
  {
    "level": "A2",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama (Defining - who / that)",
    "tr": "Ofiste yeni bir iş bulan amcam annemle babama mesaj attı.",
    "ua": "Мій дя́дько, яки́й отри́мав нову́ робо́ту в о́фісі, написа́в повідо́млення мої́м батька́м.",
    "uaPron": "miy DYADko yaKIY otRImav noVU roBOtu v Ofisi napıSAV poviDOMlennya moYİM batKAM",
    "correctIndex": 0,
    "options": [
      {
        "en": "My uncle who got a new job at the office texted my parents.",
        "pron": "may ANkıl huu gat ı nyuu cab et di Ofıs TEKstıd may PErınts",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "My uncle which got a new job at the office texted my parents.",
        "pron": "may ANkıl viç gat ı nyuu cab et di Ofıs TEKstıd may PErınts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "My uncle who he got a new job at the office texted my parents.",
        "pron": "may ANkıl huu hii gat ı nyuu cab et di Ofıs TEKstıd may PErınts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'he' öznesi bırakılmaz."
      },
      {
        "en": "My uncle where got a new job at the office texted my parents.",
        "pron": "may ANkıl veer gat ı nyuu cab et di Ofıs TEKstıd may PErınts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "My uncle whose got a new job at the office texted my parents.",
        "pron": "may ANkıl huuz gat ı nyuu cab et di Ofıs TEKstıd may PErınts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('got') önüne gelmez."
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'he/she'."
  },
  {
    "level": "A2",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan İçinde Eylem ve Olumsuz Cümle (Places - where)",
    "tr": "Oda arkadaşım dün vakit geçirdiğimiz kafeyi bulamadı.",
    "ua": "Мій сусі́д по кімна́ті не знайшо́в кафе́, де ми вчо́ра провели́ час.",
    "uaPron": "miy suSİD po kimNAti ne znayŞOV kaFE de mı VÇOra proveLI ças",
    "correctIndex": 2,
    "options": [
      {
        "en": "My roommate did not find the cafe which we spent time yesterday.",
        "pron": "may RUUMmeyt did nat faynd dı kaFEY viç vii spent taym YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which' Tuzağı: Kafenin içinde vakit geçirme eylemi gerçekleştiği için edatsız 'which' yerine 'where' gerekir."
      },
      {
        "en": "My roommate did not find the cafe where we spent time there yesterday.",
        "pron": "may RUUMmeyt did nat faynd dı kaFEY veer vii spent taym deır YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'where' zaten 'orada' anlamını taşıdığı için cümle içine tekrar 'there' yer zarfı bırakılmaz."
      },
      {
        "en": "My roommate did not find the cafe where we spent time yesterday.",
        "pron": "may RUUMmeyt did nat faynd dı kaFEY veer vii spent taym YEStırdey",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "My roommate did not find the cafe who we spent time yesterday.",
        "pron": "may RUUMmeyt did nat faynd dı kaFEY huu vii spent taym YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; mekanlarda eylem yeri için 'where' kullanılır."
      },
      {
        "en": "My roommate did not find the cafe whose we spent time yesterday.",
        "pron": "may RUUMmeyt did nat faynd dı kaFEY huuz vii spent taym YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir; bir yerde gerçekleşen eylemi bağlamak için 'where' kullanılmalıdır."
      }
    ],
    "expTR": "Bir yer isminin içinde gerçekleşen eylemi ('spent time') bağlarken 'where' kullanılır ('in which' yoksa tek başına 'which' kullanılmaz).",
    "expEN": "Use 'where' when an action happens inside a place ('spent time'), rather than bare 'which'.",
    "expUA": "Коли дія відбувається всередині певного місця ('spent time'), вживається 'where', а не 'which' без прийменника."
  },
  {
    "level": "A2",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi (Non-Defining - , which ... ,)",
    "tr": "Akşam yemeğinden sonra başlayan film herkese iyi bir fikir verdi.",
    "ua": "Фільм, яки́й поча́вся пі́сля вече́рі, дав усі́м га́рну іде́ю.",
    "uaPron": "film yaKIY poÇAVsya PİSlya veÇEri dav uSİM HARnu iDEyu",
    "correctIndex": 4,
    "options": [
      {
        "en": "The movie, that started after dinner, gave everybody a good idea.",
        "pron": "dı MUUvi, det STAARtıd EFtır Dİnır, geyv EVribadi ı gud ayDİİ-ı",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "The movie, who started after dinner, gave everybody a good idea.",
        "pron": "dı MUUvi, huu STAARtıd EFtır Dİnır, geyv EVribadi ı gud ayDİİ-ı",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız varlıkları ve filmleri nitelerken 'who' değil 'which' kullanılır."
      },
      {
        "en": "The movie, which it started after dinner, gave everybody a good idea.",
        "pron": "dı MUUvi, viç it STAARtıd EFtır Dİnır, geyv EVribadi ı gud ayDİİ-ı",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'which' bağlacından sonra tekrar 'it' öznesi eklenmez."
      },
      {
        "en": "The movie, where started after dinner, gave everybody a good idea.",
        "pron": "dı MUUvi, veer STAARtıd EFtır Dİnır, geyv EVribadi ı gud ayDİİ-ı",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı nesneleri özne olarak nitelemek için kullanılamaz."
      },
      {
        "en": "The movie, which started after dinner, gave everybody a good idea.",
        "pron": "dı MUUvi, viç STAARtıd EFtır Dİnır, geyv EVribadi ı gud ayDİİ-ı",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      }
    ],
    "expTR": "İki virgül arasında bilinen bir nesneye ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'which' kullanılır.",
    "expEN": "When adding extra information about a known object between commas (Non-Defining), 'that' is forbidden; always use 'which'.",
    "expUA": "Додаючи додаткову інформацію про відомий предмет між комами (Non-Defining), вживайте лише 'which' ('that' заборонено)."
  },
  /* ==========================================================================
     15-A1-B1 DEFINING & NON-DEFINING RELATIVE CLAUSES (SIFAT CÜMLECİKLERİ)
     Dosya Adı: relative-clauses-questions.js
     Bölüm: B1 — Paket 2 (Sorular: 6 - 10 / 50)
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (Where did ... put the letter that...)",
    "tr": "Bugün kız kardeşimden gelen mektubu nereye koydun?",
    "ua": "Куди́ ти покла́в листа́, яки́й сього́дні прийшо́в від моєї́ сестри́?",
    "uaPron": "kuDI tı pokLAV lısTA yaKIY syoHODni prıyŞOV vid moYEyi sesTRI",
    "correctIndex": 1,
    "options": [
      {
        "en": "Where did you put the letter who arrived from my sister today?",
        "pron": "veer did yuu put dı LEtır huu ıRAYVD from may SİStır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir nesneyi ('letter') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "Where did you put the letter that arrived from my sister today?",
        "pron": "veer did yuu put dı LEtır det ıRAYVD from may SİStır tıDEY",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "Where did you put the letter that it arrived from my sister today?",
        "pron": "veer did yuu put dı LEtır det it ıRAYVD from may SİStır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten mektubu temsil ettiği için cümle içine tekrar 'it' öznesi konulmaz."
      },
      {
        "en": "Where did you put the letter where arrived from my sister today?",
        "pron": "veer did yuu put dı LEtır veer ıRAYVD from may SİStır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimlerinde kullanılan 'where' bağlacı mektup gibi nesneleri nitelemek için kullanılmaz."
      },
      {
        "en": "Where you put the letter that arrived from my sister today?",
        "pron": "veer yuu put dı LEtır det ıRAYVD from may SİStır tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili ('Where did you put...') kullanılmalıdır."
      }
    ],
    "expTR": "Mektup gibi cansız nesneleri özne konumunda tanımlarken 'that' veya 'which' kullanılır; tekrar 'it' zamiri eklenmez.",
    "expEN": "Use 'that' or 'which' as the subject to define objects like 'letter', without repeating 'it'.",
    "expUA": "Для означення предметів, таких як 'letter', у ролі підмета вживається 'that' або 'which' без повторення 'it'."
  },
  {
    "level": "A2",
    "sentenceType": "PLACES_TIME",
    "category": "Sahiplik İlişkisi (Possession - whose)",
    "tr": "Ceketi oturma odasında olan misafir babamla konuştu.",
    "ua": "Гість, чия́ ку́ртка була́ у віта́льні, поговори́в із мої́м та́том.",
    "uaPron": "hist çıYA KURTka buLA u viTALni pohovoRIV iz moYİM TAtom",
    "correctIndex": 3,
    "options": [
      {
        "en": "The guest who's jacket was in the living room talked with my father.",
        "pron": "dı gest huuz CEkıt vaz in dı Lİving ruum tookt vid may FAAdır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' ile 'who's' Karışıklığı: 'who's' ('who is / who has') kısaltmasıdır; sahiplik bildirmek için 'whose' yazılmalıdır."
      },
      {
        "en": "The guest which jacket was in the living room talked with my father.",
        "pron": "dı gest viç CEkıt vaz in dı Lİving ruum tookt vid may FAAdır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Misafirin ceketi anlamında sahiplik kurmak için 'which' değil 'whose' kullanılır."
      },
      {
        "en": "The guest whose his jacket was in the living room talked with my father.",
        "pron": "dı gest huuz hiz CEkıt vaz in dı Lİving ruum tookt vid may FAAdır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' zaten sahiplik bildirdiği için arkasına tekrar 'his' iyelik sıfatı konulmaz."
      },
      {
        "en": "The guest whose jacket was in the living room talked with my father.",
        "pron": "dı gest huuz CEkıt vaz in dı Lİving ruum tookt vid may FAAdır",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "The guest where jacket was in the living room talked with my father.",
        "pron": "dı gest veer CEkıt vaz in dı Lİving ruum tookt vid may FAAdır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı sahiplik ilişkisi kurmak için kullanılmaz."
      }
    ],
    "expTR": "Sahiplik bildirirken 'whose + isim' ('whose jacket') kalıbı kullanılır; 'who's' (who is / who has) ile karıştırılmamalıdır.",
    "expEN": "Use 'whose + noun' ('whose jacket') to indicate possession; do not confuse it with 'who's' (who is / who has).",
    "expUA": "Для вираження приналежності вживається 'whose + іменник' ('whose jacket'); не плутайте з 'who's' (who is / who has)."
  },
  {
    "level": "A2",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama ve Olumsuz Cümle (Defining - who / that)",
    "tr": "Şehre taşınan oda arkadaşım doğum günümü unutmadı.",
    "ua": "Мій сусі́д по кімна́ті, яки́й переї́хав до мі́ста, не забу́в про мій день наро́дження.",
    "uaPron": "miy suSİD po kimNAti yaKIY pereYİhav do MİSta ne zaBUV pro miy den naROJdennya",
    "correctIndex": 3,
    "options": [
      {
        "en": "My roommate which moved to the city did not forget my birthday.",
        "pron": "may RUUMmeyt viç muuvd tu dı Sİti did nat forGET may BÖÖRTHdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "My roommate who he moved to the city did not forget my birthday.",
        "pron": "may RUUMmeyt huu hii muuvd tu dı Sİti did nat forGET may BÖÖRTHdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'he' öznesi bırakılmaz."
      },
      {
        "en": "My roommate where moved to the city did not forget my birthday.",
        "pron": "may RUUMmeyt veer muuvd tu dı Sİti did nat forGET may BÖÖRTHdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "My roommate who moved to the city did not forget my birthday.",
        "pron": "may RUUMmeyt huu muuvd tu dı Sİti did nat forGET may BÖÖRTHdey",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "My roommate whose moved to the city did not forget my birthday.",
        "pron": "may RUUMmeyt huuz muuvd tu dı Sİti did nat forGET may BÖÖRTHdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('moved') önüne gelmez."
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'he/she'."
  },
  {
    "level": "A2",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan İçinde Eylem (Places - where)",
    "tr": "Akşam yemeği yediğimiz restoranı herkes beğendi.",
    "ua": "Усі́м сподо́бався рестора́н, де ми вече́ряли.",
    "uaPron": "uSİM spoDObavsya restoRAN de mı veÇEryalı",
    "correctIndex": 0,
    "options": [
      {
        "en": "Everybody liked the restaurant where we had dinner.",
        "pron": "EVribadi laykt dı REStırant veer vii hed Dİnır",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "Everybody liked the restaurant which we had dinner.",
        "pron": "EVribadi laykt dı REStırant viç vii hed Dİnır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which' Tuzağı: Restoranın içinde akşam yemeği yeme eylemi gerçekleştiği için edatsız 'which' yerine 'where' gerekir."
      },
      {
        "en": "Everybody liked the restaurant where we had dinner there.",
        "pron": "EVribadi laykt dı REStırant veer vii hed Dİnır deır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'where' zaten 'orada' anlamını taşıdığı için cümle sonuna tekrar 'there' yer zarfı bırakılmaz."
      },
      {
        "en": "Everybody liked the restaurant who we had dinner.",
        "pron": "EVribadi laykt dı REStırant huu vii hed Dİnır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; mekanlarda eylem yeri için 'where' kullanılır."
      },
      {
        "en": "Everybody liked the restaurant whose we had dinner.",
        "pron": "EVribadi laykt dı REStırant huuz vii hed Dİnır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir; bir yerde gerçekleşen eylemi bağlamak için 'where' kullanılmalıdır."
      }
    ],
    "expTR": "Bir yer isminin içinde gerçekleşen eylemi ('had dinner') bağlarken 'where' kullanılır ('in which' yoksa tek başına 'which' kullanılmaz).",
    "expEN": "Use 'where' when an action happens inside a place ('had dinner'), rather than bare 'which'.",
    "expUA": "Коли дія відбувається всередині певного місця ('had dinner'), вживається 'where', а не 'which' без прийменника."
  },
  /* ==========================================================================
     15-A1-B1 DEFINING & NON-DEFINING RELATIVE CLAUSES (SIFAT CÜMLECİKLERİ)
     Dosya Adı: relative-clauses-questions.js
     Bölüm: B1 — Paket 3 (Sorular: 11 - 15 / 50)
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi (Non-Defining - , who ... ,)",
    "tr": "Hafta sonu seyahat eden annemle babam bavullarını evde toplar.",
    "ua": "Мої́ батьки́, які́ подорожу́ють на вихідни́х, паку́ють свої́ валі́зи вдо́ма.",
    "uaPron": "moYİ batKI yaKİ podoroJUyut na vıhidNIH paKUyut svoYİ vaLİzı VDOma",
    "correctIndex": 2,
    "options": [
      {
        "en": "My parents, that travel on the weekend, pack their suitcases at home.",
        "pron": "may PErınts, det TREvıl on dı VİİKend, pek deır SUUTkeysız et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "My parents, which travel on the weekend, pack their suitcases at home.",
        "pron": "may PErınts, viç TREvıl on dı VİİKend, pek deır SUUTkeysız et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken virgüllü yapılarda da 'which' değil 'who' kullanılır."
      },
      {
        "en": "My parents, who travel on the weekend, pack their suitcases at home.",
        "pron": "may PErınts, huu TREvıl on dı VİİKend, pek deır SUUTkeysız et houm",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "My parents, who they travel on the weekend, pack their suitcases at home.",
        "pron": "may PErınts, huu dey TREvıl on dı VİİKend, pek deır SUUTkeysız et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra tekrar 'they' öznesi eklenmez."
      },
      {
        "en": "My parents, whose travel on the weekend, pack their suitcases at home.",
        "pron": "may PErınts, huuz TREvıl on dı VİİKend, pek deır SUUTkeysız et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sahiplik bildiren 'whose' doğrudan fiilin ('travel') önüne gelmez; kişi öznesi için 'who' gerekir."
      }
    ],
    "expTR": "İki virgül arasında bilinen kişilere ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'who' kullanılır.",
    "expEN": "When adding extra information about known people between commas (Non-Defining), 'that' is forbidden; always use 'who'.",
    "expUA": "Додаючи додаткову інформацію про відомих людей між комами (Non-Defining), вживайте лише 'who' ('that' заборонено)."
  },
  {
    "level": "A2",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (Which song did ... choose that...)",
    "tr": "Kız kardeşin evde çalıştığı hangi şarkıyı seçti?",
    "ua": "Яку́ пі́сню, яку́ твоя́ сестра́ репети́рувала вдо́ма, вона́ ви́брала?",
    "uaPron": "yaKU Pİsnyu yaKU tvoYA sesTRA repeTIruvala VDOma voNA VIBrala",
    "correctIndex": 4,
    "options": [
      {
        "en": "Which song did your sister choose who she practiced at home?",
        "pron": "viç song did yor SİStır çuuz huu şii PREKtıst et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir eseri ('song') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "Which song did your sister choose that she practiced it at home?",
        "pron": "viç song did yor SİStır çuuz det şii PREKtıst it et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten şarkıyı temsil ettiği için cümle içine tekrar 'it' zamiri konulmaz."
      },
      {
        "en": "Which song did your sister choose where she practiced at home?",
        "pron": "viç song did yor SİStır çuuz veer şii PREKtıst et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimlerinde kullanılan 'where' bağlacı şarkı gibi kavramları nitelemek için kullanılmaz."
      },
      {
        "en": "Which song your sister chose that she practiced at home?",
        "pron": "viç song yor SİStır çouz det şii PREKtıst et houm",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili ('Which song did your sister choose...') kullanılmalıdır."
      },
      {
        "en": "Which song did your sister choose that she practiced at home?",
        "pron": "viç song did yor SİStır çuuz det şii PREKtıst et houm",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      }
    ],
    "expTR": "Şarkı ve nesneleri tanımlarken 'that' veya 'which' kullanılır; ilgi cümleciğinin içine tekrar 'it' zamiri bırakılmaz.",
    "expEN": "Use 'that' or 'which' to define songs and objects, and never leave a redundant 'it' inside the clause.",
    "expUA": "Для означення пісні та предметів вживається 'that' або 'which', без зайвого займенника 'it' усередині."
  },
  {
    "level": "A2",
    "sentenceType": "PLACES_TIME",
    "category": "Sahiplik İlişkisi ve Olumsuz Cümle (Possession - whose)",
    "tr": "Sınavı dün olan öğrenci problemi anlamadı.",
    "ua": "Студе́нт, чий тест був учо́ра, не зрозумі́в пробле́му.",
    "uaPron": "stuDENT çıy test buv uÇOra ne zrozuMİV probLEmu",
    "correctIndex": 1,
    "options": [
      {
        "en": "The student who's test was yesterday did not understand the problem.",
        "pron": "dı STUUdınt huuz test vaz YEStırdey did nat andırSTEND dı PRABlım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' ile 'who's' Karışıklığı: 'who's' ('who is / who has') kısaltmasıdır; sahiplik bildirmek için 'whose' yazılmalıdır."
      },
      {
        "en": "The student whose test was yesterday did not understand the problem.",
        "pron": "dı STUUdınt huuz test vaz YEStırdey did nat andırSTEND dı PRABlım",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "The student which test was yesterday did not understand the problem.",
        "pron": "dı STUUdınt viç test vaz YEStırdey did nat andırSTEND dı PRABlım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Öğrencinin sınavı anlamında sahiplik kurmak için 'which' değil 'whose' kullanılır."
      },
      {
        "en": "The student whose his test was yesterday did not understand the problem.",
        "pron": "dı STUUdınt huuz hiz test vaz YEStırdey did nat andırSTEND dı PRABlım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' zaten sahiplik bildirdiği için arkasına tekrar 'his' iyelik sıfatı konulmaz."
      },
      {
        "en": "The student where test was yesterday did not understand the problem.",
        "pron": "dı STUUdınt veer test vaz YEStırdey did nat andırSTEND dı PRABlım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı sahiplik ilişkisi kurmak için kullanılmaz."
      }
    ],
    "expTR": "Sahiplik bildirirken 'whose + isim' ('whose test') kalıbı kullanılır; 'who's' (who is / who has) ile karıştırılmamalıdır.",
    "expEN": "Use 'whose + noun' ('whose test') to indicate possession; do not confuse it with 'who's' (who is / who has).",
    "expUA": "Для вираження приналежності вживається 'whose + іменник' ('whose test'); не плутайте з 'who's' (who is / who has)."
  },
  {
    "level": "A2",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama (Defining - who / that)",
    "tr": "Havaalanında biletini kaybeden turist amcamdan yardım istedi.",
    "ua": "Тури́ст, яки́й загуби́в свій квито́к в аеропо́рті, попроси́в допомо́ги в мого́ дя́дька.",
    "uaPron": "tuRIST yaKIY zahuBIV sviy kvıTOK v aeroPORti poproSIV dopoMOhi v moHO DYADka",
    "correctIndex": 2,
    "options": [
      {
        "en": "The tourist which lost his ticket at the airport asked my uncle for help.",
        "pron": "dı TUUrıst viç lost hiz Tİkıt et di EERport eskt may ANkıl for help",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "The tourist who he lost his ticket at the airport asked my uncle for help.",
        "pron": "dı TUUrıst huu hii lost hiz Tİkıt et di EERport eskt may ANkıl for help",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'he' öznesi bırakılmaz."
      },
      {
        "en": "The tourist who lost his ticket at the airport asked my uncle for help.",
        "pron": "dı TUUrıst huu lost hiz Tİkıt et di EERport eskt may ANkıl for help",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "The tourist where lost his ticket at the airport asked my uncle for help.",
        "pron": "dı TUUrıst veer lost hiz Tİkıt et di EERport eskt may ANkıl for help",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "The tourist whose lost his ticket at the airport asked my uncle for help.",
        "pron": "dı TUUrıst huuz lost hiz Tİkıt et di EERport eskt may ANkıl for help",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('lost') önüne gelmez."
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'he/she'."
  },
  /* ==========================================================================
     15-A1-B1 DEFINING & NON-DEFINING RELATIVE CLAUSES (SIFAT CÜMLECİKLERİ)
     Dosya Adı: relative-clauses-questions.js
     Bölüm: B1 — Paket 4 (Sorular: 16 - 20 / 50)
     ========================================================================== */
  {
    "level": "A2",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan İçinde Eylem (Places - where)",
    "tr": "Kuzenimin sabahları egzersiz yaptığı park evimize yakın.",
    "ua": "Парк, де мій двою́рідний брат трену́ється вра́нці, знахо́диться бі́ля на́шого буди́нку.",
    "uaPron": "park de miy dvoYUrıdnıy brat treNUyetsya VRANtsi znaHOdıtsya Bİlya NAşoho buDInku",
    "correctIndex": 4,
    "options": [
      {
        "en": "The park which my cousin exercises in the morning is near our house.",
        "pron": "dı paark viç may KAzın EKşırsayzız in dı MOORning iz niır aur haus",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which' Tuzağı: Parkın içinde egzersiz yapma eylemi gerçekleştiği için edatsız 'which' yerine 'where' gerekir."
      },
      {
        "en": "The park where my cousin exercises there in the morning is near our house.",
        "pron": "dı paark veer may KAzın EKşırsayzız deır in dı MOORning iz niır aur haus",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'where' zaten 'orada' anlamını taşıdığı için cümle içine tekrar 'there' yer zarfı bırakılmaz."
      },
      {
        "en": "The park who my cousin exercises in the morning is near our house.",
        "pron": "dı paark huu may KAzın EKşırsayzız in dı MOORning iz niır aur haus",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; mekanlarda eylem yeri için 'where' kullanılır."
      },
      {
        "en": "The park whose my cousin exercises in the morning is near our house.",
        "pron": "dı paark huuz may KAzın EKşırsayzız in dı MOORning iz niır aur haus",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir; bir yerde gerçekleşen eylemi bağlamak için 'where' kullanılmalıdır."
      },
      {
        "en": "The park where my cousin exercises in the morning is near our house.",
        "pron": "dı paark veer may KAzın EKşırsayzız in dı MOORning iz niır aur haus",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      }
    ],
    "expTR": "Bir yer isminin içinde gerçekleşen eylemi ('exercises') bağlarken 'where' kullanılır ('in which' yoksa tek başına 'which' kullanılmaz).",
    "expEN": "Use 'where' when an action happens inside a place ('exercises'), rather than bare 'which'.",
    "expUA": "Коли дія відбувається всередині певного місця ('exercises'), вживається 'where', а не 'which' без прийменника."
  },
  {
    "level": "A2",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi (Non-Defining - , who ... ,)",
    "tr": "Şehirde yaşayan teyzem doğum günüm için bana bir hediye gönderdi.",
    "ua": "Моя́ ті́тка, яка́ живе́ в мі́сті, надісла́ла мені́ подару́нок на мій день наро́дження.",
    "uaPron": "moYA TİTka yaKA jıVE v MİSti nadisLAla meNİ podaRUnok na miy den naROJdennya",
    "correctIndex": 1,
    "options": [
      {
        "en": "My aunt, that lives in the city, sent me a gift for my birthday.",
        "pron": "may ent, det livz in dı Sİti, sent mii ı gift for may BÖÖRTHdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "My aunt, who lives in the city, sent me a gift for my birthday.",
        "pron": "may ent, huu livz in dı Sİti, sent mii ı gift for may BÖÖRTHdey",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "My aunt, which lives in the city, sent me a gift for my birthday.",
        "pron": "may ent, viç livz in dı Sİti, sent mii ı gift for may BÖÖRTHdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken virgüllü yapılarda da 'which' değil 'who' kullanılır."
      },
      {
        "en": "My aunt, who she lives in the city, sent me a gift for my birthday.",
        "pron": "may ent, huu şii livz in dı Sİti, sent mii ı gift for may BÖÖRTHdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra tekrar 'she' öznesi eklenmez."
      },
      {
        "en": "My aunt, whose lives in the city, sent me a gift for my birthday.",
        "pron": "may ent, huuz livz in dı Sİti, sent mii ı gift for may BÖÖRTHdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sahiplik bildiren 'whose' doğrudan fiilin ('lives') önüne gelmez; kişi öznesi için 'who' gerekir."
      }
    ],
    "expTR": "İki virgül arasında bilinen bir kişiye ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'who' kullanılır.",
    "expEN": "When adding extra information about a known person between commas (Non-Defining), 'that' is forbidden; always use 'who'.",
    "expUA": "Додаючи додаткову інформацію про відому людину між комами (Non-Defining), вживайте лише 'who' ('that' заборонено)."
  },
  {
    "level": "A2",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (Who sent the email that...)",
    "tr": "Bugün ofiste aldığın e-postayı kim gönderdi?",
    "ua": "Хто надісла́в електро́нний лист, яки́й ти отри́мав сього́дні в о́фісі?",
    "uaPron": "hto nadisLAV elektRONnıy lıst yaKIY tı otRImav syoHODni v Ofisi",
    "correctIndex": 3,
    "options": [
      {
        "en": "Who sent the email who you received at the office today?",
        "pron": "huu sent di İİmeyl huu yuu riSİİVD et di Ofıs tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir iletiyi ('email') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "Who sent the email that you received it at the office today?",
        "pron": "huu sent di İİmeyl det yuu riSİİVD it et di Ofıs tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten e-postayı temsil ettiği için cümle içine tekrar 'it' zamiri konulmaz."
      },
      {
        "en": "Who sent the email where you received at the office today?",
        "pron": "huu sent di İİmeyl veer yuu riSİİVD et di Ofıs tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimlerinde kullanılan 'where' bağlacı e-posta gibi nesneleri nitelemek için kullanılmaz."
      },
      {
        "en": "Who sent the email that you received at the office today?",
        "pron": "huu sent di İİmeyl det yuu riSİİVD et di Ofıs tıDEY",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "Who did sent the email that you received at the office today?",
        "pron": "huu did sent di İİmeyl det yuu riSİİVD et di Ofıs tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Özneyi soran 'Who' sorularında araya 'did' girmez; fiil doğrudan geçmiş zaman ('sent') olarak kullanılır."
      }
    ],
    "expTR": "E-posta ve nesneleri tanımlarken 'that' veya 'which' kullanılır; ilgi cümleciğinin içine tekrar 'it' zamiri bırakılmaz.",
    "expEN": "Use 'that' or 'which' to define emails and objects, and never leave a redundant 'it' inside the clause.",
    "expUA": "Для означення електронного листа та предметів вживається 'that' або 'which', без зайвого займенника 'it' усередині."
  },
  {
    "level": "A2",
    "sentenceType": "PLACES_TIME",
    "category": "Sahiplik İlişkisi ve Olumsuz Cümle (Possession - whose)",
    "tr": "Arabası ofiste olan komşum karda araba kullanmadı.",
    "ua": "Мій сусі́д, чия́ маши́на була́ в о́фісі, не ї́здив у сніг.",
    "uaPron": "miy suSİD çıYA maŞIna buLA v Ofisi ne YİZdıv u snih",
    "correctIndex": 0,
    "options": [
      {
        "en": "My neighbor whose car was at the office did not drive in the snow.",
        "pron": "may NEYbır huuz kaar vaz et di Ofıs did nat drayv in dı snou",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "My neighbor who's car was at the office did not drive in the snow.",
        "pron": "may NEYbır huuz kaar vaz et di Ofıs did nat drayv in dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' ile 'who's' Karışıklığı: 'who's' ('who is / who has') kısaltmasıdır; sahiplik bildirmek için 'whose' yazılmalıdır."
      },
      {
        "en": "My neighbor which car was at the office did not drive in the snow.",
        "pron": "may NEYbır viç kaar vaz et di Ofıs did nat drayv in dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Komşunun arabası anlamında sahiplik kurmak için 'which' değil 'whose' kullanılır."
      },
      {
        "en": "My neighbor whose his car was at the office did not drive in the snow.",
        "pron": "may NEYbır huuz hiz kaar vaz et di Ofıs did nat drayv in dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' zaten sahiplik bildirdiği için arkasına tekrar 'his' iyelik sıfatı konulmaz."
      },
      {
        "en": "My neighbor where car was at the office did not drive in the snow.",
        "pron": "may NEYbır veer kaar vaz et di Ofıs did nat drayv in dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı sahiplik ilişkisi kurmak için kullanılmaz."
      }
    ],
    "expTR": "Sahiplik bildirirken 'whose + isim' ('whose car') kalıbı kullanılır; 'who's' (who is / who has) ile karıştırılmamalıdır.",
    "expEN": "Use 'whose + noun' ('whose car') to indicate possession; do not confuse it with 'who's' (who is / who has).",
    "expUA": "Для вираження приналежності вживається 'whose + іменник' ('whose car'); не плутайте з 'who's' (who is / who has)."
  },
  /* ==========================================================================
     15-A1-B1 DEFINING & NON-DEFINING RELATIVE CLAUSES (SIFAT CÜMLECİKLERİ)
     Dosya Adı: relative-clauses-questions.js
     Bölüm: B1 — Paket 5 (Sorular: 21 - 25 / 50)
     ========================================================================== */
  {
    "level": "B1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama (Defining - who / that)",
    "tr": "Toplantı sırasında proje programını açıklayan iş arkadaşım planımızı destekledi.",
    "ua": "Мій коле́га, яки́й поясни́в гра́фік проє́кту під час зу́стрічі, підтрима́в наш план.",
    "uaPron": "miy koLEha yaKIY poyasNIV HRAfik proYEKtu pid ças ZUStriçi pidTRImav naş plan",
    "correctIndex": 3,
    "options": [
      {
        "en": "My colleague which explained the project schedule during the meeting supported our plan.",
        "pron": "may KAliig viç iksPLEYND dı PRACekt SKEcuul DUUring dı Mİİting sıPOORtıd aur plen",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "My colleague who he explained the project schedule during the meeting supported our plan.",
        "pron": "may KAliig huu hii iksPLEYND dı PRACekt SKEcuul DUUring dı Mİİting sıPOORtıd aur plen",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'he' öznesi bırakılmaz."
      },
      {
        "en": "My colleague where explained the project schedule during the meeting supported our plan.",
        "pron": "may KAliig veer iksPLEYND dı PRACekt SKEcuul DUUring dı Mİİting sıPOORtıd aur plen",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "My colleague who explained the project schedule during the meeting supported our plan.",
        "pron": "may KAliig huu iksPLEYND dı PRACekt SKEcuul DUUring dı Mİİting sıPOORtıd aur plen",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "My colleague whose explained the project schedule during the meeting supported our plan.",
        "pron": "may KAliig huuz iksPLEYND dı PRACekt SKEcuul DUUring dı Mİİting sıPOORtıd aur plen",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('explained') önüne gelmez."
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'he/she'."
  },
  {
    "level": "B1",
    "sentenceType": "PLACES_TIME",
    "category": "Mekanın Kendisini Niteleme (Places - that / which vs. where)",
    "tr": "Yerel sakinler şehir merkezindeki otoyoldan geçen köprüyü beğeniyor.",
    "ua": "Місце́вим жи́телям подо́бається міст, яки́й перетина́є шосе́ в це́нтрі мі́ста.",
    "uaPron": "misTSEvım JItelyam poDObayetsya mist yaKIY peretıNAye şoSE v TSENtri MİSta",
    "correctIndex": 1,
    "options": [
      {
        "en": "Local residents like the bridge where crosses the highway downtown.",
        "pron": "LOUkıl REzıdınts layk dı bric veer KROsız dı HAYvey DAUNtaun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which / that' Tuzağı: Köprünün içinde bir eylem olmuyor; köprü doğrudan özne olarak ('crosses') niteleniyor. Bu nedenle 'where' değil 'that' veya 'which' gerekir."
      },
      {
        "en": "Local residents like the bridge that crosses the highway downtown.",
        "pron": "LOUkıl REzıdınts layk dı bric det KROsız dı HAYvey DAUNtaun",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "Local residents like the bridge who crosses the highway downtown.",
        "pron": "LOUkıl REzıdınts layk dı bric huu KROsız dı HAYvey DAUNtaun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Köprü cansız bir yapıdır; insanlar için kullanılan 'who' yerine 'that' veya 'which' kullanılır."
      },
      {
        "en": "Local residents like the bridge that it crosses the highway downtown.",
        "pron": "LOUkıl REzıdınts layk dı bric det it KROsız dı HAYvey DAUNtaun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten köprüyü temsil ettiği için cümle içine tekrar 'it' öznesi eklenmez."
      },
      {
        "en": "Local residents like the bridge whose crosses the highway downtown.",
        "pron": "LOUkıl REzıdınts layk dı bric huuz KROsız dı HAYvey DAUNtaun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('crosses') önüne gelmez."
      }
    ],
    "expTR": "Bir yer veya yapının içinde eylem gerçekleşmiyorsa ve yapı doğrudan özne olarak niteleniyorsa ('crosses'), 'where' yerine 'that' veya 'which' kullanılır.",
    "expEN": "When a place or structure is defined directly as the subject of a verb ('crosses') rather than where an action happens inside, use 'that' or 'which' instead of 'where'.",
    "expUA": "Коли споруда виступає безпосереднім підметом дії ('crosses'), а не місцем усередині якого відбувається дія, вживається 'that' або 'which', а не 'where'."
  },
  {
    "level": "B1",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi ve Olumsuz Cümle (Non-Defining - , who ... ,)",
    "tr": "Deneyimi olan antrenörümüz stadyumda bir sonuç beklemiyordu.",
    "ua": "Наш тре́нер, яки́й ма́є до́свід, не очі́кував результа́ту на стадіо́ні.",
    "uaPron": "naş TREner yaKIY MAye DOSvid ne oÇİkuvav rezulTAtu na stadiOni",
    "correctIndex": 4,
    "options": [
      {
        "en": "Our coach, that has experience, did not expect a result at the stadium.",
        "pron": "aur kouç, det hez iksPİİriıns, did nat iksPEKT ı riZALT et dı STEYdiım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "Our coach, which has experience, did not expect a result at the stadium.",
        "pron": "aur kouç, viç hez iksPİİriıns, did nat iksPEKT ı riZALT et dı STEYdiım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken virgüllü yapılarda da 'which' değil 'who' kullanılır."
      },
      {
        "en": "Our coach, who he has experience, did not expect a result at the stadium.",
        "pron": "aur kouç, huu hii hez iksPİİriıns, did nat iksPEKT ı riZALT et dı STEYdiım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra tekrar 'he' öznesi eklenmez."
      },
      {
        "en": "Our coach, whose has experience, did not expect a result at the stadium.",
        "pron": "aur kouç, huuz hez iksPİİriıns, did nat iksPEKT ı riZALT et dı STEYdiım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sahiplik bildiren 'whose' doğrudan fiilin ('has') önüne gelmez; kişi öznesi için 'who' gerekir."
      },
      {
        "en": "Our coach, who has experience, did not expect a result at the stadium.",
        "pron": "aur kouç, huu hez iksPİİriıns, did nat iksPEKT ı riZALT et dı STEYdiım",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      }
    ],
    "expTR": "İki virgül arasında bilinen bir kişiye ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'who' kullanılır.",
    "expEN": "When adding extra information about a known person between commas (Non-Defining), 'that' is forbidden; always use 'who'.",
    "expUA": "Додаючи додаткову інформацію про відому людину між комами (Non-Defining), вживайте лише 'who' ('that' заборонено)."
  },
  {
    "level": "B1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (Which laptop did ... check that...)",
    "tr": "Müdür internet bağlantısını kaybeden hangi dizüstü bilgisayarı kontrol etti?",
    "ua": "Яки́й ноутбу́к, яки́й втра́тив підклю́чення до інтерне́ту, переві́рив ме́неджер?",
    "uaPron": "yaKIY noutBUK yaKIY VTRAtıv pidKLYUçennya do interNEtu pereVİrıv MEnejer",
    "correctIndex": 0,
    "options": [
      {
        "en": "Which laptop did the manager check that lost the internet connection?",
        "pron": "viç LEPtaj did dı MEnıcır çek det lost di İNtırnet kıNEKşın",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "Which laptop did the manager check who lost the internet connection?",
        "pron": "viç LEPtaj did dı MEnıcır çek huu lost di İNtırnet kıNEKşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir cihazı ('laptop') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "Which laptop did the manager check that it lost the internet connection?",
        "pron": "viç LEPtaj did dı MEnıcır çek det it lost di İNtırnet kıNEKşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten dizüstü bilgisayarı temsil ettiği için cümle içine tekrar 'it' öznesi konulmaz."
      },
      {
        "en": "Which laptop did the manager check where lost the internet connection?",
        "pron": "viç LEPtaj did dı MEnıcır çek veer lost di İNtırnet kıNEKşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimlerinde kullanılan 'where' bağlacı bilgisayar gibi nesneleri nitelemek için kullanılmaz."
      },
      {
        "en": "Which laptop the manager checked that lost the internet connection?",
        "pron": "viç LEPtaj dı MEnıcır çekt det lost di İNtırnet kıNEKşın",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili ('Which laptop did the manager check...') kullanılmalıdır."
      }
    ],
    "expTR": "Cihaz ve nesneleri özne konumunda tanımlarken 'that' veya 'which' kullanılır; ilgi cümleciğinin içine tekrar 'it' öznesi bırakılmaz.",
    "expEN": "Use 'that' or 'which' as the subject to define devices and objects, and never leave a redundant 'it' inside the clause.",
    "expUA": "Для означення пристроїв та предметів у ролі підмета вживається 'that' або 'which', без зайвого займенника 'it' усередині."
  },
  {
    "level": "B1",
    "sentenceType": "PLACES_TIME",
    "category": "Sahiplik İlişkisi ve Olumsuz Cümle (Possession - whose)",
    "tr": "Cüzdanı sırt çantasında olan yolcu metroyu kaçırmadı.",
    "ua": "Пасажи́р, чий гамане́ць був у рюкзаку́, не спізни́вся на метро́.",
    "uaPron": "pasaJIR çıy hamaNETS buv u ryukzaKU ne spizNIVsya na metRO",
    "correctIndex": 2,
    "options": [
      {
        "en": "The passenger who's wallet was in the backpack did not miss the subway.",
        "pron": "dı PEsıncır huuz VAlıt vaz in dı BEKpek did nat mis dı SABvey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' ile 'who's' Karışıklığı: 'who's' ('who is / who has') kısaltmasıdır; sahiplik bildirmek için 'whose' yazılmalıdır."
      },
      {
        "en": "The passenger which wallet was in the backpack did not miss the subway.",
        "pron": "dı PEsıncır viç VAlıt vaz in dı BEKpek did nat mis dı SABvey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yolcunun cüzdanı anlamında sahiplik kurmak için 'which' değil 'whose' kullanılır."
      },
      {
        "en": "The passenger whose wallet was in the backpack did not miss the subway.",
        "pron": "dı PEsıncır huuz VAlıt vaz in dı BEKpek did nat mis dı SABvey",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "The passenger whose his wallet was in the backpack did not miss the subway.",
        "pron": "dı PEsıncır huuz hiz VAlıt vaz in dı BEKpek did nat mis dı SABvey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' zaten sahiplik bildirdiği için arkasına tekrar 'his' iyelik sıfatı konulmaz."
      },
      {
        "en": "The passenger where wallet was in the backpack did not miss the subway.",
        "pron": "dı PEsıncır veer VAlıt vaz in dı BEKpek did nat mis dı SABvey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı sahiplik ilişkisi kurmak için kullanılmaz."
      }
    ],
    "expTR": "Sahiplik bildirirken 'whose + isim' ('whose wallet') kalıbı kullanılır; 'who's' (who is / who has) ile karıştırılmamalıdır.",
    "expEN": "Use 'whose + noun' ('whose wallet') to indicate possession; do not confuse it with 'who's' (who is / who has).",
    "expUA": "Для вираження приналежності вживається 'whose + іменник' ('whose wallet'); не плутайте з 'who's' (who is / who has)."
  },
  {
    "level": "B1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama (Defining - who / that)",
    "tr": "Mahallede bisikletimi tamir eden tamirci bir sorun fark etti.",
    "ua": "Меха́нік, яки́й відремонтува́в мій велосипе́д у райо́ні, помі́тив пробле́му.",
    "uaPron": "meHAnik yaKIY vidremontuVAV miy velosıPED u raYOni poMİtıv probLEmu",
    "correctIndex": 4,
    "options": [
      {
        "en": "The mechanic which repaired my bicycle in the neighborhood noticed a problem.",
        "pron": "dı mıKEnik viç riPERD may BAYsıkıl in dı NEYbırhud NOUtıst ı PRABlım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "The mechanic who he repaired my bicycle in the neighborhood noticed a problem.",
        "pron": "dı mıKEnik huu hii riPERD may BAYsıkıl in dı NEYbırhud NOUtıst ı PRABlım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'he' öznesi bırakılmaz."
      },
      {
        "en": "The mechanic where repaired my bicycle in the neighborhood noticed a problem.",
        "pron": "dı mıKEnik veer riPERD may BAYsıkıl in dı NEYbırhud NOUtıst ı PRABlım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "The mechanic whose repaired my bicycle in the neighborhood noticed a problem.",
        "pron": "dı mıKEnik huuz riPERD may BAYsıkıl in dı NEYbırhud NOUtıst ı PRABlım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('repaired') önüne gelmez."
      },
      {
        "en": "The mechanic who repaired my bicycle in the neighborhood noticed a problem.",
        "pron": "dı mıKEnik huu riPERD may BAYsıkıl in dı NEYbırhud NOUtıst ı PRABlım",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'he/she'."
  },
  {
    "level": "B1",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan İçinde Eylem (Places - where)",
    "tr": "Gençler enerjilerini geliştirmek için antrenman yaptıkları koşu pistini tercih ediyor.",
    "ua": "Мо́лодь віддає́ перева́гу бігові́й дорі́жці, де вони́ трену́ються, щоб покра́щити свою́ ене́ргію.",
    "uaPron": "MOlod viddaYE pereVAhu bihoVİY doRİJtsi de voNI treNUyutsya şçob pokRAşçıtı svoYU eNERhiyu",
    "correctIndex": 0,
    "options": [
      {
        "en": "Young people prefer the running track where they train to improve their energy.",
        "pron": "yang Pİİpıl priFÖÖR dı RAning trek veer dey treyn tu imPRUUV deır ENırci",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "Young people prefer the running track which they train to improve their energy.",
        "pron": "yang Pİİpıl priFÖÖR dı RAning trek viç dey treyn tu imPRUUV deır ENırci",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which' Tuzağı: Koşu pistinin üzerinde antrenman yapma eylemi gerçekleştiği için edatsız 'which' yerine 'where' gerekir."
      },
      {
        "en": "Young people prefer the running track where they train there to improve their energy.",
        "pron": "yang Pİİpıl priFÖÖR dı RAning trek veer dey treyn deır tu imPRUUV deır ENırci",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'where' zaten 'orada' anlamını taşıdığı için cümle içine tekrar 'there' yer zarfı bırakılmaz."
      },
      {
        "en": "Young people prefer the running track who they train to improve their energy.",
        "pron": "yang Pİİpıl priFÖÖR dı RAning trek huu dey treyn tu imPRUUV deır ENırci",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; mekanlarda eylem yeri için 'where' kullanılır."
      },
      {
        "en": "Young people prefer the running track whose they train to improve their energy.",
        "pron": "yang Pİİpıl priFÖÖR dı RAning trek huuz dey treyn tu imPRUUV deır ENırci",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir; bir yerde gerçekleşen eylemi bağlamak için 'where' kullanılmalıdır."
      }
    ],
    "expTR": "Bir yer isminin içinde veya üzerinde gerçekleşen eylemi ('train') bağlarken 'where' kullanılır ('on/in which' yoksa tek başına 'which' kullanılmaz).",
    "expEN": "Use 'where' when an action happens at or on a place ('train'), rather than bare 'which'.",
    "expUA": "Коли дія відбувається на певному місці ('train'), вживається 'where', а не 'which' без прийменника."
  },
  {
    "level": "B1",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi ve Olumsuz Cümle (Non-Defining - , who ... ,)",
    "tr": "Enerjiyle yarışan takım arkadaşım gürültüden şikâyet etmedi.",
    "ua": "Мій това́риш по кома́нді, яки́й змага́ється з ене́ргією, не ска́ржився на шум.",
    "uaPron": "miy toVArış po koMANdi yaKIY zmaHAyetsya z eNERhiyeyu ne SKARjıvsya na şum",
    "correctIndex": 2,
    "options": [
      {
        "en": "My teammate, that competes with energy, did not complain about the noise.",
        "pron": "may TİİMmeyt, det kımPİİTS vid ENırci, did nat kımPLEYN ıBAUT dı noyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "My teammate, which competes with energy, did not complain about the noise.",
        "pron": "may TİİMmeyt, viç kımPİİTS vid ENırci, did nat kımPLEYN ıBAUT dı noyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken virgüllü yapılarda da 'which' değil 'who' kullanılır."
      },
      {
        "en": "My teammate, who competes with energy, did not complain about the noise.",
        "pron": "may TİİMmeyt, huu kımPİİTS vid ENırci, did nat kımPLEYN ıBAUT dı noyz",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "My teammate, who he competes with energy, did not complain about the noise.",
        "pron": "may TİİMmeyt, huu hii kımPİİTS vid ENırci, did nat kımPLEYN ıBAUT dı noyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra tekrar 'he' öznesi eklenmez."
      },
      {
        "en": "My teammate, whose competes with energy, did not complain about the noise.",
        "pron": "may TİİMmeyt, huuz kımPİİTS vid ENırci, did nat kımPLEYN ıBAUT dı noyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sahiplik bildiren 'whose' doğrudan fiilin ('competes') önüne gelmez; kişi öznesi için 'who' gerekir."
      }
    ],
    "expTR": "İki virgül arasında bilinen bir kişiye ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'who' kullanılır.",
    "expEN": "When adding extra information about a known person between commas (Non-Defining), 'that' is forbidden; always use 'who'.",
    "expUA": "Додаючи додаткову інформацію про відому людину між комами (Non-Defining), вживайте лише 'who' ('that' заборонено)."
  },
  {
    "level": "B1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (Which umbrella did ... borrow that...)",
    "tr": "Müşteri iş arkadaşına ait olan hangi şemsiyeyi ödünç aldı?",
    "ua": "Яку́ парасо́льку, яка́ нале́жала твоє́му коле́зі, пози́чив кліє́нт?",
    "uaPron": "yaKU paraSOLku yaKA naLEjala tvoYEmu koLEzi poZIçıv kliYENT",
    "correctIndex": 1,
    "options": [
      {
        "en": "Which umbrella did the customer borrow who belonged to your coworker?",
        "pron": "viç amBRElı did dı KAStımır BArou huu biLONGD tu yor KOUvörkır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir eşyayı ('umbrella') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "Which umbrella did the customer borrow that belonged to your coworker?",
        "pron": "viç amBRElı did dı KAStımır BArou det biLONGD tu yor KOUvörkır",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "Which umbrella did the customer borrow that it belonged to your coworker?",
        "pron": "viç amBRElı did dı KAStımır BArou det it biLONGD tu yor KOUvörkır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten şemsiyeyi temsil ettiği için cümle içine tekrar 'it' öznesi konulmaz."
      },
      {
        "en": "Which umbrella did the customer borrow where belonged to your coworker?",
        "pron": "viç amBRElı did dı KAStımır BArou veer biLONGD tu yor KOUvörkır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimlerinde kullanılan 'where' bağlacı şemsiye gibi nesneleri nitelemek için kullanılmaz."
      },
      {
        "en": "Which umbrella the customer borrowed that belonged to your coworker?",
        "pron": "viç amBRElı dı KAStımır BAroud det biLONGD tu yor KOUvörkır",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili ('Which umbrella did the customer borrow...') kullanılmalıdır."
      }
    ],
    "expTR": "Şemsiye gibi nesneleri özne konumunda tanımlarken 'that' veya 'which' kullanılır; ilgi cümleciğinin içine tekrar 'it' öznesi bırakılmaz.",
    "expEN": "Use 'that' or 'which' as the subject to define objects like 'umbrella', and never leave a redundant 'it' inside the clause.",
    "expUA": "Для означення предметів, таких як 'umbrella', у ролі підмета вживається 'that' або 'which', без зайвого займенника 'it' усередині."
  },
  /* ==========================================================================
     15-A1-B1 DEFINING & NON-DEFINING RELATIVE CLAUSES (SIFAT CÜMLECİKLERİ)
     Dosya Adı: relative-clauses-questions.js
     Bölüm: B1 — Paket 7 (Sorular: 31 - 35 / 50)
     ========================================================================== */
  {
    "level": "B1",
    "sentenceType": "PLACES_TIME",
    "category": "Sahiplik İlişkisi ve Olumsuz Cümle (Possession - whose)",
    "tr": "Anahtarları masanın üzerinde olan gönüllü kütüphane kapısını kapatmadı.",
    "ua": "Волонте́р, чиї́ ключі́ були́ на столі́, не зачини́в две́рі бібліоте́ки.",
    "uaPron": "volonTER çıYİ klyuÇİ buLI na stoLİ ne zaçıNIV DVErı biblioTEkı",
    "correctIndex": 3,
    "options": [
      {
        "en": "The volunteer who's keys were on the table did not close the library door.",
        "pron": "dı valınTİİR huuz kiiz vör on dı TEYbıl did nat klouz dı LAYbreri door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' ile 'who's' Karışıklığı: 'who's' ('who is / who has') kısaltmasıdır; sahiplik bildirmek için 'whose' yazılmalıdır."
      },
      {
        "en": "The volunteer which keys were on the table did not close the library door.",
        "pron": "dı valınTİİR viç kiiz vör on dı TEYbıl did nat klouz dı LAYbreri door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Gönüllünün anahtarları anlamında sahiplik kurmak için 'which' değil 'whose' kullanılır."
      },
      {
        "en": "The volunteer whose his keys were on the table did not close the library door.",
        "pron": "dı valınTİİR huuz hiz kiiz vör on dı TEYbıl did nat klouz dı LAYbreri door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' zaten sahiplik bildirdiği için arkasına tekrar 'his' iyelik sıfatı konulmaz."
      },
      {
        "en": "The volunteer whose keys were on the table did not close the library door.",
        "pron": "dı valınTİİR huuz kiiz vör on dı TEYbıl did nat klouz dı LAYbreri door",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "The volunteer where keys were on the table did not close the library door.",
        "pron": "dı valınTİİR veer kiiz vör on dı TEYbıl did nat klouz dı LAYbreri door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı sahiplik ilişkisi kurmak için kullanılmaz."
      }
    ],
    "expTR": "Sahiplik bildirirken 'whose + isim' ('whose keys') kalıbı kullanılır; 'who's' (who is / who has) ile karıştırılmamalıdır.",
    "expEN": "Use 'whose + noun' ('whose keys') to indicate possession; do not confuse it with 'who's' (who is / who has).",
    "expUA": "Для вираження приналежності вживається 'whose + іменник' ('whose keys'); не плутайте з 'who's' (who is / who has)."
  },
  {
    "level": "B1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama (Defining - who / that)",
    "tr": "Trafik kazasını fark eden polis memuru kalabalığın karşıya geçmesine yardım etti.",
    "ua": "Поліце́йський, яки́й помі́тив доро́жню ава́рію, допомі́г на́товпу перейти́ ву́лицю.",
    "uaPron": "poliTSEYskıy yaKIY poMİtıv doROJnyu aVAriyu dopoMİH NAtovpu pereyTI VUlıtsyu",
    "correctIndex": 1,
    "options": [
      {
        "en": "The police officer which noticed the traffic accident helped the crowd cross the street.",
        "pron": "dı pıLİİS Ofısır viç NOUtıst dı TREfik EKsıdınt helpt dı kraud kros dı striit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "The police officer who noticed the traffic accident helped the crowd cross the street.",
        "pron": "dı pıLİİS Ofısır huu NOUtıst dı TREfik EKsıdınt helpt dı kraud kros dı striit",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "The police officer who he noticed the traffic accident helped the crowd cross the street.",
        "pron": "dı pıLİİS Ofısır huu hii NOUtıst dı TREfik EKsıdınt helpt dı kraud kros dı striit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'he' öznesi bırakılmaz."
      },
      {
        "en": "The police officer where noticed the traffic accident helped the crowd cross the street.",
        "pron": "dı pıLİİS Ofısır veer NOUtıst dı TREfik EKsıdınt helpt dı kraud kros dı striit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "The police officer whose noticed the traffic accident helped the crowd cross the street.",
        "pron": "dı pıLİİS Ofısır huuz NOUtıst dı TREfik EKsıdınt helpt dı kraud kros dı striit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('noticed') önüne gelmez."
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'he/she'."
  },
  {
    "level": "B1",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan İçinde Eylem (Places - where)",
    "tr": "Partnerimin hafta sonu antrenman yaptığı yüzme havuzu üniversitenin yakınında.",
    "ua": "Басе́йн, де мій партне́р трену́ється на вихідни́х, знахо́диться бі́ля університе́ту.",
    "uaPron": "baSEYN de miy partNER treNUyetsya na vıhidNIH znaHOdıtsya Bİlya universıTEtu",
    "correctIndex": 3,
    "options": [
      {
        "en": "The swimming pool which my partner trains on the weekend is near the university.",
        "pron": "dı SVİming puul viç may PAARTnır treynz on dı VİİKend iz niır dı yuunıVÖÖRsıti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which' Tuzağı: Yüzme havuzunun içinde antrenman eylemi gerçekleştiği için edatsız 'which' yerine 'where' gerekir."
      },
      {
        "en": "The swimming pool where my partner trains there on the weekend is near the university.",
        "pron": "dı SVİming puul veer may PAARTnır treynz deır on dı VİİKend iz niır dı yuunıVÖÖRsıti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'where' zaten 'orada' anlamını taşıdığı için cümle içine tekrar 'there' yer zarfı bırakılmaz."
      },
      {
        "en": "The swimming pool who my partner trains on the weekend is near the university.",
        "pron": "dı SVİming puul huu may PAARTnır treynz on dı VİİKend iz niır dı yuunıVÖÖRsıti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; mekanlarda eylem yeri için 'where' kullanılır."
      },
      {
        "en": "The swimming pool where my partner trains on the weekend is near the university.",
        "pron": "dı SVİming puul veer may PAARTnır treynz on dı VİİKend iz niır dı yuunıVÖÖRsıti",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "The swimming pool whose my partner trains on the weekend is near the university.",
        "pron": "dı SVİming puul huuz may PAARTnır treynz on dı VİİKend iz niır dı yuunıVÖÖRsıti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir; bir yerde gerçekleşen eylemi bağlamak için 'where' kullanılmalıdır."
      }
    ],
    "expTR": "Bir yer isminin içinde gerçekleşen eylemi ('trains') bağlarken 'where' kullanılır ('in/at which' yoksa tek başına 'which' kullanılmaz).",
    "expEN": "Use 'where' when an action happens inside a place ('trains'), rather than bare 'which'.",
    "expUA": "Коли дія відбувається всередині певного місця ('trains'), вживається 'where', а не 'which' без прийменника."
  },
  {
    "level": "B1",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi (Non-Defining - , which ... ,)",
    "tr": "Dün şehir merkezinde açılan yeni şirketimiz iyi bir maaş ödüyor.",
    "ua": "На́ша нова́ компа́нія, яка́ відкри́лася вчо́ра в це́нтрі мі́ста, пла́тить до́бру зарпла́ту.",
    "uaPron": "NAşa noVA komPAniya yaKA vidKRılasya VÇOra v TSENtri MİSta PLAtıt DObru zarPLAtu",
    "correctIndex": 0,
    "options": [
      {
        "en": "Our new company, which opened downtown yesterday, pays a good salary.",
        "pron": "aur nyuu KAMpıni, viç OUpınd DAUNtaun YEStırdey, peyz ı gud SElıri",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "Our new company, that opened downtown yesterday, pays a good salary.",
        "pron": "aur nyuu KAMpıni, det OUpınd DAUNtaun YEStırdey, peyz ı gud SElıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "Our new company, who opened downtown yesterday, pays a good salary.",
        "pron": "aur nyuu KAMpıni, huu OUpınd DAUNtaun YEStırdey, peyz ı gud SElıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Kurum ve şirket isimlerini nitelerken 'who' değil 'which' kullanılır."
      },
      {
        "en": "Our new company, which it opened downtown yesterday, pays a good salary.",
        "pron": "aur nyuu KAMpıni, viç it OUpınd DAUNtaun YEStırdey, peyz ı gud SElıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'which' bağlacından sonra tekrar 'it' öznesi eklenmez."
      },
      {
        "en": "Our new company, where opened downtown yesterday, pays a good salary.",
        "pron": "aur nyuu KAMpıni, veer OUpınd DAUNtaun YEStırdey, peyz ı gud SElıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'where' kelimesinden hemen sonra fiil ('opened') gelmez; şirketi özne olarak tanımlarken 'which' kullanılır."
      }
    ],
    "expTR": "İki virgül arasında bilinen bir kuruma veya yere doğrudan fiille ('opened') ek bilgi eklerken 'that' veya 'where' değil 'which' kullanılır.",
    "expEN": "When adding extra information about a known company or place between commas followed directly by a verb ('opened'), use 'which' (never 'that' or 'where').",
    "expUA": "Додаючи додаткову інформацію про відому компанію між комами (коли одразу йде дієслово 'opened'), вживайте 'which' (а не 'that' чи 'where')."
  },
  /* ==========================================================================
     15-A1-B1 DEFINING & NON-DEFINING RELATIVE CLAUSES (SIFAT CÜMLECİKLERİ)
     Dosya Adı: relative-clauses-questions.js
     Bölüm: B1 — Paket 8 (Sorular: 36 - 40 / 50)
     ========================================================================== */
  {
    "level": "B1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (Which receipt did ... check that...)",
    "tr": "Kasiyer faturada hatası olan hangi fişi kontrol etti?",
    "ua": "Яки́й чек, у яко́му була́ по́милка в раху́нку, переві́рив каси́р?",
    "uaPron": "yaKIY çek u yaKOmu buLA POmılka v raHUNku pereVİrıv kaSIR",
    "correctIndex": 4,
    "options": [
      {
        "en": "Which receipt did the cashier check who had a mistake on the bill?",
        "pron": "viç riSİİT did dı keŞİİR çek huu hed ı miSTEYK on dı bil",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir belgeyi ('receipt') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "Which receipt did the cashier check that it had a mistake on the bill?",
        "pron": "viç riSİİT did dı keŞİİR çek det it hed ı miSTEYK on dı bil",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten fişi temsil ettiği için cümle içine tekrar 'it' öznesi konulmaz."
      },
      {
        "en": "Which receipt did the cashier check where had a mistake on the bill?",
        "pron": "viç riSİİT did dı keŞİİR çek veer hed ı miSTEYK on dı bil",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimlerinde kullanılan 'where' bağlacı fiş gibi nesneleri nitelemek için kullanılmaz."
      },
      {
        "en": "Which receipt the cashier checked that had a mistake on the bill?",
        "pron": "viç riSİİT dı keŞİİR çekt det hed ı miSTEYK on dı bil",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili ('Which receipt did the cashier check...') kullanılmalıdır."
      },
      {
        "en": "Which receipt did the cashier check that had a mistake on the bill?",
        "pron": "viç riSİİT did dı keŞİİR çek det hed ı miSTEYK on dı bil",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      }
    ],
    "expTR": "Fiş ve belge gibi nesneleri özne konumunda tanımlarken 'that' veya 'which' kullanılır; ilgi cümleciğinin içine tekrar 'it' öznesi bırakılmaz.",
    "expEN": "Use 'that' or 'which' as the subject to define objects like 'receipt', and never leave a redundant 'it' inside the clause.",
    "expUA": "Для означення предметів, таких як 'receipt', у ролі підмета вживається 'that' або 'which', без зайвого займенника 'it' усередині."
  },
  {
    "level": "B1",
    "sentenceType": "PLACES_TIME",
    "category": "Sahiplik İlişkisi ve Olumsuz Cümle (Possession - whose)",
    "tr": "Fabrikada el feneri kırılan itfaiyeci sırt çantasını düşürmedi.",
    "ua": "Поже́жник, чий ліхта́рик злама́вся на фа́бриці, не впусти́в свій рюкза́к.",
    "uaPron": "poJEJnık çıy lihTArık zlaMAVsya na FABrıtsi ne vpusTIV sviy ryukZAK",
    "correctIndex": 2,
    "options": [
      {
        "en": "The firefighter who's flashlight broke in the factory did not drop his backpack.",
        "pron": "dı FAYırfaytır huuz FLEŞlayt brouk in dı FEKtıri did nat drap hiz BEKpek",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' ile 'who's' Karışıklığı: 'who's' ('who is / who has') kısaltmasıdır; sahiplik bildirmek için 'whose' yazılmalıdır."
      },
      {
        "en": "The firefighter which flashlight broke in the factory did not drop his backpack.",
        "pron": "dı FAYırfaytır viç FLEŞlayt brouk in dı FEKtıri did nat drap hiz BEKpek",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İtfaiyecinin el feneri anlamında sahiplik kurmak için 'which' değil 'whose' kullanılır."
      },
      {
        "en": "The firefighter whose flashlight broke in the factory did not drop his backpack.",
        "pron": "dı FAYırfaytır huuz FLEŞlayt brouk in dı FEKtıri did nat drap hiz BEKpek",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "The firefighter whose his flashlight broke in the factory did not drop his backpack.",
        "pron": "dı FAYırfaytır huuz hiz FLEŞlayt brouk in dı FEKtıri did nat drap hiz BEKpek",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' zaten sahiplik bildirdiği için arkasına tekrar 'his' iyelik sıfatı konulmaz."
      },
      {
        "en": "The firefighter where flashlight broke in the factory did not drop his backpack.",
        "pron": "dı FAYırfaytır veer FLEŞlayt brouk in dı FEKtıri did nat drap hiz BEKpek",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı sahiplik ilişkisi kurmak için kullanılmaz."
      }
    ],
    "expTR": "Sahiplik bildirirken 'whose + isim' ('whose flashlight') kalıbı kullanılır; 'who's' (who is / who has) ile karıştırılmamalıdır.",
    "expEN": "Use 'whose + noun' ('whose flashlight') to indicate possession; do not confuse it with 'who's' (who is / who has).",
    "expUA": "Для вираження приналежності вживається 'whose + іменник' ('whose flashlight'); не плутайте з 'who's' (who is / who has)."
  },
  {
    "level": "B1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama (Defining - who / that)",
    "tr": "Bugün toplantıyı düzenleyen patronum herkesle tavsiye paylaştı.",
    "ua": "Мій бос, яки́й організува́в зу́стріч сього́дні, поділи́вся пора́дою з усіма́.",
    "uaPron": "miy bos yaKIY orhanizuVAV ZUStriç syoHODni podiLIVsya poRAduyu z usiMA",
    "correctIndex": 2,
    "options": [
      {
        "en": "My boss which organized the meeting today shared advice with everybody.",
        "pron": "may bos viç OORgınayzd dı Mİİting tıDEY şeırd ıdVAYS vid EVribadi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "My boss who he organized the meeting today shared advice with everybody.",
        "pron": "may bos huu hii OORgınayzd dı Mİİting tıDEY şeırd ıdVAYS vid EVribadi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'he' öznesi bırakılmaz."
      },
      {
        "en": "My boss who organized the meeting today shared advice with everybody.",
        "pron": "may bos huu OORgınayzd dı Mİİting tıDEY şeırd ıdVAYS vid EVribadi",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "My boss where organized the meeting today shared advice with everybody.",
        "pron": "may bos veer OORgınayzd dı Mİİting tıDEY şeırd ıdVAYS vid EVribadi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "My boss whose organized the meeting today shared advice with everybody.",
        "pron": "may bos huuz OORgınayzd dı Mİİting tıDEY şeırd ıdVAYS vid EVribadi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('organized') önüne gelmez."
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'he/she'."
  },
  {
    "level": "B1",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan İçinde Eylem (Places - where)",
    "tr": "Akrabam gençlerin gürültü olmadan egzersiz yaptığı spor salonunu çok seviyor.",
    "ua": "Мій ро́дич ду́же лю́бить спортза́л, де мо́лодь трену́ється без шу́му.",
    "uaPron": "miy ROdıç DUje LYUbıt sportZAL de MOlod treNUyetsya bez ŞUmu",
    "correctIndex": 4,
    "options": [
      {
        "en": "My relative loves the gym which young people exercise without noise.",
        "pron": "may RElıtıv lavz dı cim viç yang Pİİpıl EKşırsayz viDAUT noyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which' Tuzağı: Spor salonunun içinde egzersiz yapma eylemi gerçekleştiği için edatsız 'which' yerine 'where' gerekir."
      },
      {
        "en": "My relative loves the gym where young people exercise there without noise.",
        "pron": "may RElıtıv lavz dı cim veer yang Pİİpıl EKşırsayz deır viDAUT noyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'where' zaten 'orada' anlamını taşıdığı için cümle içine tekrar 'there' yer zarfı bırakılmaz."
      },
      {
        "en": "My relative loves the gym who young people exercise without noise.",
        "pron": "may RElıtıv lavz dı cim huu yang Pİİpıl EKşırsayz viDAUT noyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; mekanlarda eylem yeri için 'where' kullanılır."
      },
      {
        "en": "My relative loves the gym whose young people exercise without noise.",
        "pron": "may RElıtıv lavz dı cim huuz yang Pİİpıl EKşırsayz viDAUT noyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir; bir yerde gerçekleşen eylemi bağlamak için 'where' kullanılmalıdır."
      },
      {
        "en": "My relative loves the gym where young people exercise without noise.",
        "pron": "may RElıtıv lavz dı cim veer yang Pİİpıl EKşırsayz viDAUT noyz",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      }
    ],
    "expTR": "Bir yer isminin içinde gerçekleşen eylemi ('exercise') bağlarken 'where' kullanılır ('in/at which' yoksa tek başına 'which' kullanılmaz).",
    "expEN": "Use 'where' when an action happens inside a place ('exercise'), rather than bare 'which'.",
    "expUA": "Коли дія відбувається всередині певного місця ('exercise'), вживається 'where', а не 'which' без прийменника."
  },
  /* ==========================================================================
     15-A1-B1 DEFINING & NON-DEFINING RELATIVE CLAUSES (SIFAT CÜMLECİKLERİ)
     Dosya Adı: relative-clauses-questions.js
     Bölüm: B1 — Paket 9 (Sorular: 41 - 45 / 50)
     ========================================================================== */
  {
    "level": "B1",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi ve Olumsuz Cümle (Non-Defining - , who ... ,)",
    "tr": "Dün raporu bitiren iş arkadaşım zaman kaybetmedi.",
    "ua": "Мій коле́га, яки́й учо́ра закі́нчив звіт, не га́яв ча́су.",
    "uaPron": "miy koLEha yaKIY uÇOra zaKİNçıv zvit ne HAyav ÇAsu",
    "correctIndex": 0,
    "options": [
      {
        "en": "My coworker, who finished the report yesterday, did not waste time.",
        "pron": "may KOUvörkır, huu Fİnişt dı riPOORT YEStırdey, did nat veyst taym",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "My coworker, that finished the report yesterday, did not waste time.",
        "pron": "may KOUvörkır, det Fİnişt dı riPOORT YEStırdey, did nat veyst taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "My coworker, which finished the report yesterday, did not waste time.",
        "pron": "may KOUvörkır, viç Fİnişt dı riPOORT YEStırdey, did nat veyst taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken virgüllü yapılarda da 'which' değil 'who' kullanılır."
      },
      {
        "en": "My coworker, who he finished the report yesterday, did not waste time.",
        "pron": "may KOUvörkır, huu hii Fİnişt dı riPOORT YEStırdey, did nat veyst taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra tekrar 'he' öznesi eklenmez."
      },
      {
        "en": "My coworker, whose finished the report yesterday, did not waste time.",
        "pron": "may KOUvörkır, huuz Fİnişt dı riPOORT YEStırdey, did nat veyst taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sahiplik bildiren 'whose' doğrudan fiilin ('finished') önüne gelmez; kişi öznesi için 'who' gerekir."
      }
    ],
    "expTR": "İki virgül arasında bilinen bir kişiye ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'who' kullanılır.",
    "expEN": "When adding extra information about a known person between commas (Non-Defining), 'that' is forbidden; always use 'who'.",
    "expUA": "Додаючи додаткову інформацію про відому людину між комами (Non-Defining), вживайте лише 'who' ('that' заборонено)."
  },
  {
    "level": "B1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (Why did ... cancel the contract that...)",
    "tr": "Partnerin şirketten gelen sözleşmeyi neden iptal etti?",
    "ua": "Чому́ твій партне́р скасува́в контра́кт, яки́й надійшо́в від компа́нії?",
    "uaPron": "çoMU tviy partNER skasuVAV konTRAKT yaKIY nadiyŞOV vid komPAniyi",
    "correctIndex": 3,
    "options": [
      {
        "en": "Why did your partner cancel the contract who arrived from the company?",
        "pron": "vay did yor PAARTnır KENsıl dı KANtrekt huu ıRAYVD from dı KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir belgeyi ('contract') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "Why did your partner cancel the contract that it arrived from the company?",
        "pron": "vay did yor PAARTnır KENsıl dı KANtrekt det it ıRAYVD from dı KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten sözleşmeyi temsil ettiği için cümle içine tekrar 'it' öznesi konulmaz."
      },
      {
        "en": "Why did your partner cancel the contract where arrived from the company?",
        "pron": "vay did yor PAARTnır KENsıl dı KANtrekt veer ıRAYVD from dı KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimlerinde kullanılan 'where' bağlacı sözleşme gibi nesneleri nitelemek için kullanılmaz."
      },
      {
        "en": "Why did your partner cancel the contract that arrived from the company?",
        "pron": "vay did yor PAARTnır KENsıl dı KANtrekt det ıRAYVD from dı KAMpıni",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "Why your partner canceled the contract that arrived from the company?",
        "pron": "vay yor PAARTnır KENsıld dı KANtrekt det ıRAYVD from dı KAMpıni",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili ('Why did your partner cancel...') kullanılmalıdır."
      }
    ],
    "expTR": "Sözleşme ve belge gibi nesneleri özne konumunda tanımlarken 'that' veya 'which' kullanılır; ilgi cümleciğinin içine tekrar 'it' öznesi bırakılmaz.",
    "expEN": "Use 'that' or 'which' as the subject to define objects like 'contract', and never leave a redundant 'it' inside the clause.",
    "expUA": "Для означення предметів, таких як 'contract', у ролі підмета вживається 'that' або 'which', без зайвого займенника 'it' усередині."
  },
  {
    "level": "B1",
    "sentenceType": "PLACES_TIME",
    "category": "Sahiplik İlişkisi (Possession - whose)",
    "tr": "Mağazada kredi kartı kırılan müşteri nakit parayla ödedi.",
    "ua": "Кліє́нт, чия́ креди́тна ка́ртка злама́лася в магази́ні, заплати́в грошима́.",
    "uaPron": "kliYENT çıYA kreDITna KARTka zlaMAlasya v mahaZİni zaplaTIV hroŞIma",
    "correctIndex": 1,
    "options": [
      {
        "en": "The customer who's credit card broke at the store paid with money.",
        "pron": "dı KAStımır huuz KREdıt kaard brouk et dı stoor peyd vid MAni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' ile 'who's' Karışıklığı: 'who's' ('who is / who has') kısaltmasıdır; sahiplik bildirmek için 'whose' yazılmalıdır."
      },
      {
        "en": "The customer whose credit card broke at the store paid with money.",
        "pron": "dı KAStımır huuz KREdıt kaard brouk et dı stoor peyd vid MAni",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "The customer which credit card broke at the store paid with money.",
        "pron": "dı KAStımır viç KREdıt kaard brouk et dı stoor peyd vid MAni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Müşterinin kredi kartı anlamında sahiplik kurmak için 'which' değil 'whose' kullanılır."
      },
      {
        "en": "The customer whose his credit card broke at the store paid with money.",
        "pron": "dı KAStımır huuz hiz KREdıt kaard brouk et dı stoor peyd vid MAni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' zaten sahiplik bildirdiği için arkasına tekrar 'his' iyelik sıfatı konulmaz."
      },
      {
        "en": "The customer where credit card broke at the store paid with money.",
        "pron": "dı KAStımır veer KREdıt kaard brouk et dı stoor peyd vid MAni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı sahiplik ilişkisi kurmak için kullanılmaz."
      }
    ],
    "expTR": "Sahiplik bildirirken 'whose + isim' ('whose credit card') kalıbı kullanılır; 'who's' (who is / who has) ile karıştırılmamalıdır.",
    "expEN": "Use 'whose + noun' ('whose credit card') to indicate possession; do not confuse it with 'who's' (who is / who has).",
    "expUA": "Для вираження приналежності вживається 'whose + іменник' ('whose credit card'); не плутайте з 'who's' (who is / who has)."
  },
  {
    "level": "B1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama (Defining - who / that)",
    "tr": "Kütüphanede sırt çantasını taşıyan gönüllü öğrencileri cesaretlendirdi.",
    "ua": "Волонте́р, яки́й ніс рюкза́к у бібліоте́ці, підбадьо́рив студе́нтів.",
    "uaPron": "volonTER yaKIY nis ryukZAK u biblioTEtsi pidbadYOrıv stuDENtiv",
    "correctIndex": 4,
    "options": [
      {
        "en": "The volunteer which carried the backpack at the library encouraged the students.",
        "pron": "dı valınTİİR viç KEriid dı BEKpek et dı LAYbreri inKÖRicd dı STUUdınts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "The volunteer who he carried the backpack at the library encouraged the students.",
        "pron": "dı valınTİİR huu hii KEriid dı BEKpek et dı LAYbreri inKÖRicd dı STUUdınts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'he' öznesi bırakılmaz."
      },
      {
        "en": "The volunteer where carried the backpack at the library encouraged the students.",
        "pron": "dı valınTİİR veer KEriid dı BEKpek et dı LAYbreri inKÖRicd dı STUUdınts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "The volunteer whose carried the backpack at the library encouraged the students.",
        "pron": "dı valınTİİR huuz KEriid dı BEKpek et dı LAYbreri inKÖRicd dı STUUdınts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('carried') önüne gelmez."
      },
      {
        "en": "The volunteer who carried the backpack at the library encouraged the students.",
        "pron": "dı valınTİİR huu KEriid dı BEKpek et dı LAYbreri inKÖRicd dı STUUdınts",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'he/she'."
  },
  /* ==========================================================================
     15-A1-B1 DEFINING & NON-DEFINING RELATIVE CLAUSES (SIFAT CÜMLECİKLERİ)
     Dosya Adı: relative-clauses-questions.js
     Bölüm: B1 — Paket 10 (Sorular: 46 - 50 / 50) — B1 VE TÜM BANKA TAMAMLANDI
     ========================================================================== */
  {
    "level": "B1",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan İçinde Eylem (Places - where)",
    "tr": "İş arkadaşım gelecek hedefimizi tartıştığımız kütüphaneyi tarif etti.",
    "ua": "Мій коле́га описа́в бібліоте́ку, де ми обговорювали на́шу майбу́тню мету́.",
    "uaPron": "miy koLEha opıSAV biblioTEku de mı obhoVOryuvalı NAşu mayBUTnyu meTU",
    "correctIndex": 2,
    "options": [
      {
        "en": "My colleague described the library which we discussed our future goal.",
        "pron": "may KAliig diSKRAYBD dı LAYbreri viç vii diSKAST aur FYUUçır goul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which' Tuzağı: Kütüphanenin içinde tartışma eylemi gerçekleştiği için edatsız 'which' yerine 'where' gerekir."
      },
      {
        "en": "My colleague described the library where we discussed our future goal there.",
        "pron": "may KAliig diSKRAYBD dı LAYbreri veer vii diSKAST aur FYUUçır goul deır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'where' zaten 'orada' anlamını taşıdığı için cümle sonuna tekrar 'there' yer zarfı bırakılmaz."
      },
      {
        "en": "My colleague described the library where we discussed our future goal.",
        "pron": "may KAliig diSKRAYBD dı LAYbreri veer vii diSKAST aur FYUUçır goul",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "My colleague described the library who we discussed our future goal.",
        "pron": "may KAliig diSKRAYBD dı LAYbreri huu vii diSKAST aur FYUUçır goul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; mekanlarda eylem yeri için 'where' kullanılır."
      },
      {
        "en": "My colleague described the library whose we discussed our future goal.",
        "pron": "may KAliig diSKRAYBD dı LAYbreri huuz vii diSKAST aur FYUUçır goul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir; bir yerde gerçekleşen eylemi bağlamak için 'where' kullanılmalıdır."
      }
    ],
    "expTR": "Bir yer isminin içinde gerçekleşen eylemi ('discussed') bağlarken 'where' kullanılır ('in which' yoksa tek başına 'which' kullanılmaz).",
    "expEN": "Use 'where' when an action happens inside a place ('discussed'), rather than bare 'which'.",
    "expUA": "Коли дія відбувається всередині певного місця ('discussed'), вживається 'where', а не 'which' без прийменника."
  },
  {
    "level": "B1",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi ve Olumsuz Cümle (Non-Defining - , who ... ,)",
    "tr": "İş arkadaşlarımı destekleyen müdürüm maaşımızı geciktirmedi.",
    "ua": "Мій ме́неджер, яки́й підтри́мує мої́х коле́г, не затрима́в на́шу зарпла́ту.",
    "uaPron": "miy MEnejer yaKIY pidTRImuye moYİH koLEH ne zatRI mav NAşu zarPLAtu",
    "correctIndex": 0,
    "options": [
      {
        "en": "My manager, who supports my coworkers, did not delay our salary.",
        "pron": "may MEnıcır, huu sıPOORTS may KOUvörkırz, did nat diLEY aur SElıri",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "My manager, that supports my coworkers, did not delay our salary.",
        "pron": "may MEnıcır, det sıPOORTS may KOUvörkırz, did nat diLEY aur SElıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "My manager, which supports my coworkers, did not delay our salary.",
        "pron": "may MEnıcır, viç sıPOORTS may KOUvörkırz, did nat diLEY aur SElıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken virgüllü yapılarda da 'which' değil 'who' kullanılır."
      },
      {
        "en": "My manager, who he supports my coworkers, did not delay our salary.",
        "pron": "may MEnıcır, huu hii sıPOORTS may KOUvörkırz, did nat diLEY aur SElıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra tekrar 'he' öznesi eklenmez."
      },
      {
        "en": "My manager, whose supports my coworkers, did not delay our salary.",
        "pron": "may MEnıcır, huuz sıPOORTS may KOUvörkırz, did nat diLEY aur SElıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sahiplik bildiren 'whose' doğrudan fiilin ('supports') önüne gelmez; kişi öznesi için 'who' gerekir."
      }
    ],
    "expTR": "İki virgül arasında bilinen bir kişiye ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'who' kullanılır.",
    "expEN": "When adding extra information about a known person between commas (Non-Defining), 'that' is forbidden; always use 'who'.",
    "expUA": "Додаючи додаткову інформацію про відому людину між комами (Non-Defining), вживайте лише 'who' ('that' заборонено)."
  },
  {
    "level": "B1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (Which battery did ... search for that...)",
    "tr": "Tamirci el fenerine ait olan hangi pili aradı?",
    "ua": "Яку́ батаре́йку, яка́ нале́жала твоє́му ліхта́рику, шука́в меха́нік?",
    "uaPron": "yaKU bataREYku yaKA naLEjala tvoYEmu lihTArıku şuKAV meHAnik",
    "correctIndex": 3,
    "options": [
      {
        "en": "Which battery did the mechanic search for who belonged to your flashlight?",
        "pron": "viç BEtıri did dı mıKEnik sörç for huu biLONGD tu yor FLEŞlayt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir nesneyi ('battery') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "Which battery did the mechanic search for that it belonged to your flashlight?",
        "pron": "viç BEtıri did dı mıKEnik sörç for det it biLONGD tu yor FLEŞlayt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten pili temsil ettiği için cümle içine tekrar 'it' öznesi konulmaz."
      },
      {
        "en": "Which battery did the mechanic search for where belonged to your flashlight?",
        "pron": "viç BEtıri did dı mıKEnik sörç for veer biLONGD tu yor FLEŞlayt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimlerinde kullanılan 'where' bağlacı pil gibi nesneleri nitelemek için kullanılmaz."
      },
      {
        "en": "Which battery did the mechanic search for that belonged to your flashlight?",
        "pron": "viç BEtıri did dı mıKEnik sörç for det biLONGD tu yor FLEŞlayt",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "Which battery the mechanic searched for that belonged to your flashlight?",
        "pron": "viç BEtıri dı mıKEnik sörçt for det biLONGD tu yor FLEŞlayt",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili ('Which battery did the mechanic search for...') kullanılmalıdır."
      }
    ],
    "expTR": "Pil ve cihaz gibi nesneleri özne konumunda tanımlarken 'that' veya 'which' kullanılır; ilgi cümleciğinin içine tekrar 'it' öznesi bırakılmaz.",
    "expEN": "Use 'that' or 'which' as the subject to define objects like 'battery', and never leave a redundant 'it' inside the clause.",
    "expUA": "Для означення предметів, таких як 'battery', у ролі підмета вживається 'that' або 'which', без зайвого займенника 'it' усередині."
  },
  {
    "level": "B1",
    "sentenceType": "PLACES_TIME",
    "category": "Sahiplik İlişkisi ve Olumsuz Cümle (Possession - whose)",
    "tr": "Sakatlığı acı veren takım arkadaşım stadyumda yarışmadı.",
    "ua": "Мій това́риш по кома́нді, чия́ тра́вма принесла́ біль, не змага́вся на стадіо́ні.",
    "uaPron": "miy toVArış po koMANdi çıYA TRAVma prınesLA bil ne zmaHAVsya na stadiOni",
    "correctIndex": 1,
    "options": [
      {
        "en": "My teammate who's injury brought pain did not compete at the stadium.",
        "pron": "may TİİMmeyt huuz İNcıri broot peyn did nat kımPİİT et dı STEYdiım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' ile 'who's' Karışıklığı: 'who's' ('who is / who has') kısaltmasıdır; sahiplik bildirmek için 'whose' yazılmalıdır."
      },
      {
        "en": "My teammate whose injury brought pain did not compete at the stadium.",
        "pron": "may TİİMmeyt huuz İNcıri broot peyn did nat kımPİİT et dı STEYdiım",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "My teammate which injury brought pain did not compete at the stadium.",
        "pron": "may TİİMmeyt viç İNcıri broot peyn did nat kımPİİT et dı STEYdiım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Takım arkadaşının sakatlığı anlamında sahiplik kurmak için 'which' değil 'whose' kullanılır."
      },
      {
        "en": "My teammate whose his injury brought pain did not compete at the stadium.",
        "pron": "may TİİMmeyt huuz hiz İNcıri broot peyn did nat kımPİİT et dı STEYdiım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' zaten sahiplik bildirdiği için arkasına tekrar 'his' iyelik sıfatı konulmaz."
      },
      {
        "en": "My teammate where injury brought pain did not compete at the stadium.",
        "pron": "may TİİMmeyt veer İNcıri broot peyn did nat kımPİİT et dı STEYdiım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı sahiplik ilişkisi kurmak için kullanılmaz."
      }
    ],
    "expTR": "Sahiplik bildirirken 'whose + isim' ('whose injury') kalıbı kullanılır; 'who's' (who is / who has) ile karıştırılmamalıdır.",
    "expEN": "Use 'whose + noun' ('whose injury') to indicate possession; do not confuse it with 'who's' (who is / who has).",
    "expUA": "Для вираження приналежності вживається 'whose + іменник' ('whose injury'); не плутайте з 'who's' (who is / who has)."
  },
  {
    "level": "B1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama (Defining - who / that)",
    "tr": "Havaalanındaki kuyrukta hatayı fark eden yolcu bu fikri herkesle paylaştı.",
    "ua": "Пасажи́р у че́рзі в аеропо́рті, яки́й помі́тив по́милку, поділи́вся іде́єю з усіма́.",
    "uaPron": "pasaJIR u ÇERzi v aeroPORti yaKIY poMİtıv POmılku podiLIVsya iDEyeyu z usiMA",
    "correctIndex": 2,
    "options": [
      {
        "en": "The passenger in the queue at the airport which noticed the mistake shared the idea with everybody.",
        "pron": "dı PEsıncır in dı kyuu et di EERport viç NOUtıst dı miSTEYK şeırd di ayDİİ-ı vid EVribadi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "The passenger in the queue at the airport who he noticed the mistake shared the idea with everybody.",
        "pron": "dı PEsıncır in dı kyuu et di EERport huu hii NOUtıst dı miSTEYK şeırd di ayDİİ-ı vid EVribadi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'he' öznesi bırakılmaz."
      },
      {
        "en": "The passenger in the queue at the airport who noticed the mistake shared the idea with everybody.",
        "pron": "dı PEsıncır in dı kyuu et di EERport huu NOUtıst dı miSTEYK şeırd di ayDİİ-ı vid EVribadi",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "The passenger in the queue at the airport where noticed the mistake shared the idea with everybody.",
        "pron": "dı PEsıncır in dı kyuu et di EERport veer NOUtıst dı miSTEYK şeırd di ayDİİ-ı vid EVribadi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "The passenger in the queue at the airport whose noticed the mistake shared the idea with everybody.",
        "pron": "dı PEsıncır in dı kyuu et di EERport huuz NOUtıst dı miSTEYK şeırd di ayDİİ-ı vid EVribadi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('noticed') önüne gelmez."
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'he/she'."
  },
  {
    "level": "B1",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan İçinde Eylem (Places - where)",
    "tr": "Yerel sakinler bir köprü inşa ettiğimiz mahalledeki sessizliği seviyor.",
    "ua": "Місце́вим жи́телям подо́бається ти́ша в райо́ні, де ми збудува́ли міст.",
    "uaPron": "misTSEvım JItelyam poDObayetsya TIşa v raYOni de mı zbuduVAlı mist",
    "correctIndex": 4,
    "options": [
      {
        "en": "Local residents like the silence in the neighborhood which we built a bridge.",
        "pron": "LOUkıl REzıdınts layk dı SAYlıns in dı NEYbırhud viç vii bilt ı bric",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which' Tuzağı: Mahallenin içinde inşa etme eylemi gerçekleştiği için edatsız 'which' yerine 'where' gerekir."
      },
      {
        "en": "Local residents like the silence in the neighborhood where we built a bridge there.",
        "pron": "LOUkıl REzıdınts layk dı SAYlıns in dı NEYbırhud veer vii bilt ı bric deır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'where' zaten 'orada' anlamını taşıdığı için cümle içine tekrar 'there' yer zarfı bırakılmaz."
      },
      {
        "en": "Local residents like the silence in the neighborhood who we built a bridge.",
        "pron": "LOUkıl REzıdınts layk dı SAYlıns in dı NEYbırhud huu vii bilt ı bric",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; mekanlarda eylem yeri için 'where' kullanılır."
      },
      {
        "en": "Local residents like the silence in the neighborhood whose we built a bridge.",
        "pron": "LOUkıl REzıdınts layk dı SAYlıns in dı NEYbırhud huuz vii bilt ı bric",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir; bir yerde gerçekleşen eylemi bağlamak için 'where' kullanılmalıdır."
      },
      {
        "en": "Local residents like the silence in the neighborhood where we built a bridge.",
        "pron": "LOUkıl REzıdınts layk dı SAYlıns in dı NEYbırhud veer vii bilt ı bric",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      }
    ],
    "expTR": "Bir yer isminin içinde gerçekleşen eylemi ('built') bağlarken 'where' kullanılır ('in which' yoksa tek başına 'which' kullanılmaz).",
    "expEN": "Use 'where' when an action happens inside a place ('built'), rather than bare 'which'.",
    "expUA": "Коли дія відбувається всередині певного місця ('built'), вживається 'where', а не 'which' без прийменника."
  },
  {
    "level": "B1",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi (Non-Defining - , which ... ,)",
    "tr": "Herkese enerji veren yeni programımız alışkanlığımızı geliştirdi.",
    "ua": "Наш нови́й гра́фік, яки́й дає́ всім ене́ргію, покра́щив на́шу зви́чку.",
    "uaPron": "naş noVIY HRAfik yaKIY daYE vsim eNERhiyu pokRAşçıv NAşu ZVIÇku",
    "correctIndex": 1,
    "options": [
      {
        "en": "Our new schedule, that gives everybody energy, improved our habit.",
        "pron": "aur nyuu SKEcuul, det givz EVribadi ENırci, imPRUUVD aur HEbıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "Our new schedule, which gives everybody energy, improved our habit.",
        "pron": "aur nyuu SKEcuul, viç givz EVribadi ENırci, imPRUUVD aur HEbıt",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "Our new schedule, who gives everybody energy, improved our habit.",
        "pron": "aur nyuu SKEcuul, huu givz EVribadi ENırci, imPRUUVD aur HEbıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız kavramları ve programları nitelerken 'who' değil 'which' kullanılır."
      },
      {
        "en": "Our new schedule, which it gives everybody energy, improved our habit.",
        "pron": "aur nyuu SKEcuul, viç it givz EVribadi ENırci, imPRUUVD aur HEbıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'which' bağlacından sonra tekrar 'it' öznesi eklenmez."
      },
      {
        "en": "Our new schedule, where gives everybody energy, improved our habit.",
        "pron": "aur nyuu SKEcuul, veer givz EVribadi ENırci, imPRUUVD aur HEbıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı soyut kavramları özne olarak nitelemek için kullanılamaz."
      }
    ],
    "expTR": "İki virgül arasında bilinen bir nesneye veya programa ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'which' kullanılır.",
    "expEN": "When adding extra information about a known thing or schedule between commas (Non-Defining), 'that' is forbidden; always use 'which'.",
    "expUA": "Додаючи додаткову інформацію про відомий графік чи предмет між комами (Non-Defining), вживайте лише 'which' ('that' заборонено)."
  },
  {
    "level": "B1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (Which screen did ... check that...)",
    "tr": "Müdür fabrikada kırılan hangi ekranı kontrol etti?",
    "ua": "Яки́й екра́н, яки́й злама́вся на фа́бриці, переві́рив ме́неджер?",
    "uaPron": "yaKIY ekRAN yaKIY zlaMAVsya na FABrıtsi pereVİrıv MEnejer",
    "correctIndex": 3,
    "options": [
      {
        "en": "Which screen did the manager check who broke at the factory?",
        "pron": "viç skriin did dı MEnıcır çek huu brouk et dı FEKtıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir cihazı ('screen') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "Which screen did the manager check that it broke at the factory?",
        "pron": "viç skriin did dı MEnıcır çek det it brouk et dı FEKtıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten ekranı temsil ettiği için cümle içine tekrar 'it' öznesi konulmaz."
      },
      {
        "en": "Which screen did the manager check where broke at the factory?",
        "pron": "viç skriin did dı MEnıcır çek veer brouk et dı FEKtıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimlerinde kullanılan 'where' bağlacı ekran gibi nesneleri nitelemek için kullanılmaz."
      },
      {
        "en": "Which screen did the manager check that broke at the factory?",
        "pron": "viç skriin did dı MEnıcır çek det brouk et dı FEKtıri",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "Which screen the manager checked that broke at the factory?",
        "pron": "viç skriin dı MEnıcır çekt det brouk et dı FEKtıri",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili ('Which screen did the manager check...') kullanılmalıdır."
      }
    ],
    "expTR": "Ekran ve cihaz gibi nesneleri özne konumunda tanımlarken 'that' veya 'which' kullanılır; ilgi cümleciğinin içine tekrar 'it' öznesi bırakılmaz.",
    "expEN": "Use 'that' or 'which' as the subject to define devices like 'screen', and never leave a redundant 'it' inside the clause.",
    "expUA": "Для означення пристроїв, таких як 'screen', у ролі підмета вживається 'that' або 'which', без зайвого займенника 'it' усередині."
  },
  {
    "level": "B1",
    "sentenceType": "PLACES_TIME",
    "category": "Sahiplik İlişkisi ve Olumsuz Cümle (Possession - whose)",
    "tr": "Banka hesabında sorun olan akrabam bugün faturayı ödemedi.",
    "ua": "Мій ро́дич, чий ба́нківський раху́нок мав пробле́му, сього́дні не оплати́в раху́нок.",
    "uaPron": "miy ROdıç çıy BANkivskıy raHUnok mav probLEmu syoHODni ne oplaTIV raHUnok",
    "correctIndex": 0,
    "options": [
      {
        "en": "My relative whose bank account had a problem did not pay the bill today.",
        "pron": "may RElıtıv huuz benk ıKAUNT hed ı PRABlım did nat pey dı bil tıDEY",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "My relative who's bank account had a problem did not pay the bill today.",
        "pron": "may RElıtıv huuz benk ıKAUNT hed ı PRABlım did nat pey dı bil tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' ile 'who's' Karışıklığı: 'who's' ('who is / who has') kısaltmasıdır; sahiplik bildirmek için 'whose' yazılmalıdır."
      },
      {
        "en": "My relative which bank account had a problem did not pay the bill today.",
        "pron": "may RElıtıv viç benk ıKAUNT hed ı PRABlım did nat pey dı bil tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Akrabanın banka hesabı anlamında sahiplik kurmak için 'which' değil 'whose' kullanılır."
      },
      {
        "en": "My relative whose his bank account had a problem did not pay the bill today.",
        "pron": "may RElıtıv huuz hiz benk ıKAUNT hed ı PRABlım did nat pey dı bil tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' zaten sahiplik bildirdiği için arkasına tekrar 'his' iyelik sıfatı konulmaz."
      },
      {
        "en": "My relative where bank account had a problem did not pay the bill today.",
        "pron": "may RElıtıv veer benk ıKAUNT hed ı PRABlım did nat pey dı bil tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı sahiplik ilişkisi kurmak için kullanılmaz."
      }
    ],
    "expTR": "Sahiplik bildirirken 'whose + isim' ('whose bank account') kalıbı kullanılır; 'who's' (who is / who has) ile karıştırılmamalıdır.",
    "expEN": "Use 'whose + noun' ('whose bank account') to indicate possession; do not confuse it with 'who's' (who is / who has).",
    "expUA": "Для вираження приналежності вживається 'whose + іменник' ('whose bank account'); не плутайте з 'who's' (who is / who has)."
  },
  {
    "level": "B1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama (Defining - who / that)",
    "tr": "Hatayı fark eden itfaiyeci yerel sakinlerden özür diledi.",
    "ua": "Поже́жник, яки́й усвідо́мив по́милку, ви́бачився пе́ред місце́вими жи́телями.",
    "uaPron": "poJEJnık yaKIY usviDOmıv POmılku VIbaçıvsya PEred misTSEvımi JItelyamı",
    "correctIndex": 1,
    "options": [
      {
        "en": "The firefighter which recognized the mistake apologized to the local residents.",
        "pron": "dı FAYırfaytır viç REkıgnayzd dı miSTEYK ıPAlıcayzd tu dı LOUkıl REzıdınts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "The firefighter who recognized the mistake apologized to the local residents.",
        "pron": "dı FAYırfaytır huu REkıgnayzd dı miSTEYK ıPAlıcayzd tu dı LOUkıl REzıdınts",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "The firefighter who he recognized the mistake apologized to the local residents.",
        "pron": "dı FAYırfaytır huu hii REkıgnayzd dı miSTEYK ıPAlıcayzd tu dı LOUkıl REzıdınts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'he' öznesi bırakılmaz."
      },
      {
        "en": "The firefighter where recognized the mistake apologized to the local residents.",
        "pron": "dı FAYırfaytır veer REkıgnayzd dı miSTEYK ıPAlıcayzd tu dı LOUkıl REzıdınts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "The firefighter whose recognized the mistake apologized to the local residents.",
        "pron": "dı FAYırfaytır huuz REkıgnayzd dı miSTEYK ıPAlıcayzd tu dı LOUkıl REzıdınts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('recognized') önüne gelmez."
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'he/she'."
  },
  {
    "level": "B1",
    "sentenceType": "PLACES_TIME",
    "category": "Zaman Tanımlama (Time - when)",
    "tr": "Herkes takım arkadaşlarımın stadyumda oyunu kazandığı hafta sonunu hatırlıyor.",
    "ua": "Усі́ пам'ята́ють вихідні́, коли́ мої́ това́риші по кома́нді ви́грали гру на стадіо́ні.",
    "uaPron": "uSİ pamyaTAyut vıhidNİ koLI moYİ toVArışı po koMANdi VIhralı hru na stadiOni",
    "correctIndex": 3,
    "options": [
      {
        "en": "Everybody remembers the weekend where my teammates won the game at the stadium.",
        "pron": "EVribadi riMEMbırz dı VİİKend veer may TİİMmeyts van dı geym et dı STEYdiım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. Zaman Bağlacı: 'weekend' bir mekan değil zaman dilimidir; 'where' yerine 'when' kullanılmalıdır."
      },
      {
        "en": "Everybody remembers the weekend who my teammates won the game at the stadium.",
        "pron": "EVribadi riMEMbırz dı VİİKend huu may TİİMmeyts van dı geym et dı STEYdiım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; zaman ifadeleri için 'when' kullanılır."
      },
      {
        "en": "Everybody remembers the weekend when my teammates won the game at the stadium then.",
        "pron": "EVribadi riMEMbırz dı VİİKend ven may TİİMmeyts van dı geym et dı STEYdiım den",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'when' bağlacı kullanıldığında cümle sonuna tekrar 'then' zaman zarfı eklenmez."
      },
      {
        "en": "Everybody remembers the weekend when my teammates won the game at the stadium.",
        "pron": "EVribadi riMEMbırz dı VİİKend ven may TİİMmeyts van dı geym et dı STEYdiım",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "Everybody remembers the weekend whose my teammates won the game at the stadium.",
        "pron": "EVribadi riMEMbırz dı VİİKend huuz may TİİMmeyts van dı geym et dı STEYdiım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir, zaman bağlacı olarak kullanılmaz."
      }
    ],
    "expTR": "Hafta sonu, gün veya tatil gibi zaman kavramlarını tanımlarken 'when' bağlacı kullanılır ve cümle sonuna tekrar 'then' eklenmez.",
    "expEN": "Use 'when' to define time expressions like 'weekend', and never add a redundant 'then' at the end.",
    "expUA": "Для означення часових понять, таких як 'weekend', вживається 'when', без зайвого 'then' у кінці."
  },
  {
    "level": "B1",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi (Non-Defining - , which ... ,)",
    "tr": "Üniversitede başlayan arkadaşlığımız herkese enerji verdi.",
    "ua": "На́ша дру́жба, яка́ почала́ся в університе́ті, дала́ всім ене́ргію.",
    "uaPron": "NAşa DRUJba yaKA poçaLAsya v universıTEti daLA vsim eNERhiyu",
    "correctIndex": 0,
    "options": [
      {
        "en": "Our friendship, which started at the university, gave everybody energy.",
        "pron": "aur FRENDşip, viç STAARtıd et dı yuunıVÖÖRsıti, geyv EVribadi ENırci",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      },
      {
        "en": "Our friendship, that started at the university, gave everybody energy.",
        "pron": "aur FRENDşip, det STAARtıd et dı yuunıVÖÖRsıti, geyv EVribadi ENırci",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "Our friendship, who started at the university, gave everybody energy.",
        "pron": "aur FRENDşip, huu STAARtıd et dı yuunıVÖÖRsıti, geyv EVribadi ENırci",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız kavramları nitelerken 'who' değil 'which' kullanılır."
      },
      {
        "en": "Our friendship, which it started at the university, gave everybody energy.",
        "pron": "aur FRENDşip, viç it STAARtıd et dı yuunıVÖÖRsıti, geyv EVribadi ENırci",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'which' bağlacından sonra tekrar 'it' öznesi eklenmez."
      },
      {
        "en": "Our friendship, where started at the university, gave everybody energy.",
        "pron": "aur FRENDşip, veer STAARtıd et dı yuunıVÖÖRsıti, geyv EVribadi ENırci",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı soyut kavramları özne olarak nitelemek için kullanılamaz."
      }
    ],
    "expTR": "İki virgül arasında bilinen bir kavrama ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'which' kullanılır.",
    "expEN": "When adding extra information about a known concept between commas (Non-Defining), 'that' is forbidden; always use 'which'.",
    "expUA": "Додаючи додаткову інформацію про відоме поняття між комами (Non-Defining), вживайте лише 'which' ('that' заборонено)."
  },
  {
    "level": "B1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (Which choice did ... prefer that...)",
    "tr": "Partnerin antrenörün önerdiği hangi seçimi tercih etti?",
    "ua": "Яки́й ви́бір, яки́й запропонува́в тре́нер, обра́в твій партне́р?",
    "uaPron": "yaKIY VIbir yaKIY zaproponuVAV TREner obRAV tviy partNER",
    "correctIndex": 4,
    "options": [
      {
        "en": "Which choice did your partner prefer who the coach suggested?",
        "pron": "viç çoys did yor PAARTnır priFÖÖR huu dı kouç sıCEStıd",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir kavramı ('choice') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "Which choice did your partner prefer that the coach suggested it?",
        "pron": "viç çoys did yor PAARTnır priFÖÖR det dı kouç sıCEStıd it",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten seçimi temsil ettiği için cümle sonuna tekrar 'it' zamiri konulmaz."
      },
      {
        "en": "Which choice did your partner prefer where the coach suggested?",
        "pron": "viç çoys did yor PAARTnır priFÖÖR veer dı kouç sıCEStıd",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimlerinde kullanılan 'where' bağlacı seçim gibi kavramları nitelemek için kullanılmaz."
      },
      {
        "en": "Which choice your partner preferred that the coach suggested?",
        "pron": "viç çoys yor PAARTnır priFÖÖRD det dı kouç sıCEStıd",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili ('Which choice did your partner prefer...') kullanılmalıdır."
      },
      {
        "en": "Which choice did your partner prefer that the coach suggested?",
        "pron": "viç çoys did yor PAARTnır priFÖÖR det dı kouç sıCEStıd",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      }
    ],
    "expTR": "Seçim ve kavramları nesne konumunda tanımlarken 'that' veya 'which' kullanılır; ilgi cümleciğinin sonuna tekrar 'it' zamiri bırakılmaz.",
    "expEN": "Use 'that' or 'which' to define choices and objects, and never leave a redundant 'it' at the end of the clause.",
    "expUA": "Для означення вибору та предметів вживається 'that' або 'which', без зайвого займенника 'it' у кінці."
  },
  {
    "level": "B1",
    "sentenceType": "PLACES_TIME",
    "category": "Sahiplik İlişkisi (Possession - whose)",
    "tr": "Maaşı artan iş arkadaşım yeni bir bisiklet satın almaya karar verdi.",
    "ua": "Мій коле́га, чия́ зарпла́та зросла́, вирі́шив купи́ти нови́й велосипе́д.",
    "uaPron": "miy koLEha çıYA zarPLAta zrosLA VIrişıv kuPItı noVIY velosıPED",
    "correctIndex": 2,
    "options": [
      {
        "en": "My coworker who's salary improved decided to buy a new bicycle.",
        "pron": "may KOUvörkır huuz SElıri imPRUUVD diSAYdıd tu bay ı nyuu BAYsıkıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' ile 'who's' Karışıklığı: 'who's' ('who is / who has') kısaltmasıdır; sahiplik bildirmek için 'whose' yazılmalıdır."
      },
      {
        "en": "My coworker which salary improved decided to buy a new bicycle.",
        "pron": "may KOUvörkır viç SElıri imPRUUVD diSAYdıd tu bay ı nyuu BAYsıkıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İş arkadaşının maaşı anlamında sahiplik kurmak için 'which' değil 'whose' kullanılır."
      },
      {
        "en": "My coworker whose salary improved decided to buy a new bicycle.",
        "pron": "may KOUvörkır huuz SElıri imPRUUVD diSAYdıd tu bay ı nyuu BAYsıkıl",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "My coworker whose his salary improved decided to buy a new bicycle.",
        "pron": "may KOUvörkır huuz hiz SElıri imPRUUVD diSAYdıd tu bay ı nyuu BAYsıkıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' zaten sahiplik bildirdiği için arkasına tekrar 'his' iyelik sıfatı konulmaz."
      },
      {
        "en": "My coworker where salary improved decided to buy a new bicycle.",
        "pron": "may KOUvörkır veer SElıri imPRUUVD diSAYdıd tu bay ı nyuu BAYsıkıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı sahiplik ilişkisi kurmak için kullanılmaz."
      }
    ],
    "expTR": "Sahiplik bildirirken 'whose + isim' ('whose salary') kalıbı kullanılır; 'who's' (who is / who has) ile karıştırılmamalıdır.",
    "expEN": "Use 'whose + noun' ('whose salary') to indicate possession; do not confuse it with 'who's' (who is / who has).",
    "expUA": "Для вираження приналежності вживається 'whose + іменник' ('whose salary'); не плутайте з 'who's' (who is / who has)."
  },
  {
    "level": "B1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama (Defining - who / that)",
    "tr": "Gönüllüler şehir merkezindeki köprüyü boyayan yerel sakinleri destekledi.",
    "ua": "Волонте́ри підтрима́ли місце́вих жи́телів, які́ пофарбува́ли міст у це́нтрі мі́ста.",
    "uaPron": "volonTErı pidTRImalı misTSEvıh JIteliv yaKİ pofarbuVAlı mist v TSENtri MİSta",
    "correctIndex": 2,
    "options": [
      {
        "en": "The volunteers supported the local residents which painted the bridge downtown.",
        "pron": "dı valınTİRZ sıPOORtıd dı LOUkıl REzıdınts viç PEYNtıd dı bric DAUNtaun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "The volunteers supported the local residents who they painted the bridge downtown.",
        "pron": "dı valınTİRZ sıPOORtıd dı LOUkıl REzıdınts huu dey PEYNtıd dı bric DAUNtaun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'they' öznesi bırakılmaz."
      },
      {
        "en": "The volunteers supported the local residents who painted the bridge downtown.",
        "pron": "dı valınTİRZ sıPOORtıd dı LOUkıl REzıdınts huu PEYNtıd dı bric DAUNtaun",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "The volunteers supported the local residents where painted the bridge downtown.",
        "pron": "dı valınTİRZ sıPOORtıd dı LOUkıl REzıdınts veer PEYNtıd dı bric DAUNtaun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "The volunteers supported the local residents whose painted the bridge downtown.",
        "pron": "dı valınTİRZ sıPOORtıd dı LOUkıl REzıdınts huuz PEYNtıd dı bric DAUNtaun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('painted') önüne gelmez."
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'they/he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'they', 'he', or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'they/he/she'."
  },
  {
    "level": "B1",
    "sentenceType": "PLACES_TIME",
    "category": "Mekan İçinde Eylem (Places - where)",
    "tr": "Patronum şirketimizde bir sözleşme önerdiğimiz toplantıyı planladı.",
    "ua": "Мій бос запланува́в зу́стріч, де ми запропонува́ли контра́кт у на́шій компа́нії.",
    "uaPron": "miy bos zaplanuVAV ZUStriç de mı zaproponuVAlı konTRAKT u NAşiy komPAniyi",
    "correctIndex": 0,
    "options": [
      {
        "en": "My boss planned the meeting where we suggested a contract at our company.",
        "pron": "may bos plend dı Mİİting veer vii sıCEStıd ı KANtrekt et aur KAMpıni",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "My boss planned the meeting which we suggested a contract at our company.",
        "pron": "may bos plend dı Mİİting viç vii sıCEStıd ı KANtrekt et aur KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which' Tuzağı: Toplantı ortamında öneri yapma eylemi gerçekleştiği için edatsız 'which' yerine 'where' gerekir."
      },
      {
        "en": "My boss planned the meeting where we suggested a contract there at our company.",
        "pron": "may bos plend dı Mİİting veer vii sıCEStıd ı KANtrekt deır et aur KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'where' zaten 'orada' anlamını taşıdığı için cümle içine tekrar 'there' yer zarfı bırakılmaz."
      },
      {
        "en": "My boss planned the meeting who we suggested a contract at our company.",
        "pron": "may bos plend dı Mİİting huu vii sıCEStıd ı KANtrekt et aur KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; ortam ve mekanlarda eylem yeri için 'where' kullanılır."
      },
      {
        "en": "My boss planned the meeting whose we suggested a contract at our company.",
        "pron": "may bos plend dı Mİİting huuz vii sıCEStıd ı KANtrekt et aur KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir; bir ortamda gerçekleşen eylemi bağlamak için 'where' kullanılmalıdır."
      }
    ],
    "expTR": "İçinde eylem gerçekleşen ortamları ('meeting') bağlarken 'where' kullanılır ('in/at which' yoksa tek başına 'which' kullanılmaz).",
    "expEN": "Use 'where' when an action happens in a setting or place ('meeting'), rather than bare 'which'.",
    "expUA": "Коли дія відбувається в певному місці або на зустрічі ('meeting'), вживається 'where', а не 'which' без прийменника."
  },
  {
    "level": "B1",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi (Non-Defining - , who ... ,)",
    "tr": "Kütüphanede çalışan iş arkadaşım şehir merkezine gitmek için otobüsü yakaladı.",
    "ua": "Мій коле́га, яки́й працю́є в бібліоте́ці, встиг на авто́бус, щоб пої́хати в центр мі́ста.",
    "uaPron": "miy koLEha yaKIY praTSYUye v biblioTEtsi vstıh na avTObus şçob poYİhatı v tsentr MİSta",
    "correctIndex": 4,
    "options": [
      {
        "en": "My coworker, that works at the library, caught the bus to go downtown.",
        "pron": "may KOUvörkır, det vörks et dı LAYbreri, koot dı bas tu gou DAUNtaun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "My coworker, which works at the library, caught the bus to go downtown.",
        "pron": "may KOUvörkır, viç vörks et dı LAYbreri, koot dı bas tu gou DAUNtaun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken virgüllü yapılarda da 'which' değil 'who' kullanılır."
      },
      {
        "en": "My coworker, who he works at the library, caught the bus to go downtown.",
        "pron": "may KOUvörkır, huu hii vörks et dı LAYbreri, koot dı bas tu gou DAUNtaun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra tekrar 'he' öznesi eklenmez."
      },
      {
        "en": "My coworker, whose works at the library, caught the bus to go downtown.",
        "pron": "may KOUvörkır, huuz vörks et dı LAYbreri, koot dı bas tu gou DAUNtaun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sahiplik bildiren 'whose' doğrudan fiilin ('works') önüne gelmez; kişi öznesi için 'who' gerekir."
      },
      {
        "en": "My coworker, who works at the library, caught the bus to go downtown.",
        "pron": "may KOUvörkır, huu vörks et dı LAYbreri, koot dı bas tu gou DAUNtaun",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      }
    ],
    "expTR": "İki virgül arasında bilinen bir kişiye ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'who' kullanılır.",
    "expEN": "When adding extra information about a known person between commas (Non-Defining), 'that' is forbidden; always use 'who'.",
    "expUA": "Додаючи додаткову інформацію про відому людину між комами (Non-Defining), вживайте лише 'who' ('that' заборонено)."
  },
  {
    "level": "B1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (Which car did ... repair that...)",
    "tr": "Tamirci otoyolda bozulan hangi arabayı tamir etti?",
    "ua": "Яку́ маши́ну, яка́ злама́лася на шосе́, відремонтува́в меха́нік?",
    "uaPron": "yaKU maŞInu yaKA zlaMAlasya na şoSE vidremontuVAV meHAnik",
    "correctIndex": 1,
    "options": [
      {
        "en": "Which car did the mechanic repair who broke on the highway?",
        "pron": "viç kaar did dı mıKEnik riPEİR huu brouk on dı HAYvey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir aracı ('car') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "Which car did the mechanic repair that broke on the highway?",
        "pron": "viç kaar did dı mıKEnik riPEİR det brouk on dı HAYvey",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "Which car did the mechanic repair that it broke on the highway?",
        "pron": "viç kaar did dı mıKEnik riPEİR det it brouk on dı HAYvey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten arabayı temsil ettiği için cümle içine tekrar 'it' öznesi konulmaz."
      },
      {
        "en": "Which car did the mechanic repair where broke on the highway?",
        "pron": "viç kaar did dı mıKEnik riPEİR veer brouk on dı HAYvey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimlerinde kullanılan 'where' bağlacı araba gibi araçları nitelemek için kullanılmaz."
      },
      {
        "en": "Which car the mechanic repaired that broke on the highway?",
        "pron": "viç kaar dı mıKEnik riPEİRD det brouk on dı HAYvey",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili ('Which car did the mechanic repair...') kullanılmalıdır."
      }
    ],
    "expTR": "Araç ve nesneleri özne konumunda tanımlarken 'that' veya 'which' kullanılır; ilgi cümleciğinin içine tekrar 'it' öznesi bırakılmaz.",
    "expEN": "Use 'that' or 'which' as the subject to define vehicles and objects, and never leave a redundant 'it' inside the clause.",
    "expUA": "Для означення транспорту та предметів у ролі підмета вживається 'that' або 'which', без зайвого займенника 'it' усередині."
  },
  {
    "level": "B1",
    "sentenceType": "PLACES_TIME",
    "category": "Sahiplik İlişkisi ve Olumsuz Cümle (Possession - whose)",
    "tr": "İlacı sırt çantasında olan takım arkadaşım yüzme havuzunda acı hissetmedi.",
    "ua": "Мій това́риш по кома́нді, чиї́ лі́ки бу́ли в рюкзаку́, не відчува́в бо́лю в басе́йні.",
    "uaPron": "miy toVArış po koMANdi çıYİ Lİkı BUlı v ryukzaKU ne vidçuVAV BOlyu v baSEYni",
    "correctIndex": 3,
    "options": [
      {
        "en": "My teammate who's medicine was in the backpack did not feel pain at the swimming pool.",
        "pron": "may TİİMmeyt huuz MEdısın vaz in dı BEKpek did nat fiil peyn et dı SVİming puul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' ile 'who's' Karışıklığı: 'who's' ('who is / who has') kısaltmasıdır; sahiplik bildirmek için 'whose' yazılmalıdır."
      },
      {
        "en": "My teammate which medicine was in the backpack did not feel pain at the swimming pool.",
        "pron": "may TİİMmeyt viç MEdısın vaz in dı BEKpek did nat fiil peyn et dı SVİming puul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Takım arkadaşının ilacı anlamında sahiplik kurmak için 'which' değil 'whose' kullanılır."
      },
      {
        "en": "My teammate whose his medicine was in the backpack did not feel pain at the swimming pool.",
        "pron": "may TİİMmeyt huuz hiz MEdısın vaz in dı BEKpek did nat fiil peyn et dı SVİming puul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' zaten sahiplik bildirdiği için arkasına tekrar 'his' iyelik sıfatı konulmaz."
      },
      {
        "en": "My teammate whose medicine was in the backpack did not feel pain at the swimming pool.",
        "pron": "may TİİMmeyt huuz MEdısın vaz in dı BEKpek did nat fiil peyn et dı SVİming puul",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "My teammate where medicine was in the backpack did not feel pain at the swimming pool.",
        "pron": "may TİİMmeyt veer MEdısın vaz in dı BEKpek did nat fiil peyn et dı SVİming puul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı sahiplik ilişkisi kurmak için kullanılmaz."
      }
    ],
    "expTR": "Sahiplik bildirirken 'whose + isim' ('whose medicine') kalıbı kullanılır; 'who's' (who is / who has) ile karıştırılmamalıdır.",
    "expEN": "Use 'whose + noun' ('whose medicine') to indicate possession; do not confuse it with 'who's' (who is / who has).",
    "expUA": "Для вираження приналежності вживається 'whose + іменник' ('whose medicine'); не плутайте з 'who's' (who is / who has)."
  },
  {
    "level": "B1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama (Defining - who / that)",
    "tr": "İş arkadaşıma güvenen müdür toplantıda kuralı açıkladı.",
    "ua": "Ме́неджер, яки́й дові́ряв моє́му коле́зі, поясни́в пра́вило на зу́стрічі.",
    "uaPron": "MEnejer yaKIY doviRYAV moYEmu koLEzi poyasNIV PRAvılo na ZUStriçi",
    "correctIndex": 3,
    "options": [
      {
        "en": "The manager which trusted my colleague explained the rule at the meeting.",
        "pron": "dı MEnıcır viç TRAStıd may KAliig iksPLEYND dı ruul et dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "The manager who he trusted my colleague explained the rule at the meeting.",
        "pron": "dı MEnıcır huu hii TRAStıd may KAliig iksPLEYND dı ruul et dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'he' öznesi bırakılmaz."
      },
      {
        "en": "The manager where trusted my colleague explained the rule at the meeting.",
        "pron": "dı MEnıcır veer TRAStıd may KAliig iksPLEYND dı ruul et dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "The manager who trusted my colleague explained the rule at the meeting.",
        "pron": "dı MEnıcır huu TRAStıd may KAliig iksPLEYND dı ruul et dı Mİİting",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "The manager whose trusted my colleague explained the rule at the meeting.",
        "pron": "dı MEnıcır huuz TRAStıd may KAliig iksPLEYND dı ruul et dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('trusted') önüne gelmez."
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'he/she'."
  },
  {
    "level": "B1",
    "sentenceType": "PLACES_TIME",
    "category": "Mekanın Kendisini Niteleme (Places - that / which vs. where)",
    "tr": "Partnerim dün mahallemizde açılan fabrikayı ziyaret etti.",
    "ua": "Мій партне́р відві́дав фа́брику, яка́ вчо́ра відкри́лася в на́шому райо́ні.",
    "uaPron": "miy partNER vidVİdav FABrıku yaKA VÇOra vidKRılasya v NAşomu raYOni",
    "correctIndex": 1,
    "options": [
      {
        "en": "My partner visited the factory where opened in our neighborhood yesterday.",
        "pron": "may PAARTnır Vİzıtıd dı FEKtıri veer OUpınd in aur NEYbırhud YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. 'which / that' Tuzağı: Fabrikanın içinde gerçekleşen bir eylem değil, fabrikanın kendisi özne olarak ('opened') niteleniyor; bu yüzden 'where' değil 'that' veya 'which' gerekir."
      },
      {
        "en": "My partner visited the factory that opened in our neighborhood yesterday.",
        "pron": "may PAARTnır Vİzıtıd dı FEKtıri det OUpınd in aur NEYbırhud YEStırdey",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "My partner visited the factory who opened in our neighborhood yesterday.",
        "pron": "may PAARTnır Vİzıtıd dı FEKtıri huu OUpınd in aur NEYbırhud YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Fabrika cansız bir yapıdır; insanlar için kullanılan 'who' yerine 'that' veya 'which' kullanılır."
      },
      {
        "en": "My partner visited the factory that it opened in our neighborhood yesterday.",
        "pron": "may PAARTnır Vİzıtıd dı FEKtıri det it OUpınd in aur NEYbırhud YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten fabrikayı temsil ettiği için cümle içine tekrar 'it' öznesi eklenmez."
      },
      {
        "en": "My partner visited the factory whose opened in our neighborhood yesterday.",
        "pron": "may PAARTnır Vİzıtıd dı FEKtıri huuz OUpınd in aur NEYbırhud YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('opened') önüne gelmez."
      }
    ],
    "expTR": "Bir yer veya yapının içinde eylem gerçekleşmiyorsa ve yapı doğrudan özne olarak niteleniyorsa ('opened'), 'where' yerine 'that' veya 'which' kullanılır.",
    "expEN": "When a place or building is defined directly as the subject of a verb ('opened') rather than where an action happens inside, use 'that' or 'which' instead of 'where'.",
    "expUA": "Коли будівля виступає безпосереднім підметом дії ('opened'), а не місцем усередині якого відбувається дія, вживається 'that' або 'which', а не 'where'."
  },
  {
    "level": "B1",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi (Non-Defining - , who ... ,)",
    "tr": "Gençleri cesaretlendiren antrenörümüz herkesle bir anısını paylaştı.",
    "ua": "Наш тре́нер, яки́й підбадьо́рює мо́лодь, поділи́вся спо́гадом з усіма́.",
    "uaPron": "naş TREner yaKIY pidbadYOryuye MOlod podiLIVsya SPOhadom z usiMA",
    "correctIndex": 4,
    "options": [
      {
        "en": "Our coach, that encourages young people, shared a memory with everybody.",
        "pron": "aur kouç, det inKÖRicız yang Pİİpıl, şeırd ı MEmıri vid EVribadi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "Our coach, which encourages young people, shared a memory with everybody.",
        "pron": "aur kouç, viç inKÖRicız yang Pİİpıl, şeırd ı MEmıri vid EVribadi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken virgüllü yapılarda da 'which' değil 'who' kullanılır."
      },
      {
        "en": "Our coach, who he encourages young people, shared a memory with everybody.",
        "pron": "aur kouç, huu hii inKÖRicız yang Pİİpıl, şeırd ı MEmıri vid EVribadi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra tekrar 'he' öznesi eklenmez."
      },
      {
        "en": "Our coach, whose encourages young people, shared a memory with everybody.",
        "pron": "aur kouç, huuz inKÖRicız yang Pİİpıl, şeırd ı MEmıri vid EVribadi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sahiplik bildiren 'whose' doğrudan fiilin ('encourages') önüne gelmez; kişi öznesi için 'who' gerekir."
      },
      {
        "en": "Our coach, who encourages young people, shared a memory with everybody.",
        "pron": "aur kouç, huu inKÖRicız yang Pİİpıl, şeırd ı MEmıri vid EVribadi",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      }
    ],
    "expTR": "İki virgül arasında bilinen bir kişiye ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'who' kullanılır.",
    "expEN": "When adding extra information about a known person between commas (Non-Defining), 'that' is forbidden; always use 'who'.",
    "expUA": "Додаючи додаткову інформацію про відому людину між комами (Non-Defining), вживайте лише 'who' ('that' заборонено)."
  },
  {
    "level": "B1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (Why did ... check the receipt that...)",
    "tr": "Müşteri çantasında bulduğu fişi neden kontrol etti?",
    "ua": "Чому́ кліє́нтка переві́рила чек, яки́й вона́ знайшла́ у свої́й су́мці?",
    "uaPron": "çoMU kliYENTka pereVİrıla çek yaKIY voNA znayŞLA u svoYİY SUMtsi",
    "correctIndex": 0,
    "options": [
      {
        "en": "Why did the customer check the receipt that she found in her bag?",
        "pron": "vay did dı KAStımır çek dı riSİİT det şii faund in hör beg",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "Why did the customer check the receipt who she found in her bag?",
        "pron": "vay did dı KAStımır çek dı riSİİT huu şii faund in hör beg",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir belgeyi ('receipt') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "Why did the customer check the receipt that she found it in her bag?",
        "pron": "vay did dı KAStımır çek dı riSİİT det şii faund it in hör beg",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten fişi temsil ettiği için cümle içine tekrar 'it' zamiri konulmaz."
      },
      {
        "en": "Why did the customer check the receipt where she found in her bag?",
        "pron": "vay did dı KAStımır çek dı riSİİT veer şii faund in hör beg",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimlerinde kullanılan 'where' bağlacı fiş gibi nesneleri nitelemek için kullanılmaz."
      },
      {
        "en": "Why the customer checked the receipt that she found in her bag?",
        "pron": "vay dı KAStımır çekt dı riSİİT det şii faund in hör beg",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili ('Why did the customer check...') kullanılmalıdır."
      }
    ],
    "expTR": "Fiş ve belge gibi nesneleri tanımlarken 'that' veya 'which' kullanılır; ilgi cümleciğinin içine tekrar 'it' zamiri bırakılmaz.",
    "expEN": "Use 'that' or 'which' to define objects like 'receipt', and never leave a redundant 'it' inside the clause.",
    "expUA": "Для означення предметів, таких як 'receipt', вживається 'that' або 'which', без зайвого займенника 'it' усередині."
  },
  {
    "level": "B1",
    "sentenceType": "PLACES_TIME",
    "category": "Sahiplik İlişkisi ve Olumsuz Cümle (Possession - whose)",
    "tr": "Yağmurda şemsiyesi kırılan yolcu köprüden geçmedi.",
    "ua": "Пасажи́р, чия́ парасо́лька злама́лася під доще́м, не перейшо́в міст.",
    "uaPron": "pasaJIR çıYA paraSOLka zlaMAlasya pid doşÇEM ne pereyŞOV mist",
    "correctIndex": 2,
    "options": [
      {
        "en": "The passenger who's umbrella broke in the rain did not cross the bridge.",
        "pron": "dı PEsıncır huuz amBRElı brouk in dı reyn did nat kros dı bric",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' ile 'who's' Karışıklığı: 'who's' ('who is / who has') kısaltmasıdır; sahiplik bildirmek için 'whose' yazılmalıdır."
      },
      {
        "en": "The passenger which umbrella broke in the rain did not cross the bridge.",
        "pron": "dı PEsıncır viç amBRElı brouk in dı reyn did nat kros dı bric",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yolcunun şemsiyesi anlamında sahiplik kurmak için 'which' değil 'whose' kullanılır."
      },
      {
        "en": "The passenger whose umbrella broke in the rain did not cross the bridge.",
        "pron": "dı PEsıncır huuz amBRElı brouk in dı reyn did nat kros dı bric",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "The passenger whose his umbrella broke in the rain did not cross the bridge.",
        "pron": "dı PEsıncır huuz hiz amBRElı brouk in dı reyn did nat kros dı bric",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' zaten sahiplik bildirdiği için arkasına tekrar 'his' iyelik sıfatı konulmaz."
      },
      {
        "en": "The passenger where umbrella broke in the rain did not cross the bridge.",
        "pron": "dı PEsıncır veer amBRElı brouk in dı reyn did nat kros dı bric",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı sahiplik ilişkisi kurmak için kullanılmaz."
      }
    ],
    "expTR": "Sahiplik bildirirken 'whose + isim' ('whose umbrella') kalıbı kullanılır; 'who's' (who is / who has) ile karıştırılmamalıdır.",
    "expEN": "Use 'whose + noun' ('whose umbrella') to indicate possession; do not confuse it with 'who's' (who is / who has).",
    "expUA": "Для вираження приналежності вживається 'whose + іменник' ('whose umbrella'); не плутайте з 'who's' (who is / who has)."
  },
  {
    "level": "B1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "İnsan Tanımlama (Defining - who / that)",
    "tr": "Havaalanındaki kuyrukta düzeni koruyan görevli yolculara rehberlik etti.",
    "ua": "Працівни́к, яки́й підтри́мував поря́док у че́рзі в аеропо́рті, допомі́г пасажи́рам.",
    "uaPron": "pratsivNIK yaKIY pidTRImuvav poRYAdok u ÇERzi v aeroPORti dopoMİH pasaJIram",
    "correctIndex": 0,
    "options": [
      {
        "en": "The worker who kept order in the queue at the airport guided the passengers.",
        "pron": "dı VÖRkır huu kept OORdır in dı kyuu et di EERport GAYdıd dı PEsıncırz",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "The worker which kept order in the queue at the airport guided the passengers.",
        "pron": "dı VÖRkır viç kept OORdır in dı kyuu et di EERport GAYdıd dı PEsıncırz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: İnsanları nitelerken 'which' değil 'who' veya 'that' kullanılır."
      },
      {
        "en": "The worker who he kept order in the queue at the airport guided the passengers.",
        "pron": "dı VÖRkır huu hii kept OORdır in dı kyuu et di EERport GAYdıd dı PEsıncırz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'who' bağlacından sonra cümlecik içinde tekrar 'he' öznesi bırakılmaz."
      },
      {
        "en": "The worker where kept order in the queue at the airport guided the passengers.",
        "pron": "dı VÖRkır veer kept OORdır in dı kyuu et di EERport GAYdıd dı PEsıncırz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimleri için kullanılan 'where' bağlacı insanları nitelemek amacıyla kullanılamaz."
      },
      {
        "en": "The worker whose kept order in the queue at the airport guided the passengers.",
        "pron": "dı VÖRkır huuz kept OORdır in dı kyuu et di EERport GAYdıd dı PEsıncırz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir ve arkasından doğrudan isim alır; fiilin ('kept') önüne gelmez."
      }
    ],
    "expTR": "İnsanları niteleyen sıfat cümleciklerinde özne konumunda 'who' (veya 'that') kullanılır ve tekrar 'he/she' zamiri eklenmez.",
    "expEN": "Use 'who' (or 'that') as the subject when defining people, without repeating a pronoun like 'he' or 'she'.",
    "expUA": "Для означення людей у ролі підмета вживається 'who' (або 'that') без повторення займенника 'he/she'."
  },
  {
    "level": "B1",
    "sentenceType": "PLACES_TIME",
    "category": "Zaman Tanımlama (Time - when)",
    "tr": "Gönüllülerin mahalledeki parkı temizlediği sabahı hiç unutmayacağız.",
    "ua": "Ми ніко́ли не забу́демо ра́нок, коли́ волонте́ри прибра́ли парк у райо́ні.",
    "uaPron": "mı niKOlı ne zaBUdemo RAnok koLI volonTErı prıbRAlı park u raYOni",
    "correctIndex": 2,
    "options": [
      {
        "en": "We will never forget the morning where the volunteers cleaned the park in the neighborhood.",
        "pron": "vii vil NEvır forGET dı MOORning veer dı valınTİRZ kliind dı paark in dı NEYbırhud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer İsimlerinde 'where' vs. Zaman Bağlacı: 'morning' bir mekan değil zaman dilimidir; 'where' yerine 'when' kullanılmalıdır."
      },
      {
        "en": "We will never forget the morning who the volunteers cleaned the park in the neighborhood.",
        "pron": "vii vil NEvır forGET dı MOORning huu dı valınTİRZ kliind dı paark in dı NEYbırhud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: 'who' yalnızca insanlar içindir; zaman ifadeleri için 'when' kullanılır."
      },
      {
        "en": "We will never forget the morning when the volunteers cleaned the park in the neighborhood.",
        "pron": "vii vil NEvır forGET dı MOORning ven dı valınTİRZ kliind dı paark in dı NEYbırhud",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "We will never forget the morning when the volunteers cleaned the park in the neighborhood then.",
        "pron": "vii vil NEvır forGET dı MOORning ven dı valınTİRZ kliind dı paark in dı NEYbırhud den",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'when' bağlacı kullanıldığında cümle sonuna tekrar 'then' zaman zarfı eklenmez."
      },
      {
        "en": "We will never forget the morning whose the volunteers cleaned the park in the neighborhood.",
        "pron": "vii vil NEvır forGET dı MOORning huuz dı valınTİRZ kliind dı paark in dı NEYbırhud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' sahiplik bildirir, zaman bağlacı olarak kullanılmaz."
      }
    ],
    "expTR": "Sabah, gün veya hafta sonu gibi zaman kavramlarını tanımlarken 'when' bağlacı kullanılır ve cümle sonuna tekrar 'then' eklenmez.",
    "expEN": "Use 'when' to define time expressions like 'morning', and never add a redundant 'then' at the end.",
    "expUA": "Для означення часових понять, таких як 'morning', вживається 'when', без зайвого 'then' у кінці."
  },
  {
    "level": "B1",
    "sentenceType": "NON_DEFINING",
    "category": "Virgüllü Ek Bilgi (Non-Defining - , which ... ,)",
    "tr": "Bütün ekibe güven veren yeni kuralımız iş yerindeki stresi azalttı.",
    "ua": "На́ше нове́ пра́вило, яке́ дало́ впе́вненість усій кома́нді, зме́ншило стрес на робо́ті.",
    "uaPron": "NAşe noVE PRAvılo yaKE daLO VPEVnenist uSİY koMANdi ZMENşılo stres na roBOti",
    "correctIndex": 4,
    "options": [
      {
        "en": "Our new rule, that gave confidence to the whole team, reduced stress at work.",
        "pron": "aur nyuu ruul, det geyv KANfıdıns tu dı houl tiim, riDUUST stres et vörk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Virgüllü Cümlelerde 'that' Yasağı: İki virgül arasında ek bilgi veren Non-Defining cümleciklerde 'that' kesinlikle kullanılamaz."
      },
      {
        "en": "Our new rule, who gave confidence to the whole team, reduced stress at work.",
        "pron": "aur nyuu ruul, huu geyv KANfıdıns tu dı houl tiim, riDUUST stres et vörk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız kavramları ve kuralları nitelerken 'who' değil 'which' kullanılır."
      },
      {
        "en": "Our new rule, which it gave confidence to the whole team, reduced stress at work.",
        "pron": "aur nyuu ruul, viç it geyv KANfıdıns tu dı houl tiim, riDUUST stres et vörk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'which' bağlacından sonra tekrar 'it' öznesi eklenmez."
      },
      {
        "en": "Our new rule, where gave confidence to the whole team, reduced stress at work.",
        "pron": "aur nyuu ruul, veer geyv KANfıdıns tu dı houl tiim, riDUUST stres et vörk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı soyut kavramları özne olarak nitelemek için kullanılamaz."
      },
      {
        "en": "Our new rule, which gave confidence to the whole team, reduced stress at work.",
        "pron": "aur nyuu ruul, viç geyv KANfıdıns tu dı houl tiim, riDUUST stres et vörk",
        "tag": "Non-Defining (, who / , which)",
        "tagClass": "kt-nondef",
        "whyNotTR": ""
      }
    ],
    "expTR": "İki virgül arasında bilinen bir kavrama veya kurala ek bilgi eklerken (Non-Defining) 'that' yasaktır; yalnızca 'which' kullanılır.",
    "expEN": "When adding extra information about a known rule or concept between commas (Non-Defining), 'that' is forbidden; always use 'which'.",
    "expUA": "Додаючи додаткову інформацію про відоме правило чи поняття між комами (Non-Defining), вживайте лише 'which' ('that' заборонено)."
  },
  {
    "level": "B1",
    "sentenceType": "PEOPLE_THINGS",
    "category": "Wh- Sorusu ve Nesne Tanımlama (Which report did ... prepare that...)",
    "tr": "Patron toplantı için onayladığı hangi raporu hazırladı?",
    "ua": "Яки́й звіт, яки́й він схвали́в для зу́стрічі, підготува́в бос?",
    "uaPron": "yaKIY zvit yaKIY vin shvaLIV dlya ZUStriçi pidhotuVAV bos",
    "correctIndex": 1,
    "options": [
      {
        "en": "Which report did the boss prepare who he approved for the meeting?",
        "pron": "viç riPOORT did dı bos priPER huu hii ıPRUUVD for dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İnsan ve Nesne Bağlacı Karışıklığı: Cansız bir belgeyi ('report') nitelerken 'who' değil 'that' veya 'which' kullanılır."
      },
      {
        "en": "Which report did the boss prepare that he approved for the meeting?",
        "pron": "viç riPOORT did dı bos priPER det hii ıPRUUVD for dı Mİİting",
        "tag": "People & Things (who / which)",
        "tagClass": "kt-people",
        "whyNotTR": ""
      },
      {
        "en": "Which report did the boss prepare that he approved it for the meeting?",
        "pron": "viç riPOORT did dı bos priPER det hii ıPRUUVD it for dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekrarlanan Zamir Tuzağı: 'that' zaten raporu temsil ettiği için cümle içine tekrar 'it' zamiri konulmaz."
      },
      {
        "en": "Which report did the boss prepare where he approved for the meeting?",
        "pron": "viç riPOORT did dı bos priPER veer hii ıPRUUVD for dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer isimlerinde kullanılan 'where' bağlacı rapor gibi belgeleri nitelemek için kullanılmaz."
      },
      {
        "en": "Which report the boss prepared that he approved for the meeting?",
        "pron": "viç riPOORT dı bos priPERD det hii ıPRUUVD for dı Mİİting",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili ('Which report did the boss prepare...') kullanılmalıdır."
      }
    ],
    "expTR": "Rapor ve belge gibi nesneleri tanımlarken 'that' veya 'which' kullanılır; ilgi cümleciğinin içine tekrar 'it' zamiri bırakılmaz.",
    "expEN": "Use 'that' or 'which' to define documents like 'report', and never leave a redundant 'it' inside the clause.",
    "expUA": "Для означення документів, таких як 'report', вживається 'that' або 'which', без зайвого займенника 'it' усередині."
  },
  {
    "level": "B1",
    "sentenceType": "PLACES_TIME",
    "category": "Sahiplik İlişkisi ve Olumsuz Cümle (Possession - whose)",
    "tr": "Dizüstü bilgisayarı ofiste bozulan iş arkadaşım sözleşmeyi iptal etmedi.",
    "ua": "Мій коле́га, чий ноутбу́к злама́вся в о́фісі, не скасува́в контра́кт.",
    "uaPron": "miy koLEha çıy noutBUK zlaMAVsya v Ofisi ne skasuVAV konTRAKT",
    "correctIndex": 3,
    "options": [
      {
        "en": "My colleague who's laptop broke at the office did not cancel the contract.",
        "pron": "may KAliig huuz LEPtaj brouk et di Ofıs did nat KENsıl dı KANtrekt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' ile 'who's' Karışıklığı: 'who's' ('who is / who has') kısaltmasıdır; sahiplik bildirmek için 'whose' yazılmalıdır."
      },
      {
        "en": "My colleague which laptop broke at the office did not cancel the contract.",
        "pron": "may KAliig viç LEPtaj brouk et di Ofıs did nat KENsıl dı KANtrekt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "İş arkadaşının dizüstü bilgisayarı anlamında sahiplik kurmak için 'which' değil 'whose' kullanılır."
      },
      {
        "en": "My colleague whose his laptop broke at the office did not cancel the contract.",
        "pron": "may KAliig huuz hiz LEPtaj brouk et di Ofıs did nat KENsıl dı KANtrekt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'whose' zaten sahiplik bildirdiği için arkasına tekrar 'his' iyelik sıfatı konulmaz."
      },
      {
        "en": "My colleague whose laptop broke at the office did not cancel the contract.",
        "pron": "may KAliig huuz LEPtaj brouk et di Ofıs did nat KENsıl dı KANtrekt",
        "tag": "Places, Time & Possession",
        "tagClass": "kt-place",
        "whyNotTR": ""
      },
      {
        "en": "My colleague where laptop broke at the office did not cancel the contract.",
        "pron": "may KAliig veer LEPtaj brouk et di Ofıs did nat KENsıl dı KANtrekt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildiren 'where' bağlacı sahiplik ilişkisi kurmak için kullanılmaz."
      }
    ],
    "expTR": "Sahiplik bildirirken 'whose + isim' ('whose laptop') kalıbı kullanılır; 'who's' (who is / who has) ile karıştırılmamalıdır.",
    "expEN": "Use 'whose + noun' ('whose laptop') to indicate possession; do not confuse it with 'who's' (who is / who has).",
    "expUA": "Для вираження приналежності вживається 'whose + іменник' ('whose laptop'); не плутайте з 'who's' (who is / who has)."
  }
];