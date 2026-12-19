  const COND_QUESTION_BANK = [
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Feribot ve Seyahat (If + V1, will + V1)",
      tr: "Erken feribota yetişirsek öğleden önce varırız.",
      ua: "Якщо́ ми всти́гнемо на ранко́вий поро́м, ми прибу́демо до полу́дня.",
      uaPron: "yakŞÇO mı VSTIHnemo na ranKOvıy poROM, mı prıBUdemo do poLUDnya",
      correctIndex: 1,
      options: [
        {
          en: "If we will catch the early ferry, we will arrive before noon.",
          pron: "if vii vil keç dı ÖÖRLi FEri, vii vil ıRAYV biFOOR nuun",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; koşul kısmında Geniş Zaman ('If we catch') kullanılmalıdır."
        },
        {
          en: "If we catch the early ferry, we will arrive before noon.",
          pron: "if vii keç dı ÖÖRLi FEri, vii vil ıRAYV biFOOR nuun",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "If we caught the early ferry, we will arrive before noon.",
          pron: "if vii koot dı ÖÖRLi FEri, vii vil ıRAYV biFOOR nuun",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Ana cümlede 'will arrive' varken 'If' kısmında geçmiş zaman ('caught') kullanılmaz."
        },
        {
          en: "If we catch the early ferry, we would arrive before noon.",
          pron: "if vii keç dı ÖÖRLi FEri, vii vud ıRAYV biFOOR nuun",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gerçek bir gelecek ihtimalinde (First Conditional) 'would' yerine 'will' kullanılır."
        },
        {
          en: "In case we will catch the early ferry, we arrive before noon.",
          pron: "in keys vii vil keç dı ÖÖRLi FEri, vii ıRAYV biFOOR nuun",
          tag: "Hatalı Bağlaç ve Zaman",
          tagClass: "kt-trap",
          whyNotTR: "Burada tedbir değil şart ('If') vardır ve 'will' bağlaç cümleciğinde yer alamaz."
        }
      ],
      expTR: "Gelecekteki gerçek bir ihtimali anlatan First Conditional yapısında 'If + Geniş Zaman, will + V1' kalıbı kullanılır.",
      expEN: "In First Conditional sentences for real future possibilities, use 'If + Present Simple, will + base verb'.",
      expUA: "У реченнях First Conditional для реальних майбутніх ситуацій вживайте 'If + Present Simple, will + V1'."
    },
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "Zero Conditional - Genel Doğrular ve Kafe (If + V1, V1)",
      tr: "Akşam geç saatte koyu kahve içersen kolayca uyuyamazsın.",
      ua: "Якщо́ ти п'єш міцну́ ка́ву пі́зно вве́чері, ти не мо́жеш легко́ засну́ти.",
      uaPron: "yakŞÇO tı pyeş mitsNU KAvu PİZno VVEçeri, tı ne MOjeş LEHko zasNUtı",
      correctIndex: 0,
      options: [
        {
          en: "If you drink strong coffee late in the evening, you cannot sleep easily.",
          pron: "if yuu drink strong KOFi leyt in di İİVning, yuu KEnot sliip İİzıli",
          tag: "Zero Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "If you will drink strong coffee late in the evening, you cannot sleep easily.",
          pron: "if yuu vil drink strong KOFi leyt in di İİVning, yuu KEnot sliip İİzıli",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' cümleciğinin içine 'will' getirilmez."
        },
        {
          en: "If you drank strong coffee late in the evening, you cannot sleep easily.",
          pron: "if yuu drenk strong KOFi leyt in di İİVning, yuu KEnot sliip İİzıli",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Her zaman geçerli genel bir kural (Zero Conditional) anlatılırken geçmiş zaman ('drank') kullanılmaz."
        },
        {
          en: "Unless you drink strong coffee late in the evening, you cannot sleep easily.",
          pron: "anLES yuu drink strong KOFi leyt in di İİVning, yuu KEnot sliip İİzıli",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' içmezsen anlamı verir ve cümlenin mantığını tamamen tersine çevirir."
        },
        {
          en: "If you drink strong coffee late in the evening, you wouldn't sleep easily.",
          pron: "if yuu drink strong KOFi leyt in di İİVning, yuu VUdınt sliip İİzıli",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Genel doğrularda sonuç cümlesi 'wouldn't' ile değil Geniş Zaman ile kurulur."
        }
      ],
      expTR: "Her zaman geçerli bilimsel veya genel doğrular için Zero Conditional ('If + Geniş Zaman, Geniş Zaman') kullanılır.",
      expEN: "Use Zero Conditional ('If + Present Simple, Present Simple') for general truths and habits.",
      expUA: "Для загальних істин та звичок вживайте Zero Conditional ('If + Present Simple, Present Simple')."
    },
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Wh- Sorusu (What will you do if...)",
      tr: "Merkez tren garında buluşamazsak ne yapacaksın?",
      ua: "Що ти бу́деш роби́ти, якщо́ ми не змо́жемо зустрі́тися на центра́льному вокза́лі?",
      uaPron: "şço tı BUdeş roBItı, yakŞÇO mı ne ZMOjemo zusTRİtısya na tsentRALnomu vokZAli",
      correctIndex: 2,
      options: [
        {
          en: "What will you do if we won't meet at the central train station?",
          pron: "vat vil yuu duu if vii vount miit et dı SENtrıl treyn STEYşın",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' cümleciğinin içine olumsuz dahi olsa 'won't' (will not) gelmez; 'if we don't meet' olmalıdır."
        },
        {
          en: "What you will do if we don't meet at the central train station?",
          pron: "vat yuu vil duu if vii dount miit et dı SENtrıl treyn STEYşın",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Wh- soru cümlesinde 'will' yardımcı fiili özneden ('you') önce gelmelidir ('What will you do')."
        },
        {
          en: "What will you do if we don't meet at the central train station?",
          pron: "vat vil yuu duu if vii dount miit et dı SENtrıl treyn STEYşın",
          tag: "First Conditional (Wh- Soru)",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "What would you do if we don't meet at the central train station?",
          pron: "vat vud yuu duu if vii dount miit et dı SENtrıl treyn STEYşın",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'If' kısmı Geniş Zaman ('don't meet') iken soru kısmı 'would' değil 'will' ile sorulur."
        },
        {
          en: "What will you do unless we don't meet at the central train station?",
          pron: "vat vil yuu duu anLES vii dount miit et dı SENtrıl treyn STEYşın",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra olumsuz fiil ('don't meet') kullanılmaz."
        }
      ],
      expTR: "First Conditional Wh- sorularında soru kısmı 'Wh- + will + özne + V1', koşul kısmı ise 'if + Geniş Zaman' olur.",
      expEN: "In First Conditional Wh- questions, use 'Wh- + will + subject + base verb' with 'if + Present Simple'.",
      expUA: "У спеціальних питаннях First Conditional використовуйте 'Wh- + will + підмет + V1' та 'if + Present Simple'."
    },
    {
      level: "A1",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Hava Durumu Tedbiri (Emir Kipi + in case + V1)",
      tr: "Öğleden sonra hava soğur diye sırt çantana sıcak bir hırka koy.",
      ua: "Поклади́ те́плу ко́фту в рюкза́к на ви́падок, якщо́ пі́сля обі́ду похолода́є.",
      uaPron: "poklaDI TEPlu KOFTu v ryukZAK na VIpadok, yakŞÇO PİSlya oBİdu poholoDAye",
      correctIndex: 3,
      options: [
        {
          en: "Pack a warm cardigan in your backpack in case it will get cold in the afternoon.",
          pron: "pek ı vorm KAARdigın in yor BEKpek in keys it vil get kould in di aaftırNUUN",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' gelmez; daima Geniş Zaman ('in case it gets') kullanılır."
        },
        {
          en: "Pack a warm cardigan in your backpack unless it gets cold in the afternoon.",
          pron: "pek ı vorm KAARdigın in yor BEKpek anLES it gets kould in di aaftırNUUN",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' (-mazsa) anlamı verir; oysa tedbir amaçlı ('olur diye' -> 'in case') hırka alınmaktadır."
        },
        {
          en: "Pack a warm cardigan in your backpack in case it got cold in the afternoon.",
          pron: "pek ı vorm KAARdigın in yor BEKpek in keys it got kould in di aaftırNUUN",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geleceğe yönelik alınan tedbirlerde 'in case' sonrasında geçmiş zaman ('got') kullanılmaz."
        },
        {
          en: "Pack a warm cardigan in your backpack in case it gets cold in the afternoon.",
          pron: "pek ı vorm KAARdigın in yor BEKpek in keys it gets kould in di aaftırNUUN",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "Pack a warm cardigan in your backpack in case it would get cold in the afternoon.",
          pron: "pek ı vorm KAARdigın in yor BEKpek in keys it vud get kould in di aaftırNUUN",
          tag: "In case + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra 'would' kullanılmaz."
        }
      ],
      expTR: "Gelecekteki bir ihtimale karşı şimdiden önlem alırken 'in case + Geniş Zaman' yapısı kullanılır.",
      expEN: "Use 'in case + Present Simple' when taking a precaution now for something that might happen later.",
      expUA: "Вживайте 'in case + Present Simple', коли вживаєте запобіжних заходів на випадок можливої події."
    },
    {
      level: "A1",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Havaalanı ve Biniş Kartı (unless + olumlu fiil)",
      tr: "Biniş kartını göstermezsen uçağa binemezsin.",
      ua: "Ти не мо́жеш сі́сти в літа́к, якщо́ не пока́жеш свій посадко́вий тало́н.",
      uaPron: "tı ne MOjeş SİStı v liTAK, yakŞÇO ne poKAjeş sviy posadKOvıy taLON",
      correctIndex: 4,
      options: [
        {
          en: "You cannot board the plane unless you don't show your boarding pass.",
          pron: "yuu KEnot boord dı pleyn anLES yuu dount şou yor BOORding pes",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (göstermezsen) anlamındadır; ardından tekrar 'don't' gelmez."
        },
        {
          en: "You cannot board the plane unless you will show your boarding pass.",
          pron: "yuu KEnot boord dı pleyn anLES yuu vil şou yor BOORding pes",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' kullanılmaz; Geniş Zaman ('show') gereklidir."
        },
        {
          en: "You cannot board the plane in case you show your boarding pass.",
          pron: "yuu KEnot boord dı pleyn in keys yuu şou yor BOORding pes",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' gösterirsen diye anlamı verir ve cümleyi mantıksız hale getirir."
        },
        {
          en: "You cannot board the plane if you show your boarding pass.",
          pron: "yuu KEnot boord dı pleyn if yuu şou yor BOORding pes",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If you show' gösterirsen demektir; doğru anlam 'unless you show' (göstermezsen) olmalıdır."
        },
        {
          en: "You cannot board the plane unless you show your boarding pass.",
          pron: "yuu KEnot boord dı pleyn anLES yuu şou yor BOORding pes",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        }
      ],
      expTR: "'Unless' bağlacı 'if ... not' anlamı taşır ve kendisinden sonra daima olumlu yapıda fiil ('unless you show') alır.",
      expEN: "'Unless' means 'if ... not', so it is always followed by an affirmative verb ('unless you show').",
      expUA: "Сполучник 'unless' означає «якщо не», тому після нього завжди вживається стверджувальна форма дієслова."
    },
    {
      level: "A2",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Havaalanı Tedbiri (in case + Geniş Zaman)",
      tr: "Havaalanındaki pasaport kontrolü uzun sürer diye erken çıkıyoruz.",
      ua: "Ми вихо́димо ра́но на ви́падок, якщо́ па́спортний контро́ль в аеропорту́ займе́ бага́то ча́су.",
      uaPron: "mı vıHOdımo RAno na VIpadok, yakŞÇO PASportnıy kontROL v aeroPORtu zayME baHAto ÇAsu",
      correctIndex: 1,
      options: [
        {
          en: "We are leaving early in case passport control at the airport will take a long time.",
          pron: "vii aar Lİİving ÖÖRLi in keys PASpoort kınTROUL et di EERport vil teyk ı long taym",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' gelmez; Geniş Zaman ('takes') kullanılmalıdır."
        },
        {
          en: "We are leaving early in case passport control at the airport takes a long time.",
          pron: "vii aar Lİİving ÖÖRLi in keys PASpoort kınTROUL et di EERport teyks ı long taym",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "We are leaving early unless passport control at the airport takes a long time.",
          pron: "vii aar Lİİving ÖÖRLi anLES PASpoort kınTROUL et di EERport teyks ı long taym",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' uzun sürmezse erken çıkıyoruz gibi ters bir anlam doğurur; tedbir için 'in case' şarttır."
        },
        {
          en: "We are leaving early if passport control at the airport will take a long time.",
          pron: "vii aar Lİİving ÖÖRLi if PASpoort kınTROUL et di EERport vil teyk ı long taym",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "Burada bir tedbir ('in case') söz konusudur ve bağlaç sonrası 'will' kullanılamaz."
        },
        {
          en: "We are leaving early in case passport control at the airport take a long time.",
          pron: "vii aar Lİİving ÖÖRLi in keys PASpoort kınTROUL et di EERport teyk ı long taym",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'passport control' tekil özne olduğu için Geniş Zamanda fiil '-s' takısı ('takes') almalıdır."
        }
      ],
      expTR: "Bir aksilik ihtimaline karşı önceden alınan önlemlerde 'in case + Geniş Zaman' kullanılır.",
      expEN: "Use 'in case + Present Simple' when explaining a precaution taken for a possible delay or problem.",
      expUA: "Вживайте 'in case + Present Simple', коли пояснюєте запобіжний захід на випадок можливої затримки."
    },
    {
      level: "A2",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Şehir Gezisi ve Müze Bileti (unless + V1)",
      tr: "Biletleri internetten önceden ayırtmazsak müze girişinde uzun süre bekleriz.",
      ua: "Ми бу́демо до́вго чека́ти бі́ля вхо́ду в музе́й, якщо́ не заброню́ємо квитки́ онла́йн заздалегі́дь.",
      uaPron: "mı BUdemo DOVho çeKAtı Bİlya VHOdu v muZEY, yakŞÇO ne zabroNYUyemo kvıtKI onLAYN zazdaleHİD",
      correctIndex: 0,
      options: [
        {
          en: "We will wait a long time at the museum entrance unless we book the tickets online in advance.",
          pron: "vii vil veyt ı long taym et dı myuuZİım ENtrıns anLES vii buk dı Tİkıts ONlayn in edVENS",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "We will wait a long time at the museum entrance unless we don't book the tickets online in advance.",
          pron: "vii vil veyt ı long taym et dı myuuZİım ENtrıns anLES vii dount buk dı Tİkıts ONlayn in edVENS",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra olumsuz fiil ('don't book') getirilmez."
        },
        {
          en: "We will wait a long time at the museum entrance unless we will book the tickets online in advance.",
          pron: "vii vil veyt ı long taym et dı myuuZİım ENtrıns anLES vii vil buk dı Tİkıts ONlayn in edVENS",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' sonrasında 'will' kullanılmaz; Geniş Zaman ('book') olmalıdır."
        },
        {
          en: "We will wait a long time at the museum entrance in case we book the tickets online in advance.",
          pron: "vii vil veyt ı long taym et dı myuuZİım ENtrıns in keys vii buk dı Tİkıts ONlayn in edVENS",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' ayırtırsak diye anlamı verir ve cümleyle çelişir."
        },
        {
          en: "We would wait a long time at the museum entrance unless we booked the tickets online in advance.",
          pron: "vii vud veyt ı long taym et dı myuuZİım ENtrıns anLES vii bukt dı Tİkıts ONlayn in edVENS",
          tag: "Zıt Yapı (Second Cond.)",
          tagClass: "kt-trap",
          whyNotTR: "Cümle hayali bir durum değil, gerçek bir gelecek planı/uyarısıdır ('will wait ... unless we book')."
        }
      ],
      expTR: "'Unless' ile gerçek bir gelecek koşulu kurulurken 'will + V1 ... unless + Geniş Zaman (olumlu fiil)' yapısı kullanılır.",
      expEN: "For real future warnings with 'unless', use 'will + base verb ... unless + Present Simple (affirmative)'.",
      expUA: "Для реальних попереджень із 'unless' вживайте 'will + V1 ... unless + Present Simple (стверджувальна форма)'."
    },
    {
      level: "A2",
      sentenceType: "SECOND",
      category: "Second Conditional - Tavsiye Kalıbı (If I were you, I would...)",
      tr: "Senin yerinde olsaydım trene binmeden önce peron numarasını kontrol ederdim.",
      ua: "На твоє́му мі́сці я б споча́тку переві́рив но́мер платфо́рми пе́ред поса́дкою на по́їзд.",
      uaPron: "na tvoYEmu MİStsi ya b spoÇATku pereVİrıv NOmer platFORmı PEred poSADkoyu na POyizd",
      correctIndex: 2,
      options: [
        {
          en: "If I were you, I will check the platform number before boarding the train.",
          pron: "if ay vör yuu, ay vil çek dı PLETfoorm NAMbır biFOOR BOORding dı treyn",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali tavsiye kalıbında ('If I were you') sonuç cümlesi 'will' ile değil 'would' ile tamamlanır."
        },
        {
          en: "If I would be you, I would check the platform number before boarding the train.",
          pron: "if ay vud bii yuu, ay vud çek dı PLETfoorm NAMbır biFOOR BOORding dı treyn",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' cümleciğinin içine asla 'would' konmaz; doğru kalıp 'If I were you' şeklindedir."
        },
        {
          en: "If I were you, I would check the platform number before boarding the train.",
          pron: "if ay vör yuu, ay vud çek dı PLETfoorm NAMbır biFOOR BOORding dı treyn",
          tag: "Second Conditional (Tavsiye)",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "If I am you, I would check the platform number before boarding the train.",
          pron: "if ay em yuu, ay vud çek dı PLETfoorm NAMbır biFOOR BOORding dı treyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Senin yerinde olmam gerçek dışı (hayali) olduğu için Geniş Zaman ('am') değil 'were' kullanılır."
        },
        {
          en: "Unless I were you, I would check the platform number before boarding the train.",
          pron: "anLES ay vör yuu, ay vud çek dı PLETfoorm NAMbır biFOOR BOORding dı treyn",
          tag: "Hatalı Bağlaç",
          tagClass: "kt-trap",
          whyNotTR: "Tavsiye kalıbı daima 'If I were you' ile başlar; 'Unless' kullanılmaz."
        }
      ],
      expTR: "İngilizcede karşı tarafa tavsiye verirken 'If I were you, I would + V1' kalıbı standart olarak kullanılır.",
      expEN: "Use the standard Second Conditional structure 'If I were you, I would + base verb' to give advice.",
      expUA: "Для надання поради використовуйте стандартну конструкцію Second Conditional 'If I were you, I would + V1'."
    },
    {
      level: "A2",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Spor Salonu ve Üyelik (If + V1, will + V1)",
      tr: "Bugün spor salonuna kaydolursan ilk ay ücretsiz yüzme havuzu erişimi kazanacaksın.",
      ua: "Якщо́ ти зареєстру́єшся у спортза́лі сього́дні, ти отри́маєш безкошто́вний до́ступ до басе́йну на пе́рший мі́сяць.",
      uaPron: "yakŞÇO tı zareyestRUyeşsya u sportZAli syoHODni, tı otRImayeş bezkoŞTOVnıy DOstup do baSEYnu na PERşıy Mİsyats",
      correctIndex: 3,
      options: [
        {
          en: "If you will join the gym today, you will get free swimming pool access for the first month.",
          pron: "if yuu vil coyn dı cim tıDEY, yuu vil get frii SVİming puul EKses foor dı först mant",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' cümleciğinin içine 'will' konulmaz; Geniş Zaman ('If you join') kullanılmalıdır."
        },
        {
          en: "If you joined the gym today, you will get free swimming pool access for the first month.",
          pron: "if yuu coynd dı cim tıDEY, yuu vil get frii SVİming puul EKses foor dı först mant",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'will get' ile birlikte 'If' tarafında geçmiş zaman ('joined') kullanılamaz."
        },
        {
          en: "In case you join the gym today, you will get free swimming pool access for the first month.",
          pron: "in keys yuu coyn dı cim tıDEY, yuu vil get frii SVİming puul EKses foor dı först mant",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "Burada tedbir değil doğrudan bir şart-sonuç ilişkisi ('If') vardır."
        },
        {
          en: "If you join the gym today, you will get free swimming pool access for the first month.",
          pron: "if yuu coyn dı cim tıDEY, yuu vil get frii SVİming puul EKses foor dı först mant",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "If you join the gym today, you would get free swimming pool access for the first month.",
          pron: "if yuu coyn dı cim tıDEY, yuu vud get frii SVİming puul EKses foor dı först mant",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gerçek bir kampanya koşulunda 'would' yerine 'will' kullanılır."
        }
      ],
      expTR: "Gerçek bir teklif veya koşulu anlatırken 'If + Geniş Zaman, will + V1' (First Conditional) kullanılır.",
      expEN: "Use First Conditional ('If + Present Simple, will + base verb') for real offers and conditions.",
      expUA: "Вживайте First Conditional ('If + Present Simple, will + V1') для реальних пропозицій та умов."
    },
    {
      level: "A2",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Wh- Sorusu (Why should we... in case...)",
      tr: "Kafede internet kesilir diye neden çevrimdışı şehir haritası indirmeliyiz?",
      ua: "Чому́ нам ва́рто заванта́жити офла́йн-ка́рту мі́ста на ви́падок, якщо́ в кафе́ зникне́ інтерне́т?",
      uaPron: "çoMU nam VARto zavanTAjıtı ofLAYN KARtu MİSta na VIpadok, yakŞÇO v kaFE ZNIKne interNET",
      correctIndex: 4,
      options: [
        {
          en: "Why should we download an offline city map in case the internet will drop in the cafe?",
          pron: "vay şud vii DAUNloud en OFlayn Sİti mep in keys di İNtırnet vil drop in dı kaFEY",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra 'will' gelmez; Geniş Zaman ('drops') kullanılmalıdır."
        },
        {
          en: "Why we should download an offline city map in case the internet drops in the cafe?",
          pron: "vay vii şud DAUNloud en OFlayn Sİti mep in keys di İNtırnet drops in dı kaFEY",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'should' yardımcı fiili özneden ('we') önce gelmelidir ('Why should we download')."
        },
        {
          en: "Why should we download an offline city map unless the internet drops in the cafe?",
          pron: "vay şud vii DAUNloud en OFlayn Sİti mep anLES di İNtırnet drops in dı kaFEY",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' kesilmezse anlamı verir; tedbir için 'in case' kullanılmalıdır."
        },
        {
          en: "Why should we download an offline city map in case the internet dropped in the cafe?",
          pron: "vay şud vii DAUNloud en OFlayn Sİti mep in keys di İNtırnet dropt in dı kaFEY",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Şu an veya gelecekte alınacak tedbirlerde 'in case' sonrasında geçmiş zaman ('dropped') kullanılmaz."
        },
        {
          en: "Why should we download an offline city map in case the internet drops in the cafe?",
          pron: "vay şud vii DAUNloud en OFlayn Sİti mep in keys di İNtırnet drops in dı kaFEY",
          tag: "In Case (Wh- Soru)",
          tagClass: "kt-unless",
          whyNotTR: ""
        }
      ],
      expTR: "Tedbir bildiren Wh- sorularında soru düzeni ('Why should we...') korunur ve 'in case' sonrasında Geniş Zaman kullanılır.",
      expEN: "In Wh- questions with 'in case', keep standard question word order and use Present Simple after 'in case'.",
      expUA: "У спеціальних питаннях з 'in case' зберігайте питальний порядок слів і вживайте Present Simple після 'in case'."
    },
    {
      level: "B1",
      sentenceType: "SECOND",
      category: "Second Conditional - Wh- Sorusu (What would you do if + V2)",
      tr: "Yabancı bir şehirde son uçağı kaçırsaydın ne yapardın?",
      ua: "Що б ти зроби́в, якби́ запізни́вся на оста́нній рейс у чужо́му мі́сті?",
      uaPron: "şço b tı zroBIV, yakBI zapizNIVsya na osTANniy reys u çuJOmu MİSti",
      correctIndex: 1,
      options: [
        {
          en: "What would you do if you would miss the last flight in a foreign city?",
          pron: "vat vud yuu duu if yuu vud mis dı laast flayt in ı FOrın Sİti",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' gelmez; fiilin 2. hâli ('missed') kullanılmalıdır."
        },
        {
          en: "What would you do if you missed the last flight in a foreign city?",
          pron: "vat vud yuu duu if yuu mist dı laast flayt in ı FOrın Sİti",
          tag: "Second Conditional (Wh- Soru)",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "What will you do if you missed the last flight in a foreign city?",
          pron: "vat vil yuu duu if yuu mist dı laast flayt in ı FOrın Sİti",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'If' kısmında V2 ('missed') varken soru kısmında 'will' değil 'would' kullanılmalıdır."
        },
        {
          en: "What you would do if you missed the last flight in a foreign city?",
          pron: "vat yuu vud duu if yuu mist dı laast flayt in ı FOrın Sİti",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'would' yardımcı fiili özneden ('you') önce yer almalıdır ('What would you do')."
        },
        {
          en: "What would you do if you miss the last flight in a foreign city?",
          pron: "vat vud yuu duu if yuu mis dı laast flayt in ı FOrın Sİti",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali durum sorusunda ('would you do') 'If' tarafı Geniş Zaman ('miss') değil V2 ('missed') olmalıdır."
        }
      ],
      expTR: "Hayali bir durumu soran Second Conditional Wh- sorularında 'Wh- + would + özne + V1 ... if + V2' dizilimi kullanılır.",
      expEN: "In Second Conditional Wh- questions, use 'Wh- + would + subject + base verb ... if + Past Simple (V2)'.",
      expUA: "У спеціальних питаннях Second Conditional вживайте 'Wh- + would + підмет + V1 ... if + Past Simple (V2)'."
    },
    {
      level: "B1",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Uçuş ve Bilet Rezervasyonu (won't ... unless + V1)",
      tr: "Biletleri bugün ayırtmazsak yan yana iyi koltuk bulamayız.",
      ua: "Ми не отри́маємо хоро́ших місць по́руч, якщо́ не заброню́ємо квитки́ сього́дні.",
      uaPron: "mı ne otRImayemo hoROşıh mists POruç, yakŞÇO ne zabroNYUyemo kvıtKI syoHODni",
      correctIndex: 0,
      options: [
        {
          en: "We won't get good seats side by side unless we book the tickets today.",
          pron: "vii vount get gud siits sayd bay sayd anLES vii buk dı Tİkıts tıDEY",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "We won't get good seats side by side unless we don't book the tickets today.",
          pron: "vii vount get gud siits sayd bay sayd anLES vii dount buk dı Tİkıts tıDEY",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten olumsuzluk bildirir; ardına tekrar 'don't' eklenmez."
        },
        {
          en: "We won't get good seats side by side unless we will book the tickets today.",
          pron: "vii vount get gud siits sayd bay sayd anLES vii vil buk dı Tİkıts tıDEY",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' kullanılmaz; Geniş Zaman ('book') gereklidir."
        },
        {
          en: "We won't get good seats side by side in case we book the tickets today.",
          pron: "vii vount get gud siits sayd bay sayd in keys vii buk dı Tİkıts tıDEY",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' ayırtırsak diye anlamı verir ve cümlenin mantığını bozar."
        },
        {
          en: "We wouldn't get good seats side by side unless we booked the tickets today.",
          pron: "vii VUdınt get gud siits sayd bay sayd anLES vii bukt dı Tİkıts tıDEY",
          tag: "Zıt Yapı (Second Cond.)",
          tagClass: "kt-trap",
          whyNotTR: "Bu durum hayali değil, gerçek bir gelecek ihtimalidir; bu nedenle 'won't ... unless + V1' kullanılmalıdır."
        }
      ],
      expTR: "'Unless + olumlu fiil', 'If + olumsuz fiil' ile aynı anlamı verir ('unless we book' = 'if we don't book').",
      expEN: "'Unless + affirmative verb' equals 'if + negative verb' ('unless we book' = 'if we don't book').",
      expUA: "'Unless + стверджувальне дієслово' дорівнює 'if + заперечне дієслово' ('unless we book' = 'if we don't book')."
    },
    {
      level: "B1",
      sentenceType: "SECOND",
      category: "Second Conditional - Yeni Şehir Keşfi (If + V2, would + V1)",
      tr: "İspanyolcayı akıcı konuşabilseydim Güney Amerika'da daha kolay seyahat ederdim.",
      ua: "Якби́ я ві́льно говори́в іспа́нською, я б подорожува́в Півде́нною Аме́рикою набага́то ле́гше.",
      uaPron: "yakBI ya VİLno hoVORıv isPANskoyu, ya b podorojuVAV pivDENnoyu aMErıkoyu nabaHAto LEHşe",
      correctIndex: 2,
      options: [
        {
          en: "If I would speak Spanish fluently, I would travel in South America much more easily.",
          pron: "if ay vud spiik SPEniş FLUıntli, ay vud TREvıl in saut ıMErıka maç moor İİzıli",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' cümleciğinin içine 'would' konmaz; geçmiş zaman ('spoke') kullanılmalıdır."
        },
        {
          en: "If I speak Spanish fluently, I would travel in South America much more easily.",
          pron: "if ay spiik SPEniş FLUıntli, ay vud TREvıl in saut ıMErıka maç moor İİzıli",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Şu an gerçek olmayan bir durumdan bahsedildiği için 'If' tarafı Geniş Zaman ('speak') değil V2 ('spoke') olmalıdır."
        },
        {
          en: "If I spoke Spanish fluently, I would travel in South America much more easily.",
          pron: "if ay spouk SPEniş FLUıntli, ay vud TREvıl in saut ıMErıka maç moor İİzıli",
          tag: "Second Conditional",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "If I spoke Spanish fluently, I will travel in South America much more easily.",
          pron: "if ay spouk SPEniş FLUıntli, ay vil TREvıl in saut ıMErıka maç moor İİzıli",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali durumlarda ana cümlede 'will' değil 'would' kullanılır."
        },
        {
          en: "Unless I spoke Spanish fluently, I would travel in South America much more easily.",
          pron: "anLES ay spouk SPEniş FLUıntli, ay vud TREvıl in saut ıMErıka maç moor İİzıli",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' konuşmasaydım anlamı vererek cümlenin anlamını bozar."
        }
      ],
      expTR: "Şu anki gerçeğin aksini hayal ederken Second Conditional ('If + V2, would + V1') yapısı kullanılır.",
      expEN: "Use Second Conditional ('If + Past Simple, would + base verb') to imagine a situation contrary to the present.",
      expUA: "Вживайте Second Conditional ('If + Past Simple, would + V1'), щоб уявити ситуацію, протилежну теперішній."
    },
    {
      level: "B1",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Seyahat ve Yedek Şarj (in case + V1)",
      tr: "Tren yolculuğu sırasında telefonumun şarjı biter diye yanımda her zaman taşınabilir şarj cihazı taşırım.",
      ua: "Я завжди́ ношу́ з собо́ю паверба́нк на ви́падок, якщо́ мій телефо́н розря́диться під час по́їздки по́тягом.",
      uaPron: "ya zavJDI noŞU z soBOyu paverBANK na VIpadok, yakŞÇO miy teleFON rozRYAdıtsya pid ças POyizdkı POtyahom",
      correctIndex: 3,
      options: [
        {
          en: "I always carry a power bank with me in case my phone will run out of battery during the train ride.",
          pron: "ay OOLveyz KEri ı PAUır benk vid mii in keys may foun vil ran aut ov BEtıri DYUring dı treyn rayd",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' sonrasında asla 'will' kullanılmaz; Geniş Zaman ('runs out') gereklidir."
        },
        {
          en: "I always carry a power bank with me unless my phone runs out of battery during the train ride.",
          pron: "ay OOLveyz KEri ı PAUır benk vid mii anLES may foun ranz aut ov BEtıri DYUring dı treyn rayd",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' şarjı bitmezse taşırım anlamı verir; tedbir için 'in case' kullanılmalıdır."
        },
        {
          en: "I always carry a power bank with me if my phone will run out of battery during the train ride.",
          pron: "ay OOLveyz KEri ı PAUır benk vid mii if may foun vil ran aut ov BEtıri DYUring dı treyn rayd",
          tag: "If + will ve Anlam Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Önceden alınan alışkanlık tedbirlerinde 'in case' kullanılır ve bağlaç sonrası 'will' gelmez."
        },
        {
          en: "I always carry a power bank with me in case my phone runs out of battery during the train ride.",
          pron: "ay OOLveyz KEri ı PAUır benk vid mii in keys may foun ranz aut ov BEtıri DYUring dı treyn rayd",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "I always carry a power bank with me in case my phone run out of battery during the train ride.",
          pron: "ay OOLveyz KEri ı PAUır benk vid mii in keys may foun ran aut ov BEtıri DYUring dı treyn rayd",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'my phone' tekil özne olduğu için Geniş Zamanda fiil '-s' takısı ('runs') almalıdır."
        }
      ],
      expTR: "Bir ihtimale karşı önceden hazırlıklı olmayı ifade ederken 'in case + Geniş Zaman' kalıbı kullanılır.",
      expEN: "Use 'in case + Present Simple' to describe being prepared in advance for a possible event.",
      expUA: "Вживайте 'in case + Present Simple', щоб описати завчасну підготовку до можливої події."
    },
    {
      level: "B1",
      sentenceType: "SECOND",
      category: "Second Conditional - Wh- Sorusu (Where would you go if + V2)",
      tr: "Bu yaz iki haftalık ücretsiz tatil kazansaydın nereye giderdin?",
      ua: "Куди́ б ти пої́хав, якби́ ви́грав двотижне́ву безкошто́вну відпу́стку цьо́го лі́та?",
      uaPron: "kuDI b tı poYİhav, yakBI VIhrav dvotıjNEvu bezkoŞTOVnu vidPUSTku TSYOho Lİta",
      correctIndex: 4,
      options: [
        {
          en: "Where would you go if you would win a free two-week holiday this summer?",
          pron: "veer vud yuu gou if yuu vud vin ı frii tuu viik HOlıdey dis SAmır",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' cümleciğinin içine 'would' gelmez; fiilin 2. hâli ('won') kullanılmalıdır."
        },
        {
          en: "Where will you go if you won a free two-week holiday this summer?",
          pron: "veer vil yuu gou if yuu van ı frii tuu viik HOlıdey dis SAmır",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'If' tarafı V2 ('won') iken soru kısmı 'will' değil 'would' ile kurulmalıdır."
        },
        {
          en: "Where you would go if you won a free two-week holiday this summer?",
          pron: "veer yuu vud gou if yuu van ı frii tuu viik HOlıdey dis SAmır",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'would' yardımcı fiili özneden ('you') önce gelmelidir ('Where would you go')."
        },
        {
          en: "Where would you go if you win a free two-week holiday this summer?",
          pron: "veer vud yuu gou if yuu vin ı frii tuu viik HOlıdey dis SAmır",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir senaryoda ('would you go') 'If' kısmı Geniş Zaman ('win') değil V2 ('won') olmalıdır."
        },
        {
          en: "Where would you go if you won a free two-week holiday this summer?",
          pron: "veer vud yuu gou if yuu van ı frii tuu viik HOlıdey dis SAmır",
          tag: "Second Conditional (Wh- Soru)",
          tagClass: "kt-second",
          whyNotTR: ""
        }
      ],
      expTR: "Hayali tatil veya gelecek senaryoları sorulurken 'Where would + özne + V1 + if + V2' yapısı kullanılır.",
      expEN: "For imaginary scenarios, use 'Where would + subject + base verb + if + Past Simple (V2)'.",
      expUA: "Для запитань про уявні сценарії використовуйте 'Where would + підмет + V1 + if + Past Simple (V2)'."
    },
// ========================================================================
    // A1 SEVİYESİ EK SORULAR — PAKET 1 (SORULAR: 01 - 05 / HEDEF: 50)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "Zero Conditional - Genel Kural (If + V1, V1)",
      tr: "Kahve içersem uyuyamam.",
      ua: "Якщо́ я п'ю ка́ву, я не мо́жу спа́ти.",
      uaPron: "yakŞÇO ya pyu KAvu, ya ne MOju SPAtı",
      correctIndex: 2,
      options: [
        {
          en: "If I will drink coffee, I cannot sleep.",
          pron: "if ay vil drink KOfi, ay KEnot sliip",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' getirilmez; Geniş Zaman ('If I drink') kullanılmalıdır."
        },
        {
          en: "If I drank coffee, I cannot sleep.",
          pron: "if ay drenk KOfi, ay KEnot sliip",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Her zaman geçerli genel bir durum anlatılırken 'If' kısmında geçmiş zaman ('drank') kullanılmaz."
        },
        {
          en: "If I drink coffee, I cannot sleep.",
          pron: "if ay drink KOfi, ay KEnot sliip",
          tag: "Zero Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "Unless I drink coffee, I cannot sleep.",
          pron: "anLES ay drink KOfi, ay KEnot sliip",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' içmezsem anlamı verir ve cümlenin anlamını tamamen tersine çevirir."
        },
        {
          en: "If I drinks coffee, I cannot sleep.",
          pron: "if ay drinks KOfi, ay KEnot sliip",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'I' öznesiyle Geniş Zamanda fiile '-s' takısı eklenmez; doğrusu 'drink' şeklindedir."
        }
      ],
      expTR: "Kişisel veya genel geçer kurallar için Zero Conditional ('If + Geniş Zaman, Geniş Zaman') kullanılır.",
      expEN: "Use Zero Conditional ('If + Present Simple, Present Simple') for general truths and personal rules.",
      expUA: "Для загальних істин та особистих правил вживайте Zero Conditional ('If + Present Simple, Present Simple')."
    },
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Gelecek Plan ve Koşul (If + V1, will + V1)",
      tr: "Çalışırsa parası olacak.",
      ua: "Якщо́ він бу́де працюва́ти, у ньо́го бу́дуть гро́ші.",
      uaPron: "yakŞÇO vin BUde pratsyuVAtı, u NYOho BUdut HROşi",
      correctIndex: 0,
      options: [
        {
          en: "If he works, he will have money.",
          pron: "if hii vörks, hii vil hev MAni",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "If he will work, he will have money.",
          pron: "if hii vil vörk, hii vil hev MAni",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' cümleciğinin içine 'will' konmaz; koşul kısmında Geniş Zaman ('If he works') kullanılır."
        },
        {
          en: "If he work, he will have money.",
          pron: "if hii vörk, hii vil hev MAni",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'he' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('works') getirilmelidir."
        },
        {
          en: "If he worked, he will have money.",
          pron: "if hii vörkt, hii vil hev MAni",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Ana cümlede 'will have' varken 'If' kısmında geçmiş zaman ('worked') kullanılmaz."
        },
        {
          en: "In case he works, he have money.",
          pron: "in keys hii vörks, hii hev MAni",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "Burada tedbir ('in case') değil doğrudan şart ('If') ilişkisi vardır."
        }
      ],
      expTR: "Gelecekteki gerçek bir koşul-sonuç ilişkisinde 'If + Geniş Zaman, will + V1' kalıbı kullanılır.",
      expEN: "Use First Conditional ('If + Present Simple, will + base verb') for real future conditions.",
      expUA: "Для реальних майбутніх умов вживайте First Conditional ('If + Present Simple, will + V1')."
    },
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Eve Dönüş Planı (will + V1 + if + V1)",
      tr: "Sen gelirsen eve gideceğiz.",
      ua: "Ми пі́демо додо́му, якщо́ ти при́йдеш.",
      uaPron: "mı Pİdemo doDOmu, yakŞÇO tı PRIYdeş",
      correctIndex: 4,
      options: [
        {
          en: "We will go home if you will come.",
          pron: "vii vil gou houm if yuu vil kam",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' cümleciği sonda yer alsa bile içine asla 'will' gelmez; 'if you come' olmalıdır."
        },
        {
          en: "We go home if you will come.",
          pron: "vii gou houm if yuu vil kam",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'will' yardımcı fiili 'if' tarafına değil ana cümleye ('We will go home') gelmelidir."
        },
        {
          en: "We will go home if you came.",
          pron: "vii vil gou houm if yuu keym",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'We will go' ile birlikte 'if' kısmında geçmiş zaman ('came') kullanılmaz."
        },
        {
          en: "We will go home unless you don't come.",
          pron: "vii vil gou houm anLES yuu dount kam",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten olumsuzdur; ardından 'don't' getirilmez ve cümle anlamı değişir."
        },
        {
          en: "We will go home if you come.",
          pron: "vii vil gou houm if yuu kam",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        }
      ],
      expTR: "'If' cümleciği cümlenin ikinci yarısında yer aldığında da 'will' yalnızca ana cümlede kullanılır.",
      expEN: "Even when the 'if'-clause comes second, 'will' is used only in the main clause.",
      expUA: "Навіть коли частина з 'if' стоїть другою, 'will' вживається лише в головному реченні."
    },
    {
      level: "A1",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Olumsuz Şart (will + V1 + unless + V1)",
      tr: "Bugün aramazsan bekleyecek.",
      ua: "Вона́ бу́де чека́ти, якщо́ ти не подзво́ниш сього́дні.",
      uaPron: "voNA BUde çeKAtı, yakŞÇO tı ne podZVOnış syoHODni",
      correctIndex: 1,
      options: [
        {
          en: "She will wait unless you don't call today.",
          pron: "şii vil veyt anLES yuu dount kool tıDEY",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' anlamı taşır; aynı cümlecikte tekrar 'don't' kullanılmaz."
        },
        {
          en: "She will wait unless you call today.",
          pron: "şii vil veyt anLES yuu kool tıDEY",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "She will wait unless you will call today.",
          pron: "şii vil veyt anLES yuu vil kool tıDEY",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('call') kullanılmalıdır."
        },
        {
          en: "She will wait in case you call today.",
          pron: "şii vil veyt in keys yuu kool tıDEY",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' ararsan diye anlamı verir; oysa doğru anlam 'aramazsan' ('unless you call') şeklindedir."
        },
        {
          en: "She wait unless you call today.",
          pron: "şii veyt anLES yuu kool tıDEY",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek zaman planında ana cümlede 'will' ('She will wait') kullanılmalıdır."
        }
      ],
      expTR: "'Unless + olumlu fiil' ('unless you call'), 'if you don't call' (aramazsan) ile aynı anlamı verir.",
      expEN: "'Unless + affirmative verb' ('unless you call') means 'if you don't call'.",
      expUA: "'Unless + стверджувальне дієслово' ('unless you call') означає «якщо ти не подзвониш»."
    },
    {
      level: "A1",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Önceden Tedbir (Emir Kipi + in case + V1)",
      tr: "Mağazalar kapanır diye bugün ekmek al.",
      ua: "Купи́ хліб сього́дні на ви́падок, якщо́ магази́ни закри́ються.",
      uaPron: "kuPI hlib syoHODni na VIpadok, yakŞÇO mahaZInı zakRIyutsya",
      correctIndex: 3,
      options: [
        {
          en: "Buy bread today in case stores will close.",
          pron: "bay bred tıDEY in keys stoorz vil klouz",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' gelmez; Geniş Zaman ('close') kullanılır."
        },
        {
          en: "Buy bread today unless stores close.",
          pron: "bay bred tıDEY anLES stoorz klouz",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' kapanmazsa al anlamı verir; tedbir ('olur diye') için 'in case' gerekir."
        },
        {
          en: "Buy bread today in case stores closed.",
          pron: "bay bred tıDEY in keys stoorz klouzd",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Geleceğe yönelik alınan önlemlerde 'in case' sonrasında geçmiş zaman ('closed') kullanılmaz."
        },
        {
          en: "Buy bread today in case stores close.",
          pron: "bay bred tıDEY in keys stoorz klouz",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "Buy bread today in case the store close.",
          pron: "bay bred tıDEY in keys dı stoor klouz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'the store' tekil özne olduğunda fiil '-s' takısı ('closes') almalıdır; çoğul öznede ('stores') 'close' kullanılır."
        }
      ],
      expTR: "Bir ihtimale karşı önceden tedbir alırken 'in case + Geniş Zaman' kalıbı kullanılır.",
      expEN: "Use 'in case + Present Simple' when taking a precaution in advance.",
      expUA: "Вживайте 'in case + Present Simple', коли вживаєте запобіжних заходів заздалегідь."
    },
{
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "Zero Conditional - Genel Kural (If + V1, V1)",
      tr: "Öğretmen konuşursa öğrenciler dinler.",
      ua: "Якщо́ вчи́тель говори́ть, у́чні слу́хають.",
      uaPron: "yakŞÇO VÇItel hoVOrıt, UÇni SLUhayut",
      correctIndex: 3,
      options: [
        {
          en: "If the teacher will speak, the students listen.",
          pron: "if dı Tİİçır vil spiik, dı STYUUdınts Lİsın",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If the teacher speaks') kullanılmalıdır."
        },
        {
          en: "If the teacher speak, the students listen.",
          pron: "if dı Tİİçır spiik, dı STYUUdınts Lİsın",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the teacher' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('speaks') eklenmelidir."
        },
        {
          en: "If the teacher spoke, the students listen.",
          pron: "if dı Tİİçır spouk, dı STYUUdınts Lİsın",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Her zaman geçerli genel bir kural (Zero Conditional) anlatılırken geçmiş zaman ('spoke') kullanılmaz."
        },
        {
          en: "If the teacher speaks, the students listen.",
          pron: "if dı Tİİçır spiiks, dı STYUUdınts Lİsın",
          tag: "Zero Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "Unless the teacher speaks, the students listen.",
          pron: "anLES dı Tİİçır spiiks, dı STYUUdınts Lİsın",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' konuşmazsa anlamı verir ve cümlenin mantığını tamamen tersine çevirir."
        }
      ],
      expTR: "Her zaman geçerli kuralları anlatırken her iki tarafta da Geniş Zaman ('speaks ... listen') kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Use Present Simple in both clauses ('speaks ... listen') for general rules, adding '-s' for singular subjects.",
      expUA: "Для загальних правил вживайте Present Simple в обох частинах ('speaks ... listen'), додаючи '-s' в однині."
    },
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Evde Akşam Yemeği (If + V1, will + V1)",
      tr: "Annem akşam yemeği pişirirse yiyeceğiz.",
      ua: "Якщо́ моя́ ма́ма приготу́є вече́рю, ми бу́демо ї́сти.",
      uaPron: "yakŞÇO moYA MAma prıhoTUye veÇEryu, mı BUdemo YİStı",
      correctIndex: 1,
      options: [
        {
          en: "If my mother will cook dinner, we will eat.",
          pron: "if may MAdır vil kuk Dİnır, vii vil iit",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' cümleciğinin içine 'will' konmaz; koşul kısmında Geniş Zaman ('If my mother cooks') kullanılır."
        },
        {
          en: "If my mother cooks dinner, we will eat.",
          pron: "if may MAdır kuks Dİnır, vii vil iit",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "If my mother cook dinner, we will eat.",
          pron: "if may MAdır kuk Dİnır, vii vil iit",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'my mother' tekil özne ('she') olduğu için Geniş Zamanda fiile '-s' takısı ('cooks') eklenmelidir."
        },
        {
          en: "If my mother cooked dinner, we will eat.",
          pron: "if may MAdır kukt Dİnır, vii vil iit",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Ana cümlede 'will eat' varken 'If' kısmında geçmiş zaman ('cooked') kullanılmaz."
        },
        {
          en: "In case my mother cooks dinner, we eat.",
          pron: "in keys may MAdır kuks Dİnır, vii iit",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "Burada tedbir ('in case') değil doğrudan bir şarta bağlı gelecek planı ('If') vardır."
        }
      ],
      expTR: "Gelecekteki bir şarta bağlı planlarda 'If + Geniş Zaman, will + V1' (First Conditional) yapısı kullanılır.",
      expEN: "Use First Conditional ('If + Present Simple, will + base verb') for future plans dependent on a condition.",
      expUA: "Для майбутніх планів, залежних від умови, вживайте First Conditional ('If + Present Simple, will + V1')."
    },
    {
      level: "A1",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Ulaşım ve Otobüs (will + V1 + unless + V1)",
      tr: "Otobüs gelmezse yürüyecekler.",
      ua: "Вони́ пі́дуть пі́шки, якщо́ не при́йде авто́бус.",
      uaPron: "voNI Pİdut PİŞkı, yakŞÇO ne PRIYde avTObus",
      correctIndex: 4,
      options: [
        {
          en: "They will walk unless the bus doesn't come.",
          pron: "dey vil vook anLES dı bas DAzınt kam",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (gelmezse) anlamındadır; aynı cümlecikte tekrar 'doesn't' kullanılmaz."
        },
        {
          en: "They will walk unless the bus will come.",
          pron: "dey vil vook anLES dı bas vil kam",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('comes') kullanılmalıdır."
        },
        {
          en: "They will walk unless the bus come.",
          pron: "dey vil vook anLES dı bas kam",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the bus' tekil özne olduğu için Geniş Zamanda fiil '-s' takısı ('comes') almalıdır."
        },
        {
          en: "They will walk in case the bus comes.",
          pron: "dey vil vook in keys dı bas kamz",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' gelirse diye anlamı verir ve cümle mantığını bozar; doğrusu 'unless' (gelmezse) olmalıdır."
        },
        {
          en: "They will walk unless the bus comes.",
          pron: "dey vil vook anLES dı bas kamz",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        }
      ],
      expTR: "'Unless + tekil özne + fiil(-s)' kalıbı olumsuz bir şartı ('unless the bus comes' = otobüs gelmezse) olumlu fiil yapısıyla ifade eder.",
      expEN: "'Unless + singular subject + verb(-s)' expresses a negative condition using an affirmative verb.",
      expUA: "'Unless + однина + дієслово(-s)' передає заперечну умову за допомогою стверджувальної форми."
    },
    {
      level: "A1",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Önceden Tedbir (Emir Kipi + in case + V1)",
      tr: "Gelirler diye kapıyı aç.",
      ua: "Відчини́ две́рі на ви́падок, якщо́ вони́ при́йдуть.",
      uaPron: "vidçıNI DVErı na VIpadok, yakŞÇO voNI PRIYdut",
      correctIndex: 0,
      options: [
        {
          en: "Open the door in case they come.",
          pron: "OUpın dı door in keys dey kam",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "Open the door in case they will come.",
          pron: "OUpın dı door in keys dey vil kam",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('come') gereklidir."
        },
        {
          en: "Open the door unless they come.",
          pron: "OUpın dı door anLES dey kam",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' gelmezlerse aç anlamı verir; tedbir ('gelirler diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Open the door in case they came.",
          pron: "OUpın dı door in keys dey keym",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı alınan önlemlerde 'in case' sonrasında geçmiş zaman ('came') kullanılmaz."
        },
        {
          en: "Open the door in case they comes.",
          pron: "OUpın dı door in keys dey kamz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'they' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı getirilmez; doğrusu 'come' şeklindedir."
        }
      ],
      expTR: "Birilerinin gelmesi ihtimaline karşı önceden hazırlık yaparken 'in case + Geniş Zaman' kalıbı kullanılır.",
      expEN: "Use 'in case + Present Simple' when preparing in advance for the possibility that someone might arrive.",
      expUA: "Вживайте 'in case + Present Simple', коли готуєтеся заздалегідь на випадок чийогось приходу."
    },
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Wh- Sorusu (What will you do if...)",
      tr: "Ödeme yaparlarsa ne yapacaksın?",
      ua: "Що ти бу́деш роби́ти, якщо́ вони́ запла́тять?",
      uaPron: "şço tı BUdeş roBItı, yakŞÇO voNI zapLAtyat",
      correctIndex: 2,
      options: [
        {
          en: "What will you do if they will pay?",
          pron: "vat vil yuu duu if dey vil pey",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' getirilmez; 'if they pay' olmalıdır."
        },
        {
          en: "What you will do if they pay?",
          pron: "vat yuu vil duu if dey pey",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'will' yardımcı fiili özneden ('you') önce gelmelidir ('What will you do')."
        },
        {
          en: "What will you do if they pay?",
          pron: "vat vil yuu duu if dey pey",
          tag: "First Conditional (Wh- Soru)",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "What will you do if they paid?",
          pron: "vat vil yuu duu if dey peyd",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Soru kısmı 'will do' iken 'if' tarafında geçmiş zaman ('paid') kullanılmaz."
        },
        {
          en: "What will you do unless they don't pay?",
          pron: "vat vil yuu duu anLES dey dount pey",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra olumsuz fiil ('don't pay') kullanılmaz."
        }
      ],
      expTR: "Gelecekteki bir koşula bağlı planı sorarken 'What will + özne + do + if + Geniş Zaman?' kalıbı kullanılır.",
      expEN: "Ask about future conditional plans using 'What will + subject + do + if + Present Simple?'.",
      expUA: "Для запитань про майбутні плани за певної умови вживайте 'What will + підмет + do + if + Present Simple?'."
    },
// ========================================================================
    // A1 SEVİYESİ EK SORULAR — PAKET 3 (SORULAR: 11 - 15 / HEDEF: 50)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "Zero Conditional - Doğal Tepki (If + V1, V1)",
      tr: "Köpeğim yemek görürse koşar.",
      ua: "Якщо́ мій соба́ка ба́чить ї́жу, він біжи́ть.",
      uaPron: "yakŞÇO miy soBAka BAçıt Yİju, vin biJIT",
      correctIndex: 4,
      options: [
        {
          en: "If my dog will see food, it runs.",
          pron: "if may dog vil sii fuud, it ranz",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If my dog sees') kullanılmalıdır."
        },
        {
          en: "If my dog see food, it runs.",
          pron: "if may dog sii fuud, it ranz",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'my dog' tekil özne ('it') olduğu için Geniş Zamanda fiile '-s' takısı ('sees') eklenmelidir."
        },
        {
          en: "If my dog saw food, it runs.",
          pron: "if may dog soo fuud, it ranz",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Her zaman geçerli genel bir davranış (Zero Conditional) anlatılırken geçmiş zaman ('saw') kullanılmaz."
        },
        {
          en: "Unless my dog sees food, it runs.",
          pron: "anLES may dog siiz fuud, it ranz",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' görmezse anlamı verir ve cümlenin anlamını tamamen tersine çevirir."
        },
        {
          en: "If my dog sees food, it runs.",
          pron: "if may dog siiz fuud, it ranz",
          tag: "Zero Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        }
      ],
      expTR: "Her zaman geçerli doğal tepkileri anlatırken her iki tarafta da Geniş Zaman ('sees ... runs') kullanılır.",
      expEN: "Use Present Simple in both clauses ('sees ... runs') to describe natural, always-true reactions.",
      expUA: "Для опису природних реакцій, які завжди правдиві, вживайте Present Simple в обох частинах ('sees ... runs')."
    },
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Hastane ve Yardım (If + V1, will + V1)",
      tr: "Doktor gelirse yardım edecek.",
      ua: "Якщо́ лі́кар при́йде, вона́ допомо́же.",
      uaPron: "yakŞÇO Lİkar PRIYde, voNA dopoMOje",
      correctIndex: 0,
      options: [
        {
          en: "If the doctor comes, she will help.",
          pron: "if dı DAKtır kamz, şii vil help",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "If the doctor will come, she will help.",
          pron: "if dı DAKtır vil kam, şii vil help",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' cümleciğinin içine 'will' konmaz; koşul kısmında Geniş Zaman ('If the doctor comes') kullanılır."
        },
        {
          en: "If the doctor come, she will help.",
          pron: "if dı DAKtır kam, şii vil help",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the doctor' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('comes') getirilmelidir."
        },
        {
          en: "If the doctor came, she will help.",
          pron: "if dı DAKtır keym, şii vil help",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Ana cümlede 'will help' varken 'If' kısmında geçmiş zaman ('came') kullanılmaz."
        },
        {
          en: "In case the doctor comes, she helps.",
          pron: "in keys dı DAKtır kamz, şii helps",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "Burada tedbir ('in case') değil doğrudan bir şarta bağlı gelecek eylemi ('If') vardır."
        }
      ],
      expTR: "Gelecekteki gerçek bir ihtimali anlatırken 'If + Geniş Zaman, will + V1' (First Conditional) kalıbı kullanılır.",
      expEN: "Use First Conditional ('If + Present Simple, will + base verb') for a real future possibility.",
      expUA: "Для реальної можливості в майбутньому вживайте First Conditional ('If + Present Simple, will + V1')."
    },
    {
      level: "A1",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Olumsuz Sonuç ve Şart (will not + V1 + unless + V1)",
      tr: "Ödeme yapmazsan gitmeyecekler.",
      ua: "Вони́ не пі́дуть, якщо́ ти не запла́тиш.",
      uaPron: "voNI ne Pİdut, yakŞÇO tı ne zapLAtış",
      correctIndex: 2,
      options: [
        {
          en: "They will not go unless you don't pay.",
          pron: "dey vil nat gou anLES yuu dount pey",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (ödeme yapmazsan) anlamındadır; aynı cümlecikte tekrar 'don't' kullanılmaz."
        },
        {
          en: "They will not go unless you will pay.",
          pron: "dey vil nat gou anLES yuu vil pey",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('pay') kullanılmalıdır."
        },
        {
          en: "They will not go unless you pay.",
          pron: "dey vil nat gou anLES yuu pey",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "They will not go in case you pay.",
          pron: "dey vil nat gou in keys yuu pey",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' ödersen diye anlamı verir ve cümlenin anlamını bozar; doğrusu 'unless' (ödemezsen) olmalıdır."
        },
        {
          en: "They do not go unless you paid.",
          pron: "dey duu nat gou anLES yuu peyd",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecekteki bir kararda ana cümle 'will not go' ile, 'unless' kısmı ise Geniş Zaman ('pay') ile kurulur."
        }
      ],
      expTR: "'Unless + olumlu fiil' ('unless you pay'), 'if you don't pay' (ödeme yapmazsan) anlamını verir ve tekrar olumsuzluk eki almaz.",
      expEN: "'Unless + affirmative verb' ('unless you pay') means 'if you don't pay' and never takes a negative verb.",
      expUA: "'Unless + стверджувальне дієслово' ('unless you pay') означає «якщо ти не заплатиш» і не вживається із запереченням."
    },
    {
      level: "A1",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Önceden Tedbir (Emir Kipi + in case + V1)",
      tr: "İhtiyaçları olur diye su al.",
      ua: "Купи́ во́ду на ви́падок, якщо́ вона́ їм знадоби́ться.",
      uaPron: "kuPI VOdu na VIpadok, yakŞÇO voNA yim znadoBITsya",
      correctIndex: 1,
      options: [
        {
          en: "Buy water in case they will need it.",
          pron: "bay VOtır in keys dey vil niid it",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('need') gereklidir."
        },
        {
          en: "Buy water in case they need it.",
          pron: "bay VOtır in keys dey niid it",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "Buy water unless they need it.",
          pron: "bay VOtır anLES dey niid it",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' ihtiyaçları olmazsa al anlamı verir; tedbir ('olur diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Buy water in case they needed it.",
          pron: "bay VOtır in keys dey Nİİdıd it",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan tedbirlerde 'in case' sonrasında geçmiş zaman ('needed') kullanılmaz."
        },
        {
          en: "Buy water in case they needs it.",
          pron: "bay VOtır in keys dey niidz it",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'they' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı getirilmez; doğrusu 'need' şeklindedir."
        }
      ],
      expTR: "Gelecekteki bir ihtiyaca karşı önceden tedbir alırken 'in case + Geniş Zaman' ('in case they need it') kalıbı kullanılır.",
      expEN: "Use 'in case + Present Simple' ('in case they need it') when taking a precaution for a future need.",
      expUA: "Вживайте 'in case + Present Simple' ('in case they need it'), коли готуєтеся заздалегідь до майбутньої потреби."
    },
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Wh- Yer Sorusu (Where will she sit if...)",
      tr: "Gelirlerse nereye oturacak?",
      ua: "Де вона́ ся́де, якщо́ вони́ при́йдуть?",
      uaPron: "de voNA SYAde, yakŞÇO voNI PRIYdut",
      correctIndex: 3,
      options: [
        {
          en: "Where will she sit if they will come?",
          pron: "veer vil şii sit if dey vil kam",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' getirilmez; 'if they come' olmalıdır."
        },
        {
          en: "Where she will sit if they come?",
          pron: "veer şii vil sit if dey kam",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'will' yardımcı fiili özneden ('she') önce gelmelidir ('Where will she sit')."
        },
        {
          en: "Where will she sit if they came?",
          pron: "veer vil şii sit if dey keym",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Soru kısmı 'will sit' iken 'if' tarafında geçmiş zaman ('came') kullanılmaz."
        },
        {
          en: "Where will she sit if they come?",
          pron: "veer vil şii sit if dey kam",
          tag: "First Conditional (Wh- Soru)",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "Where will she sit unless they don't come?",
          pron: "veer vil şii sit anLES dey dount kam",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra olumsuz fiil ('don't come') kullanılmaz."
        }
      ],
      expTR: "Gelecekteki bir koşula bağlı yer sorulurken 'Where will + özne + V1 + if + Geniş Zaman?' kalıbı kullanılır.",
      expEN: "Ask about a future conditional location using 'Where will + subject + base verb + if + Present Simple?'.",
      expUA: "Для запитань про місце в майбутньому за певної умови вживайте 'Where will + підмет + V1 + if + Present Simple?'."
    },
// ========================================================================
    // A1 SEVİYESİ EK SORULAR — PAKET 4 (SORULAR: 16 - 20 / HEDEF: 50)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "Zero Conditional - Genel Alışkanlık (If + V1, V1)",
      tr: "Çocuk yemek yerse su içer.",
      ua: "Якщо́ дити́на їсть, вона́ п'є во́ду.",
      uaPron: "yakŞÇO dıTIna yist, voNA pye VOdu",
      correctIndex: 1,
      options: [
        {
          en: "If the child will eat, he drinks water.",
          pron: "if dı çayld vil iit, hii drinks VOtır",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If the child eats') kullanılmalıdır."
        },
        {
          en: "If the child eats, he drinks water.",
          pron: "if dı çayld iits, hii drinks VOtır",
          tag: "Zero Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "If the child eat, he drinks water.",
          pron: "if dı çayld iit, hii drinks VOtır",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the child' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('eats') eklenmelidir."
        },
        {
          en: "If the child ate, he drinks water.",
          pron: "if dı çayld eyt, hii drinks VOtır",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Genel bir alışkanlık (Zero Conditional) anlatılırken 'If' kısmında geçmiş zaman ('ate') kullanılmaz."
        },
        {
          en: "Unless the child eats, he drinks water.",
          pron: "anLES dı çayld iits, hii drinks VOtır",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' yemek yemezse anlamı verir ve cümlenin anlamını tamamen tersine çevirir."
        }
      ],
      expTR: "Her zaman geçerli genel alışkanlıkları anlatırken her iki tarafta da Geniş Zaman ('eats ... drinks') kullanılır.",
      expEN: "Use Present Simple in both clauses ('eats ... drinks') to describe general habits that are always true.",
      expUA: "Для опису загальних звичок вживайте Present Simple в обох частинах ('eats ... drinks')."
    },
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Kahvaltı Planı (If + V1, will + V1)",
      tr: "O uyanırsa yemek yiyeceğiz.",
      ua: "Якщо́ він проки́неться, ми бу́демо ї́сти.",
      uaPron: "yakŞÇO vin proKInetsya, mı BUdemo YİStı",
      correctIndex: 3,
      options: [
        {
          en: "If he will wake up, we will eat.",
          pron: "if hii vil veyk ap, vii vil iit",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' cümleciğinin içine 'will' konmaz; koşul kısmında Geniş Zaman ('If he wakes up') kullanılır."
        },
        {
          en: "If he wake up, we will eat.",
          pron: "if hii veyk ap, vii vil iit",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'he' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('wakes up') getirilmelidir."
        },
        {
          en: "If he woke up, we will eat.",
          pron: "if hii vouk ap, vii vil iit",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Ana cümlede 'will eat' varken 'If' kısmında geçmiş zaman ('woke up') kullanılmaz."
        },
        {
          en: "If he wakes up, we will eat.",
          pron: "if hii veyks ap, vii vil iit",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "In case he wakes up, we eat.",
          pron: "in keys hii veyks ap, vii iit",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "Burada tedbir ('in case') değil doğrudan şarta bağlı gelecek planı ('If') vardır."
        }
      ],
      expTR: "Gelecekteki gerçek bir koşul-sonuç planında 'If + Geniş Zaman, will + V1' (First Conditional) kalıbı kullanılır.",
      expEN: "Use First Conditional ('If + Present Simple, will + base verb') for a real future plan.",
      expUA: "Для реального плану на майбутнє вживайте First Conditional ('If + Present Simple, will + V1')."
    },
    {
      level: "A1",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Ev Kuralları (will not + V1 + unless + V1)",
      tr: "Temizlik yapmazsan kitap okumayacaksın.",
      ua: "Ти не бу́деш чита́ти, якщо́ не прибере́ш.",
      uaPron: "tı ne BUdeş çıTAtı, yakŞÇO ne prıbeREŞ",
      correctIndex: 0,
      options: [
        {
          en: "You will not read unless you clean.",
          pron: "yuu vil nat riid anLES yuu kliin",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "You will not read unless you don't clean.",
          pron: "yuu vil nat riid anLES yuu dount kliin",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (temizlik yapmazsan) anlamındadır; aynı cümlecikte tekrar 'don't' kullanılmaz."
        },
        {
          en: "You will not read unless you will clean.",
          pron: "yuu vil nat riid anLES yuu vil kliin",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('clean') kullanılmalıdır."
        },
        {
          en: "You will not read in case you clean.",
          pron: "yuu vil nat riid in keys yuu kliin",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' temizlersen diye anlamı verir ve cümle mantığını bozar; doğrusu 'unless' (temizlemezsen) olmalıdır."
        },
        {
          en: "You do not read unless you cleaned.",
          pron: "yuu duu nat riid anLES yuu kliind",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecekteki bir uyarıda ana cümle 'will not read' ile, 'unless' kısmı ise Geniş Zaman ('clean') ile kurulur."
        }
      ],
      expTR: "'Unless + olumlu fiil' ('unless you clean'), 'if you don't clean' (temizlemezsen) anlamını verir ve tekrar olumsuzluk eki almaz.",
      expEN: "'Unless + affirmative verb' ('unless you clean') means 'if you don't clean' and never takes a negative verb.",
      expUA: "'Unless + стверджувальне дієслово' ('unless you clean') означає «якщо ти не прибереш» і не вживається із запереченням."
    },
    {
      level: "A1",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Önceden Tedbir (Emir Kipi + in case + V1)",
      tr: "Yemek yerler diye masayı temizle.",
      ua: "Прибери́ стіл на ви́падок, якщо́ вони́ бу́дуть ї́сти.",
      uaPron: "prıbeRI stil na VIpadok, yakŞÇO voNI BUdut YİStı",
      correctIndex: 4,
      options: [
        {
          en: "Clean the table in case they will eat.",
          pron: "kliin dı TEYbıl in keys dey vil iit",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('eat') gereklidir."
        },
        {
          en: "Clean the table unless they eat.",
          pron: "kliin dı TEYbıl anLES dey iit",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' yemezlerse temizle anlamı verir; tedbir ('olur diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Clean the table in case they ate.",
          pron: "kliin dı TEYbıl in keys dey eyt",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan tedbirlerde 'in case' sonrasında geçmiş zaman ('ate') kullanılmaz."
        },
        {
          en: "Clean the table in case they eats.",
          pron: "kliin dı TEYbıl in keys dey iits",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'they' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı getirilmez; doğrusu 'eat' şeklindedir."
        },
        {
          en: "Clean the table in case they eat.",
          pron: "kliin dı TEYbıl in keys dey iit",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        }
      ],
      expTR: "Misafirlerin yemek yemesi ihtimaline karşı önceden hazırlık yaparken 'in case + Geniş Zaman' ('in case they eat') kalıbı kullanılır.",
      expEN: "Use 'in case + Present Simple' ('in case they eat') when preparing in advance for a possible meal.",
      expUA: "Вживайте 'in case + Present Simple' ('in case they eat'), коли готуєтеся заздалегідь на випадок обіду."
    },
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Wh- Sorusu (What will you do if...)",
      tr: "Okul kapanırsa ne yapacaksın?",
      ua: "Що ти бу́деш роби́ти, якщо́ шко́ла закри́ється?",
      uaPron: "şço tı BUdeş roBItı, yakŞÇO ŞKOla zakRIyetsya",
      correctIndex: 2,
      options: [
        {
          en: "What will you do if school will close?",
          pron: "vat vil yuu duu if skuul vil klouz",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' getirilmez; 'if school closes' olmalıdır."
        },
        {
          en: "What will you do if school close?",
          pron: "vat vil yuu duu if skuul klouz",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'school' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('closes') eklenmelidir."
        },
        {
          en: "What will you do if school closes?",
          pron: "vat vil yuu duu if skuul KLOUzız",
          tag: "First Conditional (Wh- Soru)",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "What you will do if school closes?",
          pron: "vat yuu vil duu if skuul KLOUzız",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'will' yardımcı fiili özneden ('you') önce gelmelidir ('What will you do')."
        },
        {
          en: "What will you do unless school doesn't close?",
          pron: "vat vil yuu duu anLES skuul DAzınt klouz",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra olumsuz fiil ('doesn't close') kullanılmaz."
        }
      ],
      expTR: "Gelecekteki bir koşula bağlı plan sorulurken 'What will + özne + do + if + Geniş Zaman?' kalıbı kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Ask about future conditional plans using 'What will + subject + do + if + Present Simple?', adding '-s' for singular subjects.",
      expUA: "Для запитань про майбутні плани вживайте 'What will + підмет + do + if + Present Simple?', додаючи '-s' в однині."
    },
// ========================================================================
    // A1 SEVİYESİ EK SORULAR — PAKET 5 (SORULAR: 21 - 25 / HEDEF: 50)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "Zero Conditional - Ev Düzeni ve Alışkanlık (If + V1, V1)",
      tr: "Babam gelirse akşam yemeği pişirir.",
      ua: "Якщо́ мій та́то прихо́дить, він готу́є вече́рю.",
      uaPron: "yakŞÇO miy TAto prıHOdıt, vin hoTUye veÇEryu",
      correctIndex: 4,
      options: [
        {
          en: "If my father will come, he cooks dinner.",
          pron: "if may FAdır vil kam, hii kuks Dİnır",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If my father comes') kullanılmalıdır."
        },
        {
          en: "If my father come, he cooks dinner.",
          pron: "if may FAdır kam, hii kuks Dİnır",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'my father' tekil özne ('he') olduğu için Geniş Zamanda fiile '-s' takısı ('comes') eklenmelidir."
        },
        {
          en: "If my father came, he cooks dinner.",
          pron: "if may FAdır keym, hii kuks Dİnır",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Her zaman geçerli genel bir alışkanlık (Zero Conditional) anlatılırken geçmiş zaman ('came') kullanılmaz."
        },
        {
          en: "Unless my father comes, he cooks dinner.",
          pron: "anLES may FAdır kamz, hii kuks Dİnır",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' gelmezse anlamı verir ve cümlenin mantığını tamamen tersine çevirir."
        },
        {
          en: "If my father comes, he cooks dinner.",
          pron: "if may FAdır kamz, hii kuks Dİnır",
          tag: "Zero Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        }
      ],
      expTR: "Tekil öznelerle ('my father') her zaman geçerli alışkanlıkları anlatırken her iki tarafta da Geniş Zaman ('comes ... cooks') kullanılır.",
      expEN: "Use Present Simple in both clauses ('comes ... cooks') for regular habits with singular subjects.",
      expUA: "Для регулярних звичок в однині вживайте Present Simple в обох частинах ('comes ... cooks')."
    },
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Arkadaşlık ve Oyun Planı (If + V1, will + V1)",
      tr: "Yardım edersek arkadaşım oynayacak.",
      ua: "Якщо́ ми допомо́жемо, мій друг бу́де гра́ти.",
      uaPron: "yakŞÇO mı dopoMOjemo, miy druh BUde HRAtı",
      correctIndex: 2,
      options: [
        {
          en: "If we will help, my friend will play.",
          pron: "if vii vil help, may frend vil pley",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' cümleciğinin içine 'will' konmaz; koşul kısmında Geniş Zaman ('If we help') kullanılır."
        },
        {
          en: "If we helped, my friend will play.",
          pron: "if vii helpt, may frend vil pley",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Ana cümlede 'will play' varken 'If' kısmında geçmiş zaman ('helped') kullanılmaz."
        },
        {
          en: "If we help, my friend will play.",
          pron: "if vii help, may frend vil pley",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "In case we help, my friend plays.",
          pron: "in keys vii help, may frend pleyz",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "Burada tedbir ('in case') değil doğrudan şarta bağlı gelecek planı ('If') vardır."
        },
        {
          en: "If we helps, my friend will play.",
          pron: "if vii helps, may frend vil pley",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'we' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı getirilmez; doğrusu 'help' şeklindedir."
        }
      ],
      expTR: "Gelecekteki gerçek bir koşul-sonuç planında 'If + Geniş Zaman, will + V1' (First Conditional) kalıbı kullanılır.",
      expEN: "Use First Conditional ('If + Present Simple, will + base verb') for a real future plan.",
      expUA: "Для реального плану на майбутнє вживайте First Conditional ('If + Present Simple, will + V1')."
    },
    {
      level: "A1",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Olumsuz Şart (will not + V1 + unless + V1)",
      tr: "Yardım etmezsen gitmeyecek.",
      ua: "Вона́ не пі́де, якщо́ ти не допомо́жеш.",
      uaPron: "voNA ne Pİde, yakŞÇO tı ne dopoMOjeş",
      correctIndex: 0,
      options: [
        {
          en: "She will not go unless you help.",
          pron: "şii vil nat gou anLES yuu help",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "She will not go unless you don't help.",
          pron: "şii vil nat gou anLES yuu dount help",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (yardım etmezsen) anlamındadır; aynı cümlecikte tekrar 'don't' kullanılmaz."
        },
        {
          en: "She will not go unless you will help.",
          pron: "şii vil nat gou anLES yuu vil help",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('help') kullanılmalıdır."
        },
        {
          en: "She will not go in case you help.",
          pron: "şii vil nat gou in keys yuu help",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' yardım edersen diye anlamı verir ve cümle mantığını bozar; doğrusu 'unless' (etmezsen) olmalıdır."
        },
        {
          en: "She do not go unless you helped.",
          pron: "şii duu nat gou anLES yuu helpt",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecekteki bir kararda ana cümle 'will not go' ile, 'unless' kısmı ise Geniş Zaman ('help') ile kurulur."
        }
      ],
      expTR: "'Unless + olumlu fiil' ('unless you help'), 'if you don't help' (yardım etmezsen) anlamını verir ve tekrar olumsuzluk eki almaz.",
      expEN: "'Unless + affirmative verb' ('unless you help') means 'if you don't help' and never takes a negative verb.",
      expUA: "'Unless + стверджувальне дієслово' ('unless you help') означає «якщо ти не допоможеш» і не вживається із запереченням."
    },
    {
      level: "A1",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Mutfak Tedbiri (Emir Kipi + in case + V1)",
      tr: "Yemek pişirirler diye pencereyi aç.",
      ua: "Відчини́ вікно́ на ви́падок, якщо́ вони́ бу́дуть готува́ти.",
      uaPron: "vidçıNI vikNO na VIpadok, yakŞÇO voNI BUdut hotuVAtı",
      correctIndex: 3,
      options: [
        {
          en: "Open the window in case they will cook.",
          pron: "OUpın dı VİNdou in keys dey vil kuk",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('cook') gereklidir."
        },
        {
          en: "Open the window unless they cook.",
          pron: "OUpın dı VİNdou anLES dey kuk",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' yemek pişirmezlerse aç anlamı verir; tedbir ('pişirirler diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Open the window in case they cooked.",
          pron: "OUpın dı VİNdou in keys dey kukt",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan önlemlerde 'in case' sonrasında geçmiş zaman ('cooked') kullanılmaz."
        },
        {
          en: "Open the window in case they cook.",
          pron: "OUpın dı VİNdou in keys dey kuk",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "Open the window in case they cooks.",
          pron: "OUpın dı VİNdou in keys dey kuks",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'they' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı getirilmez; doğrusu 'cook' şeklindedir."
        }
      ],
      expTR: "Yemek pişirme ihtimaline karşı önceden hava aldırmak için 'in case + Geniş Zaman' ('in case they cook') kalıbı kullanılır.",
      expEN: "Use 'in case + Present Simple' ('in case they cook') when taking a precaution in advance.",
      expUA: "Вживайте 'in case + Present Simple' ('in case they cook'), коли вживаєте запобіжних заходів заздалегідь."
    },
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Wh- Sorusu (What will we watch if...)",
      tr: "Gelirlerse ne izleyeceğiz?",
      ua: "Що ми бу́демо диви́тися, якщо́ вони́ при́йдуть?",
      uaPron: "şço mı BUdemo dıVItısya, yakŞÇO voNI PRIYdut",
      correctIndex: 1,
      options: [
        {
          en: "What will we watch if they will come?",
          pron: "vat vil vii voç if dey vil kam",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' getirilmez; 'if they come' olmalıdır."
        },
        {
          en: "What will we watch if they come?",
          pron: "vat vil vii voç if dey kam",
          tag: "First Conditional (Wh- Soru)",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "What we will watch if they come?",
          pron: "vat vii vil voç if dey kam",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'will' yardımcı fiili özneden ('we') önce gelmelidir ('What will we watch')."
        },
        {
          en: "What will we watch if they came?",
          pron: "vat vil vii voç if dey keym",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Soru kısmı 'will watch' iken 'if' tarafında geçmiş zaman ('came') kullanılmaz."
        },
        {
          en: "What will we watch unless they don't come?",
          pron: "vat vil vii voç anLES dey dount kam",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra olumsuz fiil ('don't come') kullanılmaz."
        }
      ],
      expTR: "Gelecekteki bir koşula bağlı plan sorulurken 'What will + özne + V1 + if + Geniş Zaman?' kalıbı kullanılır.",
      expEN: "Ask about future conditional plans using 'What will + subject + base verb + if + Present Simple?'.",
      expUA: "Для запитань про майбутні плани вживайте 'What will + підмет + V1 + if + Present Simple?'."
    },
// ========================================================================
    // A1 SEVİYESİ EK SORULAR — PAKET 6 (SORULAR: 26 - 30 / HEDEF: 50)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "Zero Conditional - Doğal Tepki (If + V1, V1)",
      tr: "Kedim su görürse içer.",
      ua: "Якщо́ мій кіт ба́чить во́ду, він п'є.",
      uaPron: "yakŞÇO miy kit BAçıt VOdu, vin pye",
      correctIndex: 2,
      options: [
        {
          en: "If my cat will see water, it drinks.",
          pron: "if may ket vil sii VOtır, it drinks",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If my cat sees') kullanılmalıdır."
        },
        {
          en: "If my cat see water, it drinks.",
          pron: "if may ket sii VOtır, it drinks",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'my cat' tekil özne ('it') olduğu için Geniş Zamanda fiile '-s' takısı ('sees') eklenmelidir."
        },
        {
          en: "If my cat sees water, it drinks.",
          pron: "if may ket siiz VOtır, it drinks",
          tag: "Zero Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "If my cat saw water, it drinks.",
          pron: "if may ket soo VOtır, it drinks",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Her zaman geçerli doğal bir davranış (Zero Conditional) anlatılırken geçmiş zaman ('saw') kullanılmaz."
        },
        {
          en: "Unless my cat sees water, it drinks.",
          pron: "anLES may ket siiz VOtır, it drinks",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' görmezse anlamı verir ve cümlenin anlamını tamamen tersine çevirir."
        }
      ],
      expTR: "Her zaman geçerli doğal tepkileri anlatırken her iki tarafta da Geniş Zaman ('sees ... drinks') kullanılır.",
      expEN: "Use Present Simple in both clauses ('sees ... drinks') to describe natural reactions that are always true.",
      expUA: "Для опису природних реакцій, які завжди правдиві, вживайте Present Simple в обох частинах ('sees ... drinks')."
    },
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Okul ve Başarı (If + V1, will + V1)",
      tr: "Öğrenci ders çalışırsa bilecek.",
      ua: "Якщо́ учени́ця бу́де вчи́тися, вона́ бу́де зна́ти.",
      uaPron: "yakŞÇO uçeNItsya BUde VÇItısya, voNA BUde ZNAtı",
      correctIndex: 0,
      options: [
        {
          en: "If the student studies, she will know.",
          pron: "if dı STYUUdınt STAdiz, şii vil nou",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "If the student will study, she will know.",
          pron: "if dı STYUUdınt vil STAdi, şii vil nou",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' cümleciğinin içine 'will' konmaz; koşul kısmında Geniş Zaman ('If the student studies') kullanılır."
        },
        {
          en: "If the student study, she will know.",
          pron: "if dı STYUUdınt STAdi, şii vil nou",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the student' tekil özne olduğu için Geniş Zamanda fiile '-ies' takısı ('studies') getirilmelidir."
        },
        {
          en: "If the student studied, she will know.",
          pron: "if dı STYUUdınt STAdiid, şii vil nou",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Ana cümlede 'will know' varken 'If' kısmında geçmiş zaman ('studied') kullanılmaz."
        },
        {
          en: "In case the student studies, she knows.",
          pron: "in keys dı STYUUdınt STAdiz, şii nouz",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "Burada tedbir ('in case') değil doğrudan bir şarta bağlı gelecek sonucu ('If') vardır."
        }
      ],
      expTR: "Gelecekteki gerçek bir koşul-sonuç ilişkisinde 'If + Geniş Zaman, will + V1' (First Conditional) kalıbı kullanılır.",
      expEN: "Use First Conditional ('If + Present Simple, will + base verb') for a real future cause-and-effect condition.",
      expUA: "Для реальної причинно-наслідкової умови в майбутньому вживайте First Conditional ('If + Present Simple, will + V1')."
    },
    {
      level: "A1",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Mutfak Planı (will + V1 + unless + V1)",
      tr: "Yemek pişirmezsen ekmek yiyeceğiz.",
      ua: "Ми бу́демо ї́сти хліб, якщо́ ти не приготу́єш ї́жу.",
      uaPron: "mı BUdemo YİStı hlib, yakŞÇO tı ne prıhoTUyeş Yİju",
      correctIndex: 4,
      options: [
        {
          en: "We will eat bread unless you don't cook.",
          pron: "vii vil iit bred anLES yuu dount kuk",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (pişirmezsen) anlamındadır; aynı cümlecikte tekrar 'don't' kullanılmaz."
        },
        {
          en: "We will eat bread unless you will cook.",
          pron: "vii vil iit bred anLES yuu vil kuk",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('cook') kullanılmalıdır."
        },
        {
          en: "We will eat bread in case you cook.",
          pron: "vii vil iit bred in keys yuu kuk",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' pişirirsen diye anlamı verir ve cümle mantığını bozar; doğrusu 'unless' (pişirmezsen) olmalıdır."
        },
        {
          en: "We eat bread unless you cooked.",
          pron: "vii iit bred anLES yuu kukt",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecekteki bir planda ana cümle 'We will eat' ile, 'unless' kısmı ise Geniş Zaman ('cook') ile kurulur."
        },
        {
          en: "We will eat bread unless you cook.",
          pron: "vii vil iit bred anLES yuu kuk",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        }
      ],
      expTR: "'Unless + olumlu fiil' ('unless you cook'), 'if you don't cook' (pişirmezsen) anlamını verir ve tekrar olumsuzluk eki almaz.",
      expEN: "'Unless + affirmative verb' ('unless you cook') means 'if you don't cook' and never takes a negative verb.",
      expUA: "'Unless + стверджувальне дієслово' ('unless you cook') означає «якщо ти не приготуєш» і не вживається із запереченням."
    },
    {
      level: "A1",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Önceden Tedbir (Emir Kipi + in case + V1)",
      tr: "İhtiyacımız olur diye kalem al.",
      ua: "Купи́ ру́чки на ви́падок, якщо́ вони́ нам знадобля́ться.",
      uaPron: "kuPI RUÇkı na VIpadok, yakŞÇO voNI nam znadobLYATsya",
      correctIndex: 1,
      options: [
        {
          en: "Buy pens in case we will need them.",
          pron: "bay penz in keys vii vil niid dem",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('need') gereklidir."
        },
        {
          en: "Buy pens in case we need them.",
          pron: "bay penz in keys vii niid dem",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "Buy pens unless we need them.",
          pron: "bay penz anLES vii niid dem",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' ihtiyacımız olmazsa al anlamı verir; tedbir ('olur diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Buy pens in case we needed them.",
          pron: "bay penz in keys vii Nİİdıd dem",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan önlemlerde 'in case' sonrasında geçmiş zaman ('needed') kullanılmaz."
        },
        {
          en: "Buy pens in case we needs them.",
          pron: "bay penz in keys vii niidz dem",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'we' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı getirilmez; doğrusu 'need' şeklindedir."
        }
      ],
      expTR: "Gelecekteki bir ihtiyaca karşı önceden tedbir alırken 'in case + Geniş Zaman' ('in case we need them') kalıbı kullanılır.",
      expEN: "Use 'in case + Present Simple' ('in case we need them') when buying something in advance for a possible need.",
      expUA: "Вживайте 'in case + Present Simple' ('in case we need them'), коли купуєте щось заздалегідь на випадок потреби."
    },
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Wh- Sorusu (What will you cook if...)",
      tr: "Gelirse ne pişireceksin?",
      ua: "Що ти приготу́єш, якщо́ вона́ при́йде?",
      uaPron: "şço tı prıhoTUyeş, yakŞÇO voNA PRIYde",
      correctIndex: 3,
      options: [
        {
          en: "What will you cook if she will come?",
          pron: "vat vil yuu kuk if şii vil kam",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' getirilmez; 'if she comes' olmalıdır."
        },
        {
          en: "What will you cook if she come?",
          pron: "vat vil yuu kuk if şii kam",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'she' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('comes') eklenmelidir."
        },
        {
          en: "What you will cook if she comes?",
          pron: "vat yuu vil kuk if şii kamz",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'will' yardımcı fiili özneden ('you') önce gelmelidir ('What will you cook')."
        },
        {
          en: "What will you cook if she comes?",
          pron: "vat vil yuu kuk if şii kamz",
          tag: "First Conditional (Wh- Soru)",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "What will you cook unless she doesn't come?",
          pron: "vat vil yuu kuk anLES şii DAzınt kam",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra olumsuz fiil ('doesn't come') kullanılmaz."
        }
      ],
      expTR: "Gelecekteki bir koşula bağlı plan sorulurken 'What will + özne + V1 + if + Geniş Zaman?' kalıbı kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Ask about future conditional plans using 'What will + subject + base verb + if + Present Simple?', adding '-s' for singular subjects.",
      expUA: "Для запитань про майбутні плани вживайте 'What will + підмет + V1 + if + Present Simple?', додаючи '-s' в однині."
    },
// ========================================================================
    // A1 SEVİYESİ EK SORULAR — PAKET 7 (SORULAR: 31 - 35 / HEDEF: 50)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "Zero Conditional - Kafe ve Arkadaşlık (If + V1, V1)",
      tr: "Arkadaşım kahve isterse ben öderim.",
      ua: "Якщо́ мій друг хо́че ка́ви, я плачу́.",
      uaPron: "yakŞÇO miy druh HOçe KAvı, ya plaÇU",
      correctIndex: 3,
      options: [
        {
          en: "If my friend will want coffee, I pay.",
          pron: "if may frend vil vont KOfi, ay pey",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If my friend wants') kullanılmalıdır."
        },
        {
          en: "If my friend want coffee, I pay.",
          pron: "if may frend vont KOfi, ay pey",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'my friend' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('wants') eklenmelidir."
        },
        {
          en: "If my friend wanted coffee, I pay.",
          pron: "if may frend VONtıd KOfi, ay pey",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Her zaman geçerli bir alışkanlık (Zero Conditional) anlatılırken geçmiş zaman ('wanted') kullanılmaz."
        },
        {
          en: "If my friend wants coffee, I pay.",
          pron: "if may frend vonts KOfi, ay pey",
          tag: "Zero Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "Unless my friend wants coffee, I pay.",
          pron: "anLES may frend vonts KOfi, ay pey",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' istemezse anlamı verir ve cümlenin anlamını tamamen tersine çevirir."
        }
      ],
      expTR: "Her zaman geçerli alışkanlıkları anlatırken her iki tarafta da Geniş Zaman ('wants ... pay') kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Use Present Simple in both clauses ('wants ... pay') for regular habits, adding '-s' for singular subjects.",
      expUA: "Для регулярних звичок вживайте Present Simple в обох частинах ('wants ... pay'), додаючи '-s' в однині."
    },
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Gelecek Plan ve Koşul (If + V1, will + V1)",
      tr: "Kız kardeşim ararsa gideceğiz.",
      ua: "Якщо́ моя́ сестра́ подзво́нить, ми пі́демо.",
      uaPron: "yakŞÇO moYA sestRA podZVOnıt, mı Pİdemo",
      correctIndex: 0,
      options: [
        {
          en: "If my sister calls, we will go.",
          pron: "if may SİStır koolz, vii vil gou",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "If my sister will call, we will go.",
          pron: "if may SİStır vil kool, vii vil gou",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' cümleciğinin içine 'will' konmaz; koşul kısmında Geniş Zaman ('If my sister calls') kullanılır."
        },
        {
          en: "If my sister call, we will go.",
          pron: "if may SİStır kool, vii vil gou",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'my sister' tekil özne ('she') olduğu için Geniş Zamanda fiile '-s' takısı ('calls') getirilmelidir."
        },
        {
          en: "If my sister called, we will go.",
          pron: "if may SİStır koold, vii vil gou",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Ana cümlede 'will go' varken 'If' kısmında geçmiş zaman ('called') kullanılmaz."
        },
        {
          en: "In case my sister calls, we go.",
          pron: "in keys may SİStır koolz, vii gou",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "Burada tedbir ('in case') değil doğrudan bir şarta bağlı gelecek planı ('If') vardır."
        }
      ],
      expTR: "Gelecekteki gerçek bir koşul-sonuç planında 'If + Geniş Zaman, will + V1' (First Conditional) kalıbı kullanılır.",
      expEN: "Use First Conditional ('If + Present Simple, will + base verb') for a real future plan.",
      expUA: "Для реального плану на майбутнє вживайте First Conditional ('If + Present Simple, will + V1')."
    },
    {
      level: "A1",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Olumsuz Şart (will not + V1 + unless + V1)",
      tr: "Biz aramazsak gelmeyecekler.",
      ua: "Вони́ не при́йдуть, якщо́ ми не подзво́нимо.",
      uaPron: "voNI ne PRIYdut, yakŞÇO mı ne podZVOnımo",
      correctIndex: 2,
      options: [
        {
          en: "They will not come unless we don't call.",
          pron: "dey vil nat kam anLES vii dount kool",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (aramazsak) anlamındadır; aynı cümlecikte tekrar 'don't' kullanılmaz."
        },
        {
          en: "They will not come unless we will call.",
          pron: "dey vil nat kam anLES vii vil kool",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('call') kullanılmalıdır."
        },
        {
          en: "They will not come unless we call.",
          pron: "dey vil nat kam anLES vii kool",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "They will not come in case we call.",
          pron: "dey vil nat kam in keys vii kool",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' ararsak diye anlamı verir ve cümlenin anlamını bozar; doğrusu 'unless' (aramazsak) olmalıdır."
        },
        {
          en: "They do not come unless we called.",
          pron: "dey duu nat kam anLES vii koold",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecekteki bir kararda ana cümle 'will not come' ile, 'unless' kısmı ise Geniş Zaman ('call') ile kurulur."
        }
      ],
      expTR: "'Unless + olumlu fiil' ('unless we call'), 'if we don't call' (aramazsak) anlamını verir ve tekrar olumsuzluk eki almaz.",
      expEN: "'Unless + affirmative verb' ('unless we call') means 'if we don't call' and never takes a negative verb.",
      expUA: "'Unless + стверджувальне дієслово' ('unless we call') означає «якщо ми не подзвонимо» і не вживається із запереченням."
    },
    {
      level: "A1",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Önceden Tedbir (Emir Kipi + in case + V1)",
      tr: "Yemek isterler diye elma al.",
      ua: "Купи́ я́блука на ви́падок, якщо́ вони́ захо́чуть ї́сти.",
      uaPron: "kuPI YAbluka na VIpadok, yakŞÇO voNI zaHOçut YİStı",
      correctIndex: 4,
      options: [
        {
          en: "Buy apples in case they will want food.",
          pron: "bay Epılz in keys dey vil vont fuud",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('want') gereklidir."
        },
        {
          en: "Buy apples unless they want food.",
          pron: "bay Epılz anLES dey vont fuud",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' yemek istemezlerse al anlamı verir; tedbir ('isterler diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Buy apples in case they wanted food.",
          pron: "bay Epılz in keys dey VONtıd fuud",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan önlemlerde 'in case' sonrasında geçmiş zaman ('wanted') kullanılmaz."
        },
        {
          en: "Buy apples in case they wants food.",
          pron: "bay Epılz in keys dey vonts fuud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'they' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı getirilmez; doğrusu 'want' şeklindedir."
        },
        {
          en: "Buy apples in case they want food.",
          pron: "bay Epılz in keys dey vont fuud",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        }
      ],
      expTR: "Misafirlerin acıkması ihtimaline karşı önceden tedbir alırken 'in case + Geniş Zaman' ('in case they want food') kalıbı kullanılır.",
      expEN: "Use 'in case + Present Simple' ('in case they want food') when buying snacks in advance just in case.",
      expUA: "Вживайте 'in case + Present Simple' ('in case they want food'), коли купуєте щось заздалегідь на випадок голоду."
    },
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Wh- Yer Sorusu (Where will they eat if...)",
      tr: "Gelirlerse nerede yemek yiyecekler?",
      ua: "Де вони́ бу́дуть ї́сти, якщо́ при́йдуть?",
      uaPron: "de voNI BUdut YİStı, yakŞÇO PRIYdut",
      correctIndex: 1,
      options: [
        {
          en: "Where will they eat if they will come?",
          pron: "veer vil dey iit if dey vil kam",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' getirilmez; 'if they come' olmalıdır."
        },
        {
          en: "Where will they eat if they come?",
          pron: "veer vil dey iit if dey kam",
          tag: "First Conditional (Wh- Soru)",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "Where they will eat if they come?",
          pron: "veer dey vil iit if dey kam",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'will' yardımcı fiili özneden ('they') önce gelmelidir ('Where will they eat')."
        },
        {
          en: "Where will they eat if they came?",
          pron: "veer vil dey iit if dey keym",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Soru kısmı 'will eat' iken 'if' tarafında geçmiş zaman ('came') kullanılmaz."
        },
        {
          en: "Where will they eat unless they don't come?",
          pron: "veer vil dey iit anLES dey dount kam",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra olumsuz fiil ('don't come') kullanılmaz."
        }
      ],
      expTR: "Gelecekteki bir koşula bağlı yer sorulurken 'Where will + özne + V1 + if + Geniş Zaman?' kalıbı kullanılır.",
      expEN: "Ask about a future conditional location using 'Where will + subject + base verb + if + Present Simple?'.",
      expUA: "Для запитань про місце в майбутньому за певної умови вживайте 'Where will + підмет + V1 + if + Present Simple?'."
    },
// ========================================================================
    // A1 SEVİYESİ EK SORULAR — PAKET 8 (SORULAR: 36 - 40 / HEDEF: 50)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "Zero Conditional - Sınıf Düzeni (If + V1, V1)",
      tr: "Öğretmen yazı yazarsa öğrenciler okur.",
      ua: "Якщо́ вчи́тель пи́ше, у́чні чита́ють.",
      uaPron: "yakŞÇO VÇItel PIşe, UÇni çıTAyut",
      correctIndex: 4,
      options: [
        {
          en: "If the teacher will write, the students read.",
          pron: "if dı Tİİçır vil rayt, dı STYUUdınts riid",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If the teacher writes') kullanılmalıdır."
        },
        {
          en: "If the teacher write, the students read.",
          pron: "if dı Tİİçır rayt, dı STYUUdınts riid",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the teacher' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('writes') eklenmelidir."
        },
        {
          en: "If the teacher wrote, the students read.",
          pron: "if dı Tİİçır rout, dı STYUUdınts riid",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Her zaman geçerli genel bir kural (Zero Conditional) anlatılırken geçmiş zaman ('wrote') kullanılmaz."
        },
        {
          en: "Unless the teacher writes, the students read.",
          pron: "anLES dı Tİİçır rayts, dı STYUUdınts riid",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' yazmazsa anlamı verir ve cümlenin anlamını tamamen tersine çevirir."
        },
        {
          en: "If the teacher writes, the students read.",
          pron: "if dı Tİİçır rayts, dı STYUUdınts riid",
          tag: "Zero Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        }
      ],
      expTR: "Her zaman geçerli sınıf kurallarını anlatırken her iki tarafta da Geniş Zaman ('writes ... read') kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Use Present Simple in both clauses ('writes ... read') for regular classroom rules, adding '-s' for singular subjects.",
      expUA: "Для постійних правил у класі вживайте Present Simple в обох частинах ('writes ... read'), додаючи '-s' в однині."
    },
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Ev İşleri Planı (If + V1, will + V1)",
      tr: "Erkek kardeşim yardım ederse temizlik yapacağız.",
      ua: "Якщо́ мій брат допомо́же, ми прибере́мо.",
      uaPron: "yakŞÇO miy brat dopoMOje, mı prıbeREmo",
      correctIndex: 1,
      options: [
        {
          en: "If my brother will help, we will clean.",
          pron: "if may BRAdır vil help, vii vil kliin",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' cümleciğinin içine 'will' konmaz; koşul kısmında Geniş Zaman ('If my brother helps') kullanılır."
        },
        {
          en: "If my brother helps, we will clean.",
          pron: "if may BRAdır helps, vii vil kliin",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "If my brother help, we will clean.",
          pron: "if may BRAdır help, vii vil kliin",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'my brother' tekil özne ('he') olduğu için Geniş Zamanda fiile '-s' takısı ('helps') getirilmelidir."
        },
        {
          en: "If my brother helped, we will clean.",
          pron: "if may BRAdır helpt, vii vil kliin",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Ana cümlede 'will clean' varken 'If' kısmında geçmiş zaman ('helped') kullanılmaz."
        },
        {
          en: "In case my brother helps, we clean.",
          pron: "in keys may BRAdır helps, vii kliin",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "Burada tedbir ('in case') değil doğrudan bir şarta bağlı gelecek planı ('If') vardır."
        }
      ],
      expTR: "Gelecekteki gerçek bir koşul-sonuç planında 'If + Geniş Zaman, will + V1' (First Conditional) kalıbı kullanılır.",
      expEN: "Use First Conditional ('If + Present Simple, will + base verb') for a real future plan.",
      expUA: "Для реального плану на майбутнє вживайте First Conditional ('If + Present Simple, will + V1')."
    },
    {
      level: "A1",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Ev ve Ders Kuralı (will not + V1 + unless + V1)",
      tr: "Ders çalışmazsan oyun oynamayacaksın.",
      ua: "Ти не бу́деш гра́ти, якщо́ не бу́деш вчи́тися.",
      uaPron: "tı ne BUdeş HRAtı, yakŞÇO ne BUdeş VÇItısya",
      correctIndex: 3,
      options: [
        {
          en: "You will not play unless you don't study.",
          pron: "yuu vil nat pley anLES yuu dount STAdi",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (ders çalışmazsan) anlamındadır; aynı cümlecikte tekrar 'don't' kullanılmaz."
        },
        {
          en: "You will not play unless you will study.",
          pron: "yuu vil nat pley anLES yuu vil STAdi",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('study') kullanılmalıdır."
        },
        {
          en: "You will not play in case you study.",
          pron: "yuu vil nat pley in keys yuu STAdi",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' ders çalışırsan diye anlamı verir ve cümle mantığını bozar; doğrusu 'unless' (çalışmazsan) olmalıdır."
        },
        {
          en: "You will not play unless you study.",
          pron: "yuu vil nat pley anLES yuu STAdi",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "You do not play unless you studied.",
          pron: "yuu duu nat pley anLES yuu STAdiid",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecekteki bir uyarıda ana cümle 'will not play' ile, 'unless' kısmı ise Geniş Zaman ('study') ile kurulur."
        }
      ],
      expTR: "'Unless + olumlu fiil' ('unless you study'), 'if you don't study' (ders çalışmazsan) anlamını verir ve tekrar olumsuzluk eki almaz.",
      expEN: "'Unless + affirmative verb' ('unless you study') means 'if you don't study' and never takes a negative verb.",
      expUA: "'Unless + стверджувальне дієслово' ('unless you study') означає «якщо ти не будеш вчитися» і не вживається із запереченням."
    },
    {
      level: "A1",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Önceden Tedbir (Emir Kipi + in case + V1)",
      tr: "Uyur diye pencereyi kapat.",
      ua: "Зачини́ вікно́ на ви́падок, якщо́ вона́ засне́.",
      uaPron: "zaçıNI vikNO na VIpadok, yakŞÇO voNA zasNE",
      correctIndex: 0,
      options: [
        {
          en: "Close the window in case she sleeps.",
          pron: "klouz dı VİNdou in keys şii sliips",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "Close the window in case she will sleep.",
          pron: "klouz dı VİNdou in keys şii vil sliip",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('sleeps') gereklidir."
        },
        {
          en: "Close the window in case she sleep.",
          pron: "klouz dı VİNdou in keys şii sliip",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'she' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('sleeps') eklenmelidir."
        },
        {
          en: "Close the window unless she sleeps.",
          pron: "klouz dı VİNdou anLES şii sliips",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' uyumazsa kapat anlamı verir; tedbir ('uyur diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Close the window in case she slept.",
          pron: "klouz dı VİNdou in keys şii slept",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan önlemlerde 'in case' sonrasında geçmiş zaman ('slept') kullanılmaz."
        }
      ],
      expTR: "Birinin uyuma ihtimaline karşı önceden tedbir alırken 'in case + Geniş Zaman' ('in case she sleeps') kalıbı kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Use 'in case + Present Simple' ('in case she sleeps') when taking a precaution in advance, adding '-s' for singular subjects.",
      expUA: "Вживайте 'in case + Present Simple' ('in case she sleeps') для завчасного запобіжного заходу, додаючи '-s' в однині."
    },
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Wh- Sorusu (What will you buy if...)",
      tr: "Çalışırsan ne satın alacaksın?",
      ua: "Що ти ку́пиш, якщо́ бу́деш працюва́ти?",
      uaPron: "şço tı KUpış, yakŞÇO BUdeş pratsyuVAtı",
      correctIndex: 2,
      options: [
        {
          en: "What will you buy if you will work?",
          pron: "vat vil yuu bay if yuu vil vörk",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' getirilmez; 'if you work' olmalıdır."
        },
        {
          en: "What you will buy if you work?",
          pron: "vat yuu vil bay if yuu vörk",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'will' yardımcı fiili özneden ('you') önce gelmelidir ('What will you buy')."
        },
        {
          en: "What will you buy if you work?",
          pron: "vat vil yuu bay if yuu vörk",
          tag: "First Conditional (Wh- Soru)",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "What will you buy if you worked?",
          pron: "vat vil yuu bay if yuu vörkt",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Soru kısmı 'will buy' iken 'if' tarafında geçmiş zaman ('worked') kullanılmaz."
        },
        {
          en: "What will you buy unless you don't work?",
          pron: "vat vil yuu bay anLES yuu dount vörk",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra olumsuz fiil ('don't work') kullanılmaz."
        }
      ],
      expTR: "Gelecekteki bir koşula bağlı plan sorulurken 'What will + özne + V1 + if + Geniş Zaman?' kalıbı kullanılır.",
      expEN: "Ask about future conditional plans using 'What will + subject + base verb + if + Present Simple?'.",
      expUA: "Для запитань про майбутні плани вживайте 'What will + підмет + V1 + if + Present Simple?'."
    },
// ========================================================================
    // A1 SEVİYESİ EK SORULAR — PAKET 9 (SORULAR: 41 - 45 / HEDEF: 50)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "Zero Conditional - Ev Alışkanlığı (If + V1, V1)",
      tr: "Eve gelirse çay içer.",
      ua: "Якщо́ вона́ прихо́дить додо́му, вона́ п'є чай.",
      uaPron: "yakŞÇO voNA prıHOdıt doDOmu, voNA pye çay",
      correctIndex: 0,
      options: [
        {
          en: "If she comes home, she drinks tea.",
          pron: "if şii kamz houm, şii drinks tii",
          tag: "Zero Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "If she will come home, she drinks tea.",
          pron: "if şii vil kam houm, şii drinks tii",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If she comes') kullanılmalıdır."
        },
        {
          en: "If she come home, she drinks tea.",
          pron: "if şii kam houm, şii drinks tii",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'she' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('comes') eklenmelidir."
        },
        {
          en: "If she came home, she drinks tea.",
          pron: "if şii keym houm, şii drinks tii",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Her zaman geçerli genel bir alışkanlık (Zero Conditional) anlatılırken geçmiş zaman ('came') kullanılmaz."
        },
        {
          en: "Unless she comes home, she drinks tea.",
          pron: "anLES şii kamz houm, şii drinks tii",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' eve gelmezse anlamı verir ve cümlenin mantığını tamamen tersine çevirir."
        }
      ],
      expTR: "Tekil öznelerle ('she') her zaman geçerli alışkanlıkları anlatırken her iki tarafta da Geniş Zaman ('comes ... drinks') kullanılır.",
      expEN: "Use Present Simple in both clauses ('comes ... drinks') for regular habits with singular subjects.",
      expUA: "Для регулярних звичок в однині вживайте Present Simple в обох частинах ('comes ... drinks')."
    },
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Mutfak Planı (If + V1, will + V1)",
      tr: "Elmaları yıkarsan yemek yiyeceğiz.",
      ua: "Якщо́ ти поми́єш я́блука, ми бу́демо ї́сти.",
      uaPron: "yakŞÇO tı poMIyeş YAbluka, mı BUdemo YİStı",
      correctIndex: 3,
      options: [
        {
          en: "If you will wash apples, we will eat.",
          pron: "if yuu vil voş Epılz, vii vil iit",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' cümleciğinin içine 'will' konmaz; koşul kısmında Geniş Zaman ('If you wash') kullanılır."
        },
        {
          en: "If you washed apples, we will eat.",
          pron: "if yuu voşt Epılz, vii vil iit",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Ana cümlede 'will eat' varken 'If' kısmında geçmiş zaman ('washed') kullanılmaz."
        },
        {
          en: "In case you wash apples, we eat.",
          pron: "in keys yuu voş Epılz, vii iit",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "Burada tedbir ('in case') değil doğrudan bir şarta bağlı gelecek planı ('If') vardır."
        },
        {
          en: "If you wash apples, we will eat.",
          pron: "if yuu voş Epılz, vii vil iit",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "If you washes apples, we will eat.",
          pron: "if yuu VOşız Epılz, vii vil iit",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'you' öznesiyle Geniş Zamanda fiile '-es' takısı getirilmez; doğrusu 'wash' şeklindedir."
        }
      ],
      expTR: "Gelecekteki gerçek bir koşul-sonuç planında 'If + Geniş Zaman, will + V1' (First Conditional) kalıbı kullanılır.",
      expEN: "Use First Conditional ('If + Present Simple, will + base verb') for a real future plan.",
      expUA: "Для реального плану на майбутнє вживайте First Conditional ('If + Present Simple, will + V1')."
    },
    {
      level: "A1",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Olumsuz Şart (will not + V1 + unless + V1)",
      tr: "Bakmazlarsa görmeyecekler.",
      ua: "Вони́ не поба́чать, якщо́ не поди́вляться.",
      uaPron: "voNI ne poBAçat, yakŞÇO ne poDIVlyatsya",
      correctIndex: 1,
      options: [
        {
          en: "They will not see unless they don't look.",
          pron: "dey vil nat sii anLES dey dount luk",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (bakmazlarsa) anlamındadır; aynı cümlecikte tekrar 'don't' kullanılmaz."
        },
        {
          en: "They will not see unless they look.",
          pron: "dey vil nat sii anLES dey luk",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "They will not see unless they will look.",
          pron: "dey vil nat sii anLES dey vil luk",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('look') kullanılmalıdır."
        },
        {
          en: "They will not see in case they look.",
          pron: "dey vil nat sii in keys dey luk",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bakarlarsa diye anlamı verir ve cümlenin anlamını bozar; doğrusu 'unless' (bakmazlarsa) olmalıdır."
        },
        {
          en: "They do not see unless they looked.",
          pron: "dey duu nat sii anLES dey lukt",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecekteki bir durumda ana cümle 'will not see' ile, 'unless' kısmı ise Geniş Zaman ('look') ile kurulur."
        }
      ],
      expTR: "'Unless + olumlu fiil' ('unless they look'), 'if they don't look' (bakmazlarsa) anlamını verir ve tekrar olumsuzluk eki almaz.",
      expEN: "'Unless + affirmative verb' ('unless they look') means 'if they don't look' and never takes a negative verb.",
      expUA: "'Unless + стверджувальне дієслово' ('unless they look') означає «якщо вони не подивляться» і не вживається із запереченням."
    },
    {
      level: "A1",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Önceden Tedbir (Emir Kipi + in case + V1)",
      tr: "Arkadaşım gelir diye çay al.",
      ua: "Купи́ чай на ви́падок, якщо́ при́йде мій друг.",
      uaPron: "kuPI çay na VIpadok, yakŞÇO PRIYde miy druh",
      correctIndex: 4,
      options: [
        {
          en: "Buy tea in case my friend will come.",
          pron: "bay tii in keys may frend vil kam",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('comes') gereklidir."
        },
        {
          en: "Buy tea in case my friend come.",
          pron: "bay tii in keys may frend kam",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'my friend' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('comes') eklenmelidir."
        },
        {
          en: "Buy tea unless my friend comes.",
          pron: "bay tii anLES may frend kamz",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' gelmezse al anlamı verir; tedbir ('gelir diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Buy tea in case my friend came.",
          pron: "bay tii in keys may frend keym",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan önlemlerde 'in case' sonrasında geçmiş zaman ('came') kullanılmaz."
        },
        {
          en: "Buy tea in case my friend comes.",
          pron: "bay tii in keys may frend kamz",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        }
      ],
      expTR: "Misafir gelme ihtimaline karşı önceden hazırlık yaparken 'in case + Geniş Zaman' ('in case my friend comes') kalıbı kullanılır.",
      expEN: "Use 'in case + Present Simple' ('in case my friend comes') when preparing in advance for a visitor.",
      expUA: "Вживайте 'in case + Present Simple' ('in case my friend comes'), коли готуєтеся заздалегідь до візиту друга."
    },
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Wh- Yer Sorusu (Where will they live if...)",
      tr: "Çalışırlarsa nerede yaşayacaklar?",
      ua: "Де вони́ бу́дуть жи́ти, якщо́ працюва́тимуть?",
      uaPron: "de voNI BUdut JItı, yakŞÇO pratsyuVAtımut",
      correctIndex: 2,
      options: [
        {
          en: "Where will they live if they will work?",
          pron: "veer vil dey liv if dey vil vörk",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' getirilmez; 'if they work' olmalıdır."
        },
        {
          en: "Where they will live if they work?",
          pron: "veer dey vil liv if dey vörk",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'will' yardımcı fiili özneden ('they') önce gelmelidir ('Where will they live')."
        },
        {
          en: "Where will they live if they work?",
          pron: "veer vil dey liv if dey vörk",
          tag: "First Conditional (Wh- Soru)",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "Where will they live if they worked?",
          pron: "veer vil dey liv if dey vörkt",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Soru kısmı 'will live' iken 'if' tarafında geçmiş zaman ('worked') kullanılmaz."
        },
        {
          en: "Where will they live unless they don't work?",
          pron: "veer vil dey liv anLES dey dount vörk",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra olumsuz fiil ('don't work') kullanılmaz."
        }
      ],
      expTR: "Gelecekteki bir koşula bağlı yer sorulurken 'Where will + özne + V1 + if + Geniş Zaman?' kalıbı kullanılır.",
      expEN: "Ask about a future conditional location using 'Where will + subject + base verb + if + Present Simple?'.",
      expUA: "Для запитань про місце в майбутньому за певної умови вживайте 'Where will + підмет + V1 + if + Present Simple?'."
    },
// ========================================================================
    // A1 SEVİYESİ EK SORULAR — PAKET 10 (SORULAR: 46 - 50 / A1 TAMAMLANDI!)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "Zero Conditional - Ev Düzeni (If + V1, V1)",
      tr: "Annem yemek pişirirse öğle yemeği yeriz.",
      ua: "Якщо́ моя́ ма́ма готу́є, ми обі́даємо.",
      uaPron: "yakŞÇO moYA MAma hoTUye, mı oBİdayemo",
      correctIndex: 3,
      options: [
        {
          en: "If my mother will cook, we eat lunch.",
          pron: "if may MAdır vil kuk, vii iit lanç",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If my mother cooks') kullanılmalıdır."
        },
        {
          en: "If my mother cook, we eat lunch.",
          pron: "if may MAdır kuk, vii iit lanç",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'my mother' tekil özne ('she') olduğu için Geniş Zamanda fiile '-s' takısı ('cooks') eklenmelidir."
        },
        {
          en: "If my mother cooked, we eat lunch.",
          pron: "if may MAdır kukt, vii iit lanç",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Her zaman geçerli genel bir düzen (Zero Conditional) anlatılırken geçmiş zaman ('cooked') kullanılmaz."
        },
        {
          en: "If my mother cooks, we eat lunch.",
          pron: "if may MAdır kuks, vii iit lanç",
          tag: "Zero Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "Unless my mother cooks, we eat lunch.",
          pron: "anLES may MAdır kuks, vii iit lanç",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' yemek pişirmezse anlamı verir ve cümlenin mantığını tamamen tersine çevirir."
        }
      ],
      expTR: "Tekil öznelerle ('my mother') her zaman geçerli ev düzenini anlatırken her iki tarafta da Geniş Zaman ('cooks ... eat') kullanılır.",
      expEN: "Use Present Simple in both clauses ('cooks ... eat') for regular routines with singular subjects.",
      expUA: "Для регулярного розпорядку в однині вживайте Present Simple в обох частинах ('cooks ... eat')."
    },
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Alışveriş Planı (If + V1, will + V1)",
      tr: "Ödeme yaparsa yiyecek satın alacağız.",
      ua: "Якщо́ він запла́тить, ми ку́пимо ї́жу.",
      uaPron: "yakŞÇO vin zapLAtıt, mı KUpımo Yİju",
      correctIndex: 1,
      options: [
        {
          en: "If he will pay, we will buy food.",
          pron: "if hii vil pey, vii vil bay fuud",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' cümleciğinin içine 'will' konmaz; koşul kısmında Geniş Zaman ('If he pays') kullanılır."
        },
        {
          en: "If he pays, we will buy food.",
          pron: "if hii peyz, vii vil bay fuud",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "If he pay, we will buy food.",
          pron: "if hii pey, vii vil bay fuud",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'he' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('pays') getirilmelidir."
        },
        {
          en: "If he paid, we will buy food.",
          pron: "if hii peyd, vii vil bay fuud",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Ana cümlede 'will buy' varken 'If' kısmında geçmiş zaman ('paid') kullanılmaz."
        },
        {
          en: "In case he pays, we buy food.",
          pron: "in keys hii peyz, vii bay fuud",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "Burada tedbir ('in case') değil doğrudan şarta bağlı gelecek planı ('If') vardır."
        }
      ],
      expTR: "Gelecekteki gerçek bir koşul-sonuç planında 'If + Geniş Zaman, will + V1' (First Conditional) kalıbı kullanılır.",
      expEN: "Use First Conditional ('If + Present Simple, will + base verb') for a real future plan.",
      expUA: "Для реального плану на майбутнє вживайте First Conditional ('If + Present Simple, will + V1')."
    },
    {
      level: "A1",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Ulaşım ve Bekleme (will + V1 + unless + V1)",
      tr: "Otobüs gelmezse bekleyeceğiz.",
      ua: "Ми бу́демо чека́ти, якщо́ не при́йде авто́бус.",
      uaPron: "mı BUdemo çeKAtı, yakŞÇO ne PRIYde avTObus",
      correctIndex: 4,
      options: [
        {
          en: "We will wait unless the bus doesn't come.",
          pron: "vii vil veyt anLES dı bas DAzınt kam",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (gelmezse) anlamındadır; aynı cümlecikte tekrar 'doesn't' kullanılmaz."
        },
        {
          en: "We will wait unless the bus will come.",
          pron: "vii vil veyt anLES dı bas vil kam",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('comes') kullanılmalıdır."
        },
        {
          en: "We will wait unless the bus come.",
          pron: "vii vil veyt anLES dı bas kam",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the bus' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('comes') eklenmelidir."
        },
        {
          en: "We will wait in case the bus comes.",
          pron: "vii vil veyt in keys dı bas kamz",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' gelirse diye anlamı verir ve cümle mantığını bozar; doğrusu 'unless' (gelmezse) olmalıdır."
        },
        {
          en: "We will wait unless the bus comes.",
          pron: "vii vil veyt anLES dı bas kamz",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        }
      ],
      expTR: "'Unless + tekil özne + fiil(-s)' ('unless the bus comes'), olumsuz bir şartı olumlu fiil yapısıyla ifade eder.",
      expEN: "'Unless + singular subject + verb(-s)' ('unless the bus comes') expresses a negative condition with an affirmative verb.",
      expUA: "'Unless + однина + дієслово(-s)' ('unless the bus comes') передає заперечну умову за допомогою стверджувальної форми."
    },
    {
      level: "A1",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Mutfak Tedbiri (Emir Kipi + in case + V1)",
      tr: "Yemek yerler diye elmaları yıka.",
      ua: "Поми́й я́блука на ви́падок, якщо́ вони́ ї́стимуть.",
      uaPron: "poMIY YAbluka na VIpadok, yakŞÇO voNI YİStımut",
      correctIndex: 0,
      options: [
        {
          en: "Wash the apples in case they eat.",
          pron: "voş di Epılz in keys dey iit",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "Wash the apples in case they will eat.",
          pron: "voş di Epılz in keys dey vil iit",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('eat') gereklidir."
        },
        {
          en: "Wash the apples unless they eat.",
          pron: "voş di Epılz anLES dey iit",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' yemezlerse yıka anlamı verir; tedbir ('yerler diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Wash the apples in case they ate.",
          pron: "voş di Epılz in keys dey eyt",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan önlemlerde 'in case' sonrasında geçmiş zaman ('ate') kullanılmaz."
        },
        {
          en: "Wash the apples in case they eats.",
          pron: "voş di Epılz in keys dey iits",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'they' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı getirilmez; doğrusu 'eat' şeklindedir."
        }
      ],
      expTR: "Misafirlerin yemek yeme ihtimaline karşı önceden hazırlık yaparken 'in case + Geniş Zaman' ('in case they eat') kalıbı kullanılır.",
      expEN: "Use 'in case + Present Simple' ('in case they eat') when preparing food in advance just in case.",
      expUA: "Вживайте 'in case + Present Simple' ('in case they eat'), коли готуєте їжу заздалегідь на випадок потреби."
    },
    {
      level: "A1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Wh- Yer Sorusu (Where will you go if...)",
      tr: "Yürürsen nereye gideceksin?",
      ua: "Куди́ ти пі́деш, якщо́ пі́деш пі́шки?",
      uaPron: "kuDI tı Pİdeş, yakŞÇO Pİdeş PİŞkı",
      correctIndex: 2,
      options: [
        {
          en: "Where will you go if you will walk?",
          pron: "veer vil yuu gou if yuu vil vook",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' getirilmez; 'if you walk' olmalıdır."
        },
        {
          en: "Where you will go if you walk?",
          pron: "veer yuu vil gou if yuu vook",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'will' yardımcı fiili özneden ('you') önce gelmelidir ('Where will you go')."
        },
        {
          en: "Where will you go if you walk?",
          pron: "veer vil yuu gou if yuu vook",
          tag: "First Conditional (Wh- Soru)",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "Where will you go if you walked?",
          pron: "veer vil yuu gou if yuu vookt",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Soru kısmı 'will go' iken 'if' tarafında geçmiş zaman ('walked') kullanılmaz."
        },
        {
          en: "Where will you go unless you don't walk?",
          pron: "veer vil yuu gou anLES yuu dount vook",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra olumsuz fiil ('don't walk') kullanılmaz."
        }
      ],
      expTR: "Gelecekteki bir koşula bağlı yer sorulurken 'Where will + özne + V1 + if + Geniş Zaman?' kalıbı kullanılır.",
      expEN: "Ask about a future conditional destination using 'Where will + subject + base verb + if + Present Simple?'.",
      expUA: "Для запитань про напрямок у майбутньому за певної умови вживайте 'Where will + підмет + V1 + if + Present Simple?'."
    },
// ========================================================================
    // A2 SEVİYESİ EK SORULAR — PAKET 1 (SORULAR: 01 - 05 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Tren Garı ve Karşılama (If + V1, will + V1)",
      tr: "Kuzenim bugün tren garına varırsa onu karşılayacağız.",
      ua: "Якщо́ мій кузе́н прибу́де на вокза́л сього́дні, ми його́ зустрі́немо.",
      uaPron: "yakŞÇO miy kuZEN prıBUde na vokZAL syoHODni, mı yoHO zusTRİnemo",
      correctIndex: 2,
      options: [
        {
          en: "If my cousin will arrive at the train station today, we will meet him.",
          pron: "if may KAzın vil ıRAYV et dı treyn STEYşın tıDEY, vii vil miit him",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If my cousin arrives') kullanılmalıdır."
        },
        {
          en: "If my cousin arrive at the train station today, we will meet him.",
          pron: "if may KAzın ıRAYV et dı treyn STEYşın tıDEY, vii vil miit him",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'my cousin' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('arrives') eklenmelidir."
        },
        {
          en: "If my cousin arrives at the train station today, we will meet him.",
          pron: "if may KAzın ıRAYVZ et dı treyn STEYşın tıDEY, vii vil miit him",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "If my cousin arrived at the train station today, we will meet him.",
          pron: "if may KAzın ıRAYVD et dı treyn STEYşın tıDEY, vii vil miit him",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Ana cümlede 'will meet' varken 'If' kısmında geçmiş zaman ('arrived') kullanılmaz."
        },
        {
          en: "In case my cousin arrives at the train station today, we meet him.",
          pron: "in keys may KAzın ıRAYVZ et dı treyn STEYşın tıDEY, vii miit him",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "Burada tedbir ('in case') değil doğrudan şarta bağlı gelecek planı ('If') vardır."
        }
      ],
      expTR: "Gelecekteki gerçek bir buluşma planını anlatırken 'If + Geniş Zaman, will + V1' (First Conditional) kalıbı kullanılır.",
      expEN: "Use First Conditional ('If + Present Simple, will + base verb') for a real future plan.",
      expUA: "Для реального плану на майбутнє вживайте First Conditional ('If + Present Simple, will + V1')."
    },
    {
      level: "A2",
      sentenceType: "SECOND",
      category: "Second Conditional - Tavsiye Kalıbı (If I were you, I would...)",
      tr: "Senin yerinde olsaydım otobüs biletini bugün satın alırdım.",
      ua: "На твоє́му мі́сці я б купи́в квито́к на авто́бус сього́дні.",
      uaPron: "na tvoYEmu MİStsi ya b kuPIV kvıTOK na avTObus syoHODni",
      correctIndex: 0,
      options: [
        {
          en: "If I were you, I would buy the bus ticket today.",
          pron: "if ay vör yuu, ay vud bay dı bas Tİkıt tıDEY",
          tag: "Second Conditional (Tavsiye)",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "If I were you, I will buy the bus ticket today.",
          pron: "if ay vör yuu, ay vil bay dı bas Tİkıt tıDEY",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali tavsiye kalıbında ('If I were you') sonuç cümlesi 'will' ile değil 'would' ile kurulmalıdır."
        },
        {
          en: "If I would be you, I would buy the bus ticket today.",
          pron: "if ay vud bii yuu, ay vud bay dı bas Tİkıt tıDEY",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' cümleciğinin içine asla 'would' konmaz; doğru kalıp 'If I were you' şeklindedir."
        },
        {
          en: "If I am you, I would buy the bus ticket today.",
          pron: "if ay em yuu, ay vud bay dı bas Tİkıt tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumu ifade eden tavsiye cümlesinde Geniş Zaman ('am') değil 'were' kullanılır."
        },
        {
          en: "Unless I were you, I would buy the bus ticket today.",
          pron: "anLES ay vör yuu, ay vud bay dı bas Tİkıt tıDEY",
          tag: "Hatalı Bağlaç",
          tagClass: "kt-trap",
          whyNotTR: "Tavsiye kalıbı daima 'If I were you' ile başlar; 'Unless' kullanılmaz."
        }
      ],
      expTR: "Karşı tarafa tavsiye verirken Second Conditional yapısı olan 'If I were you, I would + V1' kalıbı kullanılır.",
      expEN: "Use the Second Conditional advice pattern 'If I were you, I would + base verb' to give suggestions.",
      expUA: "Для надання поради використовуйте конструкцію Second Conditional 'If I were you, I would + V1'."
    },
    {
      level: "A2",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Seyahat ve Pasaport (cannot + V1 + unless + V1)",
      tr: "Pasaportunu bulmazsan seyahat edemezsin.",
      ua: "Ти не мо́жеш подорожува́ти, якщо́ не зна́йдеш свій па́спорт.",
      uaPron: "tı ne MOjeş podorojuVAtı, yakŞÇO ne ZNAYdeş sviy PASport",
      correctIndex: 4,
      options: [
        {
          en: "You cannot travel unless you don't find your passport.",
          pron: "yuu KEnot TREvıl anLES yuu dount faynd yor PASpoort",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (bulmazsan) anlamındadır; aynı cümlecikte tekrar 'don't' kullanılmaz."
        },
        {
          en: "You cannot travel unless you will find your passport.",
          pron: "yuu KEnot TREvıl anLES yuu vil faynd yor PASpoort",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('find') kullanılmalıdır."
        },
        {
          en: "You cannot travel in case you find your passport.",
          pron: "yuu KEnot TREvıl in keys yuu faynd yor PASpoort",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bulursan diye anlamı verir ve cümle mantığını bozar; doğrusu 'unless' (bulmazsan) olmalıdır."
        },
        {
          en: "You cannot travel if you find your passport.",
          pron: "yuu KEnot TREvıl if yuu faynd yor PASpoort",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If you find' bulursan demektir; doğru anlam 'unless you find' (bulmazsan) olmalıdır."
        },
        {
          en: "You cannot travel unless you find your passport.",
          pron: "yuu KEnot TREvıl anLES yuu faynd yor PASpoort",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        }
      ],
      expTR: "'Unless + olumlu fiil' ('unless you find'), 'if you don't find' (bulmazsan) anlamını verir ve tekrar olumsuzluk almaz.",
      expEN: "'Unless + affirmative verb' ('unless you find') means 'if you don't find' and never takes a negative verb.",
      expUA: "'Unless + стверджувальне дієслово' ('unless you find') означає «якщо ти не знайдеш» і не вживається із запереченням."
    },
    {
      level: "A2",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Hava Durumu Tedbiri (Emir Kipi + in case + V1)",
      tr: "Yağmur yağar diye ceketini yanına al.",
      ua: "Візьми́ свою́ ку́ртку на ви́падок, якщо́ пі́де дощ.",
      uaPron: "vizMI svoYU KURTku na VIpadok, yakŞÇO Pİde doşç",
      correctIndex: 1,
      options: [
        {
          en: "Take your jacket in case it will rain.",
          pron: "teyk yor CEkıt in keys it vil reyn",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('rains') gereklidir."
        },
        {
          en: "Take your jacket in case it rains.",
          pron: "teyk yor CEkıt in keys it reynz",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "Take your jacket unless it rains.",
          pron: "teyk yor CEkıt anLES it reynz",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' yağmur yağmazsa al anlamı verir; tedbir ('yağar diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Take your jacket in case it rain.",
          pron: "teyk yor CEkıt in keys it reyn",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'it' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('rains') eklenmelidir."
        },
        {
          en: "Take your jacket in case it rained.",
          pron: "teyk yor CEkıt in keys it reynd",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı alınan tedbirlerde 'in case' sonrasında geçmiş zaman ('rained') kullanılmaz."
        }
      ],
      expTR: "Yağmur yağması ihtimaline karşı önceden tedbir alırken 'in case + Geniş Zaman' ('in case it rains') kalıbı kullanılır.",
      expEN: "Use 'in case + Present Simple' ('in case it rains') when taking a precaution for possible rain.",
      expUA: "Вживайте 'in case + Present Simple' ('in case it rains'), коли берете щось заздалегідь на випадок дощу."
    },
    {
      level: "A2",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Wh- Sorusu (What will we do if...)",
      tr: "Hafta sonu yağmur yağarsa ne yapacağız?",
      ua: "Що ми бу́демо роби́ти, якщо́ на вихідни́х пі́де дощ?",
      uaPron: "şço mı BUdemo roBItı, yakŞÇO na vıhidNIH Pİde doşç",
      correctIndex: 3,
      options: [
        {
          en: "What will we do if it will rain on the weekend?",
          pron: "vat vil vii duu if it vil reyn on dı VİİKend",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' getirilmez; 'if it rains' olmalıdır."
        },
        {
          en: "What will we do if it rain on the weekend?",
          pron: "vat vil vii duu if it reyn on dı VİİKend",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'it' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('rains') eklenmelidir."
        },
        {
          en: "What we will do if it rains on the weekend?",
          pron: "vat vii vil duu if it reynz on dı VİİKend",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'will' yardımcı fiili özneden ('we') önce gelmelidir ('What will we do')."
        },
        {
          en: "What will we do if it rains on the weekend?",
          pron: "vat vil vii duu if it reynz on dı VİİKend",
          tag: "First Conditional (Wh- Soru)",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "What would we do if it rains on the weekend?",
          pron: "vat vud vii duu if it reynz on dı VİİKend",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'If' kısmı Geniş Zaman ('rains') iken soru kısmı 'would' değil 'will' ile sorulmalıdır."
        }
      ],
      expTR: "Gelecekteki bir hava koşuluna bağlı plan sorulurken 'What will + özne + do + if + Geniş Zaman?' kalıbı kullanılır.",
      expEN: "Ask about a future conditional plan using 'What will + subject + do + if + Present Simple?'.",
      expUA: "Для запитань про майбутні плани за певної умови вживайте 'What will + підмет + do + if + Present Simple?'."
    },
// ========================================================================
    // A2 SEVİYESİ EK SORULAR — PAKET 2 (SORULAR: 06 - 10 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "ZERO_FIRST",
      category: "Zero Conditional - İletişim ve Telefon (If + V1, V1)",
      tr: "Biri e-posta gönderirse telefonuma bir mesaj gelir.",
      ua: "Якщо́ хтось надсила́є електро́нного листа́, я отри́мую повідо́млення на телефо́н.",
      uaPron: "yakŞÇO htos nadsıLAye elektRONnoho lısTA, ya otRImuyu poviDOMlennya na teleFON",
      correctIndex: 4,
      options: [
        {
          en: "If someone will send an email, I get a message on my phone.",
          pron: "if SAMvan vil send en İİmeyl, ay get ı MEsıc on may foun",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If someone sends') kullanılmalıdır."
        },
        {
          en: "If someone send an email, I get a message on my phone.",
          pron: "if SAMvan send en İİmeyl, ay get ı MEsıc on may foun",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'someone' tekil özne kabul edildiği için Geniş Zamanda fiile '-s' takısı ('sends') eklenmelidir."
        },
        {
          en: "If someone sent an email, I get a message on my phone.",
          pron: "if SAMvan sent en İİmeyl, ay get ı MEsıc on may foun",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Her zaman geçerli teknik bir işleyiş (Zero Conditional) anlatılırken geçmiş zaman ('sent') kullanılmaz."
        },
        {
          en: "Unless someone sends an email, I get a message on my phone.",
          pron: "anLES SAMvan sendz en İİmeyl, ay get ı MEsıc on may foun",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' göndermezse anlamı verir ve cümlenin anlamını tamamen tersine çevirir."
        },
        {
          en: "If someone sends an email, I get a message on my phone.",
          pron: "if SAMvan sendz en İİmeyl, ay get ı MEsıc on may foun",
          tag: "Zero Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        }
      ],
      expTR: "Her zaman geçerli durumları anlatırken her iki tarafta da Geniş Zaman ('sends ... get') kullanılır; 'someone' tekil olduğu için fiil '-s' alır.",
      expEN: "Use Present Simple in both clauses ('sends ... get') for automatic rules, adding '-s' after singular 'someone'.",
      expUA: "Для постійних правил вживайте Present Simple в обох частинах ('sends ... get'), додаючи '-s' після 'someone'."
    },
    {
      level: "A2",
      sentenceType: "SECOND",
      category: "Second Conditional - Hayali Durum (If + V2, would + V1)",
      tr: "Teyzem bu şehirde yaşasaydı onu hafta sonu ziyaret ederdim.",
      ua: "Якби́ моя́ ті́тка жила́ в цьо́му мі́сті, я б відві́дав її́ на вихідни́х.",
      uaPron: "yakBI moYA TİTka jıLA v TSYOmu MİSti, ya b vidVİdav yiYİ na vıhidNIH",
      correctIndex: 1,
      options: [
        {
          en: "If my aunt would live in this city, I would visit her on the weekend.",
          pron: "if may ent vud liv in dis Sİti, ay vud Vİzıt hör on dı VİİKend",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' konmaz; fiilin 2. hâli ('lived') kullanılmalıdır."
        },
        {
          en: "If my aunt lived in this city, I would visit her on the weekend.",
          pron: "if may ent livd in dis Sİti, ay vud Vİzıt hör on dı VİİKend",
          tag: "Second Conditional",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "If my aunt lives in this city, I would visit her on the weekend.",
          pron: "if may ent livz in dis Sİti, ay vud Vİzıt hör on dı VİİKend",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Şu an gerçek olmayan hayali bir durumdan bahsedildiği için 'If' kısmı Geniş Zaman ('lives') değil V2 ('lived') olmalıdır."
        },
        {
          en: "If my aunt lived in this city, I will visit her on the weekend.",
          pron: "if may ent livd in dis Sİti, ay vil Vİzıt hör on dı VİİKend",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali durumlarda ana cümlede 'will' değil 'would' ('I would visit') kullanılır."
        },
        {
          en: "Unless my aunt lived in this city, I would visit her on the weekend.",
          pron: "anLES may ent livd in dis Sİti, ay vud Vİzıt hör on dı VİİKend",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' yaşamasaydı anlamı verir ve cümlenin mantığını tersine çevirir."
        }
      ],
      expTR: "Şu anki gerçeğin aksini hayal ederken Second Conditional ('If + V2, would + V1') kalıbı kullanılır.",
      expEN: "Use Second Conditional ('If + Past Simple, would + base verb') to imagine a situation contrary to the present.",
      expUA: "Вживайте Second Conditional ('If + Past Simple, would + V1'), щоб уявити ситуацію, протилежну теперішній."
    },
    {
      level: "A2",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Havaalanı Yolculuğu (cannot + V1 + unless + V1)",
      tr: "Bu akşam bavulunu hazırlamazsan sabah havaalanına gidemeyiz.",
      ua: "Ми не змо́жемо ви́їхати в аеропо́рт вра́нці, якщо́ ти не спаку́єш валі́зу сього́дні вве́чері.",
      uaPron: "mı ne ZMOjemo VIyıhatı v aeroPORT VRANtsi, yakŞÇO tı ne spaKUyeş vaLİzu syoHODni VVEçeri",
      correctIndex: 3,
      options: [
        {
          en: "We cannot leave for the airport in the morning unless you don't pack your suitcase this evening.",
          pron: "vii KEnot liiv foor di EERport in dı MOORning anLES yuu dount pek yor SUUTkeys dis İİVning",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (hazırlamazsan) anlamındadır; aynı cümlecikte tekrar 'don't' kullanılmaz."
        },
        {
          en: "We cannot leave for the airport in the morning unless you will pack your suitcase this evening.",
          pron: "vii KEnot liiv foor di EERport in dı MOORning anLES yuu vil pek yor SUUTkeys dis İİVning",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('pack') kullanılmalıdır."
        },
        {
          en: "We cannot leave for the airport in the morning in case you pack your suitcase this evening.",
          pron: "vii KEnot liiv foor di EERport in dı MOORning in keys yuu pek yor SUUTkeys dis İİVning",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' hazırlarsan diye anlamı verir ve cümle mantığını bozar; doğrusu 'unless' (hazırlamazsan) olmalıdır."
        },
        {
          en: "We cannot leave for the airport in the morning unless you pack your suitcase this evening.",
          pron: "vii KEnot liiv foor di EERport in dı MOORning anLES yuu pek yor SUUTkeys dis İİVning",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "We cannot leave for the airport in the morning if you pack your suitcase this evening.",
          pron: "vii KEnot liiv foor di EERport in dı MOORning if yuu pek yor SUUTkeys dis İİVning",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If you pack' hazırlarsan demektir; doğru anlam 'unless you pack' (hazırlamazsan) olmalıdır."
        }
      ],
      expTR: "'Unless + olumlu fiil' ('unless you pack'), 'if you don't pack' (hazırlamazsan) anlamını verir ve tekrar olumsuzluk almaz.",
      expEN: "'Unless + affirmative verb' ('unless you pack') means 'if you don't pack' and never takes a negative verb.",
      expUA: "'Unless + стверджувальне дієслово' ('unless you pack') означає «якщо ти не спакуєш» і не вживається із запереченням."
    },
    {
      level: "A2",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Tatil Tedbiri (Emir Kipi + in case + V1)",
      tr: "Tatilde birinin ilaca ihtiyacı olur diye yanına ilaç al.",
      ua: "Візьми́ з собо́ю лі́ки на ви́падок, якщо́ вони́ кому́сь знадобля́ться у відпу́стці.",
      uaPron: "vizMI z soBOyu Lİkı na VIpadok, yakŞÇO voNI koMUS znadobLYATsya u vidPUSTtsi",
      correctIndex: 0,
      options: [
        {
          en: "Take some medicine with you in case someone needs it on vacation.",
          pron: "teyk sam MEdısın vid yuu in keys SAMvan niidz it on veyKEYşın",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "Take some medicine with you in case someone will need it on vacation.",
          pron: "teyk sam MEdısın vid yuu in keys SAMvan vil niid it on veyKEYşın",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('needs') gereklidir."
        },
        {
          en: "Take some medicine with you unless someone needs it on vacation.",
          pron: "teyk sam MEdısın vid yuu anLES SAMvan niidz it on veyKEYşın",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' ihtiyacı olmazsa al anlamı verir; tedbir ('olur diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Take some medicine with you in case someone need it on vacation.",
          pron: "teyk sam MEdısın vid yuu in keys SAMvan niid it on veyKEYşın",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'someone' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('needs') eklenmelidir."
        },
        {
          en: "Take some medicine with you in case someone needed it on vacation.",
          pron: "teyk sam MEdısın vid yuu in keys SAMvan Nİİdıd it on veyKEYşın",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan önlemlerde 'in case' sonrasında geçmiş zaman ('needed') kullanılmaz."
        }
      ],
      expTR: "Bir ihtiyaca karşı önceden tedbir alırken 'in case + Geniş Zaman' ('in case someone needs it') kalıbı kullanılır; 'someone' tekil olduğu için fiil '-s' alır.",
      expEN: "Use 'in case + Present Simple' ('in case someone needs it') for precautions, adding '-s' after singular 'someone'.",
      expUA: "Вживайте 'in case + Present Simple' ('in case someone needs it') для завчасної обережності, додаючи '-s' після 'someone'."
    },
    {
      level: "A2",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Wh- Yer Sorusu (Where will... stay if...)",
      tr: "Otel kapanırsa misafirler nerede kalacak?",
      ua: "Де зупи́няться го́сті, якщо́ готе́ль закри́ється?",
      uaPron: "de zuPInyatsya HOSti, yakŞÇO hoTEL zakRIyetsya",
      correctIndex: 2,
      options: [
        {
          en: "Where will the guests stay if the hotel will close?",
          pron: "veer vil dı gests stey if dı houTEL vil klouz",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' getirilmez; 'if the hotel closes' olmalıdır."
        },
        {
          en: "Where will the guests stay if the hotel close?",
          pron: "veer vil dı gests stey if dı houTEL klouz",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the hotel' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('closes') eklenmelidir."
        },
        {
          en: "Where will the guests stay if the hotel closes?",
          pron: "veer vil dı gests stey if dı houTEL KLOUzız",
          tag: "First Conditional (Wh- Soru)",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "Where the guests will stay if the hotel closes?",
          pron: "veer dı gests vil stey if dı houTEL KLOUzız",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'will' yardımcı fiili özneden ('the guests') önce gelmelidir ('Where will the guests stay')."
        },
        {
          en: "Where would the guests stay if the hotel closes?",
          pron: "veer vud dı gests stey if dı houTEL KLOUzız",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'If' kısmı Geniş Zaman ('closes') iken soru kısmı 'would' değil 'will' ile sorulmalıdır."
        }
      ],
      expTR: "Gelecekteki bir koşula bağlı yer sorulurken 'Where will + özne + V1 + if + Geniş Zaman?' kalıbı kullanılır.",
      expEN: "Ask about a future conditional location using 'Where will + subject + base verb + if + Present Simple?'.",
      expUA: "Для запитань про місце в майбутньому за певної умови вживайте 'Where will + підмет + V1 + if + Present Simple?'."
    },
// ========================================================================
    // A2 SEVİYESİ EK SORULAR — PAKET 3 (SORULAR: 11 - 15 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Restoran ve Sipariş (If + V1, will + V1)",
      tr: "Garson yemeğimizi getirirse su isteyeceğiz.",
      ua: "Якщо́ офіціа́нт принесе́ на́шу ї́жу, ми попро́симо води́.",
      uaPron: "yakŞÇO ofitsiANT prıneSE NAşu Yİju, mı popROsımo voDI",
      correctIndex: 3,
      options: [
        {
          en: "If the waiter will bring our food, we will ask for water.",
          pron: "if dı VEYtır vil bring aur fuud, vii vil esk foor VOtır",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If the waiter brings') kullanılmalıdır."
        },
        {
          en: "If the waiter bring our food, we will ask for water.",
          pron: "if dı VEYtır bring aur fuud, vii vil esk foor VOtır",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the waiter' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('brings') eklenmelidir."
        },
        {
          en: "If the waiter brought our food, we will ask for water.",
          pron: "if dı VEYtır broot aur fuud, vii vil esk foor VOtır",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Ana cümlede 'will ask' varken 'If' kısmında geçmiş zaman ('brought') kullanılmaz."
        },
        {
          en: "If the waiter brings our food, we will ask for water.",
          pron: "if dı VEYtır bringz aur fuud, vii vil esk foor VOtır",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "In case the waiter brings our food, we ask for water.",
          pron: "in keys dı VEYtır bringz aur fuud, vii esk foor VOtır",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "Burada tedbir ('in case') değil doğrudan şarta bağlı gelecek planı ('If') vardır."
        }
      ],
      expTR: "Gelecekteki gerçek bir koşul-sonuç eyleminde 'If + Geniş Zaman, will + V1' (First Conditional) kalıbı kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Use First Conditional ('If + Present Simple, will + base verb') for a real future action, adding '-s' for singular subjects.",
      expUA: "Для реальної майбутньої дії вживайте First Conditional ('If + Present Simple, will + V1'), додаючи '-s' в однині."
    },
    {
      level: "A2",
      sentenceType: "SECOND",
      category: "Second Conditional - Ev ve Tamirat (If + V2, would + V1)",
      tr: "Oda arkadaşım sorunu tamir etseydi para biriktirirdik.",
      ua: "Якби́ мій сусі́д по кімна́ті ви́правив пробле́му, ми б заоща́дили гро́ші.",
      uaPron: "yakBI miy suSİD po kimNAti VIpravıv probLEmu, mı b zaoŞÇAdılı HROşi",
      correctIndex: 0,
      options: [
        {
          en: "If my roommate fixed the problem, we would save money.",
          pron: "if may RUUMmeyt fikst dı PRABlım, vii vud seyv MAni",
          tag: "Second Conditional",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "If my roommate would fix the problem, we would save money.",
          pron: "if may RUUMmeyt vud fiks dı PRABlım, vii vud seyv MAni",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' konmaz; fiilin 2. hâli ('fixed') kullanılmalıdır."
        },
        {
          en: "If my roommate fixes the problem, we would save money.",
          pron: "if may RUUMmeyt FİKsız dı PRABlım, vii vud seyv MAni",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durum anlatıldığı için 'If' kısmı Geniş Zaman ('fixes') değil V2 ('fixed') olmalıdır."
        },
        {
          en: "If my roommate fixed the problem, we will save money.",
          pron: "if may RUUMmeyt fikst dı PRABlım, vii vil seyv MAni",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali durumlarda ana cümlede 'will' değil 'would' ('we would save') kullanılır."
        },
        {
          en: "Unless my roommate fixed the problem, we would save money.",
          pron: "anLES may RUUMmeyt fikst dı PRABlım, vii vud seyv MAni",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' tamir etmeseydi anlamı verir ve cümlenin mantığını tersine çevirir."
        }
      ],
      expTR: "Gerçekleşmemiş hayali bir durumu ve sonucunu anlatırken Second Conditional ('If + V2, would + V1') kalıbı kullanılır.",
      expEN: "Use Second Conditional ('If + Past Simple, would + base verb') to describe an imaginary situation and its result.",
      expUA: "Вживайте Second Conditional ('If + Past Simple, would + V1'), щоб описати уявну ситуацію та її результат."
    },
    {
      level: "A2",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Ev ve Film Planı (will + V1 + unless + V1)",
      tr: "Herkes akşamdan önce ödevini bitirmezse kimse filmi izlemeyecek.",
      ua: "Ніхто́ не диви́тиметься фільм, якщо́ всі не закі́нчать дома́шнє завда́ння до ве́чора.",
      uaPron: "nihTO ne dıVItımetsya film, yakŞÇO vsi ne zaKİNçat doMAşnye zavDANnya do VEçora",
      correctIndex: 2,
      options: [
        {
          en: "Nobody will watch the movie unless everybody doesn't finish homework before evening.",
          pron: "NOUbadi vil voç dı MUUvi anLES EVribadi DAzınt Fİniş HOUMvörk biFOOR İİVning",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (bitirmezse) anlamındadır; aynı cümlecikte tekrar 'doesn't' kullanılmaz."
        },
        {
          en: "Nobody will watch the movie unless everybody will finish homework before evening.",
          pron: "NOUbadi vil voç dı MUUvi anLES EVribadi vil Fİniş HOUMvörk biFOOR İİVning",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('finishes') kullanılmalıdır."
        },
        {
          en: "Nobody will watch the movie unless everybody finishes homework before evening.",
          pron: "NOUbadi vil voç dı MUUvi anLES EVribadi Fİnişız HOUMvörk biFOOR İİVning",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "Nobody will watch the movie unless everybody finish homework before evening.",
          pron: "NOUbadi vil voç dı MUUvi anLES EVribadi Fİniş HOUMvörk biFOOR İİVning",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'everybody' dilbilgisinde tekil özne sayıldığı için fiil '-es' takısı ('finishes') almalıdır."
        },
        {
          en: "Nobody will watch the movie in case everybody finishes homework before evening.",
          pron: "NOUbadi vil voç dı MUUvi in keys EVribadi Fİnişız HOUMvörk biFOOR İİVning",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bitirirse diye anlamı verir ve cümle mantığını bozar; doğrusu 'unless' (bitirmezse) olmalıdır."
        }
      ],
      expTR: "'Unless + olumlu fiil' olumsuz şart bildirir; 'everybody' tekil özne olduğu için Geniş Zamanda fiil '-es' ('finishes') alır.",
      expEN: "'Unless + affirmative verb' states a negative condition; singular 'everybody' takes '-es' ('finishes') in the Present Simple.",
      expUA: "'Unless + стверджувальне дієслово' передає заперечну умову; займенник 'everybody' вимагає закінчення '-es' ('finishes')."
    },
    {
      level: "A2",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Misafir Hazırlığı (Emir Kipi + in case + V1)",
      tr: "Annem ve babam hafta sonu ziyaret eder diye oturma odasını hazırla.",
      ua: "Підготу́й віта́льню на ви́падок, якщо́ мої́ батьки́ приї́дуть у го́сті на вихідни́х.",
      uaPron: "pidhoTUY viTALnyu na VIpadok, yakŞÇO moYİ batKI prıYİdut u HOSti na vıhidNIH",
      correctIndex: 4,
      options: [
        {
          en: "Prepare the living room in case my parents will visit on the weekend.",
          pron: "priPEIR dı Lİving ruum in keys may PErınts vil Vİzıt on dı VİİKend",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('visit') gereklidir."
        },
        {
          en: "Prepare the living room unless my parents visit on the weekend.",
          pron: "priPEIR dı Lİving ruum anLES may PErınts Vİzıt on dı VİİKend",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' ziyaret etmezlerse hazırla anlamı verir; tedbir ('ziyaret eder diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Prepare the living room in case my parents visited on the weekend.",
          pron: "priPEIR dı Lİving ruum in keys may PErınts Vİzıtıd on dı VİİKend",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan önlemlerde 'in case' sonrasında geçmiş zaman ('visited') kullanılmaz."
        },
        {
          en: "Prepare the living room in case my parents visits on the weekend.",
          pron: "priPEIR dı Lİving ruum in keys may PErınts Vİzıts on dı VİİKend",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'my parents' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı getirilmez; doğrusu 'visit' şeklindedir."
        },
        {
          en: "Prepare the living room in case my parents visit on the weekend.",
          pron: "priPEIR dı Lİving ruum in keys may PErınts Vİzıt on dı VİİKend",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        }
      ],
      expTR: "Hafta sonu misafir gelmesi ihtimaline karşı önceden hazırlık yaparken 'in case + Geniş Zaman' ('in case my parents visit') kalıbı kullanılır.",
      expEN: "Use 'in case + Present Simple' ('in case my parents visit') when preparing in advance for possible weekend visitors.",
      expUA: "Вживайте 'in case + Present Simple' ('in case my parents visit'), коли готуєтеся заздалегідь до можливого візиту батьків."
    },
    {
      level: "A2",
      sentenceType: "SECOND",
      category: "Second Conditional - Wh- Sorusu (Which clothes would you choose if...)",
      tr: "Alışveriş merkezinde zaman geçirseydin hangi kıyafetleri seçerdin?",
      ua: "Яки́й о́дяг ти б обра́в, якби́ прові́в час у торго́вому це́нтрі?",
      uaPron: "yaKIY Odyah tı b obRAV, yakBI proVIV ças u torHOvomu TSENtri",
      correctIndex: 1,
      options: [
        {
          en: "Which clothes would you choose if you would spend time at the shopping mall?",
          pron: "viç kloudz vud yuu çuuz if yuu vud spend taym et dı ŞAping mool",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' gelmez; fiilin 2. hâli ('spent') kullanılmalıdır."
        },
        {
          en: "Which clothes would you choose if you spent time at the shopping mall?",
          pron: "viç kloudz vud yuu çuuz if yuu spent taym et dı ŞAping mool",
          tag: "Second Conditional (Wh- Soru)",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "Which clothes will you choose if you spent time at the shopping mall?",
          pron: "viç kloudz vil yuu çuuz if yuu spent taym et dı ŞAping mool",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'If' tarafı V2 ('spent') iken soru kısmı 'will' değil 'would' ile sorulmalıdır."
        },
        {
          en: "Which clothes you would choose if you spent time at the shopping mall?",
          pron: "viç kloudz yuu vud çuuz if yuu spent taym et dı ŞAping mool",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'would' yardımcı fiili 'you' öznesinden önce gelmelidir ('Which clothes would you choose')."
        },
        {
          en: "Which clothes would you choose if you spend time at the shopping mall?",
          pron: "viç kloudz vud yuu çuuz if yuu spend taym et dı ŞAping mool",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumu sorarken ('would you choose') 'If' kısmı Geniş Zaman ('spend') değil V2 ('spent') olmalıdır."
        }
      ],
      expTR: "Hayali bir durumu soran Second Conditional Wh- sorularında 'Which + isim + would + özne + V1 + if + V2?' dizilimi kullanılır.",
      expEN: "In Second Conditional Wh- questions, use 'Which + noun + would + subject + base verb + if + Past Simple (V2)?'.",
      expUA: "У спеціальних питаннях Second Conditional вживайте 'Which + іменник + would + підмет + V1 + if + Past Simple (V2)?'."
    },
// ========================================================================
    // A2 SEVİYESİ EK SORULAR — PAKET 4 (SORULAR: 16 - 20 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "ZERO_FIRST",
      category: "Zero Conditional - Ev Düzeni ve Ders Çalışma (If + V1, V1)",
      tr: "Oda arkadaşım oturma odasında müzik çalışırsa ben yatak odasında ders çalışırım.",
      ua: "Якщо́ мій сусі́д по кімна́ті займа́ється му́зикою у віта́льні, я вчу́ся у спа́льні.",
      uaPron: "yakŞÇO miy suSİD po kimNAti zayMAyetsya MUzıkoyu u viTALni, ya VÇUsya u SPALni",
      correctIndex: 4,
      options: [
        {
          en: "If my roommate will practice music in the living room, I study in the bedroom.",
          pron: "if may RUUMmeyt vil PREKtıs MYUUzik in dı Lİving ruum, ay STAdi in dı BEDruum",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If my roommate practices') kullanılmalıdır."
        },
        {
          en: "If my roommate practice music in the living room, I study in the bedroom.",
          pron: "if may RUUMmeyt PREKtıs MYUUzik in dı Lİving ruum, ay STAdi in dı BEDruum",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'my roommate' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('practices') eklenmelidir."
        },
        {
          en: "If my roommate practiced music in the living room, I study in the bedroom.",
          pron: "if may RUUMmeyt PREKtıst MYUUzik in dı Lİving ruum, ay STAdi in dı BEDruum",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Her zaman geçerli genel bir alışkanlık (Zero Conditional) anlatılırken geçmiş zaman ('practiced') kullanılmaz."
        },
        {
          en: "Unless my roommate practices music in the living room, I study in the bedroom.",
          pron: "anLES may RUUMmeyt PREKtısız MYUUzik in dı Lİving ruum, ay STAdi in dı BEDruum",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' çalışmazsa anlamı verir ve cümlenin mantığını tamamen tersine çevirir."
        },
        {
          en: "If my roommate practices music in the living room, I study in the bedroom.",
          pron: "if may RUUMmeyt PREKtısız MYUUzik in dı Lİving ruum, ay STAdi in dı BEDruum",
          tag: "Zero Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        }
      ],
      expTR: "Her zaman geçerli ev alışkanlıklarını anlatırken her iki tarafta da Geniş Zaman ('practices ... study') kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Use Present Simple in both clauses ('practices ... study') for regular routines, adding '-s' for singular subjects.",
      expUA: "Для регулярних звичок вживайте Present Simple в обох частинах ('practices ... study'), додаючи '-s' в однині."
    },
    {
      level: "A2",
      sentenceType: "SECOND",
      category: "Second Conditional - Ulaşım ve Hayali Durum (If + V2, would + V1)",
      tr: "Amcamın bir arabası olsaydı havaalanına arabayla giderdi.",
      ua: "Якби́ мій дя́дько мав маши́ну, він би пої́хав в аеропо́рт.",
      uaPron: "yakBI miy DYADko mav maŞInu, vin bı poYİhav v aeroPORT",
      correctIndex: 2,
      options: [
        {
          en: "If my uncle would have a car, he would drive to the airport.",
          pron: "if may ANkıl vud hev ı kaar, hii vud drayv tu di EERport",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' konmaz; fiilin 2. hâli ('had') kullanılmalıdır."
        },
        {
          en: "If my uncle has a car, he would drive to the airport.",
          pron: "if may ANkıl hez ı kaar, hii vud drayv tu di EERport",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Şu an gerçek olmayan hayali bir durumdan bahsedildiği için 'If' kısmı Geniş Zaman ('has') değil V2 ('had') olmalıdır."
        },
        {
          en: "If my uncle had a car, he would drive to the airport.",
          pron: "if may ANkıl hed ı kaar, hii vud drayv tu di EERport",
          tag: "Second Conditional",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "If my uncle had a car, he will drive to the airport.",
          pron: "if may ANkıl hed ı kaar, hii vil drayv tu di EERport",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali durumlarda ana cümlede 'will' değil 'would' ('he would drive') kullanılır."
        },
        {
          en: "Unless my uncle had a car, he would drive to the airport.",
          pron: "anLES may ANkıl hed ı kaar, hii vud drayv tu di EERport",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' olmasaydı anlamı verir ve cümlenin mantığını tersine çevirir."
        }
      ],
      expTR: "Şu anki gerçeğin aksini hayal ederken Second Conditional ('If + V2, would + V1') kalıbı kullanılır.",
      expEN: "Use Second Conditional ('If + Past Simple, would + base verb') to imagine a situation contrary to the present.",
      expUA: "Вживайте Second Conditional ('If + Past Simple, would + V1'), щоб уявити ситуацію, протилежну теперішній."
    },
    {
      level: "A2",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Restoran Planı (will not + V1 + unless + V1)",
      tr: "Akşamdan önce varmazsak restoranda masa bulamayacağız.",
      ua: "Ми не отри́маємо сто́лик у рестора́ні, якщо́ не прибу́демо до ве́чора.",
      uaPron: "mı ne otRImayemo STOlık u restoRAni, yakŞÇO ne prıBUdemo do VEçora",
      correctIndex: 0,
      options: [
        {
          en: "We will not get a table at the restaurant unless we arrive before evening.",
          pron: "vii vil nat get ı TEYbıl et dı REStırant anLES vii ıRAYV biFOOR İİVning",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "We will not get a table at the restaurant unless we don't arrive before evening.",
          pron: "vii vil nat get ı TEYbıl et dı REStırant anLES vii dount ıRAYV biFOOR İİVning",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (varmazsak) anlamındadır; aynı cümlecikte tekrar 'don't' kullanılmaz."
        },
        {
          en: "We will not get a table at the restaurant unless we will arrive before evening.",
          pron: "vii vil nat get ı TEYbıl et dı REStırant anLES vii vil ıRAYV biFOOR İİVning",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('arrive') kullanılmalıdır."
        },
        {
          en: "We will not get a table at the restaurant in case we arrive before evening.",
          pron: "vii vil nat get ı TEYbıl et dı REStırant in keys vii ıRAYV biFOOR İİVning",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' varırsak diye anlamı verir ve cümle mantığını bozar; doğrusu 'unless' (varmazsak) olmalıdır."
        },
        {
          en: "We do not get a table at the restaurant unless we arrived before evening.",
          pron: "vii duu nat get ı TEYbıl et dı REStırant anLES vii ıRAYVD biFOOR İİVning",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecekteki bir uyarıda ana cümle 'will not get' ile, 'unless' kısmı ise Geniş Zaman ('arrive') ile kurulur."
        }
      ],
      expTR: "'Unless + olumlu fiil' ('unless we arrive'), 'if we don't arrive' (varmazsak) anlamını verir ve tekrar olumsuzluk eki almaz.",
      expEN: "'Unless + affirmative verb' ('unless we arrive') means 'if we don't arrive' and never takes a negative verb.",
      expUA: "'Unless + стверджувальне дієслово' ('unless we arrive') означає «якщо ми не прибудемо» і не вживається із запереченням."
    },
    {
      level: "A2",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Yürüyüş Tedbiri (Emir Kipi + in case + V1)",
      tr: "Parkta yürürüz diye ayakkabılarını ve ceketini giy.",
      ua: "Одягни́ взуття́ та ку́ртку на ви́падок, якщо́ ми пі́демо гуля́ти в па́рку.",
      uaPron: "odyahNI vzutTYA ta KURTku na VIpadok, yakŞÇO mı Pİdemo huLYAtı v PARku",
      correctIndex: 3,
      options: [
        {
          en: "Wear your shoes and jacket in case we will walk in the park.",
          pron: "veer yor şuuz end CEkıt in keys vii vil vook in dı paark",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('walk') gereklidir."
        },
        {
          en: "Wear your shoes and jacket unless we walk in the park.",
          pron: "veer yor şuuz end CEkıt anLES vii vook in dı paark",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' yürümezsek giy anlamı verir; tedbir ('yürürüz diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Wear your shoes and jacket in case we walked in the park.",
          pron: "veer yor şuuz end CEkıt in keys vii vookt in dı paark",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan önlemlerde 'in case' sonrasında geçmiş zaman ('walked') kullanılmaz."
        },
        {
          en: "Wear your shoes and jacket in case we walk in the park.",
          pron: "veer yor şuuz end CEkıt in keys vii vook in dı paark",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "Wear your shoes and jacket in case we walks in the park.",
          pron: "veer yor şuuz end CEkıt in keys vii vooks in dı paark",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'we' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı getirilmez; doğrusu 'walk' şeklindedir."
        }
      ],
      expTR: "Gelecekteki bir yürüyüş ihtimaline karşı önceden hazırlanırken 'in case + Geniş Zaman' ('in case we walk') kalıbı kullanılır.",
      expEN: "Use 'in case + Present Simple' ('in case we walk') when preparing in advance for a possible walk.",
      expUA: "Вживайте 'in case + Present Simple' ('in case we walk'), коли готуєтеся заздалегідь до можливої прогулянки."
    },
    {
      level: "A2",
      sentenceType: "SECOND",
      category: "Second Conditional - Wh- Sorusu (Who would you invite if...)",
      tr: "Dairende doğum günü partisi yapsaydın kimi davet ederdin?",
      ua: "Кого́ б ти запроси́в, якби́ влаштува́в вечі́рку до дня наро́дження у свої́й кварти́рі?",
      uaPron: "koHO b tı zaproSIV, yakBI vlaştuVAV veÇİRku do dnya naRODjennya u svoYİY kvarTIri",
      correctIndex: 1,
      options: [
        {
          en: "Who would you invite if you would have a birthday party at your apartment?",
          pron: "huu vud yuu inVAYT if yuu vud hev ı BÖRTdey PAARti et yor ıPAARTmınt",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' gelmez; fiilin 2. hâli ('had') kullanılmalıdır."
        },
        {
          en: "Who would you invite if you had a birthday party at your apartment?",
          pron: "huu vud yuu inVAYT if yuu hed ı BÖRTdey PAARti et yor ıPAARTmınt",
          tag: "Second Conditional (Wh- Soru)",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "Who will you invite if you had a birthday party at your apartment?",
          pron: "huu vil yuu inVAYT if yuu hed ı BÖRTdey PAARti et yor ıPAARTmınt",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'If' tarafı V2 ('had') iken soru kısmı 'will' değil 'would' ile sorulmalıdır."
        },
        {
          en: "Who you would invite if you had a birthday party at your apartment?",
          pron: "huu yuu vud inVAYT if yuu hed ı BÖRTdey PAARti et yor ıPAARTmınt",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'would' yardımcı fiili 'you' öznesinden önce gelmelidir ('Who would you invite')."
        },
        {
          en: "Who would you invite if you have a birthday party at your apartment?",
          pron: "huu vud yuu inVAYT if yuu hev ı BÖRTdey PAARti et yor ıPAARTmınt",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumu sorarken ('would you invite') 'If' kısmı Geniş Zaman ('have') değil V2 ('had') olmalıdır."
        }
      ],
      expTR: "Hayali bir durumu soran Second Conditional Wh- sorularında 'Who + would + özne + V1 + if + V2?' dizilimi kullanılır.",
      expEN: "In Second Conditional Wh- questions, use 'Who + would + subject + base verb + if + Past Simple (V2)?'.",
      expUA: "У спеціальних питаннях Second Conditional вживайте 'Who + would + підмет + V1 + if + Past Simple (V2)?'."
    },
// ========================================================================
    // A2 SEVİYESİ EK SORULAR — PAKET 5 (SORULAR: 21 - 25 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Ulaşım ve İş Çıkışı (If + V1, will + V1)",
      tr: "Metro akşam durursa ofisten eve yürüyerek gideriz.",
      ua: "Якщо́ метро́ зупи́ниться вве́чері, ми пі́демо додо́му з о́фісу пі́шки.",
      uaPron: "yakŞÇO metRO zuPInıtsya VVEçeri, mı Pİdemo doDOmu z Ofisu PİŞkı",
      correctIndex: 2,
      options: [
        {
          en: "If the subway will stop in the evening, we will walk home from the office.",
          pron: "if dı SABvey vil stap in di İİVning, vii vil vook houm fram di Ofıs",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If the subway stops') kullanılmalıdır."
        },
        {
          en: "If the subway stop in the evening, we will walk home from the office.",
          pron: "if dı SABvey stap in di İİVning, vii vil vook houm fram di Ofıs",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the subway' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('stops') eklenmelidir."
        },
        {
          en: "If the subway stops in the evening, we will walk home from the office.",
          pron: "if dı SABvey staps in di İİVning, vii vil vook houm fram di Ofıs",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "If the subway stopped in the evening, we will walk home from the office.",
          pron: "if dı SABvey stapt in di İİVning, vii vil vook houm fram di Ofıs",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Ana cümlede 'will walk' varken 'If' kısmında geçmiş zaman ('stopped') kullanılmaz."
        },
        {
          en: "In case the subway stops in the evening, we walk home from the office.",
          pron: "in keys dı SABvey staps in di İİVning, vii vook houm fram di Ofıs",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "Burada önceden alınan bir tedbir ('in case') değil doğrudan şarta bağlı gelecek planı ('If') vardır."
        }
      ],
      expTR: "Gelecekteki gerçek bir ulaşım koşulunu anlatırken 'If + Geniş Zaman, will + V1' (First Conditional) kalıbı kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Use First Conditional ('If + Present Simple, will + base verb') for a real future travel condition, adding '-s' for singular subjects.",
      expUA: "Для реальної майбутньої умови вживайте First Conditional ('If + Present Simple, will + V1'), додаючи '-s' в однині."
    },
    {
      level: "A2",
      sentenceType: "SECOND",
      category: "Second Conditional - Şehir ve Gezi (If + V2, would + V1)",
      tr: "Turist şehri bilseydi alışveriş merkezini ziyaret ederdi.",
      ua: "Якби́ тури́ст знав мі́сто, він би відві́дав торго́вий центр.",
      uaPron: "yakBI tuRIST znav MİSto, vin bı vidVİdav torHOvıy tsentr",
      correctIndex: 4,
      options: [
        {
          en: "If the tourist would know the city, he would visit the shopping mall.",
          pron: "if dı TUrist vud nou dı Sİti, hii vud Vİzıt dı ŞAping mool",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' konmaz; fiilin 2. hâli ('knew') kullanılmalıdır."
        },
        {
          en: "If the tourist knows the city, he would visit the shopping mall.",
          pron: "if dı TUrist nouz dı Sİti, hii vud Vİzıt dı ŞAping mool",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Şu an gerçek olmayan hayali bir durumdan bahsedildiği için 'If' kısmı Geniş Zaman ('knows') değil V2 ('knew') olmalıdır."
        },
        {
          en: "If the tourist knew the city, he will visit the shopping mall.",
          pron: "if dı TUrist nyuu dı Sİti, hii vil Vİzıt dı ŞAping mool",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali durumlarda ana cümlede 'will' değil 'would' ('he would visit') kullanılır."
        },
        {
          en: "Unless the tourist knew the city, he would visit the shopping mall.",
          pron: "anLES dı TUrist nyuu dı Sİti, hii vud Vİzıt dı ŞAping mool",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bilmeseydi anlamı verir ve cümlenin mantığını tamamen tersine çevirir."
        },
        {
          en: "If the tourist knew the city, he would visit the shopping mall.",
          pron: "if dı TUrist nyuu dı Sİti, hii vud Vİzıt dı ŞAping mool",
          tag: "Second Conditional",
          tagClass: "kt-second",
          whyNotTR: ""
        }
      ],
      expTR: "Şu anki gerçeğin aksini hayal ederken Second Conditional ('If + V2, would + V1') kalıbı kullanılır; 'know' fiilinin 2. hâli 'knew' şeklindedir.",
      expEN: "Use Second Conditional ('If + Past Simple, would + base verb') for unreal present situations; the past form of 'know' is 'knew'.",
      expUA: "Вживайте Second Conditional ('If + Past Simple, would + V1') для уявних ситуацій; минула форма дієслова 'know' — 'knew'."
    },
    {
      level: "A2",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Alışveriş ve Kasa (will not + V1 + unless + V1)",
      tr: "Markette istemezsen kasiyer çanta vermeyecek.",
      ua: "Каси́р не дасть па́кет у продукто́вому магази́ні, якщо́ ти не попро́сиш.",
      uaPron: "kaSIR ne dast paKET u produkTOvomu mahaZİni, yakŞÇO tı ne popROsış",
      correctIndex: 1,
      options: [
        {
          en: "The cashier will not give a bag unless you don't ask at the grocery store.",
          pron: "dı keŞİİR vil nat giv ı beg anLES yuu dount esk et dı GROUsıri stoor",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (istemezsen) anlamındadır; aynı cümlecikte tekrar 'don't' kullanılmaz."
        },
        {
          en: "The cashier will not give a bag unless you ask at the grocery store.",
          pron: "dı keŞİİR vil nat giv ı beg anLES yuu esk et dı GROUsıri stoor",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "The cashier will not give a bag unless you will ask at the grocery store.",
          pron: "dı keŞİİR vil nat giv ı beg anLES yuu vil esk et dı GROUsıri stoor",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('ask') kullanılmalıdır."
        },
        {
          en: "The cashier will not give a bag in case you ask at the grocery store.",
          pron: "dı keŞİİR vil nat giv ı beg in keys yuu esk et dı GROUsıri stoor",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' istersen diye anlamı verir ve cümle mantığını bozar; doğrusu 'unless' (istemezsen) olmalıdır."
        },
        {
          en: "The cashier does not give a bag unless you asked at the grocery store.",
          pron: "dı keŞİİR daz nat giv ı beg anLES yuu eskt et dı GROUsıri stoor",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecekteki bir kuralda ana cümle 'will not give' ile, 'unless' kısmı ise Geniş Zaman ('ask') ile kurulur."
        }
      ],
      expTR: "'Unless + olumlu fiil' ('unless you ask'), 'if you don't ask' (istemezsen) anlamını verir ve tekrar olumsuzluk eki almaz.",
      expEN: "'Unless + affirmative verb' ('unless you ask') means 'if you don't ask' and never takes a negative verb.",
      expUA: "'Unless + стверджувальне дієслово' ('unless you ask') означає «якщо ти не попросиш» і не вживається із запереченням."
    },
    {
      level: "A2",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Sınav Hazırlığı Tedbiri (Emir Kipi + in case + V1)",
      tr: "Sınavda birini kaybedersin diye çantana iki kalem koy.",
      ua: "Поклади́ дві ру́чки в су́мку на ви́падок, якщо́ загу́биш одну́ на і́спиті.",
      uaPron: "poklaDI dvi RUÇkı v SUMku na VIpadok, yakŞÇO zaHUbış odNU na İSpıti",
      correctIndex: 3,
      options: [
        {
          en: "Put two pens in your bag in case you will lose one at the exam.",
          pron: "put tuu penz in yor beg in keys yuu vil luuz van et di igZEM",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('lose') gereklidir."
        },
        {
          en: "Put two pens in your bag unless you lose one at the exam.",
          pron: "put tuu penz in yor beg anLES yuu luuz van et di igZEM",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' kaybetmezsen koy anlamı verir; tedbir ('kaybedersin diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Put two pens in your bag in case you lost one at the exam.",
          pron: "put tuu penz in yor beg in keys yuu lost van et di igZEM",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan önlemlerde 'in case' sonrasında geçmiş zaman ('lost') kullanılmaz."
        },
        {
          en: "Put two pens in your bag in case you lose one at the exam.",
          pron: "put tuu penz in yor beg in keys yuu luuz van et di igZEM",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "Put two pens in your bag in case you loses one at the exam.",
          pron: "put tuu penz in yor beg in keys yuu LUUzız van et di igZEM",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'you' öznesiyle Geniş Zamanda fiile '-es' takısı getirilmez; doğrusu 'lose' şeklindedir."
        }
      ],
      expTR: "Sınavda kalem kaybetme ihtimaline karşı önceden tedbir alırken 'in case + Geniş Zaman' ('in case you lose one') kalıbı kullanılır.",
      expEN: "Use 'in case + Present Simple' ('in case you lose one') when taking a precaution before an exam.",
      expUA: "Вживайте 'in case + Present Simple' ('in case you lose one'), коли готуєтеся заздалегідь до іспиту."
    },
    {
      level: "A2",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Wh- Kişi Sorusu (Who will help... if...)",
      tr: "Hemşire hastaneden ayrılırsa misafire kim yardım edecek?",
      ua: "Хто допомо́же го́стю, якщо́ медсестра́ піде́ з ліка́рні?",
      uaPron: "hto dopoMOje HOstyu, yakŞÇO medsestRA piDE z liKARni",
      correctIndex: 0,
      options: [
        {
          en: "Who will help the guest if the nurse leaves the hospital?",
          pron: "huu vil help dı gest if dı nörs liivz dı HASpıtıl",
          tag: "First Conditional (Wh- Soru)",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "Who will help the guest if the nurse will leave the hospital?",
          pron: "huu vil help dı gest if dı nörs vil liiv dı HASpıtıl",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' getirilmez; 'if the nurse leaves' olmalıdır."
        },
        {
          en: "Who will help the guest if the nurse leave the hospital?",
          pron: "huu vil help dı gest if dı nörs liiv dı HASpıtıl",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the nurse' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('leaves') eklenmelidir."
        },
        {
          en: "Who will help the guest if the nurse left the hospital?",
          pron: "huu vil help dı gest if dı nörs left dı HASpıtıl",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Soru kısmı 'will help' iken 'if' tarafında geçmiş zaman ('left') kullanılmaz."
        },
        {
          en: "Who would help the guest if the nurse leaves the hospital?",
          pron: "huu vud help dı gest if dı nörs liivz dı HASpıtıl",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'If' kısmı Geniş Zaman ('leaves') iken soru kısmı 'would' değil 'will' ile sorulmalıdır."
        }
      ],
      expTR: "Gelecekteki bir koşula bağlı kişi sorulurken 'Who + will + V1 + if + Geniş Zaman?' kalıbı kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Ask who will act under a future condition using 'Who + will + base verb + if + Present Simple?', adding '-s' for singular subjects.",
      expUA: "Для запитань про особу за майбутньої умови вживайте 'Who + will + V1 + if + Present Simple?', додаючи '-s' в однині."
    },
// ========================================================================
    // A2 SEVİYESİ EK SORULAR — PAKET 6 (SORULAR: 26 - 30 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Doğum Günü ve İletişim (If + V1, will + V1)",
      tr: "Erkek kardeşim doğum günü için bir hediye alırsa bana mesaj atacak.",
      ua: "Якщо́ мій брат отри́має подару́нок на день наро́дження, він напи́ше мені́ повідо́млення.",
      uaPron: "yakŞÇO miy brat otRImaye podaRUnok na den naRODjennya, vin naPIşe meNİ poviDOMlennya",
      correctIndex: 4,
      options: [
        {
          en: "If my brother will receive a gift for his birthday, he will text me.",
          pron: "if may BRAdır vil riSİİV ı gift foor hiz BÖRTdey, hii vil tekst mii",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If my brother receives') kullanılmalıdır."
        },
        {
          en: "If my brother receive a gift for his birthday, he will text me.",
          pron: "if may BRAdır riSİİV ı gift foor hiz BÖRTdey, hii vil tekst mii",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'my brother' tekil özne ('he') olduğu için Geniş Zamanda fiile '-s' takısı ('receives') eklenmelidir."
        },
        {
          en: "If my brother received a gift for his birthday, he will text me.",
          pron: "if may BRAdır riSİİVD ı gift foor hiz BÖRTdey, hii vil tekst mii",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Ana cümlede 'will text' varken 'If' kısmında geçmiş zaman ('received') kullanılmaz."
        },
        {
          en: "In case my brother receives a gift for his birthday, he texts me.",
          pron: "in keys may BRAdır riSİİVZ ı gift foor hiz BÖRTdey, hii teksts mii",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "Burada tedbir ('in case') değil doğrudan şarta bağlı gelecek eylemi ('If') vardır."
        },
        {
          en: "If my brother receives a gift for his birthday, he will text me.",
          pron: "if may BRAdır riSİİVZ ı gift foor hiz BÖRTdey, hii vil tekst mii",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        }
      ],
      expTR: "Gelecekteki gerçek bir koşul-sonuç eyleminde 'If + Geniş Zaman, will + V1' (First Conditional) kalıbı kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Use First Conditional ('If + Present Simple, will + base verb') for a real future action, adding '-s' for singular subjects.",
      expUA: "Для реальної майбутньої дії вживайте First Conditional ('If + Present Simple, will + V1'), додаючи '-s' в однині."
    },
    {
      level: "A2",
      sentenceType: "SECOND",
      category: "Second Conditional - Günlük Rutin ve Hayali Durum (If + V2, would + V1)",
      tr: "Komşum zaman bulsaydı bahçede egzersiz yapardı.",
      ua: "Якби́ моя́ сусі́дка знайшла́ час, вона́ б займа́лася спо́ртом у саду́.",
      uaPron: "yakBI moYA suSİDka znayŞLA ças, voNA b zayMAlasya SPORtom u saDU",
      correctIndex: 1,
      options: [
        {
          en: "If my neighbor would find time, she would exercise in the garden.",
          pron: "if may NEYbır vud faynd taym, şii vud EKsırsayz in dı GAARdın",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' konmaz; fiilin 2. hâli ('found') kullanılmalıdır."
        },
        {
          en: "If my neighbor found time, she would exercise in the garden.",
          pron: "if may NEYbır faund taym, şii vud EKsırsayz in dı GAARdın",
          tag: "Second Conditional",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "If my neighbor finds time, she would exercise in the garden.",
          pron: "if may NEYbır fayndz taym, şii vud EKsırsayz in dı GAARdın",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumdan bahsedildiği için 'If' kısmı Geniş Zaman ('finds') değil V2 ('found') olmalıdır."
        },
        {
          en: "If my neighbor found time, she will exercise in the garden.",
          pron: "if may NEYbır faund taym, şii vil EKsırsayz in dı GAARdın",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali durumlarda ana cümlede 'will' değil 'would' ('she would exercise') kullanılır."
        },
        {
          en: "Unless my neighbor found time, she would exercise in the garden.",
          pron: "anLES may NEYbır faund taym, şii vud EKsırsayz in dı GAARdın",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bulmasaydı anlamı verir ve cümlenin mantığını tamamen tersine çevirir."
        }
      ],
      expTR: "Şu anki gerçeğin aksini hayal ederken Second Conditional ('If + V2, would + V1') kalıbı kullanılır; 'find' fiilinin 2. hâli 'found' şeklindedir.",
      expEN: "Use Second Conditional ('If + Past Simple, would + base verb') for unreal present situations; the past form of 'find' is 'found'.",
      expUA: "Вживайте Second Conditional ('If + Past Simple, would + V1') для уявних ситуацій; минула форма дієслова 'find' — 'found'."
    },
    {
      level: "A2",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - İletişim ve Sorun Çözme (will + V1 + unless + V1)",
      tr: "Sen bana söylemezsen kimse sorunu anlamayacak.",
      ua: "Ніхто́ не зрозумі́є пробле́му, якщо́ ти не ска́жеш мені́.",
      uaPron: "nihTO ne zrozuMİye probLEmu, yakŞÇO tı ne SKAjeş meNİ",
      correctIndex: 3,
      options: [
        {
          en: "Nobody will understand the problem unless you don't tell me.",
          pron: "NOUbadi vil andırSTEND dı PRABlım anLES yuu dount tel mii",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (söylemezsen) anlamındadır; aynı cümlecikte tekrar 'don't' kullanılmaz."
        },
        {
          en: "Nobody will understand the problem unless you will tell me.",
          pron: "NOUbadi vil andırSTEND dı PRABlım anLES yuu vil tel mii",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('tell') kullanılmalıdır."
        },
        {
          en: "Nobody will understand the problem in case you tell me.",
          pron: "NOUbadi vil andırSTEND dı PRABlım in keys yuu tel mii",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' söylersen diye anlamı verir ve cümle mantığını bozar; doğrusu 'unless' (söylemezsen) olmalıdır."
        },
        {
          en: "Nobody will understand the problem unless you tell me.",
          pron: "NOUbadi vil andırSTEND dı PRABlım anLES yuu tel mii",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "Nobody understands the problem unless you told me.",
          pron: "NOUbadi andırSTENDZ dı PRABlım anLES yuu tould mii",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecekteki bir durumda ana cümle 'will understand' ile, 'unless' kısmı ise Geniş Zaman ('tell') ile kurulur."
        }
      ],
      expTR: "'Unless + olumlu fiil' ('unless you tell me'), 'if you don't tell me' (bana söylemezsen) anlamını verir ve tekrar olumsuzluk eki almaz.",
      expEN: "'Unless + affirmative verb' ('unless you tell me') means 'if you don't tell me' and never takes a negative verb.",
      expUA: "'Unless + стверджувальне дієслово' ('unless you tell me') означає «якщо ти не скажеш мені» і не вживається із запереченням."
    },
    {
      level: "A2",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Tatil ve Hava Durumu Tedbiri (Emir Kipi + in case + V1)",
      tr: "Tatilde kar yağar diye giysiler ve ayakkabılar hazırla (paketle).",
      ua: "Спаку́й о́дяг і взуття́ на ви́падок, якщо́ у відпу́стці пі́де сніг.",
      uaPron: "spaKUY Odyah i vzutTYA na VIpadok, yakŞÇO u vidPUSTtsi Pİde snih",
      correctIndex: 0,
      options: [
        {
          en: "Pack clothes and shoes in case it snows on vacation.",
          pron: "pek kloudz end şuuz in keys it snouz on veyKEYşın",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "Pack clothes and shoes in case it will snow on vacation.",
          pron: "pek kloudz end şuuz in keys it vil snou on veyKEYşın",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('snows') gereklidir."
        },
        {
          en: "Pack clothes and shoes unless it snows on vacation.",
          pron: "pek kloudz end şuuz anLES it snouz on veyKEYşın",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' kar yağmazsa hazırla anlamı verir; tedbir ('kar yağar diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Pack clothes and shoes in case it snow on vacation.",
          pron: "pek kloudz end şuuz in keys it snou on veyKEYşın",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'it' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('snows') eklenmelidir."
        },
        {
          en: "Pack clothes and shoes in case it snowed on vacation.",
          pron: "pek kloudz end şuuz in keys it snoud on veyKEYşın",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan önlemlerde 'in case' sonrasında geçmiş zaman ('snowed') kullanılmaz."
        }
      ],
      expTR: "Kar yağması ihtimaline karşı önceden hazırlık yaparken 'in case + Geniş Zaman' ('in case it snows') kalıbı kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Use 'in case + Present Simple' ('in case it snows') when packing in advance for possible snow, adding '-s' after 'it'.",
      expUA: "Вживайте 'in case + Present Simple' ('in case it snows'), коли готуєтеся заздалегідь на випадок снігу, додаючи '-s' після 'it'."
    },
    {
      level: "A2",
      sentenceType: "SECOND",
      category: "Second Conditional - Wh- Sorusu (What would you order if...)",
      tr: "Kafede arkadaşlarınla sohbet etseydin ne sipariş ederdin?",
      ua: "Що б ти замо́вив, якби́ поспілкува́вся з дру́зями в кафе́?",
      uaPron: "şço b tı zaMOvıv, yakBI pospilkuVAVsya z DRUzyamı v kaFE",
      correctIndex: 2,
      options: [
        {
          en: "What would you order if you would chat with your friends at the cafe?",
          pron: "vat vud yuu OORdır if yuu vud çet vid yor frendz et dı kaFEY",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' gelmez; fiilin 2. hâli ('chatted') kullanılmalıdır."
        },
        {
          en: "What will you order if you chatted with your friends at the cafe?",
          pron: "vat vil yuu OORdır if yuu ÇEtıd vid yor frendz et dı kaFEY",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'If' tarafı V2 ('chatted') iken soru kısmı 'will' değil 'would' ile sorulmalıdır."
        },
        {
          en: "What would you order if you chatted with your friends at the cafe?",
          pron: "vat vud yuu OORdır if yuu ÇEtıd vid yor frendz et dı kaFEY",
          tag: "Second Conditional (Wh- Soru)",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "What you would order if you chatted with your friends at the cafe?",
          pron: "vat yuu vud OORdır if yuu ÇEtıd vid yor frendz et dı kaFEY",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'would' yardımcı fiili 'you' öznesinden önce gelmelidir ('What would you order')."
        },
        {
          en: "What would you order if you chat with your friends at the cafe?",
          pron: "vat vud yuu OORdır if yuu çet vid yor frendz et dı kaFEY",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumu sorarken ('would you order') 'If' kısmı Geniş Zaman ('chat') değil V2 ('chatted') olmalıdır."
        }
      ],
      expTR: "Hayali bir durumu soran Second Conditional Wh- sorularında 'What + would + özne + V1 + if + V2?' dizilimi kullanılır.",
      expEN: "In Second Conditional Wh- questions, use 'What + would + subject + base verb + if + Past Simple (V2)?'.",
      expUA: "У спеціальних питаннях Second Conditional вживайте 'What + would + підмет + V1 + if + Past Simple (V2)?'."
    },
// ========================================================================
    // A2 SEVİYESİ EK SORULAR — PAKET 7 (SORULAR: 31 - 35 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "ZERO_FIRST",
      category: "Zero Conditional - Ulaşım ve Otel Düzeni (If + V1, V1)",
      tr: "Şoför arabayı durdurursa misafirler otelde bekler.",
      ua: "Якщо́ воді́й зупиня́є маши́ну, го́сті чека́ють у готе́лі.",
      uaPron: "yakŞÇO voDİY zupıNYAye maŞInu, HOSti çeKAyut u hoTEli",
      correctIndex: 1,
      options: [
        {
          en: "If the driver will stop the car, the guests wait at the hotel.",
          pron: "if dı DRAYvır vil stap dı kaar, dı gests veyt et dı houTEL",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If the driver stops') kullanılmalıdır."
        },
        {
          en: "If the driver stops the car, the guests wait at the hotel.",
          pron: "if dı DRAYvır staps dı kaar, dı gests veyt et dı houTEL",
          tag: "Zero Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "If the driver stop the car, the guests wait at the hotel.",
          pron: "if dı DRAYvır stap dı kaar, dı gests veyt et dı houTEL",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the driver' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('stops') eklenmelidir."
        },
        {
          en: "If the driver stopped the car, the guests wait at the hotel.",
          pron: "if dı DRAYvır stapt dı kaar, dı gests veyt et dı houTEL",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Her zaman geçerli genel bir kural (Zero Conditional) anlatılırken geçmiş zaman ('stopped') kullanılmaz."
        },
        {
          en: "Unless the driver stops the car, the guests wait at the hotel.",
          pron: "anLES dı DRAYvır staps dı kaar, dı gests veyt et dı houTEL",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' durdurmazsa anlamı verir ve cümlenin mantığını tamamen tersine çevirir."
        }
      ],
      expTR: "Her zaman geçerli kuralları anlatırken her iki tarafta da Geniş Zaman ('stops ... wait') kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Use Present Simple in both clauses ('stops ... wait') for general routines, adding '-s' for singular subjects.",
      expUA: "Для загальних правил вживайте Present Simple в обох частинах ('stops ... wait'), додаючи '-s' в однині."
    },
    {
      level: "A2",
      sentenceType: "SECOND",
      category: "Second Conditional - İş ve Yaşam Planı (If + V2, would + V1)",
      tr: "Amcam bir iş bulsaydı şehirde bir daire satın alırdı.",
      ua: "Якби́ мій дя́дько знайшо́в робо́ту, він би купи́в кварти́ру в мі́сті.",
      uaPron: "yakBI miy DYADko znayŞOV roBOtu, vin bı kuPIV kvarTIru v MİSti",
      correctIndex: 3,
      options: [
        {
          en: "If my uncle would find a job, he would buy an apartment in the city.",
          pron: "if may ANkıl vud faynd ı cab, hii vud bay en ıPAARTmınt in dı Sİti",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' konmaz; fiilin 2. hâli ('found') kullanılmalıdır."
        },
        {
          en: "If my uncle finds a job, he would buy an apartment in the city.",
          pron: "if may ANkıl fayndz ı cab, hii vud bay en ıPAARTmınt in dı Sİti",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumdan bahsedildiği için 'If' kısmı Geniş Zaman ('finds') değil V2 ('found') olmalıdır."
        },
        {
          en: "If my uncle found a job, he will buy an apartment in the city.",
          pron: "if may ANkıl faund ı cab, hii vil bay en ıPAARTmınt in dı Sİti",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali durumlarda ana cümlede 'will' değil 'would' ('he would buy') kullanılır."
        },
        {
          en: "If my uncle found a job, he would buy an apartment in the city.",
          pron: "if may ANkıl faund ı cab, hii vud bay en ıPAARTmınt in dı Sİti",
          tag: "Second Conditional",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "Unless my uncle found a job, he would buy an apartment in the city.",
          pron: "anLES may ANkıl faund ı cab, hii vud bay en ıPAARTmınt in dı Sİti",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bulmasaydı anlamı verir ve cümlenin mantığını tamamen tersine çevirir."
        }
      ],
      expTR: "Şu anki gerçeğin aksini hayal ederken Second Conditional ('If + V2, would + V1') kalıbı kullanılır; 'find' fiilinin 2. hâli 'found' şeklindedir.",
      expEN: "Use Second Conditional ('If + Past Simple, would + base verb') for imaginary situations; the past form of 'find' is 'found'.",
      expUA: "Вживайте Second Conditional ('If + Past Simple, would + V1') для уявних ситуацій; минула форма дієслова 'find' — 'found'."
    },
    {
      level: "A2",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - İletişim ve Hatırlama (will + V1 + unless + V1)",
      tr: "Kız kardeşim e-postayı hatırlamazsa arkadaşına mesaj atacak.",
      ua: "Моя́ сестра́ напи́ше повідо́млення своє́му дру́гові, якщо́ не згада́є електро́нний лист.",
      uaPron: "moYA sestRA naPIşe poviDOMlennya svoYEmu DRUhovi, yakŞÇO ne zhaDAye elektRONnıy lıst",
      correctIndex: 0,
      options: [
        {
          en: "My sister will text her friend unless she remembers the email.",
          pron: "may SİStır vil tekst hör frend anLES şii riMEMbırz di İİmeyl",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "My sister will text her friend unless she doesn't remember the email.",
          pron: "may SİStır vil tekst hör frend anLES şii DAzınt riMEMbır di İİmeyl",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (hatırlamazsa) anlamındadır; aynı cümlecikte tekrar 'doesn't' kullanılmaz."
        },
        {
          en: "My sister will text her friend unless she will remember the email.",
          pron: "may SİStır vil tekst hör frend anLES şii vil riMEMbır di İİmeyl",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('remembers') kullanılmalıdır."
        },
        {
          en: "My sister will text her friend unless she remember the email.",
          pron: "may SİStır vil tekst hör frend anLES şii riMEMbır di İİmeyl",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'she' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('remembers') eklenmelidir."
        },
        {
          en: "My sister will text her friend in case she remembers the email.",
          pron: "may SİStır vil tekst hör frend in keys şii riMEMbırz di İİmeyl",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' hatırlarsa diye anlamı verir ve cümlenin anlamını bozar; doğrusu 'unless' (hatırlamazsa) olmalıdır."
        }
      ],
      expTR: "'Unless + tekil özne + fiil(-s)' ('unless she remembers'), olumsuz bir şartı olumlu fiil yapısıyla ifade eder.",
      expEN: "'Unless + singular subject + verb(-s)' ('unless she remembers') states a negative condition using an affirmative verb.",
      expUA: "'Unless + однина + дієслово(-s)' ('unless she remembers') передає заперечну умову за допомогою стверджувальної форми."
    },
    {
      level: "A2",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Tatil Hazırlığı Tedbiri (Emir Kipi + in case + V1)",
      tr: "Tatilde yağmur yağar diye çantana ilaç ve ceket koy.",
      ua: "Поклади́ лі́ки та ку́ртку в су́мку на ви́падок, якщо́ у відпу́стці пі́де дощ.",
      uaPron: "poklaDI Lİkı ta KURTku v SUMku na VIpadok, yakŞÇO u vidPUSTtsi Pİde doşç",
      correctIndex: 4,
      options: [
        {
          en: "Put medicine and a jacket in your bag in case it will rain on vacation.",
          pron: "put MEdısın end ı CEkıt in yor beg in keys it vil reyn on veyKEYşın",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('rains') gereklidir."
        },
        {
          en: "Put medicine and a jacket in your bag unless it rains on vacation.",
          pron: "put MEdısın end ı CEkıt in yor beg anLES it reynz on veyKEYşın",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' yağmur yağmazsa koy anlamı verir; tedbir ('yağar diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Put medicine and a jacket in your bag in case it rain on vacation.",
          pron: "put MEdısın end ı CEkıt in yor beg in keys it reyn on veyKEYşın",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'it' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('rains') eklenmelidir."
        },
        {
          en: "Put medicine and a jacket in your bag in case it rained on vacation.",
          pron: "put MEdısın end ı CEkıt in yor beg in keys it reynd on veyKEYşın",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan önlemlerde 'in case' sonrasında geçmiş zaman ('rained') kullanılmaz."
        },
        {
          en: "Put medicine and a jacket in your bag in case it rains on vacation.",
          pron: "put MEdısın end ı CEkıt in yor beg in keys it reynz on veyKEYşın",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        }
      ],
      expTR: "Yağmur yağması ihtimaline karşı önceden hazırlık yaparken 'in case + Geniş Zaman' ('in case it rains') kalıbı kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Use 'in case + Present Simple' ('in case it rains') when packing in advance for possible rain, adding '-s' after 'it'.",
      expUA: "Вживайте 'in case + Present Simple' ('in case it rains'), коли готуєтеся заздалегідь на випадок дощу, додаючи '-s' після 'it'."
    },
    {
      level: "A2",
      sentenceType: "SECOND",
      category: "Second Conditional - Wh- Yer Sorusu (Where would you visit if...)",
      tr: "Tatilde seyahat etseydin nereyi ziyaret ederdin?",
      ua: "Яке́ мі́сце ти б відві́дав, якби́ подорожува́в у відпу́стці?",
      uaPron: "yaKE MİStse tı b vidVİdav, yakBI podorojuVAV u vidPUSTtsi",
      correctIndex: 2,
      options: [
        {
          en: "Where would you visit if you would travel on vacation?",
          pron: "veer vud yuu Vİzıt if yuu vud TREvıl on veyKEYşın",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' gelmez; fiilin 2. hâli ('traveled') kullanılmalıdır."
        },
        {
          en: "Where will you visit if you traveled on vacation?",
          pron: "veer vil yuu Vİzıt if yuu TREvıld on veyKEYşın",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'If' tarafı V2 ('traveled') iken soru kısmı 'will' değil 'would' ile sorulmalıdır."
        },
        {
          en: "Where would you visit if you traveled on vacation?",
          pron: "veer vud yuu Vİzıt if yuu TREvıld on veyKEYşın",
          tag: "Second Conditional (Wh- Soru)",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "Where you would visit if you traveled on vacation?",
          pron: "veer yuu vud Vİzıt if yuu TREvıld on veyKEYşın",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'would' yardımcı fiili 'you' öznesinden önce gelmelidir ('Where would you visit')."
        },
        {
          en: "Where would you visit if you travel on vacation?",
          pron: "veer vud yuu Vİzıt if yuu TREvıl on veyKEYşın",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumu sorarken ('would you visit') 'If' kısmı Geniş Zaman ('travel') değil V2 ('traveled') olmalıdır."
        }
      ],
      expTR: "Hayali bir durumu soran Second Conditional Wh- sorularında 'Where + would + özne + V1 + if + V2?' dizilimi kullanılır.",
      expEN: "In Second Conditional Wh- questions, use 'Where + would + subject + base verb + if + Past Simple (V2)?'.",
      expUA: "У спеціальних питаннях Second Conditional вживайте 'Where + would + підмет + V1 + if + Past Simple (V2)?'."
    },
// ========================================================================
    // A2 SEVİYESİ EK SORULAR — PAKET 8 (SORULAR: 36 - 40 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Sınav Sonrası Kutlama (If + V1, will + V1)",
      tr: "Kuzenim sınavını bitirirse bahçede bir parti vereceğiz.",
      ua: "Якщо́ моя́ кузи́на закі́нчить свій і́спит, ми влашту́ємо вечі́рку в саду́.",
      uaPron: "yakŞÇO moYA kuZIna zaKİNçıt sviy İSpıt, mı vlaşTUyemo veÇİRku v saDU",
      correctIndex: 4,
      options: [
        {
          en: "If my cousin will finish her exam, we will have a party in the garden.",
          pron: "if may KAzın vil Fİniş hör igZEM, vii vil hev ı PAARti in dı GAARdın",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If my cousin finishes') kullanılmalıdır."
        },
        {
          en: "If my cousin finish her exam, we will have a party in the garden.",
          pron: "if may KAzın Fİniş hör igZEM, vii vil hev ı PAARti in dı GAARdın",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'my cousin' tekil özne olduğu için Geniş Zamanda fiile '-es' takısı ('finishes') eklenmelidir."
        },
        {
          en: "If my cousin finished her exam, we will have a party in the garden.",
          pron: "if may KAzın Fİnişt hör igZEM, vii vil hev ı PAARti in dı GAARdın",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Ana cümlede 'will have' varken 'If' kısmında geçmiş zaman ('finished') kullanılmaz."
        },
        {
          en: "In case my cousin finishes her exam, we have a party in the garden.",
          pron: "in keys may KAzın Fİnişız hör igZEM, vii hev ı PAARti in dı GAARdın",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "Burada tedbir ('in case') değil doğrudan şarta bağlı gelecek planı ('If') vardır."
        },
        {
          en: "If my cousin finishes her exam, we will have a party in the garden.",
          pron: "if may KAzın Fİnişız hör igZEM, vii vil hev ı PAARti in dı GAARdın",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        }
      ],
      expTR: "Gelecekteki gerçek bir şarta bağlı kutlama planında 'If + Geniş Zaman, will + V1' (First Conditional) kalıbı kullanılır; tekil öznede fiil '-es' alır.",
      expEN: "Use First Conditional ('If + Present Simple, will + base verb') for a real future plan, adding '-es' for singular subjects.",
      expUA: "Для реального плану на майбутнє вживайте First Conditional ('If + Present Simple, will + V1'), додаючи '-es' в однині."
    },
    {
      level: "A2",
      sentenceType: "SECOND",
      category: "Second Conditional - Tatil ve Konaklama (If + V2, would + V1)",
      tr: "Teyzem tatilde seyahat etseydi bir otelde kalırdı.",
      ua: "Якби́ моя́ ті́тка подорожува́ла на свя́та, вона́ б зупини́лася в готе́лі.",
      uaPron: "yakBI moYA TİTka podorojuVAla na SVYAta, voNA b zupıNIlasya v hoTEli",
      correctIndex: 0,
      options: [
        {
          en: "If my aunt traveled on holiday, she would stay at a hotel.",
          pron: "if may ent TREvıld on HAldey, şii vud stey et ı houTEL",
          tag: "Second Conditional",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "If my aunt would travel on holiday, she would stay at a hotel.",
          pron: "if may ent vud TREvıl on HAldey, şii vud stey et ı houTEL",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' konmaz; fiilin 2. hâli ('traveled') kullanılmalıdır."
        },
        {
          en: "If my aunt travels on holiday, she would stay at a hotel.",
          pron: "if may ent TREvılz on HAldey, şii vud stey et ı houTEL",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumdan bahsedildiği için 'If' kısmı Geniş Zaman ('travels') değil V2 ('traveled') olmalıdır."
        },
        {
          en: "If my aunt traveled on holiday, she will stay at a hotel.",
          pron: "if may ent TREvıld on HAldey, şii vil stey et ı houTEL",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali durumlarda ana cümlede 'will' değil 'would' ('she would stay') kullanılır."
        },
        {
          en: "Unless my aunt traveled on holiday, she would stay at a hotel.",
          pron: "anLES may ent TREvıld on HAldey, şii vud stey et ı houTEL",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' seyahat etmeseydi anlamı verir ve cümlenin mantığını tamamen tersine çevirir."
        }
      ],
      expTR: "Gerçekleşmemiş hayali bir durumu anlatırken Second Conditional ('If + V2, would + V1') kalıbı kullanılır.",
      expEN: "Use Second Conditional ('If + Past Simple, would + base verb') to describe an imaginary situation.",
      expUA: "Вживайте Second Conditional ('If + Past Simple, would + V1'), щоб описати уявну ситуацію."
    },
    {
      level: "A2",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Otobüs Yolculuğu (will not + V1 + unless + V1)",
      tr: "Şoför durmazsa turistler otobüsten ayrılmayacak (inmeyecek).",
      ua: "Тури́сти не ви́йдуть з авто́буса, якщо́ воді́й не зупи́ниться.",
      uaPron: "tuRIStı ne VIYdut z avTObusa, yakŞÇO voDİY ne zuPInıtsya",
      correctIndex: 2,
      options: [
        {
          en: "The tourists will not leave the bus unless the driver doesn't stop.",
          pron: "dı TUUrısts vil nat liiv dı bas anLES dı DRAYvır DAzınt stap",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (durmazsa) anlamındadır; aynı cümlecikte tekrar 'doesn't' kullanılmaz."
        },
        {
          en: "The tourists will not leave the bus unless the driver will stop.",
          pron: "dı TUUrısts vil nat liiv dı bas anLES dı DRAYvır vil stap",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('stops') kullanılmalıdır."
        },
        {
          en: "The tourists will not leave the bus unless the driver stops.",
          pron: "dı TUUrısts vil nat liiv dı bas anLES dı DRAYvır staps",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "The tourists will not leave the bus unless the driver stop.",
          pron: "dı TUUrısts vil nat liiv dı bas anLES dı DRAYvır stap",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the driver' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('stops') eklenmelidir."
        },
        {
          en: "The tourists will not leave the bus in case the driver stops.",
          pron: "dı TUUrısts vil nat liiv dı bas in keys dı DRAYvır staps",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' durursa diye anlamı verir ve cümlenin anlamını bozar; doğrusu 'unless' (durmazsa) olmalıdır."
        }
      ],
      expTR: "'Unless + tekil özne + fiil(-s)' ('unless the driver stops'), olumsuz bir şartı olumlu fiil yapısıyla ifade eder.",
      expEN: "'Unless + singular subject + verb(-s)' ('unless the driver stops') states a negative condition using an affirmative verb.",
      expUA: "'Unless + однина + дієслово(-s)' ('unless the driver stops') передає заперечну умову за допомогою стверджувальної форми."
    },
    {
      level: "A2",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - İletişim Tedbiri (Emir Kipi + in case + V1)",
      tr: "Biri e-posta gönderir diye telefonunu yanında al.",
      ua: "Візьми́ свій телефо́н із собо́ю на ви́падок, якщо́ хтось наді́шле електро́нного листа́.",
      uaPron: "vizMI sviy teleFON iz soBOyu na VIpadok, yakŞÇO htos naDİŞle elektRONnoho lısTA",
      correctIndex: 1,
      options: [
        {
          en: "Take your phone with you in case someone will send an email.",
          pron: "teyk yor foun vid yuu in keys SAMvan vil send en İİmeyl",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('sends') gereklidir."
        },
        {
          en: "Take your phone with you in case someone sends an email.",
          pron: "teyk yor foun vid yuu in keys SAMvan sendz en İİmeyl",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "Take your phone with you unless someone sends an email.",
          pron: "teyk yor foun vid yuu anLES SAMvan sendz en İİmeyl",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' göndermezse al anlamı verir; tedbir ('gönderir diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Take your phone with you in case someone send an email.",
          pron: "teyk yor foun vid yuu in keys SAMvan send en İİmeyl",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'someone' tekil özne kabul edildiği için Geniş Zamanda fiile '-s' takısı ('sends') eklenmelidir."
        },
        {
          en: "Take your phone with you in case someone sent an email.",
          pron: "teyk yor foun vid yuu in keys SAMvan sent en İİmeyl",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan önlemlerde 'in case' sonrasında geçmiş zaman ('sent') kullanılmaz."
        }
      ],
      expTR: "Gelecekteki bir e-posta ihtimaline karşı önceden tedbir alırken 'in case + Geniş Zaman' ('in case someone sends') kalıbı kullanılır; 'someone' tekil olduğu için fiil '-s' alır.",
      expEN: "Use 'in case + Present Simple' ('in case someone sends') when taking a precaution, adding '-s' after singular 'someone'.",
      expUA: "Вживайте 'in case + Present Simple' ('in case someone sends') для завчасної обережності, додаючи '-s' після 'someone'."
    },
    {
      level: "A2",
      sentenceType: "SECOND",
      category: "Second Conditional - Wh- Seçim Sorusu (Which movie would you watch if...)",
      tr: "Bir bilet alsaydın (edinseydin) hangi filmi izlerdin?",
      ua: "Яки́й фільм ти б подиви́вся, якби́ отри́мав квито́к?",
      uaPron: "yaKIY film tı b podıVIVsya, yakBI otRImav kvıTOK",
      correctIndex: 3,
      options: [
        {
          en: "Which movie would you watch if you would get a ticket?",
          pron: "viç MUUvi vud yuu vaç if yuu vud get ı Tİkıt",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' gelmez; fiilin 2. hâli ('got') kullanılmalıdır."
        },
        {
          en: "Which movie will you watch if you got a ticket?",
          pron: "viç MUUvi vil yuu vaç if yuu gat ı Tİkıt",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'If' tarafı V2 ('got') iken soru kısmı 'will' değil 'would' ile sorulmalıdır."
        },
        {
          en: "Which movie you would watch if you got a ticket?",
          pron: "viç MUUvi yuu vud vaç if yuu gat ı Tİkıt",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'would' yardımcı fiili 'you' öznesinden önce gelmelidir ('Which movie would you watch')."
        },
        {
          en: "Which movie would you watch if you got a ticket?",
          pron: "viç MUUvi vud yuu vaç if yuu gat ı Tİkıt",
          tag: "Second Conditional (Wh- Soru)",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "Which movie would you watch if you get a ticket?",
          pron: "viç MUUvi vud yuu vaç if yuu get ı Tİkıt",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumu sorarken ('would you watch') 'If' kısmı Geniş Zaman ('get') değil V2 ('got') olmalıdır."
        }
      ],
      expTR: "Hayali bir durumu soran Second Conditional Wh- sorularında 'Which + isim + would + özne + V1 + if + V2?' dizilimi kullanılır.",
      expEN: "In Second Conditional Wh- questions, use 'Which + noun + would + subject + base verb + if + Past Simple (V2)?'.",
      expUA: "У спеціальних питаннях Second Conditional вживайте 'Which + іменник + would + підмет + V1 + if + Past Simple (V2)?'."
    },
// ========================================================================
    // A2 SEVİYESİ EK SORULAR — PAKET 9 (SORULAR: 41 - 45 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Sağlık ve Dinlenme (If + V1, will + V1)",
      tr: "Kuzenim kendini yorgun (hasta) hissederse bugün evde dinlenecek.",
      ua: "Якщо́ мій кузе́н почува́тиметься пога́но, він відпочи́не вдо́ма сього́дні.",
      uaPron: "yakŞÇO miy kuZEN poçuVAtımetsya poHAno, vin vidpoÇIne VDOma syoHODni",
      correctIndex: 1,
      options: [
        {
          en: "If my cousin will feel sick, he will rest at home today.",
          pron: "if may KAzın vil fiil sik, hii vil rest et houm tıDEY",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If my cousin feels') kullanılmalıdır."
        },
        {
          en: "If my cousin feels sick, he will rest at home today.",
          pron: "if may KAzın fiilz sik, hii vil rest et houm tıDEY",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "If my cousin feel sick, he will rest at home today.",
          pron: "if may KAzın fiil sik, hii vil rest et houm tıDEY",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'my cousin' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('feels') eklenmelidir."
        },
        {
          en: "If my cousin felt sick, he will rest at home today.",
          pron: "if may KAzın felt sik, hii vil rest et houm tıDEY",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Ana cümlede 'will rest' varken 'If' kısmında geçmiş zaman ('felt') kullanılmaz."
        },
        {
          en: "In case my cousin feels sick, he rests at home today.",
          pron: "in keys may KAzın fiilz sik, hii rests et houm tıDEY",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "Burada tedbir ('in case') değil doğrudan şarta bağlı gelecek planı ('If') vardır."
        }
      ],
      expTR: "Gelecekteki gerçek bir şarta bağlı dinlenme planında 'If + Geniş Zaman, will + V1' (First Conditional) kalıbı kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Use First Conditional ('If + Present Simple, will + base verb') for a real future plan, adding '-s' for singular subjects.",
      expUA: "Для реального плану на майбутнє вживайте First Conditional ('If + Present Simple, will + V1'), додаючи '-s' в однині."
    },
    {
      level: "A2",
      sentenceType: "SECOND",
      category: "Second Conditional - Spor ve Hayali Durum (If + V2, would + V1)",
      tr: "Hava güzel olsaydı komşum parkta bisiklete binerdi.",
      ua: "Якби́ пого́да була́ га́рною, мій сусі́д поката́вся б на велосипе́ді в па́рку.",
      uaPron: "yakBI poHOda buLA HARnoyu, miy suSİD pokaTAVsya b na velosıPEdi v PARku",
      correctIndex: 3,
      options: [
        {
          en: "If the weather would be nice, my neighbor would ride a bicycle in the park.",
          pron: "if dı VEdır vud bii nays, may NEYbır vud rayd ı BAYsıkıl in dı paark",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' konmaz; geçmiş zaman ('was' veya 'were') kullanılmalıdır."
        },
        {
          en: "If the weather is nice, my neighbor would ride a bicycle in the park.",
          pron: "if dı VEdır iz nays, may NEYbır vud rayd ı BAYsıkıl in dı paark",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumdan bahsedildiği için 'If' kısmı Geniş Zaman ('is') değil geçmiş zaman ('was/were') olmalıdır."
        },
        {
          en: "If the weather was nice, my neighbor will ride a bicycle in the park.",
          pron: "if dı VEdır vaz nays, may NEYbır vil rayd ı BAYsıkıl in dı paark",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali durumlarda ana cümlede 'will' değil 'would' ('my neighbor would ride') kullanılır."
        },
        {
          en: "If the weather was nice, my neighbor would ride a bicycle in the park.",
          pron: "if dı VEdır vaz nays, may NEYbır vud rayd ı BAYsıkıl in dı paark",
          tag: "Second Conditional",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "Unless the weather was nice, my neighbor would ride a bicycle in the park.",
          pron: "anLES dı VEdır vaz nays, may NEYbır vud rayd ı BAYsıkıl in dı paark",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' güzel olmasaydı anlamı verir ve cümlenin mantığını tamamen tersine çevirir."
        }
      ],
      expTR: "Şu anki havanın aksini hayal ederken Second Conditional ('If + Past Simple, would + V1') kalıbı kullanılır.",
      expEN: "Use Second Conditional ('If + Past Simple, would + base verb') to imagine weather contrary to the present.",
      expUA: "Вживайте Second Conditional ('If + Past Simple, would + V1'), щоб уявити погоду, протилежну теперішній."
    },
    {
      level: "A2",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Sınıf ve Katılım (will not + V1 + unless + V1)",
      tr: "Öğrenciler öğretmenle konuşmazsa yeni oyunu öğrenmeyecekler.",
      ua: "У́чні не ви́вчать нову́ гру, якщо́ не погово́рять із вчи́телем.",
      uaPron: "UÇni ne VIVçat noVU hru, yakŞÇO ne pohoVOryat iz VÇItelem",
      correctIndex: 0,
      options: [
        {
          en: "The students will not learn the new game unless they talk to the teacher.",
          pron: "dı STYUUdınts vil nat lörn dı nyuu geym anLES dey took tu dı Tİİçır",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "The students will not learn the new game unless they don't talk to the teacher.",
          pron: "dı STYUUdınts vil nat lörn dı nyuu geym anLES dey dount took tu dı Tİİçır",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (konuşmazlarsa) anlamındadır; aynı cümlecikte tekrar 'don't' kullanılmaz."
        },
        {
          en: "The students will not learn the new game unless they will talk to the teacher.",
          pron: "dı STYUUdınts vil nat lörn dı nyuu geym anLES dey vil took tu dı Tİİçır",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('talk') kullanılmalıdır."
        },
        {
          en: "The students will not learn the new game in case they talk to the teacher.",
          pron: "dı STYUUdınts vil nat lörn dı nyuu geym in keys dey took tu dı Tİİçır",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' konuşurlarsa diye anlamı verir ve cümlenin anlamını bozar; doğrusu 'unless' (konuşmazlarsa) olmalıdır."
        },
        {
          en: "The students do not learn the new game unless they talked to the teacher.",
          pron: "dı STYUUdınts duu nat lörn dı nyuu geym anLES dey tookt tu dı Tİİçır",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecekteki bir kuralda ana cümle 'will not learn' ile, 'unless' kısmı ise Geniş Zaman ('talk') ile kurulur."
        }
      ],
      expTR: "'Unless + olumlu fiil' ('unless they talk'), 'if they don't talk' (konuşmazlarsa) anlamını verir ve tekrar olumsuzluk eki almaz.",
      expEN: "'Unless + affirmative verb' ('unless they talk') means 'if they don't talk' and never takes a negative verb.",
      expUA: "'Unless + стверджувальне дієслово' ('unless they talk') означає «якщо вони не поговорять» і не вживається із запереченням."
    },
    {
      level: "A2",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Doğum Günü ve Hediye Tedbiri (Emir Kipi + in case + V1)",
      tr: "Misafirlerden biri doğum günü kartını unutur diye fazladan bir mektup yaz.",
      ua: "Напиши́ додатко́вого листа́ на ви́падок, якщо́ хтось із госте́й забу́де віта́льну листі́вку.",
      uaPron: "napıŞI dodatKOvoho lısTA na VIpadok, yakŞÇO htos iz hosTEY zaBUde viTALnu lısTİVku",
      correctIndex: 4,
      options: [
        {
          en: "Write an extra letter in case one guest will forget the birthday card.",
          pron: "rayt en EKstra LEtır in keys van gest vil forGET dı BÖRTdey kaard",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('forgets') gereklidir."
        },
        {
          en: "Write an extra letter unless one guest forgets the birthday card.",
          pron: "rayt en EKstra LEtır anLES van gest forGETS dı BÖRTdey kaard",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' unutmazsa yaz anlamı verir; tedbir ('unutur diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Write an extra letter in case one guest forget the birthday card.",
          pron: "rayt en EKstra LEtır in keys van gest forGET dı BÖRTdey kaard",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'one guest' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('forgets') eklenmelidir."
        },
        {
          en: "Write an extra letter in case one guest forgot the birthday card.",
          pron: "rayt en EKstra LEtır in keys van gest forGAT dı BÖRTdey kaard",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan önlemlerde 'in case' sonrasında geçmiş zaman ('forgot') kullanılmaz."
        },
        {
          en: "Write an extra letter in case one guest forgets the birthday card.",
          pron: "rayt en EKstra LEtır in keys van gest forGETS dı BÖRTdey kaard",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        }
      ],
      expTR: "Birinin unutması ihtimaline karşı önceden tedbir alırken 'in case + Geniş Zaman' ('in case one guest forgets') kalıbı kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Use 'in case + Present Simple' ('in case one guest forgets') when taking a precaution, adding '-s' for singular subjects.",
      expUA: "Вживайте 'in case + Present Simple' ('in case one guest forgets') для завчасної обережності, додаючи '-s' в однині."
    },
    {
      level: "A2",
      sentenceType: "SECOND",
      category: "Second Conditional - Wh- Zaman Sorusu (When would you move if...)",
      tr: "Şehirde yeni bir iş bulsaydın yeni bir daireye ne zaman taşınırdın?",
      ua: "Коли́ б ти переї́хав у нову́ кварти́ру, якби́ знайшо́в нову́ робо́ту в мі́сті?",
      uaPron: "koLI b tı pereYİhav u noVU kvarTIru, yakBI znayŞOV noVU roBOtu v MİSti",
      correctIndex: 2,
      options: [
        {
          en: "When would you move to a new apartment if you would find a new job in the city?",
          pron: "ven vud yuu muuv tu ı nyuu ıPAARTmınt if yuu vud faynd ı nyuu cab in dı Sİti",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' gelmez; fiilin 2. hâli ('found') kullanılmalıdır."
        },
        {
          en: "When will you move to a new apartment if you found a new job in the city?",
          pron: "ven vil yuu muuv tu ı nyuu ıPAARTmınt if yuu faund ı nyuu cab in dı Sİti",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'If' tarafı V2 ('found') iken soru kısmı 'will' değil 'would' ile sorulmalıdır."
        },
        {
          en: "When would you move to a new apartment if you found a new job in the city?",
          pron: "ven vud yuu muuv tu ı nyuu ıPAARTmınt if yuu faund ı nyuu cab in dı Sİti",
          tag: "Second Conditional (Wh- Soru)",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "When you would move to a new apartment if you found a new job in the city?",
          pron: "ven yuu vud muuv tu ı nyuu ıPAARTmınt if yuu faund ı nyuu cab in dı Sİti",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'would' yardımcı fiili 'you' öznesinden önce gelmelidir ('When would you move')."
        },
        {
          en: "When would you move to a new apartment if you find a new job in the city?",
          pron: "ven vud yuu muuv tu ı nyuu ıPAARTmınt if yuu faynd ı nyuu cab in dı Sİti",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumu sorarken ('would you move') 'If' kısmı Geniş Zaman ('find') değil V2 ('found') olmalıdır."
        }
      ],
      expTR: "Hayali bir taşınma zamanını soran Second Conditional Wh- sorularında 'When + would + özne + V1 + if + V2?' dizilimi kullanılır.",
      expEN: "In Second Conditional Wh- questions, use 'When + would + subject + base verb + if + Past Simple (V2)?'.",
      expUA: "У спеціальних питаннях Second Conditional вживайте 'When + would + підмет + V1 + if + Past Simple (V2)?'."
    },
// ========================================================================
    // A2 SEVİYESİ EK SORULAR — PAKET 10 (SORULAR: 46 - 50 / A2 TAMAMLANDI!)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "ZERO_FIRST",
      category: "Zero Conditional - Restoran ve Hizmet Düzeni (If + V1, V1)",
      tr: "Misafirler restorana gelirse garson onlara su getirir.",
      ua: "Якщо́ го́сті прихо́дять до рестора́ну, офіціа́нт прино́сить їм во́ду.",
      uaPron: "yakŞÇO HOSti prıHOdyat do restoRAnu, ofitsiANT prıNOsıt yim VOdu",
      correctIndex: 4,
      options: [
        {
          en: "If guests will come to the restaurant, the waiter brings them water.",
          pron: "if gests vil kam tu dı REStırant, dı VEYtır bringz dem VOtır",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If guests come') kullanılmalıdır."
        },
        {
          en: "If guests come to the restaurant, the waiter bring them water.",
          pron: "if gests kam tu dı REStırant, dı VEYtır bring dem VOtır",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the waiter' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('brings') eklenmelidir."
        },
        {
          en: "If guests came to the restaurant, the waiter brings them water.",
          pron: "if gests keym tu dı REStırant, dı VEYtır bringz dem VOtır",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Her zaman geçerli bir hizmet kuralı (Zero Conditional) anlatılırken geçmiş zaman ('came') kullanılmaz."
        },
        {
          en: "Unless guests come to the restaurant, the waiter brings them water.",
          pron: "anLES gests kam tu dı REStırant, dı VEYtır bringz dem VOtır",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' gelmezlerse anlamı verir ve cümlenin mantığını tamamen tersine çevirir."
        },
        {
          en: "If guests come to the restaurant, the waiter brings them water.",
          pron: "if gests kam tu dı REStırant, dı VEYtır bringz dem VOtır",
          tag: "Zero Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        }
      ],
      expTR: "Her zaman geçerli kuralları anlatırken her iki tarafta da Geniş Zaman ('come ... brings') kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Use Present Simple in both clauses ('come ... brings') for regular service routines, adding '-s' for singular subjects.",
      expUA: "Для постійних правил обслуговування вживайте Present Simple в обох частинах ('come ... brings'), додаючи '-s' в однині."
    },
    {
      level: "A2",
      sentenceType: "SECOND",
      category: "Second Conditional - Tamirat ve Hafta Sonu Planı (If + V2, would + V1)",
      tr: "Amcam arabayı tamir etseydi hafta sonu şehre arabayla giderdik.",
      ua: "Якби́ мій дя́дько полаго́див маши́ну, ми б пої́хали в мі́сто на вихідни́х.",
      uaPron: "yakBI miy DYADko polaHOdıv maŞInu, mı b poYİhalı v MİSto na vıhidNIH",
      correctIndex: 0,
      options: [
        {
          en: "If my uncle fixed the car, we would drive to the city on the weekend.",
          pron: "if may ANkıl fikst dı kaar, vii vud drayv tu dı Sİti on dı VİİKend",
          tag: "Second Conditional",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "If my uncle would fix the car, we would drive to the city on the weekend.",
          pron: "if may ANkıl vud fiks dı kaar, vii vud drayv tu dı Sİti on dı VİİKend",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' konmaz; fiilin 2. hâli ('fixed') kullanılmalıdır."
        },
        {
          en: "If my uncle fixes the car, we would drive to the city on the weekend.",
          pron: "if may ANkıl FİKsız dı kaar, vii vud drayv tu dı Sİti on dı VİİKend",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumdan bahsedildiği için 'If' kısmı Geniş Zaman ('fixes') değil V2 ('fixed') olmalıdır."
        },
        {
          en: "If my uncle fixed the car, we will drive to the city on the weekend.",
          pron: "if may ANkıl fikst dı kaar, vii vil drayv tu dı Sİti on dı VİİKend",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali durumlarda ana cümlede 'will' değil 'would' ('we would drive') kullanılır."
        },
        {
          en: "Unless my uncle fixed the car, we would drive to the city on the weekend.",
          pron: "anLES may ANkıl fikst dı kaar, vii vud drayv tu dı Sİti on dı VİİKend",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' tamir etmeseydi anlamı verir ve cümlenin mantığını tamamen tersine çevirir."
        }
      ],
      expTR: "Şu anki gerçeğin aksini hayal ederken Second Conditional ('If + V2, would + V1') kalıbı kullanılır.",
      expEN: "Use Second Conditional ('If + Past Simple, would + base verb') to imagine a situation contrary to the present.",
      expUA: "Вживайте Second Conditional ('If + Past Simple, would + V1'), щоб уявити ситуацію, протилежну теперішній."
    },
    {
      level: "A2",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Alışveriş ve Akşam Yemeği (will not + V1 + unless + V1)",
      tr: "Süpermarkete bugün gitmezsek akşam yemeği için yiyeceğimiz olmayacak.",
      ua: "У нас не бу́де ї́жі на вече́рю, якщо́ ми не пі́демо в суперма́ркет сього́дні.",
      uaPron: "u nas ne BUde Yİji na veÇEryu, yakŞÇO mı ne Pİdemo v superMARket syoHODni",
      correctIndex: 2,
      options: [
        {
          en: "We will not have food for dinner unless we don't go to the supermarket today.",
          pron: "vii vil nat hev fuud foor Dİnır anLES vii dount gou tu dı SUUpırmaarkıt tıDEY",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (gitmezsek) anlamındadır; aynı cümlecikte tekrar 'don't' kullanılmaz."
        },
        {
          en: "We will not have food for dinner unless we will go to the supermarket today.",
          pron: "vii vil nat hev fuud foor Dİnır anLES vii vil gou tu dı SUUpırmaarkıt tıDEY",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('go') kullanılmalıdır."
        },
        {
          en: "We will not have food for dinner unless we go to the supermarket today.",
          pron: "vii vil nat hev fuud foor Dİnır anLES vii gou tu dı SUUpırmaarkıt tıDEY",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "We will not have food for dinner in case we go to the supermarket today.",
          pron: "vii vil nat hev fuud foor Dİnır in keys vii gou tu dı SUUpırmaarkıt tıDEY",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' gidersek diye anlamı verir ve cümlenin anlamını bozar; doğrusu 'unless' (gitmezsek) olmalıdır."
        },
        {
          en: "We do not have food for dinner unless we went to the supermarket today.",
          pron: "vii duu nat hev fuud foor Dİnır anLES vii vent tu dı SUUpırmaarkıt tıDEY",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecekteki bir uyarıda ana cümle 'will not have' ile, 'unless' kısmı ise Geniş Zaman ('go') ile kurulur."
        }
      ],
      expTR: "'Unless + olumlu fiil' ('unless we go'), 'if we don't go' (gitmezsek) anlamını verir ve tekrar olumsuzluk eki almaz.",
      expEN: "'Unless + affirmative verb' ('unless we go') means 'if we don't go' and never takes a negative verb.",
      expUA: "'Unless + стверджувальне дієслово' ('unless we go') означає «якщо ми не підемо» і не вживається із запереченням."
    },
    {
      level: "A2",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Havaalanı ve Seyahat Tedbiri (Emir Kipi + in case + V1)",
      tr: "Havaalanında birinin ihtiyacı olur diye yanına biraz para al.",
      ua: "Візьми́ з собо́ю тро́хи гро́шей на ви́падок, якщо́ вони́ кому́сь знадобля́ться в аеропорту́.",
      uaPron: "vizMI z soBOyu TROhı HROşey na VIpadok, yakŞÇO voNI koMUS znadobLYATsya v aeroPORtu",
      correctIndex: 1,
      options: [
        {
          en: "Take some money with you in case someone will need it at the airport.",
          pron: "teyk sam MAni vid yuu in keys SAMvan vil niid it et di EERport",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('needs') gereklidir."
        },
        {
          en: "Take some money with you in case someone needs it at the airport.",
          pron: "teyk sam MAni vid yuu in keys SAMvan niidz it et di EERport",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "Take some money with you unless someone needs it at the airport.",
          pron: "teyk sam MAni vid yuu anLES SAMvan niidz it et di EERport",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' ihtiyacı olmazsa al anlamı verir; tedbir ('ihtiyacı olur diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Take some money with you in case someone need it at the airport.",
          pron: "teyk sam MAni vid yuu in keys SAMvan niid it et di EERport",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'someone' tekil özne kabul edildiği için Geniş Zamanda fiile '-s' takısı ('needs') eklenmelidir."
        },
        {
          en: "Take some money with you in case someone needed it at the airport.",
          pron: "teyk sam MAni vid yuu in keys SAMvan Nİİdıd it et di EERport",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan önlemlerde 'in case' sonrasında geçmiş zaman ('needed') kullanılmaz."
        }
      ],
      expTR: "Yolculukta acil bir nakit ihtiyacına karşı önceden tedbir alırken 'in case + Geniş Zaman' ('in case someone needs it') kalıbı kullanılır; 'someone' tekil olduğu için fiil '-s' alır.",
      expEN: "Use 'in case + Present Simple' ('in case someone needs it') when taking a precaution, adding '-s' after singular 'someone'.",
      expUA: "Вживайте 'in case + Present Simple' ('in case someone needs it') для завчасної обережності, додаючи '-s' після 'someone'."
    },
    {
      level: "A2",
      sentenceType: "SECOND",
      category: "Second Conditional - Wh- Miktar Sorusu (How much money would you spend if...)",
      tr: "Tatilde bir otelde kalsaydın ne kadar para harcardın?",
      ua: "Скі́льки гро́шей ти б ви́тратив, якби́ зупини́вся в готе́лі у відпу́стці?",
      uaPron: "SKİLkı HROşey tı b VItratıv, yakBI zupıNIVsya v hoTEli u vidPUSTtsi",
      correctIndex: 3,
      options: [
        {
          en: "How much money would you spend if you would stay at a hotel on vacation?",
          pron: "hau maç MAni vud yuu spend if yuu vud stey et ı houTEL on veyKEYşın",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' gelmez; fiilin 2. hâli ('stayed') kullanılmalıdır."
        },
        {
          en: "How much money will you spend if you stayed at a hotel on vacation?",
          pron: "hau maç MAni vil yuu spend if yuu steyd et ı houTEL on veyKEYşın",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'If' tarafı V2 ('stayed') iken soru kısmı 'will' değil 'would' ile sorulmalıdır."
        },
        {
          en: "How much money you would spend if you stayed at a hotel on vacation?",
          pron: "hau maç MAni yuu vud spend if yuu steyd et ı houTEL on veyKEYşın",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'would' yardımcı fiili 'you' öznesinden önce gelmelidir ('How much money would you spend')."
        },
        {
          en: "How much money would you spend if you stayed at a hotel on vacation?",
          pron: "hau maç MAni vud yuu spend if yuu steyd et ı houTEL on veyKEYşın",
          tag: "Second Conditional (Wh- Soru)",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "How much money would you spend if you stay at a hotel on vacation?",
          pron: "hau maç MAni vud yuu spend if yuu stey et ı houTEL on veyKEYşın",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumu sorarken ('would you spend') 'If' kısmı Geniş Zaman ('stay') değil V2 ('stayed') olmalıdır."
        }
      ],
      expTR: "Hayali bir harcama miktarını soran Second Conditional Wh- sorularında 'How much + isim + would + özne + V1 + if + V2?' dizilimi kullanılır.",
      expEN: "In Second Conditional Wh- questions, use 'How much + noun + would + subject + base verb + if + Past Simple (V2)?'.",
      expUA: "У спеціальних питаннях Second Conditional вживайте 'How much + іменник + would + підмет + V1 + if + Past Simple (V2)?'."
    },
// ========================================================================
    // B1 SEVİYESİ EK SORULAR — PAKET 1 (SORULAR: 01 - 05 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Spor ve Antrenman Programı (If + V1, will + V1)",
      tr: "Antrenörüm yeni bir program önerirse takım arkadaşlarım stadyumda antrenman yapacak.",
      ua: "Якщо́ мій тре́нер запропону́є но́вий ро́зклад, мої́ това́риші по кома́нді тренува́тимуться на стадіо́ні.",
      uaPron: "yakŞÇO miy TREner zapropoNUye NOvıy ROZklad, moYİ toVArişi po koMANdi trenuVAtımutsya na stadiOni",
      correctIndex: 2,
      options: [
        {
          en: "If my coach will suggest a new schedule, my teammates will train at the stadium.",
          pron: "if may kouç vil sıgCEST ı nyuu SKEcuul, may TİİMmeyts vil treyn et dı STEYdiım",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If my coach suggests') kullanılmalıdır."
        },
        {
          en: "If my coach suggest a new schedule, my teammates will train at the stadium.",
          pron: "if may kouç sıgCEST ı nyuu SKEcuul, may TİİMmeyts vil treyn et dı STEYdiım",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'my coach' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('suggests') eklenmelidir."
        },
        {
          en: "If my coach suggests a new schedule, my teammates will train at the stadium.",
          pron: "if may kouç sıgCESTS ı nyuu SKEcuul, may TİİMmeyts vil treyn et dı STEYdiım",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "If my coach suggested a new schedule, my teammates will train at the stadium.",
          pron: "if may kouç sıgCEStıd ı nyuu SKEcuul, may TİİMmeyts vil treyn et dı STEYdiım",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Ana cümlede 'will train' varken 'If' kısmında geçmiş zaman ('suggested') kullanılmaz."
        },
        {
          en: "In case my coach suggests a new schedule, my teammates train at the stadium.",
          pron: "in keys may kouç sıgCESTS ı nyuu SKEcuul, may TİİMmeyts treyn et dı STEYdiım",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "Burada tedbir ('in case') değil doğrudan şarta bağlı gelecek planı ('If') vardır."
        }
      ],
      expTR: "Gelecekteki gerçek bir şarta bağlı takım planında 'If + Geniş Zaman, will + V1' (First Conditional) kalıbı kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Use First Conditional ('If + Present Simple, will + base verb') for a real future plan, adding '-s' for singular subjects.",
      expUA: "Для реального плану на майбутнє вживайте First Conditional ('If + Present Simple, will + V1'), додаючи '-s' в однині."
    },
    {
      level: "B1",
      sentenceType: "SECOND",
      category: "Second Conditional - Tamirat ve Ulaşım (If + V2, would + V1)",
      tr: "Tamirci bisikleti bugün tamir etseydi partnerim köprüden geçerdi.",
      ua: "Якби́ меха́нік полаго́див велосипе́д сього́дні, мій партне́р переї́хав би міст.",
      uaPron: "yakBI meHAnik polaHOdıv velosıPED syoHODni, miy partNER pereYİhav bı mist",
      correctIndex: 0,
      options: [
        {
          en: "If the mechanic repaired the bicycle today, my partner would cross the bridge.",
          pron: "if dı mıKEnik riPEIRD dı BAYsıkıl tıDEY, may PAARTnır vud kroos dı bric",
          tag: "Second Conditional",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "If the mechanic would repair the bicycle today, my partner would cross the bridge.",
          pron: "if dı mıKEnik vud riPEIR dı BAYsıkıl tıDEY, may PAARTnır vud kroos dı bric",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' konmaz; fiilin 2. hâli ('repaired') kullanılmalıdır."
        },
        {
          en: "If the mechanic repairs the bicycle today, my partner would cross the bridge.",
          pron: "if dı mıKEnik riPEIRZ dı BAYsıkıl tıDEY, may PAARTnır vud kroos dı bric",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumdan bahsedildiği için 'If' kısmı Geniş Zaman ('repairs') değil V2 ('repaired') olmalıdır."
        },
        {
          en: "If the mechanic repaired the bicycle today, my partner will cross the bridge.",
          pron: "if dı mıKEnik riPEIRD dı BAYsıkıl tıDEY, may PAARTnır vil kroos dı bric",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali durumlarda ana cümlede 'will' değil 'would' ('my partner would cross') kullanılır."
        },
        {
          en: "Unless the mechanic repaired the bicycle today, my partner would cross the bridge.",
          pron: "anLES dı mıKEnik riPEIRD dı BAYsıkıl tıDEY, may PAARTnır vud kroos dı bric",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' tamir etmeseydi anlamı verir ve cümlenin mantığını tamamen tersine çevirir."
        }
      ],
      expTR: "Şu anki gerçeğin aksini hayal ederken Second Conditional ('If + V2, would + V1') kalıbı kullanılır.",
      expEN: "Use Second Conditional ('If + Past Simple, would + base verb') to imagine a situation contrary to the present.",
      expUA: "Вживайте Second Conditional ('If + Past Simple, would + V1'), щоб уявити ситуацію, протилежну теперішній."
    },
    {
      level: "B1",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Ulaşım ve Zaman Çizelgesi (will + V1 + unless + V1)",
      tr: "Yolcular programı kontrol etmezlerse otobüsü kaçıracaklar.",
      ua: "Пасажи́ри запі́зняться на авто́бус, якщо́ не переві́рять ро́зклад.",
      uaPron: "pasaJIrı zaPİZnyatsya na avTObus, yakŞÇO ne pereVİryat ROZklad",
      correctIndex: 4,
      options: [
        {
          en: "The passengers will miss the bus unless they don't check the schedule.",
          pron: "dı PEsıncırz vil mis dı bas anLES dey dount çek dı SKEcuul",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (kontrol etmezlerse) anlamındadır; aynı cümlecikte tekrar 'don't' kullanılmaz."
        },
        {
          en: "The passengers will miss the bus unless they will check the schedule.",
          pron: "dı PEsıncırz vil mis dı bas anLES dey vil çek dı SKEcuul",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('check') kullanılmalıdır."
        },
        {
          en: "The passengers will miss the bus in case they check the schedule.",
          pron: "dı PEsıncırz vil mis dı bas in keys dey çek dı SKEcuul",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' kontrol ederlerse diye anlamı verir ve cümle mantığını bozar; doğrusu 'unless' (etmezlerse) olmalıdır."
        },
        {
          en: "The passengers would miss the bus unless they checked the schedule.",
          pron: "dı PEsıncırz vud mis dı bas anLES dey çekt dı SKEcuul",
          tag: "Zıt Yapı (Second Cond.)",
          tagClass: "kt-trap",
          whyNotTR: "Cümle hayali bir senaryo değil, gerçek bir gelecek uyarısıdır ('will miss ... unless they check')."
        },
        {
          en: "The passengers will miss the bus unless they check the schedule.",
          pron: "dı PEsıncırz vil mis dı bas anLES dey çek dı SKEcuul",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        }
      ],
      expTR: "'Unless + olumlu fiil' ('unless they check'), 'if they don't check' (kontrol etmezlerse) anlamını verir ve tekrar olumsuzluk eki almaz.",
      expEN: "'Unless + affirmative verb' ('unless they check') means 'if they don't check' and never takes a negative verb.",
      expUA: "'Unless + стверджувальне дієслово' ('unless they check') означає «якщо вони не перевірять» і не вживається із запереченням."
    },
    {
      level: "B1",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Alışveriş ve Fiş Tedbiri (Emir Kipi + in case + V1)",
      tr: "Müşteri şikayet eder diye fişi cüzdanına koy.",
      ua: "Поклади́ чек у гамане́ць на ви́падок, якщо́ кліє́нт поска́ржиться.",
      uaPron: "poklaDI çek u hamaNETS na VIpadok, yakŞÇO kliYENT posKARjıtsya",
      correctIndex: 1,
      options: [
        {
          en: "Put the receipt in your wallet in case the customer will complain.",
          pron: "put dı riSİİT in yor VAlıt in keys dı KAStımır vil kımPLEYN",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('complains') gereklidir."
        },
        {
          en: "Put the receipt in your wallet in case the customer complains.",
          pron: "put dı riSİİT in yor VAlıt in keys dı KAStımır kımPLEYNZ",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "Put the receipt in your wallet unless the customer complains.",
          pron: "put dı riSİİT in yor VAlıt anLES dı KAStımır kımPLEYNZ",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' şikayet etmezse koy anlamı verir; tedbir ('şikayet eder diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Put the receipt in your wallet in case the customer complain.",
          pron: "put dı riSİİT in yor VAlıt in keys dı KAStımır kımPLEYN",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the customer' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('complains') eklenmelidir."
        },
        {
          en: "Put the receipt in your wallet in case the customer complained.",
          pron: "put dı riSİİT in yor VAlıt in keys dı KAStımır kımPLEYND",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan önlemlerde 'in case' sonrasında geçmiş zaman ('complained') kullanılmaz."
        }
      ],
      expTR: "Olası bir şikayete karşı önceden tedbir alırken 'in case + Geniş Zaman' ('in case the customer complains') kalıbı kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Use 'in case + Present Simple' ('in case the customer complains') when taking a precaution, adding '-s' for singular subjects.",
      expUA: "Вживайте 'in case + Present Simple' ('in case the customer complains') для завчасної обережності, додаючи '-s' в однині."
    },
    {
      level: "B1",
      sentenceType: "SECOND",
      category: "Second Conditional - Wh- Sorusu (What would... suggest if...)",
      tr: "Müdür projeyi iptal etseydi iş arkadaşın ne önerirdi?",
      ua: "Що б запропонува́в твій коле́га, якби́ ме́неджер скасува́в проє́кт?",
      uaPron: "şço b zapropoNuVAV tviy koLEha, yakBI MEnejer skasuVAV proYEKT",
      correctIndex: 3,
      options: [
        {
          en: "What would your colleague suggest if the manager would cancel the project?",
          pron: "vat vud yor KAliig sıgCEST if dı MEnıcır vud KENsıl dı PRACekt",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' gelmez; fiilin 2. hâli ('canceled') kullanılmalıdır."
        },
        {
          en: "What will your colleague suggest if the manager canceled the project?",
          pron: "vat vil yor KAliig sıgCEST if dı MEnıcır KENsıld dı PRACekt",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'If' tarafı V2 ('canceled') iken soru kısmı 'will' değil 'would' ile sorulmalıdır."
        },
        {
          en: "What your colleague would suggest if the manager canceled the project?",
          pron: "vat yor KAliig vud sıgCEST if dı MEnıcır KENsıld dı PRACekt",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'would' yardımcı fiili 'your colleague' öznesinden önce gelmelidir ('What would your colleague suggest')."
        },
        {
          en: "What would your colleague suggest if the manager canceled the project?",
          pron: "vat vud yor KAliig sıgCEST if dı MEnıcır KENsıld dı PRACekt",
          tag: "Second Conditional (Wh- Soru)",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "What would your colleague suggest if the manager cancels the project?",
          pron: "vat vud yor KAliig sıgCEST if dı MEnıcır KENsılz dı PRACekt",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumu sorarken ('would your colleague suggest') 'If' kısmı Geniş Zaman ('cancels') değil V2 ('canceled') olmalıdır."
        }
      ],
      expTR: "Hayali bir iş senaryosunu soran Second Conditional Wh- sorularında 'What + would + özne + V1 + if + V2?' dizilimi kullanılır.",
      expEN: "In Second Conditional Wh- questions, use 'What + would + subject + base verb + if + Past Simple (V2)?'.",
      expUA: "У спеціальних питаннях Second Conditional вживайте 'What + would + підмет + V1 + if + Past Simple (V2)?'."
    },
// ========================================================================
    // B1 SEVİYESİ EK SORULAR — PAKET 2 (SORULAR: 06 - 10 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Topluluk ve Şehir Yaşamı (If + V1, will + V1)",
      tr: "Gönüllüler şehir merkezinde bir toplantı düzenlerse yerel halk onları destekleyecek.",
      ua: "Якщо́ волонте́ри організу́ють зу́стріч у це́нтрі мі́ста, місце́ві жи́телі підтри́мають їх.",
      uaPron: "yakŞÇO volonTErı orhaniZUyut ZUStriç u TSENtri MİSta, misTSEvi JIteli pidTRImayut yih",
      correctIndex: 4,
      options: [
        {
          en: "If the volunteers will organize a meeting downtown, local residents will support them.",
          pron: "if dı valınTİİRz vil OORgınayz ı Mİİting daunTAUN, LOUkıl REzıdınts vil sıPOORT dem",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If the volunteers organize') kullanılmalıdır."
        },
        {
          en: "If the volunteers organizes a meeting downtown, local residents will support them.",
          pron: "if dı valınTİİRz OORgınayzız ı Mİİting daunTAUN, LOUkıl REzıdınts vil sıPOORT dem",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'the volunteers' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı getirilmez; doğrusu 'organize' şeklindedir."
        },
        {
          en: "If the volunteers organized a meeting downtown, local residents will support them.",
          pron: "if dı valınTİİRz OORgınayzd ı Mİİting daunTAUN, LOUkıl REzıdınts vil sıPOORT dem",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Ana cümlede 'will support' varken 'If' kısmında geçmiş zaman ('organized') kullanılmaz."
        },
        {
          en: "In case the volunteers organize a meeting downtown, local residents support them.",
          pron: "in keys dı valınTİİRz OORgınayz ı Mİİting daunTAUN, LOUkıl REzıdınts sıPOORT dem",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "Burada tedbir ('in case') değil doğrudan şarta bağlı gelecek planı ('If') vardır."
        },
        {
          en: "If the volunteers organize a meeting downtown, local residents will support them.",
          pron: "if dı valınTİİRz OORgınayz ı Mİİting daunTAUN, LOUkıl REzıdınts vil sıPOORT dem",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        }
      ],
      expTR: "Gelecekteki gerçek bir topluluk planını anlatırken 'If + Geniş Zaman, will + V1' (First Conditional) kalıbı kullanılır.",
      expEN: "Use First Conditional ('If + Present Simple, will + base verb') for a real future community plan.",
      expUA: "Для реального плану на майбутнє вживайте First Conditional ('If + Present Simple, will + V1')."
    },
    {
      level: "B1",
      sentenceType: "SECOND",
      category: "Second Conditional - İş ve Alım Gücü (If + V2, would + V1)",
      tr: "İş arkadaşım o şirkette çalışsaydı bir dizüstü bilgisayar alabilirdi (maddi gücü yeterdi).",
      ua: "Якби́ мій коле́га працюва́в у тій компа́нії, він би міг дозво́лити собі́ ноутбу́к.",
      uaPron: "yakBI miy koLEha pratsyuVAV u tiy komPAniyi, vin bı mih dozVOlıtı soBİ noutBUK",
      correctIndex: 1,
      options: [
        {
          en: "If my coworker would work at that company, he would afford a laptop.",
          pron: "if may KOUvörkır vud vörk et det KAMpıni, hii vud ıFOORD ı LEPtap",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' konmaz; fiilin 2. hâli ('worked') kullanılmalıdır."
        },
        {
          en: "If my coworker worked at that company, he would afford a laptop.",
          pron: "if may KOUvörkır vörkt et det KAMpıni, hii vud ıFOORD ı LEPtap",
          tag: "Second Conditional",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "If my coworker works at that company, he would afford a laptop.",
          pron: "if may KOUvörkır vörks et det KAMpıni, hii vud ıFOORD ı LEPtap",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumdan bahsedildiği için 'If' kısmı Geniş Zaman ('works') değil V2 ('worked') olmalıdır."
        },
        {
          en: "If my coworker worked at that company, he will afford a laptop.",
          pron: "if may KOUvörkır vörkt et det KAMpıni, hii vil ıFOORD ı LEPtap",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali durumlarda ana cümlede 'will' değil 'would' ('he would afford') kullanılır."
        },
        {
          en: "Unless my coworker worked at that company, he would afford a laptop.",
          pron: "anLES may KOUvörkır vörkt et det KAMpıni, hii vud ıFOORD ı LEPtap",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' çalışmasaydı anlamı verir ve cümlenin mantığını tamamen tersine çevirir."
        }
      ],
      expTR: "Şu anki gerçeğin aksini hayal ederken Second Conditional ('If + V2, would + V1') kalıbı kullanılır.",
      expEN: "Use Second Conditional ('If + Past Simple, would + base verb') to imagine a situation contrary to the present.",
      expUA: "Вживайте Second Conditional ('If + Past Simple, would + V1'), щоб уявити ситуацію, протилежну теперішній."
    },
    {
      level: "B1",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Trafik ve Üniversite Ulaşımı (will not + V1 + unless + V1)",
      tr: "Otoyoldaki trafik düzelmezse dersten önce üniversiteye ulaşamayacağız.",
      ua: "Ми не діста́немося університе́ту до заня́ття, якщо́ рух на шосе́ не покра́щиться.",
      uaPron: "mı ne disTAnemosya universıTEtu do zaNYATtya, yakŞÇO ruh na şoSE ne pokRAŞçıtsya",
      correctIndex: 3,
      options: [
        {
          en: "We will not reach the university before class unless the traffic on the highway doesn't improve.",
          pron: "vii vil nat riiç dı yuunıVÖRsıti biFOOR kles anLES dı TREfik on dı HAYvey DAzınt imPRUUV",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (düzelmezse) anlamındadır; aynı cümlecikte tekrar 'doesn't' kullanılmaz."
        },
        {
          en: "We will not reach the university before class unless the traffic on the highway will improve.",
          pron: "vii vil nat riiç dı yuunıVÖRsıti biFOOR kles anLES dı TREfik on dı HAYvey vil imPRUUV",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('improves') kullanılmalıdır."
        },
        {
          en: "We will not reach the university before class unless the traffic on the highway improve.",
          pron: "vii vil nat riiç dı yuunıVÖRsıti biFOOR kles anLES dı TREfik on dı HAYvey imPRUUV",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the traffic' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('improves') eklenmelidir."
        },
        {
          en: "We will not reach the university before class unless the traffic on the highway improves.",
          pron: "vii vil nat riiç dı yuunıVÖRsıti biFOOR kles anLES dı TREfik on dı HAYvey imPRUUVZ",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "We will not reach the university before class in case the traffic on the highway improves.",
          pron: "vii vil nat riiç dı yuunıVÖRsıti biFOOR kles in keys dı TREfik on dı HAYvey imPRUUVZ",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' düzelirse diye anlamı verir ve cümle mantığını bozar; doğrusu 'unless' (düzelmezse) olmalıdır."
        }
      ],
      expTR: "'Unless + tekil özne + fiil(-s)' ('unless the traffic improves'), olumsuz bir şartı olumlu fiil yapısıyla ifade eder.",
      expEN: "'Unless + singular subject + verb(-s)' ('unless the traffic improves') states a negative condition using an affirmative verb.",
      expUA: "'Unless + однина + дієслово(-s)' ('unless the traffic improves') передає заперечну умову за допомогою стверджувальної форми."
    },
    {
      level: "B1",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Hava Durumu Tedbiri (Emir Kipi + in case + V1)",
      tr: "Şehir merkezinde yağmur yağar diye sırt çantana bir şemsiye koy.",
      ua: "Поклади́ парасо́льку в рюкза́к на ви́падок, якщо́ в це́нтрі мі́ста пі́де дощ.",
      uaPron: "poklaDI paraSOLku v ryukZAK na VIpadok, yakŞÇO v TSENtri MİSta Pİde doşç",
      correctIndex: 0,
      options: [
        {
          en: "Put an umbrella in your backpack in case it rains downtown.",
          pron: "put en amBREla in yor BEKpek in keys it reynz daunTAUN",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "Put an umbrella in your backpack in case it will rain downtown.",
          pron: "put en amBREla in yor BEKpek in keys it vil reyn daunTAUN",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('rains') gereklidir."
        },
        {
          en: "Put an umbrella in your backpack unless it rains downtown.",
          pron: "put en amBREla in yor BEKpek anLES it reynz daunTAUN",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' yağmur yağmazsa koy anlamı verir; tedbir ('yağar diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Put an umbrella in your backpack in case it rain downtown.",
          pron: "put en amBREla in yor BEKpek in keys it reyn daunTAUN",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'it' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('rains') eklenmelidir."
        },
        {
          en: "Put an umbrella in your backpack in case it rained downtown.",
          pron: "put en amBREla in yor BEKpek in keys it reynd daunTAUN",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan önlemlerde 'in case' sonrasında geçmiş zaman ('rained') kullanılmaz."
        }
      ],
      expTR: "Yağmur yağması ihtimaline karşı önceden tedbir alırken 'in case + Geniş Zaman' ('in case it rains') kalıbı kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Use 'in case + Present Simple' ('in case it rains') when taking a precaution, adding '-s' after 'it'.",
      expUA: "Вживайте 'in case + Present Simple' ('in case it rains') для завчасної обережності, додаючи '-s' після 'it'."
    },
    {
      level: "B1",
      sentenceType: "SECOND",
      category: "Second Conditional - Wh- Sorusu (How would... explain if...)",
      tr: "Polis memuru kazayı fark etseydi sebebi nasıl açıklardı?",
      ua: "Як би офіце́р полі́ції поясни́в причи́ну, якби́ помі́тив ава́рію?",
      uaPron: "yak bı ofiTSER poLİtsiyi poyasNIV prıÇInu, yakBI poMİtıv aVAriyu",
      correctIndex: 2,
      options: [
        {
          en: "How would the police officer explain the reason if she would notice the accident?",
          pron: "hau vud dı pıLİİS Ofısır ikSPLEYN dı Rİİzın if şii vud NOUtıs di EKsıdınt",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' gelmez; fiilin 2. hâli ('noticed') kullanılmalıdır."
        },
        {
          en: "How will the police officer explain the reason if she noticed the accident?",
          pron: "hau vil dı pıLİİS Ofısır ikSPLEYN dı Rİİzın if şii NOUtıst di EKsıdınt",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'If' tarafı V2 ('noticed') iken soru kısmı 'will' değil 'would' ile sorulmalıdır."
        },
        {
          en: "How would the police officer explain the reason if she noticed the accident?",
          pron: "hau vud dı pıLİİS Ofısır ikSPLEYN dı Rİİzın if şii NOUtıst di EKsıdınt",
          tag: "Second Conditional (Wh- Soru)",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "How the police officer would explain the reason if she noticed the accident?",
          pron: "hau dı pıLİİS Ofısır vud ikSPLEYN dı Rİİzın if şii NOUtıst di EKsıdınt",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'would' yardımcı fiili özneden ('the police officer') önce gelmelidir ('How would the police officer explain')."
        },
        {
          en: "How would the police officer explain the reason if she notices the accident?",
          pron: "hau vud dı pıLİİS Ofısır ikSPLEYN dı Rİİzın if şii NOUtısız di EKsıdınt",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumu sorarken ('would explain') 'If' kısmı Geniş Zaman ('notices') değil V2 ('noticed') olmalıdır."
        }
      ],
      expTR: "Hayali bir durumu soran Second Conditional Wh- sorularında 'How + would + özne + V1 + if + V2?' dizilimi kullanılır.",
      expEN: "In Second Conditional Wh- questions, use 'How + would + subject + base verb + if + Past Simple (V2)?'.",
      expUA: "У спеціальних питаннях Second Conditional вживайте 'How + would + підмет + V1 + if + Past Simple (V2)?'."
    },
// ========================================================================
    // B1 SEVİYESİ EK SORULAR — PAKET 3 (SORULAR: 11 - 15 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - İş ve Maaş Koşulu (If + V1, will + V1)",
      tr: "Patron maaşı artırırsa (iyileştirirse) akrabam bu fabrikada çalışmayı kabul edecek.",
      ua: "Якщо́ бос покра́щить зарпла́ту, мій ро́дич пого́диться працюва́ти на ці́й фа́бриці.",
      uaPron: "yakŞÇO bos pokRAşçıt zarpLAtu, miy ROdıç poHOdıtsya pratsyuVAtı na tsiy FAbrıtsi",
      correctIndex: 1,
      options: [
        {
          en: "If the boss will improve the salary, my relative will agree to work at this factory.",
          pron: "if dı boos vil imPRUUV dı SElıri, may RElıtiv vil ıGRİİ tu vörk et dis FEktıri",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If the boss improves') kullanılmalıdır."
        },
        {
          en: "If the boss improves the salary, my relative will agree to work at this factory.",
          pron: "if dı boos imPRUUVZ dı SElıri, may RElıtiv vil ıGRİİ tu vörk et dis FEktıri",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "If the boss improve the salary, my relative will agree to work at this factory.",
          pron: "if dı boos imPRUUV dı SElıri, may RElıtiv vil ıGRİİ tu vörk et dis FEktıri",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the boss' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('improves') eklenmelidir."
        },
        {
          en: "If the boss improved the salary, my relative will agree to work at this factory.",
          pron: "if dı boos imPRUUVD dı SElıri, may RElıtiv vil ıGRİİ tu vörk et dis FEktıri",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Ana cümlede 'will agree' varken 'If' kısmında geçmiş zaman ('improved') kullanılmaz."
        },
        {
          en: "In case the boss improves the salary, my relative agrees to work at this factory.",
          pron: "in keys dı boos imPRUUVZ dı SElıri, may RElıtiv ıGRİİZ tu vörk et dis FEktıri",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "Burada tedbir ('in case') değil doğrudan şarta bağlı gelecek kararı ('If') vardır."
        }
      ],
      expTR: "Gelecekteki gerçek bir iş anlaşması koşulunda 'If + Geniş Zaman, will + V1' (First Conditional) kalıbı kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Use First Conditional ('If + Present Simple, will + base verb') for a real future work condition, adding '-s' for singular subjects.",
      expUA: "Для реальної робочої умови в майбутньому вживайте First Conditional ('If + Present Simple, will + V1'), додаючи '-s' в однині."
    },
    {
      level: "B1",
      sentenceType: "SECOND",
      category: "Second Conditional - Spor ve Yarışma (If + V2, would + V1)",
      tr: "Takım arkadaşım spor salonunda antrenman yapsaydı stadyumda yarışırdı.",
      ua: "Якби́ моя́ това́ришка по кома́нді тренува́лася у спортза́лі, вона́ б змага́лася на стадіо́ні.",
      uaPron: "yakBI moYA toVArişka po koMANdi trenuVAlasya u sportZAli, voNA b zmaHAlasya na stadiOni",
      correctIndex: 3,
      options: [
        {
          en: "If my teammate would train at the gym, she would compete at the stadium.",
          pron: "if may TİİMmeyt vud treyn et dı cim, şii vud kımPİİT et dı STEYdiım",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' konmaz; fiilin 2. hâli ('trained') kullanılmalıdır."
        },
        {
          en: "If my teammate trains at the gym, she would compete at the stadium.",
          pron: "if may TİİMmeyt treynz et dı cim, şii vud kımPİİT et dı STEYdiım",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumdan bahsedildiği için 'If' kısmı Geniş Zaman ('trains') değil V2 ('trained') olmalıdır."
        },
        {
          en: "If my teammate trained at the gym, she will compete at the stadium.",
          pron: "if may TİİMmeyt treynd et dı cim, şii vil kımPİİT et dı STEYdiım",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali durumlarda ana cümlede 'will' değil 'would' ('she would compete') kullanılır."
        },
        {
          en: "If my teammate trained at the gym, she would compete at the stadium.",
          pron: "if may TİİMmeyt treynd et dı cim, şii vud kımPİİT et dı STEYdiım",
          tag: "Second Conditional",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "Unless my teammate trained at the gym, she would compete at the stadium.",
          pron: "anLES may TİİMmeyt treynd et dı cim, şii vud kımPİİT et dı STEYdiım",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' antrenman yapmasaydı anlamı verir ve cümlenin mantığını tamamen tersine çevirir."
        }
      ],
      expTR: "Şu anki gerçeğin aksini hayal ederken Second Conditional ('If + V2, would + V1') kalıbı kullanılır.",
      expEN: "Use Second Conditional ('If + Past Simple, would + base verb') to imagine a situation contrary to the present.",
      expUA: "Вживайте Second Conditional ('If + Past Simple, would + V1'), щоб уявити ситуацію, протилежну теперішній."
    },
    {
      level: "B1",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - İletişim ve Rapor Teslimi (will not + V1 + unless + V1)",
      tr: "İnternet bağlantısı iyileşmezse raporları zamanında göndermeyeceğiz.",
      ua: "Ми не наді́шлемо зві́ти вча́сно, якщо́ інтерне́т-з'єдна́ння не покра́щиться.",
      uaPron: "mı ne naDİŞlemo ZVİtı VÇASno, yakŞÇO interNET-zyedNANnya ne pokRAŞçıtsya",
      correctIndex: 0,
      options: [
        {
          en: "We will not send the reports on time unless the internet connection improves.",
          pron: "vii vil nat send dı riPOORTS on taym anLES di İNtırnet kıNEKşın imPRUUVZ",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "We will not send the reports on time unless the internet connection doesn't improve.",
          pron: "vii vil nat send dı riPOORTS on taym anLES di İNtırnet kıNEKşın DAzınt imPRUUV",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (iyileşmezse) anlamındadır; aynı cümlecikte tekrar 'doesn't' kullanılmaz."
        },
        {
          en: "We will not send the reports on time unless the internet connection will improve.",
          pron: "vii vil nat send dı riPOORTS on taym anLES di İNtırnet kıNEKşın vil imPRUUV",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('improves') kullanılmalıdır."
        },
        {
          en: "We will not send the reports on time unless the internet connection improve.",
          pron: "vii vil nat send dı riPOORTS on taym anLES di İNtırnet kıNEKşın imPRUUV",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the internet connection' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('improves') eklenmelidir."
        },
        {
          en: "We will not send the reports on time in case the internet connection improves.",
          pron: "vii vil nat send dı riPOORTS on taym in keys di İNtırnet kıNEKşın imPRUUVZ",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' iyileşirse diye anlamı verir ve cümle mantığını bozar; doğrusu 'unless' (iyileşmezse) olmalıdır."
        }
      ],
      expTR: "'Unless + tekil özne + fiil(-s)' ('unless the internet connection improves'), olumsuz bir şartı olumlu fiil yapısıyla ifade eder.",
      expEN: "'Unless + singular subject + verb(-s)' ('unless the internet connection improves') states a negative condition using an affirmative verb.",
      expUA: "'Unless + однина + дієслово(-s)' ('unless the internet connection improves') передає заперечну умову за допомогою стверджувальної форми."
    },
    {
      level: "B1",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Akşam Hazırlığı Tedbiri (Emir Kipi + in case + V1)",
      tr: "Akşam pil bozulur diye sırt çantanda bir el feneri taşı.",
      ua: "Носи́ ліхта́рик у рюкзаку́ на ви́падок, якщо́ вве́чері злама́ється батаре́йка.",
      uaPron: "noSI lihTArık u ryukzaKU na VIpadok, yakŞÇO VVEçeri zlaMAyetsya bataREYka",
      correctIndex: 4,
      options: [
        {
          en: "Carry a flashlight in your backpack in case the battery will break in the evening.",
          pron: "KEri ı FLEŞlayt in yor BEKpek in keys dı BEtıri vil breyk in di İİVning",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('breaks') gereklidir."
        },
        {
          en: "Carry a flashlight in your backpack unless the battery breaks in the evening.",
          pron: "KEri ı FLEŞlayt in yor BEKpek anLES dı BEtıri breyks in di İİVning",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bozulmazsa taşı anlamı verir; tedbir ('bozulur diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Carry a flashlight in your backpack in case the battery break in the evening.",
          pron: "KEri ı FLEŞlayt in yor BEKpek in keys dı BEtıri breyk in di İİVning",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the battery' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('breaks') eklenmelidir."
        },
        {
          en: "Carry a flashlight in your backpack in case the battery broke in the evening.",
          pron: "KEri ı FLEŞlayt in yor BEKpek in keys dı BEtıri brouk in di İİVning",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan önlemlerde 'in case' sonrasında geçmiş zaman ('broke') kullanılmaz."
        },
        {
          en: "Carry a flashlight in your backpack in case the battery breaks in the evening.",
          pron: "KEri ı FLEŞlayt in yor BEKpek in keys dı BEtıri breyks in di İİVning",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        }
      ],
      expTR: "Akşam oluşabilecek bir arızaya karşı önceden tedbir alırken 'in case + Geniş Zaman' ('in case the battery breaks') kalıbı kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Use 'in case + Present Simple' ('in case the battery breaks') when taking a precaution, adding '-s' for singular subjects.",
      expUA: "Вживайте 'in case + Present Simple' ('in case the battery breaks') для завчасної обережності, додаючи '-s' в однині."
    },
    {
      level: "B1",
      sentenceType: "SECOND",
      category: "Second Conditional - Wh- Sorusu (What would... suggest if...)",
      tr: "İtfaiyeci kazayı fark etseydi kalabalığa ne önerirdi?",
      ua: "Що б поже́жник запропонува́в на́товпу, якби́ помі́тив ава́рію?",
      uaPron: "şço b poJEjnık zapropoNuVAV NAtovpu, yakBI poMİtıv aVAriyu",
      correctIndex: 2,
      options: [
        {
          en: "What would the firefighter suggest to the crowd if he would notice the accident?",
          pron: "vat vud dı FAYırfaytır sıgCEST tu dı kraud if hii vud NOUtıs di EKsıdınt",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' gelmez; fiilin 2. hâli ('noticed') kullanılmalıdır."
        },
        {
          en: "What will the firefighter suggest to the crowd if he noticed the accident?",
          pron: "vat vil dı FAYırfaytır sıgCEST tu dı kraud if hii NOUtıst di EKsıdınt",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'If' tarafı V2 ('noticed') iken soru kısmı 'will' değil 'would' ile sorulmalıdır."
        },
        {
          en: "What would the firefighter suggest to the crowd if he noticed the accident?",
          pron: "vat vud dı FAYırfaytır sıgCEST tu dı kraud if hii NOUtıst di EKsıdınt",
          tag: "Second Conditional (Wh- Soru)",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "What the firefighter would suggest to the crowd if he noticed the accident?",
          pron: "vat dı FAYırfaytır vud sıgCEST tu dı kraud if hii NOUtıst di EKsıdınt",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'would' yardımcı fiili özneden ('the firefighter') önce gelmelidir ('What would the firefighter suggest')."
        },
        {
          en: "What would the firefighter suggest to the crowd if he notices the accident?",
          pron: "vat vud dı FAYırfaytır sıgCEST tu dı kraud if hii NOUtısız di EKsıdınt",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumu sorarken ('would suggest') 'If' kısmı Geniş Zaman ('notices') değil V2 ('noticed') olmalıdır."
        }
      ],
      expTR: "Hayali bir durumu soran Second Conditional Wh- sorularında 'What + would + özne + V1 + if + V2?' dizilimi kullanılır.",
      expEN: "In Second Conditional Wh- questions, use 'What + would + subject + base verb + if + Past Simple (V2)?'.",
      expUA: "У спеціальних питаннях Second Conditional вживайте 'What + would + підмет + V1 + if + Past Simple (V2)?'."
    },
// ========================================================================
    // B1 SEVİYESİ EK SORULAR — PAKET 4 (SORULAR: 16 - 20 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "ZERO_FIRST",
      category: "Zero Conditional - Spor ve Sağlıklı Alışkanlık (If + V1, V1)",
      tr: "Gençler her gün koşu pistinde antrenman yaparsa enerjilerini geliştirirler.",
      ua: "Якщо́ мо́лодь щодня́ трену́ється на бігові́й дорі́жці, вона́ покра́щує свою́ ене́ргію.",
      uaPron: "yakŞÇO MOlod şçoDNYA treNUyetsya na bihoVİY doRİJtşi, voNA pokRAşçuye svoYU eNERhiyu",
      correctIndex: 3,
      options: [
        {
          en: "If young people will train on the running track every day, they improve their energy.",
          pron: "if yang Pİİpıl vil treyn on dı RAning trek EVri dey, dey imPRUUV deır ENırci",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If young people train') kullanılmalıdır."
        },
        {
          en: "If young people trains on the running track every day, they improve their energy.",
          pron: "if yang Pİİpıl treynz on dı RAning trek EVri dey, dey imPRUUV deır ENırci",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'young people' çoğul bir özne olduğu için Geniş Zamanda fiile '-s' takısı getirilmez; doğrusu 'train' şeklindedir."
        },
        {
          en: "If young people trained on the running track every day, they improve their energy.",
          pron: "if yang Pİİpıl treynd on dı RAning trek EVri dey, dey imPRUUV deır ENırci",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Her zaman geçerli genel bir kural (Zero Conditional) anlatılırken geçmiş zaman ('trained') kullanılmaz."
        },
        {
          en: "If young people train on the running track every day, they improve their energy.",
          pron: "if yang Pİİpıl treyn on dı RAning trek EVri dey, dey imPRUUV deır ENırci",
          tag: "Zero Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "Unless young people train on the running track every day, they improve their energy.",
          pron: "anLES yang Pİİpıl treyn on dı RAning trek EVri dey, dey imPRUUV deır ENırci",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' antrenman yapmazlarsa anlamı verir ve cümlenin mantığını tamamen tersine çevirir."
        }
      ],
      expTR: "Her zaman geçerli genel doğruları anlatırken her iki tarafta da Geniş Zaman ('train ... improve') kullanılır; 'young people' çoğul öznedir.",
      expEN: "Use Present Simple in both clauses ('train ... improve') for general truths; 'young people' takes a plural verb.",
      expUA: "Для загальних фактів вживайте Present Simple в обох частинах ('train ... improve'); 'young people' вживається у множині."
    },
    {
      level: "B1",
      sentenceType: "SECOND",
      category: "Second Conditional - İş ve Sözleşme Kontrolü (If + V2, would + V1)",
      tr: "Akrabam sözleşmeyi kontrol etseydi şirketteki hatayı fark ederdi.",
      ua: "Якби́ моя́ ро́дичка переві́рила контра́кт, вона́ б помі́тила поми́лку в компа́нії.",
      uaPron: "yakBI moYA ROdıçka pereVİrıla kontRAKT, voNA b poMİtıla poMILku v komPAniyi",
      correctIndex: 0,
      options: [
        {
          en: "If my relative checked the contract, she would notice the mistake at the company.",
          pron: "if may RElıtiv çekt dı KANtrekt, şii vud NOUtıs dı mıSTEYK et dı KAMpıni",
          tag: "Second Conditional",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "If my relative would check the contract, she would notice the mistake at the company.",
          pron: "if may RElıtiv vud çek dı KANtrekt, şii vud NOUtıs dı mıSTEYK et dı KAMpıni",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' konmaz; fiilin 2. hâli ('checked') kullanılmalıdır."
        },
        {
          en: "If my relative checks the contract, she would notice the mistake at the company.",
          pron: "if may RElıtiv çeks dı KANtrekt, şii vud NOUtıs dı mıSTEYK et dı KAMpıni",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumdan bahsedildiği için 'If' kısmı Geniş Zaman ('checks') değil V2 ('checked') olmalıdır."
        },
        {
          en: "If my relative checked the contract, she will notice the mistake at the company.",
          pron: "if may RElıtiv çekt dı KANtrekt, şii vil NOUtıs dı mıSTEYK et dı KAMpıni",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali durumlarda ana cümlede 'will' değil 'would' ('she would notice') kullanılır."
        },
        {
          en: "Unless my relative checked the contract, she would notice the mistake at the company.",
          pron: "anLES may RElıtiv çekt dı KANtrekt, şii vud NOUtıs dı mıSTEYK et dı KAMpıni",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' kontrol etmeseydi anlamı verir ve cümlenin mantığını tamamen tersine çevirir."
        }
      ],
      expTR: "Gerçekleşmemiş hayali bir durumu anlatırken Second Conditional ('If + V2, would + V1') kalıbı kullanılır.",
      expEN: "Use Second Conditional ('If + Past Simple, would + base verb') to describe an unreal or imaginary situation.",
      expUA: "Вживайте Second Conditional ('If + Past Simple, would + V1'), щоб описати уявну ситуацію."
    },
    {
      level: "B1",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Ödeme ve Fatura İşlemleri (will not + V1 + unless + V1)",
      tr: "Müşteri faturayı kredi kartıyla ödemezse kasiyer makbuzu vermeyecek.",
      ua: "Каси́р не дасть квита́нцію, якщо́ кліє́нт не опла́тить раху́нок креди́тною ка́рткою.",
      uaPron: "kaSIR ne dast kvıTANtsiyu, yakŞÇO kliYENT ne opLAtıt raHUnok kreDITnoyu KARTkoyu",
      correctIndex: 2,
      options: [
        {
          en: "The cashier will not give the receipt unless the customer doesn't pay the bill with a credit card.",
          pron: "dı keŞİİR vil nat giv dı riSİİT anLES dı KAStımır DAzınt pey dı bil vid ı KREdıt kaard",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (ödemezse) anlamındadır; aynı cümlecikte tekrar 'doesn't' kullanılmaz."
        },
        {
          en: "The cashier will not give the receipt unless the customer will pay the bill with a credit card.",
          pron: "dı keŞİİR vil nat giv dı riSİİT anLES dı KAStımır vil pey dı bil vid ı KREdıt kaard",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('pays') kullanılmalıdır."
        },
        {
          en: "The cashier will not give the receipt unless the customer pays the bill with a credit card.",
          pron: "dı keŞİİR vil nat giv dı riSİİT anLES dı KAStımır peyz dı bil vid ı KREdıt kaard",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "The cashier will not give the receipt unless the customer pay the bill with a credit card.",
          pron: "dı keŞİİR vil nat giv dı riSİİT anLES dı KAStımır pey dı bil vid ı KREdıt kaard",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the customer' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('pays') eklenmelidir."
        },
        {
          en: "The cashier will not give the receipt in case the customer pays the bill with a credit card.",
          pron: "dı keŞİİR vil nat giv dı riSİİT in keys dı KAStımır peyz dı bil vid ı KREdıt kaard",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' öderse diye anlamı verir ve cümlenin anlamını bozar; doğrusu 'unless' (ödemezse) olmalıdır."
        }
      ],
      expTR: "'Unless + tekil özne + fiil(-s)' ('unless the customer pays'), olumsuz bir şartı olumlu fiil yapısıyla ifade eder.",
      expEN: "'Unless + singular subject + verb(-s)' ('unless the customer pays') states a negative condition using an affirmative verb.",
      expUA: "'Unless + однина + дієслово(-s)' ('unless the customer pays') передає заперечну умову за допомогою стверджувальної форми."
    },
    {
      level: "B1",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Eşya Güvenliği Tedbiri (Emir Kipi + in case + V1)",
      tr: "Anahtarlarını kütüphanede düşürürsün diye onları sırt çantanda taşı.",
      ua: "Носи́ свої́ ключі́ в рюкзаку́ на ви́падок, якщо́ впусти́ш їх у бібліоте́ці.",
      uaPron: "noSI svoYİ klyuÇİ v ryukzaKU na VIpadok, yakŞÇO VPUsıtış yih u biblioTEtsi",
      correctIndex: 4,
      options: [
        {
          en: "Carry your keys in your backpack in case you will drop them at the library.",
          pron: "KEri yor kiiz in yor BEKpek in keys yuu vil drap dem et dı LAYbreri",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('drop') gereklidir."
        },
        {
          en: "Carry your keys in your backpack unless you drop them at the library.",
          pron: "KEri yor kiiz in yor BEKpek anLES yuu drap dem et dı LAYbreri",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' düşürmezsen taşı anlamı verir; tedbir ('düşürürsün diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Carry your keys in your backpack in case you dropped them at the library.",
          pron: "KEri yor kiiz in yor BEKpek in keys yuu drapt dem et dı LAYbreri",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan önlemlerde 'in case' sonrasında geçmiş zaman ('dropped') kullanılmaz."
        },
        {
          en: "Carry your keys in your backpack in case you drops them at the library.",
          pron: "KEri yor kiiz in yor BEKpek in keys yuu draps dem et dı LAYbreri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'you' öznesiyle Geniş Zamanda fiile '-s' takısı getirilmez; doğrusu 'drop' şeklindedir."
        },
        {
          en: "Carry your keys in your backpack in case you drop them at the library.",
          pron: "KEri yor kiiz in yor BEKpek in keys yuu drap dem et dı LAYbreri",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        }
      ],
      expTR: "Anahtarları kaybetme veya düşürme ihtimaline karşı önceden önlem alırken 'in case + Geniş Zaman' ('in case you drop them') kalıbı kullanılır.",
      expEN: "Use 'in case + Present Simple' ('in case you drop them') when taking a precaution in advance.",
      expUA: "Вживайте 'in case + Present Simple' ('in case you drop them'), коли вживаєте запобіжних заходів заздалегідь."
    },
    {
      level: "B1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Wh- Sorusu (What will... do if...)",
      tr: "Müdür toplantıyı geciktirirse (ertelerse) iş arkadaşların ne yapacak?",
      ua: "Що роби́тимуть твої́ коле́ги, якщо́ ме́неджер затри́має зу́стріч?",
      uaPron: "şço roBItımut tvoYİ koLEhı, yakŞÇO MEnejer zaTRImaye ZUStriç",
      correctIndex: 1,
      options: [
        {
          en: "What will your coworkers do if the manager will delay the meeting?",
          pron: "vat vil yor KOUvörkırz duu if dı MEnıcır vil diLEY dı Mİİting",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' getirilmez; 'if the manager delays' olmalıdır."
        },
        {
          en: "What will your coworkers do if the manager delays the meeting?",
          pron: "vat vil yor KOUvörkırz duu if dı MEnıcır diLEYZ dı Mİİting",
          tag: "First Conditional (Wh- Soru)",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "What will your coworkers do if the manager delay the meeting?",
          pron: "vat vil yor KOUvörkırz duu if dı MEnıcır diLEY dı Mİİting",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the manager' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('delays') eklenmelidir."
        },
        {
          en: "What your coworkers will do if the manager delays the meeting?",
          pron: "vat yor KOUvörkırz vil duu if dı MEnıcır diLEYZ dı Mİİting",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'will' yardımcı fiili 'your coworkers' öznesinden önce gelmelidir ('What will your coworkers do')."
        },
        {
          en: "What would your coworkers do if the manager delays the meeting?",
          pron: "vat vud yor KOUvörkırz duu if dı MEnıcır diLEYZ dı Mİİting",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'If' kısmı Geniş Zaman ('delays') iken soru kısmı 'would' değil 'will' ile sorulmalıdır."
        }
      ],
      expTR: "Gelecekteki bir iş değişikliğine bağlı plan sorulurken 'What will + özne + do + if + Geniş Zaman?' kalıbı kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Ask about future plans under a real condition using 'What will + subject + do + if + Present Simple?', adding '-s' for singular subjects.",
      expUA: "Для запитань про плани за реальної умови вживайте 'What will + підмет + do + if + Present Simple?', додаючи '-s' в однині."
    },
// ========================================================================
    // B1 SEVİYESİ EK SORULAR — PAKET 5 (SORULAR: 21 - 25 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Arkadaşlık ve Hedefler (If + V1, will + V1)",
      tr: "Arkadaşlarım tavsiyeme güvenirse hedeflerine ulaşacaklar.",
      ua: "Якщо́ мої́ дру́зі дові́ряться мої́й пора́ді, вони́ дося́гнуть свої́х ці́лей.",
      uaPron: "yakŞÇO moYİ DRUzi doVİryatsya moYİY poRAdi, voNI doSYAHnut svoYİH TSİley",
      correctIndex: 4,
      options: [
        {
          en: "If my friends will trust my advice, they will reach their goals.",
          pron: "if may frendz vil trast may edVAYS, dey vil riiç deır goulz",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If my friends trust') kullanılmalıdır."
        },
        {
          en: "If my friends trusts my advice, they will reach their goals.",
          pron: "if may frendz trasts may edVAYS, dey vil riiç deır goulz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'my friends' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı getirilmez; doğrusu 'trust' şeklindedir."
        },
        {
          en: "If my friends trusted my advice, they will reach their goals.",
          pron: "if may frendz TRAStıd may edVAYS, dey vil riiç deır goulz",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Ana cümlede 'will reach' varken 'If' kısmında geçmiş zaman ('trusted') kullanılmaz."
        },
        {
          en: "In case my friends trust my advice, they reach their goals.",
          pron: "in keys may frendz trast may edVAYS, dey riiç deır goulz",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "Burada tedbir ('in case') değil doğrudan şarta bağlı gelecek sonucu ('If') vardır."
        },
        {
          en: "If my friends trust my advice, they will reach their goals.",
          pron: "if may frendz trast may edVAYS, dey vil riiç deır goulz",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        }
      ],
      expTR: "Gelecekteki gerçek bir şarta bağlı hedefi anlatırken 'If + Geniş Zaman, will + V1' (First Conditional) kalıbı kullanılır.",
      expEN: "Use First Conditional ('If + Present Simple, will + base verb') for a real future goal dependent on a condition.",
      expUA: "Для реальної майбутньої цілі, залежної від умови, вживайте First Conditional ('If + Present Simple, will + V1')."
    },
    {
      level: "B1",
      sentenceType: "SECOND",
      category: "Second Conditional - Finans ve Tasarruf (If + V2, would + V1)",
      tr: "Komşum daha fazla para kazansaydı onu banka hesabında biriktirirdi.",
      ua: "Якби́ моя́ сусі́дка заробля́ла бі́льше гро́шей, вона́ б заоща́джувала їх на своє́му ба́нківському раху́нку.",
      uaPron: "yakBI moYA suSİDka zarobLYAla BİLşe HROşey, voNA b zaoŞÇADjuvala yih na svoYEmu BANkivskomu raHUNku",
      correctIndex: 2,
      options: [
        {
          en: "If my neighbor would earn more money, she would save it in her bank account.",
          pron: "if may NEYbır vud örn moor MAni, şii vud seyv it in hör benk ıKAUNT",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' konmaz; fiilin 2. hâli ('earned') kullanılmalıdır."
        },
        {
          en: "If my neighbor earns more money, she would save it in her bank account.",
          pron: "if may NEYbır örnz moor MAni, şii vud seyv it in hör benk ıKAUNT",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumdan bahsedildiği için 'If' kısmı Geniş Zaman ('earns') değil V2 ('earned') olmalıdır."
        },
        {
          en: "If my neighbor earned more money, she would save it in her bank account.",
          pron: "if may NEYbır örnd moor MAni, şii vud seyv it in hör benk ıKAUNT",
          tag: "Second Conditional",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "If my neighbor earned more money, she will save it in her bank account.",
          pron: "if may NEYbır örnd moor MAni, şii vil seyv it in hör benk ıKAUNT",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali durumlarda ana cümlede 'will' değil 'would' ('she would save') kullanılır."
        },
        {
          en: "Unless my neighbor earned more money, she would save it in her bank account.",
          pron: "anLES may NEYbır örnd moor MAni, şii vud seyv it in hör benk ıKAUNT",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' kazanmasaydı anlamı verir ve cümlenin mantığını tamamen tersine çevirir."
        }
      ],
      expTR: "Şu anki gerçeğin aksini hayal ederken Second Conditional ('If + V2, would + V1') kalıbı kullanılır.",
      expEN: "Use Second Conditional ('If + Past Simple, would + base verb') to imagine a financial situation contrary to the present.",
      expUA: "Вживайте Second Conditional ('If + Past Simple, would + V1'), щоб уявити фінансову ситуацію, протилежну теперішній."
    },
    {
      level: "B1",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Ulaşım ve Sıra Düzeni (will + V1 + unless + V1)",
      tr: "Yolcular sırada beklemezse otobüsü kaçıracaklar.",
      ua: "Пасажи́ри запі́зняться на авто́бус, якщо́ не чека́тимуть у че́рзі.",
      uaPron: "pasaJIrı zaPİZnyatsya na avTObus, yakŞÇO ne çeKAtımut u ÇERzi",
      correctIndex: 0,
      options: [
        {
          en: "The passengers will miss the bus unless they wait in line.",
          pron: "dı PEsıncırz vil mis dı bas anLES dey veyt in layn",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "The passengers will miss the bus unless they don't wait in line.",
          pron: "dı PEsıncırz vil mis dı bas anLES dey dount veyt in layn",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (beklemezlerse) anlamındadır; aynı cümlecikte tekrar 'don't' kullanılmaz."
        },
        {
          en: "The passengers will miss the bus unless they will wait in line.",
          pron: "dı PEsıncırz vil mis dı bas anLES dey vil veyt in layn",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('wait') kullanılmalıdır."
        },
        {
          en: "The passengers will miss the bus in case they wait in line.",
          pron: "dı PEsıncırz vil mis dı bas in keys dey veyt in layn",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' beklerlerse diye anlamı verir ve cümlenin mantığını bozar; doğrusu 'unless' (beklemezlerse) olmalıdır."
        },
        {
          en: "The passengers would miss the bus unless they waited in line.",
          pron: "dı PEsıncırz vud mis dı bas anLES dey VEYtıd in layn",
          tag: "Zıt Yapı (Second Cond.)",
          tagClass: "kt-trap",
          whyNotTR: "Cümle hayali bir senaryo değil, gerçek bir gelecek uyarısıdır ('will miss ... unless they wait')."
        }
      ],
      expTR: "'Unless + olumlu fiil' ('unless they wait'), 'if they don't wait' (beklemezlerse) anlamını verir ve tekrar olumsuzluk eki almaz.",
      expEN: "'Unless + affirmative verb' ('unless they wait') means 'if they don't wait' and never takes a negative verb.",
      expUA: "'Unless + стверджувальне дієслово' ('unless they wait') означає «якщо вони не чекатимуть» і не вживається із запереченням."
    },
    {
      level: "B1",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Okul ve Paylaşım Tedbiri (Emir Kipi + in case + V1)",
      tr: "Bir arkadaşın bir kalem ödünç almak ister diye okula iki kalem getir.",
      ua: "Принеси́ дві ру́чки до шко́ли на ви́падок, якщо́ друг захо́че пози́чити одну́.",
      uaPron: "prıneSI dvi RUÇkı do ŞKOlı na VIpadok, yakŞÇO druh zaHOçe poZIçıtı odNU",
      correctIndex: 3,
      options: [
        {
          en: "Bring two pens to school in case a friend will want to borrow one.",
          pron: "bring tuu penz tu skuul in keys ı frend vil vont tu BArou van",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('wants') gereklidir."
        },
        {
          en: "Bring two pens to school unless a friend wants to borrow one.",
          pron: "bring tuu penz tu skuul anLES ı frend vonts tu BArou van",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' istemezse getir anlamı verir; tedbir ('ister diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Bring two pens to school in case a friend want to borrow one.",
          pron: "bring tuu penz tu skuul in keys ı frend vont tu BArou van",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'a friend' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('wants') eklenmelidir."
        },
        {
          en: "Bring two pens to school in case a friend wants to borrow one.",
          pron: "bring tuu penz tu skuul in keys ı frend vonts tu BArou van",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "Bring two pens to school in case a friend wanted to borrow one.",
          pron: "bring tuu penz tu skuul in keys ı frend VONtıd tu BArou van",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan önlemlerde 'in case' sonrasında geçmiş zaman ('wanted') kullanılmaz."
        }
      ],
      expTR: "Birinin kalem istemesi ihtimaline karşı önceden hazırlık yaparken 'in case + Geniş Zaman' ('in case a friend wants') kalıbı kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Use 'in case + Present Simple' ('in case a friend wants') when preparing in advance, adding '-s' for singular subjects.",
      expUA: "Вживайте 'in case + Present Simple' ('in case a friend wants') для завчасної підготовки, додаючи '-s' в однині."
    },
    {
      level: "B1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Wh- Sorusu (How will... discuss if...)",
      tr: "Kalabalık gürültü yaparsa gönüllüler sorunu nasıl tartışacak?",
      ua: "Як волонте́ри обгово́рюватимуть пробле́му, якщо́ на́товп шумі́тиме?",
      uaPron: "yak volonTErı obhoVOryuvatımut probLEmu, yakŞÇO NAtovp şuMİtıme",
      correctIndex: 1,
      options: [
        {
          en: "How will the volunteers discuss the problem if the crowd will make noise?",
          pron: "hau vil dı valınTİİRz dıSKAS dı PRABlım if dı kraud vil meyk noyz",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' getirilmez; 'if the crowd makes noise' olmalıdır."
        },
        {
          en: "How will the volunteers discuss the problem if the crowd makes noise?",
          pron: "hau vil dı valınTİİRz dıSKAS dı PRABlım if dı kraud meyks noyz",
          tag: "First Conditional (Wh- Soru)",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "How will the volunteers discuss the problem if the crowd make noise?",
          pron: "hau vil dı valınTİİRz dıSKAS dı PRABlım if dı kraud meyk noyz",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the crowd' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('makes') eklenmelidir."
        },
        {
          en: "How the volunteers will discuss the problem if the crowd makes noise?",
          pron: "hau dı valınTİİRz vil dıSKAS dı PRABlım if dı kraud meyks noyz",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'will' yardımcı fiili 'the volunteers' öznesinden önce gelmelidir ('How will the volunteers discuss')."
        },
        {
          en: "How would the volunteers discuss the problem if the crowd makes noise?",
          pron: "hau vud dı valınTİİRz dıSKAS dı PRABlım if dı kraud meyks noyz",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'If' kısmı Geniş Zaman ('makes') iken soru kısmı 'would' değil 'will' ile sorulmalıdır."
        }
      ],
      expTR: "Gelecekteki bir koşula bağlı yöntem sorulurken 'How will + özne + V1 + if + Geniş Zaman?' kalıbı kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Ask about a method under a future condition using 'How will + subject + base verb + if + Present Simple?', adding '-s' for singular subjects.",
      expUA: "Для запитань про спосіб дії за майбутньої умови вживайте 'How will + підмет + V1 + if + Present Simple?', додаючи '-s' в однині."
    },
// ========================================================================
    // B1 SEVİYESİ EK SORULAR — PAKET 6 (SORULAR: 26 - 30 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Spor ve Deneyim Paylaşımı (If + V1, will + V1)",
      tr: "Antrenörüm deneyimini paylaşırsa gençler kuralları anlayacak.",
      ua: "Якщо́ мій тре́нер поді́литься свої́м до́свідом, мо́лодь зрозумі́є пра́вила.",
      uaPron: "yakŞÇO miy TREner poDİlıtsya svoYİM DOSvidom, MOlod zrozuMİye PRAvıla",
      correctIndex: 3,
      options: [
        {
          en: "If my coach will share his experience, young people will understand the rules.",
          pron: "if may kouç vil şeır hiz ikSPİriıns, yang Pİİpıl vil andırSTEND dı ruulz",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If my coach shares') kullanılmalıdır."
        },
        {
          en: "If my coach share his experience, young people will understand the rules.",
          pron: "if may kouç şeır hiz ikSPİriıns, yang Pİİpıl vil andırSTEND dı ruulz",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'my coach' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('shares') eklenmelidir."
        },
        {
          en: "If my coach shared his experience, young people will understand the rules.",
          pron: "if may kouç şeırd hiz ikSPİriıns, yang Pİİpıl vil andırSTEND dı ruulz",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Ana cümlede 'will understand' varken 'If' kısmında geçmiş zaman ('shared') kullanılmaz."
        },
        {
          en: "If my coach shares his experience, young people will understand the rules.",
          pron: "if may kouç şeırz hiz ikSPİriıns, yang Pİİpıl vil andırSTEND dı ruulz",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "In case my coach shares his experience, young people understand the rules.",
          pron: "in keys may kouç şeırz hiz ikSPİriıns, yang Pİİpıl andırSTEND dı ruulz",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "Burada tedbir ('in case') değil doğrudan şarta bağlı gelecek sonucu ('If') vardır."
        }
      ],
      expTR: "Gelecekteki gerçek bir şarta bağlı sonucu anlatırken 'If + Geniş Zaman, will + V1' (First Conditional) kalıbı kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Use First Conditional ('If + Present Simple, will + base verb') for a real future result, adding '-s' for singular subjects.",
      expUA: "Для реального майбутнього результату, залежного від умови, вживайте First Conditional ('If + Present Simple, will + V1'), додаючи '-s' в однині."
    },
    {
      level: "B1",
      sentenceType: "SECOND",
      category: "Second Conditional - Teknoloji ve Proje (If + V2, would + V1)",
      tr: "İş arkadaşımın bir dizüstü bilgisayarı olsaydı projeyi kütüphanede bitirirdi.",
      ua: "Якби́ моя́ коле́га ма́ла ноутбу́к, вона́ б закі́нчила проє́кт у бібліоте́ці.",
      uaPron: "yakBI moYA koLEha MAla noutBUK, voNA b zaKİNçıla proYEKT u biblioTEtsi",
      correctIndex: 1,
      options: [
        {
          en: "If my colleague would own a laptop, she would finish the project at the library.",
          pron: "if may KAliig vud oun ı LEPtap, şii vud Fİniş dı PRACekt et dı LAYbreri",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' konmaz; fiilin 2. hâli ('owned') kullanılmalıdır."
        },
        {
          en: "If my colleague owned a laptop, she would finish the project at the library.",
          pron: "if may KAliig ound ı LEPtap, şii vud Fİniş dı PRACekt et dı LAYbreri",
          tag: "Second Conditional",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "If my colleague owns a laptop, she would finish the project at the library.",
          pron: "if may KAliig ounz ı LEPtap, şii vud Fİniş dı PRACekt et dı LAYbreri",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumdan bahsedildiği için 'If' kısmı Geniş Zaman ('owns') değil V2 ('owned') olmalıdır."
        },
        {
          en: "If my colleague owned a laptop, she will finish the project at the library.",
          pron: "if may KAliig ound ı LEPtap, şii vil Fİniş dı PRACekt et dı LAYbreri",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali durumlarda ana cümlede 'will' değil 'would' ('she would finish') kullanılır."
        },
        {
          en: "Unless my colleague owned a laptop, she would finish the project at the library.",
          pron: "anLES may KAliig ound ı LEPtap, şii vud Fİniş dı PRACekt et dı LAYbreri",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' sahip olmasaydı anlamı verir ve cümlenin mantığını tamamen tersine çevirir."
        }
      ],
      expTR: "Şu anki gerçeğin aksini hayal ederken Second Conditional ('If + V2, would + V1') kalıbı kullanılır.",
      expEN: "Use Second Conditional ('If + Past Simple, would + base verb') to imagine a situation contrary to the present.",
      expUA: "Вживайте Second Conditional ('If + Past Simple, would + V1'), щоб уявити ситуацію, протилежну теперішній."
    },
    {
      level: "B1",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - İletişim ve Güven (will not + V1 + unless + V1)",
      tr: "Partnerim hatası için özür dilemezse ona güvenmeyeceğim.",
      ua: "Я не довіря́тиму своє́му партне́ру, якщо́ він не ви́бачиться за свою́ поми́лку.",
      uaPron: "ya ne dovirYAtımu svoYEmu partNEru, yakŞÇO vin ne VIbaçıtsya za svoYU poMILku",
      correctIndex: 4,
      options: [
        {
          en: "I will not trust my partner unless he doesn't apologize for his mistake.",
          pron: "ay vil nat trast may PAARTnır anLES hii DAzınt ıPAlıcayz foor hiz mıSTEYK",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (özür dilemezse) anlamındadır; aynı cümlecikte tekrar 'doesn't' kullanılmaz."
        },
        {
          en: "I will not trust my partner unless he will apologize for his mistake.",
          pron: "ay vil nat trast may PAARTnır anLES hii vil ıPAlıcayz foor hiz mıSTEYK",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('apologizes') kullanılmalıdır."
        },
        {
          en: "I will not trust my partner unless he apologize for his mistake.",
          pron: "ay vil nat trast may PAARTnır anLES hii ıPAlıcayz foor hiz mıSTEYK",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'he' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('apologizes') eklenmelidir."
        },
        {
          en: "I will not trust my partner in case he apologizes for his mistake.",
          pron: "ay vil nat trast may PAARTnır in keys hii ıPAlıcayzız foor hiz mıSTEYK",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' özür dilerse diye anlamı verir ve cümle mantığını bozar; doğrusu 'unless' (dilemezse) olmalıdır."
        },
        {
          en: "I will not trust my partner unless he apologizes for his mistake.",
          pron: "ay vil nat trast may PAARTnır anLES hii ıPAlıcayzız foor hiz mıSTEYK",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        }
      ],
      expTR: "'Unless + tekil özne + fiil(-s)' ('unless he apologizes'), olumsuz bir şartı olumlu fiil yapısıyla ifade eder.",
      expEN: "'Unless + singular subject + verb(-s)' ('unless he apologizes') states a negative condition using an affirmative verb.",
      expUA: "'Unless + однина + дієслово(-s)' ('unless he apologizes') передає заперечну умову за допомогою стверджувальної форми."
    },
    {
      level: "B1",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Ödeme Tedbiri (Emir Kipi + in case + V1)",
      tr: "Şehir merkezinde cüzdanını kaybedersin diye kredi kartını yanında getir.",
      ua: "Візьми́ з собо́ю креди́тну ка́ртку на ви́падок, якщо́ загу́биш гамане́ць у це́нтрі мі́ста.",
      uaPron: "vizMI z soBOyu kreDITnu KARTku na VIpadok, yakŞÇO zaHUbış hamaNETS u TSENtri MİSta",
      correctIndex: 0,
      options: [
        {
          en: "Bring your credit card in case you lose your wallet downtown.",
          pron: "bring yor KREdıt kaard in keys yuu luuz yor VAlıt daunTAUN",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "Bring your credit card in case you will lose your wallet downtown.",
          pron: "bring yor KREdıt kaard in keys yuu vil luuz yor VAlıt daunTAUN",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('lose') gereklidir."
        },
        {
          en: "Bring your credit card unless you lose your wallet downtown.",
          pron: "bring yor KREdıt kaard anLES yuu luuz yor VAlıt daunTAUN",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' kaybetmezsen getir anlamı verir; tedbir ('kaybedersin diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Bring your credit card in case you lost your wallet downtown.",
          pron: "bring yor KREdıt kaard in keys yuu lost yor VAlıt daunTAUN",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan önlemlerde 'in case' sonrasında geçmiş zaman ('lost') kullanılmaz."
        },
        {
          en: "Bring your credit card in case you loses your wallet downtown.",
          pron: "bring yor KREdıt kaard in keys yuu LUUzız yor VAlıt daunTAUN",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'you' öznesiyle Geniş Zamanda fiile '-es' takısı getirilmez; doğrusu 'lose' şeklindedir."
        }
      ],
      expTR: "Cüzdanı kaybetme ihtimaline karşı önceden önlem alırken 'in case + Geniş Zaman' ('in case you lose your wallet') kalıbı kullanılır.",
      expEN: "Use 'in case + Present Simple' ('in case you lose your wallet') when taking a precaution in advance.",
      expUA: "Вживайте 'in case + Present Simple' ('in case you lose your wallet'), коли вживаєте запобіжних заходів заздалегідь."
    },
    {
      level: "B1",
      sentenceType: "SECOND",
      category: "Second Conditional - Wh- Sorusu (Who would you call if...)",
      tr: "Mahallede bir kaza görseydin kimi arardın?",
      ua: "Кому́ б ти подзвони́в, якби́ поба́чив ава́рію в райо́ні?",
      uaPron: "koMU b tı podzvoNIV, yakBI poBAçıv aVAriyu v raYOni",
      correctIndex: 2,
      options: [
        {
          en: "Who would you call if you would see an accident in the neighborhood?",
          pron: "huu vud yuu kool if yuu vud sii en EKsıdınt in dı NEYbırhud",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' gelmez; fiilin 2. hâli ('saw') kullanılmalıdır."
        },
        {
          en: "Who will you call if you saw an accident in the neighborhood?",
          pron: "huu vil yuu kool if yuu soo en EKsıdınt in dı NEYbırhud",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'If' tarafı V2 ('saw') iken soru kısmı 'will' değil 'would' ile sorulmalıdır."
        },
        {
          en: "Who would you call if you saw an accident in the neighborhood?",
          pron: "huu vud yuu kool if yuu soo en EKsıdınt in dı NEYbırhud",
          tag: "Second Conditional (Wh- Soru)",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "Who you would call if you saw an accident in the neighborhood?",
          pron: "huu yuu vud kool if yuu soo en EKsıdınt in dı NEYbırhud",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'would' yardımcı fiili 'you' öznesinden önce gelmelidir ('Who would you call')."
        },
        {
          en: "Who would you call if you see an accident in the neighborhood?",
          pron: "huu vud yuu kool if yuu sii en EKsıdınt in dı NEYbırhud",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumu sorarken ('would you call') 'If' kısmı Geniş Zaman ('see') değil V2 ('saw') olmalıdır."
        }
      ],
      expTR: "Hayali bir acil durumu soran Second Conditional Wh- sorularında 'Who + would + özne + V1 + if + V2?' dizilimi kullanılır.",
      expEN: "In Second Conditional Wh- questions, use 'Who + would + subject + base verb + if + Past Simple (V2)?'.",
      expUA: "У спеціальних питаннях Second Conditional вживайте 'Who + would + підмет + V1 + if + Past Simple (V2)?'."
    },
// ========================================================================
    // B1 SEVİYESİ EK SORULAR — PAKET 7 (SORULAR: 31 - 35 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Teknoloji ve İletişim (If + V1, will + V1)",
      tr: "İnternet bağlantısı çalışırsa iş arkadaşım raporu müdüre gönderecek.",
      ua: "Якщо́ інтерне́т-з'єдна́ння працюва́тиме, мій коле́га наді́шле звіт ме́неджеру.",
      uaPron: "yakŞÇO interNET-zyedNANnya pratsyuVAtıme, miy koLEha naDİŞle zvit MEnejeru",
      correctIndex: 3,
      options: [
        {
          en: "If the internet connection will work, my colleague will send the report to the manager.",
          pron: "if di İNtırnet kıNEKşın vil vörk, may KAliig vil send dı riPOORT tu dı MEnıcır",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If the internet connection works') kullanılmalıdır."
        },
        {
          en: "If the internet connection work, my colleague will send the report to the manager.",
          pron: "if di İNtırnet kıNEKşın vörk, may KAliig vil send dı riPOORT tu dı MEnıcır",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the internet connection' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('works') eklenmelidir."
        },
        {
          en: "If the internet connection worked, my colleague will send the report to the manager.",
          pron: "if di İNtırnet kıNEKşın vörkt, may KAliig vil send dı riPOORT tu dı MEnıcır",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Ana cümlede 'will send' varken 'If' kısmında geçmiş zaman ('worked') kullanılmaz."
        },
        {
          en: "If the internet connection works, my colleague will send the report to the manager.",
          pron: "if di İNtırnet kıNEKşın vörks, may KAliig vil send dı riPOORT tu dı MEnıcır",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "In case the internet connection works, my colleague sends the report to the manager.",
          pron: "in keys di İNtırnet kıNEKşın vörks, may KAliig sendz dı riPOORT tu dı MEnıcır",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "Burada tedbir ('in case') değil doğrudan şarta bağlı gelecek eylemi ('If') vardır."
        }
      ],
      expTR: "Gelecekteki gerçek bir şarta bağlı iş adımında 'If + Geniş Zaman, will + V1' (First Conditional) kalıbı kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Use First Conditional ('If + Present Simple, will + base verb') for a real future work action, adding '-s' for singular subjects.",
      expUA: "Для реальної робочої дії в майбутньому вживайте First Conditional ('If + Present Simple, will + V1'), додаючи '-s' в однині."
    },
    {
      level: "B1",
      sentenceType: "SECOND",
      category: "Second Conditional - Acil Durum ve Mahalle (If + V2, would + V1)",
      tr: "İtfaiyeci erken varsaydı mahalledeki kalabalığa yardım ederdi.",
      ua: "Якби́ поже́жник прибу́в ра́но, він би допомі́г на́товпу в райо́ні.",
      uaPron: "yakBI poJEjnık prıBUV RAno, vin bı dopoMİH NAtovpu v raYOni",
      correctIndex: 1,
      options: [
        {
          en: "If the firefighter would arrive early, he would help the crowd in the neighborhood.",
          pron: "if dı FAYırfaytır vud ıRAYV ÖRli, hii vud help dı kraud in dı NEYbırhud",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' konmaz; fiilin 2. hâli ('arrived') kullanılmalıdır."
        },
        {
          en: "If the firefighter arrived early, he would help the crowd in the neighborhood.",
          pron: "if dı FAYırfaytır ıRAYVD ÖRli, hii vud help dı kraud in dı NEYbırhud",
          tag: "Second Conditional",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "If the firefighter arrives early, he would help the crowd in the neighborhood.",
          pron: "if dı FAYırfaytır ıRAYVZ ÖRli, hii vud help dı kraud in dı NEYbırhud",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumdan bahsedildiği için 'If' kısmı Geniş Zaman ('arrives') değil V2 ('arrived') olmalıdır."
        },
        {
          en: "If the firefighter arrived early, he will help the crowd in the neighborhood.",
          pron: "if dı FAYırfaytır ıRAYVD ÖRli, hii vil help dı kraud in dı NEYbırhud",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali durumlarda ana cümlede 'will' değil 'would' ('he would help') kullanılır."
        },
        {
          en: "Unless the firefighter arrived early, he would help the crowd in the neighborhood.",
          pron: "anLES dı FAYırfaytır ıRAYVD ÖRli, hii vud help dı kraud in dı NEYbırhud",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' erken varmasaydı anlamı verir ve cümlenin mantığını tamamen tersine çevirir."
        }
      ],
      expTR: "Şu anki gerçeğin aksini hayal ederken Second Conditional ('If + V2, would + V1') kalıbı kullanılır.",
      expEN: "Use Second Conditional ('If + Past Simple, would + base verb') to imagine a situation contrary to the present.",
      expUA: "Вживайте Second Conditional ('If + Past Simple, would + V1'), щоб уявити ситуацію, протилежну теперішній."
    },
    {
      level: "B1",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Finans ve Banka Hesabı (will not + V1 + unless + V1)",
      tr: "Müşteri bir banka hesabı açmazsa maaşını alamayacak.",
      ua: "Кліє́нт не отри́має свою́ зарпла́ту, якщо́ не відкри́є ба́нківський раху́нок.",
      uaPron: "kliYENT ne otRImaye svoYU zarpLAtu, yakŞÇO ne vidKRIye BANkivskıy raHUnok",
      correctIndex: 4,
      options: [
        {
          en: "The customer will not receive her salary unless she doesn't open a bank account.",
          pron: "dı KAStımır vil nat riSİİV hör SElıri anLES şii DAzınt OUpın ı benk ıKAUNT",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (açmazsa) anlamındadır; aynı cümlecikte tekrar 'doesn't' kullanılmaz."
        },
        {
          en: "The customer will not receive her salary unless she will open a bank account.",
          pron: "dı KAStımır vil nat riSİİV hör SElıri anLES şii vil OUpın ı benk ıKAUNT",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('opens') kullanılmalıdır."
        },
        {
          en: "The customer will not receive her salary unless she open a bank account.",
          pron: "dı KAStımır vil nat riSİİV hör SElıri anLES şii OUpın ı benk ıKAUNT",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'she' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('opens') eklenmelidir."
        },
        {
          en: "The customer will not receive her salary in case she opens a bank account.",
          pron: "dı KAStımır vil nat riSİİV hör SElıri in keys şii OUpınz ı benk ıKAUNT",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' açarsa diye anlamı verir ve cümlenin anlamını bozar; doğrusu 'unless' (açmazsa) olmalıdır."
        },
        {
          en: "The customer will not receive her salary unless she opens a bank account.",
          pron: "dı KAStımır vil nat riSİİV hör SElıri anLES şii OUpınz ı benk ıKAUNT",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        }
      ],
      expTR: "'Unless + tekil özne + fiil(-s)' ('unless she opens'), olumsuz bir şartı olumlu fiil yapısıyla ifade eder.",
      expEN: "'Unless + singular subject + verb(-s)' ('unless she opens') states a negative condition using an affirmative verb.",
      expUA: "'Unless + однина + дієслово(-s)' ('unless she opens') передає заперечну умову за допомогою стверджувальної форми."
    },
    {
      level: "B1",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Akşam Yürüyüşü Tedbiri (Emir Kipi + in case + V1)",
      tr: "Köprü karanlık olur diye cebine küçük bir el feneri koy.",
      ua: "Поклади́ мале́нький ліхта́рик у кише́ню на ви́падок, якщо́ на мосту́ бу́де те́мно.",
      uaPron: "poklaDI maLENkıy lihTArık u kıŞEnyu na VIpadok, yakŞÇO na mosTU BUde TEMno",
      correctIndex: 0,
      options: [
        {
          en: "Put a small flashlight in your pocket in case the bridge is dark.",
          pron: "put ı smool FLEŞlayt in yor PAkıt in keys dı bric iz daark",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "Put a small flashlight in your pocket in case the bridge will be dark.",
          pron: "put ı smool FLEŞlayt in yor PAkıt in keys dı bric vil bii daark",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('is') gereklidir."
        },
        {
          en: "Put a small flashlight in your pocket unless the bridge is dark.",
          pron: "put ı smool FLEŞlayt in yor PAkıt anLES dı bric iz daark",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' karanlık olmazsa koy anlamı verir; tedbir ('karanlık olur diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Put a small flashlight in your pocket in case the bridge was dark.",
          pron: "put ı smool FLEŞlayt in yor PAkıt in keys dı bric vaz daark",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan önlemlerde 'in case' sonrasında geçmiş zaman ('was') kullanılmaz."
        },
        {
          en: "Put a small flashlight in your pocket in case the bridge are dark.",
          pron: "put ı smool FLEŞlayt in yor PAkıt in keys dı bric aar daark",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'the bridge' tekil özne olduğu için 'are' yerine 'is' kullanılmalıdır."
        }
      ],
      expTR: "Karanlıkta kalma ihtimaline karşı önceden tedbir alırken 'in case + Geniş Zaman' ('in case the bridge is dark') kalıbı kullanılır.",
      expEN: "Use 'in case + Present Simple' ('in case the bridge is dark') when taking a precaution before going out.",
      expUA: "Вживайте 'in case + Present Simple' ('in case the bridge is dark'), коли берете ліхтарик заздалегідь для обережності."
    },
    {
      level: "B1",
      sentenceType: "SECOND",
      category: "Second Conditional - Wh- Seçim Sorusu (Which schedule would you choose if...)",
      tr: "Şirket sana yeni bir iş teklif etseydi hangi çalışma programını seçerdin?",
      ua: "Яки́й гра́фік ти б обра́в, якби́ компа́нія запропонува́ла тобі́ нову́ робо́ту?",
      uaPron: "yaKIY HRAFik tı b obRAV, yakBI komPAniya zapropoNuVAla toBİ noVU roBOtu",
      correctIndex: 2,
      options: [
        {
          en: "Which schedule would you choose if the company would offer you a new job?",
          pron: "viç SKEcuul vud yuu çuuz if dı KAMpıni vud Ofır yuu ı nyuu cab",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' gelmez; fiilin 2. hâli ('offered') kullanılmalıdır."
        },
        {
          en: "Which schedule will you choose if the company offered you a new job?",
          pron: "viç SKEcuul vil yuu çuuz if dı KAMpıni Ofırd yuu ı nyuu cab",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'If' tarafı V2 ('offered') iken soru kısmı 'will' değil 'would' ile sorulmalıdır."
        },
        {
          en: "Which schedule would you choose if the company offered you a new job?",
          pron: "viç SKEcuul vud yuu çuuz if dı KAMpıni Ofırd yuu ı nyuu cab",
          tag: "Second Conditional (Wh- Soru)",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "Which schedule you would choose if the company offered you a new job?",
          pron: "viç SKEcuul yuu vud çuuz if dı KAMpıni Ofırd yuu ı nyuu cab",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'would' yardımcı fiili 'you' öznesinden önce gelmelidir ('Which schedule would you choose')."
        },
        {
          en: "Which schedule would you choose if the company offers you a new job?",
          pron: "viç SKEcuul vud yuu çuuz if dı KAMpıni Ofırz yuu ı nyuu cab",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumu sorarken ('would you choose') 'If' kısmı Geniş Zaman ('offers') değil V2 ('offered') olmalıdır."
        }
      ],
      expTR: "Hayali bir durumu soran Second Conditional Wh- sorularında 'Which + isim + would + özne + V1 + if + V2?' dizilimi kullanılır.",
      expEN: "In Second Conditional Wh- questions, use 'Which + noun + would + subject + base verb + if + Past Simple (V2)?'.",
      expUA: "У спеціальних питаннях Second Conditional вживайте 'Which + іменник + would + підмет + V1 + if + Past Simple (V2)?'."
    },
// ========================================================================
    // B1 SEVİYESİ EK SORULAR — PAKET 8 (SORULAR: 36 - 40 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Topluluk ve Şehir Yaşamı (If + V1, will + V1)",
      tr: "Gönüllüler köprüyü boyarsa yerel halk onları destekleyecek.",
      ua: "Якщо́ волонте́ри пофарбу́ють міст, місце́ві жи́телі підтри́мають їх.",
      uaPron: "yakŞÇO volonTErı pofarBUyut mist, misTSEvi JIteli pidTRImayut yih",
      correctIndex: 2,
      options: [
        {
          en: "If the volunteers will paint the bridge, local residents will support them.",
          pron: "if dı valınTİİRz vil peynt dı bric, LOUkıl REzıdınts vil sıPOORT dem",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If the volunteers paint') kullanılmalıdır."
        },
        {
          en: "If the volunteers paints the bridge, local residents will support them.",
          pron: "if dı valınTİİRz peynts dı bric, LOUkıl REzıdınts vil sıPOORT dem",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'the volunteers' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı getirilmez; doğrusu 'paint' şeklindedir."
        },
        {
          en: "If the volunteers paint the bridge, local residents will support them.",
          pron: "if dı valınTİİRz peynt dı bric, LOUkıl REzıdınts vil sıPOORT dem",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "If the volunteers painted the bridge, local residents will support them.",
          pron: "if dı valınTİİRz PEYNtıd dı bric, LOUkıl REzıdınts vil sıPOORT dem",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Ana cümlede 'will support' varken 'If' kısmında geçmiş zaman ('painted') kullanılmaz."
        },
        {
          en: "In case the volunteers paint the bridge, local residents support them.",
          pron: "in keys dı valınTİİRz peynt dı bric, LOUkıl REzıdınts sıPOORT dem",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "Burada tedbir ('in case') değil doğrudan şarta bağlı gelecek planı ('If') vardır."
        }
      ],
      expTR: "Gelecekteki gerçek bir şarta bağlı topluluk eyleminde 'If + Geniş Zaman, will + V1' (First Conditional) kalıbı kullanılır.",
      expEN: "Use First Conditional ('If + Present Simple, will + base verb') for a real future community action.",
      expUA: "Для реальної майбутньої дії громади вживайте First Conditional ('If + Present Simple, will + V1')."
    },
    {
      level: "B1",
      sentenceType: "SECOND",
      category: "Second Conditional - İş ve Sözleşme (If + V2, would + V1)",
      tr: "Patron bir sözleşme önerseydi iş arkadaşım şirkette kalırdı.",
      ua: "Якби́ бос запропонува́в контра́кт, мій коле́га залиши́вся б у компа́нії.",
      uaPron: "yakBI bos zapropoNuVAV kontRAKT, miy koLEha zalıŞIVsya b u komPAniyi",
      correctIndex: 0,
      options: [
        {
          en: "If the boss suggested a contract, my coworker would stay at the company.",
          pron: "if dı boos sıgCEStıd ı KANtrekt, may KOUvörkır vud stey et dı KAMpıni",
          tag: "Second Conditional",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "If the boss would suggest a contract, my coworker would stay at the company.",
          pron: "if dı boos vud sıgCEST ı KANtrekt, may KOUvörkır vud stey et dı KAMpıni",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' konmaz; fiilin 2. hâli ('suggested') kullanılmalıdır."
        },
        {
          en: "If the boss suggests a contract, my coworker would stay at the company.",
          pron: "if dı boos sıgCESTS ı KANtrekt, may KOUvörkır vud stey et dı KAMpıni",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumdan bahsedildiği için 'If' kısmı Geniş Zaman ('suggests') değil V2 ('suggested') olmalıdır."
        },
        {
          en: "If the boss suggested a contract, my coworker will stay at the company.",
          pron: "if dı boos sıgCEStıd ı KANtrekt, may KOUvörkır vil stey et dı KAMpıni",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali durumlarda ana cümlede 'will' değil 'would' ('my coworker would stay') kullanılır."
        },
        {
          en: "Unless the boss suggested a contract, my coworker would stay at the company.",
          pron: "anLES dı boos sıgCEStıd ı KANtrekt, may KOUvörkır vud stey et dı KAMpıni",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' önermeseydi anlamı verir ve cümlenin mantığını tamamen tersine çevirir."
        }
      ],
      expTR: "Şu anki gerçeğin aksini hayal ederken Second Conditional ('If + V2, would + V1') kalıbı kullanılır.",
      expEN: "Use Second Conditional ('If + Past Simple, would + base verb') to imagine a situation contrary to the present.",
      expUA: "Вживайте Second Conditional ('If + Past Simple, would + V1'), щоб уявити ситуацію, протилежну теперішній."
    },
    {
      level: "B1",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Ulaşım ve Tamirat (cannot + V1 + unless + V1)",
      tr: "Tamirci arabayı tamir etmezse yolcular otoyolda seyahat edemeyecek.",
      ua: "Пасажи́ри не змо́жуть пої́хати по шосе́, якщо́ меха́нік не відремонту́є маши́ну.",
      uaPron: "pasaJIrı ne ZMOjut poYİhatı po şoSE, yakŞÇO meHAnik ne vidremonTUye maŞInu",
      correctIndex: 4,
      options: [
        {
          en: "The passengers cannot travel on the highway unless the mechanic doesn't repair the car.",
          pron: "dı PEsıncırz KEnot TREvıl on dı HAYvey anLES dı mıKEnik DAzınt riPEIR dı kaar",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (tamir etmezse) anlamındadır; aynı cümlecikte tekrar 'doesn't' kullanılmaz."
        },
        {
          en: "The passengers cannot travel on the highway unless the mechanic will repair the car.",
          pron: "dı PEsıncırz KEnot TREvıl on dı HAYvey anLES dı mıKEnik vil riPEIR dı kaar",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('repairs') kullanılmalıdır."
        },
        {
          en: "The passengers cannot travel on the highway unless the mechanic repair the car.",
          pron: "dı PEsıncırz KEnot TREvıl on dı HAYvey anLES dı mıKEnik riPEIR dı kaar",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the mechanic' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('repairs') eklenmelidir."
        },
        {
          en: "The passengers cannot travel on the highway in case the mechanic repairs the car.",
          pron: "dı PEsıncırz KEnot TREvıl on dı HAYvey in keys dı mıKEnik riPEIRZ dı kaar",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' tamir ederse diye anlamı verir ve cümle mantığını bozar; doğrusu 'unless' (etmezse) olmalıdır."
        },
        {
          en: "The passengers cannot travel on the highway unless the mechanic repairs the car.",
          pron: "dı PEsıncırz KEnot TREvıl on dı HAYvey anLES dı mıKEnik riPEIRZ dı kaar",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        }
      ],
      expTR: "'Unless + tekil özne + fiil(-s)' ('unless the mechanic repairs'), olumsuz bir şartı olumlu fiil yapısıyla ifade eder.",
      expEN: "'Unless + singular subject + verb(-s)' ('unless the mechanic repairs') states a negative condition using an affirmative verb.",
      expUA: "'Unless + однина + дієслово(-s)' ('unless the mechanic repairs') передає заперечну умову за допомогою стверджувальної форми."
    },
    {
      level: "B1",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Spor ve Sağlık Tedbiri (Emir Kipi + in case + V1)",
      tr: "Yüzme havuzunda bir arkadaşın ağrı hissederse diye sırt çantanda ilaç taşı.",
      ua: "Носи́ лі́ки в рюкзаку́ на ви́падок, якщо́ друг відчу́є біль у басе́йні.",
      uaPron: "noSI Lİkı v ryukzaKU na VIpadok, yakŞÇO druh vidÇUye bil u baSEYni",
      correctIndex: 1,
      options: [
        {
          en: "Carry some medicine in your backpack in case a friend will feel pain at the swimming pool.",
          pron: "KEri sam MEdısın in yor BEKpek in keys ı frend vil fiil peyn et dı SVİming puul",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('feels') gereklidir."
        },
        {
          en: "Carry some medicine in your backpack in case a friend feels pain at the swimming pool.",
          pron: "KEri sam MEdısın in yor BEKpek in keys ı frend fiilz peyn et dı SVİming puul",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "Carry some medicine in your backpack unless a friend feels pain at the swimming pool.",
          pron: "KEri sam MEdısın in yor BEKpek anLES ı frend fiilz peyn et dı SVİming puul",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' ağrı hissetmezse taşı anlamı verir; tedbir ('hissederse diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Carry some medicine in your backpack in case a friend feel pain at the swimming pool.",
          pron: "KEri sam MEdısın in yor BEKpek in keys ı frend fiil peyn et dı SVİming puul",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'a friend' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('feels') eklenmelidir."
        },
        {
          en: "Carry some medicine in your backpack in case a friend felt pain at the swimming pool.",
          pron: "KEri sam MEdısın in yor BEKpek in keys ı frend felt peyn et dı SVİming puul",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan önlemlerde 'in case' sonrasında geçmiş zaman ('felt') kullanılmaz."
        }
      ],
      expTR: "Olası bir sağlık sorununa karşı önceden tedbir alırken 'in case + Geniş Zaman' ('in case a friend feels pain') kalıbı kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Use 'in case + Present Simple' ('in case a friend feels pain') when taking a precaution, adding '-s' for singular subjects.",
      expUA: "Вживайте 'in case + Present Simple' ('in case a friend feels pain') для завчасної обережності, додаючи '-s' в однині."
    },
    {
      level: "B1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Wh- Sorusu (What will... do if...)",
      tr: "Antrenör spor salonunda yeni bir kural açıklarsa takım arkadaşların ne yapacak?",
      ua: "Що роби́тимуть твої́ това́риші по кома́нді, якщо́ тре́нер поя́снить нове́ пра́вило у спортза́лі?",
      uaPron: "şço roBItımut tvoYİ toVArişi po koMANdi, yakŞÇO TREner poYASnıt noVE PRAvılo u sportZAli",
      correctIndex: 3,
      options: [
        {
          en: "What will your teammates do if the coach will explain a new rule at the gym?",
          pron: "vat vil yor TİİMmeyts duu if dı kouç vil ikSPLEYN ı nyuu ruul et dı cim",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' getirilmez; 'if the coach explains' olmalıdır."
        },
        {
          en: "What will your teammates do if the coach explain a new rule at the gym?",
          pron: "vat vil yor TİİMmeyts duu if dı kouç ikSPLEYN ı nyuu ruul et dı cim",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the coach' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('explains') eklenmelidir."
        },
        {
          en: "What your teammates will do if the coach explains a new rule at the gym?",
          pron: "vat yor TİİMmeyts vil duu if dı kouç ikSPLEYNZ ı nyuu ruul et dı cim",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'will' yardımcı fiili 'your teammates' öznesinden önce gelmelidir ('What will your teammates do')."
        },
        {
          en: "What will your teammates do if the coach explains a new rule at the gym?",
          pron: "vat vil yor TİİMmeyts duu if dı kouç ikSPLEYNZ ı nyuu ruul et dı cim",
          tag: "First Conditional (Wh- Soru)",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "What would your teammates do if the coach explains a new rule at the gym?",
          pron: "vat vud yor TİİMmeyts duu if dı kouç ikSPLEYNZ ı nyuu ruul et dı cim",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'If' kısmı Geniş Zaman ('explains') iken soru kısmı 'would' değil 'will' ile sorulmalıdır."
        }
      ],
      expTR: "Gelecekteki bir kural değişikliğine bağlı tepkiyi sorarken 'What will + özne + do + if + Geniş Zaman?' kalıbı kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Ask about future reactions under a real condition using 'What will + subject + do + if + Present Simple?', adding '-s' for singular subjects.",
      expUA: "Для запитань про реакцію за реальної умови вживайте 'What will + підмет + do + if + Present Simple?', додаючи '-s' в однині."
    },
// ========================================================================
    // B1 SEVİYESİ EK SORULAR — PAKET 9 (SORULAR: 41 - 45 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "ZERO_FIRST",
      category: "Zero Conditional - Kütüphane ve Çalışma Ortamı (If + V1, V1)",
      tr: "Kütüphanede sessizlik olduğunda üniversite öğrencileri ödevlerini zamanında bitirir.",
      ua: "Якщо́ в бібліоте́ці ти́ша, студе́нти університе́ту закі́нчують дома́шнє завда́ння вча́сно.",
      uaPron: "yakŞÇO v biblioTEtsi TIşa, stuDENtı universıTEtu zaKİNçuyut doMAşnye zavDANnya VÇASno",
      correctIndex: 4,
      options: [
        {
          en: "If there will be silence at the library, university students finish their homework on time.",
          pron: "if deır vil bii SAYlıns et dı LAYbreri, yuunıVÖRsıti STYUUdınts Fİniş deır HOUMvörk on taym",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If there is') kullanılmalıdır."
        },
        {
          en: "If there is silence at the library, university students finishes their homework on time.",
          pron: "if deır iz SAYlıns et dı LAYbreri, yuunıVÖRsıti STYUUdınts Fİnişız deır HOUMvörk on taym",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'university students' çoğul özne olduğu için Geniş Zamanda fiile '-es' takısı getirilmez; doğrusu 'finish' şeklindedir."
        },
        {
          en: "If there was silence at the library, university students finish their homework on time.",
          pron: "if deır vaz SAYlıns et dı LAYbreri, yuunıVÖRsıti STYUUdınts Fİniş deır HOUMvörk on taym",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Her zaman geçerli genel bir kural (Zero Conditional) anlatılırken geçmiş zaman ('was') kullanılmaz."
        },
        {
          en: "Unless there is silence at the library, university students finish their homework on time.",
          pron: "anLES deır iz SAYlıns et dı LAYbreri, yuunıVÖRsıti STYUUdınts Fİniş deır HOUMvörk on taym",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' sessizlik olmazsa anlamı verir ve cümlenin mantığını tamamen tersine çevirir."
        },
        {
          en: "If there is silence at the library, university students finish their homework on time.",
          pron: "if deır iz SAYlıns et dı LAYbreri, yuunıVÖRsıti STYUUdınts Fİniş deır HOUMvörk on taym",
          tag: "Zero Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        }
      ],
      expTR: "Her zaman geçerli genel durumları anlatırken her iki tarafta da Geniş Zaman ('is ... finish') kullanılır.",
      expEN: "Use Present Simple in both clauses ('is ... finish') to describe general truths that are always valid.",
      expUA: "Для опису загальних фактів вживайте Present Simple в обох частинах ('is ... finish')."
    },
    {
      level: "B1",
      sentenceType: "SECOND",
      category: "Second Conditional - Ulaşım ve Yardımlaşma (If + V2, would + V1)",
      tr: "Akrabam bana bisikletini ödünç verseydi zaman kaybetmezdim (boşa harcamazdım).",
      ua: "Якби́ мій ро́дич пози́чив мені́ свій велосипе́д, я б не витрача́в час.",
      uaPron: "yakBI miy ROdıç poZIçıv meNİ sviy velosıPED, ya b ne vıtraÇAV ças",
      correctIndex: 1,
      options: [
        {
          en: "If my relative would lend me his bicycle, I would not waste time.",
          pron: "if may RElıtiv vud lend mii hiz BAYsıkıl, ay vud nat veyst taym",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' konmaz; fiilin 2. hâli ('lent') kullanılmalıdır."
        },
        {
          en: "If my relative lent me his bicycle, I would not waste time.",
          pron: "if may RElıtiv lent mii hiz BAYsıkıl, ay vud nat veyst taym",
          tag: "Second Conditional",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "If my relative lends me his bicycle, I would not waste time.",
          pron: "if may RElıtiv lendz mii hiz BAYsıkıl, ay vud nat veyst taym",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumdan bahsedildiği için 'If' kısmı Geniş Zaman ('lends') değil V2 ('lent') olmalıdır."
        },
        {
          en: "If my relative lent me his bicycle, I will not waste time.",
          pron: "if may RElıtiv lent mii hiz BAYsıkıl, ay vil nat veyst taym",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali durumlarda ana cümlede 'will not' değil 'would not' ('I would not waste') kullanılır."
        },
        {
          en: "Unless my relative lent me his bicycle, I would not waste time.",
          pron: "anLES may RElıtiv lent mii hiz BAYsıkıl, ay vud nat veyst taym",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' ödünç vermeseydi anlamı verir ve cümlenin mantığını tamamen tersine çevirir."
        }
      ],
      expTR: "Şu anki gerçeğin aksini hayal ederken Second Conditional ('If + V2, would + V1') kalıbı kullanılır; 'lend' fiilinin 2. hâli 'lent' şeklindedir.",
      expEN: "Use Second Conditional ('If + Past Simple, would + base verb') for unreal situations; the past form of 'lend' is 'lent'.",
      expUA: "Вживайте Second Conditional ('If + Past Simple, would + V1') для уявних ситуацій; минула форма дієслова 'lend' — 'lent'."
    },
    {
      level: "B1",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Tren Yolculuğu ve Zamanlama (will not + V1 + unless + V1)",
      tr: "Yolcu tren garına zamanında ulaşmazsa akşam trenini yakalayamayacak.",
      ua: "Пасажи́рка не всти́гне на вечі́рній по́тяг, якщо́ не діста́неться вокза́лу вча́сно.",
      uaPron: "pasaJIRka ne VSTIHne na veÇİRniy POtyah, yakŞÇO ne disTAnetsya vokZAlu VÇASno",
      correctIndex: 3,
      options: [
        {
          en: "The passenger will not catch the evening train unless she doesn't reach the train station on time.",
          pron: "dı PEsıncır vil nat keç di İİVning treyn anLES şii DAzınt riiç dı treyn STEYşın on taym",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (ulaşmazsa) anlamındadır; aynı cümlecikte tekrar 'doesn't' kullanılmaz."
        },
        {
          en: "The passenger will not catch the evening train unless she will reach the train station on time.",
          pron: "dı PEsıncır vil nat keç di İİVning treyn anLES şii vil riiç dı treyn STEYşın on taym",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('reaches') kullanılmalıdır."
        },
        {
          en: "The passenger will not catch the evening train unless she reach the train station on time.",
          pron: "dı PEsıncır vil nat keç di İİVning treyn anLES şii riiç dı treyn STEYşın on taym",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'she' tekil özne olduğu için Geniş Zamanda fiile '-es' takısı ('reaches') eklenmelidir."
        },
        {
          en: "The passenger will not catch the evening train unless she reaches the train station on time.",
          pron: "dı PEsıncır vil nat keç di İİVning treyn anLES şii Rİİçız dı treyn STEYşın on taym",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "The passenger will not catch the evening train in case she reaches the train station on time.",
          pron: "dı PEsıncır vil nat keç di İİVning treyn in keys şii Rİİçız dı treyn STEYşın on taym",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' ulaşırsa diye anlamı verir ve cümlenin anlamını bozar; doğrusu 'unless' (ulaşmazsa) olmalıdır."
        }
      ],
      expTR: "'Unless + tekil özne + fiil(-es)' ('unless she reaches'), olumsuz bir şartı olumlu fiil yapısıyla ifade eder.",
      expEN: "'Unless + singular subject + verb(-es)' ('unless she reaches') states a negative condition using an affirmative verb.",
      expUA: "'Unless + однина + дієслово(-es)' ('unless she reaches') передає заперечну умову за допомогою стверджувальної форми."
    },
    {
      level: "B1",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Rapor ve Ekran Kontrolü Tedbiri (Emir Kipi + in case + V1)",
      tr: "Dizüstü bilgisayar ekranında bir hata fark edersin diye raporu şimdi kontrol et.",
      ua: "Переві́р звіт за́раз на ви́падок, якщо́ помі́тиш поми́лку на екра́ні ноутбу́ка.",
      uaPron: "pereVİR zvit ZAraz na VIpadok, yakŞÇO poMİtış poMILku na ekRAni noutBUka",
      correctIndex: 0,
      options: [
        {
          en: "Check the report now in case you notice a mistake on the laptop screen.",
          pron: "çek dı riPOORT nau in keys yuu NOUtıs ı mıSTEYK on dı LEPtap skriin",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "Check the report now in case you will notice a mistake on the laptop screen.",
          pron: "çek dı riPOORT nau in keys yuu vil NOUtıs ı mıSTEYK on dı LEPtap skriin",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('notice') gereklidir."
        },
        {
          en: "Check the report now unless you notice a mistake on the laptop screen.",
          pron: "çek dı riPOORT nau anLES yuu NOUtıs ı mıSTEYK on dı LEPtap skriin",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' fark etmezsen kontrol et anlamı verir; tedbir ('fark edersin diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Check the report now in case you noticed a mistake on the laptop screen.",
          pron: "çek dı riPOORT nau in keys yuu NOUtıst ı mıSTEYK on dı LEPtap skriin",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan önlemlerde 'in case' sonrasında geçmiş zaman ('noticed') kullanılmaz."
        },
        {
          en: "Check the report now in case you notices a mistake on the laptop screen.",
          pron: "çek dı riPOORT nau in keys yuu NOUtısız ı mıSTEYK on dı LEPtap skriin",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'you' öznesiyle Geniş Zamanda fiile '-s' takısı getirilmez; doğrusu 'notice' şeklindedir."
        }
      ],
      expTR: "Bir hata çıkması ihtimaline karşı önceden tedbir alırken 'in case + Geniş Zaman' ('in case you notice a mistake') kalıbı kullanılır.",
      expEN: "Use 'in case + Present Simple' ('in case you notice a mistake') when checking something in advance as a precaution.",
      expUA: "Вживайте 'in case + Present Simple' ('in case you notice a mistake'), коли перевіряєте щось заздалегідь для обережності."
    },
    {
      level: "B1",
      sentenceType: "SECOND",
      category: "Second Conditional - Wh- Kişi Sorusu (Who would... talk to if...)",
      tr: "Partnerin gelecek için yeni bir hedef seçseydi kiminle konuşurdu?",
      ua: "З ким би поговори́ла твоя́ партне́рка, якби́ обра́ла нову́ ціль на майбу́тнє?",
      uaPron: "z kım bı pohovoRIla tvoYA partNERka, yakBI obRAla noVU tsil na mayBUTnye",
      correctIndex: 2,
      options: [
        {
          en: "Who would your partner talk to if she would choose a new goal for the future?",
          pron: "huu vud yor PAARTnır took tu if şii vud çuuz ı nyuu goul foor dı FYUUçır",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' gelmez; fiilin 2. hâli ('chose') kullanılmalıdır."
        },
        {
          en: "Who will your partner talk to if she chose a new goal for the future?",
          pron: "huu vil yor PAARTnır took tu if şii çouz ı nyuu goul foor dı FYUUçır",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'If' tarafı V2 ('chose') iken soru kısmı 'will' değil 'would' ile sorulmalıdır."
        },
        {
          en: "Who would your partner talk to if she chose a new goal for the future?",
          pron: "huu vud yor PAARTnır took tu if şii çouz ı nyuu goul foor dı FYUUçır",
          tag: "Second Conditional (Wh- Soru)",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "Who your partner would talk to if she chose a new goal for the future?",
          pron: "huu yor PAARTnır vud took tu if şii çouz ı nyuu goul foor dı FYUUçır",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'would' yardımcı fiili 'your partner' öznesinden önce gelmelidir ('Who would your partner talk to')."
        },
        {
          en: "Who would your partner talk to if she chooses a new goal for the future?",
          pron: "huu vud yor PAARTnır took tu if şii ÇUUzız ı nyuu goul foor dı FYUUçır",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumu sorarken ('would your partner talk to') 'If' kısmı Geniş Zaman ('chooses') değil V2 ('chose') olmalıdır."
        }
      ],
      expTR: "Hayali bir durumu soran Second Conditional Wh- sorularında 'Who + would + özne + V1 + if + V2?' dizilimi kullanılır; 'choose' fiilinin 2. hâli 'chose' şeklindedir.",
      expEN: "In Second Conditional Wh- questions, use 'Who + would + subject + base verb + if + Past Simple (V2)?'; the past form of 'choose' is 'chose'.",
      expUA: "У спеціальних питаннях Second Conditional вживайте 'Who + would + підмет + V1 + if + Past Simple (V2)?'; минула форма дієслова 'choose' — 'chose'."
    },
// ========================================================================
    // B1 SEVİYESİ EK SORULAR — PAKET 10 (SORULAR: 46 - 50 / B1 TAMAMLANDI!)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Şirket ve Bütçe Planı (If + V1, will + V1)",
      tr: "Müdür projeyi onaylarsa iş arkadaşlarım yeni dizüstü bilgisayarlar sipariş edecek.",
      ua: "Якщо́ ме́неджер схва́лить проє́кт, мої́ коле́ги замо́влять нові́ ноутбу́ки.",
      uaPron: "yakŞÇO MEnejer SHVAlıt proYEKT, moYİ koLEhı zaMOVlyat noVİ noutBUkı",
      correctIndex: 1,
      options: [
        {
          en: "If the manager will approve the project, my colleagues will order new laptops.",
          pron: "if dı MEnıcır vil ıPRUUV dı PRACekt, may KAliigz vil OORdır nyuu LEPtops",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' gelmez; Geniş Zaman ('If the manager approves') kullanılmalıdır."
        },
        {
          en: "If the manager approves the project, my colleagues will order new laptops.",
          pron: "if dı MEnıcır ıPRUUVZ dı PRACekt, may KAliigz vil OORdır nyuu LEPtops",
          tag: "First Conditional",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "If the manager approve the project, my colleagues will order new laptops.",
          pron: "if dı MEnıcır ıPRUUV dı PRACekt, may KAliigz vil OORdır nyuu LEPtops",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the manager' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('approves') eklenmelidir."
        },
        {
          en: "If the manager approved the project, my colleagues will order new laptops.",
          pron: "if dı MEnıcır ıPRUUVD dı PRACekt, may KAliigz vil OORdır nyuu LEPtops",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Ana cümlede 'will order' varken 'If' kısmında geçmiş zaman ('approved') kullanılmaz."
        },
        {
          en: "In case the manager approves the project, my colleagues order new laptops.",
          pron: "in keys dı MEnıcır ıPRUUVZ dı PRACekt, may KAliigz OORdır nyuu LEPtops",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "Burada tedbir ('in case') değil doğrudan şarta bağlı gelecek planı ('If') vardır."
        }
      ],
      expTR: "Gelecekteki gerçek bir iş planını anlatırken 'If + Geniş Zaman, will + V1' (First Conditional) kalıbı kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Use First Conditional ('If + Present Simple, will + base verb') for a real future business plan, adding '-s' for singular subjects.",
      expUA: "Для реального робочого плану на майбутнє вживайте First Conditional ('If + Present Simple, will + V1'), додаючи '-s' в однині."
    },
    {
      level: "B1",
      sentenceType: "SECOND",
      category: "Second Conditional - Topluluk ve Çevre Gönüllülüğü (If + V2, would + V1)",
      tr: "Gönüllüler parkı temizleseydi yerel halk mahallede daha fazla zaman geçirirdi.",
      ua: "Якби́ волонте́ри прибра́ли парк, місце́ві жи́телі проводи́ли б бі́льше ча́су в райо́ні.",
      uaPron: "yakBI volonTErı prıbRAli park, misTSEvi JIteli provoDIlı b BİLşe ÇAsu v raYOni",
      correctIndex: 3,
      options: [
        {
          en: "If the volunteers would clean the park, local residents would spend more time in the neighborhood.",
          pron: "if dı valınTİİRz vud kliin dı paark, LOUkıl REzıdınts vud spend moor taym in dı NEYbırhud",
          tag: "If + would Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'would' konmaz; fiilin 2. hâli ('cleaned') kullanılmalıdır."
        },
        {
          en: "If the volunteers clean the park, local residents would spend more time in the neighborhood.",
          pron: "if dı valınTİİRz kliin dı paark, LOUkıl REzıdınts vud spend moor taym in dı NEYbırhud",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali bir durumdan bahsedildiği için 'If' kısmı Geniş Zaman ('clean') değil V2 ('cleaned') olmalıdır."
        },
        {
          en: "If the volunteers cleaned the park, local residents will spend more time in the neighborhood.",
          pron: "if dı valınTİİRz kliind dı paark, LOUkıl REzıdınts vil spend moor taym in dı NEYbırhud",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hayali durumlarda ana cümlede 'will' değil 'would' ('would spend') kullanılır."
        },
        {
          en: "If the volunteers cleaned the park, local residents would spend more time in the neighborhood.",
          pron: "if dı valınTİİRz kliind dı paark, LOUkıl REzıdınts vud spend moor taym in dı NEYbırhud",
          tag: "Second Conditional",
          tagClass: "kt-second",
          whyNotTR: ""
        },
        {
          en: "Unless the volunteers cleaned the park, local residents would spend more time in the neighborhood.",
          pron: "anLES dı valınTİİRz kliind dı paark, LOUkıl REzıdınts vud spend moor taym in dı NEYbırhud",
          tag: "Zıt Anlam Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' temizlemeseydi anlamı verir ve cümlenin mantığını tamamen tersine çevirir."
        }
      ],
      expTR: "Şu anki gerçeğin aksini hayal ederken Second Conditional ('If + V2, would + V1') kalıbı kullanılır.",
      expEN: "Use Second Conditional ('If + Past Simple, would + base verb') to imagine a situation contrary to the present.",
      expUA: "Вживайте Second Conditional ('If + Past Simple, would + V1'), щоб уявити ситуацію, протилежну теперішній."
    },
    {
      level: "B1",
      sentenceType: "UNLESS_INCASE",
      category: "Unless - Spor ve Katılım Kuralı (cannot + V1 + unless + V1)",
      tr: "Takım arkadaşlarım antrenörün tavsiyesine güvenmezse stadyumda yarışamayacağız.",
      ua: "Ми не змо́жемо змага́тися на стадіо́ні, якщо́ мої́ това́риші по кома́нді не дові́ряться пора́ді тре́нера.",
      uaPron: "mı ne ZMOjemo zmaHAtısya na stadiOni, yakŞÇO moYİ toVArişi po koMANdi ne doVİryatsya poRAdi TREnera",
      correctIndex: 0,
      options: [
        {
          en: "We cannot compete at the stadium unless my teammates trust the coach's advice.",
          pron: "vii KEnot kımPİİT et dı STEYdiım anLES may TİİMmeyts trast dı KOUçız edVAYS",
          tag: "Unless (İstisna / Şart)",
          tagClass: "kt-unless",
          whyNotTR: ""
        },
        {
          en: "We cannot compete at the stadium unless my teammates don't trust the coach's advice.",
          pron: "vii KEnot kımPİİT et dı STEYdiım anLES may TİİMmeyts dount trast dı KOUçız edVAYS",
          tag: "Unless + Olumsuz Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' zaten 'if ... not' (güvenmezse) anlamındadır; aynı cümlecikte tekrar 'don't' kullanılmaz."
        },
        {
          en: "We cannot compete at the stadium unless my teammates will trust the coach's advice.",
          pron: "vii KEnot kımPİİT et dı STEYdiım anLES may TİİMmeyts vil trast dı KOUçız edVAYS",
          tag: "Unless + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' bağlacından sonra 'will' gelmez; Geniş Zaman ('trust') kullanılmalıdır."
        },
        {
          en: "We cannot compete at the stadium in case my teammates trust the coach's advice.",
          pron: "vii KEnot kımPİİT et dı STEYdiım in keys may TİİMmeyts trast dı KOUçız edVAYS",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' güvenirse diye anlamı verir ve cümlenin anlamını bozar; doğrusu 'unless' (güvenmezse) olmalıdır."
        },
        {
          en: "We cannot compete at the stadium unless my teammates trusts the coach's advice.",
          pron: "vii KEnot kımPİİT et dı STEYdiım anLES may TİİMmeyts trasts dı KOUçız edVAYS",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'my teammates' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı getirilmez; doğrusu 'trust' şeklindedir."
        }
      ],
      expTR: "'Unless + olumlu fiil' ('unless my teammates trust'), 'if my teammates don't trust' (güvenmezse) anlamını verir ve tekrar olumsuzluk eki almaz.",
      expEN: "'Unless + affirmative verb' ('unless my teammates trust') means 'if they don't trust' and never takes a negative verb.",
      expUA: "'Unless + стверджувальне дієслово' ('unless my teammates trust') означає «якщо вони не довіряться» і не вживається із запереченням."
    },
    {
      level: "B1",
      sentenceType: "UNLESS_INCASE",
      category: "In Case - Seyahat ve Hava Durumu Tedbiri (Emir Kipi + in case + V1)",
      tr: "Yolcular şehir merkezinde ıslanır diye sırt çantana fazladan bir şemsiye koy.",
      ua: "Поклади́ додатко́ву парасо́льку в рюкза́к на ви́падок, якщо́ пасажи́ри промо́кнуть у це́нтрі мі́ста.",
      uaPron: "poklaDI dodatKOvu paraSOLku v ryukZAK na VIpadok, yakŞÇO pasaJIrı proMOKnut u TSENtri MİSta",
      correctIndex: 4,
      options: [
        {
          en: "Put an extra umbrella in your backpack in case the passengers will get wet downtown.",
          pron: "put en EKstra amBREla in yor BEKpek in keys dı PEsıncırz vil get vet daunTAUN",
          tag: "In case + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'In case' bağlacından sonra asla 'will' kullanılmaz; Geniş Zaman ('get') gereklidir."
        },
        {
          en: "Put an extra umbrella in your backpack unless the passengers get wet downtown.",
          pron: "put en EKstra amBREla in yor BEKpek anLES dı PEsıncırz get vet daunTAUN",
          tag: "Anlam Karışıklığı",
          tagClass: "kt-trap",
          whyNotTR: "'Unless' ıslanmazlarsa koy anlamı verir; tedbir ('ıslanır diye') için 'in case' kullanılmalıdır."
        },
        {
          en: "Put an extra umbrella in your backpack in case the passengers got wet downtown.",
          pron: "put en EKstra amBREla in yor BEKpek in keys dı PEsıncırz gat vet daunTAUN",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Gelecek ihtimaline karşı şimdiden alınan önlemlerde 'in case' sonrasında geçmiş zaman ('got') kullanılmaz."
        },
        {
          en: "Put an extra umbrella in your backpack in case the passengers gets wet downtown.",
          pron: "put en EKstra amBREla in yor BEKpek in keys dı PEsıncırz gets vet daunTAUN",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'the passengers' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı getirilmez; doğrusu 'get' şeklindedir."
        },
        {
          en: "Put an extra umbrella in your backpack in case the passengers get wet downtown.",
          pron: "put en EKstra amBREla in yor BEKpek in keys dı PEsıncırz get vet daunTAUN",
          tag: "In Case (Tedbir)",
          tagClass: "kt-unless",
          whyNotTR: ""
        }
      ],
      expTR: "Yolcuların yağmurda ıslanması ihtimaline karşı önceden tedbir alırken 'in case + Geniş Zaman' ('in case the passengers get wet') kalıbı kullanılır.",
      expEN: "Use 'in case + Present Simple' ('in case the passengers get wet') when packing an extra item as a precaution.",
      expUA: "Вживайте 'in case + Present Simple' ('in case the passengers get wet'), коли берете додаткову річ заздалегідь для обережності."
    },
    {
      level: "B1",
      sentenceType: "ZERO_FIRST",
      category: "First Conditional - Wh- Sorusu (Where will... meet if...)",
      tr: "Otoyolda trafik durursa iş arkadaşın müşterilerle nerede buluşacak?",
      ua: "Де твій коле́га зустрі́неться з кліє́нтами, якщо́ рух на шосе́ зупи́ниться?",
      uaPron: "de tviy koLEha zusTRİnetsya z kliYENtamı, yakŞÇO ruh na şoSE zuPInıtsya",
      correctIndex: 2,
      options: [
        {
          en: "Where will your coworker meet the customers if the traffic will stop on the highway?",
          pron: "veer vil yor KOUvörkır miit dı KAStımırz if dı TREfik vil stap on dı HAYvey",
          tag: "If + will Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'If' koşul cümleciğinin içine asla 'will' getirilmez; 'if the traffic stops' olmalıdır."
        },
        {
          en: "Where will your coworker meet the customers if the traffic stop on the highway?",
          pron: "veer vil yor KOUvörkır miit dı KAStımırz if dı TREfik stap on dı HAYvey",
          tag: "Tekil Özne -s Eksikliği",
          tagClass: "kt-trap",
          whyNotTR: "'the traffic' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('stops') eklenmelidir."
        },
        {
          en: "Where will your coworker meet the customers if the traffic stops on the highway?",
          pron: "veer vil yor KOUvörkır miit dı KAStımırz if dı TREfik staps on dı HAYvey",
          tag: "First Conditional (Wh- Soru)",
          tagClass: "kt-zerofirst",
          whyNotTR: ""
        },
        {
          en: "Where your coworker will meet the customers if the traffic stops on the highway?",
          pron: "veer yor KOUvörkır vil miit dı KAStımırz if dı TREfik staps on dı HAYvey",
          tag: "Soru Hali",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesinde 'will' yardımcı fiili 'your coworker' öznesinden önce gelmelidir ('Where will your coworker meet')."
        },
        {
          en: "Where would your coworker meet the customers if the traffic stops on the highway?",
          pron: "veer vud yor KOUvörkır miit dı KAStımırz if dı TREfik staps on dı HAYvey",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'If' kısmı Geniş Zaman ('stops') iken soru kısmı 'would' değil 'will' ile sorulmalıdır."
        }
      ],
      expTR: "Gelecekteki bir ulaşım aksaklığına bağlı buluşma yerini sorarken 'Where will + özne + V1 + if + Geniş Zaman?' kalıbı kullanılır; tekil öznede fiil '-s' alır.",
      expEN: "Ask about a future meeting location under a real condition using 'Where will + subject + base verb + if + Present Simple?', adding '-s' for singular subjects.",
      expUA: "Для запитань про місце зустрічі за реальної умови вживайте 'Where will + підмет + V1 + if + Present Simple?', додаючи '-s' в однині."
    }
  ];
