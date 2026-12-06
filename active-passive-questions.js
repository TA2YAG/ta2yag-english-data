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
    }
  ];