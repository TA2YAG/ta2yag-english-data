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
    }
  ];
