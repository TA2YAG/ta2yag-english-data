 const AP_QUESTION_BANK = [
    // ==================== A1 (5 SORU) ====================
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Mahallemizde misafirler her zaman sıcak bir gülümsemeyle karşılanır.",
      ua: "У на&#769;шому райо&#769;ні госте&#769;й за&#769;вжди зустріча&#769;ють те&#769;плою у&#769;смішкою.",
      uaPron: "u NAşomu raYOni hosTEY ZAVjdı zustriÇAyut TEPloyu USmişkoyu",
      correctIndex: 0,
      options: [
        { en: "Guests are always welcomed with a warm smile in our neighborhood.", pron: "gests aar OOLveyz VELkımd vid ı vorm smayl in aur NEYbırhud", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Guests always welcome with a warm smile in our neighborhood.", pron: "gests OOLveyz VELkım vid ı vorm smayl in aur NEYbırhud", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Misafirler karşılayan değil, karşılanan konumundadır; 'are welcomed' edilgen yapısı gerekir." },
        { en: "Guests are always welcome with a warm smile in our neighborhood.", pron: "gests aar OOLveyz VELkım vid ı vorm smayl in aur NEYbırhud", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen çatıda 'are' yardımcı fiilinden sonra fiilin 3. hâli (welcomed) gelmelidir." },
        { en: "Guests were always welcomed with a warm smile in our neighborhood.", pron: "gests vöör OOLveyz VELkımd vid ı vorm smayl in aur NEYbırhud", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Cümle genel bir alışkanlığı (karşılanır) anlattığı için 'were' (geçmiş) yerine 'are' kullanılır." },
        { en: "Neighbors always welcome guests with a warm smile in our street.", pron: "NEYbırz OOLveyz VELkım gests vid ı vorm smayl in aur striit", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Dilbilgisi doğru ancak özne 'Komşular' yapılarak Etken (Active) çatıya dönüştürülmüştür." }
      ],
      expTR: "Misafirler eylemi yapan değil, eylemden etkilenen taraftır. Geniş zamanda çoğul özne ile 'are + V3 (welcomed)' edilgen yapısı kullanılır.",
      expEN: "Guests receive the action here, so the present simple passive structure 'are + V3 (welcomed)' is required.",
      expUA: "Гості тут є об'єктом дії, тому вживається пасивний стан теперішнього часу «are + V3 (welcomed)»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Yer Sorusu (Edilgen - Where)",
      tr: "Sabah seferinden önce limanda feribot biletleri nerede satılır?",
      ua: "Де в порту&#769; продаю&#769;ться квитки&#769; на поро&#769;м пе&#769;ред ра&#769;нковим ре&#769;йсом?",
      uaPron: "de v porTU prodaYUTsya kvıtKI na poROM PEred RANkovım REYsom",
      correctIndex: 0,
      options: [
        { en: "Where are ferry tickets sold at the port before the morning trip?", pron: "veer aar FEri Tİkıts sould et dı port biFOR dı MORning trip", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Where do ferry tickets sold at the port before the morning trip?", pron: "veer duu FEri Tİkıts sould et dı port biFOR dı MORning trip", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen sorularda 'do/does' değil, 'am/is/are' yardımcı fiili kullanılır." },
        { en: "Where are ferry tickets sell at the port before the morning trip?", pron: "veer aar FEri Tİkıts sel et dı port biFOR dı MORning trip", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' yardımcı fiilinden sonra fiilin yalın hâli (sell) değil, 3. hâli (sold) gelmelidir." },
        { en: "Where is ferry tickets sold at the port before the morning trip?", pron: "veer iz FEri Tİkıts sould et dı port biFOR dı MORning trip", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'ferry tickets' çoğul olduğu için 'is' yerine 'are' kullanılmalıdır." },
        { en: "Where do staff members sell ferry tickets at the port?", pron: "veer duu stef MEMbırz sel FEri Tİkıts et dı port", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Cümle kurallıdır ancak işi yapan 'görevliler' özne yapılarak Etken (Active) soruya çevrilmiştir." }
      ],
      expTR: "Biletler kendi kendini satmaz; satılır. Bu nedenle 'Where + are + nesne + V3 (sold)' edilgen soru kalıbı kurulur.",
      expEN: "Tickets are sold by someone, so we form the passive Wh- question with 'Where + are + subject + V3 (sold)'.",
      expUA: "Квитки продаються кимось, тому пасивне питання будується за схемою «Where + are + підмет + V3 (sold)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Yardımlaşma Sorusu (Etken - How)",
      tr: "Yaşlı komşularımız ağır pazar çantalarını eve nasıl taşıyor?",
      ua: "Як на&#769;ші лі&#769;тні сусі&#769;ди но&#769;сять важкі&#769; су&#769;мки з ри&#769;нку додо&#769;му?",
      uaPron: "yak NAşi LİTni suSİdı NOsyat vajKİ SUMkı z RINKu doDOmu",
      correctIndex: 0,
      options: [
        { en: "How do our elderly neighbors carry heavy market bags home?", pron: "hau duu aur ELdırli NEYbırz KEri HEvi MARkıt begz houm", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "How are our elderly neighbors carry heavy market bags home?", pron: "hau aar aur ELdırli NEYbırz KEri HEvi MARkıt begz houm", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "İşi yapan özne (komşularımız) belli olduğu için 'are' değil, 'do' yardımcı fiili kullanılır." },
        { en: "How does our elderly neighbors carry heavy market bags home?", pron: "hau daz aur ELdırli NEYbırz KEri HEvi MARkıt begz houm", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'neighbors' çoğul bir özne olduğu için 'does' yerine 'do' gelmelidir." },
        { en: "How did our elderly neighbors carry heavy market bags home?", pron: "hau did aur ELdırli NEYbırz KEri HEvi MARkıt begz houm", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Soru geniş zamanı (nasıl taşıyor) sorduğu için geçmiş zaman 'did' yerine 'do' gerekir." },
        { en: "How are heavy market bags carried home by our elderly neighbors?", pron: "hau aar HEvi MARkıt begz KErİd houm bay aur ELdırli NEYbırz", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Dilbilgisi doğru ancak 'ağır çantalar' özne yapılarak Edilgen (Passive) yapıya çevrilmiştir." }
      ],
      expTR: "Taşıma eylemini yapan kişi (yaşlı komşularımız) cümlenin öznesidir. Geniş zaman Etken soruda 'How + do + özne + V1' kullanılır.",
      expEN: "Our elderly neighbors perform the action, so the active present question requires 'How + do + subject + V1'.",
      expUA: "Наші сусіди самі виконують дію, тому активне питання в теперішньому часі потребує «How + do + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "İkram ve Misafirperverlik (Edilgen)",
      tr: "Uzun tren yolculuklarında tüm yolculara ücretsiz sıcak çay ikram edilir.",
      ua: "Під час до&#769;вгих по&#769;їздок по&#769;тягом усі&#769;м пасажи&#769;рам безкошто&#769;вно подаю&#769;ть гаря&#769;чий чай.",
      uaPron: "pid ças DOVhıh POyizdok POtyahom uSİM pasaJIram bezkoşTOVno podaYUT haRYAçıy çay",
      correctIndex: 0,
      options: [
        { en: "Free hot tea is served to all passengers on long train journeys.", pron: "frii hat tii iz söörvd tuu ool PEsıncırz on long treyn CÖÖRniiz", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Free hot tea serves to all passengers on long train journeys.", pron: "frii hat tii söörvz tuu ool PEsıncırz on long treyn CÖÖRniiz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Çay ikram etmez, ikram edilir; tekil özne için 'is served' edilgen yapısı şarttır." },
        { en: "Free hot tea are served to all passengers on long train journeys.", pron: "frii hat tii aar söörvd tuu ool PEsıncırz on long treyn CÖÖRniiz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'tea' sayılamayan tekil bir isim olduğu için 'are' değil 'is' kullanılır." },
        { en: "Free hot tea was served to all passengers on long train journeys.", pron: "frii hat tii vaz söörvd tuu ool PEsıncırz on long treyn CÖÖRniiz", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel bir kural (ikram edilir) anlatıldığı için 'was' yerine 'is' kullanılmalıdır." },
        { en: "Train attendants serve free hot tea to all passengers on long trips.", pron: "treyn ıTENdınts söörv frii hat tii tuu ool PEsıncırz on long trips", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir cümledir ancak 'tren görevlileri' özne yapılarak Etken (Active) çatıya çevrilmiştir." }
      ],
      expTR: "Sayılamayan tekil isim olan 'free hot tea' eylemden etkilenen öznedir; geniş zamanda 'is + V3 (served)' edilgen yapısı kullanılır.",
      expEN: "'Free hot tea' is a singular uncountable subject receiving the action, requiring 'is + V3 (served)'.",
      expUA: "«Free hot tea» — незлічуваний підмет в однині, над яким виконується дія, тому вживається «is + V3 (served)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Dostluk Sorusu (Etken - Who)",
      tr: "Hafta sonu antrenmanından sonra arkadaşlarınla spor salonunda kim buluşuyor?",
      ua: "Хто зустріча&#769;ється з твої&#769;ми дру&#769;зями в спортза&#769;лі пі&#769;сля вихідно&#769;го тренува&#769;ння?",
      uaPron: "hto zustriÇAyet'sya z tvoYİmı DRUzyamı v sportZAli PİSlya vıhidNOho trenuVANnya",
      correctIndex: 0,
      options: [
        { en: "Who meets with your friends at the gym after the weekend workout?", pron: "huu miits vid yoor frendz et dı cim EFtır dı VİİKend VÖRKaut", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Who is meet with your friends at the gym after the weekend workout?", pron: "huu iz miit vid yoor frendz et dı cim EFtır dı VİİKend VÖRKaut", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Etken geniş zaman cümlesinde 'is' yardımcı fiili kullanılmaz; doğrudan 'meets' gelir." },
        { en: "Who meet with your friends at the gym after the weekend workout?", pron: "huu miit vid yoor frendz et dı cim EFtır dı VİİKend VÖRKaut", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Who' özne olarak tekil kabul edildiği için fiile -s takısı (meets) eklenmelidir." },
        { en: "Who met with your friends at the gym after the weekend workout?", pron: "huu met vid yoor frendz et dı cim EFtır dı VİİKend VÖRKaut", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Soru geniş zamanı (kim buluşuyor) ifade ettiği için geçmiş zaman 'met' kullanılmaz." },
        { en: "Who is met by your friends at the gym after the weekend workout?", pron: "huu iz met bay yoor frendz et dı cim EFtır dı VİİKend VÖRKaut", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Kurallı bir Edilgen (Passive) yapıdır (kim karşılanıyor), ancak soru Etken eylemi sormaktadır." }
      ],
      expTR: "Özneyi soran 'Who' sorularında 'do/does' kullanılmaz; doğrudan tekil çekimli Etken fiil (meets) kullanılır.",
      expEN: "In subject 'Who' questions, we do not use 'do/does'; we directly use the singular active verb 'meets'.",
      expUA: "У питаннях до підмета зі словом «Who» допоміжне дієслово «do/does» не вживається — одразу ставиться дієслово «meets»."
    },

    // ==================== A2 (5 SORU) ====================
    {
      level: "A2",
      sentenceType: "PASSIVE",
      category: "Geçmiş Zaman Edilgen (Was / Were + V3)",
      tr: "Kayıp cüzdanım sabah otobüsünde bulundu ve nazik şoför tarafından bana teslim edildi.",
      ua: "Мій загу&#769;блений гамане&#769;ць знайшли&#769; в ра&#769;нковому авто&#769;бусі, і ві&#769;чливий воді&#769;й поверну&#769;в його&#769; мені&#769;.",
      uaPron: "miy zaHUblenıy hamaNETS znayŞLI v RANkovomu avTObusi i VİÇlıvıy voDİY poverNUV yoHO meNİ",
      correctIndex: 0,
      options: [
        { en: "My lost wallet was found on the morning bus and returned to me by the kind driver.", pron: "may lost VOlIt vaz faund on dı MORning bas end riTÖÖRND tuu mii bay dı kaynd DRAYvır", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "My lost wallet found on the morning bus and returned to me by the kind driver.", pron: "may lost VOlIt faund on dı MORning bas end riTÖÖRND tuu mii bay dı kaynd DRAYvır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Cüzdan kendi kendini bulamaz; geçmiş zaman edilgen için 'was found' zorunludur." },
        { en: "My lost wallet were found on the morning bus and returned to me by the kind driver.", pron: "may lost VOlIt vöör faund on dı MORning bas end riTÖÖRND tuu mii bay dı kaynd DRAYvır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'wallet' tekil olduğu için 'were' yerine 'was' yardımcı fiili kullanılmalıdır." },
        { en: "My lost wallet is found on the morning bus and returned to me by the kind driver.", pron: "may lost VOlIt iz faund on dı MORning bas end riTÖÖRND tuu mii bay dı kaynd DRAYvır", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Olay geçmişte yaşandığı için (bulundu) 'is' yerine 'was' kullanılmalıdır." },
        { en: "The kind driver found my lost wallet on the morning bus and returned it to me.", pron: "dı kaynd DRAYvır faund may lost VOlIt on dı MORning bas end riTÖÖRND it tuu mii", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Tamamen doğru bir Etken (Active) cümledir ancak özne 'nazik şoför' yapılmıştır." }
      ],
      expTR: "Geçmişte tekil bir nesnenin başına gelen olayı anlatırken 'was + V3 (found / returned)' edilgen yapısı kullanılır.",
      expEN: "To describe a past passive action happening to a singular object, use 'was + V3 (found / returned)'.",
      expUA: "Для опису минулої пасивної дії над об'єктом в однині вживається конструкція «was + V3 (found / returned)»."
    },
    {
      level: "A2",
      sentenceType: "PASSIVE",
      category: "Wh- Zaman Sorusu (Edilgen - When)",
      tr: "Mahalledeki gençler için bu yeni spor merkezi ne zaman açıldı?",
      ua: "Коли&#769; цей нови&#769;й спорти&#769;вний центр відкри&#769;ли для мо&#769;лоді в на&#769;шому райо&#769;ні?",
      uaPron: "koLI tsey noVIY sporTIVnıy tsentr vidKRIlı dlya MOlodi v NAşomu raYOni",
      correctIndex: 0,
      options: [
        { en: "When was this new sports center opened for young people in the neighborhood?", pron: "ven vaz dis nuu sports SENtır OUpınd for yang Pİİpıl in dı NEYbırhud", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "When did this new sports center opened for young people in the neighborhood?", pron: "ven did dis nuu sports SENtır OUpınd for yang Pİİpıl in dı NEYbırhud", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen geçmiş zaman sorusunda 'did' kullanılmaz; 'was/were' yardımcı fiili gerekir." },
        { en: "When was this new sports center open for young people in the neighborhood?", pron: "ven vaz dis nuu sports SENtır OUpın for yang Pİİpıl in dı NEYbırhud", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Eylem bildiren edilgen yapıda 'was' sonrasında fiilin 3. hâli (opened) gelmelidir." },
        { en: "When is this new sports center opened for young people in the neighborhood?", pron: "ven iz dis nuu sports SENtır OUpınd for yang Pİİpıl in dı NEYbırhud", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Soru geçmiş zamanı (ne zaman açıldı) sorduğu için 'is' yerine 'was' kullanılır." },
        { en: "When did the city open this new sports center for young people?", pron: "ven did dı Sİti OUpın dis nuu sports SENtır for yang Pİİpıl", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne olarak 'belediye (the city)' eklenmiştir." }
      ],
      expTR: "Spor merkezi başkaları tarafından açıldığı için geçmiş zaman Wh- edilgen sorusu 'When + was + tekil özne + V3 (opened)' şeklinde kurulur.",
      expEN: "Since the center was opened by someone, the past passive Wh- question uses 'When + was + singular subject + V3 (opened)'.",
      expUA: "Оскільки центр відкрили інші люди, минуле пасивне питання будується за схемою «When + was + підмет + V3 (opened)»."
    },
    {
      level: "A2",
      sentenceType: "ACTIVE",
      category: "Wh- Nesne Sorusu (Etken - What)",
      tr: "Komşumuz hastaneden döndüğünde ona yardım etmek için ne hazırladın?",
      ua: "Що ти приготува&#769;в, щоб допомогти&#769; на&#769;шому сусі&#769;дові, коли&#769; він поверну&#769;вся з ліка&#769;рні?",
      uaPron: "şço tı prıhotuVAV şçob dopomohTI NAşomu suSİdovi koLI vin poverNUVsya z liKARni",
      correctIndex: 0,
      options: [
        { en: "What did you prepare to help our neighbor when he returned from the hospital?", pron: "vat did yuu priPEİR tuu help aur NEYbır ven hii riTÖÖRND fram dı HASpıtıl", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "What were you prepare to help our neighbor when he returned from the hospital?", pron: "vat vöör yuu priPEİR tuu help aur NEYbır ven hii riTÖÖRND fram dı HASpıtıl", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "İşi yapan özne 'sen (you)' olduğu için 'were' yerine Etken soru eki 'did' kullanılır." },
        { en: "What did you prepared to help our neighbor when he returned from the hospital?", pron: "vat did yuu priPEİRD tuu help aur NEYbır ven hii riTÖÖRND fram dı HASpıtıl", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'did' yardımcı fiili varken ana fiil yalın hâlde (prepare) kalmalıdır." },
        { en: "What do you prepare to help our neighbor when he returned from the hospital?", pron: "vat duu yuu priPEİR tuu help aur NEYbır ven hii riTÖÖRND fram dı HASpıtıl", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Olay geçmişte yaşandığı için (ne hazırladın) 'do' yerine 'did' kullanılmalıdır." },
        { en: "What was prepared by you to help our neighbor when he returned home?", pron: "vat vaz priPEİRD bay yuu tuu help aur NEYbır ven hii riTÖÖRND houm", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Dilbilgisi doğru ancak 'senin tarafından ne hazırlandı' şeklinde Edilgen (Passive) yapıya çevrilmiştir." }
      ],
      expTR: "Hazırlama işini doğrudan özne (you) yaptığı için geçmiş zaman Etken soruda 'What + did + you + V1 (prepare)' kalıbı kullanılır.",
      expEN: "Because 'you' performed the action directly, the past active question uses 'What + did + you + V1 (prepare)'.",
      expUA: "Оскільки дію виконав сам підмет «you», минуле активне питання вживає «What + did + you + V1 (prepare)»."
    },
    {
      level: "A2",
      sentenceType: "PASSIVE",
      category: "Tren Garı Duyurusu (Edilgen)",
      tr: "Kar yağışı yüzünden tren seferleri değiştiğinde tüm yolcular hemen bilgilendirildi.",
      ua: "Усі&#769;х пасажи&#769;рів одра&#769;зу поінформува&#769;ли, коли&#769; ро&#769;зклад по&#769;тягів зміни&#769;вся че&#769;рез снігопа&#769;д.",
      uaPron: "uSİH pasaJİriv odRAzu poinformuVAlı koLI ROZklad POtyahiv zmiNIVsya ÇErez snihoPAD",
      correctIndex: 0,
      options: [
        { en: "All passengers were informed immediately when the train schedule changed due to snow.", pron: "ool PEsıncırz vöör inFORMD iMİİdiıtli ven dı treyn SKEcuul çeyncd duu tuu snou", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "All passengers informed immediately when the train schedule changed due to snow.", pron: "ool PEsıncırz inFORMD iMİİdiıtli ven dı treyn SKEcuul çeyncd duu tuu snou", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yolcular bilgilendiren değil, bilgilendirilen taraftır; 'were informed' edilgen yapısı gerekir." },
        { en: "All passengers was informed immediately when the train schedule changed due to snow.", pron: "ool PEsıncırz vaz inFORMD iMİİdiıtli ven dı treyn SKEcuul çeyncd duu tuu snou", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'All passengers' çoğul olduğu için 'was' yerine 'were' kullanılmalıdır." },
        { en: "All passengers are informed immediately when the train schedule changed due to snow.", pron: "ool PEsıncırz aar inFORMD iMİİdiıtli ven dı treyn SKEcuul çeyncd duu tuu snou", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Cümlenin devamı geçmiş zaman (changed) olduğu için 'are' yerine 'were' gerekir." },
        { en: "Station staff informed all passengers immediately when the train schedule changed.", pron: "STEYşın stef inFORMD ool PEsıncırz iMİİdiıtli ven dı treyn SKEcuul çeyncd", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) cümledir ancak özne olarak 'istasyon görevlileri' eklenmiştir." }
      ],
      expTR: "Çoğul özne (all passengers) geçmişte yapılan bilgilendirme eyleminden etkilendiği için 'were + V3 (informed)' kullanılır.",
      expEN: "The plural subject 'all passengers' received the action in the past, requiring 'were + V3 (informed)'.",
      expUA: "Підмет у множині «all passengers» зазнав дії в минулому, тому вживається пасивна форма «were + V3 (informed)»."
    },
    {
      level: "A2",
      sentenceType: "ACTIVE",
      category: "Hal Hatır ve Yardımlaşma (Etken)",
      tr: "Yolunu kaybeden turistler gülümsedi çünkü taksi şoförü onlara doğru durağı gösterdi.",
      ua: "Тури&#769;сти, які&#769; заблука&#769;ли, усміхну&#769;лися, тому&#769; що воді&#769;й таксі&#769; показа&#769;в їм пра&#769;вильну зупи&#769;нку.",
      uaPron: "tuRIStı yaKİ zabluKAlı usmihNULısya toMU şço voDİY takSİ pokaZAV yim PRAvılnu zuPINku",
      correctIndex: 0,
      options: [
        { en: "The lost tourists smiled because the taxi driver showed them the right bus stop.", pron: "dı lost TURısts smayld biKOZ dı TEKsi DRAYvır şoud dem dı rayt bas stap", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "The lost tourists smiled because the taxi driver was showed them the right bus stop.", pron: "dı lost TURısts smayld biKOZ dı TEKsi DRAYvır vaz şoud dem dı rayt bas stap", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Şoför eylemi bizzat yaptığı için 'was' yardımcı fiili getirilmez; doğrudan 'showed' (V2) kullanılır." },
        { en: "The lost tourists smiled because the taxi driver show them the right bus stop.", pron: "dı lost TURısts smayld biKOZ dı TEKsi DRAYvır şou dem dı rayt bas stap", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Olay geçmişte olduğu için (gösterdi) fiilin 2. hâli 'showed' kullanılmalıdır." },
        { en: "The lost tourists were smiled because the taxi driver showed them the right bus stop.", pron: "dı lost TURısts vöör smayld biKOZ dı TEKsi DRAYvır şoud dem dı rayt bas stap", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'smile' (gülümsemek) geçişsiz bir etken fiildir; 'were smiled' şeklinde edilgen yapılmaz." },
        { en: "The lost tourists were shown the right bus stop by the helpful taxi driver.", pron: "dı lost TURısts vöör şoun dı rayt bas stap bay dı HELPful TEKsi DRAYvır", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Dilbilgisi doğru ancak 'turistlere doğru durak gösterildi' şeklinde Edilgen (Passive) yapıdadır." }
      ],
      expTR: "Hem turistlerin gülümsemesi (smiled) hem de taksi şoförünün yolu göstermesi (showed) öznenin bizzat yaptığı Etken (V2) eylemlerdir.",
      expEN: "Both 'smiled' and 'showed' are active past simple (V2) actions performed directly by the subjects.",
      expUA: "І «smiled», і «showed» є активними діями в минулому часі (V2), які виконали самі підмети."
    },

    // ==================== B1 (5 SORU) ====================
    {
      level: "B1",
      sentenceType: "PASSIVE",
      category: "Wh- Sebep Sorusu (Edilgen - Why)",
      tr: "Havaalanında yoğun sis yüzünden akşam uçuşu neden iki saat ertelendi?",
      ua: "Чому&#769; вечі&#769;рній рейс в аеропорту&#769; затри&#769;мали на дві годи&#769;ни че&#769;рез густи&#769;й тума&#769;н?",
      uaPron: "çoMU veÇİRniy reys v aeroporTU zaTRImaLI na dvi hoDInı ÇErez husTIY tuMAN",
      correctIndex: 0,
      options: [
        { en: "Why was the evening flight delayed for two hours at the airport due to heavy fog?", pron: "vay vaz dı İİVning flayt diLEYD for tuu AURz et dı EİRport duu tuu HEvi fag", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Why did the evening flight delayed for two hours at the airport due to heavy fog?", pron: "vay did dı İİVning flayt diLEYD for tuu AURz et dı EİRport duu tuu HEvi fag", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'did' kullanılmaz; tekil özne için 'was + V3 (delayed)' yapısı gereklidir." },
        { en: "Why was the evening flight delay for two hours at the airport due to heavy fog?", pron: "vay vaz dı İİVning flayt diLEY for tuu AURz et dı EİRport duu tuu HEvi fag", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'was' ile kurulan edilgen soruda fiilin 3. hâli (delayed) kullanılmalıdır." },
        { en: "Why were the evening flight delayed for two hours at the airport due to heavy fog?", pron: "vay vöör dı İİVning flayt diLEYD for tuu AURz et dı EİRport duu tuu HEvi fag", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'the evening flight' tekil bir özne olduğu için 'were' yerine 'was' kullanılır." },
        { en: "Why did the airline delay the evening flight for two hours due to heavy fog?", pron: "vay did dı EİRlayn diLEY dı İİVning flayt for tuu AURz duu tuu HEvi fag", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Dilbilgisi doğru ancak işi yapan 'havayolu şirketi' özne yapılarak Etken (Active) soruya çevrilmiştir." }
      ],
      expTR: "Uçuş kendi kendini ertelemez, yetkililerce ertelenir. Geçmiş zaman Wh- edilgen sorusunda 'Why + was + özne + V3 (delayed)' kullanılır.",
      expEN: "A flight does not delay itself; it is delayed. The past passive Wh- question uses 'Why + was + subject + V3 (delayed)'.",
      expUA: "Рейс не затримує себе сам, його затримують. Минуле пасивне питання має форму «Why + was + підмет + V3 (delayed)»."
    },
    {
      level: "B1",
      sentenceType: "PASSIVE",
      category: "Wh- Seçim Sorusu & Bağlaç (Edilgen - Which)",
      tr: "Manzaralı sahil rotalarını seven yolcular tarafından hangi sabah feribotu tercih edilir?",
      ua: "Яко&#769;му ра&#769;нковому поро&#769;му надаю&#769;ть перева&#769;гу пасажи&#769;ри, які&#769; лю&#769;блять мальовни&#769;чі берегові&#769; маршру&#769;ти?",
      uaPron: "yaKOmu RANkovomu poROmu nadaYUT pereVAhu pasaJIrı yaKİ LYUblyat malyovNIçi berehoVİ marŞRUtı",
      correctIndex: 0,
      options: [
        { en: "Which morning ferry is preferred by travelers who love scenic coastal routes?", pron: "viç MORning FEri iz priFÖÖRD bay TREvılırz huu lav Sİİnik KOUstıl ruuts", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Which morning ferry prefers by travelers who love scenic coastal routes?", pron: "viç MORning FEri priFÖÖRZ bay TREvılırz huu lav Sİİnik KOUstıl ruuts", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Feribot tercih eden değil, tercih edilen taraftır; 'is preferred' edilgen yapısı şarttır." },
        { en: "Which morning ferry does preferred by travelers who love scenic coastal routes?", pron: "viç MORning FEri daz priFÖÖRD bay TREvılırz huu lav Sİİnik KOUstıl ruuts", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen sorularda 'does' değil, 'is' yardımcı fiili kullanılır." },
        { en: "Which morning ferry was preferred by travelers who love scenic coastal routes?", pron: "viç MORning FEri vaz priFÖÖRD bay TREvılırz huu lav Sİİnik KOUstıl ruuts", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Cümle genel bir tercihi (tercih edilir) anlattığı için 'was' yerine 'is' kullanılmalıdır." },
        { en: "Which morning ferry do travelers who love scenic coastal routes prefer?", pron: "viç MORning FEri duu TREvılırz huu lav Sİİnik KOUstıl ruuts priFÖÖR", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Tamamen doğru bir Etken (Active) sorudur; özne 'yolcular (travelers)' olarak kurulmuştur." }
      ],
      expTR: "Soru 'hangi feribot tercih edilir' şeklinde edilgen kurulduğu için 'Which + tekil isim + is + V3 (preferred) + by' kalıbı kullanılır.",
      expEN: "Since the question asks which ferry is preferred, use the passive structure 'Which + singular noun + is + V3 (preferred) + by'.",
      expUA: "Оскільки питання пасивне (якому порому надають перевагу), вживається «Which + іменник + is + V3 (preferred) + by»."
    },
    {
      level: "B1",
      sentenceType: "ACTIVE",
      category: "Fedakârlık ve Dostluk (Etken + Bağlaç)",
      tr: "Fırtına yüzünden son otobüs kaçtığında yakın arkadaşım beni eve bırakmak için iki saat bekledi.",
      ua: "Коли&#769; оста&#769;нній авто&#769;бус пої&#769;хав че&#769;рез шторм, мій бли&#769;зький друг чека&#769;в дві годи&#769;ни, щоб підвезти&#769; мене&#769; додо&#769;му.",
      uaPron: "koLI osTANniy avTObus poYİhav ÇErez ştorm miy BLIZkıy druh çeKAV dvi hoDInı şçob pidvezTI meNE doDOmu",
      correctIndex: 0,
      options: [
        { en: "When the last bus left because of the storm, my close friend waited two hours to drive me home.", pron: "ven dı lest bas left biKOZ av dı storm may klous frend VEYtıd tuu AURz tuu drayv mii houm", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "When the last bus left because of the storm, my close friend was waited two hours to drive me home.", pron: "ven dı lest bas left biKOZ av dı storm may klous frend vaz VEYtıd tuu AURz tuu drayv mii houm", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Arkadaşım bekleyen (etken) kişidir; 'was waited' edilgen kalıbı burada yanlıştır." },
        { en: "When the last bus left because of the storm, my close friend wait two hours to drive me home.", pron: "ven dı lest bas left biKOZ av dı storm may klous frend veyt tuu AURz tuu drayv mii houm", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geçmişteki bir olay anlatıldığı için 'wait' yerine 2. hâl olan 'waited' gerekir." },
        { en: "When the last bus was left because of the storm, my close friend waited two hours to drive me home.", pron: "ven dı lest bas vaz left biKOZ av dı storm may klous frend VEYtıd tuu AURz tuu drayv mii houm", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Otobüsün hareket etmesi (left) etken bir eylemdir; 'was left' (bırakıldı) anlamı bozar." },
        { en: "When the last bus left due to the storm, I was driven home by my close friend who waited two hours.", pron: "ven dı lest bas left duu tuu dı storm ay vaz DRİvın houm bay may klous frend huu VEYtıd tuu AURz", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Kurallı bir Edilgen (Passive) cümledir (arkadaşım tarafından eve bırakıldım), ancak Türkçe cümle Etkendir." }
      ],
      expTR: "Hem otobüsün ayrılması (left) hem de arkadaşın beklemesi (waited) öznenin bizzat gerçekleştirdiği geçmiş zaman Etken eylemlerdir.",
      expEN: "Both 'left' and 'waited' are active past simple (V2) actions performed directly by their subjects.",
      expUA: "І «left», і «waited» є активними діями в минулому часі (V2), виконаними самими підметами."
    },
    {
      level: "B1",
      sentenceType: "PASSIVE",
      category: "Uçak İçi İletişim & İyilik (Edilgen)",
      tr: "Yalnız seyahat eden yaşlı kadına uçuş boyunca kabin ekibi tarafından büyük bir özenle bakıldı.",
      ua: "Про лі&#769;тню жі&#769;нку, яка&#769; подорожува&#769;ла сама&#769;, бортпровідники&#769; дба&#769;ли з вели&#769;кою турбо&#769;тою про&#769;тягом усього&#769; польо&#769;ту.",
      uaPron: "pro LİTnyu JİNku yaKA podorojuVAla saMA bortprovidnıKI DBAlı z veLIkoyu turBOtoyu PROtyahom uSYOho poLYOtu",
      correctIndex: 0,
      options: [
        { en: "The elderly woman who was traveling alone was cared for with great kindness by the cabin crew during the flight.", pron: "dı ELdırli VUmın huu vaz TREvıling ıLOUN vaz keird for vid greyt KAYNDnıs bay dı KEbın kruu DURing dı flayt", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "The elderly woman who was traveling alone cared for with great kindness by the cabin crew during the flight.", pron: "dı ELdırli VUmın huu vaz TREvıling ıLOUN keird for vid greyt KAYNDnıs bay dı KEbın kruu DURing dı flayt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yaşlı kadına bakıldığı için 'was cared for' edilgen yapısı kullanılmalıdır." },
        { en: "The elderly woman who was traveling alone were cared for with great kindness by the cabin crew during the flight.", pron: "dı ELdırli VUmın huu vaz TREvıling ıLOUN vöör keird for vid greyt KAYNDnıs bay dı KEbın kruu DURing dı flayt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'The elderly woman' tekil olduğu için 'were' değil 'was' kullanılır." },
        { en: "The elderly woman who was traveling alone is cared for with great kindness by the cabin crew during the flight.", pron: "dı ELdırli VUmın huu vaz TREvıling ıLOUN iz keird for vid greyt KAYNDnıs bay dı KEbın kruu DURing dı flayt", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geçmişteki bir uçuş anlatıldığı için (bakıldı) 'is' yerine 'was' gerekir." },
        { en: "The cabin crew cared with great kindness for the elderly woman who was traveling alone.", pron: "dı KEbın kruu keird vid greyt KAYNDnıs for dı ELdırli VUmın huu vaz TREvıling ıLOUN", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Dilbilgisi doğru ancak özne 'kabin ekibi' yapılarak Etken (Active) cümleye dönüştürülmüştür." }
      ],
      expTR: "Özne olan yaşlı kadın ilgiden etkilenen taraftır; 'care for' öbek fiili edilgen yapıldığında edatı korunarak 'was cared for by...' şeklinde kullanılır.",
      expEN: "The elderly woman received the care; when phrasal verbs like 'care for' become passive, keep the preposition: 'was cared for by...'.",
      expUA: "Літня жінка була об'єктом турботи; у пасивному стані фразового дієслова «care for» прийменник зберігається: «was cared for by...»."
    },
    {
      level: "B1",
      sentenceType: "ACTIVE",
      category: "Wh- Yol Tarifi ve Şaşkınlık (Etken - Where)",
      tr: "Minibüs şoförü turistlerin nereden geldiğini sordu çünkü daha önce o küçük köyden hiç misafir görmemişti.",
      ua: "Воді&#769;й маршру&#769;тки запита&#769;в, зві&#769;дки приї&#769;хали тури&#769;сти, бо рані&#769;ше ніко&#769;ли не ба&#769;чив госте&#769;й із того&#769; мале&#769;нького села&#769;.",
      uaPron: "voDİY marŞRUTkı zapıTAV ZVİDkı prıYİhalı tuRIStı bo raNİşe niKOmı ne BAçıv hosTEY iz TOho maLENkoho seLA",
      correctIndex: 0,
      options: [
        { en: "The minibus driver asked where the tourists came from because he had never seen visitors from that small village before.", pron: "dı Mİnibas DRAYvır eskt veer dı TURısts keym fram biKOZ hii hed NEvır siin Vİzıtırz fram det smool Vİlıc biFOR", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "The minibus driver was asked where the tourists came from because he had never seen visitors from that small village before.", pron: "dı Mİnibas DRAYvır vaz eskt veer dı TURısts keym fram biKOZ hii hed NEvır siin Vİzıtırz fram det smool Vİlıc biFOR", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'was asked' (şoföre soruldu) anlamına gelir; oysa soruyu soran bizzat şofördür (asked)." },
        { en: "The minibus driver ask where the tourists came from because he had never seen visitors from that small village before.", pron: "dı Mİnibas DRAYvır esk veer dı TURısts keym fram biKOZ hii hed NEvır siin Vİzıtırz fram det smool Vİlıc biFOR", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geçmişte yaşanmış bir diyalog anlatıldığı için 'asked' (V2) kullanılmalıdır." },
        { en: "The minibus driver asked where did the tourists came from because he had never seen visitors before.", pron: "dı Mİnibas DRAYvır eskt veer did dı TURısts keym fram biKOZ hii hed NEvır siin Vİzıtırz biFOR", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Dolaylı soru cümlesinde (asked where...) 'did' yardımcı fiili kullanılmaz, doğrudan özne + fiil gelir." },
        { en: "The tourists were asked by the minibus driver where they came from because he had never seen visitors from that village.", pron: "dı TURısts vöör eskt bay dı Mİnibas DRAYvır veer dey keym fram biKOZ hii hed NEvır siin Vİzıtırz fram det Vİlıc", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Kurallı bir Edilgen (Passive) cümledir (turistlere şoför tarafından soruldu), ancak Türkçe cümle Etkendir." }
      ],
      expTR: "Soruyu soran özne minibüs şoförü olduğu için Etken (Active) geçmiş zaman fiili 'asked' ve devamında dolaylı soru düzeni kullanılır.",
      expEN: "The minibus driver is the active subject asking the question, so we use the active past verb 'asked' followed by an indirect question clause.",
      expUA: "Водій маршрутки сам ставить питання, тому вживається активне дієслово минулого часу «asked» і непряме питання."
    },
// ==================== PAKET 1: A1 (5 SORU) ====================
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Yol ve Ulaşım Sorusu (Etken - Which)",
      tr: "Sabah spor salonuna gitmek için mahalleden hangi otobüse biniyorsun?",
      ua: "На яки&#769;й авто&#769;бус у райо&#769;ні ти сіда&#769;єш, щоб пої&#769;хати в спортза&#769;л уранці&#769;?",
      uaPron: "na yaKIY avTObus u raYOni tı siDAyeş şçob poYİhatı v sportZAL uRANtsi",
      correctIndex: 0,
      options: [
        { en: "Which bus do you take from the neighborhood to go to the gym in the morning?", pron: "viç bas duu yuu teyk fram dı NEYbırhud tuu gou tuu dı cim in dı MORning", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Which bus are you take from the neighborhood to go to the gym in the morning?", pron: "viç bas aar yuu teyk fram dı NEYbırhud tuu gou tuu dı cim in dı MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda özne eylemi bizzat yaptığı için 'are' değil 'do' yardımcı fiili kullanılır." },
        { en: "Which bus does you take from the neighborhood to go to the gym in the morning?", pron: "viç bas daz yuu teyk fram dı NEYbırhud tuu gou tuu dı cim in dı MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'you' öznesi ile geniş zaman sorusunda 'does' değil 'do' kullanılır." },
        { en: "Which bus did you take from the neighborhood to go to the gym in the morning?", pron: "viç bas did yuu teyk fram dı NEYbırhud tuu gou tuu dı cim in dı MORning", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Cümle her zamanki rutini (biniyorsun) sorduğu için geçmiş zaman 'did' yerine 'do' gerekir." },
        { en: "Which bus is taken by you from the neighborhood to go to the gym in the morning?", pron: "viç bas iz TEYkın bay yuu fram dı NEYbırhud tuu gou tuu dı cim in dı MORning", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Dilbilgisi doğru ancak 'senin tarafından hangi otobüse binilir' şeklinde Edilgen (Passive) yapıdadır." }
      ],
      expTR: "Otobüse binme eylemini yapan kişi özne (you) olduğu için geniş zamanda Etken soru 'Which bus + do + you + V1 (take)' şeklinde kurulur.",
      expEN: "Since 'you' perform the action of taking the bus, the present active question is formed with 'Which bus + do + you + V1 (take)'.",
      expUA: "Оскільки дію виконує підмет «you», активне питання в теперішньому часі утворюється за схемою «Which bus + do + you + V1 (take)»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Havaalanında yolcu çantaları uçuş kapısından önce dikkatle kontrol edilir.",
      ua: "В аеропорту&#769; су&#769;мки пасажи&#769;рів ува&#769;жно перевіря&#769;ють пе&#769;ред ви&#769;ходом на поса&#769;дку.",
      uaPron: "v aeroporTU SUMkı pasaJİriv uVAjno pereviRYAyut PEred VIhodom na poSADku",
      correctIndex: 0,
      options: [
        { en: "Passenger bags are checked carefully at the airport before the boarding gate.", pron: "PEsıncır begz aar çekt KEİRfuli et dı EİRport biFOR dı BORding geyt", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Passenger bags check carefully at the airport before the boarding gate.", pron: "PEsıncır begz çek KEİRfuli et dı EİRport biFOR dı BORding geyt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Çantalar kontrol eden değil, kontrol edilen taraftır; 'are checked' edilgen yapısı şarttır." },
        { en: "Passenger bags is checked carefully at the airport before the boarding gate.", pron: "PEsıncır begz iz çekt KEİRfuli et dı EİRport biFOR dı BORding geyt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Passenger bags' çoğul bir özne olduğu için 'is' yerine 'are' kullanılmalıdır." },
        { en: "Passenger bags were checked carefully at the airport before the boarding gate.", pron: "PEsıncır begz vöör çekt KEİRfuli et dı EİRport biFOR dı BORding geyt", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Her zaman uygulanan genel bir kural anlatıldığı için 'were' yerine 'are' kullanılır." },
        { en: "Airport officers check passenger bags carefully before the boarding gate.", pron: "EİRport Ofısırz çek PEsıncır begz KEİRfuli biFOR dı BORding geyt", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir cümledir ancak özne 'havaalanı görevlileri' yapılarak Etken (Active) çatıya çevrilmiştir." }
      ],
      expTR: "Çoğul özne (passenger bags) kontrol eyleminden etkilendiği için geniş zamanda 'are + V3 (checked)' edilgen kalıbı kullanılır.",
      expEN: "The plural subject 'passenger bags' receives the action, so the present simple passive 'are + V3 (checked)' is used.",
      expUA: "Підмет у множині «passenger bags» зазнає дії, тому вживається пасивна конструкція «are + V3 (checked)»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Nesne Sorusu (Edilgen - What)",
      tr: "Küçük çocuklara okul gezisi sırasında otobüste ne verilir?",
      ua: "Що даю&#769;ть мале&#769;ньким ді&#769;тям в авто&#769;бусі під час шкільно&#769;ї екску&#769;рсії?",
      uaPron: "şço daYUT maLENkım Dİtyam v avTObusi pid ças şkilNOyi eksKURsiyi",
      correctIndex: 0,
      options: [
        { en: "What is given to young children on the bus during the school trip?", pron: "vat iz Gİvın tuu yang ÇİLdrın on dı bas DURing dı skuul trip", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "What does given to young children on the bus during the school trip?", pron: "vat daz Gİvın tuu yang ÇİLdrın on dı bas DURing dı skuul trip", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen sorularda 'does' değil, 'is' yardımcı fiili kullanılır." },
        { en: "What is give to young children on the bus during the school trip?", pron: "vat iz giv tuu yang ÇİLdrın on dı bas DURing dı skuul trip", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'is' yardımcı fiilinden sonra fiilin 3. hâli (given) gelmelidir." },
        { en: "What was given to young children on the bus during the school trip?", pron: "vat vaz Gİvın tuu yang ÇİLdrın on dı bas DURing dı skuul trip", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Soru geniş zamanı (ne verilir) sorduğu için geçmiş zaman 'was' yerine 'is' gerekir." },
        { en: "What do teachers give to young children on the bus during the school trip?", pron: "vat duu Tİİçırz giv tuu yang ÇİLdrın on dı bas DURing dı skuul trip", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne olarak 'öğretmenler (teachers)' eklenmiştir." }
      ],
      expTR: "Özneyi soran edilgen 'What' sorularında tekil kabul edilerek 'What + is + V3 (given)' kalıbı kullanılır.",
      expEN: "In passive 'What' questions asking about the thing given, use the singular passive 'What + is + V3 (given)'.",
      expUA: "У пасивних питаннях зі словом «What» використовується форма однини «What + is + V3 (given)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Komşuluk ve Yardımlaşma (Etken)",
      tr: "İyi kalpli komşumuz her akşam sokaktaki sevimli kedileri besler.",
      ua: "Наш добрози&#769;чливий сусі&#769;д щове&#769;чора году&#769;є ми&#769;лих коті&#769;в на ву&#769;лиці.",
      uaPron: "naş dobroZIÇlıvıy suSİD şçoVEçora hoDUye MIlIh koTİv na VUlıtsi",
      correctIndex: 0,
      options: [
        { en: "Our kind neighbor feeds the cute cats on the street every evening.", pron: "aur kaynd NEYbır fiidz dı kyuut kets on dı striit EVri İİVning", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Our kind neighbor is fed the cute cats on the street every evening.", pron: "aur kaynd NEYbır iz fed dı kyuut kets on dı striit EVri İİVning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'is fed' komşumuz beslenir anlamına gelir; oysa besleyen kişi bizzat komşumuzdur." },
        { en: "Our kind neighbor feed the cute cats on the street every evening.", pron: "aur kaynd NEYbır fiid dı kyuut kets on dı striit EVri İİVning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Tekil özne (neighbor) için geniş zamanda fiile -s takısı (feeds) eklenmelidir." },
        { en: "Our kind neighbor fed the cute cats on the street every evening.", pron: "aur kaynd NEYbır fed dı kyuut kets on dı striit EVri İİVning", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every evening' (her akşam) geniş zaman alışkanlığı bildirir; geçmiş zaman 'fed' kullanılmaz." },
        { en: "The cute cats on the street are fed by our kind neighbor every evening.", pron: "dı kyuut kets on dı striit aar fed bay aur kaynd NEYbır EVri İİVning", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Tamamen doğru bir Edilgen (Passive) cümledir ancak özne 'sevimli kediler' yapılmıştır." }
      ],
      expTR: "Besleme işini yapan özne tekil (our kind neighbor) olduğu için geniş zamanda doğrudan Etken fiil 'feeds' kullanılır.",
      expEN: "Because the singular subject 'our kind neighbor' performs the action, use the active verb 'feeds'.",
      expUA: "Оскільки дію виконує підмет в однині «our kind neighbor», вживається активне дієслово «feeds»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Sebep Sorusu (Edilgen - Why)",
      tr: "Tren garının önündeki kapı sabah erken saatte neden kapatılır?",
      ua: "Чому&#769; две&#769;рі пе&#769;ред залізни&#769;чним вокза&#769;лом зачиня&#769;ють ра&#769;но-вра&#769;нці?",
      uaPron: "çoMU DVErı PEred zalizNIÇnım vokZAlom zaçıNYAyut RAno-VRANtsi",
      correctIndex: 0,
      options: [
        { en: "Why is the door in front of the train station closed early in the morning?", pron: "vay iz dı door in frant av dı treyn STEYşın klouzd ÖÖRli in dı MORning", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Why does the door in front of the train station closed early in the morning?", pron: "vay daz dı door in frant av dı treyn STEYşın klouzd ÖÖRli in dı MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'does' değil, 'is' yardımcı fiili kullanılır." },
        { en: "Why is the door in front of the train station close early in the morning?", pron: "vay iz dı door in frant av dı treyn STEYşın klouz ÖÖRli in dı MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'is' yardımcı fiilinden sonra fiilin 3. hâli (closed) gelmelidir." },
        { en: "Why was the door in front of the train station closed early in the morning?", pron: "vay vaz dı door in frant av dı treyn STEYşın klouzd ÖÖRli in dı MORning", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel bir durumu (neden kapatılır) sorduğu için 'was' yerine 'is' kullanılır." },
        { en: "Why do station guards close the front door early in the morning?", pron: "vay duu STEYşın gaardz klouz dı frant door ÖÖRli in dı MORning", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Dilbilgisi doğru ancak özne 'istasyon görevlileri' yapılarak Etken (Active) soruya çevrilmiştir." }
      ],
      expTR: "Kapı görevliler tarafından kapatıldığı için tekil özneyle 'Why + is + özne + V3 (closed)' edilgen soru kalıbı kurulur.",
      expEN: "Since the door is closed by staff, the singular passive Wh- question uses 'Why + is + subject + V3 (closed)'.",
      expUA: "Оскільки двері зачиняють працівники, пасивне питання в однині будується як «Why + is + підмет + V3 (closed)»."
    },

    // ==================== PAKET 1: A2 (5 SORU) ====================
    {
      level: "A2",
      sentenceType: "PASSIVE",
      category: "Wh- Kişi Sorusu (Edilgen - Who ... by)",
      tr: "Yağmurlu gecede yolda kalan aileye kimin tarafından yardım edildi?",
      ua: "Ким бу&#769;ло на&#769;дано допомо&#769;гу сім’ї&#769;, яка&#769; застря&#769;гла на доро&#769;зі дощово&#769;ї но&#769;чі?",
      uaPron: "kım BUlo NAdano dopoMOhu simYİ yaKA zasTRYAhla na doROzi doşçoVOyi NOçi",
      correctIndex: 0,
      options: [
        { en: "Who was the stranded family helped by on the rainy night?", pron: "huu vaz dı STRENdıd FEMli helpt bay on dı REYni nayt", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Who did the stranded family helped by on the rainy night?", pron: "huu did dı STRENdıd FEMli helpt bay on dı REYni nayt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen geçmiş zaman sorusunda 'did' kullanılmaz; 'was + V3 + by' yapısı gerekir." },
        { en: "Who was the stranded family help by on the rainy night?", pron: "huu vaz dı STRENdıd FEMli help bay on dı REYni nayt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'was' ile kurulan edilgen soruda fiilin 3. hâli (helped) kullanılmalıdır." },
        { en: "Who is the stranded family helped by on the rainy night?", pron: "huu iz dı STRENdıd FEMli helpt bay on dı REYni nayt", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Olay geçmişte yaşandığı için (yardım edildi) 'is' yerine 'was' kullanılmalıdır." },
        { en: "Who helped the stranded family on the rainy night?", pron: "huu helpt dı STRENdıd FEMli on dı REYni nayt", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru ve doğal bir Etken (Active) sorudur (kim yardım etti), ancak cümle Edilgen sorulmaktadır." }
      ],
      expTR: "'Kimin tarafından' anlamını veren edilgen Wh- sorusu geçmiş zamanda 'Who + was + özne + V3 (helped) + by' şeklinde kurulur.",
      expEN: "To ask 'by whom' in the past passive, use 'Who + was + subject + V3 (helped) + by'.",
      expUA: "Щоб запитати «ким» у минулому пасивному стані, вживається конструкція «Who + was + підмет + V3 (helped) + by»."
    },
    {
      level: "A2",
      sentenceType: "ACTIVE",
      category: "Wh- Yöntem Sorusu (Etken - How)",
      tr: "Yolcular fırtına sırasında feribot iptal edilince adaya nasıl ulaştı?",
      ua: "Як пасажи&#769;ри діста&#769;лися до о&#769;строва, коли&#769; поро&#769;м скасува&#769;ли че&#769;рез шторм?",
      uaPron: "yak pasaJIrı disTAlısya do OStrova koLI poROM skasuVAlı ÇErez ştorm",
      correctIndex: 0,
      options: [
        { en: "How did the passengers reach the island when the ferry was canceled during the storm?", pron: "hau did dı PEsıncırz riiç dı AYlınd ven dı FEri vaz KENsıld DURing dı storm", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "How were the passengers reach the island when the ferry was canceled during the storm?", pron: "hau vöör dı PEsıncırz riiç dı AYlınd ven dı FEri vaz KENsıld DURing dı storm", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yolcular ulaşma eylemini bizzat yaptığı için 'were' yerine Etken soru eki 'did' kullanılır." },
        { en: "How did the passengers reached the island when the ferry was canceled during the storm?", pron: "hau did dı PEsıncırz riiçt dı AYlınd ven dı FEri vaz KENsıld DURing dı storm", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'did' yardımcı fiili kullanıldığında ana fiil yalın hâlde (reach) kalmalıdır." },
        { en: "How do the passengers reach the island when the ferry was canceled during the storm?", pron: "hau duu dı PEsıncırz riiç dı AYlınd ven dı FEri vaz KENsıld DURing dı storm", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Cümle geçmişteki bir olayı (nasıl ulaştı) sorduğu için 'do' yerine 'did' kullanılmalıdır." },
        { en: "How was the island reached by the passengers when the ferry was canceled?", pron: "hau vaz dı AYlınd riiçt bay dı PEsıncırz ven dı FEri vaz KENsıld", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Dilbilgisi doğru ancak 'adaya yolcular tarafından nasıl ulaşıldı' şeklinde Edilgen (Passive) yapıdadır." }
      ],
      expTR: "Ana soru cümlesinde özne (the passengers) ulaşma eylemini doğrudan yaptığı için 'How + did + özne + V1 (reach)' Etken kalıbı kullanılır.",
      expEN: "In the main clause, 'the passengers' actively performed the action, requiring 'How + did + subject + V1 (reach)'.",
      expUA: "У головному питанні підмет «the passengers» сам виконав дію, тому вживається «How + did + підмет + V1 (reach)»."
    },
    {
      level: "A2",
      sentenceType: "PASSIVE",
      category: "Sevinç ve Kutlama (Edilgen - Geçmiş)",
      tr: "Genç koşucu bitiş çizgisini geçtiğinde bütün stadyum tarafından alkışlandı.",
      ua: "Коли&#769; молоди&#769;й бігу&#769;н перетну&#769;в фі&#769;нішну лі&#769;нію, йо&#769;му аплодува&#769;в уве&#769;сь стадіо&#769;н.",
      uaPron: "koLI moloDIY biHUN peretNUV Fİnişnu Lİniyu yoMU aploduVAV uVES stadiON",
      correctIndex: 0,
      options: [
        { en: "When the young runner crossed the finish line, he was applauded by the whole stadium.", pron: "ven dı yang RAnır krost dı Fİniş layn hii vaz ıPLOOdıd bay dı houl STEYdiım", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "When the young runner crossed the finish line, he applauded by the whole stadium.", pron: "ven dı yang RAnır krost dı Fİniş layn hii ıPLOOdıd bay dı houl STEYdiım", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Koşucu alkışlanan taraftır; 'by the whole stadium' ile birlikte 'was applauded' edilgen yapısı şarttır." },
        { en: "When the young runner crossed the finish line, he were applauded by the whole stadium.", pron: "ven dı yang RAnır krost dı Fİniş layn hii vöör ıPLOOdıd bay dı houl STEYdiım", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'he' tekil öznesi için 'were' yerine 'was' yardımcı fiili kullanılmalıdır." },
        { en: "When the young runner crossed the finish line, he is applauded by the whole stadium.", pron: "ven dı yang RAnır krost dı Fİniş layn hii iz ıPLOOdıd bay dı houl STEYdiım", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Yan cümle geçmiş zaman (crossed) olduğu için temel cümlede 'is' yerine 'was' gerekir." },
        { en: "When the young runner crossed the finish line, the whole stadium applauded him.", pron: "ven dı yang RAnır krost dı Fİniş layn dı houl STEYdiım ıPLOOdıd him", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Tamamen doğru bir Etken (Active) cümledir ancak özne 'bütün stadyum' olarak kurulmuştur." }
      ],
      expTR: "Koşucu (he) alkış eyleminden etkilenen öznedir; geçmiş zamanda 'was + V3 (applauded) + by' edilgen yapısı kullanılır.",
      expEN: "The runner ('he') received the applause, so the past passive 'was + V3 (applauded) + by' is used.",
      expUA: "Бігун («he») був об'єктом оплесків, тому вживається пасивний стан «was + V3 (applauded) + by»."
    },
    {
      level: "A2",
      sentenceType: "ACTIVE",
      category: "Taksi ve Günlük İletişim (Etken)",
      tr: "Havaalanına geç kalmamak için sabah erken saatte dost canlısı bir taksi şoförü aradık.",
      ua: "Щоб не запізни&#769;тися в аеропо&#769;рт, ми ра&#769;но-вра&#769;нці зателефонува&#769;ли приві&#769;тному водіє&#769;ві таксі&#769;.",
      uaPron: "şçob ne zapizNItısya v aeroPORT mı RAno-VRANtsi zatelefonuVAlı prıVİtnomu vodiYEvi takSİ",
      correctIndex: 0,
      options: [
        { en: "We called a friendly taxi driver early in the morning so we would not be late for the airport.", pron: "vii koold ı FRENDli TEKsi DRAYvır ÖÖRli in dı MORning sou vii vud nat bii leyt for dı EİRport", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "We were called a friendly taxi driver early in the morning so we would not be late for the airport.", pron: "vii vöör koold ı FRENDli TEKsi DRAYvır ÖÖRli in dı MORning sou vii vud nat bii leyt for dı EİRport", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'We were called' bize seslenildi anlamına gelir; oysa arayan biziz, doğrudan 'called' (V2) kullanılır." },
        { en: "We call a friendly taxi driver early in the morning so we would not be late for the airport.", pron: "vii kool ı FRENDli TEKsi DRAYvır ÖÖRli in dı MORning sou vii vud nat bii leyt for dı EİRport", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geçmişteki bir sabah anlatıldığı için fiilin 2. hâli 'called' kullanılmalıdır." },
        { en: "We did called a friendly taxi driver early in the morning so we would not be late for the airport.", pron: "vii did koold ı FRENDli TEKsi DRAYvır ÖÖRli in dı MORning sou vii vud nat bii leyt for dı EİRport", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Olumlu geçmiş zaman cümlesinde 'did' yardımcı fiili kullanılmaz, doğrudan 'called' gelir." },
        { en: "A friendly taxi driver was called by us early in the morning to reach the airport on time.", pron: "ı FRENDli TEKsi DRAYvır vaz koold bay as ÖÖRli in dı MORning tuu riiç dı EİRport on taym", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Kurallı bir Edilgen (Passive) cümledir ancak 'taksi şoförü tarafımızdan arandı' yapısındadır." }
      ],
      expTR: "Arama eylemini doğrudan özne (we) yaptığı için geçmiş zaman Etken fiil 'called' (V2) kullanılır.",
      expEN: "Since 'we' directly performed the action of calling, use the active past verb 'called' (V2).",
      expUA: "Оскільки дію виконали безпосередньо ми («we»), вживається активне дієслово минулого часу «called» (V2)."
    },
    {
      level: "A2",
      sentenceType: "PASSIVE",
      category: "Wh- Yer Sorusu (Edilgen - Where)",
      tr: "Fırtınadan sonra evsiz kalan ailelere sıcak battaniyeler nerede dağıtıldı?",
      ua: "Де роздава&#769;ли те&#769;плі ко&#769;вдри сі&#769;м’ям, які&#769; залиши&#769;лися без до&#769;му пі&#769;сля бу&#769;рі?",
      uaPron: "de rozdaVAlı TEPli KOVdrı SİMyam yaKİ zalıŞIlısya bez DOmu PİSlya BUri",
      correctIndex: 0,
      options: [
        { en: "Where were warm blankets given out to homeless families after the storm?", pron: "veer vöör vorm BLENkıts Gİvın aut tuu HOUMlıs FEMliiz EFtır dı storm", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Where did warm blankets given out to homeless families after the storm?", pron: "veer did vorm BLENkıts Gİvın aut tuu HOUMlıs FEMliiz EFtır dı storm", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'did' kullanılmaz; çoğul özne için 'were + V3' yapısı gerekir." },
        { en: "Where was warm blankets given out to homeless families after the storm?", pron: "veer vaz vorm BLENkıts Gİvın aut tuu HOUMlıs FEMliiz EFtır dı storm", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'warm blankets' çoğul olduğu için 'was' yerine 'were' kullanılmalıdır." },
        { en: "Where are warm blankets given out to homeless families after the storm?", pron: "veer aar vorm BLENkıts Gİvın aut tuu HOUMlıs FEMliiz EFtır dı storm", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Soru geçmiş zamanı (nerede dağıtıldı) sorduğu için 'are' yerine 'were' gerekir." },
        { en: "Where did volunteers give out warm blankets to homeless families after the storm?", pron: "veer did valınTİRZ giv aut vorm BLENkıts tuu HOUMlıs FEMliiz EFtır dı storm", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) sorudur ancak özne olarak 'gönüllüler (volunteers)' eklenmiştir." }
      ],
      expTR: "Çoğul özne (warm blankets) dağıtılma eyleminden etkilendiği için geçmiş zaman Wh- edilgen sorusu 'Where + were + özne + V3' ile kurulur.",
      expEN: "The plural subject 'warm blankets' received the action in the past, requiring 'Where + were + subject + V3'.",
      expUA: "Підмет у множині «warm blankets» зазнав дії в минулому, тому вживається «Where + were + підмет + V3»."
    },

    // ==================== PAKET 1: B1 (5 SORU) ====================
    {
      level: "B1",
      sentenceType: "PASSIVE",
      category: "Gelecek Zaman Edilgen (Will Be + V3)",
      tr: "Yarınki bağış koşusuna katılan tüm sporculara madalyaları tören sonunda takdim edilecek.",
      ua: "Усі&#769;м спортсменам, які&#769; ві&#769;зьмуть у&#769;часть у за&#769;втрашньому благоді&#769;йному забі&#769;гу, меда&#769;лі вруча&#769;ть наприкінці&#769; церемо&#769;нії.",
      uaPron: "uSİM sportsMEnam yaKİ VİZmut Uçast u ZAVtraşnyomu blahoDİYnomu zaBİhu meDAlı vruÇAT naprıkınTSİ tsereMOniyi",
      correctIndex: 0,
      options: [
        { en: "Medals will be presented at the end of the ceremony to all athletes who join tomorrow's charity run.", pron: "MEdılz vil bii priZENtıd et dı end av dı SErımouni tuu ool EThliits huu coyn tıMArouz ÇErıti ran", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Medals will present at the end of the ceremony to all athletes who join tomorrow's charity run.", pron: "MEdılz vil priZENT et dı end av dı SErımouni tuu ool EThliits huu coyn tıMArouz ÇErıti ran", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Madalyalar takdim eden değil, takdim edilen taraftır; gelecek zaman edilgen için 'will be presented' gerekir." },
        { en: "Medals will be present at the end of the ceremony to all athletes who join tomorrow's charity run.", pron: "MEdılz vil bii priZENT et dı end av dı SErımouni tuu ool EThliits huu coyn tıMArouz ÇErıti ran", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'will be' sonrasında fiilin 3. hâli (presented) kullanılmalıdır." },
        { en: "Medals were presented at the end of the ceremony to all athletes who join tomorrow's charity run.", pron: "MEdılz vöör priZENtıd et dı end av dı SErımouni tuu ool EThliits huu coyn tıMArouz ÇErıti ran", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'tomorrow's charity run' gelecek zaman bildirdiği için 'were' yerine 'will be' kullanılır." },
        { en: "Organizers will present medals at the end of the ceremony to all athletes who join tomorrow's run.", pron: "ORgınayzırz vil priZENT MEdılz et dı end av dı SErımouni tuu ool EThliits huu coyn tıMArouz ran", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Tamamen doğru bir Etken (Active) cümledir ancak özne 'organizatörler' olarak kurulmuştur." }
      ],
      expTR: "Gelecek zamanda yapılan edilgen eylemler 'will + be + V3 (presented)' yapısıyla ifade edilir.",
      expEN: "Future passive actions are expressed with 'will + be + V3 (presented)'.",
      expUA: "Пасивні дії в майбутньому часі виражаються конструкцією «will + be + V3 (presented)»."
    },
    {
      level: "B1",
      sentenceType: "ACTIVE",
      category: "Wh- Sebep Sorusu (Etken - Why + Bağlaç)",
      tr: "Yolcular uçak indiğinde kabin ekibine neden içtenlikle teşekkür etti?",
      ua: "Чому&#769; пасажи&#769;ри щи&#769;ро подя&#769;кували бортпровідника&#769;м, коли&#769; літа&#769;к приземли&#769;вся?",
      uaPron: "çoMU pasaJIrı ŞÇIro poDYAkuvalı bortprovidnıKAM koLI liTAK prızemLIVsya",
      correctIndex: 0,
      options: [
        { en: "Why did the passengers sincerely thank the cabin crew when the plane landed?", pron: "vay did dı PEsıncırz sinSİİRli thenk dı KEbın kruu ven dı pleyn LENdıd", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Why were the passengers sincerely thank the cabin crew when the plane landed?", pron: "vay vöör dı PEsıncırz sinSİİRli thenk dı KEbın kruu ven dı pleyn LENdıd", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Teşekkür etme eylemini yolcular bizzat yaptığı için 'were' yerine 'did' yardımcı fiili kullanılır." },
        { en: "Why did the passengers sincerely thanked the cabin crew when the plane landed?", pron: "vay did dı PEsıncırz sinSİİRli thenkt dı KEbın kruu ven dı pleyn LENdıd", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'did' yardımcı fiili varken ana fiil yalın hâlde (thank) kalmalıdır." },
        { en: "Why do the passengers sincerely thank the cabin crew when the plane landed?", pron: "vay duu dı PEsıncırz sinSİİRli thenk dı KEbın kruu ven dı pleyn LENdıd", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Yan cümle geçmiş zaman (landed) olduğu için soruda 'do' yerine 'did' kullanılmalıdır." },
        { en: "Why was the cabin crew sincerely thanked by the passengers when the plane landed?", pron: "vay vaz dı KEbın kruu sinSİİRli thenkt bay dı PEsıncırz ven dı pleyn LENdıd", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Kurallı bir Edilgen (Passive) sorudur (kabin ekibine yolcular tarafından neden teşekkür edildi), ancak Türkçe soru Etkendir." }
      ],
      expTR: "Teşekkür eden özne (the passengers) belli olduğu için geçmiş zaman Etken Wh- sorusu 'Why + did + özne + V1 (thank)' şeklinde kurulur.",
      expEN: "Since 'the passengers' actively thanked the crew, the past active Wh- question uses 'Why + did + subject + V1 (thank)'.",
      expUA: "Оскільки пасажири самі подякували екіпажу, минуле активне питання має форму «Why + did + підмет + V1 (thank)»."
    },
    {
      level: "B1",
      sentenceType: "PASSIVE",
      category: "Present Perfect Edilgen (Has / Have Been + V3)",
      tr: "Mahalle parkındaki yürüyüş yolları çocukların güvenliği için bu hafta yenilendi.",
      ua: "Пішохі&#769;дні дорі&#769;жки в райо&#769;нному па&#769;рку онови&#769;ли цьо&#769;го ти&#769;жня зара&#769;ди безпе&#769;ки діте&#769;й.",
      uaPron: "pişoHİDni doRİJkı v raYONnomu PARku onoVIlI TSYOho TIJnya zaRAdı bezPEkı diTEY",
      correctIndex: 0,
      options: [
        { en: "The walking paths in the neighborhood park have been renewed this week for the safety of the children.", pron: "dı VOOking pethz in dı NEYbırhud park hev biin riNUUD dis viik for dı SEYFti av dı ÇİLdrın", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "The walking paths in the neighborhood park have renewed this week for the safety of the children.", pron: "dı VOOking pethz in dı NEYbırhud park hev riNUUD dis viik for dı SEYFti av dı ÇİLdrın", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yürüyüş yolları kendi kendini yenileyemez; Present Perfect Edilgen için araya 'been' gelmelidir." },
        { en: "The walking paths in the neighborhood park has been renewed this week for the safety of the children.", pron: "dı VOOking pethz in dı NEYbırhud park hez biin riNUUD dis viik for dı SEYFti av dı ÇİLdrın", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'The walking paths' çoğul olduğu için 'has' yerine 'have' kullanılmalıdır." },
        { en: "The walking paths in the neighborhood park had been renewed this week for the safety of the children.", pron: "dı VOOking pethz in dı NEYbırhud park hed biin riNUUD dis viik for dı SEYFti av dı ÇİLdrın", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'this week' (bu hafta) içinde bulunduğumuz zaman dilimidir; 'had been' yerine 'have been' gerekir." },
        { en: "The local council has renewed the walking paths in the neighborhood park this week for children's safety.", pron: "dı LOUkıl KAUNsıl hez riNUUD dı VOOking pethz in dı NEYbırhud park dis viik for ÇİLdrınz SEYFti", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'yerel belediye' olarak eklenmiştir." }
      ],
      expTR: "Etkisi süren yakın geçmiş zaman (Present Perfect) edilgen yapısında çoğul özne ile 'have + been + V3 (renewed)' kalıbı kullanılır.",
      expEN: "In the Present Perfect Passive, plural subjects take 'have + been + V3 (renewed)'.",
      expUA: "У пасивному стані часу Present Perfect для підмета у множині вживається конструкція «have + been + V3 (renewed)»."
    },
    {
      level: "B1",
      sentenceType: "ACTIVE",
      category: "Wh- Nesne ve Duygu Sorusu (Etken - What)",
      tr: "Uzun bir yolculuktan sonra eve döndüğünde seni en çok ne mutlu eder?",
      ua: "Що ро&#769;бить тебе&#769; найщасли&#769;вішим, коли&#769; ти поверта&#769;єшся додо&#769;му пі&#769;сля до&#769;вгої подорожі?",
      uaPron: "şço RObıt teBE nayşçasLIvişım koLI tı poverTAyeşsya doDOmu PİSlya DOVhoyi POdoroji",
      correctIndex: 0,
      options: [
        { en: "What makes you happiest when you return home after a long journey?", pron: "vat meyks yuu HEpiıst ven yuu riTÖÖRN houm EFtır ı long CÖÖRni", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "What is made you happiest when you return home after a long journey?", pron: "vat iz meyd yuu HEpiıst ven yuu riTÖÖRN houm EFtır ı long CÖÖRni", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Özneyi soran bu cümlede 'What' eylemi yapan unsurdur; 'is made' edilgen kalıbı bozuktur." },
        { en: "What make you happiest when you return home after a long journey?", pron: "vat meyk yuu HEpiıst ven yuu riTÖÖRN houm EFtır ı long CÖÖRni", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Özne konumundaki 'What' tekil kabul edildiği için fiile -s takısı (makes) eklenmelidir." },
        { en: "What made you happiest when you return home after a long journey?", pron: "vat meyd yuu HEpiıst ven yuu riTÖÖRN houm EFtır ı long CÖÖRni", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Yan cümle geniş zaman (return) olduğu ve genel bir durum sorulduğu için 'made' yerine 'makes' gerekir." },
        { en: "What are you made happiest by when you return home after a long journey?", pron: "vat aar yuu meyd HEpiıst bay ven yuu riTÖÖRN houm EFtır ı long CÖÖRni", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir ancak doğal konuşma dilinde Etken (What makes you...) tercih edilir." }
      ],
      expTR: "Özneyi soran 'What' sorularında 'do/does' kullanılmaz; doğrudan tekil çekimli Etken fiil 'makes' gelir.",
      expEN: "In subject 'What' questions, omit 'do/does' and directly use the singular active verb 'makes'.",
      expUA: "У питаннях до підмета зі словом «What» допоміжне «do/does» не вживається — одразу ставиться дієслово «makes»."
    },
    {
      level: "B1",
      sentenceType: "PASSIVE",
      category: "Wh- Nasıl Sorusu (Edilgen - How + Bağlaç)",
      tr: "Tren yolculuğu sırasında küçük çocuğun kaybolan oyuncağı görevliler tarafından nasıl bulundu?",
      ua: "Як працівники&#769; знайшли&#769; загу&#769;блену і&#769;грашку мале&#769;нького хло&#769;пчика під час по&#769;їздки по&#769;тягом?",
      uaPron: "yak pratsivnıKI znayŞLI zaHUblenu İHraşku maLENkoho HLOPçıka pid ças POyizdkı POtyahom",
      correctIndex: 0,
      options: [
        { en: "How was the little boy's lost toy found by the staff during the train ride?", pron: "hau vaz dı Lİtıl boyz lost toy faund bay dı stef DURing dı treyn rayd", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "How did the little boy's lost toy found by the staff during the train ride?", pron: "hau did dı Lİtıl boyz lost toy faund bay dı stef DURing dı treyn rayd", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'did' kullanılmaz; tekil özne için 'was + V3 (found)' yapısı gereklidir." },
        { en: "How was the little boy's lost toy find by the staff during the train ride?", pron: "hau vaz dı Lİtıl boyz lost toy faynd bay dı stef DURing dı treyn rayd", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'was' yardımcı fiiliyle kurulan edilgen soruda fiilin 3. hâli (found) kullanılmalıdır." },
        { en: "How is the little boy's lost toy found by the staff during the train ride?", pron: "hau iz dı Lİtıl boyz lost toy faund bay dı stef DURing dı treyn rayd", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Olay geçmişte yaşandığı için (nasıl bulundu) 'is' yerine 'was' kullanılmalıdır." },
        { en: "How did the staff find the little boy's lost toy during the train ride?", pron: "hau did dı stef faynd dı Lİtıl boyz lost toy DURing dı treyn rayd", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru ve doğal bir Etken (Active) sorudur ancak özne 'görevliler (the staff)' olarak kurulmuştur." }
      ],
      expTR: "Kaybolan oyuncak tekil özne olarak eylemden etkilendiği için geçmiş zaman Wh- edilgen sorusu 'How + was + özne + V3 (found) + by' ile kurulur.",
      expEN: "The singular subject 'lost toy' received the action in the past, requiring 'How + was + subject + V3 (found) + by'.",
      expUA: "Іграшка в однині зазнала дії в минулому, тому минуле пасивне питання будується за схемою «How + was + підмет + V3 (found) + by»."
    },
// ==================== A1 PAKET 1 (50 SORU) ====================
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Her sabah mahalle fırınında taze ekmek pişirilir.",
      ua: "Щора&#769;нку в райо&#769;нній пека&#769;рні печу&#769;ть сві&#769;жий хліб.",
      uaPron: "şçoRANku v raYONniy peKARni peÇUT SVİjıy hlib",
      correctIndex: 0,
      options: [
        { en: "Fresh bread is baked at the neighborhood bakery every morning.", pron: "freş bred iz beykt et dı NEYbırhud BEYkıri EVri MORning", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Fresh bread bakes at the neighborhood bakery every morning.", pron: "freş bred beyks et dı NEYbırhud BEYkıri EVri MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Ekmek kendi kendini pişirmez; tekil özneyle 'is baked' edilgen yapısı gerekir." },
        { en: "Fresh bread are baked at the neighborhood bakery every morning.", pron: "freş bred aar beykt et dı NEYbırhud BEYkıri EVri MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'bread' sayılamayan tekil bir isim olduğu için 'are' yerine 'is' kullanılır." },
        { en: "Fresh bread was baked at the neighborhood bakery every morning.", pron: "freş bred vaz beykt et dı NEYbırhud BEYkıri EVri MORning", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every morning' geniş zaman alışkanlığı bildirir; 'was' yerine 'is' gerekir." },
        { en: "Our friendly baker bakes fresh bread at the bakery every morning.", pron: "aur FRENDli BEYkır beyks freş bred et dı BEYkıri EVri MORning", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) cümledir ancak özne 'fırıncımız' yapılmıştır." }
      ],
      expTR: "Sayılamayan tekil isim olan 'fresh bread' eylemden etkilendiği için geniş zamanda 'is + V3 (baked)' edilgen yapısı kullanılır.",
      expEN: "'Fresh bread' is a singular uncountable subject receiving the action, so 'is + V3 (baked)' is used.",
      expUA: "«Fresh bread» — незлічуваний підмет в однині, над яким виконується дія, тому вживається «is + V3 (baked)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Yer Sorusu (Etken - Where)",
      tr: "Hafta sonları arkadaşlarınla sabah yürüyüşünü nerede yapıyorsun?",
      ua: "Де ти ро&#769;биш ра&#769;нкову прогу&#769;лянку з дру&#769;зями на вихідни&#769;х?",
      uaPron: "de tı RObış RANkovu proHUlyanku z DRUzyamı na vıhidNIH",
      correctIndex: 0,
      options: [
        { en: "Where do you take your morning walk with your friends on weekends?", pron: "veer duu yuu teyk yoor MORning vook vid yoor frendz on VİİKendz", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Where are you take your morning walk with your friends on weekends?", pron: "veer aar yuu teyk yoor MORning vook vid yoor frendz on VİİKendz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'are' değil 'do' yardımcı fiili kullanılır." },
        { en: "Where does you take your morning walk with your friends on weekends?", pron: "veer daz yuu teyk yoor MORning vook vid yoor frendz on VİİKendz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'you' öznesi ile 'does' değil 'do' kullanılır." },
        { en: "Where did you take your morning walk with your friends on weekends?", pron: "veer did yuu teyk yoor MORning vook vid yoor frendz on VİİKendz", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel alışkanlık (yapıyorsun) sorulduğu için 'did' yerine 'do' gerekir." },
        { en: "Where is your morning walk taken with your friends on weekends?", pron: "veer iz yoor MORning vook TEYkın vid yoor frendz on VİİKendz", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Dilbilgisi doğru ancak Edilgen (Passive) yapıya dönüştürülmüştür." }
      ],
      expTR: "Yürüyüş eylemini yapan kişi özne (you) olduğu için geniş zaman Etken soruda 'Where + do + you + V1' kullanılır.",
      expEN: "Since 'you' perform the action, the present active question uses 'Where + do + you + V1'.",
      expUA: "Оскільки дію виконує підмет «you», активне питання в теперішньому часі вживає «Where + do + you + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Zaman Sorusu (Edilgen - When)",
      tr: "Bu sahil kasabasında akşam feribot biletleri ne zaman kontrol edilir?",
      ua: "Коли&#769; в цьо&#769;му прибере&#769;жному місте&#769;чку перевіря&#769;ють квитки&#769; на вечі&#769;рній поро&#769;м?",
      uaPron: "koLI v TSYOmu prıbeREJnomu misTEÇku pereviRYAyut kvıtKI na veÇİRniy poROM",
      correctIndex: 0,
      options: [
        { en: "When are evening ferry tickets checked in this coastal town?", pron: "ven aar İİVning FEri Tİkıts çekt in dis KOUstıl taun", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "When do evening ferry tickets checked in this coastal town?", pron: "ven duu İİVning FEri Tİkıts çekt in dis KOUstıl taun", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "When are evening ferry tickets check in this coastal town?", pron: "ven aar İİVning FEri Tİkıts çek in dis KOUstıl taun", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (checked) gelmelidir." },
        { en: "When were evening ferry tickets checked in this coastal town?", pron: "ven vöör İİVning FEri Tİkıts çekt in dis KOUstıl taun", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel düzen (kontrol edilir) sorulduğu için 'were' yerine 'are' gerekir." },
        { en: "When do crew members check evening ferry tickets in this town?", pron: "ven duu kruu MEMbırz çek İİVning FEri Tİkıts in dis taun", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) sorudur ancak özne 'mürettebat' olarak eklenmiştir." }
      ],
      expTR: "Çoğul özne (evening ferry tickets) kontrol edildiği için 'When + are + özne + V3 (checked)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'evening ferry tickets' receives the action, so 'When + are + subject + V3' is used.",
      expUA: "Підмет у множині «evening ferry tickets» зазнає дії, тому вживається «When + are + підмет + V3»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Günlük Yardımlaşma (Etken)",
      tr: "Otobüs şoförü yaşlı yolculara her zaman nazikçe yardım eder.",
      ua: "Воді&#769;й авто&#769;буса за&#769;вжди ві&#769;чливо допомага&#769;є лі&#769;тнім пасажи&#769;рам.",
      uaPron: "voDİY avTObusa ZAVjdı VİÇlıvo dopomaHAye LİTnim pasaJIram",
      correctIndex: 0,
      options: [
        { en: "The bus driver always helps elderly passengers politely.", pron: "dı bas DRAYvır OOLveyz helps ELdırli PEsıncırz pıLAYTli", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "The bus driver is always helped elderly passengers politely.", pron: "dı bas DRAYvır iz OOLveyz helpt ELdırli PEsıncırz pıLAYTli", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Şoför yardım eden (etken) kişidir; 'is helped' anlamı bozar." },
        { en: "The bus driver always help elderly passengers politely.", pron: "dı bas DRAYvır OOLveyz help ELdırli PEsıncırz pıLAYTli", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Tekil özne (driver) için geniş zamanda fiile -s takısı (helps) eklenir." },
        { en: "The bus driver always helped elderly passengers politely.", pron: "dı bas DRAYvır OOLveyz helpt ELdırli PEsıncırz pıLAYTli", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Her zamanki tutum anlatıldığı için geçmiş zaman 'helped' yerine 'helps' kullanılır." },
        { en: "Elderly passengers are always helped politely by the bus driver.", pron: "ELdırli PEsıncırz aar OOLveyz helpt pıLAYTli bay dı bas DRAYvır", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Kurallı bir Edilgen (Passive) cümledir ancak özne 'yaşlı yolcular' yapılmıştır." }
      ],
      expTR: "Yardım eden özne (the bus driver) tekil olduğu için geniş zamanda doğrudan Etken fiil 'helps' kullanılır.",
      expEN: "Because the singular subject 'the bus driver' performs the action, use the active verb 'helps'.",
      expUA: "Оскільки дію виконує підмет в однині «the bus driver», вживається активне дієслово «helps»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Nesne Sorusu (Edilgen - What)",
      tr: "Sabah uçuşunda yolculara kahvaltıda ne ikram edilir?",
      ua: "Що подаю&#769;ть пасажи&#769;рам на сніда&#769;нок під час ра&#769;нкового ре&#769;йсу?",
      uaPron: "şço podaYUT pasaJIram na sniDAnok pid ças RANkovoho REYsu",
      correctIndex: 0,
      options: [
        { en: "What is served to passengers for breakfast on the morning flight?", pron: "vat iz söörvd tuu PEsıncırz for BREKfıst on dı MORning flayt", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "What does served to passengers for breakfast on the morning flight?", pron: "vat daz söörvd tuu PEsıncırz for BREKfıst on dı MORning flayt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'does' değil 'is' yardımcı fiili kullanılır." },
        { en: "What is serve to passengers for breakfast on the morning flight?", pron: "vat iz söörv tuu PEsıncırz for BREKfıst on dı MORning flayt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'is' sonrasında fiilin 3. hâli (served) gelmelidir." },
        { en: "What was served to passengers for breakfast on the morning flight?", pron: "vat vaz söörvd tuu PEsıncırz for BREKfıst on dı MORning flayt", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (ikram edilir) sorulduğu için 'was' yerine 'is' gerekir." },
        { en: "What do flight attendants serve to passengers on the morning flight?", pron: "vat duu flayt ıTENdınts söörv tuu PEsıncırz on dı MORning flayt", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) sorudur ancak özne 'kabin görevlileri' olarak eklenmiştir." }
      ],
      expTR: "Özneyi soran edilgen 'What' sorularında 'What + is + V3 (served)' kalıbı kullanılır.",
      expEN: "In passive 'What' questions, use the singular passive structure 'What + is + V3 (served)'.",
      expUA: "У пасивних питаннях зі словом «What» використовується конструкція «What + is + V3 (served)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Kişi Sorusu (Etken - Who)",
      tr: "Tren garında yaşlı turistlere doğru peronu kim gösteriyor?",
      ua: "Хто пока&#769;зує лі&#769;тнім тури&#769;стам пра&#769;вильну платфо&#769;рму на залізни&#769;чному вокза&#769;лі?",
      uaPron: "hto poKAzuYe LİTnim tuRIStam PRAvılnu platFORmu na zalizNIÇnomu vokZAli",
      correctIndex: 0,
      options: [
        { en: "Who shows elderly tourists the right platform at the train station?", pron: "huu şouz ELdırli TURısts dı rayt PLETform et dı treyn STEYşın", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Who is show elderly tourists the right platform at the train station?", pron: "huu iz şou ELdırli TURısts dı rayt PLETform et dı treyn STEYşın", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Etken geniş zaman sorusunda 'is' yardımcı fiili kullanılmaz." },
        { en: "Who show elderly tourists the right platform at the train station?", pron: "huu şou ELdırli TURısts dı rayt PLETform et dı treyn STEYşın", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Who' tekil kabul edildiği için fiile -s takısı (shows) eklenir." },
        { en: "Who showed elderly tourists the right platform at the train station?", pron: "huu şoud ELdırli TURısts dı rayt PLETform et dı treyn STEYşın", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (gösteriyor) sorulduğu için geçmiş zaman 'showed' kullanılmaz." },
        { en: "Who are elderly tourists shown the right platform by at the station?", pron: "huu aar ELdırli TURısts şoun dı rayt PLETform bay et dı STEYşın", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) sorudur; Türkçe soru ise Etken yapıdadır." }
      ],
      expTR: "Özneyi soran 'Who' sorularında 'do/does' kullanılmaz; doğrudan tekil Etken fiil 'shows' gelir.",
      expEN: "Subject 'Who' questions omit 'do/does' and directly take the singular active verb 'shows'.",
      expUA: "У питаннях до підмета зі словом «Who» допоміжне «do/does» не вживається — ставиться дієслово «shows»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Spor ve Topluluk (Edilgen)",
      tr: "Her pazar sabahı mahalle parkında ücretsiz yoga dersleri düzenlenir.",
      ua: "Щоро&#769;ку в неді&#769;лю вра&#769;нці в райо&#769;нному па&#769;рку прово&#769;дять безкошто&#769;вні заня&#769;ття з йо&#769;ги.",
      uaPron: "şçoROku v neDİlyu VRANtsi v raYONnomu PARku proVOdyat bezkoşTOVni zaNYAttya z YOhı",
      correctIndex: 0,
      options: [
        { en: "Free yoga classes are held in the neighborhood park every Sunday morning.", pron: "frii YOUgı KLEsız aar held in dı NEYbırhud park EVri SANdey MORning", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Free yoga classes hold in the neighborhood park every Sunday morning.", pron: "frii YOUgı KLEsız hould in dı NEYbırhud park EVri SANdey MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Dersler kendi kendini düzenlemez; çoğul özneyle 'are held' edilgen yapısı gerekir." },
        { en: "Free yoga classes is held in the neighborhood park every Sunday morning.", pron: "frii YOUgı KLEsız iz held in dı NEYbırhud park EVri SANdey MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'classes' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "Free yoga classes were held in the neighborhood park every Sunday morning.", pron: "frii YOUgı KLEsız vöör held in dı NEYbırhud park EVri SANdey MORning", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every Sunday' düzenli alışkanlık bildirir; 'were' yerine 'are' kullanılır." },
        { en: "Local trainers hold free yoga classes in the park every Sunday morning.", pron: "LOUkıl TREYnırz hould frii YOUgı KLEsız in dı park EVri SANdey MORning", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'yerel eğitmenler' yapılmıştır." }
      ],
      expTR: "Çoğul özne (free yoga classes) düzenlenme eyleminden etkilendiği için 'are + V3 (held)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'free yoga classes' receives the action, requiring 'are + V3 (held)'.",
      expUA: "Підмет у множині «free yoga classes» зазнає дії, тому вживається «are + V3 (held)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Yöntem Sorusu (Etken - How)",
      tr: "Arkadaşların havaalanından şehir merkezine taksiyle mi yoksa trenle mi gidiyor?",
      ua: "Як твої&#769; дру&#769;зі добира&#769;ються з аеропо&#769;рту до це&#769;нтру мі&#769;ста: на таксі&#769; чи по&#769;тягом?",
      uaPron: "yak tvoYİ DRUzi dobıRAyutsya z aeroPORTu do TSENtru MİSta na takSİ çı POtyahom",
      correctIndex: 0,
      options: [
        { en: "How do your friends travel from the airport to the city center?", pron: "hau duu yoor frendz TREvıl fram dı EİRport tuu dı Sİti SENtır", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "How are your friends travel from the airport to the city center?", pron: "hau aar yoor frendz TREvıl fram dı EİRport tuu dı Sİti SENtır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'are' değil 'do' yardımcı fiili kullanılır." },
        { en: "How does your friends travel from the airport to the city center?", pron: "hau daz yoor frendz TREvıl fram dı EİRport tuu dı Sİti SENtır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'your friends' çoğul özne olduğu için 'does' yerine 'do' gerekir." },
        { en: "How did your friends travel from the airport to the city center?", pron: "hau did yoor frendz TREvıl fram dı EİRport tuu dı Sİti SENtır", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman sorulduğu için geçmiş zaman 'did' yerine 'do' kullanılır." },
        { en: "How is the city center reached by your friends from the airport?", pron: "hau iz dı Sİti SENtır riiçt bay yoor frendz fram dı EİRport", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Seyahat eden özne (your friends) çoğul olduğu için geniş zaman Etken soruda 'How + do + özne + V1' kullanılır.",
      expEN: "Since the plural subject 'your friends' performs the action, use 'How + do + subject + V1'.",
      expUA: "Оскільки дію виконує підмет у множині «your friends», вживається «How + do + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Seçim Sorusu (Edilgen - Which)",
      tr: "Yolcuların rahatlığı için uzun otobüs yolculuklarında hangi filmler gösterilir?",
      ua: "Які&#769; фі&#769;льми пока&#769;зують під час до&#769;вгих авто&#769;бусних по&#769;їздок для ко&#769;мфорту пасажи&#769;рів?",
      uaPron: "yaKİ FİLmi poKAzuYut pid ças DOVhıh avTObusnıh POyizdok dlya komFORtu pasaJİriv",
      correctIndex: 0,
      options: [
        { en: "Which movies are shown on long bus trips for the comfort of passengers?", pron: "viç MUUviiz aar şoun on long bas trips for dı KAMfırt av PEsıncırz", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Which movies do shown on long bus trips for the comfort of passengers?", pron: "viç MUUviiz duu şoun on long bas trips for dı KAMfırt av PEsıncırz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen sorularda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "Which movies are show on long bus trips for the comfort of passengers?", pron: "viç MUUviiz aar şou on long bas trips for dı KAMfırt av PEsıncırz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (shown) gelmelidir." },
        { en: "Which movies were shown on long bus trips for the comfort of passengers?", pron: "viç MUUviiz vöör şoun on long bas trips for dı KAMfırt av PEsıncırz", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (gösterilir) sorulduğu için 'were' yerine 'are' gerekir." },
        { en: "Which movies do bus companies show on long trips for passengers?", pron: "viç MUUviiz duu bas KAMpıniiz şou on long trips for PEsıncırz", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'otobüs şirketleri' eklenmiştir." }
      ],
      expTR: "Çoğul özne (which movies) gösterilen taraftır; geniş zaman edilgen soruda 'Which + çoğul isim + are + V3 (shown)' kullanılır.",
      expEN: "The plural subject 'which movies' receives the action, requiring 'Which + plural noun + are + V3 (shown)'.",
      expUA: "Підмет у множині «which movies» зазнає дії, тому вживається «Which + іменник + are + V3 (shown)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Ev Ortamı ve Dostluk (Etken)",
      tr: "Annem misafirlerimiz gelmeden önce her zaman sıcak bir çorba pişirir.",
      ua: "Моя&#769; ма&#769;ма за&#769;вжди ва&#769;рить те&#769;плий суп пе&#769;ред прихо&#769;дом на&#769;ших госте&#769;й.",
      uaPron: "moYA MAma ZAVjdı VArıt TEPlıy sup PEred prıHOdom NAşıh hosTEY",
      correctIndex: 0,
      options: [
        { en: "My mother always cooks warm soup before our guests arrive.", pron: "may MADır OOLveyz kuks vorm suup biFOR aur gests ıRAYV", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "My mother is always cooked warm soup before our guests arrive.", pron: "may MADır iz OOLveyz kukt vorm suup biFOR aur gests ıRAYV", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Annem pişiren (etken) kişidir; 'is cooked' edilgen kalıbı yanlıştır." },
        { en: "My mother always cook warm soup before our guests arrive.", pron: "may MADır OOLveyz kuk vorm suup biFOR aur gests ıRAYV", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Tekil özne (my mother) için fiile -s takısı (cooks) eklenir." },
        { en: "My mother always cooked warm soup before our guests arrive.", pron: "may MADır OOLveyz kukt vorm suup biFOR aur gests ıRAYV", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman alışkanlığı anlatıldığı için 'cooked' yerine 'cooks' kullanılır." },
        { en: "Warm soup is always cooked by my mother before our guests arrive.", pron: "vorm suup iz OOLveyz kukt bay may MADır biFOR aur gests ıRAYV", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Doğru bir Edilgen (Passive) cümledir ancak özne 'sıcak çorba' yapılmıştır." }
      ],
      expTR: "Pişirme işini yapan tekil özne (my mother) cümlenin başında olduğu için geniş zaman Etken fiil 'cooks' kullanılır.",
      expEN: "Since the singular subject 'my mother' performs the action, use the active verb 'cooks'.",
      expUA: "Оскільки дію виконує підмет в однині «my mother», вживається активне дієслово «cooks»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Yer Sorusu (Edilgen - Where)",
      tr: "Büyük şehirlerde kayıp çantalar tren garında nereye teslim edilir?",
      ua: "Куди&#769; здаю&#769;ть загу&#769;блені су&#769;мки на залізни&#769;чному вокза&#769;лі у вели&#769;ких міста&#769;х?",
      uaPron: "kuDI zdaYUT zaHUbleni SUMkı na zalizNIÇnomu vokZAli u veLIkıh misTAH",
      correctIndex: 0,
      options: [
        { en: "Where are lost bags handed in at the train station in big cities?", pron: "veer aar lost begz HENdıd in et dı treyn STEYşın in big Sİtiiz", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Where do lost bags handed in at the train station in big cities?", pron: "veer duu lost begz HENdıd in et dı treyn STEYşın in big Sİtiiz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "Where are lost bags hand in at the train station in big cities?", pron: "veer aar lost begz hend in et dı treyn STEYşın in big Sİtiiz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (handed in) gelmelidir." },
        { en: "Where were lost bags handed in at the train station in big cities?", pron: "veer vöör lost begz HENdıd in et dı treyn STEYşın in big Sİtiiz", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel kural sorulduğu için 'were' yerine 'are' kullanılır." },
        { en: "Where do honest travelers hand in lost bags at the train station?", pron: "veer duu Anıst TREvılırz hend in lost begz et dı treyn STEYşın", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'dürüst yolcular' eklenmiştir." }
      ],
      expTR: "Çoğul özne (lost bags) teslim edildiği için 'Where + are + özne + V3 (handed in)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'lost bags' is handed in by people, requiring 'Where + are + subject + V3'.",
      expUA: "Підмет у множині «lost bags» здається людьми, тому вживається «Where + are + підмет + V3»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Sebep Sorusu (Etken - Why)",
      tr: "Komşularımız her hafta sonu neden sahildeki çöpleri topluyor?",
      ua: "Чому&#769; на&#769;ші сусі&#769;ди щовихідни&#769;х збира&#769;ють сміття&#769; на бе&#769;резі?",
      uaPron: "çoMU NAşi suSİdı şçovıhidNIH zbıRAyut smitTYA na BErezi",
      correctIndex: 0,
      options: [
        { en: "Why do our neighbors collect trash on the beach every weekend?", pron: "vay duu aur NEYbırz kıLEKT treş on dı biiç EVri VİİKend", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Why are our neighbors collect trash on the beach every weekend?", pron: "vay aar aur NEYbırz kıLEKT treş on dı biiç EVri VİİKend", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'are' değil 'do' yardımcı fiili kullanılır." },
        { en: "Why does our neighbors collect trash on the beach every weekend?", pron: "vay daz aur NEYbırz kıLEKT treş on dı biiç EVri VİİKend", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'our neighbors' çoğul özne olduğu için 'does' yerine 'do' gerekir." },
        { en: "Why did our neighbors collect trash on the beach every weekend?", pron: "vay did aur NEYbırz kıLEKT treş on dı biiç EVri VİİKend", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every weekend' geniş zaman bildirir; 'did' yerine 'do' kullanılır." },
        { en: "Why is trash collected on the beach by our neighbors every weekend?", pron: "vay iz treş kıLEKtıd on dı biiç bay aur NEYbırz EVri VİİKend", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Doğru bir Edilgen (Passive) sorudur; Türkçe soru ise Etkendir." }
      ],
      expTR: "Toplama işini yapan çoğul özne (our neighbors) olduğu için geniş zaman Etken soruda 'Why + do + özne + V1' kullanılır.",
      expEN: "Since the plural subject 'our neighbors' performs the action, use 'Why + do + subject + V1'.",
      expUA: "Оскільки дію виконує підмет у множині «our neighbors», вживається «Why + do + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Ulaşım ve Güvenlik (Edilgen)",
      tr: "Her seferden önce şehirlerarası otobüslerin koltukları özenle temizlenir.",
      ua: "Пе&#769;ред ко&#769;жним ре&#769;йсом сиді&#769;ння міжміськи&#769;х авто&#769;бусів рете&#769;льно прибира&#769;ють.",
      uaPron: "PEred KOJnım REYsom sıDİNnya mijmisKIH avTObusiv reTELno prıbıRAyut",
      correctIndex: 0,
      options: [
        { en: "The seats of intercity buses are cleaned carefully before every trip.", pron: "dı siits av INtırsiti BAsız aar kliind KEİRfuli biFOR EVri trip", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "The seats of intercity buses clean carefully before every trip.", pron: "dı siits av INtırsiti BAsız kliin KEİRfuli biFOR EVri trip", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Koltuklar kendi kendini temizlemez; çoğul özneyle 'are cleaned' edilgen yapısı gerekir." },
        { en: "The seats of intercity buses is cleaned carefully before every trip.", pron: "dı siits av INtırsiti BAsız iz kliind KEİRfuli biFOR EVri trip", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'The seats' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "The seats of intercity buses were cleaned carefully before every trip.", pron: "dı siits av INtırsiti BAsız vöör kliind KEİRfuli biFOR EVri trip", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Her zamanki uygulama anlatıldığı için 'were' yerine 'are' kullanılır." },
        { en: "Cleaners clean the seats of intercity buses carefully before every trip.", pron: "KLİİnırz kliin dı siits av INtırsiti BAsız KEİRfuli biFOR EVri trip", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) cümledir ancak özne 'temizlik görevlileri' yapılmıştır." }
      ],
      expTR: "Çoğul özne (the seats) temizlenme eyleminden etkilendiği için 'are + V3 (cleaned)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'the seats' receives the action, requiring 'are + V3 (cleaned)'.",
      expUA: "Підмет у множині «the seats» зазнає дії, тому вживається «are + V3 (cleaned)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Nesne Sorusu (Etken - What)",
      tr: "Kardeşin okuldan eve döndüğünde akşamüstü atıştırmalığı olarak ne yer?",
      ua: "Що їсть твій брат на полу&#769;денок, коли&#769; поверта&#769;ється зі шко&#769;ли додо&#769;му?",
      uaPron: "şço yist tviy brat na poLUdenok koLI poverTAyetsya zi ŞKOlI doDOmu",
      correctIndex: 0,
      options: [
        { en: "What does your brother eat as an afternoon snack when he comes home from school?", pron: "vat daz yoor BRADır iit ez en EFtırnuun snek ven hii kamz houm fram skuul", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "What is your brother eat as an afternoon snack when he comes home from school?", pron: "vat iz yoor BRADır iit ez en EFtırnuun snek ven hii kamz houm fram skuul", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'is' değil 'does' yardımcı fiili kullanılır." },
        { en: "What do your brother eat as an afternoon snack when he comes home from school?", pron: "vat duu yoor BRADır iit ez en EFtırnuun snek ven hii kamz houm fram skuul", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'your brother' tekil özne olduğu için 'do' yerine 'does' gerekir." },
        { en: "What did your brother eat as an afternoon snack when he comes home from school?", pron: "vat did yoor BRADır iit ez en EFtırnuun snek ven hii kamz houm fram skuul", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Yan cümle geniş zaman (comes) olduğu için soruda 'did' yerine 'does' kullanılır." },
        { en: "What is eaten by your brother as an afternoon snack after school?", pron: "vat iz İİtın bay yoor BRADır ez en EFtırnuun snek EFtır skuul", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Yeme eylemini yapan tekil özne (your brother) olduğu için geniş zaman Etken soruda 'What + does + özne + V1' kullanılır.",
      expEN: "Since the singular subject 'your brother' performs the action, use 'What + does + subject + V1'.",
      expUA: "Оскільки дію виконує підмет в однині «your brother», вживається «What + does + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Yöntem Sorusu (Edilgen - How)",
      tr: "Havaalanında yaşlı yolcular uçağa tekerlekli sandalye ile nasıl götürülür?",
      ua: "Як лі&#769;тніх пасажи&#769;рів доставля&#769;ють до літака&#769; на інвалі&#769;дному візку&#769; в аеропорту&#769;?",
      uaPron: "yak LİTnih pasaJİriv dostavLYAyut do litaKA na invaLİDnomu vizKU v aeroporTU",
      correctIndex: 0,
      options: [
        { en: "How are elderly passengers taken to the plane by wheelchair at the airport?", pron: "hau aar ELdırli PEsıncırz TEYkın tuu dı pleyn bay VİİLçeir et dı EİRport", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "How do elderly passengers taken to the plane by wheelchair at the airport?", pron: "hau duu ELdırli PEsıncırz TEYkın tuu dı pleyn bay VİİLçeir et dı EİRport", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "How are elderly passengers take to the plane by wheelchair at the airport?", pron: "hau aar ELdırli PEsıncırz teyk tuu dı pleyn bay VİİLçeir et dı EİRport", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (taken) gelmelidir." },
        { en: "How were elderly passengers taken to the plane by wheelchair at the airport?", pron: "hau vöör ELdırli PEsıncırz TEYkın tuu dı pleyn bay VİİLçeir et dı EİRport", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman uygulaması (nasıl götürülür) sorulduğu için 'were' yerine 'are' gerekir." },
        { en: "How do airport helpers take elderly passengers to the plane by wheelchair?", pron: "hau duu EİRport HELpırz teyk ELdırli PEsıncırz tuu dı pleyn bay VİİLçeir", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'havaalanı yardımcıları' eklenmiştir." }
      ],
      expTR: "Çoğul özne (elderly passengers) görevlilerce götürüldüğü için 'How + are + özne + V3 (taken)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'elderly passengers' receives assistance, requiring 'How + are + subject + V3 (taken)'.",
      expUA: "Підмет у множині «elderly passengers» отримує допомогу, тому вживається «How + are + підмет + V3 (taken)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Spor ve Sağlıklı Yaşam (Etken)",
      tr: "Babam ve ben her cumartesi sabahı nehir kenarında bir saat koşarız.",
      ua: "Ми з та&#769;том щосубо&#769;ти вра&#769;нці бі&#769;гаємо годи&#769;ну вздовж рі&#769;чки.",
      uaPron: "mı z TAtom şçosuBOtı VRANtsi Bİhayemo hoDInu vzdovj RİÇkı",
      correctIndex: 0,
      options: [
        { en: "My father and I run along the river for an hour every Saturday morning.", pron: "may FADır end ay ran ıLONG dı Rİvır for en AUR EVri SEtırdey MORning", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "My father and I are run along the river for an hour every Saturday morning.", pron: "may FADır end ay aar ran ıLONG dı Rİvır for en AUR EVri SEtırdey MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken cümlede 'are' yardımcı fiili kullanılmaz." },
        { en: "My father and I runs along the river for an hour every Saturday morning.", pron: "may FADır end ay ranz ıLONG dı Rİvır for en AUR EVri SEtırdey MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'My father and I' çoğul özne (biz) olduğu için fiile -s takısı eklenmez." },
        { en: "My father and I ran along the river for an hour every Saturday morning.", pron: "may FADır end ay ren ıLONG dı Rİvır for en AUR EVri SEtırdey MORning", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every Saturday' geniş zaman alışkanlığı bildirir; 'ran' yerine 'run' kullanılır." },
        { en: "A one-hour run along the river is done by my father and me every Saturday.", pron: "ı van AUR ran ıLONG dı Rİvır iz dan bay may FADır end mii EVri SEtırdey", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya dönüştürülmüştür; Türkçe cümle Etkendir." }
      ],
      expTR: "Koşma eylemini yapan çoğul özne (My father and I) olduğu için geniş zamanda yalın Etken fiil 'run' kullanılır.",
      expEN: "Since the plural subject 'My father and I' performs the action, use the base active verb 'run'.",
      expUA: "Оскільки дію виконує підмет у множині «My father and I», вживається активне дієслово «run»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Kış aylarında dağ köyündeki okullara sıcak öğle yemeği gönderilir.",
      ua: "Узи&#769;мку до шкіл у гірсько&#769;му селі&#769; приво&#769;зять гаря&#769;чі обі&#769;ди.",
      uaPron: "uZIMku do şkil u hirsKOmu seLİ prıVOzyat haRYAçi oBİdı",
      correctIndex: 0,
      options: [
        { en: "Hot lunches are sent to schools in the mountain village during winter.", pron: "hat LANçız aar sent tuu skuulz in dı MAUNtın Vİlıc DURing VİNtır", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Hot lunches send to schools in the mountain village during winter.", pron: "hat LANçız send tuu skuulz in dı MAUNtın Vİlıc DURing VİNtır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yemekler kendi kendini göndermez; çoğul özneyle 'are sent' edilgen yapısı gerekir." },
        { en: "Hot lunches is sent to schools in the mountain village during winter.", pron: "hat LANçız iz sent tuu skuulz in dı MAUNtın Vİlıc DURing VİNtır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Hot lunches' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "Hot lunches were sent to schools in the mountain village during winter.", pron: "hat LANçız vöör sent tuu skuulz in dı MAUNtın Vİlıc DURing VİNtır", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Her kış yapılan genel uygulama anlatıldığı için 'were' yerine 'are' kullanılır." },
        { en: "Local volunteers send hot lunches to mountain village schools in winter.", pron: "LOUkıl valınTİRZ send hat LANçız tuu MAUNtın Vİlıc skuulz in VİNtır", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) cümledir ancak özne 'yerel gönüllüler' yapılmıştır." }
      ],
      expTR: "Çoğul özne (hot lunches) gönderilme eyleminden etkilendiği için 'are + V3 (sent)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'hot lunches' receives the action, requiring 'are + V3 (sent)'.",
      expUA: "Підмет у множині «hot lunches» зазнає дії, тому вживається «are + V3 (sent)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Zaman Sorusu (Etken - When)",
      tr: "Sabah ilk feribot limandan adaya doğru ne zaman kalkıyor?",
      ua: "Коли&#769; пе&#769;рший ра&#769;нковий поро&#769;м відправля&#769;ється з по&#769;рту до о&#769;строва?",
      uaPron: "koLI PERşıy RANkovıy poROM vidpravLYAyetsya z PORtu do OStrova",
      correctIndex: 0,
      options: [
        { en: "When does the first morning ferry leave the port for the island?", pron: "ven daz dı föörst MORning FEri liiv dı port for dı AYlınd", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "When is the first morning ferry leave the port for the island?", pron: "ven iz dı föörst MORning FEri liiv dı port for dı AYlınd", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'is' değil 'does' yardımcı fiili kullanılır." },
        { en: "When do the first morning ferry leave the port for the island?", pron: "ven duu dı föörst MORning FEri liiv dı port for dı AYlınd", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'the first morning ferry' tekil özne olduğu için 'do' yerine 'does' gerekir." },
        { en: "When did the first morning ferry leave the port for the island?", pron: "ven did dı föörst MORning FEri liiv dı port for dı AYlınd", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Tarife saati (geniş zaman) sorulduğu için 'did' yerine 'does' kullanılır." },
        { en: "When is the port left by the first morning ferry for the island?", pron: "ven iz dı port left bay dı föörst MORning FEri for dı AYlınd", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; doğal soruda Etken kullanılır." }
      ],
      expTR: "Tekil özne (the first morning ferry) kalkış eylemini yaptığı için geniş zaman Etken soruda 'When + does + özne + V1' kullanılır.",
      expEN: "Since the singular subject 'the first morning ferry' performs the action, use 'When + does + subject + V1'.",
      expUA: "Оскільки дію виконує підмет в однині «the first morning ferry», вживається «When + does + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Kişi Sorusu (Edilgen - Who ... by)",
      tr: "Okul otobüsündeki küçük çocuklar güvenli geçiş için kimin tarafından karşılanır?",
      ua: "Ким зустріча&#769;ють мале&#769;ньких діте&#769;й зі шкільно&#769;го авто&#769;буса для безпе&#769;чного перехо&#769;ду?",
      uaPron: "kım zustriÇAyut maLENkıh diTEY zi şkilNOho avTObusa dlya bezPEÇnoho pereHOdu",
      correctIndex: 0,
      options: [
        { en: "Who are the young children on the school bus met by for a safe crossing?", pron: "huu aar dı yang ÇİLdrın on dı skuul bas met bay for ı seyf KROsing", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Who do the young children on the school bus met by for a safe crossing?", pron: "huu duu dı yang ÇİLdrın on dı skuul bas met bay for ı seyf KROsing", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "Who are the young children on the school bus meet by for a safe crossing?", pron: "huu aar dı yang ÇİLdrın on dı skuul bas miit bay for ı seyf KROsing", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (met) gelmelidir." },
        { en: "Who were the young children on the school bus met by for a safe crossing?", pron: "huu vöör dı yang ÇİLdrın on dı skuul bas met bay for ı seyf KROsing", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel düzen (karşılanır) sorulduğu için 'were' yerine 'are' gerekir." },
        { en: "Who meets the young children from the school bus for a safe crossing?", pron: "huu miits dı yang ÇİLdrın fram dı skuul bas for ı seyf KROsing", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) sorudur (kim karşılar); Türkçe soru ise Edilgendir." }
      ],
      expTR: "'Kimin tarafından' anlamındaki geniş zaman edilgen soru çoğul özneyle 'Who + are + özne + V3 (met) + by' şeklinde kurulur.",
      expEN: "To ask 'by whom' in the present passive with a plural subject, use 'Who + are + subject + V3 (met) + by'.",
      expUA: "Щоб запитати «ким» у теперішньому пасивному стані з множиною, вживається «Who + are + підмет + V3 (met) + by»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Taksi ve Günlük İletişim (Etken)",
      tr: "Nazik taksi şoförü yolculara her zaman şehirdeki güzel parkları anlatır.",
      ua: "Ві&#769;чливий воді&#769;й таксі&#769; за&#769;вжди розповіда&#769;є пасажи&#769;рам про га&#769;рні па&#769;рки мі&#769;ста.",
      uaPron: "VİÇlıvıy voDİY takSİ ZAVjdı rozpoviDAye pasaJIram pro HARni PARkı MİSta",
      correctIndex: 0,
      options: [
        { en: "The polite taxi driver always tells passengers about the lovely parks in the city.", pron: "dı pıLAYT TEKsi DRAYvır OOLveyz telz PEsıncırz ıBAUT dı LAVli parks in dı Sİti", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "The polite taxi driver is always told passengers about the lovely parks in the city.", pron: "dı pıLAYT TEKsi DRAYvır iz OOLveyz tould PEsıncırz ıBAUT dı LAVli parks in dı Sİti", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Şoför anlatan (etken) kişidir; 'is told' edilgen kalıbı anlamı bozar." },
        { en: "The polite taxi driver always tell passengers about the lovely parks in the city.", pron: "dı pıLAYT TEKsi DRAYvır OOLveyz tel PEsıncırz ıBAUT dı LAVli parks in dı Sİti", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Tekil özne (driver) için fiile -s takısı (tells) eklenir." },
        { en: "The polite taxi driver always told passengers about the lovely parks in the city.", pron: "dı pıLAYT TEKsi DRAYvır OOLveyz tould PEsıncırz ıBAUT dı LAVli parks in dı Sİti", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'always' geniş zaman alışkanlığı bildirir; 'told' yerine 'tells' kullanılır." },
        { en: "Passengers are always told about the lovely city parks by the polite taxi driver.", pron: "PEsıncırz aar OOLveyz tould ıBAUT dı LAVli Sİti parks bay dı pıLAYT TEKsi DRAYvır", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Doğru bir Edilgen (Passive) cümledir ancak özne 'yolcular' yapılmıştır." }
      ],
      expTR: "Anlatma eylemini yapan tekil özne (the polite taxi driver) olduğu için geniş zamanda Etken fiil 'tells' kullanılır.",
      expEN: "Since the singular subject 'the polite taxi driver' performs the action, use the active verb 'tells'.",
      expUA: "Оскільки дію виконує підмет в однині «the polite taxi driver», вживається активне дієслово «tells»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Uçak kalkmadan önce yolculara güvenlik kuralları açıkça anlatılır.",
      ua: "Пе&#769;ред зльо&#769;том літака&#769; пасажи&#769;рам чі&#769;тко поясню&#769;ють пра&#769;вила безпе&#769;ки.",
      uaPron: "PEred ZLYOtom litaKA pasaJIram ÇİTko poYASnyuyut PRAvıla bezPEkı",
      correctIndex: 0,
      options: [
        { en: "Safety rules are explained clearly to passengers before the plane takes off.", pron: "SEYFti ruulz aar ikSPLAYND KLİİRli tuu PEsıncırz biFOR dı pleyn teyks of", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Safety rules explain clearly to passengers before the plane takes off.", pron: "SEYFti ruulz ikSPLAYN KLİİRli tuu PEsıncırz biFOR dı pleyn teyks of", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Kurallar kendi kendini anlatmaz; çoğul özneyle 'are explained' edilgen yapısı gerekir." },
        { en: "Safety rules is explained clearly to passengers before the plane takes off.", pron: "SEYFti ruulz iz ikSPLAYND KLİİRli tuu PEsıncırz biFOR dı pleyn teyks of", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Safety rules' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "Safety rules were explained clearly to passengers before the plane takes off.", pron: "SEYFti ruulz vöör ikSPLAYND KLİİRli tuu PEsıncırz biFOR dı pleyn teyks of", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel uçuş kuralı anlatıldığı için 'were' yerine 'are' kullanılır." },
        { en: "Cabin crew members explain safety rules clearly before the plane takes off.", pron: "KEbın kruu MEMbırz ikSPLAYN SEYFti ruulz KLİİRli biFOR dı pleyn teyks of", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) cümledir ancak özne 'kabin ekibi' yapılmıştır." }
      ],
      expTR: "Çoğul özne (safety rules) anlatılma eyleminden etkilendiği için 'are + V3 (explained)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'safety rules' receives the action, requiring 'are + V3 (explained)'.",
      expUA: "Підмет у множині «safety rules» зазнає дії, тому вживається «are + V3 (explained)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Seçim Sorusu (Etken - Which)",
      tr: "Komşun sabahları işe giderken hangi tren istasyonunu kullanıyor?",
      ua: "Яко&#769;ю залізни&#769;чною ста&#769;нцією кори&#769;стується твій сусі&#769;д, коли&#769; ї&#769;де на робо&#769;ту вра&#769;нці?",
      uaPron: "yaKOyu zalizNIÇnoyu STANtsiyeyu koRIStuyetsya tviy suSİD koLI Yİde na roBOtu VRANtsi",
      correctIndex: 0,
      options: [
        { en: "Which train station does your neighbor use when he goes to work in the morning?", pron: "viç treyn STEYşın daz yoor NEYbır yuuz ven hii gouz tuu vörk in dı MORning", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Which train station is your neighbor use when he goes to work in the morning?", pron: "viç treyn STEYşın iz yoor NEYbır yuuz ven hii gouz tuu vörk in dı MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'is' değil 'does' yardımcı fiili kullanılır." },
        { en: "Which train station do your neighbor use when he goes to work in the morning?", pron: "viç treyn STEYşın duu yoor NEYbır yuuz ven hii gouz tuu vörk in dı MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'your neighbor' tekil özne olduğu için 'do' yerine 'does' gerekir." },
        { en: "Which train station did your neighbor use when he goes to work in the morning?", pron: "viç treyn STEYşın did yoor NEYbır yuuz ven hii gouz tuu vörk in dı MORning", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Yan cümle geniş zaman (goes) olduğu için soruda 'did' yerine 'does' kullanılır." },
        { en: "Which train station is used by your neighbor on his way to work?", pron: "viç treyn STEYşın iz yuuzd bay yoor NEYbır on hiz vey tuu vörk", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Kullanma eylemini yapan tekil özne (your neighbor) olduğu için geniş zaman Etken soruda 'Which + isim + does + özne + V1' kullanılır.",
      expEN: "Since the singular subject 'your neighbor' performs the action, use 'Which + noun + does + subject + V1'.",
      expUA: "Оскільки дію виконує підмет в однині «your neighbor», вживається «Which + іменник + does + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Sebep Sorusu (Edilgen - Why)",
      tr: "Fırtınalı günlerde küçük feribot seferleri neden iptal edilir?",
      ua: "Чому&#769; в штормові&#769; дні скасо&#769;вують ре&#769;йси мале&#769;ньких поро&#769;мів?",
      uaPron: "çoMU v ştormoVİ dni skaSOvuyut REYsı maLENkıh poROmiv",
      correctIndex: 0,
      options: [
        { en: "Why are small ferry trips canceled on stormy days?", pron: "vay aar smool FEri trips KENsıld on STORmi deyz", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Why do small ferry trips canceled on stormy days?", pron: "vay duu smool FEri trips KENsıld on STORmi deyz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "Why are small ferry trips cancel on stormy days?", pron: "vay aar smool FEri trips KENsıl on STORmi deyz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (canceled) gelmelidir." },
        { en: "Why were small ferry trips canceled on stormy days?", pron: "vay vöör smool FEri trips KENsıld on STORmi deyz", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel uygulama (neden iptal edilir) sorulduğu için 'were' yerine 'are' gerekir." },
        { en: "Why do port captains cancel small ferry trips on stormy days?", pron: "vay duu port KEPtınz KENsıl smool FEri trips on STORmi deyz", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) sorudur ancak özne 'liman kaptanları' eklenmiştir." }
      ],
      expTR: "Çoğul özne (small ferry trips) iptal edildiği için 'Why + are + özne + V3 (canceled)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'small ferry trips' is canceled by authorities, requiring 'Why + are + subject + V3'.",
      expUA: "Підмет у множині «small ferry trips» скасовується, тому вживається «Why + are + підмет + V3»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Dostluk ve Paylaşım (Etken)",
      tr: "İyi dostlar zor zamanlarda birbirlerini her zaman dinler ve destekler.",
      ua: "Спра&#769;вжні дру&#769;зі у важкі&#769; часи&#769; за&#769;вжди слу&#769;хають і підтри&#769;мують оди&#769;н о&#769;дного.",
      uaPron: "SPRAVjni DRUzi u vajKİ çaSI ZAVjdı SLUhayut i pidTRImuyut oDIN ODnoho",
      correctIndex: 0,
      options: [
        { en: "Good friends always listen to and support each other in hard times.", pron: "gud frendz OOLveyz Lİsın tuu end sıPORT iiç ADır in haard taymz", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Good friends are always listened to and supported each other in hard times.", pron: "gud frendz aar OOLveyz Lİsınd tuu end sıPORtıd iiç ADır in haard taymz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Dostlar eylemi bizzat yapan öznedir; 'are listened' edilgen yapısı burada yanlıştır." },
        { en: "Good friends always listens to and supports each other in hard times.", pron: "gud frendz OOLveyz Lİsınz tuu end sıPORTS iiç ADır in haard taymz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Good friends' çoğul özne olduğu için fiillere -s takısı eklenmez." },
        { en: "Good friends always listened to and supported each other in hard times.", pron: "gud frendz OOLveyz Lİsınd tuu end sıPORtıd iiç ADır in haard taymz", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel doğruyu (dinler ve destekler) ifade ettiği için geniş zaman kullanılır." },
        { en: "Each other is always supported by good friends in hard times.", pron: "iiç ADır iz OOLveyz sıPORtıd bay gud frendz in haard taymz", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Çoğul özne (good friends) eylemi doğrudan yaptığı için geniş zamanda yalın Etken fiiller 'listen' ve 'support' kullanılır.",
      expEN: "Since the plural subject 'good friends' performs the actions, use the base active verbs 'listen' and 'support'.",
      expUA: "Оскільки дію виконує підмет у множині «good friends», вживаються активні дієслова «listen» та «support»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Havaalanı terminalinde kayıp eşyalar danışma masasında saklanır.",
      ua: "У терміна&#769;лі аеропо&#769;рту загу&#769;блені ре&#769;чі зберіга&#769;ються на сті&#769;йці інформа&#769;ції.",
      uaPron: "u termiNAli aeroPORTu zaHUbleni REçi zberiHAyutsya na STİYtsi inforMAtsiyi",
      correctIndex: 0,
      options: [
        { en: "Lost items are kept at the information desk in the airport terminal.", pron: "lost AYtımz aar kept et dı infırMEYşın desk in dı EİRport TÖRmınıl", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Lost items keep at the information desk in the airport terminal.", pron: "lost AYtımz kiip et dı infırMEYşın desk in dı EİRport TÖRmınıl", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Eşyalar kendi kendini saklamaz; çoğul özneyle 'are kept' edilgen yapısı gerekir." },
        { en: "Lost items is kept at the information desk in the airport terminal.", pron: "lost AYtımz iz kept et dı infırMEYşın desk in dı EİRport TÖRmınıl", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Lost items' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "Lost items were kept at the information desk in the airport terminal.", pron: "lost AYtımz vöör kept et dı infırMEYşın desk in dı EİRport TÖRmınıl", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel uygulama (saklanır) anlatıldığı için 'were' yerine 'are' kullanılır." },
        { en: "Airport staff keep lost items at the information desk in the terminal.", pron: "EİRport stef kiip lost AYtımz et dı infırMEYşın desk in dı TÖRmınıl", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'havaalanı personeli' yapılmıştır." }
      ],
      expTR: "Çoğul özne (lost items) saklanma eyleminden etkilendiği için 'are + V3 (kept)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'lost items' receives the action, requiring 'are + V3 (kept)'.",
      expUA: "Підмет у множині «lost items» зазнає дії, тому вживається «are + V3 (kept)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Nesne Sorusu (Etken - What)",
      tr: "Yolcular feribot güvertesinde martılara ne atıyor?",
      ua: "Що пасажи&#769;ри ки&#769;дають ча&#769;йкам на па&#769;лубі поро&#769;ма?",
      uaPron: "şço pasaJIrı kıDAyut ÇAYkam na PAlubi poROma",
      correctIndex: 0,
      options: [
        { en: "What do passengers throw to the seagulls on the ferry deck?", pron: "vat duu PEsıncırz throu tuu dı Sİİgalz on dı FEri dek", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "What are passengers throw to the seagulls on the ferry deck?", pron: "vat aar PEsıncırz throu tuu dı Sİİgalz on dı FEri dek", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'are' değil 'do' yardımcı fiili kullanılır." },
        { en: "What does passengers throw to the seagulls on the ferry deck?", pron: "vat daz PEsıncırz throu tuu dı Sİİgalz on dı FEri dek", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'passengers' çoğul özne olduğu için 'does' yerine 'do' gerekir." },
        { en: "What did passengers throw to the seagulls on the ferry deck?", pron: "vat did PEsıncırz throu tuu dı Sİİgalz on dı FEri dek", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (atıyor) sorulduğu için 'did' yerine 'do' kullanılır." },
        { en: "What is thrown to the seagulls by passengers on the ferry deck?", pron: "vat iz throun tuu dı Sİİgalz bay PEsıncırz on dı FEri dek", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Atma eylemini yapan çoğul özne (passengers) olduğu için geniş zaman Etken soruda 'What + do + özne + V1' kullanılır.",
      expEN: "Since the plural subject 'passengers' performs the action, use 'What + do + subject + V1'.",
      expUA: "Оскільки дію виконує підмет у множині «passengers», вживається «What + do + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Zaman Sorusu (Edilgen - When)",
      tr: "Mahalledeki çocuk parkının kapıları akşamları saat kaçta kilitlenir?",
      ua: "О ко&#769;трій годи&#769;ні вве&#769;чері замика&#769;ють воро&#769;та райо&#769;нного дитя&#769;чого па&#769;рку?",
      uaPron: "o KOtriy hoDIni VVEçeri zamıKAyut voROta raYONnoho dıTYAçoho PARku",
      correctIndex: 0,
      options: [
        { en: "What time are the gates of the neighborhood playground locked in the evening?", pron: "vat taym aar dı geyts av dı NEYbırhud PLEYgraund lakt in dı İİVning", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "What time do the gates of the neighborhood playground locked in the evening?", pron: "vat taym duu dı geyts av dı NEYbırhud PLEYgraund lakt in dı İİVning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "What time are the gates of the neighborhood playground lock in the evening?", pron: "vat taym aar dı geyts av dı NEYbırhud PLEYgraund lak in dı İİVning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (locked) gelmelidir." },
        { en: "What time were the gates of the neighborhood playground locked in the evening?", pron: "vat taym vöör dı geyts av dı NEYbırhud PLEYgraund lakt in dı İİVning", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel düzen (kilitlenir) sorulduğu için 'were' yerine 'are' gerekir." },
        { en: "What time do park guards lock the playground gates in the evening?", pron: "vat taym duu park gaardz lak dı PLEYgraund geyts in dı İİVning", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'park bekçileri' eklenmiştir." }
      ],
      expTR: "Çoğul özne (the gates) kilitlenme eyleminden etkilendiği için 'What time + are + özne + V3 (locked)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'the gates' receives the action, requiring 'What time + are + subject + V3 (locked)'.",
      expUA: "Підмет у множині «the gates» зазнає дії, тому вживається «What time + are + підмет + V3 (locked)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Minibüs ve Günlük Ulaşım (Etken)",
      tr: "Minibüs şoförü durakta bekleyen öğrencilere her sabah gülümser.",
      ua: "Воді&#769;й маршру&#769;тки щора&#769;нку усміха&#769;ється студе&#769;нтам, які&#769; чека&#769;ють на зупи&#769;нці.",
      uaPron: "voDİY marŞRUTkı şçoRANku usmiHAyetsya stuDENtam yaKİ çeKAyut na zuPINtsi",
      correctIndex: 0,
      options: [
        { en: "The minibus driver smiles every morning at the students waiting at the bus stop.", pron: "dı Mİnibas DRAYvır smaylz EVri MORning et dı STUUdınts VEYting et dı bas stap", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "The minibus driver is smiled every morning at the students waiting at the bus stop.", pron: "dı Mİnibas DRAYvır iz smayld EVri MORning et dı STUUdınts VEYting et dı bas stap", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'smile' etken bir eylemdir; 'is smiled' şeklinde edilgen yapılmaz." },
        { en: "The minibus driver smile every morning at the students waiting at the bus stop.", pron: "dı Mİnibas DRAYvır smayl EVri MORning et dı STUUdınts VEYting et dı bas stap", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Tekil özne (driver) için geniş zamanda fiile -s takısı (smiles) eklenir." },
        { en: "The minibus driver smiled every morning at the students waiting at the bus stop.", pron: "dı Mİnibas DRAYvır smayld EVri MORning et dı STUUdınts VEYting et dı bas stap", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every morning' geniş zaman alışkanlığı bildirir; 'smiled' yerine 'smiles' kullanılır." },
        { en: "The students at the bus stop are greeted with a smile by the driver every morning.", pron: "dı STUUdınts et dı bas stap aar GRİİtıd vid ı smayl bay dı DRAYvır EVri MORning", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya dönüştürülmüş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Gülümseme eylemini yapan tekil özne (the minibus driver) olduğu için geniş zamanda Etken fiil 'smiles' kullanılır.",
      expEN: "Since the singular subject 'the minibus driver' performs the action, use the active verb 'smiles'.",
      expUA: "Оскільки дію виконує підмет в однині «the minibus driver», вживається активне дієслово «smiles»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Tren yolculuğunda tüm biletler kondüktör tarafından nazikçe kontrol edilir.",
      ua: "Під час по&#769;їздки по&#769;тягом усі&#769; квитки&#769; ві&#769;чливо перевіря&#769;ються конду&#769;ктором.",
      uaPron: "pid ças POyizdkı POtyahom uSİ kvıtKI VİÇlıvo pereviRYAyutsya konDUKtorom",
      correctIndex: 0,
      options: [
        { en: "All tickets are checked politely by the conductor during the train ride.", pron: "ool Tİkıts aar çekt pıLAYTli bay dı kınDAKtır DURing dı treyn rayd", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "All tickets check politely by the conductor during the train ride.", pron: "ool Tİkıts çek pıLAYTli bay dı kınDAKtır DURing dı treyn rayd", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Biletler kendi kendini kontrol etmez; çoğul özneyle 'are checked' edilgen yapısı gerekir." },
        { en: "All tickets is checked politely by the conductor during the train ride.", pron: "ool Tİkıts iz çekt pıLAYTli bay dı kınDAKtır DURing dı treyn rayd", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'All tickets' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "All tickets were checked politely by the conductor during the train ride.", pron: "ool Tİkıts vöör çekt pıLAYTli bay dı kınDAKtır DURing dı treyn rayd", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel uygulama (kontrol edilir) anlatıldığı için 'were' yerine 'are' kullanılır." },
        { en: "The conductor checks all tickets politely during the train ride.", pron: "dı kınDAKtır çeks ool Tİkıts pıLAYTli DURing dı treyn rayd", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'kondüktör' yapılmıştır." }
      ],
      expTR: "Çoğul özne (all tickets) kontrol edilme eyleminden etkilendiği için 'are + V3 (checked) + by' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'all tickets' receives the action, requiring 'are + V3 (checked) + by'.",
      expUA: "Підмет у множині «all tickets» зазнає дії, тому вживається «are + V3 (checked) + by»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Kişi Sorusu (Etken - Who)",
      tr: "Mahallemizdeki yaşlı teyzeye alışverişinde her hafta kim yardım ediyor?",
      ua: "Хто щоти&#769;жня допомага&#769;є лі&#769;тній сусі&#769;дці з поку&#769;пками в на&#769;шому райо&#769;ні?",
      uaPron: "hto şçoTIJnya dopomaHAye LİTniy suSİDtsi z poKUPkamı v NAşomu raYOni",
      correctIndex: 0,
      options: [
        { en: "Who helps the elderly neighbor with her shopping every week in our neighborhood?", pron: "huu helps dı ELdırli NEYbır vid hör ŞAping EVri viik in aur NEYbırhud", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Who is help the elderly neighbor with her shopping every week in our neighborhood?", pron: "huu iz help dı ELdırli NEYbır vid hör ŞAping EVri viik in aur NEYbırhud", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Etken geniş zaman sorusunda 'is' yardımcı fiili kullanılmaz." },
        { en: "Who help the elderly neighbor with her shopping every week in our neighborhood?", pron: "huu help dı ELdırli NEYbır vid hör ŞAping EVri viik in aur NEYbırhud", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Who' tekil özne kabul edildiği için fiile -s takısı (helps) eklenir." },
        { en: "Who helped the elderly neighbor with her shopping every week in our neighborhood?", pron: "huu helpt dı ELdırli NEYbır vid hör ŞAping EVri viik in aur NEYbırhud", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every week' geniş zaman alışkanlığı bildirir; 'helped' yerine 'helps' kullanılır." },
        { en: "Who is the elderly neighbor helped by with her shopping every week?", pron: "huu iz dı ELdırli NEYbır helpt bay vid hör ŞAping EVri viik", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) sorudur; Türkçe soru ise Etken yapıdadır." }
      ],
      expTR: "Özneyi soran 'Who' sorularında 'do/does' kullanılmaz; doğrudan tekil Etken fiil 'helps' gelir.",
      expEN: "Subject 'Who' questions omit 'do/does' and directly take the singular active verb 'helps'.",
      expUA: "У питаннях до підмета зі словом «Who» допоміжне «do/does» не вживається — ставиться дієслово «helps»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Yöntem Sorusu (Edilgen - How)",
      tr: "Yolcuların valizleri uçaktan terminale nasıl taşınır?",
      ua: "Як валі&#769;зи пасажи&#769;рів доставля&#769;ють від літака&#769; до терміна&#769;лу?",
      uaPron: "yak vaLİzı pasaJİriv dostavLYAyut vid litaKA do termiNAlu",
      correctIndex: 0,
      options: [
        { en: "How are passenger suitcases carried from the plane to the terminal?", pron: "hau aar PEsıncır SUUTkeysız KErİd fram dı pleyn tuu dı TÖRmınıl", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "How do passenger suitcases carried from the plane to the terminal?", pron: "hau duu PEsıncır SUUTkeysız KErİd fram dı pleyn tuu dı TÖRmınıl", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "How are passenger suitcases carry from the plane to the terminal?", pron: "hau aar PEsıncır SUUTkeysız KEri fram dı pleyn tuu dı TÖRmınıl", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (carried) gelmelidir." },
        { en: "How were passenger suitcases carried from the plane to the terminal?", pron: "hau vöör PEsıncır SUUTkeysız KErİd fram dı pleyn tuu dı TÖRmınıl", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel işleyiş (nasıl taşınır) sorulduğu için 'were' yerine 'are' gerekir." },
        { en: "How do ground workers carry passenger suitcases from the plane to the terminal?", pron: "hau duu graund VÖRkırz KEri PEsıncır SUUTkeysız fram dı pleyn tuu dı TÖRmınıl", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'yer hizmetleri çalışanları' eklenmiştir." }
      ],
      expTR: "Çoğul özne (passenger suitcases) taşınma eyleminden etkilendiği için 'How + are + özne + V3 (carried)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'passenger suitcases' receives the action, requiring 'How + are + subject + V3 (carried)'.",
      expUA: "Підмет у множині «passenger suitcases» зазнає дії, тому вживається «How + are + підмет + V3 (carried)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Aile ve Sabah Rutini (Etken)",
      tr: "Babam her sabah kahvaltıdan sonra bana okul otobüsüne kadar eşlik eder.",
      ua: "Мій та&#769;то щора&#769;нку пі&#769;сля сніда&#769;нку проводжа&#769;є мене&#769; до шкільно&#769;го авто&#769;буса.",
      uaPron: "miy TAto şçoRANku PİSlya sniDANku provodJAye meNE do şkilNOho avTObusa",
      correctIndex: 0,
      options: [
        { en: "My father walks me to the school bus every morning after breakfast.", pron: "may FADır vooks mii tuu dı skuul bas EVri MORning EFtır BREKfıst", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "My father is walked me to the school bus every morning after breakfast.", pron: "may FADır iz vookt mii tuu dı skuul bas EVri MORning EFtır BREKfıst", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Babam eşlik eden (etken) kişidir; 'is walked' edilgen kalıbı yanlıştır." },
        { en: "My father walk me to the school bus every morning after breakfast.", pron: "may FADır vook mii tuu dı skuul bas EVri MORning EFtır BREKfıst", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Tekil özne (my father) için fiile -s takısı (walks) eklenir." },
        { en: "My father walked me to the school bus every morning after breakfast.", pron: "may FADır vookt mii tuu dı skuul bas EVri MORning EFtır BREKfıst", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every morning' geniş zaman alışkanlığı bildirir; 'walked' yerine 'walks' kullanılır." },
        { en: "I am walked to the school bus by my father every morning after breakfast.", pron: "ay em vookt tuu dı skuul bas bay may FADır EVri MORning EFtır BREKfıst", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya dönüştürülmüş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Tekil özne (my father) eylemi doğrudan yaptığı için geniş zamanda Etken fiil 'walks' kullanılır.",
      expEN: "Since the singular subject 'my father' performs the action, use the active verb 'walks'.",
      expUA: "Оскільки дію виконує підмет в однині «my father», вживається активне дієслово «walks»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Yolcuların güvenliği için feribot güvertesi her akşam yıkanır.",
      ua: "Зара&#769;ди безпе&#769;ки пасажи&#769;рів па&#769;лубу поро&#769;ма ми&#769;ють щове&#769;чора.",
      uaPron: "zaRAdı bezPEkı pasaJİriv PAlubu poROma MIyut şçoVEçora",
      correctIndex: 0,
      options: [
        { en: "The ferry deck is washed every evening for the safety of passengers.", pron: "dı FEri dek iz vaşt EVri İİVning for dı SEYFti av PEsıncırz", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "The ferry deck washes every evening for the safety of passengers.", pron: "dı FEri dek VAşız EVri İİVning for dı SEYFti av PEsıncırz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Güverte kendi kendini yıkamaz; tekil özneyle 'is washed' edilgen yapısı gerekir." },
        { en: "The ferry deck are washed every evening for the safety of passengers.", pron: "dı FEri dek aar vaşt EVri İİVning for dı SEYFti av PEsıncırz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'The ferry deck' tekil özne olduğu için 'are' yerine 'is' kullanılır." },
        { en: "The ferry deck was washed every evening for the safety of passengers.", pron: "dı FEri dek vaz vaşt EVri İİVning for dı SEYFti av PEsıncırz", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every evening' geniş zaman alışkanlığı bildirir; 'was' yerine 'is' kullanılır." },
        { en: "The crew washes the ferry deck every evening for passenger safety.", pron: "dı kruu VAşız dı FEri dek EVri İİVning for PEsıncır SEYFti", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'mürettebat' yapılmıştır." }
      ],
      expTR: "Tekil özne (the ferry deck) yıkanma eyleminden etkilendiği için 'is + V3 (washed)' edilgen yapısı kullanılır.",
      expEN: "The singular subject 'the ferry deck' receives the action, requiring 'is + V3 (washed)'.",
      expUA: "Підмет в однині «the ferry deck» зазнає дії, тому вживається «is + V3 (washed)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Yer Sorusu (Etken - Where)",
      tr: "Yabancı turistler tren garından çıktıklarında taksiye nereden biniyor?",
      ua: "Де інозе&#769;мні тури&#769;сти сіда&#769;ють у таксі&#769;, коли&#769; вихо&#769;дять із залізни&#769;чного вокза&#769;лу?",
      uaPron: "de inoZEMni tuRIStı siDAyut u takSİ koLI vıHOdyat iz zalizNIÇnoho vokZAlu",
      correctIndex: 0,
      options: [
        { en: "Where do foreign tourists catch a taxi when they leave the train station?", pron: "veer duu FORın TURısts keç ı TEKsi ven dey liiv dı treyn STEYşın", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Where are foreign tourists catch a taxi when they leave the train station?", pron: "veer aar FORın TURısts keç ı TEKsi ven dey liiv dı treyn STEYşın", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'are' değil 'do' yardımcı fiili kullanılır." },
        { en: "Where does foreign tourists catch a taxi when they leave the train station?", pron: "veer daz FORın TURısts keç ı TEKsi ven dey liiv dı treyn STEYşın", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'foreign tourists' çoğul özne olduğu için 'does' yerine 'do' gerekir." },
        { en: "Where did foreign tourists catch a taxi when they leave the train station?", pron: "veer did FORın TURısts keç ı TEKsi ven dey liiv dı treyn STEYşın", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Yan cümle geniş zaman (leave) olduğu için soruda 'did' yerine 'do' kullanılır." },
        { en: "Where is a taxi caught by foreign tourists when they leave the station?", pron: "veer iz ı TEKsi koot bay FORın TURısts ven dey liiv dı STEYşın", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Çoğul özne (foreign tourists) taksiye binme eylemini yaptığı için geniş zaman Etken soruda 'Where + do + özne + V1' kullanılır.",
      expEN: "Since the plural subject 'foreign tourists' performs the action, use 'Where + do + subject + V1'.",
      expUA: "Оскільки дію виконує підмет у множині «foreign tourists», вживається «Where + do + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Nesne Sorusu (Edilgen - What)",
      tr: "Spor salonuna yeni katılan üyelere ilk gün ne verilir?",
      ua: "Що даю&#769;ть нови&#769;м уча&#769;сникам спортза&#769;лу в пе&#769;рший день?",
      uaPron: "şço daYUT noVIM uÇASnıkam sportZAlu v PERşıy den",
      correctIndex: 0,
      options: [
        { en: "What is given to new gym members on their first day?", pron: "vat iz Gİvın tuu nuu cim MEMbırz on deir föörst dey", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "What does given to new gym members on their first day?", pron: "vat daz Gİvın tuu nuu cim MEMbırz on deir föörst dey", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'does' değil 'is' yardımcı fiili kullanılır." },
        { en: "What is give to new gym members on their first day?", pron: "vat iz giv tuu nuu cim MEMbırz on deir föörst dey", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'is' sonrasında fiilin 3. hâli (given) gelmelidir." },
        { en: "What was given to new gym members on their first day?", pron: "vat vaz Gİvın tuu nuu cim MEMbırz on deir föörst dey", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (ne verilir) sorulduğu için 'was' yerine 'is' gerekir." },
        { en: "What do gym trainers give to new members on their first day?", pron: "vat duu cim TREYnırz giv tuu nuu MEMbırz on deir föörst dey", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'spor eğitmenleri' eklenmiştir." }
      ],
      expTR: "Özneyi soran edilgen 'What' sorularında tekil yapıyla 'What + is + V3 (given)' kullanılır.",
      expEN: "In passive 'What' questions, use the singular passive 'What + is + V3 (given)'.",
      expUA: "У пасивних питаннях зі словом «What» використовується форма однини «What + is + V3 (given)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Komşuluk ve Misafirperverlik (Etken)",
      tr: "Yeni komşularımız hafta sonu bahçede herkesi sıcak bir çay içmeye davet eder.",
      ua: "На&#769;ші нові&#769; сусі&#769;ди на вихідни&#769;х запро&#769;шують усіх ви&#769;пити гаря&#769;чого ча&#769;ю в саду&#769;.",
      uaPron: "NAşi noVİ suSİdı na vıhidNIH zapROşuyut uSİH VIpıtı haRYAçoho ÇAyu v saDU",
      correctIndex: 0,
      options: [
        { en: "Our new neighbors invite everyone to drink hot tea in the garden on weekends.", pron: "aur nuu NEYbırz inVAYT EVrivan tuu drink hat tii in dı GAARdın on VİİKendz", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Our new neighbors are invited everyone to drink hot tea in the garden on weekends.", pron: "aur nuu NEYbırz aar inVAYtıd EVrivan tuu drink hat tii in dı GAARdın on VİİKendz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Komşular davet eden (etken) taraftır; 'are invited' anlamı bozar." },
        { en: "Our new neighbors invites everyone to drink hot tea in the garden on weekends.", pron: "aur nuu NEYbırz inVAYTS EVrivan tuu drink hat tii in dı GAARdın on VİİKendz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Our new neighbors' çoğul özne olduğu için fiile -s takısı eklenmez." },
        { en: "Our new neighbors invited everyone to drink hot tea in the garden on weekends.", pron: "aur nuu NEYbırz inVAYtıd EVrivan tuu drink hat tii in dı GAARdın on VİİKendz", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'on weekends' geniş zaman alışkanlığı bildirir; 'invited' yerine 'invite' kullanılır." },
        { en: "Everyone is invited by our new neighbors to drink hot tea in the garden on weekends.", pron: "EVrivan iz inVAYtıd bay aur nuu NEYbırz tuu drink hat tii in dı GAARdın on VİİKendz", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Doğru bir Edilgen (Passive) cümledir ancak özne 'herkes' yapılmıştır." }
      ],
      expTR: "Davet etme eylemini yapan çoğul özne (our new neighbors) olduğu için geniş zamanda yalın Etken fiil 'invite' kullanılır.",
      expEN: "Since the plural subject 'our new neighbors' performs the action, use the base active verb 'invite'.",
      expUA: "Оскільки дію виконує підмет у множині «our new neighbors», вживається активне дієслово «invite»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Sebep Sorusu (Edilgen - Why)",
      tr: "Havaalanı servis otobüsü sabah saat altıda neden durdurulur?",
      ua: "Чому&#769; авто&#769;бус-шатл аеропо&#769;рту зупиня&#769;ють о шо&#769;стій годи&#769;ні ра&#769;нку?",
      uaPron: "çoMU avTObus-şatl aeroPORTu zupıNYAyut o ŞOStiy hoDIni RANku",
      correctIndex: 0,
      options: [
        { en: "Why is the airport shuttle bus stopped at six o'clock in the morning?", pron: "vay iz dı EİRport ŞAtıl bas stapt et siks ıKLAK in dı MORning", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Why does the airport shuttle bus stopped at six o'clock in the morning?", pron: "vay daz dı EİRport ŞAtıl bas stapt et siks ıKLAK in dı MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'does' değil 'is' yardımcı fiili kullanılır." },
        { en: "Why is the airport shuttle bus stop at six o'clock in the morning?", pron: "vay iz dı EİRport ŞAtıl bas stap et siks ıKLAK in dı MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'is' sonrasında fiilin 3. hâli (stopped) gelmelidir." },
        { en: "Why was the airport shuttle bus stopped at six o'clock in the morning?", pron: "vay vaz dı EİRport ŞAtıl bas stapt et siks ıKLAK in dı MORning", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel düzen (neden durdurulur) sorulduğu için 'was' yerine 'is' gerekir." },
        { en: "Why do traffic officers stop the airport shuttle bus at six in the morning?", pron: "vay duu TREfik Ofısırz stap dı EİRport ŞAtıl bas et siks in dı MORning", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'trafik görevlileri' eklenmiştir." }
      ],
      expTR: "Tekil özne (the airport shuttle bus) durdurulduğu için 'Why + is + özne + V3 (stopped)' edilgen yapısı kullanılır.",
      expEN: "The singular subject 'the airport shuttle bus' is stopped by staff, requiring 'Why + is + subject + V3'.",
      expUA: "Підмет в однині «the airport shuttle bus» зупиняється, тому вживається «Why + is + підмет + V3»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Yöntem Sorusu (Etken - How)",
      tr: "Yaşlı amca her sabah mahalledeki markete bastonuyla nasıl yürüyor?",
      ua: "Як лі&#769;тній дя&#769;дько щора&#769;нку йде з трости&#769;ною до райо&#769;нного магази&#769;ну?",
      uaPron: "yak LİTniy DYADko şçoRANku yde z trosTInoyu do raYONnoho mahaZInu",
      correctIndex: 0,
      options: [
        { en: "How does the elderly man walk with his cane to the neighborhood grocery store every morning?", pron: "hau daz dı ELdırli men vook vid hiz keyn tuu dı NEYbırhud GROUsıri stoor EVri MORning", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "How is the elderly man walk with his cane to the neighborhood grocery store every morning?", pron: "hau iz dı ELdırli men vook vid hiz keyn tuu dı NEYbırhud GROUsıri stoor EVri MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'is' değil 'does' yardımcı fiili kullanılır." },
        { en: "How do the elderly man walk with his cane to the neighborhood grocery store every morning?", pron: "hau duu dı ELdırli men vook vid hiz keyn tuu dı NEYbırhud GROUsıri stoor EVri MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'the elderly man' tekil özne olduğu için 'do' yerine 'does' gerekir." },
        { en: "How did the elderly man walk with his cane to the neighborhood grocery store every morning?", pron: "hau did dı ELdırli men vook vid hiz keyn tuu dı NEYbırhud GROUsıri stoor EVri MORning", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every morning' geniş zaman alışkanlığı bildirir; 'did' yerine 'does' kullanılır." },
        { en: "How is the distance to the grocery store walked by the elderly man every morning?", pron: "hau iz dı DİStıns tuu dı GROUsıri stoor vookt bay dı ELdırli men EVri MORning", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Yürüme eylemini yapan tekil özne (the elderly man) olduğu için geniş zaman Etken soruda 'How + does + özne + V1' kullanılır.",
      expEN: "Since the singular subject 'the elderly man' performs the action, use 'How + does + subject + V1'.",
      expUA: "Оскільки дію виконує підмет в однині «the elderly man», вживається «How + does + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Tren yolculuklarında pencereler güzel manzarayı görmek için temiz tutulur.",
      ua: "У по&#769;тягах ві&#769;кна трима&#769;ють чи&#769;стими, щоб ба&#769;чити га&#769;рний краєви&#769;д.",
      uaPron: "u POtyahah VİKna trıMAyut ÇIStımı şçob BAçıtı HARnıy krayeVID",
      correctIndex: 0,
      options: [
        { en: "Windows on trains are kept clean to see the beautiful view.", pron: "VİNdouz on treynz aar kept kliin tuu sii dı BYUUdıfıl vyuu", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Windows on trains keep clean to see the beautiful view.", pron: "VİNdouz on treynz kiip kliin tuu sii dı BYUUdıfıl vyuu", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Pencereler kendi kendini temiz tutmaz; çoğul özneyle 'are kept' edilgen yapısı gerekir." },
        { en: "Windows on trains is kept clean to see the beautiful view.", pron: "VİNdouz on treynz iz kept kliin tuu sii dı BYUUdıfıl vyuu", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Windows' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "Windows on trains were kept clean to see the beautiful view.", pron: "VİNdouz on treynz vöör kept kliin tuu sii dı BYUUdıfıl vyuu", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel uygulama (temiz tutulur) anlatıldığı için 'were' yerine 'are' kullanılır." },
        { en: "Train workers keep the windows clean so passengers can see the view.", pron: "treyn VÖRkırz kiip dı VİNdouz kliin sou PEsıncırz ken sii dı vyuu", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'tren çalışanları' yapılmıştır." }
      ],
      expTR: "Çoğul özne (windows) temiz tutulma eyleminden etkilendiği için 'are + V3 (kept)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'windows' receives the action, requiring 'are + V3 (kept)'.",
      expUA: "Підмет у множині «windows» зазнає дії, тому вживається «are + V3 (kept)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Seçim Sorusu (Etken - Which)",
      tr: "Arkadaşların hafta sonu spor yapmak için hangi parkı tercih ediyor?",
      ua: "Яко&#769;му па&#769;рку надаю&#769;ть перева&#769;гу твої&#769; дру&#769;зі для за&#769;нять спо&#769;ртом на вихідни&#769;х?",
      uaPron: "yaKOmu PARku nadaYUT pereVAhu tvoYİ DRUzi dlya zaNYAT SPORtom na vıhidNIH",
      correctIndex: 0,
      options: [
        { en: "Which park do your friends prefer for doing sports on weekends?", pron: "viç park duu yoor frendz priFÖÖR for DUUing sports on VİİKendz", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Which park are your friends prefer for doing sports on weekends?", pron: "viç park aar yoor frendz priFÖÖR for DUUing sports on VİİKendz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'are' değil 'do' yardımcı fiili kullanılır." },
        { en: "Which park does your friends prefer for doing sports on weekends?", pron: "viç park daz yoor frendz priFÖÖR for DUUing sports on VİİKendz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'your friends' çoğul özne olduğu için 'does' yerine 'do' gerekir." },
        { en: "Which park did your friends prefer for doing sports on weekends?", pron: "viç park did yoor frendz priFÖÖR for DUUing sports on VİİKendz", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'on weekends' geniş zaman alışkanlığı bildirir; 'did' yerine 'do' kullanılır." },
        { en: "Which park is preferred by your friends for doing sports on weekends?", pron: "viç park iz priFÖÖRD bay yoor frendz for DUUing sports on VİİKendz", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Tercih etme eylemini yapan çoğul özne (your friends) olduğu için geniş zaman Etken soruda 'Which + isim + do + özne + V1' kullanılır.",
      expEN: "Since the plural subject 'your friends' performs the action, use 'Which + noun + do + subject + V1'.",
      expUA: "Оскільки дію виконує підмет у множині «your friends», вживається «Which + іменник + do + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Yer Sorusu (Edilgen - Where)",
      tr: "Küçük adada taze meyve ve sebzeler her sabah nerede satılır?",
      ua: "Де на мале&#769;нькому о&#769;строві щора&#769;нку продаю&#769;ть сві&#769;жі фру&#769;кти та о&#769;вочі?",
      uaPron: "de na maLENkomu OStrovi şçoRANku prodaYUT SVİji FRUKtı ta Ovoçi",
      correctIndex: 0,
      options: [
        { en: "Where are fresh fruits and vegetables sold every morning on the small island?", pron: "veer aar freş fruuts end VECtıbılz sould EVri MORning on dı smool AYlınd", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Where do fresh fruits and vegetables sold every morning on the small island?", pron: "veer duu freş fruuts end VECtıbılz sould EVri MORning on dı smool AYlınd", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "Where are fresh fruits and vegetables sell every morning on the small island?", pron: "veer aar freş fruuts end VECtıbılz sel EVri MORning on dı smool AYlınd", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (sold) gelmelidir." },
        { en: "Where were fresh fruits and vegetables sold every morning on the small island?", pron: "veer vöör freş fruuts end VECtıbılz sould EVri MORning on dı smool AYlınd", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every morning' geniş zaman alışkanlığı bildirir; 'were' yerine 'are' gerekir." },
        { en: "Where do local farmers sell fresh fruits and vegetables every morning?", pron: "veer duu LOUkıl FAARmırz sel freş fruuts end VECtıbılz EVri MORning", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'yerel çiftçiler' eklenmiştir." }
      ],
      expTR: "Çoğul özne (fresh fruits and vegetables) satıldığı için 'Where + are + özne + V3 (sold)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'fresh fruits and vegetables' is sold by vendors, requiring 'Where + are + subject + V3'.",
      expUA: "Підмет у множині «fresh fruits and vegetables» продається, тому вживається «Where + are + підмет + V3»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Uçak İçi İletişim ve İyilik (Etken)",
      tr: "Kabin görevlisi uçuş sırasında korkan küçük çocuğa nazikçe su verir.",
      ua: "Бортпровідни&#769;ця під час польо&#769;ту ві&#769;чливо дає&#769; во&#769;ду мале&#769;нькій дити&#769;ні, яка&#769; бої&#769;ться.",
      uaPron: "bortprovidNItsya pid ças poLYOtu VİÇlıvo daYE VOdu maLENkiy dıTIni yaKA boYİTsya",
      correctIndex: 0,
      options: [
        { en: "The flight attendant kindly gives water to the scared young child during the flight.", pron: "dı flayt ıTENdınt KAYNDli givz VOdır tuu dı skeird yang çayld DURing dı flayt", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "The flight attendant is kindly given water to the scared young child during the flight.", pron: "dı flayt ıTENdınt iz KAYNDli Gİvın VOdır tuu dı skeird yang çayld DURing dı flayt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Kabin görevlisi suyu veren (etken) kişidir; 'is given' anlamı bozar." },
        { en: "The flight attendant kindly give water to the scared young child during the flight.", pron: "dı flayt ıTENdınt KAYNDli giv VOdır tuu dı skeird yang çayld DURing dı flayt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Tekil özne (attendant) için fiile -s takısı (gives) eklenir." },
        { en: "The flight attendant kindly gave water to the scared young child during the flight.", pron: "dı flayt ıTENdınt KAYNDli geyv VOdır tuu dı skeird yang çayld DURing dı flayt", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (verir) anlatıldığı için 'gave' yerine 'gives' kullanılır." },
        { en: "Water is kindly given to the scared young child by the flight attendant during the flight.", pron: "VOdır iz KAYNDli Gİvın tuu dı skeird yang çayld bay dı flayt ıTENdınt DURing dı flayt", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Doğru bir Edilgen (Passive) cümledir ancak özne 'su' yapılmıştır." }
      ],
      expTR: "Tekil özne (the flight attendant) eylemi doğrudan yaptığı için geniş zamanda Etken fiil 'gives' kullanılır.",
      expEN: "Since the singular subject 'the flight attendant' performs the action, use the active verb 'gives'.",
      expUA: "Оскільки дію виконує підмет в однині «the flight attendant», вживається активне дієслово «gives»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Her yıl bahar ayında mahallemizde dostluk koşusu düzenlenir.",
      ua: "Щоро&#769;ку навесні&#769; в на&#769;шому райо&#769;ні прово&#769;дять забі&#769;г дру&#769;жби.",
      uaPron: "şçoROku navesNİ v NAşomu raYOni proVOdyat zaBİH DRUJbı",
      correctIndex: 0,
      options: [
        { en: "A friendship run is organized in our neighborhood every spring.", pron: "ı FRENDşip ran iz ORgınayzd in aur NEYbırhud EVri spring", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "A friendship run organizes in our neighborhood every spring.", pron: "ı FRENDşip ran ORgınayzız in aur NEYbırhud EVri spring", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Koşu kendi kendini düzenlemez; tekil özneyle 'is organized' edilgen yapısı gerekir." },
        { en: "A friendship run are organized in our neighborhood every spring.", pron: "ı FRENDşip ran aar ORgınayzd in aur NEYbırhud EVri spring", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'A friendship run' tekil özne olduğu için 'are' yerine 'is' kullanılır." },
        { en: "A friendship run was organized in our neighborhood every spring.", pron: "ı FRENDşip ran vaz ORgınayzd in aur NEYbırhud EVri spring", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every spring' geniş zaman alışkanlığı bildirir; 'was' yerine 'is' kullanılır." },
        { en: "Neighbors organize a friendship run in our neighborhood every spring.", pron: "NEYbırz ORgınayz ı FRENDşip ran in aur NEYbırhud EVri spring", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'komşular' yapılmıştır." }
      ],
      expTR: "Tekil özne (a friendship run) düzenlenme eyleminden etkilendiği için 'is + V3 (organized)' edilgen yapısı kullanılır.",
      expEN: "The singular subject 'a friendship run' receives the action, requiring 'is + V3 (organized)'.",
      expUA: "Підмет в однині «a friendship run» зазнає дії, тому вживається «is + V3 (organized)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Kişi Sorusu (Etken - Who)",
      tr: "Havaalanı yolunda turistlere yön tarifini kim veriyor?",
      ua: "Хто підка&#769;зує тури&#769;стам доро&#769;гу до аеропо&#769;рту?",
      uaPron: "hto pidKAzuYe tuRIStam doROhu do aeroPORTu",
      correctIndex: 0,
      options: [
        { en: "Who gives directions to tourists on the way to the airport?", pron: "huu givz dıREKşınz tuu TURısts on dı vey tuu dı EİRport", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Who is give directions to tourists on the way to the airport?", pron: "huu iz giv dıREKşınz tuu TURısts on dı vey tuu dı EİRport", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Etken geniş zaman sorusunda 'is' yardımcı fiili kullanılmaz." },
        { en: "Who give directions to tourists on the way to the airport?", pron: "huu giv dıREKşınz tuu TURısts on dı vey tuu dı EİRport", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Who' tekil özne kabul edildiği için fiile -s takısı (gives) eklenir." },
        { en: "Who gave directions to tourists on the way to the airport?", pron: "huu geyv dıREKşınz tuu TURısts on dı vey tuu dı EİRport", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (veriyor) sorulduğu için 'gave' yerine 'gives' kullanılır." },
        { en: "Who are tourists given directions by on the way to the airport?", pron: "huu aar TURısts Gİvın dıREKşınz bay on dı vey tuu dı EİRport", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) sorudur; Türkçe soru ise Etken yapıdadır." }
      ],
      expTR: "Özneyi soran 'Who' sorularında 'do/does' kullanılmaz; doğrudan tekil Etken fiil 'gives' gelir.",
      expEN: "Subject 'Who' questions omit 'do/does' and directly take the singular active verb 'gives'.",
      expUA: "У питаннях до підмета зі словом «Who» допоміжне «do/does» не вживається — ставиться дієслово «gives»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Nesne Sorusu (Edilgen - What)",
      tr: "Uzun tren yolculuklarından sonra yolculara garda ne dağıtılır?",
      ua: "Що роздаю&#769;ть пасажи&#769;рам на вокза&#769;лі пі&#769;сля до&#769;вгих по&#769;їздок по&#769;тягом?",
      uaPron: "şço rozdaYUT pasaJIram na vokZAli PİSlya DOVhıh POyizdok POtyahom",
      correctIndex: 0,
      options: [
        { en: "What is handed out to passengers at the station after long train journeys?", pron: "vat iz HENdıd aut tuu PEsıncırz et dı STEYşın EFtır long treyn CÖÖRniiz", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "What does handed out to passengers at the station after long train journeys?", pron: "vat daz HENdıd aut tuu PEsıncırz et dı STEYşın EFtır long treyn CÖÖRniiz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'does' değil 'is' yardımcı fiili kullanılır." },
        { en: "What is hand out to passengers at the station after long train journeys?", pron: "vat iz hend aut tuu PEsıncırz et dı STEYşın EFtır long treyn CÖÖRniiz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'is' sonrasında fiilin 3. hâli (handed out) gelmelidir." },
        { en: "What was handed out to passengers at the station after long train journeys?", pron: "vat vaz HENdıd aut tuu PEsıncırz et dı STEYşın EFtır long treyn CÖÖRniiz", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (ne dağıtılır) sorulduğu için 'was' yerine 'is' gerekir." },
        { en: "What do station volunteers hand out to passengers after long train journeys?", pron: "vat duu STEYşın valınTİRZ hend aut tuu PEsıncırz EFtır long treyn CÖÖRniiz", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'istasyon gönüllüleri' eklenmiştir." }
      ],
      expTR: "Özneyi soran edilgen 'What' sorularında tekil yapıyla 'What + is + V3 (handed out)' kullanılır.",
      expEN: "In passive 'What' questions, use the singular passive 'What + is + V3 (handed out)'.",
      expUA: "У пасивних питаннях зі словом «What» використовується форма однини «What + is + V3 (handed out)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Günlük Nezaket ve Hal Hatır (Etken)",
      tr: "Mahalle bakkalı her sabah müşterilerine gülümseyerek hal hatır sorar.",
      ua: "Продаве&#769;ць у райо&#769;нній крамни&#769;ці щора&#769;нку з у&#769;смішкою пита&#769;є покупці&#769;в, як у них спра&#769;ви.",
      uaPron: "prodaVETS u raYONniy kramNItsi şçoRANku z USmişkoyu pıTAye pokupTSİv yak u nıh SPRAvı",
      correctIndex: 0,
      options: [
        { en: "The neighborhood grocer smiles and asks customers how they are every morning.", pron: "dı NEYbırhud GROUsır smaylz end esks KAStımırz hau dey aar EVri MORning", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "The neighborhood grocer is smiled and asked customers how they are every morning.", pron: "dı NEYbırhud GROUsır iz smayld end eskt KAStımırz hau dey aar EVri MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Bakkal eylemi yapan (etken) kişidir; 'is smiled' edilgen kalıbı yanlıştır." },
        { en: "The neighborhood grocer smile and ask customers how they are every morning.", pron: "dı NEYbırhud GROUsır smayl end esk KAStımırz hau dey aar EVri MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Tekil özne (grocer) için fiillere -s takısı (smiles / asks) eklenir." },
        { en: "The neighborhood grocer smiled and asked customers how they are every morning.", pron: "dı NEYbırhud GROUsır smayld end eskt KAStımırz hau dey aar EVri MORning", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every morning' geniş zaman alışkanlığı bildirir; geçmiş zaman kullanılmaz." },
        { en: "Customers are greeted with a smile by the grocer every morning.", pron: "KAStımırz aar GRİİtıd vid ı smayl bay dı GROUsır EVri MORning", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Tekil özne (the neighborhood grocer) eylemleri doğrudan yaptığı için geniş zamanda Etken fiiller 'smiles' ve 'asks' kullanılır.",
      expEN: "Since the singular subject 'the neighborhood grocer' performs the actions, use 'smiles' and 'asks'.",
      expUA: "Оскільки дію виконує підмет в однині «the neighborhood grocer», вживаються дієслова «smiles» та «asks»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Havaalanına giden otobüsler her on beş dakikada bir hareket ettirilir.",
      ua: "Авто&#769;буси до аеропо&#769;рту відправля&#769;ють ко&#769;жні п’ятна&#769;дцять хвили&#769;н.",
      uaPron: "avTObusı do aeroPORTu vidpravLYAyut KOJni pyatNADtsyat hvıLIN",
      correctIndex: 0,
      options: [
        { en: "Buses to the airport are dispatched every fifteen minutes.", pron: "BAsız tuu dı EİRport aar disPEÇT EVri fifTİİN Mİnıts", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Buses to the airport dispatch every fifteen minutes.", pron: "BAsız tuu dı EİRport disPEÇ EVri fifTİİN Mİnıts", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Otobüsler görevlilerce sefere çıkarılır; çoğul özneyle 'are dispatched' edilgen yapısı gerekir." },
        { en: "Buses to the airport is dispatched every fifteen minutes.", pron: "BAsız tuu dı EİRport iz disPEÇT EVri fifTİİN Mİnıts", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Buses' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "Buses to the airport were dispatched every fifteen minutes.", pron: "BAsız tuu dı EİRport vöör disPEÇT EVri fifTİİN Mİnıts", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Güncel tarife düzeni anlatıldığı için 'were' yerine 'are' kullanılır." },
        { en: "Dispatchers send buses to the airport every fifteen minutes.", pron: "disPEÇırz send BAsız tuu dı EİRport EVri fifTİİN Mİnıts", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'hareket memurları' yapılmıştır." }
      ],
      expTR: "Çoğul özne (buses) sefere çıkarılma eyleminden etkilendiği için 'are + V3 (dispatched)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'buses' receives the action, requiring 'are + V3 (dispatched)'.",
      expUA: "Підмет у множині «buses» зазнає дії, тому вживається «are + V3 (dispatched)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Zaman Sorusu (Etken - When)",
      tr: "Komşunun çocukları okuldan sonra parkta arkadaşlarıyla ne zaman oynuyor?",
      ua: "Коли&#769; ді&#769;ти сусі&#769;да гра&#769;ються з дру&#769;зями в па&#769;рку пі&#769;сля шко&#769;ли?",
      uaPron: "koLI Dİtı suSİda HRAyutsya z DRUzyamı v PARku PİSlya ŞKOlI",
      correctIndex: 0,
      options: [
        { en: "When do the neighbor's children play with their friends in the park after school?", pron: "ven duu dı NEYbırz ÇİLdrın pley vid deir frendz in dı park EFtır skuul", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "When are the neighbor's children play with their friends in the park after school?", pron: "ven aar dı NEYbırz ÇİLdrın pley vid deir frendz in dı park EFtır skuul", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'are' değil 'do' yardımcı fiili kullanılır." },
        { en: "When does the neighbor's children play with their friends in the park after school?", pron: "ven daz dı NEYbırz ÇİLdrın pley vid deir frendz in dı park EFtır skuul", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'children' düzensiz çoğul özne olduğu için 'does' yerine 'do' gerekir." },
        { en: "When did the neighbor's children play with their friends in the park after school?", pron: "ven did dı NEYbırz ÇİLdrın pley vid deir frendz in dı park EFtır skuul", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel alışkanlık (ne zaman oynuyor) sorulduğu için 'did' yerine 'do' kullanılır." },
        { en: "When are games played by the neighbor's children in the park after school?", pron: "ven aar geymz pleyd bay dı NEYbırz ÇİLdrın in dı park EFtır skuul", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Çoğul özne (the neighbor's children) oyun oynama eylemini yaptığı için geniş zaman Etken soruda 'When + do + özne + V1' kullanılır.",
      expEN: "Since the plural subject 'children' performs the action, use 'When + do + subject + V1'.",
      expUA: "Оскільки дію виконує підмет у множині «children», вживається «When + do + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Seçim Sorusu (Edilgen - Which)",
      tr: "Yağmurlu havalarda yolcuları korumak için hangi otobüs durakları yenilenir?",
      ua: "Які&#769; авто&#769;бусні зупи&#769;нки оновлю&#769;ють, щоб за&#769;хистити пасажи&#769;рів у дощову&#769; пого&#769;ду?",
      uaPron: "yaKİ avTObusni zuPINkı oNOVlyuyut şçob zahıSTItı pasaJİriv u doşçoVU poHOdu",
      correctIndex: 0,
      options: [
        { en: "Which bus stops are renewed to protect passengers in rainy weather?", pron: "viç bas staps aar riNUUD tuu prıTEKT PEsıncırz in REYni VEdır", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Which bus stops do renewed to protect passengers in rainy weather?", pron: "viç bas staps duu riNUUD tuu prıTEKT PEsıncırz in REYni VEdır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "Which bus stops are renew to protect passengers in rainy weather?", pron: "viç bas staps aar riNUU tuu prıTEKT PEsıncırz in REYni VEdır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (renewed) gelmelidir." },
        { en: "Which bus stops were renewed to protect passengers in rainy weather?", pron: "viç bas staps vöör riNUUD tuu prıTEKT PEsıncırz in REYni VEdır", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (yenilenir) sorulduğu için 'were' yerine 'are' gerekir." },
        { en: "Which bus stops does the city renew to protect passengers in rainy weather?", pron: "viç bas staps daz dı Sİti riNUU tuu prıTEKT PEsıncırz in REYni VEdır", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'belediye (the city)' eklenmiştir." }
      ],
      expTR: "Çoğul özne (which bus stops) yenilenme eyleminden etkilendiği için 'Which + çoğul isim + are + V3 (renewed)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'which bus stops' receives the action, requiring 'Which + plural noun + are + V3'.",
      expUA: "Підмет у множині «which bus stops» зазнає дії, тому вживається «Which + іменник + are + V3»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Yardımlaşma ve Seyahat (Etken)",
      tr: "Genç adam trende yaşlı kadına her zaman kendi yerini verir.",
      ua: "Молоди&#769;й чолові&#769;к у по&#769;тязі за&#769;вжди поступа&#769;ється свої&#769;м мі&#769;сцем лі&#769;тній жі&#769;нці.",
      uaPron: "moloDIY çoloVİK u POtyazi ZAVjdı postuPAyetsya svoYİM MİStsem LİTniy JİNtsi",
      correctIndex: 0,
      options: [
        { en: "The young man always gives his seat to the elderly woman on the train.", pron: "dı yang men OOLveyz givz hiz siit tuu dı ELdırli VUmın on dı treyn", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "The young man is always given his seat to the elderly woman on the train.", pron: "dı yang men iz OOLveyz Gİvın hiz siit tuu dı ELdırli VUmın on dı treyn", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Genç adam yerini veren (etken) kişidir; 'is given' anlamı bozar." },
        { en: "The young man always give his seat to the elderly woman on the train.", pron: "dı yang men OOLveyz giv hiz siit tuu dı ELdırli VUmın on dı treyn", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Tekil özne (man) için fiile -s takısı (gives) eklenir." },
        { en: "The young man always gave his seat to the elderly woman on the train.", pron: "dı yang men OOLveyz geyv hiz siit tuu dı ELdırli VUmın on dı treyn", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'always' geniş zaman alışkanlığı bildirir; 'gave' yerine 'gives' kullanılır." },
        { en: "His seat is always given to the elderly woman by the young man on the train.", pron: "hiz siit iz OOLveyz Gİvın tuu dı ELdırli VUmın bay dı yang men on dı treyn", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Doğru bir Edilgen (Passive) cümledir ancak özne 'onun yeri' yapılmıştır." }
      ],
      expTR: "Tekil özne (the young man) eylemi doğrudan yaptığı için geniş zamanda Etken fiil 'gives' kullanılır.",
      expEN: "Since the singular subject 'the young man' performs the action, use the active verb 'gives'.",
      expUA: "Оскільки дію виконує підмет в однині «the young man», вживається активне дієслово «gives»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Yolcuların rahat uyuması için gece trenlerinde ışıklar kısılır.",
      ua: "У нічни&#769;х по&#769;тягах приглу&#769;шують сві&#769;тло, щоб пасажи&#769;ри могли&#769; спокі&#769;йно спа&#769;ти.",
      uaPron: "u niçNIH POtyahah prıHLUşuyut SVİTlo şçob pasaJIrı mohLI spoKİYno SPAtı",
      correctIndex: 0,
      options: [
        { en: "The lights are dimmed on night trains so passengers can sleep comfortably.", pron: "dı layts aar dimd on nayt treynz sou PEsıncırz ken sliip KAMfırtıbli", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "The lights dim on night trains so passengers can sleep comfortably.", pron: "dı layts dim on nayt treynz sou PEsıncırz ken sliip KAMfırtıbli", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Işıklar görevlilerce kısılır; çoğul özneyle 'are dimmed' edilgen yapısı gerekir." },
        { en: "The lights is dimmed on night trains so passengers can sleep comfortably.", pron: "dı layts iz dimd on nayt treynz sou PEsıncırz ken sliip KAMfırtıbli", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'The lights' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "The lights were dimmed on night trains so passengers can sleep comfortably.", pron: "dı layts vöör dimd on nayt treynz sou PEsıncırz ken sliip KAMfırtıbli", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel uygulama (kısılır) anlatıldığı için 'were' yerine 'are' kullanılır." },
        { en: "Train attendants dim the lights on night trains so passengers can sleep.", pron: "treyn ıTENdınts dim dı layts on nayt treynz sou PEsıncırz ken sliip", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'tren görevlileri' yapılmıştır." }
      ],
      expTR: "Çoğul özne (the lights) kısılma eyleminden etkilendiği için 'are + V3 (dimmed)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'the lights' receives the action, requiring 'are + V3 (dimmed)'.",
      expUA: "Підмет у множині «the lights» зазнає дії, тому вживається «are + V3 (dimmed)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Sebep Sorusu (Etken - Why)",
      tr: "Yolcular feribota binerken neden can yeleklerini kontrol ediyor?",
      ua: "Чому&#769; пасажи&#769;ри перевіря&#769;ють рятува&#769;льні жиле&#769;ти, коли&#769; сіда&#769;ють на поро&#769;м?",
      uaPron: "çoMU pasaJIrı pereviRYAyut ryatuVALni jıLEtı koLI siDAyut na poROM",
      correctIndex: 0,
      options: [
        { en: "Why do passengers check their life jackets when they board the ferry?", pron: "vay duu PEsıncırz çek deir layf CEkıts ven dey boord dı FEri", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Why are passengers check their life jackets when they board the ferry?", pron: "vay aar PEsıncırz çek deir layf CEkıts ven dey boord dı FEri", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'are' değil 'do' yardımcı fiili kullanılır." },
        { en: "Why does passengers check their life jackets when they board the ferry?", pron: "vay daz PEsıncırz çek deir layf CEkıts ven dey boord dı FEri", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'passengers' çoğul özne olduğu için 'does' yerine 'do' gerekir." },
        { en: "Why did passengers check their life jackets when they board the ferry?", pron: "vay did PEsıncırz çek deir layf CEkıts ven dey boord dı FEri", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Yan cümle geniş zaman (board) olduğu için soruda 'did' yerine 'do' kullanılır." },
        { en: "Why are life jackets checked by passengers when they board the ferry?", pron: "vay aar layf CEkıts çekt bay PEsıncırz ven dey boord dı FEri", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Çoğul özne (passengers) kontrol etme eylemini yaptığı için geniş zaman Etken soruda 'Why + do + özne + V1' kullanılır.",
      expEN: "Since the plural subject 'passengers' performs the action, use 'Why + do + subject + V1'.",
      expUA: "Оскільки дію виконує підмет у множині «passengers», вживається «Why + do + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Yöntem Sorusu (Edilgen - How)",
      tr: "Havaalanında kayıp çocuklar aileleriyle nasıl buluşturulur?",
      ua: "Як в аеропорту&#769; загу&#769;блених діте&#769;й поверта&#769;ють до ї&#769;хніх сіме&#769;й?",
      uaPron: "yak v aeroporTU zaHUblenıh diTEY poverTAyut do YİHnih siMEY",
      correctIndex: 0,
      options: [
        { en: "How are lost children reunited with their families at the airport?", pron: "hau aar lost ÇİLdrın riiyuuNAYtıd vid deir FEMliiz et dı EİRport", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "How do lost children reunited with their families at the airport?", pron: "hau duu lost ÇİLdrın riiyuuNAYtıd vid deir FEMliiz et dı EİRport", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "How are lost children reunite with their families at the airport?", pron: "hau aar lost ÇİLdrın riiyuuNAYT vid deir FEMliiz et dı EİRport", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (reunited) gelmelidir." },
        { en: "How were lost children reunited with their families at the airport?", pron: "hau vöör lost ÇİLdrın riiyuuNAYtıd vid deir FEMliiz et dı EİRport", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel uygulama (nasıl buluşturulur) sorulduğu için 'were' yerine 'are' gerekir." },
        { en: "How does airport security reunite lost children with their families?", pron: "hau daz EİRport siKYUUrıti riiyuuNAYT lost ÇİLdrın vid deir FEMliiz", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'havaalanı güvenliği' eklenmiştir." }
      ],
      expTR: "Çoğul özne (lost children) buluşturulma eyleminden etkilendiği için 'How + are + özne + V3 (reunited)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'lost children' receives the action, requiring 'How + are + subject + V3 (reunited)'.",
      expUA: "Підмет у множині «lost children» зазнає дії, тому вживається «How + are + підмет + V3 (reunited)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Spor ve Takım Ruhu (Etken)",
      tr: "Antrenör her maçtan önce genç oyuncuları cesaretlendirir ve tebrik eder.",
      ua: "Тре&#769;нер пе&#769;ред ко&#769;жним ма&#769;тчем підбадьо&#769;рює та віта&#769;є молоди&#769;х гравці&#769;в.",
      uaPron: "TREner PEred KOJnım MATçem pidbaDYOruye ta viTAye moloDIH hravTSİv",
      correctIndex: 0,
      options: [
        { en: "The coach encourages and congratulates the young players before every match.", pron: "dı kouç inKÖRicız end kınGREculEyts dı yang PLEYırz biFOR EVri meç", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "The coach is encouraged and congratulated the young players before every match.", pron: "dı kouç iz inKÖRicd end kınGREculEytıd dı yang PLEYırz biFOR EVri meç", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Antrenör cesaretlendiren (etken) kişidir; 'is encouraged' anlamı bozar." },
        { en: "The coach encourage and congratulate the young players before every match.", pron: "dı kouç inKÖRic end kınGREculEyt dı yang PLEYırz biFOR EVri meç", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Tekil özne (coach) için fiillere -s takısı eklenmelidir." },
        { en: "The coach encouraged and congratulated the young players before every match.", pron: "dı kouç inKÖRicd end kınGREculEytıd dı yang PLEYırz biFOR EVri meç", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'before every match' geniş zaman alışkanlığı bildirir; geçmiş zaman kullanılmaz." },
        { en: "The young players are encouraged and congratulated by the coach before every match.", pron: "dı yang PLEYırz aar inKÖRicd end kınGREculEytıd bay dı kouç biFOR EVri meç", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Doğru bir Edilgen (Passive) cümledir ancak özne 'genç oyuncular' yapılmıştır." }
      ],
      expTR: "Tekil özne (the coach) eylemleri doğrudan yaptığı için geniş zamanda Etken fiiller 'encourages' ve 'congratulates' kullanılır.",
      expEN: "Since the singular subject 'the coach' performs the actions, use 'encourages' and 'congratulates'.",
      expUA: "Оскільки дію виконує підмет в однині «the coach», вживаються дієслова «encourages» та «congratulates»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Yolcuların üşümemesi için kışın tren vagonları güzelce ısıtılır.",
      ua: "Узи&#769;мку ваго&#769;ни по&#769;тяга до&#769;бре обігріва&#769;ють, щоб пасажи&#769;ри не ме&#769;рзли.",
      uaPron: "uZIMku vaHOnı POtyaha DObre obihriVAyut şçob pasaJIrı ne MERzlı",
      correctIndex: 0,
      options: [
        { en: "Train cars are heated well in winter so passengers do not feel cold.", pron: "treyn kaarz aar Hİİtıd vel in VİNtır sou PEsıncırz duu nat fiil kould", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Train cars heat well in winter so passengers do not feel cold.", pron: "treyn kaarz hiit vel in VİNtır sou PEsıncırz duu nat fiil kould", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Vagonlar kendi kendini ısıtmaz; çoğul özneyle 'are heated' edilgen yapısı gerekir." },
        { en: "Train cars is heated well in winter so passengers do not feel cold.", pron: "treyn kaarz iz Hİİtıd vel in VİNtır sou PEsıncırz duu nat fiil kould", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Train cars' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "Train cars were heated well in winter so passengers do not feel cold.", pron: "treyn kaarz vöör Hİİtıd vel in VİNtır sou PEsıncırz duu nat fiil kould", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel uygulama (ısıtılır) anlatıldığı için 'were' yerine 'are' kullanılır." },
        { en: "The train staff heats the cars well in winter so passengers stay warm.", pron: "dı treyn stef hiits dı kaarz vel in VİNtır sou PEsıncırz stey vorm", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'tren personeli' yapılmıştır." }
      ],
      expTR: "Çoğul özne (train cars) ısıtılma eyleminden etkilendiği için 'are + V3 (heated)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'train cars' receives the action, requiring 'are + V3 (heated)'.",
      expUA: "Підмет у множині «train cars» зазнає дії, тому вживається «are + V3 (heated)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Kişi Sorusu (Etken - Who)",
      tr: "Havaalanında yaşlı yolcuların valizlerini arabaya kim yüklüyor?",
      ua: "Хто заванта&#769;жує валі&#769;зи лі&#769;тніх пасажи&#769;рів у маши&#769;ну в аеропорту&#769;?",
      uaPron: "hto zavanTAjuye vaLİzı LİTnih pasaJİriv u maŞInu v aeroporTU",
      correctIndex: 0,
      options: [
        { en: "Who loads the suitcases of elderly passengers into the car at the airport?", pron: "huu loudz dı SUUTkeysız av ELdırli PEsıncırz INtuu dı kaar et dı EİRport", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Who is load the suitcases of elderly passengers into the car at the airport?", pron: "huu iz loud dı SUUTkeysız av ELdırli PEsıncırz INtuu dı kaar et dı EİRport", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Etken geniş zaman sorusunda 'is' yardımcı fiili kullanılmaz." },
        { en: "Who load the suitcases of elderly passengers into the car at the airport?", pron: "huu loud dı SUUTkeysız av ELdırli PEsıncırz INtuu dı kaar et dı EİRport", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Who' tekil özne kabul edildiği için fiile -s takısı (loads) eklenir." },
        { en: "Who loaded the suitcases of elderly passengers into the car at the airport?", pron: "huu LOUdıd dı SUUTkeysız av ELdırli PEsıncırz INtuu dı kaar et dı EİRport", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (yüklüyor) sorulduğu için 'loaded' yerine 'loads' kullanılır." },
        { en: "Who are the suitcases of elderly passengers loaded by at the airport?", pron: "huu aar dı SUUTkeysız av ELdırli PEsıncırz LOUdıd bay et dı EİRport", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) sorudur; Türkçe soru ise Etken yapıdadır." }
      ],
      expTR: "Özneyi soran 'Who' sorularında 'do/does' kullanılmaz; doğrudan tekil Etken fiil 'loads' gelir.",
      expEN: "Subject 'Who' questions omit 'do/does' and directly take the singular active verb 'loads'.",
      expUA: "У питаннях до підмета зі словом «Who» допоміжне «do/does» не вживається — ставиться дієслово «loads»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Nesne Sorusu (Edilgen - What)",
      tr: "Mahalle şenliğinde çocuklara ödül olarak ne verilir?",
      ua: "Що даю&#769;ть ді&#769;тям як нагоро&#769;ду на райо&#769;нному свя&#769;ті?",
      uaPron: "şço daYUT Dİtyam yak nahoROdu na raYONnomu SVYAti",
      correctIndex: 0,
      options: [
        { en: "What is given to children as a prize at the neighborhood festival?", pron: "vat iz Gİvın tuu ÇİLdrın ez ı prayz et dı NEYbırhud FEStıvıl", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "What does given to children as a prize at the neighborhood festival?", pron: "vat daz Gİvın tuu ÇİLdrın ez ı prayz et dı NEYbırhud FEStıvıl", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'does' değil 'is' yardımcı fiili kullanılır." },
        { en: "What is give to children as a prize at the neighborhood festival?", pron: "vat iz giv tuu ÇİLdrın ez ı prayz et dı NEYbırhud FEStıvıl", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'is' sonrasında fiilin 3. hâli (given) gelmelidir." },
        { en: "What was given to children as a prize at the neighborhood festival?", pron: "vat vaz Gİvın tuu ÇİLdrın ez ı prayz et dı NEYbırhud FEStıvıl", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (ne verilir) sorulduğu için 'was' yerine 'is' gerekir." },
        { en: "What do organizers give to children as a prize at the festival?", pron: "vat duu ORgınayzırz giv tuu ÇİLdrın ez ı prayz et dı FEStıvıl", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'organizatörler' eklenmiştir." }
      ],
      expTR: "Özneyi soran edilgen 'What' sorularında tekil yapıyla 'What + is + V3 (given)' kullanılır.",
      expEN: "In passive 'What' questions, use the singular passive 'What + is + V3 (given)'.",
      expUA: "У пасивних питаннях зі словом «What» використовується форма однини «What + is + V3 (given)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Ev ve Komşuluk (Etken)",
      tr: "Komşumuz seyahate çıktığında çiçeklerini her gün ben sularım.",
      ua: "Коли&#769; наш сусі&#769;д ї&#769;де в по&#769;дорож, я щодня&#769; полива&#769;ю його&#769; кві&#769;ти.",
      uaPron: "koLI naş suSİD Yİde v POdoroj ya şçoDNYA polıVAyu yoHO KVİtı",
      correctIndex: 0,
      options: [
        { en: "When our neighbor goes on a trip, I water his flowers every day.", pron: "ven aur NEYbır gouz on ı trip ay VOdır hiz FLAUırz EVri dey", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "When our neighbor goes on a trip, I am watered his flowers every day.", pron: "ven aur NEYbır gouz on ı trip ay em VOdırd hiz FLAUırz EVri dey", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Sulama işini yapan özne 'ben (I)' olduğum için 'am watered' edilgen kalıbı yanlıştır." },
        { en: "When our neighbor goes on a trip, I waters his flowers every day.", pron: "ven aur NEYbır gouz on ı trip ay VOdırz hiz FLAUırz EVri dey", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'I' öznesi ile geniş zamanda fiile -s takısı eklenmez." },
        { en: "When our neighbor goes on a trip, I watered his flowers every day.", pron: "ven aur NEYbır gouz on ı trip ay VOdırd hiz FLAUırz EVri dey", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Yan cümle geniş zaman (goes) olduğu için 'watered' yerine 'water' kullanılır." },
        { en: "When our neighbor goes on a trip, his flowers are watered by me every day.", pron: "ven aur NEYbır gouz on ı trip hiz FLAUırz aar VOdırd bay mii EVri dey", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Doğru bir Edilgen (Passive) cümledir ancak özne 'çiçekleri' yapılmıştır." }
      ],
      expTR: "Özne 'I' sulama eylemini bizzat yaptığı için geniş zamanda yalın Etken fiil 'water' kullanılır.",
      expEN: "Since the subject 'I' performs the action directly, use the base active verb 'water'.",
      expUA: "Оскільки дію виконує безпосередньо підмет «I», вживається активне дієслово «water»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Sabah feribotunda tüm yolculara taze simit ve çay sunulur.",
      ua: "На ра&#769;нковому поро&#769;мі всім пасажи&#769;рам пропону&#769;ють сві&#769;жі бу&#769;блики та чай.",
      uaPron: "na RANkovomu poROmi vsim pasaJIram propoNUyut SVİji BUblıkı ta çay",
      correctIndex: 0,
      options: [
        { en: "Fresh bagels and tea are offered to all passengers on the morning ferry.", pron: "freş BEYgılz end tii aar Ofırd tuu ool PEsıncırz on dı MORning FEri", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Fresh bagels and tea offer to all passengers on the morning ferry.", pron: "freş BEYgılz end tii Ofır tuu ool PEsıncırz on dı MORning FEri", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Simit ve çay kendi kendini sunmaz; çoğul özneyle 'are offered' edilgen yapısı gerekir." },
        { en: "Fresh bagels and tea is offered to all passengers on the morning ferry.", pron: "freş BEYgılz end tii iz Ofırd tuu ool PEsıncırz on dı MORning FEri", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Fresh bagels and tea' çoğul özne olduğu için 'is' yerine 'are' kullanılır." },
        { en: "Fresh bagels and tea were offered to all passengers on the morning ferry.", pron: "freş BEYgılz end tii vöör Ofırd tuu ool PEsıncırz on dı MORning FEri", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel uygulama (sunulur) anlatıldığı için 'were' yerine 'are' kullanılır." },
        { en: "The ferry cafe offers fresh bagels and tea to all passengers in the morning.", pron: "dı FEri keFEY Ofırz freş BEYgılz end tii tuu ool PEsıncırz in dı MORning", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'feribot kafesi' yapılmıştır." }
      ],
      expTR: "Çoğul özne (fresh bagels and tea) sunulma eyleminden etkilendiği için 'are + V3 (offered)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'fresh bagels and tea' receives the action, requiring 'are + V3 (offered)'.",
      expUA: "Підмет у множині «fresh bagels and tea» зазнає дії, тому вживається «are + V3 (offered)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Yer Sorusu (Etken - Where)",
      tr: "Yolcular tren gelmeden önce biletlerini nereden alıyor?",
      ua: "Де пасажи&#769;ри купу&#769;ють квитки&#769; пе&#769;ред прибуття&#769;м по&#769;тяга?",
      uaPron: "de pasaJIrı kuPUyut kvıtKI PEred prıbutTYAM POtyaha",
      correctIndex: 0,
      options: [
        { en: "Where do passengers buy their tickets before the train arrives?", pron: "veer duu PEsıncırz bay deir Tİkıts biFOR dı treyn ıRAYVZ", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Where are passengers buy their tickets before the train arrives?", pron: "veer aar PEsıncırz bay deir Tİkıts biFOR dı treyn ıRAYVZ", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'are' değil 'do' yardımcı fiili kullanılır." },
        { en: "Where does passengers buy their tickets before the train arrives?", pron: "veer daz PEsıncırz bay deir Tİkıts biFOR dı treyn ıRAYVZ", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'passengers' çoğul özne olduğu için 'does' yerine 'do' gerekir." },
        { en: "Where did passengers buy their tickets before the train arrives?", pron: "veer did PEsıncırz bay deir Tİkıts biFOR dı treyn ıRAYVZ", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Yan cümle geniş zaman (arrives) olduğu için soruda 'did' yerine 'do' kullanılır." },
        { en: "Where are train tickets bought by passengers before the train arrives?", pron: "veer aar treyn Tİkıts boot bay PEsıncırz biFOR dı treyn ıRAYVZ", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Çoğul özne (passengers) bilet alma eylemini yaptığı için geniş zaman Etken soruda 'Where + do + özne + V1' kullanılır.",
      expEN: "Since the plural subject 'passengers' performs the action, use 'Where + do + subject + V1'.",
      expUA: "Оскільки дію виконує підмет у множині «passengers», вживається «Where + do + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Zaman Sorusu (Edilgen - When)",
      tr: "Havaalanı bekleme salonları her gün ne zaman temizlenir?",
      ua: "Коли&#769; щодня&#769; прибира&#769;ють за&#769;ли очі&#769;кування в аеропорту&#769;?",
      uaPron: "koLI şçoDNYA prıbıRAyut ZAlı oÇİkuvannya v aeroporTU",
      correctIndex: 0,
      options: [
        { en: "When are the airport waiting lounges cleaned every day?", pron: "ven aar dı EİRport VEYting LAUNCız kliind EVri dey", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "When do the airport waiting lounges cleaned every day?", pron: "ven duu dı EİRport VEYting LAUNCız kliind EVri dey", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "When are the airport waiting lounges clean every day?", pron: "ven aar dı EİRport VEYting LAUNCız kliin EVri dey", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (cleaned) gelmelidir." },
        { en: "When were the airport waiting lounges cleaned every day?", pron: "ven vöör dı EİRport VEYting LAUNCız kliind EVri dey", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every day' geniş zaman alışkanlığı bildirir; 'were' yerine 'are' gerekir." },
        { en: "When do cleaners clean the airport waiting lounges every day?", pron: "ven duu KLİİnırz kliin dı EİRport VEYting LAUNCız EVri dey", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'temizlik görevlileri' eklenmiştir." }
      ],
      expTR: "Çoğul özne (the airport waiting lounges) temizlenme eyleminden etkilendiği için 'When + are + özne + V3 (cleaned)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'waiting lounges' receives the action, requiring 'When + are + subject + V3'.",
      expUA: "Підмет у множині «waiting lounges» зазнає дії, тому вживається «When + are + підмет + V3»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Spor ve Sağlıklı Yaşam (Etken)",
      tr: "Komşumuz her sabah spor salonuna gitmeden önce iki bardak su içer.",
      ua: "Наш сусі&#769;д щора&#769;нку п’є дві скля&#769;нки води&#769; пе&#769;ред тим, як піти&#769; в спортза&#769;л.",
      uaPron: "naş suSİD şçoRANku pye dvi SKLYANkı voDI PEred tım yak piTI v sportZAL",
      correctIndex: 0,
      options: [
        { en: "Our neighbor drinks two glasses of water every morning before going to the gym.", pron: "aur NEYbır drinks tuu GLEsız av VOdır EVri MORning biFOR GOUing tuu dı cim", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Our neighbor is drunk two glasses of water every morning before going to the gym.", pron: "aur NEYbır iz drank tuu GLEsız av VOdır EVri MORning biFOR GOUing tuu dı cim", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Komşumuz suyu içen (etken) kişidir; 'is drunk' edilgen kalıbı yanlıştır." },
        { en: "Our neighbor drink two glasses of water every morning before going to the gym.", pron: "aur NEYbır drink tuu GLEsız av VOdır EVri MORning biFOR GOUing tuu dı cim", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Tekil özne (neighbor) için fiile -s takısı (drinks) eklenir." },
        { en: "Our neighbor drank two glasses of water every morning before going to the gym.", pron: "aur NEYbır drenk tuu GLEsız av VOdır EVri MORning biFOR GOUing tuu dı cim", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every morning' geniş zaman alışkanlığı bildirir; 'drank' yerine 'drinks' kullanılır." },
        { en: "Two glasses of water are drunk by our neighbor every morning before the gym.", pron: "tuu GLEsız av VOdır aar drank bay aur NEYbır EVri MORning biFOR dı cim", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya dönüştürülmüş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Tekil özne (our neighbor) eylemi doğrudan yaptığı için geniş zamanda Etken fiil 'drinks' kullanılır.",
      expEN: "Since the singular subject 'our neighbor' performs the action, use the active verb 'drinks'.",
      expUA: "Оскільки дію виконує підмет в однині «our neighbor», вживається активне дієслово «drinks»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Yolcuların rahat etmesi için şehir otobüslerinde duraklar sesli anons edilir.",
      ua: "Для зру&#769;чності пасажи&#769;рів зупи&#769;нки в міськи&#769;х авто&#769;бусах оголо&#769;шують вго&#769;лос.",
      uaPron: "dlya ZRUÇnosti pasaJİriv zuPINkı v misKIH avTObusah ohoLOşuyut VHOlos",
      correctIndex: 0,
      options: [
        { en: "Bus stops are announced aloud on city buses for the comfort of passengers.", pron: "bas staps aar ıNAUNST ıLAUD on Sİti BAsız for dı KAMfırt av PEsıncırz", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Bus stops announce aloud on city buses for the comfort of passengers.", pron: "bas staps ıNAUNS ıLAUD on Sİti BAsız for dı KAMfırt av PEsıncırz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Duraklar kendi kendini anons etmez; çoğul özneyle 'are announced' edilgen yapısı gerekir." },
        { en: "Bus stops is announced aloud on city buses for the comfort of passengers.", pron: "bas staps iz ıNAUNST ıLAUD on Sİti BAsız for dı KAMfırt av PEsıncırz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Bus stops' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "Bus stops were announced aloud on city buses for the comfort of passengers.", pron: "bas staps vöör ıNAUNST ıLAUD on Sİti BAsız for dı KAMfırt av PEsıncırz", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel uygulama (anons edilir) anlatıldığı için 'were' yerine 'are' kullanılır." },
        { en: "The bus system announces stops aloud for the comfort of passengers.", pron: "dı bas SİStım ıNAUNsız staps ıLAUD for dı KAMfırt av PEsıncırz", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'otobüs sistemi' yapılmıştır." }
      ],
      expTR: "Çoğul özne (bus stops) anons edilme eyleminden etkilendiği için 'are + V3 (announced)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'bus stops' receives the action, requiring 'are + V3 (announced)'.",
      expUA: "Підмет у множині «bus stops» зазнає дії, тому вживається «are + V3 (announced)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Sebep Sorusu (Etken - Why)",
      tr: "Yolcular uçak kalkmadan önce telefonlarını neden uçak moduna alıyor?",
      ua: "Чому&#769; пасажи&#769;ри перемика&#769;ють свої&#769; телефо&#769;ни в режи&#769;м польо&#769;ту пе&#769;ред зльо&#769;том?",
      uaPron: "çoMU pasaJIrı peremıKAyut svoYİ teleFOnı v reJIM poLYOtu PEred ZLYOtom",
      correctIndex: 0,
      options: [
        { en: "Why do passengers put their phones in airplane mode before takeoff?", pron: "vay duu PEsıncırz put deir founz in EİRpleyn moud biFOR TEYKof", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Why are passengers put their phones in airplane mode before takeoff?", pron: "vay aar PEsıncırz put deir founz in EİRpleyn moud biFOR TEYKof", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'are' değil 'do' yardımcı fiili kullanılır." },
        { en: "Why does passengers put their phones in airplane mode before takeoff?", pron: "vay daz PEsıncırz put deir founz in EİRpleyn moud biFOR TEYKof", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'passengers' çoğul özne olduğu için 'does' yerine 'do' gerekir." },
        { en: "Why did passengers put their phones in airplane mode before takeoff?", pron: "vay did PEsıncırz put deir founz in EİRpleyn moud biFOR TEYKof", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel kural (alıyor) sorulduğu için 'did' yerine 'do' kullanılır." },
        { en: "Why are passenger phones put in airplane mode before takeoff?", pron: "vay aar PEsıncır founz put in EİRpleyn moud biFOR TEYKof", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Çoğul özne (passengers) eylemi doğrudan yaptığı için geniş zaman Etken soruda 'Why + do + özne + V1' kullanılır.",
      expEN: "Since the plural subject 'passengers' performs the action, use 'Why + do + subject + V1'.",
      expUA: "Оскільки дію виконує підмет у множині «passengers», вживається «Why + do + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Kişi Sorusu (Edilgen - Who ... by)",
      tr: "Yaralı sokak hayvanları mahallemizde kimin tarafından tedavi edilir?",
      ua: "Ким ліку&#769;ють пора&#769;нених ву&#769;личних твари&#769;н у на&#769;шому райо&#769;ні?",
      uaPron: "kım liKUyut poRAnenıh VUlıçnıh tvaRIN u NAşomu raYOni",
      correctIndex: 0,
      options: [
        { en: "Who are injured street animals treated by in our neighborhood?", pron: "huu aar İNcırd striit Enımıls TRİİtıd bay in aur NEYbırhud", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Who do injured street animals treated by in our neighborhood?", pron: "huu duu İNcırd striit Enımıls TRİİtıd bay in aur NEYbırhud", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "Who are injured street animals treat by in our neighborhood?", pron: "huu aar İNcırd striit Enımıls triit bay in aur NEYbırhud", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (treated) gelmelidir." },
        { en: "Who were injured street animals treated by in our neighborhood?", pron: "huu vöör İNcırd striit Enımıls TRİİtıd bay in aur NEYbırhud", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (tedavi edilir) sorulduğu için 'were' yerine 'are' gerekir." },
        { en: "Who treats injured street animals in our neighborhood?", pron: "huu triits İNcırd striit Enımıls in aur NEYbırhud", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) sorudur (kim tedavi eder); Türkçe soru ise Edilgendir." }
      ],
      expTR: "'Kimin tarafından' anlamındaki geniş zaman edilgen soru çoğul özneyle 'Who + are + özne + V3 (treated) + by' şeklinde kurulur.",
      expEN: "To ask 'by whom' in the present passive with a plural subject, use 'Who + are + subject + V3 (treated) + by'.",
      expUA: "Щоб запитати «ким» у теперішньому пасивному стані з множиною, вживається «Who + are + підмет + V3 (treated) + by»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Dostluk ve Dayanışma (Etken)",
      tr: "Kardeşim ve arkadaşları her hafta sonu huzurevindeki yaşlıları ziyaret eder.",
      ua: "Мій брат і його&#769; дру&#769;зі щовихідни&#769;х відві&#769;дують лі&#769;тніх люде&#769;й у будин&#769;ку престарі&#769;лих.",
      uaPron: "miy brat i yoHO DRUzi şçovıhidNIH vidVİduyut LİTnih lyuDEY u buDINku prestaRİlıh",
      correctIndex: 0,
      options: [
        { en: "My brother and his friends visit the elderly people at the nursing home every weekend.", pron: "may BRADır end hiz frendz Vİzıt dı ELdırli Pİİpıl et dı NÖRsing houm EVri VİİKend", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "My brother and his friends are visited the elderly people at the nursing home every weekend.", pron: "may BRADır end hiz frendz aar Vİzıtıd dı ELdırli Pİİpıl et dı NÖRsing houm EVri VİİKend", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Ziyaret eden özne çoğul olarak başta yer aldığı için 'are visited' edilgen kalıbı yanlıştır." },
        { en: "My brother and his friends visits the elderly people at the nursing home every weekend.", pron: "may BRADır end hiz frendz Vİzıts dı ELdırli Pİİpıl et dı NÖRsing houm EVri VİİKend", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'My brother and his friends' çoğul özne olduğu için fiile -s takısı eklenmez." },
        { en: "My brother and his friends visited the elderly people at the nursing home every weekend.", pron: "may BRADır end hiz frendz Vİzıtıd dı ELdırli Pİİpıl et dı NÖRsing houm EVri VİİKend", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every weekend' geniş zaman alışkanlığı bildirir; 'visited' yerine 'visit' kullanılır." },
        { en: "The elderly people at the nursing home are visited by my brother and his friends every weekend.", pron: "dı ELdırli Pİİpıl et dı NÖRsing houm aar Vİzıtıd bay may BRADır end hiz frendz EVri VİİKend", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Doğru bir Edilgen (Passive) cümledir ancak özne 'yaşlı insanlar' yapılmıştır." }
      ],
      expTR: "Çoğul özne (My brother and his friends) ziyaret eylemini doğrudan yaptığı için geniş zamanda yalın Etken fiil 'visit' kullanılır.",
      expEN: "Since the plural subject 'My brother and his friends' performs the action, use the base active verb 'visit'.",
      expUA: "Оскільки дію виконує підмет у множині «My brother and his friends», вживається активне дієслово «visit»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Uzun feribot yolculuklarında çocuklara boyama kitapları dağıtılır.",
      ua: "Під час до&#769;вгих по&#769;їздок поро&#769;мом ді&#769;тям роздаю&#769;ть розмальо&#769;вки.",
      uaPron: "pid ças DOVhıh POyizdok poROmom Dİtyam rozdaYUT rozmaLYOVkı",
      correctIndex: 0,
      options: [
        { en: "Coloring books are given out to children on long ferry rides.", pron: "KAlıring buks aar Gİvın aut tuu ÇİLdrın on long FEri raydz", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Coloring books give out to children on long ferry rides.", pron: "KAlıring buks giv aut tuu ÇİLdrın on long FEri raydz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Boyama kitapları kendi kendini dağıtmaz; çoğul özneyle 'are given out' edilgen yapısı gerekir." },
        { en: "Coloring books is given out to children on long ferry rides.", pron: "KAlıring buks iz Gİvın aut tuu ÇİLdrın on long FEri raydz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Coloring books' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "Coloring books were given out to children on long ferry rides.", pron: "KAlıring buks vöör Gİvın aut tuu ÇİLdrın on long FEri raydz", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel uygulama (dağıtılır) anlatıldığı için 'were' yerine 'are' kullanılır." },
        { en: "Ferry staff members give out coloring books to children on long rides.", pron: "FEri stef MEMbırz giv aut KAlıring buks tuu ÇİLdrın on long raydz", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'feribot personeli' yapılmıştır." }
      ],
      expTR: "Çoğul özne (coloring books) dağıtılma eyleminden etkilendiği için 'are + V3 (given out)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'coloring books' receives the action, requiring 'are + V3 (given out)'.",
      expUA: "Підмет у множині «coloring books» зазнає дії, тому вживається «are + V3 (given out)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Yöntem Sorusu (Etken - How)",
      tr: "Yolcular büyük tren garında doğru peronu kolayca nasıl buluyor?",
      ua: "Як пасажи&#769;ри ле&#769;гко знахо&#769;дять пра&#769;вильну платфо&#769;рму на вели&#769;кому вокза&#769;лі?",
      uaPron: "yak pasaJIrı LEHko znaHOdyat PRAvılnu platFORmu na veLIkomu vokZAli",
      correctIndex: 0,
      options: [
        { en: "How do passengers easily find the right platform at the big train station?", pron: "hau duu PEsıncırz İİzıli faynd dı rayt PLETform et dı big treyn STEYşın", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "How are passengers easily find the right platform at the big train station?", pron: "hau aar PEsıncırz İİzıli faynd dı rayt PLETform et dı big treyn STEYşın", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'are' değil 'do' yardımcı fiili kullanılır." },
        { en: "How does passengers easily find the right platform at the big train station?", pron: "hau daz PEsıncırz İİzıli faynd dı rayt PLETform et dı big treyn STEYşın", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'passengers' çoğul özne olduğu için 'does' yerine 'do' gerekir." },
        { en: "How did passengers easily find the right platform at the big train station?", pron: "hau did PEsıncırz İİzıli faynd dı rayt PLETform et dı big treyn STEYşın", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (nasıl buluyor) sorulduğu için 'did' yerine 'do' kullanılır." },
        { en: "How is the right platform easily found by passengers at the big train station?", pron: "hau iz dı rayt PLETform İİzıli faund bay PEsıncırz et dı big treyn STEYşın", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Çoğul özne (passengers) bulma eylemini yaptığı için geniş zaman Etken soruda 'How + do + özne + V1' kullanılır.",
      expEN: "Since the plural subject 'passengers' performs the action, use 'How + do + subject + V1'.",
      expUA: "Оскільки дію виконує підмет у множині «passengers», вживається «How + do + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Yer Sorusu (Edilgen - Where)",
      tr: "Havaalanına gitmek için taksi fişleri terminal çıkışında nerede verilir?",
      ua: "Де на ви&#769;ході з терміна&#769;лу видаю&#769;ть квита&#769;нції на таксі&#769;?",
      uaPron: "de na VIhodi z termiNAlu vıdaYUT kvıTANtsiyi na takSİ",
      correctIndex: 0,
      options: [
        { en: "Where are taxi receipts issued at the terminal exit?", pron: "veer aar TEKsi riSİİTS İŞuud et dı TÖRmınıl EGzıt", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Where do taxi receipts issued at the terminal exit?", pron: "veer duu TEKsi riSİİTS İŞuud et dı TÖRmınıl EGzıt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "Where are taxi receipts issue at the terminal exit?", pron: "veer aar TEKsi riSİİTS İŞuu et dı TÖRmınıl EGzıt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (issued) gelmelidir." },
        { en: "Where were taxi receipts issued at the terminal exit?", pron: "veer vöör TEKsi riSİİTS İŞuud et dı TÖRmınıl EGzıt", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel düzen (verilir) sorulduğu için 'were' yerine 'are' gerekir." },
        { en: "Where do taxi stand officers issue receipts at the terminal exit?", pron: "veer duu TEKsi stend Ofısırz İŞuu riSİİTS et dı TÖRmınıl EGzıt", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'taksi durağı görevlileri' eklenmiştir." }
      ],
      expTR: "Çoğul özne (taxi receipts) verildiği için 'Where + are + özne + V3 (issued)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'taxi receipts' is issued by staff, requiring 'Where + are + subject + V3 (issued)'.",
      expUA: "Підмет у множині «taxi receipts» видається працівниками, тому вживається «Where + are + підмет + V3 (issued)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Aile ve Sabah Rutini (Etken)",
      tr: "Kız kardeşim her sabah otobüs durağına yürürken neşeli şarkılar söyler.",
      ua: "Моя&#769; сестра&#769; щора&#769;нку співа&#769;є весе&#769;лі пісні&#769;, коли&#769; йде до авто&#769;бусної зупи&#769;нки.",
      uaPron: "moYA sesTRA şçoRANku spiVAye veSEli pisNİ koLI yde do avTObusnoyi zuPINkı",
      correctIndex: 0,
      options: [
        { en: "My sister sings cheerful songs every morning while walking to the bus stop.", pron: "may SİStır singz ÇİİRfıl songz EVri MORning vayl VOOking tuu dı bas stap", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "My sister is sung cheerful songs every morning while walking to the bus stop.", pron: "may SİStır iz sang ÇİİRfıl songz EVri MORning vayl VOOking tuu dı bas stap", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Kız kardeşim şarkıyı söyleyen (etken) kişidir; 'is sung' anlamı bozar." },
        { en: "My sister sing cheerful songs every morning while walking to the bus stop.", pron: "may SİStır sing ÇİİRfıl songz EVri MORning vayl VOOking tuu dı bas stap", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Tekil özne (my sister) için fiile -s takısı (sings) eklenir." },
        { en: "My sister sang cheerful songs every morning while walking to the bus stop.", pron: "may SİStır seng ÇİİRfıl songz EVri MORning vayl VOOking tuu dı bas stap", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every morning' geniş zaman alışkanlığı bildirir; 'sang' yerine 'sings' kullanılır." },
        { en: "Cheerful songs are sung by my sister every morning on her way to the bus stop.", pron: "ÇİİRfıl songz aar sang bay may SİStır EVri MORning on hör vey tuu dı bas stap", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Doğru bir Edilgen (Passive) cümledir ancak özne 'neşeli şarkılar' yapılmıştır." }
      ],
      expTR: "Tekil özne (my sister) eylemi doğrudan yaptığı için geniş zamanda Etken fiil 'sings' kullanılır.",
      expEN: "Since the singular subject 'my sister' performs the action, use the active verb 'sings'.",
      expUA: "Оскільки дію виконує підмет в однині «my sister», вживається активне дієслово «sings»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Yolcuların sağlığı için tüm uçak kabinleri her uçuş arasında havalandırılır.",
      ua: "Зара&#769;ди здоро&#769;в’я пасажи&#769;рів усі&#769; сало&#769;ни літакі&#769;в прові&#769;трюють між ко&#769;жним ре&#769;йсом.",
      uaPron: "zaRAdı zdoROVya pasaJİriv uSİ saLOnı litaKİV proVİTryuyut mij KOJnım REYsom",
      correctIndex: 0,
      options: [
        { en: "All airplane cabins are aired out between flights for the health of passengers.", pron: "ool EİRpleyn KEbınz aar eird aut biTVİİN flayts for dı helth av PEsıncırz", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "All airplane cabins air out between flights for the health of passengers.", pron: "ool EİRpleyn KEbınz eir aut biTVİİN flayts for dı helth av PEsıncırz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Kabinler kendi kendini havalandırmaz; çoğul özneyle 'are aired out' edilgen yapısı gerekir." },
        { en: "All airplane cabins is aired out between flights for the health of passengers.", pron: "ool EİRpleyn KEbınz iz eird aut biTVİİN flayts for dı helth av PEsıncırz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'All airplane cabins' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "All airplane cabins were aired out between flights for the health of passengers.", pron: "ool EİRpleyn KEbınz vöör eird aut biTVİİN flayts for dı helth av PEsıncırz", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel uygulama (havalandırılır) anlatıldığı için 'were' yerine 'are' kullanılır." },
        { en: "Ground teams air out all airplane cabins between flights for passenger health.", pron: "graund tiimz eir aut ool EİRpleyn KEbınz biTVİİN flayts for PEsıncır helth", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'yer ekipleri' yapılmıştır." }
      ],
      expTR: "Çoğul özne (all airplane cabins) havalandırılma eyleminden etkilendiği için 'are + V3 (aired out)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'all airplane cabins' receives the action, requiring 'are + V3 (aired out)'.",
      expUA: "Підмет у множині «all airplane cabins» зазнає дії, тому вживається «are + V3 (aired out)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Zaman Sorusu (Etken - When)",
      tr: "Komşularımız akşam yemeğinden sonra parkta köpeklerini ne zaman gezdiriyor?",
      ua: "Коли&#769; на&#769;ші сусі&#769;ди вигу&#769;люють свої&#769;х соба&#769;к у па&#769;рку пі&#769;сля вече&#769;рі?",
      uaPron: "koLI NAşi suSİdı vıHUlyuyut svoYİH soBAK u PARku PİSlya veÇEri",
      correctIndex: 0,
      options: [
        { en: "When do our neighbors walk their dogs in the park after dinner?", pron: "ven duu aur NEYbırz vook deir dogz in dı park EFtır Dİnır", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "When are our neighbors walk their dogs in the park after dinner?", pron: "ven aar aur NEYbırz vook deir dogz in dı park EFtır Dİnır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'are' değil 'do' yardımcı fiili kullanılır." },
        { en: "When does our neighbors walk their dogs in the park after dinner?", pron: "ven daz aur NEYbırz vook deir dogz in dı park EFtır Dİnır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'our neighbors' çoğul özne olduğu için 'does' yerine 'do' gerekir." },
        { en: "When did our neighbors walk their dogs in the park after dinner?", pron: "ven did aur NEYbırz vook deir dogz in dı park EFtır Dİnır", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel alışkanlık (ne zaman gezdiriyor) sorulduğu için 'did' yerine 'do' kullanılır." },
        { en: "When are the dogs walked by our neighbors in the park after dinner?", pron: "ven aar dı dogz vookt bay aur NEYbırz in dı park EFtır Dİnır", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Çoğul özne (our neighbors) gezdirme eylemini yaptığı için geniş zaman Etken soruda 'When + do + özne + V1' kullanılır.",
      expEN: "Since the plural subject 'our neighbors' performs the action, use 'When + do + subject + V1'.",
      expUA: "Оскільки дію виконує підмет у множині «our neighbors», вживається «When + do + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Seçim Sorusu (Edilgen - Which)",
      tr: "Yolcuların rahat ulaşımı için sabahları hangi minibüs hatları çalıştırılır?",
      ua: "Які&#769; маршру&#769;тні лі&#769;нії запуска&#769;ють ура&#769;нці для зру&#769;чного дої&#769;зду пасажи&#769;рів?",
      uaPron: "yaKİ marŞRUTni Lİniyi zapusKAyut uRANtsi dlya ZRUÇnoho doYİZdu pasaJİriv",
      correctIndex: 0,
      options: [
        { en: "Which minibus lines are operated in the morning for the easy travel of passengers?", pron: "viç Mİnibas laynz aar Apıreytıd in dı MORning for dı İİzi TREvıl av PEsıncırz", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Which minibus lines do operated in the morning for the easy travel of passengers?", pron: "viç Mİnibas laynz duu Apıreytıd in dı MORning for dı İİzi TREvıl av PEsıncırz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "Which minibus lines are operate in the morning for the easy travel of passengers?", pron: "viç Mİnibas laynz aar Apıreyt in dı MORning for dı İİzi TREvıl av PEsıncırz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (operated) gelmelidir." },
        { en: "Which minibus lines were operated in the morning for the easy travel of passengers?", pron: "viç Mİnibas laynz vöör Apıreytıd in dı MORning for dı İİzi TREvıl av PEsıncırz", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (çalıştırılır) sorulduğu için 'were' yerine 'are' gerekir." },
        { en: "Which minibus lines does the transport office operate in the morning?", pron: "viç Mİnibas laynz daz dı TRENSport Ofıs Apıreyt in dı MORning", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'ulaşım müdürlüğü' eklenmiştir." }
      ],
      expTR: "Çoğul özne (which minibus lines) çalıştırılma eyleminden etkilendiği için 'Which + çoğul isim + are + V3 (operated)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'which minibus lines' receives the action, requiring 'Which + plural noun + are + V3'.",
      expUA: "Підмет у множині «which minibus lines» зазнає дії, тому вживається «Which + іменник + are + V3»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Günlük Nezaket ve İyilik (Etken)",
      tr: "Genç öğrenci otobüste ayakta duran yaşlı adama hemen yer verir.",
      ua: "Молоди&#769;й студе&#769;нт в авто&#769;бусі одра&#769;зу поступа&#769;ється мі&#769;сцем лі&#769;тньому чолові&#769;кові, яки&#769;й стої&#769;ть.",
      uaPron: "moloDIY stuDENT v avTObusi odRAzu postuPAyetsya MİStsem LİTnyomu çoloVİkovi yaKIY stoYİT",
      correctIndex: 0,
      options: [
        { en: "The young student immediately offers his seat to the elderly man standing on the bus.", pron: "dı yang STUUdınt iMİİdiıtli Ofırz hiz siit tuu dı ELdırli men STENding on dı bas", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "The young student is immediately offered his seat to the elderly man standing on the bus.", pron: "dı yang STUUdınt iz iMİİdiıtli Ofırd hiz siit tuu dı ELdırli men STENding on dı bas", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Öğrenci yerini teklif eden (etken) kişidir; 'is offered' anlamı bozar." },
        { en: "The young student immediately offer his seat to the elderly man standing on the bus.", pron: "dı yang STUUdınt iMİİdiıtli Ofır hiz siit tuu dı ELdırli men STENding on dı bas", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Tekil özne (student) için fiile -s takısı (offers) eklenir." },
        { en: "The young student immediately offered his seat to the elderly man standing on the bus.", pron: "dı yang STUUdınt iMİİdiıtli Ofırd hiz siit tuu dı ELdırli men STENding on dı bas", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (verir) anlatıldığı için 'offered' yerine 'offers' kullanılır." },
        { en: "His seat is immediately offered to the elderly man by the young student on the bus.", pron: "hiz siit iz iMİİdiıtli Ofırd tuu dı ELdırli men bay dı yang STUUdınt on dı bas", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Doğru bir Edilgen (Passive) cümledir ancak özne 'onun yeri' yapılmıştır." }
      ],
      expTR: "Tekil özne (the young student) eylemi doğrudan yaptığı için geniş zamanda Etken fiil 'offers' kullanılır.",
      expEN: "Since the singular subject 'the young student' performs the action, use the active verb 'offers'.",
      expUA: "Оскільки дію виконує підмет в однині «the young student», вживається активне дієслово «offers»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Her sabah tren garında yolculara güncel sefer saatleri duyurulur.",
      ua: "Щора&#769;нку на залізни&#769;чному вокза&#769;лі пасажи&#769;рам оголо&#769;шують актуа&#769;льний ро&#769;зклад по&#769;тягів.",
      uaPron: "şçoRANku na zalizNIÇnomu vokZAli pasaJIram ohoLOşuyut akTUALnıy ROZklad POtyahiv",
      correctIndex: 0,
      options: [
        { en: "Updated train times are announced to passengers at the station every morning.", pron: "apDEYtıd treyn taymz aar ıNAUNST tuu PEsıncırz et dı STEYşın EVri MORning", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Updated train times announce to passengers at the station every morning.", pron: "apDEYtıd treyn taymz ıNAUNS tuu PEsıncırz et dı STEYşın EVri MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Sefer saatleri kendi kendini duyurmaz; çoğul özneyle 'are announced' edilgen yapısı gerekir." },
        { en: "Updated train times is announced to passengers at the station every morning.", pron: "apDEYtıd treyn taymz iz ıNAUNST tuu PEsıncırz et dı STEYşın EVri MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Updated train times' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "Updated train times were announced to passengers at the station every morning.", pron: "apDEYtıd treyn taymz vöör ıNAUNST tuu PEsıncırz et dı STEYşın EVri MORning", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every morning' geniş zaman alışkanlığı bildirir; 'were' yerine 'are' kullanılır." },
        { en: "Station announcers share updated train times with passengers every morning.", pron: "STEYşın ıNAUNsırz şeir apDEYtıd treyn taymz vid PEsıncırz EVri MORning", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'istasyon anonsörleri' yapılmıştır." }
      ],
      expTR: "Çoğul özne (updated train times) duyurulma eyleminden etkilendiği için 'are + V3 (announced)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'updated train times' receives the action, requiring 'are + V3 (announced)'.",
      expUA: "Підмет у множині «updated train times» зазнає дії, тому вживається «are + V3 (announced)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Nesne Sorusu (Etken - What)",
      tr: "Arkadaşların uzun bir yürüyüşten sonra parkta dinlenirken ne içiyor?",
      ua: "Що п’ють твої&#769; дру&#769;зі, коли&#769; відпочива&#769;ють у па&#769;рку пі&#769;сля до&#769;вгої прогу&#769;лянки?",
      uaPron: "şço pyut tvoYİ DRUzi koLI vidpoçıVAyut u PARku PİSlya DOVhoyi proHUlyankı",
      correctIndex: 0,
      options: [
        { en: "What do your friends drink when they rest in the park after a long walk?", pron: "vat duu yoor frendz drink ven dey rest in dı park EFtır ı long vook", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "What are your friends drink when they rest in the park after a long walk?", pron: "vat aar yoor frendz drink ven dey rest in dı park EFtır ı long vook", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'are' değil 'do' yardımcı fiili kullanılır." },
        { en: "What does your friends drink when they rest in the park after a long walk?", pron: "vat daz yoor frendz drink ven dey rest in dı park EFtır ı long vook", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'your friends' çoğul özne olduğu için 'does' yerine 'do' gerekir." },
        { en: "What did your friends drink when they rest in the park after a long walk?", pron: "vat did yoor frendz drink ven dey rest in dı park EFtır ı long vook", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Yan cümle geniş zaman (rest) olduğu için soruda 'did' yerine 'do' kullanılır." },
        { en: "What is drunk by your friends when they rest in the park after a walk?", pron: "vat iz drank bay yoor frendz ven dey rest in dı park EFtır ı vook", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Çoğul özne (your friends) içme eylemini yaptığı için geniş zaman Etken soruda 'What + do + özne + V1' kullanılır.",
      expEN: "Since the plural subject 'your friends' performs the action, use 'What + do + subject + V1'.",
      expUA: "Оскільки дію виконує підмет у множині «your friends», вживається «What + do + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Sebep Sorusu (Edilgen - Why)",
      tr: "Havaalanı yolundaki köprü akşam saatlerinde neden aydınlatılır?",
      ua: "Чому&#769; міст на доро&#769;зі до аеропо&#769;рту освітлю&#769;ють у вечі&#769;рній час?",
      uaPron: "çoMU mist na doROzi do aeroPORTu osVİTlyuyut u veÇİRniy ças",
      correctIndex: 0,
      options: [
        { en: "Why is the bridge on the airport road lit up in the evening hours?", pron: "vay iz dı bric on dı EİRport roud lit ap in dı İİVning AURz", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Why does the bridge on the airport road lit up in the evening hours?", pron: "vay daz dı bric on dı EİRport roud lit ap in dı İİVning AURz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'does' değil 'is' yardımcı fiili kullanılır." },
        { en: "Why is the bridge on the airport road light up in the evening hours?", pron: "vay iz dı bric on dı EİRport roud layt ap in dı İİVning AURz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'is' sonrasında fiilin 3. hâli (lit up) gelmelidir." },
        { en: "Why was the bridge on the airport road lit up in the evening hours?", pron: "vay vaz dı bric on dı EİRport roud lit ap in dı İİVning AURz", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel düzen (aydınlatılır) sorulduğu için 'was' yerine 'is' gerekir." },
        { en: "Why do city lights illuminate the airport bridge in the evening?", pron: "vay duu Sİti layts iLUUmıneyt dı EİRport bric in dı İİVning", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'şehir ışıkları' eklenmiştir." }
      ],
      expTR: "Tekil özne (the bridge) aydınlatıldığı için 'Why + is + özne + V3 (lit up)' edilgen yapısı kullanılır.",
      expEN: "The singular subject 'the bridge' is lit up, requiring 'Why + is + subject + V3 (lit up)'.",
      expUA: "Підмет в однині «the bridge» освітлюється, тому вживається «Why + is + підмет + V3 (lit up)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Taksi ve Ulaşım (Etken)",
      tr: "Taksi şoförü yağmurlu havalarda yolcuları tam evlerinin kapısına kadar bırakır.",
      ua: "У дощову&#769; пого&#769;ду воді&#769;й таксі&#769; підво&#769;зить пасажи&#769;рів пря&#769;мо до двере&#769;й ї&#769;хнього до&#769;му.",
      uaPron: "u doşçoVU poHOdu voDİY takSİ pidVOzıt pasaJİriv PRYAmo do dveREY YİHnyoho DOmu",
      correctIndex: 0,
      options: [
        { en: "The taxi driver drops passengers off right at their front door in rainy weather.", pron: "dı TEKsi DRAYvır draps PEsıncırz of rayt et deir frant door in REYni VEdır", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "The taxi driver is dropped passengers off right at their front door in rainy weather.", pron: "dı TEKsi DRAYvır iz drapt PEsıncırz of rayt et deir frant door in REYni VEdır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Şoför yolcuları bırakan (etken) kişidir; 'is dropped' anlamı bozar." },
        { en: "The taxi driver drop passengers off right at their front door in rainy weather.", pron: "dı TEKsi DRAYvır drap PEsıncırz of rayt et deir frant door in REYni VEdır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Tekil özne (driver) için fiile -s takısı (drops) eklenir." },
        { en: "The taxi driver dropped passengers off right at their front door in rainy weather.", pron: "dı TEKsi DRAYvır drapt PEsıncırz of rayt et deir frant door in REYni VEdır", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel alışkanlık (bırakır) anlatıldığı için 'dropped' yerine 'drops' kullanılır." },
        { en: "Passengers are dropped off right at their front door by the taxi driver in rainy weather.", pron: "PEsıncırz aar drapt of rayt et deir frant door bay dı TEKsi DRAYvır in REYni VEdır", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Doğru bir Edilgen (Passive) cümledir ancak özne 'yolcular' yapılmıştır." }
      ],
      expTR: "Tekil özne (the taxi driver) eylemi doğrudan yaptığı için geniş zamanda Etken fiil 'drops off' kullanılır.",
      expEN: "Since the singular subject 'the taxi driver' performs the action, use the active phrasal verb 'drops off'.",
      expUA: "Оскільки дію виконує підмет в однині «the taxi driver», вживається активне дієслово «drops off»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Hafta sonu maçlarından sonra spor salonunun soyunma odaları özenle temizlenir.",
      ua: "Пі&#769;сля вихідни&#769;х ма&#769;тчів роздяга&#769;льні спортза&#769;лу рете&#769;льно прибира&#769;ють.",
      uaPron: "PİSlya vıhidNIH MATçiv rozdyaHALni sportZAlu reTELno prıbıRAyut",
      correctIndex: 0,
      options: [
        { en: "The locker rooms of the gym are cleaned carefully after weekend games.", pron: "dı LAkır ruumz av dı cim aar kliind KEİRfuli EFtır VİİKend geymz", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "The locker rooms of the gym clean carefully after weekend games.", pron: "dı LAkır ruumz av dı cim kliin KEİRfuli EFtır VİİKend geymz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Soyunma odaları kendi kendini temizlemez; çoğul özneyle 'are cleaned' edilgen yapısı gerekir." },
        { en: "The locker rooms of the gym is cleaned carefully after weekend games.", pron: "dı LAkır ruumz av dı cim iz kliind KEİRfuli EFtır VİİKend geymz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'The locker rooms' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "The locker rooms of the gym were cleaned carefully after weekend games.", pron: "dı LAkır ruumz av dı cim vöör kliind KEİRfuli EFtır VİİKend geymz", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel uygulama (temizlenir) anlatıldığı için 'were' yerine 'are' kullanılır." },
        { en: "Gym staff members clean the locker rooms carefully after weekend games.", pron: "cim stef MEMbırz kliin dı LAkır ruumz KEİRfuli EFtır VİİKend geymz", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'spor salonu personeli' yapılmıştır." }
      ],
      expTR: "Çoğul özne (the locker rooms) temizlenme eyleminden etkilendiği için 'are + V3 (cleaned)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'the locker rooms' receives the action, requiring 'are + V3 (cleaned)'.",
      expUA: "Підмет у множині «the locker rooms» зазнає дії, тому вживається «are + V3 (cleaned)»."
    },
// ==================== A1 PAKET 2 (50 SORU) ====================
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Yol Tarifi Sorusu (Etken - How)",
      tr: "Yabancı misafirler havaalanından şehir merkezindeki otele nasıl ulaşıyor?",
      ua: "Як інозе&#769;мні го&#769;сті добира&#769;ються з аеропо&#769;рту до готе&#769;лю в це&#769;нтрі мі&#769;ста?",
      uaPron: "yak inoZEMni HOSti dobıRAyutsya z aeroPORTu do hoTElyu v TSENtri MİSta",
      correctIndex: 0,
      options: [
        { en: "How do foreign guests get from the airport to the hotel in the city center?", pron: "hau duu FORın gests get fram dı EİRport tuu dı houTEL in dı Sİti SENtır", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "How are foreign guests get from the airport to the hotel in the city center?", pron: "hau aar FORın gests get fram dı EİRport tuu dı houTEL in dı Sİti SENtır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'are' değil 'do' yardımcı fiili kullanılır." },
        { en: "How does foreign guests get from the airport to the hotel in the city center?", pron: "hau daz FORın gests get fram dı EİRport tuu dı houTEL in dı Sİti SENtır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'foreign guests' çoğul özne olduğu için 'does' yerine 'do' gerekir." },
        { en: "How did foreign guests get from the airport to the hotel in the city center?", pron: "hau did FORın gests get fram dı EİRport tuu dı houTEL in dı Sİti SENtır", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (nasıl ulaşıyor) sorulduğu için geçmiş zaman 'did' yerine 'do' kullanılır." },
        { en: "How is the city center hotel reached by foreign guests from the airport?", pron: "hau iz dı Sİti SENtır houTEL riiçt bay FORın gests fram dı EİRport", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Dilbilgisi doğru ancak Edilgen (Passive) yapıya çevrilmiştir; Türkçe cümle Etkendir." }
      ],
      expTR: "Çoğul özne (foreign guests) ulaşma eylemini yaptığı için geniş zaman Etken soruda 'How + do + özne + V1' kullanılır.",
      expEN: "Since the plural subject 'foreign guests' performs the action, use 'How + do + subject + V1'.",
      expUA: "Оскільки дію виконує підмет у множині «foreign guests», вживається «How + do + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Her hafta sonu mahalle kütüphanesinde çocuklar için masal saatleri düzenlenir.",
      ua: "Щовихідни&#769;х у райо&#769;нній бібліоте&#769;ці для діте&#769;й прово&#769;дять годи&#769;ни казо&#769;к.",
      uaPron: "şçovıhidNIH u raYONniy biblioTEtsi dlya diTEY proVOdyat hoDInı kaZOK",
      correctIndex: 0,
      options: [
        { en: "Story hours for children are held at the neighborhood library every weekend.", pron: "STORi aurz for ÇİLdrın aar held et dı NEYbırhud LAYbreri EVri VİİKend", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Story hours for children hold at the neighborhood library every weekend.", pron: "STORi aurz for ÇİLdrın hould et dı NEYbırhud LAYbreri EVri VİİKend", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Masal saatleri kendi kendini düzenlemez; çoğul özneyle 'are held' edilgen yapısı gerekir." },
        { en: "Story hours for children is held at the neighborhood library every weekend.", pron: "STORi aurz for ÇİLdrın iz held et dı NEYbırhud LAYbreri EVri VİİKend", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Story hours' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "Story hours for children were held at the neighborhood library every weekend.", pron: "STORi aurz for ÇİLdrın vöör held et dı NEYbırhud LAYbreri EVri VİİKend", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every weekend' geniş zaman alışkanlığı bildirir; 'were' yerine 'are' kullanılır." },
        { en: "Kind librarians hold story hours for children at the library every weekend.", pron: "kaynd layBREİRiyınz hould STORi aurz for ÇİLdrın et dı LAYbreri EVri VİİKend", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'kütüphaneciler' yapılmıştır." }
      ],
      expTR: "Çoğul özne (story hours) düzenlenme eyleminden etkilendiği için 'are + V3 (held)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'story hours' receives the action, requiring 'are + V3 (held)'.",
      expUA: "Підмет у множині «story hours» зазнає дії, тому вживається «are + V3 (held)»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Yer Sorusu (Edilgen - Where)",
      tr: "Tren garında yaşlı yolcular için tekerlekli sandalyeler nerede tutulur?",
      ua: "Де на залізни&#769;чному вокза&#769;лі трима&#769;ють інвалі&#769;дні візки&#769; для лі&#769;тніх пасажи&#769;рів?",
      uaPron: "de na zalizNIÇnomu vokZAli trıMAyut invaLİDni vizKI dlya LİTnih pasaJİriv",
      correctIndex: 0,
      options: [
        { en: "Where are wheelchairs kept for elderly passengers at the train station?", pron: "veer aar VİİLçeirz kept for ELdırli PEsıncırz et dı treyn STEYşın", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Where do wheelchairs kept for elderly passengers at the train station?", pron: "veer duu VİİLçeirz kept for ELdırli PEsıncırz et dı treyn STEYşın", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "Where are wheelchairs keep for elderly passengers at the train station?", pron: "veer aar VİİLçeirz kiip for ELdırli PEsıncırz et dı treyn STEYşın", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (kept) gelmelidir." },
        { en: "Where were wheelchairs kept for elderly passengers at the train station?", pron: "veer vöör VİİLçeirz kept for ELdırli PEsıncırz et dı treyn STEYşın", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel düzen (nerede tutulur) sorulduğu için 'were' yerine 'are' gerekir." },
        { en: "Where do station staff keep wheelchairs for elderly passengers?", pron: "veer duu STEYşın stef kiip VİİLçeirz for ELdırli PEsıncırz", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'istasyon personeli' eklenmiştir." }
      ],
      expTR: "Çoğul özne (wheelchairs) tutulma eyleminden etkilendiği için 'Where + are + özne + V3 (kept)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'wheelchairs' is kept by staff, requiring 'Where + are + subject + V3 (kept)'.",
      expUA: "Підмет у множині «wheelchairs» зберігається персоналом, тому вживається «Where + are + підмет + V3 (kept)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Dostluk ve Spor (Etken)",
      tr: "Yakın arkadaşım ve ben her çarşamba akşamı mahalle sahasında basketbol oynarız.",
      ua: "Мій бли&#769;зький друг і я щосереди&#769; вве&#769;чері гра&#769;ємо в баскетбо&#769;л на райо&#769;нному майда&#769;нчику.",
      uaPron: "miy BLIZkıy druh i ya şçosereDI VVEçeri HRAyemo v basketBOL na raYONnomu mayDANçıku",
      correctIndex: 0,
      options: [
        { en: "My close friend and I play basketball at the neighborhood court every Wednesday evening.", pron: "may klous frend end ay pley BEskıtbool et dı NEYbırhud kort EVri VENZdey İİVning", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "My close friend and I are played basketball at the neighborhood court every Wednesday evening.", pron: "may klous frend end ay aar pleyd BEskıtbool et dı NEYbırhud kort EVri VENZdey İİVning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Basketbol oynayan özne biziz; 'are played' edilgen kalıbı burada yanlıştır." },
        { en: "My close friend and I plays basketball at the neighborhood court every Wednesday evening.", pron: "may klous frend end ay pleyz BEskıtbool et dı NEYbırhud kort EVri VENZdey İİVning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'My close friend and I' çoğul özne (biz) olduğu için fiile -s takısı eklenmez." },
        { en: "My close friend and I played basketball at the neighborhood court every Wednesday evening.", pron: "may klous frend end ay pleyd BEskıtbool et dı NEYbırhud kort EVri VENZdey İİVning", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every Wednesday' geniş zaman alışkanlığı bildirir; 'played' yerine 'play' kullanılır." },
        { en: "Basketball is played by my close friend and me every Wednesday evening.", pron: "BEskıtbool iz pleyd bay may klous frend end mii EVri VENZdey İİVning", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Doğru bir Edilgen (Passive) cümledir ancak özne 'basketbol' yapılmıştır." }
      ],
      expTR: "Çoğul özne (My close friend and I) eylemi doğrudan yaptığı için geniş zamanda yalın Etken fiil 'play' kullanılır.",
      expEN: "Since the plural subject 'My close friend and I' performs the action, use the base active verb 'play'.",
      expUA: "Оскільки дію виконує підмет у множині «My close friend and I», вживається активне дієслово «play»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Nesne Sorusu (Edilgen - What)",
      tr: "Uzun uçuşlardan önce bebekli ailelere kapıda ne verilir?",
      ua: "Що даю&#769;ть сі&#769;м’ям з немовля&#769;тами бі&#769;ля ви&#769;ходу на поса&#769;дку пе&#769;ред до&#769;вгим польо&#769;том?",
      uaPron: "şço daYUT SİMyam z nemovLYAtamı Bİlya VIhodu na poSADku PEred DOVhım poLYOtom",
      correctIndex: 0,
      options: [
        { en: "What is given to families with babies at the gate before long flights?", pron: "vat iz Gİvın tuu FEMliiz vid BEYbiiz et dı geyt biFOR long flayts", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "What does given to families with babies at the gate before long flights?", pron: "vat daz Gİvın tuu FEMliiz vid BEYbiiz et dı geyt biFOR long flayts", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'does' değil 'is' yardımcı fiili kullanılır." },
        { en: "What is give to families with babies at the gate before long flights?", pron: "vat iz giv tuu FEMliiz vid BEYbiiz et dı geyt biFOR long flayts", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'is' sonrasında fiilin 3. hâli (given) gelmelidir." },
        { en: "What was given to families with babies at the gate before long flights?", pron: "vat vaz Gİvın tuu FEMliiz vid BEYbiiz et dı geyt biFOR long flayts", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (ne verilir) sorulduğu için 'was' yerine 'is' gerekir." },
        { en: "What do gate agents give to families with babies before long flights?", pron: "vat duu geyt EYcınts giv tuu FEMliiz vid BEYbiiz biFOR long flayts", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'kapı görevlileri' eklenmiştir." }
      ],
      expTR: "Özneyi soran edilgen 'What' sorularında tekil yapıyla 'What + is + V3 (given)' kullanılır.",
      expEN: "In passive 'What' questions, use the singular passive 'What + is + V3 (given)'.",
      expUA: "У пасивних питаннях зі словом «What» використовується форма однини «What + is + V3 (given)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Zaman Sorusu (Etken - When)",
      tr: "Havaalanından şehir merkezine giden son tren gece kaçta kalkıyor?",
      ua: "О ко&#769;трій годи&#769;ні вночі&#769; відправля&#769;ється оста&#769;нній по&#769;тяг з аеропо&#769;рту до це&#769;нтру мі&#769;ста?",
      uaPron: "o KOtriy hoDIni vnoÇİ vidpravLYAyetsya osTANniy POtyah z aeroPORTu do TSENtru MİSta",
      correctIndex: 0,
      options: [
        { en: "What time does the last train from the airport leave for the city center at night?", pron: "vat taym daz dı lest treyn fram dı EİRport liiv for dı Sİti SENtır et nayt", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "What time is the last train from the airport leave for the city center at night?", pron: "vat taym iz dı lest treyn fram dı EİRport liiv for dı Sİti SENtır et nayt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'is' değil 'does' yardımcı fiili kullanılır." },
        { en: "What time do the last train from the airport leave for the city center at night?", pron: "vat taym duu dı lest treyn fram dı EİRport liiv for dı Sİti SENtır et nayt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'the last train' tekil özne olduğu için 'do' yerine 'does' gerekir." },
        { en: "What time did the last train from the airport leave for the city center at night?", pron: "vat taym did dı lest treyn fram dı EİRport liiv for dı Sİti SENtır et nayt", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel tarife saati (geniş zaman) sorulduğu için 'did' yerine 'does' kullanılır." },
        { en: "What time is the airport left by the last train for the city center at night?", pron: "vat taym iz dı EİRport left bay dı lest treyn for dı Sİti SENtır et nayt", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Tekil özne (the last train) kalkış eylemini yaptığı için geniş zaman Etken soruda 'What time + does + özne + V1' kullanılır.",
      expEN: "Since the singular subject 'the last train' performs the action, use 'What time + does + subject + V1'.",
      expUA: "Оскільки дію виконує підмет в однині «the last train», вживається «What time + does + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Her sabah limanda feribot yolcuları için sıcak kahve hazırlanır.",
      ua: "Щора&#769;нку в порту&#769; для пасажи&#769;рів поро&#769;ма готу&#769;ють гаря&#769;чу ка&#769;ву.",
      uaPron: "şçoRANku v porTU dlya pasaJİriv poROma hoTUyut haRYAçu KAvu",
      correctIndex: 0,
      options: [
        { en: "Hot coffee is prepared for ferry passengers at the port every morning.", pron: "hat KOfi iz priPEİRD for FEri PEsıncırz et dı port EVri MORning", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Hot coffee prepares for ferry passengers at the port every morning.", pron: "hat KOfi priPEİRZ for FEri PEsıncırz et dı port EVri MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Kahve kendi kendini hazırlamaz; tekil özneyle 'is prepared' edilgen yapısı gerekir." },
        { en: "Hot coffee are prepared for ferry passengers at the port every morning.", pron: "hat KOfi aar priPEİRD for FEri PEsıncırz et dı port EVri MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Hot coffee' sayılamayan tekil isim olduğu için 'are' yerine 'is' kullanılır." },
        { en: "Hot coffee was prepared for ferry passengers at the port every morning.", pron: "hat KOfi vaz priPEİRD for FEri PEsıncırz et dı port EVri MORning", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every morning' geniş zaman alışkanlığı bildirir; 'was' yerine 'is' kullanılır." },
        { en: "The port cafe prepares hot coffee for ferry passengers every morning.", pron: "dı port keFEY priPEİRZ hat KOfi for FEri PEsıncırz EVri MORning", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'liman kafesi' yapılmıştır." }
      ],
      expTR: "Sayılamayan tekil isim olan 'hot coffee' hazırlanma eyleminden etkilendiği için 'is + V3 (prepared)' edilgen yapısı kullanılır.",
      expEN: "'Hot coffee' is a singular uncountable subject receiving the action, requiring 'is + V3 (prepared)'.",
      expUA: "«Hot coffee» — незлічуваний підмет в однині, над яким виконується дія, тому вживається «is + V3 (prepared)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Kişi Sorusu (Etken - Who)",
      tr: "Sabah antrenmanından sonra spor salonunun anahtarlarını kim topluyor?",
      ua: "Хто збира&#769;є ключі&#769; від спортза&#769;лу пі&#769;сля ра&#769;нкового тренува&#769;ння?",
      uaPron: "hto zbıRAye klyuÇİ vid sportZAlu PİSlya RANkovoho trenuVANnya",
      correctIndex: 0,
      options: [
        { en: "Who collects the gym keys after the morning workout?", pron: "huu kıLEKTS dı cim kiiz EFtır dı MORning VÖRKaut", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Who is collect the gym keys after the morning workout?", pron: "huu iz kıLEKT dı cim kiiz EFtır dı MORning VÖRKaut", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Etken geniş zaman sorusunda 'is' yardımcı fiili kullanılmaz." },
        { en: "Who collect the gym keys after the morning workout?", pron: "huu kıLEKT dı cim kiiz EFtır dı MORning VÖRKaut", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Who' tekil özne kabul edildiği için fiile -s takısı (collects) eklenir." },
        { en: "Who collected the gym keys after the morning workout?", pron: "huu kıLEKtıd dı cim kiiz EFtır dı MORning VÖRKaut", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (topluyor) sorulduğu için 'collected' yerine 'collects' kullanılır." },
        { en: "Who are the gym keys collected by after the morning workout?", pron: "huu aar dı cim kiiz kıLEKtıd bay EFtır dı MORning VÖRKaut", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) sorudur; Türkçe soru ise Etken yapıdadır." }
      ],
      expTR: "Özneyi soran 'Who' sorularında 'do/does' kullanılmaz; doğrudan tekil Etken fiil 'collects' gelir.",
      expEN: "Subject 'Who' questions omit 'do/does' and directly take the singular active verb 'collects'.",
      expUA: "У питаннях до підмета зі словом «Who» допоміжне «do/does» не вживається — ставиться дієслово «collects»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Seçim Sorusu (Edilgen - Which)",
      tr: "Havaalanı terminalinde yaşlı yolcular için hangi koltuklar ayrılır?",
      ua: "Які&#769; місця&#769; в терміна&#769;лі аеропо&#769;рту виділя&#769;ють для лі&#769;тніх пасажи&#769;рів?",
      uaPron: "yaKİ misTSYA v termiNAli aeroPORTu vıdiLYAyut dlya LİTnih pasaJİriv",
      correctIndex: 0,
      options: [
        { en: "Which seats are reserved for elderly passengers in the airport terminal?", pron: "viç siits aar riZÖÖRVD for ELdırli PEsıncırz in dı EİRport TÖRmınıl", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Which seats do reserved for elderly passengers in the airport terminal?", pron: "viç siits duu riZÖÖRVD for ELdırli PEsıncırz in dı EİRport TÖRmınıl", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "Which seats are reserve for elderly passengers in the airport terminal?", pron: "viç siits aar riZÖÖRV for ELdırli PEsıncırz in dı EİRport TÖRmınıl", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (reserved) gelmelidir." },
        { en: "Which seats were reserved for elderly passengers in the airport terminal?", pron: "viç siits vöör riZÖÖRVD for ELdırli PEsıncırz in dı EİRport TÖRmınıl", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (ayrılır) sorulduğu için 'were' yerine 'are' gerekir." },
        { en: "Which seats does the airport reserve for elderly passengers in the terminal?", pron: "viç siits daz dı EİRport riZÖÖRV for ELdırli PEsıncırz in dı TÖRmınıl", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'havaalanı' eklenmiştir." }
      ],
      expTR: "Çoğul özne (which seats) ayrılma eyleminden etkilendiği için 'Which + çoğul isim + are + V3 (reserved)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'which seats' receives the action, requiring 'Which + plural noun + are + V3 (reserved)'.",
      expUA: "Підмет у множині «which seats» зазнає дії, тому вживається «Which + іменник + are + V3 (reserved)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Komşuluk ve Dayanışma (Etken)",
      tr: "İyi komşumuz yağmurlu günlerde çocuklarımızı okula kendi arabasıyla götürür.",
      ua: "У дощові&#769; дні наш до&#769;брий сусі&#769;д відво&#769;зить на&#769;ших діте&#769;й до шко&#769;ли своє&#769;ю маши&#769;ною.",
      uaPron: "u doşçoVİ dni naş DObrıy suSİD vidVOzıt NAşıh diTEY do ŞKOlI svoYEyu maŞInoyu",
      correctIndex: 0,
      options: [
        { en: "Our kind neighbor drives our children to school in his car on rainy days.", pron: "aur kaynd NEYbır drayvz aur ÇİLdrın tuu skuul in hiz kaar on REYni deyz", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Our kind neighbor is driven our children to school in his car on rainy days.", pron: "aur kaynd NEYbır iz DRİvın aur ÇİLdrın tuu skuul in hiz kaar on REYni deyz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Komşumuz arabayı süren (etken) kişidir; 'is driven' anlamı bozar." },
        { en: "Our kind neighbor drive our children to school in his car on rainy days.", pron: "aur kaynd NEYbır drayv aur ÇİLdrın tuu skuul in hiz kaar on REYni deyz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Tekil özne (neighbor) için fiile -s takısı (drives) eklenir." },
        { en: "Our kind neighbor drove our children to school in his car on rainy days.", pron: "aur kaynd NEYbır drouv aur ÇİLdrın tuu skuul in hiz kaar on REYni deyz", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'on rainy days' geniş zaman alışkanlığı bildirir; 'drove' yerine 'drives' kullanılır." },
        { en: "Our children are driven to school by our kind neighbor on rainy days.", pron: "aur ÇİLdrın aar DRİvın tuu skuul bay aur kaynd NEYbır on REYni deyz", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Doğru bir Edilgen (Passive) cümledir ancak özne 'çocuklarımız' yapılmıştır." }
      ],
      expTR: "Tekil özne (our kind neighbor) eylemi doğrudan yaptığı için geniş zamanda Etken fiil 'drives' kullanılır.",
      expEN: "Since the singular subject 'our kind neighbor' performs the action, use the active verb 'drives'.",
      expUA: "Оскільки дію виконує підмет в однині «our kind neighbor», вживається активне дієслово «drives»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Sebep Sorusu (Edilgen - Why)",
      tr: "Sabah saat sekizde okul önündeki cadde neden trafiğe kapatılır?",
      ua: "Чому&#769; о во&#769;сьмій годи&#769;ні ра&#769;нку ву&#769;лицю пе&#769;ред шко&#769;лою перекрива&#769;ють для тра&#769;нспорту?",
      uaPron: "çoMU o VOSmiy hoDIni RANku VUlıtsyu PEred ŞKOloyu perekrıVAyut dlya TRANsportu",
      correctIndex: 0,
      options: [
        { en: "Why is the street in front of the school closed to traffic at eight in the morning?", pron: "vay iz dı striit in frant av dı skuul klouzd tuu TREfik et eyt in dı MORning", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Why does the street in front of the school closed to traffic at eight in the morning?", pron: "vay daz dı striit in frant av dı skuul klouzd tuu TREfik et eyt in dı MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'does' değil 'is' yardımcı fiili kullanılır." },
        { en: "Why is the street in front of the school close to traffic at eight in the morning?", pron: "vay iz dı striit in frant av dı skuul klouz tuu TREfik et eyt in dı MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'is' sonrasında fiilin 3. hâli (closed) gelmelidir." },
        { en: "Why was the street in front of the school closed to traffic at eight in the morning?", pron: "vay vaz dı striit in frant av dı skuul klouzd tuu TREfik et eyt in dı MORning", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel düzen (neden kapatılır) sorulduğu için 'was' yerine 'is' gerekir." },
        { en: "Why do traffic police close the school street at eight in the morning?", pron: "vay duu TREfik pıLİİS klouz dı skuul striit et eyt in dı MORning", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'trafik polisleri' eklenmiştir." }
      ],
      expTR: "Tekil özne (the street) kapatılma eyleminden etkilendiği için 'Why + is + özne + V3 (closed)' edilgen yapısı kullanılır.",
      expEN: "The singular subject 'the street' is closed by authorities, requiring 'Why + is + subject + V3 (closed)'.",
      expUA: "Підмет в однині «the street» перекривається, тому вживається «Why + is + підмет + V3 (closed)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Nesne Sorusu (Etken - What)",
      tr: "Yolcular feribotta kahvaltı sırasında çaylarının yanında ne yiyor?",
      ua: "Що пасажи&#769;ри їдя&#769;ть до ча&#769;ю під час сніда&#769;нку на поро&#769;мі?",
      uaPron: "şço pasaJIrı yiDYAT do ÇAyu pid ças sniDANku na poROmi",
      correctIndex: 0,
      options: [
        { en: "What do passengers eat with their tea during breakfast on the ferry?", pron: "vat duu PEsıncırz iit vid deir tii DURing BREKfıst on dı FEri", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "What are passengers eat with their tea during breakfast on the ferry?", pron: "vat aar PEsıncırz iit vid deir tii DURing BREKfıst on dı FEri", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'are' değil 'do' yardımcı fiili kullanılır." },
        { en: "What does passengers eat with their tea during breakfast on the ferry?", pron: "vat daz PEsıncırz iit vid deir tii DURing BREKfıst on dı FEri", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'passengers' çoğul özne olduğu için 'does' yerine 'do' gerekir." },
        { en: "What did passengers eat with their tea during breakfast on the ferry?", pron: "vat did PEsıncırz iit vid deir tii DURing BREKfıst on dı FEri", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (ne yiyor) sorulduğu için 'did' yerine 'do' kullanılır." },
        { en: "What is eaten with tea by passengers during breakfast on the ferry?", pron: "vat iz İİtın vid tii bay PEsıncırz DURing BREKfıst on dı FEri", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Çoğul özne (passengers) yeme eylemini yaptığı için geniş zaman Etken soruda 'What + do + özne + V1' kullanılır.",
      expEN: "Since the plural subject 'passengers' performs the action, use 'What + do + subject + V1'.",
      expUA: "Оскільки дію виконує підмет у множині «passengers», вживається «What + do + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Havaalanı servis araçları her yolculuktan sonra dikkatle kontrol edilir.",
      ua: "Трансфе&#769;рні авто&#769;буси аеропо&#769;рту ува&#769;жно перевіря&#769;ють пі&#769;сля ко&#769;жної по&#769;їздки.",
      uaPron: "transFERni avTObusı aeroPORTu uVAjno pereviRYAyut PİSlya KOJnoyi POyizdkı",
      correctIndex: 0,
      options: [
        { en: "Airport shuttle vans are checked carefully after every trip.", pron: "EİRport ŞAtıl venz aar çekt KEİRfuli EFtır EVri trip", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Airport shuttle vans check carefully after every trip.", pron: "EİRport ŞAtıl venz çek KEİRfuli EFtır EVri trip", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Araçlar kendi kendini kontrol etmez; çoğul özneyle 'are checked' edilgen yapısı gerekir." },
        { en: "Airport shuttle vans is checked carefully after every trip.", pron: "EİRport ŞAtıl venz iz çekt KEİRfuli EFtır EVri trip", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'vans' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "Airport shuttle vans were checked carefully after every trip.", pron: "EİRport ŞAtıl venz vöör çekt KEİRfuli EFtır EVri trip", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel uygulama (kontrol edilir) anlatıldığı için 'were' yerine 'are' kullanılır." },
        { en: "Drivers check the airport shuttle vans carefully after every trip.", pron: "DRAYvırz çek dı EİRport ŞAtıl venz KEİRfuli EFtır EVri trip", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'şoförler' yapılmıştır." }
      ],
      expTR: "Çoğul özne (airport shuttle vans) kontrol edilme eyleminden etkilendiği için 'are + V3 (checked)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'airport shuttle vans' receives the action, requiring 'are + V3 (checked)'.",
      expUA: "Підмет у множині «airport shuttle vans» зазнає дії, тому вживається «are + V3 (checked)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Yöntem Sorusu (Etken - How)",
      tr: "Mahalledeki çocuklar yağmurlu günlerde otobüs durağında nasıl bekliyor?",
      ua: "Як ді&#769;ти з на&#769;шого райо&#769;ну чека&#769;ють на авто&#769;бусній зупи&#769;нці в дощові&#769; дні?",
      uaPron: "yak Dİtı z NAşoho raYOnu çeKAyut na avTObusniy zuPINtsi v doşçoVİ dni",
      correctIndex: 0,
      options: [
        { en: "How do the children in the neighborhood wait at the bus stop on rainy days?", pron: "hau duu dı ÇİLdrın in dı NEYbırhud veyt et dı bas stap on REYni deyz", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "How are the children in the neighborhood wait at the bus stop on rainy days?", pron: "hau aar dı ÇİLdrın in dı NEYbırhud veyt et dı bas stap on REYni deyz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'are' değil 'do' yardımcı fiili kullanılır." },
        { en: "How does the children in the neighborhood wait at the bus stop on rainy days?", pron: "hau daz dı ÇİLdrın in dı NEYbırhud veyt et dı bas stap on REYni deyz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'children' çoğul özne olduğu için 'does' yerine 'do' gerekir." },
        { en: "How did the children in the neighborhood wait at the bus stop on rainy days?", pron: "hau did dı ÇİLdrın in dı NEYbırhud veyt et dı bas stap on REYni deyz", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (nasıl bekliyor) sorulduğu için 'did' yerine 'do' kullanılır." },
        { en: "How is the bus waited for by the children at the stop on rainy days?", pron: "hau iz dı bas VEYtıd for bay dı ÇİLdrın et dı stap on REYni deyz", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Çoğul özne (the children) bekleme eylemini yaptığı için geniş zaman Etken soruda 'How + do + özne + V1' kullanılır.",
      expEN: "Since the plural subject 'the children' performs the action, use 'How + do + subject + V1'.",
      expUA: "Оскільки дію виконує підмет у множині «the children», вживається «How + do + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Kişi Sorusu (Edilgen - Who ... by)",
      tr: "Büyük tren garında kaybolan turistlere kimin tarafından yardım edilir?",
      ua: "Ким допомага&#769;ють тури&#769;стам, які&#769; заблука&#769;ли на вели&#769;кому залізни&#769;чному вокза&#769;лі?",
      uaPron: "kım dopomaHAyut tuRIStam yaKİ zabluKAlı na veLIkomu zalizNIÇnomu vokZAli",
      correctIndex: 0,
      options: [
        { en: "Who are lost tourists helped by at the big train station?", pron: "huu aar lost TURısts helpt bay et dı big treyn STEYşın", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Who do lost tourists helped by at the big train station?", pron: "huu duu lost TURısts helpt bay et dı big treyn STEYşın", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "Who are lost tourists help by at the big train station?", pron: "huu aar lost TURısts help bay et dı big treyn STEYşın", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (helped) gelmelidir." },
        { en: "Who were lost tourists helped by at the big train station?", pron: "huu vöör lost TURısts helpt bay et dı big treyn STEYşın", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (yardım edilir) sorulduğu için 'were' yerine 'are' gerekir." },
        { en: "Who helps lost tourists at the big train station?", pron: "huu helps lost TURısts et dı big treyn STEYşın", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) sorudur (kim yardım eder); Türkçe soru ise Edilgendir." }
      ],
      expTR: "'Kimin tarafından' anlamındaki geniş zaman edilgen soru çoğul özneyle 'Who + are + özne + V3 (helped) + by' şeklinde kurulur.",
      expEN: "To ask 'by whom' in the present passive with a plural subject, use 'Who + are + subject + V3 (helped) + by'.",
      expUA: "Щоб запитати «ким» у теперішньому пасивному стані з множиною, вживається «Who + are + підмет + V3 (helped) + by»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Aile ve Misafirperverlik (Etken)",
      tr: "Dedem her pazar sabahı mahalledeki fırından taze simit ve peynir alır.",
      ua: "Мій діду&#769;сь щонеді&#769;лі вра&#769;нці купу&#769;є сві&#769;жі бу&#769;блики та сир у райо&#769;нній пека&#769;рні.",
      uaPron: "miy diDUS şçoneDİli VRANtsi kuPUye SVİji BUblıkı ta sır u raYONniy peKARni",
      correctIndex: 0,
      options: [
        { en: "My grandfather buys fresh bagels and cheese from the neighborhood bakery every Sunday morning.", pron: "may GRENDfadır bayz freş BEYgılz end çiiz fram dı NEYbırhud BEYkıri EVri SANdey MORning", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "My grandfather is bought fresh bagels and cheese from the neighborhood bakery every Sunday morning.", pron: "may GRENDfadır iz boot freş BEYgılz end çiiz fram dı NEYbırhud BEYkıri EVri SANdey MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Dedem satın alan (etken) kişidir; 'is bought' anlamı bozar." },
        { en: "My grandfather buy fresh bagels and cheese from the neighborhood bakery every Sunday morning.", pron: "may GRENDfadır bay freş BEYgılz end çiiz fram dı NEYbırhud BEYkıri EVri SANdey MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Tekil özne (grandfather) için fiile -s takısı (buys) eklenir." },
        { en: "My grandfather bought fresh bagels and cheese from the neighborhood bakery every Sunday morning.", pron: "may GRENDfadır boot freş BEYgılz end çiiz fram dı NEYbırhud BEYkıri EVri SANdey MORning", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every Sunday' geniş zaman alışkanlığı bildirir; 'bought' yerine 'buys' kullanılır." },
        { en: "Fresh bagels and cheese are bought by my grandfather from the bakery every Sunday morning.", pron: "freş BEYgılz end çiiz aar boot bay may GRENDfadır fram dı BEYkıri EVri SANdey MORning", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Doğru bir Edilgen (Passive) cümledir ancak özne 'taze simit ve peynir' yapılmıştır." }
      ],
      expTR: "Tekil özne (my grandfather) eylemi doğrudan yaptığı için geniş zamanda Etken fiil 'buys' kullanılır.",
      expEN: "Since the singular subject 'my grandfather' performs the action, use the active verb 'buys'.",
      expUA: "Оскільки дію виконує підмет в однині «my grandfather», вживається активне дієслово «buys»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Yolcuların güvenliği için tüm taksiler her ay düzenli olarak kontrol edilir.",
      ua: "Зара&#769;ди безпе&#769;ки пасажи&#769;рів усі&#769; таксі&#769; щомі&#769;сяця регуля&#769;рно перевіря&#769;ють.",
      uaPron: "zaRAdı bezPEkı pasaJİriv uSİ takSİ şçoMİsyatsya rehuLYARno pereviRYAyut",
      correctIndex: 0,
      options: [
        { en: "All taxis are inspected regularly every month for the safety of passengers.", pron: "ool TEKsiiz aar inSPEKtıd REGyulırli EVri manth for dı SEYFti av PEsıncırz", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "All taxis inspect regularly every month for the safety of passengers.", pron: "ool TEKsiiz inSPEKT REGyulırli EVri manth for dı SEYFti av PEsıncırz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Taksiler kendi kendini kontrol etmez; çoğul özneyle 'are inspected' edilgen yapısı gerekir." },
        { en: "All taxis is inspected regularly every month for the safety of passengers.", pron: "ool TEKsiiz iz inSPEKtıd REGyulırli EVri manth for dı SEYFti av PEsıncırz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'All taxis' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "All taxis were inspected regularly every month for the safety of passengers.", pron: "ool TEKsiiz vöör inSPEKtıd REGyulırli EVri manth for dı SEYFti av PEsıncırz", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel kural (kontrol edilir) anlatıldığı için 'were' yerine 'are' kullanılır." },
        { en: "City inspectors check all taxis regularly every month for passenger safety.", pron: "Sİti inSPEKtırz çek ool TEKsiiz REGyulırli EVri manth for PEsıncır SEYFti", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'şehir denetçileri' yapılmıştır." }
      ],
      expTR: "Çoğul özne (all taxis) kontrol edilme eyleminden etkilendiği için 'are + V3 (inspected)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'all taxis' receives the action, requiring 'are + V3 (inspected)'.",
      expUA: "Підмет у множині «all taxis» зазнає дії, тому вживається «are + V3 (inspected)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Yer Sorusu (Etken - Where)",
      tr: "Spor salonundaki arkadaşların hafta sonu kahvaltı için nerede buluşuyor?",
      ua: "Де твої&#769; дру&#769;зі зі спортза&#769;лу зустріча&#769;ються на сніда&#769;нок на вихідни&#769;х?",
      uaPron: "de tvoYİ DRUzi zi sportZAlu zustriÇAyutsya na sniDAnok na vıhidNIH",
      correctIndex: 0,
      options: [
        { en: "Where do your friends from the gym meet for breakfast on weekends?", pron: "veer duu yoor frendz fram dı cim miit for BREKfıst on VİİKendz", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Where are your friends from the gym meet for breakfast on weekends?", pron: "veer aar yoor frendz fram dı cim miit for BREKfıst on VİİKendz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'are' değil 'do' yardımcı fiili kullanılır." },
        { en: "Where does your friends from the gym meet for breakfast on weekends?", pron: "veer daz yoor frendz fram dı cim miit for BREKfıst on VİİKendz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'your friends' çoğul özne olduğu için 'does' yerine 'do' gerekir." },
        { en: "Where did your friends from the gym meet for breakfast on weekends?", pron: "veer did yoor frendz fram dı cim miit for BREKfıst on VİİKendz", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'on weekends' geniş zaman alışkanlığı bildirir; 'did' yerine 'do' kullanılır." },
        { en: "Where is breakfast eaten by your friends from the gym on weekends?", pron: "veer iz BREKfıst İİtın bay yoor frendz fram dı cim on VİİKendz", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Çoğul özne (your friends) buluşma eylemini yaptığı için geniş zaman Etken soruda 'Where + do + özne + V1' kullanılır.",
      expEN: "Since the plural subject 'your friends' performs the action, use 'Where + do + subject + V1'.",
      expUA: "Оскільки дію виконує підмет у множині «your friends», вживається «Where + do + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Zaman Sorusu (Edilgen - When)",
      tr: "Havaalanındaki bagaj teslim kapıları uçak indikten ne zaman açılır?",
      ua: "Коли&#769; відчиня&#769;ють две&#769;рі ви&#769;дачі багажу&#769; в аеропорту&#769; пі&#769;сля поса&#769;дки літака&#769;?",
      uaPron: "koLI vidçıNYAyut DVErı VIdaçi bahaJU v aeroPORTu PİSlya poSADkı litaKA",
      correctIndex: 0,
      options: [
        { en: "When are the baggage claim doors at the airport opened after the plane lands?", pron: "ven aar dı BEgıc kleym doorz et dı EİRport OUpınd EFtır dı pleyn lendz", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "When do the baggage claim doors at the airport opened after the plane lands?", pron: "ven duu dı BEgıc kleym doorz et dı EİRport OUpınd EFtır dı pleyn lendz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "When are the baggage claim doors at the airport open after the plane lands?", pron: "ven aar dı BEgıc kleym doorz et dı EİRport OUpın EFtır dı pleyn lendz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Eylem bildiren edilgen soruda 'are' sonrasında fiilin 3. hâli (opened) gelmelidir." },
        { en: "When were the baggage claim doors at the airport opened after the plane lands?", pron: "ven vöör dı BEgıc kleym doorz et dı EİRport OUpınd EFtır dı pleyn lendz", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Yan cümle geniş zaman (lands) olduğu için 'were' yerine 'are' gerekir." },
        { en: "When do airport workers open the baggage claim doors after the plane lands?", pron: "ven duu EİRport VÖRkırz OUpın dı BEgıc kleym doorz EFtır dı pleyn lendz", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'havaalanı çalışanları' eklenmiştir." }
      ],
      expTR: "Çoğul özne (the baggage claim doors) açılma eyleminden etkilendiği için 'When + are + özne + V3 (opened)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'baggage claim doors' receives the action, requiring 'When + are + subject + V3 (opened)'.",
      expUA: "Підмет у множині «baggage claim doors» зазнає дії, тому вживається «When + are + підмет + V3 (opened)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Günlük Nezaket ve Yardımlaşma (Etken)",
      tr: "Genç hemşire her sabah mahalle kliniğinde yaşlı hastalara gülümseyerek yardım eder.",
      ua: "Молода&#769; медсестра&#769; щора&#769;нку в райо&#769;нній клі&#769;ніці з у&#769;смішкою допомага&#769;є лі&#769;тнім паціє&#769;нтам.",
      uaPron: "moloDA medsesTRA şçoRANku v raYONniy KLİnitsi z USmişkoyu dopomaHAye LİTnim patsiYENtam",
      correctIndex: 0,
      options: [
        { en: "The young nurse smiles and helps elderly patients at the neighborhood clinic every morning.", pron: "dı yang nörs smaylz end helps ELdırli PEYşınts et dı NEYbırhud KLİnik EVri MORning", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "The young nurse is smiled and helped elderly patients at the neighborhood clinic every morning.", pron: "dı yang nörs iz smayld end helpt ELdırli PEYşınts et dı NEYbırhud KLİnik EVri MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Hemşire yardım eden (etken) kişidir; 'is helped' anlamı bozar." },
        { en: "The young nurse smile and help elderly patients at the neighborhood clinic every morning.", pron: "dı yang nörs smayl end help ELdırli PEYşınts et dı NEYbırhud KLİnik EVri MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Tekil özne (nurse) için fiillere -s takısı (smiles / helps) eklenir." },
        { en: "The young nurse smiled and helped elderly patients at the neighborhood clinic every morning.", pron: "dı yang nörs smayld end helpt ELdırli PEYşınts et dı NEYbırhud KLİnik EVri MORning", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every morning' geniş zaman alışkanlığı bildirir; geçmiş zaman kullanılmaz." },
        { en: "Elderly patients are helped with a smile by the young nurse every morning.", pron: "ELdırli PEYşınts aar helpt vid ı smayl bay dı yang nörs EVri MORning", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Doğru bir Edilgen (Passive) cümledir ancak özne 'yaşlı hastalar' yapılmıştır." }
      ],
      expTR: "Tekil özne (the young nurse) eylemleri doğrudan yaptığı için geniş zamanda Etken fiiller 'smiles' ve 'helps' kullanılır.",
      expEN: "Since the singular subject 'the young nurse' performs the actions, use 'smiles' and 'helps'.",
      expUA: "Оскільки дію виконує підмет в однині «the young nurse», вживаються дієслова «smiles» та «helps»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Yolcuların güvenliği için gece seferlerinde feribot kapıları sıkıca kapatılır.",
      ua: "Зара&#769;ди безпе&#769;ки пасажи&#769;рів під час нічни&#769;х ре&#769;йсів две&#769;рі поро&#769;ма мі&#769;цно зачиня&#769;ють.",
      uaPron: "zaRAdı bezPEkı pasaJİriv pid ças niçNIH REYsiv DVErı poROma MİTSno zaçıNYAyut",
      correctIndex: 0,
      options: [
        { en: "Ferry doors are closed tightly on night trips for the safety of passengers.", pron: "FEri doorz aar klouzd TAYTli on nayt trips for dı SEYFti av PEsıncırz", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Ferry doors close tightly on night trips for the safety of passengers.", pron: "FEri doorz klouz TAYTli on nayt trips for dı SEYFti av PEsıncırz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Güvenlik kuralı olarak görevlilerce kapatılır; çoğul özneyle 'are closed' edilgen yapısı gerekir." },
        { en: "Ferry doors is closed tightly on night trips for the safety of passengers.", pron: "FEri doorz iz klouzd TAYTli on nayt trips for dı SEYFti av PEsıncırz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Ferry doors' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "Ferry doors were closed tightly on night trips for the safety of passengers.", pron: "FEri doorz vöör klouzd TAYTli on nayt trips for dı SEYFti av PEsıncırz", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel uygulama (kapatılır) anlatıldığı için 'were' yerine 'are' kullanılır." },
        { en: "Sailors close the ferry doors tightly on night trips for passenger safety.", pron: "SEYlırz klouz dı FEri doorz TAYTli on nayt trips for PEsıncır SEYFti", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'denizciler' yapılmıştır." }
      ],
      expTR: "Çoğul özne (ferry doors) kapatılma eyleminden etkilendiği için 'are + V3 (closed)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'ferry doors' receives the action, requiring 'are + V3 (closed)'.",
      expUA: "Підмет у множині «ferry doors» зазнає дії, тому вживається «are + V3 (closed)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Seçim Sorusu (Etken - Which)",
      tr: "Yolcular sahil kasabasına giderken hangi tren rotasını daha çok seviyor?",
      ua: "Яки&#769;й залізни&#769;чний маршру&#769;т пасажи&#769;ри лю&#769;блять бі&#769;льше, коли&#769; ї&#769;дуть до прибере&#769;жного місте&#769;чка?",
      uaPron: "yaKIY zalizNIÇnıy marŞRUT pasaJIrı LYUblyat BİLşe koLI Yİdut do prıbeREJnoho misTEÇka",
      correctIndex: 0,
      options: [
        { en: "Which train route do passengers like more when they travel to the coastal town?", pron: "viç treyn ruut duu PEsıncırz layk moor ven dey TREvıl tuu dı KOUstıl taun", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Which train route are passengers like more when they travel to the coastal town?", pron: "viç treyn ruut aar PEsıncırz layk moor ven dey TREvıl tuu dı KOUstıl taun", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'are' değil 'do' yardımcı fiili kullanılır." },
        { en: "Which train route does passengers like more when they travel to the coastal town?", pron: "viç treyn ruut daz PEsıncırz layk moor ven dey TREvıl tuu dı KOUstıl taun", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'passengers' çoğul özne olduğu için 'does' yerine 'do' gerekir." },
        { en: "Which train route did passengers like more when they travel to the coastal town?", pron: "viç treyn ruut did PEsıncırz layk moor ven dey TREvıl tuu dı KOUstıl taun", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Yan cümle geniş zaman (travel) olduğu için soruda 'did' yerine 'do' kullanılır." },
        { en: "Which train route is liked more by passengers traveling to the coastal town?", pron: "viç treyn ruut iz laykt moor bay PEsıncırz TREvıling tuu dı KOUstıl taun", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Çoğul özne (passengers) sevme eylemini yaptığı için geniş zaman Etken soruda 'Which + isim + do + özne + V1' kullanılır.",
      expEN: "Since the plural subject 'passengers' performs the action, use 'Which + noun + do + subject + V1'.",
      expUA: "Оскільки дію виконує підмет у множині «passengers», вживається «Which + іменник + do + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Sebep Sorusu (Edilgen - Why)",
      tr: "Havaalanında dış hat yolcularının pasaportları neden iki kez kontrol edilir?",
      ua: "Чому&#769; в аеропорту&#769; паспорти&#769; міжнаро&#769;дних пасажи&#769;рів перевіря&#769;ють дві&#769;чі?",
      uaPron: "çoMU v aeroporTU pasporTI mijnarODnıh pasaJİriv pereviRYAyut DVİçi",
      correctIndex: 0,
      options: [
        { en: "Why are international passengers' passports checked twice at the airport?", pron: "vay aar inTırNEŞınıl PEsıncırz PESports çekt tvays et dı EİRport", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Why do international passengers' passports checked twice at the airport?", pron: "vay duu inTırNEŞınıl PEsıncırz PESports çekt tvays et dı EİRport", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "Why are international passengers' passports check twice at the airport?", pron: "vay aar inTırNEŞınıl PEsıncırz PESports çek tvays et dı EİRport", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (checked) gelmelidir." },
        { en: "Why were international passengers' passports checked twice at the airport?", pron: "vay vöör inTırNEŞınıl PEsıncırz PESports çekt tvays et dı EİRport", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel kural (kontrol edilir) sorulduğu için 'were' yerine 'are' gerekir." },
        { en: "Why do border officers check international passports twice at the airport?", pron: "vay duu BORdır Ofısırz çek inTırNEŞınıl PESports tvays et dı EİRport", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'sınır görevlileri' eklenmiştir." }
      ],
      expTR: "Çoğul özne (passports) kontrol edilme eyleminden etkilendiği için 'Why + are + özne + V3 (checked)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'passports' receives the action, requiring 'Why + are + subject + V3 (checked)'.",
      expUA: "Підмет у множині «passports» зазнає дії, тому вживається «Why + are + підмет + V3 (checked)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Spor ve Dayanışma (Etken)",
      tr: "Spor salonundaki eğitmenler yeni başlayanlara her zaman sabırla destek olur.",
      ua: "Тре&#769;нери в спортза&#769;лі за&#769;вжди терпля&#769;че підтри&#769;мують початкі&#769;вців.",
      uaPron: "TREnerı v sportZAli ZAVjdı terpLYAçe pidTRImuyut poçatKİVtsiv",
      correctIndex: 0,
      options: [
        { en: "The trainers at the gym always support beginners patiently.", pron: "dı TREYnırz et dı cim OOLveyz sıPORT biGİnırz PEYşıntli", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "The trainers at the gym are always supported beginners patiently.", pron: "dı TREYnırz et dı cim aar OOLveyz sıPORtıd biGİnırz PEYşıntli", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Eğitmenler destekleyen (etken) taraftır; 'are supported' anlamı bozar." },
        { en: "The trainers at the gym always supports beginners patiently.", pron: "dı TREYnırz et dı cim OOLveyz sıPORTS biGİnırz PEYşıntli", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'The trainers' çoğul özne olduğu için fiile -s takısı eklenmez." },
        { en: "The trainers at the gym always supported beginners patiently.", pron: "dı TREYnırz et dı cim OOLveyz sıPORtıd biGİnırz PEYşıntli", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'always' geniş zaman alışkanlığı bildirir; 'supported' yerine 'support' kullanılır." },
        { en: "Beginners are always supported patiently by the trainers at the gym.", pron: "biGİnırz aar OOLveyz sıPORtıd PEYşıntli bay dı TREYnırz et dı cim", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Doğru bir Edilgen (Passive) cümledir ancak özne 'yeni başlayanlar' yapılmıştır." }
      ],
      expTR: "Çoğul özne (the trainers) eylemi doğrudan yaptığı için geniş zamanda yalın Etken fiil 'support' kullanılır.",
      expEN: "Since the plural subject 'the trainers' performs the action, use the base active verb 'support'.",
      expUA: "Оскільки дію виконує підмет у множині «the trainers», вживається активне дієслово «support»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Her sabah okul servisleri çocuklar binmeden önce ısıtılır.",
      ua: "Щора&#769;нку шкільні&#769; авто&#769;буси прогріва&#769;ють пе&#769;ред тим, як у них ся&#769;дуть ді&#769;ти.",
      uaPron: "şçoRANku şkilNİ avTObusı prohriVAyut PEred tım yak u nıh SYAdut Dİtı",
      correctIndex: 0,
      options: [
        { en: "School buses are warmed up every morning before the children get on.", pron: "skuul BAsız aar vormd ap EVri MORning biFOR dı ÇİLdrın get on", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "School buses warm up every morning before the children get on.", pron: "skuul BAsız vorm ap EVri MORning biFOR dı ÇİLdrın get on", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Servis araçları şoförlerce ısıtılır; çoğul özneyle 'are warmed up' edilgen yapısı gerekir." },
        { en: "School buses is warmed up every morning before the children get on.", pron: "skuul BAsız iz vormd ap EVri MORning biFOR dı ÇİLdrın get on", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'School buses' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "School buses were warmed up every morning before the children get on.", pron: "skuul BAsız vöör vormd ap EVri MORning biFOR dı ÇİLdrın get on", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every morning' geniş zaman alışkanlığı bildirir; 'were' yerine 'are' kullanılır." },
        { en: "Bus drivers warm up the school buses every morning before children board.", pron: "bas DRAYvırz vorm ap dı skuul BAsız EVri MORning biFOR ÇİLdrın boord", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'otobüs şoförleri' yapılmıştır." }
      ],
      expTR: "Çoğul özne (school buses) ısıtılma eyleminden etkilendiği için 'are + V3 (warmed up)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'school buses' receives the action, requiring 'are + V3 (warmed up)'.",
      expUA: "Підмет у множині «school buses» зазнає дії, тому вживається «are + V3 (warmed up)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Nesne Sorusu (Etken - What)",
      tr: "Komşumuz akşamüstü bahçede otururken misafirlerine ne ikram ediyor?",
      ua: "Чим наш сусі&#769;д пригоща&#769;є госте&#769;й, коли&#769; сиди&#769;ть у саду&#769; надвечі&#769;р?",
      uaPron: "çım naş suSİD prıhoşÇAye hosTEY koLI sıDIT u saDU nadveÇİR",
      correctIndex: 0,
      options: [
        { en: "What does our neighbor serve his guests when they sit in the garden in the afternoon?", pron: "vat daz aur NEYbır söörv hiz gests ven dey sit in dı GAARdın in dı EFtırnuun", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "What is our neighbor serve his guests when they sit in the garden in the afternoon?", pron: "vat iz aur NEYbır söörv hiz gests ven dey sit in dı GAARdın in dı EFtırnuun", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'is' değil 'does' yardımcı fiili kullanılır." },
        { en: "What do our neighbor serve his guests when they sit in the garden in the afternoon?", pron: "vat duu aur NEYbır söörv hiz gests ven dey sit in dı GAARdın in dı EFtırnuun", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'our neighbor' tekil özne olduğu için 'do' yerine 'does' gerekir." },
        { en: "What did our neighbor serve his guests when they sit in the garden in the afternoon?", pron: "vat did aur NEYbır söörv hiz gests ven dey sit in dı GAARdın in dı EFtırnuun", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Yan cümle geniş zaman (sit) olduğu için soruda 'did' yerine 'does' kullanılır." },
        { en: "What is served to guests by our neighbor in the garden in the afternoon?", pron: "vat iz söörvd tuu gests bay aur NEYbır in dı GAARdın in dı EFtırnuun", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Tekil özne (our neighbor) ikram etme eylemini yaptığı için geniş zaman Etken soruda 'What + does + özne + V1' kullanılır.",
      expEN: "Since the singular subject 'our neighbor' performs the action, use 'What + does + subject + V1'.",
      expUA: "Оскільки дію виконує підмет в однині «our neighbor», вживається «What + does + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Yöntem Sorusu (Edilgen - How)",
      tr: "Tren yolculuklarında sıcak yemekler yolculara nasıl ulaştırılır?",
      ua: "Як пасажи&#769;рам доставля&#769;ють гаря&#769;чі стра&#769;ви під час по&#769;їздок по&#769;тягом?",
      uaPron: "yak pasaJIram dostavLYAyut haRYAçi STRAvı pid ças POyizdok POtyahom",
      correctIndex: 0,
      options: [
        { en: "How are hot meals delivered to passengers on train journeys?", pron: "hau aar hat miilz diLİvırd tuu PEsıncırz on treyn CÖÖRniiz", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "How do hot meals delivered to passengers on train journeys?", pron: "hau duu hat miilz diLİvırd tuu PEsıncırz on treyn CÖÖRniiz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "How are hot meals deliver to passengers on train journeys?", pron: "hau aar hat miilz diLİvır tuu PEsıncırz on treyn CÖÖRniiz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (delivered) gelmelidir." },
        { en: "How were hot meals delivered to passengers on train journeys?", pron: "hau vöör hat miilz diLİvırd tuu PEsıncırz on treyn CÖÖRniiz", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel işleyiş (nasıl ulaştırılır) sorulduğu için 'were' yerine 'are' gerekir." },
        { en: "How do dining car staff deliver hot meals to passengers on trains?", pron: "hau duu DAYning kaar stef diLİvır hat miilz tuu PEsıncırz on treynz", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'restoran vagonu personeli' eklenmiştir." }
      ],
      expTR: "Çoğul özne (hot meals) ulaştırılma eyleminden etkilendiği için 'How + are + özne + V3 (delivered)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'hot meals' receives the action, requiring 'How + are + subject + V3 (delivered)'.",
      expUA: "Підмет у множині «hot meals» зазнає дії, тому вживається «How + are + підмет + V3 (delivered)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Uçak ve Yolculuk Nezaketi (Etken)",
      tr: "Pilot uçuş başlamadan önce tüm yolculara güzel bir yolculuk diler.",
      ua: "Піло&#769;т пе&#769;ред поча&#769;тком польо&#769;ту бажа&#769;є всім пасажи&#769;рам приє&#769;мної подорожі.",
      uaPron: "piLOT PEred poÇATkom poLYOtu baJAye vsim pasaJIram prıYEMnoyi POdoroji",
      correctIndex: 0,
      options: [
        { en: "The pilot wishes all passengers a pleasant journey before the flight begins.", pron: "dı PAYlıt Vİşız ool PEsıncırz ı PLEzınt CÖÖRni biFOR dı flayt biGİNZ", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "The pilot is wished all passengers a pleasant journey before the flight begins.", pron: "dı PAYlıt iz vişt ool PEsıncırz ı PLEzınt CÖÖRni biFOR dı flayt biGİNZ", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Pilot iyi dilekte bulunan (etken) kişidir; 'is wished' anlamı bozar." },
        { en: "The pilot wish all passengers a pleasant journey before the flight begins.", pron: "dı PAYlıt viş ool PEsıncırz ı PLEzınt CÖÖRni biFOR dı flayt biGİNZ", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Tekil özne (pilot) için fiile -es takısı (wishes) eklenir." },
        { en: "The pilot wished all passengers a pleasant journey before the flight begins.", pron: "dı PAYlıt vişt ool PEsıncırz ı PLEzınt CÖÖRni biFOR dı flayt biGİNZ", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Yan cümle geniş zaman (begins) olduğu için 'wished' yerine 'wishes' kullanılır." },
        { en: "All passengers are wished a pleasant journey by the pilot before the flight.", pron: "ool PEsıncırz aar vişt ı PLEzınt CÖÖRni bay dı PAYlıt biFOR dı flayt", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Doğru bir Edilgen (Passive) cümledir ancak özne 'tüm yolcular' yapılmıştır." }
      ],
      expTR: "Tekil özne (the pilot) eylemi doğrudan yaptığı için geniş zamanda Etken fiil 'wishes' kullanılır.",
      expEN: "Since the singular subject 'the pilot' performs the action, use the active verb 'wishes'.",
      expUA: "Оскільки дію виконує підмет в однині «the pilot», вживається активне дієслово «wishes»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Mahalle parkındaki banklar her bahar parlak renklere boyanır.",
      ua: "Ла&#769;вки в райо&#769;нному па&#769;рку щовесни&#769; фарбу&#769;ють у яскра&#769;ві кольори&#769;.",
      uaPron: "LAVkı v raYONnomu PARku şçovesNI farBUyut u yasKRAvi kolyoRI",
      correctIndex: 0,
      options: [
        { en: "The benches in the neighborhood park are painted in bright colors every spring.", pron: "dı BENçız in dı NEYbırhud park aar PEYNtıd in brayt KAlırz EVri spring", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "The benches in the neighborhood park paint in bright colors every spring.", pron: "dı BENçız in dı NEYbırhud park peynt in brayt KAlırz EVri spring", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Banklar kendi kendini boyamaz; çoğul özneyle 'are painted' edilgen yapısı gerekir." },
        { en: "The benches in the neighborhood park is painted in bright colors every spring.", pron: "dı BENçız in dı NEYbırhud park iz PEYNtıd in brayt KAlırz EVri spring", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'The benches' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "The benches in the neighborhood park were painted in bright colors every spring.", pron: "dı BENçız in dı NEYbırhud park vöör PEYNtıd in brayt KAlırz EVri spring", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every spring' geniş zaman alışkanlığı bildirir; 'were' yerine 'are' kullanılır." },
        { en: "Neighborhood volunteers paint the park benches in bright colors every spring.", pron: "NEYbırhud valınTİRZ peynt dı park BENçız in brayt KAlırz EVri spring", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'mahalle gönüllüleri' yapılmıştır." }
      ],
      expTR: "Çoğul özne (the benches) boyanma eyleminden etkilendiği için 'are + V3 (painted)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'the benches' receives the action, requiring 'are + V3 (painted)'.",
      expUA: "Підмет у множині «the benches» зазнає дії, тому вживається «are + V3 (painted)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Kişi Sorusu (Etken - Who)",
      tr: "Feribot limana yanaştığında halatları iskeleye kim bağlıyor?",
      ua: "Хто прив’я&#769;зує кана&#769;ти до прича&#769;лу, коли&#769; поро&#769;м прибува&#769;є в порт?",
      uaPron: "hto prıvYAzuYe kaNAtı do prıÇAlu koLI poROM prıbuVAye v port",
      correctIndex: 0,
      options: [
        { en: "Who ties the ropes to the dock when the ferry arrives at the port?", pron: "huu tayz dı roups tuu dı dak ven dı FEri ıRAYVZ et dı port", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Who is tie the ropes to the dock when the ferry arrives at the port?", pron: "huu iz tay dı roups tuu dı dak ven dı FEri ıRAYVZ et dı port", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Etken geniş zaman sorusunda 'is' yardımcı fiili kullanılmaz." },
        { en: "Who tie the ropes to the dock when the ferry arrives at the port?", pron: "huu tay dı roups tuu dı dak ven dı FEri ıRAYVZ et dı port", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Who' tekil özne kabul edildiği için fiile -s takısı (ties) eklenir." },
        { en: "Who tied the ropes to the dock when the ferry arrives at the port?", pron: "huu tayd dı roups tuu dı dak ven dı FEri ıRAYVZ et dı port", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Yan cümle geniş zaman (arrives) olduğu için 'tied' yerine 'ties' kullanılır." },
        { en: "Who are the ropes tied by when the ferry arrives at the port?", pron: "huu aar dı roups tayd bay ven dı FEri ıRAYVZ et dı port", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) sorudur; Türkçe soru ise Etken yapıdadır." }
      ],
      expTR: "Özneyi soran 'Who' sorularında 'do/does' kullanılmaz; doğrudan tekil Etken fiil 'ties' gelir.",
      expEN: "Subject 'Who' questions omit 'do/does' and directly take the singular active verb 'ties'.",
      expUA: "У питаннях до підмета зі словом «Who» допоміжне «do/does» не вживається — ставиться дієслово «ties»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Yer Sorusu (Edilgen - Where)",
      tr: "Yolcuların otobüs kartları mahallemizde nerede doldurulur?",
      ua: "Де в на&#769;шому райо&#769;ні попо&#769;внюють проїзні&#769; ка&#769;ртки пасажи&#769;рів?",
      uaPron: "de v NAşomu raYOni poPOVnyuyut proyizNİ KARTkı pasaJİriv",
      correctIndex: 0,
      options: [
        { en: "Where are passengers' bus cards reloaded in our neighborhood?", pron: "veer aar PEsıncırz bas kaardz riiLOUdıd in aur NEYbırhud", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Where do passengers' bus cards reloaded in our neighborhood?", pron: "veer duu PEsıncırz bas kaardz riiLOUdıd in aur NEYbırhud", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "Where are passengers' bus cards reload in our neighborhood?", pron: "veer aar PEsıncırz bas kaardz riiLOUD in aur NEYbırhud", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (reloaded) gelmelidir." },
        { en: "Where were passengers' bus cards reloaded in our neighborhood?", pron: "veer vöör PEsıncırz bas kaardz riiLOUdıd in aur NEYbırhud", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel düzen (nerede doldurulur) sorulduğu için 'were' yerine 'are' gerekir." },
        { en: "Where do local shops reload bus cards in our neighborhood?", pron: "veer duu LOUkıl şaps riiLOUD bas kaardz in aur NEYbırhud", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'yerel dükkanlar' eklenmiştir." }
      ],
      expTR: "Çoğul özne (bus cards) doldurulma eyleminden etkilendiği için 'Where + are + özne + V3 (reloaded)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'bus cards' receives the action, requiring 'Where + are + subject + V3 (reloaded)'.",
      expUA: "Підмет у множині «bus cards» зазнає дії, тому вживається «Where + are + підмет + V3 (reloaded)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Ev Ortamı ve Aile (Etken)",
      tr: "Annem ve babam her akşam çay içerken günlerinin nasıl geçtiğini konuşur.",
      ua: "Мої&#769; батьки&#769; щове&#769;чора за ча&#769;єм обгово&#769;рюють, як мину&#769;в ї&#769;хній день.",
      uaPron: "moYİ batKI şçoVEçora za ÇAyem obhoVOryuyut yak mıNUV YİHniy den",
      correctIndex: 0,
      options: [
        { en: "My parents talk about how their day went while drinking tea every evening.", pron: "may PEIrınts took ıBAUT hau deir dey vent vayl DRİNking tii EVri İİVning", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "My parents are talked about how their day went while drinking tea every evening.", pron: "may PEIrınts aar tookt ıBAUT hau deir dey vent vayl DRİNking tii EVri İİVning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Annem ve babam konuşan (etken) kişilerdir; 'are talked' anlamı bozar." },
        { en: "My parents talks about how their day went while drinking tea every evening.", pron: "may PEIrınts tooks ıBAUT hau deir dey vent vayl DRİNking tii EVri İİVning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'My parents' çoğul özne olduğu için fiile -s takısı eklenmez." },
        { en: "My parents talked about how their day went while drinking tea every evening.", pron: "may PEIrınts tookt ıBAUT hau deir dey vent vayl DRİNking tii EVri İİVning", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every evening' geniş zaman alışkanlığı bildirir; 'talked' yerine 'talk' kullanılır." },
        { en: "Their day is talked about by my parents over tea every evening.", pron: "deir dey iz tookt ıBAUT bay may PEIrınts OUvır tii EVri İİVning", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Çoğul özne (my parents) konuşma eylemini doğrudan yaptığı için geniş zamanda yalın Etken fiil 'talk' kullanılır.",
      expEN: "Since the plural subject 'my parents' performs the action, use the base active verb 'talk'.",
      expUA: "Оскільки дію виконує підмет у множині «my parents», вживається активне дієслово «talk»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Havaalanında yolcuların biniş kartları kapıda nazikçe kontrol edilir.",
      ua: "В аеропорту&#769; посадко&#769;ві тало&#769;ни пасажи&#769;рів ві&#769;чливо перевіря&#769;ють бі&#769;ля ви&#769;ходу.",
      uaPron: "v aeroporTU posadKOvi taLOnı pasaJİriv VİÇlıvo pereviRYAyut Bİlya VIhodu",
      correctIndex: 0,
      options: [
        { en: "Passengers' boarding passes are checked politely at the gate at the airport.", pron: "PEsıncırz BORding PEsız aar çekt pıLAYTli et dı geyt et dı EİRport", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Passengers' boarding passes check politely at the gate at the airport.", pron: "PEsıncırz BORding PEsız çek pıLAYTli et dı geyt et dı EİRport", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Biniş kartları kendi kendini kontrol etmez; çoğul özneyle 'are checked' edilgen yapısı gerekir." },
        { en: "Passengers' boarding passes is checked politely at the gate at the airport.", pron: "PEsıncırz BORding PEsız iz çekt pıLAYTli et dı geyt et dı EİRport", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'boarding passes' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "Passengers' boarding passes were checked politely at the gate at the airport.", pron: "PEsıncırz BORding PEsız vöör çekt pıLAYTli et dı geyt et dı EİRport", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel uygulama (kontrol edilir) anlatıldığı için 'were' yerine 'are' kullanılır." },
        { en: "Gate staff members check boarding passes politely at the airport.", pron: "geyt stef MEMbırz çek BORding PEsız pıLAYTli et dı EİRport", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'kapı personeli' yapılmıştır." }
      ],
      expTR: "Çoğul özne (boarding passes) kontrol edilme eyleminden etkilendiği için 'are + V3 (checked)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'boarding passes' receives the action, requiring 'are + V3 (checked)'.",
      expUA: "Підмет у множині «boarding passes» зазнає дії, тому вживається «are + V3 (checked)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Zaman Sorusu (Etken - When)",
      tr: "Sabah spor yapan komşularımız parktan eve ne zaman dönüyor?",
      ua: "Коли&#769; на&#769;ші сусі&#769;ди, які&#769; займа&#769;ються ра&#769;нковим спо&#769;ртом, поверта&#769;ються з па&#769;рку додо&#769;му?",
      uaPron: "koLI NAşi suSİdı yaKİ zayMAyutsya RANkovım SPORtom poverTAyutsya z PARku doDOmu",
      correctIndex: 0,
      options: [
        { en: "When do our neighbors who exercise in the morning return home from the park?", pron: "ven duu aur NEYbırz huu EKşırsayz in dı MORning riTÖÖRN houm fram dı park", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "When are our neighbors who exercise in the morning return home from the park?", pron: "ven aar aur NEYbırz huu EKşırsayz in dı MORning riTÖÖRN houm fram dı park", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'are' değil 'do' yardımcı fiili kullanılır." },
        { en: "When does our neighbors who exercise in the morning return home from the park?", pron: "ven daz aur NEYbırz huu EKşırsayz in dı MORning riTÖÖRN houm fram dı park", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'our neighbors' çoğul özne olduğu için 'does' yerine 'do' gerekir." },
        { en: "When did our neighbors who exercise in the morning return home from the park?", pron: "ven did aur NEYbırz huu EKşırsayz in dı MORning riTÖÖRN houm fram dı park", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (ne zaman dönüyor) sorulduğu için 'did' yerine 'do' kullanılır." },
        { en: "When is the park left by our neighbors after their morning exercise?", pron: "ven iz dı park left bay aur NEYbırz EFtır deir MORning EKşırsayz", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Çoğul özne (our neighbors) dönme eylemini yaptığı için geniş zaman Etken soruda 'When + do + özne + V1' kullanılır.",
      expEN: "Since the plural subject 'our neighbors' performs the action, use 'When + do + subject + V1'.",
      expUA: "Оскільки дію виконує підмет у множині «our neighbors», вживається «When + do + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Seçim Sorusu (Edilgen - Which)",
      tr: "Yolcuların dinlenmesi için tren garında hangi bekleme odaları açık tutulur?",
      ua: "Які&#769; кімна&#769;ти очі&#769;кування на вокза&#769;лі трима&#769;ють відчи&#769;неними для відпочи&#769;нку пасажи&#769;рів?",
      uaPron: "yaKİ kimNAtı oÇİkuvannya na vokZAli trıMAyut vidÇInenımı dlya vidpoÇINku pasaJİriv",
      correctIndex: 0,
      options: [
        { en: "Which waiting rooms at the train station are kept open for passengers to rest?", pron: "viç VEYting ruumz et dı treyn STEYşın aar kept OUpın for PEsıncırz tuu rest", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Which waiting rooms at the train station do kept open for passengers to rest?", pron: "viç VEYting ruumz et dı treyn STEYşın duu kept OUpın for PEsıncırz tuu rest", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "Which waiting rooms at the train station are keep open for passengers to rest?", pron: "viç VEYting ruumz et dı treyn STEYşın aar kiip OUpın for PEsıncırz tuu rest", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (kept) gelmelidir." },
        { en: "Which waiting rooms at the train station were kept open for passengers to rest?", pron: "viç VEYting ruumz et dı treyn STEYşın vöör kept OUpın for PEsıncırz tuu rest", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (açık tutulur) sorulduğu için 'were' yerine 'are' gerekir." },
        { en: "Which waiting rooms does the station keep open for passengers to rest?", pron: "viç VEYting ruumz daz dı STEYşın kiip OUpın for PEsıncırz tuu rest", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'istasyon' eklenmiştir." }
      ],
      expTR: "Çoğul özne (which waiting rooms) açık tutulma eyleminden etkilendiği için 'Which + çoğul isim + are + V3 (kept)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'which waiting rooms' receives the action, requiring 'Which + plural noun + are + V3 (kept)'.",
      expUA: "Підмет у множині «which waiting rooms» зазнає дії, тому вживається «Which + іменник + are + V3 (kept)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Taksi ve Günlük Nezaket (Etken)",
      tr: "Güler yüzlü taksi şoförü yaşlı kadının ağır çantalarını bagaja yerleştirir.",
      ua: "Приві&#769;тний воді&#769;й таксі&#769; кладе&#769; важкі&#769; су&#769;мки лі&#769;тньої жі&#769;нки в бага&#769;жник.",
      uaPron: "prıVİTniy voDİY takSİ klaDE vajKİ SUMkı LİTnyoyi JİNkı v baHAJnık",
      correctIndex: 0,
      options: [
        { en: "The cheerful taxi driver puts the elderly woman's heavy bags in the trunk.", pron: "dı ÇİİRfıl TEKsi DRAYvır puts dı ELdırli VUmınz HEvi begz in dı trank", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "The cheerful taxi driver is put the elderly woman's heavy bags in the trunk.", pron: "dı ÇİİRfıl TEKsi DRAYvır iz put dı ELdırli VUmınz HEvi begz in dı trank", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Şoför çantaları koyan (etken) kişidir; 'is put' anlamı bozar." },
        { en: "The cheerful taxi driver put the elderly woman's heavy bags in the trunk.", pron: "dı ÇİİRfıl TEKsi DRAYvır put dı ELdırli VUmınz HEvi begz in dı trank", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Tekil özne (driver) için geniş zamanda fiile -s takısı (puts) eklenir." },
        { en: "The cheerful taxi driver was putting the elderly woman's heavy bags in the trunk.", pron: "dı ÇİİRfıl TEKsi DRAYvır vaz PUting dı ELdırli VUmınz HEvi begz in dı trank", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (yerleştirir) anlatıldığı için 'was putting' yerine 'puts' kullanılır." },
        { en: "The elderly woman's heavy bags are put in the trunk by the cheerful taxi driver.", pron: "dı ELdırli VUmınz HEvi begz aar put in dı trank bay dı ÇİİRfıl TEKsi DRAYvır", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Doğru bir Edilgen (Passive) cümledir ancak özne 'ağır çantalar' yapılmıştır." }
      ],
      expTR: "Tekil özne (the cheerful taxi driver) eylemi doğrudan yaptığı için geniş zamanda Etken fiil 'puts' kullanılır.",
      expEN: "Since the singular subject 'the cheerful taxi driver' performs the action, use the active verb 'puts'.",
      expUA: "Оскільки дію виконує підмет в однині «the cheerful taxi driver», вживається активне дієслово «puts»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Yolcuların rahat etmesi için minibüs camları sıcak günlerde açılır.",
      ua: "У спеко&#769;тні дні ві&#769;кна маршру&#769;тки відчиня&#769;ють, щоб пасажи&#769;рам бу&#769;ло комфортно.",
      uaPron: "u speKOTni dni VİKna marŞRUTkı vidçıNYAyut şçob pasaJIram BUlo komFORTno",
      correctIndex: 0,
      options: [
        { en: "Minibus windows are opened on hot days so passengers feel comfortable.", pron: "Mİnibas VİNdouz aar OUpınd on hat deyz sou PEsıncırz fiil KAMfırtıbıl", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Minibus windows open on hot days so passengers feel comfortable.", pron: "Mİnibas VİNdouz OUpın on hat deyz sou PEsıncırz fiil KAMfırtıbıl", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Camlar şoför veya yolcularca açılır; çoğul özneyle 'are opened' edilgen yapısı gerekir." },
        { en: "Minibus windows is opened on hot days so passengers feel comfortable.", pron: "Mİnibas VİNdouz iz OUpınd on hat deyz sou PEsıncırz fiil KAMfırtıbıl", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Minibus windows' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "Minibus windows were opened on hot days so passengers feel comfortable.", pron: "Mİnibas VİNdouz vöör OUpınd on hat deyz sou PEsıncırz fiil KAMfırtıbıl", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel uygulama (açılır) anlatıldığı için 'were' yerine 'are' kullanılır." },
        { en: "Drivers open the minibus windows on hot days for passenger comfort.", pron: "DRAYvırz OUpın dı Mİnibas VİNdouz on hat deyz for PEsıncır KAMfırt", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'şoförler' yapılmıştır." }
      ],
      expTR: "Çoğul özne (minibus windows) açılma eyleminden etkilendiği için 'are + V3 (opened)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'minibus windows' receives the action, requiring 'are + V3 (opened)'.",
      expUA: "Підмет у множині «minibus windows» зазнає дії, тому вживається «are + V3 (opened)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Sebep Sorusu (Etken - Why)",
      tr: "Yolcular feribot iskeleye yaklaşırken neden eşyalarını hazırlıyor?",
      ua: "Чому&#769; пасажи&#769;ри готу&#769;ють свої&#769; ре&#769;чі, коли&#769; поро&#769;м наближа&#769;ється до прича&#769;лу?",
      uaPron: "çoMU pasaJIrı hoTUyut svoYİ REçi koLI poROM nablıJAyetsya do prıÇAlu",
      correctIndex: 0,
      options: [
        { en: "Why do passengers prepare their belongings when the ferry approaches the dock?", pron: "vay duu PEsıncırz priPEİR deir biLONGingz ven dı FEri ıPROUçız dı dak", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Why are passengers prepare their belongings when the ferry approaches the dock?", pron: "vay aar PEsıncırz priPEİR deir biLONGingz ven dı FEri ıPROUçız dı dak", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'are' değil 'do' yardımcı fiili kullanılır." },
        { en: "Why does passengers prepare their belongings when the ferry approaches the dock?", pron: "vay daz PEsıncırz priPEİR deir biLONGingz ven dı FEri ıPROUçız dı dak", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'passengers' çoğul özne olduğu için 'does' yerine 'do' gerekir." },
        { en: "Why did passengers prepare their belongings when the ferry approaches the dock?", pron: "vay did PEsıncırz priPEİR deir biLONGingz ven dı FEri ıPROUçız dı dak", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Yan cümle geniş zaman (approaches) olduğu için soruda 'did' yerine 'do' kullanılır." },
        { en: "Why are belongings prepared by passengers when the ferry approaches the dock?", pron: "vay aar biLONGingz priPEİRD bay PEsıncırz ven dı FEri ıPROUçız dı dak", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Çoğul özne (passengers) hazırlama eylemini yaptığı için geniş zaman Etken soruda 'Why + do + özne + V1' kullanılır.",
      expEN: "Since the plural subject 'passengers' performs the action, use 'Why + do + subject + V1'.",
      expUA: "Оскільки дію виконує підмет у множині «passengers», вживається «Why + do + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Kişi Sorusu (Edilgen - Who ... by)",
      tr: "Mahalledeki yaşlı komşuların bahçeleri kimin tarafından temizlenir?",
      ua: "Ким прибира&#769;ють сади&#769; лі&#769;тніх сусі&#769;дів у на&#769;шому райо&#769;ні?",
      uaPron: "kım prıbıRAyut saDI LİTnih suSİdiv u NAşomu raYOni",
      correctIndex: 0,
      options: [
        { en: "Who are the gardens of elderly neighbors cleaned by in our neighborhood?", pron: "huu aar dı GAARdınz av ELdırli NEYbırz kliind bay in aur NEYbırhud", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Who do the gardens of elderly neighbors cleaned by in our neighborhood?", pron: "huu duu dı GAARdınz av ELdırli NEYbırz kliind bay in aur NEYbırhud", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "Who are the gardens of elderly neighbors clean by in our neighborhood?", pron: "huu aar dı GAARdınz av ELdırli NEYbırz kliin bay in aur NEYbırhud", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (cleaned) gelmelidir." },
        { en: "Who were the gardens of elderly neighbors cleaned by in our neighborhood?", pron: "huu vöör dı GAARdınz av ELdırli NEYbırz kliind bay in aur NEYbırhud", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (temizlenir) sorulduğu için 'were' yerine 'are' gerekir." },
        { en: "Who cleans the gardens of elderly neighbors in our neighborhood?", pron: "huu kliinz dı GAARdınz av ELdırli NEYbırz in aur NEYbırhud", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) sorudur (kim temizler); Türkçe soru ise Edilgendir." }
      ],
      expTR: "'Kimin tarafından' anlamındaki geniş zaman edilgen soru çoğul özneyle 'Who + are + özne + V3 (cleaned) + by' şeklinde kurulur.",
      expEN: "To ask 'by whom' in the present passive with a plural subject, use 'Who + are + subject + V3 (cleaned) + by'.",
      expUA: "Щоб запитати «ким» у теперішньому пасивному стані з множиною, вживається «Who + are + підмет + V3 (cleaned) + by»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Dostluk ve İletişim (Etken)",
      tr: "Uzaktaki arkadaşım her hafta sonu beni arar ve halimi hatırımı sorar.",
      ua: "Мій друг, яки&#769;й живе&#769; дале&#769;ко, щовихідни&#769;х телефону&#769;є мені&#769; і пита&#769;є, як у ме&#769;не спра&#769;ви.",
      uaPron: "miy druh yaKIY jıVE daLEko şçovıhidNIH telefoNUye meNİ i pıTAye yak u MEne SPRAvı",
      correctIndex: 0,
      options: [
        { en: "My friend who lives far away calls me every weekend and asks how I am.", pron: "may frend huu livz faar ıVEY koolz mii EVri VİİKend end esks hau ay em", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "My friend who lives far away is called me every weekend and asked how I am.", pron: "may frend huu livz faar ıVEY iz koold mii EVri VİİKend end eskt hau ay em", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Arkadaşım arayan (etken) kişidir; 'is called' anlamı bozar." },
        { en: "My friend who lives far away call me every weekend and ask how I am.", pron: "may frend huu livz faar ıVEY kool mii EVri VİİKend end esk hau ay em", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Tekil özne (my friend) için fiillere -s takısı (calls / asks) eklenir." },
        { en: "My friend who lives far away called me every weekend and asked how I am.", pron: "may frend huu livz faar ıVEY koold mii EVri VİİKend end eskt hau ay em", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every weekend' geniş zaman alışkanlığı bildirir; geçmiş zaman kullanılmaz." },
        { en: "I am called every weekend by my friend who lives far away.", pron: "ay em koold EVri VİİKend bay may frend huu livz faar ıVEY", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Doğru bir Edilgen (Passive) cümledir ancak özne 'ben (I)' yapılmıştır." }
      ],
      expTR: "Tekil özne (my friend) eylemleri doğrudan yaptığı için geniş zamanda Etken fiiller 'calls' ve 'asks' kullanılır.",
      expEN: "Since the singular subject 'my friend' performs the actions, use 'calls' and 'asks'.",
      expUA: "Оскільки дію виконує підмет в однині «my friend», вживаються дієслова «calls» та «asks»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Havaalanında uçuş bilgileri büyük ekranlarda üç dilde gösterilir.",
      ua: "В аеропорту&#769; інформа&#769;цію про ре&#769;йси пока&#769;зують на вели&#769;ких екра&#769;нах трьома&#769; мо&#769;вами.",
      uaPron: "v aeroporTU inforMAtsiyu pro REYsı poKAzuYut na veLIkıh ekRAnah tryoMA MOvamı",
      correctIndex: 0,
      options: [
        { en: "Flight information is displayed in three languages on big screens at the airport.", pron: "flayt infırMEYşın iz disPLEYD in thrii LENGvıcız on big skriinz et dı EİRport", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Flight information displays in three languages on big screens at the airport.", pron: "flayt infırMEYşın disPLEYZ in thrii LENGvıcız on big skriinz et dı EİRport", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Bilgi kendi kendini göstermez; tekil özneyle 'is displayed' edilgen yapısı gerekir." },
        { en: "Flight information are displayed in three languages on big screens at the airport.", pron: "flayt infırMEYşın aar disPLEYD in thrii LENGvıcız on big skriinz et dı EİRport", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'information' sayılamayan tekil isim olduğu için 'are' yerine 'is' kullanılır." },
        { en: "Flight information was displayed in three languages on big screens at the airport.", pron: "flayt infırMEYşın vaz disPLEYD in thrii LENGvıcız on big skriinz et dı EİRport", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel kural (gösterilir) anlatıldığı için 'was' yerine 'is' kullanılır." },
        { en: "Airport screens display flight information in three languages for travelers.", pron: "EİRport skriinz disPLEY flayt infırMEYşın in thrii LENGvıcız for TREvılırz", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'havaalanı ekranları' yapılmıştır." }
      ],
      expTR: "Sayılamayan tekil isim olan 'flight information' gösterilme eyleminden etkilendiği için 'is + V3 (displayed)' edilgen yapısı kullanılır.",
      expEN: "'Flight information' is a singular uncountable subject receiving the action, requiring 'is + V3 (displayed)'.",
      expUA: "«Flight information» — незлічуваний підмет в однині, над яким виконується дія, тому вживається «is + V3 (displayed)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Nesne Sorusu (Etken - What)",
      tr: "Genç sporcular sabah antrenmanından önce çantalarına ne koyuyor?",
      ua: "Що молоді&#769; спортсме&#769;ни кладу&#769;ть у свої&#769; су&#769;мки пе&#769;ред ра&#769;нковим тренува&#769;нням?",
      uaPron: "şço moloDİ sportsMEnı klaDUT u svoYİ SUMkı PEred RANkovım trenuVANnyam",
      correctIndex: 0,
      options: [
        { en: "What do young athletes put in their bags before morning training?", pron: "vat duu yang EThliits put in deir begz biFOR MORning TREYning", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "What are young athletes put in their bags before morning training?", pron: "vat aar yang EThliits put in deir begz biFOR MORning TREYning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'are' değil 'do' yardımcı fiili kullanılır." },
        { en: "What does young athletes put in their bags before morning training?", pron: "vat daz yang EThliits put in deir begz biFOR MORning TREYning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'young athletes' çoğul özne olduğu için 'does' yerine 'do' gerekir." },
        { en: "What did young athletes put in their bags before morning training?", pron: "vat did yang EThliits put in deir begz biFOR MORning TREYning", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (ne koyuyor) sorulduğu için 'did' yerine 'do' kullanılır." },
        { en: "What is put in the bags by young athletes before morning training?", pron: "vat iz put in dı begz bay yang EThliits biFOR MORning TREYning", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Çoğul özne (young athletes) koyma eylemini yaptığı için geniş zaman Etken soruda 'What + do + özne + V1' kullanılır.",
      expEN: "Since the plural subject 'young athletes' performs the action, use 'What + do + subject + V1'.",
      expUA: "Оскільки дію виконує підмет у множині «young athletes», вживається «What + do + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Yer Sorusu (Edilgen - Where)",
      tr: "Yolcuların dinlenmesi için tren istasyonunda ücretsiz su şişeleri nerede dağıtılır?",
      ua: "Де на залізни&#769;чній ста&#769;нції роздаю&#769;ть безкошто&#769;вні пля&#769;шки води&#769; для пасажи&#769;рів?",
      uaPron: "de na zalizNIÇniy STANtsiyi rozdaYUT bezkoşTOVni PLYAşkı voDI dlya pasaJİriv",
      correctIndex: 0,
      options: [
        { en: "Where are free water bottles handed out to passengers at the train station?", pron: "veer aar frii VOdır BAtılz HENdıd aut tuu PEsıncırz et dı treyn STEYşın", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Where do free water bottles handed out to passengers at the train station?", pron: "veer duu frii VOdır BAtılz HENdıd aut tuu PEsıncırz et dı treyn STEYşın", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "Where are free water bottles hand out to passengers at the train station?", pron: "veer aar frii VOdır BAtılz hend aut tuu PEsıncırz et dı treyn STEYşın", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (handed out) gelmelidir." },
        { en: "Where were free water bottles handed out to passengers at the train station?", pron: "veer vöör frii VOdır BAtılz HENdıd aut tuu PEsıncırz et dı treyn STEYşın", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (nerede dağıtılır) sorulduğu için 'were' yerine 'are' gerekir." },
        { en: "Where do volunteers hand out free water bottles to passengers at the station?", pron: "veer duu valınTİRZ hend aut frii VOdır BAtılz tuu PEsıncırz et dı STEYşın", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'gönüllüler' eklenmiştir." }
      ],
      expTR: "Çoğul özne (free water bottles) dağıtılma eyleminden etkilendiği için 'Where + are + özne + V3 (handed out)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'free water bottles' receives the action, requiring 'Where + are + subject + V3 (handed out)'.",
      expUA: "Підмет у множині «free water bottles» зазнає дії, тому вживається «Where + are + підмет + V3 (handed out)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Ulaşım ve Yardımlaşma (Etken)",
      tr: "Minibüs şoförü durağa koşan yaşlı adamı görünce hemen yavaşlar ve durur.",
      ua: "Коли&#769; воді&#769;й маршру&#769;тки ба&#769;чить лі&#769;тнього чолові&#769;ка, яки&#769;й біжи&#769;ть до зупи&#769;нки, він одра&#769;зу спові&#769;льнюється і зупиня&#769;ється.",
      uaPron: "koLI voDİY marŞRUTkı BAçıt LİTnyoho çoloVİka yaKIY biJIT do zuPINkı vin odRAzu spoVİLnyuyetsya i zupıNYAyetsya",
      correctIndex: 0,
      options: [
        { en: "When the minibus driver sees the elderly man running to the stop, he immediately slows down and stops.", pron: "ven dı Mİnibas DRAYvır siiz dı ELdırli men RAning tuu dı stap hii iMİİdiıtli slouz daun end staps", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "When the minibus driver sees the elderly man running to the stop, he is immediately slowed down and stopped.", pron: "ven dı Mİnibas DRAYvır siiz dı ELdırli men RAning tuu dı stap hii iz iMİİdiıtli sloud daun end stapt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Şoför aracı yavaşlatan (etken) kişidir; 'is slowed down' anlamı bozar." },
        { en: "When the minibus driver sees the elderly man running to the stop, he immediately slow down and stop.", pron: "ven dı Mİnibas DRAYvır siiz dı ELdırli men RAning tuu dı stap hii iMİİdiıtli slou daun end stap", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'he' tekil öznesi için fiillere -s takısı (slows / stops) eklenir." },
        { en: "When the minibus driver sees the elderly man running to the stop, he immediately slowed down and stopped.", pron: "ven dı Mİnibas DRAYvır siiz dı ELdırli men RAning tuu dı stap hii iMİİdiıtli sloud daun end stapt", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Yan cümle geniş zaman (sees) olduğu için 'slows down and stops' kullanılır." },
        { en: "The minibus is immediately stopped by the driver when an elderly man runs to the stop.", pron: "dı Mİnibas iz iMİİdiıtli stapt bay dı DRAYvır ven en ELdırli men ranz tuu dı stap", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Tekil özne (he) yavaşlama ve durma eylemlerini doğrudan yaptığı için geniş zamanda Etken fiiller 'slows down' ve 'stops' kullanılır.",
      expEN: "Since the singular subject 'he' performs the actions, use the active verbs 'slows down' and 'stops'.",
      expUA: "Оскільки дію виконує підмет в однині «he», вживаються активні дієслова «slows down» та «stops»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Her akşam uçuşlar bittikten sonra havaalanı pistleri ışıklarla aydınlatılır.",
      ua: "Щове&#769;чора пі&#769;сля заверше&#769;ння ре&#769;йсів злі&#769;тні сму&#769;ги аеропо&#769;рту освітлю&#769;ють ліхтаря&#769;ми.",
      uaPron: "şçoVEçora PİSlya zaVERşennya REYsiv ZLİTni SMUhi aeroPORTu osVİTlyuyut lihtaryaMI",
      correctIndex: 0,
      options: [
        { en: "Airport runways are lit with bright lights every evening after flights finish.", pron: "EİRport RANveyz aar lit vid brayt layts EVri İİVning EFtır flayts Fİniş", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Airport runways light with bright lights every evening after flights finish.", pron: "EİRport RANveyz layt vid brayt layts EVri İİVning EFtır flayts Fİniş", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Pistler kendi kendini aydınlatmaz; çoğul özneyle 'are lit' edilgen yapısı gerekir." },
        { en: "Airport runways is lit with bright lights every evening after flights finish.", pron: "EİRport RANveyz iz lit vid brayt layts EVri İİVning EFtır flayts Fİniş", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Airport runways' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "Airport runways were lit with bright lights every evening after flights finish.", pron: "EİRport RANveyz vöör lit vid brayt layts EVri İİVning EFtır flayts Fİniş", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Yan cümle geniş zaman (finish) olduğu için 'were' yerine 'are' kullanılır." },
        { en: "Control tower staff light the airport runways every evening after flights finish.", pron: "kınTROUL TAUır stef layt dı EİRport RANveyz EVri İİVning EFtır flayts Fİniş", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'kontrol kulesi personeli' yapılmıştır." }
      ],
      expTR: "Çoğul özne (airport runways) aydınlatılma eyleminden etkilendiği için 'are + V3 (lit)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'airport runways' receives the action, requiring 'are + V3 (lit)'.",
      expUA: "Підмет у множині «airport runways» зазнає дії, тому вживається «are + V3 (lit)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Yöntem Sorusu (Etken - How)",
      tr: "Yolcular feribotta deniz tutmasını önlemek için nefes egzersizlerini nasıl yapıyor?",
      ua: "Як пасажи&#769;ри ро&#769;блять ди&#769;хальні впра&#769;ви на поро&#769;мі, щоб уникну&#769;ти морсько&#769;ї хворо&#769;би?",
      uaPron: "yak pasaJIrı ROblyat DIhalni VPRAvı na poROmi şçob uNIKnutı morsKOyi hvoRObı",
      correctIndex: 0,
      options: [
        { en: "How do passengers do breathing exercises on the ferry to avoid seasickness?", pron: "hau duu PEsıncırz duu BRİİding EKşırsayzız on dı FEri tuu ıVOYD Sİİsiknıs", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "How are passengers do breathing exercises on the ferry to avoid seasickness?", pron: "hau aar PEsıncırz duu BRİİding EKşırsayzız on dı FEri tuu ıVOYD Sİİsiknıs", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'are' değil 'do' yardımcı fiili kullanılır." },
        { en: "How does passengers do breathing exercises on the ferry to avoid seasickness?", pron: "hau daz PEsıncırz duu BRİİding EKşırsayzız on dı FEri tuu ıVOYD Sİİsiknıs", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'passengers' çoğul özne olduğu için 'does' yerine 'do' gerekir." },
        { en: "How did passengers do breathing exercises on the ferry to avoid seasickness?", pron: "hau did PEsıncırz duu BRİİding EKşırsayzız on dı FEri tuu ıVOYD Sİİsiknıs", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (nasıl yapıyor) sorulduğu için 'did' yerine 'do' kullanılır." },
        { en: "How are breathing exercises done by passengers on the ferry to avoid seasickness?", pron: "hau aar BRİİding EKşırsayzız dan bay PEsıncırz on dı FEri tuu ıVOYD Sİİsiknıs", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Çoğul özne (passengers) egzersiz yapma eylemini gerçekleştirdiği için geniş zaman Etken soruda 'How + do + özne + V1' kullanılır.",
      expEN: "Since the plural subject 'passengers' performs the action, use 'How + do + subject + V1'.",
      expUA: "Оскільки дію виконує підмет у множині «passengers», вживається «How + do + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Seçim Sorusu (Edilgen - Which)",
      tr: "Hafta sonu mahalle turnuvasında çocuklar için hangi spor oyunları seçilir?",
      ua: "Які&#769; спорти&#769;вні і&#769;гри обира&#769;ють для діте&#769;й на райо&#769;нному турні&#769;рі вихідно&#769;го дня?",
      uaPron: "yaKİ sporTIVni İHrı obıRAyut dlya diTEY na raYONnomu turNİri vıhidNOho dnya",
      correctIndex: 0,
      options: [
        { en: "Which sports games are chosen for children at the weekend neighborhood tournament?", pron: "viç sports geymz aar ÇOUzın for ÇİLdrın et dı VİİKend NEYbırhud TÖRnımınt", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Which sports games do chosen for children at the weekend neighborhood tournament?", pron: "viç sports geymz duu ÇOUzın for ÇİLdrın et dı VİİKend NEYbırhud TÖRnımınt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "Which sports games are choose for children at the weekend neighborhood tournament?", pron: "viç sports geymz aar çuuz for ÇİLdrın et dı VİİKend NEYbırhud TÖRnımınt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (chosen) gelmelidir." },
        { en: "Which sports games were chosen for children at the weekend neighborhood tournament?", pron: "viç sports geymz vöör ÇOUzın for ÇİLdrın et dı VİİKend NEYbırhud TÖRnımınt", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (seçilir) sorulduğu için 'were' yerine 'are' gerekir." },
        { en: "Which sports games do coaches choose for children at the neighborhood tournament?", pron: "viç sports geymz duu KOUçız çuuz for ÇİLdrın et dı NEYbırhud TÖRnımınt", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'antrenörler' eklenmiştir." }
      ],
      expTR: "Çoğul özne (which sports games) seçilme eyleminden etkilendiği için 'Which + çoğul isim + are + V3 (chosen)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'which sports games' receives the action, requiring 'Which + plural noun + are + V3 (chosen)'.",
      expUA: "Підмет у множині «which sports games» зазнає дії, тому вживається «Which + іменник + are + V3 (chosen)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Aile ve Seyahat (Etken)",
      tr: "Kız kardeşim her yaz tatilinde dedemi ziyaret etmek için sahil trenine biner.",
      ua: "Моя&#769; сестра&#769; щолі&#769;та сіда&#769;є на берегови&#769;й по&#769;тяг, щоб відві&#769;дати дідуся&#769;.",
      uaPron: "moYA sesTRA şçoLİta siDAye na berehoVIY POtyah şçob vidVİdatı diduSYA",
      correctIndex: 0,
      options: [
        { en: "My sister takes the coastal train every summer vacation to visit our grandfather.", pron: "may SİStır teyks dı KOUstıl treyn EVri SAmır veyKEYşın tuu Vİzıt aur GRENDfadır", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "My sister is taken the coastal train every summer vacation to visit our grandfather.", pron: "may SİStır iz TEYkın dı KOUstıl treyn EVri SAmır veyKEYşın tuu Vİzıt aur GRENDfadır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Kız kardeşim trene binen (etken) kişidir; 'is taken' anlamı bozar." },
        { en: "My sister take the coastal train every summer vacation to visit our grandfather.", pron: "may SİStır teyk dı KOUstıl treyn EVri SAmır veyKEYşın tuu Vİzıt aur GRENDfadır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Tekil özne (my sister) için fiile -s takısı (takes) eklenir." },
        { en: "My sister took the coastal train every summer vacation to visit our grandfather.", pron: "may SİStır tuk dı KOUstıl treyn EVri SAmır veyKEYşın tuu Vİzıt aur GRENDfadır", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every summer' geniş zaman alışkanlığı bildirir; 'took' yerine 'takes' kullanılır." },
        { en: "The coastal train is taken by my sister every summer to visit our grandfather.", pron: "dı KOUstıl treyn iz TEYkın bay may SİStır EVri SAmır tuu Vİzıt aur GRENDfadır", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Doğru bir Edilgen (Passive) cümledir ancak özne 'sahil treni' yapılmıştır." }
      ],
      expTR: "Tekil özne (my sister) eylemi doğrudan yaptığı için geniş zamanda Etken fiil 'takes' kullanılır.",
      expEN: "Since the singular subject 'my sister' performs the action, use the active verb 'takes'.",
      expUA: "Оскільки дію виконує підмет в однині «my sister», вживається активне дієслово «takes»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Yolcuların güvenliği için tüm feribot cankurtaran botları her hafta kontrol edilir.",
      ua: "Зара&#769;ди безпе&#769;ки пасажи&#769;рів усі&#769; рятува&#769;льні човни&#769; поро&#769;ма щоти&#769;жня перевіря&#769;ють.",
      uaPron: "zaRAdı bezPEkı pasaJİriv uSİ ryatuVALni çovNI poROma şçoTIJnya pereviRYAyut",
      correctIndex: 0,
      options: [
        { en: "All ferry lifeboats are checked every week for the safety of passengers.", pron: "ool FEri LAYFbouuts aar çekt EVri viik for dı SEYFti av PEsıncırz", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "All ferry lifeboats check every week for the safety of passengers.", pron: "ool FEri LAYFbouuts çek EVri viik for dı SEYFti av PEsıncırz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Cankurtaran botları kendi kendini kontrol etmez; çoğul özneyle 'are checked' edilgen yapısı gerekir." },
        { en: "All ferry lifeboats is checked every week for the safety of passengers.", pron: "ool FEri LAYFbouuts iz çekt EVri viik for dı SEYFti av PEsıncırz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'All ferry lifeboats' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "All ferry lifeboats were checked every week for the safety of passengers.", pron: "ool FEri LAYFbouuts vöör çekt EVri viik for dı SEYFti av PEsıncırz", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every week' geniş zaman alışkanlığı bildirir; 'were' yerine 'are' kullanılır." },
        { en: "Safety officers check all ferry lifeboats every week for passenger safety.", pron: "SEYFti Ofısırz çek ool FEri LAYFbouuts EVri viik for PEsıncır SEYFti", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'güvenlik görevlileri' yapılmıştır." }
      ],
      expTR: "Çoğul özne (all ferry lifeboats) kontrol edilme eyleminden etkilendiği için 'are + V3 (checked)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'all ferry lifeboats' receives the action, requiring 'are + V3 (checked)'.",
      expUA: "Підмет у множині «all ferry lifeboats» зазнає дії, тому вживається «are + V3 (checked)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Sebep Sorusu (Etken - Why)",
      tr: "Komşumuz sabah yürüyüşünden sonra neden bahçedeki kuşlara ekmek kırıntısı veriyor?",
      ua: "Чому&#769; наш сусі&#769;д дає&#769; хлі&#769;бні кри&#769;хти птаха&#769;м у саду&#769; пі&#769;сля ра&#769;нкової прогу&#769;лянки?",
      uaPron: "çoMU naş suSİD daYE HLİBni KRIhtı ptaHAM u saDU PİSlya RANkovoyi proHUlyankı",
      correctIndex: 0,
      options: [
        { en: "Why does our neighbor give bread crumbs to the birds in the garden after his morning walk?", pron: "vay daz aur NEYbır giv bred kramz tuu dı bördz in dı GAARdın EFtır hiz MORning vook", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Why is our neighbor give bread crumbs to the birds in the garden after his morning walk?", pron: "vay iz aur NEYbır giv bred kramz tuu dı bördz in dı GAARdın EFtır hiz MORning vook", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'is' değil 'does' yardımcı fiili kullanılır." },
        { en: "Why do our neighbor give bread crumbs to the birds in the garden after his morning walk?", pron: "vay duu aur NEYbır giv bred kramz tuu dı bördz in dı GAARdın EFtır hiz MORning vook", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'our neighbor' tekil özne olduğu için 'do' yerine 'does' gerekir." },
        { en: "Why did our neighbor give bread crumbs to the birds in the garden after his morning walk?", pron: "vay did aur NEYbır giv bred kramz tuu dı bördz in dı GAARdın EFtır hiz MORning vook", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman alışkanlığı (neden veriyor) sorulduğu için 'did' yerine 'does' kullanılır." },
        { en: "Why are bread crumbs given to the birds by our neighbor every morning?", pron: "vay aar bred kramz Gİvın tuu dı bördz bay aur NEYbır EVri MORning", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Tekil özne (our neighbor) verme eylemini yaptığı için geniş zaman Etken soruda 'Why + does + özne + V1' kullanılır.",
      expEN: "Since the singular subject 'our neighbor' performs the action, use 'Why + does + subject + V1'.",
      expUA: "Оскільки дію виконує підмет в однині «our neighbor», вживається «Why + does + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Kişi Sorusu (Edilgen - Who ... by)",
      tr: "Havaalanı terminalinde kaybolan pasaportlar kimin tarafından bulunur?",
      ua: "Ким знахо&#769;дять загу&#769;блені паспорти&#769; в терміна&#769;лі аеропо&#769;рту?",
      uaPron: "kım znaHOdyat zaHUbleni pasporTI v termiNAli aeroPORTu",
      correctIndex: 0,
      options: [
        { en: "Who are lost passports found by in the airport terminal?", pron: "huu aar lost PESports faund bay in dı EİRport TÖRmınıl", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Who do lost passports found by in the airport terminal?", pron: "huu duu lost PESports faund bay in dı EİRport TÖRmınıl", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "Who are lost passports find by in the airport terminal?", pron: "huu aar lost PESports faynd bay in dı EİRport TÖRmınıl", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (found) gelmelidir." },
        { en: "Who were lost passports found by in the airport terminal?", pron: "huu vöör lost PESports faund bay in dı EİRport TÖRmınıl", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (bulunur) sorulduğu için 'were' yerine 'are' gerekir." },
        { en: "Who finds lost passports in the airport terminal?", pron: "huu fayndz lost PESports in dı EİRport TÖRmınıl", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) sorudur (kim bulur); Türkçe soru ise Edilgendir." }
      ],
      expTR: "'Kimin tarafından' anlamındaki geniş zaman edilgen soru çoğul özneyle 'Who + are + özne + V3 (found) + by' şeklinde kurulur.",
      expEN: "To ask 'by whom' in the present passive with a plural subject, use 'Who + are + subject + V3 (found) + by'.",
      expUA: "Щоб запитати «ким» у теперішньому пасивному стані з множиною, вживається «Who + are + підмет + V3 (found) + by»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Spor ve Takım Arkadaşlığı (Etken)",
      tr: "Takım kaptanı her maçtan sonra rakip oyuncuların elini sıkar ve onları tebrik eder.",
      ua: "Капіта&#769;н кома&#769;нди пі&#769;сля ко&#769;жного ма&#769;тчу ти&#769;сне ру&#769;ки гравця&#769;м супе&#769;рника і віта&#769;є їх.",
      uaPron: "kapiTAN koMANdı PİSlya KOJnoho MATçu TISne RUkı hravTSYAM suPERnıka i viTAye yih",
      correctIndex: 0,
      options: [
        { en: "The team captain shakes hands with the rival players and congratulates them after every match.", pron: "dı tiim KEPtın şeyks hendz vid dı RAYvıl PLEYırz end kınGREculEyts dem EFtır EVri meç", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "The team captain is shaken hands with the rival players and congratulated them after every match.", pron: "dı tiim KEPtın iz ŞEYkın hendz vid dı RAYvıl PLEYırz end kınGREculEytıd dem EFtır EVri meç", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Kaptan eylemi yapan (etken) kişidir; 'is shaken' anlamı bozar." },
        { en: "The team captain shake hands with the rival players and congratulate them after every match.", pron: "dı tiim KEPtın şeyk hendz vid dı RAYvıl PLEYırz end kınGREculEyt dem EFtır EVri meç", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Tekil özne (captain) için fiillere -s takısı (shakes / congratulates) eklenir." },
        { en: "The team captain shook hands with the rival players and congratulated them after every match.", pron: "dı tiim KEPtın şuk hendz vid dı RAYvıl PLEYırz end kınGREculEytıd dem EFtır EVri meç", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'after every match' geniş zaman alışkanlığı bildirir; geçmiş zaman kullanılmaz." },
        { en: "The rival players are congratulated by the team captain after every match.", pron: "dı RAYvıl PLEYırz aar kınGREculEytıd bay dı tiim KEPtın EFtır EVri meç", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Doğru bir Edilgen (Passive) cümledir ancak özne 'rakip oyuncular' yapılmıştır." }
      ],
      expTR: "Tekil özne (the team captain) eylemleri doğrudan yaptığı için geniş zamanda Etken fiiller 'shakes' ve 'congratulates' kullanılır.",
      expEN: "Since the singular subject 'the team captain' performs the actions, use 'shakes' and 'congratulates'.",
      expUA: "Оскільки дію виконує підмет в однині «the team captain», вживаються дієслова «shakes» та «congratulates»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Yolcuların rahat seyahat etmesi için hızlı trenlerde ücretsiz internet sunulur.",
      ua: "Для комфортно&#769;ї по&#769;дорожі пасажи&#769;рів у швидкісни&#769;х по&#769;тягах надаю&#769;ть безкошто&#769;вний інтерне&#769;т.",
      uaPron: "dlya komFORTnoyi POdoroji pasaJİriv u şvıdkisNIH POtyahah nadaYUT bezkoşTOVnıy interNET",
      correctIndex: 0,
      options: [
        { en: "Free internet is provided on high-speed trains so passengers can travel comfortably.", pron: "frii İNtırnet iz prıVAYdıd on hay spiid treynz sou PEsıncırz ken TREvıl KAMfırtıbli", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Free internet provides on high-speed trains so passengers can travel comfortably.", pron: "frii İNtırnet prıVAYDZ on hay spiid treynz sou PEsıncırz ken TREvıl KAMfırtıbli", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "İnternet kendi kendini sunmaz; tekil özneyle 'is provided' edilgen yapısı gerekir." },
        { en: "Free internet are provided on high-speed trains so passengers can travel comfortably.", pron: "frii İNtırnet aar prıVAYdıd on hay spiid treynz sou PEsıncırz ken TREvıl KAMfırtıbli", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Free internet' sayılamayan tekil isim olduğu için 'are' yerine 'is' kullanılır." },
        { en: "Free internet was provided on high-speed trains so passengers can travel comfortably.", pron: "frii İNtırnet vaz prıVAYdıd on hay spiid treynz sou PEsıncırz ken TREvıl KAMfırtıbli", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel hizmet (sunulur) anlatıldığı için 'was' yerine 'is' kullanılır." },
        { en: "Train companies provide free internet on high-speed trains for passengers.", pron: "treyn KAMpıniiz prıVAYD frii İNtırnet on hay spiid treynz for PEsıncırz", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'tren şirketleri' yapılmıştır." }
      ],
      expTR: "Sayılamayan tekil isim olan 'free internet' sunulma eyleminden etkilendiği için 'is + V3 (provided)' edilgen yapısı kullanılır.",
      expEN: "'Free internet' is a singular uncountable subject receiving the action, requiring 'is + V3 (provided)'.",
      expUA: "«Free internet» — незлічуваний підмет в однині, над яким виконується дія, тому вживається «is + V3 (provided)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Yer Sorusu (Etken - Where)",
      tr: "Yolcular uçaktan indikten sonra yakınlarıyla havaalanında nerede buluşuyor?",
      ua: "Де пасажи&#769;ри зустріча&#769;ються зі свої&#769;ми рі&#769;дними в аеропорту&#769; пі&#769;сля прильо&#769;ту?",
      uaPron: "de pasaJIrı zustriÇAyutsya zi svoYİmı RİDnımı v aeroporTU PİSlya prıLYOtu",
      correctIndex: 0,
      options: [
        { en: "Where do passengers meet their relatives at the airport after getting off the plane?", pron: "veer duu PEsıncırz miit deir RElıtıvz et dı EİRport EFtır GEting of dı pleyn", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Where are passengers meet their relatives at the airport after getting off the plane?", pron: "veer aar PEsıncırz miit deir RElıtıvz et dı EİRport EFtır GEting of dı pleyn", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'are' değil 'do' yardımcı fiili kullanılır." },
        { en: "Where does passengers meet their relatives at the airport after getting off the plane?", pron: "veer daz PEsıncırz miit deir RElıtıvz et dı EİRport EFtır GEting of dı pleyn", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'passengers' çoğul özne olduğu için 'does' yerine 'do' gerekir." },
        { en: "Where did passengers meet their relatives at the airport after getting off the plane?", pron: "veer did PEsıncırz miit deir RElıtıvz et dı EİRport EFtır GEting of dı pleyn", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (nerede buluşuyor) sorulduğu için 'did' yerine 'do' kullanılır." },
        { en: "Where are passengers met by their relatives at the airport after the flight?", pron: "veer aar PEsıncırz met bay deir RElıtıvz et dı EİRport EFtır dı flayt", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Çoğul özne (passengers) buluşma eylemini yaptığı için geniş zaman Etken soruda 'Where + do + özne + V1' kullanılır.",
      expEN: "Since the plural subject 'passengers' performs the action, use 'Where + do + subject + V1'.",
      expUA: "Оскільки дію виконує підмет у множині «passengers», вживається «Where + do + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Zaman Sorusu (Edilgen - When)",
      tr: "Mahalledeki spor salonunun havuzu her hafta ne zaman temizlenir?",
      ua: "Коли&#769; щоти&#769;жня чи&#769;стять басе&#769;йн у райо&#769;нному спортза&#769;лі?",
      uaPron: "koLI şçoTIJnya ÇIStyat baSEYN u raYONnomu sportZAli",
      correctIndex: 0,
      options: [
        { en: "When is the swimming pool at the neighborhood gym cleaned every week?", pron: "ven iz dı SVİming puul et dı NEYbırhud cim kliind EVri viik", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "When does the swimming pool at the neighborhood gym cleaned every week?", pron: "ven daz dı SVİming puul et dı NEYbırhud cim kliind EVri viik", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'does' değil 'is' yardımcı fiili kullanılır." },
        { en: "When is the swimming pool at the neighborhood gym clean every week?", pron: "ven iz dı SVİming puul et dı NEYbırhud cim kliin EVri viik", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'is' sonrasında fiilin 3. hâli (cleaned) gelmelidir." },
        { en: "When was the swimming pool at the neighborhood gym cleaned every week?", pron: "ven vaz dı SVİming puul et dı NEYbırhud cim kliind EVri viik", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every week' geniş zaman alışkanlığı bildirir; 'was' yerine 'is' gerekir." },
        { en: "When do pool workers clean the swimming pool at the gym every week?", pron: "ven duu puul VÖRkırz kliin dı SVİming puul et dı cim EVri viik", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'havuz çalışanları' eklenmiştir." }
      ],
      expTR: "Tekil özne (the swimming pool) temizlenme eyleminden etkilendiği için 'When + is + özne + V3 (cleaned)' edilgen yapısı kullanılır.",
      expEN: "The singular subject 'the swimming pool' receives the action, requiring 'When + is + subject + V3 (cleaned)'.",
      expUA: "Підмет в однині «the swimming pool» зазнає дії, тому вживається «When + is + підмет + V3 (cleaned)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Günlük Nezaket ve Dostluk (Etken)",
      tr: "İyi arkadaşım her sabah bana moral vermek için güzel bir mesaj gönderir.",
      ua: "Мій до&#769;брий друг щора&#769;нку надсила&#769;є мені&#769; приє&#769;мне повідо&#769;млення, щоб підбадьо&#769;рити ме&#769;не.",
      uaPron: "miy DObrıy druh şçoRANku nadsıLAye meNİ prıYEMne poviDOMlennya şçob pidbaDYOrıtı meNE",
      correctIndex: 0,
      options: [
        { en: "My good friend sends me a nice message every morning to cheer me up.", pron: "may gud frend sendz mii ı nays MEsıc EVri MORning tuu çiir mii ap", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "My good friend is sent me a nice message every morning to cheer me up.", pron: "may gud frend iz sent mii ı nays MEsıc EVri MORning tuu çiir mii ap", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Arkadaşım mesajı gönderen (etken) kişidir; 'is sent' anlamı bozar." },
        { en: "My good friend send me a nice message every morning to cheer me up.", pron: "may gud frend send mii ı nays MEsıc EVri MORning tuu çiir mii ap", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Tekil özne (my good friend) için fiile -s takısı (sends) eklenir." },
        { en: "My good friend sent me a nice message every morning to cheer me up.", pron: "may gud frend sent mii ı nays MEsıc EVri MORning tuu çiir mii ap", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every morning' geniş zaman alışkanlığı bildirir; 'sent' yerine 'sends' kullanılır." },
        { en: "A nice message is sent to me by my good friend every morning.", pron: "ı nays MEsıc iz sent tuu mii bay may gud frend EVri MORning", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Doğru bir Edilgen (Passive) cümledir ancak özne 'güzel bir mesaj' yapılmıştır." }
      ],
      expTR: "Tekil özne (my good friend) eylemi doğrudan yaptığı için geniş zamanda Etken fiil 'sends' kullanılır.",
      expEN: "Since the singular subject 'my good friend' performs the action, use the active verb 'sends'.",
      expUA: "Оскільки дію виконує підмет в однині «my good friend», вживається активне дієслово «sends»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Sabah feribotunda yolcuların eşyaları güvenli bir bölmede saklanır.",
      ua: "На ра&#769;нковому поро&#769;мі ре&#769;чі пасажи&#769;рів зберіга&#769;ються в безпе&#769;чному відсі&#769;ку.",
      uaPron: "na RANkovomu poROmi REçi pasaJİriv zberiHAyutsya v bezPEÇnomu vidSİku",
      correctIndex: 0,
      options: [
        { en: "Passengers' belongings are stored in a safe compartment on the morning ferry.", pron: "PEsıncırz biLONGingz aar stoord in ı seyf kımPARTmınt on dı MORning FEri", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Passengers' belongings store in a safe compartment on the morning ferry.", pron: "PEsıncırz biLONGingz stoor in ı seyf kımPARTmınt on dı MORning FEri", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Eşyalar kendi kendini saklamaz; çoğul özneyle 'are stored' edilgen yapısı gerekir." },
        { en: "Passengers' belongings is stored in a safe compartment on the morning ferry.", pron: "PEsıncırz biLONGingz iz stoord in ı seyf kımPARTmınt on dı MORning FEri", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'belongings' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "Passengers' belongings were stored in a safe compartment on the morning ferry.", pron: "PEsıncırz biLONGingz vöör stoord in ı seyf kımPARTmınt on dı MORning FEri", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel uygulama (saklanır) anlatıldığı için 'were' yerine 'are' kullanılır." },
        { en: "Ferry crew members store passengers' belongings safely on the morning trip.", pron: "FEri kruu MEMbırz stoor PEsıncırz biLONGingz SEYFli on dı MORning trip", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'feribot mürettebatı' yapılmıştır." }
      ],
      expTR: "Çoğul özne (passengers' belongings) saklanma eyleminden etkilendiği için 'are + V3 (stored)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'passengers' belongings' receives the action, requiring 'are + V3 (stored)'.",
      expUA: "Підмет у множині «passengers' belongings» зазнає дії, тому вживається «are + V3 (stored)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Seçim Sorusu (Etken - Which)",
      tr: "Turistler adaya geçmek için sabahları hangi feribotu tercih ediyor?",
      ua: "Яко&#769;му поро&#769;му надаю&#769;ть перева&#769;гу тури&#769;сти вра&#769;нці, щоб діста&#769;тися до о&#769;строва?",
      uaPron: "yaKOmu poROmu nadaYUT pereVAhu tuRIStı VRANtsi şçob disTAtısya do OStrova",
      correctIndex: 0,
      options: [
        { en: "Which ferry do tourists prefer in the morning to cross to the island?", pron: "viç FEri duu TURısts priFÖÖR in dı MORning tuu kros tuu dı AYlınd", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Which ferry are tourists prefer in the morning to cross to the island?", pron: "viç FEri aar TURısts priFÖÖR in dı MORning tuu kros tuu dı AYlınd", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'are' değil 'do' yardımcı fiili kullanılır." },
        { en: "Which ferry does tourists prefer in the morning to cross to the island?", pron: "viç FEri daz TURısts priFÖÖR in dı MORning tuu kros tuu dı AYlınd", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'tourists' çoğul özne olduğu için 'does' yerine 'do' gerekir." },
        { en: "Which ferry did tourists prefer in the morning to cross to the island?", pron: "viç FEri did TURısts priFÖÖR in dı MORning tuu kros tuu dı AYlınd", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman (tercih ediyor) sorulduğu için 'did' yerine 'do' kullanılır." },
        { en: "Which ferry is preferred by tourists in the morning to cross to the island?", pron: "viç FEri iz priFÖÖRD bay TURısts in dı MORning tuu kros tuu dı AYlınd", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Çoğul özne (tourists) tercih etme eylemini yaptığı için geniş zaman Etken soruda 'Which + isim + do + özne + V1' kullanılır.",
      expEN: "Since the plural subject 'tourists' performs the action, use 'Which + noun + do + subject + V1'.",
      expUA: "Оскільки дію виконує підмет у множині «tourists», вживається «Which + іменник + do + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Sebep Sorusu (Edilgen - Why)",
      tr: "Tren garındaki büyük saat kulesi her yıl neden dikkatle onarılır?",
      ua: "Чому&#769; вели&#769;ку годин&#769;никову ве&#769;жу на залізни&#769;чному вокза&#769;лі щоро&#769;ку рете&#769;льно ремонту&#769;ють?",
      uaPron: "çoMU veLIku hoDINnıkovu VEju na zalizNIÇnomu vokZAli şçoROku reTELno remonTUyut",
      correctIndex: 0,
      options: [
        { en: "Why is the big clock tower at the train station carefully repaired every year?", pron: "vay iz dı big klak TAUır et dı treyn STEYşın KEİRfuli riPEİRD EVri yiir", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Why does the big clock tower at the train station carefully repaired every year?", pron: "vay daz dı big klak TAUır et dı treyn STEYşın KEİRfuli riPEİRD EVri yiir", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'does' değil 'is' yardımcı fiili kullanılır." },
        { en: "Why is the big clock tower at the train station carefully repair every year?", pron: "vay iz dı big klak TAUır et dı treyn STEYşın KEİRfuli riPEİR EVri yiir", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'is' sonrasında fiilin 3. hâli (repaired) gelmelidir." },
        { en: "Why was the big clock tower at the train station carefully repaired every year?", pron: "vay vaz dı big klak TAUır et dı treyn STEYşın KEİRfuli riPEİRD EVri yiir", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every year' geniş zaman alışkanlığı bildirir; 'was' yerine 'is' gerekir." },
        { en: "Why do city workers carefully repair the station clock tower every year?", pron: "vay duu Sİti VÖRkırz KEİRfuli riPEİR dı STEYşın klak TAUır EVri yiir", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'belediye işçileri' eklenmiştir." }
      ],
      expTR: "Tekil özne (the big clock tower) onarılma eyleminden etkilendiği için 'Why + is + özne + V3 (repaired)' edilgen yapısı kullanılır.",
      expEN: "The singular subject 'the big clock tower' receives the action, requiring 'Why + is + subject + V3 (repaired)'.",
      expUA: "Підмет в однині «the big clock tower» зазнає дії, тому вживається «Why + is + підмет + V3 (repaired)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Günlük Yaşam ve İyilik (Etken)",
      tr: "Komşumuzun kızı her akşam yaşlı dedesine gazetedeki güzel haberleri okur.",
      ua: "Донька&#769; на&#769;шого сусі&#769;да щове&#769;чора чита&#769;є своє&#769;му лі&#769;тньому дідусе&#769;ві до&#769;брі нови&#769;ни з газе&#769;ти.",
      uaPron: "donKA NAşoho suSİda şçoVEçora çıTAye svoYEmu LİTnyomu diduSEvi DObri noVInı z haZEtı",
      correctIndex: 0,
      options: [
        { en: "Our neighbor's daughter reads good news from the newspaper to her elderly grandfather every evening.", pron: "aur NEYbırz DOOtır riidz gud nuuz fram dı NUUZpeypır tuu hör ELdırli GRENDfadır EVri İİVning", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Our neighbor's daughter is read good news from the newspaper to her elderly grandfather every evening.", pron: "aur NEYbırz DOOtır iz red gud nuuz fram dı NUUZpeypır tuu hör ELdırli GRENDfadır EVri İİVning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Komşunun kızı okuyan (etken) kişidir; 'is read' anlamı bozar." },
        { en: "Our neighbor's daughter read good news from the newspaper to her elderly grandfather every evening.", pron: "aur NEYbırz DOOtır riid gud nuuz fram dı NUUZpeypır tuu hör ELdırli GRENDfadır EVri İİVning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Tekil özne (daughter) için geniş zamanda fiile -s takısı (reads) eklenir." },
        { en: "Our neighbor's daughter was reading good news from the newspaper to her grandfather every evening.", pron: "aur NEYbırz DOOtır vaz Rİİding gud nuuz fram dı NUUZpeypır tuu hör GRENDfadır EVri İİVning", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every evening' geniş zaman alışkanlığı bildirir; 'reads' kullanılır." },
        { en: "Good news from the newspaper is read to the elderly grandfather by his granddaughter every evening.", pron: "gud nuuz fram dı NUUZpeypır iz red tuu dı ELdırli GRENDfadır bay hiz GRENDdootır EVri İİVning", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Doğru bir Edilgen (Passive) cümledir ancak özne 'güzel haberler' yapılmıştır." }
      ],
      expTR: "Tekil özne (our neighbor's daughter) okuma eylemini doğrudan yaptığı için geniş zamanda Etken fiil 'reads' kullanılır.",
      expEN: "Since the singular subject 'our neighbor's daughter' performs the action, use the active verb 'reads'.",
      expUA: "Оскільки дію виконує підмет в однині «our neighbor's daughter», вживається активне дієслово «reads»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Uzun otobüs yolculuklarında yolculara her iki saatte bir soğuk su dağıtılır.",
      ua: "Під час до&#769;вгих авто&#769;бусних по&#769;їздок пасажи&#769;рам щодві&#769; годи&#769;ни роздаю&#769;ть холо&#769;дну во&#769;ду.",
      uaPron: "pid ças DOVhıh avTObusnıh POyizdok pasaJIram şçoDVİ hoDInı rozdaYUT hoLODnu VOdu",
      correctIndex: 0,
      options: [
        { en: "Cold water is handed out to passengers every two hours on long bus trips.", pron: "kould VOdır iz HENdıd aut tuu PEsıncırz EVri tuu AURz on long bas trips", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "Cold water hands out to passengers every two hours on long bus trips.", pron: "kould VOdır hendz aut tuu PEsıncırz EVri tuu AURz on long bas trips", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Su kendi kendini dağıtmaz; tekil özneyle 'is handed out' edilgen yapısı gerekir." },
        { en: "Cold water are handed out to passengers every two hours on long bus trips.", pron: "kould VOdır aar HENdıd aut tuu PEsıncırz EVri tuu AURz on long bas trips", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Cold water' sayılamayan tekil isim olduğu için 'are' yerine 'is' kullanılır." },
        { en: "Cold water was handed out to passengers every two hours on long bus trips.", pron: "kould VOdır vaz HENdıd aut tuu PEsıncırz EVri tuu AURz on long bas trips", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel uygulama (dağıtılır) anlatıldığı için 'was' yerine 'is' kullanılır." },
        { en: "Bus attendants hand out cold water to passengers every two hours on long trips.", pron: "bas ıTENdınts hend aut kould VOdır tuu PEsıncırz EVri tuu AURz on long trips", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'otobüs görevlileri' yapılmıştır." }
      ],
      expTR: "Sayılamayan tekil isim olan 'cold water' dağıtılma eyleminden etkilendiği için 'is + V3 (handed out)' edilgen yapısı kullanılır.",
      expEN: "'Cold water' is a singular uncountable subject receiving the action, requiring 'is + V3 (handed out)'.",
      expUA: "«Cold water» — незлічуваний підмет в однині, над яким виконується дія, тому вживається «is + V3 (handed out)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Wh- Nesne Sorusu (Etken - What)",
      tr: "Yolcular tren penceresinden dışarı bakarken dağlarda ne görüyor?",
      ua: "Що ба&#769;чать пасажи&#769;ри в го&#769;рах, коли&#769; ди&#769;вляться у вікно&#769; по&#769;тяга?",
      uaPron: "şço BAçat pasaJIrı v hoRAH koLI DIVlyatsya u vikNO POtyaha",
      correctIndex: 0,
      options: [
        { en: "What do passengers see in the mountains when they look out the train window?", pron: "vat duu PEsıncırz sii in dı MAUNtınz ven dey luk aut dı treyn VİNdou", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "What are passengers see in the mountains when they look out the train window?", pron: "vat aar PEsıncırz sii in dı MAUNtınz ven dey luk aut dı treyn VİNdou", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geniş zaman Etken soruda 'are' değil 'do' yardımcı fiili kullanılır." },
        { en: "What does passengers see in the mountains when they look out the train window?", pron: "vat daz PEsıncırz sii in dı MAUNtınz ven dey luk aut dı treyn VİNdou", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'passengers' çoğul özne olduğu için 'does' yerine 'do' gerekir." },
        { en: "What did passengers see in the mountains when they look out the train window?", pron: "vat did PEsıncırz sii in dı MAUNtınz ven dey luk aut dı treyn VİNdou", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Yan cümle geniş zaman (look) olduğu için soruda 'did' yerine 'do' kullanılır." },
        { en: "What is seen in the mountains by passengers looking out the train window?", pron: "vat iz siin in dı MAUNtınz bay PEsıncırz LUking aut dı treyn VİNdou", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Edilgen (Passive) yapıya çevrilmiş biçimidir; Türkçe cümle Etkendir." }
      ],
      expTR: "Çoğul özne (passengers) görme eylemini yaptığı için geniş zaman Etken soruda 'What + do + özne + V1' kullanılır.",
      expEN: "Since the plural subject 'passengers' performs the action, use 'What + do + subject + V1'.",
      expUA: "Оскільки дію виконує підмет у множині «passengers», вживається «What + do + підмет + V1»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Wh- Yöntem Sorusu (Edilgen - How)",
      tr: "Havaalanında küçük çocuklu ailelere uçağa binişte nasıl öncelik verilir?",
      ua: "Як сі&#769;м’ям із мале&#769;нькими ді&#769;тьми надаю&#769;ть пріорите&#769;т під час поса&#769;дки на літа&#769;к в аеропорту&#769;?",
      uaPron: "yak SİMyam iz maLENkımı DİTmi nadaYUT prioriTET pid ças poSADkı na liTAK v aeroporTU",
      correctIndex: 0,
      options: [
        { en: "How are families with young children given priority during boarding at the airport?", pron: "hau aar FEMliiz vid yang ÇİLdrın Gİvın prayORıti DURing BORding et dı EİRport", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "How do families with young children given priority during boarding at the airport?", pron: "hau duu FEMliiz vid yang ÇİLdrın Gİvın prayORıti DURing BORding et dı EİRport", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Edilgen soruda 'do' değil 'are' yardımcı fiili kullanılır." },
        { en: "How are families with young children give priority during boarding at the airport?", pron: "hau aar FEMliiz vid yang ÇİLdrın giv prayORıti DURing BORding et dı EİRport", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' sonrasında fiilin 3. hâli (given) gelmelidir." },
        { en: "How were families with young children given priority during boarding at the airport?", pron: "hau vöör FEMliiz vid yang ÇİLdrın Gİvın prayORıti DURing BORding et dı EİRport", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Geniş zaman kuralı (nasıl verilir) sorulduğu için 'were' yerine 'are' gerekir." },
        { en: "How do airline staff give priority to families with young children during boarding?", pron: "hau duu EİRlayn stef giv prayORıti tuu FEMliiz vid yang ÇİLdrın DURing BORding", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Kurallı bir Etken (Active) sorudur ancak özne 'havayolu personeli' eklenmiştir." }
      ],
      expTR: "Çoğul özne (families) öncelik verilme eyleminden etkilendiği için 'How + are + özne + V3 (given)' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'families' receives priority, requiring 'How + are + subject + V3 (given)'.",
      expUA: "Підмет у множині «families» отримує пріоритет, тому вживається «How + are + підмет + V3 (given)»."
    },
    {
      level: "A1",
      sentenceType: "ACTIVE",
      category: "Spor ve Sağlıklı Yaşam (Etken)",
      tr: "Komşumuz her sabah parkta koşmadan önce on dakika ısınma hareketleri yapar.",
      ua: "Наш сусі&#769;д щора&#769;нку ро&#769;бить розми&#769;нку де&#769;сять хвили&#769;н пе&#769;ред пробі&#769;жкою в па&#769;рку.",
      uaPron: "naş suSİD şçoRANku RObıt rozMINku DEsyat hvıLIN PEred proBİJkoyu v PARku",
      correctIndex: 0,
      options: [
        { en: "Our neighbor does warm-up exercises for ten minutes every morning before jogging in the park.", pron: "aur NEYbır daz VORM ap EKşırsayzız for ten Mİnıts EVri MORning biFOR CAging in dı park", tag: "Etken (Active)", tagClass: "kt-active" },
        { en: "Our neighbor is done warm-up exercises for ten minutes every morning before jogging in the park.", pron: "aur NEYbır iz dan VORM ap EKşırsayzız for ten Mİnıts EVri MORning biFOR CAging in dı park", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Komşumuz egzersizleri yapan (etken) kişidir; 'is done' anlamı bozar." },
        { en: "Our neighbor do warm-up exercises for ten minutes every morning before jogging in the park.", pron: "aur NEYbır duu VORM ap EKşırsayzız for ten Mİnıts EVri MORning biFOR CAging in dı park", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Tekil özne (neighbor) için 'do' fiili 'does' olarak çekimlenir." },
        { en: "Our neighbor did warm-up exercises for ten minutes every morning before jogging in the park.", pron: "aur NEYbır did VORM ap EKşırsayzız for ten Mİnıts EVri MORning biFOR CAging in dı park", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'every morning' geniş zaman alışkanlığı bildirir; 'did' yerine 'does' kullanılır." },
        { en: "Warm-up exercises are done by our neighbor for ten minutes every morning in the park.", pron: "VORM ap EKşırsayzız aar dan bay aur NEYbır for ten Mİnıts EVri MORning in dı park", tag: "Edilgen (Passive)", tagClass: "kt-passive", whyNotTR: "Doğru bir Edilgen (Passive) cümledir ancak özne 'ısınma hareketleri' yapılmıştır." }
      ],
      expTR: "Tekil özne (our neighbor) eylemi doğrudan yaptığı için geniş zamanda Etken fiil 'does' kullanılır.",
      expEN: "Since the singular subject 'our neighbor' performs the action, use the active verb 'does'.",
      expUA: "Оскільки дію виконує підмет в однині «our neighbor», вживається активне дієслово «does»."
    },
    {
      level: "A1",
      sentenceType: "PASSIVE",
      category: "Edilgen Cümle (Geniş Zaman - Passive)",
      tr: "Yolcuların güvenliği için tüm tren köprüleri uzman ekiplerce düzenli kontrol edilir.",
      ua: "Зара&#769;ди безпе&#769;ки пасажи&#769;рів усі&#769; залізни&#769;чні мости&#769; регуля&#769;рно перевіря&#769;ються фахівця&#769;ми.",
      uaPron: "zaRAdı bezPEkı pasaJİriv uSİ zalizNIÇni mosTI rehuLYARno pereviRYAyutsya fahivTSYAmı",
      correctIndex: 0,
      options: [
        { en: "All train bridges are regularly checked by expert teams for the safety of passengers.", pron: "ool treyn BRİcız aar REGyulırli çekt bay EKspırt tiimz for dı SEYFti av PEsıncırz", tag: "Edilgen (Passive)", tagClass: "kt-passive" },
        { en: "All train bridges regularly check by expert teams for the safety of passengers.", pron: "ool treyn BRİcız REGyulırli çek bay EKspırt tiimz for dı SEYFti av PEsıncırz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Köprüler kendi kendini kontrol etmez; çoğul özneyle 'are checked' edilgen yapısı gerekir." },
        { en: "All train bridges is regularly checked by expert teams for the safety of passengers.", pron: "ool treyn BRİcız iz REGyulırli çekt bay EKspırt tiimz for dı SEYFti av PEsıncırz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'All train bridges' çoğul olduğu için 'is' yerine 'are' kullanılır." },
        { en: "All train bridges were regularly checked by expert teams for the safety of passengers.", pron: "ool treyn BRİcız vöör REGyulırli çekt bay EKspırt tiimz for dı SEYFti av PEsıncırz", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Genel kural (kontrol edilir) anlatıldığı için 'were' yerine 'are' kullanılır." },
        { en: "Expert teams regularly check all train bridges for the safety of passengers.", pron: "EKspırt tiimz REGyulırli çek ool treyn BRİcız for dı SEYFti av PEsıncırz", tag: "Etken (Active)", tagClass: "kt-active", whyNotTR: "Doğru bir Etken (Active) cümledir ancak özne 'uzman ekipler' yapılmıştır." }
      ],
      expTR: "Çoğul özne (all train bridges) kontrol edilme eyleminden etkilendiği için 'are + V3 (checked) + by' edilgen yapısı kullanılır.",
      expEN: "The plural subject 'all train bridges' receives the action, requiring 'are + V3 (checked) + by'.",
      expUA: "Підмет у множині «all train bridges» зазнає дії, тому вживається «are + V3 (checked) + by»."
    }

  ];