  const RS_QUESTION_BANK = [
    // ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ BAŞLANGIÇ SORULARI (1 - 15)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - say vs. tell (Statements)",
      tr: "Kız kardeşim bana yeni kafede çok mutlu olduğunu söyledi.",
      ua: "Моя́ сестра́ сказа́ла мені́, що вона́ ду́же щасли́ва в ново́му кафе́.",
      uaPron: "moYA sesTRA skaZAla meNİ, şço voNA DUje şçasLIva v noVOmu kaFE",
      correctIndex: 1,
      options: [
        {
          en: "My sister told that she was very happy at the new cafe.",
          pron: "may SİStır tould det şii vaz VEri HEpi et dı nyuu kaFEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'tell' (told) fiilinden sonra mutlaka kime söylendiği ('me') belirtilmelidir; 'told that' kullanılamaz."
        },
        {
          en: "My sister told me that she was very happy at the new cafe.",
          pron: "may SİStır tould mii det şii vaz VEri HEpi et dı nyuu kaFEY",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My sister said me that she was very happy at the new cafe.",
          pron: "may SİStır sed mii det şii vaz VEri HEpi et dı nyuu kaFEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' (said) fiili doğrudan kişi nesnesi ('me') almaz; kişi belirtilecekse 'told me' veya 'said to me' kullanılmalıdır."
        },
        {
          en: "My sister told me that she is very happy at the new cafe.",
          pron: "may SİStır tould mii det şii iz VEri HEpi et dı nyuu kaFEY",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarma fiili geçmiş zamanda ('told me') olduğu için içerideki 'is' fiili geçmişe kaydırılarak 'was' yapılmalıdır."
        },
        {
          en: "My sister asked me that she was very happy at the new cafe.",
          pron: "may SİStır askt mii det şii vaz VEri HEpi et dı nyuu kaFEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'ask' sormak anlamına gelir; düz bir bilgi cümlesini aktarırken 'told me' kullanılır."
        }
      ],
      expTR: "Kişi belirterek düz bir cümleyi aktarırken 'told + kişi + (that)' kalıbı kullanılır ve 'am/is' geçmişe kayarak 'was' olur.",
      expEN: "Use 'told + person + (that)' when mentioning the listener in a statement, and shift 'am/is' back to 'was'.",
      expUA: "Коли вказується співрозмовник у розповідному реченні, вживається 'told + особа + (that)', а 'am/is' змінюється на 'was'."
    },
    {
      level: "A1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Yer Sorma (Reported Wh- Question: Where)",
      tr: "Turist bana en yakın feribot iskelesinin nerede olduğunu sordu.",
      ua: "Тури́ст запита́в мене́, де знахо́диться найбли́жчий поро́мний терміна́л.",
      uaPron: "tuRIST zapıTAV meNE, de znaHOdıtsya nayBLIJçıy poROMnıy termiNAL",
      correctIndex: 3,
      options: [
        {
          en: "The tourist asked me where was the nearest ferry terminal.",
          pron: "dı TUurist askt mii veer vaz dı Nİİrıst FEri TÖÖRmınıl",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı sorularda soru devrikliği bozulur; 'was' yardımcı fiili özneden ('the nearest ferry terminal') sonra gelmelidir."
        },
        {
          en: "The tourist asked me where is the nearest ferry terminal.",
          pron: "dı TUurist askt mii veer iz dı Nİİrıst FEri TÖÖRmınıl",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hem devrik soru sırası kullanılmış hem de 'is' fiili geçmişe ('was') kaydırılmamıştır."
        },
        {
          en: "The tourist said me where the nearest ferry terminal was.",
          pron: "dı TUurist sed mii veer dı Nİİrıst FEri TÖÖRmınıl vaz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru aktarılırken 'said me' değil 'asked me' kullanılır."
        },
        {
          en: "The tourist asked me where the nearest ferry terminal was.",
          pron: "dı TUurist askt mii veer dı Nİİrıst FEri TÖÖRmınıl vaz",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The tourist asked me if where the nearest ferry terminal was.",
          pron: "dı TUurist askt mii if veer dı Nİİrıst FEri TÖÖRmınıl vaz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'where' gibi bir Wh- soru kelimesi varken önüne ayrıca 'if' getirilmez."
        }
      ],
      expTR: "Wh- soruları aktarılırken soru kelimesinden sonra düz cümle sırası (Özne + Fiil) gelir ve 'is' geçmişe kayarak 'was' olur.",
      expEN: "In reported Wh- questions, use statement word order (Subject + Verb) after the question word and shift 'is' to 'was'.",
      expUA: "У непрямих спеціальних питаннях після питального слова йде прямий порядок слів (Підмет + Присудок), а 'is' переходить у 'was'."
    },
    {
      level: "A1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumlu Rica (Commands & Requests)",
      tr: "Nazik garson bizden pencere kenarındaki masaya oturmamızı rica etti.",
      ua: "Вві́чливий офіціа́нт попроси́в нас сі́сти за сто́лик бі́ля вікна́.",
      uaPron: "VVİÇlıvıy ofitsiANT poproSIV nas SİStı za STOlık Bİlya vikNA",
      correctIndex: 0,
      options: [
        {
          en: "The kind waiter asked us to sit at the table by the window.",
          pron: "dı kaynd VEYtır askt as tuu sit et dı TEYbıl bay dı VİNdou",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "The kind waiter asked us sit at the table by the window.",
          pron: "dı kaynd VEYtır askt as sit et dı TEYbıl bay dı VİNdou",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Rica ve emir aktarımında 'asked + kişi' yapısından sonra fiilin önüne mutlaka 'to' getirilmelidir ('to sit')."
        },
        {
          en: "The kind waiter asked to sit us at the table by the window.",
          pron: "dı kaynd VEYtır askt tuu sit as et dı TEYbıl bay dı VİNdou",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Kime rica edildiği ('us') 'asked' fiilinden hemen sonra, 'to' edatından önce yazılmalıdır."
        },
        {
          en: "The kind waiter said us to sit at the table by the window.",
          pron: "dı kaynd VEYtır sed as tuu sit et dı TEYbıl bay dı VİNdou",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Rica aktarırken 'said us' kullanılmaz; 'asked us to + V1' kalıbı kullanılır."
        },
        {
          en: "The kind waiter asked us that we sat at the table by the window.",
          pron: "dı kaynd VEYtır askt as det vii set et dı TEYbıl bay dı VİNdou",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "İngilizcede rica aktarırken 'that + geçmiş zaman' yerine mastar yapısı ('to sit') kullanılır."
        }
      ],
      expTR: "Birinden bir şey yapmasını rica ederken 'asked + kişi + to + V1' yapısı kullanılır.",
      expEN: "To report a polite request, use the structure 'asked + person + to + base verb'.",
      expUA: "Щоб передати ввічливе прохання, використовуйте структуру 'asked + особа + to + інфінітив'."
    },
    {
      level: "A1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Zaman Kaydırma (will -> would)",
      tr: "Arkadaşım ertesi gün benimle merkez istasyonda buluşacağını söyledi.",
      ua: "Мій друг сказа́в, що зустрі́неться зі мно́ю на центра́льному вокза́лі насту́пного дня.",
      uaPron: "miy druh skaZAV, şço zustRİnetsya zi MNOyu na tsentRALnomu vokZAli nasTUPnoho dnya",
      correctIndex: 2,
      options: [
        {
          en: "My friend told he would meet me at the central station the next day.",
          pron: "may frend tould hii vud miit mii et dı SENtrıl STEYşın dı nekst dey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'told' fiilinden sonra dinleyici kişi belirtilmediği için 'told' yerine 'said' kullanılmalıdır."
        },
        {
          en: "My friend said he will meet me at the central station tomorrow.",
          pron: "may frend sed hii vil miit mii et dı SENtrıl STEYşın tuMArou",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarma fiili geçmiş zamanda ('said') olduğu için 'will' yerine 'would', 'tomorrow' yerine 'the next day' kullanılmalıdır."
        },
        {
          en: "My friend said he would meet me at the central station the next day.",
          pron: "may frend sed hii vud miit mii et dı SENtrıl STEYşın dı nekst dey",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My friend said me he would meet me at the central station the next day.",
          pron: "may frend sed mii hii vud miit mii et dı SENtrıl STEYşın dı nekst dey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'said' fiilinden hemen sonra 'me' getirilmez."
        },
        {
          en: "My friend said he would met me at the central station the next day.",
          pron: "may frend sed hii vud met mii et dı SENtrıl STEYşın dı nekst dey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'would' kipinden sonra fiil her zaman yalın halde ('meet') kullanılır, V2 ('met') gelmez."
        }
      ],
      expTR: "Geçmiş zamanlı aktarmalarda (said) 'will' yardımcı fiili 'would'a, 'tomorrow' ise 'the next day' ifadesine dönüşür.",
      expEN: "In past reported speech (said), 'will' shifts to 'would' and 'tomorrow' changes to 'the next day'.",
      expUA: "У непрямій мові після 'said' дієслово 'will' змінюється на 'would', а 'tomorrow' — на 'the next day'."
    },
    {
      level: "A1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: if)",
      tr: "Bilet görevlisi çantalarımız için yardıma ihtiyacımız olup olmadığını sordu.",
      ua: "Працівни́к ка́си запита́в, чи потрі́бна нам допомо́га з на́шими су́мками.",
      uaPron: "pratsivNIK KAsı zapıTAV, çı potRİBna nam dopoMOha z NAşımı SUMkamı",
      correctIndex: 4,
      options: [
        {
          en: "The ticket officer asked did we need any help with our bags.",
          pron: "dı Tİkıt Ofisır askt did vii niid Eni help vid aur begz",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı sorularda 'did' yardımcı fiili atılır ve yerine 'if / whether' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "The ticket officer asked if do we need any help with our bags.",
          pron: "dı Tİkıt Ofisır askt if duu vii niid Eni help vid aur begz",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'if' eklendikten sonra 'do' yardımcı fiili kullanılmaz ve fiil geçmiş zamana ('needed') kaydırılır."
        },
        {
          en: "The ticket officer asked that we needed any help with our bags.",
          pron: "dı Tİkıt Ofisır askt det vii Nİİdıd Eni help vid aur begz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır sorularını aktarırken 'that' değil '-ıp -madığını' anlamı veren 'if' veya 'whether' kullanılır."
        },
        {
          en: "The ticket officer told if we needed any help with our bags.",
          pron: "dı Tİkıt Ofisır tould if vii Nİİdıd Eni help vid aur begz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlelerini aktarırken 'told' değil 'asked' fiili kullanılır."
        },
        {
          en: "The ticket officer asked if we needed any help with our bags.",
          pron: "dı Tİkıt Ofisır askt if vii Nİİdıd Eni help vid aur begz",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        }
      ],
      expTR: "Evet/Hayır soruları aktarılırken 'asked + if / whether + özne + V2' kalıbı kullanılır; 'do/did' yardımcı fiilleri düşer.",
      expEN: "Report Yes/No questions with 'asked + if / whether + subject + past verb', dropping 'do/did'.",
      expUA: "Загальні питання передаються за схемою 'asked + if / whether + підмет + дієслово в минулому часі', без 'do/did'."
    },
    {
      level: "A1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumsuz Rica (Negative Request: not to)",
      tr: "Kabin memuru iniş sırasında ayağa kalkmamamızı rica etti.",
      ua: "Бортпрові́дник попроси́в нас не встава́ти під час поса́дки.",
      uaPron: "bortproVİDnık poproSIV nas ne vstaVAtı pid ças poSADkı",
      correctIndex: 1,
      options: [
        {
          en: "The flight attendant asked us don't stand up during landing.",
          pron: "dı flayt ıTENdınt askt as dount stend ap DYUring LENding",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı anlatımda doğrudan emir kipi ('don't') kullanılmaz; yerine 'not to + V1' yapısı getirilir."
        },
        {
          en: "The flight attendant asked us not to stand up during landing.",
          pron: "dı flayt ıTENdınt askt as nat tuu stend ap DYUring LENding",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "The flight attendant asked us not stand up during landing.",
          pron: "dı flayt ıTENdınt askt as nat stend ap DYUring LENding",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Olumsuz rica aktarımında 'not' kelimesinden sonra mutlaka 'to' edatı bulunmalıdır ('not to stand')."
        },
        {
          en: "The flight attendant said us not to stand up during landing.",
          pron: "dı flayt ıTENdınt sed as nat tuu stend ap DYUring LENding",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'said us' yanlıştır; rica aktarırken 'asked us' veya 'told us' kullanılır."
        },
        {
          en: "The flight attendant asked us not to stood up during landing.",
          pron: "dı flayt ıTENdınt askt as nat tuu stud ap DYUring LENding",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'not to' yapısından sonra fiil her zaman yalın halde ('stand') kullanılır, geçmiş zaman ('stood') olmaz."
        }
      ],
      expTR: "Olumsuz emir ve ricalar 'asked / told + kişi + not to + V1' kalıbıyla aktarılır.",
      expEN: "Negative commands and requests are reported using 'asked / told + person + not to + base verb'.",
      expUA: "Заперечні прохання та накази передаються конструкцією 'asked / told + особа + not to + початкове дієслово'."
    },
    {
      level: "A1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Yetenek Kaydırma (can -> could)",
      tr: "Antrenörümüz yarınki maçta çok iyi oynayabileceğimizi söyledi.",
      ua: "Наш тре́нер сказа́в, що ми змо́жемо ду́же до́бре зігра́ти у завтрашньому ма́тчі.",
      uaPron: "naş TREner skaZAV, şço mı ZMOjemo DUje DOBre zihRAtı u ZAVtraşnyomu MATçi",
      correctIndex: 0,
      options: [
        {
          en: "Our coach said that we could play very well in the next match.",
          pron: "aur kouç sed det vii kud pley VEri vel in dı nekst meç",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "Our coach told that we could play very well in the next match.",
          pron: "aur kouç tould det vii kud pley VEri vel in dı nekst meç",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'told' tek başına 'that' ile kullanılmaz; dinleyici yoksa 'said that', varsa 'told us that' denmelidir."
        },
        {
          en: "Our coach said that we can play very well in the next match.",
          pron: "aur kouç sed det vii ken pley VEri vel in dı nekst meç",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarma fiili geçmiş zamanda ('said') olduğu için 'can' yardımcı fiili 'could' biçimine dönüşmelidir."
        },
        {
          en: "Our coach said us that we could play very well in the next match.",
          pron: "aur kouç sed as det vii kud pley VEri vel in dı nekst meç",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'said' fiilinin hemen arkasına kişi nesnesi ('us') getirilmez."
        },
        {
          en: "Our coach said that we could played very well in the next match.",
          pron: "aur kouç sed det vii kud pleyd VEri vel in dı nekst meç",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'could' kipinden sonra ana fiil yalın halde ('play') kalır, '-ed' almaz."
        }
      ],
      expTR: "Geçmiş zamanlı aktarmalarda (said / told) 'can' yardımcı fiili bir derece geçmişe kayarak 'could' olur.",
      expEN: "In past reported speech, 'can' shifts back to 'could', followed by the base verb.",
      expUA: "У непрямій мові в минулому часі дієслово 'can' змінюється на 'could', після якого йде початкова форма дієслова."
    },
    {
      level: "A1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Zaman Sorma (Reported Wh- Question: When)",
      tr: "Yolcular rehbere müzenin saat kaçta açıldığını sordular.",
      ua: "Пасажи́ри запита́ли гі́да, о ко́трій годи́ні відкрива́ється музе́й.",
      uaPron: "pasaJIrı zapıTAli Hİda, o KOTriy hoDIni vıdkrıVAyetsya muZEY",
      correctIndex: 2,
      options: [
        {
          en: "The passengers asked the guide when did the museum open.",
          pron: "dı PEsıncırz askt dı gayd ven did dı myuZİım OUpın",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı sorularda 'did' yardımcı fiili atılır ve ana fiil doğrudan geçmiş zamana ('opened') çekilir."
        },
        {
          en: "The passengers asked the guide when does the museum open.",
          pron: "dı PEsıncırz askt dı gayd ven daz dı myuZİım OUpın",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan sorularda 'does' kullanılmaz; cümle düz sıraya geçer ve geçmişe ('opened') kayar."
        },
        {
          en: "The passengers asked the guide when the museum opened.",
          pron: "dı PEsıncırz askt dı gayd ven dı myuZİım OUpınd",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The passengers told the guide when the museum opened.",
          pron: "dı PEsıncırz tould dı gayd ven dı myuZİım OUpınd",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told' değil 'asked' fiili kullanılır."
        },
        {
          en: "The passengers asked the guide if when the museum opened.",
          pron: "dı PEsıncırz askt dı gayd if ven dı myuZİım OUpınd",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'when' soru kelimesi varken önüne 'if' eklenmez."
        }
      ],
      expTR: "Wh- sorularında 'do / does / did' yardımcı fiilleri kaldırılır, özne + V2 sırasıyla düz cümle kurulur.",
      expEN: "In reported Wh- questions, remove 'do / does / did' and use 'subject + past verb'.",
      expUA: "У непрямих спеціальних питаннях допоміжні дієслова 'do / does / did' опускаються, і використовується 'підмет + минулий час'."
    },
    {
      level: "A1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Yönlendirme (Commands & Requests)",
      tr: "İstasyon görevlisi bize üçüncü perona yürümemizi söyledi.",
      ua: "Працівни́к станції сказа́в нам пройти́ на тре́тю платфо́рму.",
      uaPron: "pratsivNIK STANtsiyi skaZAV nam proyTI na TREtyu platFORmu",
      correctIndex: 3,
      options: [
        {
          en: "The station officer told us walk to platform three.",
          pron: "dı STEYşın Ofisır tould as vook tuu PLETform trii",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'told us' kalıbından sonra fiilin başına 'to' mastar eki ('to walk') getirilmelidir."
        },
        {
          en: "The station officer told that we walk to platform three.",
          pron: "dı STEYşın Ofisır tould det vii vook tuu PLETform trii",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Yönlendirme ve emirlerde 'told + kişi + to + V1' yapısı kullanılır."
        },
        {
          en: "The station officer said us to walk to platform three.",
          pron: "dı STEYşın Ofisır sed as tuu vook tuu PLETform trii",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'said us' dilbilgisi açısından yanlıştır; 'told us to walk' kullanılmalıdır."
        },
        {
          en: "The station officer told us to walk to platform three.",
          pron: "dı STEYşın Ofisır tould as tuu vook tuu PLETform trii",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "The station officer told us to walked to platform three.",
          pron: "dı STEYşın Ofisır tould as tuu vookt tuu PLETform trii",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' edatından sonra fiil ek almaz, yalın halde ('walk') kullanılır."
        }
      ],
      expTR: "Bir talimatı veya yönlendirmeyi aktarırken 'told + kişi + to + V1' kalıbı kullanılır.",
      expEN: "Report an instruction or direction using 'told + person + to + base verb'.",
      expUA: "Щоб передати вказівку або інструкцію, використовуйте 'told + особа + to + початкове дієслово'."
    },
    {
      level: "A1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Geniş Zamandan Geçmişe (V1 -> V2)",
      tr: "Komşumuz taze meyve suyunu çok sevdiğini söyledi.",
      ua: "Наш сусі́д сказа́в, що він ду́же лю́бить сві́жий фрукто́вий сік.",
      uaPron: "naş suSİD skaZAV, şço vin DUje LYUbıt SVİjıy frukTOvıy sik",
      correctIndex: 4,
      options: [
        {
          en: "Our neighbor told that he loved fresh fruit juice.",
          pron: "aur NEYbır tould det hii lavd freş fruut cuus",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'told' fiili kişi nesnesi ('me / us') olmadan 'that' ile kullanılmaz; 'said' tercih edilmelidir."
        },
        {
          en: "Our neighbor said that he loves fresh fruit juice.",
          pron: "aur NEYbır sed det hii lavz freş fruut cuus",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarma fiili geçmiş zamanda ('said') olduğu için 'loves' fiili geçmişe kaydırılarak 'loved' yapılmalıdır."
        },
        {
          en: "Our neighbor said me that he loved fresh fruit juice.",
          pron: "aur NEYbır sed mii det hii lavd freş fruut cuus",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'said' fiilinden sonra doğrudan 'me' getirilmez."
        },
        {
          en: "Our neighbor asked that he loved fresh fruit juice.",
          pron: "aur NEYbır askt det hii lavd freş fruut cuus",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Düz bir bilgi cümlesi aktarılırken 'asked' değil 'said' kullanılır."
        },
        {
          en: "Our neighbor said that he loved fresh fruit juice.",
          pron: "aur NEYbır sed det hii lavd freş fruut cuus",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        }
      ],
      expTR: "Geniş zamanlı (loves) bir cümle geçmiş zamanlı 'said' ile aktarılırken fiil V2 ('loved') biçimine kayar.",
      expEN: "When reporting a present simple verb (loves) after 'said', shift it back to the past simple ('loved').",
      expUA: "Коли речення у теперішньому часі (loves) передається після 'said', дієслово переходить у минулий час ('loved')."
    },
    {
      level: "A1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Kişi ve Tercih Sorma (Reported Wh- Question: Which)",
      tr: "Kasiyer bana hangi otobüs biletini istediğimi sordu.",
      ua: "Каси́р запита́в мене́, яки́й квито́к на авто́бус я хо́чу.",
      uaPron: "kaSIR zapıTAV meNE, yaKIY kvıTOK na avTObus ya HOçu",
      correctIndex: 1,
      options: [
        {
          en: "The cashier asked me which bus ticket did I want.",
          pron: "dı keŞİİR askt mii viç bas Tİkıt did ay vont",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı sorularda 'did' yardımcı fiili atılır; özne ('I') + V2 ('wanted') sırası kullanılır."
        },
        {
          en: "The cashier asked me which bus ticket I wanted.",
          pron: "dı keŞİİR askt mii viç bas Tİkıt ay VONtıd",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The cashier asked me which bus ticket I want.",
          pron: "dı keŞİİR askt mii viç bas Tİkıt ay vont",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarma fiili geçmiş zamanda ('asked') olduğu için 'want' fiili 'wanted' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "The cashier said me which bus ticket I wanted.",
          pron: "dı keŞİİR sed mii viç bas Tİkıt ay VONtıd",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soruyu aktarırken 'said me' değil 'asked me' kullanılır."
        },
        {
          en: "The cashier asked me if which bus ticket I wanted.",
          pron: "dı keŞİİR askt mii if viç bas Tİkıt ay VONtıd",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'which' soru kalıbı kullanıldığında önüne ayrıca 'if' getirilmez."
        }
      ],
      expTR: "'Which' ile sorulan sorular aktarılırken 'did' yardımcı fiili düşer ve cümle 'which + isim + özne + V2' sırasıyla kurulur.",
      expEN: "In reported 'which' questions, drop 'did' and follow the order 'which + noun + subject + past verb'.",
      expUA: "У непрямих питаннях зі словом 'which' опускається 'did', а порядок слів стає прямим: 'which + іменник + підмет + минулий час'."
    },
    {
      level: "A1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumlu Rica (Commands & Requests)",
      tr: "Kütüphaneci bize okuma salonunda sessiz konuşmamızı rica etti.",
      ua: "Бібліоте́кар попроси́в нас говори́ти ти́хо в чита́льному за́лі.",
      uaPron: "biblioTEkar poproSIV nas hovoRItı TIho v çıTALnomu ZAli",
      correctIndex: 0,
      options: [
        {
          en: "The librarian asked us to speak quietly in the reading room.",
          pron: "dı layBREriın askt as tuu spiik KVAYıtli in dı Rİİding ruum",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "The librarian asked us speak quietly in the reading room.",
          pron: "dı layBREriın askt as spiik KVAYıtli in dı Rİİding ruum",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'asked us' yapısından sonra fiilin önüne 'to' edatı ('to speak') eklenmelidir."
        },
        {
          en: "The librarian asked to speak us quietly in the reading room.",
          pron: "dı layBREriın askt tuu spiik as KVAYıtli in dı Rİİding ruum",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Kime rica edildiği ('us') 'asked' fiilinden hemen sonra gelmelidir."
        },
        {
          en: "The librarian told that we spoke quietly in the reading room.",
          pron: "dı layBREriın tould det vii spouk KVAYıtli in dı Rİİding ruum",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Rica ve emir aktarımında 'asked / told + kişi + to + V1' kalıbı kullanılır."
        },
        {
          en: "The librarian asked us to spoke quietly in the reading room.",
          pron: "dı layBREriın askt as tuu spouk KVAYıtli in dı Rİİding ruum",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' edatından sonra fiil geçmiş zaman ('spoke') değil yalın halde ('speak') kullanılır."
        }
      ],
      expTR: "Rica cümleleri aktarılırken 'asked + kişi + to + V1' kalıbı kullanılır ve fiil yalın kalır.",
      expEN: "Report requests with 'asked + person + to + base verb', keeping the verb in its base form.",
      expUA: "Прохання передаються структурою 'asked + особа + to + інфінітив', де дієслово залишається в початковій формі."
    },
    {
      level: "A1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Çoğul Özne ve Zaman Kaydırma (are -> were)",
      tr: "Öğrenciler öğretmene gezi için hazır olduklarını söylediler.",
      ua: "Студе́нти сказа́ли вчи́телеві, що вони́ гото́ві до екску́рсії.",
      uaPron: "stuDENtı skaZAli VÇItelevi, şço voNI hoTOvi do eksKURsiyi",
      correctIndex: 3,
      options: [
        {
          en: "The students told that they were ready for the trip.",
          pron: "dı STYUUdınts tould det dey vöör REdi for dı trip",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'told' fiilinden sonra kime söylendiği ('the teacher') belirtilmelidir; 'told that' yanlıştır."
        },
        {
          en: "The students said the teacher that they were ready for the trip.",
          pron: "dı STYUUdınts sed dı Tİİçır det dey vöör REdi for dı trip",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'said' fiili doğrudan kişi nesnesi ('the teacher') almaz; 'told the teacher' kullanılmalıdır."
        },
        {
          en: "The students told the teacher that they are ready for the trip.",
          pron: "dı STYUUdınts tould dı Tİİçır det dey aar REdi for dı trip",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarma fiili geçmiş zamanda ('told') olduğu için 'are' fiili geçmişe kaydırılarak 'were' yapılmalıdır."
        },
        {
          en: "The students told the teacher that they were ready for the trip.",
          pron: "dı STYUUdınts tould dı Tİİçır det dey vöör REdi for dı trip",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "The students asked the teacher that they were ready for the trip.",
          pron: "dı STYUUdınts askt dı Tİİçır det dey vöör REdi for dı trip",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Hazır olduklarını bildiren düz bir cümleyi aktarırken 'asked' değil 'told' kullanılır."
        }
      ],
      expTR: "Kişi belirterek düz bir cümleyi aktarırken 'told + kişi + that' kalıbı kullanılır ve 'are' geçmişe kayarak 'were' olur.",
      expEN: "Use 'told + person + that' when the listener is mentioned, and shift 'are' back to 'were'.",
      expUA: "Якщо вказано співрозмовника, вживається 'told + особа + that', а 'are' змінюється на 'were'."
    },
    {
      level: "A1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Ulaşım Şekli Sorma (Reported Wh- Question: How)",
      tr: "Misafir bana şehir merkezine nasıl gittiğimi sordu.",
      ua: "Гість запита́в мене́, як я дістаю́ся до це́нтру мі́ста.",
      uaPron: "hist zapıTAV meNE, yak ya distaYUsya do TSENtru MİSta",
      correctIndex: 2,
      options: [
        {
          en: "The guest asked me how did I go to the city center.",
          pron: "dı gest askt mii hau did ay gou tuu dı Sİti SENtır",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı sorularda 'did' yardımcı fiili atılır; özne ('I') + geçmiş zaman fiil ('went') sırası kullanılır."
        },
        {
          en: "The guest asked me how do I go to the city center.",
          pron: "dı gest askt mii hau duu ay gou tuu dı Sİti SENtır",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan sorularda 'do' kullanılmaz ve fiil geçmişe ('went') kaydırılır."
        },
        {
          en: "The guest asked me how I went to the city center.",
          pron: "dı gest askt mii hau ay vent tuu dı Sİti SENtır",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The guest told me how I went to the city center.",
          pron: "dı gest tould mii hau ay vent tuu dı Sİti SENtır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        },
        {
          en: "The guest asked me how I go to the city center.",
          pron: "dı gest askt mii hau ay gou tuu dı Sİti SENtır",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarma fiili geçmiş zamanda ('asked') olduğu için 'go' fiili 'went' olarak geçmişe kaydırılmalıdır."
        }
      ],
      expTR: "'How' ile başlayan sorular aktarılırken 'do / did' yardımcı fiilleri atılır ve 'how + özne + V2' sırasıyla düz cümle kurulur.",
      expEN: "In reported 'how' questions, drop 'do / did' and use 'how + subject + past verb'.",
      expUA: "У непрямих питаннях зі словом 'how' опускаються 'do / did', а речення будується за схемою 'how + підмет + минулий час'."
    },
    {
      level: "A1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumsuz Uyarı (Negative Command: not to)",
      tr: "Yüzme eğitmeni çocuklara derin havuza koşmamalarını söyledi.",
      ua: "Інстру́ктор з пла́вання сказа́в ді́тям не бі́гти до глибо́кого басе́йну.",
      uaPron: "insTRUKtor z PLAvannya skaZAV Dİtyam ne BİHtı do hlıBOkoho baSEYnu",
      correctIndex: 4,
      options: [
        {
          en: "The swimming instructor told the children don't run to the deep pool.",
          pron: "dı SVİming insTRAKtır tould dı ÇİLdrın dount ran tuu dı diip puul",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı anlatımda 'don't' emir kipi kullanılmaz; yerine 'not to + V1' yapısı getirilir."
        },
        {
          en: "The swimming instructor told the children not run to the deep pool.",
          pron: "dı SVİming insTRAKtır tould dı ÇİLdrın nat ran tuu dı diip puul",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Olumsuz uyarı aktarımında 'not' kelimesinden sonra mutlaka 'to' edatı bulunmalıdır ('not to run')."
        },
        {
          en: "The swimming instructor said the children not to run to the deep pool.",
          pron: "dı SVİming insTRAKtır sed dı ÇİLdrın nat tuu ran tuu dı diip puul",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'said' fiilinden hemen sonra kişi nesnesi ('the children') getirilmez; 'told the children' kullanılır."
        },
        {
          en: "The swimming instructor told the children not to ran to the deep pool.",
          pron: "dı SVİming insTRAKtır tould dı ÇİLdrın nat tuu ren tuu dı diip puul",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'not to' yapısından sonra fiil geçmiş zaman ('ran') değil yalın halde ('run') kullanılır."
        },
        {
          en: "The swimming instructor told the children not to run to the deep pool.",
          pron: "dı SVİming insTRAKtır tould dı ÇİLdrın nat tuu ran tuu dı diip puul",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        }
      ],
      expTR: "Olumsuz bir uyarı veya emir aktarılırken 'told + kişi + not to + V1' kalıbı kullanılır.",
      expEN: "Report negative warnings or commands using 'told + person + not to + base verb'.",
      expUA: "Заперечні застереження та накази передаються конструкцією 'told + особа + not to + початкове дієслово'."
    },
// ========================================================================
    // A1 SEVİYESİ SORULAR — PAKET 1 (SORULAR: 01 - 05 / HEDEF: 50)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - say vs. tell Kişi Uyumu (Statements)",
      tr: "Annem bana evde olduğunu söyledi.",
      ua: "Моя́ ма́ма сказа́ла мені́, що вона́ вдо́ма.",
      uaPron: "moYA MAma skaZAla meNİ, şço voNA VDOma",
      correctIndex: 3,
      options: [
        {
          en: "My mother told she was at home.",
          pron: "may MADır tould şii vaz et houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği ('me') mutlaka belirtilmelidir; 'told she...' kullanılamaz."
        },
        {
          en: "My mother said me she was at home.",
          pron: "may MADır sed mii şii vaz et houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz; kişi belirtilecekse 'told me' kullanılmalıdır."
        },
        {
          en: "My mother told me she is at home.",
          pron: "may MADır tould mii şii iz et houm",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('told me') olduğu için yan cümledeki 'is' fiili 'was' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "My mother told me she was at home.",
          pron: "may MADır tould mii şii vaz et houm",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My mother asked me she was at home.",
          pron: "may MADır askt mii şii vaz et houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'asked' soru aktarırken kullanılır; düz bir bilgi cümlesini aktarırken 'told me' tercih edilir."
        }
      ],
      expTR: "Kişi belirterek düz bir cümleyi aktarırken 'told + kişi' kalıbı kullanılır ve 'am/is' geçmişe kayarak 'was' olur.",
      expEN: "Use 'told + person' when mentioning the listener in a statement, and shift 'am/is' back to 'was'.",
      expUA: "Коли вказується співрозмовник у розповідному реченні, вживається 'told + особа', а 'am/is' змінюється на 'was'."
    },
    {
      level: "A1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Yer Sorma (Reported Wh- Question: Where)",
      tr: "Öğretmen bana kitabımın nerede olduğunu sordu.",
      ua: "Вчи́тель запита́в мене́, де моя́ кни́га.",
      uaPron: "VÇItel zapıTAV meNE, de moYA KNIha",
      correctIndex: 1,
      options: [
        {
          en: "The teacher asked me where was my book.",
          pron: "dı Tİİçır askt mii veer vaz may buk",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda yardımcı fiil ('was') özneden ('my book') önce bırakılmaz; düz cümle sırası kurulur."
        },
        {
          en: "The teacher asked me where my book was.",
          pron: "dı Tİİçır askt mii veer may buk vaz",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The teacher asked me where is my book.",
          pron: "dı Tİİçır askt mii veer iz may buk",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hem devrik soru sırası kullanılmış hem de 'is' fiili geçmişe ('was') kaydırılmamıştır."
        },
        {
          en: "The teacher told me where my book was.",
          pron: "dı Tİİçır tould mii veer may buk vaz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        },
        {
          en: "The teacher asked me if where my book was.",
          pron: "dı Tİİçır askt mii if veer may buk vaz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'where' gibi bir soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        }
      ],
      expTR: "Wh- soruları aktarılırken soru kelimesinden sonra düz cümle sırası (Özne + Fiil) gelir ve 'is' geçmişe kayarak 'was' olur.",
      expEN: "In reported Wh- questions, use statement word order (Subject + Verb) after the question word and shift 'is' to 'was'.",
      expUA: "У непрямих спеціальних питаннях після питального слова йде прямий порядок слів (Підмет + Присудок), а 'is' переходить у 'was'."
    },
    {
      level: "A1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumlu Emir (Commands & Requests)",
      tr: "Babam bana kapıyı açmamı söyledi.",
      ua: "Мій та́то сказа́в мені́ відчини́ти две́рі.",
      uaPron: "miy TAto skaZAV meNİ vıdçıNItı DVEri",
      correctIndex: 4,
      options: [
        {
          en: "My father told me open the door.",
          pron: "may FADır tould mii OUpın dı door",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: 'told + kişi' yapısından sonra fiilin önüne mutlaka 'to' mastar eki ('to open') getirilmelidir."
        },
        {
          en: "My father said me to open the door.",
          pron: "may FADır sed mii tuu OUpın dı door",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi zamiri ('me') almaz; emir aktarırken 'told me' kullanılır."
        },
        {
          en: "My father told that I open the door.",
          pron: "may FADır tould det ay OUpın dı door",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir aktarımında 'that'li cümle yerine 'told + kişi + to + V1' mastar yapısı kullanılır."
        },
        {
          en: "My father told me to opened the door.",
          pron: "may FADır tould mii tuu OUpınd dı door",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil ek almaz, her zaman yalın halde ('open') kullanılır."
        },
        {
          en: "My father told me to open the door.",
          pron: "may FADır tould mii tuu OUpın dı door",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        }
      ],
      expTR: "Birinden bir eylem yapmasını isterken 'told / asked + kişi + to + V1' kalıbı kullanılır.",
      expEN: "To report a command or instruction, use 'told / asked + person + to + base verb'.",
      expUA: "Щоб передати наказ або прохання, використовуйте структуру 'told / asked + особа + to + інфінітив'."
    },
    {
      level: "A1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: if)",
      tr: "Arkadaşım bana kahve isteyip istemediğimi sordu.",
      ua: "Мій друг запита́в мене́, чи хо́чу я ка́ви.",
      uaPron: "miy druh zapıTAV meNE, çı HOçu ya KAvı",
      correctIndex: 0,
      options: [
        {
          en: "My friend asked me if I wanted coffee.",
          pron: "may frend askt mii if ay VONtıd KOfi",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "My friend asked me did I want coffee.",
          pron: "may frend askt mii did ay vont KOfi",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır ve araya 'if' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "My friend asked me I wanted coffee.",
          pron: "may frend askt mii ay VONtıd KOfi",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi bulunmayan düz sorular aktarılırken araya 'if' veya 'whether' konulmalıdır."
        },
        {
          en: "My friend asked me if I want coffee.",
          pron: "may frend askt mii if ay vont KOfi",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için 'want' fiili 'wanted' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "My friend told me if I wanted coffee.",
          pron: "may frend tould mii if ay VONtıd KOfi",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        }
      ],
      expTR: "Evet/Hayır soruları aktarılırken 'asked + kişi + if / whether + özne + V2' kalıbı kullanılır; 'do/did' yardımcı fiilleri düşer.",
      expEN: "Report Yes/No questions with 'asked + person + if / whether + subject + past verb', dropping 'do/did'.",
      expUA: "Загальні питання передаються за схемою 'asked + особа + if / whether + підмет + минулий час', без 'do/did'."
    },
    {
      level: "A1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumsuz Uyarı (Negative Command: not to)",
      tr: "Doktor ona çay içmemesini söyledi.",
      ua: "Лі́кар сказа́в йому́ не пи́ти чай.",
      uaPron: "Lİkar skaZAV yoMU ne PItı çay",
      correctIndex: 2,
      options: [
        {
          en: "The doctor told him to not drink tea.",
          pron: "dı DOKtır tould him tuu nat drink tii",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda Yanlış Olumsuzluk Sırası: Olumsuz emirlerde 'to not + V1' değil 'not to + V1' ('not to drink') yazılır."
        },
        {
          en: "The doctor told him don't drink tea.",
          pron: "dı DOKtır tould him dount drink tii",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı anlatımda doğrudan emir kipi ('don't') kullanılmaz; yerine 'not to + V1' yapısı getirilir."
        },
        {
          en: "The doctor told him not to drink tea.",
          pron: "dı DOKtır tould him nat tuu drink tii",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "The doctor said him not to drink tea.",
          pron: "dı DOKtır sed him nat tuu drink tii",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiilinden hemen sonra kişi zamiri ('him') getirilmez; 'told him' kullanılır."
        },
        {
          en: "The doctor told him not drink tea.",
          pron: "dı DOKtır tould him nat drink tii",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: Olumsuz uyarıda 'not' kelimesinden sonra mutlaka 'to' edatı bulunmalıdır ('not to drink')."
        }
      ],
      expTR: "Olumsuz uyarı ve emirler 'told / asked + kişi + not to + V1' kalıbıyla aktarılır.",
      expEN: "Negative warnings and commands are reported using 'told / asked + person + not to + base verb'.",
      expUA: "Заперечні застереження та накази передаються конструкцією 'told / asked + особа + not to + початкове дієслово'."
    },
// ========================================================================
    // A1 SEVİYESİ SORULAR — PAKET 2 (SORULAR: 06 - 10 / HEDEF: 50)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Yer ve Yaşam Bildirimi (live -> lived)",
      tr: "Kız kardeşim şehirde yaşadığını söyledi.",
      ua: "Моя́ сестра́ сказа́ла, що вона́ живе́ в мі́сті.",
      uaPron: "moYA sesTRA skaZAla, şço voNA jıVE v MİSti",
      correctIndex: 2,
      options: [
        {
          en: "My sister told she lived in the city.",
          pron: "may SİStır tould şii livd in dı Sİti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği belirtilmelidir; dinleyici yoksa 'said' kullanılır."
        },
        {
          en: "My sister said me she lived in the city.",
          pron: "may SİStır sed mii şii livd in dı Sİti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "My sister said she lived in the city.",
          pron: "may SİStır sed şii livd in dı Sİti",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My sister said she lives in the city.",
          pron: "may SİStır sed şii livz in dı Sİti",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için 'lives' fiili geçmişe kaydırılarak 'lived' yapılmalıdır."
        },
        {
          en: "My sister asked she lived in the city.",
          pron: "may SİStır askt şii livd in dı Sİti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'asked' soru aktarırken kullanılır; düz bir bilgi cümlesini aktarırken 'said' kullanılır."
        }
      ],
      expTR: "Dinleyici kişi belirtilmeden düz bir cümle aktarılırken 'said (that)' kullanılır ve geniş zaman fiil ('lives') geçmişe ('lived') kayar.",
      expEN: "When no listener is mentioned, report a statement with 'said (that)' and shift 'lives' back to 'lived'.",
      expUA: "Коли співрозмовник не вказаний, вживається 'said (that)', а дієслово 'lives' змінюється на минулий час 'lived'."
    },
    {
      level: "A1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Kişi ve İçerik Sorma (Reported Wh- Question: What)",
      tr: "Öğrenci bana ne okuduğumu sordu.",
      ua: "Студе́нт запита́в мене́, що я чита́ю.",
      uaPron: "stuDENT zapıTAV meNE, şço ya çıTAyu",
      correctIndex: 0,
      options: [
        {
          en: "The student asked me what I read.",
          pron: "dı STYUUdınt askt mii vat ay red",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The student asked me what did I read.",
          pron: "dı STYUUdınt askt mii vat did ay riid",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; özne + fiil sırası kurulur."
        },
        {
          en: "The student asked me what do I read.",
          pron: "dı STYUUdınt askt mii vat duu ay riid",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı sorularda 'do' yardımcı fiili kullanılmaz; cümle düz sıraya geçer."
        },
        {
          en: "The student told me what I read.",
          pron: "dı STYUUdınt tould mii vat ay red",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru aktarılırken 'told me' değil 'asked me' fiili kullanılır."
        },
        {
          en: "The student asked me if what I read.",
          pron: "dı STYUUdınt askt mii if vat ay red",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'what' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        }
      ],
      expTR: "'What' ile kurulan dolaylı sorularda 'do / did' yardımcı fiilleri düşer ve düz cümle sırası (Özne + Fiil) kullanılır.",
      expEN: "In reported 'what' questions, drop 'do / did' and use statement word order (Subject + Verb).",
      expUA: "У непрямих питаннях зі словом 'what' допоміжні дієслова 'do / did' опускаються і вживається прямий порядок слів."
    },
    {
      level: "A1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumlu Rica (Commands & Requests)",
      tr: "Erkek kardeşim benden masayı temizlememi rica etti.",
      ua: "Мій брат попроси́в мене́ прибра́ти зі сто́лу.",
      uaPron: "miy brat poproSIV meNE prıbRAtı zi STOlu",
      correctIndex: 4,
      options: [
        {
          en: "My brother asked me clean the table.",
          pron: "may BRADır askt mii kliin dı TEYbıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: 'asked + kişi' yapısından sonra fiilin başına mutlaka 'to' ('to clean') eklenmelidir."
        },
        {
          en: "My brother said me to clean the table.",
          pron: "may BRADır sed mii tuu kliin dı TEYbıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi zamiri ('me') almaz; rica aktarırken 'asked me' kullanılır."
        },
        {
          en: "My brother asked that I clean the table.",
          pron: "may BRADır askt det ay kliin dı TEYbıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Rica aktarılırken 'that'li cümle yerine 'asked + kişi + to + V1' kalıbı kullanılır."
        },
        {
          en: "My brother asked me to cleaned the table.",
          pron: "may BRADır askt mii tuu kliind dı TEYbıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' edatından sonra fiil geçmiş zaman ('cleaned') değil yalın halde ('clean') kullanılır."
        },
        {
          en: "My brother asked me to clean the table.",
          pron: "may BRADır askt mii tuu kliin dı TEYbıl",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        }
      ],
      expTR: "Rica cümleleri aktarılırken 'asked + kişi + to + V1' kalıbı kullanılır ve fiil yalın halde kalır.",
      expEN: "Report polite requests with 'asked + person + to + base verb'.",
      expUA: "Ввічливі прохання передаються структурою 'asked + особа + to + інфінітив'."
    },
    {
      level: "A1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Sahiplik Bildirimi (have -> had)",
      tr: "Çocuk bize bir köpeği olduğunu söyledi.",
      ua: "Дити́на сказа́ла нам, що в не́ї є соба́ка.",
      uaPron: "dıTIna skaZAla nam, şço v NEyi ye soBAka",
      correctIndex: 1,
      options: [
        {
          en: "The child told he had a dog.",
          pron: "dı çayld tould hii hed e dog",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği ('us') yazılmalıdır."
        },
        {
          en: "The child told us he had a dog.",
          pron: "dı çayld tould as hii hed e dog",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "The child said us he had a dog.",
          pron: "dı çayld sed as hii hed e dog",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi nesnesi ('us') almaz."
        },
        {
          en: "The child told us he has a dog.",
          pron: "dı çayld tould as hii hez e dog",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('told us') olduğu için 'has' fiili 'had' biçimine kaydırılmalıdır."
        },
        {
          en: "The child asked us he had a dog.",
          pron: "dı çayld askt as hii hed e dog",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru sorulmadığı için 'asked' değil 'told us' kullanılır."
        }
      ],
      expTR: "Kişi belirterek düz cümle aktarılırken 'told + kişi' kullanılır ve 'have / has' geçmişe kayarak 'had' olur.",
      expEN: "Use 'told + person' for statements with a listener, and shift 'have / has' back to 'had'.",
      expUA: "Для передачі розповідного речення зі співрозмовником вживайте 'told + особа', а 'have / has' змінюйте на 'had'."
    },
    {
      level: "A1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: if)",
      tr: "Onlar bize parkta yürüyüp yürümediğimizi sordular.",
      ua: "Вони́ запита́ли нас, чи гуля́ємо ми в па́рку.",
      uaPron: "voNI zapıTAli nas, çı huLYAyemo mı v PARku",
      correctIndex: 3,
      options: [
        {
          en: "They asked us did we walk in the park.",
          pron: "dey askt as did vii vook in dı park",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: 'did' yardımcı fiili atılır, araya 'if' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "They asked us we walked in the park.",
          pron: "dey askt as vii vookt in dı park",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Düz sorular aktarılırken araya 'if' veya 'whether' bağlacı konulmalıdır."
        },
        {
          en: "They asked us if we walk in the park.",
          pron: "dey askt as if vii vook in dı park",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked us') olduğu için 'walk' fiili 'walked' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "They asked us if we walked in the park.",
          pron: "dey askt as if vii vookt in dı park",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "They told us if we walked in the park.",
          pron: "dey tould as if vii vookt in dı park",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told us' değil 'asked us' kullanılır."
        }
      ],
      expTR: "Evet/Hayır soruları aktarılırken 'asked + kişi + if + özne + V2' kalıbı kullanılır.",
      expEN: "Report Yes/No questions with 'asked + person + if + subject + past verb'.",
      expUA: "Загальні питання передаються за формулою 'asked + особа + if + підмет + минулий час'."
    },
// ========================================================================
    // A1 SEVİYESİ SORULAR — PAKET 3 (SORULAR: 11 - 15 / HEDEF: 50)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumlu Emir (Commands & Requests)",
      tr: "Annem bana pencereyi kapatmamı söyledi.",
      ua: "Моя́ ма́ма сказа́ла мені́ зачини́ти вікно́.",
      uaPron: "moYA MAma skaZAla meNİ zaçıNItı vikNO",
      correctIndex: 4,
      options: [
        {
          en: "My mother told me close the window.",
          pron: "may MADır tould mii klouz dı VİNdou",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: 'told + kişi' yapısından sonra fiilin önüne mutlaka 'to' mastar eki ('to close') getirilmelidir."
        },
        {
          en: "My mother said me to close the window.",
          pron: "may MADır sed mii tuu klouz dı VİNdou",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi zamiri ('me') almaz; emir aktarırken 'told me' kullanılır."
        },
        {
          en: "My mother told that I close the window.",
          pron: "may MADır tould det ay klouz dı VİNdou",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir aktarımında 'that'li cümle yerine 'told + kişi + to + V1' mastar yapısı kullanılır."
        },
        {
          en: "My mother told me to closed the window.",
          pron: "may MADır tould mii tuu klouzd dı VİNdou",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil ek almaz, her zaman yalın halde ('close') kullanılır."
        },
        {
          en: "My mother told me to close the window.",
          pron: "may MADır tould mii tuu klouz dı VİNdou",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        }
      ],
      expTR: "Birinden bir eylem yapmasını isterken 'told / asked + kişi + to + V1' kalıbı kullanılır.",
      expEN: "To report a command or instruction, use 'told / asked + person + to + base verb'.",
      expUA: "Щоб передати наказ або прохання, використовуйте структуру 'told / asked + особа + to + інфінітив'."
    },
    {
      level: "A1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Günlük Eylem Bildirimi (cook -> cooked)",
      tr: "O bana bugün mutfakta yemek pişirdiğini söyledi.",
      ua: "Вона́ сказа́ла мені́, що сього́дні готува́ла ї́жу на ку́хні.",
      uaPron: "voNA skaZAla meNİ, şço syoHODni hotuVAla Yİju na KUHni",
      correctIndex: 2,
      options: [
        {
          en: "She told she cooked food in the kitchen today.",
          pron: "şii tould şii kukt fuud in dı Kİçın tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği ('me') mutlaka belirtilmelidir."
        },
        {
          en: "She said me she cooked food in the kitchen today.",
          pron: "şii sed mii şii kukt fuud in dı Kİçın tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz; 'told me' kullanılmalıdır."
        },
        {
          en: "She told me she cooked food in the kitchen today.",
          pron: "şii tould mii şii kukt fuud in dı Kİçın tıDEY",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "She told me she cooks food in the kitchen today.",
          pron: "şii tould mii şii kuks fuud in dı Kİçın tıDEY",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('told me') olduğu için yan cümledeki fiil geçmiş zamanda ('cooked') olmalıdır."
        },
        {
          en: "She asked me she cooked food in the kitchen today.",
          pron: "şii askt mii şii kukt fuud in dı Kİçın tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'asked' soru aktarırken kullanılır; düz bir bilgi cümlesini aktarırken 'told me' tercih edilir."
        }
      ],
      expTR: "Kişi belirterek düz bir cümleyi aktarırken 'told + kişi + Özne + V2' kalıbı kullanılır.",
      expEN: "Use 'told + person + Subject + past verb' when reporting a statement with a listener.",
      expUA: "Коли вказується співрозмовник у розповідному реченні, вживається 'told + особа + Підмет + минулий час'."
    },
    {
      level: "A1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Zaman Sorma (Reported Wh- Question: When)",
      tr: "Onlar bize okula ne zaman gittiğimizi sordular.",
      ua: "Вони́ запита́ли нас, коли́ ми ходи́ли до шко́ли.",
      uaPron: "voNI zapıTAli nas, koLI mı hoDIlı do ŞKOlı",
      correctIndex: 0,
      options: [
        {
          en: "They asked us when we went to school.",
          pron: "dey askt as ven vii vent tuu skuul",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "They asked us when did we go to school.",
          pron: "dey askt as ven did vii gou tuu skuul",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; özne + geçmiş zaman fiil ('we went') sırası kurulur."
        },
        {
          en: "They asked us when do we go to school.",
          pron: "dey askt as ven duu vii gou tuu skuul",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı sorularda 'do' yardımcı fiili kullanılmaz ve fiil geçmişe ('went') kaydırılır."
        },
        {
          en: "They told us when we went to school.",
          pron: "dey tould as ven vii vent tuu skuul",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru cümlesi aktarılırken 'told us' değil 'asked us' kullanılır."
        },
        {
          en: "They asked us if when we went to school.",
          pron: "dey askt as if ven vii vent tuu skuul",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'when' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        }
      ],
      expTR: "'When' ile kurulan dolaylı sorularda 'do / did' yardımcı fiilleri düşer ve düz cümle sırası ('when + özne + V2') kullanılır.",
      expEN: "In reported 'when' questions, drop 'do / did' and use statement word order ('when + subject + past verb').",
      expUA: "У непрямих питаннях зі словом 'when' допоміжні дієслова 'do / did' опускаються і вживається прямий порядок слів."
    },
    {
      level: "A1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Sınıf Yönergesi (Commands & Requests)",
      tr: "Öğretmen bize sınıfta beklememizi söyledi.",
      ua: "Вчи́тель сказа́в нам почека́ти в кла́сі.",
      uaPron: "VÇItel skaZAV nam poçeKAtı v KLAsi",
      correctIndex: 3,
      options: [
        {
          en: "The teacher told us wait in class.",
          pron: "dı Tİİçır tould as veyt in kles",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: 'told us' yapısından sonra fiilin başına mutlaka 'to' ('to wait') eklenmelidir."
        },
        {
          en: "The teacher said us to wait in class.",
          pron: "dı Tİİçır sed as tuu veyt in kles",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi nesnesi ('us') almaz; talimat aktarırken 'told us' kullanılır."
        },
        {
          en: "The teacher told that we wait in class.",
          pron: "dı Tİİçır tould det vii veyt in kles",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve talimat aktarılırken 'that'li cümle yerine 'told + kişi + to + V1' kalıbı kullanılır."
        },
        {
          en: "The teacher told us to wait in class.",
          pron: "dı Tİİçır tould as tuu veyt in kles",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "The teacher told us to waited in class.",
          pron: "dı Tİİçır tould as tuu VEYtıd in kles",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' edatından sonra fiil geçmiş zaman ('waited') değil yalın halde ('wait') kullanılır."
        }
      ],
      expTR: "Talimat ve emir cümleleri aktarılırken 'told + kişi + to + V1' kalıbı kullanılır ve fiil yalın halde kalır.",
      expEN: "Report instructions and commands with 'told + person + to + base verb'.",
      expUA: "Вказівки та накази передаються структурою 'told + особа + to + інфінітив'."
    },
    {
      level: "A1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Alışveriş Bildirimi (buy -> bought)",
      tr: "Arkadaşım mağazada ekmek satın aldığını söyledi.",
      ua: "Мій друг сказа́в, що купи́в хліб у магази́ні.",
      uaPron: "miy druh skaZAV, şço kuPIV hlib u mahaZİni",
      correctIndex: 1,
      options: [
        {
          en: "My friend told he bought bread at the store.",
          pron: "may frend tould hii boot bred et dı stoor",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra dinleyici kişi belirtilmediği için 'said' kullanılmalıdır."
        },
        {
          en: "My friend said he bought bread at the store.",
          pron: "may frend sed hii boot bred et dı stoor",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My friend said me he bought bread at the store.",
          pron: "may frend sed mii hii boot bred et dı stoor",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "My friend said he buys bread at the store.",
          pron: "may frend sed hii bayz bred et dı stoor",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için fiil geçmiş zamanda ('bought') kullanılmalıdır."
        },
        {
          en: "My friend asked he bought bread at the store.",
          pron: "may frend askt hii boot bred et dı stoor",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru sorulmadığı için 'asked' değil 'said' kullanılır."
        }
      ],
      expTR: "Dinleyici kişi belirtilmeden düz bir cümle aktarılırken 'said (that)' kullanılır ve fiil geçmiş zamanda ('bought') yer alır.",
      expEN: "When no listener is mentioned, report a statement with 'said (that)' and a past verb ('bought').",
      expUA: "Коли співрозмовник не вказаний, вживається 'said (that)' та дієслово у минулому часі ('bought')."
    },
// ========================================================================
    // A1 SEVİYESİ SORULAR — PAKET 4 (SORULAR: 16 - 20 / HEDEF: 50)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: if)",
      tr: "Kız kardeşim bana elma yiyip yemediğimi sordu.",
      ua: "Моя́ сестра́ запита́ла мене́, чи їв я я́блуко.",
      uaPron: "moYA sesTRA zapıTAla meNE, çı yiv ya YAbluko",
      correctIndex: 2,
      options: [
        {
          en: "My sister asked me did I eat an apple.",
          pron: "may SİStır askt mii did ay iit en Epıl",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır ve araya 'if' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "My sister asked me I ate an apple.",
          pron: "may SİStır askt mii ay eyt en Epıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi bulunmayan düz sorular aktarılırken araya 'if' veya 'whether' konulmalıdır."
        },
        {
          en: "My sister asked me if I ate an apple.",
          pron: "may SİStır askt mii if ay eyt en Epıl",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "My sister asked me if I eat an apple.",
          pron: "may SİStır askt mii if ay iit en Epıl",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için 'eat' fiili 'ate' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "My sister told me if I ate an apple.",
          pron: "may SİStır tould mii if ay eyt en Epıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        }
      ],
      expTR: "Evet/Hayır soruları aktarılırken 'asked + kişi + if + özne + V2' kalıbı kullanılır ve 'did' yardımcı fiili düşer.",
      expEN: "Report Yes/No questions with 'asked + person + if + subject + past verb', dropping 'did'.",
      expUA: "Загальні питання передаються за схемою 'asked + особа + if + підмет + минулий час', без 'did'."
    },
    {
      level: "A1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumlu Rica (Commands & Requests)",
      tr: "Arkadaşım benden kendisini aramamı rica etti.",
      ua: "Мій друг попроси́в мене́ зателефонува́ти йому́.",
      uaPron: "miy druh poproSIV meNE zatelefonuVAtı yoMU",
      correctIndex: 0,
      options: [
        {
          en: "My friend asked me to call him.",
          pron: "may frend askt mii tuu kool him",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "My friend asked me call him.",
          pron: "may frend askt mii kool him",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: 'asked + kişi' yapısından sonra fiilin başına mutlaka 'to' mastar eki ('to call') getirilmelidir."
        },
        {
          en: "My friend said me to call him.",
          pron: "may frend sed mii tuu kool him",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi zamiri ('me') almaz; rica aktarırken 'asked me' kullanılır."
        },
        {
          en: "My friend asked that I call him.",
          pron: "may frend askt det ay kool him",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Rica aktarılırken 'that'li cümle yerine 'asked + kişi + to + V1' kalıbı kullanılır."
        },
        {
          en: "My friend asked me to called him.",
          pron: "may frend askt mii tuu koold him",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil geçmiş zaman ('called') değil yalın halde ('call') kullanılır."
        }
      ],
      expTR: "Olumlu ricalar aktarılırken 'asked + kişi + to + V1' yapısı kullanılır ve fiil yalın halde kalır.",
      expEN: "Report positive requests with 'asked + person + to + base verb'.",
      expUA: "Стверджувальні прохання передаються структурою 'asked + особа + to + інфінітив'."
    },
    {
      level: "A1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Dinlenme Bildirimi (sleep -> slept)",
      tr: "Çocuk yatakta uyuduğunu söyledi.",
      ua: "Дити́на сказа́ла, що спа́ла в лі́жку.",
      uaPron: "dıTIna skaZAla, şço SPAla v LİJku",
      correctIndex: 4,
      options: [
        {
          en: "The child told he slept in bed.",
          pron: "dı çayld tould hii slept in bed",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği belirtilmelidir; dinleyici yoksa 'said' kullanılır."
        },
        {
          en: "The child said me he slept in bed.",
          pron: "dı çayld sed mii hii slept in bed",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "The child said he sleeps in bed.",
          pron: "dı çayld sed hii sliips in bed",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için fiil geçmiş zamanda ('slept') kullanılmalıdır."
        },
        {
          en: "The child asked he slept in bed.",
          pron: "dı çayld askt hii slept in bed",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru sorulmadığı için 'asked' değil 'said' kullanılır."
        },
        {
          en: "The child said he slept in bed.",
          pron: "dı çayld sed hii slept in bed",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        }
      ],
      expTR: "Dinleyici kişi belirtilmeden düz bir cümle aktarılırken 'said (that)' kullanılır ve fiil geçmiş zamanda ('slept') çekimlenir.",
      expEN: "When no listener is mentioned, report a statement with 'said (that)' and a past verb ('slept').",
      expUA: "Коли співрозмовник не вказаний, вживається 'said (that)' та дієслово в минулому часі ('slept')."
    },
    {
      level: "A1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Neden Sorma (Reported Wh- Question: Why)",
      tr: "Doktor dün neden geldiğimi sordu.",
      ua: "Лі́кар запита́в, чому́ я прийшо́в учо́ра.",
      uaPron: "Lİkar zapıTAV, çoMU ya priyŞOV uÇOra",
      correctIndex: 1,
      options: [
        {
          en: "The doctor asked why did I come yesterday.",
          pron: "dı DOKtır askt vay did ay kam YEstırdey",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; özne + geçmiş zaman fiil ('I came') sırası kurulur."
        },
        {
          en: "The doctor asked why I came yesterday.",
          pron: "dı DOKtır askt vay ay keym YEstırdey",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The doctor asked why I come yesterday.",
          pron: "dı DOKtır askt vay ay kam YEstırdey",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked') olduğu için 'come' fiili 'came' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "The doctor told why I came yesterday.",
          pron: "dı DOKtır tould vay ay keym YEstırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told' değil 'asked' fiili kullanılır."
        },
        {
          en: "The doctor asked if why I came yesterday.",
          pron: "dı DOKtır askt if vay ay keym YEstırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'why' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        }
      ],
      expTR: "'Why' ile kurulan dolaylı sorularda 'did' yardımcı fiili düşer ve düz cümle sırası ('why + özne + V2') kullanılır.",
      expEN: "In reported 'why' questions, drop 'did' and use statement word order ('why + subject + past verb').",
      expUA: "У непрямих питаннях зі словом 'why' допоміжне дієслово 'did' опускається і вживається прямий порядок слів."
    },
    {
      level: "A1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumsuz Uyarı (Negative Command: not to)",
      tr: "Babam bize koşmamamızı söyledi.",
      ua: "Мій та́то сказа́в нам не бі́гти.",
      uaPron: "miy TAto skaZAV nam ne BİHtı",
      correctIndex: 3,
      options: [
        {
          en: "My father told us to not run.",
          pron: "may FADır tould as tuu nat ran",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda Yanlış Olumsuzluk Sırası: Olumsuz emirlerde 'to not + V1' değil 'not to + V1' ('not to run') yazılır."
        },
        {
          en: "My father told us don't run.",
          pron: "may FADır tould as dount ran",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı anlatımda doğrudan emir kipi ('don't') kullanılmaz; yerine 'not to + V1' yapısı getirilir."
        },
        {
          en: "My father said us not to run.",
          pron: "may FADır sed as nat tuu ran",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi nesnesi ('us') almaz; 'told us' kullanılmalıdır."
        },
        {
          en: "My father told us not to run.",
          pron: "may FADır tould as nat tuu ran",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "My father told us not run.",
          pron: "may FADır tould as nat ran",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: Olumsuz uyarıda 'not' kelimesinden sonra mutlaka 'to' edatı bulunmalıdır ('not to run')."
        }
      ],
      expTR: "Olumsuz emir ve uyarılar 'told + kişi + not to + V1' kalıbıyla aktarılır.",
      expEN: "Negative commands and warnings are reported using 'told + person + not to + base verb'.",
      expUA: "Заперечні накази та застереження передаються конструкцією 'told + особа + not to + початкове дієслово'."
    },
// ========================================================================
    // A1 SEVİYESİ SORULAR — PAKET 5 (SORULAR: 21 - 25 / HEDEF: 50)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Günlük İş Bildirimi (wash -> washed)",
      tr: "Annem bana dün arabayı yıkadığını söyledi.",
      ua: "Моя́ ма́ма сказа́ла мені́, що вчо́ра поми́ла маши́ну.",
      uaPron: "moYA MAma skaZAla meNİ, şço VÇOra poMIla maŞInu",
      correctIndex: 1,
      options: [
        {
          en: "My mother told she washed the car yesterday.",
          pron: "may MADır tould şii voşt dı kar YEstırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği ('me') mutlaka belirtilmelidir."
        },
        {
          en: "My mother told me she washed the car yesterday.",
          pron: "may MADır tould mii şii voşt dı kar YEstırdey",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My mother said me she washed the car yesterday.",
          pron: "may MADır sed mii şii voşt dı kar YEstırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz; 'told me' kullanılmalıdır."
        },
        {
          en: "My mother told me she washes the car yesterday.",
          pron: "may MADır tould mii şii VOşız dı kar YEstırdey",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('told me') olduğu için yan cümledeki fiil geçmiş zamanda ('washed') olmalıdır."
        },
        {
          en: "My mother asked me she washed the car yesterday.",
          pron: "may MADır askt mii şii voşt dı kar YEstırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'asked' soru aktarırken kullanılır; düz bir bilgi cümlesini aktarırken 'told me' tercih edilir."
        }
      ],
      expTR: "Kişi belirterek düz bir cümleyi aktarırken 'told + kişi + Özne + V2' kalıbı kullanılır.",
      expEN: "Use 'told + person + Subject + past verb' when reporting a statement with a listener.",
      expUA: "Коли вказується співрозмовник у розповідному реченні, вживається 'told + особа + Підмет + минулий час'."
    },
    {
      level: "A1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: if)",
      tr: "Doktor bana su içip içmediğimi sordu.",
      ua: "Лі́кар запита́в мене́, чи пив я во́ду.",
      uaPron: "Lİkar zapıTAV meNE, çı pıv ya VOdu",
      correctIndex: 3,
      options: [
        {
          en: "The doctor asked me did I drink water.",
          pron: "dı DOKtır askt mii did ay drink VOtır",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır ve araya 'if' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "The doctor asked me I drank water.",
          pron: "dı DOKtır askt mii ay drenk VOtır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi bulunmayan düz sorular aktarılırken araya 'if' veya 'whether' konulmalıdır."
        },
        {
          en: "The doctor asked me if I drink water.",
          pron: "dı DOKtır askt mii if ay drink VOtır",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için 'drink' fiili 'drank' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "The doctor asked me if I drank water.",
          pron: "dı DOKtır askt mii if ay drenk VOtır",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The doctor told me if I drank water.",
          pron: "dı DOKtır tould mii if ay drenk VOtır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        }
      ],
      expTR: "Evet/Hayır soruları aktarılırken 'asked + kişi + if + özne + V2' kalıbı kullanılır ve 'did' yardımcı fiili düşer.",
      expEN: "Report Yes/No questions with 'asked + person + if + subject + past verb', dropping 'did'.",
      expUA: "Загальні питання передаються за схемою 'asked + особа + if + підмет + минулий час', без 'did'."
    },
    {
      level: "A1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Sınıf Yönergesi (Commands & Requests)",
      tr: "Öğretmen bize sandalyeye oturmamızı söyledi.",
      ua: "Вчи́тель сказа́в нам сі́сти на стіле́ць.",
      uaPron: "VÇItel skaZAV nam SİStı na stiLETS",
      correctIndex: 0,
      options: [
        {
          en: "The teacher told us to sit on the chair.",
          pron: "dı Tİİçır tould as tuu sit on dı çeer",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "The teacher told us sit on the chair.",
          pron: "dı Tİİçır tould as sit on dı çeer",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: 'told us' yapısından sonra fiilin başına mutlaka 'to' ('to sit') eklenmelidir."
        },
        {
          en: "The teacher said us to sit on the chair.",
          pron: "dı Tİİçır sed as tuu sit on dı çeer",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi nesnesi ('us') almaz; talimat aktarırken 'told us' kullanılır."
        },
        {
          en: "The teacher told that we sit on the chair.",
          pron: "dı Tİİçır tould det vii sit on dı çeer",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve talimat aktarılırken 'that'li cümle yerine 'told + kişi + to + V1' kalıbı kullanılır."
        },
        {
          en: "The teacher told us to sat on the chair.",
          pron: "dı Tİİçır tould as tuu set on dı çeer",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' edatından sonra fiil geçmiş zaman ('sat') değil yalın halde ('sit') kullanılır."
        }
      ],
      expTR: "Talimat ve emir cümleleri aktarılırken 'told + kişi + to + V1' kalıbı kullanılır ve fiil yalın halde kalır.",
      expEN: "Report instructions and commands with 'told + person + to + base verb'.",
      expUA: "Вказівки та накази передаються структурою 'told + особа + to + інфінітив'."
    },
    {
      level: "A1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Yer Sorma (Reported Wh- Question: Where)",
      tr: "Erkek kardeşim bana nerede çalıştığımı sordu.",
      ua: "Мій брат запита́в мене́, де я працюва́в.",
      uaPron: "miy brat zapıTAV meNE, de ya pratsyuVAV",
      correctIndex: 4,
      options: [
        {
          en: "My brother asked me where did I work.",
          pron: "may BRADır askt mii veer did ay vöörk",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; özne + geçmiş zaman fiil ('I worked') sırası kurulur."
        },
        {
          en: "My brother asked me where do I work.",
          pron: "may BRADır askt mii veer duu ay vöörk",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı sorularda 'do' yardımcı fiili kullanılmaz ve fiil geçmişe ('worked') kaydırılır."
        },
        {
          en: "My brother told me where I worked.",
          pron: "may BRADır tould mii veer ay vöörkt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told me' değil 'asked me' fiili kullanılır."
        },
        {
          en: "My brother asked me if where I worked.",
          pron: "may BRADır askt mii if veer ay vöörkt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'where' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        },
        {
          en: "My brother asked me where I worked.",
          pron: "may BRADır askt mii veer ay vöörkt",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        }
      ],
      expTR: "'Where' ile kurulan dolaylı sorularda 'do / did' yardımcı fiilleri düşer ve düz cümle sırası ('where + özne + V2') kullanılır.",
      expEN: "In reported 'where' questions, drop 'do / did' and use statement word order ('where + subject + past verb').",
      expUA: "У непрямих питаннях зі словом 'where' допоміжні дієслова 'do / did' опускаються і вживається прямий порядок слів."
    },
    {
      level: "A1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Rutin Bildirimi (study -> studied)",
      tr: "Onlar her gün okulda ders çalıştıklarını söylediler.",
      ua: "Вони́ сказа́ли, що щодня́ вчи́лися в шко́лі.",
      uaPron: "voNI skaZAli, şço şçodNYA VÇIlısya v ŞKOli",
      correctIndex: 2,
      options: [
        {
          en: "They told they studied at school every day.",
          pron: "dey tould dey STAdiid et skuul EVri dey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra dinleyici kişi belirtilmediği için 'said' kullanılmalıdır."
        },
        {
          en: "They said me they studied at school every day.",
          pron: "dey sed mii dey STAdiid et skuul EVri dey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "They said they studied at school every day.",
          pron: "dey sed dey STAdiid et skuul EVri dey",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "They said they study at school every day.",
          pron: "dey sed dey STAdi et skuul EVri dey",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için 'study' fiili 'studied' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "They asked they studied at school every day.",
          pron: "dey askt dey STAdiid et skuul EVri dey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru sorulmadığı için 'asked' değil 'said' kullanılır."
        }
      ],
      expTR: "Dinleyici kişi belirtilmeden düz bir cümle aktarılırken 'said (that)' kullanılır ve fiil geçmişe ('studied') kayar.",
      expEN: "When no listener is mentioned, report a statement with 'said (that)' and shift the verb to the past ('studied').",
      expUA: "Коли співрозмовник не вказаний, вживається 'said (that)' і дієслово переходить у минулий час ('studied')."
    },
// ========================================================================
    // A1 SEVİYESİ SORULAR — PAKET 6 (SORULAR: 26 - 30 / HEDEF: 50)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Yardım Ricası (Commands & Requests)",
      tr: "Arkadaşım benden çantaya yardım etmemi rica etti.",
      ua: "Мій друг попроси́в мене́ допомогти́ з су́мкою.",
      uaPron: "miy druh poproSIV meNE dopomohTI z SUMkoyu",
      correctIndex: 4,
      options: [
        {
          en: "My friend asked me help with the bag.",
          pron: "may frend askt mii help vid dı beg",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: 'asked + kişi' yapısından sonra fiilin önüne mutlaka 'to' mastar eki ('to help') getirilmelidir."
        },
        {
          en: "My friend said me to help with the bag.",
          pron: "may frend sed mii tuu help vid dı beg",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi zamiri ('me') almaz; rica aktarırken 'asked me' kullanılır."
        },
        {
          en: "My friend asked that I help with the bag.",
          pron: "may frend askt det ay help vid dı beg",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Rica aktarılırken 'that'li cümle yerine 'asked + kişi + to + V1' kalıbı kullanılır."
        },
        {
          en: "My friend asked me to helped with the bag.",
          pron: "may frend askt mii tuu helpt vid dı beg",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil geçmiş zaman ('helped') değil yalın halde ('help') kullanılır."
        },
        {
          en: "My friend asked me to help with the bag.",
          pron: "may frend askt mii tuu help vid dı beg",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu ricalar aktarılırken 'asked + kişi + to + V1' kalıbı kullanılır ve fiil yalın halde kalır.",
      expEN: "Report positive requests with 'asked + person + to + base verb'.",
      expUA: "Стверджувальні прохання передаються структурою 'asked + особа + to + інфінітив'."
    },
    {
      level: "A1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Beğeni Bildirimi (like -> liked)",
      tr: "Çocuk kahvaltıda ekmeği sevdiğini söyledi.",
      ua: "Дити́на сказа́ла, що лю́бить хліб на сніда́нок.",
      uaPron: "dıTIna skaZAla, şço LYUbıt hlib na sniDAnok",
      correctIndex: 2,
      options: [
        {
          en: "The child told he liked bread for breakfast.",
          pron: "dı çayld tould hii laykt bred for BREKfıst",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra dinleyici kişi belirtilmediği için 'said' kullanılmalıdır."
        },
        {
          en: "The child said me he liked bread for breakfast.",
          pron: "dı çayld sed mii hii laykt bred for BREKfıst",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "The child said he liked bread for breakfast.",
          pron: "dı çayld sed hii laykt bred for BREKfıst",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "The child said he likes bread for breakfast.",
          pron: "dı çayld sed hii layks bred for BREKfıst",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için 'likes' fiili geçmişe kaydırılarak 'liked' yapılmalıdır."
        },
        {
          en: "The child asked he liked bread for breakfast.",
          pron: "dı çayld askt hii laykt bred for BREKfıst",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru sorulmadığı için 'asked' değil 'said' kullanılır."
        }
      ],
      expTR: "Dinleyici kişi belirtilmeden düz bir cümle aktarılırken 'said (that)' kullanılır ve geniş zaman fiil ('likes') geçmişe ('liked') kayar.",
      expEN: "When no listener is mentioned, report a statement with 'said (that)' and shift 'likes' back to 'liked'.",
      expUA: "Коли співрозмовник не вказаний, вживається 'said (that)', а дієслово 'likes' змінюється на минулий час 'liked'."
    },
    {
      level: "A1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - İçerik Sorma (Reported Wh- Question: What)",
      tr: "Babam bana akşam yemeğinde ne pişirdiğimi sordu.",
      ua: "Мій та́то запита́в мене́, що я приготува́в на вече́рю.",
      uaPron: "miy TAto zapıTAV meNE, şço ya prıhotuVAV na veÇEryu",
      correctIndex: 1,
      options: [
        {
          en: "My father asked me what did I cook for dinner.",
          pron: "may FADır askt mii vat did ay kuk for Dİnır",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; özne + geçmiş zaman fiil ('I cooked') sırası kurulur."
        },
        {
          en: "My father asked me what I cooked for dinner.",
          pron: "may FADır askt mii vat ay kukt for Dİnır",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "My father asked me what I cook for dinner.",
          pron: "may FADır askt mii vat ay kuk for Dİnır",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için 'cook' fiili 'cooked' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "My father told me what I cooked for dinner.",
          pron: "may FADır tould mii vat ay kukt for Dİnır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told me' değil 'asked me' fiili kullanılır."
        },
        {
          en: "My father asked me if what I cooked for dinner.",
          pron: "may FADır askt mii if vat ay kukt for Dİnır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'what' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        }
      ],
      expTR: "'What' ile kurulan dolaylı sorularda 'did' yardımcı fiili düşer ve düz cümle sırası ('what + özne + V2') kullanılır.",
      expEN: "In reported 'what' questions, drop 'did' and use statement word order ('what + subject + past verb').",
      expUA: "У непрямих питаннях зі словом 'what' допоміжне дієслово 'did' опускається і вживається прямий порядок слів."
    },
    {
      level: "A1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumsuz Uyarı (Negative Command: not to)",
      tr: "Öğretmen öğrenciye sokakta yürümemesini söyledi.",
      ua: "Вчи́тель сказа́в студе́нтові не ходи́ти по ву́лиці.",
      uaPron: "VÇItel skaZAV stuDENtovi ne hoDItı po VUlıtsi",
      correctIndex: 3,
      options: [
        {
          en: "The teacher told the student to not walk in the street.",
          pron: "dı Tİİçır tould dı STYUUdınt tuu nat vook in dı striit",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda Yanlış Olumsuzluk Sırası: Olumsuz emirlerde 'to not + V1' değil 'not to + V1' ('not to walk') yazılır."
        },
        {
          en: "The teacher told the student don't walk in the street.",
          pron: "dı Tİİçır tould dı STYUUdınt dount vook in dı striit",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı anlatımda doğrudan emir kipi ('don't') kullanılmaz; yerine 'not to + V1' yapısı getirilir."
        },
        {
          en: "The teacher said the student not to walk in the street.",
          pron: "dı Tİİçır sed dı STYUUdınt nat tuu vook in dı striit",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi nesnesi ('the student') almaz; 'told the student' kullanılmalıdır."
        },
        {
          en: "The teacher told the student not to walk in the street.",
          pron: "dı Tİİçır tould dı STYUUdınt nat tuu vook in dı striit",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "The teacher told the student not walk in the street.",
          pron: "dı Tİİçır tould dı STYUUdınt nat vook in dı striit",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: Olumsuz uyarıda 'not' kelimesinden sonra mutlaka 'to' edatı bulunmalıdır ('not to walk')."
        }
      ],
      expTR: "Olumsuz uyarı ve emirler 'told + kişi + not to + V1' kalıbıyla aktarılır.",
      expEN: "Negative warnings and commands are reported using 'told + person + not to + base verb'.",
      expUA: "Заперечні застереження та накази передаються конструкцією 'told + особа + not to + початкове дієслово'."
    },
    {
      level: "A1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: if)",
      tr: "Kız kardeşim ona kediyi görüp görmediğini sordu.",
      ua: "Моя́ сестра́ запита́ла його́, чи ба́чив він кота́.",
      uaPron: "moYA sesTRA zapıTAla yoHO, çı BAçıv vin koTA",
      correctIndex: 0,
      options: [
        {
          en: "My sister asked him if he saw the cat.",
          pron: "may SİStır askt him if hii soo dı ket",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "My sister asked him did he see the cat.",
          pron: "may SİStır askt him did hii sii dı ket",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır ve araya 'if' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "My sister asked him he saw the cat.",
          pron: "may SİStır askt him hii soo dı ket",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi bulunmayan düz sorular aktarılırken araya 'if' veya 'whether' konulmalıdır."
        },
        {
          en: "My sister asked him if he see the cat.",
          pron: "may SİStır askt him if hii sii dı ket",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked him') olduğu için 'see' fiili 'saw' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "My sister told him if he saw the cat.",
          pron: "may SİStır tould him if hii soo dı ket",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told him' değil 'asked him' kullanılır."
        }
      ],
      expTR: "Evet/Hayır soruları aktarılırken 'asked + kişi + if + özne + V2' kalıbı kullanılır ve 'did' yardımcı fiili düşer.",
      expEN: "Report Yes/No questions with 'asked + person + if + subject + past verb', dropping 'did'.",
      expUA: "Загальні питання передаються за схемою 'asked + особа + if + підмет + минулий час', без 'did'."
    },
// ========================================================================
    // A1 SEVİYESİ SORULAR — PAKET 7 (SORULAR: 31 - 35 / HEDEF: 50)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Ödeme Bildirimi (pay -> paid)",
      tr: "O bana bugün ödeme yaptığını söyledi.",
      ua: "Вона́ сказа́ла мені́, що заплати́ла сього́дні.",
      uaPron: "voNA skaZAla meNİ, şço zaplaTIla syoHODni",
      correctIndex: 1,
      options: [
        {
          en: "She told she paid today.",
          pron: "şii tould şii peyd tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği ('me') mutlaka belirtilmelidir; 'told she...' kullanılamaz."
        },
        {
          en: "She told me she paid today.",
          pron: "şii tould mii şii peyd tıDEY",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "She said me she paid today.",
          pron: "şii sed mii şii peyd tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz; kişi belirtilecekse 'told me' kullanılmalıdır."
        },
        {
          en: "She told me she pays today.",
          pron: "şii tould mii şii peyz tıDEY",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('told me') olduğu için yan cümledeki fiil geçmiş zamanda ('paid') olmalıdır."
        },
        {
          en: "She asked me she paid today.",
          pron: "şii askt mii şii peyd tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'asked' soru aktarırken kullanılır; düz bir bilgi cümlesini aktarırken 'told me' tercih edilir."
        }
      ],
      expTR: "Kişi belirterek düz bir cümleyi aktarırken 'told + kişi + Özne + V2' kalıbı kullanılır ve 'pay' fiili geçmiş zamanda 'paid' olur.",
      expEN: "Use 'told + person + Subject + past verb' when reporting a statement with a listener, shifting 'pay' to 'paid'.",
      expUA: "Коли вказується співрозмовник у розповідному реченні, вживається 'told + особа + Підмет + минулий час' ('paid')."
    },
    {
      level: "A1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - İçerik Sorma (Reported Wh- Question: What)",
      tr: "O bana ne yazdığımı sordu.",
      ua: "Він запита́в мене́, що я написа́в.",
      uaPron: "vin zapıTAV meNE, şço ya napıSAV",
      correctIndex: 3,
      options: [
        {
          en: "He asked me what did I write.",
          pron: "hii askt mii vat did ay rayt",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; özne + geçmiş zaman fiil ('I wrote') sırası kurulur."
        },
        {
          en: "He asked me what I write.",
          pron: "hii askt mii vat ay rayt",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için 'write' fiili 'wrote' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "He told me what I wrote.",
          pron: "hii tould mii vat ay rout",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        },
        {
          en: "He asked me what I wrote.",
          pron: "hii askt mii vat ay rout",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "He asked me if what I wrote.",
          pron: "hii askt mii if vat ay rout",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'what' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        }
      ],
      expTR: "'What' ile kurulan dolaylı sorularda 'did' yardımcı fiili düşer ve düz cümle sırası ('what + özne + V2') kullanılır.",
      expEN: "In reported 'what' questions, drop 'did' and use statement word order ('what + subject + past verb').",
      expUA: "У непрямих питаннях зі словом 'what' допоміжне дієслово 'did' опускається і вживається прямий порядок слів."
    },
    {
      level: "A1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumlu Emir (Commands & Requests)",
      tr: "Annem bana uyanmamı söyledi.",
      ua: "Моя́ ма́ма сказа́ла мені́ проки́нутися.",
      uaPron: "moYA MAma skaZAla meNİ proKInutısya",
      correctIndex: 0,
      options: [
        {
          en: "My mother told me to wake up.",
          pron: "may MADır tould mii tuu veyk ap",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "My mother told me wake up.",
          pron: "may MADır tould mii veyk ap",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: 'told me' yapısından sonra fiilin başına mutlaka 'to' mastar eki ('to wake up') getirilmelidir."
        },
        {
          en: "My mother said me to wake up.",
          pron: "may MADır sed mii tuu veyk ap",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi zamiri ('me') almaz; emir aktarırken 'told me' kullanılır."
        },
        {
          en: "My mother told that I wake up.",
          pron: "may MADır tould det ay veyk ap",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir aktarımında 'that'li cümle yerine 'told + kişi + to + V1' mastar yapısı kullanılır."
        },
        {
          en: "My mother told me to woke up.",
          pron: "may MADır tould mii tuu vouk ap",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil geçmiş zaman ('woke up') değil yalın halde ('wake up') kullanılır."
        }
      ],
      expTR: "Birinden bir eylem yapmasını isterken 'told + kişi + to + V1' kalıbı kullanılır ve fiil yalın halde kalır.",
      expEN: "To report a command or instruction, use 'told + person + to + base verb'.",
      expUA: "Щоб передати наказ або прохання, використовуйте структуру 'told + особа + to + інфінітив'."
    },
    {
      level: "A1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - İş Yeri Bildirimi (work -> worked)",
      tr: "O hastanede çalıştığını söyledi.",
      ua: "Він сказа́в, що працюва́в у ліка́рні.",
      uaPron: "vin skaZAV, şço pratsyuVAV u liKARni",
      correctIndex: 4,
      options: [
        {
          en: "He told he worked at the hospital.",
          pron: "hii tould hii vöörkt et dı HOSpitıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra dinleyici kişi belirtilmediği için 'said' kullanılmalıdır."
        },
        {
          en: "He said me he worked at the hospital.",
          pron: "hii sed mii hii vöörkt et dı HOSpitıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "He said he works at the hospital.",
          pron: "hii sed hii vöörks et dı HOSpitıl",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için 'works' fiili geçmişe kaydırılarak 'worked' yapılmalıdır."
        },
        {
          en: "He asked he worked at the hospital.",
          pron: "hii askt hii vöörkt et dı HOSpitıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru sorulmadığı için 'asked' değil 'said' kullanılır."
        },
        {
          en: "He said he worked at the hospital.",
          pron: "hii sed hii vöörkt et dı HOSpitıl",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        }
      ],
      expTR: "Dinleyici kişi belirtilmeden düz bir cümle aktarılırken 'said (that)' kullanılır ve fiil geçmişe ('worked') kayar.",
      expEN: "When no listener is mentioned, report a statement with 'said (that)' and shift the verb to the past ('worked').",
      expUA: "Коли співрозмовник не вказаний, вживається 'said (that)' і дієслово переходить у минулий час ('worked')."
    },
    {
      level: "A1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: if)",
      tr: "Onlar öğretmeni tanıyıp tanımadığımızı sordular.",
      ua: "Вони́ запита́ли, чи зна́ємо ми вчи́теля.",
      uaPron: "voNI zapıTAli, çı ZNAyemo mı VÇItelya",
      correctIndex: 2,
      options: [
        {
          en: "They asked did we know the teacher.",
          pron: "dey askt did vii nou dı Tİİçır",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: 'did' yardımcı fiili atılır, araya 'if' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "They asked we knew the teacher.",
          pron: "dey askt vii nyuu dı Tİİçır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi olmayan düz sorular aktarılırken araya 'if' veya 'whether' bağlacı konulmalıdır."
        },
        {
          en: "They asked if we knew the teacher.",
          pron: "dey askt if vii nyuu dı Tİİçır",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "They asked if we know the teacher.",
          pron: "dey askt if vii nou dı Tİİçır",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked') olduğu için 'know' fiili 'knew' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "They told if we knew the teacher.",
          pron: "dey tould if vii nyuu dı Tİİçır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told' değil 'asked' fiili kullanılır."
        }
      ],
      expTR: "Evet/Hayır soruları aktarılırken 'asked + if + özne + V2' kalıbı kullanılır ve 'know' geçmişe kayarak 'knew' olur.",
      expEN: "Report Yes/No questions with 'asked + if + subject + past verb', shifting 'know' back to 'knew'.",
      expUA: "Загальні питання передаються за формулою 'asked + if + підмет + минулий час', де 'know' змінюється на 'knew'."
    },
// ========================================================================
    // A1 SEVİYESİ SORULAR — PAKET 8 (SORULAR: 36 - 40 / HEDEF: 50)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumlu Emir (Commands & Requests)",
      tr: "O bana kediyi izlememi söyledi.",
      ua: "Вона́ сказа́ла мені́ подиви́тися на кота́.",
      uaPron: "voNA skaZAla meNİ podıVItısya na koTA",
      correctIndex: 3,
      options: [
        {
          en: "She told me watch the cat.",
          pron: "şii tould mii voç dı ket",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: 'told me' yapısından sonra fiilin önüne mutlaka 'to' mastar eki ('to watch') getirilmelidir."
        },
        {
          en: "She said me to watch the cat.",
          pron: "şii sed mii tuu voç dı ket",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi zamiri ('me') almaz; emir aktarırken 'told me' kullanılır."
        },
        {
          en: "She told me to watched the cat.",
          pron: "şii tould mii tuu voçt dı ket",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil geçmiş zaman ('watched') değil yalın halde ('watch') kullanılır."
        },
        {
          en: "She told me to watch the cat.",
          pron: "şii tould mii tuu voç dı ket",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "She told that I watch the cat.",
          pron: "şii tould det ay voç dı ket",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir aktarımında 'that'li cümle yerine 'told + kişi + to + V1' mastar yapısı kullanılır."
        }
      ],
      expTR: "Olumlu emir ve talimatlar aktarılırken 'told + kişi + to + V1' kalıbı kullanılır ve fiil yalın halde kalır.",
      expEN: "Report positive commands and instructions using 'told + person + to + base verb'.",
      expUA: "Стверджувальні накази та вказівки передаються конструкцією 'told + особа + to + початкове дієслово'."
    },
    {
      level: "A1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - İhtiyaç Bildirimi (need -> needed)",
      tr: "Çocuk paraya ihtiyacı olduğunu söyledi.",
      ua: "Дити́на сказа́ла, що їй потрі́бні гро́ші.",
      uaPron: "dıTIna skaZAla, şço yiy potRİBni HROşi",
      correctIndex: 0,
      options: [
        {
          en: "The child said he needed money.",
          pron: "dı çayld sed hii Nİİdıd MAni",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "The child told he needed money.",
          pron: "dı çayld tould hii Nİİdıd MAni",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra dinleyici kişi belirtilmediği için 'said' kullanılmalıdır."
        },
        {
          en: "The child said me he needed money.",
          pron: "dı çayld sed mii hii Nİİdıd MAni",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "The child said he needs money.",
          pron: "dı çayld sed hii niidz MAni",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için 'needs' fiili 'needed' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "The child asked he needed money.",
          pron: "dı çayld askt hii Nİİdıd MAni",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru sorulmadığı için 'asked' değil 'said' kullanılır."
        }
      ],
      expTR: "Dinleyici kişi belirtilmeden düz bir cümle aktarılırken 'said (that)' kullanılır ve geniş zaman fiil ('needs') geçmişe ('needed') kayar.",
      expEN: "When no listener is mentioned, report a statement with 'said (that)' and shift 'needs' back to 'needed'.",
      expUA: "Коли співрозмовник не вказаний, вживається 'said (that)', а дієслово 'needs' змінюється на минулий час 'needed'."
    },
    {
      level: "A1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Yer Sorma (Reported Wh- Question: Where)",
      tr: "Kız kardeşim otobüsün nerede olduğunu sordu.",
      ua: "Моя́ сестра́ запита́ла, де авто́бус.",
      uaPron: "moYA sesTRA zapıTAla, de avTObus",
      correctIndex: 4,
      options: [
        {
          en: "My sister asked where was the bus.",
          pron: "may SİStır askt veer vaz dı bas",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'was' yardımcı fiili özneden ('the bus') önce bırakılmaz."
        },
        {
          en: "My sister asked where is the bus.",
          pron: "may SİStır askt veer iz dı bas",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hem devrik soru sırası kullanılmış hem de 'is' fiili geçmişe ('was') kaydırılmamıştır."
        },
        {
          en: "My sister told where the bus was.",
          pron: "may SİStır tould veer dı bas vaz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru cümlesi aktarılırken 'told' değil 'asked' fiili kullanılır."
        },
        {
          en: "My sister asked if where the bus was.",
          pron: "may SİStır askt if veer dı bas vaz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'where' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        },
        {
          en: "My sister asked where the bus was.",
          pron: "may SİStır askt veer dı bas vaz",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        }
      ],
      expTR: "'Where' ile kurulan dolaylı sorularda soru kelimesinden sonra düz cümle sırası ('where + özne + was') kullanılır.",
      expEN: "In reported 'where' questions, use statement word order ('where + subject + was') after the question word.",
      expUA: "У непрямих питаннях зі словом 'where' після питального слова йде прямий порядок слів ('where + підмет + was')."
    },
    {
      level: "A1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumsuz Uyarı (Negative Command: not to)",
      tr: "Babam bana oynamamamı söyledi.",
      ua: "Мій та́то сказа́в мені́ не гра́тися.",
      uaPron: "miy TAto skaZAV meNİ ne HRAtısya",
      correctIndex: 2,
      options: [
        {
          en: "My father told me to not play.",
          pron: "may FADır tould mii tuu nat pley",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda Yanlış Olumsuzluk Sırası: Olumsuz emirlerde 'to not + V1' değil 'not to + V1' ('not to play') yazılır."
        },
        {
          en: "My father told me don't play.",
          pron: "may FADır tould mii dount pley",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı anlatımda doğrudan emir kipi ('don't') kullanılmaz; yerine 'not to + V1' yapısı getirilir."
        },
        {
          en: "My father told me not to play.",
          pron: "may FADır tould mii nat tuu pley",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "My father said me not to play.",
          pron: "may FADır sed mii nat tuu pley",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi zamiri ('me') almaz; 'told me' kullanılmalıdır."
        },
        {
          en: "My father told me not play.",
          pron: "may FADır tould mii nat pley",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: Olumsuz uyarıda 'not' kelimesinden sonra mutlaka 'to' edatı bulunmalıdır ('not to play')."
        }
      ],
      expTR: "Olumsuz emir ve uyarılar 'told + kişi + not to + V1' kalıbıyla aktarılır.",
      expEN: "Negative commands and warnings are reported using 'told + person + not to + base verb'.",
      expUA: "Заперечні накази та застереження передаються конструкцією 'told + особа + not to + початкове дієслово'."
    },
    {
      level: "A1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: if)",
      tr: "Öğrenci oynayıp oynamadığımızı sordu.",
      ua: "Студе́нт запита́в, чи гра́ли ми.",
      uaPron: "stuDENT zapıTAV, çı HRAli mı",
      correctIndex: 1,
      options: [
        {
          en: "The student asked did we play.",
          pron: "dı STYUUdınt askt did vii pley",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: 'did' yardımcı fiili atılır, araya 'if' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "The student asked if we played.",
          pron: "dı STYUUdınt askt if vii pleyd",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The student asked we played.",
          pron: "dı STYUUdınt askt vii pleyd",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi olmayan düz sorular aktarılırken araya 'if' veya 'whether' bağlacı konulmalıdır."
        },
        {
          en: "The student asked if we play.",
          pron: "dı STYUUdınt askt if vii pley",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked') olduğu için 'play' fiili 'played' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "The student told if we played.",
          pron: "dı STYUUdınt tould if vii pleyd",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told' değil 'asked' fiili kullanılır."
        }
      ],
      expTR: "Evet/Hayır soruları aktarılırken 'asked + if + özne + V2' kalıbı kullanılır ve 'did' yardımcı fiili düşer.",
      expEN: "Report Yes/No questions with 'asked + if + subject + past verb', dropping 'did'.",
      expUA: "Загальні питання передаються за формулою 'asked + if + підмет + минулий час', без 'did'."
    },
// ========================================================================
    // A1 SEVİYESİ SORULAR — PAKET 9 (SORULAR: 41 - 45 / HEDEF: 50)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Beğeni Bildirimi (love -> loved)",
      tr: "Arkadaşım bana kahveyi sevdiğini söyledi.",
      ua: "Мій друг сказа́в мені́, що лю́бить ка́ву.",
      uaPron: "miy druh skaZAV meNİ, şço LYUbıt KAvu",
      correctIndex: 2,
      options: [
        {
          en: "My friend told he loved coffee.",
          pron: "may frend tould hii lavd KOfi",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği ('me') mutlaka belirtilmelidir; 'told he...' kullanılamaz."
        },
        {
          en: "My friend said me he loved coffee.",
          pron: "may frend sed mii hii lavd KOfi",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz; kişi belirtilecekse 'told me' kullanılmalıdır."
        },
        {
          en: "My friend told me he loved coffee.",
          pron: "may frend tould mii hii lavd KOfi",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My friend told me he loves coffee.",
          pron: "may frend tould mii hii lavz KOfi",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('told me') olduğu için 'loves' fiili 'loved' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "My friend asked me he loved coffee.",
          pron: "may frend askt mii hii lavd KOfi",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'asked' soru aktarırken kullanılır; düz bir bilgi cümlesini aktarırken 'told me' tercih edilir."
        }
      ],
      expTR: "Kişi belirterek düz bir cümleyi aktarırken 'told + kişi + Özne + V2' kalıbı kullanılır ve 'loves' geçmişe kayarak 'loved' olur.",
      expEN: "Use 'told + person + Subject + past verb' when reporting a statement with a listener, shifting 'loves' to 'loved'.",
      expUA: "Коли вказується співрозмовник у розповідному реченні, вживається 'told + особа + Підмет + минулий час' ('loved')."
    },
    {
      level: "A1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Zaman Sorma (Reported Wh- Question: When)",
      tr: "Öğrenci mağazanın ne zaman açıldığını sordu.",
      ua: "Студе́нт запита́в, коли́ відкри́вся магази́н.",
      uaPron: "stuDENT zapıTAV, koLI vıdKRIVsya mahaZIN",
      correctIndex: 4,
      options: [
        {
          en: "The student asked when did the store open.",
          pron: "dı STYUUdınt askt ven did dı stoor OUpın",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; özne + geçmiş zaman fiil ('the store opened') sırası kurulur."
        },
        {
          en: "The student asked when does the store open.",
          pron: "dı STYUUdınt askt ven daz dı stoor OUpın",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı sorularda 'does' yardımcı fiili kullanılmaz ve fiil geçmişe ('opened') kaydırılır."
        },
        {
          en: "The student told when the store opened.",
          pron: "dı STYUUdınt tould ven dı stoor OUpınd",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru cümlesi aktarılırken 'told' değil 'asked' fiili kullanılır."
        },
        {
          en: "The student asked if when the store opened.",
          pron: "dı STYUUdınt askt if ven dı stoor OUpınd",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'when' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        },
        {
          en: "The student asked when the store opened.",
          pron: "dı STYUUdınt askt ven dı stoor OUpınd",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        }
      ],
      expTR: "'When' ile kurulan dolaylı sorularda 'did / does' yardımcı fiilleri düşer ve düz cümle sırası ('when + özne + V2') kullanılır.",
      expEN: "In reported 'when' questions, drop 'did / does' and use statement word order ('when + subject + past verb').",
      expUA: "У непрямих питаннях зі словом 'when' допоміжні дієслова 'did / does' опускаються і вживається прямий порядок слів."
    },
    {
      level: "A1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Alışveriş Ricası (Commands & Requests)",
      tr: "Annem benden elma satın almamı rica etti.",
      ua: "Моя́ ма́ма попроси́ла мене́ купи́ти я́блука.",
      uaPron: "moYA MAma poproSIla meNE kuPItı YAbluka",
      correctIndex: 0,
      options: [
        {
          en: "My mother asked me to buy apples.",
          pron: "may MADır askt mii tuu bay Epılz",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "My mother asked me buy apples.",
          pron: "may MADır askt mii bay Epılz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: 'asked + kişi' yapısından sonra fiilin önüne mutlaka 'to' mastar eki ('to buy') getirilmelidir."
        },
        {
          en: "My mother said me to buy apples.",
          pron: "may MADır sed mii tuu bay Epılz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi zamiri ('me') almaz; rica aktarırken 'asked me' kullanılır."
        },
        {
          en: "My mother asked that I buy apples.",
          pron: "may MADır askt det ay bay Epılz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Rica aktarılırken 'that'li cümle yerine 'asked + kişi + to + V1' kalıbı kullanılır."
        },
        {
          en: "My mother asked me to bought apples.",
          pron: "may MADır askt mii tuu boot Epılz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil geçmiş zaman ('bought') değil yalın halde ('buy') kullanılır."
        }
      ],
      expTR: "Olumlu ricalar aktarılırken 'asked + kişi + to + V1' kalıbı kullanılır ve fiil yalın halde kalır.",
      expEN: "Report positive requests with 'asked + person + to + base verb'.",
      expUA: "Стверджувальні прохання передаються структурою 'asked + особа + to + інфінітив'."
    },
    {
      level: "A1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Öğün Bildirimi (have -> had)",
      tr: "Onlar bugün öğle yemeği yediklerini söylediler.",
      ua: "Вони́ сказа́ли, що сього́дні пообі́дали.",
      uaPron: "voNI skaZAli, şço syoHODni pooBIdalı",
      correctIndex: 3,
      options: [
        {
          en: "They told they had lunch today.",
          pron: "dey tould dey hed lanç tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra dinleyici kişi belirtilmediği için 'said' kullanılmalıdır."
        },
        {
          en: "They said me they had lunch today.",
          pron: "dey sed mii dey hed lanç tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "They said they have lunch today.",
          pron: "dey sed dey hev lanç tıDEY",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için 'have' fiili 'had' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "They said they had lunch today.",
          pron: "dey sed dey hed lanç tıDEY",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "They asked they had lunch today.",
          pron: "dey askt dey hed lanç tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru sorulmadığı için 'asked' değil 'said' kullanılır."
        }
      ],
      expTR: "Dinleyici kişi belirtilmeden düz bir cümle aktarılırken 'said (that)' kullanılır ve fiil geçmiş zamanda ('had') çekimlenir.",
      expEN: "When no listener is mentioned, report a statement with 'said (that)' and a past verb ('had').",
      expUA: "Коли співрозмовник не вказаний, вживається 'said (that)' та дієслово в минулому часі ('had')."
    },
    {
      level: "A1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: if)",
      tr: "Doktor dün uyuyup uyumadığımı sordu.",
      ua: "Лі́кар запита́в, чи спав я вчо́ра.",
      uaPron: "Lİkar zapıTAV, çı spav ya VÇOra",
      correctIndex: 1,
      options: [
        {
          en: "The doctor asked did I sleep yesterday.",
          pron: "dı DOKtır askt did ay sliip YEstırdey",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: 'did' yardımcı fiili atılır, araya 'if' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "The doctor asked if I slept yesterday.",
          pron: "dı DOKtır askt if ay slept YEstırdey",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The doctor asked I slept yesterday.",
          pron: "dı DOKtır askt ay slept YEstırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi olmayan düz sorular aktarılırken araya 'if' veya 'whether' bağlacı konulmalıdır."
        },
        {
          en: "The doctor asked if I sleep yesterday.",
          pron: "dı DOKtır askt if ay sliip YEstırdey",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked') olduğu için 'sleep' fiili 'slept' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "The doctor told if I slept yesterday.",
          pron: "dı DOKtır tould if ay slept YEstırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told' değil 'asked' fiili kullanılır."
        }
      ],
      expTR: "Evet/Hayır soruları aktarılırken 'asked + if + özne + V2' kalıbı kullanılır ve 'sleep' geçmişe kayarak 'slept' olur.",
      expEN: "Report Yes/No questions with 'asked + if + subject + past verb', shifting 'sleep' back to 'slept'.",
      expUA: "Загальні питання передаються за формулою 'asked + if + підмет + минулий час', де 'sleep' змінюється на 'slept'."
    },
// ========================================================================
    // A1 SEVİYESİ SORULAR — PAKET 10 (SORULAR: 46 - 50 / HEDEF: 50 - TAMAMLANDI)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumlu Emir (Commands & Requests)",
      tr: "Annem bana eve gitmemi söyledi.",
      ua: "Моя́ ма́ма сказа́ла мені́ йти додо́му.",
      uaPron: "moYA MAma skaZAla meNİ ytı doDOmu",
      correctIndex: 4,
      options: [
        {
          en: "My mother told me go home.",
          pron: "may MADır tould mii gou houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: 'told me' yapısından sonra fiilin önüne mutlaka 'to' mastar eki ('to go') getirilmelidir."
        },
        {
          en: "My mother said me to go home.",
          pron: "may MADır sed mii tuu gou houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi zamiri ('me') almaz; emir aktarırken 'told me' kullanılır."
        },
        {
          en: "My mother told that I go home.",
          pron: "may MADır tould det ay gou houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir aktarımında 'that'li cümle yerine 'told + kişi + to + V1' mastar yapısı kullanılır."
        },
        {
          en: "My mother told me to went home.",
          pron: "may MADır tould mii tuu vent houm",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil geçmiş zaman ('went') değil yalın halde ('go') kullanılır."
        },
        {
          en: "My mother told me to go home.",
          pron: "may MADır tould mii tuu gou houm",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu emir ve yönlendirmeler aktarılırken 'told + kişi + to + V1' kalıbı kullanılır ve fiil yalın halde kalır.",
      expEN: "Report positive commands and directions with 'told + person + to + base verb'.",
      expUA: "Стверджувальні накази та вказівки передаються структурою 'told + особа + to + інфінітив'."
    },
    {
      level: "A1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Bilgi Bildirimi (know -> knew)",
      tr: "O bana evi bildiğini söyledi.",
      ua: "Вона́ сказа́ла мені́, що зна́ла цей буди́нок.",
      uaPron: "voNA skaZAla meNİ, şço ZNAla tsey buDInok",
      correctIndex: 0,
      options: [
        {
          en: "She told me she knew the house.",
          pron: "şii tould mii şii nyuu dı haus",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "She told she knew the house.",
          pron: "şii tould şii nyuu dı haus",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği ('me') mutlaka belirtilmelidir; 'told she...' kullanılamaz."
        },
        {
          en: "She said me she knew the house.",
          pron: "şii sed mii şii nyuu dı haus",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz; kişi belirtilecekse 'told me' kullanılmalıdır."
        },
        {
          en: "She told me she knows the house.",
          pron: "şii tould mii şii nouz dı haus",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('told me') olduğu için 'knows' fiili 'knew' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "She asked me she knew the house.",
          pron: "şii askt mii şii nyuu dı haus",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'asked' soru aktarırken kullanılır; düz bir bilgi cümlesini aktarırken 'told me' tercih edilir."
        }
      ],
      expTR: "Kişi belirterek düz bir cümleyi aktarırken 'told + kişi + Özne + V2' kalıbı kullanılır ve 'know' geçmişe kayarak 'knew' olur.",
      expEN: "Use 'told + person + Subject + past verb' when reporting a statement with a listener, shifting 'know' to 'knew'.",
      expUA: "Коли вказується співрозмовник у розповідному реченні, вживається 'told + особа + Підмет + минулий час' ('knew')."
    },
    {
      level: "A1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Eylem Sorma (Reported Wh- Question: What)",
      tr: "Öğretmen bana ne yaptığımı sordu.",
      ua: "Вчи́тель запита́в мене́, що я зроби́в.",
      uaPron: "VÇItel zapıTAV meNE, şço ya zroBIV",
      correctIndex: 3,
      options: [
        {
          en: "The teacher asked me what did I do.",
          pron: "dı Tİİçır askt mii vat did ay duu",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; özne + geçmiş zaman ana fiil ('I did') sırası kurulur."
        },
        {
          en: "The teacher asked me what I do.",
          pron: "dı Tİİçır askt mii vat ay duu",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için 'do' fiili 'did' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "The teacher told me what I did.",
          pron: "dı Tİİçır tould mii vat ay did",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        },
        {
          en: "The teacher asked me what I did.",
          pron: "dı Tİİçır askt mii vat ay did",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The teacher asked me if what I did.",
          pron: "dı Tİİçır askt mii if vat ay did",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'what' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        }
      ],
      expTR: "'What' ile kurulan dolaylı sorularda soru yardımcı fiili atılır ve düz cümle sırası ('what + özne + V2') kullanılır.",
      expEN: "In reported 'what' questions, drop the question auxiliary and use statement word order ('what + subject + past verb').",
      expUA: "У непрямих питаннях зі словом 'what' питальне допоміжне дієслово опускається і вживається прямий порядок слів ('what + підмет + минулий час')."
    },
    {
      level: "A1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumsuz Uyarı (Negative Command: not to)",
      tr: "Doktor bana uyumamamı söyledi.",
      ua: "Лі́кар сказа́в мені́ не спа́ти.",
      uaPron: "Lİkar skaZAV meNİ ne SPAtı",
      correctIndex: 1,
      options: [
        {
          en: "The doctor told me to not sleep.",
          pron: "dı DOKtır tould mii tuu nat sliip",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda Yanlış Olumsuzluk Sırası: Olumsuz emirlerde 'to not + V1' değil 'not to + V1' ('not to sleep') yazılır."
        },
        {
          en: "The doctor told me not to sleep.",
          pron: "dı DOKtır tould mii nat tuu sliip",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "The doctor told me don't sleep.",
          pron: "dı DOKtır tould mii dount sliip",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı anlatımda doğrudan emir kipi ('don't') kullanılmaz; yerine 'not to + V1' yapısı getirilir."
        },
        {
          en: "The doctor said me not to sleep.",
          pron: "dı DOKtır sed mii nat tuu sliip",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi zamiri ('me') almaz; 'told me' kullanılmalıdır."
        },
        {
          en: "The doctor told me not sleep.",
          pron: "dı DOKtır tould mii nat sliip",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: Olumsuz uyarıda 'not' kelimesinden sonra mutlaka 'to' edatı bulunmalıdır ('not to sleep')."
        }
      ],
      expTR: "Olumsuz emir ve uyarılar 'told + kişi + not to + V1' kalıbıyla aktarılır.",
      expEN: "Negative commands and warnings are reported using 'told + person + not to + base verb'.",
      expUA: "Заперечні накази та застереження передаються конструкцією 'told + особа + not to + початкове дієслово'."
    },
    {
      level: "A1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - İçecek Bildirimi (drink -> drank)",
      tr: "Babam kahve içtiğini söyledi.",
      ua: "Мій та́то сказа́в, що пив ка́ву.",
      uaPron: "miy TAto skaZAV, şço pıv KAvu",
      correctIndex: 2,
      options: [
        {
          en: "My father told he drank coffee.",
          pron: "may FADır tould hii drenk KOfi",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra dinleyici kişi belirtilmediği için 'said' kullanılmalıdır."
        },
        {
          en: "My father said me he drank coffee.",
          pron: "may FADır sed mii hii drenk KOfi",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "My father said he drank coffee.",
          pron: "may FADır sed hii drenk KOfi",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My father said he drinks coffee.",
          pron: "may FADır sed hii drinks KOfi",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için fiil geçmiş zamanda ('drank') kullanılmalıdır."
        },
        {
          en: "My father asked he drank coffee.",
          pron: "may FADır askt hii drenk KOfi",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru sorulmadığı için 'asked' değil 'said' kullanılır."
        }
      ],
      expTR: "Dinleyici kişi belirtilmeden düz bir cümle aktarılırken 'said (that)' kullanılır ve fiil geçmiş zamanda ('drank') yer alır.",
      expEN: "When no listener is mentioned, report a statement with 'said (that)' and a past verb ('drank').",
      expUA: "Коли співрозмовник не вказаний, вживається 'said (that)' та дієслово у минулому часі ('drank')."
    },
// ========================================================================
    // A2 SEVİYESİ SORULAR — PAKET 1 (SORULAR: 01 - 05 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Gelecek Planı ve Zaman Kaydırma (will -> would)",
      tr: "Kuzenim ertesi gün havaalanına varacağını söyledi.",
      ua: "Мій двою́рідний брат сказа́в, що прибу́де в аеропо́рт насту́пного дня.",
      uaPron: "miy dvoYUridnıy brat skaZAV, şço prıBUde v aeroPORT nasTUPnoho dnya",
      correctIndex: 2,
      options: [
        {
          en: "My cousin told he would arrive at the airport the next day.",
          pron: "may KAzın tould hii vud ıRAYV et di EERport dı nekst dey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği belirtilmelidir; dinleyici yoksa 'said' kullanılır."
        },
        {
          en: "My cousin said he will arrive at the airport tomorrow.",
          pron: "may KAzın sed hii vil ıRAYV et di EERport tıMArou",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman ve Zarf Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için 'will' yerine 'would', 'tomorrow' yerine 'the next day' kullanılmalıdır."
        },
        {
          en: "My cousin said he would arrive at the airport the next day.",
          pron: "may KAzın sed hii vud ıRAYV et di EERport dı nekst dey",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My cousin said me he would arrive at the airport the next day.",
          pron: "may KAzın sed mii hii vud ıRAYV et di EERport dı nekst dey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "My cousin said he would arrived at the airport the next day.",
          pron: "may KAzın sed hii vud ıRAYVD et di EERport dı nekst dey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'would' yardımcı fiilinden sonra ana fiil ek almaz, yalın halde ('arrive') kalır."
        }
      ],
      expTR: "Geçmiş zamanlı aktarmalarda ('said') gelecek bildiren 'will' fiili 'would'a, 'tomorrow' zaman zarfı ise 'the next day' ifadesine dönüşür.",
      expEN: "In past reported speech ('said'), 'will' shifts to 'would' and 'tomorrow' changes to 'the next day'.",
      expUA: "У непрямій мові після 'said' дієслово 'will' змінюється на 'would', а 'tomorrow' — на 'the next day'."
    },
    {
      level: "A2",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: if / whether)",
      tr: "Şoför bana tren biletim olup olmadığını sordu.",
      ua: "Воді́й запита́в мене́, чи є в ме́не квито́к на по́їзд.",
      uaPron: "voDİY zapıTAV meNE, çı ye v MEne kvıTOK na POyizd",
      correctIndex: 0,
      options: [
        {
          en: "The driver asked me if I had a train ticket.",
          pron: "dı DRAYvır askt mii if ay hed ı treyn Tİkıt",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The driver asked me did I have a train ticket.",
          pron: "dı DRAYvır askt mii did ay hev ı treyn Tİkıt",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır ve araya 'if' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "The driver asked me I had a train ticket.",
          pron: "dı DRAYvır askt mii ay hed ı treyn Tİkıt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi bulunmayan düz sorular aktarılırken araya 'if' veya 'whether' konulmalıdır."
        },
        {
          en: "The driver asked me if I have a train ticket.",
          pron: "dı DRAYvır askt mii if ay hev ı treyn Tİkıt",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için 'have' fiili 'had' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "The driver told me if I had a train ticket.",
          pron: "dı DRAYvır tould mii if ay hed ı treyn Tİkıt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        }
      ],
      expTR: "Evet/Hayır soruları aktarılırken 'asked + kişi + if / whether + özne + V2' kalıbı kullanılır ve 'have' geçmişe kayarak 'had' olur.",
      expEN: "Report Yes/No questions with 'asked + person + if / whether + subject + past verb', shifting 'have' back to 'had'.",
      expUA: "Загальні питання передаються за схемою 'asked + особа + if / whether + підмет + минулий час', де 'have' змінюється на 'had'."
    },
    {
      level: "A2",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumlu Rica (Commands & Requests)",
      tr: "Garson bizden restoranda sessiz bir masa seçmemizi rica etti.",
      ua: "Офіціа́нт попроси́в нас обра́ти ти́хий сто́лик у рестора́ні.",
      uaPron: "ofitsiANT poproSIV nas obRAtı TIhıy STOlık u restoRAni",
      correctIndex: 4,
      options: [
        {
          en: "The waiter asked us choose a quiet table at the restaurant.",
          pron: "dı VEYtır askt as çuuz ı KVAYıt TEYbıl et dı REStırant",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: 'asked us' yapısından sonra fiilin önüne mutlaka 'to' mastar eki ('to choose') getirilmelidir."
        },
        {
          en: "The waiter said us to choose a quiet table at the restaurant.",
          pron: "dı VEYtır sed as tuu çuuz ı KVAYıt TEYbıl et dı REStırant",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi nesnesi ('us') almaz; rica aktarırken 'asked us' kullanılır."
        },
        {
          en: "The waiter asked that we chose a quiet table at the restaurant.",
          pron: "dı VEYtır askt det vii çouz ı KVAYıt TEYbıl et dı REStırant",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Rica aktarılırken 'that'li cümle yerine 'asked + kişi + to + V1' mastar yapısı kullanılır."
        },
        {
          en: "The waiter asked us to chose a quiet table at the restaurant.",
          pron: "dı VEYtır askt as tuu çouz ı KVAYıt TEYbıl et dı REStırant",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil geçmiş zaman ('chose') değil yalın halde ('choose') kullanılır."
        },
        {
          en: "The waiter asked us to choose a quiet table at the restaurant.",
          pron: "dı VEYtır askt as tuu çuuz ı KVAYıt TEYbıl et dı REStırant",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu ricalar aktarılırken 'asked + kişi + to + V1' kalıbı kullanılır ve fiil yalın halde kalır.",
      expEN: "Report polite requests with 'asked + person + to + base verb', keeping the verb in its base form.",
      expUA: "Ввічливі прохання передаються структурою 'asked + особа + to + інфінітив', де дієслово залишається в початковій формі."
    },
    {
      level: "A2",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Seyahat ve İletişim Bildirimi (send -> sent)",
      tr: "Annem ve babam bana otelden bir e-posta gönderdiklerini söylediler.",
      ua: "Мої́ батьки́ сказа́ли мені́, що надісла́ли електро́нний лист із готе́лю.",
      uaPron: "moYİ batKI skaZAli meNİ, şço nadisLAli elektrONnıy lıst iz hoTElyu",
      correctIndex: 1,
      options: [
        {
          en: "My parents told they sent an email from the hotel.",
          pron: "may PErınts tould dey sent en İİmeyl fram dı houTEL",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği ('me') mutlaka belirtilmelidir."
        },
        {
          en: "My parents told me they sent an email from the hotel.",
          pron: "may PErınts tould mii dey sent en İİmeyl fram dı houTEL",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My parents said me they sent an email from the hotel.",
          pron: "may PErınts sed mii dey sent en İİmeyl fram dı houTEL",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz; kişi belirtilecekse 'told me' kullanılmalıdır."
        },
        {
          en: "My parents told me they send an email from the hotel.",
          pron: "may PErınts tould mii dey send en İİmeyl fram dı houTEL",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('told me') olduğu için 'send' fiili 'sent' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "My parents asked me they sent an email from the hotel.",
          pron: "may PErınts askt mii dey sent en İİmeyl fram dı houTEL",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'asked' soru aktarırken kullanılır; düz bir bilgi cümlesini aktarırken 'told me' tercih edilir."
        }
      ],
      expTR: "Kişi belirterek düz bir cümleyi aktarırken 'told + kişi + Özne + V2' kalıbı kullanılır ve 'send' geçmişe kayarak 'sent' olur.",
      expEN: "Use 'told + person + Subject + past verb' when reporting a statement with a listener, shifting 'send' back to 'sent'.",
      expUA: "Коли вказується співрозмовник у розповідному реченні, вживається 'told + особа + Підмет + минулий час' ('sent')."
    },
    {
      level: "A2",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Yer Sorma (Reported Wh- Question: Where)",
      tr: "Turist bana metro istasyonunun nerede olduğunu sordu.",
      ua: "Тури́ст запита́в мене́, де знахо́диться ста́нція метро́.",
      uaPron: "tuRIST zapıTAV meNE, de znaHOdıtsya STANtsiya metRO",
      correctIndex: 3,
      options: [
        {
          en: "The tourist asked me where was the subway station.",
          pron: "dı TUUrıst askt mii veer vaz dı SABvey STEYşın",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'was' yardımcı fiili özneden ('the subway station') önce bırakılmaz; düz cümle sırası kurulur."
        },
        {
          en: "The tourist asked me where is the subway station.",
          pron: "dı TUUrıst askt mii veer iz dı SABvey STEYşın",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Hem devrik soru sırası kullanılmış hem de 'is' fiili geçmişe ('was') kaydırılmamıştır."
        },
        {
          en: "The tourist told me where the subway station was.",
          pron: "dı TUUrıst tould mii veer dı SABvey STEYşın vaz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        },
        {
          en: "The tourist asked me where the subway station was.",
          pron: "dı TUUrıst askt mii veer dı SABvey STEYşın vaz",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The tourist asked me if where the subway station was.",
          pron: "dı TUUrıst askt mii if veer dı SABvey STEYşın vaz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'where' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        }
      ],
      expTR: "'Where' ile kurulan dolaylı sorularda soru kelimesinden sonra düz cümle sırası ('where + özne + was') kullanılır.",
      expEN: "In reported 'where' questions, use statement word order ('where + subject + was') after the question word.",
      expUA: "У непрямих питаннях зі словом 'where' після питального слова йде прямий порядок слів ('where + підмет + was')."
    },
// ========================================================================
    // A2 SEVİYESİ SORULAR — PAKET 2 (SORULAR: 06 - 10 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumsuz Rica (Negative Request: not to)",
      tr: "Ev arkadaşım benden tatilden önce pasaportumu unutmamamı rica etti.",
      ua: "Мій сусі́д по кімна́ті попроси́в мене́ не забу́ти мій па́спорт пе́ред відпу́сткою.",
      uaPron: "miy suSİD po kimNAti poproSIV meNE ne zaBUtı miy PASport PEred vidPUSTkoyu",
      correctIndex: 4,
      options: [
        {
          en: "My roommate asked me to not forget my passport before the vacation.",
          pron: "may RUUMmeyt askt mii tuu nat forGET may PESport biFOOR dı veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda Yanlış Olumsuzluk Sırası: Olumsuz ricalarda 'to not + V1' değil 'not to + V1' ('not to forget') yazılır."
        },
        {
          en: "My roommate asked me don't forget my passport before the vacation.",
          pron: "may RUUMmeyt askt mii dount forGET may PESport biFOOR dı veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı anlatımda doğrudan emir kipi ('don't') kullanılmaz; yerine 'not to + V1' yapısı getirilir."
        },
        {
          en: "My roommate said me not to forget my passport before the vacation.",
          pron: "may RUUMmeyt sed mii nat tuu forGET may PESport biFOOR dı veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi zamiri ('me') almaz; rica aktarırken 'asked me' kullanılır."
        },
        {
          en: "My roommate asked me not forget my passport before the vacation.",
          pron: "may RUUMmeyt askt mii nat forGET may PESport biFOOR dı veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: Olumsuz uyarıda 'not' kelimesinden sonra mutlaka 'to' edatı bulunmalıdır ('not to forget')."
        },
        {
          en: "My roommate asked me not to forget my passport before the vacation.",
          pron: "may RUUMmeyt askt mii nat tuu forGET may PESport biFOOR dı veyKEYşın",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        }
      ],
      expTR: "Olumsuz rica ve hatırlatmalar 'asked / told + kişi + not to + V1' kalıbıyla aktarılır.",
      expEN: "Negative requests and reminders are reported using 'asked / told + person + not to + base verb'.",
      expUA: "Заперечні прохання та нагадування передаються конструкцією 'asked / told + особа + not to + початкове дієслово'."
    },
    {
      level: "A2",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Alışveriş Bildirimi (buy -> bought)",
      tr: "Amcam bize alışveriş merkezinden bir ceket satın aldığını söyledi.",
      ua: "Мій дя́дько сказа́в нам, що купи́в ку́ртку в торгове́льному це́нтрі.",
      uaPron: "miy DYADko skaZAV nam, şço kuPIV KURTku v torhoVELnomu TSENtri",
      correctIndex: 1,
      options: [
        {
          en: "My uncle told he bought a jacket at the shopping mall.",
          pron: "may ANkıl tould hii boot ı CEkıt et dı ŞOping mool",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği ('us') mutlaka belirtilmelidir; 'told he...' kullanılamaz."
        },
        {
          en: "My uncle told us he bought a jacket at the shopping mall.",
          pron: "may ANkıl tould as hii boot ı CEkıt et dı ŞOping mool",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My uncle said us he bought a jacket at the shopping mall.",
          pron: "may ANkıl sed as hii boot ı CEkıt et dı ŞOping mool",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi nesnesi ('us') almaz; kişi belirtilecekse 'told us' kullanılmalıdır."
        },
        {
          en: "My uncle told us he buys a jacket at the shopping mall.",
          pron: "may ANkıl tould as hii bayz ı CEkıt et dı ŞOping mool",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('told us') olduğu için yan cümledeki fiil geçmiş zamanda ('bought') kullanılmalıdır."
        },
        {
          en: "My uncle asked us he bought a jacket at the shopping mall.",
          pron: "may ANkıl askt as hii boot ı CEkıt et dı ŞOping mool",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'asked' soru aktarırken kullanılır; düz bir bilgi cümlesini aktarırken 'told us' tercih edilir."
        }
      ],
      expTR: "Kişi belirterek düz bir cümleyi aktarırken 'told + kişi + Özne + V2' kalıbı kullanılır ve fiil geçmiş zamanda ('bought') yer alır.",
      expEN: "Use 'told + person + Subject + past verb' when reporting a statement with a listener.",
      expUA: "Коли вказується співрозмовник у розповідному реченні, вживається 'told + особа + Підмет + минулий час'."
    },
    {
      level: "A2",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Zaman Sorma (Reported Wh- Question: When)",
      tr: "Hemşire bana ilacımı ne zaman içtiğimi (aldığımı) sordu.",
      ua: "Медсестра́ запита́ла мене́, коли́ я прийня́в свої́ лі́ки.",
      uaPron: "medsestRA zapıTAla meNE, koLI ya priyNYAV svoYİ Lİkı",
      correctIndex: 3,
      options: [
        {
          en: "The nurse asked me when did I take my medicine.",
          pron: "dı nöörs askt mii ven did ay teyk may MEdısın",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; özne + geçmiş zaman fiil ('I took') sırası kurulur."
        },
        {
          en: "The nurse asked me when I take my medicine.",
          pron: "dı nöörs askt mii ven ay teyk may MEdısın",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için 'take' fiili 'took' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "The nurse told me when I took my medicine.",
          pron: "dı nöörs tould mii ven ay tuk may MEdısın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        },
        {
          en: "The nurse asked me when I took my medicine.",
          pron: "dı nöörs askt mii ven ay tuk may MEdısın",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The nurse asked me if when I took my medicine.",
          pron: "dı nöörs askt mii if ven ay tuk may MEdısın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'when' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        }
      ],
      expTR: "'When' ile kurulan dolaylı sorularda 'did' yardımcı fiili düşer ve düz cümle sırası ('when + özne + V2') kullanılır.",
      expEN: "In reported 'when' questions, drop 'did' and use statement word order ('when + subject + past verb').",
      expUA: "У непрямих питаннях зі словом 'when' допоміжне дієслово 'did' опускається і вживається прямий порядок слів."
    },
    {
      level: "A2",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: if)",
      tr: "Kasiyer markette poşet (çanta) isteyip istemediğimizi sordu.",
      ua: "Каси́р у продукто́вому магази́ні запита́в, чи хо́чемо ми паке́т.",
      uaPron: "kaSIR u produkTOvomu mahaZİni zapıTAV, çı HOçemo mı paKET",
      correctIndex: 0,
      options: [
        {
          en: "The cashier asked if we wanted a bag at the grocery store.",
          pron: "dı keŞİİR askt if vii VONtıd ı beg et dı GROUsıri stoor",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The cashier asked did we want a bag at the grocery store.",
          pron: "dı keŞİİR askt did vii vont ı beg et dı GROUsıri stoor",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır ve araya 'if' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "The cashier asked we wanted a bag at the grocery store.",
          pron: "dı keŞİİR askt vii VONtıd ı beg et dı GROUsıri stoor",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi bulunmayan düz sorular aktarılırken araya 'if' veya 'whether' konulmalıdır."
        },
        {
          en: "The cashier asked if we want a bag at the grocery store.",
          pron: "dı keŞİİR askt if vii vont ı beg et dı GROUsıri stoor",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked') olduğu için 'want' fiili 'wanted' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "The cashier told if we wanted a bag at the grocery store.",
          pron: "dı keŞİİR tould if vii VONtıd ı beg et dı GROUsıri stoor",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told' değil 'asked' fiili kullanılır."
        }
      ],
      expTR: "Evet/Hayır soruları aktarılırken 'asked + if / whether + özne + V2' kalıbı kullanılır ve 'do/did' yardımcı fiilleri düşer.",
      expEN: "Report Yes/No questions with 'asked + if / whether + subject + past verb', dropping 'do/did'.",
      expUA: "Загальні питання передаються за схемою 'asked + if / whether + підмет + минулий час', без 'do/did'."
    },
    {
      level: "A2",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Davet ve Gelecek Zaman Kaydırma (will -> would)",
      tr: "Teyzem doğum günü partisine herkesi davet edeceğini söyledi.",
      ua: "Моя́ ті́тка сказа́ла, що запро́сить усіх на свій день наро́дження.",
      uaPron: "moYA TİTka skaZAla, şço zaPROsıt uSİH na sviy den naRODjennya",
      correctIndex: 2,
      options: [
        {
          en: "My aunt told she would invite everybody to her birthday party.",
          pron: "may aant tould şii vud inVAYt EVribadi tuu hör BÖÖRTdey PARti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği belirtilmelidir; dinleyici yoksa 'said' kullanılır."
        },
        {
          en: "My aunt said she will invite everybody to her birthday party.",
          pron: "may aant sed şii vil inVAYt EVribadi tuu hör BÖÖRTdey PARti",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için 'will' yardımcı fiili 'would' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "My aunt said she would invite everybody to her birthday party.",
          pron: "may aant sed şii vud inVAYt EVribadi tuu hör BÖÖRTdey PARti",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My aunt said me she would invite everybody to her birthday party.",
          pron: "may aant sed mii şii vud inVAYt EVribadi tuu hör BÖÖRTdey PARti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "My aunt said she would invited everybody to her birthday party.",
          pron: "may aant sed şii vud inVAYtıd EVribadi tuu hör BÖÖRTdey PARti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'would' yardımcı fiilinden sonra ana fiil ek almaz, yalın halde ('invite') kalır."
        }
      ],
      expTR: "Dinleyici kişi belirtilmeden gelecek planı aktarılırken 'said + Özne + would + V1' kalıbı kullanılır.",
      expEN: "Report future intentions without a listener using 'said + Subject + would + base verb'.",
      expUA: "Майбутні плани без вказівки співрозмовника передаються структурою 'said + Підмет + would + інфінітив'."
    },
// ========================================================================
    // A2 SEVİYESİ SORULAR — PAKET 3 (SORULAR: 11 - 15 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Seyahat Hazırlığı (Commands & Requests)",
      tr: "Annem bize hafta sonu gezisi için bavullarımızı hazırlamamızı (toplamamızı) söyledi.",
      ua: "Моя́ ма́ма сказа́ла нам спакува́ти валі́зи на вихідні́.",
      uaPron: "moYA MAma skaZAV nam spakuVAtı vaLİzı na vıhidNİ",
      correctIndex: 1,
      options: [
        {
          en: "My mother told us pack our suitcases for the weekend.",
          pron: "may MADır tould as pek aur SUUTkeysız for dı VİİKend",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: 'told us' yapısından sonra fiilin önüne mutlaka 'to' mastar eki ('to pack') getirilmelidir."
        },
        {
          en: "My mother told us to pack our suitcases for the weekend.",
          pron: "may MADır tould as tuu pek aur SUUTkeysız for dı VİİKend",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "My mother said us to pack our suitcases for the weekend.",
          pron: "may MADır sed as tuu pek aur SUUTkeysız for dı VİİKend",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi nesnesi ('us') almaz; talimat aktarırken 'told us' kullanılır."
        },
        {
          en: "My mother told that we pack our suitcases for the weekend.",
          pron: "may MADır tould det vii pek aur SUUTkeysız for dı VİİKend",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve talimat aktarılırken 'that'li cümle yerine 'told + kişi + to + V1' mastar yapısı kullanılır."
        },
        {
          en: "My mother told us to packed our suitcases for the weekend.",
          pron: "may MADır tould as tuu pekt aur SUUTkeysız for dı VİİKend",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil geçmiş zaman ('packed') değil yalın halde ('pack') kullanılır."
        }
      ],
      expTR: "Bir talimatı veya emri aktarırken 'told + kişi + to + V1' kalıbı kullanılır ve fiil yalın halde kalır.",
      expEN: "Report an instruction or command using 'told + person + to + base verb', keeping the verb in its base form.",
      expUA: "Щоб передати вказівку або наказ, використовуйте структуру 'told + особа + to + інфінітив'."
    },
    {
      level: "A2",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Zaman Sorma (Reported Wh- Question: What time / When)",
      tr: "Misafir bana partinin ne zaman bittiğini sordu.",
      ua: "Гість запита́в мене́, коли́ закінчи́лася вечі́рка.",
      uaPron: "hist zapıTAV meNE, koLI zakinÇIlasya veÇİRka",
      correctIndex: 4,
      options: [
        {
          en: "The guest asked me when did the party finish.",
          pron: "dı gest askt mii ven did dı PARti Fİniş",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; özne + geçmiş zaman fiil ('the party finished') sırası kurulur."
        },
        {
          en: "The guest asked me when does the party finish.",
          pron: "dı gest askt mii ven daz dı PARti Fİniş",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı sorularda 'does' yardımcı fiili kullanılmaz ve fiil geçmişe ('finished') kaydırılır."
        },
        {
          en: "The guest told me when the party finished.",
          pron: "dı gest tould mii ven dı PARti Fİnişt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        },
        {
          en: "The guest asked me if when the party finished.",
          pron: "dı gest askt mii if ven dı PARti Fİnişt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'when' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        },
        {
          en: "The guest asked me when the party finished.",
          pron: "dı gest askt mii ven dı PARti Fİnişt",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        }
      ],
      expTR: "'When' ile kurulan dolaylı sorularda 'did / does' yardımcı fiilleri düşer ve düz cümle sırası ('when + özne + V2') kullanılır.",
      expEN: "In reported 'when' questions, drop 'did / does' and use statement word order ('when + subject + past verb').",
      expUA: "У непрямих питаннях зі словом 'when' допоміжні дієслова 'did / does' опускаються і вживається прямий порядок слів."
    },
    {
      level: "A2",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Sosyal Hayat ve Ziyaret Bildirimi (visit -> visited)",
      tr: "Komşum tatilde büyükbabasını ve büyükannesini ziyaret ettiğini söyledi.",
      ua: "Мій сусі́д сказа́в, що відві́дав своїх батькі́в на кані́кулах.",
      uaPron: "miy suSİD skaZAV, şço vidVİdav svoYİH batKİV na kaNİkulah",
      correctIndex: 2,
      options: [
        {
          en: "My neighbor told he visited his parents on vacation.",
          pron: "may NEYbır tould hii Vİzıtıd hiz PErınts on veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği belirtilmelidir; dinleyici yoksa 'said' kullanılır."
        },
        {
          en: "My neighbor said me he visited his parents on vacation.",
          pron: "may NEYbır sed mii hii Vİzıtıd hiz PErınts on veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "My neighbor said he visited his parents on vacation.",
          pron: "may NEYbır sed hii Vİzıtıd hiz PErınts on veyKEYşın",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My neighbor said he visits his parents on vacation.",
          pron: "may NEYbır sed hii Vİzıts hiz PErınts on veyKEYşın",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için fiil geçmiş zamanda ('visited') kullanılmalıdır."
        },
        {
          en: "My neighbor asked he visited his parents on vacation.",
          pron: "may NEYbır askt hii Vİzıtıd hiz PErınts on veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru sorulmadığı için 'asked' değil 'said' kullanılır."
        }
      ],
      expTR: "Dinleyici kişi belirtilmeden düz bir cümle aktarılırken 'said (that)' kullanılır ve fiil geçmiş zamanda ('visited') yer alır.",
      expEN: "When no listener is mentioned, report a statement with 'said (that)' and a past verb ('visited').",
      expUA: "Коли співрозмовник не вказаний, вживається 'said (that)' та дієслово в минулому часі ('visited')."
    },
    {
      level: "A2",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: whether / if)",
      tr: "Öğretmen bize ödevimizi bitirip bitirmediğimizi sordu.",
      ua: "Вчи́тель запита́в нас, чи закінчи́ли ми дома́шнє завда́ння.",
      uaPron: "VÇItel zapıTAV nas, çı zakinÇIlı mı doMAŞnye zavDANnya",
      correctIndex: 0,
      options: [
        {
          en: "The teacher asked us if we finished our homework.",
          pron: "dı Tİİçır askt as if vii Fİnişt aur HOUMvöörk",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The teacher asked us did we finish our homework.",
          pron: "dı Tİİçır askt as did vii Fİniş aur HOUMvöörk",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır ve araya 'if' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "The teacher asked us we finished our homework.",
          pron: "dı Tİİçır askt as vii Fİnişt aur HOUMvöörk",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi bulunmayan düz sorular aktarılırken araya 'if' veya 'whether' konulmalıdır."
        },
        {
          en: "The teacher asked us if we finish our homework.",
          pron: "dı Tİİçır askt as if vii Fİniş aur HOUMvöörk",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked us') olduğu için 'finish' fiili 'finished' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "The teacher told us if we finished our homework.",
          pron: "dı Tİİçır tould as if vii Fİnişt aur HOUMvöörk",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told us' değil 'asked us' kullanılır."
        }
      ],
      expTR: "Evet/Hayır soruları aktarılırken 'asked + kişi + if / whether + özne + V2' kalıbı kullanılır ve 'did' yardımcı fiili düşer.",
      expEN: "Report Yes/No questions with 'asked + person + if / whether + subject + past verb', dropping 'did'.",
      expUA: "Загальні питання передаються за схемою 'asked + особа + if / whether + підмет + минулий час', без 'did'."
    },
    {
      level: "A2",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumsuz Rica (Negative Request: not to)",
      tr: "Doktor ona yağmurda koşmamasını söyledi.",
      ua: "Лі́кар сказа́в йому́ не бі́гти під доще́м.",
      uaPron: "Lİkar skaZAV yoMU ne BİHtı pid doŞÇEM",
      correctIndex: 3,
      options: [
        {
          en: "The doctor told him to not run in the rain.",
          pron: "dı DOKtır tould him tuu nat ran in dı reyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda Yanlış Olumsuzluk Sırası: Olumsuz emirlerde 'to not + V1' değil 'not to + V1' ('not to run') yazılır."
        },
        {
          en: "The doctor told him don't run in the rain.",
          pron: "dı DOKtır tould him dount ran in dı reyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı anlatımda doğrudan emir kipi ('don't') kullanılmaz; yerine 'not to + V1' yapısı getirilir."
        },
        {
          en: "The doctor said him not to run in the rain.",
          pron: "dı DOKtır sed him nat tuu ran in dı reyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi zamiri ('him') almaz; 'told him' kullanılmalıdır."
        },
        {
          en: "The doctor told him not to run in the rain.",
          pron: "dı DOKtır tould him nat tuu ran in dı reyn",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "The doctor told him not run in the rain.",
          pron: "dı DOKtır tould him nat ran in dı reyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: Olumsuz uyarıda 'not' kelimesinden sonra mutlaka 'to' edatı bulunmalıdır ('not to run')."
        }
      ],
      expTR: "Olumsuz uyarı ve emirler 'told + kişi + not to + V1' kalıbıyla aktarılır.",
      expEN: "Negative warnings and commands are reported using 'told + person + not to + base verb'.",
      expUA: "Заперечні застереження та накази передаються конструкцією 'told + особа + not to + початкове дієслово'."
    },
// ========================================================================
    // A2 SEVİYESİ SORULAR — PAKET 4 (SORULAR: 16 - 20 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Olay Bildirimi (find -> found)",
      tr: "Ev arkadaşım bana dün oturma odasında bir mesaj bulduğunu söyledi.",
      ua: "Моя́ сусі́дка по кімна́ті сказа́ла мені́, що вчо́ра знайшла́ повідо́млення у віта́льні.",
      uaPron: "moYA suSİDka po kimNAti skaZAla meNİ, şço VÇOra znayŞLA poviDOMlennya u viTALni",
      correctIndex: 2,
      options: [
        {
          en: "My roommate told she found a message in the living room yesterday.",
          pron: "may RUUMmeyt tould şii faund ı MEsıc in dı Lİving ruum YEstırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği ('me') mutlaka belirtilmelidir; 'told she...' kullanılamaz."
        },
        {
          en: "My roommate said me she found a message in the living room yesterday.",
          pron: "may RUUMmeyt sed mii şii faund ı MEsıc in dı Lİving ruum YEstırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz; kişi belirtilecekse 'told me' kullanılmalıdır."
        },
        {
          en: "My roommate told me she found a message in the living room yesterday.",
          pron: "may RUUMmeyt tould mii şii faund ı MEsıc in dı Lİving ruum YEstırdey",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My roommate told me she finds a message in the living room yesterday.",
          pron: "may RUUMmeyt tould mii şii fayndz ı MEsıc in dı Lİving ruum YEstırdey",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('told me') olduğu için yan cümledeki fiil geçmiş zamanda ('found') olmalıdır."
        },
        {
          en: "My roommate asked me she found a message in the living room yesterday.",
          pron: "may RUUMmeyt askt mii şii faund ı MEsıc in dı Lİving ruum YEstırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'asked' soru aktarırken kullanılır; düz bir bilgi cümlesini aktarırken 'told me' tercih edilir."
        }
      ],
      expTR: "Kişi belirterek düz bir cümleyi aktarırken 'told + kişi + Özne + V2' kalıbı kullanılır ve 'find' geçmiş zamanda 'found' olur.",
      expEN: "Use 'told + person + Subject + past verb' when reporting a statement with a listener, shifting 'find' to 'found'.",
      expUA: "Коли вказується співрозмовник у розповідному реченні, вживається 'told + особа + Підмет + минулий час' ('found')."
    },
    {
      level: "A2",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Ulaşım ve Yöntem Sorma (Reported Wh- Question: How)",
      tr: "Şoför bize havaalanına nasıl seyahat ettiğimizi sordu.",
      ua: "Воді́й запита́в нас, як ми подорожува́ли до аеропо́рту.",
      uaPron: "voDİY zapıTAV nas, yak mı podorojuVAli do aeroPORtu",
      correctIndex: 4,
      options: [
        {
          en: "The driver asked us how did we travel to the airport.",
          pron: "dı DRAYvır askt as hau did vii TREvıl tuu di EERport",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; özne + geçmiş zaman fiil ('we traveled') sırası kurulur."
        },
        {
          en: "The driver asked us how do we travel to the airport.",
          pron: "dı DRAYvır askt as hau duu vii TREvıl tuu di EERport",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı sorularda 'do' yardımcı fiili kullanılmaz ve fiil geçmişe ('traveled') kaydırılır."
        },
        {
          en: "The driver told us how we traveled to the airport.",
          pron: "dı DRAYvır tould as hau vii TREvıld tuu di EERport",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru cümlesi aktarılırken 'told us' değil 'asked us' kullanılır."
        },
        {
          en: "The driver asked us if how we traveled to the airport.",
          pron: "dı DRAYvır askt as if hau vii TREvıld tuu di EERport",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'how' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        },
        {
          en: "The driver asked us how we traveled to the airport.",
          pron: "dı DRAYvır askt as hau vii TREvıld tuu di EERport",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        }
      ],
      expTR: "'How' ile kurulan dolaylı sorularda 'did / do' yardımcı fiilleri düşer ve düz cümle sırası ('how + özne + V2') kullanılır.",
      expEN: "In reported 'how' questions, drop 'did / do' and use statement word order ('how + subject + past verb').",
      expUA: "У непрямих питаннях зі словом 'how' допоміжні дієслова 'did / do' опускаються і вживається прямий порядок слів."
    },
    {
      level: "A2",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Dinlenme Ricası (Commands & Requests)",
      tr: "Hemşire ondan yatak odasında dinlenmesini rica etti.",
      ua: "Медсестра́ попроси́ла його́ відпочи́ти у спа́льні.",
      uaPron: "medsestRA poproSIla yoHO vidpoÇItı u SPALni",
      correctIndex: 0,
      options: [
        {
          en: "The nurse asked him to rest in the bedroom.",
          pron: "dı nöörs askt him tuu rest in dı BEDruum",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "The nurse asked him rest in the bedroom.",
          pron: "dı nöörs askt him rest in dı BEDruum",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: 'asked him' yapısından sonra fiilin önüne mutlaka 'to' mastar eki ('to rest') getirilmelidir."
        },
        {
          en: "The nurse said him to rest in the bedroom.",
          pron: "dı nöörs sed him tuu rest in dı BEDruum",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi zamiri ('him') almaz; rica aktarırken 'asked him' kullanılır."
        },
        {
          en: "The nurse asked that he rested in the bedroom.",
          pron: "dı nöörs askt det hii REStıd in dı BEDruum",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Rica aktarılırken 'that'li cümle yerine 'asked + kişi + to + V1' mastar yapısı kullanılır."
        },
        {
          en: "The nurse asked him to rested in the bedroom.",
          pron: "dı nöörs askt him tuu REStıd in dı BEDruum",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil geçmiş zaman ('rested') değil yalın halde ('rest') kullanılır."
        }
      ],
      expTR: "Olumlu ricalar aktarılırken 'asked + kişi + to + V1' kalıbı kullanılır ve fiil yalın halde kalır.",
      expEN: "Report polite requests with 'asked + person + to + base verb', keeping the verb in its base form.",
      expUA: "Ввічливі прохання передаються структурою 'asked + особа + to + інфінітив', де дієслово залишається в початковій формі."
    },
    {
      level: "A2",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: whether)",
      tr: "Teyzem doğum gününü hatırlayıp hatırlamadığımızı sordu.",
      ua: "Моя́ ті́тка запита́ла, чи пам'ята́ємо ми її́ день наро́дження.",
      uaPron: "moYA TİTka zapıTAla, çı pamyaTAyemo mı yiYİ den naRODjennya",
      correctIndex: 3,
      options: [
        {
          en: "My aunt asked did we remember her birthday.",
          pron: "may aant askt did vii riMEMbır hör BÖÖRTdey",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: 'did' yardımcı fiili atılır, araya 'whether' veya 'if' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "My aunt asked we remembered her birthday.",
          pron: "may aant askt vii riMEMbırd hör BÖÖRTdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi bulunmayan düz sorular aktarılırken araya 'whether' veya 'if' konulmalıdır."
        },
        {
          en: "My aunt asked whether we remember her birthday.",
          pron: "may aant askt VEdır vii riMEMbır hör BÖÖRTdey",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked') olduğu için 'remember' fiili 'remembered' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "My aunt asked whether we remembered her birthday.",
          pron: "may aant askt VEdır vii riMEMbırd hör BÖÖRTdey",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "My aunt told whether we remembered her birthday.",
          pron: "may aant tould VEdır vii riMEMbırd hör BÖÖRTdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told' değil 'asked' fiili kullanılır."
        }
      ],
      expTR: "Evet/Hayır soruları aktarılırken 'if' yerine aynı anlamdaki 'whether' bağlacı da kullanılabilir: 'asked + whether + özne + V2'.",
      expEN: "Report Yes/No questions using 'whether' (or 'if') followed by statement word order: 'asked + whether + subject + past verb'.",
      expUA: "Загальні питання також передаються за допомогою 'whether' (або 'if'): 'asked + whether + підмет + минулий час'."
    },
    {
      level: "A2",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Konaklama Planı ve Zaman Kaydırma (will -> would)",
      tr: "Herkes tatil için otelde kalacağını söyledi.",
      ua: "Усі́ сказа́ли, що залиша́ться в готе́лі на свя́то.",
      uaPron: "uSİ skaZAli, şço zalıŞATsya v hoTEli na SVYAto",
      correctIndex: 1,
      options: [
        {
          en: "Everybody told they would stay at the hotel for the holiday.",
          pron: "EVribadi tould dey vud stey et dı houTEL for dı HOlıdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği belirtilmelidir; dinleyici yoksa 'said' kullanılır."
        },
        {
          en: "Everybody said they would stay at the hotel for the holiday.",
          pron: "EVribadi sed dey vud stey et dı houTEL for dı HOlıdey",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "Everybody said they will stay at the hotel for the holiday.",
          pron: "EVribadi sed dey vil stey et dı houTEL for dı HOlıdey",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için 'will' yardımcı fiili 'would' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "Everybody said me they would stay at the hotel for the holiday.",
          pron: "EVribadi sed mii dey vud stey et dı houTEL for dı HOlıdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "Everybody said they would stayed at the hotel for the holiday.",
          pron: "EVribadi sed dey vud steyd et dı houTEL for dı HOlıdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'would' yardımcı fiilinden sonra ana fiil ek almaz, yalın halde ('stay') kalır."
        }
      ],
      expTR: "Dinleyici kişi belirtilmeden gelecek planı aktarılırken 'said + Özne + would + V1' kalıbı kullanılır.",
      expEN: "Report future plans without a listener using 'said + Subject + would + base verb'.",
      expUA: "Майбутні плани без вказівки співрозмовника передаються структурою 'said + Підмет + would + інфінітив'."
    },
// ========================================================================
    // A2 SEVİYESİ SORULAR — PAKET 5 (SORULAR: 21 - 25 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumsuz Rica (Negative Request: not to)",
      tr: "Amcam bizden oyunlara para harcamamamızı rica etti.",
      ua: "Мій дя́дько попроси́в нас не витрача́ти гро́ші на і́гри.",
      uaPron: "miy DYADko poproSIV nas ne vıtraÇAtı HROşi na İHrı",
      correctIndex: 0,
      options: [
        {
          en: "My uncle asked us not to spend money on games.",
          pron: "may ANkıl askt as nat tuu spend MAni on geymz",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "My uncle asked us to not spend money on games.",
          pron: "may ANkıl askt as tuu nat spend MAni on geymz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda Yanlış Olumsuzluk Sırası: Olumsuz ricalarda 'to not + V1' değil 'not to + V1' ('not to spend') yazılır."
        },
        {
          en: "My uncle asked us don't spend money on games.",
          pron: "may ANkıl askt as dount spend MAni on geymz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı anlatımda doğrudan emir kipi ('don't') kullanılmaz; yerine 'not to + V1' yapısı getirilir."
        },
        {
          en: "My uncle said us not to spend money on games.",
          pron: "may ANkıl sed as nat tuu spend MAni on geymz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi nesnesi ('us') almaz; rica aktarırken 'asked us' kullanılır."
        },
        {
          en: "My uncle asked us not spend money on games.",
          pron: "may ANkıl askt as nat spend MAni on geymz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: Olumsuz uyarıda 'not' kelimesinden sonra mutlaka 'to' edatı bulunmalıdır ('not to spend')."
        }
      ],
      expTR: "Olumsuz rica ve öneriler 'asked + kişi + not to + V1' kalıbıyla aktarılır.",
      expEN: "Negative requests and advice are reported using 'asked + person + not to + base verb'.",
      expUA: "Заперечні прохання та поради передаються конструкцією 'asked + особа + not to + початкове дієслово'."
    },
    {
      level: "A2",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Olanak ve Zaman Kaydırma (can -> could)",
      tr: "Garson bize bahçede akşam yemeği sipariş edebileceğimizi söyledi.",
      ua: "Офіціа́нт сказа́в нам, що ми мо́жемо замо́вити вече́рю в саду́.",
      uaPron: "ofitsiANT skaZAV nam, şço mı MOjemo zaMOvıtı veÇEryu v saDU",
      correctIndex: 3,
      options: [
        {
          en: "The waiter told we could order dinner in the garden.",
          pron: "dı VEYtır tould vii kud ORdır Dİnır in dı GARdın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği ('us') mutlaka belirtilmelidir; 'told we...' kullanılamaz."
        },
        {
          en: "The waiter said us we could order dinner in the garden.",
          pron: "dı VEYtır sed as vii kud ORdır Dİnır in dı GARdın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi nesnesi ('us') almaz; kişi belirtilecekse 'told us' kullanılmalıdır."
        },
        {
          en: "The waiter told us we can order dinner in the garden.",
          pron: "dı VEYtır tould as vii ken ORdır Dİnır in dı GARdın",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('told us') olduğu için 'can' yardımcı fiili 'could' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "The waiter told us we could order dinner in the garden.",
          pron: "dı VEYtır tould as vii kud ORdır Dİnır in dı GARdın",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "The waiter told us we could ordered dinner in the garden.",
          pron: "dı VEYtır tould as vii kud ORdırd Dİnır in dı GARdın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'could' yardımcı fiilinden sonra ana fiil ek almaz, yalın halde ('order') kalır."
        }
      ],
      expTR: "Kişi belirterek olasılık/imkan aktarılırken 'told + kişi + Özne + could + V1' kalıbı kullanılır.",
      expEN: "Report possibility with a listener using 'told + person + Subject + could + base verb'.",
      expUA: "Можливість із вказівкою співрозмовника передається структурою 'told + особа + Підмет + could + інфінітив'."
    },
    {
      level: "A2",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Neden Sorma (Reported Wh- Question: Why)",
      tr: "Kuzenim bana sinemadan neden ayrıldığımı sordu.",
      ua: "Мій двою́рідний брат запита́в мене́, чому́ я пішо́в із кінотеа́тру.",
      uaPron: "miy dvoYUridnıy brat zapıTAV meNE, çoMU ya piŞOV iz kinoteATru",
      correctIndex: 1,
      options: [
        {
          en: "My cousin asked me why did I leave the movie theater.",
          pron: "may KAzın askt mii vay did ay liiv dı MUUvi Tİİıtır",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; özne + geçmiş zaman fiil ('I left') sırası kurulur."
        },
        {
          en: "My cousin asked me why I left the movie theater.",
          pron: "may KAzın askt mii vay ay left dı MUUvi Tİİıtır",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "My cousin asked me why I leave the movie theater.",
          pron: "may KAzın askt mii vay ay liiv dı MUUvi Tİİıtır",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için 'leave' fiili 'left' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "My cousin told me why I left the movie theater.",
          pron: "may KAzın tould mii vay ay left dı MUUvi Tİİıtır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        },
        {
          en: "My cousin asked me if why I left the movie theater.",
          pron: "may KAzın askt mii if vay ay left dı MUUvi Tİİıtır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'why' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        }
      ],
      expTR: "'Why' ile kurulan dolaylı sorularda 'did' yardımcı fiili düşer ve düz cümle sırası ('why + özne + V2') kullanılır.",
      expEN: "In reported 'why' questions, drop 'did' and use statement word order ('why + subject + past verb').",
      expUA: "У непрямих питаннях зі словом 'why' допоміжне дієслово 'did' опускається і вживається прямий порядок слів."
    },
    {
      level: "A2",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: if)",
      tr: "Birisi dün mektubu alıp almadığımızı sordu.",
      ua: "Хтось запита́в, чи отри́мали ми листа́ вчо́ра.",
      uaPron: "htos zapıTAV, çı otRImalı mı lısTA VÇOra",
      correctIndex: 4,
      options: [
        {
          en: "Someone asked did we receive the letter yesterday.",
          pron: "SAMvan askt did vii riSİİV dı LEtır YEstırdey",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: 'did' yardımcı fiili atılır, araya 'if' veya 'whether' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "Someone asked we received the letter yesterday.",
          pron: "SAMvan askt vii riSİİVD dı LEtır YEstırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi bulunmayan düz sorular aktarılırken araya 'if' veya 'whether' konulmalıdır."
        },
        {
          en: "Someone asked if we receive the letter yesterday.",
          pron: "SAMvan askt if vii riSİİV dı LEtır YEstırdey",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked') olduğu için 'receive' fiili 'received' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "Someone told if we received the letter yesterday.",
          pron: "SAMvan tould if vii riSİİVD dı LEtır YEstırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told' değil 'asked' fiili kullanılır."
        },
        {
          en: "Someone asked if we received the letter yesterday.",
          pron: "SAMvan askt if vii riSİİVD dı LEtır YEstırdey",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        }
      ],
      expTR: "Evet/Hayır soruları aktarılırken 'asked + if / whether + özne + V2' kalıbı kullanılır ve 'did' yardımcı fiili düşer.",
      expEN: "Report Yes/No questions with 'asked + if / whether + subject + past verb', dropping 'did'.",
      expUA: "Загальні питання передаються за схемою 'asked + if / whether + підмет + минулий час', без 'did'."
    },
    {
      level: "A2",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Hava Durumu ve Giyim Bildirimi (wear -> wore)",
      tr: "Komşum karda ceket giydiğini söyledi.",
      ua: "Моя́ сусі́дка сказа́ла, що одягла́ ку́ртку в сніг.",
      uaPron: "moYA suSİDka skaZAla, şço odyahLA KURTku v snih",
      correctIndex: 2,
      options: [
        {
          en: "My neighbor told she wore a jacket in the snow.",
          pron: "may NEYbır tould şii voor ı CEkıt in dı snou",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği belirtilmelidir; dinleyici yoksa 'said' kullanılır."
        },
        {
          en: "My neighbor said me she wore a jacket in the snow.",
          pron: "may NEYbır sed mii şii voor ı CEkıt in dı snou",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "My neighbor said she wore a jacket in the snow.",
          pron: "may NEYbır sed şii voor ı CEkıt in dı snou",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My neighbor said she wears a jacket in the snow.",
          pron: "may NEYbır sed şii veerz ı CEkıt in dı snou",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için 'wears' fiili 'wore' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "My neighbor asked she wore a jacket in the snow.",
          pron: "may NEYbır askt şii voor ı CEkıt in dı snou",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru sorulmadığı için 'asked' değil 'said' kullanılır."
        }
      ],
      expTR: "Dinleyici kişi belirtilmeden düz bir cümle aktarılırken 'said (that)' kullanılır ve 'wear' geçmiş zamanda 'wore' olur.",
      expEN: "When no listener is mentioned, report a statement with 'said (that)' and shift 'wear' to 'wore'.",
      expUA: "Коли співрозмовник не вказаний, вживається 'said (that)', а 'wear' змінюється на минулий час 'wore'."
    },
// ========================================================================
    // A2 SEVİYESİ SORULAR — PAKET 6 (SORULAR: 26 - 30 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Sosyal Ziyaret Ricası (Commands & Requests)",
      tr: "Teyzem bizden daireye bir hediye getirmemizi rica etti.",
      ua: "Моя́ ті́тка попроси́ла нас принести́ подару́нок у кварти́ру.",
      uaPron: "moYA TİTka poproSIla nas prınesTI podaRUnok u kvarTIru",
      correctIndex: 3,
      options: [
        {
          en: "My aunt asked us bring a gift to the apartment.",
          pron: "may aant askt as bring ı gift tuu di ıPARTmınt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: 'asked us' yapısından sonra fiilin önüne mutlaka 'to' mastar eki ('to bring') getirilmelidir."
        },
        {
          en: "My aunt said us to bring a gift to the apartment.",
          pron: "may aant sed as tuu bring ı gift tuu di ıPARTmınt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi nesnesi ('us') almaz; rica aktarırken 'asked us' kullanılır."
        },
        {
          en: "My aunt asked that we brought a gift to the apartment.",
          pron: "may aant askt det vii broot ı gift tuu di ıPARTmınt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Rica aktarılırken 'that'li cümle yerine 'asked + kişi + to + V1' mastar yapısı kullanılır."
        },
        {
          en: "My aunt asked us to bring a gift to the apartment.",
          pron: "may aant askt as tuu bring ı gift tuu di ıPARTmınt",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "My aunt asked us to brought a gift to the apartment.",
          pron: "may aant askt as tuu broot ı gift tuu di ıPARTmınt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil geçmiş zaman ('brought') değil yalın halde ('bring') kullanılır."
        }
      ],
      expTR: "Olumlu ricalar aktarılırken 'asked + kişi + to + V1' kalıbı kullanılır ve fiil yalın halde kalır.",
      expEN: "Report polite requests with 'asked + person + to + base verb', keeping the verb in its base form.",
      expUA: "Ввічливі прохання передаються структурою 'asked + особа + to + інфінітив', де дієслово залишається в початковій формі."
    },
    {
      level: "A2",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Yer ve Kaynak Sorma (Reported Wh- Question: Where)",
      tr: "Kasiyer bana ayakkabılarımı nereden aldığımı sordu.",
      ua: "Каси́р запита́в мене́, де я взяв своє́ взуття́.",
      uaPron: "kaSIR zapıTAV meNE, de ya vzyav svoYE vzutTYA",
      correctIndex: 1,
      options: [
        {
          en: "The cashier asked me where did I get my shoes.",
          pron: "dı keŞİİR askt mii veer did ay get may şuuz",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; özne + geçmiş zaman fiil ('I got') sırası kurulur."
        },
        {
          en: "The cashier asked me where I got my shoes.",
          pron: "dı keŞİİR askt mii veer ay gat may şuuz",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The cashier asked me where I get my shoes.",
          pron: "dı keŞİİR askt mii veer ay get may şuuz",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için 'get' fiili 'got' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "The cashier told me where I got my shoes.",
          pron: "dı keŞİİR tould mii veer ay gat may şuuz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        },
        {
          en: "The cashier asked me if where I got my shoes.",
          pron: "dı keŞİİR askt mii if veer ay gat may şuuz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'where' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        }
      ],
      expTR: "'Where' ile kurulan dolaylı sorularda 'did' yardımcı fiili düşer ve düz cümle sırası ('where + özne + V2') kullanılır.",
      expEN: "In reported 'where' questions, drop 'did' and use statement word order ('where + subject + past verb').",
      expUA: "У непрямих питаннях зі словом 'where' допоміжне дієслово 'did' опускається і вживається прямий порядок слів."
    },
    {
      level: "A2",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Olumsuz Özne ve Beğeni Bildirimi (like -> liked)",
      tr: "Hiç kimse restorandaki müziği beğendiğini söylemedi.",
      ua: "Ніхто́ не сказа́в, що йому́ сподо́балася му́зика в рестора́ні.",
      uaPron: "nihTO ne skaZAV, şço yoMU spoDObalasya MUzıka v restoRAni",
      correctIndex: 4,
      options: [
        {
          en: "Nobody told they liked the music at the restaurant.",
          pron: "NOUbadi tould dey laykt dı MYUUzik et dı REStırant",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği belirtilmelidir; dinleyici yoksa 'said' kullanılır."
        },
        {
          en: "Nobody said me they liked the music at the restaurant.",
          pron: "NOUbadi sed mii dey laykt dı MYUUzik et dı REStırant",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "Nobody said they like the music at the restaurant.",
          pron: "NOUbadi sed dey layk dı MYUUzik et dı REStırant",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için 'like' fiili 'liked' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "Nobody asked they liked the music at the restaurant.",
          pron: "NOUbadi askt dey laykt dı MYUUzik et dı REStırant",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru sorulmadığı için 'asked' değil 'said' kullanılır."
        },
        {
          en: "Nobody said they liked the music at the restaurant.",
          pron: "NOUbadi sed dey laykt dı MYUUzik et dı REStırant",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        }
      ],
      expTR: "Dinleyici kişi belirtilmeden düz bir cümle aktarılırken 'said (that)' kullanılır ve fiil geçmişe ('liked') kayar.",
      expEN: "When no listener is mentioned, report a statement with 'said (that)' and shift the verb to the past ('liked').",
      expUA: "Коли співрозмовник не вказаний, вживається 'said (that)', а дієслово переходить у минулий час ('liked')."
    },
    {
      level: "A2",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Sağlık Uyarısı (Negative Command: not to)",
      tr: "Hemşire ona bugün ofise gitmemesini söyledi.",
      ua: "Медсестра́ сказа́ла йому́ не йти в о́фіс сього́дні.",
      uaPron: "medsestRA skaZAla yoMU ne ytı v Ofis syoHODni",
      correctIndex: 0,
      options: [
        {
          en: "The nurse told him not to go to the office today.",
          pron: "dı nöörs tould him nat tuu gou tuu di Ofıs tıDEY",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "The nurse told him to not go to the office today.",
          pron: "dı nöörs tould him tuu nat gou tuu di Ofıs tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda Yanlış Olumsuzluk Sırası: Olumsuz emirlerde 'to not + V1' değil 'not to + V1' ('not to go') yazılır."
        },
        {
          en: "The nurse told him don't go to the office today.",
          pron: "dı nöörs tould him dount gou tuu di Ofıs tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı anlatımda doğrudan emir kipi ('don't') kullanılmaz; yerine 'not to + V1' yapısı getirilir."
        },
        {
          en: "The nurse said him not to go to the office today.",
          pron: "dı nöörs sed him nat tuu gou tuu di Ofıs tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi zamiri ('him') almaz; 'told him' kullanılmalıdır."
        },
        {
          en: "The nurse told him not go to the office today.",
          pron: "dı nöörs tould him nat gou tuu di Ofıs tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: Olumsuz uyarıda 'not' kelimesinden sonra mutlaka 'to' edatı bulunmalıdır ('not to go')."
        }
      ],
      expTR: "Olumsuz uyarı ve tavsiyeler 'told + kişi + not to + V1' kalıbıyla aktarılır.",
      expEN: "Negative warnings and advice are reported using 'told + person + not to + base verb'.",
      expUA: "Заперечні застереження та поради передаються конструкцією 'told + особа + not to + початкове дієслово'."
    },
    {
      level: "A2",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: whether)",
      tr: "Ev arkadaşım dün oyunu deneyip denemediğimizi sordu.",
      ua: "Мій сусі́д по кімна́ті запита́в, чи спро́бували ми гру вчо́ра.",
      uaPron: "miy suSİD po kimNAti zapıTAV, çı SPRObuvalı mı hru VÇOra",
      correctIndex: 2,
      options: [
        {
          en: "My roommate asked did we try the game yesterday.",
          pron: "may RUUMmeyt askt did vii tray dı geym YEstırdey",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: 'did' yardımcı fiili atılır, araya 'whether' veya 'if' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "My roommate asked we tried the game yesterday.",
          pron: "may RUUMmeyt askt vii trayd dı geym YEstırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi bulunmayan düz sorular aktarılırken araya 'whether' veya 'if' konulmalıdır."
        },
        {
          en: "My roommate asked whether we tried the game yesterday.",
          pron: "may RUUMmeyt askt VEdır vii trayd dı geym YEstırdey",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "My roommate asked whether we try the game yesterday.",
          pron: "may RUUMmeyt askt VEdır vii tray dı geym YEstırdey",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked') olduğu için 'try' fiili 'tried' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "My roommate told whether we tried the game yesterday.",
          pron: "may RUUMmeyt tould VEdır vii trayd dı geym YEstırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told' değil 'asked' fiili kullanılır."
        }
      ],
      expTR: "Evet/Hayır soruları aktarılırken 'asked + whether / if + özne + V2' kalıbı kullanılır ve 'did' yardımcı fiili düşer.",
      expEN: "Report Yes/No questions with 'asked + whether / if + subject + past verb', dropping 'did'.",
      expUA: "Загальні питання передаються за схемою 'asked + whether / if + підмет + минулий час', без 'did'."
    },
// ========================================================================
    // A2 SEVİYESİ SORULAR — PAKET 7 (SORULAR: 31 - 35 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Sosyal Buluşma Bildirimi (meet -> met)",
      tr: "Turist bize kafede kuzenimle tanıştığını söyledi.",
      ua: "Тури́ст сказа́в нам, що зустрів мого́ двою́рідного бра́та в кафе́.",
      uaPron: "tuRIST skaZAV nam, şço zustRİV moHO dvoYUridnoho BRAta v kaFE",
      correctIndex: 1,
      options: [
        {
          en: "The tourist told he met my cousin at the cafe.",
          pron: "dı TUUrıst tould hii met may KAzın et dı kaFEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği ('us') mutlaka belirtilmelidir; 'told he...' kullanılamaz."
        },
        {
          en: "The tourist told us he met my cousin at the cafe.",
          pron: "dı TUUrıst tould as hii met may KAzın et dı kaFEY",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "The tourist said us he met my cousin at the cafe.",
          pron: "dı TUUrıst sed as hii met may KAzın et dı kaFEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi nesnesi ('us') almaz; kişi belirtilecekse 'told us' kullanılmalıdır."
        },
        {
          en: "The tourist told us he meets my cousin at the cafe.",
          pron: "dı TUUrıst tould as hii miits may KAzın et dı kaFEY",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('told us') olduğu için yan cümledeki fiil geçmiş zamanda ('met') olmalıdır."
        },
        {
          en: "The tourist asked us he met my cousin at the cafe.",
          pron: "dı TUUrıst askt as hii met may KAzın et dı kaFEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'asked' soru aktarırken kullanılır; düz bir bilgi cümlesini aktarırken 'told us' tercih edilir."
        }
      ],
      expTR: "Kişi belirterek düz bir cümleyi aktarırken 'told + kişi + Özne + V2' kalıbı kullanılır ve 'meet' geçmiş zamanda 'met' olur.",
      expEN: "Use 'told + person + Subject + past verb' when reporting a statement with a listener, shifting 'meet' to 'met'.",
      expUA: "Коли вказується співрозмовник у розповідному реченні, вживається 'told + особа + Підмет + минулий час' ('met')."
    },
    {
      level: "A2",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Tercih ve Seçim Sorma (Reported Wh- Question: What)",
      tr: "Annem ve babam bana süpermarkette ne seçtiğimi sordular.",
      ua: "Мої́ батьки́ запита́ли мене́, що я обра́в у суперма́ркеті.",
      uaPron: "moYİ batKI zapıTAli meNE, şço ya obRAV u superMARketi",
      correctIndex: 4,
      options: [
        {
          en: "My parents asked me what did I choose at the supermarket.",
          pron: "may PErınts askt mii vat did ay çuuz et dı SUUpırmarkıt",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; özne + geçmiş zaman fiil ('I chose') sırası kurulur."
        },
        {
          en: "My parents asked me what I choose at the supermarket.",
          pron: "may PErınts askt mii vat ay çuuz et dı SUUpırmarkıt",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için 'choose' fiili 'chose' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "My parents told me what I chose at the supermarket.",
          pron: "may PErınts tould mii vat ay çouz et dı SUUpırmarkıt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        },
        {
          en: "My parents asked me if what I chose at the supermarket.",
          pron: "may PErınts askt mii if vat ay çouz et dı SUUpırmarkıt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'what' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        },
        {
          en: "My parents asked me what I chose at the supermarket.",
          pron: "may PErınts askt mii vat ay çouz et dı SUUpırmarkıt",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        }
      ],
      expTR: "'What' ile kurulan dolaylı sorularda 'did' yardımcı fiili düşer ve düz cümle sırası ('what + özne + V2') kullanılır.",
      expEN: "In reported 'what' questions, drop 'did' and use statement word order ('what + subject + past verb').",
      expUA: "У непрямих питаннях зі словом 'what' допоміжне дієслово 'did' опускається і вживається прямий порядок слів."
    },
    {
      level: "A2",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumsuz Uyarı (Negative Command: not to)",
      tr: "Şoför bize yağmurda araba sürmememizi söyledi.",
      ua: "Воді́й сказа́в нам не води́ти маши́ну під доще́м.",
      uaPron: "voDİY skaZAV nam ne voDItı maŞInu pid doŞÇEM",
      correctIndex: 2,
      options: [
        {
          en: "The driver told us to not drive in the rain.",
          pron: "dı DRAYvır tould as tuu nat drayv in dı reyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda Yanlış Olumsuzluk Sırası: Olumsuz emirlerde 'to not + V1' değil 'not to + V1' ('not to drive') yazılır."
        },
        {
          en: "The driver told us don't drive in the rain.",
          pron: "dı DRAYvır tould as dount drayv in dı reyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı anlatımda doğrudan emir kipi ('don't') kullanılmaz; yerine 'not to + V1' yapısı getirilir."
        },
        {
          en: "The driver told us not to drive in the rain.",
          pron: "dı DRAYvır tould as nat tuu drayv in dı reyn",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "The driver said us not to drive in the rain.",
          pron: "dı DRAYvır sed as nat tuu drayv in dı reyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi nesnesi ('us') almaz; 'told us' kullanılmalıdır."
        },
        {
          en: "The driver told us not drive in the rain.",
          pron: "dı DRAYvır tould as nat drayv in dı reyn",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: Olumsuz uyarıda 'not' kelimesinden sonra mutlaka 'to' edatı bulunmalıdır ('not to drive')."
        }
      ],
      expTR: "Olumsuz uyarı ve emirler 'told + kişi + not to + V1' kalıbıyla aktarılır.",
      expEN: "Negative warnings and commands are reported using 'told + person + not to + base verb'.",
      expUA: "Заперечні застереження та накази передаються конструкцією 'told + особа + not to + початкове дієслово'."
    },
    {
      level: "A2",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: if)",
      tr: "Kuzenim bana sınav için ders çalışıp çalışmadığımı sordu.",
      ua: "Мій двою́рідний брат запита́в мене́, чи готува́вся я до і́спиту.",
      uaPron: "miy dvoYUridnıy brat zapıTAV meNE, çı hotuVAVsya ya do İSpıtu",
      correctIndex: 0,
      options: [
        {
          en: "My cousin asked me if I studied for the exam.",
          pron: "may KAzın askt mii if ay STAdiid for di igZEM",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "My cousin asked me did I study for the exam.",
          pron: "may KAzın askt mii did ay STAdi for di igZEM",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır ve araya 'if' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "My cousin asked me I studied for the exam.",
          pron: "may KAzın askt mii ay STAdiid for di igZEM",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi bulunmayan düz sorular aktarılırken araya 'if' veya 'whether' konulmalıdır."
        },
        {
          en: "My cousin asked me if I study for the exam.",
          pron: "may KAzın askt mii if ay STAdi for di igZEM",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için 'study' fiili 'studied' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "My cousin told me if I studied for the exam.",
          pron: "may KAzın tould mii if ay STAdiid for di igZEM",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        }
      ],
      expTR: "Evet/Hayır soruları aktarılırken 'asked + kişi + if + özne + V2' kalıbı kullanılır ve 'did' yardımcı fiili düşer.",
      expEN: "Report Yes/No questions with 'asked + person + if + subject + past verb', dropping 'did'.",
      expUA: "Загальні питання передаються за схемою 'asked + особа + if + підмет + минулий час', без 'did'."
    },
    {
      level: "A2",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Yetenek ve Zaman Kaydırma (can -> could)",
      tr: "Garson mutfakta kahvaltı hazırlayabileceğini söyledi.",
      ua: "Офіціа́нт сказа́в, що мо́же приготува́ти сніда́нок на ку́хні.",
      uaPron: "ofitsiANT skaZAV, şço MOje prıhotuVAtı sniDAnok na KUHni",
      correctIndex: 3,
      options: [
        {
          en: "The waiter told he could prepare breakfast in the kitchen.",
          pron: "dı VEYtır tould hii kud priPEER BREKfıst in dı Kİçın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği belirtilmelidir; dinleyici yoksa 'said' kullanılır."
        },
        {
          en: "The waiter said me he could prepare breakfast in the kitchen.",
          pron: "dı VEYtır sed mii hii kud priPEER BREKfıst in dı Kİçın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "The waiter said he can prepare breakfast in the kitchen.",
          pron: "dı VEYtır sed hii ken priPEER BREKfıst in dı Kİçın",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için 'can' yardımcı fiili 'could' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "The waiter said he could prepare breakfast in the kitchen.",
          pron: "dı VEYtır sed hii kud priPEER BREKfıst in dı Kİçın",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "The waiter said he could prepared breakfast in the kitchen.",
          pron: "dı VEYtır sed hii kud priPEERD BREKfıst in dı Kİçın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'could' yardımcı fiilinden sonra ana fiil ek almaz, yalın halde ('prepare') kalır."
        }
      ],
      expTR: "Dinleyici kişi belirtilmeden yetenek veya imkan aktarılırken 'said + Özne + could + V1' kalıbı kullanılır.",
      expEN: "Report ability or possibility without a listener using 'said + Subject + could + base verb'.",
      expUA: "Можливість без вказівки співрозмовника передається структурою 'said + Підмет + could + інфінітив'."
    },
// ========================================================================
    // A2 SEVİYESİ SORULAR — PAKET 8 (SORULAR: 36 - 40 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Yolculuk Ricası (Commands & Requests)",
      tr: "Misafir şoförden tren istasyonunda durmasını rica etti.",
      ua: "Гість попроси́в воді́я зупини́тися на залізни́чному вокза́лі.",
      uaPron: "hist poproSIV voDİya zupıNItısya na zalizNIÇnomu vokZAli",
      correctIndex: 4,
      options: [
        {
          en: "The guest asked the driver stop at the train station.",
          pron: "dı gest askt dı DRAYvır stap et dı treyn STEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: 'asked + kişi' yapısından sonra fiilin önüne mutlaka 'to' mastar eki ('to stop') getirilmelidir."
        },
        {
          en: "The guest said the driver to stop at the train station.",
          pron: "dı gest sed dı DRAYvır tuu stap et dı treyn STEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi nesnesi ('the driver') almaz; rica aktarırken 'asked the driver' kullanılır."
        },
        {
          en: "The guest asked that the driver stopped at the train station.",
          pron: "dı gest askt det dı DRAYvır stapt et dı treyn STEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Rica aktarılırken 'that'li cümle yerine 'asked + kişi + to + V1' mastar yapısı kullanılır."
        },
        {
          en: "The guest asked the driver to stopped at the train station.",
          pron: "dı gest askt dı DRAYvır tuu stapt et dı treyn STEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil geçmiş zaman ('stopped') değil yalın halde ('stop') kullanılır."
        },
        {
          en: "The guest asked the driver to stop at the train station.",
          pron: "dı gest askt dı DRAYvır tuu stap et dı treyn STEYşın",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu ricalar aktarılırken 'asked + kişi + to + V1' kalıbı kullanılır ve fiil yalın halde kalır.",
      expEN: "Report polite requests with 'asked + person + to + base verb', keeping the verb in its base form.",
      expUA: "Ввічливі прохання передаються структурою 'asked + особа + to + інфінітив', де дієслово залишається в початковій формі."
    },
    {
      level: "A2",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Seyahat Aksiliği Bildirimi (lose -> lost)",
      tr: "Kuzenim bana havaalanında pasaportunu kaybettiğini söyledi.",
      ua: "Мій двою́рідний брат сказа́в мені́, що загуби́в свій па́спорт в аеропорту́.",
      uaPron: "miy dvoYUridnıy brat skaZAV meNİ, şço zahuBIV sviy PASport v aeroporTU",
      correctIndex: 2,
      options: [
        {
          en: "My cousin told he lost his passport at the airport.",
          pron: "may KAzın tould hii lost hiz PESport et di EERport",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği ('me') mutlaka belirtilmelidir; 'told he...' kullanılamaz."
        },
        {
          en: "My cousin said me he lost his passport at the airport.",
          pron: "may KAzın sed mii hii lost hiz PESport et di EERport",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz; kişi belirtilecekse 'told me' kullanılmalıdır."
        },
        {
          en: "My cousin told me he lost his passport at the airport.",
          pron: "may KAzın tould mii hii lost hiz PESport et di EERport",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My cousin told me he loses his passport at the airport.",
          pron: "may KAzın tould mii hii LUUzız hiz PESport et di EERport",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('told me') olduğu için yan cümledeki fiil geçmiş zamanda ('lost') olmalıdır."
        },
        {
          en: "My cousin asked me he lost his passport at the airport.",
          pron: "may KAzın askt mii hii lost hiz PESport et di EERport",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'asked' soru aktarırken kullanılır; düz bir bilgi cümlesini aktarırken 'told me' tercih edilir."
        }
      ],
      expTR: "Kişi belirterek düz bir cümleyi aktarırken 'told + kişi + Özne + V2' kalıbı kullanılır ve 'lose' geçmiş zamanda 'lost' olur.",
      expEN: "Use 'told + person + Subject + past verb' when reporting a statement with a listener, shifting 'lose' to 'lost'.",
      expUA: "Коли вказується співрозмовник у розповідному реченні, вживається 'told + особа + Підмет + минулий час' ('lost')."
    },
    {
      level: "A2",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Varış Zamanı Sorma (Reported Wh- Question: When)",
      tr: "Garson bize restorana ne zaman vardığımızı sordu.",
      ua: "Офіціа́нт запита́в нас, коли́ ми прибули́ до рестора́ну.",
      uaPron: "ofitsiANT zapıTAV nas, koLI mı prıbuLI do restoRAnu",
      correctIndex: 0,
      options: [
        {
          en: "The waiter asked us when we arrived at the restaurant.",
          pron: "dı VEYtır askt as ven vii ıRAYVD et dı REStırant",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The waiter asked us when did we arrive at the restaurant.",
          pron: "dı VEYtır askt as ven did vii ıRAYV et dı REStırant",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; özne + geçmiş zaman fiil ('we arrived') sırası kurulur."
        },
        {
          en: "The waiter asked us when we arrive at the restaurant.",
          pron: "dı VEYtır askt as ven vii ıRAYV et dı REStırant",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked us') olduğu için 'arrive' fiili 'arrived' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "The waiter told us when we arrived at the restaurant.",
          pron: "dı VEYtır tould as ven vii ıRAYVD et dı REStırant",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru cümlesi aktarılırken 'told us' değil 'asked us' kullanılır."
        },
        {
          en: "The waiter asked us if when we arrived at the restaurant.",
          pron: "dı VEYtır askt as if ven vii ıRAYVD et dı REStırant",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'when' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        }
      ],
      expTR: "'When' ile kurulan dolaylı sorularda 'did' yardımcı fiili düşer ve düz cümle sırası ('when + özne + V2') kullanılır.",
      expEN: "In reported 'when' questions, drop 'did' and use statement word order ('when + subject + past verb').",
      expUA: "У непрямих питаннях зі словом 'when' допоміжне дієслово 'did' опускається і вживається прямий порядок слів."
    },
    {
      level: "A2",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: if)",
      tr: "Annem ve babam bana parti için şarkıyı çalışıp çalışmadığımı sordular.",
      ua: "Мої́ батьки́ запита́ли мене́, чи репети́рував я пі́сню для вечі́рки.",
      uaPron: "moYİ batKI zapıTAli meNE, çı repeTIruvav ya PİSnyu dlya veÇİRkı",
      correctIndex: 3,
      options: [
        {
          en: "My parents asked me did I practice the song for the party.",
          pron: "may PErınts askt mii did ay PREKtıs dı song for dı PARti",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır ve araya 'if' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "My parents asked me I practiced the song for the party.",
          pron: "may PErınts askt mii ay PREKtıst dı song for dı PARti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi bulunmayan düz sorular aktarılırken araya 'if' veya 'whether' konulmalıdır."
        },
        {
          en: "My parents asked me if I practice the song for the party.",
          pron: "may PErınts askt mii if ay PREKtıs dı song for dı PARti",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için 'practice' fiili 'practiced' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "My parents asked me if I practiced the song for the party.",
          pron: "may PErınts askt mii if ay PREKtıst dı song for dı PARti",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "My parents told me if I practiced the song for the party.",
          pron: "may PErınts tould mii if ay PREKtıst dı song for dı PARti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        }
      ],
      expTR: "Evet/Hayır soruları aktarılırken 'asked + kişi + if + özne + V2' kalıbı kullanılır ve 'did' yardımcı fiili düşer.",
      expEN: "Report Yes/No questions with 'asked + person + if + subject + past verb', dropping 'did'.",
      expUA: "Загальні питання передаються за схемою 'asked + особа + if + підмет + минулий час', без 'did'."
    },
    {
      level: "A2",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Sınav Uyarısı (Negative Command: not to)",
      tr: "Öğretmen öğrencilere sınav sırasında konuşmamalarını söyledi.",
      ua: "Вчи́тель сказа́в студе́нтам не розмовля́ти під час те́сту.",
      uaPron: "VÇItel skaZAV stuDENtam ne rozmovLYAtı pid ças TEStu",
      correctIndex: 1,
      options: [
        {
          en: "The teacher told the students to not talk during the test.",
          pron: "dı Tİİçır tould dı STYUUdınts tuu nat took DYUring dı test",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda Yanlış Olumsuzluk Sırası: Olumsuz emirlerde 'to not + V1' değil 'not to + V1' ('not to talk') yazılır."
        },
        {
          en: "The teacher told the students not to talk during the test.",
          pron: "dı Tİİçır tould dı STYUUdınts nat tuu took DYUring dı test",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "The teacher told the students don't talk during the test.",
          pron: "dı Tİİçır tould dı STYUUdınts dount took DYUring dı test",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı anlatımda doğrudan emir kipi ('don't') kullanılmaz; yerine 'not to + V1' yapısı getirilir."
        },
        {
          en: "The teacher said the students not to talk during the test.",
          pron: "dı Tİİçır sed dı STYUUdınts nat tuu took DYUring dı test",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi nesnesi ('the students') almaz; 'told the students' kullanılmalıdır."
        },
        {
          en: "The teacher told the students not talk during the test.",
          pron: "dı Tİİçır tould dı STYUUdınts nat took DYUring dı test",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: Olumsuz uyarıda 'not' kelimesinden sonra mutlaka 'to' edatı bulunmalıdır ('not to talk')."
        }
      ],
      expTR: "Olumsuz uyarı ve emirler 'told + kişi + not to + V1' kalıbıyla aktarılır.",
      expEN: "Negative warnings and commands are reported using 'told + person + not to + base verb'.",
      expUA: "Заперечні застереження та накази передаються конструкцією 'told + особа + not to + початкове дієслово'."
    },
// ========================================================================
    // A2 SEVİYESİ SORULAR — PAKET 9 (SORULAR: 41 - 45 / HEDEF: 50)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Birikim ve Tatil Planı (save -> saved)",
      tr: "Teyzem bana tatil için para biriktirdiğini söyledi.",
      ua: "Моя́ ті́тка сказа́ла мені́, що заоща́джувала гро́ші на відпу́стку.",
      uaPron: "moYA TİTka skaZAla meNİ, şço zaoŞÇAdjuvala HROşi na vidPUSTku",
      correctIndex: 2,
      options: [
        {
          en: "My aunt told she saved money for a vacation.",
          pron: "may aant tould şii seyvd MAni for ı veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği ('me') mutlaka belirtilmelidir; 'told she...' kullanılamaz."
        },
        {
          en: "My aunt said me she saved money for a vacation.",
          pron: "may aant sed mii şii seyvd MAni for ı veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz; kişi belirtilecekse 'told me' kullanılmalıdır."
        },
        {
          en: "My aunt told me she saved money for a vacation.",
          pron: "may aant tould mii şii seyvd MAni for ı veyKEYşın",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My aunt told me she saves money for a vacation.",
          pron: "may aant tould mii şii seyvz MAni for ı veyKEYşın",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('told me') olduğu için yan cümledeki fiil geçmiş zamanda ('saved') olmalıdır."
        },
        {
          en: "My aunt asked me she saved money for a vacation.",
          pron: "may aant askt mii şii seyvd MAni for ı veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'asked' soru aktarırken kullanılır; düz bir bilgi cümlesini aktarırken 'told me' tercih edilir."
        }
      ],
      expTR: "Kişi belirterek düz bir cümleyi aktarırken 'told + kişi + Özne + V2' kalıbı kullanılır ve 'save' geçmiş zamanda 'saved' olur.",
      expEN: "Use 'told + person + Subject + past verb' when reporting a statement with a listener, shifting 'save' to 'saved'.",
      expUA: "Коли вказується співрозмовник у розповідному реченні, вживається 'told + особа + Підмет + минулий час' ('saved')."
    },
    {
      level: "A2",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: if)",
      tr: "Ev arkadaşım bana sorunu anlayıp anlamadığımı sordu.",
      ua: "Мій сусі́д по кімна́ті запита́в мене́, чи зрозумі́в я пробле́му.",
      uaPron: "miy suSİD po kimNAti zapıTAV meNE, çı zrozuMİV ya probLEmu",
      correctIndex: 0,
      options: [
        {
          en: "My roommate asked me if I understood the problem.",
          pron: "may RUUMmeyt askt mii if ay andırSTUD dı PROBlım",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "My roommate asked me did I understand the problem.",
          pron: "may RUUMmeyt askt mii did ay andırSTEND dı PROBlım",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır ve araya 'if' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "My roommate asked me I understood the problem.",
          pron: "may RUUMmeyt askt mii ay andırSTUD dı PROBlım",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi bulunmayan düz sorular aktarılırken araya 'if' veya 'whether' konulmalıdır."
        },
        {
          en: "My roommate asked me if I understand the problem.",
          pron: "may RUUMmeyt askt mii if ay andırSTEND dı PROBlım",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için 'understand' fiili 'understood' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "My roommate told me if I understood the problem.",
          pron: "may RUUMmeyt tould mii if ay andırSTUD dı PROBlım",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        }
      ],
      expTR: "Evet/Hayır soruları aktarılırken 'asked + kişi + if + özne + V2' kalıbı kullanılır ve 'understand' geçmiş zamanda 'understood' olur.",
      expEN: "Report Yes/No questions with 'asked + person + if + subject + past verb', shifting 'understand' back to 'understood'.",
      expUA: "Загальні питання передаються за схемою 'asked + особа + if + підмет + минулий час', де 'understand' змінюється на 'understood'."
    },
    {
      level: "A2",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - İletişim Ricası (Commands & Requests)",
      tr: "Amcam benden bugün kendisine mesaj atmamı rica etti.",
      ua: "Мій дя́дько попроси́в мене́ написа́ти йому́ повідо́млення сього́дні.",
      uaPron: "miy DYADko poproSIV meNE napıSAtı yoMU poviDOMlennya syoHODni",
      correctIndex: 4,
      options: [
        {
          en: "My uncle asked me text him today.",
          pron: "may ANkıl askt mii tekst him tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: 'asked me' yapısından sonra fiilin önüne mutlaka 'to' mastar eki ('to text') getirilmelidir."
        },
        {
          en: "My uncle said me to text him today.",
          pron: "may ANkıl sed mii tuu tekst him tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi zamiri ('me') almaz; rica aktarırken 'asked me' kullanılır."
        },
        {
          en: "My uncle asked that I texted him today.",
          pron: "may ANkıl askt det ay TEKStıd him tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Rica aktarılırken 'that'li cümle yerine 'asked + kişi + to + V1' mastar yapısı kullanılır."
        },
        {
          en: "My uncle asked me to texted him today.",
          pron: "may ANkıl askt mii tuu TEKStıd him tıDEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil geçmiş zaman ('texted') değil yalın halde ('text') kullanılır."
        },
        {
          en: "My uncle asked me to text him today.",
          pron: "may ANkıl askt mii tuu tekst him tıDEY",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu ricalar aktarılırken 'asked + kişi + to + V1' kalıbı kullanılır ve fiil yalın halde kalır.",
      expEN: "Report polite requests with 'asked + person + to + base verb', keeping the verb in its base form.",
      expUA: "Ввічливі прохання передаються структурою 'asked + особа + to + інфінітив', де дієслово залишається в початковій формі."
    },
    {
      level: "A2",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Yer Sorma (Reported Wh- Question: Where)",
      tr: "Turist bana nerede yüzdüğümüzü sordu.",
      ua: "Тури́ст запита́в мене́, де ми пла́вали.",
      uaPron: "tuRIST zapıTAV meNE, de mı PLAvalı",
      correctIndex: 1,
      options: [
        {
          en: "The tourist asked me where did we swim.",
          pron: "dı TUUrıst askt mii veer did vii svim",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; özne + geçmiş zaman fiil ('we swam') sırası kurulur."
        },
        {
          en: "The tourist asked me where we swam.",
          pron: "dı TUUrıst askt mii veer vii svem",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The tourist asked me where we swim.",
          pron: "dı TUUrıst askt mii veer vii svim",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için 'swim' fiili 'swam' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "The tourist told me where we swam.",
          pron: "dı TUUrıst tould mii veer vii svem",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        },
        {
          en: "The tourist asked me if where we swam.",
          pron: "dı TUUrıst askt mii if veer vii svem",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'where' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        }
      ],
      expTR: "'Where' ile kurulan dolaylı sorularda 'did' yardımcı fiili düşer ve düz cümle sırası ('where + özne + V2') kullanılır.",
      expEN: "In reported 'where' questions, drop 'did' and use statement word order ('where + subject + past verb').",
      expUA: "У непрямих питаннях зі словом 'where' допоміжне дієслово 'did' опускається і вживається прямий порядок слів."
    },
    {
      level: "A2",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Gelecek Planı ve Zaman Kaydırma (will -> would)",
      tr: "Birisi daireye bir hediye getireceğini söyledi.",
      ua: "Хтось сказа́в, що принесе́ подару́нок у кварти́ру.",
      uaPron: "htos skaZAV, şço prıneSE podaRUnok u kvarTIru",
      correctIndex: 3,
      options: [
        {
          en: "Someone told he would bring a gift to the apartment.",
          pron: "SAMvan tould hii vud bring ı gift tuu di ıPARTmınt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği belirtilmelidir; dinleyici yoksa 'said' kullanılır."
        },
        {
          en: "Someone said he will bring a gift to the apartment.",
          pron: "SAMvan sed hii vil bring ı gift tuu di ıPARTmınt",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için 'will' yardımcı fiili 'would' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "Someone said me he would bring a gift to the apartment.",
          pron: "SAMvan sed mii hii vud bring ı gift tuu di ıPARTmınt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "Someone said he would bring a gift to the apartment.",
          pron: "SAMvan sed hii vud bring ı gift tuu di ıPARTmınt",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "Someone said he would brought a gift to the apartment.",
          pron: "SAMvan sed hii vud broot ı gift tuu di ıPARTmınt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'would' yardımcı fiilinden sonra ana fiil ek almaz, yalın halde ('bring') kalır."
        }
      ],
      expTR: "Dinleyici kişi belirtilmeden gelecek planı aktarılırken 'said + Özne + would + V1' kalıbı kullanılır.",
      expEN: "Report future plans without a listener using 'said + Subject + would + base verb'.",
      expUA: "Майбутні плани без вказівки співрозмовника передаються структурою 'said + Підмет + would + інфінітив'."
    },
// ========================================================================
    // A2 SEVİYESİ SORULAR — PAKET 10 (SORULAR: 46 - 50 / HEDEF: 50 - TAMAMLANDI)
    // ========================================================================
    {
      level: "A2",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumsuz Hatırlatma (Negative Request: not to)",
      tr: "Hemşire bizden akşam ilacımızı unutmamamızı rica etti.",
      ua: "Медсестра́ попроси́ла нас не забу́ти на́ші лі́ки вве́чері.",
      uaPron: "medsestRA poproSIla nas ne zaBUtı NAşi Lİkı VVEçeri",
      correctIndex: 4,
      options: [
        {
          en: "The nurse asked us to not forget our medicine in the evening.",
          pron: "dı nöörs askt as tuu nat forGET aur MEdısın in di İİVning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda Yanlış Olumsuzluk Sırası: Olumsuz ricalarda 'to not + V1' değil 'not to + V1' ('not to forget') yazılır."
        },
        {
          en: "The nurse asked us don't forget our medicine in the evening.",
          pron: "dı nöörs askt as dount forGET aur MEdısın in di İİVning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı anlatımda doğrudan emir kipi ('don't') kullanılmaz; yerine 'not to + V1' yapısı getirilir."
        },
        {
          en: "The nurse said us not to forget our medicine in the evening.",
          pron: "dı nöörs sed as nat tuu forGET aur MEdısın in di İİVning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi nesnesi ('us') almaz; rica aktarırken 'asked us' kullanılır."
        },
        {
          en: "The nurse asked us not forget our medicine in the evening.",
          pron: "dı nöörs askt as nat forGET aur MEdısın in di İİVning",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: Olumsuz uyarıda 'not' kelimesinden sonra mutlaka 'to' edatı bulunmalıdır ('not to forget')."
        },
        {
          en: "The nurse asked us not to forget our medicine in the evening.",
          pron: "dı nöörs askt as nat tuu forGET aur MEdısın in di İİVning",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        }
      ],
      expTR: "Olumsuz rica ve hatırlatmalar 'asked + kişi + not to + V1' kalıbıyla aktarılır.",
      expEN: "Negative requests and reminders are reported using 'asked + person + not to + base verb'.",
      expUA: "Заперечні прохання та нагадування передаються конструкцією 'asked + особа + not to + початкове дієслово'."
    },
    {
      level: "A2",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - İş ve Şehir Hayatı Bildirimi (start -> started)",
      tr: "Komşum şehirde yeni bir işe başladığını söyledi.",
      ua: "Моя́ сусі́дка сказа́ла, що почала́ нову́ робо́ту в мі́сті.",
      uaPron: "moYA suSİDka skaZAla, şço poçaLA noVU roBOtu v MİSti",
      correctIndex: 2,
      options: [
        {
          en: "My neighbor told she started a new job in the city.",
          pron: "may NEYbır tould şii STARtıd ı nyuu cab in dı Sİti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği belirtilmelidir; dinleyici yoksa 'said' kullanılır."
        },
        {
          en: "My neighbor said me she started a new job in the city.",
          pron: "may NEYbır sed mii şii STARtıd ı nyuu cab in dı Sİti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "My neighbor said she started a new job in the city.",
          pron: "may NEYbır sed şii STARtıd ı nyuu cab in dı Sİti",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My neighbor said she starts a new job in the city.",
          pron: "may NEYbır sed şii starts ı nyuu cab in dı Sİti",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için 'starts' fiili 'started' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "My neighbor asked she started a new job in the city.",
          pron: "may NEYbır askt şii STARtıd ı nyuu cab in dı Sİti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru sorulmadığı için 'asked' değil 'said' kullanılır."
        }
      ],
      expTR: "Dinleyici kişi belirtilmeden düz bir cümle aktarılırken 'said (that)' kullanılır ve fiil geçmiş zamanda ('started') yer alır.",
      expEN: "When no listener is mentioned, report a statement with 'said (that)' and a past verb ('started').",
      expUA: "Коли співрозмовник не вказаний, вживається 'said (that)' та дієслово у минулому часі ('started')."
    },
    {
      level: "A2",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Neden Sorma (Reported Wh- Question: Why)",
      tr: "Kasiyer bana kıyafetler için neden ödeme yaptığımı sordu.",
      ua: "Каси́р запита́в мене́, чому́ я заплати́в за о́дяг.",
      uaPron: "kaSIR zapıTAV meNE, çoMU ya zaplaTIV za Odyah",
      correctIndex: 0,
      options: [
        {
          en: "The cashier asked me why I paid for the clothes.",
          pron: "dı keŞİİR askt mii vay ay peyd for dı kloudz",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The cashier asked me why did I pay for the clothes.",
          pron: "dı keŞİİR askt mii vay did ay pey for dı kloudz",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; özne + geçmiş zaman fiil ('I paid') sırası kurulur."
        },
        {
          en: "The cashier asked me why I pay for the clothes.",
          pron: "dı keŞİİR askt mii vay ay pey for dı kloudz",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için 'pay' fiili 'paid' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "The cashier told me why I paid for the clothes.",
          pron: "dı keŞİİR tould mii vay ay peyd for dı kloudz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        },
        {
          en: "The cashier asked me if why I paid for the clothes.",
          pron: "dı keŞİİR askt mii if vay ay peyd for dı kloudz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'why' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        }
      ],
      expTR: "'Why' ile kurulan dolaylı sorularda 'did' yardımcı fiili düşer ve düz cümle sırası ('why + özne + V2') kullanılır.",
      expEN: "In reported 'why' questions, drop 'did' and use statement word order ('why + subject + past verb').",
      expUA: "У непрямих питаннях зі словом 'why' допоміжне дієслово 'did' опускається і вживається прямий порядок слів."
    },
    {
      level: "A2",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: whether)",
      tr: "Annem ve babam bize dün arabayı tamir edip etmediğimizi sordular.",
      ua: "Мої́ батьки́ запита́ли нас, чи поремонтува́ли ми маши́ну вчо́ра.",
      uaPron: "moYİ batKI zapıTAli nas, çı poremontuVAli mı maŞInu VÇOra",
      correctIndex: 3,
      options: [
        {
          en: "My parents asked us did we fix the car yesterday.",
          pron: "may PErınts askt as did vii fiks dı kar YEstırdey",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: 'did' yardımcı fiili atılır, araya 'whether' veya 'if' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "My parents asked us we fixed the car yesterday.",
          pron: "may PErınts askt as vii fikst dı kar YEstırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi bulunmayan düz sorular aktarılırken araya 'whether' veya 'if' konulmalıdır."
        },
        {
          en: "My parents asked us whether we fix the car yesterday.",
          pron: "may PErınts askt as VEdır vii fiks dı kar YEstırdey",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked us') olduğu için 'fix' fiili 'fixed' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "My parents asked us whether we fixed the car yesterday.",
          pron: "may PErınts askt as VEdır vii fikst dı kar YEstırdey",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "My parents told us whether we fixed the car yesterday.",
          pron: "may PErınts tould as VEdır vii fikst dı kar YEstırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told us' değil 'asked us' kullanılır."
        }
      ],
      expTR: "Evet/Hayır soruları aktarılırken 'asked + kişi + whether / if + özne + V2' kalıbı kullanılır ve 'did' yardımcı fiili düşer.",
      expEN: "Report Yes/No questions with 'asked + person + whether / if + subject + past verb', dropping 'did'.",
      expUA: "Загальні питання передаються за схемою 'asked + особа + whether / if + підмет + минулий час', без 'did'."
    },
    {
      level: "A2",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Hafta Sonu Planı ve Zaman Kaydırma (will -> would)",
      tr: "Misafir bana hafta sonu filmi izleyeceğini söyledi.",
      ua: "Гість сказа́в мені́, що поди́виться фільм на вихідни́х.",
      uaPron: "hist skaZAV meNİ, şço poDIvıtsya film na vıhidNIH",
      correctIndex: 1,
      options: [
        {
          en: "The guest told he would watch the movie on the weekend.",
          pron: "dı gest tould hii vud voç dı MUUvi on dı VİİKend",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği ('me') mutlaka belirtilmelidir; 'told he...' kullanılamaz."
        },
        {
          en: "The guest told me he would watch the movie on the weekend.",
          pron: "dı gest tould mii hii vud voç dı MUUvi on dı VİİKend",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "The guest said me he would watch the movie on the weekend.",
          pron: "dı gest sed mii hii vud voç dı MUUvi on dı VİİKend",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz; kişi belirtilecekse 'told me' kullanılmalıdır."
        },
        {
          en: "The guest told me he will watch the movie on the weekend.",
          pron: "dı gest tould mii hii vil voç dı MUUvi on dı VİİKend",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('told me') olduğu için 'will' yardımcı fiili 'would' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "The guest told me he would watched the movie on the weekend.",
          pron: "dı gest tould mii hii vud voçt dı MUUvi on dı VİİKend",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'would' yardımcı fiilinden sonra ana fiil ek almaz, yalın halde ('watch') kalır."
        }
      ],
      expTR: "Kişi belirterek gelecek planı aktarılırken 'told + kişi + Özne + would + V1' kalıbı kullanılır.",
      expEN: "Report future plans with a listener using 'told + person + Subject + would + base verb'.",
      expUA: "Майбутні плани із вказівкою співрозмовника передаються структурою 'told + особа + Підмет + would + інфінітив'."
    },
// ========================================================================
    // B1 SEVİYESİ SORULAR — PAKET 1 (SORULAR: 01 - 05 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Geçmiş Neden Sorma (Reported Wh- Question: Why + Past Perfect)",
      tr: "Yöneticim bana sabah toplantısını neden kaçırdığımı sordu.",
      ua: "Мій ме́неджер запита́в мене́, чому́ я пропусти́в ранко́ву зу́стріч.",
      uaPron: "miy MEnecır zapıTAV meNE, çoMU ya propusTIV ranKOvu ZUStriç",
      correctIndex: 2,
      options: [
        {
          en: "My manager asked me why did I miss the morning meeting.",
          pron: "may MEnıcır askt mii vay did ay mis dı MORning Mİİting",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; özne + fiil sırası kurulur."
        },
        {
          en: "My manager asked me why I miss the morning meeting.",
          pron: "may MEnıcır askt mii vay ay mis dı MORning Mİİting",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için geçmişteki eylem 'had missed' olarak kaydırılmalıdır."
        },
        {
          en: "My manager asked me why I had missed the morning meeting.",
          pron: "may MEnıcır askt mii vay ay hed mist dı MORning Mİİting",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "My manager told me why I had missed the morning meeting.",
          pron: "may MEnıcır tould mii vay ay hed mist dı MORning Mİİting",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        },
        {
          en: "My manager asked me if why I had missed the morning meeting.",
          pron: "may MEnıcır askt mii if vay ay hed mist dı MORning Mİİting",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'why' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        }
      ],
      expTR: "Geçmiş zamanlı (Simple Past) bir soru aktarılırken 'did' yardımcı fiili atılır, düz cümle sırası kurulur ve fiil Past Perfect ('had + V3') biçimine kayar.",
      expEN: "When reporting a past simple question, drop 'did', use statement word order, and shift the verb to the past perfect ('had missed').",
      expUA: "Під час передачі питання у минулому часі опускається 'did', вживається прямий порядок слів, а дієслово переходить у Past Perfect ('had missed')."
    },
    {
      level: "B1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - İş Planı ve Zaman Kaydırma (will -> would)",
      tr: "Meslektaşım bana ertesi gün proje takvimini paylaşacağını söyledi.",
      ua: "Мій коле́га сказа́в мені́, що поді́литься гра́фіком проє́кту насту́пного дня.",
      uaPron: "miy koLEha skaZAV meNİ, şço poDİlıtsya HRAfikom proYEKtu nasTUPnoho dnya",
      correctIndex: 4,
      options: [
        {
          en: "My colleague told he would share the project schedule the next day.",
          pron: "may KOliig tould hii vud şeer dı PROcekt SKEcuul dı nekst dey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği ('me') mutlaka belirtilmelidir; 'told he...' kullanılamaz."
        },
        {
          en: "My colleague said me he would share the project schedule the next day.",
          pron: "may KOliig sed mii hii vud şeer dı PROcekt SKEcuul dı nekst dey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz; kişi belirtilecekse 'told me' kullanılmalıdır."
        },
        {
          en: "My colleague told me he will share the project schedule tomorrow.",
          pron: "may KOliig tould mii hii vil şeer dı PROcekt SKEcuul tıMArou",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman ve Zarf Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('told me') olduğu için 'will' yerine 'would', 'tomorrow' yerine 'the next day' kullanılmalıdır."
        },
        {
          en: "My colleague told me he would shared the project schedule the next day.",
          pron: "may KOliig tould mii hii vud şeerd dı PROcekt SKEcuul dı nekst dey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'would' yardımcı fiilinden sonra ana fiil ek almaz, yalın halde ('share') kalır."
        },
        {
          en: "My colleague told me he would share the project schedule the next day.",
          pron: "may KOliig tould mii hii vud şeer dı PROcekt SKEcuul dı nekst dey",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        }
      ],
      expTR: "Kişi belirterek gelecek planı aktarılırken 'told + kişi + Özne + would + V1' kalıbı kullanılır ve 'tomorrow' zarfı 'the next day' biçimine dönüşür.",
      expEN: "Report future plans with a listener using 'told + person + Subject + would + base verb', shifting 'tomorrow' to 'the next day'.",
      expUA: "Майбутні плани із вказівкою співрозмовника передаються структурою 'told + особа + Підмет + would + інфінітив', а 'tomorrow' змінюється на 'the next day'."
    },
    {
      level: "B1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumsuz Uyarı (Negative Command: not to)",
      tr: "Tamirci müşteriye otoyolda araba sürmemesini söyledi.",
      ua: "Меха́нік сказа́в кліє́нтові не ї́хати по шосе́.",
      uaPron: "meHAnik skaZAV kliYENtovi ne Yİhatı po şoSE",
      correctIndex: 0,
      options: [
        {
          en: "The mechanic told the customer not to drive on the highway.",
          pron: "dı mıKEnik tould dı KAStımır nat tuu drayv on dı HAYvey",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "The mechanic told the customer to not drive on the highway.",
          pron: "dı mıKEnik tould dı KAStımır tuu nat drayv on dı HAYvey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda Yanlış Olumsuzluk Sırası: Olumsuz uyarılarda 'to not + V1' değil 'not to + V1' ('not to drive') yazılır."
        },
        {
          en: "The mechanic told the customer don't drive on the highway.",
          pron: "dı mıKEnik tould dı KAStımır dount drayv on dı HAYvey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı anlatımda doğrudan emir kipi ('don't') kullanılmaz; yerine 'not to + V1' yapısı getirilir."
        },
        {
          en: "The mechanic said the customer not to drive on the highway.",
          pron: "dı mıKEnik sed dı KAStımır nat tuu drayv on dı HAYvey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi nesnesi ('the customer') almaz; 'told the customer' kullanılmalıdır."
        },
        {
          en: "The mechanic told the customer not drive on the highway.",
          pron: "dı mıKEnik tould dı KAStımır nat drayv on dı HAYvey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: Olumsuz uyarıda 'not' kelimesinden sonra mutlaka 'to' edatı bulunmalıdır ('not to drive')."
        }
      ],
      expTR: "Olumsuz uyarı ve emirler 'told + kişi + not to + V1' kalıbıyla aktarılır.",
      expEN: "Negative warnings and commands are reported using 'told + person + not to + base verb'.",
      expUA: "Заперечні застереження та накази передаються конструкцією 'told + особа + not to + початкове дієслово'."
    },
    {
      level: "B1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: whether + Past Perfect)",
      tr: "Yolcu trafiğin otobüsü geciktirip geciktirmediğini sordu.",
      ua: "Пасажи́р запита́в, чи затри́мав за́тор авто́бус.",
      uaPron: "pasaJIR zapıTAV, çı zatRImav ZAtor avTObus",
      correctIndex: 3,
      options: [
        {
          en: "The passenger asked did the traffic delay the bus.",
          pron: "dı PEsıncır askt did dı TREfik diLEY dı bas",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: 'did' yardımcı fiili atılır, araya 'whether' veya 'if' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "The passenger asked the traffic had delayed the bus.",
          pron: "dı PEsıncır askt dı TREfik hed diLEYD dı bas",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi bulunmayan düz sorular aktarılırken araya 'whether' veya 'if' konulmalıdır."
        },
        {
          en: "The passenger asked whether the traffic delays the bus.",
          pron: "dı PEsıncır askt VEdır dı TREfik diLEYZ dı bas",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked') olduğu için eylem 'had delayed' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "The passenger asked whether the traffic had delayed the bus.",
          pron: "dı PEsıncır askt VEdır dı TREfik hed diLEYD dı bas",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The passenger told whether the traffic had delayed the bus.",
          pron: "dı PEsıncır tould VEdır dı TREfik hed diLEYD dı bas",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told' değil 'asked' fiili kullanılır."
        }
      ],
      expTR: "Evet/Hayır soruları aktarılırken 'asked + whether / if + özne + had + V3' kalıbı kullanılır ve 'did' yardımcı fiili düşer.",
      expEN: "Report Yes/No questions with 'asked + whether / if + subject + past perfect', dropping 'did'.",
      expUA: "Загальні питання передаються за схемою 'asked + whether / if + підмет + Past Perfect', без 'did'."
    },
    {
      level: "B1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Fatura ve Hata Bildirimi (Past Simple -> Past Perfect)",
      tr: "İş arkadaşım faturada bir hata fark ettiğini söyledi.",
      ua: "Моя́ коле́га сказа́ла, що помі́тила поми́лку в раху́нку.",
      uaPron: "moYA koLEha skaZAla, şço poMİtıla poMIlku v raHUNku",
      correctIndex: 1,
      options: [
        {
          en: "My coworker told she had noticed a mistake on the bill.",
          pron: "may KOUvöörkır tould şii hed NOUtıst ı mıSTEYK on dı bil",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği belirtilmelidir; dinleyici yoksa 'said' kullanılır."
        },
        {
          en: "My coworker said she had noticed a mistake on the bill.",
          pron: "may KOUvöörkır sed şii hed NOUtıst ı mıSTEYK on dı bil",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My coworker said me she had noticed a mistake on the bill.",
          pron: "may KOUvöörkır sed mii şii hed NOUtıst ı mıSTEYK on dı bil",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "My coworker said she notices a mistake on the bill.",
          pron: "may KOUvöörkır sed şii NOUtısız ı mıSTEYK on dı bil",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için geniş zaman ('notices') yerine 'had noticed' kullanılmalıdır."
        },
        {
          en: "My coworker asked she had noticed a mistake on the bill.",
          pron: "may KOUvöörkır askt şii hed NOUtıst ı mıSTEYK on dı bil",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru sorulmadığı için 'asked' değil 'said' kullanılır."
        }
      ],
      expTR: "Geçmişte gerçekleşmiş bir durumu ('noticed') geçmiş zamanlı 'said' ile aktarırken fiil Past Perfect ('had noticed') biçimine kayar.",
      expEN: "When reporting a past event after 'said', shift the verb back to the past perfect ('had noticed').",
      expUA: "Коли подія у минулому передається після 'said', дієслово зсувається у Past Perfect ('had noticed')."
    },
// ========================================================================
    // B1 SEVİYESİ SORULAR — PAKET 2 (SORULAR: 06 - 10 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Spor Desteği ve Zaman Kaydırma (will -> would)",
      tr: "Antrenörüm bana stadyumda takım arkadaşımı destekleyeceğini söyledi.",
      ua: "Мій тре́нер сказа́в мені́, що підтрима́є мого́ това́риша по кома́нді на стадіо́ні.",
      uaPron: "miy TREner skaZAV meNİ, şço pidtrıMAye moHO toVArışa po koMANdi na stadiOni",
      correctIndex: 0,
      options: [
        {
          en: "My coach told me he would support my teammate at the stadium.",
          pron: "may kouç tould mii hii vud sıPORT may TİİMmeyt et dı STEYdiım",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My coach told he would support my teammate at the stadium.",
          pron: "may kouç tould hii vud sıPORT may TİİMmeyt et dı STEYdiım",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği ('me') mutlaka belirtilmelidir; 'told he...' kullanılamaz."
        },
        {
          en: "My coach said me he would support my teammate at the stadium.",
          pron: "may kouç sed mii hii vud sıPORT may TİİMmeyt et dı STEYdiım",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz; kişi belirtilecekse 'told me' kullanılmalıdır."
        },
        {
          en: "My coach told me he will support my teammate at the stadium.",
          pron: "may kouç tould mii hii vil sıPORT may TİİMmeyt et dı STEYdiım",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('told me') olduğu için 'will' yardımcı fiili 'would' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "My coach told me he would supported my teammate at the stadium.",
          pron: "may kouç tould mii hii vud sıPORtıd may TİİMmeyt et dı STEYdiım",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'would' yardımcı fiilinden sonra ana fiil ek almaz, yalın halde ('support') kalır."
        }
      ],
      expTR: "Kişi belirterek gelecek niyeti aktarılırken 'told + kişi + Özne + would + V1' kalıbı kullanılır ve fiil yalın kalır.",
      expEN: "Report future intentions with a listener using 'told + person + Subject + would + base verb'.",
      expUA: "Майбутні наміри із вказівкою співрозмовника передаються структурою 'told + особа + Підмет + would + інфінітив'."
    },
    {
      level: "B1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Yer Sorma (Reported Wh- Question: Where + Past Perfect)",
      tr: "Polis memuru bana cüzdanımı ve anahtarlarımı nerede düşürdüğümü sordu.",
      ua: "Офіце́р полі́ції запита́в мене́, де я впусти́в свій гамане́ць і ключі́.",
      uaPron: "ofiTSER poLİtsiyi zapıTAV meNE, de ya vpusTIV sviy hamaNETS i klyuÇİ",
      correctIndex: 2,
      options: [
        {
          en: "The police officer asked me where did I drop my wallet and keys.",
          pron: "dı pıLİİS Ofisır askt mii veer did ay drap may VOlIt end kiiz",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; özne + fiil sırası kurulur."
        },
        {
          en: "The police officer asked me where I drop my wallet and keys.",
          pron: "dı pıLİİS Ofisır askt mii veer ay drap may VOlIt end kiiz",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için geçmişteki eylem 'had dropped' olarak kaydırılmalıdır."
        },
        {
          en: "The police officer asked me where I had dropped my wallet and keys.",
          pron: "dı pıLİİS Ofisır askt mii veer ay hed drapt may VOlIt end kiiz",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The police officer told me where I had dropped my wallet and keys.",
          pron: "dı pıLİİS Ofisır tould mii veer ay hed drapt may VOlIt end kiiz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        },
        {
          en: "The police officer asked me if where I had dropped my wallet and keys.",
          pron: "dı pıLİİS Ofisır askt mii if veer ay hed drapt may VOlIt end kiiz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'where' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        }
      ],
      expTR: "Geçmiş zamanlı bir Wh- sorusu aktarılırken 'did' yardımcı fiili düşer, düz cümle sırası kurulur ve fiil Past Perfect ('had dropped') biçimine kayar.",
      expEN: "When reporting a past Wh- question, drop 'did', use statement word order, and shift the verb to the past perfect ('had dropped').",
      expUA: "Під час передачі спеціального питання у минулому часі опускається 'did', вживається прямий порядок слів, а дієслово переходить у Past Perfect ('had dropped')."
    },
    {
      level: "B1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Güvenlik Yönlendirmesi (Commands & Requests)",
      tr: "İtfaiyeci yerel sakinlere köprüden geçmelerini söyledi.",
      ua: "Поже́жник сказа́в місце́вим жи́телям перейти́ міст.",
      uaPron: "poJEJnık skaZAV misTSEvım JItelyam pereyTI mist",
      correctIndex: 4,
      options: [
        {
          en: "The firefighter told local residents cross the bridge.",
          pron: "dı FAYırfaytır tould LOUkıl REzıdınts kroos dı bric",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: 'told + kişi' yapısından sonra fiilin önüne mutlaka 'to' mastar eki ('to cross') getirilmelidir."
        },
        {
          en: "The firefighter said local residents to cross the bridge.",
          pron: "dı FAYırfaytır sed LOUkıl REzıdınts tuu kroos dı bric",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi nesnesi ('local residents') almaz; talimat aktarırken 'told local residents' kullanılır."
        },
        {
          en: "The firefighter told that local residents crossed the bridge.",
          pron: "dı FAYırfaytır tould det LOUkıl REzıdınts kroost dı bric",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve talimat aktarılırken 'that'li cümle yerine 'told + kişi + to + V1' mastar yapısı kullanılır."
        },
        {
          en: "The firefighter told local residents to crossed the bridge.",
          pron: "dı FAYırfaytır tould LOUkıl REzıdınts tuu kroost dı bric",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil geçmiş zaman ('crossed') değil yalın halde ('cross') kullanılır."
        },
        {
          en: "The firefighter told local residents to cross the bridge.",
          pron: "dı FAYırfaytır tould LOUkıl REzıdınts tuu kroos dı bric",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu emir ve güvenlik yönlendirmeleri 'told + kişi + to + V1' kalıbıyla aktarılır ve fiil yalın halde kalır.",
      expEN: "Report positive commands and safety directions with 'told + person + to + base verb'.",
      expUA: "Стверджувальні накази та вказівки передаються структурою 'told + особа + to + інфінітив'."
    },
    {
      level: "B1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: if + Past Perfect)",
      tr: "Akrabam bana şehir merkezindeki yeni kütüphaneyi ziyaret edip etmediğimi sordu.",
      ua: "Мій ро́дич запита́в мене́, чи відві́дав я нову́ бібліоте́ку в це́нтрі мі́ста.",
      uaPron: "miy ROdıç zapıTAV meNE, çı vidVİdav ya noVU biblioTEku v TSENtri MİSta",
      correctIndex: 1,
      options: [
        {
          en: "My relative asked me did I visit the new library downtown.",
          pron: "may RElıtıv askt mii did ay Vİzıt dı nyuu LAYbreri DAUNtaun",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır ve araya 'if' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "My relative asked me if I had visited the new library downtown.",
          pron: "may RElıtıv askt mii if ay hed Vİzıtıd dı nyuu LAYbreri DAUNtaun",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "My relative asked me I had visited the new library downtown.",
          pron: "may RElıtıv askt mii ay hed Vİzıtıd dı nyuu LAYbreri DAUNtaun",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi bulunmayan düz sorular aktarılırken araya 'if' veya 'whether' konulmalıdır."
        },
        {
          en: "My relative asked me if I visit the new library downtown.",
          pron: "may RElıtıv askt mii if ay Vİzıt dı nyuu LAYbreri DAUNtaun",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için geçmişteki eylem 'had visited' olarak kaydırılmalıdır."
        },
        {
          en: "My relative told me if I had visited the new library downtown.",
          pron: "may RElıtıv tould mii if ay hed Vİzıtıd dı nyuu LAYbreri DAUNtaun",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        }
      ],
      expTR: "Evet/Hayır soruları aktarılırken 'asked + kişi + if + özne + had + V3' kalıbı kullanılır ve 'did' yardımcı fiili düşer.",
      expEN: "Report Yes/No questions with 'asked + person + if + subject + past perfect', dropping 'did'.",
      expUA: "Загальні питання передаються за схемою 'asked + особа + if + підмет + Past Perfect', без 'did'."
    },
    {
      level: "B1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Yardımlaşma ve Zaman Kaydırma (can -> could)",
      tr: "Gönüllüler sırt çantalarını ve şemsiyelerini taşıyabileceklerini söylediler.",
      ua: "Волонте́ри сказа́ли, що мо́жуть нести́ свої́ рюкзаки́ та парасо́льки.",
      uaPron: "volonTErı skaZAli, şço MOjut nesTI svoYİ ryukzaKI ta paraSOLkı",
      correctIndex: 3,
      options: [
        {
          en: "The volunteers told they could carry their backpacks and umbrellas.",
          pron: "dı valınTİİRZ tould dey kud KEri deer BEKpeks end amBRElız",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği belirtilmelidir; dinleyici yoksa 'said' kullanılır."
        },
        {
          en: "The volunteers said me they could carry their backpacks and umbrellas.",
          pron: "dı valınTİİRZ sed mii dey kud KEri deer BEKpeks end amBRElız",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "The volunteers said they can carry their backpacks and umbrellas.",
          pron: "dı valınTİİRZ sed dey ken KEri deer BEKpeks end amBRElız",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için 'can' yardımcı fiili 'could' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "The volunteers said they could carry their backpacks and umbrellas.",
          pron: "dı valınTİİRZ sed dey kud KEri deer BEKpeks end amBRElız",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "The volunteers said they could carried their backpacks and umbrellas.",
          pron: "dı valınTİİRZ sed dey kud KEriid deer BEKpeks end amBRElız",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'could' yardımcı fiilinden sonra ana fiil ek almaz, yalın halde ('carry') kalır."
        }
      ],
      expTR: "Dinleyici kişi belirtilmeden yetenek veya imkan aktarılırken 'said + Özne + could + V1' kalıbı kullanılır.",
      expEN: "Report ability or willingness without a listener using 'said + Subject + could + base verb'.",
      expUA: "Можливість без вказівки співрозмовника передається структурою 'said + Підмет + could + інфінітив'."
    },
// ========================================================================
    // B1 SEVİYESİ SORULAR — PAKET 3 (SORULAR: 11 - 15 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - İş Yeri Ricası (Commands & Requests)",
      tr: "Patronum benden öğleden önce raporu kontrol etmemi rica etti.",
      ua: "Мій бос попроси́в мене́ переві́рити звіт до обі́ду.",
      uaPron: "miy bos poproSIV meNE pereVİrıtı zvit do oBİdu",
      correctIndex: 4,
      options: [
        {
          en: "My boss asked me check the report before lunch.",
          pron: "may bos askt mii çek dı riPORT biFOOR lanç",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: 'asked me' yapısından sonra fiilin önüne mutlaka 'to' mastar eki ('to check') getirilmelidir."
        },
        {
          en: "My boss said me to check the report before lunch.",
          pron: "may bos sed mii tuu çek dı riPORT biFOOR lanç",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi zamiri ('me') almaz; rica aktarırken 'asked me' kullanılır."
        },
        {
          en: "My boss asked that I checked the report before lunch.",
          pron: "may bos askt det ay çekt dı riPORT biFOOR lanç",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Rica aktarılırken 'that'li cümle yerine 'asked + kişi + to + V1' mastar yapısı kullanılır."
        },
        {
          en: "My boss asked me to checked the report before lunch.",
          pron: "may bos askt mii tuu çekt dı riPORT biFOOR lanç",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil geçmiş zaman ('checked') değil yalın halde ('check') kullanılır."
        },
        {
          en: "My boss asked me to check the report before lunch.",
          pron: "may bos askt mii tuu çek dı riPORT biFOOR lanç",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu ricalar aktarılırken 'asked + kişi + to + V1' kalıbı kullanılır ve fiil yalın halde kalır.",
      expEN: "Report polite requests with 'asked + person + to + base verb', keeping the verb in its base form.",
      expUA: "Ввічливі прохання передаються структурою 'asked + особа + to + інфінітив', де дієслово залишається в початковій формі."
    },
    {
      level: "B1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Neden Sorma (Reported Wh- Question: Why + Past Perfect)",
      tr: "Müşteri bize şirketin siparişi neden iptal ettiğini sordu.",
      ua: "Кліє́нт запита́в нас, чому́ компа́нія скасува́ла замо́влення.",
      uaPron: "kliYENT zapıTAV nas, çoMU komPAniya skasuVAla zaMOVlennya",
      correctIndex: 1,
      options: [
        {
          en: "The customer asked us why did the company cancel the order.",
          pron: "dı KAStımır askt as vay did dı KAMpıni KENsıl di ORdır",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; özne + fiil sırası kurulur."
        },
        {
          en: "The customer asked us why the company had canceled the order.",
          pron: "dı KAStımır askt as vay dı KAMpıni hed KENsıld di ORdır",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The customer asked us why the company cancels the order.",
          pron: "dı KAStımır askt as vay dı KAMpıni KENsılz di ORdır",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked us') olduğu için geçmişteki eylem 'had canceled' olarak kaydırılmalıdır."
        },
        {
          en: "The customer told us why the company had canceled the order.",
          pron: "dı KAStımır tould as vay dı KAMpıni hed KENsıld di ORdır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru cümlesi aktarılırken 'told us' değil 'asked us' kullanılır."
        },
        {
          en: "The customer asked us if why the company had canceled the order.",
          pron: "dı KAStımır askt as if vay dı KAMpıni hed KENsıld di ORdır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'why' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        }
      ],
      expTR: "Geçmiş zamanlı bir Wh- sorusu aktarılırken 'did' yardımcı fiili düşer, düz cümle sırası kurulur ve fiil Past Perfect ('had canceled') biçimine kayar.",
      expEN: "When reporting a past Wh- question, drop 'did', use statement word order, and shift the verb to the past perfect ('had canceled').",
      expUA: "Під час передачі спеціального питання у минулому часі опускається 'did', вживається прямий порядок слів, а дієслово переходить у Past Perfect ('had canceled')."
    },
    {
      level: "B1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Gelecek Kararı ve Zaman Kaydırma (will -> would)",
      tr: "Ortağım bana gelecek hafta sözleşmeyi imzalayacağını (kabul edeceğini) söyledi.",
      ua: "Мій партне́р сказа́в мені́, що пого́диться на контра́кт насту́пного ти́жня.",
      uaPron: "miy partNER skaZAV meNİ, şço poHOdıtsya na konTRAKT nasTUPnoho TIJnya",
      correctIndex: 3,
      options: [
        {
          en: "My partner told he would agree to the contract the next week.",
          pron: "may PARTnır tould hii vud ıGRİİ tuu dı KONtrekt dı nekst viik",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği ('me') mutlaka belirtilmelidir; 'told he...' kullanılamaz."
        },
        {
          en: "My partner said me he would agree to the contract the next week.",
          pron: "may PARTnır sed mii hii vud ıGRİİ tuu dı KONtrekt dı nekst viik",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz; kişi belirtilecekse 'told me' kullanılmalıdır."
        },
        {
          en: "My partner told me he will agree to the contract next week.",
          pron: "may PARTnır tould mii hii vil ıGRİİ tuu dı KONtrekt nekst viik",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman ve Zarf Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('told me') olduğu için 'will' yerine 'would', 'next week' yerine 'the next week' kullanılmalıdır."
        },
        {
          en: "My partner told me he would agree to the contract the next week.",
          pron: "may PARTnır tould mii hii vud ıGRİİ tuu dı KONtrekt dı nekst viik",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My partner told me he would agreed to the contract the next week.",
          pron: "may PARTnır tould mii hii vud ıGRİİD tuu dı KONtrekt dı nekst viik",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'would' yardımcı fiilinden sonra ana fiil ek almaz, yalın halde ('agree') kalır."
        }
      ],
      expTR: "Kişi belirterek gelecek kararı aktarılırken 'told + kişi + Özne + would + V1' kalıbı kullanılır ve 'next week' zarfı 'the next week' biçimine kayar.",
      expEN: "Report future decisions with a listener using 'told + person + Subject + would + base verb', shifting 'next week' to 'the next week'.",
      expUA: "Майбутні рішення із вказівкою співрозмовника передаються структурою 'told + особа + Підмет + would + інфінітив', а 'next week' змінюється на 'the next week'."
    },
    {
      level: "B1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: whether + Past Perfect)",
      tr: "Gençler üniversitedeki internet bağlantısının iyileşip iyileşmediğini sordular.",
      ua: "Мо́лодь запита́ла, чи покра́щилося інтерне́т-з'єдна́ння в університе́ті.",
      uaPron: "MOlod zapıTAla, çı pokRAşçılosya interNET-zyedNANnya v universıTEti",
      correctIndex: 0,
      options: [
        {
          en: "Young people asked whether the internet connection had improved at the university.",
          pron: "yang Pİİpıl askt VEdır di İNtırnet kıNEKşın hed imPRUUVD et dı yuunıVÖÖRsıti",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "Young people asked did the internet connection improve at the university.",
          pron: "yang Pİİpıl askt did di İNtırnet kıNEKşın imPRUUV et dı yuunıVÖÖRsıti",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: 'did' yardımcı fiili atılır, araya 'whether' veya 'if' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "Young people asked the internet connection had improved at the university.",
          pron: "yang Pİİpıl askt di İNtırnet kıNEKşın hed imPRUUVD et dı yuunıVÖÖRsıti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi bulunmayan düz sorular aktarılırken araya 'whether' veya 'if' konulmalıdır."
        },
        {
          en: "Young people asked whether the internet connection improves at the university.",
          pron: "yang Pİİpıl askt VEdır di İNtırnet kıNEKşın imPRUUVZ et dı yuunıVÖÖRsıti",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked') olduğu için eylem 'had improved' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "Young people told whether the internet connection had improved at the university.",
          pron: "yang Pİİpıl tould VEdır di İNtırnet kıNEKşın hed imPRUUVD et dı yuunıVÖÖRsıti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told' değil 'asked' fiili kullanılır."
        }
      ],
      expTR: "Evet/Hayır soruları aktarılırken 'asked + whether / if + özne + had + V3' kalıbı kullanılır ve 'did' yardımcı fiili düşer.",
      expEN: "Report Yes/No questions with 'asked + whether / if + subject + past perfect', dropping 'did'.",
      expUA: "Загальні питання передаються за схемою 'asked + whether / if + підмет + Past Perfect', без 'did'."
    },
    {
      level: "B1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumsuz Uyarı (Negative Command: not to)",
      tr: "Yönetici bize toplantıda çok fazla enerji ve zaman harcamamamızı (israf etmememizi) söyledi.",
      ua: "Ме́неджер сказа́в нам не витрача́ти даре́мно ба́гато ене́ргії та ча́су на зу́стрічі.",
      uaPron: "MEnecır skaZAV nam ne vıtraÇAtı daREMno baHAto eNERhiyi ta ÇAsu na ZUStriçi",
      correctIndex: 2,
      options: [
        {
          en: "The manager told us to not waste too much energy and time at the meeting.",
          pron: "dı MEnıcır tould as tuu nat veyst tuu maç ENırci end taym et dı Mİİting",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda Yanlış Olumsuzluk Sırası: Olumsuz uyarılarda 'to not + V1' değil 'not to + V1' ('not to waste') yazılır."
        },
        {
          en: "The manager told us don't waste too much energy and time at the meeting.",
          pron: "dı MEnıcır tould as dount veyst tuu maç ENırci end taym et dı Mİİting",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı anlatımda doğrudan emir kipi ('don't') kullanılmaz; yerine 'not to + V1' yapısı getirilir."
        },
        {
          en: "The manager told us not to waste too much energy and time at the meeting.",
          pron: "dı MEnıcır tould as nat tuu veyst tuu maç ENırci end taym et dı Mİİting",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "The manager said us not to waste too much energy and time at the meeting.",
          pron: "dı MEnıcır sed as nat tuu veyst tuu maç ENırci end taym et dı Mİİting",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi nesnesi ('us') almaz; 'told us' kullanılmalıdır."
        },
        {
          en: "The manager told us not waste too much energy and time at the meeting.",
          pron: "dı MEnıcır tould as nat veyst tuu maç ENırci end taym et dı Mİİting",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: Olumsuz uyarıda 'not' kelimesinden sonra mutlaka 'to' edatı bulunmalıdır ('not to waste')."
        }
      ],
      expTR: "Olumsuz uyarı ve talimatlar 'told + kişi + not to + V1' kalıbıyla aktarılır.",
      expEN: "Negative warnings and instructions are reported using 'told + person + not to + base verb'.",
      expUA: "Заперечні застереження та вказівки передаються конструкцією 'told + особа + not to + початкове дієслово'."
    },
// ========================================================================
    // B1 SEVİYESİ SORULAR — PAKET 4 (SORULAR: 16 - 20 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Karar Bildirimi (Past Simple -> Past Perfect)",
      tr: "Takım arkadaşım bana tatilde koşu pistinde antrenman yapmaya karar verdiğini söyledi.",
      ua: "Моя́ това́ришка по кома́нді сказа́ла мені́, що вирі́шила тренува́тися на бігові́й дорі́жці під час відпу́стки.",
      uaPron: "moYA toVArışka po koMANdi skaZAla meNİ, şço VIrişıla trenuVAtısya na bihoVİY doRİJtşi pid ças vidPUSTkı",
      correctIndex: 1,
      options: [
        {
          en: "My teammate told she had decided to train on the running track during the vacation.",
          pron: "may TİİMmeyt tould şii hed diSAYdıd tuu treyn on dı RAning trek DYUring dı veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği ('me') mutlaka belirtilmelidir; 'told she...' kullanılamaz."
        },
        {
          en: "My teammate told me she had decided to train on the running track during the vacation.",
          pron: "may TİİMmeyt tould mii şii hed diSAYdıd tuu treyn on dı RAning trek DYUring dı veyKEYşın",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My teammate said me she had decided to train on the running track during the vacation.",
          pron: "may TİİMmeyt sed mii şii hed diSAYdıd tuu treyn on dı RAning trek DYUring dı veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz; kişi belirtilecekse 'told me' kullanılmalıdır."
        },
        {
          en: "My teammate told me she decides to train on the running track during the vacation.",
          pron: "may TİİMmeyt tould mii şii diSAYDZ tuu treyn on dı RAning trek DYUring dı veyKEYşın",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('told me') olduğu için karar eylemi 'had decided' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "My teammate asked me she had decided to train on the running track during the vacation.",
          pron: "may TİİMmeyt askt mii şii hed diSAYdıd tuu treyn on dı RAning trek DYUring dı veyKEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'asked' soru aktarırken kullanılır; düz bir karar cümlesini aktarırken 'told me' tercih edilir."
        }
      ],
      expTR: "Kişi belirterek geçmişte alınmış bir kararı aktarırken 'told + kişi + Özne + had + V3' ('had decided') kalıbı kullanılır.",
      expEN: "Report a past decision with a listener using 'told + person + Subject + past perfect' ('had decided').",
      expUA: "Рішення у минулому із вказівкою співрозмовника передається структурою 'told + особа + Підмет + Past Perfect' ('had decided')."
    },
    {
      level: "B1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Olumsuz Neden Sorma (Reported Wh- Question: Why + Past Perfect)",
      tr: "Yerel sakinler mahalledeki gürültünün neden durmadığını sordular.",
      ua: "Місце́ві жи́телі запита́ли, чому́ шум у райо́ні не припини́вся.",
      uaPron: "misTSEvi JIteli zapıTAli, çoMU şum u raYOni ne prıpıNIVsya",
      correctIndex: 3,
      options: [
        {
          en: "Local residents asked why did the noise in the neighborhood not stop.",
          pron: "LOUkıl REzıdınts askt vay did dı noyz in dı NEYbırhud nat stap",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; özne + fiil sırası kurulur."
        },
        {
          en: "Local residents asked why the noise in the neighborhood does not stop.",
          pron: "LOUkıl REzıdınts askt vay dı noyz in dı NEYbırhud daz nat stap",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked') olduğu için eylem 'had not stopped' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "Local residents told why the noise in the neighborhood had not stopped.",
          pron: "LOUkıl REzıdınts tould vay dı noyz in dı NEYbırhud hed nat stapt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru cümlesi aktarılırken 'told' değil 'asked' fiili kullanılır."
        },
        {
          en: "Local residents asked why the noise in the neighborhood had not stopped.",
          pron: "LOUkıl REzıdınts askt vay dı noyz in dı NEYbırhud hed nat stapt",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "Local residents asked if why the noise in the neighborhood had not stopped.",
          pron: "LOUkıl REzıdınts askt if vay dı noyz in dı NEYbırhud hed nat stapt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'why' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        }
      ],
      expTR: "Olumsuz bir Wh- sorusu aktarılırken 'did' yardımcı fiili düşer, düz cümle sırası kurulur ve fiil 'had not + V3' ('had not stopped') biçimine kayar.",
      expEN: "In negative reported Wh- questions, drop 'did', use statement word order, and shift to 'had not + past participle' ('had not stopped').",
      expUA: "У заперечних непрямих спеціальних питаннях опускається 'did', вживається прямий порядок слів, а дієслово переходить у 'had not + V3' ('had not stopped')."
    },
    {
      level: "B1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Fatura ve Makbuz Ricası (Commands & Requests)",
      tr: "Meslektaşım benden faturalarımı ve makbuzlarımı kontrol etmemi rica etti.",
      ua: "Мій коле́га попроси́в мене́ переві́рити мої́ раху́нки та квита́нції.",
      uaPron: "miy koLEha poproSIV meNE pereVİrıtı moYİ raHUNkı ta kvıTANtsiyi",
      correctIndex: 0,
      options: [
        {
          en: "My colleague asked me to check my bills and receipts.",
          pron: "may KOliig askt mii tuu çek may bilz end riSİİTS",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "My colleague asked me check my bills and receipts.",
          pron: "may KOliig askt mii çek may bilz end riSİİTS",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: 'asked me' yapısından sonra fiilin önüne mutlaka 'to' mastar eki ('to check') getirilmelidir."
        },
        {
          en: "My colleague said me to check my bills and receipts.",
          pron: "may KOliig sed mii tuu çek may bilz end riSİİTS",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi zamiri ('me') almaz; rica aktarırken 'asked me' kullanılır."
        },
        {
          en: "My colleague asked that I checked my bills and receipts.",
          pron: "may KOliig askt det ay çekt may bilz end riSİİTS",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Rica aktarılırken 'that'li cümle yerine 'asked + kişi + to + V1' mastar yapısı kullanılır."
        },
        {
          en: "My colleague asked me to checked my bills and receipts.",
          pron: "may KOliig askt mii tuu çekt may bilz end riSİİTS",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil geçmiş zaman ('checked') değil yalın halde ('check') kullanılır."
        }
      ],
      expTR: "Olumlu ricalar aktarılırken 'asked + kişi + to + V1' kalıbı kullanılır ve fiil yalın halde kalır.",
      expEN: "Report polite requests with 'asked + person + to + base verb', keeping the verb in its base form.",
      expUA: "Ввічливі прохання передаються структурою 'asked + особа + to + інфінітив', де дієслово залишається в початковій формі."
    },
    {
      level: "B1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: whether + could)",
      tr: "Akrabam bana bisikleti almaya gücümün yetip yetmeyeceğini sordu.",
      ua: "Мій ро́дич запита́в мене́, чи змо́жу я дозво́лити собі́ велосипе́д.",
      uaPron: "miy ROdıç zapıTAV meNE, çı ZMOju ya dozVOlıtı soBİ velosıPED",
      correctIndex: 4,
      options: [
        {
          en: "My relative asked me could I afford the bicycle.",
          pron: "may RElıtıv askt mii kud ay ıFORD dı BAYsıkıl",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'could' özneden ('I') önce bırakılmaz; 'whether I could' sırası kurulur."
        },
        {
          en: "My relative asked me I could afford the bicycle.",
          pron: "may RElıtıv askt mii ay kud ıFORD dı BAYsıkıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi bulunmayan düz sorular aktarılırken araya 'whether' veya 'if' konulmalıdır."
        },
        {
          en: "My relative asked me whether I can afford the bicycle.",
          pron: "may RElıtıv askt mii VEdır ay ken ıFORD dı BAYsıkıl",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için 'can' yardımcı fiili 'could' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "My relative told me whether I could afford the bicycle.",
          pron: "may RElıtıv tould mii VEdır ay kud ıFORD dı BAYsıkıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        },
        {
          en: "My relative asked me whether I could afford the bicycle.",
          pron: "may RElıtıv askt mii VEdır ay kud ıFORD dı BAYsıkıl",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        }
      ],
      expTR: "'Can' içeren Evet/Hayır soruları aktarılırken 'asked + kişi + whether / if + özne + could + V1' kalıbı kullanılır.",
      expEN: "Report Yes/No questions containing 'can' using 'asked + person + whether / if + subject + could + base verb'.",
      expUA: "Загальні питання з 'can' передаються за схемою 'asked + особа + whether / if + підмет + could + інфінітив'."
    },
    {
      level: "B1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Umut ve Paylaşım Bildirimi (hope -> hoped)",
      tr: "Antrenörüm spor salonunda deneyimi paylaşmayı umduğunu söyledi.",
      ua: "Мій тре́нер сказа́в, що сподіва́вся поділи́тися до́свідом у спортза́лі.",
      uaPron: "miy TREner skaZAV, şço spodiVAVsya podiLItısya DOSvidom u sportZAli",
      correctIndex: 2,
      options: [
        {
          en: "My coach told he hoped to share the experience at the gym.",
          pron: "may kouç tould hii houpt tuu şeer di ikSPİriıns et dı cim",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği belirtilmelidir; dinleyici yoksa 'said' kullanılır."
        },
        {
          en: "My coach said me he hoped to share the experience at the gym.",
          pron: "may kouç sed mii hii houpt tuu şeer di ikSPİriıns et dı cim",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "My coach said he hoped to share the experience at the gym.",
          pron: "may kouç sed hii houpt tuu şeer di ikSPİriıns et dı cim",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My coach said he hopes to share the experience at the gym.",
          pron: "may kouç sed hii houps tuu şeer di ikSPİriıns et dı cim",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için 'hopes' fiili 'hoped' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "My coach asked he hoped to share the experience at the gym.",
          pron: "may kouç askt hii houpt tuu şeer di ikSPİriıns et dı cim",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru sorulmadığı için 'asked' değil 'said' kullanılır."
        }
      ],
      expTR: "Dinleyici kişi belirtilmeden düz bir cümle aktarılırken 'said (that)' kullanılır ve 'hopes' geçmiş zamanda 'hoped' olur.",
      expEN: "When no listener is mentioned, report a statement with 'said (that)' and shift 'hopes' to 'hoped'.",
      expUA: "Коли співрозмовник не вказаний, вживається 'said (that)', а 'hopes' змінюється на минулий час 'hoped'."
    },
// ========================================================================
    // B1 SEVİYESİ SORULAR — PAKET 5 (SORULAR: 21 - 25 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumsuz Uyarı (Negative Command: not to)",
      tr: "İş arkadaşım bana kredi kartımı misafire ödünç vermememi söyledi.",
      ua: "Мій коле́га сказа́в мені́ не позича́ти мою́ креди́тну ка́ртку го́стеві.",
      uaPron: "miy KOUvöörkır -> miy koLEha skaZAV meNİ ne pozıÇAtı moYU kreDITnu KARTku HOStevi",
      correctIndex: 4,
      options: [
        {
          en: "My coworker told me to not lend my credit card to the guest.",
          pron: "may KOUvöörkır tould mii tuu nat lend may KREdıt kard tuu dı gest",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda Yanlış Olumsuzluk Sırası: Olumsuz uyarılarda 'to not + V1' değil 'not to + V1' ('not to lend') yazılır."
        },
        {
          en: "My coworker told me don't lend my credit card to the guest.",
          pron: "may KOUvöörkır tould mii dount lend may KREdıt kard tuu dı gest",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı anlatımda doğrudan emir kipi ('don't') kullanılmaz; yerine 'not to + V1' yapısı getirilir."
        },
        {
          en: "My coworker said me not to lend my credit card to the guest.",
          pron: "may KOUvöörkır sed mii nat tuu lend may KREdıt kard tuu dı gest",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi zamiri ('me') almaz; 'told me' kullanılmalıdır."
        },
        {
          en: "My coworker told me not lend my credit card to the guest.",
          pron: "may KOUvöörkır tould mii nat lend may KREdıt kard tuu dı gest",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: Olumsuz uyarıda 'not' kelimesinden sonra mutlaka 'to' edatı bulunmalıdır ('not to lend')."
        },
        {
          en: "My coworker told me not to lend my credit card to the guest.",
          pron: "may KOUvöörkır tould mii nat tuu lend may KREdıt kard tuu dı gest",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        }
      ],
      expTR: "Olumsuz uyarı ve tavsiyeler 'told + kişi + not to + V1' ('not to lend') kalıbıyla aktarılır.",
      expEN: "Negative warnings and advice are reported using 'told + person + not to + base verb' ('not to lend').",
      expUA: "Заперечні застереження та поради передаються конструкцією 'told + особа + not to + початкове дієслово' ('not to lend')."
    },
    {
      level: "B1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Yöntem Sorma (Reported Wh- Question: How + Past Perfect)",
      tr: "Gönüllü yolcuya kalabalıkta sırt çantasını nasıl bulduğunu sordu.",
      ua: "Волонте́р запита́в пасажи́ра, як він знайшо́в свій рюкза́к у на́товпі.",
      uaPron: "volonTER zapıTAV pasaJIra, yak vin znayŞOV sviy ryukZAK u NAtovpi",
      correctIndex: 0,
      options: [
        {
          en: "The volunteer asked the passenger how he had found his backpack in the crowd.",
          pron: "dı valınTİİR askt dı PEsıncır hau hii hed faund hiz BEKpek in dı kraud",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The volunteer asked the passenger how did he find his backpack in the crowd.",
          pron: "dı valınTİİR askt dı PEsıncır hau did hii faynd hiz BEKpek in dı kraud",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; özne + fiil sırası kurulur."
        },
        {
          en: "The volunteer asked the passenger how he finds his backpack in the crowd.",
          pron: "dı valınTİİR askt dı PEsıncır hau hii fayndz hiz BEKpek in dı kraud",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked') olduğu için geçmişteki eylem 'had found' olarak kaydırılmalıdır."
        },
        {
          en: "The volunteer told the passenger how he had found his backpack in the crowd.",
          pron: "dı valınTİİR tould dı PEsıncır hau hii hed faund hiz BEKpek in dı kraud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru cümlesi aktarılırken 'told' değil 'asked' fiili kullanılır."
        },
        {
          en: "The volunteer asked the passenger if how he had found his backpack in the crowd.",
          pron: "dı valınTİİR askt dı PEsıncır if hau hii hed faund hiz BEKpek in dı kraud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'how' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        }
      ],
      expTR: "'How' ile kurulan geçmiş zamanlı dolaylı sorularda 'did' yardımcı fiili düşer, düz cümle sırası kurulur ve fiil Past Perfect ('had found') biçimine kayar.",
      expEN: "In past reported 'how' questions, drop 'did', use statement word order, and shift the verb to the past perfect ('had found').",
      expUA: "У непрямих питаннях зі словом 'how' у минулому часі опускається 'did', вживається прямий порядок слів, а дієслово переходить у Past Perfect ('had found')."
    },
    {
      level: "B1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Kaza Bildirimi (Past Simple -> Past Perfect)",
      tr: "Ortağım bana dün dizüstü bilgisayar ekranını kırdığını söyledi.",
      ua: "Мій партне́р сказа́в мені́, що вчо́ра розби́в екра́н ноутбу́ка.",
      uaPron: "miy partNER skaZAV meNİ, şço VÇOra rozBIV ekRAN noutBUka",
      correctIndex: 2,
      options: [
        {
          en: "My partner told he had broken the laptop screen yesterday.",
          pron: "may PARTnır tould hii hed BROUkın dı LEPtap skriin YEstırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği ('me') mutlaka belirtilmelidir; 'told he...' kullanılamaz."
        },
        {
          en: "My partner said me he had broken the laptop screen yesterday.",
          pron: "may PARTnır sed mii hii hed BROUkın dı LEPtap skriin YEstırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz; kişi belirtilecekse 'told me' kullanılmalıdır."
        },
        {
          en: "My partner told me he had broken the laptop screen yesterday.",
          pron: "may PARTnır tould mii hii hed BROUkın dı LEPtap skriin YEstırdey",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My partner told me he breaks the laptop screen yesterday.",
          pron: "may PARTnır tould mii hii breyks dı LEPtap skriin YEstırdey",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('told me') olduğu için geçmişteki eylem 'had broken' olarak kaydırılmalıdır."
        },
        {
          en: "My partner asked me he had broken the laptop screen yesterday.",
          pron: "may PARTnır askt mii hii hed BROUkın dı LEPtap skriin YEstırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'asked' soru aktarırken kullanılır; düz bir olay cümlesini aktarırken 'told me' tercih edilir."
        }
      ],
      expTR: "Kişi belirterek geçmişte yaşanmış bir durumu aktarırken 'told + kişi + Özne + had + V3' ('had broken') kalıbı kullanılır.",
      expEN: "Report a past event with a listener using 'told + person + Subject + past perfect' ('had broken').",
      expUA: "Подія у минулому із вказівкою співрозмовника передається структурою 'told + особа + Підмет + Past Perfect' ('had broken')."
    },
    {
      level: "B1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: if + Past Perfect)",
      tr: "Yöneticim bana şirket için raporu bitirip bitirmediğimi sordu.",
      ua: "Мій ме́неджер запита́в мене́, чи закінчи́в я звіт для компа́нії.",
      uaPron: "miy MEnecır zapıTAV meNE, çı zakinÇIV ya zvit dlya komPAniyi",
      correctIndex: 1,
      options: [
        {
          en: "My manager asked me did I finish the report for the company.",
          pron: "may MEnıcır askt mii did ay Fİniş dı riPORT for dı KAMpıni",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır ve araya 'if' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "My manager asked me if I had finished the report for the company.",
          pron: "may MEnıcır askt mii if ay hed Fİnişt dı riPORT for dı KAMpıni",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "My manager asked me I had finished the report for the company.",
          pron: "may MEnıcır askt mii ay hed Fİnişt dı riPORT for dı KAMpıni",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi bulunmayan düz sorular aktarılırken araya 'if' veya 'whether' konulmalıdır."
        },
        {
          en: "My manager asked me if I finish the report for the company.",
          pron: "may MEnıcır askt mii if ay Fİniş dı riPORT for dı KAMpıni",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için geçmişteki eylem 'had finished' olarak kaydırılmalıdır."
        },
        {
          en: "My manager told me if I had finished the report for the company.",
          pron: "may MEnıcır tould mii if ay hed Fİnişt dı riPORT for dı KAMpıni",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        }
      ],
      expTR: "Evet/Hayır soruları aktarılırken 'asked + kişi + if + özne + had + V3' ('had finished') kalıbı kullanılır ve 'did' yardımcı fiili düşer.",
      expEN: "Report Yes/No questions with 'asked + person + if + subject + past perfect' ('had finished'), dropping 'did'.",
      expUA: "Загальні питання передаються за схемою 'asked + особа + if + підмет + Past Perfect' ('had finished'), без 'did'."
    },
    {
      level: "B1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Gelecek Eylem ve Zaman Kaydırma (will -> would)",
      tr: "Polis memuru fabrikayı ve sokağı arayacaklarını söyledi.",
      ua: "Офіце́р полі́ції сказа́в, що вони́ обшука́ють фа́брику та ву́лицю.",
      uaPron: "ofiTSER poLİtsiyi skaZAV, şço voNI obşuKAyut FABrıku ta VUlıtsyu",
      correctIndex: 3,
      options: [
        {
          en: "The police officer told they would search the factory and the street.",
          pron: "dı pıLİİS Ofisır tould dey vud söörç dı FEktıri end dı striit",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği belirtilmelidir; dinleyici yoksa 'said' kullanılır."
        },
        {
          en: "The police officer said me they would search the factory and the street.",
          pron: "dı pıLİİS Ofisır sed mii dey vud söörç dı FEktıri end dı striit",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "The police officer said they will search the factory and the street.",
          pron: "dı pıLİİS Ofisır sed dey vil söörç dı FEktıri end dı striit",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için 'will' yardımcı fiili 'would' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "The police officer said they would search the factory and the street.",
          pron: "dı pıLİİS Ofisır sed dey vud söörç dı FEktıri end dı striit",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "The police officer said they would searched the factory and the street.",
          pron: "dı pıLİİS Ofisır sed dey vud söörçt dı FEktıri end dı striit",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'would' yardımcı fiilinden sonra ana fiil ek almaz, yalın halde ('search') kalır."
        }
      ],
      expTR: "Dinleyici kişi belirtilmeden gelecek planı aktarılırken 'said + Özne + would + V1' kalıbı kullanılır ve fiil yalın kalır.",
      expEN: "Report future plans without a listener using 'said + Subject + would + base verb'.",
      expUA: "Майбутні плани без вказівки співрозмовника передаються структурою 'said + Підмет + would + інфінітив'."
    },
// ========================================================================
    // B1 SEVİYESİ SORULAR — PAKET 6 (SORULAR: 26 - 30 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: whether + Past Perfect)",
      tr: "Patronum bana tamircinin arabayı tamir edip etmediğini sordu.",
      ua: "Мій бос запита́в мене́, чи поремонтува́в меха́нік маши́ну.",
      uaPron: "miy bos zapıTAV meNE, çı poremontuVAV meHAnik maŞInu",
      correctIndex: 1,
      options: [
        {
          en: "My boss asked me did the mechanic repair the car.",
          pron: "may bos askt mii did dı mıKEnik riPEER dı kar",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; araya 'whether' veya 'if' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "My boss asked me whether the mechanic had repaired the car.",
          pron: "may bos askt mii VEdır dı mıKEnik hed riPEERD dı kar",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "My boss asked me the mechanic had repaired the car.",
          pron: "may bos askt mii dı mıKEnik hed riPEERD dı kar",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi bulunmayan düz sorular aktarılırken araya 'whether' veya 'if' konulmalıdır."
        },
        {
          en: "My boss asked me whether the mechanic repairs the car.",
          pron: "may bos askt mii VEdır dı mıKEnik riPEERZ dı kar",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için geçmişteki eylem 'had repaired' olarak kaydırılmalıdır."
        },
        {
          en: "My boss told me whether the mechanic had repaired the car.",
          pron: "may bos tould mii VEdır dı mıKEnik hed riPEERD dı kar",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        }
      ],
      expTR: "Evet/Hayır soruları aktarılırken 'asked + kişi + whether / if + özne + had + V3' ('had repaired') kalıbı kullanılır ve 'did' yardımcı fiili düşer.",
      expEN: "Report Yes/No questions with 'asked + person + whether / if + subject + past perfect' ('had repaired'), dropping 'did'.",
      expUA: "Загальні питання передаються за схемою 'asked + особа + whether / if + підмет + Past Perfect' ('had repaired'), без 'did'."
    },
    {
      level: "B1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumsuz Güvenlik Uyarısı (Negative Command: not to)",
      tr: "İtfaiyeci bize kalabalıkta köprüden geçmememizi söyledi.",
      ua: "Поже́жник сказа́в нам не перехо́дити міст у на́товпі.",
      uaPron: "poJEJnık skaZAV nam ne pereHOdıtı mist u NAtovpi",
      correctIndex: 4,
      options: [
        {
          en: "The firefighter told us to not cross the bridge in the crowd.",
          pron: "dı FAYırfaytır tould as tuu nat kroos dı bric in dı kraud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda Yanlış Olumsuzluk Sırası: Olumsuz uyarılarda 'to not + V1' değil 'not to + V1' ('not to cross') yazılır."
        },
        {
          en: "The firefighter told us don't cross the bridge in the crowd.",
          pron: "dı FAYırfaytır tould as dount kroos dı bric in dı kraud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı anlatımda doğrudan emir kipi ('don't') kullanılmaz; yerine 'not to + V1' yapısı getirilir."
        },
        {
          en: "The firefighter said us not to cross the bridge in the crowd.",
          pron: "dı FAYırfaytır sed as nat tuu kroos dı bric in dı kraud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi nesnesi ('us') almaz; 'told us' kullanılmalıdır."
        },
        {
          en: "The firefighter told us not cross the bridge in the crowd.",
          pron: "dı FAYırfaytır tould as nat kroos dı bric in dı kraud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: Olumsuz uyarıda 'not' kelimesinden sonra mutlaka 'to' edatı bulunmalıdır ('not to cross')."
        },
        {
          en: "The firefighter told us not to cross the bridge in the crowd.",
          pron: "dı FAYırfaytır tould as nat tuu kroos dı bric in dı kraud",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        }
      ],
      expTR: "Olumsuz güvenlik uyarıları ve emirler 'told + kişi + not to + V1' ('not to cross') kalıbıyla aktarılır.",
      expEN: "Negative safety warnings and commands are reported using 'told + person + not to + base verb' ('not to cross').",
      expUA: "Заперечні застереження та накази передаються конструкцією 'told + особа + not to + початкове дієслово' ('not to cross')."
    },
    {
      level: "B1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Tercih Bildirimi (prefer -> preferred)",
      tr: "Takım arkadaşım yüzme havuzunda antrenman yapmayı tercih ettiğini söyledi.",
      ua: "Моя́ това́ришка по кома́нді сказа́ла, що волі́є тренува́тися в басе́йні.",
      uaPron: "moYA toVArışka po koMANdi skaZAla, şço voLİye trenuVAtısya v baSEYni",
      correctIndex: 2,
      options: [
        {
          en: "My teammate told she preferred to train at the swimming pool.",
          pron: "may TİİMmeyt tould şii priFÖRD tuu treyn et dı SVİming puul",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği belirtilmelidir; dinleyici yoksa 'said' kullanılır."
        },
        {
          en: "My teammate said me she preferred to train at the swimming pool.",
          pron: "may TİİMmeyt sed mii şii priFÖRD tuu treyn et dı SVİming puul",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "My teammate said she preferred to train at the swimming pool.",
          pron: "may TİİMmeyt sed şii priFÖRD tuu treyn et dı SVİming puul",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My teammate said she prefers to train at the swimming pool.",
          pron: "may TİİMmeyt sed şii priFÖRZ tuu treyn et dı SVİming puul",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için 'prefers' fiili 'preferred' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "My teammate asked she preferred to train at the swimming pool.",
          pron: "may TİİMmeyt askt şii priFÖRD tuu treyn et dı SVİming puul",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru sorulmadığı için 'asked' değil 'said' kullanılır."
        }
      ],
      expTR: "Dinleyici kişi belirtilmeden tercih bildirilirken 'said (that)' kullanılır ve 'prefers' geçmiş zamanda 'preferred' olur.",
      expEN: "When no listener is mentioned, report a preference with 'said (that)' and shift 'prefers' back to 'preferred'.",
      expUA: "Коли співрозмовник не вказаний, вживається 'said (that)', а 'prefers' змінюється на минулий час 'preferred'."
    },
    {
      level: "B1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Zaman Sorma (Reported Wh- Question: When + would)",
      tr: "Müşteri tamircinin bisikleti ne zaman tamir edeceğini sordu.",
      ua: "Кліє́нт запита́в, коли́ меха́нік відремонту́є велосипе́д.",
      uaPron: "kliYENT zapıTAV, koLI meHAnik vidremonTUye velosıPED",
      correctIndex: 0,
      options: [
        {
          en: "The customer asked when the mechanic would repair the bicycle.",
          pron: "dı KAStımır askt ven dı mıKEnik vud riPEER dı BAYsıkıl",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The customer asked when would the mechanic repair the bicycle.",
          pron: "dı KAStımır askt ven vud dı mıKEnik riPEER dı BAYsıkıl",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'would' yardımcı fiili özneden ('the mechanic') önce bırakılmaz; düz cümle sırası kurulur."
        },
        {
          en: "The customer asked when the mechanic will repair the bicycle.",
          pron: "dı KAStımır askt ven dı mıKEnik vil riPEER dı BAYsıkıl",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked') olduğu için 'will' yardımcı fiili 'would' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "The customer told when the mechanic would repair the bicycle.",
          pron: "dı KAStımır tould ven dı mıKEnik vud riPEER dı BAYsıkıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru cümlesi aktarılırken 'told' değil 'asked' fiili kullanılır."
        },
        {
          en: "The customer asked if when the mechanic would repair the bicycle.",
          pron: "dı KAStımır askt if ven dı mıKEnik vud riPEER dı BAYsıkıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'when' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        }
      ],
      expTR: "Gelecek zamanlı ('will') bir Wh- sorusu aktarılırken soru kelimesinden sonra düz cümle sırası kurulur ve 'will' fiili 'would' biçimine kayar.",
      expEN: "In reported future Wh- questions, use statement word order after the question word and shift 'will' to 'would'.",
      expUA: "У непрямих майбутніх спеціальних питаннях після питального слова йде прямий порядок слів, а 'will' переходить у 'would'."
    },
    {
      level: "B1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Beklenti Bildirimi (expect -> expected)",
      tr: "Yerel sakinler şehir merkezindeki trafiğin iyileşmesini beklediklerini söylediler.",
      ua: "Місце́ві жи́телі сказа́ли, що очі́кують покра́щення ру́ху в це́нтрі мі́ста.",
      uaPron: "misTSEvi JIteli skaZAli, şço oÇİkuyut pokRAşçennya RUhu v TSENtri MİSta",
      correctIndex: 3,
      options: [
        {
          en: "Local residents told they expected the traffic to improve downtown.",
          pron: "LOUkıl REzıdınts tould dey ikSPEKtıd dı TREfik tuu imPRUUV DAUNtaun",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği belirtilmelidir; dinleyici yoksa 'said' kullanılır."
        },
        {
          en: "Local residents said me they expected the traffic to improve downtown.",
          pron: "LOUkıl REzıdınts sed mii dey ikSPEKtıd dı TREfik tuu imPRUUV DAUNtaun",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "Local residents said they expect the traffic to improve downtown.",
          pron: "LOUkıl REzıdınts sed dey ikSPEKT dı TREfik tuu imPRUUV DAUNtaun",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için 'expect' fiili 'expected' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "Local residents said they expected the traffic to improve downtown.",
          pron: "LOUkıl REzıdınts sed dey ikSPEKtıd dı TREfik tuu imPRUUV DAUNtaun",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "Local residents asked they expected the traffic to improve downtown.",
          pron: "LOUkıl REzıdınts askt dey ikSPEKtıd dı TREfik tuu imPRUUV DAUNtaun",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru sorulmadığı için 'asked' değil 'said' kullanılır."
        }
      ],
      expTR: "Dinleyici kişi belirtilmeden beklenti aktarılırken 'said (that)' kullanılır ve 'expect' geçmiş zamanda 'expected' olur.",
      expEN: "When no listener is mentioned, report an expectation with 'said (that)' and shift 'expect' back to 'expected'.",
      expUA: "Коли співрозмовник не вказаний, вживається 'said (that)', а 'expect' змінюється на минулий час 'expected'."
    },
// ========================================================================
    // B1 SEVİYESİ SORULAR — PAKET 7 (SORULAR: 31 - 35 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Toplumsal Yardım Ricası (Commands & Requests)",
      tr: "Gönüllü bizden kalabalıkta yerel sakinlere yardım etmemizi rica etti.",
      ua: "Волонте́р попроси́в нас допомогти́ місце́вим жи́телям у на́товпі.",
      uaPron: "volonTER poproSIV nas dopomohTI misTSEvım JItelyam u NAtovpi",
      correctIndex: 4,
      options: [
        {
          en: "The volunteer asked us help local residents in the crowd.",
          pron: "dı valınTİİR askt as help LOUkıl REzıdınts in dı kraud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: 'asked us' yapısından sonra fiilin önüne mutlaka 'to' mastar eki ('to help') getirilmelidir."
        },
        {
          en: "The volunteer said us to help local residents in the crowd.",
          pron: "dı valınTİİR sed as tuu help LOUkıl REzıdınts in dı kraud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi nesnesi ('us') almaz; rica aktarırken 'asked us' kullanılır."
        },
        {
          en: "The volunteer asked that we helped local residents in the crowd.",
          pron: "dı valınTİİR askt det vii helpt LOUkıl REzıdınts in dı kraud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Rica aktarılırken 'that'li cümle yerine 'asked + kişi + to + V1' mastar yapısı kullanılır."
        },
        {
          en: "The volunteer asked us to helped local residents in the crowd.",
          pron: "dı valınTİİR askt as tuu helpt LOUkıl REzıdınts in dı kraud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil geçmiş zaman ('helped') değil yalın halde ('help') kullanılır."
        },
        {
          en: "The volunteer asked us to help local residents in the crowd.",
          pron: "dı valınTİİR askt as tuu help LOUkıl REzıdınts in dı kraud",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        }
      ],
      expTR: "Olumlu ricalar aktarılırken 'asked + kişi + to + V1' kalıbı kullanılır ve fiil yalın halde kalır.",
      expEN: "Report polite requests with 'asked + person + to + base verb', keeping the verb in its base form.",
      expUA: "Ввічливі прохання передаються структурою 'asked + особа + to + інфінітив', де дієслово залишається в початковій формі."
    },
    {
      level: "B1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Açıklama Bildirimi (Past Simple -> Past Perfect)",
      tr: "İş arkadaşım bana gecikmenin nedenini açıkladığını söyledi.",
      ua: "Моя́ коле́га сказа́ла мені́, що поясни́ла причи́ну затри́мки.",
      uaPron: "moYA koLEha skaZAla meNİ, şço poyasNIla prıÇInu zatRIMkı",
      correctIndex: 2,
      options: [
        {
          en: "My coworker told she had explained the reason for the delay.",
          pron: "may KOUvöörkır tould şii hed ikSPLAYND dı Rİİzın for dı diLEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği ('me') mutlaka belirtilmelidir; 'told she...' kullanılamaz."
        },
        {
          en: "My coworker said me she had explained the reason for the delay.",
          pron: "may KOUvöörkır sed mii şii hed ikSPLAYND dı Rİİzın for dı diLEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz; kişi belirtilecekse 'told me' kullanılmalıdır."
        },
        {
          en: "My coworker told me she had explained the reason for the delay.",
          pron: "may KOUvöörkır tould mii şii hed ikSPLAYND dı Rİİzın for dı diLEY",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My coworker told me she explains the reason for the delay.",
          pron: "may KOUvöörkır tould mii şii ikSPLAYNZ dı Rİİzın for dı diLEY",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('told me') olduğu için geçmişteki eylem 'had explained' olarak kaydırılmalıdır."
        },
        {
          en: "My coworker asked me she had explained the reason for the delay.",
          pron: "may KOUvöörkır askt mii şii hed ikSPLAYND dı Rİİzın for dı diLEY",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'asked' soru aktarırken kullanılır; düz bir bilgi cümlesini aktarırken 'told me' tercih edilir."
        }
      ],
      expTR: "Kişi belirterek geçmişte tamamlanmış bir eylemi aktarırken 'told + kişi + Özne + had + V3' ('had explained') kalıbı kullanılır.",
      expEN: "Report a completed past action with a listener using 'told + person + Subject + past perfect' ('had explained').",
      expUA: "Завершена дія у минулому із вказівкою співрозмовника передається структурою 'told + особа + Підмет + Past Perfect' ('had explained')."
    },
    {
      level: "B1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Zaman Sorma (Reported Wh- Question: When + Past Perfect)",
      tr: "Müşteri bana banka hesabımı ne zaman kontrol ettiğimi sordu.",
      ua: "Кліє́нт запита́в мене́, коли́ я переві́рив свій ба́нківський раху́нок.",
      uaPron: "kliYENT zapıTAV meNE, koLI ya pereVİrıv sviy BANkivskıy raHUnok",
      correctIndex: 0,
      options: [
        {
          en: "The customer asked me when I had checked my bank account.",
          pron: "dı KAStımır askt mii ven ay hed çekt may benk ıKAUNT",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The customer asked me when did I check my bank account.",
          pron: "dı KAStımır askt mii ven did ay çek may benk ıKAUNT",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; özne + fiil sırası kurulur."
        },
        {
          en: "The customer asked me when I check my bank account.",
          pron: "dı KAStımır askt mii ven ay çek may benk ıKAUNT",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için geçmişteki eylem 'had checked' olarak kaydırılmalıdır."
        },
        {
          en: "The customer told me when I had checked my bank account.",
          pron: "dı KAStımır tould mii ven ay hed çekt may benk ıKAUNT",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        },
        {
          en: "The customer asked me if when I had checked my bank account.",
          pron: "dı KAStımır askt mii if ven ay hed çekt may benk ıKAUNT",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'when' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        }
      ],
      expTR: "'When' ile kurulan geçmiş zamanlı dolaylı sorularda 'did' yardımcı fiili düşer, düz cümle sırası kurulur ve fiil Past Perfect ('had checked') biçimine kayar.",
      expEN: "In past reported 'when' questions, drop 'did', use statement word order, and shift the verb to the past perfect ('had checked').",
      expUA: "У непрямих питаннях зі словом 'when' у минулому часі опускається 'did', вживається прямий порядок слів, а дієслово переходить у Past Perfect ('had checked')."
    },
    {
      level: "B1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Kazanç Hedefi ve Zaman Kaydırma (will -> would)",
      tr: "Ortağım yeni fabrikada iyi bir maaş kazanacağını söyledi.",
      ua: "Моя́ партне́рка сказа́ла, що заробля́тиме до́бру зарпла́ту на нові́й фа́бриці.",
      uaPron: "moYA partNERka skaZAla, şço zarobLYAtıme DOBru zarPLAtu na noVİY FABrıtsi",
      correctIndex: 3,
      options: [
        {
          en: "My partner told she would earn a good salary at the new factory.",
          pron: "may PARTnır tould şii vud öörn ı gud SElıri et dı nyuu FEktıri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği belirtilmelidir; dinleyici yoksa 'said' kullanılır."
        },
        {
          en: "My partner said me she would earn a good salary at the new factory.",
          pron: "may PARTnır sed mii şii vud öörn ı gud SElıri et dı nyuu FEktıri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "My partner said she will earn a good salary at the new factory.",
          pron: "may PARTnır sed şii vil öörn ı gud SElıri et dı nyuu FEktıri",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için 'will' yardımcı fiili 'would' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "My partner said she would earn a good salary at the new factory.",
          pron: "may PARTnır sed şii vud öörn ı gud SElıri et dı nyuu FEktıri",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My partner said she would earned a good salary at the new factory.",
          pron: "may PARTnır sed şii vud öörnd ı gud SElıri et dı nyuu FEktıri",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'would' yardımcı fiilinden sonra ana fiil ek almaz, yalın halde ('earn') kalır."
        }
      ],
      expTR: "Dinleyici kişi belirtilmeden gelecek beklentisi aktarılırken 'said + Özne + would + V1' kalıbı kullanılır ve fiil yalın kalır.",
      expEN: "Report future expectations without a listener using 'said + Subject + would + base verb'.",
      expUA: "Майбутні очікування без вказівки співрозмовника передаються структурою 'said + Підмет + would + інфінітив'."
    },
    {
      level: "B1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: if + Past Perfect)",
      tr: "Polis memuru bize köprüdeki kazayı fark edip etmediğimizi sordu.",
      ua: "Офіце́р полі́ції запита́в нас, чи помі́тили ми ава́рію на мосту́.",
      uaPron: "ofiTSER poLİtsiyi zapıTAV nas, çı poMİtıli mı aVAriyu na mosTU",
      correctIndex: 1,
      options: [
        {
          en: "The police officer asked us did we notice the accident on the bridge.",
          pron: "dı pıLİİS Ofisır askt as did vii NOUtıs di EKsıdınt on dı bric",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır ve araya 'if' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "The police officer asked us if we had noticed the accident on the bridge.",
          pron: "dı pıLİİS Ofisır askt as if vii hed NOUtıst di EKsıdınt on dı bric",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The police officer asked us we had noticed the accident on the bridge.",
          pron: "dı pıLİİS Ofisır askt as vii hed NOUtıst di EKsıdınt on dı bric",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi bulunmayan düz sorular aktarılırken araya 'if' veya 'whether' konulmalıdır."
        },
        {
          en: "The police officer asked us if we notice the accident on the bridge.",
          pron: "dı pıLİİS Ofisır askt as if vii NOUtıs di EKsıdınt on dı bric",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked us') olduğu için geçmişteki eylem 'had noticed' olarak kaydırılmalıdır."
        },
        {
          en: "The police officer told us if we had noticed the accident on the bridge.",
          pron: "dı pıLİİS Ofisır tould as if vii hed NOUtıst di EKsıdınt on dı bric",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told us' değil 'asked us' kullanılır."
        }
      ],
      expTR: "Evet/Hayır soruları aktarılırken 'asked + kişi + if + özne + had + V3' ('had noticed') kalıbı kullanılır ve 'did' yardımcı fiili düşer.",
      expEN: "Report Yes/No questions with 'asked + person + if + subject + past perfect' ('had noticed'), dropping 'did'.",
      expUA: "Загальні питання передаються за схемою 'asked + особа + if + підмет + Past Perfect' ('had noticed'), без 'did'."
    },
// ========================================================================
    // B1 SEVİYESİ SORULAR — PAKET 8 (SORULAR: 36 - 40 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Söz Verme ve Zaman Kaydırma (will -> would)",
      tr: "Meslektaşım bana üniversitedeki toplantıyı düzenleyeceğine söz verdi.",
      ua: "Моя́ коле́га пообіця́ла мені́, що організу́є зу́стріч в університе́ті.",
      uaPron: "moYA koLEha poobiTSYAla meNİ, şço orhaniZUye ZUStriç v universıTEti",
      correctIndex: 2,
      options: [
        {
          en: "My colleague promised she will organize the meeting at the university.",
          pron: "may KOliig PRAmıst şii vil ORgınayz dı Mİİting et dı yuunıVÖÖRsıti",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('promised') olduğu için 'will' yardımcı fiili 'would' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "My colleague told she would organize the meeting at the university.",
          pron: "may KOliig tould şii vud ORgınayz dı Mİİting et dı yuunıVÖÖRsıti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği belirtilmelidir; dinleyici yoksa 'promised' veya 'said' kullanılır."
        },
        {
          en: "My colleague promised me she would organize the meeting at the university.",
          pron: "may KOliig PRAmıst mii şii vud ORgınayz dı Mİİting et dı yuunıVÖÖRsıti",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My colleague said me she would organize the meeting at the university.",
          pron: "may KOliig sed mii şii vud ORgınayz dı Mİİting et dı yuunıVÖÖRsıti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "My colleague promised me she would organized the meeting at the university.",
          pron: "may KOliig PRAmıst mii şii vud ORgınayzd dı Mİİting et dı yuunıVÖÖRsıti",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'would' yardımcı fiilinden sonra ana fiil ek almaz, yalın halde ('organize') kalır."
        }
      ],
      expTR: "Geleceğe yönelik bir sözü aktarırken 'promised + kişi + Özne + would + V1' kalıbı kullanılır ve fiil yalın kalır.",
      expEN: "Report a future promise with a listener using 'promised + person + Subject + would + base verb'.",
      expUA: "Обіцянку на майбутнє із вказівкою співрозмовника передають структурою 'promised + особа + Підмет + would + інфінітив'."
    },
    {
      level: "B1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Neden Sorma (Reported Wh- Question: Why + Past Perfect)",
      tr: "Yolcu şoföre neden otoyolu seçtiğini sordu.",
      ua: "Пасажи́р запита́в воді́я, чому́ він обра́в шосе́.",
      uaPron: "pasaJIR zapıTAV voDİya, çoMU vin obRAV şoSE",
      correctIndex: 4,
      options: [
        {
          en: "The passenger asked the driver why did he choose the highway.",
          pron: "dı PEsıncır askt dı DRAYvır vay did hii çuuz dı HAYvey",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; özne + fiil sırası kurulur."
        },
        {
          en: "The passenger asked the driver why he chooses the highway.",
          pron: "dı PEsıncır askt dı DRAYvır vay hii ÇUUzız dı HAYvey",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked') olduğu için geçmişteki eylem 'had chosen' olarak kaydırılmalıdır."
        },
        {
          en: "The passenger told the driver why he had chosen the highway.",
          pron: "dı PEsıncır tould dı DRAYvır vay hii hed ÇOUzın dı HAYvey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru cümlesi aktarılırken 'told' değil 'asked' fiili kullanılır."
        },
        {
          en: "The passenger asked the driver if why he had chosen the highway.",
          pron: "dı PEsıncır askt dı DRAYvır if vay hii hed ÇOUzın dı HAYvey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'why' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        },
        {
          en: "The passenger asked the driver why he had chosen the highway.",
          pron: "dı PEsıncır askt dı DRAYvır vay hii hed ÇOUzın dı HAYvey",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        }
      ],
      expTR: "'Why' ile kurulan geçmiş zamanlı dolaylı sorularda 'did' yardımcı fiili düşer, düz cümle sırası kurulur ve fiil Past Perfect ('had chosen') biçimine kayar.",
      expEN: "In past reported 'why' questions, drop 'did', use statement word order, and shift the verb to the past perfect ('had chosen').",
      expUA: "У непрямих питаннях зі словом 'why' у минулому часі опускається 'did', вживається прямий порядок слів, а дієслово переходить у Past Perfect ('had chosen')."
    },
    {
      level: "B1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumsuz Tavsiye (Negative Command: not to)",
      tr: "Antrenörüm bize sonuç hakkında endişelenmememizi söyledi.",
      ua: "Мій тре́нер сказа́в нам не хвилюва́тися че́рез результа́т.",
      uaPron: "miy TREner skaZAV nam ne hvılyuVAtısya ÇErez rezulTAT",
      correctIndex: 0,
      options: [
        {
          en: "My coach told us not to worry about the result.",
          pron: "may kouç tould as nat tuu VÖri ıBAUT dı riZALT",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "My coach told us to not worry about the result.",
          pron: "may kouç tould as tuu nat VÖri ıBAUT dı riZALT",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda Yanlış Olumsuzluk Sırası: Olumsuz uyarılarda 'to not + V1' değil 'not to + V1' ('not to worry') yazılır."
        },
        {
          en: "My coach told us don't worry about the result.",
          pron: "may kouç tould as dount VÖri ıBAUT dı riZALT",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı anlatımda doğrudan emir kipi ('don't') kullanılmaz; yerine 'not to + V1' yapısı getirilir."
        },
        {
          en: "My coach said us not to worry about the result.",
          pron: "may kouç sed as nat tuu VÖri ıBAUT dı riZALT",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi nesnesi ('us') almaz; 'told us' kullanılmalıdır."
        },
        {
          en: "My coach told us not worry about the result.",
          pron: "may kouç tould as nat VÖri ıBAUT dı riZALT",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: Olumsuz uyarıda 'not' kelimesinden sonra mutlaka 'to' edatı bulunmalıdır ('not to worry')."
        }
      ],
      expTR: "Olumsuz uyarı ve tavsiyeler 'told + kişi + not to + V1' ('not to worry') kalıbıyla aktarılır.",
      expEN: "Negative warnings and advice are reported using 'told + person + not to + base verb' ('not to worry').",
      expUA: "Заперечні застереження та поради передаються конструкцією 'told + особа + not to + початкове дієслово' ('not to worry')."
    },
    {
      level: "B1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: if + Past Perfect)",
      tr: "Yöneticim bana seçimi patronumla tartışıp tartışmadığımı sordu.",
      ua: "Мій ме́неджер запита́в мене́, чи обговори́в я цей ви́бір зі свої́м бо́сом.",
      uaPron: "miy MEnecır zapıTAV meNE, çı obhovoRIV ya tsey VIbir zi svoYİM BOsom",
      correctIndex: 3,
      options: [
        {
          en: "My manager asked me did I discuss the choice with my boss.",
          pron: "may MEnıcır askt mii did ay dıSKAS dı çoys viθ may bos",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır ve araya 'if' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "My manager asked me I had discussed the choice with my boss.",
          pron: "may MEnıcır askt mii ay hed dıSKAST dı çoys viθ may bos",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi bulunmayan düz sorular aktarılırken araya 'if' veya 'whether' konulmalıdır."
        },
        {
          en: "My manager asked me if I discuss the choice with my boss.",
          pron: "may MEnıcır askt mii if ay dıSKAS dı çoys viθ may bos",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için geçmişteki eylem 'had discussed' olarak kaydırılmalıdır."
        },
        {
          en: "My manager asked me if I had discussed the choice with my boss.",
          pron: "may MEnıcır askt mii if ay hed dıSKAST dı çoys viθ may bos",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "My manager told me if I had discussed the choice with my boss.",
          pron: "may MEnıcır tould mii if ay hed dıSKAST dı çoys viθ may bos",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        }
      ],
      expTR: "Evet/Hayır soruları aktarılırken 'asked + kişi + if + özne + had + V3' ('had discussed') kalıbı kullanılır ve 'did' yardımcı fiili düşer.",
      expEN: "Report Yes/No questions with 'asked + person + if + subject + past perfect' ('had discussed'), dropping 'did'.",
      expUA: "Загальні питання передаються за схемою 'asked + особа + if + підмет + Past Perfect' ('had discussed'), без 'did'."
    },
    {
      level: "B1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Eşya Bulma Bildirimi (Past Simple -> Past Perfect)",
      tr: "Akrabam sırt çantasında bir el feneri ve bir pil bulduğunu söyledi.",
      ua: "Моя́ ро́дичка сказа́ла, що знайшла́ ліхта́рик і батаре́йку в рюкзаку́.",
      uaPron: "moYA ROdıçka skaZAla, şço znayŞLA lihTArık i bataREYku v ryukzaKU",
      correctIndex: 1,
      options: [
        {
          en: "My relative told she had found a flashlight and a battery in the backpack.",
          pron: "may RElıtıv tould şii hed faund ı FLEŞlayt end ı BEtıri in dı BEKpek",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği belirtilmelidir; dinleyici yoksa 'said' kullanılır."
        },
        {
          en: "My relative said she had found a flashlight and a battery in the backpack.",
          pron: "may RElıtıv sed şii hed faund ı FLEŞlayt end ı BEtıri in dı BEKpek",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My relative said me she had found a flashlight and a battery in the backpack.",
          pron: "may RElıtıv sed mii şii hed faund ı FLEŞlayt end ı BEtıri in dı BEKpek",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "My relative said she finds a flashlight and a battery in the backpack.",
          pron: "may RElıtıv sed şii fayndz ı FLEŞlayt end ı BEtıri in dı BEKpek",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için geçmişteki eylem 'had found' olarak kaydırılmalıdır."
        },
        {
          en: "My relative asked she had found a flashlight and a battery in the backpack.",
          pron: "may RElıtıv askt şii hed faund ı FLEŞlayt end ı BEtıri in dı BEKpek",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru sorulmadığı için 'asked' değil 'said' kullanılır."
        }
      ],
      expTR: "Dinleyici kişi belirtilmeden geçmişte gerçekleşmiş bir eylemi aktarırken 'said + Özne + had + V3' ('had found') kalıbı kullanılır.",
      expEN: "When no listener is mentioned, report a past event using 'said + Subject + past perfect' ('had found').",
      expUA: "Коли співрозмовник не вказаний, минула подія передається структурою 'said + Підмет + Past Perfect' ('had found')."
    },
// ========================================================================
    // B1 SEVİYESİ SORULAR — PAKET 9 (SORULAR: 41 - 45 / HEDEF: 50)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Olumsuz Güvenlik Uyarısı (Negative Command: not to)",
      tr: "İtfaiyeci yolculara kalabalıkta beklememelerini söyledi.",
      ua: "Поже́жник сказа́в пасажи́рам не чека́ти в на́товпі.",
      uaPron: "poJEJnık skaZAV pasaJIram ne çeKAtı v NAtovpi",
      correctIndex: 4,
      options: [
        {
          en: "The firefighter told the passengers to not wait in the crowd.",
          pron: "dı FAYırfaytır tould dı PEsıncırz tuu nat veyt in dı kraud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda Yanlış Olumsuzluk Sırası: Olumsuz uyarılarda 'to not + V1' değil 'not to + V1' ('not to wait') yazılır."
        },
        {
          en: "The firefighter told the passengers don't wait in the crowd.",
          pron: "dı FAYırfaytır tould dı PEsıncırz dount veyt in dı kraud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Dolaylı anlatımda doğrudan emir kipi ('don't') kullanılmaz; yerine 'not to + V1' yapısı getirilir."
        },
        {
          en: "The firefighter said the passengers not to wait in the crowd.",
          pron: "dı FAYırfaytır sed dı PEsıncırz nat tuu veyt in dı kraud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi nesnesi ('the passengers') almaz; 'told the passengers' kullanılmalıdır."
        },
        {
          en: "The firefighter told the passengers not wait in the crowd.",
          pron: "dı FAYırfaytır tould dı PEsıncırz nat veyt in dı kraud",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: Olumsuz uyarıda 'not' kelimesinden sonra mutlaka 'to' edatı bulunmalıdır ('not to wait')."
        },
        {
          en: "The firefighter told the passengers not to wait in the crowd.",
          pron: "dı FAYırfaytır tould dı PEsıncırz nat tuu veyt in dı kraud",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        }
      ],
      expTR: "Olumsuz güvenlik uyarıları ve emirler 'told + kişi + not to + V1' ('not to wait') kalıbıyla aktarılır.",
      expEN: "Negative safety warnings and commands are reported using 'told + person + not to + base verb' ('not to wait').",
      expUA: "Заперечні застереження та накази передаються конструкцією 'told + особа + not to + початкове дієслово' ('not to wait')."
    },
    {
      level: "B1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Yer Sorma (Reported Wh- Question: Where + Past Perfect)",
      tr: "Patronum bana iş arkadaşımın sözleşmeyi nereye koyduğunu sordu.",
      ua: "Мій бос запита́в мене́, куди́ мій коле́га покла́в контра́кт.",
      uaPron: "miy bos zapıTAV meNE, kuDI miy koLEha pokLAV konTRAKT",
      correctIndex: 0,
      options: [
        {
          en: "My boss asked me where my coworker had put the contract.",
          pron: "may bos askt mii veer may KOUvöörkır hed put dı KONtrekt",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "My boss asked me where did my coworker put the contract.",
          pron: "may bos askt mii veer did may KOUvöörkır put dı KONtrekt",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; özne + fiil sırası kurulur."
        },
        {
          en: "My boss asked me where my coworker puts the contract.",
          pron: "may bos askt mii veer may KOUvöörkır puts dı KONtrekt",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için geçmişteki eylem 'had put' olarak kaydırılmalıdır."
        },
        {
          en: "My boss told me where my coworker had put the contract.",
          pron: "may bos tould mii veer may KOUvöörkır hed put dı KONtrekt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        },
        {
          en: "My boss asked me if where my coworker had put the contract.",
          pron: "may bos askt mii if veer may KOUvöörkır hed put dı KONtrekt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'where' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        }
      ],
      expTR: "'Where' ile kurulan geçmiş zamanlı dolaylı sorularda 'did' yardımcı fiili düşer, düz cümle sırası kurulur ve fiil Past Perfect ('had put') biçimine kayar.",
      expEN: "In past reported 'where' questions, drop 'did', use statement word order, and shift the verb to the past perfect ('had put').",
      expUA: "У непрямих питаннях зі словом 'where' у минулому часі опускається 'did', вживається прямий порядок слів, а дієслово переходить у Past Perfect ('had put')."
    },
    {
      level: "B1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Farkındalık Bildirimi (Past Simple -> Past Perfect)",
      tr: "Takım arkadaşım bana oyundan sonra hatasını fark ettiğini söyledi.",
      ua: "Мій това́риш по кома́нді сказа́в мені́, що усвідо́мив свою́ поми́лку пі́сля гри.",
      uaPron: "miy toVArış po koMANdi skaZAV meNİ, şço usviDOmıv svoYU poMIlku PİSlya hrı",
      correctIndex: 3,
      options: [
        {
          en: "My teammate told he had realized his mistake after the game.",
          pron: "may TİİMmeyt tould hii hed Rİİılayzd hiz mıSTEYK EFtır dı geym",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği ('me') mutlaka belirtilmelidir; 'told he...' kullanılamaz."
        },
        {
          en: "My teammate said me he had realized his mistake after the game.",
          pron: "may TİİMmeyt sed mii hii hed Rİİılayzd hiz mıSTEYK EFtır dı geym",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz; kişi belirtilecekse 'told me' kullanılmalıdır."
        },
        {
          en: "My teammate told me he realizes his mistake after the game.",
          pron: "may TİİMmeyt tould mii hii Rİİılayzız hiz mıSTEYK EFtır dı geym",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('told me') olduğu için geçmişteki eylem 'had realized' olarak kaydırılmalıdır."
        },
        {
          en: "My teammate told me he had realized his mistake after the game.",
          pron: "may TİİMmeyt tould mii hii hed Rİİılayzd hiz mıSTEYK EFtır dı geym",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My teammate asked me he had realized his mistake after the game.",
          pron: "may TİİMmeyt askt mii hii hed Rİİılayzd hiz mıSTEYK EFtır dı geym",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'asked' soru aktarırken kullanılır; düz bir bilgi cümlesini aktarırken 'told me' tercih edilir."
        }
      ],
      expTR: "Kişi belirterek geçmişte gerçekleşmiş bir durumu aktarırken 'told + kişi + Özne + had + V3' ('had realized') kalıbı kullanılır.",
      expEN: "Report a past realization with a listener using 'told + person + Subject + past perfect' ('had realized').",
      expUA: "Усвідомлення у минулому із вказівкою співрозмовника передається структурою 'told + особа + Підмет + Past Perfect' ('had realized')."
    },
    {
      level: "B1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: whether + Simple Past)",
      tr: "Tamirci müşterinin bisiklete sahip olup olmadığını sordu.",
      ua: "Меха́нік запита́в, чи володі́є кліє́нт цим велосипе́дом.",
      uaPron: "meHAnik zapıTAV, çı voloDİye kliYENT tsım velosıPEdom",
      correctIndex: 1,
      options: [
        {
          en: "The mechanic asked did the customer own the bicycle.",
          pron: "dı mıKEnik askt did dı KAStımır oun dı BAYsıkıl",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; araya 'whether' veya 'if' getirilerek düz cümle sırası kurulur."
        },
        {
          en: "The mechanic asked whether the customer owned the bicycle.",
          pron: "dı mıKEnik askt VEdır dı KAStımır ound dı BAYsıkıl",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "The mechanic asked the customer owned the bicycle.",
          pron: "dı mıKEnik askt dı KAStımır ound dı BAYsıkıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi bulunmayan düz sorular aktarılırken araya 'whether' veya 'if' konulmalıdır."
        },
        {
          en: "The mechanic asked whether the customer owns the bicycle.",
          pron: "dı mıKEnik askt VEdır dı KAStımır ounz dı BAYsıkıl",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked') olduğu için 'owns' fiili 'owned' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "The mechanic told whether the customer owned the bicycle.",
          pron: "dı mıKEnik tould VEdır dı KAStımır ound dı BAYsıkıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told' değil 'asked' fiili kullanılır."
        }
      ],
      expTR: "Geniş zamanlı bir Evet/Hayır sorusu aktarılırken 'asked + whether / if + özne + V2' ('owned') kalıbı kullanılır ve 'does/did' yardımcı fiili düşer.",
      expEN: "Report present Yes/No questions with 'asked + whether / if + subject + past verb' ('owned'), dropping 'does/did'.",
      expUA: "Загальні питання у теперішньому часі передаються за схемою 'asked + whether / if + підмет + минулий час' ('owned'), без 'does/did'."
    },
    {
      level: "B1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Gelecek Hedefi ve Zaman Kaydırma (will -> would)",
      tr: "Gençler gelecek için yeni alışkanlıklar geliştireceklerini söylediler.",
      ua: "Мо́лодь сказа́ла, що розви́не нові́ зви́чки для майбу́тнього.",
      uaPron: "MOlod skaZAla, şço rozVIne noVİ ZVIçkı dlya mayBUTnyoho",
      correctIndex: 2,
      options: [
        {
          en: "Young people told they would develop new habits for the future.",
          pron: "yang Pİİpıl tould dey vud dıVElıp nyuu HEbıts for dı FYUUçır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği belirtilmelidir; dinleyici yoksa 'said' kullanılır."
        },
        {
          en: "Young people said they will develop new habits for the future.",
          pron: "yang Pİİpıl sed dey vil dıVElıp nyuu HEbıts for dı FYUUçır",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için 'will' yardımcı fiili 'would' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "Young people said they would develop new habits for the future.",
          pron: "yang Pİİpıl sed dey vud dıVElıp nyuu HEbıts for dı FYUUçır",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "Young people said me they would develop new habits for the future.",
          pron: "yang Pİİpıl sed mii dey vud dıVElıp nyuu HEbıts for dı FYUUçır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "Young people said they would developed new habits for the future.",
          pron: "yang Pİİpıl sed dey vud dıVElıpt nyuu HEbıts for dı FYUUçır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'would' yardımcı fiilinden sonra ana fiil ek almaz, yalın halde ('develop') kalır."
        }
      ],
      expTR: "Dinleyici kişi belirtilmeden gelecek hedefi aktarılırken 'said + Özne + would + V1' kalıbı kullanılır ve fiil yalın kalır.",
      expEN: "Report future goals without a listener using 'said + Subject + would + base verb'.",
      expUA: "Майбутні цілі без вказівки співрозмовника передаються структурою 'said + Підмет + would + інфінітив'."
    },
// ========================================================================
    // B1 SEVİYESİ SORULAR — PAKET 10 (SORULAR: 46 - 50 / HEDEF: 50 - TAMAMLANDI)
    // ========================================================================
    {
      level: "B1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Çözüm Yöntemi Sorma (Reported Wh- Question: How + Past Perfect)",
      tr: "Yöneticim bana müşteriyle ilgili sorunu nasıl çözdüğümü sordu.",
      ua: "Мій ме́неджер запита́в мене́, як я вирі́шив пробле́му з кліє́нтом.",
      uaPron: "miy MEnecır zapıTAV meNE, yak ya VIrişıv probLEmu z kliYENtom",
      correctIndex: 1,
      options: [
        {
          en: "My manager asked me how did I solve the problem with the customer.",
          pron: "may MEnıcır askt mii hau did ay solv dı PROBlım viθ dı KAStımır",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'did' yardımcı fiili atılır; özne + fiil sırası kurulur."
        },
        {
          en: "My manager asked me how I had solved the problem with the customer.",
          pron: "may MEnıcır askt mii hau ay hed solvd dı PROBlım viθ dı KAStımır",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        },
        {
          en: "My manager asked me how I solve the problem with the customer.",
          pron: "may MEnıcır askt mii hau ay solv dı PROBlım viθ dı KAStımır",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için geçmişteki eylem 'had solved' olarak kaydırılmalıdır."
        },
        {
          en: "My manager told me how I had solved the problem with the customer.",
          pron: "may MEnıcır tould mii hau ay hed solvd dı PROBlım viθ dı KAStımır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Bir soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        },
        {
          en: "My manager asked me if how I had solved the problem with the customer.",
          pron: "may MEnıcır askt mii if hau ay hed solvd dı PROBlım viθ dı KAStımır",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'how' soru kelimesi varken önüne ayrıca 'if' bağlacı getirilmez."
        }
      ],
      expTR: "'How' ile kurulan geçmiş zamanlı dolaylı sorularda 'did' yardımcı fiili düşer, düz cümle sırası kurulur ve fiil Past Perfect ('had solved') biçimine kayar.",
      expEN: "In past reported 'how' questions, drop 'did', use statement word order, and shift the verb to the past perfect ('had solved').",
      expUA: "У непрямих питаннях зі словом 'how' у минулому часі опускається 'did', вживається прямий порядок слів, а дієслово переходить у Past Perfect ('had solved')."
    },
    {
      level: "B1",
      sentenceType: "COMMAND",
      category: "Emir ve Rica Aktarımı - Güvenlik Talimatı (Commands & Requests)",
      tr: "Polis memuru yolculara güvenlik kurallarına uymalarını söyledi.",
      ua: "Офіце́р полі́ції сказа́в пасажи́рам дотри́муватися пра́вил безпе́ки.",
      uaPron: "ofiTSER poLİtsiyi skaZAV pasaJIram dotRImuvatısya PRAvıl bezPEkı",
      correctIndex: 3,
      options: [
        {
          en: "The police officer told the passengers follow the safety rules.",
          pron: "dı pıLİİS Ofisır tould dı PEsıncırz FOlou dı SEYFti ruulz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve Ricalarda 'to' Eksikliği: 'told + kişi' yapısından sonra fiilin önüne mutlaka 'to' mastar eki ('to follow') getirilmelidir."
        },
        {
          en: "The police officer said the passengers to follow the safety rules.",
          pron: "dı pıLİİS Ofisır sed dı PEsıncırz tuu FOlou dı SEYFti ruulz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' doğrudan kişi nesnesi ('the passengers') almaz; talimat aktarırken 'told the passengers' kullanılır."
        },
        {
          en: "The police officer told that the passengers followed the safety rules.",
          pron: "dı pıLİİS Ofisır tould det dı PEsıncırz FOloud dı SEYFti ruulz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Emir ve talimat aktarılırken 'that'li cümle yerine 'told + kişi + to + V1' mastar yapısı kullanılır."
        },
        {
          en: "The police officer told the passengers to follow the safety rules.",
          pron: "dı pıLİİS Ofisır tould dı PEsıncırz tuu FOlou dı SEYFti ruulz",
          tag: "Command / Request",
          tagClass: "kt-command",
          whyNotTR: ""
        },
        {
          en: "The police officer told the passengers to followed the safety rules.",
          pron: "dı pıLİİS Ofisır tould dı PEsıncırz tuu FOloud dı SEYFti ruulz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra fiil geçmiş zaman ('followed') değil yalın halde ('follow') kullanılır."
        }
      ],
      expTR: "Olumlu emir ve güvenlik talimatları 'told + kişi + to + V1' ('to follow') kalıbıyla aktarılır ve fiil yalın halde kalır.",
      expEN: "Report positive commands and safety instructions with 'told + person + to + base verb' ('to follow').",
      expUA: "Стверджувальні накази та інструкції з безпеки передаються структурою 'told + особа + to + інфінітив' ('to follow')."
    },
    {
      level: "B1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Unutulan Eşya Bildirimi (Past Simple -> Past Perfect)",
      tr: "Akrabam dün cüzdanını ve anahtarlarını evde unuttuğunu söyledi.",
      ua: "Моя́ ро́дичка сказа́ла, що вчо́ра забу́ла свій гамане́ць і ключі́ вдо́ма.",
      uaPron: "moYA ROdıçka skaZAla, şço VÇOra zaBUla sviy hamaNETS i klyuÇİ VDOma",
      correctIndex: 0,
      options: [
        {
          en: "My relative said she had forgotten her wallet and keys at home yesterday.",
          pron: "may RElıtıv sed şii hed forGATn hör VOlIt end kiiz et houm YEstırdey",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "My relative told she had forgotten her wallet and keys at home yesterday.",
          pron: "may RElıtıv tould şii hed forGATn hör VOlIt end kiiz et houm YEstırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği belirtilmelidir; dinleyici yoksa 'said' kullanılır."
        },
        {
          en: "My relative said me she had forgotten her wallet and keys at home yesterday.",
          pron: "may RElıtıv sed mii şii hed forGATn hör VOlIt end kiiz et houm YEstırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz."
        },
        {
          en: "My relative said she forgets her wallet and keys at home yesterday.",
          pron: "may RElıtıv sed şii forGETS hör VOlIt end kiiz et houm YEstırdey",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('said') olduğu için geçmişteki eylem 'had forgotten' olarak kaydırılmalıdır."
        },
        {
          en: "My relative asked she had forgotten her wallet and keys at home yesterday.",
          pron: "may RElıtıv askt şii hed forGATn hör VOlIt end kiiz et houm YEstırdey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru sorulmadığı için 'asked' değil 'said' kullanılır."
        }
      ],
      expTR: "Dinleyici kişi belirtilmeden geçmişte gerçekleşmiş bir olayı aktarırken 'said + Özne + had + V3' ('had forgotten') kalıbı kullanılır.",
      expEN: "When no listener is mentioned, report a past event using 'said + Subject + past perfect' ('had forgotten').",
      expUA: "Коли співрозмовник не вказаний, минула подія передається структурою 'said + Підмет + Past Perfect' ('had forgotten')."
    },
    {
      level: "B1",
      sentenceType: "QUESTION",
      category: "Dolaylı Soru - Evet/Hayır Sorusu (Reported Yes/No Question: whether + could)",
      tr: "Meslektaşım bana toplantıdan önce sözleşmeyi imzalayıp imzalayamayacağımı sordu.",
      ua: "Мій коле́га запита́в мене́, чи змо́жу я підписа́ти контра́кт пе́ред зу́стріччю.",
      uaPron: "miy koLEha zapıTAV meNE, çı ZMOju ya pidpıSAtı konTRAKT PEred ZUStriççyu",
      correctIndex: 4,
      options: [
        {
          en: "My colleague asked me could I sign the contract before the meeting.",
          pron: "may KOliig askt mii kud ay sayn dı KONtrekt biFOOR dı Mİİting",
          tag: "Soru Sırası Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Aktarılan Sorularda Devrik Soru Sırası Tuzağı: Dolaylı sorularda 'could' özneden ('I') önce bırakılmaz; 'whether I could' sırası kurulur."
        },
        {
          en: "My colleague asked me I could sign the contract before the meeting.",
          pron: "may KOliig askt mii ay kud sayn dı KONtrekt biFOOR dı Mİİting",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Evet/Hayır Sorularında 'if / whether' Eksikliği: Soru kelimesi bulunmayan düz sorular aktarılırken araya 'whether' veya 'if' konulmalıdır."
        },
        {
          en: "My colleague asked me whether I can sign the contract before the meeting.",
          pron: "may KOliig askt mii VEdır ay ken sayn dı KONtrekt biFOOR dı Mİİting",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('asked me') olduğu için 'can' yardımcı fiili 'could' olarak geçmişe kaydırılmalıdır."
        },
        {
          en: "My colleague told me whether I could sign the contract before the meeting.",
          pron: "may KOliig tould mii VEdır ay kud sayn dı KONtrekt biFOOR dı Mİİting",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Soru cümlesi aktarılırken 'told me' değil 'asked me' kullanılır."
        },
        {
          en: "My colleague asked me whether I could sign the contract before the meeting.",
          pron: "may KOliig askt mii VEdır ay kud sayn dı KONtrekt biFOOR dı Mİİting",
          tag: "Reported Question (Soru)",
          tagClass: "kt-question",
          whyNotTR: ""
        }
      ],
      expTR: "'Can' içeren Evet/Hayır soruları aktarılırken 'asked + kişi + whether / if + özne + could + V1' kalıbı kullanılır.",
      expEN: "Report Yes/No questions containing 'can' using 'asked + person + whether / if + subject + could + base verb'.",
      expUA: "Загальні питання з 'can' передаються за схемою 'asked + особа + whether / if + підмет + could + інфінітив'."
    },
    {
      level: "B1",
      sentenceType: "STATEMENT",
      category: "Düz Cümle Aktarımı - Gelecek Planı ve Zaman Kaydırma (will -> would)",
      tr: "Tamirci bize ertesi gün eski pili değiştireceğini söyledi.",
      ua: "Меха́нік сказа́в нам, що замі́нить стару́ батаре́йку насту́пного дня.",
      uaPron: "meHAnik skaZAV nam, şço zaMİnıt staRU bataREYku nasTUPnoho dnya",
      correctIndex: 2,
      options: [
        {
          en: "The mechanic told he would replace the old battery the next day.",
          pron: "dı mıKEnik tould hii vud riPLEYS di ould BEtıri dı nekst dey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'told' fiilinden sonra kime söylendiği ('us') mutlaka belirtilmelidir; 'told he...' kullanılamaz."
        },
        {
          en: "The mechanic said me he would replace the old battery the next day.",
          pron: "dı mıKEnik sed mii hii vud riPLEYS di ould BEtıri dı nekst dey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'say' ile 'tell' Kişi Hatası: 'said' fiili doğrudan kişi zamiri ('me') almaz; kişi belirtilecekse 'told us' kullanılmalıdır."
        },
        {
          en: "The mechanic told us he would replace the old battery the next day.",
          pron: "dı mıKEnik tould as hii vud riPLEYS di ould BEtıri dı nekst dey",
          tag: "Statement (Düz Cümle)",
          tagClass: "kt-statement",
          whyNotTR: ""
        },
        {
          en: "The mechanic told us he will replace the old battery tomorrow.",
          pron: "dı mıKEnik tould as hii vil riPLEYS di ould BEtıri tıMArou",
          tag: "Zaman Kaydırma Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Zaman ve Zarf Kaydırma Eksikliği: Aktarma fiili geçmiş zamanda ('told us') olduğu için 'will' yerine 'would', 'tomorrow' yerine 'the next day' kullanılmalıdır."
        },
        {
          en: "The mechanic told us he would replaced the old battery the next day.",
          pron: "dı mıKEnik tould as hii vud riPLEYST di ould BEtıri dı nekst dey",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'would' yardımcı fiilinden sonra ana fiil ek almaz, yalın halde ('replace') kalır."
        }
      ],
      expTR: "Kişi belirterek gelecek işlemi aktarılırken 'told + kişi + Özne + would + V1' kalıbı kullanılır ve 'tomorrow' zarfı 'the next day' biçimine dönüşür.",
      expEN: "Report future actions with a listener using 'told + person + Subject + would + base verb', shifting 'tomorrow' to 'the next day'.",
      expUA: "Майбутні дії із вказівкою співрозмовника передаються структурою 'told + особа + Підмет + would + інфінітив', а 'tomorrow' змінюється на 'the next day'."
    }
  ];
