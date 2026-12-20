const TC_QUESTION_BANK = [
  // ========================================================================
  // 1. BÖLÜM: B1 SEVİYESİ SORULARI (1 - 6)
  // ========================================================================
  {
    "level": "B1",
    "sentenceType": "REGRET",
    "category": "Pişmanlık / Kaçırılan Fırsat (would have V3)",
    "tr": "Yeterince su içseydi koşu sırasında bu kadar yorgun hissetmezdi.",
    "ua": "Він не почува́вся б таки́м вто́мленим під час пробі́жки, якби́ ви́пив доста́тньо води́.",
    "uaPron": "vin ne poçuVAVsya b taKIM VTOMlenım pid ças proBİJkı, yakBI VIpıv dosTATnyo voDI",
    "correctIndex": 1,
    "options": [
      {
        "en": "He wouldn't have felt so tired during the run if he would have drunk enough water.",
        "pron": "hii VUDınt hev felt sou TAYırd DUUring dı ran if hii vud hev drank iNAF VOOtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' bloğuna asla 'would have' konmaz; koşul kısmında Past Perfect ('if he had drunk') kullanılmalıdır."
      },
      {
        "en": "He wouldn't have felt so tired during the run if he had drunk enough water.",
        "pron": "hii VUDınt hev felt sou TAYırd DUUring dı ran if hii hed drank iNAF VOOtır",
        "tag": "Regret (Tip 3)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "He wouldn't have felt so tired during the run if he had drank enough water.",
        "pron": "hii VUDınt hev felt sou TAYırd DUUring dı ran if hii hed drenk iNAF VOOtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'drink - drank - drunk' fiilinin 3. hâli 'drank' değil 'drunk' olmalıdır."
      },
      {
        "en": "He wouldn't feel so tired during the run if he drank enough water.",
        "pron": "hii VUDınt fiil sou TAYırd DUUring dı ran if hii drenk iNAF VOOtır",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Bu seçenek genel/şimdiki zamanı anlatan Second Conditional yapısındadır; tamamlanmış bir koşudan bahsedilirken Tip 3 gerekir."
      },
      {
        "en": "He wouldn't have felt so tired during the run if he hadn't drunk enough water.",
        "pron": "hii VUDınt hev felt sou TAYırd DUUring dı ran if hii HEdınt drank iNAF VOOtır",
        "tag": "Anlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Grameri doğru olsa da 'yeterince su içmeseydi yorgun hissetmezdi' şeklinde anlam tersine dönmüştür."
      }
    ],
    "expTR": "Geçmişteki bir koşu sırasında yaşanan pişmanlığı anlatırken 'wouldn't have + V3 (felt)' ve 'if + had + V3 (had drunk)' kalıbı kullanılır.",
    "expEN": "Use 'wouldn't have + V3 (felt)' and 'if + had + V3 (had drunk)' for a past regret during a run.",
    "expUA": "Для вираження жалю щодо події в минулому використовується 'wouldn't have + V3 (felt)' та 'if + had + V3 (had drunk)'."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmişteki İhtimal / İmkan (might/could have V3)",
    "tr": "Yolcular biletlerini çevrimiçi ayırtmış olsalardı, tren garında daha iyi koltuklar seçebilirlerdi.",
    "ua": "Якби́ пасажи́ри забронюва́ли квитки́ онла́йн, вони́ б змогли́ обра́ти кра́щі місця́ на вокза́лі.",
    "uaPron": "yakBI pasaJIrı zabronyuVAli kvıtKI onLAYN, voNI b zmohLI obRAtı KRAşçi misTSYA na vokZAli",
    "correctIndex": 0,
    "options": [
      {
        "en": "If the passengers had booked their tickets online, they could have chosen better seats at the train station.",
        "pron": "if dı PEsıncırz hed bukt deır Tİkıts onLAYN, dey kud hev ÇOUzın BEtır siits et dı treyn STEYşın",
        "tag": "Possibility (could have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If the passengers had booked their tickets online, they could chosen better seats at the train station.",
        "pron": "if dı PEsıncırz hed bukt deır Tİkıts onLAYN, dey kud ÇOUzın BEtır siits et dı treyn STEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could' yardımcı fiilinden sonra 'have' unutulmuştur; doğrusu 'could have chosen' şeklindedir."
      },
      {
        "en": "If the passengers would have booked their tickets online, they could have chosen better seats at the train station.",
        "pron": "if dı PEsıncırz vud hev bukt deır Tİkıts onLAYN, dey kud hev ÇOUzın BEtır siits et dı treyn STEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' kısmında 'would have' kullanılmaz; 'If the passengers had booked' olmalıdır."
      },
      {
        "en": "If the passengers booked their tickets online, they could choose better seats at the train station.",
        "pron": "if dı PEsıncırz bukt deır Tİkıts onLAYN, dey kud çuuz BEtır siits et dı treyn STEYşın",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişte kaçırılan bir imkandan söz edildiği için Tip 2 ('booked / could choose') yerine Tip 3 ('had booked / could have chosen') gerekir."
      },
      {
        "en": "If the passengers hadn't booked their tickets online, they could have chosen better seats at the train station.",
        "pron": "if dı PEsıncırz HEdınt bukt deır Tİkıts onLAYN, dey kud hev ÇOUzın BEtır siits et dı treyn STEYşın",
        "tag": "Anlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'hadn't booked' cümleyi 'biletleri çevrimiçi ayırtmasalardı' şeklinde ters anlama çevirmiştir."
      }
    ],
    "expTR": "Geçmişte mümkün olabilecek bir seçeneği anlatmak için 'If + had V3 (had booked), could have + V3 (could have chosen)' yapısı kullanılır.",
    "expEN": "Use 'If + had V3 (had booked), could have + V3 (could have chosen)' to express a missed past opportunity.",
    "expUA": "Для опису втраченої можливості в минулому вживається 'If + had V3 (had booked), could have + V3 (could have chosen)'."
  },
  {
    "level": "B1",
    "sentenceType": "COMPARE_2_3",
    "category": "Tip 2 vs. Tip 3 Zaman Ayrımı",
    "tr": "Dünkü doğum günü yemeğini bilseydim size katılırdım.",
    "ua": "Якби́ я знав про твою́ святко́ву вече́рю вчо́ра, я б приєдна́вся до вас.",
    "uaPron": "yakBI ya znav pro tvoYU svyatKOvu veÇEryu VÇOra, ya b prı-yedNAVsya do vas",
    "correctIndex": 3,
    "options": [
      {
        "en": "If I knew about your birthday dinner yesterday, I would join you.",
        "pron": "if ay nyuu eBAUT yor BÖÖRTHdey Dİnır YEStırdey, ay vud coyn yuu",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'yesterday' (dün) geçmiş zaman ipucu varken Tip 2 ('knew / would join') kullanılamaz; Tip 3 gerekir."
      },
      {
        "en": "If I would have known about your birthday dinner yesterday, I would have joined you.",
        "pron": "if ay vud hev noun eBAUT yor BÖÖRTHdey Dİnır YEStırdey, ay vud hev coynd yuu",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' kısmına 'would have' konmaz; 'If I had known' biçiminde kurulmalıdır."
      },
      {
        "en": "If I had knew about your birthday dinner yesterday, I would have joined you.",
        "pron": "if ay hed nyuu eBAUT yor BÖÖRTHdey Dİnır YEStırdey, ay vud hev coynd yuu",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'know - knew - known' fiilinin 3. hâli 'knew' değil 'known' olmalıdır."
      },
      {
        "en": "If I had known about your birthday dinner yesterday, I would have joined you.",
        "pron": "if ay hed noun eBAUT yor BÖÖRTHdey Dİnır YEStırdey, ay vud hev coynd yuu",
        "tag": "Tip 3 (Geçmiş Hayali)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If I hadn't known about your birthday dinner yesterday, I would have joined you.",
        "pron": "if ay HEdınt noun eBAUT yor BÖÖRTHdey Dİnır YEStırdey, ay vud hev coynd yuu",
        "tag": "Anlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'hadn't known' ifadesi 'bilmeseydim katılırdım' diyerek anlamı tersine çevirir."
      }
    ],
    "expTR": "'Yesterday' gibi net bir geçmiş zaman ifadesi bulunduğunda Tip 2 yerine mutlaka Tip 3 ('If I had known ..., I would have joined ...') kullanılır.",
    "expEN": "When a past time marker like 'yesterday' is present, use Third Conditional ('If I had known ..., I would have joined ...') instead of Second Conditional.",
    "expUA": "За наявності вказівки на минулий час ('yesterday') використовується Third Conditional ('If I had known ..., I would have joined ...')."
  },
  {
    "level": "B1",
    "sentenceType": "REGRET",
    "category": "Pişmanlık / Kaçırılan Fırsat (would have V3)",
    "tr": "Evden on dakika erken çıksaydık sabah feribotunu kaçırmazdık.",
    "ua": "Якби́ ми ви́йшли з до́му на де́сять хвили́н рані́ше, ми б не запізни́лися на ра́нковий поро́м.",
    "uaPron": "yakBI mı VIYşlı z DOmu na DEsyat hvıLIN raNİşe, mı b ne zapizNIlısya na RANkovıy poROM",
    "correctIndex": 2,
    "options": [
      {
        "en": "If we would have left home ten minutes earlier, we wouldn't have missed the morning ferry.",
        "pron": "if vii vud hev left houm ten Mİnıts ÖÖRliır, vii VUDınt hev mist dı MOORning FEri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' bloğuna asla 'would have' konmaz; doğrusu 'If we had left' şeklindedir."
      },
      {
        "en": "If we left home ten minutes earlier, we wouldn't miss the morning ferry.",
        "pron": "if vii left houm ten Mİnıts ÖÖRliır, vii VUDınt mis dı MOORning FEri",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Kaçırılan sabah feribotu geçmişte yaşandığı için Tip 2 ('left / wouldn't miss') değil Tip 3 kullanılmalıdır."
      },
      {
        "en": "If we had left home ten minutes earlier, we wouldn't have missed the morning ferry.",
        "pron": "if vii hed left houm ten Mİnıts ÖÖRliır, vii VUDınt hev mist dı MOORning FEri",
        "tag": "Regret (Tip 3)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "If we had left home ten minutes earlier, we wouldn't missed the morning ferry.",
        "pron": "if vii hed left houm ten Mİnıts ÖÖRliır, vii VUDınt mist dı MOORning FEri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana cümlede 'wouldn't' sonrasında 'have' unutulmuştur; doğrusu 'wouldn't have missed' olmalıdır."
      },
      {
        "en": "If we hadn't left home ten minutes earlier, we wouldn't have missed the morning ferry.",
        "pron": "if vii HEdınt left houm ten Mİnıts ÖÖRliır, vii VUDınt hev mist dı MOORning FEri",
        "tag": "Anlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'hadn't left' ifadesi 'erken çıkmasaydık kaçırmazdık' şeklinde anlamı tersine çevirir."
      }
    ],
    "expTR": "Geçmişte kaçırılan bir feribot için pişmanlık bildirirken 'If + had left, wouldn't have missed' kalıbı kullanılır.",
    "expEN": "Express regret about a missed ferry in the past using 'If + had left, wouldn't have missed'.",
    "expUA": "Для вираження жалю про пропущений пором у минулому вживайте 'If + had left, wouldn't have missed'."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmişteki İhtimal / İmkan (might/could have V3)",
    "tr": "En yakın arkadaşım o yeni kafeyi önermeseydi, şehrin en güzel kahvesini hiç tatmamış olabilirdik.",
    "ua": "Якби́ мій найлі́пший друг не пора́див те нове́ кафе́, ми б, можли́во, ніко́ли не скуштува́ли найсмачні́шої ка́ви в мі́сті.",
    "uaPron": "yakBI miy nayLİPşıy druh ne poRAdıv te noVE kaFE, mı b, mojLIvo, niKOlи ne skuştuvAlı naysmaçNİşoyi KAvı v MİSti",
    "correctIndex": 4,
    "options": [
      {
        "en": "If my best friend didn't recommend that new cafe, we might never taste the best coffee in town.",
        "pron": "if may best frend Dİdınt rekıMEND det nyuu kaFEY, vii mayt NEvır teyst dı best KOFi in taun",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki bir keşiften bahsedildiği için Tip 2 ('didn't recommend / might taste') yerine Tip 3 ('hadn't recommended / might never have tasted') gerekir."
      },
      {
        "en": "If my best friend wouldn't have recommended that new cafe, we might never have tasted the best coffee in town.",
        "pron": "if may best frend VUdınt hev rekıMENdıd det nyuu kaFEY, vii mayt NEvır hev TEYStıd dı best KOFi in taun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' bloğuna 'wouldn't have' konmaz; 'If my best friend hadn't recommended' olmalıdır."
      },
      {
        "en": "If my best friend hadn't recommended that new cafe, we might never tasted the best coffee in town.",
        "pron": "if may best frend HEdınt rekıMENdıd det nyuu kaFEY, vii mayt NEvır TEYStıd dı best KOFi in taun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'might' sonrasında 'have' yardımcı fiili unutulmuştur; doğrusu 'might never have tasted' şeklindedir."
      },
      {
        "en": "If my best friend had recommended that new cafe, we might never have tasted the best coffee in town.",
        "pron": "if may best frend hed rekıMENdıd det nyuu kaFEY, vii mayt NEvır hev TEYStıd dı best KOFi in taun",
        "tag": "Anlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had recommended' cümleyi 'önerseydi tatmamış olabilirdik' diyerek anlamı tersine çevirmiştir."
      },
      {
        "en": "If my best friend hadn't recommended that new cafe, we might never have tasted the best coffee in town.",
        "pron": "if may best frend HEdınt rekıMENdıd det nyuu kaFEY, vii mayt NEvır hev TEYStıd dı best KOFi in taun",
        "tag": "Possibility (might have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişteki bir ihtimali anlatırken 'might (never) have + V3' kalıbı 'If + hadn't + V3' ile birlikte kullanılır.",
    "expEN": "Combine 'If + hadn't + V3' with 'might (never) have + V3' to express an unlikely past outcome.",
    "expUA": "Поєднуйте 'If + hadn't + V3' із 'might (never) have + V3' для опису ймовірного результату в минулому."
  },
  {
    "level": "B1",
    "sentenceType": "COMPARE_2_3",
    "category": "Tip 2 vs. Tip 3 Zaman Ayrımı (Wh- Sorusu)",
    "tr": "Geçen hafta sonu o sıcak hava balonunu gökyüzünde görseydin ne yapardın?",
    "ua": "Що б ти зроби́в, якби́ поба́чив ту пові́тряну ку́лю в не́бі мину́лих вихідни́х?",
    "uaPron": "şço b tı zroBIV, yakBI poBAçıv tu poVİtryanu KUlyu v NEbi mıNUlIh vıhidNIH",
    "correctIndex": 1,
    "options": [
      {
        "en": "What would you do if you saw that hot air balloon in the sky last weekend?",
        "pron": "vat vud yuu duu if yuu soo det hat eer bıLUUN in dı skay last Vİİkend",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'last weekend' geçmiş bir zamanı gösterdiği için Tip 2 ('What would you do if you saw') yerine Tip 3 sorusu gereklidir."
      },
      {
        "en": "What would you have done if you had seen that hot air balloon in the sky last weekend?",
        "pron": "vat vud yuu hev dan if yuu hed siin det hat eer bıLUUN in dı skay last Vİİkend",
        "tag": "Tip 3 Sorusu (Geçmiş)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "What would you have done if you had saw that hot air balloon in the sky last weekend?",
        "pron": "vat vud yuu hev dan if yuu hed soo det hat eer bıLUUN in dı skay last Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'see - saw - seen' fiilinin 3. hâli 'saw' değil 'seen' olmalıdır ('if you had seen')."
      },
      {
        "en": "What had you done if you would have seen that hot air balloon in the sky last weekend?",
        "pron": "vat hed yuu dan if yuu vud hev siin det hat eer bıLUUN in dı skay last Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would have' asla 'if' kısmına konmaz; soru kısmı 'What would you have done' olmalıdır."
      },
      {
        "en": "What would you have done if you hadn't seen that hot air balloon in the sky last weekend?",
        "pron": "vat vud yuu hev dan if yuu HEdınt siin det hat eer bıLUUN in dı skay last Vİİkend",
        "tag": "Anlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'hadn't seen' cümleyi 'görmeseydin ne yapardın' şeklinde olumsuz yapmıştır."
      }
    ],
    "expTR": "'Last weekend' geçmiş zaman belirttiğinden Wh- sorusu Tip 3 ile sorulur: 'What would you have done if you had seen...?'.",
    "expEN": "Because 'last weekend' refers to the past, form the Wh- question in Third Conditional: 'What would you have done if you had seen...?'.",
    "expUA": "Оскільки 'last weekend' вказує на минуле, питання будується у Third Conditional: 'What would you have done if you had seen...?'."
  },
  // ========================================================================
  // 2. BÖLÜM: B2 SEVİYESİ SORULARI (7 - 12)
  // ========================================================================
  {
    "level": "B2",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmişteki İhtimal / İmkan (might/could have V3)",
    "tr": "Havaalanına taksiyle gitseydi Varşova uçağına yetişebilirdi.",
    "ua": "Якби́ вона́ пої́хала в аеропо́рт на таксі́, вона́ б всти́гла на свій рейс до Варша́ви.",
    "uaPron": "yakBI voNA poYİhala v aeroPORT na takSİ, voNA b VSTIHla na sviy reys do varŞAvı",
    "correctIndex": 2,
    "options": [
      {
        "en": "If she had taken a taxi to the airport, she could caught her flight to Warsaw.",
        "pron": "if şii hed TEYkın e TEKsi tuu dı EERport, şii kud koot hör flayt tuu VOORso",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could' sonrasında 'have' unutulmuştur; doğrusu 'she could have caught' olmalıdır."
      },
      {
        "en": "If she would have taken a taxi to the airport, she could have caught her flight to Warsaw.",
        "pron": "if şii vud hev TEYkın e TEKsi tuu dı EERport, şii kud hev koot hör flayt tuu VOORso",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' kısmına 'would have' konmaz; 'If she had taken' kullanılmalıdır."
      },
      {
        "en": "If she had taken a taxi to the airport, she could have caught her flight to Warsaw.",
        "pron": "if şii hed TEYkın e TEKsi tuu dı EERport, şii kud hev koot hör flayt tuu VOORso",
        "tag": "Possibility (could have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If she took a taxi to the airport, she could catch her flight to Warsaw.",
        "pron": "if şii tuuk e TEKsi tuu dı EERport, şii kud keç hör flayt tuu VOORso",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Kaçırılan uçuş geçmişte kaldığı için Tip 2 ('took / could catch') yerine Tip 3 ('had taken / could have caught') gerekir."
      },
      {
        "en": "If she hadn't taken a taxi to the airport, she could have caught her flight to Warsaw.",
        "pron": "if şii HEdınt TEYkın e TEKsi tuu dı EERport, şii kud hev koot hör flayt tuu VOORso",
        "tag": "Anlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'hadn't taken' cümleyi 'taksiye binmeseydi yetişebilirdi' şeklinde mantıksız hale getirir."
      }
    ],
    "expTR": "Geçmişteki bir uçuşa yetişme imkanını anlatmak için 'If + had taken, could have caught' yapısı kullanılır.",
    "expEN": "Use 'If + had taken, could have caught' to express a past opportunity to catch a flight.",
    "expUA": "Для опису втраченої можливості встигнути на рейс у минулому використовуйте 'If + had taken, could have caught'."
  },
  {
    "level": "B2",
    "sentenceType": "REGRET",
    "category": "Pişmanlık / Kaçırılan Fırsat (Wh- Sorusu)",
    "tr": "Trendeki o kayıp cüzdanı sen bulsaydın ne yapardın?",
    "ua": "Що б ти зроби́в, якби́ знайшо́в той загу́блений гамане́ць у по́тязі?",
    "uaPron": "şço b tı zroBIV, yakBI znayŞOV toy zaHUblenıy hamaNETS u POtyazi",
    "correctIndex": 3,
    "options": [
      {
        "en": "What would you have done if you had find that lost wallet on the train?",
        "pron": "vat vud yuu hev dan if yuu hed faynd det lost VAlıt on dı treyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' sonrasında düzensiz fiil V1 ('find') değil V3 ('found') kullanılmalıdır."
      },
      {
        "en": "What would you have done if you would have found that lost wallet on the train?",
        "pron": "vat vud yuu hev dan if yuu vud hev faund det lost VAlıt on dı treyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' bloğuna asla 'would have' konmaz; doğrusu 'if you had found' olmalıdır."
      },
      {
        "en": "What would you do if you found that lost wallet on the train?",
        "pron": "vat vud yuu duu if yuu faund det lost VAlıt on dı treyn",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişte trende yaşanan belirli bir olaydan bahsedildiği için Tip 2 yerine Tip 3 sorusu kullanılmalıdır."
      },
      {
        "en": "What would you have done if you had found that lost wallet on the train?",
        "pron": "vat vud yuu hev dan if yuu hed faund det lost VAlıt on dı treyn",
        "tag": "Wh- Question (Tip 3)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "What wouldn't you have done if you had found that lost wallet on the train?",
        "pron": "vat VUDınt yuu hev dan if yuu hed faund det lost VAlıt on dı treyn",
        "tag": "Anlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'wouldn't you have done' soruyu 'ne yapmazdın' şekline çevirerek anlamı bozar."
      }
    ],
    "expTR": "Wh- sorularında ana cümle soru düzenine girer ('What would you have done') ve 'if' bloğunda V3 ('if you had found') kullanılır.",
    "expEN": "In Wh- questions, invert the main clause ('What would you have done') and use V3 in the if-clause ('if you had found').",
    "expUA": "У спеціальних питаннях інверсія відбувається в головній частині ('What would you have done'), а після 'if' стоїть V3 ('had found')."
  },
  {
    "level": "B2",
    "sentenceType": "COMPARE_2_3",
    "category": "Tip 2 vs. Tip 3 Zaman Ayrımı (Şu Anki Hayali Durum)",
    "tr": "Şu anda şehir merkezine daha yakın yaşasaydık her akşam bu sahil parkında yürüyüş yapardık.",
    "ua": "Якби́ ми за́раз жи́ли бли́жче до це́нтру мі́ста, ми б гуля́ли в цьо́му прибере́жному па́рку щове́чора.",
    "uaPron": "yakBI mı ZAraz JIlı BLIJçe do TSENtru MİSta, mı b huLYAlı v TSYOmu prıbeREJnomu PARku şçoVEçora",
    "correctIndex": 4,
    "options": [
      {
        "en": "If we had lived closer to the city center right now, we would have walked in this seaside park every evening.",
        "pron": "if vii hed livd KLOUzır tuu dı Sİti SENtır rayt nau, vii vud hev vookt in dis Sİİsayd park EVri İİVning",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'right now' (şu anda) şimdiki zamanı ifade ettiği için Tip 3 ('had lived / would have walked') değil Tip 2 ('lived / would walk') gerekir."
      },
      {
        "en": "If we would live closer to the city center right now, we would walk in this seaside park every evening.",
        "pron": "if vii vud liv KLOUzır tuu dı Sİti SENtır rayt nau, vii vud vook in dis Sİİsayd park EVri İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Koşul cümlesinde 'would' kullanılmaz; Tip 2 için 'If we lived' olmalıdır."
      },
      {
        "en": "If we live closer to the city center right now, we would walk in this seaside park every evening.",
        "pron": "if vii liv KLOUzır tuu dı Sİti SENtır rayt nau, vii vud vook in dis Sİİsayd park EVri İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hayali şimdiki durumlarda 'if' kısmında geniş zaman ('live') değil past biçim ('lived') kullanılır."
      },
      {
        "en": "If we didn't live closer to the city center right now, we would walk in this seaside park every evening.",
        "pron": "if vii Dİdınt liv KLOUzır tuu dı Sİti SENtır rayt nau, vii vud vook in dis Sİİsayd park EVri İİVning",
        "tag": "Anlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'didn't live' cümleyi 'daha yakın yaşamasaydık yürürdük' şeklinde ters anlama sokar."
      },
      {
        "en": "If we lived closer to the city center right now, we would walk in this seaside park every evening.",
        "pron": "if vii livd KLOUzır tuu dı Sİti SENtır rayt nau, vii vud vook in dis Sİİsayd park EVri İİVning",
        "tag": "Tip 2 (Şu An Hayali)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      }
    ],
    "expTR": "Cümlede 'right now' (şu anda) ifadesi olduğu için geçmişi değil bugünün hayalini anlatan Second Conditional ('If we lived ..., we would walk ...') kullanılır.",
    "expEN": "Because 'right now' refers to the present, use Second Conditional ('If we lived ..., we would walk ...') instead of Third Conditional.",
    "expUA": "Оскільки 'right now' вказує на теперішній час, вживається Second Conditional ('If we lived ..., we would walk ...')."
  },
  {
    "level": "B2",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmişteki İhtimal / İmkan (Wh- Sorusu — How could ... have V3?)",
    "tr": "Pasaportlarımızı otel kasasında unutsaydık o gün uluslararası uçuşa nasıl binebilirdik?",
    "ua": "Як би ми могли́ сі́сти на міжнаро́дний рейс того́ дня, якби́ забу́ли паспорти́ в сейфі́ готе́лю?",
    "uaPron": "yak bı mı mohLI SİStı na mijnarODnıy reys toHO dnya, yakBI zaBUlı pasporTI v SEYfi hoTElyu",
    "correctIndex": 1,
    "options": [
      {
        "en": "How could we boarded the international flight that day if we had forgotten our passports in the hotel safe?",
        "pron": "hau kud vii BOORdıd dı intırNEşınıl flayt det dey if vii hed forGOtın aur PASports in dı houTEL seyf",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could' sonrasında 'have' unutulmuştur; doğrusu 'How could we have boarded' şeklindedir."
      },
      {
        "en": "How could we have boarded the international flight that day if we had forgotten our passports in the hotel safe?",
        "pron": "hau kud vii hev BOORdıd dı intırNEşınıl flayt det dey if vii hed forGOtın aur PASports in dı houTEL seyf",
        "tag": "Possibility (Wh- Sorusu)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "How could we board the international flight that day if we forgot our passports in the hotel safe?",
        "pron": "hau kud vii boord dı intırNEşınıl flayt det dey if vii forGOT aur PASports in dı houTEL seyf",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'that day' (o gün) geçmiş bir zamanı gösterdiği için Tip 2 yerine Tip 3 ('How could we have boarded ... if we had forgotten') gerekir."
      },
      {
        "en": "How could we have boarded the international flight that day if we would have forgotten our passports in the hotel safe?",
        "pron": "hau kud vii hev BOORdıd dı intırNEşınıl flayt det dey if vii vud hev forGOtın aur PASports in dı houTEL seyf",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' bloğuna 'would have' konmaz; 'if we had forgotten' kullanılmalıdır."
      },
      {
        "en": "How could we have boarded the international flight that day if we hadn't forgotten our passports in the hotel safe?",
        "pron": "hau kud vii hev BOORdıd dı intırNEşınıl flayt det dey if vii HEdınt forGOtın aur PASports in dı houTEL seyf",
        "tag": "Anlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'hadn't forgotten' cümleyi 'pasaportları unutmasaydık nasıl binebilirdik' diyerek anlamsız hale getirir."
      }
    ],
    "expTR": "Geçmişteki bir imkansızlığı sorarken 'How + could + özne + have + V3 + if + özne + had + V3?' kalıbı kullanılır.",
    "expEN": "Ask about past possibility/impossibility using 'How + could + subject + have + V3 + if + subject + had + V3?'.",
    "expUA": "Щоб запитати про можливість у минулому, використовуйте 'How + could + підмет + have + V3 + if + підмет + had + V3?'."
  },
  {
    "level": "B2",
    "sentenceType": "REGRET",
    "category": "Pişmanlık / Kaçırılan Fırsat (Wh- Sorusu — Why wouldn't ... have V3?)",
    "tr": "Yolculuktan önce ona mesaj atsaydın Lizbon'daki o ünlü deniz ürünleri restoranına neden gitmezdi?",
    "ua": "Чому́ б вона́ не пішла́ в той відо́мий рестора́н морепроду́ктів у Лісабо́ні, якби́ ти написа́в їй пе́ред пої́здкою?",
    "uaPron": "çoMU b voNA ne piŞLA v toy viDOmıy restoRAN moreproDUKtiv u lisaBOni, yakBI tı napıSAV yiy PEred poYİZDkoyu",
    "correctIndex": 0,
    "options": [
      {
        "en": "Why wouldn't she have gone to that famous seafood restaurant in Lisbon if you had texted her before the trip?",
        "pron": "vay VUDınt şii hev gon tuu det FEYmıs Sİİfuud REStırant in LİZbın if yuu hed TEKStıd hör biFOR dı trip",
        "tag": "Wh- Question (Tip 3)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "Why wouldn't she have went to that famous seafood restaurant in Lisbon if you had texted her before the trip?",
        "pron": "vay VUDınt şii hev vent tuu det FEYmıs Sİİfuud REStırant in LİZbın if yuu hed TEKStıd hör biFOR dı trip",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'go - went - gone' fiilinin 3. hâli 'went' değil 'gone' olmalıdır ('wouldn't have gone')."
      },
      {
        "en": "Why wouldn't she have gone to that famous seafood restaurant in Lisbon if you would have texted her before the trip?",
        "pron": "vay VUDınt şii hev gon tuu det FEYmıs Sİİfuud REStırant in LİZbın if yuu vud hev TEKStıd hör biFOR dı trip",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' bloğuna 'would have' konmaz; doğrusu 'if you had texted' şeklindedir."
      },
      {
        "en": "Why wouldn't she go to that famous seafood restaurant in Lisbon if you texted her before the trip?",
        "pron": "vay VUDınt şii gou tuu det FEYmıs Sİİfuud REStırant in LİZbın if yuu TEKStıd hör biFOR dı trip",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Yolculuk geçmişte tamamlandığı için Tip 2 ('wouldn't go / texted') yerine Tip 3 kullanılmalıdır."
      },
      {
        "en": "Why wouldn't she have gone to that famous seafood restaurant in Lisbon if you hadn't texted her before the trip?",
        "pron": "vay VUDınt şii hev gon tuu det FEYmıs Sİİfuud REStırant in LİZbın if yuu HEdınt TEKStıd hör biFOR dı trip",
        "tag": "Anlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'hadn't texted' ifadesi 'mesaj atmasaydın' diyerek koşulun anlamını tersine çevirmiştir."
      }
    ],
    "expTR": "Olumsuz Wh- sorularında 'Why + wouldn't + özne + have + V3 (gone) + if + özne + had + V3?' yapısı kullanılır.",
    "expEN": "In negative Wh- questions, use 'Why + wouldn't + subject + have + V3 (gone) + if + subject + had + V3?'.",
    "expUA": "У заперечних спеціальних питаннях вживається 'Why + wouldn't + підмет + have + V3 (gone) + if + підмет + had + V3?'."
  },
  {
    "level": "B2",
    "sentenceType": "COMPARE_2_3",
    "category": "Tip 2 vs. Tip 3 Zaman Ayrımı (Wh- Sorusu — Where would ... have V3?)",
    "tr": "Geçen yaz feribot grevi olmasaydı arkadaşlarınız tatil için nereye giderdi?",
    "ua": "Куди́ б пої́хали ва́ші дру́зі на відпочи́нок мину́лого лі́та, якби́ не бу́ло стра́йку поромі́в?",
    "uaPron": "kuDI b poYİhalı VAşi DRUzi na vidpoÇInok mıNUloнo Lİta, yakBI ne buLO STRAYku poroMİV",
    "correctIndex": 2,
    "options": [
      {
        "en": "Where would your friends go for their holiday last summer if there wasn't a ferry strike?",
        "pron": "veer vud yor frendz gou for deır HOlıdey last SAmır if deer VOzınt e FEri strayk",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'last summer' (geçen yaz) geçmiş zaman belirttiği için Tip 2 ('would ... go / wasn't') yerine Tip 3 ('would ... have gone / hadn't been') kullanılmalıdır."
      },
      {
        "en": "Where would your friends have gone for their holiday last summer if there wouldn't have been a ferry strike?",
        "pron": "veer vud yor frendz hev gon for deır HOlıdey last SAmır if deer VUDınt hev biin e FEri strayk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' bloğuna 'wouldn't have' konmaz; doğrusu 'if there hadn't been' şeklindedir."
      },
      {
        "en": "Where would your friends have gone for their holiday last summer if there hadn't been a ferry strike?",
        "pron": "veer vud yor frendz hev gon for deır HOlıdey last SAmır if deer HEdınt biin e FEri strayk",
        "tag": "Tip 3 Sorusu (Geçmiş)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "Where would your friends have went for their holiday last summer if there hadn't been a ferry strike?",
        "pron": "veer vud yor frendz hev vent for deır HOlıdey last SAmır if deer HEdınt biin e FEri strayk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'go' fiilinin 3. hâli 'went' değil 'gone' olmalıdır ('have gone')."
      },
      {
        "en": "Where would your friends have gone for their holiday last summer if there had been a ferry strike?",
        "pron": "veer vud yor frendz hev gon for deır HOlıdey last SAmır if deer hed biin e FEri strayk",
        "tag": "Anlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'had been' cümleyi 'grev olsaydı nereye giderlerdi' şeklinde ters anlama çevirmiştir."
      }
    ],
    "expTR": "'Last summer' geçmişe ait olduğundan 'Where + would + özne + have + V3 (gone) + if there hadn't been...?' yapısı kullanılır.",
    "expEN": "Because 'last summer' is in the past, use 'Where + would + subject + have + V3 (gone) + if there hadn't been...?'.",
    "expUA": "Оскільки 'last summer' стосується минулого, використовуйте 'Where + would + підмет + have + V3 (gone) + if there hadn't been...?'."
  },
  // ========================================================================
  // B1 SEVİYESİ SORULAR — PAKET 1 (SORULAR: 01 - 05 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B1",
    "sentenceType": "REGRET",
    "category": "Pişmanlık / Kaçırılan Fırsat (If + had V3, wouldn't have V3)",
    "tr": "İş arkadaşım toplantı programını daha erken kontrol etmiş olsaydı, sabah trenini kaçırmazdı.",
    "ua": "Якби́ мій коле́га переві́рив ро́зклад зу́стрічей рані́ше, він би не запізни́вся на ра́нковий по́їзд.",
    "uaPron": "yakBI miy koLEha pereVİrıv ROZklad ZUStrіçey raNİşe, vin bı ne zapizNIVsya na RANkovıy POyizd",
    "correctIndex": 3,
    "options": [
      {
        "en": "If my colleague would have checked the meeting schedule earlier, he wouldn't have missed the morning train.",
        "pron": "if may KAliig vud hev çekt dı Mİİting SKEcuul ÖÖRliır, hii VUDınt hev mist dı MOORning treyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğine 'would have' gelmez; 'had checked' kullanılmalıdır."
      },
      {
        "en": "If my colleague checked the meeting schedule earlier, he wouldn't miss the morning train.",
        "pron": "if may KAliig çekt dı Mİİting SKEcuul ÖÖRliır, hii VUDınt mis dı MOORning treyn",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Olay geçmişte yaşanıp bittiği için Tip 2 ('checked / wouldn't miss') değil Tip 3 ('had checked / wouldn't have missed') gerekir."
      },
      {
        "en": "If my colleague had checked the meeting schedule earlier, he wouldn't missed the morning train.",
        "pron": "if may KAliig hed çekt dı Mİİting SKEcuul ÖÖRliır, hii VUDınt mist dı MOORning treyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'wouldn't' sonrasında 'have' yardımcı fiili atlanamaz ('wouldn't have missed')."
      },
      {
        "en": "If my colleague had checked the meeting schedule earlier, he wouldn't have missed the morning train.",
        "pron": "if may KAliig hed çekt dı Mİİting SKEcuul ÖÖRliır, hii VUDınt hev mist dı MOORning treyn",
        "tag": "Third Conditional (Regret)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "If my colleague had checked the meeting schedule earlier, he wouldn't had missed the morning train.",
        "pron": "if may KAliig hed çekt dı Mİİting SKEcuul ÖÖRliır, hii VUDınt hed mist dı MOORning treyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'wouldn't' yardımcı fiilinden sonra daima yalın 'have' gelir ('wouldn't have missed')."
      }
    ],
    "expTR": "Geçmişte kaçırılan bir fırsatı ve pişmanlığı anlatırken 'if' cümleciğinde 'had + V3' ('had checked'), ana cümlede ise 'wouldn't have + V3' ('wouldn't have missed') kullanılır.",
    "expEN": "To express past regret and a missed chance, use 'had + V3' ('had checked') in the 'if' clause and 'wouldn't have + V3' ('wouldn't have missed') in the main clause.",
    "expUA": "Щоб виразити жаль про втрачену можливість у минулому, вживайте 'had + V3' ('had checked') у частині з 'if' та 'wouldn't have + V3' ('wouldn't have missed') у головній частині."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş İhtimal ve Yetenek (could have + V3)",
    "tr": "Yolcular yoğun trafiği fark etmiş olsalardı, havaalanına zamanında ulaşabilirlerdi.",
    "ua": "Якби́ пасажи́ри помі́тили си́льний тра́фік, вони́ моглѝ б діста́тися до аеропо́рту вча́сно.",
    "uaPron": "yakBI pasaJIrı poMİtılı SILnıy TRAfik, voNI mohLI b disTAtısya do aeroPORtu VÇASno",
    "correctIndex": 0,
    "options": [
      {
        "en": "If the passengers had noticed the heavy traffic, they could have reached the airport on time.",
        "pron": "if dı PEsıncırz hed NOUtıst dı HEvi TREfik, dey kud hev riiçt di EERport on taym",
        "tag": "Past Possibility (could have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If the passengers had noticed the heavy traffic, they could reach the airport on time.",
        "pron": "if dı PEsıncırz hed NOUtıst dı HEvi TREfik, dey kud riiç di EERport on taym",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki bir imkanı anlatırken 'could + V1' ('could reach') yerine 'could have + V3' ('could have reached') kullanılmalıdır."
      },
      {
        "en": "If the passengers would have noticed the heavy traffic, they could have reached the airport on time.",
        "pron": "if dı PEsıncırz vud hev NOUtıst dı HEvi TREfik, dey kud hev riiçt di EERport on taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğinde 'would have' kullanılmaz ('had noticed')."
      },
      {
        "en": "If the passengers had noticed the heavy traffic, they could had reached the airport on time.",
        "pron": "if dı PEsıncırz hed NOUtıst dı HEvi TREfik, dey kud hed riiçt di EERport on taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could had' Çekim Hatası: 'could' yardımcı fiilinden sonra 'had' değil yalın 'have' gelir ('could have reached')."
      },
      {
        "en": "If the passengers noticed the heavy traffic, they could have reached the airport on time.",
        "pron": "if dı PEsıncırz NOUtıst dı HEvi TREfik, dey kud hev riiçt di EERport on taym",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş koşul cümlesinde tek başına V2 ('noticed') yetmez; Past Perfect ('had noticed') kullanılmalıdır."
      }
    ],
    "expTR": "Geçmişte gerçekleşmesi mümkün olan ancak gerçekleşmeyen bir imkanı ifade etmek için 'could have + V3' ('could have reached') yapısı kullanılır.",
    "expEN": "Use 'could have + V3' ('could have reached') to describe an ability or possibility in the past that did not happen.",
    "expUA": "Щоб описати можливість у минулому, яка не реалізувалася, використовуйте 'could have + V3' ('could have reached')."
  },
  {
    "level": "B1",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Şu Anki Hayali Durum - Tip 2)",
    "tr": "Şu anda cüzdanımda yeterli param olsaydı, bu yeni dizüstü bilgisayarı satın alabilirdim.",
    "ua": "Якби́ за́раз у моє́му гаманці́ було́ доста́тньо гро́шей, я б міг купи́ти цей нови́й ноутбу́к.",
    "uaPron": "yakBI ZAraz u moYEmu hamanTSİ buLO dosTATnyo HROşey, ya b mih kuPItı tsey noVIY noutBUK",
    "correctIndex": 4,
    "options": [
      {
        "en": "If I had had enough money in my wallet right now, I could have bought this new laptop.",
        "pron": "if ay hed hed iNAF MAni in may VAlıt rayt nau, ay kud hev boot dis nyuu LEptap",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: Cümle 'şu anda' ('right now') gerçekleşmeyen bir durumu anlattığı için Tip 3 değil Tip 2 ('had / could buy') kullanılır."
      },
      {
        "en": "If I have enough money in my wallet right now, I could buy this new laptop.",
        "pron": "if ay hev iNAF MAni in may VAlıt rayt nau, ay kud bay dis nyuu LEptap",
        "tag": "Zaman Uyumu Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Şu anki hayali durumlarda (Second Conditional) 'if' cümleciği Geniş Zaman ('have') değil Past Simple ('had') ile kurulur."
      },
      {
        "en": "If I would have enough money in my wallet right now, I could buy this new laptop.",
        "pron": "if ay vud hev iNAF MAni in may VAlıt rayt nau, ay kud bay dis nyuu LEptap",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would' getirilmez ('had')."
      },
      {
        "en": "If I had enough money in my wallet right now, I could bought this new laptop.",
        "pron": "if ay hed iNAF MAni in may VAlıt rayt nau, ay kud boot dis nyuu LEptap",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'could' yardımcı fiilinden sonra fiil geçmiş zaman ('bought') değil yalın halde ('buy') kullanılmalıdır."
      },
      {
        "en": "If I had enough money in my wallet right now, I could buy this new laptop.",
        "pron": "if ay hed iNAF MAni in may VAlıt rayt nau, ay kud bay dis nyuu LEptap",
        "tag": "Second Conditional (Tip 2)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişteki pişmanlıkların aksine, 'şu anda' ('right now') geçerli olmayan hayali bir durumu anlatırken Second Conditional ('If + V2, could + V1') kullanılır.",
    "expEN": "Unlike past regrets, an unreal situation happening 'right now' requires the Second Conditional ('If + V2, could + V1').",
    "expUA": "На відміну від жалю про минуле, для нереальної ситуації в теперішньому часі ('right now') вживається Second Conditional ('If + V2, could + V1')."
  },
  {
    "level": "B1",
    "sentenceType": "REGRET",
    "category": "Olumsuz Koşul ve Sonuç (If + hadn't V3, would have V3)",
    "tr": "Takım arkadaşım yağmurdan önce şemsiyesini getirmemiş olsaydı, antrenmanı iptal ederdik.",
    "ua": "Якби́ мій това́риш по кома́нді не прині́с парасо́льку пе́ред доще́м, ми б скасува́ли тренува́ння.",
    "uaPron": "yakBI miy toVArış po koMANdi ne prıNİS paraSOLku PEred doşÇEM, mı b skasuVAlı trenuVANnya",
    "correctIndex": 1,
    "options": [
      {
        "en": "If my teammate didn't bring his umbrella before the rain, we would cancel the training.",
        "pron": "if may TİİMmeyt DİDınt bring hiz amBREla biFOOR dı reyn, vii vud KENsıl dı TREYning",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişte yaşanmış olumsuz bir koşul için 'didn't bring / would cancel' yerine 'hadn't brought / would have canceled' gerekir."
      },
      {
        "en": "If my teammate hadn't brought his umbrella before the rain, we would have canceled the training.",
        "pron": "if may TİİMmeyt HEDınt broot hiz amBREla biFOOR dı reyn, vii vud hev KENsıld dı TREYning",
        "tag": "Third Conditional (Regret)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "If my teammate wouldn't have brought his umbrella before the rain, we would have canceled the training.",
        "pron": "if may TİİMmeyt VUDınt hev broot hiz amBREla biFOOR dı reyn, vii vud hev KENsıld dı TREYning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Olumsuz koşulda 'if' cümleciğinde 'wouldn't have' değil 'hadn't brought' kullanılır."
      },
      {
        "en": "If my teammate hadn't bring his umbrella before the rain, we would have canceled the training.",
        "pron": "if may TİİMmeyt HEDınt bring hiz amBREla biFOOR dı reyn, vii vud hev KENsıld dı TREYning",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Fiilin 3. Hali (V3) Yerine Yalın Fiil Kullanımı: 'hadn't' sonrasında 'bring' değil V3 biçimi olan 'brought' kullanılmalıdır."
      },
      {
        "en": "If my teammate hadn't brought his umbrella before the rain, we would canceled the training.",
        "pron": "if may TİİMmeyt HEDınt broot hiz amBREla biFOOR dı reyn, vii vud KENsıld dı TREYning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'would' ile V3 ('canceled') arasında 'have' yardımcı fiili bulunmalıdır."
      }
    ],
    "expTR": "Geçmişte gerçekleşmemiş olumsuz bir koşulu ifade etmek için 'if' cümleciğinde 'hadn't + V3' ('hadn't brought'), ana cümlede ise 'would have + V3' ('would have canceled') kullanılır.",
    "expEN": "For a negative unreal condition in the past, use 'hadn't + V3' ('hadn't brought') in the 'if' clause and 'would have + V3' ('would have canceled') in the main clause.",
    "expUA": "Для заперечної нереальної умови в минулому вживайте 'hadn't + V3' ('hadn't brought') у частині з 'if' та 'would have + V3' ('would have canceled') у головній частині."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş Zayıf Olasılık (might have + V3)",
    "tr": "Müdürümüz rapordaki hatayı bize açıklamış olsaydı, projeyi dün bitirmiş olabilirdik.",
    "ua": "Якби́ наш ме́неджер поясни́в нам по́милку у зві́ті, ми б, можли́во, заве́ршили проє́кт учо́ра.",
    "uaPron": "yakBI naş MEnecer poyasNIV nam POmılku u ZVİti, mı b, mojLIvo, zaVERşılı proYEKT uÇOra",
    "correctIndex": 2,
    "options": [
      {
        "en": "If our manager had explained the mistake in the report to us, we might finished the project yesterday.",
        "pron": "if aur MEnıcır hed iksPLEYND dı mısTEYK in dı riPORT tuu as, vii mayt Fİnişt dı PRAcekt YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'might' sonrasında 'have' kelimesi atlanamaz ('might have finished')."
      },
      {
        "en": "If our manager would have explained the mistake in the report to us, we might have finished the project yesterday.",
        "pron": "if aur MEnıcır vud hev iksPLEYND dı mısTEYK in dı riPORT tuu as, vii mayt hev Fİnişt dı PRAcekt YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would have' getirilmez ('had explained')."
      },
      {
        "en": "If our manager had explained the mistake in the report to us, we might have finished the project yesterday.",
        "pron": "if aur MEnıcır hed iksPLEYND dı mısTEYK in dı riPORT tuu as, vii mayt hev Fİnişt dı PRAcekt YEStırdey",
        "tag": "Past Possibility (might have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If our manager explained the mistake in the report to us, we might finish the project yesterday.",
        "pron": "if aur MEnıcır iksPLEYND dı mısTEYK in dı riPORT tuu as, vii mayt Fİniş dı PRAcekt YEStırdey",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: 'yesterday' geçmiş zamanı gösterdiği için 'had explained / might have finished' yapısı gerekir."
      },
      {
        "en": "If our manager had explained the mistake in the report to us, we might had finished the project yesterday.",
        "pron": "if aur MEnıcır hed iksPLEYND dı mısTEYK in dı riPORT tuu as, vii mayt hed Fİnişt dı PRAcekt YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'might had' Çekim Hatası: 'might' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılmalıdır ('might have finished')."
      }
    ],
    "expTR": "Geçmişteki bir koşul gerçekleşseydi ortaya çıkabilecek zayıf olasılığı anlatmak için ana cümlede 'might have + V3' ('might have finished') kullanılır.",
    "expEN": "Use 'might have + V3' ('might have finished') in the main clause to express a possible past outcome that did not occur.",
    "expUA": "Для вираження можливої події в минулому, яка так і не відбулася, у головному реченні вживається 'might have + V3' ('might have finished')."
  },
  // ========================================================================
  // B1 SEVİYESİ SORULAR — PAKET 2 (SORULAR: 06 - 10 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B1",
    "sentenceType": "REGRET",
    "category": "Pişmanlık / Kaçırılan Fırsat (If + had V3, would have V3)",
    "tr": "Tamirci dün bisikletimi onarmış olsaydı, şehir merkezine bisikletle giderdim.",
    "ua": "Якби́ меха́нік відремонтува́в мій велосипе́д учо́ра, я б пої́хав ним у центр мі́ста.",
    "uaPron": "yakBI meHAnik vidremontuVAV miy velosıPED uÇOra, ya b poYİhav nım u tsentr MİSta",
    "correctIndex": 2,
    "options": [
      {
        "en": "If the mechanic would have repaired my bicycle yesterday, I would have ridden downtown.",
        "pron": "if dı mıKEnik vud hev riPEERD may BAYsıkıl YEStırdey, ay vud hev Rİdın daunTAUN",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had repaired' gelmelidir."
      },
      {
        "en": "If the mechanic had repaired my bicycle yesterday, I would have rode downtown.",
        "pron": "if dı mıKEnik hed riPEERD may BAYsıkıl YEStırdey, ay vud hev roud daunTAUN",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Fiilin 3. Hali (V3) Yerine V2 Kullanımı: 'ride' fiilinin 3. hali 'rode' değil 'ridden' biçimindedir."
      },
      {
        "en": "If the mechanic had repaired my bicycle yesterday, I would have ridden downtown.",
        "pron": "if dı mıKEnik hed riPEERD may BAYsıkıl YEStırdey, ay vud hev Rİdın daunTAUN",
        "tag": "Third Conditional (Regret)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "If the mechanic repaired my bicycle yesterday, I would ride downtown.",
        "pron": "if dı mıKEnik riPEERD may BAYsıkıl YEStırdey, ay vud rayd daunTAUN",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: 'yesterday' geçmiş zamanı gösterdiği için 'had repaired / would have ridden' yapısı gerekir."
      },
      {
        "en": "If the mechanic had repaired my bicycle yesterday, I would ridden downtown.",
        "pron": "if dı mıKEnik hed riPEERD may BAYsıkıl YEStırdey, ay vud Rİdın daunTAUN",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'would' ile V3 ('ridden') arasında 'have' yardımcı fiili atlanamaz."
      }
    ],
    "expTR": "Geçmişte gerçekleşmemiş bir koşul ve sonucunu anlatırken 'if' cümleciğinde 'had + V3' ('had repaired'), ana cümlede ise 'would have + V3' ('would have ridden') kullanılır.",
    "expEN": "Use 'had + V3' ('had repaired') in the 'if' clause and 'would have + V3' ('would have ridden') in the main clause for an unreal past condition and result.",
    "expUA": "Для нереальної умови та її результату в минулому вживайте 'had + V3' ('had repaired') у частині з 'if' та 'would have + V3' ('would have ridden') у головній частині."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş Zayıf Olasılık (If + hadn't V3, might have V3)",
    "tr": "Partnerim antrenörün tavsiyesini unutmamış olsaydı, oyunu kazanmış olabilirdi.",
    "ua": "Якби́ моя́ партне́рка не забу́ла пора́ду тре́нера, вона́ б, можли́во, ви́грала гру.",
    "uaPron": "yakBI moYA partNERka ne zaBUla poRAdu TREnera, voNA b, mojLIvo, VIhrala hru",
    "correctIndex": 4,
    "options": [
      {
        "en": "If my partner hadn't forgot the coach's advice, she might have won the game.",
        "pron": "if may PARTnır HEDınt fərGAT dı KOUçız edVAYS, şii mayt hev van dı geym",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Fiilin 3. Hali (V3) Yerine V2 Kullanımı: 'hadn't' sonrasında 'forget' fiilinin 2. hali ('forgot') değil 3. hali ('forgotten') kullanılır."
      },
      {
        "en": "If my partner didn't forget the coach's advice, she might win the game.",
        "pron": "if may PARTnır DİDınt fərGET dı KOUçız edVAYS, şii mayt vin dı geym",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişteki bir maçın sonucunu anlatmak için 'hadn't forgotten / might have won' yapısı gereklidir."
      },
      {
        "en": "If my partner wouldn't have forgotten the coach's advice, she might have won the game.",
        "pron": "if may PARTnır VUDınt hev fərGATın dı KOUçız edVAYS, şii mayt hev van dı geym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Olumsuz koşulda 'if' cümleciğinde 'wouldn't have' değil 'hadn't forgotten' kullanılır."
      },
      {
        "en": "If my partner hadn't forgotten the coach's advice, she might had won the game.",
        "pron": "if may PARTnır HEDınt fərGATın dı KOUçız edVAYS, şii mayt hed van dı geym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'might had' Çekim Hatası: 'might' yardımcı fiilinden sonra 'had' değil yalın 'have' gelmelidir ('might have won')."
      },
      {
        "en": "If my partner hadn't forgotten the coach's advice, she might have won the game.",
        "pron": "if may PARTnır HEDınt fərGATın dı KOUçız edVAYS, şii mayt hev van dı geym",
        "tag": "Past Possibility (might have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişteki olumsuz bir koşula bağlı zayıf olasılığı anlatmak için 'hadn't + V3' ('hadn't forgotten') ve 'might have + V3' ('might have won') kullanılır.",
    "expEN": "Use 'hadn't + V3' ('hadn't forgotten') and 'might have + V3' ('might have won') to express a past possibility linked to a negative condition.",
    "expUA": "Для вираження можливості в минулому, пов'язаної із заперечною умовою, вживайте 'hadn't + V3' ('hadn't forgotten') та 'might have + V3' ('might have won')."
  },
  {
    "level": "B1",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Şu Anki Hayali Durum - Tip 2)",
    "tr": "Gençler sonucu bugün bilselerdi, enerjilerini boşa harcamazlardı.",
    "ua": "Якби́ мо́лодь зна́ла результа́т сього́дні, вона́ б не витрача́ла свою́ ене́ргію даре́мно.",
    "uaPron": "yakBI MOlod ZNAla rezulTAT syoHODni, voNA b ne vıtraÇAla svoYU eNERhiyu daREMno",
    "correctIndex": 1,
    "options": [
      {
        "en": "If young people had known the result today, they wouldn't have wasted their energy.",
        "pron": "if yang Pİİpıl hed noun dı riZALT tıDEY, dey VUDınt hev VEYStıd deer E反思ci",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: Cümle geçmişi değil 'bugün' ('today') geçerli olan hayali durumu anlattığı için Tip 3 değil Tip 2 ('knew / wouldn't waste') kullanılır."
      },
      {
        "en": "If young people knew the result today, they wouldn't waste their energy.",
        "pron": "if yang Pİİpıl nyuu dı riZALT tıDEY, dey VUDınt veyst deer Enırci",
        "tag": "Second Conditional (Tip 2)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If young people know the result today, they wouldn't waste their energy.",
        "pron": "if yang Pİİpıl nou dı riZALT tıDEY, dey VUDınt veyst deer Enırci",
        "tag": "Zaman Uyumu Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Şu anki hayali durumlarda (Second Conditional) 'if' cümleciği Geniş Zaman ('know') değil Past Simple ('knew') ile kurulur."
      },
      {
        "en": "If young people would know the result today, they wouldn't waste their energy.",
        "pron": "if yang Pİİpıl vud nou dı riZALT tıDEY, dey VUDınt veyst deer Enırci",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would' getirilmez ('knew')."
      },
      {
        "en": "If young people knew the result today, they wouldn't wasted their energy.",
        "pron": "if yang Pİİpıl nyuu dı riZALT tıDEY, dey VUDınt VEYStıd deer Enırci",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'wouldn't' yardımcı fiilinden sonra fiil geçmiş zaman ('wasted') değil yalın halde ('waste') kullanılır."
      }
    ],
    "expTR": "Bugüne ('today') ait hayali durumları geçmişteki pişmanlıklardan ayırmak için Second Conditional ('If + V2, wouldn't + V1') kullanılır.",
    "expEN": "To distinguish unreal situations happening 'today' from past regrets, use the Second Conditional ('If + V2, wouldn't + V1').",
    "expUA": "Щоб відрізнити нереальні ситуації сьогодення ('today') від жалю про минуле, вживайте Second Conditional ('If + V2, wouldn't + V1')."
  },
  {
    "level": "B1",
    "sentenceType": "REGRET",
    "category": "Third Conditional (Wh- Soru - What would + S + have + V3)",
    "tr": "Gönüllü parkta anahtarları kaybetmiş olsaydı ne yapmış olurdu?",
    "ua": "Що б зроби́ла волонте́рка, якби́ загуби́ла ключі́ в па́рку?",
    "uaPron": "şço b zroBIla volonTERka, yakBI zahuBIla klyuÇİ v PARku",
    "correctIndex": 3,
    "options": [
      {
        "en": "What the volunteer would have done if she had lost the keys in the park?",
        "pron": "vat dı valınTİİR vud hev dan if şii hed lost dı kiiz in dı park",
        "tag": "Soru Dizilimi Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'would' yardımcı fiili 'the volunteer' öznesinden önce gelmelidir ('What would the volunteer have done')."
      },
      {
        "en": "What would the volunteer done if she had lost the keys in the park?",
        "pron": "vat vud dı valınTİİR dan if şii hed lost dı kiiz in dı park",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Soru yapısında 'What would + özne' sonrasında 'have' atlanamaz ('have done')."
      },
      {
        "en": "What would the volunteer have did if she had lost the keys in the park?",
        "pron": "vat vud dı valınTİİR hev did if şii hed lost dı kiiz in dı park",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Fiilin 3. Hali (V3) Yerine V2 Kullanımı: 'do' fiilinin 3. hali 'did' değil 'done' biçimindedir."
      },
      {
        "en": "What would the volunteer have done if she had lost the keys in the park?",
        "pron": "vat vud dı valınTİİR hev dan if şii hed lost dı kiiz in dı park",
        "tag": "Third Conditional (Wh-)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "What would the volunteer have done if she would have lost the keys in the park?",
        "pron": "vat vud dı valınTİİR hev dan if şii vud hev lost dı kiiz in dı park",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Soru cümlesinde de 'if' yan cümleciği 'had lost' ile kurulmalıdır."
      }
    ],
    "expTR": "Geçmişe yönelik hayali Wh- sorularında 'What + would + Özne + have + V3 + if + Özne + had + V3?' sırası takip edilir.",
    "expEN": "In past unreal Wh- questions, follow the order 'What + would + Subject + have + V3 + if + Subject + had + V3?'.",
    "expUA": "У спеціальних питаннях про нереальне минуле дотримуйтеся порядку слів 'What + would + Підмет + have + V3 + if + Підмет + had + V3?'."
  },
  {
    "level": "B1",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Geçmişteki Hayali Sonuç - Tip 3)",
    "tr": "Müşteri dün kasiyere fişi vermiş olsaydı, parasını almış olurdu.",
    "ua": "Якби́ кліє́нтка дала́ чек каси́ру вчо́ра, вона́ б отри́мала свої́ гро́ші.",
    "uaPron": "yakBI kliYENTka daLA çek kaSIru VÇOra, voNA b otRImala svoYİ HROşi",
    "correctIndex": 0,
    "options": [
      {
        "en": "If the customer had given the receipt to the cashier yesterday, she would have received her money.",
        "pron": "if dı KAStımır hed Gİvın dı riSİİT tuu dı keŞİİR YEStırdey, şii vud hev riSİİVD hör MAni",
        "tag": "Third Conditional (Tip 3)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If the customer gave the receipt to the cashier yesterday, she would receive her money.",
        "pron": "if dı KAStımır geyv dı riSİİT tuu dı keŞİİR YEStırdey, şii vud riSİİV hör MAni",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: 'yesterday' geçmişte tamamlanmış bir olayı belirttiği için Tip 2 ('gave / would receive') değil Tip 3 ('had given / would have received') gerekir."
      },
      {
        "en": "If the customer had gave the receipt to the cashier yesterday, she would have received her money.",
        "pron": "if dı KAStımır hed geyv dı riSİİT tuu dı keŞİİR YEStırdey, şii vud hev riSİİVD hör MAni",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Fiilin 3. Hali (V3) Yerine V2 Kullanımı: 'give' fiilinin 3. hali 'gave' değil 'given' biçimindedir."
      },
      {
        "en": "If the customer would have given the receipt to the cashier yesterday, she would have received her money.",
        "pron": "if dı KAStımır vud hev Gİvın dı riSİİT tuu dı keŞİİR YEStırdey, şii vud hev riSİİVD hör MAni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would have' gelmez ('had given')."
      },
      {
        "en": "If the customer had given the receipt to the cashier yesterday, she would had received her money.",
        "pron": "if dı KAStımır hed Gİvın dı riSİİT tuu dı keŞİİR YEStırdey, şii vud hed riSİİVD hör MAni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'would' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılmalıdır ('would have received')."
      }
    ],
    "expTR": "Olay dün ('yesterday') yaşanıp bittiği için şimdiki hayali durum (Tip 2) yerine geçmiş hayali koşul olan Third Conditional ('had given / would have received') kullanılır.",
    "expEN": "Because the event happened 'yesterday', use the Third Conditional ('had given / would have received') rather than the Second Conditional.",
    "expUA": "Оскільки подія відбулася вчора ('yesterday'), замість Second Conditional вживайте Third Conditional ('had given / would have received')."
  },
  // ========================================================================
  // B1 SEVİYESİ SORULAR — PAKET 3 (SORULAR: 11 - 15 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş İhtimal ve Yetenek (If + had V3, could have V3)",
    "tr": "İş arkadaşım bir el feneri ödünç almış olsaydı, akşam otobüsüne yetişebilirdi.",
    "ua": "Якби́ моя́ коле́га пози́чила ліхта́рик, вона́ б могла́ всти́гнути на вечі́рній авто́бус.",
    "uaPron": "yakBI moYA koLEha poZIçıla lihTArık, voNA b mohLA VSTIHnutı na veÇİRniy avTObus",
    "correctIndex": 1,
    "options": [
      {
        "en": "If my coworker would have borrowed a flashlight, she could have caught the evening bus.",
        "pron": "if may KOUvörkır vud hev BAroud ı FLEŞlayt, şii kud hev koot di İİVning bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had borrowed' gelmelidir."
      },
      {
        "en": "If my coworker had borrowed a flashlight, she could have caught the evening bus.",
        "pron": "if may KOUvörkır hed BAroud ı FLEŞlayt, şii kud hev koot di İİVning bas",
        "tag": "Past Possibility (could have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If my coworker had borrowed a flashlight, she could caught the evening bus.",
        "pron": "if may KOUvörkır hed BAroud ı FLEŞlayt, şii kud koot di İİVning bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'could' ile V3 ('caught') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If my coworker had borrowed a flashlight, she could have catched the evening bus.",
        "pron": "if may KOUvörkır hed BAroud ı FLEŞlayt, şii kud hev keçt di İİVning bas",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Düzensiz Fiil Çekim Hatası: 'catch' fiilinin 3. hali 'catched' değil 'caught' biçimindedir."
      },
      {
        "en": "If my coworker borrowed a flashlight, she could catch the evening bus.",
        "pron": "if may KOUvörkır BAroud ı FLEŞlayt, şii kud keç di İİVning bas",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişte kaçırılmış bir imkanı anlatmak için 'had borrowed / could have caught' gerekir."
      }
    ],
    "expTR": "Geçmişte gerçekleşmesi mümkün olan ancak gerçekleşmeyen bir imkanı anlatırken 'had + V3' ('had borrowed') ve 'could have + V3' ('could have caught') kullanılır.",
    "expEN": "Use 'had + V3' ('had borrowed') and 'could have + V3' ('could have caught') to express an unreal past ability or possibility.",
    "expUA": "Для вираження нереалізованої можливості в минулому вживайте 'had + V3' ('had borrowed') та 'could have + V3' ('could have caught')."
  },
  {
    "level": "B1",
    "sentenceType": "REGRET",
    "category": "Olumsuz Koşul ve Sonuç (If + hadn't V3, wouldn't have V3)",
    "tr": "Polis memuru köprüden geçmeye karar vermemiş olsaydı, kazayı görmezdi.",
    "ua": "Якби́ офіце́р полі́ції не вирі́шив переї́хати міст, він би не поба́чив ава́рію.",
    "uaPron": "yakBI ofiTSER poLİtsiyi ne VIrişıv pereYİhatı mist, vin bı ne poBAçıv aVAriyu",
    "correctIndex": 4,
    "options": [
      {
        "en": "If the police officer didn't decide to cross the bridge, he wouldn't see the accident.",
        "pron": "if dı pıLİİS Ofısır DİDınt diSAYD tuu kroos dı bric, hii VUDınt sii di EKsıdınt",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişte yaşanmış bir olay için 'didn't decide / wouldn't see' yerine 'hadn't decided / wouldn't have seen' gerekir."
      },
      {
        "en": "If the police officer wouldn't have decided to cross the bridge, he wouldn't have seen the accident.",
        "pron": "if dı pıLİİS Ofısır VUDınt hev diSAYdıd tuu kroos dı bric, hii VUDınt hev siin di EKsıdınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Olumsuz koşulda 'if' cümleciğinde 'wouldn't have' değil 'hadn't decided' kullanılır."
      },
      {
        "en": "If the police officer hadn't decided to cross the bridge, he wouldn't have saw the accident.",
        "pron": "if dı pıLİİS Ofısır HEDınt diSAYdıd tuu kroos dı bric, hii VUDınt hev soo di EKsıdınt",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Fiilin 3. Hali (V3) Yerine V2 Kullanımı: 'see' fiilinin 3. hali 'saw' değil 'seen' biçimindedir."
      },
      {
        "en": "If the police officer hadn't decided to cross the bridge, he wouldn't had seen the accident.",
        "pron": "if dı pıLİİS Ofısır HEDınt diSAYdıd tuu kroos dı bric, hii VUDınt hed siin di EKsıdınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'wouldn't' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('wouldn't have seen')."
      },
      {
        "en": "If the police officer hadn't decided to cross the bridge, he wouldn't have seen the accident.",
        "pron": "if dı pıLİİS Ofısır HEDınt diSAYdıd tuu kroos dı bric, hii VUDınt hev siin di EKsıdınt",
        "tag": "Third Conditional (Regret)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişteki olumsuz bir koşul ve olumsuz sonucunu anlatırken 'hadn't + V3' ('hadn't decided') ve 'wouldn't have + V3' ('wouldn't have seen') yapısı kullanılır.",
    "expEN": "Use 'hadn't + V3' ('hadn't decided') and 'wouldn't have + V3' ('wouldn't have seen') for a negative past condition and negative result.",
    "expUA": "Для заперечної умови та заперечного результату в минулому вживайте 'hadn't + V3' ('hadn't decided') та 'wouldn't have + V3' ('wouldn't have seen')."
  },
  {
    "level": "B1",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Genel / Şimdiki Hayali Durum - Tip 2)",
    "tr": "Şehir merkezinde bir dairemiz olsaydı, her hafta sonu akrabalarımızı davet ederdik.",
    "ua": "Якби́ ми ма́ли кварти́ру в це́нтрі мі́ста, ми б запро́шували на́ших ро́дичів щовихідни́х.",
    "uaPron": "yakBI mı MAlı kvarTIru v TSENtri MİSta, mı b zapROşuvalı NAşıh ROdıçiv şçovıhidNIH",
    "correctIndex": 0,
    "options": [
      {
        "en": "If we owned an apartment downtown, we would invite our relatives every weekend.",
        "pron": "if vii ound en ıPARTmınt daunTAUN, vii vud inVAYT aur RElıtıvz EVri VİİKend",
        "tag": "Second Conditional (Tip 2)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If we had owned an apartment downtown, we would have invited our relatives every weekend.",
        "pron": "if vii hed ound en ıPARTmınt daunTAUN, vii vud hev inVAYtıd aur RElıtıvz EVri VİİKend",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: 'every weekend' genel ve şu an geçerli olmayan hayali bir durumu gösterdiği için Tip 3 değil Tip 2 ('owned / would invite') kullanılır."
      },
      {
        "en": "If we own an apartment downtown, we would invite our relatives every weekend.",
        "pron": "if vii oun en ıPARTmınt daunTAUN, vii vud inVAYT aur RElıtıvz EVri VİİKend",
        "tag": "Zaman Uyumu Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Şu anki hayali durumlarda (Second Conditional) 'if' cümleciği Geniş Zaman ('own') değil Past Simple ('owned') ile kurulur."
      },
      {
        "en": "If we would own an apartment downtown, we would invite our relatives every weekend.",
        "pron": "if vii vud oun en ıPARTmınt daunTAUN, vii vud inVAYT aur RElıtıvz EVri VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would' getirilmez ('owned')."
      },
      {
        "en": "If we owned an apartment downtown, we would invited our relatives every weekend.",
        "pron": "if vii ound en ıPARTmınt daunTAUN, vii vud inVAYtıd aur RElıtıvz EVri VİİKend",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'would' yardımcı fiilinden sonra fiil geçmiş zaman ('invited') değil yalın halde ('invite') kullanılır."
      }
    ],
    "expTR": "Geçmişteki tek seferlik pişmanlıkların aksine, genel ve şimdiki hayali durumları ('every weekend') ifade ederken Second Conditional ('If + V2, would + V1') kullanılır.",
    "expEN": "Unlike one-time past regrets, general or present unreal situations ('every weekend') require the Second Conditional ('If + V2, would + V1').",
    "expUA": "На відміну від жалю про минуле, для загальних нереальних ситуацій у теперішньому ('every weekend') вживається Second Conditional ('If + V2, would + V1')."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş Zayıf Olasılık (If + had V3, might have V3)",
    "tr": "Patronum kredi kartını bana ödünç vermeyi kabul etmiş olsaydı, faturayı dün ödeyebilirdim.",
    "ua": "Якби́ мій бос пого́дився пози́чити мені́ свою́ креди́тну ка́ртку, я б, можли́во, оплати́в раху́нок учо́ра.",
    "uaPron": "yakBI miy bos poHOdıvsya poZIçıtı meNİ svoYU kreDITnu KARTku, ya b, mojLIvo, oplaTIV raHUnok uÇOra",
    "correctIndex": 2,
    "options": [
      {
        "en": "If my boss had agreed to lend me his credit card, I might paid the bill yesterday.",
        "pron": "if may bos hed ıGRİİD tuu lend mii hiz KREdıt kard, ay mayt peyd dı bil YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'might' ile V3 ('paid') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If my boss would have agreed to lend me his credit card, I might have paid the bill yesterday.",
        "pron": "if may bos vud hev ıGRİİD tuu lend mii hiz KREdıt kard, ay mayt hev peyd dı bil YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would have' getirilmez ('had agreed')."
      },
      {
        "en": "If my boss had agreed to lend me his credit card, I might have paid the bill yesterday.",
        "pron": "if may bos hed ıGRİİD tuu lend mii hiz KREdıt kard, ay mayt hev peyd dı bil YEStırdey",
        "tag": "Past Possibility (might have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If my boss agreed to lend me his credit card, I might pay the bill yesterday.",
        "pron": "if may bos ıGRİİD tuu lend mii hiz KREdıt kard, ay mayt pey dı bil YEStırdey",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: 'yesterday' geçmiş zamanı gösterdiği için 'had agreed / might have paid' yapısı gerekir."
      },
      {
        "en": "If my boss had agreed to lend me his credit card, I might had paid the bill yesterday.",
        "pron": "if may bos hed ıGRİİD tuu lend mii hiz KREdıt kard, ay mayt hed peyd dı bil YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'might had' Çekim Hatası: 'might' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılmalıdır ('might have paid')."
      }
    ],
    "expTR": "Geçmişteki bir koşul gerçekleşseydi ortaya çıkabilecek zayıf olasılığı anlatmak için ana cümlede 'might have + V3' ('might have paid') kullanılır.",
    "expEN": "Use 'might have + V3' ('might have paid') in the main clause to express a past possibility that did not occur.",
    "expUA": "Для вираження можливої дії в минулому, яка так і не відбулася, у головному реченні вживається 'might have + V3' ('might have paid')."
  },
  {
    "level": "B1",
    "sentenceType": "REGRET",
    "category": "Third Conditional (Wh- Soru - Where would + S + have + V3)",
    "tr": "Akraban üniversiteyi ziyaret etmiş olsaydı nerede kalmış olurdu?",
    "ua": "Де б зупини́вся твій ро́дич, якби́ відві́дав університе́т?",
    "uaPron": "de b zupıNIVsya tviy ROdıç, yakBI vidVİdav universıTET",
    "correctIndex": 3,
    "options": [
      {
        "en": "Where your relative would have stayed if he had visited the university?",
        "pron": "veer yor RElıtıv vud hev steyd if hii hed Vİzıtıd dı yuunıVÖÖRsıti",
        "tag": "Soru Dizilimi Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'would' yardımcı fiili 'your relative' öznesinden önce gelmelidir ('Where would your relative have stayed')."
      },
      {
        "en": "Where would your relative stayed if he had visited the university?",
        "pron": "veer vud yor RElıtıv steyd if hii hed Vİzıtıd dı yuunıVÖÖRsıti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Soru yapısında 'Where would + özne' sonrasında 'have' atlanamaz ('have stayed')."
      },
      {
        "en": "Where would your relative have stayed if he would have visited the university?",
        "pron": "veer vud yor RElıtıv hev steyd if hii vud hev Vİzıtıd dı yuunıVÖÖRsıti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Soru cümlesinde de 'if' yan cümleciği 'had visited' ile kurulmalıdır."
      },
      {
        "en": "Where would your relative have stayed if he had visited the university?",
        "pron": "veer vud yor RElıtıv hev steyd if hii hed Vİzıtıd dı yuunıVÖÖRsıti",
        "tag": "Third Conditional (Wh-)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "Where would your relative had stayed if he had visited the university?",
        "pron": "veer vud yor RElıtıv hed steyd if hii hed Vİzıtıd dı yuunıVÖÖRsıti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'would' yardımcı fiiliyle birlikte daima yalın 'have' kullanılır ('would have stayed')."
      }
    ],
    "expTR": "Geçmişe yönelik hayali yer sorularında 'Where + would + Özne + have + V3 + if + Özne + had + V3?' sırası takip edilir.",
    "expEN": "In past unreal location questions, follow the order 'Where + would + Subject + have + V3 + if + Subject + had + V3?'.",
    "expUA": "У спеціальних питаннях про місце в нереальному минулому дотримуйтеся порядку слів 'Where + would + Підмет + have + V3 + if + Підмет + had + V3?'."
  },
  // ========================================================================
  // B1 SEVİYESİ SORULAR — PAKET 4 (SORULAR: 16 - 20 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B1",
    "sentenceType": "REGRET",
    "category": "Pişmanlık / Kaçırılan Fırsat (If + had V3, would have V3)",
    "tr": "Yerel sakinler kütüphanedeki gürültüden şikayet etmiş olsalardı, gönüllüler kapıyı kapatırdı.",
    "ua": "Якби́ місце́ві жи́телі поска́ржилися на шум у бібліоте́ці, волонте́ри б зачини́ли две́рі.",
    "uaPron": "yakBI misTSEvi JIteli posKARjılısya na şum u biblioTEtsi, volonTErı b zaçıNIl DvEri",
    "correctIndex": 4,
    "options": [
      {
        "en": "If local residents would have complained about the noise in the library, the volunteers would have closed the door.",
        "pron": "if LOUkıl REzıdınts vud hev kımPLEYND ıBAUT dı noyz in dı LAYbreri, dı valınTİİRZ vud hev kloozd dı door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had complained' gelmelidir."
      },
      {
        "en": "If local residents complained about the noise in the library, the volunteers would close the door.",
        "pron": "if LOUkıl REzıdınts kımPLEYND ıBAUT dı noyz in dı LAYbreri, dı valınTİİRZ vud klooz dı door",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Olay geçmişte yaşanıp bittiği için Tip 2 ('complained / would close') değil Tip 3 ('had complained / would have closed') gerekir."
      },
      {
        "en": "If local residents had complained about the noise in the library, the volunteers would closed the door.",
        "pron": "if LOUkıl REzıdınts hed kımPLEYND ıBAUT dı noyz in dı LAYbreri, dı valınTİİRZ vud kloozd dı door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'would' ile V3 ('closed') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If local residents had complained about the noise in the library, the volunteers would had closed the door.",
        "pron": "if LOUkıl REzıdınts hed kımPLEYND ıBAUT dı noyz in dı LAYbreri, dı valınTİİRZ vud hed kloozd dı door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'would' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('would have closed')."
      },
      {
        "en": "If local residents had complained about the noise in the library, the volunteers would have closed the door.",
        "pron": "if LOUkıl REzıdınts hed kımPLEYND ıBAUT dı noyz in dı LAYbreri, dı valınTİİRZ vud hev kloozd dı door",
        "tag": "Third Conditional (Regret)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişte gerçekleşmemiş bir koşul ve sonucunu anlatırken 'if' cümleciğinde 'had + V3' ('had complained'), ana cümlede ise 'would have + V3' ('would have closed') kullanılır.",
    "expEN": "Use 'had + V3' ('had complained') in the 'if' clause and 'would have + V3' ('would have closed') in the main clause for an unreal past condition and result.",
    "expUA": "Для нереальної умови та її результату в минулому вживайте 'had + V3' ('had complained') у частині з 'if' та 'would have + V3' ('would have closed') у головній частині."
  },
  {
    "level": "B1",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Şu Anki Hayali Durum - Tip 2)",
    "tr": "Şu anda şehir merkezinde bir şirkette çalışsaydım, bugün daha fazla para kazanırdım.",
    "ua": "Якби́ я за́раз працюва́в у компа́нії в це́нтрі мі́ста, я б заробля́в сього́дні бі́льше гро́шей.",
    "uaPron": "yakBI ya ZAraz pratsyuVAV u komPAniyi v TSENtri MİSta, ya b zarobLYAV syoHODni BİLşe HROşey",
    "correctIndex": 1,
    "options": [
      {
        "en": "If I had worked at a company downtown right now, I would have earned more money today.",
        "pron": "if ay hed vörkt et ı KAMpıni daunTAUN rayt nau, ay vud hev örnd moor MAni tıDEY",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: Cümle 'şu anda' ('right now / today') geçerli olmayan hayali bir durumu anlattığı için Tip 3 değil Tip 2 ('worked / would earn') kullanılır."
      },
      {
        "en": "If I worked at a company downtown right now, I would earn more money today.",
        "pron": "if ay vörkt et ı KAMpıni daunTAUN rayt nau, ay vud örn moor MAni tıDEY",
        "tag": "Second Conditional (Tip 2)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If I work at a company downtown right now, I would earn more money today.",
        "pron": "if ay vörk et ı KAMpıni daunTAUN rayt nau, ay vud örn moor MAni tıDEY",
        "tag": "Zaman Uyumu Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Şu anki hayali durumlarda (Second Conditional) 'if' cümleciği Geniş Zaman ('work') değil Past Simple ('worked') ile kurulur."
      },
      {
        "en": "If I would work at a company downtown right now, I would earn more money today.",
        "pron": "if ay vud vörk et ı KAMpıni daunTAUN rayt nau, ay vud örn moor MAni tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would' getirilmez ('worked')."
      },
      {
        "en": "If I worked at a company downtown right now, I would earned more money today.",
        "pron": "if ay vörkt et ı KAMpıni daunTAUN rayt nau, ay vud örnd moor MAni tıDEY",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'would' yardımcı fiilinden sonra fiil geçmiş zaman ('earned') değil yalın halde ('earn') kullanılır."
      }
    ],
    "expTR": "Geçmişteki pişmanlıkların aksine, şu anda ('right now / today') geçerli olmayan hayali durumları anlatırken Second Conditional ('If + V2, would + V1') kullanılır.",
    "expEN": "Unlike past regrets, unreal situations happening 'right now' or 'today' require the Second Conditional ('If + V2, would + V1').",
    "expUA": "На відміну від жалю про минуле, для нереальних ситуацій у теперішньому ('right now / today') вживається Second Conditional ('If + V2, would + V1')."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş İhtimal ve Yetenek (If + had V3, could have V3)",
    "tr": "Doktor yaralanmayı dün kontrol etmiş olsaydı, takım arkadaşım yüzme havuzunda yüzebilirdi.",
    "ua": "Якби́ лі́кар переві́рив тра́вму вчо́ра, мій това́риш по кома́нді міг би попла́вати в басе́йні.",
    "uaPron": "yakBI Lİkar pereVİrıv TRAVmu VÇOra, miy toVArış po koMANdi mih bı popLAvatı v baSEYni",
    "correctIndex": 3,
    "options": [
      {
        "en": "If the doctor would have checked the injury yesterday, my teammate could have swum in the swimming pool.",
        "pron": "if dı DAKtır vud hev çekt di İNcıri YEStırdey, may TİİMmeyt kud hev svam in dı SVİming puul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğinde 'would have' kullanılmaz; 'had checked' gelmelidir."
      },
      {
        "en": "If the doctor had checked the injury yesterday, my teammate could have swam in the swimming pool.",
        "pron": "if dı DAKtır hed çekt di İNcıri YEStırdey, may TİİMmeyt kud hev svem in dı SVİming puul",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Fiilin 3. Hali (V3) Yerine V2 Kullanımı: 'swim' fiilinin 3. hali 'swam' değil 'swum' biçimindedir."
      },
      {
        "en": "If the doctor had checked the injury yesterday, my teammate could swum in the swimming pool.",
        "pron": "if dı DAKtır hed çekt di İNcıri YEStırdey, may TİİMmeyt kud svam in dı SVİming puul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'could' ile V3 ('swum') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If the doctor had checked the injury yesterday, my teammate could have swum in the swimming pool.",
        "pron": "if dı DAKtır hed çekt di İNcıri YEStırdey, may TİİMmeyt kud hev svam in dı SVİming puul",
        "tag": "Past Possibility (could have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If the doctor checked the injury yesterday, my teammate could swim in the swimming pool.",
        "pron": "if dı DAKtır çekt di İNcıri YEStırdey, may TİİMmeyt kud svim in dı SVİming puul",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: 'yesterday' geçmiş zamanı gösterdiği için 'had checked / could have swum' yapısı gerekir."
      }
    ],
    "expTR": "Geçmişte gerçekleşmesi mümkün olan ancak gerçekleşmeyen bir imkanı anlatırken 'had + V3' ('had checked') ve 'could have + V3' ('could have swum') kullanılır.",
    "expEN": "Use 'had + V3' ('had checked') and 'could have + V3' ('could have swum') to express an unreal past ability or possibility.",
    "expUA": "Для вираження нереалізованої можливості в минулому вживайте 'had + V3' ('had checked') та 'could have + V3' ('could have swum')."
  },
  {
    "level": "B1",
    "sentenceType": "REGRET",
    "category": "Third Conditional (Wh- Soru - Who would + S + have + V3)",
    "tr": "Sürücü gecikme için özür dilememiş olsaydı, turistler kime soru sorardı?",
    "ua": "Кого́ б запита́ли тури́сти, якби́ воді́й не ви́бачився за затри́мку?",
    "uaPron": "koHO b zapıTAlı tuRIStı, yakBI voDİY ne VIbaçıvsya za zatRIMku",
    "correctIndex": 0,
    "options": [
      {
        "en": "Who would the tourists have asked if the driver hadn't apologized for the delay?",
        "pron": "huu vud dı TUUrısts hev eskt if dı DRAYvır HEDınt ıPAlıcayzd for dı diLEY",
        "tag": "Third Conditional (Wh-)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "Who the tourists would have asked if the driver hadn't apologized for the delay?",
        "pron": "huu dı TUUrısts vud hev eskt if dı DRAYvır HEDınt ıPAlıcayzd for dı diLEY",
        "tag": "Soru Dizilimi Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'would' yardımcı fiili 'the tourists' öznesinden önce gelmelidir ('Who would the tourists have asked')."
      },
      {
        "en": "Who would the tourists asked if the driver hadn't apologized for the delay?",
        "pron": "huu vud dı TUUrısts eskt if dı DRAYvır HEDınt ıPAlıcayzd for dı diLEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Soru yapısında 'Who would + özne' sonrasında 'have' atlanamaz ('have asked')."
      },
      {
        "en": "Who would the tourists have asked if the driver wouldn't have apologized for the delay?",
        "pron": "huu vud dı TUUrısts hev eskt if dı DRAYvır VUDınt hev ıPAlıcayzd for dı diLEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Olumsuz koşulda 'if' cümleciği 'hadn't apologized' ile kurulmalıdır."
      },
      {
        "en": "Who would the tourists have asked if the driver didn't apologize for the delay?",
        "pron": "huu vud dı TUUrısts hev eskt if dı DRAYvır DİDınt ıPAlıcayz for dı diLEY",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişteki olumsuz koşul için 'didn't apologize' yerine 'hadn't apologized' gerekir."
      }
    ],
    "expTR": "Geçmişe yönelik hayali kişi sorularında 'Who + would + Özne + have + V3 + if + Özne + hadn't + V3?' sırası takip edilir.",
    "expEN": "In past unreal questions asking about a person, follow the order 'Who + would + Subject + have + V3 + if + Subject + hadn't + V3?'.",
    "expUA": "У спеціальних питаннях про особу в нереальному минулому дотримуйтеся порядку слів 'Who + would + Підмет + have + V3 + if + Підмет + hadn't + V3?'."
  },
  {
    "level": "B1",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Geçmişteki Hayali Sonuç - Tip 3)",
    "tr": "Anne babam dün yeni sözleşmeyi okumuş olsalardı, şirkete güvenirlerdi.",
    "ua": "Якби́ мої́ батьки́ прочита́ли нови́й контра́кт учо́ра, вони́ б дові́ряли компа́нії.",
    "uaPron": "yakBI moYİ batKI proçıTAlı noVIY konTRAKT uÇOra, voNI b doviRYAlı komPAniyi",
    "correctIndex": 2,
    "options": [
      {
        "en": "If my parents read the new contract yesterday, they would trust the company.",
        "pron": "if may PErınts red dı nuu KANtrekt YEStırdey, dey vud trast dı KAMpıni",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: 'yesterday' geçmişte tamamlanmış bir olayı belirttiği için Tip 2 ('read / would trust') değil Tip 3 ('had read / would have trusted') gerekir."
      },
      {
        "en": "If my parents would have read the new contract yesterday, they would have trusted the company.",
        "pron": "if may PErınts vud hev red dı nuu KANtrekt YEStırdey, dey vud hev TRAStıd dı KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would have' gelmez ('had read')."
      },
      {
        "en": "If my parents had read the new contract yesterday, they would have trusted the company.",
        "pron": "if may PErınts hed red dı nuu KANtrekt YEStırdey, dey vud hev TRAStıd dı KAMpıni",
        "tag": "Third Conditional (Tip 3)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If my parents had read the new contract yesterday, they would trusted the company.",
        "pron": "if may PErınts hed red dı nuu KANtrekt YEStırdey, dey vud TRAStıd dı KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'would' ile V3 ('trusted') arasında 'have' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "If my parents had read the new contract yesterday, they would had trusted the company.",
        "pron": "if may PErınts hed red dı nuu KANtrekt YEStırdey, dey vud hed TRAStıd dı KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'would' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılmalıdır ('would have trusted')."
      }
    ],
    "expTR": "Olay dün ('yesterday') yaşanıp bittiği için şimdiki hayali durum (Tip 2) yerine geçmiş hayali koşul olan Third Conditional ('had read / would have trusted') kullanılır.",
    "expEN": "Because the event happened 'yesterday', use the Third Conditional ('had read / would have trusted') rather than the Second Conditional.",
    "expUA": "Оскільки подія відбулася вчора ('yesterday'), замість Second Conditional вживайте Third Conditional ('had read / would have trusted')."
  },
  // ========================================================================
  // B1 SEVİYESİ SORULAR — PAKET 5 (SORULAR: 21 - 25 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş İhtimal ve Yetenek (If + had V3, could have V3)",
    "tr": "İtfaiyeci fabrikadaki sorunu daha erken fark etmiş olsaydı, herkese yardım edebilirdi.",
    "ua": "Якби́ поже́жник рані́ше усвідо́мив пробле́му на фа́бриці, він би міг допомогти́ всім.",
    "uaPron": "yakBI poJEJnık raNİşe usviDOmıv probLEmu na FABrıtsi, vin bı mih dopomohTI vsim",
    "correctIndex": 1,
    "options": [
      {
        "en": "If the firefighter would have realized the problem in the factory earlier, he could have helped everybody.",
        "pron": "if dı FAYırfaytır vud hev Rİİılayzd dı PRAblım in dı FEKtıri ÖÖRliır, hii kud hev helpt EVribadi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had realized' gelmelidir."
      },
      {
        "en": "If the firefighter had realized the problem in the factory earlier, he could have helped everybody.",
        "pron": "if dı FAYırfaytır hed Rİİılayzd dı PRAblım in dı FEKtıri ÖÖRliır, hii kud hev helpt EVribadi",
        "tag": "Past Possibility (could have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If the firefighter had realized the problem in the factory earlier, he could helped everybody.",
        "pron": "if dı FAYırfaytır hed Rİİılayzd dı PRAblım in dı FEKtıri ÖÖRliır, hii kud helpt EVribadi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'could' ile V3 ('helped') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If the firefighter realized the problem in the factory earlier, he could help everybody.",
        "pron": "if dı FAYırfaytır Rİİılayzd dı PRAblım in dı FEKtıri ÖÖRliır, hii kud help EVribadi",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişte yaşanıp bitmiş bir olay için 'had realized / could have helped' yapısı gerekir."
      },
      {
        "en": "If the firefighter had realized the problem in the factory earlier, he could had helped everybody.",
        "pron": "if dı FAYırfaytır hed Rİİılayzd dı PRAblım in dı FEKtıri ÖÖRliır, hii kud hed helpt EVribadi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could had' Çekim Hatası: 'could' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('could have helped')."
      }
    ],
    "expTR": "Geçmişte gerçekleşmesi mümkün olan ancak gerçekleşmeyen bir imkanı anlatırken 'had + V3' ('had realized') ve 'could have + V3' ('could have helped') kullanılır.",
    "expEN": "Use 'had + V3' ('had realized') and 'could have + V3' ('could have helped') to express an unreal past ability or possibility.",
    "expUA": "Для вираження нереалізованої можливості в минулому вживайте 'had + V3' ('had realized') та 'could have + V3' ('could have helped')."
  },
  {
    "level": "B1",
    "sentenceType": "REGRET",
    "category": "Olumsuz Koşul ve Sonuç (If + hadn't V3, wouldn't have V3)",
    "tr": "Ev arkadaşım sırt çantasını düşürmemiş olsaydı, telefonunun ekranını kırmazdı.",
    "ua": "Якби́ моя́ сусі́дка по кімна́ті не впусти́ла рюкза́к, вона́ б не розби́ла екра́н телефо́ну.",
    "uaPron": "yakBI moYA suSİDka po kimNAti ne vpusTIla ryukZAK, voNA b ne rozBIla ekRAN teleFOnu",
    "correctIndex": 3,
    "options": [
      {
        "en": "If my roommate didn't drop her backpack, she wouldn't break her phone screen.",
        "pron": "if may RUUMmeyt DİDınt drap hör BEKpek, şii VUDınt breyk hör foun skriin",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişte yaşanmış olumsuz bir olay için 'didn't drop / wouldn't break' yerine 'hadn't dropped / wouldn't have broken' gerekir."
      },
      {
        "en": "If my roommate wouldn't have dropped her backpack, she wouldn't have broken her phone screen.",
        "pron": "if may RUUMmeyt VUDınt hev drapt hör BEKpek, şii VUDınt hev BROUkın hör foun skriin",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Olumsuz koşulda 'if' cümleciğinde 'wouldn't have' değil 'hadn't dropped' kullanılır."
      },
      {
        "en": "If my roommate hadn't dropped her backpack, she wouldn't have broke her phone screen.",
        "pron": "if may RUUMmeyt HEDınt drapt hör BEKpek, şii VUDınt hev brouk hör foun skriin",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Fiilin 3. Hali (V3) Yerine V2 Kullanımı: 'break' fiilinin 3. hali 'broke' değil 'broken' biçimindedir."
      },
      {
        "en": "If my roommate hadn't dropped her backpack, she wouldn't have broken her phone screen.",
        "pron": "if may RUUMmeyt HEDınt drapt hör BEKpek, şii VUDınt hev BROUkın hör foun skriin",
        "tag": "Third Conditional (Regret)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "If my roommate hadn't dropped her backpack, she wouldn't had broken her phone screen.",
        "pron": "if may RUUMmeyt HEDınt drapt hör BEKpek, şii VUDınt hed BROUkın hör foun skriin",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'wouldn't' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('wouldn't have broken')."
      }
    ],
    "expTR": "Geçmişteki olumsuz bir koşul ve olumsuz sonucunu anlatırken 'hadn't + V3' ('hadn't dropped') ve 'wouldn't have + V3' ('wouldn't have broken') yapısı kullanılır.",
    "expEN": "Use 'hadn't + V3' ('hadn't dropped') and 'wouldn't have + V3' ('wouldn't have broken') for a negative past condition and negative result.",
    "expUA": "Для заперечної умови та заперечного результату в минулому вживайте 'hadn't + V3' ('hadn't dropped') та 'wouldn't have + V3' ('wouldn't have broken')."
  },
  {
    "level": "B1",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Genel / Şimdiki Hayali Durum - Tip 2)",
    "tr": "Kuzenim bu mahallede yaşasaydı, her gün koşu pistinde antrenman yapardı.",
    "ua": "Якби́ мій двою́рідний брат жив у цьо́му райо́ні, він би щодня́ тренува́вся на бігові́й дорі́жці.",
    "uaPron": "yakBI miy dvoYUrıdnıy brat jıv u TSYOmu raYOni, vin bı şçodNYA trenuVAVsya na bihoVİY doRİJtsi",
    "correctIndex": 0,
    "options": [
      {
        "en": "If my cousin lived in this neighborhood, he would practice on the running track every day.",
        "pron": "if may KAzın livd in dis NEYbırhud, hii vud PREKtıs on dı RAning trek EVri dey",
        "tag": "Second Conditional (Tip 2)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If my cousin had lived in this neighborhood, he would have practiced on the running track every day.",
        "pron": "if may KAzın hed livd in dis NEYbırhud, hii vud hev PREKtıst on dı RAning trek EVri dey",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: 'every day' genel ve şu an geçerli olmayan hayali bir durumu gösterdiği için Tip 3 değil Tip 2 ('lived / would practice') kullanılır."
      },
      {
        "en": "If my cousin lives in this neighborhood, he would practice on the running track every day.",
        "pron": "if may KAzın livz in dis NEYbırhud, hii vud PREKtıs on dı RAning trek EVri dey",
        "tag": "Zaman Uyumu Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Şu anki hayali durumlarda (Second Conditional) 'if' cümleciği Geniş Zaman ('lives') değil Past Simple ('lived') ile kurulur."
      },
      {
        "en": "If my cousin would live in this neighborhood, he would practice on the running track every day.",
        "pron": "if may KAzın vud liv in dis NEYbırhud, hii vud PREKtıs on dı RAning trek EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would' getirilmez ('lived')."
      },
      {
        "en": "If my cousin lived in this neighborhood, he would practiced on the running track every day.",
        "pron": "if may KAzın livd in dis NEYbırhud, hii vud PREKtıst on dı RAning trek EVri dey",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'would' yardımcı fiilinden sonra fiil geçmiş zaman ('practiced') değil yalın halde ('practice') kullanılır."
      }
    ],
    "expTR": "Geçmişteki tek seferlik pişmanlıkların aksine, genel ve şimdiki hayali durumları ('every day') ifade ederken Second Conditional ('If + V2, would + V1') kullanılır.",
    "expEN": "Unlike one-time past regrets, general or present unreal situations ('every day') require the Second Conditional ('If + V2, would + V1').",
    "expUA": "На відміну від жалю про минуле, для загальних нереальних ситуацій у теперішньому ('every day') вживається Second Conditional ('If + V2, would + V1')."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş Zayıf Olasılık (If + had V3, might have V3)",
    "tr": "Yönetici e-postayı göndermiş olsaydı, gelecek hedeflerimizi tartışmış olabilirdik.",
    "ua": "Якби́ ме́неджер надісла́в електро́нний лист, ми б, можли́во, обговори́ли на́ші майбу́тні ці́лі.",
    "uaPron": "yakBI MEnecer nadisLAV elekTRONnıy lıst, mı b, mojLIvo, obhovoRIlı NAşi mayBUTni TSİli",
    "correctIndex": 4,
    "options": [
      {
        "en": "If the manager had sent the email, we might discussed our future goals.",
        "pron": "if dı MEnıcır hed sent di İİmeyl, vii mayt diSKAST aur FYUUçır goulz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'might' ile V3 ('discussed') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If the manager would have sent the email, we might have discussed our future goals.",
        "pron": "if dı MEnıcır vud hev sent di İİmeyl, vii mayt hev diSKAST aur FYUUçır goulz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would have' getirilmez ('had sent')."
      },
      {
        "en": "If the manager had send the email, we might have discussed our future goals.",
        "pron": "if dı MEnıcır hed send di İİmeyl, vii mayt hev diSKAST aur FYUUçır goulz",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Fiilin 3. Hali (V3) Yerine Yalın Fiil Kullanımı: 'send' fiilinin 3. hali 'send' değil 'sent' biçimindedir."
      },
      {
        "en": "If the manager sent the email, we might discuss our future goals.",
        "pron": "if dı MEnıcır sent di İİmeyl, vii mayt diSKAS aur FYUUçır goulz",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişte yaşanmış bir olayı anlatmak için 'had sent / might have discussed' yapısı gerekir."
      },
      {
        "en": "If the manager had sent the email, we might have discussed our future goals.",
        "pron": "if dı MEnıcır hed sent di İİmeyl, vii mayt hev diSKAST aur FYUUçır goulz",
        "tag": "Past Possibility (might have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişteki bir koşul gerçekleşseydi ortaya çıkabilecek zayıf olasılığı anlatmak için ana cümlede 'might have + V3' ('might have discussed') kullanılır.",
    "expEN": "Use 'might have + V3' ('might have discussed') in the main clause to express a past possibility that did not occur.",
    "expUA": "Для вираження можливої дії в минулому, яка так і не відбулася, у головному реченні вживається 'might have + V3' ('might have discussed')."
  },
  {
    "level": "B1",
    "sentenceType": "REGRET",
    "category": "Third Conditional (Wh- Soru - Which + N + would + S + have + V3)",
    "tr": "Teyzen tatil için o oteli önermemiş olsaydı, misafirler hangi şehri seçerdi?",
    "ua": "Яке́ мі́сто обра́ли б го́сті, якби́ твоя́ ті́тка не запропонува́ла той готе́ль для відпу́стки?",
    "uaPron": "yaKE MİSto obRAlı b HOSti, yakBI tvoYA TİTka ne zaproponuVAla toy hoTEL dlya vidPUSTkı",
    "correctIndex": 2,
    "options": [
      {
        "en": "Which city the guests would have chosen if your aunt hadn't suggested that hotel for the vacation?",
        "pron": "viç Sİti dı gests vud hev ÇOUzın if yor ent HEDınt sıCEStıd det houTEL for dı veyKEYşın",
        "tag": "Soru Dizilimi Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'would' yardımcı fiili 'the guests' öznesinden önce gelmelidir ('Which city would the guests have chosen')."
      },
      {
        "en": "Which city would the guests have chose if your aunt hadn't suggested that hotel for the vacation?",
        "pron": "viç Sİti vud dı gests hev çouz if yor ent HEDınt sıCEStıd det houTEL for dı veyKEYşın",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Fiilin 3. Hali (V3) Yerine V2 Kullanımı: 'choose' fiilinin 3. hali 'chose' değil 'chosen' biçimindedir."
      },
      {
        "en": "Which city would the guests have chosen if your aunt hadn't suggested that hotel for the vacation?",
        "pron": "viç Sİti vud dı gests hev ÇOUzın if yor ent HEDınt sıCEStıd det houTEL for dı veyKEYşın",
        "tag": "Third Conditional (Wh-)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "Which city would the guests chosen if your aunt hadn't suggested that hotel for the vacation?",
        "pron": "viç Sİti vud dı gests ÇOUzın if yor ent HEDınt sıCEStıd det houTEL for dı veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Soru yapısında 'Which city would + özne' sonrasında 'have' atlanamaz ('have chosen')."
      },
      {
        "en": "Which city would the guests have chosen if your aunt wouldn't have suggested that hotel for the vacation?",
        "pron": "viç Sİti vud dı gests hev ÇOUzın if yor ent VUDınt hev sıCEStıd det houTEL for dı veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Olumsuz koşulda 'if' cümleciği 'hadn't suggested' ile kurulmalıdır."
      }
    ],
    "expTR": "Geçmişe yönelik hayali seçim sorularında 'Which + İsim + would + Özne + have + V3 + if + Özne + hadn't + V3?' sırası takip edilir.",
    "expEN": "In past unreal choice questions, follow the order 'Which + Noun + would + Subject + have + V3 + if + Subject + hadn't + V3?'.",
    "expUA": "У спеціальних питаннях про вибір у нереальному минулому дотримуйтеся порядку слів 'Which + Іменник + would + Підмет + have + V3 + if + Підмет + hadn't + V3?'."
  },
  // ========================================================================
  // B1 SEVİYESİ SORULAR — PAKET 6 (SORULAR: 26 - 30 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B1",
    "sentenceType": "REGRET",
    "category": "Pişmanlık / Kaçırılan Fırsat (If + had V3, would have V3)",
    "tr": "Komşum partiyi erken düzenlemiş olsaydı, herkes zamanında varırdı.",
    "ua": "Якби́ мій сусі́д організува́в вечі́рку ра́но, усі́ б прибули́ вча́сно.",
    "uaPron": "yakBI miy suSİD orhanizuVAV veÇİRku RAno, uSİ b prıbuLI VÇASno",
    "correctIndex": 3,
    "options": [
      {
        "en": "If my neighbor would have organized the party early, everybody would have arrived on time.",
        "pron": "if may NEYbır vud hev OORgınayzd dı PARti ÖÖRli, EVribadi vud hev ıRAYVD on taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had organized' gelmelidir."
      },
      {
        "en": "If my neighbor organized the party early, everybody would arrive on time.",
        "pron": "if may NEYbır OORgınayzd dı PARti ÖÖRli, EVribadi vud ıRAYV on taym",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Olay geçmişte yaşanıp bittiği için Tip 2 ('organized / would arrive') değil Tip 3 ('had organized / would have arrived') gerekir."
      },
      {
        "en": "If my neighbor had organized the party early, everybody would arrived on time.",
        "pron": "if may NEYbır hed OORgınayzd dı PARti ÖÖRli, EVribadi vud ıRAYVD on taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'would' ile V3 ('arrived') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If my neighbor had organized the party early, everybody would have arrived on time.",
        "pron": "if may NEYbır hed OORgınayzd dı PARti ÖÖRli, EVribadi vud hev ıRAYVD on taym",
        "tag": "Third Conditional (Regret)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "If my neighbor had organized the party early, everybody would had arrived on time.",
        "pron": "if may NEYbır hed OORgınayzd dı PARti ÖÖRli, EVribadi vud hed ıRAYVD on taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'would' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('would have arrived')."
      }
    ],
    "expTR": "Geçmişte gerçekleşmemiş bir koşul ve sonucunu anlatırken 'if' cümleciğinde 'had + V3' ('had organized'), ana cümlede ise 'would have + V3' ('would have arrived') kullanılır.",
    "expEN": "Use 'had + V3' ('had organized') in the 'if' clause and 'would have + V3' ('would have arrived') in the main clause for an unreal past condition and result.",
    "expUA": "Для нереальної умови та її результату в минулому вживайте 'had + V3' ('had organized') у частині з 'if' та 'would have + V3' ('would have arrived') у головній частині."
  },
  {
    "level": "B1",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Şu Anki Hayali Durum - Tip 2)",
    "tr": "Şu anda iyi bir internet bağlantım olsaydı, raporu iş arkadaşımla paylaşırdım.",
    "ua": "Якби́ я мав до́бре інтерне́т-з'є́днання за́раз, я б поділи́вся зві́том зі свої́м коле́гою.",
    "uaPron": "yakBI ya mav DOBre interNET zyedNANnya ZAraz, ya b podiLIVsya ZVİtom zi svoYİM koLEhoyu",
    "correctIndex": 0,
    "options": [
      {
        "en": "If I had a good internet connection right now, I would share the report with my colleague.",
        "pron": "if ay hed ı gud İNtırnet kıNEKşın rayt nau, ay vud şeer dı riPORT vit may KAliig",
        "tag": "Second Conditional (Tip 2)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If I had had a good internet connection right now, I would have shared the report with my colleague.",
        "pron": "if ay hed hed ı gud İNtırnet kıNEKşın rayt nau, ay vud hev şeerd dı riPORT vit may KAliig",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: Cümle 'şu anda' ('right now') geçerli olmayan hayali bir durumu anlattığı için Tip 3 değil Tip 2 ('had / would share') kullanılır."
      },
      {
        "en": "If I have a good internet connection right now, I would share the report with my colleague.",
        "pron": "if ay hev ı gud İNtırnet kıNEKşın rayt nau, ay vud şeer dı riPORT vit may KAliig",
        "tag": "Zaman Uyumu Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Şu anki hayali durumlarda (Second Conditional) 'if' cümleciği Geniş Zaman ('have') değil Past Simple ('had') ile kurulur."
      },
      {
        "en": "If I would have a good internet connection right now, I would share the report with my colleague.",
        "pron": "if ay vud hev ı gud İNtırnet kıNEKşın rayt nau, ay vud şeer dı riPORT vit may KAliig",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would' getirilmez ('had')."
      },
      {
        "en": "If I had a good internet connection right now, I would shared the report with my colleague.",
        "pron": "if ay hed ı gud İNtırnet kıNEKşın rayt nau, ay vud şeerd dı riPORT vit may KAliig",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'would' yardımcı fiilinden sonra fiil geçmiş zaman ('shared') değil yalın halde ('share') kullanılır."
      }
    ],
    "expTR": "Geçmişteki pişmanlıkların aksine, şu anda ('right now') geçerli olmayan hayali durumları anlatırken Second Conditional ('If + V2, would + V1') kullanılır.",
    "expEN": "Unlike past regrets, unreal situations happening 'right now' require the Second Conditional ('If + V2, would + V1').",
    "expUA": "На відміну від жалю про минуле, для нереальних ситуацій у теперішньому ('right now') вживається Second Conditional ('If + V2, would + V1')."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş İhtimal ve Yetenek (If + had V3, could have V3)",
    "tr": "Tamirci dün aküyü onarmış olsaydı, otoyolda araba sürebilirdik.",
    "ua": "Якби́ меха́нік полаго́див акумуля́тор учо́ра, ми б моглѝ пої́хати шосе́.",
    "uaPron": "yakBI meHAnik polaHOdıv akumuLYAtor uÇOra, mı b mohLI poYİhatı şoSE",
    "correctIndex": 2,
    "options": [
      {
        "en": "If the mechanic would have fixed the battery yesterday, we could have driven on the highway.",
        "pron": "if dı mıKEnik vud hev fikst dı BEtıri YEStırdey, vii kud hev DRİvın on dı HAYvey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had fixed' gelmelidir."
      },
      {
        "en": "If the mechanic had fixed the battery yesterday, we could have drove on the highway.",
        "pron": "if dı mıKEnik hed fikst dı BEtıri YEStırdey, vii kud hev drouv on dı HAYvey",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Fiilin 3. Hali (V3) Yerine V2 Kullanımı: 'drive' fiilinin 3. hali 'drove' değil 'driven' biçimindedir."
      },
      {
        "en": "If the mechanic had fixed the battery yesterday, we could have driven on the highway.",
        "pron": "if dı mıKEnik hed fikst dı BEtıri YEStırdey, vii kud hev DRİvın on dı HAYvey",
        "tag": "Past Possibility (could have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If the mechanic had fixed the battery yesterday, we could driven on the highway.",
        "pron": "if dı mıKEnik hed fikst dı BEtıri YEStırdey, vii kud DRİvın on dı HAYvey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'could' ile V3 ('driven') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If the mechanic fixed the battery yesterday, we could drive on the highway.",
        "pron": "if dı mıKEnik fikst dı BEtıri YEStırdey, vii kud drayv on dı HAYvey",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: 'yesterday' geçmiş zamanı gösterdiği için 'had fixed / could have driven' yapısı gerekir."
      }
    ],
    "expTR": "Geçmişte gerçekleşmesi mümkün olan ancak gerçekleşmeyen bir imkanı anlatırken 'had + V3' ('had fixed') ve 'could have + V3' ('could have driven') kullanılır.",
    "expEN": "Use 'had + V3' ('had fixed') and 'could have + V3' ('could have driven') to express an unreal past ability or possibility.",
    "expUA": "Для вираження нереалізованої можливості в минулому вживайте 'had + V3' ('had fixed') та 'could have + V3' ('could have driven')."
  },
  {
    "level": "B1",
    "sentenceType": "REGRET",
    "category": "Third Conditional (Wh- Soru - Why would + S + have + V3)",
    "tr": "Yağmur durmuş olsaydı antrenör maçı neden iptal ederdi?",
    "ua": "Чому́ б тре́нер скасува́в гру, якби́ дощ припини́вся?",
    "uaPron": "çoMU b TREner skasuVAV hru, yakBI doşç prıpıNIVsya",
    "correctIndex": 4,
    "options": [
      {
        "en": "Why the coach would have canceled the game if the rain had stopped?",
        "pron": "vay dı kouç vud hev KENsıld dı geym if dı reyn hed stapt",
        "tag": "Soru Dizilimi Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'would' yardımcı fiili 'the coach' öznesinden önce gelmelidir ('Why would the coach have canceled')."
      },
      {
        "en": "Why would the coach canceled the game if the rain had stopped?",
        "pron": "vay vud dı kouç KENsıld dı geym if dı reyn hed stapt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Soru yapısında 'Why would + özne' sonrasında 'have' atlanamaz ('have canceled')."
      },
      {
        "en": "Why would the coach have canceled the game if the rain would have stopped?",
        "pron": "vay vud dı kouç hev KENsıld dı geym if dı reyn vud hev stapt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Soru cümlesinde de 'if' yan cümleciği 'had stopped' ile kurulmalıdır."
      },
      {
        "en": "Why would the coach had canceled the game if the rain had stopped?",
        "pron": "vay vud dı kouç hed KENsıld dı geym if dı reyn hed stapt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'would' yardımcı fiiliyle birlikte daima yalın 'have' kullanılır ('would have canceled')."
      },
      {
        "en": "Why would the coach have canceled the game if the rain had stopped?",
        "pron": "vay vud dı kouç hev KENsıld dı geym if dı reyn hed stapt",
        "tag": "Third Conditional (Wh-)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişe yönelik hayali sebep sorularında 'Why + would + Özne + have + V3 + if + Özne + had + V3?' sırası takip edilir.",
    "expEN": "In past unreal questions asking about a reason, follow the order 'Why + would + Subject + have + V3 + if + Subject + had + V3?'.",
    "expUA": "У спеціальних питаннях про причину в нереальному минулому дотримуйтеся порядку слів 'Why + would + Підмет + have + V3 + if + Підмет + had + V3?'."
  },
  {
    "level": "B1",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Geçmişteki Hayali Sonuç - Tip 3)",
    "tr": "Erkek kardeşim tatilden önce maaşını biriktirmiş olsaydı, yeni bir araba satın alırdı.",
    "ua": "Якби́ мій брат заоща́див свою́ зарпла́ту пе́ред свя́том, він би купи́в нове́ авто́.",
    "uaPron": "yakBI miy brat zaoşÇAdıv svoYU zarPLAtu PEred SVYAtom, vin bı kuPIV noVE avTO",
    "correctIndex": 1,
    "options": [
      {
        "en": "If my brother saved his salary before the holiday, he would buy a new car.",
        "pron": "if may BRAadır seyvd hiz SElıri biFOOR dı HAlıdey, hii vud bay ı nuu kar",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: Tatilden önce tamamlanmış geçmiş bir durumu anlattığı için Tip 2 ('saved / would buy') değil Tip 3 ('had saved / would have bought') gerekir."
      },
      {
        "en": "If my brother had saved his salary before the holiday, he would have bought a new car.",
        "pron": "if may BRAadır hed seyvd hiz SElıri biFOOR dı HAlıdey, hii vud hev boot ı nuu kar",
        "tag": "Third Conditional (Tip 3)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If my brother had saved his salary before the holiday, he would have buyed a new car.",
        "pron": "if may BRAadır hed seyvd hiz SElıri biFOOR dı HAlıdey, hii vud hev bayd ı nuu kar",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Düzensiz Fiil Çekim Hatası: 'buy' fiilinin 3. hali 'buyed' değil 'bought' biçimindedir."
      },
      {
        "en": "If my brother would have saved his salary before the holiday, he would have bought a new car.",
        "pron": "if may BRAadır vud hev seyvd hiz SElıri biFOOR dı HAlıdey, hii vud hev boot ı nuu kar",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would have' gelmez ('had saved')."
      },
      {
        "en": "If my brother had saved his salary before the holiday, he would had bought a new car.",
        "pron": "if may BRAadır hed seyvd hiz SElıri biFOOR dı HAlıdey, hii vud hed boot ı nuu kar",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'would' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılmalıdır ('would have bought')."
      }
    ],
    "expTR": "Olay geçmişte ('before the holiday') yaşanıp bittiği için şimdiki hayali durum (Tip 2) yerine geçmiş hayali koşul olan Third Conditional ('had saved / would have bought') kullanılır.",
    "expEN": "Because the event took place in the past ('before the holiday'), use the Third Conditional ('had saved / would have bought') instead of the Second Conditional.",
    "expUA": "Оскільки подія відбулася в минулому ('before the holiday'), замість Second Conditional вживайте Third Conditional ('had saved / would have bought')."
  },
  // ========================================================================
  // B1 SEVİYESİ SORULAR — PAKET 7 (SORULAR: 31 - 35 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş İhtimal ve Yetenek (If + had V3, could have V3)",
    "tr": "Hemşire bir mesaj yazmış olsaydı, doktor hastanede akrabamı ziyaret edebilirdi.",
    "ua": "Якби́ медсестра́ написа́ла повідо́млення, лі́кар міг би відві́дати мого́ ро́дича в ліка́рні.",
    "uaPron": "yakBI medsestRA napıSAla poviDOMlennya, Lİkar mih bı vidVİdatı moHO ROdıça v liKARni",
    "correctIndex": 2,
    "options": [
      {
        "en": "If the nurse would have written a message, the doctor could have visited my relative at the hospital.",
        "pron": "if dı nörs vud hev Rİtın ı MEsıc, dı DAKtır kud hev Vİzıtıd may RElıtıv et dı HAspıtıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had written' gelmelidir."
      },
      {
        "en": "If the nurse had wrote a message, the doctor could have visited my relative at the hospital.",
        "pron": "if dı nörs hed rout ı MEsıc, dı DAKtır kud hev Vİzıtıd may RElıtıv et dı HAspıtıl",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Fiilin 3. Hali (V3) Yerine V2 Kullanımı: 'write' fiilinin 3. hali 'wrote' değil 'written' biçimindedir."
      },
      {
        "en": "If the nurse had written a message, the doctor could have visited my relative at the hospital.",
        "pron": "if dı nörs hed Rİtın ı MEsıc, dı DAKtır kud hev Vİzıtıd may RElıtıv et dı HAspıtıl",
        "tag": "Past Possibility (could have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If the nurse had written a message, the doctor could visited my relative at the hospital.",
        "pron": "if dı nörs hed Rİtın ı MEsıc, dı DAKtır kud Vİzıtıd may RElıtıv et dı HAspıtıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'could' ile V3 ('visited') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If the nurse wrote a message, the doctor could visit my relative at the hospital.",
        "pron": "if dı nörs rout ı MEsıc, dı DAKtır kud Vİzıt may RElıtıv et dı HAspıtıl",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişte kaçırılmış bir imkanı anlatmak için 'had written / could have visited' gerekir."
      }
    ],
    "expTR": "Geçmişte gerçekleşmesi mümkün olan ancak gerçekleşmeyen bir imkanı anlatırken 'had + V3' ('had written') ve 'could have + V3' ('could have visited') kullanılır.",
    "expEN": "Use 'had + V3' ('had written') and 'could have + V3' ('could have visited') to express an unreal past ability or possibility.",
    "expUA": "Для вираження нереалізованої можливості в минулому вживайте 'had + V3' ('had written') та 'could have + V3' ('could have visited')."
  },
  {
    "level": "B1",
    "sentenceType": "REGRET",
    "category": "Olumsuz Koşul ve Sonuç (If + hadn't V3, wouldn't have V3)",
    "tr": "Yolcular bavullarını metroda bırakmamış olsalardı, pasaportlarını kaybetmezlerdi.",
    "ua": "Якби́ пасажи́ри не зали́шили свої́ валі́зи в метро́, вони́ б не загуби́ли свої́ паспорти́.",
    "uaPron": "yakBI pasaJIrı ne zaLIşılı svoYİ vaLİzı v metRO, voNI b ne zahuBIl svoYİ pasporTI",
    "correctIndex": 4,
    "options": [
      {
        "en": "If the passengers didn't leave their suitcases on the subway, they wouldn't lose their passports.",
        "pron": "if dı PEsıncırz DİDınt liiv deer SUUTkeysız on dı SABvey, dey VUDınt luuz deer PESports",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişte yaşanmış olumsuz bir olay için 'didn't leave / wouldn't lose' yerine 'hadn't left / wouldn't have lost' gerekir."
      },
      {
        "en": "If the passengers wouldn't have left their suitcases on the subway, they wouldn't have lost their passports.",
        "pron": "if dı PEsıncırz VUDınt hev left deer SUUTkeysız on dı SABvey, dey VUDınt hev lost deer PESports",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Olumsuz koşulda 'if' cümleciğinde 'wouldn't have' değil 'hadn't left' kullanılır."
      },
      {
        "en": "If the passengers hadn't leave their suitcases on the subway, they wouldn't have lost their passports.",
        "pron": "if dı PEsıncırz HEDınt liiv deer SUUTkeysız on dı SABvey, dey VUDınt hev lost deer PESports",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Fiilin 3. Hali (V3) Yerine Yalın Fiil Kullanımı: 'hadn't' sonrasında 'leave' değil V3 biçimi olan 'left' kullanılmalıdır."
      },
      {
        "en": "If the passengers hadn't left their suitcases on the subway, they wouldn't had lost their passports.",
        "pron": "if dı PEsıncırz HEDınt left deer SUUTkeysız on dı SABvey, dey VUDınt hed lost deer PESports",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'wouldn't' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('wouldn't have lost')."
      },
      {
        "en": "If the passengers hadn't left their suitcases on the subway, they wouldn't have lost their passports.",
        "pron": "if dı PEsıncırz HEDınt left deer SUUTkeysız on dı SABvey, dey VUDınt hev lost deer PESports",
        "tag": "Third Conditional (Regret)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişteki olumsuz bir koşul ve olumsuz sonucunu anlatırken 'hadn't + V3' ('hadn't left') ve 'wouldn't have + V3' ('wouldn't have lost') yapısı kullanılır.",
    "expEN": "Use 'hadn't + V3' ('hadn't left') and 'wouldn't have + V3' ('wouldn't have lost') for a negative past condition and negative result.",
    "expUA": "Для заперечної умови та заперечного результату в минулому вживайте 'hadn't + V3' ('hadn't left') та 'wouldn't have + V3' ('wouldn't have lost')."
  },
  {
    "level": "B1",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Şu Anki Hayali Durum - Tip 2)",
    "tr": "Oda arkadaşımın bugün daha fazla zamanı olsaydı, kütüphanede gönüllüye yardım ederdi.",
    "ua": "Якби́ мій сусі́д по кімна́ті мав бі́льше ча́су сього́дні, він би допомі́г волонте́ру в бібліоте́ці.",
    "uaPron": "yakBI miy suSİD po kimNAti mav BİLşe ÇAsu syoHODni, vin bı dopoMİH volonTEru v biblioTEtsi",
    "correctIndex": 1,
    "options": [
      {
        "en": "If my roommate had had more time today, he would have helped the volunteer at the library.",
        "pron": "if may RUUMmeyt hed hed moor taym tıDEY, hii vud hev helpt dı valınTİİR et dı LAYbreri",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: Cümle 'bugün' ('today') geçerli olmayan hayali bir durumu anlattığı için Tip 3 değil Tip 2 ('had / would help') kullanılır."
      },
      {
        "en": "If my roommate had more time today, he would help the volunteer at the library.",
        "pron": "if may RUUMmeyt hed moor taym tıDEY, hii vud help dı valınTİİR et dı LAYbreri",
        "tag": "Second Conditional (Tip 2)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If my roommate has more time today, he would help the volunteer at the library.",
        "pron": "if may RUUMmeyt hez moor taym tıDEY, hii vud help dı valınTİİR et dı LAYbreri",
        "tag": "Zaman Uyumu Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Şu anki hayali durumlarda (Second Conditional) 'if' cümleciği Geniş Zaman ('has') değil Past Simple ('had') ile kurulur."
      },
      {
        "en": "If my roommate would have more time today, he would help the volunteer at the library.",
        "pron": "if may RUUMmeyt vud hev moor taym tıDEY, hii vud help dı valınTİİR et dı LAYbreri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would' getirilmez ('had')."
      },
      {
        "en": "If my roommate had more time today, he would helped the volunteer at the library.",
        "pron": "if may RUUMmeyt hed moor taym tıDEY, hii vud helpt dı valınTİİR et dı LAYbreri",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'would' yardımcı fiilinden sonra fiil geçmiş zaman ('helped') değil yalın halde ('help') kullanılır."
      }
    ],
    "expTR": "Geçmişteki pişmanlıkların aksine, bugün ('today') geçerli olmayan hayali durumları anlatırken Second Conditional ('If + V2, would + V1') kullanılır.",
    "expEN": "Unlike past regrets, unreal situations happening 'today' require the Second Conditional ('If + V2, would + V1').",
    "expUA": "На відміну від жалю про минуле, для нереальних ситуацій сьогодення ('today') вживається Second Conditional ('If + V2, would + V1')."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş Zayıf Olasılık (If + had V3, might have V3)",
    "tr": "Garson yemeği daha erken getirmiş olsaydı, misafirler filmden önce akşam yemeğini yemiş olabilirlerdi.",
    "ua": "Якби́ офіціа́нт прині́с ї́жу рані́ше, го́сті б, можли́во, повече́ряли пе́ред фі́льмом.",
    "uaPron": "yakBI ofitsiANT prıNİS Yİju raNİşe, HOSti b, mojLIvo, poveÇEryalı PEred FİLmom",
    "correctIndex": 0,
    "options": [
      {
        "en": "If the waiter had brought the food earlier, the guests might have eaten dinner before the movie.",
        "pron": "if dı VEYtır hed broot dı fuud ÖÖRliır, dı gests mayt hev İİtın Dİnır biFOOR dı MUUvi",
        "tag": "Past Possibility (might have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If the waiter had brought the food earlier, the guests might have ate dinner before the movie.",
        "pron": "if dı VEYtır hed broot dı fuud ÖÖRliır, dı gests mayt hev eyt Dİnır biFOOR dı MUUvi",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Fiilin 3. Hali (V3) Yerine V2 Kullanımı: 'eat' fiilinin 3. hali 'ate' değil 'eaten' biçimindedir."
      },
      {
        "en": "If the waiter would have brought the food earlier, the guests might have eaten dinner before the movie.",
        "pron": "if dı VEYtır vud hev broot dı fuud ÖÖRliır, dı gests mayt hev İİtın Dİnır biFOOR dı MUUvi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would have' getirilmez ('had brought')."
      },
      {
        "en": "If the waiter had brought the food earlier, the guests might eaten dinner before the movie.",
        "pron": "if dı VEYtır hed broot dı fuud ÖÖRliır, dı gests mayt İİtın Dİnır biFOOR dı MUUvi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'might' ile V3 ('eaten') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If the waiter brought the food earlier, the guests might eat dinner before the movie.",
        "pron": "if dı VEYtır broot dı fuud ÖÖRliır, dı gests mayt iit Dİnır biFOOR dı MUUvi",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişte yaşanmış bir olayı anlatmak için 'had brought / might have eaten' yapısı gerekir."
      }
    ],
    "expTR": "Geçmişteki bir koşul gerçekleşseydi ortaya çıkabilecek zayıf olasılığı anlatmak için ana cümlede 'might have + V3' ('might have eaten') kullanılır.",
    "expEN": "Use 'might have + V3' ('might have eaten') in the main clause to express a past possibility that did not occur.",
    "expUA": "Для вираження можливої дії в минулому, яка так і не відбулася, у головному реченні вживається 'might have + V3' ('might have eaten')."
  },
  {
    "level": "B1",
    "sentenceType": "REGRET",
    "category": "Third Conditional (Wh- Soru - How would + S + have + V3)",
    "tr": "Doğum gününü unutmuş olsaydın kız kardeşin nasıl hissederdi?",
    "ua": "Як би почува́лася твоя́ сестра́, якби́ ти забу́в про її́ день наро́дження?",
    "uaPron": "yak bı poçuVAlasya tvoYA sesTRA, yakBI tı zaBUV pro yiYİ den naROJdennya",
    "correctIndex": 3,
    "options": [
      {
        "en": "How your sister would have felt if you had forgotten her birthday?",
        "pron": "hau yor SİStır vud hev felt if yuu hed fərGATın hör BÖRTHdey",
        "tag": "Soru Dizilimi Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'would' yardımcı fiili 'your sister' öznesinden önce gelmelidir ('How would your sister have felt')."
      },
      {
        "en": "How would your sister felt if you had forgotten her birthday?",
        "pron": "hau vud yor SİStır felt if yuu hed fərGATın hör BÖRTHdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Soru yapısında 'How would + özne' sonrasında 'have' atlanamaz ('have felt')."
      },
      {
        "en": "How would your sister have felt if you had forgot her birthday?",
        "pron": "hau vud yor SİStır hev felt if yuu hed fərGAT hör BÖRTHdey",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Fiilin 3. Hali (V3) Yerine V2 Kullanımı: 'forget' fiilinin 3. hali 'forgot' değil 'forgotten' biçimindedir."
      },
      {
        "en": "How would your sister have felt if you had forgotten her birthday?",
        "pron": "hau vud yor SİStır hev felt if yuu hed fərGATın hör BÖRTHdey",
        "tag": "Third Conditional (Wh-)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "How would your sister have felt if you would have forgotten her birthday?",
        "pron": "hau vud yor SİStır hev felt if yuu vud hev fərGATın hör BÖRTHdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Soru cümlesinde de 'if' yan cümleciği 'had forgotten' ile kurulmalıdır."
      }
    ],
    "expTR": "Geçmişe yönelik hayali duygu ve durum sorularında 'How + would + Özne + have + V3 + if + Özne + had + V3?' sırası takip edilir.",
    "expEN": "In past unreal questions asking about feelings or states, follow the order 'How + would + Subject + have + V3 + if + Subject + had + V3?'.",
    "expUA": "У спеціальних питаннях про почуття чи стан у нереальному минулому дотримуйтеся порядку слів 'How + would + Підмет + have + V3 + if + Підмет + had + V3?'."
  },
  // ========================================================================
  // B1 SEVİYESİ SORULAR — PAKET 8 (SORULAR: 36 - 40 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B1",
    "sentenceType": "REGRET",
    "category": "Pişmanlık / Kaçırılan Fırsat (If + had V3, would have V3)",
    "tr": "Yazar kitap hakkında daha açık konuşmuş olsaydı, okuyucular hikayeyi anlardı.",
    "ua": "Якби́ а́втор говори́в про кни́гу відверті́ше, читачі́ б зрозумі́ли істо́рію.",
    "uaPron": "yakBI AVtor hovoRIV pro KNIhu vidverTİşe, çıtaÇİ b zrozuMİlı isTOriyu",
    "correctIndex": 4,
    "options": [
      {
        "en": "If the teacher would have spoken more clearly about the book, the students would have understood the lesson.",
        "pron": "if dı Tİİçır vud hev SPOUkın moor KLİİrli ıBAUT dı buk, dı STUUdınts vud hev andırSTUD dı LEsın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had spoken' gelmelidir."
      },
      {
        "en": "If the teacher had spoke more clearly about the book, the students would have understood the lesson.",
        "pron": "if dı Tİİçır hed spouk moor KLİİrli ıBAUT dı buk, dı STUUdınts vud hev andırSTUD dı LEsın",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Fiilin 3. Hali (V3) Yerine V2 Kullanımı: 'speak' fiilinin 3. hali 'spoke' değil 'spoken' biçimindedir."
      },
      {
        "en": "If the teacher spoke more clearly about the book, the students would understand the lesson.",
        "pron": "if dı Tİİçır spouk moor KLİİrli ıBAUT dı buk, dı STUUdınts vud andırSTEND dı LEsın",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişteki bir dersi anlattığı için Tip 2 ('spoke / would understand') değil Tip 3 ('had spoken / would have understood') gerekir."
      },
      {
        "en": "If the teacher had spoken more clearly about the book, the students would understood the lesson.",
        "pron": "if dı Tİİçır hed SPOUkın moor KLİİrli ıBAUT dı buk, dı STUUdınts vud andırSTUD dı LEsın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'would' ile V3 ('understood') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If the teacher had spoken more clearly about the book, the students would have understood the lesson.",
        "pron": "if dı Tİİçır hed SPOUkın moor KLİİrli ıBAUT dı buk, dı STUUdınts vud hev andırSTUD dı LEsın",
        "tag": "Third Conditional (Regret)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişte gerçekleşmemiş bir koşul ve sonucunu anlatırken 'if' cümleciğinde 'had + V3' ('had spoken'), ana cümlede ise 'would have + V3' ('would have understood') kullanılır.",
    "expEN": "Use 'had + V3' ('had spoken') in the 'if' clause and 'would have + V3' ('would have understood') in the main clause for an unreal past condition and result.",
    "expUA": "Для нереальної умови та її результату в минулому вживайте 'had + V3' ('had spoken') у частині з 'if' та 'would have + V3' ('would have understood') у головній частині."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş İhtimal ve Yetenek (If + had V3, could have V3)",
    "tr": "Yönetici alışveriş merkezindeki kalabalığı fark etmiş olsaydı, yeni bir mağaza açabilirdi.",
    "ua": "Якби́ ме́неджер помі́тив на́товп у торго́вому це́нтрі, він би міг відкри́ти нови́й магази́н.",
    "uaPron": "yakBI MEnecer poMİtıv NAtovp u torHOvomu TSENtri, vin bı mih vidKRItı noVIY mahaZIN",
    "correctIndex": 0,
    "options": [
      {
        "en": "If the manager had noticed the crowd at the shopping mall, he could have opened a new store.",
        "pron": "if dı MEnıcır hed NOUtıst dı kraud et dı ŞAping mool, hii kud hev OUpınd ı nuu stoor",
        "tag": "Past Possibility (could have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If the manager would have noticed the crowd at the shopping mall, he could have opened a new store.",
        "pron": "if dı MEnıcır vud hev NOUtıst dı kraud et dı ŞAping mool, hii kud hev OUpınd ı nuu stoor",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had noticed' gelmelidir."
      },
      {
        "en": "If the manager had noticed the crowd at the shopping mall, he could opened a new store.",
        "pron": "if dı MEnıcır hed NOUtıst dı kraud et dı ŞAping mool, hii kud OUpınd ı nuu stoor",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'could' ile V3 ('opened') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If the manager noticed the crowd at the shopping mall, he could open a new store.",
        "pron": "if dı MEnıcır NOUtıst dı kraud et dı ŞAping mool, hii kud OUpın ı nuu stoor",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişte kaçırılmış bir iş imkanını anlatmak için 'had noticed / could have opened' gerekir."
      },
      {
        "en": "If the manager had noticed the crowd at the shopping mall, he could had opened a new store.",
        "pron": "if dı MEnıcır hed NOUtıst dı kraud et dı ŞAping mool, hii kud hed OUpınd ı nuu stoor",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could had' Çekim Hatası: 'could' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('could have opened')."
      }
    ],
    "expTR": "Geçmişte gerçekleşmesi mümkün olan ancak gerçekleşmeyen bir imkanı anlatırken 'had + V3' ('had noticed') ve 'could have + V3' ('could have opened') kullanılır.",
    "expEN": "Use 'had + V3' ('had noticed') and 'could have + V3' ('could have opened') to express an unreal past ability or possibility.",
    "expUA": "Для вираження нереалізованої можливості в минулому вживайте 'had + V3' ('had noticed') та 'could have + V3' ('could have opened')."
  },
  {
    "level": "B1",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Şu Anki Hayali Durum - Tip 2)",
    "tr": "Şu anda şehir merkezinde bir banka hesabım olsaydı, parayı hemen öderdim.",
    "ua": "Якби́ я мав ба́нківський раху́нок у це́нтрі мі́ста за́раз, я б заплати́в гро́ші нега́йно.",
    "uaPron": "yakBI ya mav BANkivskıy raHUnok u TSENtri MİSta ZAraz, ya b zaplaTIv HROşi neHAYno",
    "correctIndex": 2,
    "options": [
      {
        "en": "If I had had a bank account downtown right now, I would have paid the money today.",
        "pron": "if ay hed hed ı benk ıKAUNT daunTAUN rayt nau, ay vud hev peyd dı MAni tıDEY",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: Cümle 'şu anda' ('right now / today') geçerli olmayan hayali bir durumu anlattığı için Tip 3 değil Tip 2 ('had / would pay') kullanılır."
      },
      {
        "en": "If I have a bank account downtown right now, I would pay the money today.",
        "pron": "if ay hev ı benk ıKAUNT daunTAUN rayt nau, ay vud pey dı MAni tıDEY",
        "tag": "Zaman Uyumu Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Şu anki hayali durumlarda (Second Conditional) 'if' cümleciği Geniş Zaman ('have') değil Past Simple ('had') ile kurulur."
      },
      {
        "en": "If I had a bank account downtown right now, I would pay the money today.",
        "pron": "if ay hed ı benk ıKAUNT daunTAUN rayt nau, ay vud pey dı MAni tıDEY",
        "tag": "Second Conditional (Tip 2)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If I would have a bank account downtown right now, I would pay the money today.",
        "pron": "if ay vud hev ı benk ıKAUNT daunTAUN rayt nau, ay vud pey dı MAni tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would' getirilmez ('had')."
      },
      {
        "en": "If I had a bank account downtown right now, I would paid the money today.",
        "pron": "if ay hed ı benk ıKAUNT daunTAUN rayt nau, ay vud peyd dı MAni tıDEY",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'would' yardımcı fiilinden sonra fiil geçmiş zaman ('paid') değil yalın halde ('pay') kullanılır."
      }
    ],
    "expTR": "Geçmişteki pişmanlıkların aksine, şu anda ('right now / today') geçerli olmayan hayali durumları anlatırken Second Conditional ('If + V2, would + V1') kullanılır.",
    "expEN": "Unlike past regrets, unreal situations happening 'right now' or 'today' require the Second Conditional ('If + V2, would + V1').",
    "expUA": "На відміну від жалю про минуле, для нереальних ситуацій у теперішньому ('right now / today') вживається Second Conditional ('If + V2, would + V1')."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş Zayıf Olasılık (If + had V3, might have V3)",
    "tr": "Meslektaşım projeyi daha erken bitirmiş olsaydı, yeni bir fikri tartışmış olabilirdik.",
    "ua": "Якби́ мій коле́га заве́ршив проє́кт рані́ше, ми б, можли́во, обговори́ли нову́ іде́ю.",
    "uaPron": "yakBI miy koLEha zaVERşıv proYEKT raNİşe, mı b, mojLIvo, obhovoRIlı noVU iDEyu",
    "correctIndex": 1,
    "options": [
      {
        "en": "If my colleague would have finished the project earlier, we might have discussed a new idea.",
        "pron": "if may KAliig vud hev Fİnişt dı PRAcekt ÖÖRliır, vii mayt hev diSKAST ı nuu ayDİİa",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would have' getirilmez ('had finished')."
      },
      {
        "en": "If my colleague had finished the project earlier, we might have discussed a new idea.",
        "pron": "if may KAliig hed Fİnişt dı PRAcekt ÖÖRliır, vii mayt hev diSKAST ı nuu ayDİİa",
        "tag": "Past Possibility (might have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If my colleague had finished the project earlier, we might discussed a new idea.",
        "pron": "if may KAliig hed Fİnişt dı PRAcekt ÖÖRliır, vii mayt diSKAST ı nuu ayDİİa",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'might' ile V3 ('discussed') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If my colleague finished the project earlier, we might discuss a new idea.",
        "pron": "if may KAliig Fİnişt dı PRAcekt ÖÖRliır, vii mayt diSKAS ı nuu ayDİİa",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişte yaşanmış bir olayı anlatmak için 'had finished / might have discussed' yapısı gerekir."
      },
      {
        "en": "If my colleague had finished the project earlier, we might had discussed a new idea.",
        "pron": "if may KAliig hed Fİnişt dı PRAcekt ÖÖRliır, vii mayt hed diSKAST ı nuu ayDİİa",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'might had' Çekim Hatası: 'might' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılmalıdır ('might have discussed')."
      }
    ],
    "expTR": "Geçmişteki bir koşul gerçekleşseydi ortaya çıkabilecek zayıf olasılığı anlatmak için ana cümlede 'might have + V3' ('might have discussed') kullanılır.",
    "expEN": "Use 'might have + V3' ('might have discussed') in the main clause to express a past possibility that did not occur.",
    "expUA": "Для вираження можливої дії в минулому, яка так і не відбулася, у головному реченні вживається 'might have + V3' ('might have discussed')."
  },
  {
    "level": "B1",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Geçmişteki Hayali Sonuç - Tip 3)",
    "tr": "Amcam dün bahçeyi onarmış olsaydı, misafirler dışarıda dinlenirdi.",
    "ua": "Якби́ мій дя́дько полаго́див сад учо́ра, го́сті б відпочи́ли на сві́жому пові́трі.",
    "uaPron": "yakBI miy DYADko polaHOdıv sad uÇOra, HOSti b vidpoÇIlı na SVİjomu poVİtri",
    "correctIndex": 3,
    "options": [
      {
        "en": "If my uncle fixed the garden yesterday, the guests would rest in the living room.",
        "pron": "if may ANkıl fikst dı GAARdın YEStırdey, dı gests vud rest in dı Lİving ruum",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: 'yesterday' geçmişte tamamlanmış bir olayı belirttiği için Tip 2 ('fixed / would rest') değil Tip 3 ('had fixed / would have rested') gerekir."
      },
      {
        "en": "If my uncle would have fixed the garden yesterday, the guests would have rested in the living room.",
        "pron": "if may ANkıl vud hev fikst dı GAARdın YEStırdey, dı gests vud hev REStıd in dı Lİving ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would have' gelmez ('had fixed')."
      },
      {
        "en": "If my uncle had fixed the garden yesterday, the guests would rested in the living room.",
        "pron": "if may ANkıl hed fikst dı GAARdın YEStırdey, dı gests vud REStıd in dı Lİving ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'would' ile V3 ('rested') arasında 'have' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "If my uncle had fixed the garden yesterday, the guests would have rested in the living room.",
        "pron": "if may ANkıl hed fikst dı GAARdın YEStırdey, dı gests vud hev REStıd in dı Lİving ruum",
        "tag": "Third Conditional (Tip 3)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If my uncle had fixed the garden yesterday, the guests would had rested in the living room.",
        "pron": "if may ANkıl hed fikst dı GAARdın YEStırdey, dı gests vud hed REStıd in dı Lİving ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'would' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılmalıdır ('would have rested')."
      }
    ],
    "expTR": "Olay dün ('yesterday') yaşanıp bittiği için şimdiki hayali durum (Tip 2) yerine geçmiş hayali koşul olan Third Conditional ('had fixed / would have rested') kullanılır.",
    "expEN": "Because the event happened 'yesterday', use the Third Conditional ('had fixed / would have rested') rather than the Second Conditional.",
    "expUA": "Оскільки подія відбулася вчора ('yesterday'), замість Second Conditional вживайте Third Conditional ('had fixed / would have rested')."
  },
  // ========================================================================
  // B1 SEVİYESİ SORULAR — PAKET 9 (SORULAR: 41 - 45 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B1",
    "sentenceType": "REGRET",
    "category": "Olumsuz Koşul ve Sonuç (If + hadn't V3, wouldn't have V3)",
    "tr": "Yolcular tren istasyonunda uzun kuyrukta beklememiş olsalardı, biletlerini iade etmezlerdi.",
    "ua": "Якби́ пасажи́ри не чека́ли в до́вгій че́рзі на вокза́лі, вони́ б не скасува́ли свої́ квитки́.",
    "uaPron": "yakBI pasaJIrı ne çeKAlı v DOVhiy ÇERzi na vokZAli, voNI b ne skasuVAlı svoYİ kvıtKI",
    "correctIndex": 1,
    "options": [
      {
        "en": "If the passengers didn't wait in the long line at the train station, they wouldn't cancel their tickets.",
        "pron": "if dı PEsıncırz DİDınt veyt in dı long layn et dı treyn STEYşın, dey VUDınt KENsıl deer Tİkıts",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişte yaşanmış olumsuz bir olay için 'didn't wait / wouldn't cancel' yerine 'hadn't waited / wouldn't have canceled' gerekir."
      },
      {
        "en": "If the passengers hadn't waited in the long line at the train station, they wouldn't have canceled their tickets.",
        "pron": "if dı PEsıncırz HEDınt VEYtıd in dı long layn et dı treyn STEYşın, dey VUDınt hev KENsıld deer Tİkıts",
        "tag": "Third Conditional (Regret)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "If the passengers wouldn't have waited in the long line at the train station, they wouldn't have canceled their tickets.",
        "pron": "if dı PEsıncırz VUDınt hev VEYtıd in dı long layn et dı treyn STEYşın, dey VUDınt hev KENsıld deer Tİkıts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Olumsuz koşulda 'if' cümleciğinde 'wouldn't have' değil 'hadn't waited' kullanılır."
      },
      {
        "en": "If the passengers hadn't waited in the long line at the train station, they wouldn't canceled their tickets.",
        "pron": "if dı PEsıncırz HEDınt VEYtıd in dı long layn et dı treyn STEYşın, dey VUDınt KENsıld deer Tİkıts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'wouldn't' ile V3 ('canceled') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If the passengers hadn't waited in the long line at the train station, they wouldn't had canceled their tickets.",
        "pron": "if dı PEsıncırz HEDınt VEYtıd in dı long layn et dı treyn STEYşın, dey VUDınt hed KENsıld deer Tİkıts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'wouldn't' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('wouldn't have canceled')."
      }
    ],
    "expTR": "Geçmişteki olumsuz bir koşul ve olumsuz sonucunu anlatırken 'hadn't + V3' ('hadn't waited') ve 'wouldn't have + V3' ('wouldn't have canceled') yapısı kullanılır.",
    "expEN": "Use 'hadn't + V3' ('hadn't waited') and 'wouldn't have + V3' ('wouldn't have canceled') for a negative past condition and negative result.",
    "expUA": "Для заперечної умови та заперечного результату в минулому вживайте 'hadn't + V3' ('hadn't waited') та 'wouldn't have + V3' ('wouldn't have canceled')."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş İhtimal ve Yetenek (If + had V3, could have V3)",
    "tr": "Babam evin duvarını boyamış olsaydı, odanın görünümünü geliştirebilirdi.",
    "ua": "Якби́ мій ба́тько пофарбува́в сті́ну в буди́нку, він би міг покра́щити кімна́ту.",
    "uaPron": "yakBI miy BATko pofarbuVAV STİnu v buDINku, vin bı mih pokRAşçıtı kimNAtu",
    "correctIndex": 3,
    "options": [
      {
        "en": "If my father would have painted the house, he could have improved the room.",
        "pron": "if may FAdır vud hev PEYNtıd dı haus, hii kud hev imPRUUVD dı ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had painted' gelmelidir."
      },
      {
        "en": "If my father had painted the house, he could improved the room.",
        "pron": "if may FAdır hed PEYNtıd dı haus, hii kud imPRUUVD dı ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'could' ile V3 ('improved') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If my father painted the house, he could improve the room.",
        "pron": "if may FAdır PEYNtıd dı haus, hii kud imPRUUV dı ruum",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişte yaşanıp bitmiş bir olay için 'had painted / could have improved' yapısı gerekir."
      },
      {
        "en": "If my father had painted the house, he could have improved the room.",
        "pron": "if may FAdır hed PEYNtıd dı haus, hii kud hev imPRUUVD dı ruum",
        "tag": "Past Possibility (could have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If my father had painted the house, he could had improved the room.",
        "pron": "if may FAdır hed PEYNtıd dı haus, hii kud hed imPRUUVD dı ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could had' Çekim Hatası: 'could' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('could have improved')."
      }
    ],
    "expTR": "Geçmişte gerçekleşmesi mümkün olan ancak gerçekleşmeyen bir imkanı anlatırken 'had + V3' ('had painted') ve 'could have + V3' ('could have improved') kullanılır.",
    "expEN": "Use 'had + V3' ('had painted') and 'could have + V3' ('could have improved') to express an unreal past ability or possibility.",
    "expUA": "Для вираження нереалізованої можливості в минулому вживайте 'had + V3' ('had painted') та 'could have + V3' ('could have improved')."
  },
  {
    "level": "B1",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Genel / Şimdiki Hayali Durum - Tip 2)",
    "tr": "Spor salonu hafta sonu açık olsaydı, her sabah orada egzersiz yapardık.",
    "ua": "Якби́ спортза́л був відчи́нений на вихідни́х, ми б тренува́лися там щора́нку.",
    "uaPron": "yakBI sportZAL buv vidÇInenıy na vıhidNIH, mı b trenuVAlısya tam şçoRANku",
    "correctIndex": 0,
    "options": [
      {
        "en": "If the gym were open on the weekend, we would exercise there every morning.",
        "pron": "if dı cim vör OUpın on dı VİİKend, vii vud EKsırsayz deer EVri MOORning",
        "tag": "Second Conditional (Tip 2)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If the gym had been open on the weekend, we would have exercised there every morning.",
        "pron": "if dı cim hed bin OUpın on dı VİİKend, vii vud hev EKsırsayzd deer EVri MOORning",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: 'every morning' genel ve şu an geçerli olmayan hayali bir alışkanlığı anlattığı için Tip 3 değil Tip 2 ('were / would exercise') kullanılır."
      },
      {
        "en": "If the gym is open on the weekend, we would exercise there every morning.",
        "pron": "if dı cim iz OUpın on dı VİİKend, vii vud EKsırsayz deer EVri MOORning",
        "tag": "Zaman Uyumu Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Şu anki hayali durumlarda (Second Conditional) 'if' cümleciği Geniş Zaman ('is') değil Past Simple ('were') ile kurulur."
      },
      {
        "en": "If the gym would be open on the weekend, we would exercise there every morning.",
        "pron": "if dı cim vud bii OUpın on dı VİİKend, vii vud EKsırsayz deer EVri MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would' getirilmez ('were')."
      },
      {
        "en": "If the gym were open on the weekend, we would exercised there every morning.",
        "pron": "if dı cim vör OUpın on dı VİİKend, vii vud EKsırsayzd deer EVri MOORning",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'would' yardımcı fiilinden sonra fiil geçmiş zaman ('exercised') değil yalın halde ('exercise') kullanılır."
      }
    ],
    "expTR": "Geçmişteki tek seferlik pişmanlıkların aksine, genel ve şimdiki hayali alışkanlıkları ('every morning') anlatırken Second Conditional ('If + were/V2, would + V1') kullanılır.",
    "expEN": "Unlike one-time past regrets, general or present unreal habits ('every morning') require the Second Conditional ('If + were/V2, would + V1').",
    "expUA": "На відміну від жалю про минуле, для загальних нереальних звичок у теперішньому ('every morning') вживається Second Conditional ('If + were/V2, would + V1')."
  },
  {
    "level": "B1",
    "sentenceType": "REGRET",
    "category": "Third Conditional (Wh- Soru - What would + S + have + V3)",
    "tr": "Gönüllüler yeni bir kütüphane inşa etmiş olsalardı, komşular ne önerirdi?",
    "ua": "Що б запропонува́ли сусі́ди, якби́ волонте́ри збудува́ли нову́ бібліоте́ку?",
    "uaPron": "şço b zaproponuVAlı suSİdı, yakBI volonTErı zbuduVAlı noVU biblioTEku",
    "correctIndex": 4,
    "options": [
      {
        "en": "What the neighbors would have suggested if the volunteers had built a new library?",
        "pron": "vat dı NEYbırz vud hev sıCEStıd if dı valınTİİRZ hed bilt ı nuu LAYbreri",
        "tag": "Soru Dizilimi Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'would' yardımcı fiili 'the neighbors' öznesinden önce gelmelidir ('What would the neighbors have suggested')."
      },
      {
        "en": "What would the neighbors suggested if the volunteers had built a new library?",
        "pron": "vat vud dı NEYbırz sıCEStıd if dı valınTİİRZ hed bilt ı nuu LAYbreri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Soru yapısında 'What would + özne' sonrasında 'have' atlanamaz ('have suggested')."
      },
      {
        "en": "What would the neighbors have suggested if the volunteers had build a new library?",
        "pron": "vat vud dı NEYbırz hev sıCEStıd if dı valınTİİRZ hed bild ı nuu LAYbreri",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Fiilin 3. Hali (V3) Yerine Yalın Fiil Kullanımı: 'build' fiilinin 3. hali 'build' değil 'built' biçimindedir."
      },
      {
        "en": "What would the neighbors have suggested if the volunteers would have built a new library?",
        "pron": "vat vud dı NEYbırz hev sıCEStıd if dı valınTİİRZ vud hev bilt ı nuu LAYbreri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Soru cümlesinde de 'if' yan cümleciği 'had built' ile kurulmalıdır."
      },
      {
        "en": "What would the neighbors have suggested if the volunteers had built a new library?",
        "pron": "vat vud dı NEYbırz hev sıCEStıd if dı valınTİİRZ hed bilt ı nuu LAYbreri",
        "tag": "Third Conditional (Wh-)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişe yönelik hayali sorularda 'What + would + Özne + have + V3 + if + Özne + had + V3?' sırası takip edilir ve 'build' fiilinin 3. hali 'built' olarak kullanılır.",
    "expEN": "In past unreal questions, follow 'What + would + Subject + have + V3 + if + Subject + had + V3?' and use 'built' as the past participle of 'build'.",
    "expUA": "У спеціальних питаннях про нереальне минуле дотримуйтеся порядку слів 'What + would + Підмет + have + V3 + if + Підмет + had + V3?' і вживайте 'built'."
  },
  {
    "level": "B1",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Geçmişteki Hayali Sonuç - Tip 3)",
    "tr": "İş arkadaşım kahveyi masanın üzerinde tutmuş olsaydı, defterimi temizlerdim.",
    "ua": "Якби́ мій коле́га потри́мав ка́ву на столі́, я б почи́стив свій зо́шит.",
    "uaPron": "yakBI miy koLEha potRImav KAvu na stoLİ, ya b poÇIStıv sviy ZOşıt",
    "correctIndex": 2,
    "options": [
      {
        "en": "If my coworker held the coffee on the table, I would clean my book.",
        "pron": "if may KOUvörkır held dı KOfi on dı TEYbıl, ay vud kliin may buk",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: Geçmişte yaşanmış bir anı anlattığı için Tip 2 ('held / would clean') değil Tip 3 ('had held / would have cleaned') gerekir."
      },
      {
        "en": "If my coworker had hold the coffee on the table, I would have cleaned my book.",
        "pron": "if may KOUvörkır hed hould dı KOfi on dı TEYbıl, ay vud hev kliind may buk",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Fiilin 3. Hali (V3) Yerine Yalın Fiil Kullanımı: 'hold' fiilinin 3. hali 'hold' değil 'held' biçimindedir."
      },
      {
        "en": "If my coworker had held the coffee on the table, I would have cleaned my book.",
        "pron": "if may KOUvörkır hed held dı KOfi on dı TEYbıl, ay vud hev kliind may buk",
        "tag": "Third Conditional (Tip 3)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If my coworker would have held the coffee on the table, I would have cleaned my book.",
        "pron": "if may KOUvörkır vud hev held dı KOfi on dı TEYbıl, ay vud hev kliind may buk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would have' gelmez ('had held')."
      },
      {
        "en": "If my coworker had held the coffee on the table, I would had cleaned my book.",
        "pron": "if may KOUvörkır hed held dı KOfi on dı TEYbıl, ay vud hed kliind may buk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'would' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılmalıdır ('would have cleaned')."
      }
    ],
    "expTR": "Olay geçmişte yaşanıp bittiği için şimdiki hayali durum (Tip 2) yerine geçmiş hayali koşul olan Third Conditional ('had held / would have cleaned') kullanılır.",
    "expEN": "Because the event happened in the past, use the Third Conditional ('had held / would have cleaned') rather than the Second Conditional.",
    "expUA": "Оскільки подія відбулася в минулому, замість Second Conditional вживайте Third Conditional ('had held / would have cleaned')."
  },
  // ========================================================================
  // B1 SEVİYESİ SORULAR — PAKET 10 (SORULAR: 46 - 50 / B1 TAMAMLANDI!)
  // ========================================================================
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş İhtimal ve Yetenek (If + had V3, could have V3)",
    "tr": "Patronumuz planımızı daha erken desteklemiş olsaydı, hedefimize ulaşabilirdik.",
    "ua": "Якби́ наш бос підтри́мав наш план рані́ше, ми б моглѝ досягти́ на́шої мети́.",
    "uaPron": "yakBI naş bos pidTRImav naş plan raNİşe, mı b mohLI dosyahTI NAşoyi meTI",
    "correctIndex": 3,
    "options": [
      {
        "en": "If our boss would have supported our plan earlier, we could have reached our goal.",
        "pron": "if aur bos vud hev sıPORtıd aur plen ÖÖRliır, vii kud hev riiçt aur goul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had supported' gelmelidir."
      },
      {
        "en": "If our boss had supported our plan earlier, we could reached our goal.",
        "pron": "if aur bos hed sıPORtıd aur plen ÖÖRliır, vii kud riiçt aur goul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'could' ile V3 ('reached') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If our boss supported our plan earlier, we could reach our goal.",
        "pron": "if aur bos sıPORtıd aur plen ÖÖRliır, vii kud riiç aur goul",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişte yaşanıp bitmiş bir süreci anlattığı için 'had supported / could have reached' gerekir."
      },
      {
        "en": "If our boss had supported our plan earlier, we could have reached our goal.",
        "pron": "if aur bos hed sıPORtıd aur plen ÖÖRliır, vii kud hev riiçt aur goul",
        "tag": "Past Possibility (could have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If our boss had supported our plan earlier, we could had reached our goal.",
        "pron": "if aur bos hed sıPORtıd aur plen ÖÖRliır, vii kud hed riiçt aur goul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could had' Çekim Hatası: 'could' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('could have reached')."
      }
    ],
    "expTR": "Geçmişte gerçekleşmesi mümkün olan ancak gerçekleşmeyen bir imkanı anlatırken 'had + V3' ('had supported') ve 'could have + V3' ('could have reached') kullanılır.",
    "expEN": "Use 'had + V3' ('had supported') and 'could have + V3' ('could have reached') to express an unreal past ability or possibility.",
    "expUA": "Для вираження нереалізованої можливості в минулому вживайте 'had + V3' ('had supported') та 'could have + V3' ('could have reached')."
  },
  {
    "level": "B1",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Genel / Şimdiki Hayali Durum - Tip 2)",
    "tr": "Takım arkadaşım her gün stadyumda antrenman yapsaydı, oyunu kazanırdı.",
    "ua": "Якби́ мій това́риш по кома́нді тренува́вся на стадіо́ні щодня́, він би ви́грав гру.",
    "uaPron": "yakBI miy toVArış po koMANdi trenuVAVsya na stadiOni şçodNYA, vin bı VIhrav hru",
    "correctIndex": 1,
    "options": [
      {
        "en": "If my teammate had trained at the stadium every day, he would have won the game.",
        "pron": "if may TİİMmeyt hed treynd et dı STEYdiım EVri dey, hii vud hev van dı geym",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: 'every day' genel ve şu an geçerli olmayan hayali bir durumu gösterdiği için Tip 3 değil Tip 2 ('trained / would win') kullanılır."
      },
      {
        "en": "If my teammate trained at the stadium every day, he would win the game.",
        "pron": "if may TİİMmeyt treynd et dı STEYdiım EVri dey, hii vud vin dı geym",
        "tag": "Second Conditional (Tip 2)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If my teammate trains at the stadium every day, he would win the game.",
        "pron": "if may TİİMmeyt treynz et dı STEYdiım EVri dey, hii vud vin dı geym",
        "tag": "Zaman Uyumu Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Şu anki hayali durumlarda (Second Conditional) 'if' cümleciği Geniş Zaman ('trains') değil Past Simple ('trained') ile kurulur."
      },
      {
        "en": "If my teammate would train at the stadium every day, he would win the game.",
        "pron": "if may TİİMmeyt vud treyn et dı STEYdiım EVri dey, hii vud vin dı geym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would' getirilmez ('trained')."
      },
      {
        "en": "If my teammate trained at the stadium every day, he would won the game.",
        "pron": "if may TİİMmeyt treynd et dı STEYdiım EVri dey, hii vud van dı geym",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'would' yardımcı fiilinden sonra fiil geçmiş zaman ('won') değil yalın halde ('win') kullanılır."
      }
    ],
    "expTR": "Geçmişteki tek seferlik pişmanlıkların aksine, genel ve şimdiki hayali durumları ('every day') ifade ederken Second Conditional ('If + V2, would + V1') kullanılır.",
    "expEN": "Unlike one-time past regrets, general or present unreal situations ('every day') require the Second Conditional ('If + V2, would + V1').",
    "expUA": "На відміну від жалю про минуле, для загальних нереальних ситуацій у теперішньому ('every day') вживається Second Conditional ('If + V2, would + V1')."
  },
  {
    "level": "B1",
    "sentenceType": "REGRET",
    "category": "Olumsuz Koşul ve Sonuç (If + hadn't V3, wouldn't have V3)",
    "tr": "Annem cüzdanını evde unutmamış olsaydı, teyzemden borç para almazdı.",
    "ua": "Якби́ моя́ ма́ма не забу́ла гамане́ць вдо́ма, вона́ б не позича́ла гро́ші у ті́тки.",
    "uaPron": "yakBI moYA MAma ne zaBUla hamaNETS VDOma, voNA b ne pozıÇAla HROşi u TİTki",
    "correctIndex": 4,
    "options": [
      {
        "en": "If my mother didn't forget her wallet at home, she wouldn't borrow money from my aunt.",
        "pron": "if may MAdır DİDınt fərGET hör VAlıt et houm, şii VUDınt BArou MAni fram may ent",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişte yaşanmış olumsuz bir olay için 'didn't forget / wouldn't borrow' yerine 'hadn't forgotten / wouldn't have borrowed' gerekir."
      },
      {
        "en": "If my mother wouldn't have forgotten her wallet at home, she wouldn't have borrowed money from my aunt.",
        "pron": "if may MAdır VUDınt hev fərGATın hör VAlıt et houm, şii VUDınt hev BAroud MAni fram may ent",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Olumsuz koşulda 'if' cümleciğinde 'wouldn't have' değil 'hadn't forgotten' kullanılır."
      },
      {
        "en": "If my mother hadn't forgot her wallet at home, she wouldn't have borrowed money from my aunt.",
        "pron": "if may MAdır HEDınt fərGAT hör VAlıt et houm, şii VUDınt hev BAroud MAni fram may ent",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Fiilin 3. Hali (V3) Yerine V2 Kullanımı: 'forget' fiilinin 3. hali 'forgot' değil 'forgotten' biçimindedir."
      },
      {
        "en": "If my mother hadn't forgotten her wallet at home, she wouldn't had borrowed money from my aunt.",
        "pron": "if may MAdır HEDınt fərGATın hör VAlıt et houm, şii VUDınt hed BAroud MAni fram may ent",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'wouldn't' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('wouldn't have borrowed')."
      },
      {
        "en": "If my mother hadn't forgotten her wallet at home, she wouldn't have borrowed money from my aunt.",
        "pron": "if may MAdır HEDınt fərGATın hör VAlıt et houm, şii VUDınt hev BAroud MAni fram may ent",
        "tag": "Third Conditional (Regret)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişteki olumsuz bir koşul ve olumsuz sonucunu anlatırken 'hadn't + V3' ('hadn't forgotten') ve 'wouldn't have + V3' ('wouldn't have borrowed') yapısı kullanılır.",
    "expEN": "Use 'hadn't + V3' ('hadn't forgotten') and 'wouldn't have + V3' ('wouldn't have borrowed') for a negative past condition and negative result.",
    "expUA": "Для заперечної умови та заперечного результату в минулому вживайте 'hadn't + V3' ('hadn't forgotten') та 'wouldn't have + V3' ('wouldn't have borrowed')."
  },
  {
    "level": "B1",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş Zayıf Olasılık (If + had V3, might have V3)",
    "tr": "Turist pasaportunu sırt çantasında aramış olsaydı, onu dün bulmuş olabilirdi.",
    "ua": "Якби́ тури́ст пошука́в свій па́спорт у рюкзаку́, він би, можли́во, знайшо́в його́ вчо́ра.",
    "uaPron": "yakBI tuRIST poşuKAV sviy PASport u ryukzaKU, vin bı, mojLIvo, znayŞOV yoHO VÇOra",
    "correctIndex": 0,
    "options": [
      {
        "en": "If the tourist had searched for his passport in his backpack, he might have found it yesterday.",
        "pron": "if dı TUUrıst hed sörçt for hiz PESport in hiz BEKpek, hii mayt hev faund it YEStırdey",
        "tag": "Past Possibility (might have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If the tourist would have searched for his passport in his backpack, he might have found it yesterday.",
        "pron": "if dı TUUrıst vud hev sörçt for hiz PESport in hiz BEKpek, hii mayt hev faund it YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would have' getirilmez ('had searched')."
      },
      {
        "en": "If the tourist had searched for his passport in his backpack, he might found it yesterday.",
        "pron": "if dı TUUrıst hed sörçt for hiz PESport in hiz BEKpek, hii mayt faund it YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'might' ile V3 ('found') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If the tourist searched for his passport in his backpack, he might find it yesterday.",
        "pron": "if dı TUUrıst sörçt for hiz PESport in hiz BEKpek, hii mayt faynd it YEStırdey",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: 'yesterday' geçmiş zamanı gösterdiği için 'had searched / might have found' yapısı gerekir."
      },
      {
        "en": "If the tourist had searched for his passport in his backpack, he might had found it yesterday.",
        "pron": "if dı TUUrıst hed sörçt for hiz PESport in hiz BEKpek, hii mayt hed faund it YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'might had' Çekim Hatası: 'might' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılmalıdır ('might have found')."
      }
    ],
    "expTR": "Geçmişteki bir koşul gerçekleşseydi ortaya çıkabilecek zayıf olasılığı anlatmak için ana cümlede 'might have + V3' ('might have found') kullanılır.",
    "expEN": "Use 'might have + V3' ('might have found') in the main clause to express a past possibility that did not occur.",
    "expUA": "Для вираження можливої дії в минулому, яка так і не відбулася, у головному реченні вживається 'might have + V3' ('might have found')."
  },
  {
    "level": "B1",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Geçmişteki Hayali Sonuç - Tip 3)",
    "tr": "Arkadaşım hatanın nedenini fark etmiş olsaydı, bunu yöneticiye açıklardı.",
    "ua": "Якби́ мій друг усвідо́мив причи́ну по́милки, він би поясни́в це ме́неджеру.",
    "uaPron": "yakBI miy druh usviDOmıv prıÇInu POmılkı, vin bı poyasNIV tse MEneceru",
    "correctIndex": 2,
    "options": [
      {
        "en": "If my friend recognized the reason for the mistake, he would explain it to the manager.",
        "pron": "if may frend REkıgnayzd dı Rİİzın for dı mısTEYK, hii vud iksPLEYN it tuu dı MEnıcır",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: Geçmişte tamamlanmış bir durumu anlattığı için Tip 2 ('recognized / would explain') değil Tip 3 ('had recognized / would have explained') gerekir."
      },
      {
        "en": "If my friend would have recognized the reason for the mistake, he would have explained it to the manager.",
        "pron": "if may frend vud hev REkıgnayzd dı Rİİzın for dı mısTEYK, hii vud hev iksPLEYND it tuu dı MEnıcır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would have' gelmez ('had recognized')."
      },
      {
        "en": "If my friend had recognized the reason for the mistake, he would have explained it to the manager.",
        "pron": "if may frend hed REkıgnayzd dı Rİİzın for dı mısTEYK, hii vud hev iksPLEYND it tuu dı MEnıcır",
        "tag": "Third Conditional (Tip 3)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If my friend had recognized the reason for the mistake, he would explained it to the manager.",
        "pron": "if may frend hed REkıgnayzd dı Rİİzın for dı mısTEYK, hii vud iksPLEYND it tuu dı MEnıcır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'would' ile V3 ('explained') arasında 'have' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "If my friend had recognized the reason for the mistake, he would had explained it to the manager.",
        "pron": "if may frend hed REkıgnayzd dı Rİİzın for dı mısTEYK, hii vud hed iksPLEYND it tuu dı MEnıcır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'would' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılmalıdır ('would have explained')."
      }
    ],
    "expTR": "Olay geçmişte yaşanıp bittiği için şimdiki hayali durum (Tip 2) yerine geçmiş hayali koşul olan Third Conditional ('had recognized / would have explained') kullanılır.",
    "expEN": "Because the event happened in the past, use the Third Conditional ('had recognized / would have explained') rather than the Second Conditional.",
    "expUA": "Оскільки подія відбулася в минулому, замість Second Conditional вживайте Third Conditional ('had recognized / would have explained')."
  },
  // ========================================================================
  // B2 SEVİYESİ SORULAR — PAKET 1 (SORULAR: 01 - 05 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B2",
    "sentenceType": "REGRET",
    "category": "Pişmanlık / Kaçırılan Fırsat (If + had V3, would have V3)",
    "tr": "Organizatörler şiddetli fırtınayı önceden öngörmüş olsalardı, açık hava konserini ertelerlerdi.",
    "ua": "Якби́ організа́тори передба́чили си́льний шторм, вони́ б перенесли́ конце́рт просто не́ба.",
    "uaPron": "yakBI orhaniZAtorı peredBAçılı SILnıy ştorm, voNI b perenesLI konTSERT PROSto NEba",
    "correctIndex": 2,
    "options": [
      {
        "en": "If the organizers would have anticipated the severe storm, they would have postponed the outdoor concert.",
        "pron": "if di OORgınayzırz vud hev enTİsıpeytıd dı sıVİİR stoorm, dey vud hev poustPOUND di AUTdoor KANsırt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had anticipated' gelmelidir."
      },
      {
        "en": "If the organizers anticipated the severe storm, they would postpone the outdoor concert.",
        "pron": "if di OORgınayzırz enTİsıpeytıd dı sıVİİR stoorm, dey vud poustPOUN di AUTdoor KANsırt",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Olay geçmişte yaşanıp bittiği için Tip 2 ('anticipated / would postpone') değil Tip 3 ('had anticipated / would have postponed') gerekir."
      },
      {
        "en": "If the organizers had anticipated the severe storm, they would have postponed the outdoor concert.",
        "pron": "if di OORgınayzırz hed enTİsıpeytıd dı sıVİİR stoorm, dey vud hev poustPOUND di AUTdoor KANsırt",
        "tag": "Third Conditional (Regret)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "If the organizers had anticipated the severe storm, they would postponed the outdoor concert.",
        "pron": "if di OORgınayzırz hed enTİsıpeytıd dı sıVİİR stoorm, dey vud poustPOUND di AUTdoor KANsırt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'would' ile V3 ('postponed') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If the organizers had anticipated the severe storm, they would had postponed the outdoor concert.",
        "pron": "if di OORgınayzırz hed enTİsıpeytıd dı sıVİİR stoorm, dey vud hed poustPOUND di AUTdoor KANsırt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'would' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('would have postponed')."
      }
    ],
    "expTR": "Geçmişte gerçekleşmemiş bir koşul ve sonucunu anlatırken 'if' cümleciğinde 'had + V3' ('had anticipated'), ana cümlede ise 'would have + V3' ('would have postponed') kullanılır.",
    "expEN": "Use 'had + V3' ('had anticipated') in the 'if' clause and 'would have + V3' ('would have postponed') in the main clause for an unreal past condition and result.",
    "expUA": "Для нереальної умови та її результату в минулому вживайте 'had + V3' ('had anticipated') у частині з 'if' та 'would have + V3' ('would have postponed') у головній частині."
  },
  {
    "level": "B2",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş İhtimal ve Yetenek (If + had V3, could have V3)",
    "tr": "Tedarikçi şartları daha erken müzakere etmiş olsaydı, bütçeyi aşmadan bir uzlaşmaya varabilirdik.",
    "ua": "Якби́ постача́льник обговори́в умо́ви рані́ше, ми б моглѝ досягти́ компромі́су без переви́щення бюдже́ту.",
    "uaPron": "yakBI postaÇALnık obhovoRIV uMOvı raNİşe, mı b mohLI dosyahTI komproMİsu bez pereVIşçennya byudJETu",
    "correctIndex": 4,
    "options": [
      {
        "en": "If the supplier would have negotiated the terms earlier, we could have reached a compromise without exceeding the budget.",
        "pron": "if dı sıPLAYır vud hev nıGOUşieytıd dı törmz ÖÖRliır, vii kud hev riiçt ı KAMprımayz viDAUT ikSİİding dı BAcıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had negotiated' gelmelidir."
      },
      {
        "en": "If the supplier had negotiated the terms earlier, we could reach a compromise without exceeding the budget.",
        "pron": "if dı sıPLAYır hed nıGOUşieytıd dı törmz ÖÖRliır, vii kud riiç ı KAMprımayz viDAUT ikSİİding dı BAcıt",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki bir imkanı anlatırken 'could + V1' ('could reach') yerine 'could have + V3' ('could have reached') kullanılmalıdır."
      },
      {
        "en": "If the supplier had negotiated the terms earlier, we could reached a compromise without exceeding the budget.",
        "pron": "if dı sıPLAYır hed nıGOUşieytıd dı törmz ÖÖRliır, vii kud riiçt ı KAMprımayz viDAUT ikSİİding dı BAcıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'could' ile V3 ('reached') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If the supplier had negotiated the terms earlier, we could had reached a compromise without exceeding the budget.",
        "pron": "if dı sıPLAYır hed nıGOUşieytıd dı törmz ÖÖRliır, vii kud hed riiçt ı KAMprımayz viDAUT ikSİİding dı BAcıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could had' Çekim Hatası: 'could' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('could have reached')."
      },
      {
        "en": "If the supplier had negotiated the terms earlier, we could have reached a compromise without exceeding the budget.",
        "pron": "if dı sıPLAYır hed nıGOUşieytıd dı törmz ÖÖRliır, vii kud hev riiçt ı KAMprımayz viDAUT ikSİİding dı BAcıt",
        "tag": "Past Possibility (could have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişte gerçekleşmesi mümkün olan ancak gerçekleşmeyen bir imkanı anlatırken 'had + V3' ('had negotiated') ve 'could have + V3' ('could have reached') kullanılır.",
    "expEN": "Use 'had + V3' ('had negotiated') and 'could have + V3' ('could have reached') to express an unreal past ability or possibility.",
    "expUA": "Для вираження нереалізованої можливості в минулому вживайте 'had + V3' ('had negotiated') та 'could have + V3' ('could have reached')."
  },
  {
    "level": "B2",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Şu Anki Hayali Durum - Tip 2)",
    "tr": "Şu anda daha esnek bir çalışma programım olsaydı, yabancı bir ülkeye taşınmayı düşünürdüm.",
    "ua": "Якби́ я мав більш гнучки́й робо́чий гра́фік за́раз, я б розгля́нув переї́зд до і́ншої краї́ни.",
    "uaPron": "yakBI ya mav bilş hnuçKIY roBOçıy HRAfik ZAraz, ya b rozHLYAnuv pereYİZD do İNşoyi kraYInı",
    "correctIndex": 0,
    "options": [
      {
        "en": "If I had a more flexible work schedule right now, I would consider relocating to a foreign country.",
        "pron": "if ay hed ı moor FLEKsıbıl vörk SKEcuul rayt nau, ay vud kınSİdır riiLOUkeyting tuu ı FORın KANtri",
        "tag": "Second Conditional (Tip 2)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If I had had a more flexible work schedule right now, I would have considered relocating to a foreign country.",
        "pron": "if ay hed hed ı moor FLEKsıbıl vörk SKEcuul rayt nau, ay vud hev kınSİdırd riiLOUkeyting tuu ı FORın KANtri",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: Cümle 'şu anda' ('right now') geçerli olmayan hayali bir durumu anlattığı için Tip 3 değil Tip 2 ('had / would consider') kullanılır."
      },
      {
        "en": "If I have a more flexible work schedule right now, I would consider relocating to a foreign country.",
        "pron": "if ay hev ı moor FLEKsıbıl vörk SKEcuul rayt nau, ay vud kınSİdır riiLOUkeyting tuu ı FORın KANtri",
        "tag": "Zaman Uyumu Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Şu anki hayali durumlarda (Second Conditional) 'if' cümleciği Geniş Zaman ('have') değil Past Simple ('had') ile kurulur."
      },
      {
        "en": "If I would have a more flexible work schedule right now, I would consider relocating to a foreign country.",
        "pron": "if ay vud hev ı moor FLEKsıbıl vörk SKEcuul rayt nau, ay vud kınSİdır riiLOUkeyting tuu ı FORın KANtri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would' getirilmez ('had')."
      },
      {
        "en": "If I had a more flexible work schedule right now, I would considered relocating to a foreign country.",
        "pron": "if ay hed ı moor FLEKsıbıl vörk SKEcuul rayt nau, ay vud kınSİdırd riiLOUkeyting tuu ı FORın KANtri",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'would' yardımcı fiilinden sonra fiil geçmiş zaman ('considered') değil yalın halde ('consider') kullanılır."
      }
    ],
    "expTR": "Geçmişteki pişmanlıkların aksine, şu anda ('right now') geçerli olmayan hayali durumları anlatırken Second Conditional ('If + V2, would + V1') kullanılır.",
    "expEN": "Unlike past regrets, unreal situations happening 'right now' require the Second Conditional ('If + V2, would + V1').",
    "expUA": "На відміну від жалю про минуле, для нереальних ситуацій у теперішньому ('right now') вживається Second Conditional ('If + V2, would + V1')."
  },
  {
    "level": "B2",
    "sentenceType": "REGRET",
    "category": "Olumsuz Koşul ve Sonuç (If + hadn't V3, wouldn't have V3)",
    "tr": "Muhasebeci bakiyeyi yanlışlıkla çekmemiş olsaydı, müşteri başvuruyu iptal etmezdi.",
    "ua": "Якби́ бухга́лтер випадко́во не зняв ко́шти, кліє́нт не скасува́в би зая́вку.",
    "uaPron": "yakBI buhHALter vıpadKOvo ne znyav KOŞtı, kliYENT ne skasuVAV bı zaYAVku",
    "correctIndex": 3,
    "options": [
      {
        "en": "If the accountant didn't accidentally withdraw the funds, the client wouldn't cancel the application.",
        "pron": "if di ıKAUNtınt DİDınt eksıDENTli vitDROO dı fandz, dı KLAYınt VUDınt KENsıl di eplıKEYşın",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişte yaşanmış olumsuz bir olay için 'didn't withdraw / wouldn't cancel' yerine 'hadn't withdrawn / wouldn't have canceled' gerekir."
      },
      {
        "en": "If the accountant wouldn't have accidentally withdrawn the funds, the client wouldn't have canceled the application.",
        "pron": "if di ıKAUNtınt VUDınt hev eksıDENTli vitDROON dı fandz, dı KLAYınt VUDınt hev KENsıld di eplıKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Olumsuz koşulda 'if' cümleciğinde 'wouldn't have' değil 'hadn't withdrawn' kullanılır."
      },
      {
        "en": "If the accountant hadn't accidentally withdrew the funds, the client wouldn't have canceled the application.",
        "pron": "if di ıKAUNtınt HEDınt eksıDENTli vitDRUU dı fandz, dı KLAYınt VUDınt hev KENsıld di eplıKEYşın",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Fiilin 3. Hali (V3) Yerine V2 Kullanımı: 'withdraw' fiilinin 3. hali 'withdrew' değil 'withdrawn' biçimindedir."
      },
      {
        "en": "If the accountant hadn't accidentally withdrawn the funds, the client wouldn't have canceled the application.",
        "pron": "if di ıKAUNtınt HEDınt eksıDENTli vitDROON dı fandz, dı KLAYınt VUDınt hev KENsıld di eplıKEYşın",
        "tag": "Third Conditional (Regret)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "If the accountant hadn't accidentally withdrawn the funds, the client wouldn't had canceled the application.",
        "pron": "if di ıKAUNtınt HEDınt eksıDENTli vitDROON dı fandz, dı KLAYınt VUDınt hed KENsıld di eplıKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'wouldn't' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('wouldn't have canceled')."
      }
    ],
    "expTR": "Geçmişteki olumsuz bir koşul ve olumsuz sonucunu anlatırken 'hadn't + V3' ('hadn't withdrawn') ve 'wouldn't have + V3' ('wouldn't have canceled') yapısı kullanılır.",
    "expEN": "Use 'hadn't + V3' ('hadn't withdrawn') and 'wouldn't have + V3' ('wouldn't have canceled') for a negative past condition and negative result.",
    "expUA": "Для заперечної умови та заперечного результату в минулому вживайте 'hadn't + V3' ('hadn't withdrawn') та 'wouldn't have + V3' ('wouldn't have canceled')."
  },
  {
    "level": "B2",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş Zayıf Olasılık (If + had V3, might have V3)",
    "tr": "Danışman teslim tarihini netleştirmiş olsaydı, ekip alternatif bir yaklaşım benimsemiş olabilirdi.",
    "ua": "Якби́ консульта́нт уточни́в кра́йній те́рмін, кома́нда, можли́во, обра́ла б альтернати́вний підхі́д.",
    "uaPron": "yakBI konsulTANT utoçNIV KRAYniy TERmin, koMANda, mojLIvo, obRAla b alternaTIVnıy pidHİD",
    "correctIndex": 1,
    "options": [
      {
        "en": "If the consultant would have clarified the deadline, the team might have adopted an alternative approach.",
        "pron": "if dı kınSALtınt vud hev KLErıfayd dı DEDlayn, dı tiim mayt hev ıDAPtıd en oolTÖRnıtıv ıPROUÇ",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would have' getirilmez ('had clarified')."
      },
      {
        "en": "If the consultant had clarified the deadline, the team might have adopted an alternative approach.",
        "pron": "if dı kınSALtınt hed KLErıfayd dı DEDlayn, dı tiim mayt hev ıDAPtıd en oolTÖRnıtıv ıPROUÇ",
        "tag": "Past Possibility (might have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If the consultant had clarified the deadline, the team might adopted an alternative approach.",
        "pron": "if dı kınSALtınt hed KLErıfayd dı DEDlayn, dı tiim mayt ıDAPtıd en oolTÖRnıtıv ıPROUÇ",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'might' ile V3 ('adopted') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If the consultant clarified the deadline, the team might adopt an alternative approach.",
        "pron": "if dı kınSALtınt KLErıfayd dı DEDlayn, dı tiim mayt ıDAPT en oolTÖRnıtıv ıPROUÇ",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişte yaşanmış bir durumu anlattığı için 'had clarified / might have adopted' yapısı gerekir."
      },
      {
        "en": "If the consultant had clarified the deadline, the team might had adopted an alternative approach.",
        "pron": "if dı kınSALtınt hed KLErıfayd dı DEDlayn, dı tiim mayt hed ıDAPtıd en oolTÖRnıtıv ıPROUÇ",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'might had' Çekim Hatası: 'might' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılmalıdır ('might have adopted')."
      }
    ],
    "expTR": "Geçmişteki bir koşul gerçekleşseydi ortaya çıkabilecek zayıf olasılığı anlatmak için ana cümlede 'might have + V3' ('might have adopted') kullanılır.",
    "expEN": "Use 'might have + V3' ('might have adopted') in the main clause to express a past possibility that did not occur.",
    "expUA": "Для вираження можливої дії в минулому, яка так і не відбулася, у головному реченні вживається 'might have + V3' ('might have adopted')."
  },
  // ========================================================================
  // B2 SEVİYESİ SORULAR — PAKET 2 (SORULAR: 06 - 10 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B2",
    "sentenceType": "REGRET",
    "category": "Pişmanlık / Kaçırılan Fırsat (If + had V3, would have V3)",
    "tr": "Otel müdürü şikayeti derhal kabul etmiş olsaydı, misafirler kısmi geri ödemeyi kabul ederdi.",
    "ua": "Якби́ ме́неджер готе́лю нега́йно визна́в ска́ргу, го́сті б пого́дилися на частко́ве відшкодува́ння.",
    "uaPron": "yakBI MEnecer hoTElyu neHAYno vızNAV SKARhu, HOSti b poHOdılısya na çastKOve vidşkoduVANnya",
    "correctIndex": 4,
    "options": [
      {
        "en": "If the hotel manager would have acknowledged the complaint immediately, the guests would have accepted a partial refund.",
        "pron": "if dı houTEL MEnıcır vud hev ekNAlicd dı kımPLEYNT iMİİdiıtli, dı gests vud hev ekSEPtıd ı PARşıl Rİİfand",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had acknowledged' gelmelidir."
      },
      {
        "en": "If the hotel manager acknowledged the complaint immediately, the guests would accept a partial refund.",
        "pron": "if dı houTEL MEnıcır ekNAlicd dı kımPLEYNT iMİİdiıtli, dı gests vud ekSEPT ı PARşıl Rİİfand",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Olay geçmişte yaşanıp bittiği için Tip 2 ('acknowledged / would accept') değil Tip 3 ('had acknowledged / would have accepted') gerekir."
      },
      {
        "en": "If the hotel manager had acknowledged the complaint immediately, the guests would accepted a partial refund.",
        "pron": "if dı houTEL MEnıcır hed ekNAlicd dı kımPLEYNT iMİİdiıtli, dı gests vud ekSEPtıd ı PARşıl Rİİfand",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'would' ile V3 ('accepted') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If the hotel manager had acknowledged the complaint immediately, the guests would had accepted a partial refund.",
        "pron": "if dı houTEL MEnıcır hed ekNAlicd dı kımPLEYNT iMİİdiıtli, dı gests vud hed ekSEPtıd ı PARşıl Rİİfand",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'would' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('would have accepted')."
      },
      {
        "en": "If the hotel manager had acknowledged the complaint immediately, the guests would have accepted a partial refund.",
        "pron": "if dı houTEL MEnıcır hed ekNAlicd dı kımPLEYNT iMİİdiıtli, dı gests vud hev ekSEPtıd ı PARşıl Rİİfand",
        "tag": "Third Conditional (Regret)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişte gerçekleşmemiş bir koşul ve sonucunu anlatırken 'if' cümleciğinde 'had + V3' ('had acknowledged'), ana cümlede ise 'would have + V3' ('would have accepted') kullanılır.",
    "expEN": "Use 'had + V3' ('had acknowledged') in the 'if' clause and 'would have + V3' ('would have accepted') in the main clause for an unreal past condition and result.",
    "expUA": "Для нереальної умови та її результату в минулому вживайте 'had + V3' ('had acknowledged') у частині з 'if' та 'would have + V3' ('would have accepted') у головній частині."
  },
  {
    "level": "B2",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Şu Anki Hayali Durum - Tip 2)",
    "tr": "Kız kardeşim şu anda yeterli liderlik deneyimine sahip olsaydı, kıdemli pozisyona başvururdu.",
    "ua": "Якби́ моя́ сестра́ ма́ла доста́тній до́свід лі́дерства за́раз, вона́ б подала́ зая́вку на керівну́ поса́ду.",
    "uaPron": "yakBI moYA sesTRA MAla dosTATniy DOSvid Lİderstva ZAraz, voNA b podaLA zaYAVku na kerivNU poSAdu",
    "correctIndex": 1,
    "options": [
      {
        "en": "If my sister had possessed sufficient leadership experience right now, she would have applied for the senior position.",
        "pron": "if may SİStır hed pıZEST sıFİşınt Lİİdırşip ikSPİİriıns rayt nau, şii vud hev ıPLAYD for dı Sİİnyır pıZİşın",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: Cümle 'şu anda' ('right now') geçerli olmayan hayali bir durumu anlattığı için Tip 3 değil Tip 2 ('possessed / would apply') kullanılır."
      },
      {
        "en": "If my sister possessed sufficient leadership experience right now, she would apply for the senior position.",
        "pron": "if may SİStır pıZEST sıFİşınt Lİİdırşip ikSPİİriıns rayt nau, şii vud ıPLAY for dı Sİİnyır pıZİşın",
        "tag": "Second Conditional (Tip 2)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If my sister possesses sufficient leadership experience right now, she would apply for the senior position.",
        "pron": "if may SİStır pıZEsız sıFİşınt Lİİdırşip ikSPİİriıns rayt nau, şii vud ıPLAY for dı Sİİnyır pıZİşın",
        "tag": "Zaman Uyumu Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Şu anki hayali durumlarda (Second Conditional) 'if' cümleciği Geniş Zaman ('possesses') değil Past Simple ('possessed') ile kurulur."
      },
      {
        "en": "If my sister would possess sufficient leadership experience right now, she would apply for the senior position.",
        "pron": "if may SİStır vud pıZES sıFİşınt Lİİdırşip ikSPİİriıns rayt nau, şii vud ıPLAY for dı Sİİnyır pıZİşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would' getirilmez ('possessed')."
      },
      {
        "en": "If my sister possessed sufficient leadership experience right now, she would applied for the senior position.",
        "pron": "if may SİStır pıZEST sıFİşınt Lİİdırşip ikSPİİriıns rayt nau, şii vud ıPLAYD for dı Sİİnyır pıZİşın",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'would' yardımcı fiilinden sonra fiil geçmiş zaman ('applied') değil yalın halde ('apply') kullanılır."
      }
    ],
    "expTR": "Geçmişteki pişmanlıkların aksine, şu anda ('right now') geçerli olmayan hayali durumları anlatırken Second Conditional ('If + V2, would + V1') kullanılır.",
    "expEN": "Unlike past regrets, unreal situations happening 'right now' require the Second Conditional ('If + V2, would + V1').",
    "expUA": "На відміну від жалю про минуле, для нереальних ситуацій у теперішньому ('right now') вживається Second Conditional ('If + V2, would + V1')."
  },
  {
    "level": "B2",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş İhtimal ve Yetenek (If + had V3, could have V3)",
    "tr": "Yürüyüşçüler hava tahminini dikkatle takip etmiş olsalardı, yoğun sisten önce rotalarını ayarlayabilirlerdi.",
    "ua": "Якби́ туристо́ві гру́пи ува́жно сте́жили за прогно́зом пого́ди, вони́ б моглѝ скоригува́ти маршру́т до густо́го тума́ну.",
    "uaPron": "yakBI turısTOvi HRUpı uVAjno STEjılı za prohNOzom poHOdı, voNI b mohLI skorıhuVAtı marşRUT do husTOho tuMAnu",
    "correctIndex": 3,
    "options": [
      {
        "en": "If the hikers would have monitored the weather forecast closely, they could have adjusted their route before the dense fog.",
        "pron": "if dı HAYkırz vud hev MAnıtırd dı VEdır FORkest KLOUSli, dey kud hev ıCAStıd deer ruut biFOOR dı dens fag",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had monitored' gelmelidir."
      },
      {
        "en": "If the hikers had monitored the weather forecast closely, they could adjust their route before the dense fog.",
        "pron": "if dı HAYkırz hed MAnıtırd dı VEdır FORkest KLOUSli, dey kud ıCAST deer ruut biFOOR dı dens fag",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki bir imkanı anlatırken 'could + V1' ('could adjust') yerine 'could have + V3' ('could have adjusted') kullanılmalıdır."
      },
      {
        "en": "If the hikers had monitored the weather forecast closely, they could adjusted their route before the dense fog.",
        "pron": "if dı HAYkırz hed MAnıtırd dı VEdır FORkest KLOUSli, dey kud ıCAStıd deer ruut biFOOR dı dens fag",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'could' ile V3 ('adjusted') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If the hikers had monitored the weather forecast closely, they could have adjusted their route before the dense fog.",
        "pron": "if dı HAYkırz hed MAnıtırd dı VEdır FORkest KLOUSli, dey kud hev ıCAStıd deer ruut biFOOR dı dens fag",
        "tag": "Past Possibility (could have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If the hikers had monitored the weather forecast closely, they could had adjusted their route before the dense fog.",
        "pron": "if dı HAYkırz hed MAnıtırd dı VEdır FORkest KLOUSli, dey kud hed ıCAStıd deer ruut biFOOR dı dens fag",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could had' Çekim Hatası: 'could' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('could have adjusted')."
      }
    ],
    "expTR": "Geçmişte gerçekleşmesi mümkün olan ancak gerçekleşmeyen bir imkanı anlatırken 'had + V3' ('had monitored') ve 'could have + V3' ('could have adjusted') kullanılır.",
    "expEN": "Use 'had + V3' ('had monitored') and 'could have + V3' ('could have adjusted') to express an unreal past ability or possibility.",
    "expUA": "Для вираження нереалізованої можливості в минулому вживайте 'had + V3' ('had monitored') та 'could have + V3' ('could have adjusted')."
  },
  {
    "level": "B2",
    "sentenceType": "REGRET",
    "category": "Third Conditional (Wh- Soru - How would + S + have + V3)",
    "tr": "Hava yolu şirketi otel kuponları sağlamamış olsaydı, yolcular konaklamalarını nasıl düzenlerdi?",
    "ua": "Як би пасажи́ри організува́ли своє́ прожива́ння, якби́ авіакомпа́нія не надала́ готе́льні ва́учери?",
    "uaPron": "yak bı pasaJIrı orhanizuVAlı svoYE projıVANnya, yakBI aviakomPAniya ne nadaLA hoTELni VAuçerı",
    "correctIndex": 0,
    "options": [
      {
        "en": "How would the passengers have arranged their accommodation if the airline hadn't provided hotel vouchers?",
        "pron": "hau vud dı PEsıncırz hev ıREYNCd deer ıkomıDEYşın if di EERlayn HEDınt prıVAYdıd houTEL VAUçırz",
        "tag": "Third Conditional (Wh-)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "How the passengers would have arranged their accommodation if the airline hadn't provided hotel vouchers?",
        "pron": "hau dı PEsıncırz vud hev ıREYNCd deer ıkomıDEYşın if di EERlayn HEDınt prıVAYdıd houTEL VAUçırz",
        "tag": "Soru Dizilimi Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'would' yardımcı fiili 'the passengers' öznesinden önce gelmelidir ('How would the passengers have arranged')."
      },
      {
        "en": "How would the passengers arranged their accommodation if the airline hadn't provided hotel vouchers?",
        "pron": "hau vud dı PEsıncırz ıREYNCd deer ıkomıDEYşın if di EERlayn HEDınt prıVAYdıd houTEL VAUçırz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Soru yapısında 'How would + özne' sonrasında 'have' atlanamaz ('have arranged')."
      },
      {
        "en": "How would the passengers have arranged their accommodation if the airline wouldn't have provided hotel vouchers?",
        "pron": "hau vud dı PEsıncırz hev ıREYNCd deer ıkomıDEYşın if di EERlayn VUDınt hev prıVAYdıd houTEL VAUçırz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Olumsuz koşulda 'if' cümleciği 'hadn't provided' ile kurulmalıdır."
      },
      {
        "en": "How would the passengers have arranged their accommodation if the airline didn't provide hotel vouchers?",
        "pron": "hau vud dı PEsıncırz hev ıREYNCd deer ıkomıDEYşın if di EERlayn DİDınt prıVAYD houTEL VAUçırz",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişteki olumsuz koşul için 'didn't provide' yerine 'hadn't provided' gerekir."
      }
    ],
    "expTR": "Geçmişe yönelik hayali yöntem sorularında 'How + would + Özne + have + V3 + if + Özne + hadn't + V3?' sırası takip edilir.",
    "expEN": "In past unreal questions asking how something would have happened, follow 'How + would + Subject + have + V3 + if + Subject + hadn't + V3?'.",
    "expUA": "У спеціальних питаннях про спосіб дії в нереальному минулому дотримуйтеся порядку слів 'How + would + Підмет + have + V3 + if + Підмет + hadn't + V3?'."
  },
  {
    "level": "B2",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Geçmişteki Hayali Sonuç - Tip 3)",
    "tr": "Mimar gözden geçirilmiş tasarımı cuma gününden önce sunmuş olsaydı, komite yenilemeyi onaylardı.",
    "ua": "Якби́ архіте́ктор по́дав оно́влений проє́кт до п'я́тниці, коміте́т би схвали́в ренова́цію.",
    "uaPron": "yakBI arhiTEKtor POdav oNOVlenıy proYEKT do PYATnıtsi, komiTET bı shvaLIV renoVAtsiyu",
    "correctIndex": 2,
    "options": [
      {
        "en": "If the architect submitted the revised design before Friday, the committee would approve the renovation.",
        "pron": "if di ARkıtekt sıbMİtıd dı riVAYZD diZAYN biFOOR FRAYdey, dı kıMİti vud ıPRUUV dı renıVEYşın",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: Cuma gününden önce tamamlanmış geçmiş bir durumu anlattığı için Tip 2 ('submitted / would approve') değil Tip 3 ('had submitted / would have approved') gerekir."
      },
      {
        "en": "If the architect would have submitted the revised design before Friday, the committee would have approved the renovation.",
        "pron": "if di ARkıtekt vud hev sıbMİtıd dı riVAYZD diZAYN biFOOR FRAYdey, dı kıMİti vud hev ıPRUUVD dı renıVEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would have' gelmez ('had submitted')."
      },
      {
        "en": "If the architect had submitted the revised design before Friday, the committee would have approved the renovation.",
        "pron": "if di ARkıtekt hed sıbMİtıd dı riVAYZD diZAYN biFOOR FRAYdey, dı kıMİti vud hev ıPRUUVD dı renıVEYşın",
        "tag": "Third Conditional (Tip 3)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If the architect had submitted the revised design before Friday, the committee would approved the renovation.",
        "pron": "if di ARkıtekt hed sıbMİtıd dı riVAYZD diZAYN biFOOR FRAYdey, dı kıMİti vud ıPRUUVD dı renıVEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'would' ile V3 ('approved') arasında 'have' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "If the architect had submitted the revised design before Friday, the committee would had approved the renovation.",
        "pron": "if di ARkıtekt hed sıbMİtıd dı riVAYZD diZAYN biFOOR FRAYdey, dı kıMİti vud hed ıPRUUVD dı renıVEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'would' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılmalıdır ('would have approved')."
      }
    ],
    "expTR": "Olay geçmişte ('before Friday') yaşanıp bittiği için şimdiki hayali durum (Tip 2) yerine geçmiş hayali koşul olan Third Conditional ('had submitted / would have approved') kullanılır.",
    "expEN": "Because the event took place in the past ('before Friday'), use the Third Conditional ('had submitted / would have approved') instead of the Second Conditional.",
    "expUA": "Оскільки подія відбулася в минулому ('before Friday'), замість Second Conditional вживайте Third Conditional ('had submitted / would have approved')."
  },
  // ========================================================================
  // B2 SEVİYESİ SORULAR — PAKET 3 (SORULAR: 11 - 15 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B2",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş İhtimal ve Yetenek (If + had V3, could have V3)",
    "tr": "Müfettiş acil çıkış kapısını önceden kontrol etmiş olsaydı, ciddi bir güvenlik riskini önleyebilirdi.",
    "ua": "Якби́ інспе́ктор заздалегі́дь переві́рив аварі́йний ви́хід, він би міг запобігти́ серйо́зному ри́зику безпе́ки.",
    "uaPron": "yakBI inSPEKtor zazdaleHİD pereVİrıv avaRİYnıy VIhid, vin bı mih zapoBİHtı serYOZnomu RIzıku bezPEkı",
    "correctIndex": 3,
    "options": [
      {
        "en": "If the inspector would have verified the emergency exit in advance, he could have prevented a serious safety hazard.",
        "pron": "if di inSPEKtır vud hev VErıfayd di iMÖRcınsi EGzıt in edVENS, hii kud hev priVENtıd ı Sİİriıs SEYFti HEzırd",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had verified' gelmelidir."
      },
      {
        "en": "If the inspector had verified the emergency exit in advance, he could prevent a serious safety hazard.",
        "pron": "if di inSPEKtır hed VErıfayd di iMÖRcınsi EGzıt in edVENS, hii kud priVENT ı Sİİriıs SEYFti HEzırd",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki bir imkanı anlatırken 'could + V1' ('could prevent') yerine 'could have + V3' ('could have prevented') kullanılmalıdır."
      },
      {
        "en": "If the inspector had verified the emergency exit in advance, he could prevented a serious safety hazard.",
        "pron": "if di inSPEKtır hed VErıfayd di iMÖRcınsi EGzıt in edVENS, hii kud priVENtıd ı Sİİriıs SEYFti HEzırd",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'could' ile V3 ('prevented') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If the inspector had verified the emergency exit in advance, he could have prevented a serious safety hazard.",
        "pron": "if di inSPEKtır hed VErıfayd di iMÖRcınsi EGzıt in edVENS, hii kud hev priVENtıd ı Sİİriıs SEYFti HEzırd",
        "tag": "Past Possibility (could have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If the inspector had verified the emergency exit in advance, he could had prevented a serious safety hazard.",
        "pron": "if di inSPEKtır hed VErıfayd di iMÖRcınsi EGzıt in edVENS, hii kud hed priVENtıd ı Sİİriıs SEYFti HEzırd",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could had' Çekim Hatası: 'could' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('could have prevented')."
      }
    ],
    "expTR": "Geçmişte gerçekleşmesi mümkün olan ancak gerçekleşmeyen bir imkanı anlatırken 'had + V3' ('had verified') ve 'could have + V3' ('could have prevented') kullanılır.",
    "expEN": "Use 'had + V3' ('had verified') and 'could have + V3' ('could have prevented') to express an unreal past ability or possibility.",
    "expUA": "Для вираження нереалізованої можливості в минулому вживайте 'had + V3' ('had verified') та 'could have + V3' ('could have prevented')."
  },
  {
    "level": "B2",
    "sentenceType": "REGRET",
    "category": "Olumsuz Koşul ve Sonuç (If + hadn't V3, wouldn't have V3)",
    "tr": "Yönetim kurulu genişleme planını terk etmemiş olsaydı, şirket yeni şubeler açardı.",
    "ua": "Якби́ ра́да директорі́в не відмо́вилася від пла́ну розши́рення, компа́нія б відкри́ла нові́ фі́лії.",
    "uaPron": "yakBI RAda dırektoRİV ne vidMOvılasya vid PLAnu rozŞIrennya, komPAniya b vidKRIla noVİ Fİliyi",
    "correctIndex": 1,
    "options": [
      {
        "en": "If the board didn't abandon the expansion plan, the company would establish new branches.",
        "pron": "if dı boord DİDınt ıBENdın di ikSPENşın plen, dı KAMpıni vud iSTEbliş nuu BRENçız",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişte yaşanmış olumsuz bir karar için 'didn't abandon / would establish' yerine 'hadn't abandoned / would have established' gerekir."
      },
      {
        "en": "If the board hadn't abandoned the expansion plan, the company would have established new branches.",
        "pron": "if dı boord HEDınt ıBENdınd di ikSPENşın plen, dı KAMpıni vud hev iSTEblişt nuu BRENçız",
        "tag": "Third Conditional (Regret)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "If the board wouldn't have abandoned the expansion plan, the company would have established new branches.",
        "pron": "if dı boord VUDınt hev ıBENdınd di ikSPENşın plen, dı KAMpıni vud hev iSTEblişt nuu BRENçız",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Olumsuz koşulda 'if' cümleciğinde 'wouldn't have' değil 'hadn't abandoned' kullanılır."
      },
      {
        "en": "If the board hadn't abandoned the expansion plan, the company would established new branches.",
        "pron": "if dı boord HEDınt ıBENdınd di ikSPENşın plen, dı KAMpıni vud iSTEblişt nuu BRENçız",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'would' ile V3 ('established') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If the board hadn't abandoned the expansion plan, the company would had established new branches.",
        "pron": "if dı boord HEDınt ıBENdınd di ikSPENşın plen, dı KAMpıni vud hed iSTEblişt nuu BRENçız",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'would' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('would have established')."
      }
    ],
    "expTR": "Geçmişteki olumsuz bir koşul ve onun gerçekleşmeyen olumlu sonucunu anlatırken 'hadn't + V3' ('hadn't abandoned') ve 'would have + V3' ('would have established') kullanılır.",
    "expEN": "Use 'hadn't + V3' ('hadn't abandoned') and 'would have + V3' ('would have established') for a negative past condition and its unreal positive result.",
    "expUA": "Для заперечної умови в минулому та її нереального позитивного результату вживайте 'hadn't + V3' ('hadn't abandoned') та 'would have + V3' ('would have established')."
  },
  {
    "level": "B2",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Şu Anki Hayali Durum - Tip 2)",
    "tr": "Yönetim şu anda tüm teklifleri tarafsızca değerlendirseydi, en güvenilir ortağı seçerdi.",
    "ua": "Якби́ керівни́цтво за́раз об'єкти́вно оці́нювало всі пропози́ції, воно́ б обра́ло найнаді́йнішого партне́ра.",
    "uaPron": "yakBI kerivNITStvo ZAraz obyekTIVno oTSİnyuvalo vsi propoZItsiyi, voNO b obRAlo naynaDİYnişoho partNEra",
    "correctIndex": 4,
    "options": [
      {
        "en": "If management had evaluated all proposals objectively right now, it would have selected the most reliable partner.",
        "pron": "if MEnıcmınt hed iVELyuveytıd ool prıPOUzılz ıbCEKtıvli rayt nau, it vud hev sıLEKtıd dı moust riLAYıbıl PARTnır",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: Cümle 'şu anda' ('right now') geçerli olmayan hayali bir durumu anlattığı için Tip 3 değil Tip 2 ('evaluated / would select') kullanılır."
      },
      {
        "en": "If management evaluates all proposals objectively right now, it would select the most reliable partner.",
        "pron": "if MEnıcmınt iVELyuveyts ool prıPOUzılz ıbCEKtıvli rayt nau, it vud sıLEKT dı moust riLAYıbıl PARTnır",
        "tag": "Zaman Uyumu Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Şu anki hayali durumlarda (Second Conditional) 'if' cümleciği Geniş Zaman ('evaluates') değil Past Simple ('evaluated') ile kurulur."
      },
      {
        "en": "If management would evaluate all proposals objectively right now, it would select the most reliable partner.",
        "pron": "if MEnıcmınt vud iVELyuveyt ool prıPOUzılz ıbCEKtıvli rayt nau, it vud sıLEKT dı moust riLAYıbıl PARTnır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would' getirilmez ('evaluated')."
      },
      {
        "en": "If management evaluated all proposals objectively right now, it would selected the most reliable partner.",
        "pron": "if MEnıcmınt iVELyuveytıd ool prıPOUzılz ıbCEKtıvli rayt nau, it vud sıLEKtıd dı moust riLAYıbıl PARTnır",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'would' yardımcı fiilinden sonra fiil geçmiş zaman ('selected') değil yalın halde ('select') kullanılır."
      },
      {
        "en": "If management evaluated all proposals objectively right now, it would select the most reliable partner.",
        "pron": "if MEnıcmınt iVELyuveytıd ool prıPOUzılz ıbCEKtıvli rayt nau, it vud sıLEKT dı moust riLAYıbıl PARTnır",
        "tag": "Second Conditional (Tip 2)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişteki pişmanlıkların aksine, şu anda ('right now') geçerli olmayan hayali durumları anlatırken Second Conditional ('If + V2, would + V1') kullanılır.",
    "expEN": "Unlike past regrets, unreal situations happening 'right now' require the Second Conditional ('If + V2, would + V1').",
    "expUA": "На відміну від жалю про минуле, для нереальних ситуацій у теперішньому ('right now') вживається Second Conditional ('If + V2, would + V1')."
  },
  {
    "level": "B2",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş Zayıf Olasılık (If + had V3, might have V3)",
    "tr": "Araştırmacılar küçük tutarsızlığı daha erken tespit etmiş olsalardı, anlaşmazlığı sessizce çözmüş olabilirlerdi.",
    "ua": "Якби́ дослі́дники ви́явили незначну́ розбі́жність рані́ше, вони́ б, можли́во, ти́хо врегулюва́ли супере́чку.",
    "uaPron": "yakBI dosLİDnıkı VIyavılı neznaçNU rozBİJnist raNİşe, voNI b, mojLIvo, TIho vrehulyuVAlı supeREçku",
    "correctIndex": 0,
    "options": [
      {
        "en": "If the investigators had detected the minor discrepancy earlier, they might have resolved the dispute quietly.",
        "pron": "if di inVEStıgeytırz hed diTEKtıd dı MAYnır diSKREpınsi ÖÖRliır, dey mayt hev riZALVD dı diSPYUUT KVAYıtli",
        "tag": "Past Possibility (might have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If the investigators would have detected the minor discrepancy earlier, they might have resolved the dispute quietly.",
        "pron": "if di inVEStıgeytırz vud hev diTEKtıd dı MAYnır diSKREpınsi ÖÖRliır, dey mayt hev riZALVD dı diSPYUUT KVAYıtli",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would have' getirilmez ('had detected')."
      },
      {
        "en": "If the investigators had detected the minor discrepancy earlier, they might resolved the dispute quietly.",
        "pron": "if di inVEStıgeytırz hed diTEKtıd dı MAYnır diSKREpınsi ÖÖRliır, dey mayt riZALVD dı diSPYUUT KVAYıtli",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'might' ile V3 ('resolved') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If the investigators detected the minor discrepancy earlier, they might resolve the dispute quietly.",
        "pron": "if di inVEStıgeytırz diTEKtıd dı MAYnır diSKREpınsi ÖÖRliır, dey mayt riZALV dı diSPYUUT KVAYıtli",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişte yaşanmış bir süreci anlattığı için 'had detected / might have resolved' yapısı gerekir."
      },
      {
        "en": "If the investigators had detected the minor discrepancy earlier, they might had resolved the dispute quietly.",
        "pron": "if di inVEStıgeytırz hed diTEKtıd dı MAYnır diSKREpınsi ÖÖRliır, dey mayt hed riZALVD dı diSPYUUT KVAYıtli",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'might had' Çekim Hatası: 'might' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılmalıdır ('might have resolved')."
      }
    ],
    "expTR": "Geçmişteki bir koşul gerçekleşseydi ortaya çıkabilecek zayıf olasılığı anlatmak için ana cümlede 'might have + V3' ('might have resolved') kullanılır.",
    "expEN": "Use 'might have + V3' ('might have resolved') in the main clause to express a past possibility that did not occur.",
    "expUA": "Для вираження можливої дії в минулому, яка так і не відбулася, у головному реченні вживається 'might have + V3' ('might have resolved')."
  },
  {
    "level": "B2",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Geçmişteki Hayali Sonuç - Tip 3)",
    "tr": "Ekip lideri ilk engelin üstesinden gelmiş olsaydı, girişim ek finansman sağlardı.",
    "ua": "Якби́ керівни́к гру́пи подола́в пе́ршу перешко́ду, проє́кт би залучи́в додатко́ве фінансува́ння.",
    "uaPron": "yakBI kerivNIK HRUpı podoLAV PERşu pereşKOdu, proYEKT bı zaluÇIV dodatKOve finansuVANnya",
    "correctIndex": 2,
    "options": [
      {
        "en": "If the team leader overcame the initial obstacle, the initiative would secure additional funding.",
        "pron": "if dı tiim Lİİdır ouvırKEYM di iNİşıl ABstıkıl, di iNİşətıv vud sıKYUUR ıDİşınıl FANding",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: Geçmişte yaşanıp bitmiş bir aşamayı anlattığı için Tip 2 ('overcame / would secure') değil Tip 3 ('had overcome / would have secured') gerekir."
      },
      {
        "en": "If the team leader had overcame the initial obstacle, the initiative would have secured additional funding.",
        "pron": "if dı tiim Lİİdır hed ouvırKEYM di iNİşıl ABstıkıl, di iNİşətıv vud hev sıKYUURD ıDİşınıl FANding",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Fiilin 3. Hali (V3) Yerine V2 Kullanımı: 'overcome' fiilinin 3. hali 'overcame' değil yine 'overcome' biçimindedir."
      },
      {
        "en": "If the team leader had overcome the initial obstacle, the initiative would have secured additional funding.",
        "pron": "if dı tiim Lİİdır hed ouvırKAM di iNİşıl ABstıkıl, di iNİşətıv vud hev sıKYUURD ıDİşınıl FANding",
        "tag": "Third Conditional (Tip 3)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If the team leader would have overcome the initial obstacle, the initiative would have secured additional funding.",
        "pron": "if dı tiim Lİİdır vud hev ouvırKAM di iNİşıl ABstıkıl, di iNİşətıv vud hev sıKYUURD ıDİşınıl FANding",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would have' gelmez ('had overcome')."
      },
      {
        "en": "If the team leader had overcome the initial obstacle, the initiative would had secured additional funding.",
        "pron": "if dı tiim Lİİdır hed ouvırKAM di iNİşıl ABstıkıl, di iNİşətıv vud hed sıKYUURD ıDİşınıl FANding",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'would' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılmalıdır ('would have secured')."
      }
    ],
    "expTR": "Olay geçmişte yaşanıp bittiği için şimdiki hayali durum (Tip 2) yerine geçmiş hayali koşul olan Third Conditional ('had overcome / would have secured') kullanılır ve 'overcome' fiilinin 3. hali yine 'overcome' olarak yazılır.",
    "expEN": "Because the event happened in the past, use the Third Conditional ('had overcome / would have secured') and remember that the past participle of 'overcome' is 'overcome'.",
    "expUA": "Оскільки подія відбулася в минулому, вживайте Third Conditional ('had overcome / would have secured') і пам'ятайте, що третя форма дієслова 'overcome' — 'overcome'."
  },
  // ========================================================================
  // B2 SEVİYESİ SORULAR — PAKET 4 (SORULAR: 16 - 20 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B2",
    "sentenceType": "REGRET",
    "category": "Pişmanlık / Kaçırılan Fırsat (If + had V3, wouldn't have V3)",
    "tr": "Şef taze malzemeleri sabah erkenden sipariş etmiş olsaydı, restoran akşam servisinde hiçbir yemeği menüden çıkarmazdı.",
    "ua": "Якби́ шеф-ку́хар замо́вив сві́жі інгредіє́нти ра́но-вра́нці, рестора́н би не прибра́в жо́дної стра́ви з меню́ під час вече́рі.",
    "uaPron": "yakBI şef-KUhar zaMOvıv SVİji inhrediYEntı RAno-VRANtsi, restoRAN bı ne prıbRAV JODnoyi STRAvı z meNYU pid ças veÇEri",
    "correctIndex": 1,
    "options": [
      {
        "en": "If the chef would have ordered the fresh ingredients early in the morning, the restaurant wouldn't have removed any dish from the menu during dinner service.",
        "pron": "if dı şef vud hev OORdırd dı freş inGRİİdiınts ÖÖRli in dı MOORning, dı REStırant VUDınt hev riMUUVD Eni diş fram dı MENyuu DYUring Dİnır SÖRvıs",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had ordered' gelmelidir."
      },
      {
        "en": "If the chef had ordered the fresh ingredients early in the morning, the restaurant wouldn't have removed any dish from the menu during dinner service.",
        "pron": "if dı şef hed OORdırd dı freş inGRİİdiınts ÖÖRli in dı MOORning, dı REStırant VUDınt hev riMUUVD Eni diş fram dı MENyuu DYUring Dİnır SÖRvıs",
        "tag": "Third Conditional (Regret)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "If the chef ordered the fresh ingredients early in the morning, the restaurant wouldn't remove any dish from the menu during dinner service.",
        "pron": "if dı şef OORdırd dı freş inGRİİdiınts ÖÖRli in dı MOORning, dı REStırant VUDınt riMUUV Eni diş fram dı MENyuu DYUring Dİnır SÖRvıs",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Olay geçmişte yaşanıp bittiği için Tip 2 ('ordered / wouldn't remove') değil Tip 3 ('had ordered / wouldn't have removed') gerekir."
      },
      {
        "en": "If the chef had ordered the fresh ingredients early in the morning, the restaurant wouldn't removed any dish from the menu during dinner service.",
        "pron": "if dı şef hed OORdırd dı freş inGRİİdiınts ÖÖRli in dı MOORning, dı REStırant VUDınt riMUUVD Eni diş fram dı MENyuu DYUring Dİnır SÖRvıs",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'wouldn't' ile V3 ('removed') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If the chef had ordered the fresh ingredients early in the morning, the restaurant wouldn't had removed any dish from the menu during dinner service.",
        "pron": "if dı şef hed OORdırd dı freş inGRİİdiınts ÖÖRli in dı MOORning, dı REStırant VUDınt hed riMUUVD Eni diş fram dı MENyuu DYUring Dİnır SÖRvıs",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'wouldn't' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('wouldn't have removed')."
      }
    ],
    "expTR": "Geçmişte gerçekleşmemiş bir koşul ve onun olumsuz sonucunu anlatırken 'if' cümleciğinde 'had + V3' ('had ordered'), ana cümlede ise 'wouldn't have + V3' ('wouldn't have removed') kullanılır.",
    "expEN": "Use 'had + V3' ('had ordered') in the 'if' clause and 'wouldn't have + V3' ('wouldn't have removed') in the main clause for an unreal past condition and negative result.",
    "expUA": "Для нереальної умови та її заперечного результату в минулому вживайте 'had + V3' ('had ordered') у частині з 'if' та 'wouldn't have + V3' ('wouldn't have removed') у головній частині."
  },
  {
    "level": "B2",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Şu Anki Hayali Durum - Tip 2)",
    "tr": "Şu anda şehir merkezine daha sık banliyö trenleri çalışsaydı, işe arabayla gitmek zorunda kalmazdım.",
    "ua": "Якби́ приміські́ по́їзди ходи́ли до це́нтру мі́ста часті́ше за́раз, мені́ б не доводи́лося ї́здити на робо́ту автомобі́лем.",
    "uaPron": "yakBI prımisKİ POyizdı hoDılı do TSENtru MİSta çasTİşe ZAraz, meNİ b ne dovoDIlosya Yİzdıtı na roBOtu automoBİlem",
    "correctIndex": 4,
    "options": [
      {
        "en": "If commuter trains had run more frequently to the city center right now, I wouldn't have had to commute by car.",
        "pron": "if kıMYUUtır treynz hed ran moor FRİİkvıntli tuu dı Sİti SENtır rayt nau, ay VUDınt hev hed tuu kıMYUUT bay kar",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: Cümle 'şu anda' ('right now') geçerli olmayan hayali bir durumu anlattığı için Tip 3 değil Tip 2 ('ran / wouldn't have to') kullanılır."
      },
      {
        "en": "If commuter trains run more frequently to the city center right now, I wouldn't have to commute by car.",
        "pron": "if kıMYUUtır treynz ran moor FRİİkvıntli tuu dı Sİti SENtır rayt nau, ay VUDınt hev tuu kıMYUUT bay kar",
        "tag": "Zaman Uyumu Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Şu anki hayali durumlarda (Second Conditional) 'if' cümleciği Geniş Zaman ('run') değil Past Simple ('ran') ile kurulur."
      },
      {
        "en": "If commuter trains would run more frequently to the city center right now, I wouldn't have to commute by car.",
        "pron": "if kıMYUUtır treynz vud ran moor FRİİkvıntli tuu dı Sİti SENtır rayt nau, ay VUDınt hev tuu kıMYUUT bay kar",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would' getirilmez ('ran')."
      },
      {
        "en": "If commuter trains ran more frequently to the city center right now, I wouldn't had to commute by car.",
        "pron": "if kıMYUUtır treynz ren moor FRİİkvıntli tuu dı Sİti SENtır rayt nau, ay VUDınt hed tuu kıMYUUT bay kar",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'wouldn't' yardımcı fiilinden sonra 'had' değil yalın 'have' ('wouldn't have to commute') kullanılır."
      },
      {
        "en": "If commuter trains ran more frequently to the city center right now, I wouldn't have to commute by car.",
        "pron": "if kıMYUUtır treynz ren moor FRİİkvıntli tuu dı Sİti SENtır rayt nau, ay VUDınt hev tuu kıMYUUT bay kar",
        "tag": "Second Conditional (Tip 2)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişteki pişmanlıkların aksine, şu anda ('right now') geçerli olmayan hayali durumları anlatırken Second Conditional ('If + V2, wouldn't + V1') kullanılır.",
    "expEN": "Unlike past regrets, unreal situations happening 'right now' require the Second Conditional ('If + V2, wouldn't + V1').",
    "expUA": "На відміну від жалю про минуле, для нереальних ситуацій у теперішньому ('right now') вживається Second Conditional ('If + V2, wouldn't + V1')."
  },
  {
    "level": "B2",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş İhtimal ve Yetenek (If + had V3, could have V3)",
    "tr": "Sürücü buzlu yoldaki uyarı işaretlerini fark etmiş olsaydı, kaygan virajda çarpışmadan kaçınabilirdi.",
    "ua": "Якби́ воді́йка помі́тила попереджува́льні зна́ки на зледені́лій доро́зі, вона́ б могла́ уникну́ти зі́ткнення на слизько́му поворо́ті.",
    "uaPron": "yakBI voDİYka poMİtıla poperedjuVALni ZNAkı na zledeniLİY doROzi, voNA b mohLA uNIKnutı ZİTknennya na slızKOmu povoROti",
    "correctIndex": 2,
    "options": [
      {
        "en": "If the driver would have recognized the warning signs on the icy road, she could have avoided the collision on the slippery curve.",
        "pron": "if dı DRAYvır vud hev REkıgnayzd dı VOORning saynz on di AYsi roud, şii kud hev ıVOYdıd dı kıLİjın on dı SLİpıri körv",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had recognized' gelmelidir."
      },
      {
        "en": "If the driver had recognized the warning signs on the icy road, she could avoid the collision on the slippery curve.",
        "pron": "if dı DRAYvır hed REkıgnayzd dı VOORning saynz on di AYsi roud, şii kud ıVOYD dı kıLİjın on dı SLİpıri körv",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki bir imkanı anlatırken 'could + V1' ('could avoid') yerine 'could have + V3' ('could have avoided') kullanılmalıdır."
      },
      {
        "en": "If the driver had recognized the warning signs on the icy road, she could have avoided the collision on the slippery curve.",
        "pron": "if dı DRAYvır hed REkıgnayzd dı VOORning saynz on di AYsi roud, şii kud hev ıVOYdıd dı kıLİjın on dı SLİpıri körv",
        "tag": "Past Possibility (could have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If the driver had recognized the warning signs on the icy road, she could avoided the collision on the slippery curve.",
        "pron": "if dı DRAYvır hed REkıgnayzd dı VOORning saynz on di AYsi roud, şii kud ıVOYdıd dı kıLİjın on dı SLİpıri körv",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'could' ile V3 ('avoided') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If the driver had recognized the warning signs on the icy road, she could had avoided the collision on the slippery curve.",
        "pron": "if dı DRAYvır hed REkıgnayzd dı VOORning saynz on di AYsi roud, şii kud hed ıVOYdıd dı kıLİjın on dı SLİpıri körv",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could had' Çekim Hatası: 'could' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('could have avoided')."
      }
    ],
    "expTR": "Geçmişte gerçekleşmesi mümkün olan ancak gerçekleşmeyen bir imkanı anlatırken 'had + V3' ('had recognized') ve 'could have + V3' ('could have avoided') kullanılır.",
    "expEN": "Use 'had + V3' ('had recognized') and 'could have + V3' ('could have avoided') to express an unreal past ability or possibility.",
    "expUA": "Для вираження нереалізованої можливості в минулому вживайте 'had + V3' ('had recognized') та 'could have + V3' ('could have avoided')."
  },
  {
    "level": "B2",
    "sentenceType": "REGRET",
    "category": "Third Conditional (Wh- Soru - How would + S + have + V3)",
    "tr": "Tedarikçi yedek parçaları zamanında teslim etmemiş olsaydı, fabrika üretim gecikmesini nasıl telafi ederdi?",
    "ua": "Як би фа́брика компенсува́ла затри́мку виробни́цтва, якби́ постача́льник не доста́вив запчасти́ни вча́сно?",
    "uaPron": "yak bı FABrıka kompensuVAla zatRIMku vırobNITStva, yakBI postaÇALnık ne dosTAvıv zapçasTInı VÇASno",
    "correctIndex": 0,
    "options": [
      {
        "en": "How would the factory have compensated for the production delay if the supplier hadn't delivered the spare parts on time?",
        "pron": "hau vud dı FEKtıri hev KAMpınseytıd for dı prıDAKşın diLEY if dı sıPLAYır HEDınt diLİvırd dı speer parts on taym",
        "tag": "Third Conditional (Wh-)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "How the factory would have compensated for the production delay if the supplier hadn't delivered the spare parts on time?",
        "pron": "hau dı FEKtıri vud hev KAMpınseytıd for dı prıDAKşın diLEY if dı sıPLAYır HEDınt diLİvırd dı speer parts on taym",
        "tag": "Soru Dizilimi Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'would' yardımcı fiili 'the factory' öznesinden önce gelmelidir ('How would the factory have compensated')."
      },
      {
        "en": "How would the factory compensated for the production delay if the supplier hadn't delivered the spare parts on time?",
        "pron": "hau vud dı FEKtıri KAMpınseytıd for dı prıDAKşın diLEY if dı sıPLAYır HEDınt diLİvırd dı speer parts on taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Soru yapısında 'How would + özne' sonrasında 'have' atlanamaz ('have compensated')."
      },
      {
        "en": "How would the factory have compensated for the production delay if the supplier wouldn't have delivered the spare parts on time?",
        "pron": "hau vud dı FEKtıri hev KAMpınseytıd for dı prıDAKşın diLEY if dı sıPLAYır VUDınt hev diLİvırd dı speer parts on taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Olumsuz koşulda 'if' cümleciği 'hadn't delivered' ile kurulmalıdır."
      },
      {
        "en": "How would the factory have compensated for the production delay if the supplier didn't deliver the spare parts on time?",
        "pron": "hau vud dı FEKtıri hev KAMpınseytıd for dı prıDAKşın diLEY if dı sıPLAYır DİDınt diLİvır dı speer parts on taym",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişteki olumsuz koşul için 'didn't deliver' yerine 'hadn't delivered' gerekir."
      }
    ],
    "expTR": "Geçmişe yönelik hayali yöntem sorularında 'How + would + Özne + have + V3 + if + Özne + hadn't + V3?' sırası takip edilir.",
    "expEN": "In past unreal questions asking how a situation would have been handled, follow 'How + would + Subject + have + V3 + if + Subject + hadn't + V3?'.",
    "expUA": "У спеціальних питаннях про спосіб вирішення в нереальному минулому дотримуйтеся порядку слів 'How + would + Підмет + have + V3 + if + Підмет + hadn't + V3?'."
  },
  {
    "level": "B2",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş Zayıf Olasılık (If + had V3, might have V3)",
    "tr": "Editör taslağı yayımlanmadan önce dikkatlice incelemiş olsaydı, birkaç küçük yazım hatasını düzeltmiş olabilirdi.",
    "ua": "Якби́ реда́ктор ува́жно переві́рив черне́тку пе́ред публіка́цією, він би, можли́во, ви́правив кі́лька дрібни́х орфографі́чних помило́к.",
    "uaPron": "yakBI reDAKtor uVAjno pereVİrıv çerNETku PEred publiKAtsiyeyu, vin bı, mojLIvo, VIpravıv KİLka dribNIH orfohraFİÇnıh pomıLOK",
    "correctIndex": 3,
    "options": [
      {
        "en": "If the editor would have reviewed the draft carefully before publication, he might have corrected several minor spelling errors.",
        "pron": "if di EDıtır vud hev riVYUUd dı dreft KEERfıli biFOOR pabləKEYşın, hii mayt hev kəREKtıd SEvrıl MAYnır SPELing ERırz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would have' getirilmez ('had reviewed')."
      },
      {
        "en": "If the editor had reviewed the draft carefully before publication, he might corrected several minor spelling errors.",
        "pron": "if di EDıtır hed riVYUUd dı dreft KEERfıli biFOOR pabləKEYşın, hii mayt kəREKtıd SEvrıl MAYnır SPELing ERırz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'might' ile V3 ('corrected') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If the editor reviewed the draft carefully before publication, he might correct several minor spelling errors.",
        "pron": "if di EDıtır riVYUUd dı dreft KEERfıli biFOOR pabləKEYşın, hii mayt kəREKT SEvrıl MAYnır SPELing ERırz",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişte yaşanmış bir süreci anlattığı için 'had reviewed / might have corrected' yapısı gerekir."
      },
      {
        "en": "If the editor had reviewed the draft carefully before publication, he might have corrected several minor spelling errors.",
        "pron": "if di EDıtır hed riVYUUd dı dreft KEERfıli biFOOR pabləKEYşın, hii mayt hev kəREKtıd SEvrıl MAYnır SPELing ERırz",
        "tag": "Past Possibility (might have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If the editor had reviewed the draft carefully before publication, he might had corrected several minor spelling errors.",
        "pron": "if di EDıtır hed riVYUUd dı dreft KEERfıli biFOOR pabləKEYşın, hii mayt hed kəREKtıd SEvrıl MAYnır SPELing ERırz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'might had' Çekim Hatası: 'might' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılmalıdır ('might have corrected')."
      }
    ],
    "expTR": "Geçmişteki bir koşul gerçekleşseydi ortaya çıkabilecek zayıf olasılığı anlatmak için ana cümlede 'might have + V3' ('might have corrected') kullanılır.",
    "expEN": "Use 'might have + V3' ('might have corrected') in the main clause to express a past possibility that did not occur.",
    "expUA": "Для вираження можливої дії в минулому, яка так і не відбулася, у головному реченні вживається 'might have + V3' ('might have corrected')."
  },
  // ========================================================================
  // B2 SEVİYESİ SORULAR — PAKET 5 (SORULAR: 21 - 25 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B2",
    "sentenceType": "REGRET",
    "category": "Pişmanlık / Kaçırılan Fırsat (If + had V3, wouldn't have V3)",
    "tr": "Ev sahibimiz kırılgan cam vazoyu güvenli bir dolaba kaldırmış olsaydı, taşınma sırasında değerli eşyası kalıcı hasar görmezdi.",
    "ua": "Якби́ наш орендода́вець прибра́в крихку́ скляну́ ва́зу до безпе́чної ша́фи, його́ ці́нна річ не зазна́ла б непопра́вної шко́ди під час переї́зду.",
    "uaPron": "yakBI naş orendoDAvets prıbRAV krıhKU sklyaNU VAzu do bezPEÇnoyi ŞAfı, yoHO TSİNna riç ne zazNAla b nepopRAVnoYi ŞKOdı pid ças pereYİZdu",
    "correctIndex": 4,
    "options": [
      {
        "en": "If our landlord would have stored the fragile glass vase in a safe cabinet, his valuable item wouldn't have suffered permanent damage during the move.",
        "pron": "if aur LENDloord vud hev stoord dı FREcıl gles veys in ı seyf KEbınıt, hiz VELyubıl AYtım VUDınt hev SAfırd PÖRmınınt DEmıc DYUring dı muuv",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had stored' gelmelidir."
      },
      {
        "en": "If our landlord stored the fragile glass vase in a safe cabinet, his valuable item wouldn't suffer permanent damage during the move.",
        "pron": "if aur LENDloord stoord dı FREcıl gles veys in ı seyf KEbınıt, hiz VELyubıl AYtım VUDınt SAfır PÖRmınınt DEmıc DYUring dı muuv",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Olay geçmişte yaşanıp bittiği için Tip 2 ('stored / wouldn't suffer') değil Tip 3 ('had stored / wouldn't have suffered') gerekir."
      },
      {
        "en": "If our landlord had stored the fragile glass vase in a safe cabinet, his valuable item wouldn't suffered permanent damage during the move.",
        "pron": "if aur LENDloord hed stoord dı FREcıl gles veys in ı seyf KEbınıt, hiz VELyubıl AYtım VUDınt SAfırd PÖRmınınt DEmıc DYUring dı muuv",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'wouldn't' ile V3 ('suffered') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If our landlord had stored the fragile glass vase in a safe cabinet, his valuable item wouldn't had suffered permanent damage during the move.",
        "pron": "if aur LENDloord hed stoord dı FREcıl gles veys in ı seyf KEbınıt, hiz VELyubıl AYtım VUDınt hed SAfırd PÖRmınınt DEmıc DYUring dı muuv",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'wouldn't' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('wouldn't have suffered')."
      },
      {
        "en": "If our landlord had stored the fragile glass vase in a safe cabinet, his valuable item wouldn't have suffered permanent damage during the move.",
        "pron": "if aur LENDloord hed stoord dı FREcıl gles veys in ı seyf KEbınıt, hiz VELyubıl AYtım VUDınt hev SAfırd PÖRmınınt DEmıc DYUring dı muuv",
        "tag": "Third Conditional (Regret)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişte gerçekleşmemiş bir koşul ve onun olumsuz sonucunu anlatırken 'if' cümleciğinde 'had + V3' ('had stored'), ana cümlede ise 'wouldn't have + V3' ('wouldn't have suffered') kullanılır.",
    "expEN": "Use 'had + V3' ('had stored') in the 'if' clause and 'wouldn't have + V3' ('wouldn't have suffered') in the main clause for an unreal past condition and negative result.",
    "expUA": "Для нереальної умови та її заперечного результату в минулому вживайте 'had + V3' ('had stored') у частині з 'if' та 'wouldn't have + V3' ('wouldn't have suffered') у головній частині."
  },
  {
    "level": "B2",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Şu Anki Hayali Durum - Tip 2)",
    "tr": "Departmanımız şu anda yeterli finansman elde etseydi, toplum programını hemen başlatırdık.",
    "ua": "Якби́ наш відді́л за́раз отри́мав доста́тнє фінансува́ння, ми б нега́йно запу́стили грома́дську програ́му.",
    "uaPron": "yakBI naş vidDİL ZAraz otRImav dosTATnye finansuVANnya, mı b neHAYno zaPUStılı hroMADsku proHRAmu",
    "correctIndex": 1,
    "options": [
      {
        "en": "If our department had obtained adequate funding right now, we would have launched the community program immediately.",
        "pron": "if aur diPARTmınt hed ıbTEYND Edıkvıt FANding rayt nau, vii vud hev loonçt dı kıMYUUnıti PROUgrem iMİİdiıtli",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: Cümle 'şu anda' ('right now') geçerli olmayan hayali bir durumu anlattığı için Tip 3 değil Tip 2 ('obtained / would launch') kullanılır."
      },
      {
        "en": "If our department obtained adequate funding right now, we would launch the community program immediately.",
        "pron": "if aur diPARTmınt ıbTEYND Edıkvıt FANding rayt nau, vii vud loonç dı kıMYUUnıti PROUgrem iMİİdiıtli",
        "tag": "Second Conditional (Tip 2)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If our department obtains adequate funding right now, we would launch the community program immediately.",
        "pron": "if aur diPARTmınt ıbTEYNZ Edıkvıt FANding rayt nau, vii vud loonç dı kıMYUUnıti PROUgrem iMİİdiıtli",
        "tag": "Zaman Uyumu Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Şu anki hayali durumlarda (Second Conditional) 'if' cümleciği Geniş Zaman ('obtains') değil Past Simple ('obtained') ile kurulur."
      },
      {
        "en": "If our department would obtain adequate funding right now, we would launch the community program immediately.",
        "pron": "if aur diPARTmınt vud ıbTEYN Edıkvıt FANding rayt nau, vii vud loonç dı kıMYUUnıti PROUgrem iMİİdiıtli",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would' getirilmez ('obtained')."
      },
      {
        "en": "If our department obtained adequate funding right now, we would launched the community program immediately.",
        "pron": "if aur diPARTmınt ıbTEYND Edıkvıt FANding rayt nau, vii vud loonçt dı kıMYUUnıti PROUgrem iMİİdiıtli",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'would' yardımcı fiilinden sonra fiil geçmiş zaman ('launched') değil yalın halde ('launch') kullanılır."
      }
    ],
    "expTR": "Geçmişteki pişmanlıkların aksine, şu anda ('right now') geçerli olmayan hayali durumları anlatırken Second Conditional ('If + V2, would + V1') kullanılır.",
    "expEN": "Unlike past regrets, unreal situations happening 'right now' require the Second Conditional ('If + V2, would + V1').",
    "expUA": "На відміну від жалю про минуле, для нереальних ситуацій у теперішньому ('right now') вживається Second Conditional ('If + V2, would + V1')."
  },
  {
    "level": "B2",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş İhtimal ve Yetenek (If + had V3, could have V3)",
    "tr": "Teknisyen arızalı kabloyu daha erken tespit etmiş olsaydı, stüdyo röportajı kesintisiz yayınlayabilirdi.",
    "ua": "Якби́ те́хнік ви́явив пошко́джений ка́бель рані́ше, сту́дія могла́ б транслюва́ти інтерв'ю́ без перебо́їв.",
    "uaPron": "yakBI TEHnik VIyavıv poşKODjenıy KAbel raNİşe, STUdiya mohLA b translyuVAtı interVYU bez pereBOyiv",
    "correctIndex": 0,
    "options": [
      {
        "en": "If the technician had identified the faulty cable earlier, the studio could have broadcast the interview without interruption.",
        "pron": "if dı tekNİşın hed ayDENtıfayd dı FOOLti KEYbıl ÖÖRliır, dı STUUdiou kud hev BROODkest di İNtırvyuu viDAUT intıRAPşın",
        "tag": "Past Possibility (could have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If the technician would have identified the faulty cable earlier, the studio could have broadcast the interview without interruption.",
        "pron": "if dı tekNİşın vud hev ayDENtıfayd dı FOOLti KEYbıl ÖÖRliır, dı STUUdiou kud hev BROODkest di İNtırvyuu viDAUT intıRAPşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had identified' gelmelidir."
      },
      {
        "en": "If the technician had identified the faulty cable earlier, the studio could broadcast the interview without interruption.",
        "pron": "if dı tekNİşın hed ayDENtıfayd dı FOOLti KEYbıl ÖÖRliır, dı STUUdiou kud BROODkest di İNtırvyuu viDAUT intıRAPşın",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki bir imkanı anlatırken 'could + V1' ('could broadcast') yerine 'could have + V3' ('could have broadcast') kullanılmalıdır."
      },
      {
        "en": "If the technician had identified the faulty cable earlier, the studio could have broadcasted the interview without interruption.",
        "pron": "if dı tekNİşın hed ayDENtıfayd dı FOOLti KEYbıl ÖÖRliır, dı STUUdiou kud hev BROODkestıd di İNtırvyuu viDAUT intıRAPşın",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Düzensiz Fiil Çekim Hatası: 'broadcast' fiilinin 3. hali standart Amerikan İngilizcesinde yine 'broadcast' biçimindedir."
      },
      {
        "en": "If the technician had identified the faulty cable earlier, the studio could had broadcast the interview without interruption.",
        "pron": "if dı tekNİşın hed ayDENtıfayd dı FOOLti KEYbıl ÖÖRliır, dı STUUdiou kud hed BROODkest di İNtırvyuu viDAUT intıRAPşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could had' Çekim Hatası: 'could' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('could have broadcast')."
      }
    ],
    "expTR": "Geçmişte gerçekleşmesi mümkün olan ancak gerçekleşmeyen bir imkanı anlatırken 'had + V3' ('had identified') ve 'could have + V3' ('could have broadcast') kullanılır.",
    "expEN": "Use 'had + V3' ('had identified') and 'could have + V3' ('could have broadcast') to express an unreal past ability or possibility.",
    "expUA": "Для вираження нереалізованої можливості в минулому вживайте 'had + V3' ('had identified') та 'could have + V3' ('could have broadcast')."
  },
  {
    "level": "B2",
    "sentenceType": "REGRET",
    "category": "Third Conditional (Wh- Soru - What would + S + have + V3)",
    "tr": "Belediye köprüyü kapatmadan önce sakinlere danışmamış olsaydı, sakinler ne önerirdi?",
    "ua": "Що б запропонува́ли ме́шканці, якби́ муніципаліте́т не проконсультува́вся з ни́ми пе́ред закриття́м мо́сту?",
    "uaPron": "şço b zaproponuVAlı MEşkantsi, yakBI munitsıpaliTET ne prokonsultuVAVsya z NImı PEred zakrıtTYAM MOStu",
    "correctIndex": 2,
    "options": [
      {
        "en": "What the residents would have proposed if the municipality hadn't consulted them before closing the bridge?",
        "pron": "vat dı REzıdınts vud hev prıPOUZD if dı myuunısıPElıti HEDınt kınSALtıd dem biFOOR KLOUzing dı bric",
        "tag": "Soru Dizilimi Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'would' yardımcı fiili 'the residents' öznesinden önce gelmelidir ('What would the residents have proposed')."
      },
      {
        "en": "What would the residents proposed if the municipality hadn't consulted them before closing the bridge?",
        "pron": "vat vud dı REzıdınts prıPOUZD if dı myuunısıPElıti HEDınt kınSALtıd dem biFOOR KLOUzing dı bric",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Soru yapısında 'What would + özne' sonrasında 'have' atlanamaz ('have proposed')."
      },
      {
        "en": "What would the residents have proposed if the municipality hadn't consulted them before closing the bridge?",
        "pron": "vat vud dı REzıdınts hev prıPOUZD if dı myuunısıPElıti HEDınt kınSALtıd dem biFOOR KLOUzing dı bric",
        "tag": "Third Conditional (Wh-)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "What would the residents have proposed if the municipality wouldn't have consulted them before closing the bridge?",
        "pron": "vat vud dı REzıdınts hev prıPOUZD if dı myuunısıPElıti VUDınt hev kınSALtıd dem biFOOR KLOUzing dı bric",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Olumsuz koşulda 'if' cümleciği 'hadn't consulted' ile kurulmalıdır."
      },
      {
        "en": "What would the residents have proposed if the municipality didn't consult them before closing the bridge?",
        "pron": "vat vud dı REzıdınts hev prıPOUZD if dı myuunısıPElıti DİDınt kınSALT dem biFOOR KLOUzing dı bric",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişteki olumsuz koşul için 'didn't consult' yerine 'hadn't consulted' gerekir."
      }
    ],
    "expTR": "Geçmişe yönelik hayali sorularda 'What + would + Özne + have + V3 + if + Özne + hadn't + V3?' sırası takip edilir.",
    "expEN": "In past unreal questions, follow the order 'What + would + Subject + have + V3 + if + Subject + hadn't + V3?'.",
    "expUA": "У спеціальних питаннях про нереальне минуле дотримуйтеся порядку слів 'What + would + Підмет + have + V3 + if + Підмет + hadn't + V3?'."
  },
  {
    "level": "B2",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Geçmişteki Hayali Sonuç - Tip 3)",
    "tr": "Gazeteci makaleyi yayımlamadan önce anonim kaynağı doğrulamış olsaydı, büyük bir tartışmayı önlerdi.",
    "ua": "Якби́ журналі́стка переві́рила аноні́мне джерело́ пе́ред публіка́цією статті́, вона́ б запобі́гла вели́кій супере́чці.",
    "uaPron": "yakBI jurnalİSTka pereVİrıla anoNİMne djereLO PEred publiKAtsiyeyu statTİ, voNA b zapoBİHla veLIkiy supeREÇtsi",
    "correctIndex": 3,
    "options": [
      {
        "en": "If the journalist verified the anonymous source before publishing the article, she would prevent a major controversy.",
        "pron": "if dı CÖRnılıst VErıfayd di ıNAnımıs soors biFOOR PABlişing di ARtıkıl, şii vud priVENT ı MEYcır KANtrıvörsi",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: Makale yayımlanmadan önce tamamlanmış geçmiş bir durumu anlattığı için Tip 2 ('verified / would prevent') değil Tip 3 ('had verified / would have prevented') gerekir."
      },
      {
        "en": "If the journalist would have verified the anonymous source before publishing the article, she would have prevented a major controversy.",
        "pron": "if dı CÖRnılıst vud hev VErıfayd di ıNAnımıs soors biFOOR PABlişing di ARtıkıl, şii vud hev priVENtıd ı MEYcır KANtrıvörsi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would have' gelmez ('had verified')."
      },
      {
        "en": "If the journalist had verified the anonymous source before publishing the article, she would prevented a major controversy.",
        "pron": "if dı CÖRnılıst hed VErıfayd di ıNAnımıs soors biFOOR PABlişing di ARtıkıl, şii vud priVENtıd ı MEYcır KANtrıvörsi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'would' ile V3 ('prevented') arasında 'have' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "If the journalist had verified the anonymous source before publishing the article, she would have prevented a major controversy.",
        "pron": "if dı CÖRnılıst hed VErıfayd di ıNAnımıs soors biFOOR PABlişing di ARtıkıl, şii vud hev priVENtıd ı MEYcır KANtrıvörsi",
        "tag": "Third Conditional (Tip 3)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If the journalist had verified the anonymous source before publishing the article, she would had prevented a major controversy.",
        "pron": "if dı CÖRnılıst hed VErıfayd di ıNAnımıs soors biFOOR PABlişing di ARtıkıl, şii vud hed priVENtıd ı MEYcır KANtrıvörsi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'would' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılmalıdır ('would have prevented')."
      }
    ],
    "expTR": "Olay geçmişte ('before publishing the article') yaşanıp bittiği için şimdiki hayali durum (Tip 2) yerine geçmiş hayali koşul olan Third Conditional ('had verified / would have prevented') kullanılır.",
    "expEN": "Because the event took place in the past ('before publishing the article'), use the Third Conditional ('had verified / would have prevented') instead of the Second Conditional.",
    "expUA": "Оскільки подія відбулася в минулому ('before publishing the article'), замість Second Conditional вживайте Third Conditional ('had verified / would have prevented')."
  },
  // ========================================================================
  // B2 SEVİYESİ SORULAR — PAKET 6 (SORULAR: 26 - 30 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B2",
    "sentenceType": "REGRET",
    "category": "Pişmanlık / Kaçırılan Fırsat (If + had V3, wouldn't have V3)",
    "tr": "Kuzenim çevrimiçi sipariş vermeden önce iade koşullarını dikkatlice incelemiş olsaydı, kargo ücretlerine boşuna para harcamazdı.",
    "ua": "Якби́ моя́ двою́рідна сестра́ переві́рила умо́ви пове́рнення пе́ред замо́вленням онла́йн, вона́ б не витра́тила гро́ші на доста́вку.",
    "uaPron": "yakBI moYA dvoYUrıdna sesTRA pereVİrıla uMOvı poVERnennya PEred zaMOVlennyam onLAYN, voNA b ne VItratıla HROşi na dosTAVku",
    "correctIndex": 1,
    "options": [
      {
        "en": "If my cousin would have examined the return policy before placing the order online, she wouldn't have wasted money on shipping fees.",
        "pron": "if may KAzın vud hev igZEmınd dı riTÖRN PAlısi biFOOR PLEYsing di OORdır onLAYN, şii VUDınt hev VEYStıd MAni on Şİping fiiz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had examined' gelmelidir."
      },
      {
        "en": "If my cousin had examined the return policy before placing the order online, she wouldn't have wasted money on shipping fees.",
        "pron": "if may KAzın hed igZEmınd dı riTÖRN PAlısi biFOOR PLEYsing di OORdır onLAYN, şii VUDınt hev VEYStıd MAni on Şİping fiiz",
        "tag": "Third Conditional (Regret)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "If my cousin examined the return policy before placing the order online, she wouldn't waste money on shipping fees.",
        "pron": "if may KAzın igZEmınd dı riTÖRN PAlısi biFOOR PLEYsing di OORdır onLAYN, şii VUDınt veyst MAni on Şİping fiiz",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Olay geçmişte yaşanıp bittiği için Tip 2 ('examined / wouldn't waste') değil Tip 3 ('had examined / wouldn't have wasted') gerekir."
      },
      {
        "en": "If my cousin had examined the return policy before placing the order online, she wouldn't wasted money on shipping fees.",
        "pron": "if may KAzın hed igZEmınd dı riTÖRN PAlısi biFOOR PLEYsing di OORdır onLAYN, şii VUDınt VEYStıd MAni on Şİping fiiz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'wouldn't' ile V3 ('wasted') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If my cousin had examined the return policy before placing the order online, she wouldn't had wasted money on shipping fees.",
        "pron": "if may KAzın hed igZEmınd dı riTÖRN PAlısi biFOOR PLEYsing di OORdır onLAYN, şii VUDınt hed VEYStıd MAni on Şİping fiiz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'wouldn't' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('wouldn't have wasted')."
      }
    ],
    "expTR": "Geçmişte gerçekleşmemiş bir koşul ve onun olumsuz sonucunu anlatırken 'if' cümleciğinde 'had + V3' ('had examined'), ana cümlede ise 'wouldn't have + V3' ('wouldn't have wasted') kullanılır.",
    "expEN": "Use 'had + V3' ('had examined') in the 'if' clause and 'wouldn't have + V3' ('wouldn't have wasted') in the main clause for an unreal past condition and negative result.",
    "expUA": "Для нереальної умови та її заперечного результату в минулому вживайте 'had + V3' ('had examined') у частині з 'if' та 'wouldn't have + V3' ('wouldn't have wasted') у головній частині."
  },
  {
    "level": "B2",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş İhtimal ve Yetenek (If + had V3, could have V3)",
    "tr": "Arkadaşım tatilden önce fotoğraflarını buluta yedeklemiş olsaydı, tüm dosyalarını kolayca kurtarabilirdi.",
    "ua": "Якби́ мій друг збері́г фотогра́фії у хма́рі пе́ред відпу́сткою, він би міг ле́гко віднови́ти всі свої́ фа́йли.",
    "uaPron": "yakBI miy druh zbeRİH fotohRAfiyi u HMAri PEred vidPUSTkoyu, vin bı mih LEHko vidnoVItı vsi svoYİ FAYlı",
    "correctIndex": 3,
    "options": [
      {
        "en": "If my friend would have backed up his photos to the cloud before the vacation, he could have recovered all his files easily.",
        "pron": "if may frend vud hev bekt ap hiz FOUtouz tuu dı klaud biFOOR dı veyKEYşın, hii kud hev riKAvırd ool hiz faylz İİzıli",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had backed up' gelmelidir."
      },
      {
        "en": "If my friend had backed up his photos to the cloud before the vacation, he could recover all his files easily.",
        "pron": "if may frend hed bekt ap hiz FOUtouz tuu dı klaud biFOOR dı veyKEYşın, hii kud riKAvır ool hiz faylz İİzıli",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki bir imkanı anlatırken 'could + V1' ('could recover') yerine 'could have + V3' ('could have recovered') kullanılmalıdır."
      },
      {
        "en": "If my friend had backed up his photos to the cloud before the vacation, he could recovered all his files easily.",
        "pron": "if may frend hed bekt ap hiz FOUtouz tuu dı klaud biFOOR dı veyKEYşın, hii kud riKAvırd ool hiz faylz İİzıli",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'could' ile V3 ('recovered') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If my friend had backed up his photos to the cloud before the vacation, he could have recovered all his files easily.",
        "pron": "if may frend hed bekt ap hiz FOUtouz tuu dı klaud biFOOR dı veyKEYşın, hii kud hev riKAvırd ool hiz faylz İİzıli",
        "tag": "Past Possibility (could have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If my friend had backed up his photos to the cloud before the vacation, he could had recovered all his files easily.",
        "pron": "if may frend hed bekt ap hiz FOUtouz tuu dı klaud biFOOR dı veyKEYşın, hii kud hed riKAvırd ool hiz faylz İİzıli",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could had' Çekim Hatası: 'could' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('could have recovered')."
      }
    ],
    "expTR": "Geçmişte gerçekleşmesi mümkün olan ancak gerçekleşmeyen bir imkanı anlatırken 'had + V3' ('had backed up') ve 'could have + V3' ('could have recovered') kullanılır.",
    "expEN": "Use 'had + V3' ('had backed up') and 'could have + V3' ('could have recovered') to express an unreal past ability or possibility.",
    "expUA": "Для вираження нереалізованої можливості в минулому вживайте 'had + V3' ('had backed up') та 'could have + V3' ('could have recovered')."
  },
  {
    "level": "B2",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Şu Anki Hayali Durum - Tip 2)",
    "tr": "Şu anda gürültü önleyici bir kulaklığım olsaydı, bu kalabalık kafede çevrimiçi toplantıya rahatça katılırdım.",
    "ua": "Якби́ я мав наву́шники з шумозаглу́шенням за́раз, я б комфо́ртно приєдна́вся до онла́йн-зу́стрічі з цьо́го лю́дного кафе́.",
    "uaPron": "yakBI ya mav naVUŞnıkı z şumozahLUşennyam ZAraz, ya b komFORTno prıyedNAvsya do onLAYN-ZUStrіçi z TSYOho LYUDnoho kaFE",
    "correctIndex": 0,
    "options": [
      {
        "en": "If I owned noise-canceling headphones right now, I would comfortably join the online meeting from this crowded cafe.",
        "pron": "if ay ound noyz-KENsıling HEDfounz rayt nau, ay vud KAMfırtıbli coyn di onLAYN Mİİting fram dis KRAUdıd keFEY",
        "tag": "Second Conditional (Tip 2)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If I had owned noise-canceling headphones right now, I would have comfortably joined the online meeting from this crowded cafe.",
        "pron": "if ay hed ound noyz-KENsıling HEDfounz rayt nau, ay vud hev KAMfırtıbli coynd di onLAYN Mİİting fram dis KRAUdıd keFEY",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: Cümle 'şu anda' ('right now') geçerli olmayan hayali bir durumu anlattığı için Tip 3 değil Tip 2 ('owned / would join') kullanılır."
      },
      {
        "en": "If I own noise-canceling headphones right now, I would comfortably join the online meeting from this crowded cafe.",
        "pron": "if ay oun noyz-KENsıling HEDfounz rayt nau, ay vud KAMfırtıbli coyn di onLAYN Mİİting fram dis KRAUdıd keFEY",
        "tag": "Zaman Uyumu Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Şu anki hayali durumlarda (Second Conditional) 'if' cümleciği Geniş Zaman ('own') değil Past Simple ('owned') ile kurulur."
      },
      {
        "en": "If I would own noise-canceling headphones right now, I would comfortably join the online meeting from this crowded cafe.",
        "pron": "if ay vud oun noyz-KENsıling HEDfounz rayt nau, ay vud KAMfırtıbli coyn di onLAYN Mİİting fram dis KRAUdıd keFEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would' getirilmez ('owned')."
      },
      {
        "en": "If I owned noise-canceling headphones right now, I would comfortably joined the online meeting from this crowded cafe.",
        "pron": "if ay ound noyz-KENsıling HEDfounz rayt nau, ay vud KAMfırtıbli coynd di onLAYN Mİİting fram dis KRAUdıd keFEY",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'would' yardımcı fiilinden sonra fiil geçmiş zaman ('joined') değil yalın halde ('join') kullanılır."
      }
    ],
    "expTR": "Geçmişteki pişmanlıkların aksine, şu anda ('right now') geçerli olmayan hayali durumları anlatırken Second Conditional ('If + V2, would + V1') kullanılır.",
    "expEN": "Unlike past regrets, unreal situations happening 'right now' require the Second Conditional ('If + V2, would + V1').",
    "expUA": "На відміну від жалю про минуле, для нереальних ситуацій у теперішньому ('right now') вживається Second Conditional ('If + V2, would + V1')."
  },
  {
    "level": "B2",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş Zayıf Olasılık (If + had V3, might have V3)",
    "tr": "Navigasyon uygulamasını evden çıkmadan önce açmış olsaydık, yoğun trafik sıkışıklığından kaçınmış olabilirdik.",
    "ua": "Якби́ ми запусти́ли навіга́тор пе́ред ви́ходом з до́му, ми б, можли́во, уникну́ли величе́зного за́тору.",
    "uaPron": "yakBI mı zapusTIl naviHAtor PEred VIhodom z DOmu, mı b, mojLIvo, uNIKnulı velıÇEZnoho ZAtoru",
    "correctIndex": 4,
    "options": [
      {
        "en": "If we would have launched the navigation app before leaving home, we might have avoided the massive traffic jam.",
        "pron": "if vii vud hev loonçt dı nevıGEYşın ep biFOOR Lİİving houm, vii mayt hev ıVOYdıd dı MEsıv TREfik cem",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would have' getirilmez ('had launched')."
      },
      {
        "en": "If we had launched the navigation app before leaving home, we might avoided the massive traffic jam.",
        "pron": "if vii hed loonçt dı nevıGEYşın ep biFOOR Lİİving houm, vii mayt ıVOYdıd dı MEsıv TREfik cem",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'might' ile V3 ('avoided') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If we launched the navigation app before leaving home, we might avoid the massive traffic jam.",
        "pron": "if vii loonçt dı nevıGEYşın ep biFOOR Lİİving houm, vii mayt ıVOYD dı MEsıv TREfik cem",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişte yaşanmış bir yolculuğu anlattığı için 'had launched / might have avoided' yapısı gerekir."
      },
      {
        "en": "If we had launched the navigation app before leaving home, we might had avoided the massive traffic jam.",
        "pron": "if vii hed loonçt dı nevıGEYşın ep biFOOR Lİİving houm, vii mayt hed ıVOYdıd dı MEsıv TREfik cem",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'might had' Çekim Hatası: 'might' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılmalıdır ('might have avoided')."
      },
      {
        "en": "If we had launched the navigation app before leaving home, we might have avoided the massive traffic jam.",
        "pron": "if vii hed loonçt dı nevıGEYşın ep biFOOR Lİİving houm, vii mayt hev ıVOYdıd dı MEsıv TREfik cem",
        "tag": "Past Possibility (might have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişteki bir koşul gerçekleşseydi ortaya çıkabilecek zayıf olasılığı anlatmak için ana cümlede 'might have + V3' ('might have avoided') kullanılır.",
    "expEN": "Use 'might have + V3' ('might have avoided') in the main clause to express a past possibility that did not occur.",
    "expUA": "Для вираження можливої дії в минулому, яка так і не відбулася, у головному реченні вживається 'might have + V3' ('might have avoided')."
  },
  {
    "level": "B2",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Geçmişteki Hayali Sonuç - Tip 3)",
    "tr": "Biletleri geçen hafta çevrimiçi satın almış olsaydık, dün geceki konserde en ön sırada otururduk.",
    "ua": "Якби́ ми купи́ли квитки́ онла́йн мину́лого ти́жня, ми б сиді́ли в пе́ршому ряду́ на вчора́шньому конце́рті.",
    "uaPron": "yakBI mı kuPIlı kvıtKI onLAYN mıNUloHo TIJnya, mı b sıDİlı v PERşomu ryaDU na vçoRAŞnyomu konTSERti",
    "correctIndex": 2,
    "options": [
      {
        "en": "If we purchased the tickets online last week, we would sit in the front row at last night's concert.",
        "pron": "if vii PÖRçıst dı Tİkıts onLAYN lest viik, vii vud sit in dı frant rou et lest nayts KANsırt",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: 'last week / last night' geçmişte tamamlanmış bir olayı belirttiği için Tip 2 ('purchased / would sit') değil Tip 3 ('had purchased / would have sat') gerekir."
      },
      {
        "en": "If we had purchased the tickets online last week, we would have sitted in the front row at last night's concert.",
        "pron": "if vii hed PÖRçıst dı Tİkıts onLAYN lest viik, vii vud hev Sİtıd in dı frant rou et lest nayts KANsırt",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Düzensiz Fiil Çekim Hatası: 'sit' fiilinin 3. hali 'sitted' değil 'sat' biçimindedir."
      },
      {
        "en": "If we had purchased the tickets online last week, we would have sat in the front row at last night's concert.",
        "pron": "if vii hed PÖRçıst dı Tİkıts onLAYN lest viik, vii vud hev set in dı frant rou et lest nayts KANsırt",
        "tag": "Third Conditional (Tip 3)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If we would have purchased the tickets online last week, we would have sat in the front row at last night's concert.",
        "pron": "if vii vud hev PÖRçıst dı Tİkıts onLAYN lest viik, vii vud hev set in dı frant rou et lest nayts KANsırt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would have' gelmez ('had purchased')."
      },
      {
        "en": "If we had purchased the tickets online last week, we would had sat in the front row at last night's concert.",
        "pron": "if vii hed PÖRçıst dı Tİkıts onLAYN lest viik, vii vud hed set in dı frant rou et lest nayts KANsırt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'would' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılmalıdır ('would have sat')."
      }
    ],
    "expTR": "Olay geçmişte ('last week / last night') yaşanıp bittiği için şimdiki hayali durum (Tip 2) yerine geçmiş hayali koşul olan Third Conditional ('had purchased / would have sat') kullanılır.",
    "expEN": "Because the event happened in the past ('last week / last night'), use the Third Conditional ('had purchased / would have sat') rather than the Second Conditional.",
    "expUA": "Оскільки подія відбулася в минулому ('last week / last night'), замість Second Conditional вживайте Third Conditional ('had purchased / would have sat')."
  },
  // ========================================================================
  // B2 SEVİYESİ SORULAR — PAKET 7 (SORULAR: 31 - 35 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B2",
    "sentenceType": "REGRET",
    "category": "Pişmanlık / Kaçırılan Fırsat (If + had V3, wouldn't have V3)",
    "tr": "Ev arkadaşım ücretsiz deneme süresi dolmadan önce aboneliği iptal etmiş olsaydı, istenmeyen bir yenileme ücreti ödemezdi.",
    "ua": "Якби́ моя́ сусі́дка по кімна́ті скасува́ла підпи́ску до закінче́ння безкошто́вного про́бного пері́оду, вона́ б не заплати́ла за неба́жане поно́влення.",
    "uaPron": "yakBI moYA suSİDka po kimNAti skasuVAla pidPISku do zakinÇENnya bezkoşTOVnoho PROBnoho peRİodu, voNA b ne zaplaTIla za neBAjane poNOVlennya",
    "correctIndex": 3,
    "options": [
      {
        "en": "If my roommate would have canceled the subscription before the free trial expired, she wouldn't have paid for an unwanted renewal.",
        "pron": "if may RUUMmeyt vud hev KENsıld dı sıbSKRİPşın biFOOR dı frii TRAYıl ikSPAYırd, şii VUDınt hev peyd for en anVANtıd riNUUıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had canceled' gelmelidir."
      },
      {
        "en": "If my roommate canceled the subscription before the free trial expired, she wouldn't pay for an unwanted renewal.",
        "pron": "if may RUUMmeyt KENsıld dı sıbSKRİPşın biFOOR dı frii TRAYıl ikSPAYırd, şii VUDınt pey for en anVANtıd riNUUıl",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Olay geçmişte yaşanıp bittiği için Tip 2 ('canceled / wouldn't pay') değil Tip 3 ('had canceled / wouldn't have paid') gerekir."
      },
      {
        "en": "If my roommate had canceled the subscription before the free trial expired, she wouldn't paid for an unwanted renewal.",
        "pron": "if may RUUMmeyt hed KENsıld dı sıbSKRİPşın biFOOR dı frii TRAYıl ikSPAYırd, şii VUDınt peyd for en anVANtıd riNUUıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'wouldn't' ile V3 ('paid') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If my roommate had canceled the subscription before the free trial expired, she wouldn't have paid for an unwanted renewal.",
        "pron": "if may RUUMmeyt hed KENsıld dı sıbSKRİPşın biFOOR dı frii TRAYıl ikSPAYırd, şii VUDınt hev peyd for en anVANtıd riNUUıl",
        "tag": "Third Conditional (Regret)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "If my roommate had canceled the subscription before the free trial expired, she wouldn't had paid for an unwanted renewal.",
        "pron": "if may RUUMmeyt hed KENsıld dı sıbSKRİPşın biFOOR dı frii TRAYıl ikSPAYırd, şii VUDınt hed peyd for en anVANtıd riNUUıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'wouldn't' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('wouldn't have paid')."
      }
    ],
    "expTR": "Geçmişte gerçekleşmemiş bir koşul ve onun olumsuz sonucunu anlatırken 'if' cümleciğinde 'had + V3' ('had canceled'), ana cümlede ise 'wouldn't have + V3' ('wouldn't have paid') kullanılır.",
    "expEN": "Use 'had + V3' ('had canceled') in the 'if' clause and 'wouldn't have + V3' ('wouldn't have paid') in the main clause for an unreal past condition and negative result.",
    "expUA": "Для нереальної умови та її заперечного результату в минулому вживайте 'had + V3' ('had canceled') у частині з 'if' та 'wouldn't have + V3' ('wouldn't have paid') у головній частині."
  },
  {
    "level": "B2",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş İhtimal ve Yetenek (If + had V3, could have V3)",
    "tr": "Yolcular mobil uygulama üzerinden çevrimiçi check-in yapmış olsalardı, uzun bagaj teslim kuyruğunu atlayabilirlerdi.",
    "ua": "Якби́ пасажи́ри зареєструва́лися онла́йн че́рез мобі́льний дода́ток, вони́ б моглѝ омину́ти до́вгу че́ргу на зда́чу багажу́.",
    "uaPron": "yakBI pasaJIrı zareyestruVAlısya onLAYN ÇErez moBİLniy doDAtok, voNI b mohLI omıNUtı DOVhu ÇERhu na ZDAçu bahaJU",
    "correctIndex": 0,
    "options": [
      {
        "en": "If the passengers had checked in online through the mobile app, they could have skipped the long baggage drop line.",
        "pron": "if dı PEsıncırz hed çekt in onLAYN θruu dı MOUbıl ep, dey kud hev skipt dı long BEgıc drap layn",
        "tag": "Past Possibility (could have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If the passengers would have checked in online through the mobile app, they could have skipped the long baggage drop line.",
        "pron": "if dı PEsıncırz vud hev çekt in onLAYN θruu dı MOUbıl ep, dey kud hev skipt dı long BEgıc drap layn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had checked in' gelmelidir."
      },
      {
        "en": "If the passengers had checked in online through the mobile app, they could skip the long baggage drop line.",
        "pron": "if dı PEsıncırz hed çekt in onLAYN θruu dı MOUbıl ep, dey kud skip dı long BEgıc drap layn",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki bir imkanı anlatırken 'could + V1' ('could skip') yerine 'could have + V3' ('could have skipped') kullanılmalıdır."
      },
      {
        "en": "If the passengers had checked in online through the mobile app, they could skipped the long baggage drop line.",
        "pron": "if dı PEsıncırz hed çekt in onLAYN θruu dı MOUbıl ep, dey kud skipt dı long BEgıc drap layn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'could' ile V3 ('skipped') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If the passengers had checked in online through the mobile app, they could had skipped the long baggage drop line.",
        "pron": "if dı PEsıncırz hed çekt in onLAYN θruu dı MOUbıl ep, dey kud hed skipt dı long BEgıc drap layn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could had' Çekim Hatası: 'could' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('could have skipped')."
      }
    ],
    "expTR": "Geçmişte gerçekleşmesi mümkün olan ancak gerçekleşmeyen bir imkanı anlatırken 'had + V3' ('had checked in') ve 'could have + V3' ('could have skipped') kullanılır.",
    "expEN": "Use 'had + V3' ('had checked in') and 'could have + V3' ('could have skipped') to express an unreal past ability or possibility.",
    "expUA": "Для вираження нереалізованої можливості в минулому вживайте 'had + V3' ('had checked in') та 'could have + V3' ('could have skipped')."
  },
  {
    "level": "B2",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Şu Anki Hayali Durum - Tip 2)",
    "tr": "Şu anda evden uzaktan çalışabilseydim, her sabah yoğun trafikte bir saat harcamazdım.",
    "ua": "Якби́ я за́раз працюва́в відда́лено з до́му, я б не витрача́в годи́ну в си́льному за́торі щора́нку.",
    "uaPron": "yakBI ya ZAraz pratsyuVAV vidDAleno z DOmu, ya b ne vıtraÇAV hoDInu v SILnomu ZAtori şçoRANku",
    "correctIndex": 4,
    "options": [
      {
        "en": "If I had worked remotely from home right now, I wouldn't have spent an hour in heavy traffic every morning.",
        "pron": "if ay hed vörkt riMOUTli fram houm rayt nau, ay VUDınt hev spent en AUır in HEvi TREfik EVri MOORning",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: Cümle 'şu anda' ('right now') geçerli olmayan hayali bir durumu anlattığı için Tip 3 değil Tip 2 ('worked / wouldn't spend') kullanılır."
      },
      {
        "en": "If I work remotely from home right now, I wouldn't spend an hour in heavy traffic every morning.",
        "pron": "if ay vörk riMOUTli fram houm rayt nau, ay VUDınt spend en AUır in HEvi TREfik EVri MOORning",
        "tag": "Zaman Uyumu Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Şu anki hayali durumlarda (Second Conditional) 'if' cümleciği Geniş Zaman ('work') değil Past Simple ('worked') ile kurulur."
      },
      {
        "en": "If I would work remotely from home right now, I wouldn't spend an hour in heavy traffic every morning.",
        "pron": "if ay vud vörk riMOUTli fram houm rayt nau, ay VUDınt spend en AUır in HEvi TREfik EVri MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would' getirilmez ('worked')."
      },
      {
        "en": "If I worked remotely from home right now, I wouldn't spent an hour in heavy traffic every morning.",
        "pron": "if ay vörkt riMOUTli fram houm rayt nau, ay VUDınt spent en AUır in HEvi TREfik EVri MOORning",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'wouldn't' yardımcı fiilinden sonra fiil geçmiş zaman ('spent') değil yalın halde ('spend') kullanılır."
      },
      {
        "en": "If I worked remotely from home right now, I wouldn't spend an hour in heavy traffic every morning.",
        "pron": "if ay vörkt riMOUTli fram houm rayt nau, ay VUDınt spend en AUır in HEvi TREfik EVri MOORning",
        "tag": "Second Conditional (Tip 2)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişteki pişmanlıkların aksine, şu anda ('right now') geçerli olmayan hayali durumları anlatırken Second Conditional ('If + V2, wouldn't + V1') kullanılır.",
    "expEN": "Unlike past regrets, unreal situations happening 'right now' require the Second Conditional ('If + V2, wouldn't + V1').",
    "expUA": "На відміну від жалю про минуле, для нереальних ситуацій у теперішньому ('right now') вживається Second Conditional ('If + V2, wouldn't + V1')."
  },
  {
    "level": "B2",
    "sentenceType": "REGRET",
    "category": "Third Conditional (Wh- Soru - How would + S + have + V3)",
    "tr": "Kurye teslimat kodunu telefonuna göndermemiş olsaydı, komşun paketi nasıl teslim alırdı?",
    "ua": "Як би твій сусі́д забра́в поси́лку, якби́ кур'є́р не надісла́в код доста́вки на його́ телефо́н?",
    "uaPron": "yak bı tviy suSİD zabRAV poSILku, yakBI kurYER ne nadisLAV kod dosTAVkı na yoHO teleFON",
    "correctIndex": 1,
    "options": [
      {
        "en": "How your neighbor would have picked up the package if the courier hadn't sent the delivery code to his phone?",
        "pron": "hau yor NEYbır vud hev pikt ap dı PEkıc if dı KUUriır HEDınt sent dı diLİvıri koud tuu hiz foun",
        "tag": "Soru Dizilimi Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'would' yardımcı fiili 'your neighbor' öznesinden önce gelmelidir ('How would your neighbor have picked up')."
      },
      {
        "en": "How would your neighbor have picked up the package if the courier hadn't sent the delivery code to his phone?",
        "pron": "hau vud yor NEYbır hev pikt ap dı PEkıc if dı KUUriır HEDınt sent dı diLİvıri koud tuu hiz foun",
        "tag": "Third Conditional (Wh-)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "How would your neighbor picked up the package if the courier hadn't sent the delivery code to his phone?",
        "pron": "hau vud yor NEYbır pikt ap dı PEkıc if dı KUUriır HEDınt sent dı diLİvıri koud tuu hiz foun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Soru yapısında 'How would + özne' sonrasında 'have' atlanamaz ('have picked up')."
      },
      {
        "en": "How would your neighbor have picked up the package if the courier wouldn't have sent the delivery code to his phone?",
        "pron": "hau vud yor NEYbır hev pikt ap dı PEkıc if dı KUUriır VUDınt hev sent dı diLİvıri koud tuu hiz foun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Olumsuz koşulda 'if' cümleciği 'hadn't sent' ile kurulmalıdır."
      },
      {
        "en": "How would your neighbor have picked up the package if the courier didn't send the delivery code to his phone?",
        "pron": "hau vud yor NEYbır hev pikt ap dı PEkıc if dı KUUriır DİDınt send dı diLİvıri koud tuu hiz foun",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişteki olumsuz koşul için 'didn't send' yerine 'hadn't sent' gerekir."
      }
    ],
    "expTR": "Geçmişe yönelik hayali yöntem sorularında 'How + would + Özne + have + V3 + if + Özne + hadn't + V3?' sırası takip edilir.",
    "expEN": "In past unreal questions asking how an action would have been completed, follow 'How + would + Subject + have + V3 + if + Subject + hadn't + V3?'.",
    "expUA": "У спеціальних питаннях про спосіб виконання дії в нереальному минулому дотримуйтеся порядку слів 'How + would + Підмет + have + V3 + if + Підмет + hadn't + V3?'."
  },
  {
    "level": "B2",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş Zayıf Olasılık (If + had V3, might have V3)",
    "tr": "Grup önceden masa ayırtmış olsaydı, cuma akşamı sahildeki restoranda daha sessiz bir köşe bulmuş olabilirlerdi.",
    "ua": "Якби́ гру́па заздалегі́дь забронюва́ла сто́лик, вони́ б, можли́во, знайшли́ тихі́ший куто́чок у рестора́ні бі́ля води́ в п'я́тницю вве́чері.",
    "uaPron": "yakBI HRUpa zazdaleHİD zabronyuVAla STOlık, voNI b, mojLIvo, znayşLI tıHİşıy kuTOçok u restoRAni Bİlya voDI v PYATnıtsyu VVEçeri",
    "correctIndex": 2,
    "options": [
      {
        "en": "If the group would have reserved a table in advance, they might have found a quieter corner at the waterfront restaurant on Friday night.",
        "pron": "if dı gruup vud hev riZÖRVD ı TEYbıl in edVENS, dey mayt hev faund ı KVAYıtır KOORnır et dı VAtırfrant REStırant on FRAYdey nayt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would have' getirilmez ('had reserved')."
      },
      {
        "en": "If the group had reserved a table in advance, they might found a quieter corner at the waterfront restaurant on Friday night.",
        "pron": "if dı gruup hed riZÖRVD ı TEYbıl in edVENS, dey mayt faund ı KVAYıtır KOORnır et dı VAtırfrant REStırant on FRAYdey nayt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'might' ile V3 ('found') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If the group had reserved a table in advance, they might have found a quieter corner at the waterfront restaurant on Friday night.",
        "pron": "if dı gruup hed riZÖRVD ı TEYbıl in edVENS, dey mayt hev faund ı KVAYıtır KOORnır et dı VAtırfrant REStırant on FRAYdey nayt",
        "tag": "Past Possibility (might have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If the group reserved a table in advance, they might find a quieter corner at the waterfront restaurant on Friday night.",
        "pron": "if dı gruup riZÖRVD ı TEYbıl in edVENS, dey mayt faynd ı KVAYıtır KOORnır et dı VAtırfrant REStırant on FRAYdey nayt",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: 'on Friday night' geçmişte yaşanmış bir akşamı anlattığı için 'had reserved / might have found' yapısı gerekir."
      },
      {
        "en": "If the group had reserved a table in advance, they might had found a quieter corner at the waterfront restaurant on Friday night.",
        "pron": "if dı gruup hed riZÖRVD ı TEYbıl in edVENS, dey mayt hed faund ı KVAYıtır KOORnır et dı VAtırfrant REStırant on FRAYdey nayt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'might had' Çekim Hatası: 'might' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılmalıdır ('might have found')."
      }
    ],
    "expTR": "Geçmişteki bir koşul gerçekleşseydi ortaya çıkabilecek zayıf olasılığı anlatmak için ana cümlede 'might have + V3' ('might have found') kullanılır.",
    "expEN": "Use 'might have + V3' ('might have found') in the main clause to express a past possibility that did not occur.",
    "expUA": "Для вираження можливої дії в минулому, яка так і не відбулася, у головному реченні вживається 'might have + V3' ('might have found')."
  },
  // ========================================================================
  // B2 SEVİYESİ SORULAR — PAKET 8 (SORULAR: 36 - 40 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B2",
    "sentenceType": "REGRET",
    "category": "Pişmanlık / Kaçırılan Fırsat (If + had V3, wouldn't have V3)",
    "tr": "Partnerim taşınabilir şarj cihazını geceden şarj etmiş olsaydı, doğa yürüyüşü sırasında telefonunun şarjı bitmezdi.",
    "ua": "Якби́ мій партне́р заряди́в портати́вний заря́дний при́стрій на ніч, його́ телефо́н не розряди́вся б під час прогу́лянки.",
    "uaPron": "yakBI miy partNER zaryaDIV portaTIVnıy zaRYADnıy PRIStriy na niç, yoHO teleFON ne rozryaDIVsya b pid ças proHUlyankı",
    "correctIndex": 4,
    "options": [
      {
        "en": "If my partner would have charged his portable charger overnight, his phone wouldn't have run out of battery during the hike.",
        "pron": "if may PARTnır vud hev çarcd hiz PORtıbıl ÇARcır ouvırNAYT, hiz foun VUDınt hev ran aut ov BEtıri DYUring dı hayk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had charged' gelmelidir."
      },
      {
        "en": "If my partner charged his portable charger overnight, his phone wouldn't run out of battery during the hike.",
        "pron": "if may PARTnır çarcd hiz PORtıbıl ÇARcır ouvırNAYT, hiz foun VUDınt ran aut ov BEtıri DYUring dı hayk",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Olay geçmişte yaşanıp bittiği için Tip 2 ('charged / wouldn't run out') değil Tip 3 ('had charged / wouldn't have run out') gerekir."
      },
      {
        "en": "If my partner had charged his portable charger overnight, his phone wouldn't have ran out of battery during the hike.",
        "pron": "if may PARTnır hed çarcd hiz PORtıbıl ÇARcır ouvırNAYT, hiz foun VUDınt hev ren aut ov BEtıri DYUring dı hayk",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Fiilin 3. Hali (V3) Yerine V2 Kullanımı: 'run' fiilinin 3. hali 'ran' değil yine 'run' biçimindedir."
      },
      {
        "en": "If my partner had charged his portable charger overnight, his phone wouldn't had run out of battery during the hike.",
        "pron": "if may PARTnır hed çarcd hiz PORtıbıl ÇARcır ouvırNAYT, hiz foun VUDınt hed ran aut ov BEtıri DYUring dı hayk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'wouldn't' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('wouldn't have run out')."
      },
      {
        "en": "If my partner had charged his portable charger overnight, his phone wouldn't have run out of battery during the hike.",
        "pron": "if may PARTnır hed çarcd hiz PORtıbıl ÇARcır ouvırNAYT, hiz foun VUDınt hev ran aut ov BEtıri DYUring dı hayk",
        "tag": "Third Conditional (Regret)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişte gerçekleşmemiş bir koşul ve onun olumsuz sonucunu anlatırken 'if' cümleciğinde 'had + V3' ('had charged'), ana cümlede ise 'wouldn't have + V3' ('wouldn't have run out') kullanılır.",
    "expEN": "Use 'had + V3' ('had charged') in the 'if' clause and 'wouldn't have + V3' ('wouldn't have run out') in the main clause for an unreal past condition and negative result.",
    "expUA": "Для нереальної умови та її заперечного результату в минулому вживайте 'had + V3' ('had charged') у частині з 'if' та 'wouldn't have + V3' ('wouldn't have run out') у головній частині."
  },
  {
    "level": "B2",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Şu Anki Hayali Durum - Tip 2)",
    "tr": "Şu anda daha hızlı bir internet bağlantımız olsaydı, filmi donmadan yüksek kalitede izlerdik.",
    "ua": "Якби́ ми ма́ли швидше́ інтерне́т-з'є́днання за́раз, ми б диви́лися фільм у висо́кій я́кості без зависа́нь.",
    "uaPron": "yakBI mı MAlı ŞVIDşe interNET zyedNANnya ZAraz, mı b dıVIlisya film u vıSOkiy YAkoşti bez zavıSAN",
    "correctIndex": 2,
    "options": [
      {
        "en": "If we had had a faster internet connection right now, we would have streamed the movie in high quality without buffering.",
        "pron": "if vii hed hed ı FEStır İNtırnet kıNEKşın rayt nau, vii vud hev striimd dı MUUvi in hay KVAlıti viDAUT BAFıring",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: Cümle 'şu anda' ('right now') geçerli olmayan hayali bir durumu anlattığı için Tip 3 değil Tip 2 ('had / would stream') kullanılır."
      },
      {
        "en": "If we have a faster internet connection right now, we would stream the movie in high quality without buffering.",
        "pron": "if vii hev ı FEStır İNtırnet kıNEKşın rayt nau, vii vud striim dı MUUvi in hay KVAlıti viDAUT BAFıring",
        "tag": "Zaman Uyumu Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Şu anki hayali durumlarda (Second Conditional) 'if' cümleciği Geniş Zaman ('have') değil Past Simple ('had') ile kurulur."
      },
      {
        "en": "If we had a faster internet connection right now, we would stream the movie in high quality without buffering.",
        "pron": "if vii hed ı FEStır İNtırnet kıNEKşın rayt nau, vii vud striim dı MUUvi in hay KVAlıti viDAUT BAFıring",
        "tag": "Second Conditional (Tip 2)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If we would have a faster internet connection right now, we would stream the movie in high quality without buffering.",
        "pron": "if vii vud hev ı FEStır İNtırnet kıNEKşın rayt nau, vii vud striim dı MUUvi in hay KVAlıti viDAUT BAFıring",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would' getirilmez ('had')."
      },
      {
        "en": "If we had a faster internet connection right now, we would streamed the movie in high quality without buffering.",
        "pron": "if vii hed ı FEStır İNtırnet kıNEKşın rayt nau, vii vud striimd dı MUUvi in hay KVAlıti viDAUT BAFıring",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'would' yardımcı fiilinden sonra fiil geçmiş zaman ('streamed') değil yalın halde ('stream') kullanılır."
      }
    ],
    "expTR": "Geçmişteki pişmanlıkların aksine, şu anda ('right now') geçerli olmayan hayali durumları anlatırken Second Conditional ('If + V2, would + V1') kullanılır.",
    "expEN": "Unlike past regrets, unreal situations happening 'right now' require the Second Conditional ('If + V2, would + V1').",
    "expUA": "На відміну від жалю про минуле, для нереальних ситуацій у теперішньому ('right now') вживається Second Conditional ('If + V2, would + V1')."
  },
  {
    "level": "B2",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş İhtimal ve Yetenek (If + had V3, could have V3)",
    "tr": "Arkadaşlarım uçuş fiyatlarını birkaç hafta önce karşılaştırmış olsalardı, aktarmasız uçuşta çok daha ucuz bilet bulabilirlerdi.",
    "ua": "Якби́ мої́ дру́зі порівня́ли ці́ни на авіаквитки́ на кі́лька ти́жнів рані́ше, вони́ б моглѝ знайти́ зна́чно деше́вші квитки́ на прями́й рейс.",
    "uaPron": "yakBI moYİ DRUzi porivNYAlı TSİnı na aviakvıtKI na KİLka TIJniv raNİşe, voNI b mohLI znayTI ZNAÇno deŞEVşi kvıtKI na pryaMIY reys",
    "correctIndex": 0,
    "options": [
      {
        "en": "If my friends had compared flight prices a few weeks earlier, they could have found much cheaper tickets on a direct flight.",
        "pron": "if may frendz hed kımPEERD flayt PRAYsız ı fyuu viiks ÖÖRliır, dey kud hev faund maç Çİİpır Tİkıts on ı dıREKT flayt",
        "tag": "Past Possibility (could have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If my friends would have compared flight prices a few weeks earlier, they could have found much cheaper tickets on a direct flight.",
        "pron": "if may frendz vud hev kımPEERD flayt PRAYsız ı fyuu viiks ÖÖRliır, dey kud hev faund maç Çİİpır Tİkıts on ı dıREKT flayt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had compared' gelmelidir."
      },
      {
        "en": "If my friends had compared flight prices a few weeks earlier, they could find much cheaper tickets on a direct flight.",
        "pron": "if may frendz hed kımPEERD flayt PRAYsız ı fyuu viiks ÖÖRliır, dey kud faynd maç Çİİpır Tİkıts on ı dıREKT flayt",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki bir imkanı anlatırken 'could + V1' ('could find') yerine 'could have + V3' ('could have found') kullanılmalıdır."
      },
      {
        "en": "If my friends had compared flight prices a few weeks earlier, they could found much cheaper tickets on a direct flight.",
        "pron": "if may frendz hed kımPEERD flayt PRAYsız ı fyuu viiks ÖÖRliır, dey kud faund maç Çİİpır Tİkıts on ı dıREKT flayt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'could' ile V3 ('found') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If my friends had compared flight prices a few weeks earlier, they could had found much cheaper tickets on a direct flight.",
        "pron": "if may frendz hed kımPEERD flayt PRAYsız ı fyuu viiks ÖÖRliır, dey kud hed faund maç Çİİpır Tİkıts on ı dıREKT flayt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could had' Çekim Hatası: 'could' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('could have found')."
      }
    ],
    "expTR": "Geçmişte gerçekleşmesi mümkün olan ancak gerçekleşmeyen bir imkanı anlatırken 'had + V3' ('had compared') ve 'could have + V3' ('could have found') kullanılır.",
    "expEN": "Use 'had + V3' ('had compared') and 'could have + V3' ('could have found') to express an unreal past ability or possibility.",
    "expUA": "Для вираження нереалізованої можливості в минулому вживайте 'had + V3' ('had compared') та 'could have + V3' ('could have found')."
  },
  {
    "level": "B2",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Geçmişteki Hayali Sonuç - Tip 3)",
    "tr": "Geçen ay daireyi ayırtmadan önce misafir yorumlarını okumuş olsaydık, bu kadar gürültülü bir caddede kalmazdık.",
    "ua": "Якби́ ми прочита́ли ві́дгуки госте́й пе́ред бронюва́нням кварти́ри мину́лого мі́сяця, ми б не зупини́лися на такі́й галасли́вій ву́лиці.",
    "uaPron": "yakBI mı proçıTAlı VİDhukı hosTEY PEred bronyuVANnyam kvarTIrı mıNUloHo Mİsyatsya, mı b ne zupıNIlisya na taKİY halasLIviy VUlitsi",
    "correctIndex": 3,
    "options": [
      {
        "en": "If we read the guest reviews before booking the apartment last month, we wouldn't stay on such a noisy street.",
        "pron": "if vii red dı gest riVYUUZ biFOOR BUking di ıPARTmınt lest manθ, vii VUDınt stey on saç ı NOYzi striit",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: 'last month' geçmişte tamamlanmış bir durumu belirttiği için Tip 2 ('read / wouldn't stay') değil Tip 3 ('had read / wouldn't have stayed') gerekir."
      },
      {
        "en": "If we would have read the guest reviews before booking the apartment last month, we wouldn't have stayed on such a noisy street.",
        "pron": "if vii vud hev red dı gest riVYUUZ biFOOR BUking di ıPARTmınt lest manθ, vii VUDınt hev steyd on saç ı NOYzi striit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would have' gelmez ('had read')."
      },
      {
        "en": "If we had read the guest reviews before booking the apartment last month, we wouldn't stayed on such a noisy street.",
        "pron": "if vii hed red dı gest riVYUUZ biFOOR BUking di ıPARTmınt lest manθ, vii VUDınt steyd on saç ı NOYzi striit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'wouldn't' ile V3 ('stayed') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If we had read the guest reviews before booking the apartment last month, we wouldn't have stayed on such a noisy street.",
        "pron": "if vii hed red dı gest riVYUUZ biFOOR BUking di ıPARTmınt lest manθ, vii VUDınt hev steyd on saç ı NOYzi striit",
        "tag": "Third Conditional (Tip 3)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If we had read the guest reviews before booking the apartment last month, we wouldn't had stayed on such a noisy street.",
        "pron": "if vii hed red dı gest riVYUUZ biFOOR BUking di ıPARTmınt lest manθ, vii VUDınt hed steyd on saç ı NOYzi striit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'wouldn't' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılmalıdır ('wouldn't have stayed')."
      }
    ],
    "expTR": "Olay geçmişte ('last month') yaşanıp bittiği için şimdiki hayali durum (Tip 2) yerine geçmiş hayali koşul olan Third Conditional ('had read / wouldn't have stayed') kullanılır.",
    "expEN": "Because the event happened in the past ('last month'), use the Third Conditional ('had read / wouldn't have stayed') rather than the Second Conditional.",
    "expUA": "Оскільки подія відбулася в минулому ('last month'), замість Second Conditional вживайте Third Conditional ('had read / wouldn't have stayed')."
  },
  {
    "level": "B2",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş Zayıf Olasılık (If + had V3, might have V3)",
    "tr": "Kuzenim canlı konumunu mesajlaşma uygulamasında paylaşmış olsaydı, kurye daireyi çok daha hızlı bulmuş olabilirdi.",
    "ua": "Якби́ моя́ двою́рідна сестра́ поділи́лася сво́єю геолока́цією в ме́сенджері, кур'є́р міг би знайти́ кварти́ру набага́то шви́дше.",
    "uaPron": "yakBI moYA dvoYUrıdna sesTRA podiLIlasya svoYEyu heoloKAtsiyeyu v MEsenceri, kurYER mih bı znayTI nabaHAto ŞVIDşe",
    "correctIndex": 1,
    "options": [
      {
        "en": "If my cousin would have shared her live location on the messaging app, the courier might have found the apartment much faster.",
        "pron": "if may KAzın vud hev şeerd hör layv louKEYşın on dı MEsıcing ep, dı KUUriır mayt hev faund di ıPARTmınt maç FEStır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would have' getirilmez ('had shared')."
      },
      {
        "en": "If my cousin had shared her live location on the messaging app, the courier might have found the apartment much faster.",
        "pron": "if may KAzın hed şeerd hör layv louKEYşın on dı MEsıcing ep, dı KUUriır mayt hev faund di ıPARTmınt maç FEStır",
        "tag": "Past Possibility (might have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If my cousin had shared her live location on the messaging app, the courier might found the apartment much faster.",
        "pron": "if may KAzın hed şeerd hör layv louKEYşın on dı MEsıcing ep, dı KUUriır mayt faund di ıPARTmınt maç FEStır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'might' ile V3 ('found') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If my cousin shared her live location on the messaging app, the courier might find the apartment much faster.",
        "pron": "if may KAzın şeerd hör layv louKEYşın on dı MEsıcing ep, dı KUUriır mayt faynd di ıPARTmınt maç FEStır",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişte yaşanmış bir teslimatı anlattığı için 'had shared / might have found' yapısı gerekir."
      },
      {
        "en": "If my cousin had shared her live location on the messaging app, the courier might had found the apartment much faster.",
        "pron": "if may KAzın hed şeerd hör layv louKEYşın on dı MEsıcing ep, dı KUUriır mayt hed faund di ıPARTmınt maç FEStır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'might had' Çekim Hatası: 'might' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılmalıdır ('might have found')."
      }
    ],
    "expTR": "Geçmişteki bir koşul gerçekleşseydi ortaya çıkabilecek zayıf olasılığı anlatmak için ana cümlede 'might have + V3' ('might have found') kullanılır.",
    "expEN": "Use 'might have + V3' ('might have found') in the main clause to express a past possibility that did not occur.",
    "expUA": "Для вираження можливої дії в минулому, яка так і не відбулася, у головному реченні вживається 'might have + V3' ('might have found')."
  },
  // ========================================================================
  // B2 SEVİYESİ SORULAR — PAKET 9 (SORULAR: 41 - 45 / HEDEF: 50)
  // ========================================================================
  {
    "level": "B2",
    "sentenceType": "REGRET",
    "category": "Third Conditional (Wh- Soru - How would + S + have + V3)",
    "tr": "Hava yolu uygulaması ona kapı değişikliğini bildirmemiş olsaydı, kız kardeşim uçağına nasıl yetişirdi?",
    "ua": "Як би моя́ сестра́ всти́гла на свій рейс, якби́ дода́ток авіакомпа́нії не повідо́мив її́ про змі́ну ви́ходу?",
    "uaPron": "yak bı moYA sesTRA VSTIHla na sviy reys, yakBI doDAtok aviakomPAniyi ne poviDOmıv yiYİ pro ZMİnu VIhodu",
    "correctIndex": 2,
    "options": [
      {
        "en": "How my sister would have caught her flight if the airline app hadn't notified her of the gate change?",
        "pron": "hau may SİStır vud hev koot hör flayt if di EERlayn ep HEDınt NOUtıfayd hör ov dı geyt çeync",
        "tag": "Soru Dizilimi Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'would' yardımcı fiili 'my sister' öznesinden önce gelmelidir ('How would my sister have caught')."
      },
      {
        "en": "How would my sister caught her flight if the airline app hadn't notified her of the gate change?",
        "pron": "hau vud may SİStır koot hör flayt if di EERlayn ep HEDınt NOUtıfayd hör ov dı geyt çeync",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Soru yapısında 'How would + özne' sonrasında 'have' atlanamaz ('have caught')."
      },
      {
        "en": "How would my sister have caught her flight if the airline app hadn't notified her of the gate change?",
        "pron": "hau vud may SİStır hev koot hör flayt if di EERlayn ep HEDınt NOUtıfayd hör ov dı geyt çeync",
        "tag": "Third Conditional (Wh-)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "How would my sister have caught her flight if the airline app wouldn't have notified her of the gate change?",
        "pron": "hau vud may SİStır hev koot hör flayt if di EERlayn VUDınt hev NOUtıfayd hör ov dı geyt çeync",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Olumsuz koşulda 'if' cümleciği 'hadn't notified' ile kurulmalıdır."
      },
      {
        "en": "How would my sister have caught her flight if the airline app didn't notify her of the gate change?",
        "pron": "hau vud may SİStır hev koot hör flayt if di EERlayn DİDınt NOUtıfay hör ov dı geyt çeync",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişteki olumsuz koşul için 'didn't notify' yerine 'hadn't notified' gerekir."
      }
    ],
    "expTR": "Geçmişe yönelik hayali yöntem sorularında 'How + would + Özne + have + V3 + if + Özne + hadn't + V3?' sırası takip edilir.",
    "expEN": "In past unreal questions asking how something would have happened, follow 'How + would + Subject + have + V3 + if + Subject + hadn't + V3?'.",
    "expUA": "У спеціальних питаннях про спосіб дії в нереальному минулому дотримуйтеся порядку слів 'How + would + Підмет + have + V3 + if + Підмет + hadn't + V3?'."
  },
  {
    "level": "B2",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş İhtimal ve Yetenek (If + had V3, could have V3)",
    "tr": "Arkadaşım yedek ev anahtarını akıllı kilit kutusuna bırakmış olsaydı, çilingir çağırmadan daireye girebilirdik.",
    "ua": "Якби́ мій друг зали́шив запасни́й ключ від буди́нку в розу́мному сейфі́, ми б моглѝ увійти́ до кварти́ри без ви́клику майстра́.",
    "uaPron": "yakBI miy druh zaLIşıv zapasNIY klyuç vid buDINku v roZUMnomu seyFİ, mı b mohLI uviyTI do kvarTIrı bez VIKlıku MAYstra",
    "correctIndex": 4,
    "options": [
      {
        "en": "If my friend would have left the spare house key in the smart lockbox, we could have entered the apartment without calling a locksmith.",
        "pron": "if may frend vud hev left dı speer haus kii in dı smart LAKbaks, vii kud hev ENtırd di ıPARTmınt viDAUT KOOling ı LAKsmiθ",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had left' gelmelidir."
      },
      {
        "en": "If my friend had left the spare house key in the smart lockbox, we could enter the apartment without calling a locksmith.",
        "pron": "if may frend hed left dı speer haus kii in dı smart LAKbaks, vii kud ENtır di ıPARTmınt viDAUT KOOling ı LAKsmiθ",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki bir imkanı anlatırken 'could + V1' ('could enter') yerine 'could have + V3' ('could have entered') kullanılmalıdır."
      },
      {
        "en": "If my friend had left the spare house key in the smart lockbox, we could entered the apartment without calling a locksmith.",
        "pron": "if may frend hed left dı speer haus kii in dı smart LAKbaks, vii kud ENtırd di ıPARTmınt viDAUT KOOling ı LAKsmiθ",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'could' ile V3 ('entered') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If my friend had left the spare house key in the smart lockbox, we could had entered the apartment without calling a locksmith.",
        "pron": "if may frend hed left dı speer haus kii in dı smart LAKbaks, vii kud hed ENtırd di ıPARTmınt viDAUT KOOling ı LAKsmiθ",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could had' Çekim Hatası: 'could' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('could have entered')."
      },
      {
        "en": "If my friend had left the spare house key in the smart lockbox, we could have entered the apartment without calling a locksmith.",
        "pron": "if may frend hed left dı speer haus kii in dı smart LAKbaks, vii kud hev ENtırd di ıPARTmınt viDAUT KOOling ı LAKsmiθ",
        "tag": "Past Possibility (could have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişte gerçekleşmesi mümkün olan ancak gerçekleşmeyen bir imkanı anlatırken 'had + V3' ('had left') ve 'could have + V3' ('could have entered') kullanılır.",
    "expEN": "Use 'had + V3' ('had left') and 'could have + V3' ('could have entered') to express an unreal past ability or possibility.",
    "expUA": "Для вираження нереалізованої можливості в минулому вживайте 'had + V3' ('had left') та 'could have + V3' ('could have entered')."
  },
  {
    "level": "B2",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Şu Anki Hayali Durum - Tip 2)",
    "tr": "Şu anda elektrikli bir scooter'ım olsaydı, metro istasyonuna yirmi dakika yürümezdim.",
    "ua": "Якби́ я мав електросамока́т за́раз, я б не йшов пі́шки два́дцять хвили́н до ста́нції метро́.",
    "uaPron": "yakBI ya mav elektrosamoKAT ZAraz, ya b ne yşov PİŞkı DVADtsyat hvıLIN do STANtsiyi metRO",
    "correctIndex": 1,
    "options": [
      {
        "en": "If I had owned an electric scooter right now, I wouldn't have walked twenty minutes to the subway station.",
        "pron": "if ay hed ound en iLEKtrik SKUUtır rayt nau, ay VUDınt hev vookt TVENti Mİnıts tuu dı SABvey STEYşın",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: Cümle 'şu anda' ('right now') geçerli olmayan hayali bir durumu anlattığı için Tip 3 değil Tip 2 ('owned / wouldn't walk') kullanılır."
      },
      {
        "en": "If I owned an electric scooter right now, I wouldn't walk twenty minutes to the subway station.",
        "pron": "if ay ound en iLEKtrik SKUUtır rayt nau, ay VUDınt vook TVENti Mİnıts tuu dı SABvey STEYşın",
        "tag": "Second Conditional (Tip 2)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If I own an electric scooter right now, I wouldn't walk twenty minutes to the subway station.",
        "pron": "if ay oun en iLEKtrik SKUUtır rayt nau, ay VUDınt vook TVENti Mİnıts tuu dı SABvey STEYşın",
        "tag": "Zaman Uyumu Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Şu anki hayali durumlarda (Second Conditional) 'if' cümleciği Geniş Zaman ('own') değil Past Simple ('owned') ile kurulur."
      },
      {
        "en": "If I would own an electric scooter right now, I wouldn't walk twenty minutes to the subway station.",
        "pron": "if ay vud oun en iLEKtrik SKUUtır rayt nau, ay VUDınt vook TVENti Mİnıts tuu dı SABvey STEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would' getirilmez ('owned')."
      },
      {
        "en": "If I owned an electric scooter right now, I wouldn't walked twenty minutes to the subway station.",
        "pron": "if ay ound en iLEKtrik SKUUtır rayt nau, ay VUDınt vookt TVENti Mİnıts tuu dı SABvey STEYşın",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'wouldn't' yardımcı fiilinden sonra fiil geçmiş zaman ('walked') değil yalın halde ('walk') kullanılır."
      }
    ],
    "expTR": "Geçmişteki pişmanlıkların aksine, şu anda ('right now') geçerli olmayan hayali durumları anlatırken Second Conditional ('If + V2, wouldn't + V1') kullanılır.",
    "expEN": "Unlike past regrets, unreal situations happening 'right now' require the Second Conditional ('If + V2, wouldn't + V1').",
    "expUA": "На відміну від жалю про минуле, для нереальних ситуацій у теперішньому ('right now') вживається Second Conditional ('If + V2, wouldn't + V1')."
  },
  {
    "level": "B2",
    "sentenceType": "REGRET",
    "category": "Olumsuz Koşul ve Sonuç (If + hadn't V3, wouldn't have V3)",
    "tr": "İş arkadaşım kahvesini dizüstü bilgisayarının klavyesine dökmemiş olsaydı, tüm sunum slaytlarını yeniden hazırlamak zorunda kalmazdı.",
    "ua": "Якби́ моя́ коле́га не розлила́ ка́ву на клавіату́ру ноутбу́ка, їй би не довело́ся переробля́ти всі сла́йди презента́ції.",
    "uaPron": "yakBI moYA koLEha ne rozlıLA KAvu na klaviaTUru noutBUka, yiy bı ne doveLOsya pererobLYAtı vsi SLAYdı prezenTAtsiyi",
    "correctIndex": 0,
    "options": [
      {
        "en": "If my coworker hadn't spilled coffee on her laptop keyboard, she wouldn't have had to recreate all her presentation slides.",
        "pron": "if may KOUvörkır HEDınt spild KOfi on hör LEptap Kİİboord, şii VUDınt hev hed tuu riiKriEYT ool hör prezınTEYşın slaydz",
        "tag": "Third Conditional (Regret)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "If my coworker didn't spill coffee on her laptop keyboard, she wouldn't have to recreate all her presentation slides.",
        "pron": "if may KOUvörkır DİDınt spil KOfi on hör LEptap Kİİboord, şii VUDınt hev tuu riiKriEYT ool hör prezınTEYşın slaydz",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişte yaşanmış olumsuz bir olay için 'didn't spill / wouldn't have to' yerine 'hadn't spilled / wouldn't have had to' gerekir."
      },
      {
        "en": "If my coworker wouldn't have spilled coffee on her laptop keyboard, she wouldn't have had to recreate all her presentation slides.",
        "pron": "if may KOUvörkır VUDınt hev spild KOfi on hör LEptap Kİİboord, şii VUDınt hev hed tuu riiKriEYT ool hör prezınTEYşın slaydz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Olumsuz koşulda 'if' cümleciğinde 'wouldn't have' değil 'hadn't spilled' kullanılır."
      },
      {
        "en": "If my coworker hadn't spilled coffee on her laptop keyboard, she wouldn't had to recreate all her presentation slides.",
        "pron": "if may KOUvörkır HEDınt spild KOfi on hör LEptap Kİİboord, şii VUDınt hed tuu riiKriEYT ool hör prezınTEYşın slaydz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: 'have to' kalıbının 3. hali 'had to'dur ve başına 'wouldn't have' gelmelidir ('wouldn't have had to')."
      },
      {
        "en": "If my coworker hadn't spilled coffee on her laptop keyboard, she wouldn't had had to recreate all her presentation slides.",
        "pron": "if may KOUvörkır HEDınt spild KOfi on hör LEptap Kİİboord, şii VUDınt hed hed tuu riiKriEYT ool hör prezınTEYşın slaydz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'wouldn't' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('wouldn't have had to')."
      }
    ],
    "expTR": "Geçmişteki olumsuz bir koşul ve olumsuz zorunluluk sonucunu anlatırken 'hadn't + V3' ('hadn't spilled') ve 'wouldn't have had to + V1' yapısı kullanılır.",
    "expEN": "Use 'hadn't + V3' ('hadn't spilled') and 'wouldn't have had to + V1' for a negative past condition and its resulting past obligation.",
    "expUA": "Для заперечної умови в минулому та вимушеного результату вживайте 'hadn't + V3' ('hadn't spilled') та 'wouldn't have had to + V1'."
  },
  {
    "level": "B2",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Geçmişteki Hayali Sonuç - Tip 3)",
    "tr": "Erkek kardeşim geçen hafta sonu kamp gezisinden önce saatlik hava tahminini kontrol etmiş olsaydı, bu kadar ince bir ceket getirmezdi.",
    "ua": "Якби́ мій брат переві́рив погоди́нний прогно́з пого́ди пе́ред пої́здкою в кемпінг мину́лих вихідни́х, він би не взяв таку́ тонку́ ку́ртку.",
    "uaPron": "yakBI miy brat pereVİrıv pohoDINnıy prohNOZ poHOdı PEred poYİZDkoyu v KEMpinh mıNUlıh vıhidNIH, vin bı ne vzyav taKU tonKU KURTku",
    "correctIndex": 3,
    "options": [
      {
        "en": "If my brother checked the hourly forecast before last weekend's camping trip, he wouldn't pack such a lightweight jacket.",
        "pron": "if may BRAadır çekt di AUırli FORkest biFOOR lest VİİKendz KEMping trip, hii VUDınt pek saç ı LAYTveyt CEkıt",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: 'last weekend' geçmişte tamamlanmış bir geziyi belirttiği için Tip 2 ('checked / wouldn't pack') değil Tip 3 ('had checked / wouldn't have packed') gerekir."
      },
      {
        "en": "If my brother would have checked the hourly forecast before last weekend's camping trip, he wouldn't have packed such a lightweight jacket.",
        "pron": "if may BRAadır vud hev çekt di AUırli FORkest biFOOR lest VİİKendz KEMping trip, hii VUDınt hev pekt saç ı LAYTveyt CEkıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would have' gelmez ('had checked')."
      },
      {
        "en": "If my brother had checked the hourly forecast before last weekend's camping trip, he wouldn't packed such a lightweight jacket.",
        "pron": "if may BRAadır hed çekt di AUırli FORkest biFOOR lest VİİKendz KEMping trip, hii VUDınt pekt saç ı LAYTveyt CEkıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'wouldn't' ile V3 ('packed') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If my brother had checked the hourly forecast before last weekend's camping trip, he wouldn't have packed such a lightweight jacket.",
        "pron": "if may BRAadır hed çekt di AUırli FORkest biFOOR lest VİİKendz KEMping trip, hii VUDınt hev pekt saç ı LAYTveyt CEkıt",
        "tag": "Third Conditional (Tip 3)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If my brother had checked the hourly forecast before last weekend's camping trip, he wouldn't had packed such a lightweight jacket.",
        "pron": "if may BRAadır hed çekt di AUırli FORkest biFOOR lest VİİKendz KEMping trip, hii VUDınt hed pekt saç ı LAYTveyt CEkıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'wouldn't' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılmalıdır ('wouldn't have packed')."
      }
    ],
    "expTR": "Olay geçmişte ('last weekend') yaşanıp bittiği için şimdiki hayali durum (Tip 2) yerine geçmiş hayali koşul olan Third Conditional ('had checked / wouldn't have packed') kullanılır.",
    "expEN": "Because the event happened in the past ('last weekend'), use the Third Conditional ('had checked / wouldn't have packed') rather than the Second Conditional.",
    "expUA": "Оскільки подія відбулася минулими вихідними ('last weekend'), замість Second Conditional вживайте Third Conditional ('had checked / wouldn't have packed')."
  },
  // ========================================================================
  // B2 SEVİYESİ SORULAR — PAKET 10 (SORULAR: 46 - 50 / B2 TAMAMLANDI!)
  // ========================================================================
  {
    "level": "B2",
    "sentenceType": "REGRET",
    "category": "Pişmanlık / Kaçırılan Fırsat (If + had V3, wouldn't have V3)",
    "tr": "İş arkadaşım dijital cüzdanını telefonuna kurmuş olsaydı, kasada nakit çekmek için ATM aramak zorunda kalmazdı.",
    "ua": "Якби́ моя́ коле́га налаштува́ла цифрови́й гамане́ць на своє́му телефо́ні, їй би не довело́ся шука́ти банкома́т, що́би зня́ти готі́вку на ка́сі.",
    "uaPron": "yakBI moYA koLEha nalaştuVAla tsıfroVIY hamaNETS na svoYEmu teleFOni, yiy bı ne doveLOsya şuKAtı bankoMAT, ŞÇObi ZNYAtı hoTİVku na KAsi",
    "correctIndex": 1,
    "options": [
      {
        "en": "If my colleague would have set up her digital wallet on her phone, she wouldn't have had to search for an ATM to withdraw cash at the checkout.",
        "pron": "if may KAliig vud hev set ap hör Dİcıtıl VAlıt on hör foun, şii VUDınt hev hed tuu sörç for en ey-tii-EM tuu vitDROO keş et dı ÇEKaut",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had set up' gelmelidir."
      },
      {
        "en": "If my colleague had set up her digital wallet on her phone, she wouldn't have had to search for an ATM to withdraw cash at the checkout.",
        "pron": "if may KAliig hed set ap hör Dİcıtıl VAlıt on hör foun, şii VUDınt hev hed tuu sörç for en ey-tii-EM tuu vitDROO keş et dı ÇEKaut",
        "tag": "Third Conditional (Regret)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "If my colleague set up her digital wallet on her phone, she wouldn't have to search for an ATM to withdraw cash at the checkout.",
        "pron": "if may KAliig set ap hör Dİcıtıl VAlıt on hör foun, şii VUDınt hev tuu sörç for en ey-tii-EM tuu vitDROO keş et dı ÇEKaut",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Olay geçmişte yaşanıp bittiği için Tip 2 ('set up / wouldn't have to') değil Tip 3 ('had set up / wouldn't have had to') gerekir."
      },
      {
        "en": "If my colleague had set up her digital wallet on her phone, she wouldn't had to search for an ATM to withdraw cash at the checkout.",
        "pron": "if may KAliig hed set ap hör Dİcıtıl VAlıt on hör foun, şii VUDınt hed tuu sörç for en ey-tii-EM tuu vitDROO keş et dı ÇEKaut",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: 'have to' kalıbının 3. hali 'had to'dur ve başına 'wouldn't have' gelmelidir ('wouldn't have had to')."
      },
      {
        "en": "If my colleague had set up her digital wallet on her phone, she wouldn't had had to search for an ATM to withdraw cash at the checkout.",
        "pron": "if may KAliig hed set ap hör Dİcıtıl VAlıt on hör foun, şii VUDınt hed hed tuu sörç for en ey-tii-EM tuu vitDROO keş et dı ÇEKaut",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would had' Çekim Hatası: 'wouldn't' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('wouldn't have had to')."
      }
    ],
    "expTR": "Geçmişte gerçekleşmemiş bir koşul ve onun geçmişteki zorunluluk sonucunu anlatırken 'had + V3' ('had set up') ve 'wouldn't have had to + V1' yapısı kullanılır.",
    "expEN": "Use 'had + V3' ('had set up') and 'wouldn't have had to + V1' to express an unreal past condition and its resulting past obligation.",
    "expUA": "Для нереальної умови в минулому та її вимушеного наслідку вживайте 'had + V3' ('had set up') та 'wouldn't have had to + V1'."
  },
  {
    "level": "B2",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş İhtimal ve Yetenek (If + had V3, could have V3)",
    "tr": "Ev arkadaşım görüntülü kapı zilinin bildirimlerini açmış olsaydı, akşam yemeği siparişi soğumadan kapıyı açabilirdi.",
    "ua": "Якби́ мій сусі́д по кімна́ті увімкну́в спові́щення відеодзвінка́, він би міг відчини́ти две́рі до того́, як його́ вече́ря охоло́не.",
    "uaPron": "yakBI miy suSİD po kimNAti uvimKNUV spoVİŞçennya videodzvinKA, vin bı mih vidçıNItı DVEri do TOho, yak yoHO veÇErya ohoLOne",
    "correctIndex": 4,
    "options": [
      {
        "en": "If my roommate would have turned on the video doorbell notifications, he could have answered the door before his dinner delivery got cold.",
        "pron": "if may RUUMmeyt vud hev törnd on dı Vİdiou DOORbel noutıfıKEYşınz, hii kud hev ENsırd dı door biFOOR hiz Dİnır diLİvıri gat kould",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' yan cümleciğinde 'would have' kullanılmaz; 'had turned on' gelmelidir."
      },
      {
        "en": "If my roommate had turned on the video doorbell notifications, he could answer the door before his dinner delivery got cold.",
        "pron": "if may RUUMmeyt hed törnd on dı Vİdiou DOORbel noutıfıKEYşınz, hii kud ENsır dı door biFOOR hiz Dİnır diLİvıri gat kould",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişteki bir imkanı anlatırken 'could + V1' ('could answer') yerine 'could have + V3' ('could have answered') kullanılmalıdır."
      },
      {
        "en": "If my roommate had turned on the video doorbell notifications, he could answered the door before his dinner delivery got cold.",
        "pron": "if may RUUMmeyt hed törnd on dı Vİdiou DOORbel noutıfıKEYşınz, hii kud ENsırd dı door biFOOR hiz Dİnır diLİvıri gat kould",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'could' ile V3 ('answered') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If my roommate had turned on the video doorbell notifications, he could had answered the door before his dinner delivery got cold.",
        "pron": "if may RUUMmeyt hed törnd on dı Vİdiou DOORbel noutıfıKEYşınz, hii kud hed ENsırd dı door biFOOR hiz Dİnır diLİvıri gat kould",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could had' Çekim Hatası: 'could' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılır ('could have answered')."
      },
      {
        "en": "If my roommate had turned on the video doorbell notifications, he could have answered the door before his dinner delivery got cold.",
        "pron": "if may RUUMmeyt hed törnd on dı Vİdiou DOORbel noutıfıKEYşınz, hii kud hev ENsırd dı door biFOOR hiz Dİnır diLİvıri gat kould",
        "tag": "Past Possibility (could have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişte gerçekleşmesi mümkün olan ancak gerçekleşmeyen bir imkanı anlatırken 'had + V3' ('had turned on') ve 'could have + V3' ('could have answered') kullanılır.",
    "expEN": "Use 'had + V3' ('had turned on') and 'could have + V3' ('could have answered') to express an unreal past ability or possibility.",
    "expUA": "Для вираження нереалізованої можливості в минулому вживайте 'had + V3' ('had turned on') та 'could have + V3' ('could have answered')."
  },
  {
    "level": "B2",
    "sentenceType": "COMPARE_2_3",
    "category": "Second vs. Third Conditional (Şu Anki Hayali Durum - Tip 2)",
    "tr": "Şu anda akıllı bir spor saatim olsaydı, günlük uyku düzenimi ve adım sayımı kolayca takip ederdim.",
    "ua": "Якби́ я за́раз носи́в розу́мний фі́тнес-годи́нник, я б ле́гко відсте́жував свій щоде́нний гра́фік сну та кі́лькість кро́ків.",
    "uaPron": "yakBI ya ZAraz noSIV roZUMnıy FİTnes-hoDINnık, ya b LEHko vidSTEjuvav sviy şçoDENnıy HRAfik snu ta KİLkist KROkiv",
    "correctIndex": 0,
    "options": [
      {
        "en": "If I wore a smart fitness watch right now, I would effortlessly track my daily sleep pattern and step count.",
        "pron": "if ay voor ı smart FİTnıs vaç rayt nau, ay vud EFırtlısli trek may DEYli sliip PEtırn end step kaunt",
        "tag": "Second Conditional (Tip 2)",
        "tagClass": "kt-compare",
        "whyNotTR": ""
      },
      {
        "en": "If I had worn a smart fitness watch right now, I would have effortlessly tracked my daily sleep pattern and step count.",
        "pron": "if ay hed voorn ı smart FİTnıs vaç rayt nau, ay vud hev EFırtlısli trekt may DEYli sliip PEtırn end step kaunt",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second vs. Third Conditional Tuzağı: Cümle 'şu anda' ('right now') geçerli olmayan hayali bir durumu anlattığı için Tip 3 değil Tip 2 ('wore / would track') kullanılır."
      },
      {
        "en": "If I wear a smart fitness watch right now, I would effortlessly track my daily sleep pattern and step count.",
        "pron": "if ay veer ı smart FİTnıs vaç rayt nau, ay vud EFırtlısli trek may DEYli sliip PEtırn end step kaunt",
        "tag": "Zaman Uyumu Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Şu anki hayali durumlarda (Second Conditional) 'if' cümleciği Geniş Zaman ('wear') değil Past Simple ('wore') ile kurulur."
      },
      {
        "en": "If I would wear a smart fitness watch right now, I would effortlessly track my daily sleep pattern and step count.",
        "pron": "if ay vud veer ı smart FİTnıs vaç rayt nau, ay vud EFırtlısli trek may DEYli sliip PEtırn end step kaunt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would' getirilmez ('wore')."
      },
      {
        "en": "If I wore a smart fitness watch right now, I would effortlessly tracked my daily sleep pattern and step count.",
        "pron": "if ay voor ı smart FİTnıs vaç rayt nau, ay vud EFırtlısli trekt may DEYli sliip PEtırn end step kaunt",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'would' yardımcı fiilinden sonra fiil geçmiş zaman ('tracked') değil yalın halde ('track') kullanılır."
      }
    ],
    "expTR": "Geçmişteki pişmanlıkların aksine, şu anda ('right now') geçerli olmayan hayali durumları anlatırken Second Conditional ('If + V2, would + V1') kullanılır.",
    "expEN": "Unlike past regrets, unreal situations happening 'right now' require the Second Conditional ('If + V2, would + V1').",
    "expUA": "На відміну від жалю про минуле, для нереальних ситуацій у теперішньому ('right now') вживається Second Conditional ('If + V2, would + V1')."
  },
  {
    "level": "B2",
    "sentenceType": "POSSIBILITY",
    "category": "Geçmiş Zayıf Olasılık (If + had V3, might have V3)",
    "tr": "Kuzenim uzun tren yolculuklarında İngilizce podcast'ler dinlemiş olsaydı, konuşma akıcılığını fark edilir biçimde geliştirmiş olabilirdi.",
    "ua": "Якби́ мій двою́рідний брат слу́хав англі́йські подка́сти під час до́вгих пої́здок по́їздом, він би, можли́во, помі́тно покра́щив шви́дкість мо́влення.",
    "uaPron": "yakBI miy dvoYUrıdnıy brat SLUhav anhLİYSki podKAStı pid ças DOVhıh poYİZdok POyizdom, vin bı, mojLIvo, poMİTno pokRAşçıv ŞVIDkist MOVlennya",
    "correctIndex": 3,
    "options": [
      {
        "en": "If my cousin would have listened to English podcasts during his long train commutes, he might have noticeably improved his speaking fluency.",
        "pron": "if may KAzın vud hev Lİsınd tuu İNGliş PADkests DYUring hiz long treyn kıMYUUTS, hii mayt hev NOUtısıbli imPRUUVD hiz SPİİking FLUUınsi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Koşul bildiren 'if' cümleciğine 'would have' getirilmez ('had listened')."
      },
      {
        "en": "If my cousin had listened to English podcasts during his long train commutes, he might noticeably improved his speaking fluency.",
        "pron": "if may KAzın hed Lİsınd tuu İNGliş PADkests DYUring hiz long treyn kıMYUUTS, hii mayt NOUtısıbli imPRUUVD hiz SPİİking FLUUınsi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Ana cümlede 'might' ile V3 ('improved') arasında 'have' yardımcı fiili atlanamaz."
      },
      {
        "en": "If my cousin listened to English podcasts during his long train commutes, he might noticeably improve his speaking fluency.",
        "pron": "if may KAzın Lİsınd tuu İNGliş PADkests DYUring hiz long treyn kıMYUUTS, hii mayt NOUtısıbli imPRUUV hiz SPİİking FLUUınsi",
        "tag": "Zaman Karışıklığı",
        "tagClass": "kt-trap",
        "whyNotTR": "Second Conditional ile Zaman Karışıklığı: Geçmişteki yolculukları anlattığı için 'had listened / might have improved' yapısı gerekir."
      },
      {
        "en": "If my cousin had listened to English podcasts during his long train commutes, he might have noticeably improved his speaking fluency.",
        "pron": "if may KAzın hed Lİsınd tuu İNGliş PADkests DYUring hiz long treyn kıMYUUTS, hii mayt hev NOUtısıbli imPRUUVD hiz SPİİking FLUUınsi",
        "tag": "Past Possibility (might have)",
        "tagClass": "kt-possibility",
        "whyNotTR": ""
      },
      {
        "en": "If my cousin had listened to English podcasts during his long train commutes, he might had noticeably improved his speaking fluency.",
        "pron": "if may KAzın hed Lİsınd tuu İNGliş PADkests DYUring hiz long treyn kıMYUUTS, hii mayt hed NOUtısıbli imPRUUVD hiz SPİİking FLUUınsi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'might had' Çekim Hatası: 'might' yardımcı fiilinden sonra 'had' değil yalın 'have' kullanılmalıdır ('might have improved')."
      }
    ],
    "expTR": "Geçmişteki bir koşul gerçekleşseydi ortaya çıkabilecek zayıf olasılığı anlatmak için ana cümlede 'might have + V3' ('might have improved') kullanılır.",
    "expEN": "Use 'might have + V3' ('might have improved') in the main clause to express a past possibility that did not occur.",
    "expUA": "Для вираження можливої дії в минулому, яка так і не відбулася, у головному реченні вживається 'might have + V3' ('might have improved')."
  },
  {
    "level": "B2",
    "sentenceType": "REGRET",
    "category": "Third Conditional (Wh- Soru - How would + S + have + V3)",
    "tr": "Yoğun yağmur sırasında araç çağırma fiyatları fırlamış olsaydı, arkadaşların konserden eve nasıl dönerdi?",
    "ua": "Як би твої́ дру́зі діста́лися додо́му з конце́рту, якби́ ці́ни на таксі́ в дода́тку рі́зко зросли́ під час си́льної зли́ви?",
    "uaPron": "yak bı tvoYİ DRUzi disTAlısya doDOmu z konTSERtu, yakBI TSİnı na takSİ v doDATku RİZko zrosLI pid ças SILnoyi ZLIvı",
    "correctIndex": 2,
    "options": [
      {
        "en": "How your friends would have gotten home from the concert if ride-sharing prices had surged during the heavy rain?",
        "pron": "hau yor frendz vud hev GAtın houm fram dı KANsırt if RAYD-şeering PRAYsız hed sörcd DYUring dı HEvi reyn",
        "tag": "Soru Dizilimi Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'would' yardımcı fiili 'your friends' öznesinden önce gelmelidir ('How would your friends have gotten')."
      },
      {
        "en": "How would your friends gotten home from the concert if ride-sharing prices had surged during the heavy rain?",
        "pron": "hau vud yor frendz GAtın houm fram dı KANsırt if RAYD-şeering PRAYsız hed sörcd DYUring dı HEvi reyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' Yardımcı Fiilinin Unutulması: Soru yapısında 'How would + özne' sonrasında 'have' atlanamaz ('have gotten')."
      },
      {
        "en": "How would your friends have gotten home from the concert if ride-sharing prices had surged during the heavy rain?",
        "pron": "hau vud yor frendz hev GAtın houm fram dı KANsırt if RAYD-şeering PRAYsız hed sörcd DYUring dı HEvi reyn",
        "tag": "Third Conditional (Wh-)",
        "tagClass": "kt-regret",
        "whyNotTR": ""
      },
      {
        "en": "How would your friends have gotten home from the concert if ride-sharing prices would have surged during the heavy rain?",
        "pron": "hau vud yor frendz hev GAtın houm fram dı KANsırt if RAYD-şeering PRAYsız vud hev sörcd DYUring dı HEvi reyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'If' Cümleciğine 'would have' Getirme Tuzağı: Soru cümlesinde de 'if' yan cümleciği 'had surged' ile kurulmalıdır."
      },
      {
        "en": "How would your friends have got home from the concert if ride-sharing prices had surged during the heavy rain?",
        "pron": "hau vud yor frendz hev gat houm fram dı KANsırt if RAYD-şeering PRAYsız hed sörcd DYUring dı HEvi reyn",
        "tag": "Fiil Çekim Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Fiilin 3. Hali (V3) Yerine V2 Kullanımı: Amerikan İngilizcesinde 'get' fiilinin 3. hali 'got' değil 'gotten' biçimindedir."
      }
    ],
    "expTR": "Geçmişe yönelik hayali yöntem sorularında 'How + would + Özne + have + V3 + if + Özne + had + V3?' sırası takip edilir ve Amerikan İngilizcesinde 'get' fiilinin 3. hali 'gotten' olarak kullanılır.",
    "expEN": "In past unreal questions asking how someone would have traveled, follow 'How + would + Subject + have + V3 + if + Subject + had + V3?' and use 'gotten' as the American English past participle of 'get'.",
    "expUA": "У спеціальних питаннях про спосіб повернення в нереальному минулому дотримуйтеся порядку слів 'How + would + Підмет + have + V3 + if + Підмет + had + V3?' і вживайте 'gotten' в американській англійській."
  }
];