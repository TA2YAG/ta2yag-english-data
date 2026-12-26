const MODP_QUESTION_BANK = [
  {
    "level": "A1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Sıfat ve Durum (must be)",
    "tr": "Az önce on kilometrelik koşuyu bitirdi; çok yorgun olmalı!",
    "ua": "Він що́йно пробі́г десять кіломе́трів; він, напе́вно, ду́же вто́млений!",
    "uaPron": "vin ŞÇOYno proBİH DEsyat kiloMETriv; vin, naPEVno, DUje VTOMlenıy",
    "correctIndex": 1,
    "options": [
      {
        "en": "He just finished a ten-kilometer run; he must very tired!",
        "pron": "hii cast Fİnişt ı ten Kİlomidır ran; hii mast VEri TAYırd",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'tired' bir sıfat olduğu için 'must' kipinden sonra mutlaka 'be' yardımcı fiili ('must be very tired') gelmelidir."
      },
      {
        "en": "He just finished a ten-kilometer run; he must be very tired!",
        "pron": "hii cast Fİnişt ı ten Kİlomidır ran; hii mast bii VEri TAYırd",
        "tag": "Strong Certainty (must be)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "He just finished a ten-kilometer run; he must to be very tired!",
        "pron": "hii cast Fİnişt ı ten Kİlomidır ran; hii mast tu bii VEri TAYırd",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra asla 'to' getirilmez; doğrudan yalın 'be' ('must be') kullanılır."
      },
      {
        "en": "He just finished a ten-kilometer run; he can't be very tired!",
        "pron": "hii cast Fİnişt ı ten Kİlomidır ran; hii kent bii VEri TAYırd",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'can't be' çok yorgun olamaz anlamı verir; oysa 10 km koştuğu için çok yorgun olduğuna dair güçlü kanıt vardır."
      },
      {
        "en": "He just finished a ten-kilometer run; he must is very tired!",
        "pron": "hii cast Fİnişt ı ten Kİlomidır ran; hii mast iz VEri TAYırd",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal fiillerden ('must') sonra 'is' kullanılmaz; fiil her zaman yalın halde ('be') kalır."
      }
    ],
    "expTR": "Elimizde somut kanıt varken bir sıfat veya durum hakkında güçlü çıkarım yapmak için 'must be + sıfat' kullanılır.",
    "expEN": "Use 'must be + adjective' to make a strong deduction about a state when you have clear evidence.",
    "expUA": "Вживайте 'must be + прикметник', щоб зробити впевнений висновок про стан людини на основі очевидних доказів."
  },
  {
    "level": "A1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Yer Bildirimi (must be)",
    "tr": "Valizleri kontrol masasında duruyor; yolcular hâlâ havaalanında olmalı.",
    "ua": "Ї́хні валі́зи сто́ять бі́ля сті́йки реєстра́ції; пасажи́ри, напе́вно, до́сі в аеропорту́.",
    "uaPron": "YİHni vaLİzı stoYAT Bİlya STİYkı reyestRAtsiyi; pasaJIrı, naPEVno, DOsi v aeroPORtu",
    "correctIndex": 0,
    "options": [
      {
        "en": "Their suitcases are at the check-in desk; the passengers must still be at the airport.",
        "pron": "deır SUUTkeysız aar et dı ÇEKin desk; dı PEsıncırz mast stil bii et di EERport",
        "tag": "Strong Certainty (must be)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "Their suitcases are at the check-in desk; the passengers must still at the airport.",
        "pron": "deır SUUTkeysız aar et dı ÇEKin desk; dı PEsıncırz mast stil et di EERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildirirken ('at the airport') 'must' sonrasında 'be' yardımcı fiili eksik bırakılamaz ('must still be')."
      },
      {
        "en": "Their suitcases are at the check-in desk; the passengers mustn't still be at the airport.",
        "pron": "deır SUUTkeysız aar et dı ÇEKin desk; dı PEsıncırz MASınt stil bii et di EERport",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' yasak bildirir ve olumlu çıkarım anlamı vermez."
      },
      {
        "en": "Their suitcases are at the check-in desk; the passengers must still are at the airport.",
        "pron": "deır SUUTkeysız aar et dı ÇEKin desk; dı PEsıncırz mast stil aar et di EERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra 'are' çekimi kullanılmaz; yalın 'be' kullanılmalıdır."
      },
      {
        "en": "Their suitcases are at the check-in desk; the passengers must to be still at the airport.",
        "pron": "deır SUUTkeysız aar et dı ÇEKin desk; dı PEsıncırz mast tu bii stil et di EERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra asla 'to' kullanılmaz."
      }
    ],
    "expTR": "Bir kişinin veya nesnenin nerede olduğuna dair güçlü kanıt varsa 'must be + yer' yapısı kullanılır.",
    "expEN": "Use 'must be + place' when strong clues show where someone or something is right now.",
    "expUA": "Вживайте 'must be + місце', коли вагомі підказки вказують на те, де хтось чи щось зараз знаходиться."
  },
  {
    "level": "A1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Fiil ile Çıkarım (must + V1)",
    "tr": "O akıcı Türkçe konuşuyor; burada yaşıyor veya çalışıyor olmalı.",
    "ua": "Вона́ ві́льно говори́ть туре́цькою; вона́, ма́буть, живе́ або́ працю́є тут.",
    "uaPron": "voNA VİLno hoVOrit tuRETSkoyu; voNA, MAbut, jıVE aBO praTSYUye tut",
    "correctIndex": 2,
    "options": [
      {
        "en": "She speaks Turkish fluently; she must be live or work here.",
        "pron": "şii spiiks TÖRkiş FLUıntli; şii mast bii liv oor vörk hiır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede zaten ana fiiller ('live or work') olduğu için araya gereksiz 'be' getirilmez; 'must live or work' olmalıdır."
      },
      {
        "en": "She speaks Turkish fluently; she must lives or works here.",
        "pron": "şii spiiks TÖRkiş FLUıntli; şii mast livz oor vörks hiır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra gelen fiillere '-s' takısı eklenmez; fiiller yalın kalır."
      },
      {
        "en": "She speaks Turkish fluently; she must live or work here.",
        "pron": "şii spiiks TÖRkiş FLUıntli; şii mast liv oor vörk hiır",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "She speaks Turkish fluently; she must to live or work here.",
        "pron": "şii spiiks TÖRkiş FLUıntli; şii mast tu liv oor vörk hiır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra 'to' kullanılmaz."
      },
      {
        "en": "She speaks Turkish fluently; she can't live or work here.",
        "pron": "şii spiiks TÖRkiş FLUıntli; şii kent liv oor vörk hiır",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'can't' burada yaşıyor olamaz anlamı verir; oysa akıcı Türkçe konuşması olumlu kanıttır."
      }
    ],
    "expTR": "Ana fiil içeren mantıksal çıkarımlarda 'be' eklenmez; doğrudan 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "With action or stative verbs, do not add 'be'; use 'must + base verb' directly.",
    "expUA": "З основними дієсловами не додавайте 'be'; вживайте безпосередньо 'must + початкова форма дієслова'."
  },
  {
    "level": "A1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Wh- Sorusu (Who must...)",
    "tr": "Kokpit kapısının önünde duran şu üniformalı adam kim olmalı?",
    "ua": "Хто, напе́вно, той чолові́к у фо́рмі, яки́й стої́ть бі́ля двере́й кабі́ни піло́тів?",
    "uaPron": "hto, naPEVno, toy çoloVİK u FORmi, yaKIY stoYİT Bİlya dveREY kaBIni piLOtiv",
    "correctIndex": 3,
    "options": [
      {
        "en": "Who that man in uniform standing near the cockpit door must be?",
        "pron": "huu det men in YUnifoorm STENding niır dı KOKpit door mast bii",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'must' yardımcı fiili özneden önce ('Who must that man... be?') gelmelidir."
      },
      {
        "en": "Who must that man in uniform standing near the cockpit door is?",
        "pron": "huu mast det men in YUnifoorm STENding niır dı KOKpit door iz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' yardımcı fiili varken cümle sonunda 'is' değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "Who must that man in uniform standing near the cockpit door to be?",
        "pron": "huu mast det men in YUnifoorm STENding niır dı KOKpit door tu bii",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra 'to' kullanılmaz ('be')."
      },
      {
        "en": "Who must that man in uniform standing near the cockpit door be?",
        "pron": "huu mast det men in YUnifoorm STENding niır dı KOKpit door bii",
        "tag": "Strong Certainty (Wh- Soru)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "Who must be that man in uniform standing near the cockpit door?",
        "pron": "huu mast bii det men in YUnifoorm STENding niır dı KOKpit door",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "İngilizce soru diziliminde özne ('that man...') 'must' ile 'be' arasında yer alır."
      }
    ],
    "expTR": "Kesin çıkarım içeren Wh- sorularında 'Wh- + must + özne + yalın fiil (be / V1)' dizilimi kullanılır.",
    "expEN": "In Wh- questions of deduction, follow the word order 'Wh- + must + subject + base verb (be / V1)'.",
    "expUA": "У спеціальних питаннях припущення використовується порядок слів 'Wh- + must + підмет + початкове дієслово'."
  },
  {
    "level": "A1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Duygular ve Sevinç (must be)",
    "tr": "Takımımız final maçını az önce kazandı; taraftarlar çok mutlu olmalı!",
    "ua": "На́ша кома́нда що́йно ви́грала фіна́льний матч; уболіва́льники, напе́вно, ду́же щасли́ві!",
    "uaPron": "NAşa koMANda ŞÇOYno VIhrala fiNALnıy matç; uboliVALnıkı, naPEVno, DUje şçasLIvi",
    "correctIndex": 4,
    "options": [
      {
        "en": "Our team just won the final match; the fans must very happy!",
        "pron": "aur tiim cast van dı FAYnıl meç; dı fenz mast VEri HEpi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'happy' bir sıfat olduğu için 'must' sonrasında 'be' ('must be very happy') bulunmalıdır."
      },
      {
        "en": "Our team just won the final match; the fans must are very happy!",
        "pron": "aur tiim cast van dı FAYnıl meç; dı fenz mast aar VEri HEpi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra 'are' değil yalın 'be' kullanılır."
      },
      {
        "en": "Our team just won the final match; the fans must to be very happy!",
        "pron": "aur tiim cast van dı FAYnıl meç; dı fenz mast tu bii VEri HEpi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra 'to' kullanılmaz."
      },
      {
        "en": "Our team just won the final match; the fans can't be very happy!",
        "pron": "aur tiim cast van dı FAYnıl meç; dı fenz kent bii VEri HEpi",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Maçı kazandıkları için taraftarların mutlu olmaması imkânsız değil, aksine mutlu olmaları kesin bir çıkarımdır."
      },
      {
        "en": "Our team just won the final match; the fans must be very happy!",
        "pron": "aur tiim cast van dı FAYnıl meç; dı fenz mast bii VEri HEpi",
        "tag": "Strong Certainty (must be)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      }
    ],
    "expTR": "Bir olayın sonucuna bakarak insanların duyguları hakkında kesin çıkarım yaparken 'must be + sıfat' kullanılır.",
    "expEN": "Use 'must be + adjective' to deduce people's emotions based on a clear event.",
    "expUA": "Вживайте 'must be + прикметник', щоб зробити висновок про емоції людей на основі певної події."
  },
  {
    "level": "A1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Ev Ortamı ve mustn't Tuzağı (can't be)",
    "tr": "Bütün ışıklar kapalı ve kapı kilitli; arkadaşlarımız evde olamaz.",
    "ua": "Усе́ сві́тло ви́мкнене, а две́рі замкнені́; на́ші дру́зі не мо́жуть бу́ти вдо́ма.",
    "uaPron": "uSE SVİTlo VIMknene, a DV Eri ZAMkneni; NAşi DRUzi ne MOjut BUtı VDOma",
    "correctIndex": 1,
    "options": [
      {
        "en": "All the lights are off and the door is locked; our friends mustn't be at home.",
        "pron": "ool dı layts aar of end dı door iz lokt; aur frendz MASınt bii et HOUM",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' yasak ('evde olmaları yasak') bildirir! Mantıksal imkânsızlık ('olamaz') her zaman 'can't' ile yapılır."
      },
      {
        "en": "All the lights are off and the door is locked; our friends can't be at home.",
        "pron": "ool dı layts aar of end dı door iz lokt; aur frendz kent bii et HOUM",
        "tag": "Impossibility (can't be)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "All the lights are off and the door is locked; our friends can't at home.",
        "pron": "ool dı layts aar of end dı door iz lokt; aur frendz kent et HOUM",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildirirken ('at home') 'can't' kipinden sonra 'be' ('can't be at home') eksik bırakılamaz."
      },
      {
        "en": "All the lights are off and the door is locked; our friends can't are at home.",
        "pron": "ool dı layts aar of end dı door iz lokt; aur frendz kent aar et HOUM",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'can't' kipinden sonra 'are' çekimi kullanılmaz; yalın 'be' kullanılmalıdır."
      },
      {
        "en": "All the lights are off and the door is locked; our friends must be at home.",
        "pron": "ool dı layts aar of end dı door iz lokt; aur frendz mast bii et HOUM",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Işıklar kapalı ve kapı kilitli olduğu için evde olmaları değil, evde olamamaları mantıklı çıkarımdır."
      }
    ],
    "expTR": "Elimizdeki kanıta göre bir durumun imkânsız olduğunu belirtirken 'mustn't' değil 'can't be' kullanılır.",
    "expEN": "Use 'can't be' (never 'mustn't') to express that something is logically impossible based on evidence.",
    "expUA": "Вживайте 'can't be' (ніколи не 'mustn't'), щоб сказати, що щось логічно неможливе на основі доказів."
  },
  {
    "level": "A1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Wh- Sorusu (Where can't...)",
    "tr": "Her çantaya ve cebe baktık; pasaportum başka nerede olamaz?",
    "ua": "Ми переві́рили ко́жну су́мку та кише́ню; де ще не мо́же бу́ти мій па́спорт?",
    "uaPron": "mı pereVİrılı KOJnu SUMku ta kıŞEnyu; de şçe ne MOje BUtı miy PASport",
    "correctIndex": 0,
    "options": [
      {
        "en": "We checked every bag and pocket; where else can't my passport be?",
        "pron": "vii çekt EVri beg end POkıt; veer els kent may PASpoort bii",
        "tag": "Impossibility (Wh- Soru)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "We checked every bag and pocket; where else mustn't my passport be?",
        "pron": "vii çekt EVri beg end POkıt; veer els MASınt may PASpoort bii",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' yasak bildirir; mantıksal çıkarım sorularında 'can't' kullanılır."
      },
      {
        "en": "We checked every bag and pocket; where else my passport can't be?",
        "pron": "vii çekt EVri beg end POkıt; veer els may PASpoort kent bii",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'can't' yardımcı fiili özneden ('my passport') önce gelmelidir."
      },
      {
        "en": "We checked every bag and pocket; where else can't be my passport?",
        "pron": "vii çekt EVri beg end POkıt; veer els kent bii may PASpoort",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru diziliminde özne ('my passport') 'can't' ile 'be' arasında yer alır."
      },
      {
        "en": "We checked every bag and pocket; where else can't my passport is?",
        "pron": "vii çekt EVri beg end POkıt; veer els kent may PASpoort iz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'can't' sonrasında 'is' değil yalın 'be' kullanılmalıdır."
      }
    ],
    "expTR": "İmkânsızlık içeren Wh- sorularında 'Wh- + can't + özne + be / V1' sırası kullanılır.",
    "expEN": "In Wh- questions expressing impossibility, use the structure 'Wh- + can't + subject + be / V1'.",
    "expUA": "У спеціальних питаннях про неможливість використовуйте структуру 'Wh- + can't + підмет + be / V1'."
  },
  {
    "level": "A1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Kafe ve Açlık Durumu (can't be)",
    "tr": "Clara az önce iki büyük tabak makarna yedi; şu anda aç olamaz!",
    "ua": "Кла́ра що́йно з'ї́ла дві вели́кі тарі́лки па́сти; вона́ не мо́же бу́ти голо́дною за́раз!",
    "uaPron": "KLAra ŞÇOYno ZYİla dvi veLIki taRİLkı PAStı; voNA ne MOje BUtı hoLODnoyu ZAraz",
    "correctIndex": 2,
    "options": [
      {
        "en": "Clara just ate two large plates of pasta; she mustn't be hungry right now!",
        "pron": "KLAra cast eyt tuu laarc pleyts ov PASta; şii MASınt bii HANGri rayt nau",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' yasak anlamı taşır; çıkarımda olumsuzluk için 'can't be' kullanılır."
      },
      {
        "en": "Clara just ate two large plates of pasta; she can't hungry right now!",
        "pron": "KLAra cast eyt tuu laarc pleyts ov PASta; şii kent HANGri rayt nau",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'hungry' sıfat olduğu için 'can't' kipinden sonra 'be' ('can't be hungry') bulunmalıdır."
      },
      {
        "en": "Clara just ate two large plates of pasta; she can't be hungry right now!",
        "pron": "KLAra cast eyt tuu laarc pleyts ov PASta; şii kent bii HANGri rayt nau",
        "tag": "Impossibility (can't be)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "Clara just ate two large plates of pasta; she can't to be hungry right now!",
        "pron": "KLAra cast eyt tuu laarc pleyts ov PASta; şii kent tu bii HANGri rayt nau",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'can't' kipinden sonra 'to' kullanılmaz."
      },
      {
        "en": "Clara just ate two large plates of pasta; she must be hungry right now!",
        "pron": "KLAra cast eyt tuu laarc pleyts ov PASta; şii mast bii HANGri rayt nau",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "İki tabak makarna yediği için aç olması mantıken imkânsızdır ('can't be')."
      }
    ],
    "expTR": "Sıfatlarla imkânsızlık bildirirken 'can't be + sıfat' yapısı kullanılır.",
    "expEN": "Use 'can't be + adjective' to express that a state is impossible.",
    "expUA": "Вживайте 'can't be + прикметник', щоб виразити неможливість певного стану."
  },
  {
    "level": "A1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Tren Garı ve Saat Kontrolü (can't be)",
    "tr": "Saat daha yeni yedi oldu; ekspres tren henüz kalkmış (gitmiş) olamaz.",
    "ua": "За́раз ли́ше сі́м годи́н; експре́с-по́їзд ще не мо́же бу́ти в доро́зі.",
    "uaPron": "ZAraz LIşe sim hoDIN; eksPRES POyizd şçe ne MOje BUtı v doROzi",
    "correctIndex": 3,
    "options": [
      {
        "en": "It is only seven o'clock; the express train mustn't be gone yet.",
        "pron": "it iz OUNli SEvın oKLOK; dı iksPRES treyn MASınt bii gon yet",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' yasak anlamı verir; mantıksal çıkarımda 'can't be' kullanılmalıdır."
      },
      {
        "en": "It is only seven o'clock; the express train can't is gone yet.",
        "pron": "it iz OUNli SEvın oKLOK; dı iksPRES treyn kent iz gon yet",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'can't' kipinden sonra 'is' değil yalın 'be' kullanılır."
      },
      {
        "en": "It is only seven o'clock; the express train can't to be gone yet.",
        "pron": "it iz OUNli SEvın oKLOK; dı iksPRES treyn kent tu bii gon yet",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'can't' sonrasında 'to' kullanılmaz."
      },
      {
        "en": "It is only seven o'clock; the express train can't be gone yet.",
        "pron": "it iz OUNli SEvın oKLOK; dı iksPRES treyn kent bii gon yet",
        "tag": "Impossibility (can't be)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "It is only seven o'clock; the express train must be gone yet.",
        "pron": "it iz OUNli SEvın oKLOK; dı iksPRES treyn mast bii gon yet",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'yet' olumsuz cümlelerde kullanılır ve saat henüz erken olduğu için trenin gitmiş olması imkânsızdır."
      }
    ],
    "expTR": "Saat ve zaman ipuçlarına dayanarak bir olayın gerçekleşmiş olamayacağını söylerken 'can't be' kullanılır.",
    "expEN": "Use 'can't be' when time clues show that something cannot have happened yet.",
    "expUA": "Вживайте 'can't be', коли часові підказки показують, що подія ще не могла відбутися."
  },
  {
    "level": "A1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Kafe Fiyatları (can't cost)",
    "tr": "Bu küçük bir fincan kahve; elli dolar tutuyor olamaz!",
    "ua": "Це мале́нька ча́шка ка́ви; вона́ не мо́же ко́штувати п'ятдеся́т до́ларів!",
    "uaPron": "tse maLENka ÇAşka KAvı; voNA ne MOje KOŞtuvatı pyatdeSYAT DOlariv",
    "correctIndex": 4,
    "options": [
      {
        "en": "This is a small cup of coffee; it mustn't cost fifty dollars!",
        "pron": "dis iz ı smool kap ov KOFi; it MASınt kost FİFti DOlırz",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' fiyatın yasak olduğunu söyler; şaşkınlık ve imkânsızlık çıkarımı için 'can't cost' kullanılır."
      },
      {
        "en": "This is a small cup of coffee; it can't costs fifty dollars!",
        "pron": "dis iz ı smool kap ov KOFi; it kent kosts FİFti DOlırz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'can't' kipinden sonra gelen fiil ('cost') hiçbir zaman '-s' takısı almaz."
      },
      {
        "en": "This is a small cup of coffee; it can't be cost fifty dollars!",
        "pron": "dis iz ı smool kap ov KOFi; it kent bii kost FİFti DOlırz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'cost' tek başına ana fiil olduğu için araya gereksiz 'be' eklenmez ('can't cost')."
      },
      {
        "en": "This is a small cup of coffee; it can't to cost fifty dollars!",
        "pron": "dis iz ı smool kap ov KOFi; it kent tu kost FİFti DOlırz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'can't' kipinden sonra 'to' kullanılmaz."
      },
      {
        "en": "This is a small cup of coffee; it can't cost fifty dollars!",
        "pron": "dis iz ı smool kap ov KOFi; it kent kost FİFti DOlırz",
        "tag": "Impossibility (can't + V1)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      }
    ],
    "expTR": "Ana fiillerle mantıksal imkânsızlık ve şaşkınlık ifade ederken 'can't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'can't + base verb' with main verbs to express logical impossibility or disbelief.",
    "expUA": "Вживайте 'can't + початкова форма дієслова' з основними дієсловами для вираження логічної неможливості."
  },
  {
    "level": "A1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Feribot ve Hava Durumu (might be)",
    "tr": "Yanına ceketini al; akşam feribotu biraz serin olabilir.",
    "ua": "Візьми́ з собо́ю ку́ртку; вечі́рній поро́м мо́же бу́ти тро́хи прохоло́дним.",
    "uaPron": "vizMI z soBOyu KURTku; veÇİRniy poROM MOje BUtı TROhı prohoLODnım",
    "correctIndex": 1,
    "options": [
      {
        "en": "Take your jacket with you; the evening ferry might chilly.",
        "pron": "teyk yor CEkıt vid yuu; dı İİVning FEri mayt Çİli",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'chilly' bir sıfat olduğu için 'might' kipinden sonra mutlaka 'be' ('might be chilly') gelmelidir."
      },
      {
        "en": "Take your jacket with you; the evening ferry might be chilly.",
        "pron": "teyk yor CEkıt vid yuu; dı İİVning FEri mayt bii Çİli",
        "tag": "Uncertainty (might be)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "Take your jacket with you; the evening ferry might to be chilly.",
        "pron": "teyk yor CEkıt vid yuu; dı İİVning FEri mayt tu bii Çİli",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'might' kipinden sonra asla 'to' kullanılmaz."
      },
      {
        "en": "Take your jacket with you; the evening ferry might is chilly.",
        "pron": "teyk yor CEkıt vid yuu; dı İİVning FEri mayt iz Çİli",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'might' sonrasında 'is' çekimi kullanılmaz; fiil yalın ('be') olmalıdır."
      },
      {
        "en": "Take your jacket with you; the evening ferry can't be chilly.",
        "pron": "teyk yor CEkıt vid yuu; dı İİVning FEri kent bii Çİli",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'can't be' serin olamaz anlamı verir; oysa ceket alması istendiği için serin olma ihtimali ('might be') vardır."
      }
    ],
    "expTR": "Kesin olmayan, %50 ihtimal bildiren durumlarda sıfatlardan önce 'might be / may be / could be' kullanılır.",
    "expEN": "Use 'might be / may be / could be' before adjectives to express a 50% possibility.",
    "expUA": "Вживайте 'might be / may be / could be' перед прикметниками для вираження ймовірності (50%)."
  },
  {
    "level": "A1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Wh- Sorusu (Why might...)",
    "tr": "Varşova uçuşumuz bugün neden gecikmiş olabilir?",
    "ua": "Чому́ наш рейс до Варша́ви мо́же бу́ти затри́маний сього́дні?",
    "uaPron": "çoMU naş reys do varŞAvı MOje BUtı zaTRImanıy syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "Why might our flight to Warsaw be delayed today?",
        "pron": "vay mayt aur flayt tuu VOORsoo bii diLEYD tıDEY",
        "tag": "Uncertainty (Wh- Soru)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "Why might be our flight to Warsaw delayed today?",
        "pron": "vay mayt bii aur flayt tuu VOORsoo diLEYD tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru diziliminde özne ('our flight to Warsaw') 'might' ile 'be' arasında yer almalıdır."
      },
      {
        "en": "Why our flight to Warsaw might be delayed today?",
        "pron": "vay aur flayt tuu VOORsoo mayt bii diLEYD tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "İngilizce soru cümlelerinde yardımcı fiil olan 'might' özneden önce gelmelidir."
      },
      {
        "en": "Why might our flight to Warsaw to be delayed today?",
        "pron": "vay mayt aur flayt tuu VOORsoo tu bii diLEYD tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'might' kipinden sonra 'to' kullanılmaz."
      },
      {
        "en": "Why might our flight to Warsaw is delayed today?",
        "pron": "vay mayt aur flayt tuu VOORsoo iz diLEYD tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'might' sonrasında 'is' değil yalın 'be' kullanılmalıdır."
      }
    ],
    "expTR": "İhtimal soran Wh- sorularında 'Wh- + might / could + özne + be / V1' sırası takip edilir.",
    "expEN": "In Wh- questions asking about possibility, follow 'Wh- + might / could + subject + be / V1'.",
    "expUA": "У спеціальних питаннях про ймовірність використовуйте порядок слів 'Wh- + might / could + підмет + be / V1'."
  },
  {
    "level": "A1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Arkadaş Buluşması (may + V1)",
    "tr": "Leo telefona cevap vermiyor; kütüphanede ders çalışıyor olabilir.",
    "ua": "Ле́о не відповіда́є на телефо́н; він, мо́же, вчи́ться в бібліоте́ці.",
    "uaPron": "LEo ne vidpoviDAye na teleFON; vin, MOje, VÇITsya v biblioTEtsi",
    "correctIndex": 2,
    "options": [
      {
        "en": "Leo is not answering his phone; he may studies in the library.",
        "pron": "Lİou iz nat ENsıring hiz foun; hii mey STAdiz in dı LAYbreri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'may' kipinden sonra gelen fiil yalın ('study') kalır, '-s' takısı almaz."
      },
      {
        "en": "Leo is not answering his phone; he may to study in the library.",
        "pron": "Lİou iz nat ENsıring hiz foun; hii mey tu STAdi in dı LAYbreri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'may' kipinden sonra 'to' kullanılmaz."
      },
      {
        "en": "Leo is not answering his phone; he may study in the library.",
        "pron": "Lİou iz nat ENsıring hiz foun; hii mey STAdi in dı LAYbreri",
        "tag": "Uncertainty (may + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "Leo is not answering his phone; he may is study in the library.",
        "pron": "Lİou iz nat ENsıring hiz foun; hii mey iz STAdi in dı LAYbreri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'may' kipinden sonra 'is' yardımcı fiili getirilmez."
      },
      {
        "en": "Leo is not answering his phone; he mustn't study in the library.",
        "pron": "Lİou iz nat ENsıring hiz foun; hii MASınt STAdi in dı LAYbreri",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kütüphanede ders çalışmasının yasak olduğunu söyler; oysa ihtimal ('may study') belirtilmektedir."
      }
    ],
    "expTR": "Bir kişinin şu an ne yapıyor olabileceğine dair ihtimal yürütürken 'may / might / could + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'may / might / could + base verb' when guessing what someone possibly does or is doing.",
    "expUA": "Вживайте 'may / might / could + початкова форма дієслова', коли припускаєте, що хтось може робити."
  },
  {
    "level": "A1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Spor Salonu ve Eşya Arama (could be)",
    "tr": "Spor çantanı soyunma odasında bulamıyor musun? Resepsiyon masasında olabilir.",
    "ua": "Не мо́жеш знайти́ свою́ спорти́вну су́мку в роздяга́льні? Вона́ мо́же бу́ти на сті́йці реєстра́ції.",
    "uaPron": "ne MOjeş znayTI svoYU sporTIVnu SUMku v rozdyaHALni? voNA MOje BUtı na STİYtsi reyestRAtsiyi",
    "correctIndex": 3,
    "options": [
      {
        "en": "Can't you find your gym bag in the locker room? It could at the reception desk.",
        "pron": "kent yuu faynd yor cim beg in dı LOkır ruum; it kud et dı riSEPşın desk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yer bildirirken 'could' kipinden sonra 'be' ('could be at the reception desk') bulunmalıdır."
      },
      {
        "en": "Can't you find your gym bag in the locker room? It could to be at the reception desk.",
        "pron": "kent yuu faynd yor cim beg in dı LOkır ruum; it kud tu bii et dı riSEPşın desk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could' kipinden sonra 'to' kullanılmaz."
      },
      {
        "en": "Can't you find your gym bag in the locker room? It could is at the reception desk.",
        "pron": "kent yuu faynd yor cim beg in dı LOkır ruum; it kud iz et dı riSEPşın desk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could' sonrasında 'is' çekimi kullanılmaz; yalın 'be' olmalıdır."
      },
      {
        "en": "Can't you find your gym bag in the locker room? It could be at the reception desk.",
        "pron": "kent yuu faynd yor cim beg in dı LOkır ruum; it kud bii et dı riSEPşın desk",
        "tag": "Uncertainty (could be)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "Can't you find your gym bag in the locker room? It can't be at the reception desk.",
        "pron": "kent yuu faynd yor cim beg in dı LOkır ruum; it kent bii et dı riSEPşın desk",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'can't be' orada olamaz anlamı verir; oysa olası bir yer önerisi ('could be') sunulmaktadır."
      }
    ],
    "expTR": "Kayıp bir eşyanın nerede olabileceğine dair ihtimal önerirken 'could be + yer' yapısı çok yaygındır.",
    "expEN": "Use 'could be + place' to suggest a possible location for a missing item.",
    "expUA": "Вживайте 'could be + місце', щоб запропонувати можливе місцезнаходження загубленої речі."
  },
  {
    "level": "A1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Wh- Sorusu (Which platform might...)",
    "tr": "Yolcular soruyor: Akşam treni hangi perondan kalkabilir?",
    "ua": "Пасажи́ри пита́ють: З яко́ї платфо́рми мо́же виру́шити вечі́рній по́їзд?",
    "uaPron": "pasaJIrı pıTAyut: z yaKOyi platFORmı MOje VIruşıtı veÇİRniy POyizd",
    "correctIndex": 4,
    "options": [
      {
        "en": "Passengers are asking: Which platform the evening train might leave from?",
        "pron": "PEsıncırz aar ESking: viç PLETfoorm dı İİVning treyn mayt liiv from",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'might' yardımcı fiili özneden ('the evening train') önce gelmelidir."
      },
      {
        "en": "Passengers are asking: Which platform might the evening train leaves from?",
        "pron": "PEsıncırz aar ESking: viç PLETfoorm mayt dı İİVning treyn liivz from",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'might' kipinden sonra fiil yalın ('leave') kalır, '-s' almaz."
      },
      {
        "en": "Passengers are asking: Which platform might the evening train to leave from?",
        "pron": "PEsıncırz aar ESking: viç PLETfoorm mayt dı İİVning treyn tu liiv from",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'might' sonrasında 'to' kullanılmaz."
      },
      {
        "en": "Passengers are asking: Which platform does the evening train might leave from?",
        "pron": "PEsıncırz aar ESking: viç PLETfoorm daz dı İİVning treyn mayt liiv from",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'might' bir modal fiildir; soru yaparken 'does' yardımcı fiili kullanılmaz."
      },
      {
        "en": "Passengers are asking: Which platform might the evening train leave from?",
        "pron": "PEsıncırz aar ESking: viç PLETfoorm mayt dı İİVning treyn liiv from",
        "tag": "Uncertainty (Wh- Soru)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Which' ile ihtimal sorarken 'Which + isim + might + özne + yalın fiil (V1)' sırası kullanılır.",
    "expEN": "When asking about possibility with 'Which', use 'Which + noun + might + subject + base verb'.",
    "expUA": "Коли запитуєте про ймовірність із 'Which', вживайте 'Which + іменник + might + підмет + початкове дієслово'."
  },
  {
    "level": "A1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Yer Bildirimi (must be)",
    "tr": "Annem bugün evde olmalı.",
    "ua": "Моя́ ма́ма, напе́вно, вдо́ма сього́дні.",
    "uaPron": "moYA MAma, naPEVno, VDOma syoHODni",
    "correctIndex": 3,
    "options": [
      {
        "en": "My mother must at home today.",
        "pron": "may MAdır mast et houm tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Yer bildirirken ('at home') 'must' kipinden sonra 'be' yardımcı fiili unutulmaz ('must be')."
      },
      {
        "en": "My mother must to be at home today.",
        "pron": "may MAdır mast tu bii et houm tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra asla 'to' edatı getirilmez; doğrudan yalın 'be' kullanılır."
      },
      {
        "en": "My mother must is at home today.",
        "pron": "may MAdır mast iz et houm tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra 'is' çekimi kullanılmaz; fiil yalın halde ('be') kalır."
      },
      {
        "en": "My mother must be at home today.",
        "pron": "may MAdır mast bii et houm tıDEY",
        "tag": "Strong Certainty (must be)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "My mother mustn't be at home today.",
        "pron": "may MAdır MASınt bii et houm tıDEY",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('evde olması yasak') bildirir; güçlü olumlu çıkarım için 'must be' kullanılır."
      }
    ],
    "expTR": "Elimizdeki ipuçlarına göre bir kişinin nerede olduğundan neredeyse eminsek 'must be + yer' yapısı kullanılır.",
    "expEN": "Use 'must be + place' when strong clues make you almost certain where someone is.",
    "expUA": "Вживайте 'must be + місце', коли вагомі підказки вказують на те, де хтось зараз перебуває."
  },
  {
    "level": "A1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Yer ve mustn't Tuzağı (can't be)",
    "tr": "Öğretmen bugün sınıfta olamaz.",
    "ua": "Вчи́тель не мо́же бу́ти в кла́сі сього́дні.",
    "uaPron": "VÇItel ne MOje BUtı v KLAsi syoHODni",
    "correctIndex": 1,
    "options": [
      {
        "en": "The teacher mustn't be in class today.",
        "pron": "dı Tİİçır MASınt bii in kles tıDEY",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: Mantıksal imkânsızlık ('olamaz') asla 'mustn't' ile kurulmaz; çıkarımda olumsuzluk 'can't be' ile yapılır."
      },
      {
        "en": "The teacher can't be in class today.",
        "pron": "dı Tİİçır kent bii in kles tıDEY",
        "tag": "Impossibility (can't be)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "The teacher can't in class today.",
        "pron": "dı Tİİçır kent in kles tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Yer bildirirken ('in class') 'can't' sonrasında 'be' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "The teacher can't is in class today.",
        "pron": "dı Tİİçır kent iz in kles tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra 'is' değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "The teacher can't to be in class today.",
        "pron": "dı Tİİçır kent tu bii in kles tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      }
    ],
    "expTR": "Bir kişinin belirli bir yerde olmasının mantıken imkânsız olduğunu söylerken 'can't be' kullanılır.",
    "expEN": "Use 'can't be' (never 'mustn't be') when it is logically impossible for someone to be in a place.",
    "expUA": "Вживайте 'can't be' (ніколи не 'mustn't be'), коли перебування людини в певному місці є логічно неможливим."
  },
  {
    "level": "A1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Eylem İhtimali (might + V1)",
    "tr": "Erkek kardeşim bugün ekmek satın alabilir.",
    "ua": "Мій брат мо́же купи́ти хліб сього́дні.",
    "uaPron": "miy brat MOje kuPItı hlib syoHODni",
    "correctIndex": 4,
    "options": [
      {
        "en": "My brother might to buy bread today.",
        "pron": "may BRAdır mayt tu bay bred tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My brother might buys bread today.",
        "pron": "may BRAdır mayt bayz bred tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' sonrasında ana fiil '-s' takısı almaz, yalın ('buy') kalır."
      },
      {
        "en": "My brother might is buy bread today.",
        "pron": "may BRAdır mayt iz bay bred tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('buy') varken araya gereksiz 'is' yardımcı fiili girmez."
      },
      {
        "en": "My brother mustn't buy bread today.",
        "pron": "may BRAdır MASınt bay bred tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak bildirir; oysa burada %50 ihtimal ('might buy') anlatılmaktadır."
      },
      {
        "en": "My brother might buy bread today.",
        "pron": "may BRAdır mayt bay bred tıDEY",
        "tag": "Uncertainty (might + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      }
    ],
    "expTR": "Kesin olmayan günlük eylem ihtimallerinde 'might + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express an uncertain possibility.",
    "expUA": "Для вираження ймовірної дії вживається 'might + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Eylem Çıkarımı (must + V1)",
    "tr": "Köpek bugün su istiyor olmalı.",
    "ua": "Соба́ка, напе́вно, хо́че води́ сього́дні.",
    "uaPron": "soBAka, naPEVno, HOçe voDI syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "The dog must want water today.",
        "pron": "dı dog mast vont VOtır tıDEY",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "The dog must be want water today.",
        "pron": "dı dog mast bii vont VOtır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('want') olduğu için araya gereksiz 'be' eklenmez ('must want')."
      },
      {
        "en": "The dog must wants water today.",
        "pron": "dı dog mast vonts VOtır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen fiile '-s' takısı eklenmez; fiil yalın kalır."
      },
      {
        "en": "The dog must to want water today.",
        "pron": "dı dog mast tu vont VOtır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra 'to' edatı kullanılmaz."
      },
      {
        "en": "The dog can't want water today.",
        "pron": "dı dog kent vont VOtır tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'can't want' su istiyor olamaz anlamı verir; oysa güçlü olumlu çıkarım ('must want') yapılmaktadır."
      }
    ],
    "expTR": "Ana fiil içeren kesin çıkarımlarda 'be' kullanılmaz; doğrudan 'must + yalın fiil (V1)' getirilir.",
    "expEN": "With main verbs, do not add 'be'; use 'must + base verb (V1)' directly.",
    "expUA": "З основними дієсловами не додавайте 'be'; вживайте безпосередньо 'must + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Wh- İhtimal Sorusu (Where may...)",
    "tr": "Arkadaşım bugün nerede bekleyebilir?",
    "ua": "Де мій друг мо́же почека́ти сього́дні?",
    "uaPron": "de miy druh MOje poçeKAtı syoHODni",
    "correctIndex": 2,
    "options": [
      {
        "en": "Where my friend may wait today?",
        "pron": "veer may frend mey veyt tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'may' yardımcı fiili 'my friend' öznesinden önce gelmelidir."
      },
      {
        "en": "Where may my friend to wait today?",
        "pron": "veer mey may frend tu veyt tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'may' kipinden sonra ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Where may my friend wait today?",
        "pron": "veer mey may frend veyt tıDEY",
        "tag": "Uncertainty (Wh- Soru)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "Where may my friend waits today?",
        "pron": "veer mey may frend veyts tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'may' sonrasında ana fiil '-s' takısı almaz, yalın ('wait') kalır."
      },
      {
        "en": "Where does my friend may wait today?",
        "pron": "veer daz may frend mey veyt tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'may' kendi başına soru kurar; önüne 'does' yardımcı fiili getirilmez."
      }
    ],
    "expTR": "İhtimal soran Wh- sorularında 'Wh- + may / might / could + Özne + yalın fiil (V1)?' sırası kullanılır.",
    "expEN": "In Wh- questions asking about possibility, follow 'Wh- + may / might / could + Subject + base verb (V1)?'.",
    "expUA": "У спеціальних питаннях про ймовірність використовується порядок слів 'Wh- + may / might / could + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "A1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Eylem ve mustn't Tuzağı (can't + V1)",
    "tr": "Kedi bugün kahve içiyor olamaz.",
    "ua": "Кіт не мо́же пи́ти ка́ву сього́дні.",
    "uaPron": "kit ne MOje PItı KAvu syoHODni",
    "correctIndex": 2,
    "options": [
      {
        "en": "The cat mustn't drink coffee today.",
        "pron": "dı ket MASınt drink KOFi tıDEY",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('kahve içmesi yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't drink' kullanılır."
      },
      {
        "en": "The cat can't drinks coffee today.",
        "pron": "dı ket kent drinks KOFi tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra gelen ana fiile '-s' takısı eklenmez; fiil yalın ('drink') kalır."
      },
      {
        "en": "The cat can't drink coffee today.",
        "pron": "dı ket kent drink KOFi tıDEY",
        "tag": "Impossibility (can't + V1)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "The cat can't be drink coffee today.",
        "pron": "dı ket kent bii drink KOFi tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('drink') varken araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "The cat can't to drink coffee today.",
        "pron": "dı ket kent tu drink KOFi tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra ana fiilin önüne 'to' edatı getirilmez."
      }
    ],
    "expTR": "Ana fiillerle mantıksal imkânsızlık bildirirken 'mustn't' değil, daima 'can't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'can't + base verb (V1)' (never 'mustn't') to express logical impossibility with an action.",
    "expUA": "Вживайте 'can't + початкове дієслово (V1)' (ніколи не 'mustn't'), щоб виразити логічну неможливість дії."
  },
  {
    "level": "A1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Yer Bildirimi (must be)",
    "tr": "Doktor hastanede olmalı.",
    "ua": "Лі́кар, напе́вно, у ліка́рні.",
    "uaPron": "Lİkar, naPEVno, u liKARni",
    "correctIndex": 4,
    "options": [
      {
        "en": "The doctor must at the hospital.",
        "pron": "dı DOKtır mast et dı HOSpitıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Yer bildirirken ('at the hospital') 'must' sonrasında 'be' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "The doctor must to be at the hospital.",
        "pron": "dı DOKtır mast tu bii et dı HOSpitıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra 'to' edatı kullanılmaz; doğrudan yalın 'be' gelir."
      },
      {
        "en": "The doctor must is at the hospital.",
        "pron": "dı DOKtır mast iz et dı HOSpitıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra 'is' çekimi kullanılmaz; fiil yalın ('be') kalır."
      },
      {
        "en": "The doctor mustn't be at the hospital.",
        "pron": "dı DOKtır MASınt bii et dı HOSpitıl",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('hastanede olması yasak') anlamı verir; güçlü olumlu çıkarım için 'must be' gerekir."
      },
      {
        "en": "The doctor must be at the hospital.",
        "pron": "dı DOKtır mast bii et dı HOSpitıl",
        "tag": "Strong Certainty (must be)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      }
    ],
    "expTR": "Bir kişinin nerede olduğuna dair güçlü kanı varsa 'must be + yer' yapısı kullanılır.",
    "expEN": "Use 'must be + place' when you are almost certain where someone is.",
    "expUA": "Вживайте 'must be + місце', коли ви майже впевнені, де зараз перебуває людина."
  },
  {
    "level": "A1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Eylem İhtimali (could + V1)",
    "tr": "Kız kardeşim bugün akşam yemeği pişirebilir.",
    "ua": "Моя́ сестра́ мо́же приготува́ти вече́рю сього́дні.",
    "uaPron": "moYA sestRA MOje prıhotuVAtı veÇEryu syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "My sister could cook dinner today.",
        "pron": "may SİStır kud kuk Dİnır tıDEY",
        "tag": "Uncertainty (could + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "My sister could cooks dinner today.",
        "pron": "may SİStır kud kuks Dİnır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('cook') kalır."
      },
      {
        "en": "My sister could to cook dinner today.",
        "pron": "may SİStır kud tu kuk Dİnır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "My sister could be cook dinner today.",
        "pron": "may SİStır kud bii kuk Dİnır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('cook') olduğu için araya gereksiz 'be' yardımcı fiili girmez."
      },
      {
        "en": "My sister mustn't cook dinner today.",
        "pron": "may SİStır MASınt kuk Dİnır tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak bildirir; oysa burada %50 ihtimal ('could cook') ifade edilmektedir."
      }
    ],
    "expTR": "Kesin olmayan eylem ihtimallerinde 'could + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'could + base verb (V1)' to express a possible action.",
    "expUA": "Вживайте 'could + початкове дієслово (V1)' для вираження можливої дії."
  },
  {
    "level": "A1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Ev Ortamı ve mustn't Tuzağı (can't be)",
    "tr": "Işıklar kapalı; annem mutfakta olamaz.",
    "ua": "Сві́тло ви́мкнене; моя́ ма́ма не мо́же бу́ти на ку́хні.",
    "uaPron": "SVİTlo VIMknene; moYA MAma ne MOje BUtı na KUHni",
    "correctIndex": 3,
    "options": [
      {
        "en": "The lights are off; my mom mustn't be in the kitchen.",
        "pron": "dı layts aar of; may mam MASınt bii in dı Kİçın",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('mutfakta olması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't be' kullanılır."
      },
      {
        "en": "The lights are off; my mom can't in the kitchen.",
        "pron": "dı layts aar of; may mam kent in dı Kİçın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Yer bildirirken ('in the kitchen') 'can't' kipinden sonra 'be' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "The lights are off; my mom can't is in the kitchen.",
        "pron": "dı layts aar of; may mam kent iz in dı Kİçın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra 'is' çekimi değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "The lights are off; my mom can't be in the kitchen.",
        "pron": "dı layts aar of; may mam kent bii in dı Kİçın",
        "tag": "Impossibility (can't be)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "The lights are off; my mom can't to be in the kitchen.",
        "pron": "dı layts aar of; may mam kent tu bii in dı Kİçın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra 'to' edatı kullanılmaz."
      }
    ],
    "expTR": "Işıkların kapalı olması gibi açık bir kanıt varken birinin mutfakta olamayacağını söylemek için 'can't be + yer' kullanılır.",
    "expEN": "Use 'can't be + place' (never 'mustn't be') when an obvious clue shows someone cannot be in a room.",
    "expUA": "Вживайте 'can't be + місце' (ніколи не 'mustn't be'), коли очевидний факт вказує, що людина не може бути в кімнаті."
  },
  {
    "level": "A1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Eylem Çıkarımı (must + V1)",
    "tr": "Onların yiyecek için paraya ihtiyacı olmalı.",
    "ua": "Їм, напе́вно, потрібні гро́ші на ї́жу.",
    "uaPron": "yim, naPEVno, potRİBni HROşi na Yİju",
    "correctIndex": 1,
    "options": [
      {
        "en": "They must be need money for food.",
        "pron": "dey mast bii niid MAni for fuud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('need') olduğu için araya gereksiz 'be' eklenmez ('must need')."
      },
      {
        "en": "They must need money for food.",
        "pron": "dey mast niid MAni for fuud",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "They must to need money for food.",
        "pron": "dey mast tu niid MAni for fuud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra 'to' edatı kullanılmaz."
      },
      {
        "en": "They must needs money for food.",
        "pron": "dey mast niidz MAni for fuud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' sonrasında ana fiil her zaman yalın ('need') kalır."
      },
      {
        "en": "They can't need money for food.",
        "pron": "dey kent niid MAni for fuud",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'can't need' paraya ihtiyaçları olamaz anlamı verir; oysa olumlu kesin çıkarım ('must need') yapılmaktadır."
      }
    ],
    "expTR": "Ana fiillerle güçlü çıkarım yaparken araya 'be' konmaz; doğrudan 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' directly without 'be' when making a strong deduction with a main verb.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' без 'be' для вираження впевненого висновку з основним дієсловом."
  },
  {
    "level": "A1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Eylem Çıkarımı (must + V1)",
    "tr": "Babam şehirde çalışıyor olmalı.",
    "ua": "Мій та́то, напе́вно, працю́є в мі́сті.",
    "uaPron": "miy TAto, naPEVno, praTSYUye v MİSti",
    "correctIndex": 4,
    "options": [
      {
        "en": "My father must be work in the city.",
        "pron": "may FAdır mast bii vörk in dı Sİti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('work') olduğu için araya gereksiz 'be' eklenmez ('must work')."
      },
      {
        "en": "My father must works in the city.",
        "pron": "may FAdır mast vörks in dı Sİti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('work') kalır."
      },
      {
        "en": "My father must to work in the city.",
        "pron": "may FAdır mast tu vörk in dı Sİti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My father can't work in the city.",
        "pron": "may FAdır kent vörk in dı Sİti",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'can't work' şehirde çalışıyor olamaz anlamı verir; oysa güçlü olumlu çıkarım ('must work') yapılmaktadır."
      },
      {
        "en": "My father must work in the city.",
        "pron": "may FAdır mast vörk in dı Sİti",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      }
    ],
    "expTR": "Ana fiillerle güçlü bir çıkarım yaparken 'be' kullanılmaz; doğrudan 'must + yalın fiil (V1)' getirilir.",
    "expEN": "With main verbs, do not use 'be'; place the base verb (V1) directly after 'must'.",
    "expUA": "З основними дієсловами не вживайте 'be'; ставте початкову форму дієслова (V1) одразу після 'must'."
  },
  {
    "level": "A1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Yer ve mustn't Tuzağı (can't be)",
    "tr": "Çocuk odada olamaz.",
    "ua": "Дити́на не мо́же бу́ти в кімна́ті.",
    "uaPron": "dıTIna ne MOje BUtı v kimNAti",
    "correctIndex": 0,
    "options": [
      {
        "en": "The child can't be in the room.",
        "pron": "dı çayld kent bii in dı ruum",
        "tag": "Impossibility (can't be)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "The child mustn't be in the room.",
        "pron": "dı çayld MASınt bii in dı ruum",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('odada olması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't be' kullanılır."
      },
      {
        "en": "The child can't in the room.",
        "pron": "dı çayld kent in dı ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Yer bildirirken ('in the room') 'can't' sonrasında 'be' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "The child can't is in the room.",
        "pron": "dı çayld kent iz in dı ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra 'is' çekimi değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "The child can't to be in the room.",
        "pron": "dı çayld kent tu bii in dı ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra 'to' edatı kullanılmaz."
      }
    ],
    "expTR": "Bir kişinin belirli bir odada veya yerde olmasının mantıken imkânsız olduğunu söylerken 'can't be' kullanılır.",
    "expEN": "Use 'can't be' (never 'mustn't be') when it is logically impossible for someone to be in a room or place.",
    "expUA": "Вживайте 'can't be' (ніколи не 'mustn't be'), коли перебування людини в кімнаті чи місці є логічно неможливим."
  },
  {
    "level": "A1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Eylem İhtimali (might + V1)",
    "tr": "Öğrenci bugün bir kitap okuyabilir.",
    "ua": "Студе́нт мо́же почита́ти кни́гу сього́дні.",
    "uaPron": "stuDENT MOje poçıTAtı KNIhu syoHODni",
    "correctIndex": 2,
    "options": [
      {
        "en": "The student might to read a book today.",
        "pron": "dı STYUUdınt mayt tu riid ı buk tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra gelen ana fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "The student might reads a book today.",
        "pron": "dı STYUUdınt mayt riidz ı buk tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' sonrasında ana fiil '-s' takısı almaz, yalın ('read') kalır."
      },
      {
        "en": "The student might read a book today.",
        "pron": "dı STYUUdınt mayt riid ı buk tıDEY",
        "tag": "Uncertainty (might + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "The student might is read a book today.",
        "pron": "dı STYUUdınt mayt iz riid ı buk tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('read') olduğu için araya gereksiz 'is' yardımcı fiili eklenmez."
      },
      {
        "en": "The student mustn't read a book today.",
        "pron": "dı STYUUdınt MASınt riid ı buk tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak bildirir; oysa burada %50 ihtimal ('might read') anlatılmaktadır."
      }
    ],
    "expTR": "Kesin olmayan günlük eylem ihtimallerinde 'might + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express an uncertain daily possibility.",
    "expUA": "Для вираження ймовірної повсякденної дії вживається 'might + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Wh- Sorusu (Who can't...)",
    "tr": "Bugün kapıyı kim açamaz?",
    "ua": "Хто не мо́же відчини́ти две́рі сього́дні?",
    "uaPron": "hto ne MOje vidçıNItı DV Eri syoHODni",
    "correctIndex": 1,
    "options": [
      {
        "en": "Who mustn't open the door today?",
        "pron": "huu MASınt OUpın dı door tıDEY",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: Mantıksal imkânsızlık sorularında yasak bildiren 'mustn't' değil 'can't' kullanılır."
      },
      {
        "en": "Who can't open the door today?",
        "pron": "huu kent OUpın dı door tıDEY",
        "tag": "Impossibility (Wh- Soru)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "Who can't opens the door today?",
        "pron": "huu kent OUpınz dı door tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra gelen fiil '-s' takısı almaz, yalın ('open') kalır."
      },
      {
        "en": "Who can't to open the door today?",
        "pron": "huu kent tu OUpın dı door tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "Who doesn't can open the door today?",
        "pron": "huu DAZınt ken OUpın dı door tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'can' kendi başına olumsuz soru kurar; önüne 'doesn't' yardımcı fiili getirilmez."
      }
    ],
    "expTR": "Özneyi soran imkânsızlık cümlelerinde 'Who + can't + yalın fiil (V1)?' dizilimi kullanılır.",
    "expEN": "In subject questions expressing impossibility, follow 'Who + can't + base verb (V1)?'.",
    "expUA": "У питаннях до підмета про неможливість використовується схема 'Who + can't + початкове дієслово (V1)?'."
  },
  {
    "level": "A1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Eylem Çıkarımı (must + V1)",
    "tr": "Bugün mutfağı temizlememiz gerekiyor olmalı.",
    "ua": "Ми, напе́вно, повинні прибра́ти ку́хню сього́дні.",
    "uaPron": "mı, naPEVno, poVINni prıbRAtı KUHnyu syoHODni",
    "correctIndex": 3,
    "options": [
      {
        "en": "We must be clean the kitchen today.",
        "pron": "vii mast bii kliin dı Kİçın tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('clean') varken araya gereksiz 'be' yardımcı fiili eklenmez ('must clean')."
      },
      {
        "en": "We must to clean the kitchen today.",
        "pron": "vii mast tu kliin dı Kİçın tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra 'to' edatı kullanılmaz."
      },
      {
        "en": "We must cleans the kitchen today.",
        "pron": "vii mast kliinz dı Kİçın tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' sonrasında ana fiil her zaman yalın ('clean') kalır."
      },
      {
        "en": "We must clean the kitchen today.",
        "pron": "vii mast kliin dı Kİçın tıDEY",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "We can't clean the kitchen today.",
        "pron": "vii kent kliin dı Kİçın tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'can't clean' temizleyemeyiz anlamı verir; oysa güçlü olumlu çıkarım ('must clean') yapılmaktadır."
      }
    ],
    "expTR": "Çoğul öznelerle de ana fiillerden önce 'be' konmaz; doğrudan 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "With plural subjects as well, use 'must + base verb (V1)' directly without adding 'be'.",
    "expUA": "З підметом у множині також вживайте 'must + початкове дієслово (V1)' без додавання 'be'."
  },
  {
    "level": "A1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Eylem ve mustn't Tuzağı (can't + V1)",
    "tr": "O bugün arabada uyuyor olamaz.",
    "ua": "Він не мо́же спа́ти в маши́ні сього́дні.",
    "uaPron": "vin ne MOje SPAtı v maŞİni syoHODni",
    "correctIndex": 1,
    "options": [
      {
        "en": "He mustn't sleep in the car today.",
        "pron": "hii MASınt sliip in dı kaar tıDEY",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('arabada uyuması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't sleep' kullanılır."
      },
      {
        "en": "He can't sleep in the car today.",
        "pron": "hii kent sliip in dı kaar tıDEY",
        "tag": "Impossibility (can't + V1)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "He can't sleeps in the car today.",
        "pron": "hii kent sliips in dı kaar tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('sleep') kalır."
      },
      {
        "en": "He can't be sleep in the car today.",
        "pron": "hii kent bii sliip in dı kaar tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('sleep') varken araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "He can't to sleep in the car today.",
        "pron": "hii kent tu sliip in dı kaar tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra ana fiilin önüne 'to' edatı getirilmez."
      }
    ],
    "expTR": "Ana fiillerle mantıksal imkânsızlık ifade ederken 'mustn't' değil, daima 'can't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'can't + base verb (V1)' (never 'mustn't') to express logical impossibility with an action.",
    "expUA": "Вживайте 'can't + початкове дієслово (V1)' (ніколи не 'mustn't'), щоб виразити логічну неможливість дії."
  },
  {
    "level": "A1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Eylem İhtimali (may + V1)",
    "tr": "Arkadaşımı okulda görebilirsin.",
    "ua": "Ти мо́жеш поба́чити мого́ дру́га в шко́лі.",
    "uaPron": "tı MOjeş poBAçıtı moHO DRUha v ŞKOli",
    "correctIndex": 3,
    "options": [
      {
        "en": "You may to see my friend at school.",
        "pron": "yuu mey tu sii may frend et skuul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'may' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "You may sees my friend at school.",
        "pron": "yuu mey siiz may frend et skuul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'may' sonrasında ana fiil her zaman yalın ('see') kalır."
      },
      {
        "en": "You may be see my friend at school.",
        "pron": "yuu mey bii sii may frend et skuul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('see') olduğu için araya gereksiz 'be' yardımcı fiili girmez."
      },
      {
        "en": "You may see my friend at school.",
        "pron": "yuu mey sii may frend et skuul",
        "tag": "Uncertainty (may + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "You mustn't see my friend at school.",
        "pron": "yuu MASınt sii may frend et skuul",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('görmen yasak') bildirir; oysa burada %50 ihtimal ('may see') anlatılmaktadır."
      }
    ],
    "expTR": "Kesin olmayan karşılaşma ve eylem ihtimallerinde 'may + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'may + base verb (V1)' to express an uncertain possibility.",
    "expUA": "Для вираження ймовірної дії вживається конструкція 'may + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Sahiplik Çıkarımı (must + V1)",
    "tr": "Onun bugün bir kalemi olmalı.",
    "ua": "У не́ї, напе́вно, є ру́чка сього́дні.",
    "uaPron": "u NEyi, naPEVno, ye RUÇka syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "She must have a pen today.",
        "pron": "şii mast hev ı pen tıDEY",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "She must be have a pen today.",
        "pron": "şii mast bii hev ı pen tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('have') olduğu için araya gereksiz 'be' eklenmez ('must have')."
      },
      {
        "en": "She must has a pen today.",
        "pron": "şii mast hez ı pen tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra 'has' çekimi kullanılmaz; fiil yalın halde ('have') kalır."
      },
      {
        "en": "She must to have a pen today.",
        "pron": "şii mast tu hev ı pen tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra 'to' edatı kullanılmaz."
      },
      {
        "en": "She can't have a pen today.",
        "pron": "şii kent hev ı pen tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'can't have' kalemi olamaz anlamı verir; oysa güçlü olumlu çıkarım ('must have') yapılmaktadır."
      }
    ],
    "expTR": "Sahiplik fiili 'have' ile güçlü çıkarım yaparken 'has' veya 'be' kullanılmaz; doğrudan 'must have' getirilir.",
    "expEN": "When making a strong deduction with 'have', never use 'has' or 'be'; use 'must have' directly.",
    "expUA": "Для впевненого припущення з дієсловом 'have' не вживайте 'has' або 'be'; ставте безпосередньо 'must have'."
  },
  {
    "level": "A1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Wh- İhtimal Sorusu (What might...)",
    "tr": "Kahvaltıda ne yiyebilirler?",
    "ua": "Що вони́ мо́жуть з'ї́сти на сніда́нок?",
    "uaPron": "şço voNI MOjut ZYİstı na sniDAnok",
    "correctIndex": 4,
    "options": [
      {
        "en": "What they might eat for breakfast?",
        "pron": "vat dey mayt iit for BREKfıst",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'might' yardımcı fiili 'they' öznesinden önce gelmelidir."
      },
      {
        "en": "What might they eats for breakfast?",
        "pron": "vat mayt dey iits for BREKfıst",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' sonrasında ana fiil '-s' takısı almaz, yalın ('eat') kalır."
      },
      {
        "en": "What might they to eat for breakfast?",
        "pron": "vat mayt dey tu iit for BREKfıst",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "What do they might eat for breakfast?",
        "pron": "vat duu dey mayt iit for BREKfıst",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'might' kendi başına soru kurar; önüne 'do' yardımcı fiili getirilmez."
      },
      {
        "en": "What might they eat for breakfast?",
        "pron": "vat mayt dey iit for BREKfıst",
        "tag": "Uncertainty (Wh- Soru)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      }
    ],
    "expTR": "İhtimal soran Wh- sorularında 'What + might + Özne + yalın fiil (V1)?' sırası takip edilir.",
    "expEN": "In Wh- questions asking about possibility, follow the order 'What + might + Subject + base verb (V1)?'.",
    "expUA": "У спеціальних питаннях про ймовірність використовується порядок слів 'What + might + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "A1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Eylem ve mustn't Tuzağı (can't + V1)",
    "tr": "Bugün öğle yemeği için ödeme yapamam (yapıyor olamam).",
    "ua": "Я не мо́жу заплати́ти за обі́д сього́дні.",
    "uaPron": "ya ne MOju zaplaTItı za oBİD syoHODni",
    "correctIndex": 2,
    "options": [
      {
        "en": "I mustn't pay for lunch today.",
        "pron": "ay MASınt pey for lanç tıDEY",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('ödemem yasak') bildirir; imkânsızlık çıkarımı için 'can't pay' kullanılır."
      },
      {
        "en": "I can't pays for lunch today.",
        "pron": "ay kent peyz for lanç tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra gelen fiil '-s' takısı almaz, yalın ('pay') kalır."
      },
      {
        "en": "I can't pay for lunch today.",
        "pron": "ay kent pey for lanç tıDEY",
        "tag": "Impossibility (can't + V1)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "I can't be pay for lunch today.",
        "pron": "ay kent bii pey for lanç tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('pay') varken araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "I can't to pay for lunch today.",
        "pron": "ay kent tu pey for lanç tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra ana fiilin önüne 'to' edatı getirilmez."
      }
    ],
    "expTR": "Ana fiillerle imkânsızlık bildirirken 'mustn't' yerine daima 'can't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'can't + base verb (V1)' instead of 'mustn't' when expressing impossibility with an action.",
    "expUA": "Вживайте 'can't + початкове дієслово (V1)' замість 'mustn't', щоб виразити неможливість дії."
  },
  {
    "level": "A1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Eylem Çıkarımı (must + V1)",
    "tr": "Öğretmen öğrenciyi tanıyor olmalı.",
    "ua": "Вчи́тель, напе́вно, зна́є студе́нта.",
    "uaPron": "VÇItel, naPEVno, ZNAye stuDENta",
    "correctIndex": 0,
    "options": [
      {
        "en": "The teacher must know the student.",
        "pron": "dı Tİİçır mast nou dı STYUUdınt",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "The teacher must be know the student.",
        "pron": "dı Tİİçır mast bii nou dı STYUUdınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('know') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "The teacher must knows the student.",
        "pron": "dı Tİİçır mast nouz dı STYUUdınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('know') kalır."
      },
      {
        "en": "The teacher must to know the student.",
        "pron": "dı Tİİçır mast tu nou dı STYUUdınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "The teacher can't know the student.",
        "pron": "dı Tİİçır kent nou dı STYUUdınt",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'can't know' tanıyor olamaz anlamı verir; oysa güçlü olumlu çıkarım ('must know') yapılmaktadır."
      }
    ],
    "expTR": "Durum ve biliş fiilleriyle ('know') güçlü çıkarım yaparken 'be' kullanılmaz; doğrudan 'must + yalın fiil (V1)' getirilir.",
    "expEN": "With stative verbs like 'know', do not add 'be'; place the base verb (V1) directly after 'must'.",
    "expUA": "З дієсловами стану, як-от 'know', не додавайте 'be'; ставте початкову форму (V1) одразу після 'must'."
  },
  {
    "level": "A1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Yer ve mustn't Tuzağı (can't be)",
    "tr": "Onlar bugün otobüste olamaz.",
    "ua": "Вони́ не мо́жуть бу́ти в авто́бусі сього́дні.",
    "uaPron": "voNI ne MOjut BUtı v avTObusi syoHODni",
    "correctIndex": 2,
    "options": [
      {
        "en": "They mustn't be on the bus today.",
        "pron": "dey MASınt bii on dı bas tıDEY",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('otobüste olmaları yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't be' kullanılır."
      },
      {
        "en": "They can't on the bus today.",
        "pron": "dey kent on dı bas tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Yer bildirirken ('on the bus') 'can't' sonrasında 'be' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "They can't be on the bus today.",
        "pron": "dey kent bii on dı bas tıDEY",
        "tag": "Impossibility (can't be)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "They can't are on the bus today.",
        "pron": "dey kent aar on dı bas tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra 'are' çekimi değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "They can't to be on the bus today.",
        "pron": "dey kent tu bii on dı bas tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra 'to' edatı kullanılmaz."
      }
    ],
    "expTR": "Bir kişinin belirli bir araçta veya yerde olmasının mantıken imkânsız olduğunu söylerken 'can't be' kullanılır.",
    "expEN": "Use 'can't be' (never 'mustn't be') when it is logically impossible for someone to be on a bus or in a place.",
    "expUA": "Вживайте 'can't be' (ніколи не 'mustn't be'), коли перебування людей в автобусі є логічно неможливим."
  },
  {
    "level": "A1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Eylem İhtimali (could + V1)",
    "tr": "O bugün parkta yürüyebilir.",
    "ua": "Вона́ мо́же погуля́ти в па́рку сього́дні.",
    "uaPron": "voNA MOje pohuLYAtı v PARku syoHODni",
    "correctIndex": 4,
    "options": [
      {
        "en": "She could walks in the park today.",
        "pron": "şii kud vooks in dı park tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('walk') kalır."
      },
      {
        "en": "She could to walk in the park today.",
        "pron": "şii kud tu vook in dı park tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "She could be walk in the park today.",
        "pron": "şii kud bii vook in dı park tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('walk') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "She mustn't walk in the park today.",
        "pron": "şii MASınt vook in dı park tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('yürümesi yasak') bildirir; oysa burada %50 ihtimal ('could walk') anlatılmaktadır."
      },
      {
        "en": "She could walk in the park today.",
        "pron": "şii kud vook in dı park tıDEY",
        "tag": "Uncertainty (could + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      }
    ],
    "expTR": "Kesin olmayan açık hava veya günlük eylem ihtimallerinde 'could + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'could + base verb (V1)' to express an uncertain daily possibility.",
    "expUA": "Для вираження ймовірної повсякденної дії вживається конструкція 'could + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Wh- Sorusu (Who can't...)",
    "tr": "Bugün mağazaya kim gidemez?",
    "ua": "Хто не мо́же піти́ в магази́н сього́дні?",
    "uaPron": "hto ne MOje piTI v mahaZIN syoHODni",
    "correctIndex": 1,
    "options": [
      {
        "en": "Who mustn't go to the store today?",
        "pron": "huu MASınt gou tu dı stoor tıDEY",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: Mantıksal imkânsızlık sorularında yasak bildiren 'mustn't' değil 'can't' kullanılır."
      },
      {
        "en": "Who can't go to the store today?",
        "pron": "huu kent gou tu dı stoor tıDEY",
        "tag": "Impossibility (Wh- Soru)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "Who can't goes to the store today?",
        "pron": "huu kent gouz tu dı stoor tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra gelen fiil '-s' takısı almaz, yalın ('go') kalır."
      },
      {
        "en": "Who can't to go to the store today?",
        "pron": "huu kent tu gou tu dı stoor tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "Who doesn't can go to the store today?",
        "pron": "huu DAZınt ken gou tu dı stoor tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'can' kendi başına olumsuz soru kurar; önüne 'doesn't' yardımcı fiili getirilmez."
      }
    ],
    "expTR": "Özneyi soran imkânsızlık cümlelerinde 'Who + can't + yalın fiil (V1)?' dizilimi kullanılır.",
    "expEN": "In subject questions expressing impossibility, follow 'Who + can't + base verb (V1)?'.",
    "expUA": "У питаннях до підмета про неможливість використовується схема 'Who + can't + початкове дієслово (V1)?'."
  },
  {
    "level": "A1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Eylem Çıkarımı (must + V1)",
    "tr": "Erkek kardeşim bugün anneme yardım ediyor olmalı.",
    "ua": "Мій брат, напе́вно, допомога́є ма́мі сього́дні.",
    "uaPron": "miy brat, naPEVno, dopomoHAye MAmi syoHODni",
    "correctIndex": 3,
    "options": [
      {
        "en": "My brother must be help my mother today.",
        "pron": "may BRAdır mast bii help may MAdır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('help') varken araya gereksiz 'be' yardımcı fiili eklenmez ('must help')."
      },
      {
        "en": "My brother must helps my mother today.",
        "pron": "may BRAdır mast helps may MAdır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('help') kalır."
      },
      {
        "en": "My brother must to help my mother today.",
        "pron": "may BRAdır mast tu help may MAdır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra 'to' edatı kullanılmaz."
      },
      {
        "en": "My brother must help my mother today.",
        "pron": "may BRAdır mast help may MAdır tıDEY",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "My brother can't help my mother today.",
        "pron": "may BRAdır kent help may MAdır tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'can't help' yardım ediyor olamaz anlamı verir; oysa güçlü olumlu çıkarım ('must help') yapılmaktadır."
      }
    ],
    "expTR": "Ana fiillerle güçlü bir çıkarım yaparken 'be' kullanılmaz; doğrudan 'must + yalın fiil (V1)' getirilir.",
    "expEN": "With main verbs, do not use 'be'; place the base verb (V1) directly after 'must'.",
    "expUA": "З основними дієсловами не вживайте 'be'; ставте початкову форму дієслова (V1) одразу після 'must'."
  },
  {
    "level": "A1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Eylem İhtimali (might + V1)",
    "tr": "Kız kardeşim bugün çay içebilir.",
    "ua": "Моя́ сестра́ мо́же ви́пити ча́ю сього́дні.",
    "uaPron": "moYA sestRA MOje VIpıtı ÇAyu syoHODni",
    "correctIndex": 2,
    "options": [
      {
        "en": "My sister might to drink tea today.",
        "pron": "may SİStır mayt tu drink tii tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My sister might drinks tea today.",
        "pron": "may SİStır mayt drinks tii tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' sonrasında ana fiil '-s' takısı almaz, yalın ('drink') kalır."
      },
      {
        "en": "My sister might drink tea today.",
        "pron": "may SİStır mayt drink tii tıDEY",
        "tag": "Uncertainty (might + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "My sister might be drink tea today.",
        "pron": "may SİStır mayt bii drink tii tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('drink') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "My sister mustn't drink tea today.",
        "pron": "may SİStır MASınt drink tii tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('çay içmesi yasak') bildirir; oysa burada %50 ihtimal ('might drink') anlatılmaktadır."
      }
    ],
    "expTR": "Kesin olmayan günlük yeme-içme ihtimallerinde 'might + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express an uncertain daily possibility.",
    "expUA": "Для вираження ймовірної повсякденної дії вживається конструкція 'might + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Yer Bildirimi (must be)",
    "tr": "Arkadaşım okulda olmalı.",
    "ua": "Мій друг, напе́вно, у шко́лі.",
    "uaPron": "miy druh, naPEVno, u ŞKOli",
    "correctIndex": 4,
    "options": [
      {
        "en": "My friend must at school.",
        "pron": "may frend mast et skuul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Yer bildirirken ('at school') 'must' kipinden sonra 'be' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "My friend must to be at school.",
        "pron": "may frend mast tu bii et skuul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra 'to' edatı kullanılmaz; doğrudan yalın 'be' gelir."
      },
      {
        "en": "My friend must is at school.",
        "pron": "may frend mast iz et skuul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra 'is' çekimi değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "My friend mustn't be at school.",
        "pron": "may frend MASınt bii et skuul",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('okulda olması yasak') bildirir; güçlü olumlu çıkarım için 'must be' gerekir."
      },
      {
        "en": "My friend must be at school.",
        "pron": "may frend mast bii et skuul",
        "tag": "Strong Certainty (must be)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      }
    ],
    "expTR": "Bir kişinin nerede olduğuna dair güçlü ipucu varsa 'must be + yer' yapısı kullanılır.",
    "expEN": "Use 'must be + place' when strong clues show where someone is.",
    "expUA": "Вживайте 'must be + місце', коли вагомі підказки вказують на те, де хтось перебуває."
  },
  {
    "level": "A1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Eylem ve mustn't Tuzağı (can't + V1)",
    "tr": "Çocuk okulda oyun oynuyor olamaz.",
    "ua": "Дити́на не мо́же гра́тися в шко́лі.",
    "uaPron": "dıTIna ne MOje HRAtısya v ŞKOli",
    "correctIndex": 0,
    "options": [
      {
        "en": "The child can't play at school.",
        "pron": "dı çayld kent pley et skuul",
        "tag": "Impossibility (can't + V1)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "The child mustn't play at school.",
        "pron": "dı çayld MASınt pley et skuul",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('okulda oynaması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't play' kullanılır."
      },
      {
        "en": "The child can't plays at school.",
        "pron": "dı çayld kent pleyz et skuul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('play') kalır."
      },
      {
        "en": "The child can't be play at school.",
        "pron": "dı çayld kent bii pley et skuul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('play') varken araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "The child can't to play at school.",
        "pron": "dı çayld kent tu pley et skuul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra ana fiilin önüne 'to' edatı getirilmez."
      }
    ],
    "expTR": "Ana fiillerle mantıksal imkânsızlık bildirirken 'mustn't' değil, daima 'can't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'can't + base verb (V1)' (never 'mustn't') to express logical impossibility with an action.",
    "expUA": "Вживайте 'can't + початкове дієслово (V1)' (ніколи не 'mustn't'), щоб виразити логічну неможливість дії."
  },
  {
    "level": "A1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Wh- Sorusu (What must...)",
    "tr": "Doktor bugün ne yazıyor olmalı?",
    "ua": "Що лі́кар, напе́вно, пи́ше сього́дні?",
    "uaPron": "şço Lİkar, naPEVno, PIşe syoHODni",
    "correctIndex": 3,
    "options": [
      {
        "en": "What the doctor must write today?",
        "pron": "vat dı DOKtır mast rayt tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'must' yardımcı fiili 'the doctor' öznesinden önce gelmelidir."
      },
      {
        "en": "What must the doctor writes today?",
        "pron": "vat mast dı DOKtır rayts tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' sonrasında ana fiil '-s' takısı almaz, yalın ('write') kalır."
      },
      {
        "en": "What must the doctor to write today?",
        "pron": "vat mast dı DOKtır tu rayt tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "What must the doctor write today?",
        "pron": "vat mast dı DOKtır rayt tıDEY",
        "tag": "Strong Certainty (Wh- Soru)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "What does the doctor must write today?",
        "pron": "vat daz dı DOKtır mast rayt tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'must' kendi başına soru kurar; önüne 'does' yardımcı fiili getirilmez."
      }
    ],
    "expTR": "Kesin çıkarım içeren Wh- sorularında 'What + must + Özne + yalın fiil (V1)?' sırası takip edilir.",
    "expEN": "In Wh- questions of deduction, follow the word order 'What + must + Subject + base verb (V1)?'.",
    "expUA": "У спеціальних питаннях припущення використовується порядок слів 'What + must + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "A1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Eylem İhtimali (could + V1)",
    "tr": "Babam annemi arayabilir.",
    "ua": "Мій та́то мо́же зателефонува́ти ма́мі.",
    "uaPron": "miy TAto MOje zatelefonuVAtı MAmi",
    "correctIndex": 1,
    "options": [
      {
        "en": "My father could calls my mother.",
        "pron": "may FAdır kud koolz may MAdır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('call') kalır."
      },
      {
        "en": "My father could call my mother.",
        "pron": "may FAdır kud kool may MAdır",
        "tag": "Uncertainty (could + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "My father could to call my mother.",
        "pron": "may FAdır kud tu kool may MAdır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My father could be call my mother.",
        "pron": "may FAdır kud bii kool may MAdır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('call') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "My father mustn't call my mother.",
        "pron": "may FAdır MASınt kool may MAdır",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('araması yasak') bildirir; oysa burada %50 ihtimal ('could call') ifade edilmektedir."
      }
    ],
    "expTR": "Kesin olmayan iletişim eylemi ihtimallerinde 'could + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'could + base verb (V1)' to express a possible action.",
    "expUA": "Вживайте 'could + початкове дієслово (V1)' для вираження можливої дії."
  },
  {
    "level": "A1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Eylem Çıkarımı (must + V1)",
    "tr": "Annem bu yemeği seviyor olmalı.",
    "ua": "Мої́й ма́мі, напе́вно, подо́бається ця ї́жа.",
    "uaPron": "moYİY MAmi, naPEVno, poDObayetsya tsya Yİja",
    "correctIndex": 4,
    "options": [
      {
        "en": "My mother must be like the food.",
        "pron": "may MAdır mast bii layk dı fuud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('like') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "My mother must likes the food.",
        "pron": "may MAdır mast layks dı fuud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('like') kalır."
      },
      {
        "en": "My mother must to like the food.",
        "pron": "may MAdır mast tu layk dı fuud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My mother can't like the food.",
        "pron": "may MAdır kent layk dı fuud",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'can't like' seviyor olamaz anlamı verir; oysa güçlü olumlu çıkarım ('must like') yapılmaktadır."
      },
      {
        "en": "My mother must like the food.",
        "pron": "may MAdır mast layk dı fuud",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      }
    ],
    "expTR": "Duygu ve beğeni bildiren fiillerle ('like') güçlü çıkarım yaparken 'be' kullanılmaz; doğrudan 'must + yalın fiil (V1)' getirilir.",
    "expEN": "With stative verbs like 'like', do not add 'be'; place the base verb (V1) directly after 'must'.",
    "expUA": "З дієсловами стану, як-от 'like', не додавайте 'be'; ставте початкову форму (V1) одразу після 'must'."
  },
  {
    "level": "A1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Yer ve mustn't Tuzağı (can't be)",
    "tr": "Köpek yatağın üzerinde olamaz.",
    "ua": "Соба́ка не мо́же бу́ти на лі́жку.",
    "uaPron": "soBAka ne MOje BUtı na LİJku",
    "correctIndex": 1,
    "options": [
      {
        "en": "The dog mustn't be on the bed.",
        "pron": "dı dog MASınt bii on dı bed",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('yatakta olması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't be' kullanılır."
      },
      {
        "en": "The dog can't be on the bed.",
        "pron": "dı dog kent bii on dı bed",
        "tag": "Impossibility (can't be)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "The dog can't on the bed.",
        "pron": "dı dog kent on dı bed",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Yer bildirirken ('on the bed') 'can't' sonrasında 'be' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "The dog can't is on the bed.",
        "pron": "dı dog kent iz on dı bed",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra 'is' çekimi değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "The dog can't to be on the bed.",
        "pron": "dı dog kent tu bii on dı bed",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra 'to' edatı kullanılmaz."
      }
    ],
    "expTR": "Bir canlının veya nesnenin belirli bir yerde olmasının mantıken imkânsız olduğunu söylerken 'can't be' kullanılır.",
    "expEN": "Use 'can't be' (never 'mustn't be') when it is logically impossible for someone or something to be in a place.",
    "expUA": "Вживайте 'can't be' (ніколи не 'mustn't be'), коли перебування когось у певному місці є логічно неможливим."
  },
  {
    "level": "A1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Eylem İhtimali (may + V1)",
    "tr": "Onlar bugün kediyi izleyebilir.",
    "ua": "Вони́ мо́жуть подиви́тися на кота́ сього́дні.",
    "uaPron": "voNI MOjut podıVItısya na koTA syoHODni",
    "correctIndex": 3,
    "options": [
      {
        "en": "They may to watch the cat today.",
        "pron": "dey mey tu vaç dı ket tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'may' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "They may watches the cat today.",
        "pron": "dey mey VAçız dı ket tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'may' sonrasında ana fiil her zaman yalın ('watch') kalır."
      },
      {
        "en": "They may be watch the cat today.",
        "pron": "dey mey bii vaç dı ket tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('watch') olduğu için araya gereksiz 'be' yardımcı fiili girmez."
      },
      {
        "en": "They may watch the cat today.",
        "pron": "dey mey vaç dı ket tıDEY",
        "tag": "Uncertainty (may + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "They mustn't watch the cat today.",
        "pron": "dey MASınt vaç dı ket tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('izlemeleri yasak') bildirir; oysa burada %50 ihtimal ('may watch') anlatılmaktadır."
      }
    ],
    "expTR": "Kesin olmayan gözlem ve günlük eylem ihtimallerinde 'may + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'may + base verb (V1)' to express an uncertain daily possibility.",
    "expUA": "Для вираження ймовірної повсякденної дії вживається конструкція 'may + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Okul Ortamı ve mustn't Tuzağı (can't be)",
    "tr": "Okul bugün kapalı; kardeşim sınıfta olamaz.",
    "ua": "Шко́ла сього́дні зачи́нена; мій брат не мо́же бу́ти в кла́сі.",
    "uaPron": "ŞKOla syoHODni zaÇInena; miy brat ne MOje BUtı v KLAsi",
    "correctIndex": 0,
    "options": [
      {
        "en": "The school is closed today; my brother can't be in class.",
        "pron": "dı skuul iz klouzd tıDEY; may BRAdır kent bii in kles",
        "tag": "Impossibility (can't be)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "The school is closed today; my brother mustn't be in class.",
        "pron": "dı skuul iz klouzd tıDEY; may BRAdır MASınt bii in kles",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('sınıfta olması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't be' kullanılır."
      },
      {
        "en": "The school is closed today; my brother can't in class.",
        "pron": "dı skuul iz klouzd tıDEY; may BRAdır kent in kles",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Yer bildirirken ('in class') 'can't' kipinden sonra 'be' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "The school is closed today; my brother can't is in class.",
        "pron": "dı skuul iz klouzd tıDEY; may BRAdır kent iz in kles",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra 'is' çekimi değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "The school is closed today; my brother can't to be in class.",
        "pron": "dı skuul iz klouzd tıDEY; may BRAdır kent tu bii in kles",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra 'to' edatı kullanılmaz."
      }
    ],
    "expTR": "Okulun kapalı olması gibi net bir bilgi varken bir öğrencinin sınıfta olamayacağını belirtmek için 'can't be' kullanılır.",
    "expEN": "Use 'can't be' (never 'mustn't be') when a clear fact shows someone cannot be at school.",
    "expUA": "Вживайте 'can't be' (ніколи не 'mustn't be'), коли очевидний факт вказує, що людина не може бути в класі."
  },
  {
    "level": "A1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Eylem Çıkarımı (must + V1)",
    "tr": "Öğrenci bugün evde ders çalışıyor olmalı.",
    "ua": "Студе́нт, напе́вно, вчи́ться вдо́ма сього́дні.",
    "uaPron": "stuDENT, naPEVno, VÇITsya VDOma syoHODni",
    "correctIndex": 2,
    "options": [
      {
        "en": "The student must be study at home today.",
        "pron": "dı STYUUdınt mast bii STAdi et houm tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('study') varken araya gereksiz 'be' yardımcı fiili eklenmez ('must study')."
      },
      {
        "en": "The student must studies at home today.",
        "pron": "dı STYUUdınt mast STAdiz et houm tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('study') kalır."
      },
      {
        "en": "The student must study at home today.",
        "pron": "dı STYUUdınt mast STAdi et houm tıDEY",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "The student must to study at home today.",
        "pron": "dı STYUUdınt mast tu STAdi et houm tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra 'to' edatı kullanılmaz."
      },
      {
        "en": "The student can't study at home today.",
        "pron": "dı STYUUdınt kent STAdi et houm tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'can't study' ders çalışıyor olamaz anlamı verir; oysa güçlü olumlu çıkarım ('must study') yapılmaktadır."
      }
    ],
    "expTR": "Ana fiillerle güçlü bir çıkarım yaparken 'be' kullanılmaz; doğrudan 'must + yalın fiil (V1)' getirilir.",
    "expEN": "With main verbs, do not use 'be'; place the base verb (V1) directly after 'must'.",
    "expUA": "З основними дієсловами не вживайте 'be'; ставте початкову форму дієслова (V1) одразу після 'must'."
  },
  {
    "level": "A1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Yer ve mustn't Tuzağı (can't be)",
    "tr": "Kız kardeşim mağazada olamaz.",
    "ua": "Моя́ сестра́ не мо́же бу́ти в магази́ні.",
    "uaPron": "moYA sestRA ne MOje BUtı v mahaZIni",
    "correctIndex": 1,
    "options": [
      {
        "en": "My sister mustn't be at the store.",
        "pron": "may SİStır MASınt bii et dı stoor",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('mağazada olması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't be' kullanılır."
      },
      {
        "en": "My sister can't be at the store.",
        "pron": "may SİStır kent bii et dı stoor",
        "tag": "Impossibility (can't be)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "My sister can't at the store.",
        "pron": "may SİStır kent et dı stoor",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Yer bildirirken ('at the store') 'can't' sonrasında 'be' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "My sister can't is at the store.",
        "pron": "may SİStır kent iz et dı stoor",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra 'is' çekimi değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "My sister can't to be at the store.",
        "pron": "may SİStır kent tu bii et dı stoor",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra 'to' edatı kullanılmaz."
      }
    ],
    "expTR": "Bir kişinin belirli bir yerde olmasının mantıken imkânsız olduğunu söylerken 'mustn't' değil 'can't be' kullanılır.",
    "expEN": "Use 'can't be' (never 'mustn't be') when it is logically impossible for someone to be at a store or place.",
    "expUA": "Вживайте 'can't be' (ніколи не 'mustn't be'), коли перебування людини в магазині чи іншому місці є логічно неможливим."
  },
  {
    "level": "A1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Eylem İhtimali (might + V1)",
    "tr": "Babam bugün bir elma yiyebilir.",
    "ua": "Мій та́то мо́же з'ї́сти я́блуко сього́дні.",
    "uaPron": "miy TAto MOje ZYİstı YAbluko syoHODni",
    "correctIndex": 3,
    "options": [
      {
        "en": "My father might to eat an apple today.",
        "pron": "may FAdır mayt tu iit en Epıl tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My father might eats an apple today.",
        "pron": "may FAdır mayt iits en Epıl tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' sonrasında ana fiil '-s' takısı almaz, yalın ('eat') kalır."
      },
      {
        "en": "My father might be eat an apple today.",
        "pron": "may FAdır mayt bii iit en Epıl tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('eat') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "My father might eat an apple today.",
        "pron": "may FAdır mayt iit en Epıl tıDEY",
        "tag": "Uncertainty (might + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "My father mustn't eat an apple today.",
        "pron": "may FAdır MASınt iit en Epıl tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('elma yemesi yasak') bildirir; oysa burada %50 ihtimal ('might eat') anlatılmaktadır."
      }
    ],
    "expTR": "Kesin olmayan günlük eylem ihtimallerinde 'might + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express an uncertain daily possibility.",
    "expUA": "Для вираження ймовірної повсякденної дії вживається конструкція 'might + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Eylem Çıkarımı (must + V1)",
    "tr": "Arkadaşım şehirde yaşıyor olmalı.",
    "ua": "Мій друг, напе́вно, живе́ в мі́сті.",
    "uaPron": "miy druh, naPEVno, jıVE v MİSti",
    "correctIndex": 0,
    "options": [
      {
        "en": "My friend must live in the city.",
        "pron": "may frend mast liv in dı Sİti",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "My friend must be live in the city.",
        "pron": "may frend mast bii liv in dı Sİti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('live') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "My friend must lives in the city.",
        "pron": "may frend mast livz in dı Sİti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('live') kalır."
      },
      {
        "en": "My friend must to live in the city.",
        "pron": "may frend mast tu liv in dı Sİti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My friend can't live in the city.",
        "pron": "may frend kent liv in dı Sİti",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'can't live' şehirde yaşıyor olamaz anlamı verir; oysa güçlü olumlu çıkarım ('must live') yapılmaktadır."
      }
    ],
    "expTR": "Ana fiillerle güçlü bir çıkarım yaparken 'be' kullanılmaz; doğrudan 'must + yalın fiil (V1)' getirilir.",
    "expEN": "With main verbs, do not use 'be'; place the base verb (V1) directly after 'must'.",
    "expUA": "З основними дієсловами не вживайте 'be'; ставте початкову форму дієслова (V1) одразу після 'must'."
  },
  {
    "level": "A1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Wh- İhtimal Sorusu (Who could...)",
    "tr": "Öğrenci bugün kime yardım edebilir?",
    "ua": "Кому́ студе́нт мо́же допомогти́ сього́дні?",
    "uaPron": "koMU stuDENT MOje dopomohTI syoHODni",
    "correctIndex": 4,
    "options": [
      {
        "en": "Who the student could help today?",
        "pron": "huu dı STYUUdınt kud help tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'could' yardımcı fiili 'the student' öznesinden önce gelmelidir."
      },
      {
        "en": "Who could the student helps today?",
        "pron": "huu kud dı STYUUdınt helps tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' sonrasında ana fiil '-s' takısı almaz, yalın ('help') kalır."
      },
      {
        "en": "Who could the student to help today?",
        "pron": "huu kud dı STYUUdınt tu help tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Who does the student could help today?",
        "pron": "huu daz dı STYUUdınt kud help tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' kendi başına soru kurar; önüne 'does' yardımcı fiili getirilmez."
      },
      {
        "en": "Who could the student help today?",
        "pron": "huu kud dı STYUUdınt help tıDEY",
        "tag": "Uncertainty (Wh- Soru)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      }
    ],
    "expTR": "İhtimal soran Wh- sorularında 'Who + could + Özne + yalın fiil (V1)?' dizilimi kullanılır.",
    "expEN": "In Wh- questions asking about possibility, follow 'Who + could + Subject + base verb (V1)?'.",
    "expUA": "У спеціальних питаннях про ймовірність використовується порядок слів 'Who + could + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "A1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Eylem Çıkarımı (must + V1)",
    "tr": "Onlar bugün pencereyi kapatıyor olmalı.",
    "ua": "Вони́, напе́вно, зачиня́ють вікно́ сього́дні.",
    "uaPron": "voNI, naPEVno, zaçıNYAyut vikNO syoHODni",
    "correctIndex": 2,
    "options": [
      {
        "en": "They must be close the window today.",
        "pron": "dey mast bii klouz dı VİNdou tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('close') varken araya gereksiz 'be' yardımcı fiili eklenmez ('must close')."
      },
      {
        "en": "They must closes the window today.",
        "pron": "dey mast KLOUzız dı VİNdou tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' sonrasında ana fiil her zaman yalın ('close') kalır."
      },
      {
        "en": "They must close the window today.",
        "pron": "dey mast klouz dı VİNdou tıDEY",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "They must to close the window today.",
        "pron": "dey mast tu klouz dı VİNdou tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra 'to' edatı kullanılmaz."
      },
      {
        "en": "They can't close the window today.",
        "pron": "dey kent klouz dı VİNdou tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'can't close' kapatıyor olamaz anlamı verir; oysa güçlü olumlu çıkarım ('must close') yapılmaktadır."
      }
    ],
    "expTR": "Çoğul öznelerle de ana fiillerden önce 'be' konmaz; doğrudan 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "With plural subjects as well, use 'must + base verb (V1)' directly without adding 'be'.",
    "expUA": "З підметом у множині також вживайте 'must + початкове дієслово (V1)' без додавання 'be'."
  },
  {
    "level": "A1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Yer Bildirimi (must be)",
    "tr": "Kedi sandalyenin üzerinde olmalı.",
    "ua": "Кіт, напе́вно, на стільці́.",
    "uaPron": "kit, naPEVno, na stilTSİ",
    "correctIndex": 3,
    "options": [
      {
        "en": "The cat must on the chair.",
        "pron": "dı ket mast on dı çeer",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Yer bildirirken ('on the chair') 'must' kipinden sonra 'be' yardımcı fiili unutulmaz ('must be')."
      },
      {
        "en": "The cat must to be on the chair.",
        "pron": "dı ket mast tu bii on dı çeer",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra asla 'to' edatı getirilmez; doğrudan yalın 'be' kullanılır."
      },
      {
        "en": "The cat must is on the chair.",
        "pron": "dı ket mast iz on dı çeer",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra 'is' çekimi kullanılmaz; fiil yalın halde ('be') kalır."
      },
      {
        "en": "The cat must be on the chair.",
        "pron": "dı ket mast bii on dı çeer",
        "tag": "Strong Certainty (must be)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "The cat mustn't be on the chair.",
        "pron": "dı ket MASınt bii on dı çeer",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('sandalyede olması yasak') bildirir; güçlü olumlu çıkarım için 'must be' kullanılır."
      }
    ],
    "expTR": "Bir canlının veya nesnenin nerede olduğuna dair güçlü kanı varsa 'must be + yer' yapısı kullanılır.",
    "expEN": "Use 'must be + place' when strong clues make you almost certain where someone or something is.",
    "expUA": "Вживайте 'must be + місце', коли вагомі підказки вказують на те, де хтось чи щось зараз перебуває."
  },
  {
    "level": "A1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Eylem ve mustn't Tuzağı (can't + V1)",
    "tr": "Erkek kardeşim bugün arabayı yıkıyor olamaz.",
    "ua": "Мій брат не мо́же ми́ти маши́ну сього́дні.",
    "uaPron": "miy brat ne MOje MItı maŞInu syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "My brother can't wash the car today.",
        "pron": "may BRAdır kent vaş dı kaar tıDEY",
        "tag": "Impossibility (can't + V1)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "My brother mustn't wash the car today.",
        "pron": "may BRAdır MASınt vaş dı kaar tıDEY",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('arabayı yıkaması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't wash' kullanılır."
      },
      {
        "en": "My brother can't washes the car today.",
        "pron": "may BRAdır kent VAşız dı kaar tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra gelen ana fiil '-es' takısı almaz, yalın ('wash') kalır."
      },
      {
        "en": "My brother can't be wash the car today.",
        "pron": "may BRAdır kent bii vaş dı kaar tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('wash') varken araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "My brother can't to wash the car today.",
        "pron": "may BRAdır kent tu vaş dı kaar tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra ana fiilin önüne 'to' edatı getirilmez."
      }
    ],
    "expTR": "Ana fiillerle mantıksal imkânsızlık bildirirken 'mustn't' değil, daima 'can't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'can't + base verb (V1)' (never 'mustn't') to express logical impossibility with an action.",
    "expUA": "Вживайте 'can't + початкове дієслово (V1)' (ніколи не 'mustn't'), щоб виразити логічну неможливість дії."
  },
  {
    "level": "A1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Eylem İhtimali (may + V1)",
    "tr": "Öğretmen bugün sınıfa gelebilir.",
    "ua": "Вчи́тель мо́же прийти́ на уро́к сього́дні.",
    "uaPron": "VÇItel MOje prıyTI na uROK syoHODni",
    "correctIndex": 4,
    "options": [
      {
        "en": "The teacher may to come to class today.",
        "pron": "dı Tİİçır mey tu kam tu kles tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'may' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "The teacher may comes to class today.",
        "pron": "dı Tİİçır mey kamz tu kles tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'may' sonrasında ana fiil '-s' takısı almaz, yalın ('come') kalır."
      },
      {
        "en": "The teacher may be come to class today.",
        "pron": "dı Tİİçır mey bii kam tu kles tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('come') olduğu için araya gereksiz 'be' yardımcı fiili girmez."
      },
      {
        "en": "The teacher mustn't come to class today.",
        "pron": "dı Tİİçır MASınt kam tu kles tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('sınıfa gelmesi yasak') bildirir; oysa burada %50 ihtimal ('may come') anlatılmaktadır."
      },
      {
        "en": "The teacher may come to class today.",
        "pron": "dı Tİİçır mey kam tu kles tıDEY",
        "tag": "Uncertainty (may + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      }
    ],
    "expTR": "Kesin olmayan günlük eylem ihtimallerinde 'may + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'may + base verb (V1)' to express an uncertain possibility.",
    "expUA": "Для вираження ймовірної дії вживається конструкція 'may + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Wh- Özne Sorusu (Who can't be...?)",
    "tr": "Şu anda evde kim olamaz?",
    "ua": "Хто не мо́же бу́ти вдо́ма за́раз?",
    "uaPron": "hto ne MOje BUtı VDOma ZAraz",
    "correctIndex": 2,
    "options": [
      {
        "en": "Who mustn't be at home right now?",
        "pron": "huu MASınt bii et houm rayt nau",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: Mantıksal imkânsızlık sorularında yasak bildiren 'mustn't' değil 'can't' kullanılır."
      },
      {
        "en": "Who can't at home right now?",
        "pron": "huu kent et houm rayt nau",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Yer bildirirken ('at home') 'can't' kipinden sonra 'be' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "Who can't be at home right now?",
        "pron": "huu kent bii et houm rayt nau",
        "tag": "Impossibility (Wh- Soru)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "Who can't is at home right now?",
        "pron": "huu kent iz et houm rayt nau",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' sonrasında 'is' çekimi değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "Who can't to be at home right now?",
        "pron": "huu kent tu bii et houm rayt nau",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra 'to' edatı kullanılmaz."
      }
    ],
    "expTR": "Bir yerde kimin olamayacağını soran özne sorularında 'Who + can't + be + yer?' sırası kullanılır.",
    "expEN": "In subject questions asking who cannot be somewhere, follow 'Who + can't + be + place?'.",
    "expUA": "У питаннях до підмета про те, кого не може бути вдома, використовуйте 'Who + can't + be + місце?'."
  },
  {
    "level": "A1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Eylem Çıkarımı (must + V1)",
    "tr": "Onlar bugün evde akşam yemeği pişiriyor olmalı.",
    "ua": "Вони́, напе́вно, готу́ють вече́рю вдо́ма сього́дні.",
    "uaPron": "voNI, naPEVno, hoTUyut veÇEryu VDOma syoHODni",
    "correctIndex": 1,
    "options": [
      {
        "en": "They must be cook dinner at home today.",
        "pron": "dey mast bii kuk Dİnır et houm tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('cook') varken araya gereksiz 'be' yardımcı fiili eklenmez ('must cook')."
      },
      {
        "en": "They must cook dinner at home today.",
        "pron": "dey mast kuk Dİnır et houm tıDEY",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "They must cooks dinner at home today.",
        "pron": "dey mast kuks Dİnır et houm tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' sonrasında ana fiil her zaman yalın ('cook') kalır."
      },
      {
        "en": "They must to cook dinner at home today.",
        "pron": "dey mast tu kuk Dİnır et houm tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra 'to' edatı kullanılmaz."
      },
      {
        "en": "They can't cook dinner at home today.",
        "pron": "dey kent kuk Dİnır et houm tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'can't cook' pişiriyor olamaz anlamı verir; oysa güçlü olumlu çıkarım ('must cook') yapılmaktadır."
      }
    ],
    "expTR": "Çoğul öznelerle de ana fiillerden önce 'be' konmaz; doğrudan 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "With plural subjects as well, use 'must + base verb (V1)' directly without adding 'be'.",
    "expUA": "З підметом у множині також вживайте 'must + початкове дієслово (V1)' без додавання 'be'."
  },
  {
    "level": "A1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Eylem ve mustn't Tuzağı (can't + V1)",
    "tr": "Çocuk bugün kitabı okuyor olamaz.",
    "ua": "Дити́на не мо́же чита́ти кни́гу сього́дні.",
    "uaPron": "dıTIna ne MOje çıTAtı KNIhu syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "The child can't read the book today.",
        "pron": "dı çayld kent riid dı buk tıDEY",
        "tag": "Impossibility (can't + V1)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "The child mustn't read the book today.",
        "pron": "dı çayld MASınt riid dı buk tıDEY",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('kitabı okuması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't read' kullanılır."
      },
      {
        "en": "The child can't reads the book today.",
        "pron": "dı çayld kent riidz dı buk tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('read') kalır."
      },
      {
        "en": "The child can't be read the book today.",
        "pron": "dı çayld kent bii riid dı buk tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('read') varken araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "The child can't to read the book today.",
        "pron": "dı çayld kent tu riid dı buk tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra ana fiilin önüne 'to' edatı getirilmez."
      }
    ],
    "expTR": "Ana fiillerle mantıksal imkânsızlık bildirirken 'mustn't' değil, daima 'can't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'can't + base verb (V1)' (never 'mustn't') to express logical impossibility with an action.",
    "expUA": "Вживайте 'can't + початкове дієслово (V1)' (ніколи не 'mustn't'), щоб виразити логічну неможливість дії."
  },
  {
    "level": "A1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Yer Bildirimi (must be)",
    "tr": "Arkadaşım parkta olmalı.",
    "ua": "Мій друг, напе́вно, у па́рку.",
    "uaPron": "miy druh, naPEVno, u PARku",
    "correctIndex": 2,
    "options": [
      {
        "en": "My friend must at the park.",
        "pron": "may frend mast et dı park",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Yer bildirirken ('at the park') 'must' kipinden sonra 'be' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "My friend must to be at the park.",
        "pron": "may frend mast tu bii et dı park",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra 'to' edatı kullanılmaz; doğrudan yalın 'be' gelir."
      },
      {
        "en": "My friend must be at the park.",
        "pron": "may frend mast bii et dı park",
        "tag": "Strong Certainty (must be)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "My friend must is at the park.",
        "pron": "may frend mast iz et dı park",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra 'is' çekimi değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "My friend mustn't be at the park.",
        "pron": "may frend MASınt bii et dı park",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('parkta olması yasak') bildirir; güçlü olumlu çıkarım için 'must be' gerekir."
      }
    ],
    "expTR": "Bir kişinin nerede olduğuna dair güçlü ipucu varsa 'must be + yer' yapısı kullanılır.",
    "expEN": "Use 'must be + place' when strong clues show where someone is.",
    "expUA": "Вживайте 'must be + місце', коли вагомі підказки вказують на те, де хтось перебуває."
  },
  {
    "level": "A1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Eylem İhtimali (might + V1)",
    "tr": "O bugün sokakta yürüyebilir.",
    "ua": "Вона́ мо́же погуля́ти на ву́лиці сього́дні.",
    "uaPron": "voNA MOje pohuLYAtı na VUlıtsi syoHODni",
    "correctIndex": 4,
    "options": [
      {
        "en": "She might to walk in the street today.",
        "pron": "şii mayt tu vook in dı striit tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "She might walks in the street today.",
        "pron": "şii mayt vooks in dı striit tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' sonrasında ana fiil '-s' takısı almaz, yalın ('walk') kalır."
      },
      {
        "en": "She might be walk in the street today.",
        "pron": "şii mayt bii vook in dı striit tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('walk') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "She mustn't walk in the street today.",
        "pron": "şii MASınt vook in dı striit tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('sokakta yürümesi yasak') bildirir; oysa burada %50 ihtimal ('might walk') anlatılmaktadır."
      },
      {
        "en": "She might walk in the street today.",
        "pron": "şii mayt vook in dı striit tıDEY",
        "tag": "Uncertainty (might + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      }
    ],
    "expTR": "Kesin olmayan günlük eylem ihtimallerinde 'might + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express an uncertain daily possibility.",
    "expUA": "Для вираження ймовірної повсякденної дії вживається конструкція 'might + початкове дієслово (V1)'."
  },
  {
    "level": "A1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Wh- Sorusu (What must...)",
    "tr": "Öğretmenin bugün neye ihtiyacı olmalı?",
    "ua": "Що, напе́вно, потрі́бно вчи́телю сього́дні?",
    "uaPron": "şço, naPEVno, potRİBno VÇItelyu syoHODni",
    "correctIndex": 1,
    "options": [
      {
        "en": "What the teacher must need today?",
        "pron": "vat dı Tİİçır mast niid tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'must' yardımcı fiili 'the teacher' öznesinden önce gelmelidir."
      },
      {
        "en": "What must the teacher need today?",
        "pron": "vat mast dı Tİİçır niid tıDEY",
        "tag": "Strong Certainty (Wh- Soru)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "What must the teacher needs today?",
        "pron": "vat mast dı Tİİçır niidz tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' sonrasında ana fiil '-s' takısı almaz, yalın ('need') kalır."
      },
      {
        "en": "What must the teacher to need today?",
        "pron": "vat mast dı Tİİçır tu niid tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "What does the teacher must need today?",
        "pron": "vat daz dı Tİİçır mast niid tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'must' kendi başına soru kurar; önüne 'does' yardımcı fiili getirilmez."
      }
    ],
    "expTR": "Kesin çıkarım içeren Wh- sorularında 'What + must + Özne + yalın fiil (V1)?' sırası takip edilir.",
    "expEN": "In Wh- questions of deduction, follow the word order 'What + must + Subject + base verb (V1)?'.",
    "expUA": "У спеціальних питаннях припущення використовується порядок слів 'What + must + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "A1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Eylem İhtimali (could + V1)",
    "tr": "Bugün masada oturabiliriz.",
    "ua": "Ми мо́жемо поси́діти за столо́м сього́дні.",
    "uaPron": "mı MOjemo poSIditı za stoLOM syoHODni",
    "correctIndex": 3,
    "options": [
      {
        "en": "We could to sit at the table today.",
        "pron": "vii kud tu sit et dı TEYbıl tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "We could sits at the table today.",
        "pron": "vii kud sits et dı TEYbıl tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' kipinden sonra gelen fiil '-s' takısı almaz, yalın ('sit') kalır."
      },
      {
        "en": "We could be sit at the table today.",
        "pron": "vii kud bii sit et dı TEYbıl tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('sit') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "We could sit at the table today.",
        "pron": "vii kud sit et dı TEYbıl tıDEY",
        "tag": "Uncertainty (could + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "We mustn't sit at the table today.",
        "pron": "vii MASınt sit et dı TEYbıl tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('oturmamız yasak') bildirir; oysa burada %50 ihtimal ('could sit') ifade edilmektedir."
      }
    ],
    "expTR": "Kesin olmayan günlük ihtimal ve seçeneklerde 'could + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'could + base verb (V1)' to express an uncertain daily possibility.",
    "expUA": "Вживайте 'could + початкове дієслово (V1)' для вираження можливої дії."
  },
  {
    "level": "A2",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Seyahat İpucu ve Eylem (must + V1)",
    "tr": "Kuzenimin bir valizi ve pasaportu var; bugün seyahat ediyor olmalı.",
    "ua": "У моє́ї кузи́ни є валі́за та па́спорт; вона́, напе́вно, подорожу́є сього́дні.",
    "uaPron": "u moYEyi kuZInı ye vaLİza ta PASport; voNA, naPEVno, podoroJUye syoHODni",
    "correctIndex": 2,
    "options": [
      {
        "en": "My cousin has a suitcase and a passport; she must be travel today.",
        "pron": "may KAzın hez ı SUUTkeys end ı PASpoort; şii mast bii TREvıl tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('travel') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must travel')."
      },
      {
        "en": "My cousin has a suitcase and a passport; she must travels today.",
        "pron": "may KAzın hez ı SUUTkeys end ı PASpoort; şii mast TREvılz tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('travel') kalır."
      },
      {
        "en": "My cousin has a suitcase and a passport; she must travel today.",
        "pron": "may KAzın hez ı SUUTkeys end ı PASpoort; şii mast TREvıl tıDEY",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "My cousin has a suitcase and a passport; she must to travel today.",
        "pron": "may KAzın hez ı SUUTkeys end ı PASpoort; şii mast tu TREvıl tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My cousin has a suitcase and a passport; she can't travel today.",
        "pron": "may KAzın hez ı SUUTkeys end ı PASpoort; şii kent TREvıl tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Valizi ve pasaportu hazır olduğu için seyahat edememesi ('can't') değil, seyahat ediyor olması ('must travel') güçlü çıkarımdır."
      }
    ],
    "expTR": "Elimizde valiz ve pasaport gibi somut ipuçları varken bir eylem hakkında kesin çıkarım yapmak için 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' to deduce an action when you have clear clues like a suitcase and passport.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' для впевненого висновку про дію на основі очевидних підказок."
  },
  {
    "level": "A2",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Kafe Ortamı ve mustn't Tuzağı (can't be)",
    "tr": "Bugün kafede kimse yok; garson işte olamaz.",
    "ua": "Сього́дні в кафе́ ніко́го нема́є; офіціа́нт не мо́же бу́ти на робо́ті.",
    "uaPron": "syoHODni v kaFE niKOho neMAye; ofitsiANT ne MOje BUtı na roBOti",
    "correctIndex": 4,
    "options": [
      {
        "en": "Nobody is at the cafe today; the waiter mustn't be at work.",
        "pron": "NOUbadi iz et dı kaFEY tıDEY; dı VEYtır MASınt bii et vörk",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('işte olması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't be' kullanılır."
      },
      {
        "en": "Nobody is at the cafe today; the waiter can't at work.",
        "pron": "NOUbadi iz et dı kaFEY tıDEY; dı VEYtır kent et vörk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Yer bildirirken ('at work') 'can't' kipinden sonra 'be' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "Nobody is at the cafe today; the waiter can't is at work.",
        "pron": "NOUbadi iz et dı kaFEY tıDEY; dı VEYtır kent iz et vörk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra 'is' çekimi değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "Nobody is at the cafe today; the waiter can't to be at work.",
        "pron": "NOUbadi iz et dı kaFEY tıDEY; dı VEYtır kent tu bii et vörk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra 'to' edatı kullanılmaz."
      },
      {
        "en": "Nobody is at the cafe today; the waiter can't be at work.",
        "pron": "NOUbadi iz et dı kaFEY tıDEY; dı VEYtır kent bii et vörk",
        "tag": "Impossibility (can't be)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      }
    ],
    "expTR": "Kafede kimsenin olmaması gibi açık bir çelişki varken bir kişinin orada çalışıyor olamayacağını söylemek için 'can't be' kullanılır.",
    "expEN": "Use 'can't be' (never 'mustn't be') when an obvious clue shows someone cannot be at work.",
    "expUA": "Вживайте 'can't be' (ніколи не 'mustn't be'), коли очевидний факт вказує, що людина не може бути на роботі."
  },
  {
    "level": "A2",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Hava Durumu ve İhtimal (might + V1)",
    "tr": "Bugün yağmur ve kar görüyoruz; turist otelde kalabilir.",
    "ua": "Ми ба́чимо дощ і сніг сього́дні; тури́ст мо́же залиши́тися в готе́лі.",
    "uaPron": "mı BAçımo doşç i snih syoHODni; tuRIST MOje zalıŞItısya v hoTEli",
    "correctIndex": 0,
    "options": [
      {
        "en": "We see rain and snow today; the tourist might stay at the hotel.",
        "pron": "vii sii reyn end snou tıDEY; dı TUrist mayt stey et dı houTEL",
        "tag": "Uncertainty (might + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "We see rain and snow today; the tourist might stays at the hotel.",
        "pron": "vii sii reyn end snou tıDEY; dı TUrist mayt steyz et dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('stay') kalır."
      },
      {
        "en": "We see rain and snow today; the tourist might to stay at the hotel.",
        "pron": "vii sii reyn end snou tıDEY; dı TUrist mayt tu stey et dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "We see rain and snow today; the tourist might be stay at the hotel.",
        "pron": "vii sii reyn end snou tıDEY; dı TUrist mayt bii stey et dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('stay') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "We see rain and snow today; the tourist mustn't stay at the hotel.",
        "pron": "vii sii reyn end snou tıDEY; dı TUrist MASınt stey et dı houTEL",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('otelde kalması yasak') bildirir; oysa hava koşuluna bağlı %50 ihtimal ('might stay') anlatılmaktadır."
      }
    ],
    "expTR": "Hava durumuna bağlı olarak bir kişinin yapabileceği olası eylemleri ifade ederken 'might + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express a possible action depending on the weather.",
    "expUA": "Вживайте 'might + початкове дієслово (V1)' для вираження можливої дії залежно від погоди."
  },
  {
    "level": "A2",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Wh- İhtimal Sorusu (When might...)",
    "tr": "Annem ve babam tren istasyonuna ne zaman varabilir?",
    "ua": "Коли́ мої́ батьки́ мо́жуть прибу́ти на залізни́чний вокза́л?",
    "uaPron": "koLI moYİ batKI MOjut prıBUtı na zalızNIÇnıy vokZAL",
    "correctIndex": 3,
    "options": [
      {
        "en": "When my parents might arrive at the train station?",
        "pron": "ven may PErınts mayt ıRAYV et dı treyn STEYşın",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'might' yardımcı fiili 'my parents' öznesinden önce gelmelidir."
      },
      {
        "en": "When might my parents to arrive at the train station?",
        "pron": "ven mayt may PErınts tu ıRAYV et dı treyn STEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "When do my parents might arrive at the train station?",
        "pron": "ven duu may PErınts mayt ıRAYV et dı treyn STEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'might' kendi başına soru kurar; önüne 'do' yardımcı fiili getirilmez."
      },
      {
        "en": "When might my parents arrive at the train station?",
        "pron": "ven mayt may PErınts ıRAYV et dı treyn STEYşın",
        "tag": "Uncertainty (Wh- Soru)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "When might be my parents arrive at the train station?",
        "pron": "ven mayt bii may PErınts ıRAYV et dı treyn STEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('arrive') varken gereksiz 'be' yardımcı fiili kullanılmaz."
      }
    ],
    "expTR": "Ulaşım ve varış zamanıyla ilgili ihtimal soran Wh- sorularında 'When + might + Özne + yalın fiil (V1)?' sırası kullanılır.",
    "expEN": "In Wh- questions asking about possible arrival times, follow 'When + might + Subject + base verb (V1)?'.",
    "expUA": "У спеціальних питаннях про можливий час прибуття використовується порядок 'When + might + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "A2",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Sağlık İpucu ve Sahiplik (must + V1)",
    "tr": "Teyzem bugün ilaç alıyor; bir sağlık sorunu olmalı.",
    "ua": "Моя́ ті́тка прийма́є лі́ки сього́дні; у не́ї, напе́вно, пробле́ма зі здоро́в'ям.",
    "uaPron": "moYA TİTka prıyMAye Lİkı syoHODni; u NEyi, naPEVno, probLEma zi zdoROVyam",
    "correctIndex": 1,
    "options": [
      {
        "en": "My aunt is taking medicine today; she must has a health problem.",
        "pron": "may ent iz TEYking MEdısın tıDEY; şii mast hez ı helt PROBlım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra 'has' çekimi kullanılmaz; fiil yalın halde ('have') kalır."
      },
      {
        "en": "My aunt is taking medicine today; she must have a health problem.",
        "pron": "may ent iz TEYking MEdısın tıDEY; şii mast hev ı helt PROBlım",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "My aunt is taking medicine today; she must be have a health problem.",
        "pron": "may ent iz TEYking MEdısın tıDEY; şii mast bii hev ı helt PROBlım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('have') olduğu için araya gereksiz 'be' eklenmez ('must have')."
      },
      {
        "en": "My aunt is taking medicine today; she must to have a health problem.",
        "pron": "may ent iz TEYking MEdısın tıDEY; şii mast tu hev ı helt PROBlım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra 'to' edatı kullanılmaz."
      },
      {
        "en": "My aunt is taking medicine today; she can't have a health problem.",
        "pron": "may ent iz TEYking MEdısın tıDEY; şii kent hev ı helt PROBlım",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: İlaç aldığı için bir sağlık sorunu olması güçlü bir çıkarımdır; 'can't have' (olamaz) anlamı bağlama terstir."
      }
    ],
    "expTR": "İlaç almak gibi bir ipucundan yola çıkarak güçlü çıkarım yaparken 'must have' (asla 'must has' değil) kullanılır.",
    "expEN": "Use 'must have' (never 'must has') when making a strong deduction based on a clear clue like taking medicine.",
    "expUA": "Вживайте 'must have' (ніколи не 'must has') для впевненого припущення на основі підказки, як-от прийом ліків."
  },
  {
    "level": "A2",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Alışveriş Ortamı ve mustn't Tuzağı (can't be)",
    "tr": "Market bugün açık değil; kasiyer işte olamaz.",
    "ua": "Продукто́вий магази́н не відчи́нений сього́дні; каси́р не мо́же бу́ти на робо́ті.",
    "uaPron": "produkTOvıy mahaZIN ne vidÇInenıy syoHODni; kaSIR ne MOje BUtı na roBOti",
    "correctIndex": 1,
    "options": [
      {
        "en": "The grocery store is not open today; the cashier mustn't be at work.",
        "pron": "dı GROUsıri stoor iz nat OUpın tıDEY; dı keŞİİR MASınt bii et vörk",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('işte olması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't be' kullanılır."
      },
      {
        "en": "The grocery store is not open today; the cashier can't be at work.",
        "pron": "dı GROUsıri stoor iz nat OUpın tıDEY; dı keŞİİR kent bii et vörk",
        "tag": "Impossibility (can't be)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "The grocery store is not open today; the cashier can't at work.",
        "pron": "dı GROUsıri stoor iz nat OUpın tıDEY; dı keŞİİR kent et vörk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Yer bildirirken ('at work') 'can't' kipinden sonra 'be' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "The grocery store is not open today; the cashier can't is at work.",
        "pron": "dı GROUsıri stoor iz nat OUpın tıDEY; dı keŞİİR kent iz et vörk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra 'is' çekimi değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "The grocery store is not open today; the cashier can't to be at work.",
        "pron": "dı GROUsıri stoor iz nat OUpın tıDEY; dı keŞİİR kent tu bii et vörk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra 'to' edatı kullanılmaz."
      }
    ],
    "expTR": "Marketin kapalı olması gibi açık bir kanıt varken kasiyerin işte olamayacağını belirtmek için 'can't be' kullanılır.",
    "expEN": "Use 'can't be' (never 'mustn't be') when a clear clue shows the cashier cannot be at work.",
    "expUA": "Вживайте 'can't be' (ніколи не 'mustn't be'), коли очевидний факт показує, що касир не може бути на роботі."
  },
  {
    "level": "A2",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Sosyal Hayat ve İhtimal (could + V1)",
    "tr": "Oda arkadaşım bir mesaj gönderdi; bugün bir restoranda yemek yiyebiliriz.",
    "ua": "Мій сусі́д по кімна́ті надісла́в повідо́млення; ми мо́жемо пої́сти в рестора́ні сього́дні.",
    "uaPron": "miy suSİD po kimNAti nadisLAV poviDOMlennya; mı MOjemo poYİstı v restoRAni syoHODni",
    "correctIndex": 3,
    "options": [
      {
        "en": "My roommate sent a message; we could to eat at a restaurant today.",
        "pron": "may RUUMmeyt sent ı MEsıc; vii kud tu iit et ı REStırant tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My roommate sent a message; we could eats at a restaurant today.",
        "pron": "may RUUMmeyt sent ı MEsıc; vii kud iits et ı REStırant tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' sonrasında ana fiil '-s' takısı almaz, yalın ('eat') kalır."
      },
      {
        "en": "My roommate sent a message; we could be eat at a restaurant today.",
        "pron": "may RUUMmeyt sent ı MEsıc; vii kud bii iit et ı REStırant tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('eat') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "My roommate sent a message; we could eat at a restaurant today.",
        "pron": "may RUUMmeyt sent ı MEsıc; vii kud iit et ı REStırant tıDEY",
        "tag": "Uncertainty (could + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "My roommate sent a message; we mustn't eat at a restaurant today.",
        "pron": "may RUUMmeyt sent ı MEsıc; vii MASınt iit et ı REStırant tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('yememiz yasak') bildirir; oysa burada %50 ihtimal ('could eat') anlatılmaktadır."
      }
    ],
    "expTR": "Arkadaş mesajı gibi bir ipucu üzerine olası bir planı ifade ederken 'could + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'could + base verb (V1)' to express a possible plan based on a clue.",
    "expUA": "Вживайте 'could + початкове дієслово (V1)' для вираження можливого плану на основі підказки."
  },
  {
    "level": "A2",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Özel Gün İpucu ve Eylem (must + V1)",
    "tr": "Misafirin bir hediyesi var; bugün bir doğum günü partisine gidiyor olmalı.",
    "ua": "У го́сті є подару́нок; вона́, напе́вно, йде на вечі́рку до дня наро́дження сього́дні.",
    "uaPron": "u HOSti ye podaRUnok; voNA, naPEVno, yde na veÇİRku do dnya naRODjennya syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "The guest has a gift; she must go to a birthday party today.",
        "pron": "dı gest hez ı gift; şii mast gou tu ı BÖRTdey PARti tıDEY",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "The guest has a gift; she must be go to a birthday party today.",
        "pron": "dı gest hez ı gift; şii mast bii gou tu ı BÖRTdey PARti tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('go') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must go')."
      },
      {
        "en": "The guest has a gift; she must goes to a birthday party today.",
        "pron": "dı gest hez ı gift; şii mast gouz tu ı BÖRTdey PARti tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-es' takısı almaz, yalın ('go') kalır."
      },
      {
        "en": "The guest has a gift; she must to go to a birthday party today.",
        "pron": "dı gest hez ı gift; şii mast tu gou tu ı BÖRTdey PARti tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "The guest has a gift; she can't go to a birthday party today.",
        "pron": "dı gest hez ı gift; şii kent gou tu ı BÖRTdey PARti tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Elinde hediye olması doğum günü partisine gittiğine dair güçlü kanıttır; 'can't go' bağlama terstir."
      }
    ],
    "expTR": "Elinde hediye olması gibi somut bir ipucundan yola çıkarak eylem çıkarımı yaparken 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' to deduce an action from a clear clue like holding a gift.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' для висновку про дію на основі такої підказки, як подарунок."
  },
  {
    "level": "A2",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Wh- Yer Elemesi Sorusu (Where can't... be?)",
    "tr": "Yatak odasına ve oturma odasına baktık; biletim nerede olamaz?",
    "ua": "Ми подиви́лися в спа́льні та віта́льні; де не мо́же бу́ти мій квито́к?",
    "uaPron": "mı podıVIlısya v SPALni ta viTALni; de ne MOje BUtı miy kvıTOK",
    "correctIndex": 4,
    "options": [
      {
        "en": "We looked in the bedroom and the living room; where mustn't my ticket be?",
        "pron": "vii lukt in dı BEDruum end dı Lİving ruum; veer MASınt may Tİkıt bii",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: Mantıksal imkânsızlık sorularında yasak bildiren 'mustn't' değil 'can't' kullanılır."
      },
      {
        "en": "We looked in the bedroom and the living room; where my ticket can't be?",
        "pron": "vii lukt in dı BEDruum end dı Lİving ruum; veer may Tİkıt kent bii",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'can't' yardımcı fiili 'my ticket' öznesinden önce gelmelidir."
      },
      {
        "en": "We looked in the bedroom and the living room; where can't be my ticket?",
        "pron": "vii lukt in dı BEDruum end dı Lİving ruum; veer kent bii may Tİkıt",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: İngilizce soru sırasına göre özne ('my ticket') 'can't' ile 'be' arasında yer almalıdır."
      },
      {
        "en": "We looked in the bedroom and the living room; where can't my ticket is?",
        "pron": "vii lukt in dı BEDruum end dı Lİving ruum; veer kent may Tİkıt iz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' sonrasında 'is' çekimi değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "We looked in the bedroom and the living room; where can't my ticket be?",
        "pron": "vii lukt in dı BEDruum end dı Lİving ruum; veer kent may Tİkıt bii",
        "tag": "Impossibility (Wh- Soru)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      }
    ],
    "expTR": "Evdeki odalar kontrol edildikten sonra bir eşyanın nerede olamayacağını sorarken 'Where + can't + Özne + be?' sırası kullanılır.",
    "expEN": "After checking rooms, ask where an item cannot be using 'Where + can't + Subject + be?'.",
    "expUA": "Перевіривши кімнати, запитуйте про неможливе місцезнаходження речі за схемою 'Where + can't + Підмет + be?'."
  },
  {
    "level": "A2",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Hafta Sonu Rutini ve İhtimal (might + V1)",
    "tr": "Amcam hafta sonu yüzüyor ve egzersiz yapıyor; bugün evde dinlenebilir.",
    "ua": "Мій дя́дько пла́ває та трену́ється на вихідни́х; він мо́же відпочи́ти вдо́ма сього́дні.",
    "uaPron": "miy DYADko PLAvaye ta treNUyetsya na vıhidNIH; vin MOje vidpoÇItı VDOma syoHODni",
    "correctIndex": 2,
    "options": [
      {
        "en": "My uncle swims and exercises on the weekend; he might rests at home today.",
        "pron": "may ANkıl svimz end EKsırsayzız on dı VİİKend; hii mayt rests et houm tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('rest') kalır."
      },
      {
        "en": "My uncle swims and exercises on the weekend; he might to rest at home today.",
        "pron": "may ANkıl svimz end EKsırsayzız on dı VİİKend; hii mayt tu rest et houm tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "My uncle swims and exercises on the weekend; he might rest at home today.",
        "pron": "may ANkıl svimz end EKsırsayzız on dı VİİKend; hii mayt rest et houm tıDEY",
        "tag": "Uncertainty (might + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "My uncle swims and exercises on the weekend; he might be rest at home today.",
        "pron": "may ANkıl svimz end EKsırsayzız on dı VİİKend; hii mayt bii rest et houm tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('rest') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "My uncle swims and exercises on the weekend; he mustn't rest at home today.",
        "pron": "may ANkıl svimz end EKsırsayzız on dı VİİKend; hii MASınt rest et houm tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('dinlenmesi yasak') bildirir; oysa burada %50 ihtimal ('might rest') ifade edilmektedir."
      }
    ],
    "expTR": "Bir kişinin hafta sonu alışkanlıklarına bakarak şu an yapabileceği olası eylemi söylerken 'might + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express a possible action based on someone's weekend routine.",
    "expUA": "Вживайте 'might + початкове дієслово (V1)' для вираження можливої дії на основі звичок на вихідних."
  },
  {
    "level": "A2",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Hazırlık İpucu ve Eylem (must + V1)",
    "tr": "Hemşire ceketini ve ayakkabılarını giyiyor; hastaneden ayrılıyor olmalı.",
    "ua": "Медсестра́ одяга́є ку́ртку та взуття́; вона́, напе́вно, йде з ліка́рні.",
    "uaPron": "medsestRA odyaHAye KURTku ta vzutTYA; voNA, naPEVno, yde z liKARni",
    "correctIndex": 4,
    "options": [
      {
        "en": "The nurse is wearing a jacket and shoes; she must be leave the hospital.",
        "pron": "dı nörs iz VEring ı CEkıt end şuuz; şii mast bii liiv dı HOSpitıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('leave') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must leave')."
      },
      {
        "en": "The nurse is wearing a jacket and shoes; she must leaves the hospital.",
        "pron": "dı nörs iz VEring ı CEkıt end şuuz; şii mast liivz dı HOSpitıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('leave') kalır."
      },
      {
        "en": "The nurse is wearing a jacket and shoes; she must to leave the hospital.",
        "pron": "dı nörs iz VEring ı CEkıt end şuuz; şii mast tu liiv dı HOSpitıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "The nurse is wearing a jacket and shoes; she can't leave the hospital.",
        "pron": "dı nörs iz VEring ı CEkıt end şuuz; şii kent liiv dı HOSpitıl",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Ceketini ve ayakkabılarını giymesi hastaneden ayrıldığına dair güçlü kanıttır; 'can't leave' (ayrılamaz) anlamı bağlama terstir."
      },
      {
        "en": "The nurse is wearing a jacket and shoes; she must leave the hospital.",
        "pron": "dı nörs iz VEring ı CEkıt end şuuz; şii mast liiv dı HOSpitıl",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      }
    ],
    "expTR": "Ceket ve ayakkabı giymek gibi somut bir hazırlık ipucundan yola çıkarak eylem çıkarımı yaparken 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' to deduce an action from a clear clue like putting on a jacket and shoes.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' для висновку про дію на основі такої підказки, як одягання куртки та взуття."
  },
  {
    "level": "A2",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Havaalanı İpucu ve mustn't Tuzağı (can't + V1)",
    "tr": "Şoför havaalanında biriyle konuşuyor; şu anda otobüsü sürüyor olamaz.",
    "ua": "Воді́й розмовля́є з ки́мось в аеропорту́; він не мо́же керува́ти авто́бусом.",
    "uaPron": "voDİY rozmovLYAye z KImos v aeroPORtu; vin ne MOje keruVAtı avTObusom",
    "correctIndex": 0,
    "options": [
      {
        "en": "The driver is talking to someone at the airport; he can't drive the bus.",
        "pron": "dı DRAYvır iz TOKing tu SAMvan et di EERport; hii kent drayv dı bas",
        "tag": "Impossibility (can't + V1)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "The driver is talking to someone at the airport; he mustn't drive the bus.",
        "pron": "dı DRAYvır iz TOKing tu SAMvan et di EERport; hii MASınt drayv dı bas",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('otobüsü sürmesi yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't drive' kullanılır."
      },
      {
        "en": "The driver is talking to someone at the airport; he can't drives the bus.",
        "pron": "dı DRAYvır iz TOKing tu SAMvan et di EERport; hii kent drayvz dı bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('drive') kalır."
      },
      {
        "en": "The driver is talking to someone at the airport; he can't be drive the bus.",
        "pron": "dı DRAYvır iz TOKing tu SAMvan et di EERport; hii kent bii drayv dı bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('drive') varken araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "The driver is talking to someone at the airport; he can't to drive the bus.",
        "pron": "dı DRAYvır iz TOKing tu SAMvan et di EERport; hii kent tu drayv dı bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra ana fiilin önüne 'to' edatı getirilmez."
      }
    ],
    "expTR": "Şoförün havaalanında biriyle konuşuyor olması gibi açık bir çelişki varken otobüsü sürüyor olamayacağını belirtmek için 'can't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'can't + base verb (V1)' (never 'mustn't') when an obvious fact shows someone cannot be performing an action.",
    "expUA": "Вживайте 'can't + початкове дієслово (V1)' (ніколи не 'mustn't'), коли очевидний факт вказує, що людина не може виконувати дію."
  },
  {
    "level": "A2",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Hava Durumu ve Tamirat İhtimali (might + V1)",
    "tr": "Bugün yağmur görmüyoruz; komşum bahçe kapısını tamir edebilir.",
    "ua": "Ми не ба́чимо дощу́ сього́дні; мій сусі́д мо́же полаго́дити садо́ві две́рі.",
    "uaPron": "mı ne BAçımo doşÇU syoHODni; miy suSİD MOje polaHOdıtı saDOvi DV Eri",
    "correctIndex": 2,
    "options": [
      {
        "en": "We see no rain today; my neighbor might fixes the garden door.",
        "pron": "vii sii nou reyn tıDEY; may NEYbır mayt FİK-sız dı GAARdın door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' kipinden sonra gelen ana fiil '-es' takısı almaz, yalın ('fix') kalır."
      },
      {
        "en": "We see no rain today; my neighbor might to fix the garden door.",
        "pron": "vii sii nou reyn tıDEY; may NEYbır mayt tu fiks dı GAARdın door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "We see no rain today; my neighbor might fix the garden door.",
        "pron": "vii sii nou reyn tıDEY; may NEYbır mayt fiks dı GAARdın door",
        "tag": "Uncertainty (might + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "We see no rain today; my neighbor might be fix the garden door.",
        "pron": "vii sii nou reyn tıDEY; may NEYbır mayt bii fiks dı GAARdın door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('fix') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "We see no rain today; my neighbor mustn't fix the garden door.",
        "pron": "vii sii nou reyn tıDEY; may NEYbır MASınt fiks dı GAARdın door",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('tamir etmesi yasak') bildirir; oysa burada %50 ihtimal ('might fix') anlatılmaktadır."
      }
    ],
    "expTR": "Yağmur olmaması gibi uygun bir koşula dayanarak gerçekleşebilecek olası bir işi söylerken 'might + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express a possible action depending on favorable weather.",
    "expUA": "Вживайте 'might + початкове дієслово (V1)' для вираження можливої дії за сприятливої погоди."
  },
  {
    "level": "A2",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Wh- İhtimal Sorusu (Where could...)",
    "tr": "Oda arkadaşım bu şehirde nerede iş bulabilir?",
    "ua": "Де мій сусі́д по кімна́ті мо́же знайти́ робо́ту в цьо́му мі́сті?",
    "uaPron": "de miy suSİD po kimNAti MOje znayTI roBOtu v TSYOmu MİSti",
    "correctIndex": 1,
    "options": [
      {
        "en": "Where my roommate could find a job in this city?",
        "pron": "veer may RUUMmeyt kud faynd ı cab in dis Sİti",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'could' yardımcı fiili 'my roommate' öznesinden önce gelmelidir."
      },
      {
        "en": "Where could my roommate find a job in this city?",
        "pron": "veer kud may RUUMmeyt faynd ı cab in dis Sİti",
        "tag": "Uncertainty (Wh- Soru)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "Where could my roommate to find a job in this city?",
        "pron": "veer kud may RUUMmeyt tu faynd ı cab in dis Sİti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Where does my roommate could find a job in this city?",
        "pron": "veer daz may RUUMmeyt kud faynd ı cab in dis Sİti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' kendi başına soru kurar; önüne 'does' yardımcı fiili getirilmez."
      },
      {
        "en": "Where could be my roommate find a job in this city?",
        "pron": "veer kud bii may RUUMmeyt faynd ı cab in dis Sİti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('find') varken gereksiz 'be' yardımcı fiili kullanılmaz."
      }
    ],
    "expTR": "Olasılık ve seçenek soran Wh- sorularında 'Where + could / might + Özne + yalın fiil (V1)?' sırası takip edilir.",
    "expEN": "In Wh- questions asking about possible options, follow 'Where + could / might + Subject + base verb (V1)?'.",
    "expUA": "У спеціальних питаннях про можливі варіанти використовується порядок 'Where + could / might + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "A2",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Okul ve Etkinlik İpucu (must + V1)",
    "tr": "Herkes sınıfta bir şarkı çalışıyor; tatil için hazırlanıyor olmalılar.",
    "ua": "Усі́ репети́рують пі́сню в кла́сі; вони́, напе́вно, готу́ються до свя́та.",
    "uaPron": "uSİ repeTIruyut Pİsnyu v KLAsi; voNI, naPEVno, hoTUyutsya do SVYAta",
    "correctIndex": 3,
    "options": [
      {
        "en": "Everybody is practicing a song in class; they must be prepare for the holiday.",
        "pron": "EVribadi iz PREKtısing ı song in kles; dey mast bii priPEER for dı HAlıdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('prepare') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must prepare')."
      },
      {
        "en": "Everybody is practicing a song in class; they must prepares for the holiday.",
        "pron": "EVribadi iz PREKtısing ı song in kles; dey mast priPEERZ for dı HAlıdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('prepare') kalır."
      },
      {
        "en": "Everybody is practicing a song in class; they must to prepare for the holiday.",
        "pron": "EVribadi iz PREKtısing ı song in kles; dey mast tu priPEER for dı HAlıdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra 'to' edatı kullanılmaz."
      },
      {
        "en": "Everybody is practicing a song in class; they must prepare for the holiday.",
        "pron": "EVribadi iz PREKtısing ı song in kles; dey mast priPEER for dı HAlıdey",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "Everybody is practicing a song in class; they can't prepare for the holiday.",
        "pron": "EVribadi iz PREKtısing ı song in kles; dey kent priPEER for dı HAlıdey",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Sınıfta şarkı provası yapmaları tatil hazırlığına dair güçlü kanıttır; 'can't prepare' (hazırlanamazlar) anlamı bağlama terstir."
      }
    ],
    "expTR": "Sınıfta şarkı çalışılması gibi somut bir ipucundan yola çıkarak güçlü çıkarım yaparken 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' to make a strong deduction from a clear clue like practicing a song in class.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' для впевненого висновку на основі підказки, як-от репетиція пісні в класі."
  },
  {
    "level": "A2",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Sinema İpucu ve Eylem (must + V1)",
    "tr": "Kuzenimin sinema salonunda bir bileti var; bugün bir film izliyor olmalı.",
    "ua": "У мого́ кузе́на є квито́к у кінотеа́трі; він, напе́вно, ди́виться фільм сього́дні.",
    "uaPron": "u moHO kuZEna ye kvıTOK u kinoteATri; vin, naPEVno, DIvıtsya film syoHODni",
    "correctIndex": 2,
    "options": [
      {
        "en": "My cousin has a ticket at the movie theater; he must be watch a movie today.",
        "pron": "may KAzın hez ı Tİkıt et dı MUUvi Tİİdır; hii mast bii vaç ı MUUvi tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('watch') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must watch')."
      },
      {
        "en": "My cousin has a ticket at the movie theater; he must watches a movie today.",
        "pron": "may KAzın hez ı Tİkıt et dı MUUvi Tİİdır; hii mast VAçız ı MUUvi tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-es' takısı almaz, yalın ('watch') kalır."
      },
      {
        "en": "My cousin has a ticket at the movie theater; he must watch a movie today.",
        "pron": "may KAzın hez ı Tİkıt et dı MUUvi Tİİdır; hii mast vaç ı MUUvi tıDEY",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "My cousin has a ticket at the movie theater; he must to watch a movie today.",
        "pron": "may KAzın hez ı Tİkıt et dı MUUvi Tİİdır; hii mast tu vaç ı MUUvi tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My cousin has a ticket at the movie theater; he can't watch a movie today.",
        "pron": "may KAzın hez ı Tİkıt et dı MUUvi Tİİdır; hii kent vaç ı MUUvi tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Sinema bileti elinde olduğu için film izleyememesi ('can't watch') değil, film izliyor olması ('must watch') güçlü çıkarımdır."
      }
    ],
    "expTR": "Sinema bileti gibi somut bir kanıta dayanarak eylem çıkarımı yaparken 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' to deduce an action when you have a clear clue like a movie ticket.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' для висновку про дію на основі такої підказки, як квиток у кіно."
  },
  {
    "level": "A2",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Ofis Ortamı ve mustn't Tuzağı (can't be)",
    "tr": "Bugün ofiste kimseyi görmüyoruz; annem ve babam işte olamaz.",
    "ua": "Ми ніко́го не ба́чимо в о́фісі сього́дні; мої́ батьки́ не мо́жуть бу́ти на робо́ті.",
    "uaPron": "mı niKOho ne BAçımo v Ofisi syoHODni; moYİ batKI ne MOjut BUtı na roBOti",
    "correctIndex": 0,
    "options": [
      {
        "en": "We see nobody in the office today; my parents can't be at work.",
        "pron": "vii sii NOUbadi in di OFis tıDEY; may PErınts kent bii et vörk",
        "tag": "Impossibility (can't be)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "We see nobody in the office today; my parents mustn't be at work.",
        "pron": "vii sii NOUbadi in di OFis tıDEY; may PErınts MASınt bii et vörk",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('işte olmaları yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't be' kullanılır."
      },
      {
        "en": "We see nobody in the office today; my parents can't at work.",
        "pron": "vii sii NOUbadi in di OFis tıDEY; may PErınts kent et vörk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Yer bildirirken ('at work') 'can't' kipinden sonra 'be' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "We see nobody in the office today; my parents can't are at work.",
        "pron": "vii sii NOUbadi in di OFis tıDEY; may PErınts kent aar et vörk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra 'are' çekimi değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "We see nobody in the office today; my parents can't to be at work.",
        "pron": "vii sii NOUbadi in di OFis tıDEY; may PErınts kent tu bii et vörk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra 'to' edatı kullanılmaz."
      }
    ],
    "expTR": "Ofiste kimsenin olmaması gibi açık bir kanıt varken birinin işte olamayacağını belirtmek için 'can't be' kullanılır.",
    "expEN": "Use 'can't be' (never 'mustn't be') when an obvious clue shows someone cannot be at work.",
    "expUA": "Вживайте 'can't be' (ніколи не 'mustn't be'), коли очевидний факт вказує, що людина не може бути на роботі."
  },
  {
    "level": "A2",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Ödev Sonrası İhtimal (might + V1)",
    "tr": "Kız kardeşim ödevini bitirdi; müzik dinleyebilir veya bir arkadaşına mesaj atabilir.",
    "ua": "Моя́ сестра́ закінчи́ла дома́шнє завда́ння; вона́ мо́же послу́хати му́зику або́ написа́ти дру́гу.",
    "uaPron": "moYA sestRA zakinÇIla doMAşnye zavDANnya; voNA MOje posLUhatı MUzıku aBO napıSAtı DRUhu",
    "correctIndex": 4,
    "options": [
      {
        "en": "My sister finished her homework; she might listens to music or text a friend.",
        "pron": "may SİStır Fİnişt hör HOUMvörk; şii mayt Lİsıns tu MYUUzik oor tekst ı frend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('listen') kalır."
      },
      {
        "en": "My sister finished her homework; she might to listen to music or text a friend.",
        "pron": "may SİStır Fİnişt hör HOUMvörk; şii mayt tu Lİsın tu MYUUzik oor tekst ı frend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "My sister finished her homework; she might be listen to music or text a friend.",
        "pron": "may SİStır Fİnişt hör HOUMvörk; şii mayt bii Lİsın tu MYUUzik oor tekst ı frend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('listen') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "My sister finished her homework; she mustn't listen to music or text a friend.",
        "pron": "may SİStır Fİnişt hör HOUMvörk; şii MASınt Lİsın tu MYUUzik oor tekst ı frend",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak bildirir; oysa ödevini bitirdiği için %50 ihtimal ('might listen') anlatılmaktadır."
      },
      {
        "en": "My sister finished her homework; she might listen to music or text a friend.",
        "pron": "may SİStır Fİnişt hör HOUMvörk; şii mayt Lİsın tu MYUUzik oor tekst ı frend",
        "tag": "Uncertainty (might + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      }
    ],
    "expTR": "Bir işin tamamlanmasının ardından yapılabilecek olası eylemleri ifade ederken 'might + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express possible actions after finishing a task.",
    "expUA": "Вживайте 'might + початкове дієслово (V1)' для вираження можливих дій після завершення завдання."
  },
  {
    "level": "A2",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Wh- İhtimal Sorusu (What might...)",
    "tr": "Teyzem bugün alışveriş merkezinde ne seçebilir?",
    "ua": "Що моя́ ті́тка мо́же вибра́ти в торго́вому це́нтрі сього́дні?",
    "uaPron": "şço moYA TİTka MOje VIbratı v torHOvomu TSENTri syoHODni",
    "correctIndex": 1,
    "options": [
      {
        "en": "What my aunt might choose at the shopping mall today?",
        "pron": "vat may ent mayt çuuz et dı ŞOPing mool tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'might' yardımcı fiili 'my aunt' öznesinden önce gelmelidir."
      },
      {
        "en": "What might my aunt choose at the shopping mall today?",
        "pron": "vat mayt may ent çuuz et dı ŞOPing mool tıDEY",
        "tag": "Uncertainty (Wh- Soru)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "What might my aunt to choose at the shopping mall today?",
        "pron": "vat mayt may ent tu çuuz et dı ŞOPing mool tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "What does my aunt might choose at the shopping mall today?",
        "pron": "vat daz may ent mayt çuuz et dı ŞOPing mool tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'might' kendi başına soru kurar; önüne 'does' yardımcı fiili getirilmez."
      },
      {
        "en": "What might be my aunt choose at the shopping mall today?",
        "pron": "vat mayt bii may ent çuuz et dı ŞOPing mool tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('choose') varken gereksiz 'be' yardımcı fiili kullanılmaz."
      }
    ],
    "expTR": "Alışveriş veya seçim ihtimali soran Wh- sorularında 'What + might + Özne + yalın fiil (V1)?' sırası takip edilir.",
    "expEN": "In Wh- questions asking about possible choices, follow 'What + might + Subject + base verb (V1)?'.",
    "expUA": "У спеціальних питаннях про можливий вибір використовується порядок 'What + might + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "A2",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Seyahat Engeli ve mustn't Tuzağı (can't + V1)",
    "tr": "Turist pasaportunu kaybetti; bugün havaalanından ayrılamaz.",
    "ua": "Тури́ст загуби́в свій па́спорт; він не мо́же пої́хати з аеропо́рту сього́дні.",
    "uaPron": "tuRIST zahuBIV sviy PASport; vin ne MOje poYİhatı z aeroPORtu syoHODni",
    "correctIndex": 3,
    "options": [
      {
        "en": "The tourist lost his passport; he mustn't leave the airport today.",
        "pron": "dı TUrist lost hiz PASpoort; hii MASınt liiv di EERport tıDEY",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak bildirir; pasaport kaybı nedeniyle mantıksal imkânsızlık çıkarımı için 'can't leave' kullanılır."
      },
      {
        "en": "The tourist lost his passport; he can't leaves the airport today.",
        "pron": "dı TUrist lost hiz PASpoort; hii kent liivz di EERport tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('leave') kalır."
      },
      {
        "en": "The tourist lost his passport; he can't be leave the airport today.",
        "pron": "dı TUrist lost hiz PASpoort; hii kent bii liiv di EERport tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('leave') varken araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "The tourist lost his passport; he can't leave the airport today.",
        "pron": "dı TUrist lost hiz PASpoort; hii kent liiv di EERport tıDEY",
        "tag": "Impossibility (can't + V1)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "The tourist lost his passport; he can't to leave the airport today.",
        "pron": "dı TUrist lost hiz PASpoort; hii kent tu liiv di EERport tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra ana fiilin önüne 'to' edatı getirilmez."
      }
    ],
    "expTR": "Pasaport kaybı gibi kesin bir engel varken bir kişinin ayrılamayacağını söylemek için 'can't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'can't + base verb (V1)' (never 'mustn't') when an obstacle makes an action logically impossible.",
    "expUA": "Вживайте 'can't + початкове дієслово (V1)' (ніколи не 'mustn't'), коли перешкода робить дію логічно неможливою."
  },
  {
    "level": "A2",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Yolculuk Hazırlığı ve Eylem (must + V1)",
    "tr": "Oda arkadaşım kıyafetlerini ve ayakkabılarını topluyor; bugün tatile gidiyor olmalı.",
    "ua": "Мій сусі́д по кімна́ті паку́є о́дяг та взуття́; він, напе́вно, ї́де у відпу́стку сього́дні.",
    "uaPron": "miy suSİD po kimNAti paKUye Odyah ta vzutTYA; vin, naPEVno, Yİde u vidPUSTku syoHODni",
    "correctIndex": 4,
    "options": [
      {
        "en": "My roommate is packing clothes and shoes; he must be travel for a vacation today.",
        "pron": "may RUUMmeyt iz PEking kloudz end şuuz; hii mast bii TREvıl for ı veyKEYşın tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('travel') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must travel')."
      },
      {
        "en": "My roommate is packing clothes and shoes; he must travels for a vacation today.",
        "pron": "may RUUMmeyt iz PEking kloudz end şuuz; hii mast TREvılz for ı veyKEYşın tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('travel') kalır."
      },
      {
        "en": "My roommate is packing clothes and shoes; he must to travel for a vacation today.",
        "pron": "may RUUMmeyt iz PEking kloudz end şuuz; hii mast tu TREvıl for ı veyKEYşın tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My roommate is packing clothes and shoes; he can't travel for a vacation today.",
        "pron": "may RUUMmeyt iz PEking kloudz end şuuz; hii kent TREvıl for ı veyKEYşın tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Kıyafet ve ayakkabı toplaması tatile gittiğine dair güçlü kanıttır; 'can't travel' (seyahat edemez) anlamı bağlama terstir."
      },
      {
        "en": "My roommate is packing clothes and shoes; he must travel for a vacation today.",
        "pron": "may RUUMmeyt iz PEking kloudz end şuuz; hii mast TREvıl for ı veyKEYşın tıDEY",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      }
    ],
    "expTR": "Kıyafet ve ayakkabı toplamak gibi somut bir hazırlık ipucundan yola çıkarak eylem çıkarımı yaparken 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' to deduce an action from a clear clue like packing clothes and shoes.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' для висновку про дію на основі такої підказки, як пакування одягу та взуття."
  },
  {
    "level": "A2",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Yer Çelişkisi ve mustn't Tuzağı (can't be)",
    "tr": "Komşum şehirde araba sürüyor; dairede olamaz.",
    "ua": "Моя́ сусі́дка керу́є маши́ною в мі́сті; вона́ не мо́же бу́ти у кварти́рі.",
    "uaPron": "moYA suSİDka keRUye maŞInoyu v MİSti; voNA ne MOje BUtı u kvarTIri",
    "correctIndex": 1,
    "options": [
      {
        "en": "My neighbor is driving a car in the city; she mustn't be in the apartment.",
        "pron": "may NEYbır iz DRAYving ı kaar in dı Sİti; şii MASınt bii in di ıPARTmınt",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('dairede olması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't be' kullanılır."
      },
      {
        "en": "My neighbor is driving a car in the city; she can't be in the apartment.",
        "pron": "may NEYbır iz DRAYving ı kaar in dı Sİti; şii kent bii in di ıPARTmınt",
        "tag": "Impossibility (can't be)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "My neighbor is driving a car in the city; she can't in the apartment.",
        "pron": "may NEYbır iz DRAYving ı kaar in dı Sİti; şii kent in di ıPARTmınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Yer bildirirken ('in the apartment') 'can't' kipinden sonra 'be' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "My neighbor is driving a car in the city; she can't is in the apartment.",
        "pron": "may NEYbır iz DRAYving ı kaar in dı Sİti; şii kent iz in di ıPARTmınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra 'is' çekimi değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "My neighbor is driving a car in the city; she can't to be in the apartment.",
        "pron": "may NEYbır iz DRAYving ı kaar in dı Sİti; şii kent tu bii in di ıPARTmınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra 'to' edatı kullanılmaz."
      }
    ],
    "expTR": "Bir kişinin aynı anda şehirde araba sürerken evde olamayacağını vurgulamak için 'can't be + yer' yapısı kullanılır.",
    "expEN": "Use 'can't be + place' (never 'mustn't be') when someone is clearly somewhere else.",
    "expUA": "Вживайте 'can't be + місце' (ніколи не 'mustn't be'), коли людина очевидно перебуває в іншому місці."
  },
  {
    "level": "A2",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Ev Hazırlığı ve İhtimal (could + V1)",
    "tr": "Annem ve babam yiyecek ve çay hazırlıyor; hafta sonu bir misafir davet edebilirler.",
    "ua": "Мої́ батьки́ готу́ють ї́жу та чай; вони́ мо́жуть запроси́ти го́стя на вихідни́х.",
    "uaPron": "moYİ batKI hoTUyut Yİju ta çay; voNI MOjut zaproSItı HOStya na vıhidNIH",
    "correctIndex": 3,
    "options": [
      {
        "en": "My parents are preparing food and tea; they could to invite a guest on the weekend.",
        "pron": "may PErınts aar priPEring fuud end tii; dey kud tu inVAYT ı gest on dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My parents are preparing food and tea; they could invites a guest on the weekend.",
        "pron": "may PErınts aar priPEring fuud end tii; dey kud inVAYTS ı gest on dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' sonrasında ana fiil '-s' takısı almaz, yalın ('invite') kalır."
      },
      {
        "en": "My parents are preparing food and tea; they could be invite a guest on the weekend.",
        "pron": "may PErınts aar priPEring fuud end tii; dey kud bii inVAYT ı gest on dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('invite') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "My parents are preparing food and tea; they could invite a guest on the weekend.",
        "pron": "may PErınts aar priPEring fuud end tii; dey kud inVAYT ı gest on dı VİİKend",
        "tag": "Uncertainty (could + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "My parents are preparing food and tea; they mustn't invite a guest on the weekend.",
        "pron": "may PErınts aar priPEring fuud end tii; dey MASınt inVAYT ı gest on dı VİİKend",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('davet etmeleri yasak') bildirir; oysa burada %50 ihtimal ('could invite') anlatılmaktadır."
      }
    ],
    "expTR": "Mutfakta hazırlık yapılması gibi bir ipucuna dayanarak olası bir planı ifade ederken 'could + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'could + base verb (V1)' to express a possible plan suggested by preparations at home.",
    "expUA": "Вживайте 'could + початкове дієслово (V1)' для вираження можливого плану на основі домашніх приготувань."
  },
  {
    "level": "A2",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Wh- İhtimal Sorusu (Who might...)",
    "tr": "Bugün teyzeme kim bir e-posta gönderebilir?",
    "ua": "Хто мо́же надісла́ти електро́нного листа́ мої́й ті́тці сього́дні?",
    "uaPron": "hto MOje nadisLAtı elektRONnoho lısTA moYİY TİTtsi syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "Who might send an email to my aunt today?",
        "pron": "huu mayt send en İİmeyl tu may ent tıDEY",
        "tag": "Uncertainty (Wh- Soru)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "Who might sends an email to my aunt today?",
        "pron": "huu mayt sendz en İİmeyl tu may ent tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('send') kalır."
      },
      {
        "en": "Who might to send an email to my aunt today?",
        "pron": "huu mayt tu send en İİmeyl tu may ent tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Who does might send an email to my aunt today?",
        "pron": "huu daz mayt send en İİmeyl tu may ent tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'might' kendi başına soru kurar; önüne 'does' yardımcı fiili getirilmez."
      },
      {
        "en": "Who might be send an email to my aunt today?",
        "pron": "huu mayt bii send en İİmeyl tu may ent tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('send') varken araya gereksiz 'be' yardımcı fiili eklenmez."
      }
    ],
    "expTR": "Özneyi soran ihtimal cümlelerinde 'Who + might / could + yalın fiil (V1)?' dizilimi kullanılır.",
    "expEN": "In subject questions asking about possibility, follow 'Who + might / could + base verb (V1)?'.",
    "expUA": "У питаннях до підмета про ймовірність використовується схема 'Who + might / could + початкове дієслово (V1)?'."
  },
  {
    "level": "A2",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Sınav Başarısı ve Biliş Çıkarımı (must + V1)",
    "tr": "Öğrenci her test sorusunu cevaplıyor; sınavı anlıyor olmalı.",
    "ua": "Студе́нтка відповіда́є на ко́жне тесто́ве пита́ння; вона́, напе́вно, розумі́є і́спит.",
    "uaPron": "stuDENTka vidpoviDAye na KOJne TESTOve pıTANnya; voNA, naPEVno, rozuMİye İspıt",
    "correctIndex": 2,
    "options": [
      {
        "en": "The student is answering every test problem; she must be understand the exam.",
        "pron": "dı STYUUdınt iz ENsıring EVri test PROBlım; şii mast bii andırSTEND di igZEM",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('understand') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must understand')."
      },
      {
        "en": "The student is answering every test problem; she must understands the exam.",
        "pron": "dı STYUUdınt iz ENsıring EVri test PROBlım; şii mast andırSTENDZ di igZEM",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('understand') kalır."
      },
      {
        "en": "The student is answering every test problem; she must understand the exam.",
        "pron": "dı STYUUdınt iz ENsıring EVri test PROBlım; şii mast andırSTEND di igZEM",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "The student is answering every test problem; she must to understand the exam.",
        "pron": "dı STYUUdınt iz ENsıring EVri test PROBlım; şii mast tu andırSTEND di igZEM",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra 'to' edatı kullanılmaz."
      },
      {
        "en": "The student is answering every test problem; she can't understand the exam.",
        "pron": "dı STYUUdınt iz ENsıring EVri test PROBlım; şii kent andırSTEND di igZEM",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Her test sorusunu cevaplaması sınavı anladığına dair güçlü kanıttır; 'can't understand' (anlayamaz) anlamı bağlama terstir."
      }
    ],
    "expTR": "Bilişsel fiillerle ('understand') güçlü çıkarım yaparken 'be' kullanılmaz; doğrudan 'must + yalın fiil (V1)' getirilir.",
    "expEN": "With stative verbs like 'understand', do not add 'be'; use 'must + base verb (V1)' directly.",
    "expUA": "З дієсловами стану, як-от 'understand', не додавайте 'be'; вживайте безпосередньо 'must + початкове дієслово (V1)'."
  },
  {
    "level": "A2",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Hava Durumu Çelişkisi ve mustn't Tuzağı (can't be)",
    "tr": "Dışarıda hava sıcak ve güneşli; sokakta kar yağıyor olamaz.",
    "ua": "Надво́рі те́пло та со́нячно; на ву́лиці не мо́же йти сніг.",
    "uaPron": "nadVOri TEPlo ta SOnyaçno; na VUlıtsi ne MOje ytı snih",
    "correctIndex": 0,
    "options": [
      {
        "en": "The weather is warm and sunny outside; it can't be snowing in the street.",
        "pron": "dı VEdır iz voorm end SAni AUTsayd; it kent SNOUing in dı striit",
        "tag": "Impossibility (can't be + V-ing)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "The weather is warm and sunny outside; it mustn't be snowing in the street.",
        "pron": "dı VEdır iz voorm end SAni AUTsayd; it MASınt bii SNOUing in dı striit",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('kar yağması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't be' kullanılır."
      },
      {
        "en": "The weather is warm and sunny outside; it can't snowing in the street.",
        "pron": "dı VEdır iz voorm end SAni AUTsayd; it kent SNOUing in dı striit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Şu an devam eden eylem çıkarımında ('snowing') 'can't' kipinden sonra 'be' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "The weather is warm and sunny outside; it can't to be snowing in the street.",
        "pron": "dı VEdır iz voorm end SAni AUTsayd; it kent tu bii SNOUing in dı striit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra 'to' edatı kullanılmaz."
      },
      {
        "en": "The weather is warm and sunny outside; it must be snowing in the street.",
        "pron": "dı VEdır iz voorm end SAni AUTsayd; it mast bii SNOUing in dı striit",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Havanın sıcak olması kar yağmasının imkânsız olduğunu gösterir; 'must be' (yağıyor olmalı) bağlama terstir."
      }
    ],
    "expTR": "Havanın sıcak olması gibi açık bir fiziksel çelişki varken şu an kar yağmasının imkânsız olduğunu söylemek için 'can't be + V-ing' kullanılır.",
    "expEN": "Use 'can't be + V-ing' (never 'mustn't be') when an obvious weather clue shows something cannot be happening right now.",
    "expUA": "Вживайте 'can't be + V-ing' (ніколи не 'mustn't be'), коли очевидні погодні умови вказують на неможливість дії зараз."
  },
  {
    "level": "A2",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Ulaşım İpucu ve Eylem (must + V1)",
    "tr": "Herkes metro istasyonunda bekliyor; tren her gün bu saatte varıyor olmalı.",
    "ua": "Усі́ чека́ють на ста́нції метро́; по́їзд, напе́вно, прибува́є в цей час щодня́.",
    "uaPron": "uSİ çeKAyut na STANtsiyi metRO; POyizd, naPEVno, prıbuVAye v tsey ças şçoDNYA",
    "correctIndex": 3,
    "options": [
      {
        "en": "Everybody is waiting at the subway station; the train must be arrive at this time.",
        "pron": "EVribadi iz VEYting et dı SABvey STEYşın; dı treyn mast bii ıRAYV et dis taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('arrive') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must arrive')."
      },
      {
        "en": "Everybody is waiting at the subway station; the train must arrives at this time.",
        "pron": "EVribadi iz VEYting et dı SABvey STEYşın; dı treyn mast ıRAYVZ et dis taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('arrive') kalır."
      },
      {
        "en": "Everybody is waiting at the subway station; the train must to arrive at this time.",
        "pron": "EVribadi iz VEYting et dı SABvey STEYşın; dı treyn mast tu ıRAYV et dis taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "Everybody is waiting at the subway station; the train must arrive at this time.",
        "pron": "EVribadi iz VEYting et dı SABvey STEYşın; dı treyn mast ıRAYV et dis taym",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "Everybody is waiting at the subway station; the train can't arrive at this time.",
        "pron": "EVribadi iz VEYting et dı SABvey STEYşın; dı treyn kent ıRAYV et dis taym",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Herkesin peronda beklemesi trenin bu saatte vardığına dair güçlü kanıttır; 'can't arrive' bağlama terstir."
      }
    ],
    "expTR": "İstasyondaki kalabalık gibi somut bir ipucundan yola çıkarak rutin bir eylem hakkında çıkarım yaparken 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' to deduce an action when a clear clue like a waiting crowd supports it.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' для висновку про дію, коли на це вказує очевидна підказка."
  },
  {
    "level": "A2",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Hafta Sonu Planı ve İhtimal (may + V1)",
    "tr": "Hava güzel; kuzenim ve arkadaşım bu hafta sonu şehirde bisiklete binebilir.",
    "ua": "Пого́да га́рна; мій кузе́н і друг мо́жуть поката́тися на велосипе́дах у мі́сті на вихідни́х.",
    "uaPron": "poHOda HARna; miy kuZEN i druh MOjut pokaTAtısya na velosıPEdah u MİSti na vıhidNIH",
    "correctIndex": 1,
    "options": [
      {
        "en": "The weather is good; my cousin and my friend may to ride a bike in the city this weekend.",
        "pron": "dı VEdır iz gud; may KAzın end may frend mey tu rayd ı bayk in dı Sİti dis VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'may' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "The weather is good; my cousin and my friend may ride a bike in the city this weekend.",
        "pron": "dı VEdır iz gud; may KAzın end may frend mey rayd ı bayk in dı Sİti dis VİİKend",
        "tag": "Uncertainty (may + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "The weather is good; my cousin and my friend may rides a bike in the city this weekend.",
        "pron": "dı VEdır iz gud; may KAzın end may frend mey raydz ı bayk in dı Sİti dis VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'may' sonrasında ana fiil her zaman yalın ('ride') kalır."
      },
      {
        "en": "The weather is good; my cousin and my friend may be ride a bike in the city this weekend.",
        "pron": "dı VEdır iz gud; may KAzın end may frend mey bii rayd ı bayk in dı Sİti dis VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('ride') olduğu için araya gereksiz 'be' yardımcı fiili girmez."
      },
      {
        "en": "The weather is good; my cousin and my friend mustn't ride a bike in the city this weekend.",
        "pron": "dı VEdır iz gud; may KAzın end may frend MASınt rayd ı bayk in dı Sİti dis VİİKend",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('bisiklete binmeleri yasak') bildirir; oysa burada %50 ihtimal ('may ride a bike') anlatılmaktadır."
      }
    ],
    "expTR": "Güzel hava gibi olumlu bir koşulda gerçekleşebilecek olası hafta sonu etkinliklerini ifade ederken 'may + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'may + base verb (V1)' to express a possible weekend activity when conditions are good.",
    "expUA": "Вживайте 'may + початкове дієслово (V1)' для вираження можливого заняття на вихідних за гарної погоди."
  },
  {
    "level": "A2",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Wh- İhtimal Sorusu (What could...)",
    "tr": "Misafir restoranda akşam yemeği için ne sipariş edebilir?",
    "ua": "Що гість мо́же замо́вити на вече́рю в рестора́ні?",
    "uaPron": "şço hist MOje zaMOvıtı na veÇEryu v restoRAni",
    "correctIndex": 4,
    "options": [
      {
        "en": "What the guest could order for dinner at the restaurant?",
        "pron": "vat dı gest kud OORdır for Dİnır et dı REStırant",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'could' yardımcı fiili 'the guest' öznesinden önce gelmelidir."
      },
      {
        "en": "What could the guest orders for dinner at the restaurant?",
        "pron": "vat kud dı gest OORdırz for Dİnır et dı REStırant",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' sonrasında ana fiil '-s' takısı almaz, yalın ('order') kalır."
      },
      {
        "en": "What could the guest to order for dinner at the restaurant?",
        "pron": "vat kud dı gest tu OORdır for Dİnır et dı REStırant",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "What does the guest could order for dinner at the restaurant?",
        "pron": "vat daz dı gest kud OORdır for Dİnır et dı REStırant",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' kendi başına soru kurar; önüne 'does' yardımcı fiili getirilmez."
      },
      {
        "en": "What could the guest order for dinner at the restaurant?",
        "pron": "vat kud dı gest OORdır for Dİnır et dı REStırant",
        "tag": "Uncertainty (Wh- Soru)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      }
    ],
    "expTR": "Seçenek ve ihtimal soran Wh- sorularında 'What + could / might + Özne + yalın fiil (V1)?' dizilimi kullanılır.",
    "expEN": "In Wh- questions asking about possible choices, follow 'What + could / might + Subject + base verb (V1)?'.",
    "expUA": "У спеціальних питаннях про можливий вибір використовується порядок 'What + could / might + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "A2",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Mutfak İpucu ve Durum (must be)",
    "tr": "Annem ve babam bütün gün yemek hazırlıyor; şimdi çok yorgun olmalılar.",
    "ua": "Мої́ батьки́ готу́ють ї́жу ці́лий день; вони́, напе́вно, ду́же вто́млені за́раз.",
    "uaPron": "moYİ batKI hoTUyut Yİju TSİlıy den; voNI, naPEVno, DUje VTOMleni ZAraz",
    "correctIndex": 2,
    "options": [
      {
        "en": "My parents are preparing food all day; they must very tired now.",
        "pron": "may PErınts aar priPEring fuud ool dey; dey mast VEri TAYırd nau",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: 'tired' bir sıfat olduğu için 'must' kipinden sonra 'be' yardımcı fiili unutulmaz ('must be')."
      },
      {
        "en": "My parents are preparing food all day; they must to be very tired now.",
        "pron": "may PErınts aar priPEring fuud ool dey; dey mast tu bii VEri TAYırd nau",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra 'to' edatı kullanılmaz; doğrudan yalın 'be' gelir."
      },
      {
        "en": "My parents are preparing food all day; they must be very tired now.",
        "pron": "may PErınts aar priPEring fuud ool dey; dey mast bii VEri TAYırd nau",
        "tag": "Strong Certainty (must be)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "My parents are preparing food all day; they must are very tired now.",
        "pron": "may PErınts aar priPEring fuud ool dey; dey mast aar VEri TAYırd nau",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra 'are' çekimi değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "My parents are preparing food all day; they can't be very tired now.",
        "pron": "may PErınts aar priPEring fuud ool dey; dey kent bii VEri TAYırd nau",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Bütün gün yemek hazırlamaları yorgun olduklarına dair güçlü kanıttır; 'can't be' bağlama terstir."
      }
    ],
    "expTR": "Uzun süreli bir uğraş sonucunda kişinin o anki durumu hakkında güçlü çıkarım yaparken 'must be + sıfat' yapısı kullanılır.",
    "expEN": "Use 'must be + adjective' to deduce someone's current state after a long activity.",
    "expUA": "Вживайте 'must be + прикметник' для впевненого висновку про поточний стан людини після тривалої праці."
  },
  {
    "level": "A2",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Alışveriş İpucu ve mustn't Tuzağı (can't + V1)",
    "tr": "Oda arkadaşım bugün tüm parasını harcadı; alışveriş merkezinde yeni ayakkabılar satın alıyor olamaz.",
    "ua": "Мій сусі́д по кімна́ті ви́тратив усі́ свої́ гро́ші сього́дні; він не мо́же купува́ти нове́ взуття́ в торго́вому це́нтрі.",
    "uaPron": "miy suSİD po kimNAti VItratıv uSİ svoYİ HROşi syoHODni; vin ne MOje kupuVAtı noVE vzutTYA v torHOvomu TSENTri",
    "correctIndex": 3,
    "options": [
      {
        "en": "My roommate spent all his money today; he mustn't buy new shoes at the shopping mall.",
        "pron": "may RUUMmeyt spent ool hiz MAni tıDEY; hii MASınt bay nyuu şuuz et dı ŞOPing mool",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('ayakkabı satın alması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't buy' kullanılır."
      },
      {
        "en": "My roommate spent all his money today; he can't buys new shoes at the shopping mall.",
        "pron": "may RUUMmeyt spent ool hiz MAni tıDEY; hii kent bayz nyuu şuuz et dı ŞOPing mool",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('buy') kalır."
      },
      {
        "en": "My roommate spent all his money today; he can't be buy new shoes at the shopping mall.",
        "pron": "may RUUMmeyt spent ool hiz MAni tıDEY; hii kent bii bay nyuu şuuz et dı ŞOPing mool",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('buy') varken araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "My roommate spent all his money today; he can't buy new shoes at the shopping mall.",
        "pron": "may RUUMmeyt spent ool hiz MAni tıDEY; hii kent bay nyuu şuuz et dı ŞOPing mool",
        "tag": "Impossibility (can't + V1)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "My roommate spent all his money today; he can't to buy new shoes at the shopping mall.",
        "pron": "may RUUMmeyt spent ool hiz MAni tıDEY; hii kent tu bay nyuu şuuz et dı ŞOPing mool",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra ana fiilin önüne 'to' edatı getirilmez."
      }
    ],
    "expTR": "Tüm parasını harcamış olması gibi açık bir kanıt varken yeni bir şey satın almasının mantıken imkânsız olduğunu söylemek için 'can't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'can't + base verb (V1)' (never 'mustn't') when an obvious clue shows someone cannot buy something.",
    "expUA": "Вживайте 'can't + початкове дієслово (V1)' (ніколи не 'mustn't'), коли очевидний факт вказує на неможливість покупки."
  },
  {
    "level": "A2",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Mektup İpucu ve Durum (must be)",
    "tr": "Amcam kuzenimden güzel bir mektup aldı; şu anda çok mutlu olmalı.",
    "ua": "Мій дя́дько отри́мав га́рного листа́ від мого́ кузе́на; він, напе́вно, ду́же щасли́вий за́раз.",
    "uaPron": "miy DYADko otRImav HARnoho lısTA vid moHO kuZEna; vin, naPEVno, DUje şçasLIvıy ZAraz",
    "correctIndex": 1,
    "options": [
      {
        "en": "My uncle received a nice letter from my cousin; he must very happy right now.",
        "pron": "may ANkıl riSİİVD ı nays LEtır fram may KAzın; hii mast VEri HEpi rayt nau",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: 'happy' bir sıfat olduğu için 'must' kipinden sonra 'be' yardımcı fiili unutulmaz ('must be')."
      },
      {
        "en": "My uncle received a nice letter from my cousin; he must be very happy right now.",
        "pron": "may ANkıl riSİİVD ı nays LEtır fram may KAzın; hii mast bii VEri HEpi rayt nau",
        "tag": "Strong Certainty (must be)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "My uncle received a nice letter from my cousin; he must to be very happy right now.",
        "pron": "may ANkıl riSİİVD ı nays LEtır fram may KAzın; hii mast tu bii VEri HEpi rayt nau",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra 'to' edatı kullanılmaz; doğrudan yalın 'be' gelir."
      },
      {
        "en": "My uncle received a nice letter from my cousin; he must is very happy right now.",
        "pron": "may ANkıl riSİİVD ı nays LEtır fram may KAzın; hii mast iz VEri HEpi rayt nau",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra 'is' çekimi değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "My uncle received a nice letter from my cousin; he can't be very happy right now.",
        "pron": "may ANkıl riSİİVD ı nays LEtır fram may KAzın; hii kent bii VEri HEpi rayt nau",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Güzel bir mektup alması mutlu olduğuna dair güçlü kanıttır; 'can't be' bağlama terstir."
      }
    ],
    "expTR": "Olumlu bir haber veya mektup alma ipucundan yola çıkarak kişinin duygusal durumu hakkında güçlü çıkarım yaparken 'must be + sıfat' kullanılır.",
    "expEN": "Use 'must be + adjective' to deduce someone's emotional state based on a positive clue like receiving a nice letter.",
    "expUA": "Вживайте 'must be + прикметник' для впевненого висновку про настрій людини після отримання гарного листа."
  },
  {
    "level": "A2",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Telefon Görüşmesi ve Eylem İhtimali (might + V1)",
    "tr": "Kız kardeşim bahçede biriyle sohbet ediyor; o kişiyi tanıyor olabilir.",
    "ua": "Моя́ сестра́ бала́кає з ки́мось у саду́; вона́ мо́же зна́ти цю люди́ну.",
    "uaPron": "moYA sestRA baLAkaye z KImos u saDU; voNA MOje ZNAtı tsyu lyuDInu",
    "correctIndex": 4,
    "options": [
      {
        "en": "My sister is chatting with someone in the garden; she might knows that person.",
        "pron": "may SİStır iz ÇEting vid SAMvan in dı GAARdın; şii mayt nouz det PÖRsın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('know') kalır."
      },
      {
        "en": "My sister is chatting with someone in the garden; she might to know that person.",
        "pron": "may SİStır iz ÇEting vid SAMvan in dı GAARdın; şii mayt tu nou det PÖRsın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "My sister is chatting with someone in the garden; she might be know that person.",
        "pron": "may SİStır iz ÇEting vid SAMvan in dı GAARdın; şii mayt bii nou det PÖRsın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('know') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "My sister is chatting with someone in the garden; she mustn't know that person.",
        "pron": "may SİStır iz ÇEting vid SAMvan in dı GAARdın; şii MASınt nou det PÖRsın",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak bildirir; oysa burada %50 ihtimal ('might know') anlatılmaktadır."
      },
      {
        "en": "My sister is chatting with someone in the garden; she might know that person.",
        "pron": "may SİStır iz ÇEting vid SAMvan in dı GAARdın; şii mayt nou det PÖRsın",
        "tag": "Uncertainty (might + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      }
    ],
    "expTR": "Birinin biriyle sohbet ettiğini görerek o kişiyi tanıyor olabileceğini tahmin ederken 'might + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to guess that someone possibly knows the person they are chatting with.",
    "expUA": "Вживайте 'might + початкове дієслово (V1)' для припущення, що хтось може знати співрозмовника."
  },
  {
    "level": "A2",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Wh- İhtimal Sorusu (Where may...)",
    "tr": "Turistler tatilde harika bir gün geçirmek için nerede kalabilirler?",
    "ua": "Де тури́сти мо́жуть зупини́тися під ча́с відпу́стки, щоб чу́дово провести́ день?",
    "uaPron": "de tuRIStı MOjut zupıNItısya pid ças vidPUSTkı, şçob çuDOvo proveSTİ den",
    "correctIndex": 0,
    "options": [
      {
        "en": "Where may the tourists stay on vacation to have a great time?",
        "pron": "veer mey dı TUUrists stey on veyKEYşın tu hev ı greyt taym",
        "tag": "Uncertainty (Wh- Soru)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "Where the tourists may stay on vacation to have a great time?",
        "pron": "veer dı TUUrists mey stey on veyKEYşın tu hev ı greyt taym",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'may' yardımcı fiili 'the tourists' öznesinden önce gelmelidir."
      },
      {
        "en": "Where may the tourists to stay on vacation to have a great time?",
        "pron": "veer mey dı TUUrists tu stey on veyKEYşın tu hev ı greyt taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'may' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Where do the tourists may stay on vacation to have a great time?",
        "pron": "veer duu dı TUUrists mey stey on veyKEYşın tu hev ı greyt taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'may' kendi başına soru kurar; önüne 'do' yardımcı fiili getirilmez."
      },
      {
        "en": "Where may be the tourists stay on vacation to have a great time?",
        "pron": "veer mey bii dı TUUrists stey on veyKEYşın tu hev ı greyt taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('stay') varken gereksiz 'be' yardımcı fiili kullanılmaz."
      }
    ],
    "expTR": "Konaklama seçenekleri ve olasılık soran Wh- sorularında 'Where + may / might + Özne + yalın fiil (V1)?' sırası takip edilir.",
    "expEN": "In Wh- questions asking about possible accommodation, follow 'Where + may / might + Subject + base verb (V1)?'.",
    "expUA": "У спеціальних питаннях про можливе місце проживання використовується порядок 'Where + may / might + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "A2",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Zaman Çelişkisi ve mustn't Tuzağı (can't + V1)",
    "tr": "Garson daha yeni yemeğimizi getirdi; şimdi bir sorun unutuyor olamaz.",
    "ua": "Офіціа́нт що́йно прині́с на́шу ї́жу; він не мо́же забу́ти про пробле́му за́раз.",
    "uaPron": "ofitsiANT ŞÇOYno prıNİS NAşu Yİju; vin ne MOje zaBUtı pro probLEmu ZAraz",
    "correctIndex": 2,
    "options": [
      {
        "en": "The waiter just brought our food; he mustn't forget a problem now.",
        "pron": "dı VEYtır cast broot aur fuud; hii MASınt fırGET ı PROBlım nau",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('unutması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't forget' kullanılır."
      },
      {
        "en": "The waiter just brought our food; he can't forgets a problem now.",
        "pron": "dı VEYtır cast broot aur fuud; hii kent fırGETS ı PROBlım nau",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('forget') kalır."
      },
      {
        "en": "The waiter just brought our food; he can't forget a problem now.",
        "pron": "dı VEYtır cast broot aur fuud; hii kent fırGET ı PROBlım nau",
        "tag": "Impossibility (can't + V1)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "The waiter just brought our food; he can't be forget a problem now.",
        "pron": "dı VEYtır cast broot aur fuud; hii kent bii fırGET ı PROBlım nau",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('forget') varken araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "The waiter just brought our food; he can't to forget a problem now.",
        "pron": "dı VEYtır cast broot aur fuud; hii kent tu fırGET ı PROBlım nau",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra ana fiilin önüne 'to' edatı getirilmez."
      }
    ],
    "expTR": "Ana fiillerle ('forget') mantıksal imkânsızlık ifade ederken 'mustn't' değil, her zaman 'can't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'can't + base verb (V1)' (never 'mustn't') to express logical impossibility with an action.",
    "expUA": "Вживайте 'can't + початкове дієслово (V1)' (ніколи не 'mustn't'), щоб виразити логічну неможливість дії."
  },
  {
    "level": "A2",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Sağlık İpucu ve Eylem (must + V1)",
    "tr": "Hemşire teyzeme ilaç veriyor; bugün kendini yorgun hissediyor olmalı.",
    "ua": "Медсестра́ дає́ лі́ки мої́й ті́тці; вона́, напе́вно, почува́ється вто́мленою сього́дні.",
    "uaPron": "medsestRA daYE Lİkı moYİY TİTtsi; voNA, naPEVno, poçuVAyetsya VTOMlenoyu syoHODni",
    "correctIndex": 1,
    "options": [
      {
        "en": "The nurse is giving medicine to my aunt; she must be feel tired today.",
        "pron": "dı nörs iz Gİving MEdısın tu may ent; şii mast bii fiil TAYırd tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('feel') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must feel')."
      },
      {
        "en": "The nurse is giving medicine to my aunt; she must feel tired today.",
        "pron": "dı nörs iz Gİving MEdısın tu may ent; şii mast fiil TAYırd tıDEY",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "The nurse is giving medicine to my aunt; she must feels tired today.",
        "pron": "dı nörs iz Gİving MEdısın tu may ent; şii mast fiilz TAYırd tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('feel') kalır."
      },
      {
        "en": "The nurse is giving medicine to my aunt; she must to feel tired today.",
        "pron": "dı nörs iz Gİving MEdısın tu may ent; şii mast tu fiil TAYırd tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "The nurse is giving medicine to my aunt; she can't feel tired today.",
        "pron": "dı nörs iz Gİving MEdısın tu may ent; şii kent fiil TAYırd tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: İlaç alması yorgun hissettiğine dair güçlü kanıttır; 'can't feel' (hissedemez) anlamı bağlama terstir."
      }
    ],
    "expTR": "İlaç verilmesi gibi somut bir ipucundan yola çıkarak his bildiren bir fiille çıkarım yaparken 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' to deduce how someone feels based on a clear clue like taking medicine.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' для висновку про самопочуття на основі такої підказки, як прийом ліків."
  },
  {
    "level": "A2",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Ev Ortamı Çelişkisi ve mustn't Tuzağı (can't be)",
    "tr": "Herkes oturma odasında bir oyun izliyor; oda arkadaşım yatak odasında olamaz.",
    "ua": "Усі́ ди́вляться гру у віта́льні; мій сусі́д по кімна́ті не мо́же бу́ти в спа́льні.",
    "uaPron": "uSİ DIvlyatsya hru u viTALni; miy suSİD po kimNAti ne MOje BUtı v SPALni",
    "correctIndex": 4,
    "options": [
      {
        "en": "Everybody is in the living room watching a game; my roommate mustn't be in the bedroom.",
        "pron": "EVribadi iz in dı Lİving ruum VAçing ı geym; may RUUMmeyt MASınt bii in dı BEDruum",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('yatak odasında olması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't be' kullanılır."
      },
      {
        "en": "Everybody is in the living room watching a game; my roommate can't in the bedroom.",
        "pron": "EVribadi iz in dı Lİving ruum VAçing ı geym; may RUUMmeyt kent in dı BEDruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Yer bildirirken ('in the bedroom') 'can't' kipinden sonra 'be' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "Everybody is in the living room watching a game; my roommate can't is in the bedroom.",
        "pron": "EVribadi iz in dı Lİving ruum VAçing ı geym; may RUUMmeyt kent iz in dı BEDruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra 'is' çekimi değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "Everybody is in the living room watching a game; my roommate can't to be in the bedroom.",
        "pron": "EVribadi iz in dı Lİving ruum VAçing ı geym; may RUUMmeyt kent tu bii in dı BEDruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra 'to' edatı kullanılmaz."
      },
      {
        "en": "Everybody is in the living room watching a game; my roommate can't be in the bedroom.",
        "pron": "EVribadi iz in dı Lİving ruum VAçing ı geym; may RUUMmeyt kent bii in dı BEDruum",
        "tag": "Impossibility (can't be)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      }
    ],
    "expTR": "Herkesin oturma odasında olması gibi açık bir kanıt varken bir kişinin yatak odasında olamayacağını söylemek için 'can't be + yer' kullanılır.",
    "expEN": "Use 'can't be + place' (never 'mustn't be') when an obvious fact shows someone cannot be in another room.",
    "expUA": "Вживайте 'can't be + місце' (ніколи не 'mustn't be'), коли очевидний факт показує, що людина не може бути в іншій кімнаті."
  },
  {
    "level": "A2",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Fikir Paylaşımı ve İhtimal (might + V1)",
    "tr": "Komşumun bahçemiz hakkında iyi bir fikri var; bugün anneme ve babama söyleyebilir.",
    "ua": "У моє́ї сусі́дки є га́рна іде́я що́до на́шого са́ду; вона́ мо́же розповісти́ мої́м батька́м сього́дні.",
    "uaPron": "u moYEyi suSİDkı ye HARna iDEya ŞÇOdo NAşoho SAdu; voNA MOje rozpoviSTİ moYİM batKAM syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "My neighbor has a good idea about our garden; she might tell my parents today.",
        "pron": "may NEYbır hez ı gud ayDİa ıBAUT aur GAARdın; şii mayt tel may PErınts tıDEY",
        "tag": "Uncertainty (might + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "My neighbor has a good idea about our garden; she might tells my parents today.",
        "pron": "may NEYbır hez ı gud ayDİa ıBAUT aur GAARdın; şii mayt telz may PErınts tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('tell') kalır."
      },
      {
        "en": "My neighbor has a good idea about our garden; she might to tell my parents today.",
        "pron": "may NEYbır hez ı gud ayDİa ıBAUT aur GAARdın; şii mayt tu tel may PErınts tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "My neighbor has a good idea about our garden; she might be tell my parents today.",
        "pron": "may NEYbır hez ı gud ayDİa ıBAUT aur GAARdın; şii mayt bii tel may PErınts tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('tell') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "My neighbor has a good idea about our garden; she mustn't tell my parents today.",
        "pron": "may NEYbır hez ı gud ayDİa ıBAUT aur GAARdın; şii MASınt tel may PErınts tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('söylemesi yasak') bildirir; oysa burada %50 ihtimal ('might tell') anlatılmaktadır."
      }
    ],
    "expTR": "Birinin iyi bir fikri olduğuna dayanarak bunu paylaşma ihtimalini ifade ederken 'might + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express a possible action suggested by a clue.",
    "expUA": "Вживайте 'might + початкове дієслово (V1)' для вираження можливої дії на основі підказки."
  },
  {
    "level": "A2",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Wh- İhtimal Sorusu (When could...)",
    "tr": "Şoför valizlerimizi otele ne zaman getirebilir?",
    "ua": "Коли́ воді́й мо́же привезти́ на́ші валі́зи до готе́лю?",
    "uaPron": "koLI voDİY MOje prıvezTİ NAşi vaLİzı do hoTElyu",
    "correctIndex": 3,
    "options": [
      {
        "en": "When the driver could bring our suitcases to the hotel?",
        "pron": "ven dı DRAYvır kud bring aur SUUTkeysız tu dı houTEL",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'could' yardımcı fiili 'the driver' öznesinden önce gelmelidir."
      },
      {
        "en": "When could the driver to bring our suitcases to the hotel?",
        "pron": "ven kud dı DRAYvır tu bring aur SUUTkeysız tu dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "When does the driver could bring our suitcases to the hotel?",
        "pron": "ven daz dı DRAYvır kud bring aur SUUTkeysız tu dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' kendi başına soru kurar; önüne 'does' yardımcı fiili getirilmez."
      },
      {
        "en": "When could the driver bring our suitcases to the hotel?",
        "pron": "ven kud dı DRAYvır bring aur SUUTkeysız tu dı houTEL",
        "tag": "Uncertainty (Wh- Soru)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "When could be the driver bring our suitcases to the hotel?",
        "pron": "ven kud bii dı DRAYvır bring aur SUUTkeysız tu dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('bring') varken gereksiz 'be' yardımcı fiili kullanılmaz."
      }
    ],
    "expTR": "Teslimat veya varış zamanı ihtimali soran Wh- sorularında 'When + could / might + Özne + yalın fiil (V1)?' sırası takip edilir.",
    "expEN": "In Wh- questions asking about possible timing, follow 'When + could / might + Subject + base verb (V1)?'.",
    "expUA": "У спеціальних питаннях про можливий час доставки використовується порядок 'When + could / might + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "A2",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Alışkanlık İpucu ve Sevgi Çıkarımı (must + V1)",
    "tr": "Arkadaşım her akşam yeni bir şarkı çalışıyor; müziği seviyor olmalı.",
    "ua": "Моя́ подру́га репети́рує нову́ пі́сню щове́чора; вона́, напе́вно, лю́бить му́зику.",
    "uaPron": "moYA PODruha repeTIruye noVU Pİsnyu şçoVEçora; voNA, naPEVno, LYUbıt MUzıku",
    "correctIndex": 2,
    "options": [
      {
        "en": "My friend is practicing a new song every evening; she must be love music.",
        "pron": "may frend iz PREKtısing ı nyuu song EVri İİVning; şii mast bii lav MYUUzik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('love') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must love')."
      },
      {
        "en": "My friend is practicing a new song every evening; she must loves music.",
        "pron": "may frend iz PREKtısing ı nyuu song EVri İİVning; şii mast lavz MYUUzik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('love') kalır."
      },
      {
        "en": "My friend is practicing a new song every evening; she must love music.",
        "pron": "may frend iz PREKtısing ı nyuu song EVri İİVning; şii mast lav MYUUzik",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "My friend is practicing a new song every evening; she must to love music.",
        "pron": "may frend iz PREKtısing ı nyuu song EVri İİVning; şii mast tu lav MYUUzik",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra 'to' edatı kullanılmaz."
      },
      {
        "en": "My friend is practicing a new song every evening; she can't love music.",
        "pron": "may frend iz PREKtısing ı nyuu song EVri İİVning; şii kent lav MYUUzik",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Sürekli şarkı çalışması müziği sevdiğine dair güçlü kanıttır; 'can't love' (sevemez) anlamı bağlama terstir."
      }
    ],
    "expTR": "Düzenli bir alışkanlığa bakarak duygu ve ilgi alanları hakkında güçlü çıkarım yaparken 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' to deduce someone's preference or feeling from a regular habit.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' для висновку про вподобання людини на основі її регулярних занять."
  },
  {
    "level": "A2",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Taşınma İpucu ve İhtiyaç Çıkarımı (must + V1)",
    "tr": "Kuzenim bugün yeni bir daireye taşınıyor; çantaları için yardıma ihtiyacı olmalı.",
    "ua": "Моя́ кузи́на переїжджа́є в нову́ кварти́ру сього́дні; їй, напе́вно, потрібна допомо́га з су́мками.",
    "uaPron": "moYA kuZIna pereyijdJAye v noVU kvarTIru syoHODni; yiy, naPEVno, potRİBna dopoMOha z SUMkamı",
    "correctIndex": 4,
    "options": [
      {
        "en": "My cousin is moving to a new apartment today; she must be need help with her bags.",
        "pron": "may KAzın iz MUUving tu ı nyuu ıPARTmınt tıDEY; şii mast bii niid help vid hör begz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('need') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must need')."
      },
      {
        "en": "My cousin is moving to a new apartment today; she must needs help with her bags.",
        "pron": "may KAzın iz MUUving tu ı nyuu ıPARTmınt tıDEY; şii mast niidz help vid hör begz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('need') kalır."
      },
      {
        "en": "My cousin is moving to a new apartment today; she must to need help with her bags.",
        "pron": "may KAzın iz MUUving tu ı nyuu ıPARTmınt tıDEY; şii mast tu niid help vid hör begz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My cousin is moving to a new apartment today; she can't need help with her bags.",
        "pron": "may KAzın iz MUUving tu ı nyuu ıPARTmınt tıDEY; şii kent niid help vid hör begz",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Yeni bir daireye taşınması yardıma ihtiyacı olduğuna dair güçlü kanıttır; 'can't need' bağlama terstir."
      },
      {
        "en": "My cousin is moving to a new apartment today; she must need help with her bags.",
        "pron": "may KAzın iz MUUving tu ı nyuu ıPARTmınt tıDEY; şii mast niid help vid hör begz",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      }
    ],
    "expTR": "Taşınmak gibi somut bir durumdan yola çıkarak bir kişinin ihtiyacını tahmin ederken 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' to deduce a need based on a clear clue like moving to a new apartment.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' для висновку про потребу на основі підказки, як-от переїзд у нову квартиру."
  },
  {
    "level": "A2",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Yer Çelişkisi ve mustn't Tuzağı (can't be)",
    "tr": "Teyzem otelde yüzüyor; mutfakta olamaz.",
    "ua": "Моя́ ті́тка пла́ває в готе́лі; вона́ не мо́же бу́ти на ку́хні.",
    "uaPron": "moYA TİTka PLAvaye v hoTEli; voNA ne MOje BUtı na KUHni",
    "correctIndex": 0,
    "options": [
      {
        "en": "My aunt is swimming at the hotel; she can't be in the kitchen.",
        "pron": "may ent iz SVİming et dı houTEL; şii kent bii in dı Kİçın",
        "tag": "Impossibility (can't be)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "My aunt is swimming at the hotel; she mustn't be in the kitchen.",
        "pron": "may ent iz SVİming et dı houTEL; şii MASınt bii in dı Kİçın",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('mutfakta olması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't be' kullanılır."
      },
      {
        "en": "My aunt is swimming at the hotel; she can't in the kitchen.",
        "pron": "may ent iz SVİming et dı houTEL; şii kent in dı Kİçın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Yer bildirirken ('in the kitchen') 'can't' kipinden sonra 'be' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "My aunt is swimming at the hotel; she can't is in the kitchen.",
        "pron": "may ent iz SVİming et dı houTEL; şii kent iz in dı Kİçın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra 'is' çekimi değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "My aunt is swimming at the hotel; she can't to be in the kitchen.",
        "pron": "may ent iz SVİming et dı houTEL; şii kent tu bii in dı Kİçın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra 'to' edatı kullanılmaz."
      }
    ],
    "expTR": "Bir kişinin otelde yüzüyor olması gibi açık bir kanıt varken aynı anda mutfakta olamayacağını belirtmek için 'can't be + yer' kullanılır.",
    "expEN": "Use 'can't be + place' (never 'mustn't be') when someone is clearly at another location.",
    "expUA": "Вживайте 'can't be + місце' (ніколи не 'mustn't be'), коли людина очевидно перебуває в іншому місці."
  },
  {
    "level": "A2",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Tatil Planı ve İhtimal (may + V1)",
    "tr": "Tatilde vaktimiz var; annem ve babam amcamı ve teyzemi ziyaret edebilir.",
    "ua": "У нас є час на свя́та; мої́ батьки́ мо́жуть відві́дати мого́ дя́дька та ті́тку.",
    "uaPron": "u nas ye ças na SVYAta; moYİ batKI MOjut vidVİdatı moHO DYADka ta TİTku",
    "correctIndex": 2,
    "options": [
      {
        "en": "We have time on the holiday; my parents may to visit my uncle and my aunt.",
        "pron": "vii hev taym on dı HAlıdey; may PErınts mey tu Vİzit may ANkıl end may ent",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'may' kipinden sonra gelen ana fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "We have time on the holiday; my parents may visits my uncle and my aunt.",
        "pron": "vii hev taym on dı HAlıdey; may PErınts mey Vİzits may ANkıl end may ent",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'may' sonrasında ana fiil her zaman yalın ('visit') kalır."
      },
      {
        "en": "We have time on the holiday; my parents may visit my uncle and my aunt.",
        "pron": "vii hev taym on dı HAlıdey; may PErınts mey Vİzit may ANkıl end may ent",
        "tag": "Uncertainty (may + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "We have time on the holiday; my parents may be visit my uncle and my aunt.",
        "pron": "vii hev taym on dı HAlıdey; may PErınts mey bii Vİzit may ANkıl end may ent",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('visit') olduğu için araya gereksiz 'be' yardımcı fiili girmez."
      },
      {
        "en": "We have time on the holiday; my parents mustn't visit my uncle and my aunt.",
        "pron": "vii hev taym on dı HAlıdey; may PErınts MASınt Vİzit may ANkıl end may ent",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('ziyaret etmeleri yasak') bildirir; oysa burada %50 ihtimal ('may visit') anlatılmaktadır."
      }
    ],
    "expTR": "Tatil zamanında yapılabilecek olası aile ziyaretlerini ifade ederken 'may + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'may + base verb (V1)' to express a possible visit when you have time on a holiday.",
    "expUA": "Вживайте 'may + початкове дієслово (V1)' для вираження можливого візиту під час свят."
  },
  {
    "level": "A2",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Wh- İhtimal Sorusu (Who might...)",
    "tr": "Bugün tren istasyonunda turisti kim karşılayabilir (turistle kim buluşabilir)?",
    "ua": "Хто мо́же зустрі́ти тури́ста на залізни́чному вокза́лі сього́дні?",
    "uaPron": "hto MOje zustRİtı tuRISta na zalızNIÇnomu vokZAli syoHODni",
    "correctIndex": 1,
    "options": [
      {
        "en": "Who might meets the tourist at the train station today?",
        "pron": "huu mayt miits dı TUrist et dı treyn STEYşın tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('meet') kalır."
      },
      {
        "en": "Who might meet the tourist at the train station today?",
        "pron": "huu mayt miit dı TUrist et dı treyn STEYşın tıDEY",
        "tag": "Uncertainty (Wh- Soru)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "Who might to meet the tourist at the train station today?",
        "pron": "huu mayt tu miit dı TUrist et dı treyn STEYşın tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Who does might meet the tourist at the train station today?",
        "pron": "huu daz mayt miit dı TUrist et dı treyn STEYşın tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'might' kendi başına soru kurar; önüne 'does' yardımcı fiili getirilmez."
      },
      {
        "en": "Who might be meet the tourist at the train station today?",
        "pron": "huu mayt bii miit dı TUrist et dı treyn STEYşın tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('meet') varken araya gereksiz 'be' yardımcı fiili eklenmez."
      }
    ],
    "expTR": "Özneyi soran ihtimal cümlelerinde 'Who + might / could + yalın fiil (V1)?' dizilimi kullanılır.",
    "expEN": "In subject questions asking about possibility, follow 'Who + might / could + base verb (V1)?'.",
    "expUA": "У питаннях до підмета про ймовірність використовується схема 'Who + might / could + початкове дієслово (V1)?'."
  },
  {
    "level": "A2",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Tasarruf İpucu ve İstek Çıkarımı (must + V1)",
    "tr": "Öğrenci her gün para biriktiriyor; bir tatil istiyor olmalı.",
    "ua": "Студе́нтка заоща́джує гро́ші щодня́; вона́, напе́вно, хо́че у відпу́стку.",
    "uaPron": "stuDENTka zaoŞÇADjuye HROşi şçoDNYA; voNA, naPEVno, HOçe u vidPUSTku",
    "correctIndex": 3,
    "options": [
      {
        "en": "The student is saving money every day; she must be want a vacation.",
        "pron": "dı STYUUdınt iz SEYving MAni EVri dey; şii mast bii vont ı veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('want') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must want')."
      },
      {
        "en": "The student is saving money every day; she must wants a vacation.",
        "pron": "dı STYUUdınt iz SEYving MAni EVri dey; şii mast vonts ı veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('want') kalır."
      },
      {
        "en": "The student is saving money every day; she must to want a vacation.",
        "pron": "dı STYUUdınt iz SEYving MAni EVri dey; şii mast tu vont ı veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra 'to' edatı kullanılmaz."
      },
      {
        "en": "The student is saving money every day; she must want a vacation.",
        "pron": "dı STYUUdınt iz SEYving MAni EVri dey; şii mast vont ı veyKEYşın",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "The student is saving money every day; she can't want a vacation.",
        "pron": "dı STYUUdınt iz SEYving MAni EVri dey; şii kent vont ı veyKEYşın",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Her gün para biriktirmesi bir tatil istediğine dair güçlü kanıttır; 'can't want' bağlama terstir."
      }
    ],
    "expTR": "Düzenli para biriktirmek gibi somut bir ipucundan yola çıkarak kişinin isteğini tahmin ederken 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' to deduce what someone wants based on a clear habit like saving money.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' для висновку про бажання людини на основі звички заощаджувати гроші."
  },
  {
    "level": "A2",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Alışveriş Engeli ve mustn't Tuzağı (can't + V1)",
    "tr": "Süpermarket bugün açık değil; oda arkadaşım orada yiyecek satın alamaz (alıyor olamaz).",
    "ua": "Суперма́ркет не відчи́нений сього́дні; мій сусі́д по кімна́ті не мо́же купи́ти там ї́жу.",
    "uaPron": "superMARket ne vidÇInenıy syoHODni; miy suSİD po kimNAti ne MOje kuPItı tam Yİju",
    "correctIndex": 1,
    "options": [
      {
        "en": "The supermarket is not open today; my roommate mustn't buy food there.",
        "pron": "dı SUUpırmarkıt iz nat OUpın tıDEY; may RUUMmeyt MASınt bay fuud deer",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('satın alması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't buy' kullanılır."
      },
      {
        "en": "The supermarket is not open today; my roommate can't buy food there.",
        "pron": "dı SUUpırmarkıt iz nat OUpın tıDEY; may RUUMmeyt kent bay fuud deer",
        "tag": "Impossibility (can't + V1)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "The supermarket is not open today; my roommate can't buys food there.",
        "pron": "dı SUUpırmarkıt iz nat OUpın tıDEY; may RUUMmeyt kent bayz fuud deer",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('buy') kalır."
      },
      {
        "en": "The supermarket is not open today; my roommate can't be buy food there.",
        "pron": "dı SUUpırmarkıt iz nat OUpın tıDEY; may RUUMmeyt kent bii bay fuud deer",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('buy') varken araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "The supermarket is not open today; my roommate can't to buy food there.",
        "pron": "dı SUUpırmarkıt iz nat OUpın tıDEY; may RUUMmeyt kent tu bay fuud deer",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra ana fiilin önüne 'to' edatı getirilmez."
      }
    ],
    "expTR": "Süpermarketin kapalı olması gibi açık bir kanıt varken oradan alışveriş yapılmasının mantıken imkânsız olduğunu söylemek için 'can't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'can't + base verb (V1)' (never 'mustn't') when an obvious clue shows an action is logically impossible.",
    "expUA": "Вживайте 'can't + початкове дієслово (V1)' (ніколи не 'mustn't'), коли очевидний факт вказує на логічну неможливість дії."
  },
  {
    "level": "A2",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Ev Ortamı İpucu ve Eylem (must + V1)",
    "tr": "Kuzenim banyoda; bugün kıyafetlerini yıkıyor olmalı.",
    "ua": "Моя́ кузи́на у ва́нній кімна́ті; вона́, напе́вно, пере́ свій о́дяг сього́дні.",
    "uaPron": "moYA kuZIna u VANniy kimNAti; voNA, naPEVno, peRE sviy Odyah syoHODni",
    "correctIndex": 3,
    "options": [
      {
        "en": "My cousin is in the bathroom; she must be wash her clothes today.",
        "pron": "may KAzın iz in dı BETruum; şii mast bii vaş hör kloudz tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('wash') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must wash')."
      },
      {
        "en": "My cousin is in the bathroom; she must washes her clothes today.",
        "pron": "may KAzın iz in dı BETruum; şii mast VAşız hör kloudz tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-es' takısı almaz, yalın ('wash') kalır."
      },
      {
        "en": "My cousin is in the bathroom; she must to wash her clothes today.",
        "pron": "may KAzın iz in dı BETruum; şii mast tu vaş hör kloudz tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My cousin is in the bathroom; she must wash her clothes today.",
        "pron": "may KAzın iz in dı BETruum; şii mast vaş hör kloudz tıDEY",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "My cousin is in the bathroom; she can't wash her clothes today.",
        "pron": "may KAzın iz in dı BETruum; şii kent vaş hör kloudz tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Banyoda olması kıyafetlerini yıkadığına dair güçlü bir ipucudur; 'can't wash' (yıkayamaz) anlamı bağlama terstir."
      }
    ],
    "expTR": "Bulunulan yer veya duruma dair somut bir ipucundan yola çıkarak eylem çıkarımı yaparken 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' to deduce an action based on a clear clue like where someone is.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' для висновку про дію на основі підказки про місце перебування людини."
  },
  {
    "level": "A2",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Müzik Dinleme ve Öğrenme İhtimali (might + V1)",
    "tr": "Çocuk evde müzik dinliyor; bugün yeni bir şarkı öğrenebilir.",
    "ua": "Дити́на слу́хає му́зику вдо́ма; вона́ мо́же ви́вчити нову́ пі́сню сього́дні.",
    "uaPron": "dıTIna SLUhaye MUzıku VDOma; voNA MOje VIvçıtı noVU Pİsnyu syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "The child is listening to music at home; he might learn a new song today.",
        "pron": "dı çayld iz Lİsıning tu MYUUzik et houm; hii mayt lörn ı nyuu song tıDEY",
        "tag": "Uncertainty (might + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "The child is listening to music at home; he might learns a new song today.",
        "pron": "dı çayld iz Lİsıning tu MYUUzik et houm; hii mayt lörnz ı nyuu song tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('learn') kalır."
      },
      {
        "en": "The child is listening to music at home; he might to learn a new song today.",
        "pron": "dı çayld iz Lİsıning tu MYUUzik et houm; hii mayt tu lörn ı nyuu song tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "The child is listening to music at home; he might be learn a new song today.",
        "pron": "dı çayld iz Lİsıning tu MYUUzik et houm; hii mayt bii lörn ı nyuu song tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('learn') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "The child is listening to music at home; he mustn't learn a new song today.",
        "pron": "dı çayld iz Lİsıning tu MYUUzik et houm; hii MASınt lörn ı nyuu song tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('öğrenmesi yasak') bildirir; oysa burada %50 ihtimal ('might learn') anlatılmaktadır."
      }
    ],
    "expTR": "Müzik dinlemek gibi bir ipucuna dayanarak gerçekleşebilecek olası bir öğrenme eylemini söylerken 'might + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express a possible action suggested by a current activity.",
    "expUA": "Вживайте 'might + початкове дієслово (V1)' для вираження можливої дії на основі поточного заняття."
  },
  {
    "level": "A2",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Wh- İhtimal Sorusu (Who could...)",
    "tr": "Turist havaalanında kime soru sorabilir?",
    "ua": "Кого́ тури́ст мо́же запита́ти в аеропорту́?",
    "uaPron": "koHO tuRIST MOje zapıTAtı v aeroPORtu",
    "correctIndex": 4,
    "options": [
      {
        "en": "Who the tourist could ask at the airport?",
        "pron": "huu dı TUrist kud esk et di EERport",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'could' yardımcı fiili 'the tourist' öznesinden önce gelmelidir."
      },
      {
        "en": "Who could the tourist asks at the airport?",
        "pron": "huu kud dı TUrist esks et di EERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' sonrasında ana fiil '-s' takısı almaz, yalın ('ask') kalır."
      },
      {
        "en": "Who could the tourist to ask at the airport?",
        "pron": "huu kud dı TUrist tu esk et di EERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Who does the tourist could ask at the airport?",
        "pron": "huu daz dı TUrist kud esk et di EERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' kendi başına soru kurar; önüne 'does' yardımcı fiili getirilmez."
      },
      {
        "en": "Who could the tourist ask at the airport?",
        "pron": "huu kud dı TUrist esk et di EERport",
        "tag": "Uncertainty (Wh- Soru)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      }
    ],
    "expTR": "Kime danışabileceğine dair ihtimal soran Wh- sorularında 'Who + could / might + Özne + yalın fiil (V1)?' sırası takip edilir.",
    "expEN": "In Wh- questions asking who someone can possibly ask, follow 'Who + could / might + Subject + base verb (V1)?'.",
    "expUA": "У спеціальних питаннях про те, до кого можна звернутися, використовується порядок 'Who + could / might + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "A2",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Özel Gün İpucu ve Hatırlama Çıkarımı (must + V1)",
    "tr": "Amcam bugün bana bir hediye ve bir mektup gönderdi; doğum günümü hatırlıyor olmalı!",
    "ua": "Мій дя́дько надісла́в мені́ подару́нок і листа́ сього́дні; він, напе́вно, пам'ята́є про мій день наро́дження!",
    "uaPron": "miy DYADko nadisLAV meNİ podaRUnok i lısTA syoHODni; vin, naPEVno, pamyaTAye pro miy den naRODjennya",
    "correctIndex": 2,
    "options": [
      {
        "en": "My uncle sent me a gift and a letter today; he must be remember my birthday!",
        "pron": "may ANkıl sent mii ı gift end ı LEtır tıDEY; hii mast bii riMEMbır may BÖRTdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('remember') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must remember')."
      },
      {
        "en": "My uncle sent me a gift and a letter today; he must remembers my birthday!",
        "pron": "may ANkıl sent mii ı gift end ı LEtır tıDEY; hii mast riMEMbırz may BÖRTdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('remember') kalır."
      },
      {
        "en": "My uncle sent me a gift and a letter today; he must remember my birthday!",
        "pron": "may ANkıl sent mii ı gift end ı LEtır tıDEY; hii mast riMEMbır may BÖRTdey",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "My uncle sent me a gift and a letter today; he must to remember my birthday!",
        "pron": "may ANkıl sent mii ı gift end ı LEtır tıDEY; hii mast tu riMEMbır may BÖRTdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra 'to' edatı kullanılmaz."
      },
      {
        "en": "My uncle sent me a gift and a letter today; he can't remember my birthday!",
        "pron": "may ANkıl sent mii ı gift end ı LEtır tıDEY; hii kent riMEMbır may BÖRTdey",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Hediye ve mektup göndermesi doğum gününü hatırladığına dair güçlü kanıttır; 'can't remember' (hatırlayamaz) anlamı bağlama terstir."
      }
    ],
    "expTR": "Hediye ve mektup göndermek gibi somut bir kanıta dayanarak bilişsel bir fiille ('remember') kesin çıkarım yaparken 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' with stative verbs like 'remember' when strong evidence supports your deduction.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' з дієсловами на кшталт 'remember', коли вагомі докази підтверджують ваш висновок."
  },
  {
    "level": "B1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - İş Ortamı İpucu ve Sahiplik Çıkarımı (must + V1)",
    "tr": "İş arkadaşım bir dizüstü bilgisayar taşıyor ve bir raporu kontrol ediyor; bugün şehir merkezinde bir toplantısı olmalı.",
    "ua": "Мій коле́га несе́ ноутбу́к і перевіря́є звіт; у ньо́го, напе́вно, сього́дні зустріч у це́нтрі мі́ста.",
    "uaPron": "miy koLEha neSE noutBUK i pereviRYAye zvit; u NYOho, naPEVno, syoHODni ZUSTriç u TSENTri MİSta",
    "correctIndex": 2,
    "options": [
      {
        "en": "My colleague is carrying a laptop and checking a report; he must be have a meeting downtown today.",
        "pron": "may KOliig iz KEriing ı LEPtop end ÇEking ı riPOORT; hii mast bii hev ı Mİİting DAUNtaun tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('have') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must have')."
      },
      {
        "en": "My colleague is carrying a laptop and checking a report; he must has a meeting downtown today.",
        "pron": "may KOliig iz KEriing ı LEPtop end ÇEking ı riPOORT; hii mast hez ı Mİİting DAUNtaun tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra 'has' çekimi kullanılmaz; fiil yalın halde ('have') kalır."
      },
      {
        "en": "My colleague is carrying a laptop and checking a report; he must have a meeting downtown today.",
        "pron": "may KOliig iz KEriing ı LEPtop end ÇEking ı riPOORT; hii mast hev ı Mİİting DAUNtaun tıDEY",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "My colleague is carrying a laptop and checking a report; he must to have a meeting downtown today.",
        "pron": "may KOliig iz KEriing ı LEPtop end ÇEking ı riPOORT; hii mast tu hev ı Mİİting DAUNtaun tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My colleague is carrying a laptop and checking a report; he can't have a meeting downtown today.",
        "pron": "may KOliig iz KEriing ı LEPtop end ÇEking ı riPOORT; hii kent hev ı Mİİting DAUNtaun tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Dizüstü bilgisayar taşıyıp rapor kontrol etmesi toplantısı olduğuna dair güçlü kanıttır; 'can't have' bağlama terstir."
      }
    ],
    "expTR": "İş ortamındaki somut hazırlıklara dayanarak bir kişinin toplantısı olduğunu çıkarırken 'must have' (asla 'must has' değil) kullanılır.",
    "expEN": "Use 'must have' (never 'must has') to deduce an obligation or event from clear workplace clues.",
    "expUA": "Вживайте 'must have' (ніколи не 'must has') для впевненого припущення на основі очевидних робочих підказок."
  },
  {
    "level": "B1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Stadyum Ortamı Çelişkisi ve mustn't Tuzağı (can't be)",
    "tr": "Stadyumda sessizlik fark ediyoruz ve sırada kimse yok; antrenörüm koşu pistinde olamaz.",
    "ua": "Ми поміча́ємо ти́шу на стадіо́ні, і в че́рзі ніко́го нема́є; мій тре́нер не мо́же бу́ти на бігові́й дорі́жці.",
    "uaPron": "mı pomiÇAyemo TIşu na stadiOni, i v ÇERzi niKOho neMAye; miy TREner ne MOje BUtı na bihoVİY doRİJtsi",
    "correctIndex": 4,
    "options": [
      {
        "en": "We notice silence at the stadium and nobody is in the queue; my coach mustn't be at the running track.",
        "pron": "vii NOUtis SAYlıns et dı STEYdiım end NOUbadi iz in dı kyuu; may kouç MASınt bii et dı RAning trek",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('koşu pistinde olması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't be' kullanılır."
      },
      {
        "en": "We notice silence at the stadium and nobody is in the queue; my coach can't at the running track.",
        "pron": "vii NOUtis SAYlıns et dı STEYdiım end NOUbadi iz in dı kyuu; may kouç kent et dı RAning trek",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Yer bildirirken ('at the running track') 'can't' kipinden sonra 'be' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "We notice silence at the stadium and nobody is in the queue; my coach can't is at the running track.",
        "pron": "vii NOUtis SAYlıns et dı STEYdiım end NOUbadi iz in dı kyuu; may kouç kent iz et dı RAning trek",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra 'is' çekimi değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "We notice silence at the stadium and nobody is in the queue; my coach can't to be at the running track.",
        "pron": "vii NOUtis SAYlıns et dı STEYdiım end NOUbadi iz in dı kyuu; may kouç kent tu bii et dı RAning trek",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra 'to' edatı kullanılmaz."
      },
      {
        "en": "We notice silence at the stadium and nobody is in the queue; my coach can't be at the running track.",
        "pron": "vii NOUtis SAYlıns et dı STEYdiım end NOUbadi iz in dı kyuu; may kouç kent bii et dı RAning trek",
        "tag": "Impossibility (can't be)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      }
    ],
    "expTR": "Stadyumdaki sessizlik ve boş sıra gibi güçlü kanıtlar varken bir kişinin orada olamayacağını belirtmek için 'can't be + yer' kullanılır.",
    "expEN": "Use 'can't be + place' (never 'mustn't be') when clear clues show someone cannot be at a location.",
    "expUA": "Вживайте 'can't be + місце' (ніколи не 'mustn't be'), коли очевидні ознаки вказують, що людина не може бути там."
  },
  {
    "level": "B1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Trafik Kazası ve Ulaşım İhtimali (might + V1)",
    "tr": "Yolcu otoyoldaki bir kaza yüzünden otobüsü kaçırdı; şehir merkezine metroya binebilir.",
    "ua": "Пасажи́рка пропусти́ла авто́бус че́рез ава́рію на шосе́; вона́ мо́же пої́хати метро́ в центр мі́ста.",
    "uaPron": "pasaJIRka propusTIla avTObus ÇErez aVAriyu na şoSE; voNA MOje poYİhatı metRO v tsentr MİSta",
    "correctIndex": 0,
    "options": [
      {
        "en": "The passenger missed the bus because of an accident on the highway; she might take the subway downtown.",
        "pron": "dı PEsıncır mist dı bas biKOZ ov en EKsıdınt on dı HAYvey; şii mayt teyk dı SABvey DAUNtaun",
        "tag": "Uncertainty (might + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "The passenger missed the bus because of an accident on the highway; she might takes the subway downtown.",
        "pron": "dı PEsıncır mist dı bas biKOZ ov en EKsıdınt on dı HAYvey; şii mayt teyks dı SABvey DAUNtaun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('take') kalır."
      },
      {
        "en": "The passenger missed the bus because of an accident on the highway; she might to take the subway downtown.",
        "pron": "dı PEsıncır mist dı bas biKOZ ov en EKsıdınt on dı HAYvey; şii mayt tu teyk dı SABvey DAUNtaun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "The passenger missed the bus because of an accident on the highway; she might be take the subway downtown.",
        "pron": "dı PEsıncır mist dı bas biKOZ ov en EKsıdınt on dı HAYvey; şii mayt bii teyk dı SABvey DAUNtaun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('take') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "The passenger missed the bus because of an accident on the highway; she mustn't take the subway downtown.",
        "pron": "dı PEsıncır mist dı bas biKOZ ov en EKsıdınt on dı HAYvey; şii MASınt teyk dı SABvey DAUNtaun",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('binmesi yasak') bildirir; oysa burada alternatif ulaşım ihtimali ('might take') anlatılmaktadır."
      }
    ],
    "expTR": "Otobüsü kaçırma gibi bir aksaklık sonrasında seçilebilecek olası alternatif eylemleri ifade ederken 'might + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express a possible alternative action after a disruption.",
    "expUA": "Вживайте 'might + початкове дієслово (V1)' для вираження можливої альтернативної дії після затримки."
  },
  {
    "level": "B1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Wh- Kayıp Eşya Sorusu (Where might... be?)",
    "tr": "Sırt çantasını ve masayı aradık; anahtarlarım ve cüzdanım başka nerede olabilir?",
    "ua": "Ми обшука́ли рюкза́к і стіл; де ще мо́жуть бу́ти мої́ ключі́ та гамане́ць?",
    "uaPron": "mı obşuKAlı ryukZAK i stil; de şçe MOjut BUtı moYİ klyuÇİ ta hamaNETS",
    "correctIndex": 3,
    "options": [
      {
        "en": "We searched the backpack and the table; where else my keys and wallet might be?",
        "pron": "vii sörçt dı BEKpek end dı TEYbıl; veer els may kiiz end VOlIt mayt bii",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'might' yardımcı fiili 'my keys and wallet' öznesinden önce gelmelidir."
      },
      {
        "en": "We searched the backpack and the table; where else might be my keys and wallet?",
        "pron": "vii sörçt dı BEKpek end dı TEYbıl; veer els mayt bii may kiiz end VOlIt",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: İngilizce soru sırasına göre özne ('my keys and wallet') 'might' ile 'be' arasında yer almalıdır."
      },
      {
        "en": "We searched the backpack and the table; where else might my keys and wallet to be?",
        "pron": "vii sörçt dı BEKpek end dı TEYbıl; veer els mayt may kiiz end VOlIt tu bii",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra 'to' edatı kullanılmaz."
      },
      {
        "en": "We searched the backpack and the table; where else might my keys and wallet be?",
        "pron": "vii sörçt dı BEKpek end dı TEYbıl; veer els mayt may kiiz end VOlIt bii",
        "tag": "Uncertainty (Wh- Soru)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "We searched the backpack and the table; where else might my keys and wallet are?",
        "pron": "vii sörçt dı BEKpek end dı TEYbıl; veer els mayt may kiiz end VOlIt aar",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' sonrasında 'are' çekimi değil yalın 'be' kullanılmalıdır."
      }
    ],
    "expTR": "Kayıp eşyaların nerede olabileceğini soran Wh- sorularında 'Where else + might / could + Özne + be?' dizilimi kullanılır.",
    "expEN": "In Wh- questions asking where missing items could possibly be, follow 'Where else + might / could + Subject + be?'.",
    "expUA": "У спеціальних питаннях про можливе місцезнаходження речей використовується порядок 'Where else + might / could + Підмет + be?'."
  },
  {
    "level": "B1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Müşteri Şikayeti ve Biliş Çıkarımı (must + V1)",
    "tr": "Müşteri elinde bir fiş tutuyor ve müdürüme şikayet ediyor; faturada bir hata fark etmiş olmalı (fark ediyor olmalı).",
    "ua": "Кліє́нтка трима́є чек і ска́ржиться моє́му ме́неджеру; вона́, напе́вно, поміча́є поми́лку в раху́нку.",
    "uaPron": "kliYENTka trıMAye çek i SKARjıtsya moYEmu MEnejeru; voNA, naPEVno, pomiÇAye poMILku v raHUNku",
    "correctIndex": 1,
    "options": [
      {
        "en": "The customer is holding a receipt and complaining to my manager; she must be notice a mistake on the bill.",
        "pron": "dı KAStımır iz HOULding ı riSİİT end kımPLEYning tu may MEnıcır; şii mast bii NOUtis ı misTEYK on dı bil",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('notice') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must notice')."
      },
      {
        "en": "The customer is holding a receipt and complaining to my manager; she must notice a mistake on the bill.",
        "pron": "dı KAStımır iz HOULding ı riSİİT end kımPLEYning tu may MEnıcır; şii mast NOUtis ı misTEYK on dı bil",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "The customer is holding a receipt and complaining to my manager; she must notices a mistake on the bill.",
        "pron": "dı KAStımır iz HOULding ı riSİİT end kımPLEYning tu may MEnıcır; şii mast NOUtisız ı misTEYK on dı bil",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('notice') kalır."
      },
      {
        "en": "The customer is holding a receipt and complaining to my manager; she must to notice a mistake on the bill.",
        "pron": "dı KAStımır iz HOULding ı riSİİT end kımPLEYning tu may MEnıcır; şii mast tu NOUtis ı misTEYK on dı bil",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra 'to' edatı kullanılmaz."
      },
      {
        "en": "The customer is holding a receipt and complaining to my manager; she can't notice a mistake on the bill.",
        "pron": "dı KAStımır iz HOULding ı riSİİT end kımPLEYning tu may MEnıcır; şii kent NOUtis ı misTEYK on dı bil",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Fişi tutup şikayet etmesi faturada bir hata fark ettiğine dair güçlü kanıttır; 'can't notice' bağlama terstir."
      }
    ],
    "expTR": "Fiş kontrolü ve şikayet gibi somut ipuçlarından yola çıkarak durum/algı fiilleriyle ('notice') güçlü çıkarım yaparken 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' with perception verbs like 'notice' when strong evidence supports your deduction.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' з дієсловами сприйняття, як-от 'notice', коли вагомі підказки підтверджують висновок."
  },
  {
    "level": "B1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - İş Yeri Çelişkisi ve mustn't Tuzağı (can't be)",
    "tr": "Tamirci fabrikada arabamızı tamir ediyor; bugün mahallede olamaz.",
    "ua": "Меха́нік ремонту́є на́шу маши́ну на заво́ді; він не мо́же бу́ти в райо́ні сього́дні.",
    "uaPron": "meHAnik remonTUye NAşu maŞInu na zaVOdi; vin ne MOje BUtı v raYOni syoHODni",
    "correctIndex": 4,
    "options": [
      {
        "en": "The mechanic is repairing our car at the factory; he mustn't be in the neighborhood today.",
        "pron": "dı mıKEnik iz riPEring aur kaar et dı FEKtıri; hii MASınt bii in dı NEYbırhud tıDEY",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('mahallede olması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't be' kullanılır."
      },
      {
        "en": "The mechanic is repairing our car at the factory; he can't in the neighborhood today.",
        "pron": "dı mıKEnik iz riPEring aur kaar et dı FEKtıri; hii kent in dı NEYbırhud tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Yer bildirirken ('in the neighborhood') 'can't' kipinden sonra 'be' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "The mechanic is repairing our car at the factory; he can't is in the neighborhood today.",
        "pron": "dı mıKEnik iz riPEring aur kaar et dı FEKtıri; hii kent iz in dı NEYbırhud tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra 'is' çekimi değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "The mechanic is repairing our car at the factory; he can't to be in the neighborhood today.",
        "pron": "dı mıKEnik iz riPEring aur kaar et dı FEKtıri; hii kent tu bii in dı NEYbırhud tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra 'to' edatı kullanılmaz."
      },
      {
        "en": "The mechanic is repairing our car at the factory; he can't be in the neighborhood today.",
        "pron": "dı mıKEnik iz riPEring aur kaar et dı FEKtıri; hii kent bii in dı NEYbırhud tıDEY",
        "tag": "Impossibility (can't be)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      }
    ],
    "expTR": "Tamircinin fabrikada çalışıyor olması gibi açık bir kanıt varken aynı anda mahallede olamayacağını belirtmek için 'can't be + yer' kullanılır.",
    "expEN": "Use 'can't be + place' (never 'mustn't be') when an obvious clue shows someone cannot be in another location.",
    "expUA": "Вживайте 'can't be + місце' (ніколи не 'mustn't be'), коли очевидний факт показує, що людина не може бути в іншому місці."
  },
  {
    "level": "B1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Hazırlık İpucu ve Beklenti Çıkarımı (must + V1)",
    "tr": "İş arkadaşım bir şemsiye arıyor ve hava durumunu kontrol ediyor; bugün yağmur bekliyor olmalı.",
    "ua": "Моя́ коле́га шука́є парасо́льку та перевіря́є пого́ду; вона́, напе́вно, очі́кує дощ сього́дні.",
    "uaPron": "moYA koLEha şuKAye paraSOLku ta pereviRYAye poHOdu; voNA, naPEVno, oÇİkuye doşç syoHODni",
    "correctIndex": 1,
    "options": [
      {
        "en": "My coworker is looking for an umbrella and checking the weather; she must be expect rain today.",
        "pron": "may KOUvörkır iz LUKing for en amBREla end ÇEking dı VEdır; şii mast bii iksPEKT reyn tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('expect') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must expect')."
      },
      {
        "en": "My coworker is looking for an umbrella and checking the weather; she must expect rain today.",
        "pron": "may KOUvörkır iz LUKing for en amBREla end ÇEking dı VEdır; şii mast iksPEKT reyn tıDEY",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "My coworker is looking for an umbrella and checking the weather; she must expects rain today.",
        "pron": "may KOUvörkır iz LUKing for en amBREla end ÇEking dı VEdır; şii mast iksPEKTS reyn tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('expect') kalır."
      },
      {
        "en": "My coworker is looking for an umbrella and checking the weather; she must to expect rain today.",
        "pron": "may KOUvörkır iz LUKing for en amBREla end ÇEking dı VEdır; şii mast tu iksPEKT reyn tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My coworker is looking for an umbrella and checking the weather; she can't expect rain today.",
        "pron": "may KOUvörkır iz LUKing for en amBREla end ÇEking dı VEdır; şii kent iksPEKT reyn tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Şemsiye arayıp hava durumunu kontrol etmesi yağmur beklediğine dair güçlü kanıttır; 'can't expect' bağlama terstir."
      }
    ],
    "expTR": "Şemsiye aramak ve hava durumuna bakmak gibi somut ipuçlarından yola çıkarak güçlü çıkarım yaparken 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' to deduce what someone expects based on clear clues like looking for an umbrella.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' для висновку про очікування людини на основі підказки, як-от пошук парасольки."
  },
  {
    "level": "B1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Bağlantı Sorunu ve Mekan Değişikliği İhtimali (might + V1)",
    "tr": "Şirketin internet bağlantısıyla ilgili bir sorunu var; takım arkadaşım bugün kütüphanede çalışabilir.",
    "ua": "У компа́нії є пробле́ма з інтерне́т-з'є́днанням; мій товари́ш по кома́нді мо́же працюва́ти в бібліоте́ці сього́дні.",
    "uaPron": "u komPAniyi ye probLEma z interNET-ZYEDnannyam; miy toVAriş po koMANdi MOje pratsyuVAtı v biblioTEtsi syoHODni",
    "correctIndex": 3,
    "options": [
      {
        "en": "The company has a problem with the internet connection; my teammate might works at the library today.",
        "pron": "dı KAMpıni hez ı PROBlım vid di İNtırnet kıNEKşın; may TİİMmeyt mayt vörks et dı LAYbreri tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('work') kalır."
      },
      {
        "en": "The company has a problem with the internet connection; my teammate might to work at the library today.",
        "pron": "dı KAMpıni hez ı PROBlım vid di İNtırnet kıNEKşın; may TİİMmeyt mayt tu vörk et dı LAYbreri tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "The company has a problem with the internet connection; my teammate might be work at the library today.",
        "pron": "dı KAMpıni hez ı PROBlım vid di İNtırnet kıNEKşın; may TİİMmeyt mayt bii vörk et dı LAYbreri tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('work') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "The company has a problem with the internet connection; my teammate might work at the library today.",
        "pron": "dı KAMpıni hez ı PROBlım vid di İNtırnet kıNEKşın; may TİİMmeyt mayt vörk et dı LAYbreri tıDEY",
        "tag": "Uncertainty (might + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "The company has a problem with the internet connection; my teammate mustn't work at the library today.",
        "pron": "dı KAMpıni hez ı PROBlım vid di İNtırnet kıNEKşın; may TİİMmeyt MASınt vörk et dı LAYbreri tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('kütüphanede çalışması yasak') bildirir; oysa burada %50 ihtimal ('might work') anlatılmaktadır."
      }
    ],
    "expTR": "İnternet kesintisi gibi bir aksaklık sonrasında seçilebilecek olası çalışma ortamı ihtimallerinde 'might + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express a possible alternative work plan after a technical issue.",
    "expUA": "Вживайте 'might + початкове дієслово (V1)' для вираження можливого плану роботи через проблему з інтернетом."
  },
  {
    "level": "B1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Wh- Trafik ve Gecikme Sorusu (Why might...)",
    "tr": "Polis memuru bugün köprünün yakınında trafiği neden geciktirebilir?",
    "ua": "Чому́ поліце́йський мо́же затри́мати рух бі́ля мо́сту сього́дні?",
    "uaPron": "çoMU poliTSEYskıy MOje zaTRImatı ruh Bİlya MOStu syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "Why might the police officer delay traffic near the bridge today?",
        "pron": "vay mayt dı pıLİİS OFısır diLEY TREfik niır dı bric tıDEY",
        "tag": "Uncertainty (Wh- Soru)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "Why the police officer might delay traffic near the bridge today?",
        "pron": "vay dı pıLİİS OFısır mayt diLEY TREfik niır dı bric tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'might' yardımcı fiili 'the police officer' öznesinden önce gelmelidir."
      },
      {
        "en": "Why might the police officer delays traffic near the bridge today?",
        "pron": "vay mayt dı pıLİİS OFısır diLEYZ TREfik niır dı bric tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' sonrasında ana fiil '-s' takısı almaz, yalın ('delay') kalır."
      },
      {
        "en": "Why might the police officer to delay traffic near the bridge today?",
        "pron": "vay mayt dı pıLİİS OFısır tu diLEY TREfik niır dı bric tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Why does the police officer might delay traffic near the bridge today?",
        "pron": "vay daz dı pıLİİS OFısır mayt diLEY TREfik niır dı bric tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'might' kendi başına soru kurar; önüne 'does' yardımcı fiili getirilmez."
      }
    ],
    "expTR": "Olası bir gecikmenin nedenini soran Wh- sorularında 'Why + might / could + Özne + yalın fiil (V1)?' sırası takip edilir.",
    "expEN": "In Wh- questions asking about possible reasons for a delay, follow 'Why + might / could + Subject + base verb (V1)?'.",
    "expUA": "У спеціальних питаннях про можливу причину затримки використовується порядок 'Why + might / could + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "B1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Maddi İmkan Çelişkisi ve mustn't Tuzağı (can't + V1)",
    "tr": "Ortağım kredi kartını kaybetti ve banka hesabında hiç parası yok; bir bisikleti karşılayamaz (satın alacak gücü olamaz).",
    "ua": "Мій партне́р загуби́в креди́тну ка́ртку і не ма́є гро́шей на ба́нківському раху́нку; він не мо́же дозво́лити собі́ велосипе́д.",
    "uaPron": "miy partNER zahuBIV kreDITnu KARTku i ne MAye HROşey na BANkivskomu raHUNku; vin ne MOje dozVOlıtı soBİ velosıPED",
    "correctIndex": 2,
    "options": [
      {
        "en": "My partner lost his credit card and has no money in his bank account; he mustn't afford a bicycle.",
        "pron": "may PARTnır lost hiz KREdit kaard end hez nou MAni in hiz benk ıKAUNT; hii MASınt ıFOORD ı BAYsıkıl",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('karşılaması yasak') bildirir; maddi imkânsızlık çıkarımı için 'can't afford' kullanılır."
      },
      {
        "en": "My partner lost his credit card and has no money in his bank account; he can't affords a bicycle.",
        "pron": "may PARTnır lost hiz KREdit kaard end hez nou MAni in hiz benk ıKAUNT; hii kent ıFOORDZ ı BAYsıkıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('afford') kalır."
      },
      {
        "en": "My partner lost his credit card and has no money in his bank account; he can't afford a bicycle.",
        "pron": "may PARTnır lost hiz KREdit kaard end hez nou MAni in hiz benk ıKAUNT; hii kent ıFOORD ı BAYsıkıl",
        "tag": "Impossibility (can't + V1)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "My partner lost his credit card and has no money in his bank account; he can't be afford a bicycle.",
        "pron": "may PARTnır lost hiz KREdit kaard end hez nou MAni in hiz benk ıKAUNT; hii kent bii ıFOORD ı BAYsıkıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('afford') varken araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "My partner lost his credit card and has no money in his bank account; he can't to afford a bicycle.",
        "pron": "may PARTnır lost hiz KREdit kaard end hez nou MAni in hiz benk ıKAUNT; hii kent tu ıFOORD ı BAYsıkıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra ana fiilin önüne 'to' edatı getirilmez."
      }
    ],
    "expTR": "Kredi kartının kaybolması ve banka hesabında para olmaması gibi açık kanıtlar varken bir harcamanın imkânsız olduğunu belirtmek için 'can't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'can't + base verb (V1)' (never 'mustn't') when clear financial clues show someone cannot afford something.",
    "expUA": "Вживайте 'can't + початкове дієслово (V1)' (ніколи не 'mustn't'), коли очевидні фінансові факти вказують на неможливість покупки."
  },
  {
    "level": "B1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Hazırlık İpucu ve Beklenti Çıkarımı (must + V1)",
    "tr": "İtfaiyeci bir el feneri tutuyor ve pili kontrol ediyor; fabrikada bir sorun bekliyor olmalı.",
    "ua": "Поже́жник трима́є ліхта́рик і перевіря́є батаре́ю; він, напе́вно, очі́кує пробле́му на заво́ді.",
    "uaPron": "poJEJnık trıMAye lihTArık i pereviRYAye bataREyu; vin, naPEVno, oÇİkuye probLEmu na zaVOdi",
    "correctIndex": 3,
    "options": [
      {
        "en": "The firefighter is holding a flashlight and checking the battery; he must be expect a problem at the factory.",
        "pron": "dı FAYırfaytır iz HOULding ı FLEŞlayt end ÇEking dı BEtıri; hii mast bii iksPEKT ı PROBlım et dı FEKtıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('expect') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must expect')."
      },
      {
        "en": "The firefighter is holding a flashlight and checking the battery; he must expects a problem at the factory.",
        "pron": "dı FAYırfaytır iz HOULding ı FLEŞlayt end ÇEking dı BEtıri; hii mast iksPEKTS ı PROBlım et dı FEKtıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('expect') kalır."
      },
      {
        "en": "The firefighter is holding a flashlight and checking the battery; he must to expect a problem at the factory.",
        "pron": "dı FAYırfaytır iz HOULding ı FLEŞlayt end ÇEking dı BEtıri; hii mast tu iksPEKT ı PROBlım et dı FEKtıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "The firefighter is holding a flashlight and checking the battery; he must expect a problem at the factory.",
        "pron": "dı FAYırfaytır iz HOULding ı FLEŞlayt end ÇEking dı BEtıri; hii mast iksPEKT ı PROBlım et dı FEKtıri",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "The firefighter is holding a flashlight and checking the battery; he can't expect a problem at the factory.",
        "pron": "dı FAYırfaytır iz HOULding ı FLEŞlayt end ÇEking dı BEtıri; hii kent iksPEKT ı PROBlım et dı FEKtıri",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: El feneri ve pil kontrolü yapması bir sorun beklediğine dair güçlü kanıttır; 'can't expect' bağlama terstir."
      }
    ],
    "expTR": "El feneri ve pil kontrolü gibi somut ipuçlarından yola çıkarak güçlü çıkarım yaparken 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' to deduce what someone expects based on clear clues like checking a flashlight.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' для висновку про очікування на основі підказки, як-от перевірка ліхтарика."
  },
  {
    "level": "B1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Mekan Çelişkisi ve mustn't Tuzağı (can't be)",
    "tr": "Yüzme havuzu bugün açık değil; gençler suda olamaz.",
    "ua": "Басе́йн не відчи́нений сього́дні; мо́лодь не мо́же бу́ти у воді́.",
    "uaPron": "baSEYN ne vidÇInenıy syoHODni; MOlod ne MOje BUtı u voDİ",
    "correctIndex": 0,
    "options": [
      {
        "en": "The swimming pool is not open today; young people can't be in the water.",
        "pron": "dı SVİming puul iz nat OUpın tıDEY; yang Pİİpıl kent bii in dı VOtır",
        "tag": "Impossibility (can't be)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "The swimming pool is not open today; young people mustn't be in the water.",
        "pron": "dı SVİming puul iz nat OUpın tıDEY; yang Pİİpıl MASınt bii in dı VOtır",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('suda olmaları yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't be' kullanılır."
      },
      {
        "en": "The swimming pool is not open today; young people can't in the water.",
        "pron": "dı SVİming puul iz nat OUpın tıDEY; yang Pİİpıl kent in dı VOtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Yer bildirirken ('in the water') 'can't' kipinden sonra 'be' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "The swimming pool is not open today; young people can't are in the water.",
        "pron": "dı SVİming puul iz nat OUpın tıDEY; yang Pİİpıl kent aar in dı VOtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra 'are' çekimi değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "The swimming pool is not open today; young people can't to be in the water.",
        "pron": "dı SVİming puul iz nat OUpın tıDEY; yang Pİİpıl kent tu bii in dı VOtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra 'to' edatı kullanılmaz."
      }
    ],
    "expTR": "Yüzme havuzunun kapalı olması gibi açık bir kanıt varken gençlerin suda olamayacağını belirtmek için 'can't be + yer' kullanılır.",
    "expEN": "Use 'can't be + place' (never 'mustn't be') when an obvious clue shows people cannot be in a location.",
    "expUA": "Вживайте 'can't be + місце' (ніколи не 'mustn't be'), коли очевидний факт вказує, що люди не можуть там перебувати."
  },
  {
    "level": "B1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Gelecek Hedefi ve Eğitim İhtimali (could + V1)",
    "tr": "Akrabamın gelecek için iyi bir hedefi var; bir üniversitede eğitim görebilir (okuyabilir).",
    "ua": "У моє́ї ро́дички є га́рна мета́ на майбу́тнє; вона́ мо́же навча́тися в університе́ті.",
    "uaPron": "u moYEyi ROdıçkı ye HARna meTA na mayBUTnye; voNA MOje navÇAtısya v universıTEti",
    "correctIndex": 4,
    "options": [
      {
        "en": "My relative has a good goal for the future; she could studies at a university.",
        "pron": "may RElıtiv hez ı gud goul for dı FYUUçır; şii kud STAdiz et ı yuuniVÖRsıti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('study') kalır."
      },
      {
        "en": "My relative has a good goal for the future; she could to study at a university.",
        "pron": "may RElıtiv hez ı gud goul for dı FYUUçır; şii kud tu STAdi et ı yuuniVÖRsıti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "My relative has a good goal for the future; she could be study at a university.",
        "pron": "may RElıtiv hez ı gud goul for dı FYUUçır; şii kud bii STAdi et ı yuuniVÖRsıti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('study') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "My relative has a good goal for the future; she mustn't study at a university.",
        "pron": "may RElıtiv hez ı gud goul for dı FYUUçır; şii MASınt STAdi et ı yuuniVÖRsıti",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('okuması yasak') bildirir; oysa burada %50 ihtimal ('could study') anlatılmaktadır."
      },
      {
        "en": "My relative has a good goal for the future; she could study at a university.",
        "pron": "may RElıtiv hez ı gud goul for dı FYUUçır; şii kud STAdi et ı yuuniVÖRsıti",
        "tag": "Uncertainty (could + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geleceğe yönelik hedeflerden yola çıkarak olası bir eğitim veya kariyer adımını ifade ederken 'could + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'could + base verb (V1)' to express a possible future path suggested by someone's goals.",
    "expUA": "Вживайте 'could + початкове дієслово (V1)' для вираження можливого кроку на основі цілей людини."
  },
  {
    "level": "B1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Wh- İptal ve Gecikme Sorusu (Why might...)",
    "tr": "Patronum bugün proje toplantısını neden iptal edebilir?",
    "ua": "Чому́ мій бос мо́же скасува́ти проє́ктну зу́стріч сього́дні?",
    "uaPron": "çoMU miy bos MOje skasuVAtı proYEKTnu ZUSTriç syoHODni",
    "correctIndex": 1,
    "options": [
      {
        "en": "Why my boss might cancel the project meeting today?",
        "pron": "vay may bos mayt KENsıl dı PROcekt Mİİting tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'might' yardımcı fiili 'my boss' öznesinden önce gelmelidir."
      },
      {
        "en": "Why might my boss cancel the project meeting today?",
        "pron": "vay mayt may bos KENsıl dı PROcekt Mİİting tıDEY",
        "tag": "Uncertainty (Wh- Soru)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "Why might my boss cancels the project meeting today?",
        "pron": "vay mayt may bos KENsılz dı PROcekt Mİİting tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' sonrasında ana fiil '-s' takısı almaz, yalın ('cancel') kalır."
      },
      {
        "en": "Why might my boss to cancel the project meeting today?",
        "pron": "vay mayt may bos tu KENsıl dı PROcekt Mİİting tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Why does my boss might cancel the project meeting today?",
        "pron": "vay daz may bos mayt KENsıl dı PROcekt Mİİting tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'might' kendi başına soru kurar; önüne 'does' yardımcı fiili getirilmez."
      }
    ],
    "expTR": "Olası bir iptal veya değişikliğin nedenini soran Wh- sorularında 'Why + might / could + Özne + yalın fiil (V1)?' sırası takip edilir.",
    "expEN": "In Wh- questions asking about possible reasons for a cancellation, follow 'Why + might / could + Subject + base verb (V1)?'.",
    "expUA": "У спеціальних питаннях про можливу причину скасування використовується порядок 'Why + might / could + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "B1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Sakatlık Çelişkisi ve mustn't Tuzağı (can't + V1)",
    "tr": "Gönüllünün bir sakatlığı var ve bugün ağrı hissediyor; spor salonunda antrenman yapamaz (yapıyor olamaz).",
    "ua": "У волонте́ра тра́вма, і він відчува́є біль сього́дні; він не мо́же тренува́тися в спортза́лі.",
    "uaPron": "u volonTEra TRAVma, i vin vidçuVAye bil syoHODni; vin ne MOje trenuVAtısya v sportZAli",
    "correctIndex": 2,
    "options": [
      {
        "en": "The volunteer has an injury and feels pain today; he mustn't train at the gym.",
        "pron": "dı volınTİİR hez en İNcıri end fiilz peyn tıDEY; hii MASınt treyn et dı cim",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('antrenman yapması yasak') bildirir; fiziksel imkânsızlık çıkarımı için 'can't train' kullanılır."
      },
      {
        "en": "The volunteer has an injury and feels pain today; he can't trains at the gym.",
        "pron": "dı volınTİİR hez en İNcıri end fiilz peyn tıDEY; hii kent treynz et dı cim",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('train') kalır."
      },
      {
        "en": "The volunteer has an injury and feels pain today; he can't train at the gym.",
        "pron": "dı volınTİİR hez en İNcıri end fiilz peyn tıDEY; hii kent treyn et dı cim",
        "tag": "Impossibility (can't + V1)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "The volunteer has an injury and feels pain today; he can't be train at the gym.",
        "pron": "dı volınTİİR hez en İNcıri end fiilz peyn tıDEY; hii kent bii treyn et dı cim",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('train') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "The volunteer has an injury and feels pain today; he can't to train at the gym.",
        "pron": "dı volınTİİR hez en İNcıri end fiilz peyn tıDEY; hii kent tu treyn et dı cim",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra ana fiilin önüne 'to' edatı getirilmez."
      }
    ],
    "expTR": "Sakatlık ve ağrı gibi açık fiziksel ipuçları varken spor yapmanın imkânsız olduğunu belirtmek için 'can't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'can't + base verb (V1)' (never 'mustn't') when physical clues like an injury show an action is impossible.",
    "expUA": "Вживайте 'can't + початкове дієслово (V1)' (ніколи не 'mustn't'), коли фізичні ознаки вказують на неможливість дії."
  },
  {
    "level": "B1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - İletişim İpucu ve Fikir Birliği Çıkarımı (must + V1)",
    "tr": "Yerel sakinler spor salonunda antrenörümüzle konuşuyor; onun fikrine katılıyor olmalılar.",
    "ua": "Місце́ві жи́телі розмовля́ють із на́шим тре́нером у спортза́лі; вони́, напе́вно, погоджуються з його́ іде́єю.",
    "uaPron": "misTSEvi JIteli rozmovLYAyut iz NAşım TREnerom u sportZAli; voNI, naPEVno, poHODjuyutsya z yoHO iDEyeyu",
    "correctIndex": 1,
    "options": [
      {
        "en": "Local residents are talking with our coach at the gym; they must be agree with his idea.",
        "pron": "LOUkıl REzıdınts aar TOKing vid aur kouç et dı cim; dey mast bii ıGRİİ vid hiz ayDİa",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('agree') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must agree')."
      },
      {
        "en": "Local residents are talking with our coach at the gym; they must agree with his idea.",
        "pron": "LOUkıl REzıdınts aar TOKing vid aur kouç et dı cim; dey mast ıGRİİ vid hiz ayDİa",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "Local residents are talking with our coach at the gym; they must agrees with his idea.",
        "pron": "LOUkıl REzıdınts aar TOKing vid aur kouç et dı cim; dey mast ıGRİİZ vid hiz ayDİa",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('agree') kalır."
      },
      {
        "en": "Local residents are talking with our coach at the gym; they must to agree with his idea.",
        "pron": "LOUkıl REzıdınts aar TOKing vid aur kouç et dı cim; dey mast tu ıGRİİ vid hiz ayDİa",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "Local residents are talking with our coach at the gym; they can't agree with his idea.",
        "pron": "LOUkıl REzıdınts aar TOKing vid aur kouç et dı cim; dey kent ıGRİİ vid hiz ayDİa",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Olumlu iletişim ipucuna dayanarak fikir birliği çıkarımı yapılır; 'can't agree' (katılamazlar) bağlama terstir."
      }
    ],
    "expTR": "İletişim ve durum fiilleriyle ('agree') güçlü çıkarım yaparken araya 'be' konmaz; doğrudan 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' directly without 'be' when making a strong deduction with verbs like 'agree'.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' без 'be' для впевненого висновку з дієсловами на кшталт 'agree'."
  },
  {
    "level": "B1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Wh- Yer Elemesi Sorusu (Where else can't... be?)",
    "tr": "Masayı ve sırt çantasını kontrol ettik; sözleşme başka nerede olamaz?",
    "ua": "Ми переві́рили стіл і рюкза́к; де ще не мо́же бу́ти контра́кт?",
    "uaPron": "mı pereVİrılı stil i ryukZAK; de şçe ne MOje BUtı konTRAKT",
    "correctIndex": 3,
    "options": [
      {
        "en": "We checked the table and the backpack; where else mustn't the contract be?",
        "pron": "vii çekt dı TEYbıl end dı BEKpek; veer els MASınt dı KONtrekt bii",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: Mantıksal imkânsızlık sorularında yasak bildiren 'mustn't' değil 'can't' kullanılır."
      },
      {
        "en": "We checked the table and the backpack; where else the contract can't be?",
        "pron": "vii çekt dı TEYbıl end dı BEKpek; veer els dı KONtrekt kent bii",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'can't' yardımcı fiili 'the contract' öznesinden önce gelmelidir."
      },
      {
        "en": "We checked the table and the backpack; where else can't be the contract?",
        "pron": "vii çekt dı TEYbıl end dı BEKpek; veer els kent bii dı KONtrekt",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: İngilizce soru sırasına göre özne ('the contract') 'can't' ile 'be' arasında yer almalıdır."
      },
      {
        "en": "We checked the table and the backpack; where else can't the contract be?",
        "pron": "vii çekt dı TEYbıl end dı BEKpek; veer els kent dı KONtrekt bii",
        "tag": "Impossibility (Wh- Soru)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "We checked the table and the backpack; where else can't the contract is?",
        "pron": "vii çekt dı TEYbıl end dı BEKpek; veer els kent dı KONtrekt iz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' sonrasında 'is' çekimi değil yalın 'be' kullanılmalıdır."
      }
    ],
    "expTR": "Olası yerler kontrol edildikten sonra bir belgenin nerede olamayacağını sorarken 'Where else + can't + Özne + be?' sırası kullanılır.",
    "expEN": "After checking places, ask where a document cannot be using 'Where else + can't + Subject + be?'.",
    "expUA": "Перевіривши можливі місця, запитуйте про неможливе місцезнаходження документа за схемою 'Where else + can't + Підмет + be?'."
  },
  {
    "level": "B1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - İş Planı ve Erteleme İhtimali (might + V1)",
    "tr": "Yöneticim bugün proje programını açıkladı; bu hafta sonu toplantıyı erteleyebilir.",
    "ua": "Мій ме́неджер поясни́в гра́фік проє́кту сього́дні; вона́ мо́же відкла́сти зу́стріч на вихідни́х.",
    "uaPron": "miy MEnejer poYASnıv HRAFik proYEKtu syoHODni; voNA MOje vidKLAstı ZUSTriç na vıhidNIH",
    "correctIndex": 0,
    "options": [
      {
        "en": "My manager explained the project schedule today; she might delay the meeting this weekend.",
        "pron": "may MEnıcır iksPLEYND dı PROcekt SKEcuul tıDEY; şii mayt diLEY dı Mİİting dis VİİKend",
        "tag": "Uncertainty (might + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "My manager explained the project schedule today; she might delays the meeting this weekend.",
        "pron": "may MEnıcır iksPLEYND dı PROcekt SKEcuul tıDEY; şii mayt diLEYZ dı Mİİting dis VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('delay') kalır."
      },
      {
        "en": "My manager explained the project schedule today; she might to delay the meeting this weekend.",
        "pron": "may MEnıcır iksPLEYND dı PROcekt SKEcuul tıDEY; şii mayt tu diLEY dı Mİİting dis VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "My manager explained the project schedule today; she might be delay the meeting this weekend.",
        "pron": "may MEnıcır iksPLEYND dı PROcekt SKEcuul tıDEY; şii mayt bii diLEY dı Mİİting dis VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('delay') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "My manager explained the project schedule today; she mustn't delay the meeting this weekend.",
        "pron": "may MEnıcır iksPLEYND dı PROcekt SKEcuul tıDEY; şii MASınt diLEY dı Mİİting dis VİİKend",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('ertelemesi yasak') bildirir; oysa burada %50 ihtimal ('might delay') anlatılmaktadır."
      }
    ],
    "expTR": "Proje programındaki değişikliklere dayanarak gerçekleşebilecek olası bir plan değişikliğini söylerken 'might + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express a possible schedule change suggested by the context.",
    "expUA": "Вживайте 'might + початкове дієслово (V1)' для вираження можливої зміни в розкладі."
  },
  {
    "level": "B1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Görsel Kanıt ve Farkındalık Çıkarımı (must + V1)",
    "tr": "İş arkadaşım ekranında hatayı görüyor; şimdi sorunu fark ediyor olmalı.",
    "ua": "Мій коле́га ба́чить поми́лку на своє́му екра́ні; він, напе́вно, усвідо́млює пробле́му за́раз.",
    "uaPron": "miy koLEha BAçıt poMILku na svoYEmu ekRAni; vin, naPEVno, usviDOMlyuye probLEmu ZAraz",
    "correctIndex": 4,
    "options": [
      {
        "en": "My colleague sees the mistake on his screen; he must be realize the problem now.",
        "pron": "may KOliig siiz dı misTEYK on hiz skriin; hii mast bii RİIlayz dı PROBlım nau",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('realize') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must realize')."
      },
      {
        "en": "My colleague sees the mistake on his screen; he must realizes the problem now.",
        "pron": "may KOliig siiz dı misTEYK on hiz skriin; hii mast RİIlayzız dı PROBlım nau",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('realize') kalır."
      },
      {
        "en": "My colleague sees the mistake on his screen; he must to realize the problem now.",
        "pron": "may KOliig siiz dı misTEYK on hiz skriin; hii mast tu RİIlayz dı PROBlım nau",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My colleague sees the mistake on his screen; he can't realize the problem now.",
        "pron": "may KOliig siiz dı misTEYK on hiz skriin; hii kent RİIlayz dı PROBlım nau",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Ekranda hatayı görmesi sorunu fark ettiğine dair güçlü kanıttır; 'can't realize' bağlama terstir."
      },
      {
        "en": "My colleague sees the mistake on his screen; he must realize the problem now.",
        "pron": "may KOliig siiz dı misTEYK on hiz skriin; hii mast RİIlayz dı PROBlım nau",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      }
    ],
    "expTR": "Ekrandaki hatayı görmek gibi somut bir kanıta dayanarak bilişsel fiillerle ('realize') güçlü çıkarım yaparken 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' with cognitive verbs like 'realize' when strong visual evidence supports your deduction.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' з дієсловами мислення, як-от 'realize', коли очевидний доказ підтверджує висновок."
  },
  {
    "level": "B1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Cihaz Arızası Çelişkisi ve mustn't Tuzağı (can't + V1)",
    "tr": "Takım arkadaşım dün dizüstü bilgisayarını düşürdü ve kırdı; bugün onunla raporu paylaşıyor olamaz.",
    "ua": "Мій това́риш по кома́нді впусти́в і злама́в свій ноутбу́к учо́ра; він не мо́же поділи́тися зві́том на ньо́му сього́дні.",
    "uaPron": "miy toVAriş po koMANdi vpusTIV i zlaMAv sviy noutBUK uÇOra; vin ne MOje podiLItısya ZVİtom na NYOmu syoHODni",
    "correctIndex": 2,
    "options": [
      {
        "en": "My teammate dropped and broke his laptop yesterday; he mustn't share the report on it today.",
        "pron": "may TİİMmeyt dropt end brouk hiz LEPtop YEStırdey; hii MASınt şeer dı riPOORT on it tıDEY",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('paylaşması yasak') bildirir; kırık cihaz nedeniyle mantıksal imkânsızlık çıkarımı için 'can't share' kullanılır."
      },
      {
        "en": "My teammate dropped and broke his laptop yesterday; he can't shares the report on it today.",
        "pron": "may TİİMmeyt dropt end brouk hiz LEPtop YEStırdey; hii kent şeerz dı riPOORT on it tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('share') kalır."
      },
      {
        "en": "My teammate dropped and broke his laptop yesterday; he can't share the report on it today.",
        "pron": "may TİİMmeyt dropt end brouk hiz LEPtop YEStırdey; hii kent şeer dı riPOORT on it tıDEY",
        "tag": "Impossibility (can't + V1)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "My teammate dropped and broke his laptop yesterday; he can't be share the report on it today.",
        "pron": "may TİİMmeyt dropt end brouk hiz LEPtop YEStırdey; hii kent bii şeer dı riPOORT on it tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('share') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "My teammate dropped and broke his laptop yesterday; he can't to share the report on it today.",
        "pron": "may TİİMmeyt dropt end brouk hiz LEPtop YEStırdey; hii kent tu şeer dı riPOORT on it tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra ana fiilin önüne 'to' edatı getirilmez."
      }
    ],
    "expTR": "Dizüstü bilgisayarın kırılmış olması gibi açık bir engel varken onunla dosya paylaşmanın imkânsız olduğunu söylemek için 'can't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'can't + base verb (V1)' (never 'mustn't') when a broken device makes an action logically impossible.",
    "expUA": "Вживайте 'can't + початкове дієслово (V1)' (ніколи не 'mustn't'), коли зламаний пристрій робить дію логічно неможливою."
  },
  {
    "level": "B1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - İş Ortamı İpucu ve Plan Çıkarımı (must + V1)",
    "tr": "Patronum ortağım ile sözleşmeyi tartışıyor; yeni bir proje planlıyor olmalılar.",
    "ua": "Мій бос обгово́рює контра́кт із мої́м партне́ром; вони́, напе́вно, пла́нують нови́й проє́кт.",
    "uaPron": "miy bos obhoVOryuye konTRAKT iz moYİM partNErom; voNI, naPEVno, PLAnuyut noVIY proYEKT",
    "correctIndex": 3,
    "options": [
      {
        "en": "My boss is discussing the contract with my partner; they must be plan a new project.",
        "pron": "may bos iz disKAsing dı KONtrekt vid may PARTnır; dey mast bii plen ı nyuu PROcekt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('plan') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must plan')."
      },
      {
        "en": "My boss is discussing the contract with my partner; they must plans a new project.",
        "pron": "may bos iz disKAsing dı KONtrekt vid may PARTnır; dey mast plenz ı nyuu PROcekt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('plan') kalır."
      },
      {
        "en": "My boss is discussing the contract with my partner; they must to plan a new project.",
        "pron": "may bos iz disKAsing dı KONtrekt vid may PARTnır; dey mast tu plen ı nyuu PROcekt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My boss is discussing the contract with my partner; they must plan a new project.",
        "pron": "may bos iz disKAsing dı KONtrekt vid may PARTnır; dey mast plen ı nyuu PROcekt",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "My boss is discussing the contract with my partner; they can't plan a new project.",
        "pron": "may bos iz disKAsing dı KONtrekt vid may PARTnır; dey kent plen ı nyuu PROcekt",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Sözleşmeyi tartışmaları yeni bir proje planladıklarına dair güçlü kanıttır; 'can't plan' bağlama terstir."
      }
    ],
    "expTR": "Sözleşme görüşmesi gibi somut bir iş ipucundan yola çıkarak güçlü çıkarım yaparken 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' to deduce an action from clear workplace clues like discussing a contract.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' для висновку про дію на основі робочих підказок, як-от обговорення контракту."
  },
  {
    "level": "B1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Mekan Çelişkisi ve mustn't Tuzağı (can't be)",
    "tr": "İş arkadaşım üniversite kütüphanesinde; şehir merkezinde trafikte olamaz.",
    "ua": "Моя́ коле́га в університе́тській бібліоте́ці; вона́ не мо́же бу́ти в за́торі в це́нтрі мі́ста.",
    "uaPron": "moYA koLEha v universıTETskiy biblioTEtsi; voNA ne MOje BUtı v ZAtori v TSENTri MİSta",
    "correctIndex": 0,
    "options": [
      {
        "en": "My coworker is at the university library; she can't be in traffic downtown.",
        "pron": "may KOUvörkır iz et dı yuuniVÖRsıti LAYbreri; şii kent bii in TREfik DAUNtaun",
        "tag": "Impossibility (can't be)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "My coworker is at the university library; she mustn't be in traffic downtown.",
        "pron": "may KOUvörkır iz et dı yuuniVÖRsıti LAYbreri; şii MASınt bii in TREfik DAUNtaun",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('trafikte olması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't be' kullanılır."
      },
      {
        "en": "My coworker is at the university library; she can't in traffic downtown.",
        "pron": "may KOUvörkır iz et dı yuuniVÖRsıti LAYbreri; şii kent in TREfik DAUNtaun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Yer/durum bildirirken ('in traffic') 'can't' kipinden sonra 'be' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "My coworker is at the university library; she can't is in traffic downtown.",
        "pron": "may KOUvörkır iz et dı yuuniVÖRsıti LAYbreri; şii kent iz in TREfik DAUNtaun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra 'is' çekimi değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "My coworker is at the university library; she can't to be in traffic downtown.",
        "pron": "may KOUvörkır iz et dı yuuniVÖRsıti LAYbreri; şii kent tu bii in TREfik DAUNtaun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra 'to' edatı kullanılmaz."
      }
    ],
    "expTR": "Bir kişinin kütüphanede bulunması gibi açık bir kanıt varken aynı anda trafikte olamayacağını belirtmek için 'can't be' kullanılır.",
    "expEN": "Use 'can't be' (never 'mustn't be') when an obvious clue shows someone cannot be in another situation or place.",
    "expUA": "Вживайте 'can't be' (ніколи не 'mustn't be'), коли очевидний факт вказує, що людина не може бути в іншому місці."
  },
  {
    "level": "B1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Topluluk Etkinliği ve İhtimal (could + V1)",
    "tr": "Mahallemizdeki gençlerin harika bir enerjisi var; stadyumda bir oyun düzenleyebilirler.",
    "ua": "У мо́лоді в на́шому райо́ні чу́дова ене́ргія; вони́ мо́жуть організува́ти гру на стадіо́ні.",
    "uaPron": "u MOlodi v NAşomu raYOni çuDOva eNERhiya; voNI MOjut orhanizuVAtı hru na stadiOni",
    "correctIndex": 2,
    "options": [
      {
        "en": "Young people in our neighborhood have great energy; they could organizes a game at the stadium.",
        "pron": "yang Pİİpıl in aur NEYbırhud hev greyt ENırci; dey kud OORgınayzız ı geym et dı STEYdiım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('organize') kalır."
      },
      {
        "en": "Young people in our neighborhood have great energy; they could to organize a game at the stadium.",
        "pron": "yang Pİİpıl in aur NEYbırhud hev greyt ENırci; dey kud tu OORgınayz ı geym et dı STEYdiım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Young people in our neighborhood have great energy; they could organize a game at the stadium.",
        "pron": "yang Pİİpıl in aur NEYbırhud hev greyt ENırci; dey kud OORgınayz ı geym et dı STEYdiım",
        "tag": "Uncertainty (could + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "Young people in our neighborhood have great energy; they could be organize a game at the stadium.",
        "pron": "yang Pİİpıl in aur NEYbırhud hev greyt ENırci; dey kud bii OORgınayz ı geym et dı STEYdiım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('organize') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "Young people in our neighborhood have great energy; they mustn't organize a game at the stadium.",
        "pron": "yang Pİİpıl in aur NEYbırhud hev greyt ENırci; dey MASınt OORgınayz ı geym et dı STEYdiım",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('düzenlemeleri yasak') bildirir; oysa burada %50 ihtimal ('could organize') anlatılmaktadır."
      }
    ],
    "expTR": "Enerji ve isteklilik gibi ipuçlarından yola çıkarak olası bir etkinliği ifade ederken 'could + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'could + base verb (V1)' to express a possible activity suggested by a positive clue.",
    "expUA": "Вживайте 'could + початкове дієслово (V1)' для вираження можливої дії на основі позитивної ознаки."
  },
  {
    "level": "B1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Wh- Özne İhtimal Sorusu (Who might...)",
    "tr": "Bugün şemsiyemi ve sırt çantamı kim ödünç alabilir?",
    "ua": "Хто мо́же пози́чити мою́ парасо́льку та рюкза́к сього́дні?",
    "uaPron": "hto MOje poZIçıtı moYU paraSOLku ta ryukZAK syoHODni",
    "correctIndex": 4,
    "options": [
      {
        "en": "Who might borrows my umbrella and backpack today?",
        "pron": "huu mayt BOrouz may amBREla end BEKpek tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('borrow') kalır."
      },
      {
        "en": "Who might to borrow my umbrella and backpack today?",
        "pron": "huu mayt tu BOrou may amBREla end BEKpek tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Who does might borrow my umbrella and backpack today?",
        "pron": "huu daz mayt BOrou may amBREla end BEKpek tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'might' kendi başına soru kurar; önüne 'does' yardımcı fiili getirilmez."
      },
      {
        "en": "Who might be borrow my umbrella and backpack today?",
        "pron": "huu mayt bii BOrou may amBREla end BEKpek tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('borrow') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "Who might borrow my umbrella and backpack today?",
        "pron": "huu mayt BOrou may amBREla end BEKpek tıDEY",
        "tag": "Uncertainty (Wh- Soru)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      }
    ],
    "expTR": "Özneyi soran ihtimal sorularında 'Who + might / could + yalın fiil (V1)?' dizilimi kullanılır.",
    "expEN": "In subject questions asking about possibility, follow 'Who + might / could + base verb (V1)?'.",
    "expUA": "У питаннях до підмета про ймовірність використовується схема 'Who + might / could + початкове дієслово (V1)?'."
  },
  {
    "level": "B1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Aidiyet İpucu ve Durum Fiili (must + V1)",
    "tr": "Yolcu bir fiş ve bir bilet tutuyor; bu çanta ona ait olmalı.",
    "ua": "Пасажи́р трима́є чек і квито́к; ця су́мка, напе́вно, нале́жить йому́.",
    "uaPron": "pasaJIR trıMAye çek i kvıTOK; tsya SUMka, naPEVno, naLEjıt yoMU",
    "correctIndex": 1,
    "options": [
      {
        "en": "The passenger is holding a receipt and a ticket; this bag must be belong to him.",
        "pron": "dı PEsıncır iz HOULding ı riSİİT end ı Tİkıt; dis beg mast bii biLONG tu him",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('belong') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must belong')."
      },
      {
        "en": "The passenger is holding a receipt and a ticket; this bag must belong to him.",
        "pron": "dı PEsıncır iz HOULding ı riSİİT end ı Tİkıt; dis beg mast biLONG tu him",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "The passenger is holding a receipt and a ticket; this bag must belongs to him.",
        "pron": "dı PEsıncır iz HOULding ı riSİİT end ı Tİkıt; dis beg mast biLONGZ tu him",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('belong') kalır."
      },
      {
        "en": "The passenger is holding a receipt and a ticket; this bag must to belong to him.",
        "pron": "dı PEsıncır iz HOULding ı riSİİT end ı Tİkıt; dis beg mast tu biLONG tu him",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "The passenger is holding a receipt and a ticket; this bag can't belong to him.",
        "pron": "dı PEsıncır iz HOULding ı riSİİT end ı Tİkıt; dis beg kent biLONG tu him",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Fiş ve bilet tutması çantanın ona ait olduğuna dair güçlü kanıttır; 'can't belong' bağlama terstir."
      }
    ],
    "expTR": "Fiş ve bilet gibi somut kanıtlardan yola çıkarak durum fiilleriyle ('belong') güçlü çıkarım yaparken 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' with stative verbs like 'belong' when clear evidence supports ownership.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' з дієсловами на кшталт 'belong', коли очевидні докази підтверджують належність."
  },
  {
    "level": "B1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Gürültü Çelişkisi ve mustn't Tuzağı (can't + V1)",
    "tr": "Sokakta bir kalabalık ve gürültü fark ediyoruz; akrabam odasında uyuyor olamaz.",
    "ua": "Ми поміча́ємо на́товп і шум на ву́лиці; моя́ ро́дичка не мо́же спа́ти у свої́й кімна́ті.",
    "uaPron": "mı pomiÇAyemo NAtovp i şum na VUlıtsi; moYA ROdıçka ne MOje SPAtı u svoYİY kimNAti",
    "correctIndex": 0,
    "options": [
      {
        "en": "We notice a crowd and noise in the street; my relative can't sleep in her room.",
        "pron": "vii NOUtis ı kraud end noyz in dı striit; may RElıtiv kent sliip in hör ruum",
        "tag": "Impossibility (can't + V1)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "We notice a crowd and noise in the street; my relative mustn't sleep in her room.",
        "pron": "vii NOUtis ı kraud end noyz in dı striit; may RElıtiv MASınt sliip in hör ruum",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('odasında uyuması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't sleep' kullanılır."
      },
      {
        "en": "We notice a crowd and noise in the street; my relative can't sleeps in her room.",
        "pron": "vii NOUtis ı kraud end noyz in dı striit; may RElıtiv kent sliips in hör ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('sleep') kalır."
      },
      {
        "en": "We notice a crowd and noise in the street; my relative can't be sleep in her room.",
        "pron": "vii NOUtis ı kraud end noyz in dı striit; may RElıtiv kent bii sliip in hör ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('sleep') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "We notice a crowd and noise in the street; my relative can't to sleep in her room.",
        "pron": "vii NOUtis ı kraud end noyz in dı striit; may RElıtiv kent tu sliip in hör ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra ana fiilin önüne 'to' edatı getirilmez."
      }
    ],
    "expTR": "Sokaktaki yoğun kalabalık ve gürültü gibi açık ipuçları varken birinin uyumasının imkânsız olduğunu belirtmek için 'can't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'can't + base verb (V1)' (never 'mustn't') when obvious clues like crowd noise make sleeping impossible.",
    "expUA": "Вживайте 'can't + початкове дієслово (V1)' (ніколи не 'mustn't'), коли очевидні ознаки, як-от шум натовпу, роблять сон неможливим."
  },
  {
    "level": "B1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Antrenman İpucu ve Umut Çıkarımı (must + V1)",
    "tr": "Takım arkadaşım her gün koşu pistinde antrenman yapıyor; kazanmayı umuyor olmalı.",
    "ua": "Моя́ това́ришка по кома́нді трену́ється на бігові́й дорі́жці щодня́; вона́, напе́вно, сподіва́ється перемогти́.",
    "uaPron": "moYA toVArişka po koMANdi treNUyetsya na bihoVİY doRİJtsi şçoDNYA; voNA, naPEVno, spodiVAyetsya peremohTI",
    "correctIndex": 4,
    "options": [
      {
        "en": "My teammate trains at the running track every day; she must be hope to win.",
        "pron": "may TİİMmeyt treynz et dı RAning trek EVri dey; şii mast bii houp tu vin",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('hope') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must hope')."
      },
      {
        "en": "My teammate trains at the running track every day; she must hopes to win.",
        "pron": "may TİİMmeyt treynz et dı RAning trek EVri dey; şii mast houps tu vin",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('hope') kalır."
      },
      {
        "en": "My teammate trains at the running track every day; she must to hope to win.",
        "pron": "may TİİMmeyt treynz et dı RAning trek EVri dey; şii mast tu houp tu vin",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My teammate trains at the running track every day; she can't hope to win.",
        "pron": "may TİİMmeyt treynz et dı RAning trek EVri dey; şii kent houp tu vin",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Her gün düzenli antrenman yapması kazanmayı umduğuna dair güçlü kanıttır; 'can't hope' bağlama terstir."
      },
      {
        "en": "My teammate trains at the running track every day; she must hope to win.",
        "pron": "may TİİMmeyt treynz et dı RAning trek EVri dey; şii mast houp tu vin",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      }
    ],
    "expTR": "Düzenli antrenman gibi somut bir çabadan yola çıkarak güçlü çıkarım yaparken 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' to deduce someone's goal or hope from clear daily effort.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' для висновку про надію людини на основі щоденних тренувань."
  },
  {
    "level": "B1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Fatura İncelemesi ve Şikayet İhtimali (might + V1)",
    "tr": "Müşteri fişe ve faturaya bakıyor; müdüre şikayet edebilir.",
    "ua": "Кліє́нт ди́виться на чек і раху́нок; він мо́же поска́ржитися ме́неджеру.",
    "uaPron": "kliYENT DIvıtsya na çek i raHUnok; vin MOje poSKARjıtısya MEnejeru",
    "correctIndex": 1,
    "options": [
      {
        "en": "The customer is looking at the receipt and the bill; he might complains to the manager.",
        "pron": "dı KAStımır iz LUKing et dı riSİİT end dı bil; hii mayt kımPLEYNZ tu dı MEnıcır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('complain') kalır."
      },
      {
        "en": "The customer is looking at the receipt and the bill; he might complain to the manager.",
        "pron": "dı KAStımır iz LUKing et dı riSİİT end dı bil; hii mayt kımPLEYN tu dı MEnıcır",
        "tag": "Uncertainty (might + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "The customer is looking at the receipt and the bill; he might to complain to the manager.",
        "pron": "dı KAStımır iz LUKing et dı riSİİT end dı bil; hii mayt tu kımPLEYN tu dı MEnıcır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "The customer is looking at the receipt and the bill; he might be complain to the manager.",
        "pron": "dı KAStımır iz LUKing et dı riSİİT end dı bil; hii mayt bii kımPLEYN tu dı MEnıcır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('complain') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "The customer is looking at the receipt and the bill; he mustn't complain to the manager.",
        "pron": "dı KAStımır iz LUKing et dı riSİİT end dı bil; hii MASınt kımPLEYN tu dı MEnıcır",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('şikayet etmesi yasak') bildirir; oysa burada %50 ihtimal ('might complain') anlatılmaktadır."
      }
    ],
    "expTR": "Fatura kontrolü gibi bir ipucuna dayanarak gerçekleşebilecek olası bir tepkiyi ifade ederken 'might + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express a possible reaction suggested by checking a bill.",
    "expUA": "Вживайте 'might + початкове дієслово (V1)' для вираження можливої реакції під час перевірки рахунку."
  },
  {
    "level": "B1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Wh- Geçiş Noktası İhtimal Sorusu (Where could...)",
    "tr": "Yerel sakinler köprünün yakınındaki otoyoldan nereden karşıya geçebilirler?",
    "ua": "Де місце́ві жи́телі мо́жуть перетну́ти шосе́ бі́ля мо́сту?",
    "uaPron": "de misTSEvi JIteli MOjut peretNUtı şoSE Bİlya MOStu",
    "correctIndex": 3,
    "options": [
      {
        "en": "Where local residents could cross the highway near the bridge?",
        "pron": "veer LOUkıl REzıdınts kud kroos dı HAYvey niır dı bric",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'could' yardımcı fiili 'local residents' öznesinden önce gelmelidir."
      },
      {
        "en": "Where could local residents crosses the highway near the bridge?",
        "pron": "veer kud LOUkıl REzıdınts KROsız dı HAYvey niır dı bric",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' sonrasında ana fiil '-es' takısı almaz, yalın ('cross') kalır."
      },
      {
        "en": "Where could local residents to cross the highway near the bridge?",
        "pron": "veer kud LOUkıl REzıdınts tu kroos dı HAYvey niır dı bric",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Where could local residents cross the highway near the bridge?",
        "pron": "veer kud LOUkıl REzıdınts kroos dı HAYvey niır dı bric",
        "tag": "Uncertainty (Wh- Soru)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "Where do local residents could cross the highway near the bridge?",
        "pron": "veer duu LOUkıl REzıdınts kud kroos dı HAYvey niır dı bric",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'could' kendi başına soru kurar; önüne 'do' yardımcı fiili getirilmez."
      }
    ],
    "expTR": "Olası bir geçiş yerini soran Wh- sorularında 'Where + could / might + Özne + yalın fiil (V1)?' dizilimi kullanılır.",
    "expEN": "In Wh- questions asking about possible locations, follow 'Where + could / might + Subject + base verb (V1)?'.",
    "expUA": "У спеціальних питаннях про можливе місце переходу використовується порядок 'Where + could / might + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "B1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Arama İpucu ve Eylem Çıkarımı (must + V1)",
    "tr": "İtfaiyeci bir el feneri tutuyor ve fabrikayı arıyor; birini arıyor (bakınıyor) olmalı.",
    "ua": "Поже́жник трима́є ліхта́рик і обшу́кує заво́д; він, напе́вно, шука́є кого́сь.",
    "uaPron": "poJEJnık trıMAye lihTArık i obŞUkuye zaVOD; vin, naPEVno, şuKAye koHOS",
    "correctIndex": 2,
    "options": [
      {
        "en": "The firefighter is holding a flashlight and searching the factory; he must be look for someone.",
        "pron": "dı FAYırfaytır iz HOULding ı FLEŞlayt end SÖRçing dı FEKtıri; hii mast bii luk for SAMvan",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('look for') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must look for')."
      },
      {
        "en": "The firefighter is holding a flashlight and searching the factory; he must looks for someone.",
        "pron": "dı FAYırfaytır iz HOULding ı FLEŞlayt end SÖRçing dı FEKtıri; hii mast luks for SAMvan",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('look') kalır."
      },
      {
        "en": "The firefighter is holding a flashlight and searching the factory; he must look for someone.",
        "pron": "dı FAYırfaytır iz HOULding ı FLEŞlayt end SÖRçing dı FEKtıri; hii mast luk for SAMvan",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "The firefighter is holding a flashlight and searching the factory; he must to look for someone.",
        "pron": "dı FAYırfaytır iz HOULding ı FLEŞlayt end SÖRçing dı FEKtıri; hii mast tu luk for SAMvan",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "The firefighter is holding a flashlight and searching the factory; he can't look for someone.",
        "pron": "dı FAYırfaytır iz HOULding ı FLEŞlayt end SÖRçing dı FEKtıri; hii kent luk for SAMvan",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: El feneriyle fabrikayı araması birini aradığına dair güçlü kanıttır; 'can't look for' bağlama terstir."
      }
    ],
    "expTR": "El feneriyle arama yapmak gibi somut bir ipucundan yola çıkarak güçlü çıkarım yaparken 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' to deduce an action from clear clues like searching with a flashlight.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' для висновку про дію на основі підказок, як-от пошук із ліхтариком."
  },
  {
    "level": "B1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - İş Ortamı İpucu ve Güven Çıkarımı (must + V1)",
    "tr": "Yöneticim raporumu okuyor ve fikrimi destekliyor; deneyime güveniyor (deneyimime güveniyor) olmalı.",
    "ua": "Мій ме́неджер чита́є мій звіт і підтри́мує мою́ іде́ю; вона́, напе́вно, довіря́є мо́єму до́свіду.",
    "uaPron": "miy MEnejer çıTAye miy zvit i pidTRImuye moYU iDEyu; voNA, naPEVno, doviRYAye MOyemu DOSvidu",
    "correctIndex": 4,
    "options": [
      {
        "en": "My manager is reading my report and supporting my idea; she must be trust my experience.",
        "pron": "may MEnıcır iz Rİİding may riPOORT end sıPOORting may ayDİa; şii mast bii trast may iksPİİriıns",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('trust') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must trust')."
      },
      {
        "en": "My manager is reading my report and supporting my idea; she must trusts my experience.",
        "pron": "may MEnıcır iz Rİİding may riPOORT end sıPOORting may ayDİa; şii mast trasts may iksPİİriıns",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('trust') kalır."
      },
      {
        "en": "My manager is reading my report and supporting my idea; she must to trust my experience.",
        "pron": "may MEnıcır iz Rİİding may riPOORT end sıPOORting may ayDİa; şii mast tu trast may iksPİİriıns",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My manager is reading my report and supporting my idea; she can't trust my experience.",
        "pron": "may MEnıcır iz Rİİding may riPOORT end sıPOORting may ayDİa; şii kent trast may iksPİİriıns",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Raporu okuyup fikri desteklemesi deneyime güvendiğine dair güçlü kanıttır; 'can't trust' bağlama terstir."
      },
      {
        "en": "My manager is reading my report and supporting my idea; she must trust my experience.",
        "pron": "may MEnıcır iz Rİİding may riPOORT end sıPOORting may ayDİa; şii mast trast may iksPİİriıns",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      }
    ],
    "expTR": "Raporu incelemek ve fikri desteklemek gibi somut ipuçlarından yola çıkarak durum fiilleriyle ('trust') güçlü çıkarım yaparken 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' with stative verbs like 'trust' when clear workplace clues support your deduction.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' з дієсловами стану, як-от 'trust', коли робочі підказки підтверджують висновок."
  },
  {
    "level": "B1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Mekan Çelişkisi ve mustn't Tuzağı (can't be)",
    "tr": "Tamirci mağazada bir bisikleti tamir ediyor; bugün stadyumda olamaz.",
    "ua": "Меха́нік ремонту́є велосипе́д у магази́ні; він не мо́же бу́ти на стадіо́ні сього́дні.",
    "uaPron": "meHAnik remonTUye velosıPED u mahaZIni; vin ne MOje BUtı na stadiOni syoHODni",
    "correctIndex": 1,
    "options": [
      {
        "en": "The mechanic is repairing a bicycle at the store; he mustn't be at the stadium today.",
        "pron": "dı mıKEnik iz riPEring ı BAYsıkıl et dı stoor; hii MASınt bii et dı STEYdiım tıDEY",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('stadyumda olması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't be' kullanılır."
      },
      {
        "en": "The mechanic is repairing a bicycle at the store; he can't be at the stadium today.",
        "pron": "dı mıKEnik iz riPEring ı BAYsıkıl et dı stoor; hii kent bii et dı STEYdiım tıDEY",
        "tag": "Impossibility (can't be)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "The mechanic is repairing a bicycle at the store; he can't at the stadium today.",
        "pron": "dı mıKEnik iz riPEring ı BAYsıkıl et dı stoor; hii kent et dı STEYdiım tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Yer bildirirken ('at the stadium') 'can't' kipinden sonra 'be' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "The mechanic is repairing a bicycle at the store; he can't is at the stadium today.",
        "pron": "dı mıKEnik iz riPEring ı BAYsıkıl et dı stoor; hii kent iz et dı STEYdiım tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra 'is' çekimi değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "The mechanic is repairing a bicycle at the store; he can't to be at the stadium today.",
        "pron": "dı mıKEnik iz riPEring ı BAYsıkıl et dı stoor; hii kent tu bii et dı STEYdiım tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra 'to' edatı kullanılmaz."
      }
    ],
    "expTR": "Tamircinin mağazada çalışıyor olması gibi açık bir kanıt varken aynı anda stadyumda olamayacağını belirtmek için 'can't be + yer' kullanılır.",
    "expEN": "Use 'can't be + place' (never 'mustn't be') when an obvious clue shows someone cannot be at another location.",
    "expUA": "Вживайте 'can't be + місце' (ніколи не 'mustn't be'), коли очевидний факт вказує, що людина не може бути в іншому місці."
  },
  {
    "level": "B1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Tercih İpucu ve Çalışma İhtimali (may + V1)",
    "tr": "Mahallemizdeki gençler gürültüden nefret ediyor; bugün kütüphanede ders çalışabilirler.",
    "ua": "Мо́лодь у на́шому райо́ні нена́видить шум; вони́ мо́жуть вчи́тися в бібліоте́ці сього́дні.",
    "uaPron": "MOlod u NAşomu raYOni neNAvıdıt şum; voNI MOjut VÇItısya v biblioTEtsi syoHODni",
    "correctIndex": 3,
    "options": [
      {
        "en": "Young people in our neighborhood hate noise; they may studies at the library today.",
        "pron": "yang Pİİpıl in aur NEYbırhud heyt noyz; dey mey STAdiz et dı LAYbreri tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'may' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('study') kalır."
      },
      {
        "en": "Young people in our neighborhood hate noise; they may to study at the library today.",
        "pron": "yang Pİİpıl in aur NEYbırhud heyt noyz; dey mey tu STAdi et dı LAYbreri tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'may' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Young people in our neighborhood hate noise; they may be study at the library today.",
        "pron": "yang Pİİpıl in aur NEYbırhud heyt noyz; dey mey bii STAdi et dı LAYbreri tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('study') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "Young people in our neighborhood hate noise; they may study at the library today.",
        "pron": "yang Pİİpıl in aur NEYbırhud heyt noyz; dey mey STAdi et dı LAYbreri tıDEY",
        "tag": "Uncertainty (may + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "Young people in our neighborhood hate noise; they mustn't study at the library today.",
        "pron": "yang Pİİpıl in aur NEYbırhud heyt noyz; dey MASınt STAdi et dı LAYbreri tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('ders çalışmaları yasak') bildirir; oysa burada %50 ihtimal ('may study') anlatılmaktadır."
      }
    ],
    "expTR": "Gürültüden hoşlanmama gibi bir ipucundan yola çıkarak olası bir tercihi ifade ederken 'may + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'may + base verb (V1)' to express a possible choice suggested by someone's preferences.",
    "expUA": "Вживайте 'may + початкове дієслово (V1)' для вираження можливого вибору на основі вподобань."
  },
  {
    "level": "B1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Wh- Tavsiye İhtimali Sorusu (Who might...)",
    "tr": "İş arkadaşım bugün kimden tavsiye isteyebilir?",
    "ua": "У кого́ моя́ коле́га мо́же попроси́ти пора́ди сього́дні?",
    "uaPron": "u koHO moYA koLEha MOje poproSItı poRAdı syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "Who might my coworker ask for advice today?",
        "pron": "huu mayt may KOUvörkır esk for edVAYS tıDEY",
        "tag": "Uncertainty (Wh- Soru)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "Who my coworker might ask for advice today?",
        "pron": "huu may KOUvörkır mayt esk for edVAYS tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'might' yardımcı fiili 'my coworker' öznesinden önce gelmelidir."
      },
      {
        "en": "Who might my coworker asks for advice today?",
        "pron": "huu mayt may KOUvörkır esks for edVAYS tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' sonrasında ana fiil '-s' takısı almaz, yalın ('ask') kalır."
      },
      {
        "en": "Who might my coworker to ask for advice today?",
        "pron": "huu mayt may KOUvörkır tu esk for edVAYS tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Who does my coworker might ask for advice today?",
        "pron": "huu daz may KOUvörkır mayt esk for edVAYS tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'might' kendi başına soru kurar; önüne 'does' yardımcı fiili getirilmez."
      }
    ],
    "expTR": "Kime danışılabileceğine dair ihtimal soran Wh- sorularında 'Who + might / could + Özne + yalın fiil (V1)?' dizilimi kullanılır.",
    "expEN": "In Wh- questions asking who someone might ask for advice, follow 'Who + might / could + Subject + base verb (V1)?'.",
    "expUA": "У спеціальних питаннях про те, у кого можна попросити поради, використовується порядок 'Who + might / could + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "B1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Maddi Engel Çelişkisi ve mustn't Tuzağı (can't + V1)",
    "tr": "Yolcu tren istasyonunda cüzdanını ve kredi kartını kaybetti; bugün bilet için ödeme yapamaz (yapıyor olamaz).",
    "ua": "Пасажи́р загуби́в гамане́ць і креди́тну ка́ртку на залізни́чному вокза́лі; він не мо́же заплати́ти за квито́к сього́дні.",
    "uaPron": "pasaJIR zahuBIV hamaNETS i kreDITnu KARTku na zalızNIÇnomu vokZAli; vin ne MOje zaplaTItı za kvıTOK syoHODni",
    "correctIndex": 2,
    "options": [
      {
        "en": "The passenger lost his wallet and credit card at the train station; he mustn't pay for the ticket today.",
        "pron": "dı PEsıncır lost hiz VOlIt end KREdit kaard et dı treyn STEYşın; hii MASınt pey for dı Tİkıt tıDEY",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('ödeme yapması yasak') bildirir; cüzdan kaybı nedeniyle mantıksal imkânsızlık çıkarımı için 'can't pay' kullanılır."
      },
      {
        "en": "The passenger lost his wallet and credit card at the train station; he can't pays for the ticket today.",
        "pron": "dı PEsıncır lost hiz VOlIt end KREdit kaard et dı treyn STEYşın; hii kent peyz for dı Tİkıt tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('pay') kalır."
      },
      {
        "en": "The passenger lost his wallet and credit card at the train station; he can't pay for the ticket today.",
        "pron": "dı PEsıncır lost hiz VOlIt end KREdit kaard et dı treyn STEYşın; hii kent pey for dı Tİkıt tıDEY",
        "tag": "Impossibility (can't + V1)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "The passenger lost his wallet and credit card at the train station; he can't be pay for the ticket today.",
        "pron": "dı PEsıncır lost hiz VOlIt end KREdit kaard et dı treyn STEYşın; hii kent bii pey for dı Tİkıt tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('pay') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "The passenger lost his wallet and credit card at the train station; he can't to pay for the ticket today.",
        "pron": "dı PEsıncır lost hiz VOlIt end KREdit kaard et dı treyn STEYşın; hii kent tu pey for dı Tİkıt tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra ana fiilin önüne 'to' edatı getirilmez."
      }
    ],
    "expTR": "Cüzdan ve kredi kartının kaybolması gibi açık bir engel varken ödeme yapılmasının imkânsız olduğunu belirtmek için 'can't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'can't + base verb (V1)' (never 'mustn't') when losing a wallet and credit card makes payment impossible.",
    "expUA": "Вживайте 'can't + початкове дієслово (V1)' (ніколи не 'mustn't'), коли втрата гаманця та картки робить оплату неможливою."
  },
  {
    "level": "B1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Spor Salonu İpucu ve İnanç Çıkarımı (must + V1)",
    "tr": "Antrenörüm spor salonunda takım arkadaşımı destekliyor; hedefimize inanıyor olmalı.",
    "ua": "Мій тре́нер підтри́мує мого́ това́риша по кома́нді в спортза́лі; він, напе́вно, ві́рить у на́шу мету́.",
    "uaPron": "miy TREner pidTRImuye moHO toVArişa po koMANdi v sportZAli; vin, naPEVno, Vİrıt u NAşu meTU",
    "correctIndex": 2,
    "options": [
      {
        "en": "My coach is supporting my teammate at the gym; he must be believe in our goal.",
        "pron": "may kouç iz sıPOORting may TİİMmeyt et dı cim; hii mast bii biLİİV in aur goul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('believe') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must believe')."
      },
      {
        "en": "My coach is supporting my teammate at the gym; he must believes in our goal.",
        "pron": "may kouç iz sıPOORting may TİİMmeyt et dı cim; hii mast biLİİVZ in aur goul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('believe') kalır."
      },
      {
        "en": "My coach is supporting my teammate at the gym; he must believe in our goal.",
        "pron": "may kouç iz sıPOORting may TİİMmeyt et dı cim; hii mast biLİİV in aur goul",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "My coach is supporting my teammate at the gym; he must to believe in our goal.",
        "pron": "may kouç iz sıPOORting may TİİMmeyt et dı cim; hii mast tu biLİİV in aur goul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My coach is supporting my teammate at the gym; he can't believe in our goal.",
        "pron": "may kouç iz sıPOORting may TİİMmeyt et dı cim; hii kent biLİİV in aur goul",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Takım arkadaşını desteklemesi hedefe inandığına dair güçlü kanıttır; 'can't believe' bağlama terstir."
      }
    ],
    "expTR": "Destekleyici davranış gibi somut bir ipucundan yola çıkarak durum fiilleriyle ('believe') güçlü çıkarım yaparken 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' with stative verbs like 'believe' when clear supportive actions back your deduction.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' з дієсловами стану, як-от 'believe', коли дії підтверджують висновок."
  },
  {
    "level": "B1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Mekan Çelişkisi ve mustn't Tuzağı (can't be)",
    "tr": "Gönüllü mahallede bir evi boyuyor; bugün şirkette olamaz.",
    "ua": "Волонте́рка фа́рбує буди́нок у райо́ні; вона́ не мо́же бу́ти в компа́нії сього́дні.",
    "uaPron": "volonTERka FARbuye buDInok u raYOni; voNA ne MOje BUtı v komPAniyi syoHODni",
    "correctIndex": 4,
    "options": [
      {
        "en": "The volunteer is painting a house in the neighborhood; she mustn't be at the company today.",
        "pron": "dı volınTİİR iz PEYNting ı haus in dı NEYbırhud; şii MASınt bii et dı KAMpıni tıDEY",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('şirkette olması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't be' kullanılır."
      },
      {
        "en": "The volunteer is painting a house in the neighborhood; she can't at the company today.",
        "pron": "dı volınTİİR iz PEYNting ı haus in dı NEYbırhud; şii kent et dı KAMpıni tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Yer bildirirken ('at the company') 'can't' kipinden sonra 'be' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "The volunteer is painting a house in the neighborhood; she can't is at the company today.",
        "pron": "dı volınTİİR iz PEYNting ı haus in dı NEYbırhud; şii kent iz et dı KAMpıni tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra 'is' çekimi değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "The volunteer is painting a house in the neighborhood; she can't to be at the company today.",
        "pron": "dı volınTİİR iz PEYNting ı haus in dı NEYbırhud; şii kent tu bii et dı KAMpıni tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra 'to' edatı kullanılmaz."
      },
      {
        "en": "The volunteer is painting a house in the neighborhood; she can't be at the company today.",
        "pron": "dı volınTİİR iz PEYNting ı haus in dı NEYbırhud; şii kent bii et dı KAMpıni tıDEY",
        "tag": "Impossibility (can't be)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      }
    ],
    "expTR": "Gönüllünün mahallede boya yapıyor olması gibi açık bir kanıt varken aynı anda şirkette olamayacağını belirtmek için 'can't be + yer' kullanılır.",
    "expEN": "Use 'can't be + place' (never 'mustn't be') when an obvious clue shows someone cannot be at another location.",
    "expUA": "Вживайте 'can't be + місце' (ніколи не 'mustn't be'), коли очевидний факт вказує, що людина не може бути в іншому місці."
  },
  {
    "level": "B1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Tasarruf Hedefi ve Paylaşım İhtimali (might + V1)",
    "tr": "Ortağım para biriktirmek istiyor; şehir merkezinde bir bisikleti paylaşabiliriz.",
    "ua": "Мій партне́р хо́че заоща́дити гро́ші; ми мо́жемо діли́ти велосипе́д у це́нтрі мі́ста.",
    "uaPron": "miy partNER HOçe zaoŞÇAdıtı HROşi; mı MOjemo diLItı velosıPED u TSENTri MİSta",
    "correctIndex": 0,
    "options": [
      {
        "en": "My partner wants to save money; we might share a bicycle downtown.",
        "pron": "may PARTnır vonts tu seyv MAni; vii mayt şeer ı BAYsıkıl DAUNtaun",
        "tag": "Uncertainty (might + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "My partner wants to save money; we might shares a bicycle downtown.",
        "pron": "may PARTnır vonts tu seyv MAni; vii mayt şeerz ı BAYsıkıl DAUNtaun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('share') kalır."
      },
      {
        "en": "My partner wants to save money; we might to share a bicycle downtown.",
        "pron": "may PARTnır vonts tu seyv MAni; vii mayt tu şeer ı BAYsıkıl DAUNtaun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "My partner wants to save money; we might be share a bicycle downtown.",
        "pron": "may PARTnır vonts tu seyv MAni; vii mayt bii şeer ı BAYsıkıl DAUNtaun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('share') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "My partner wants to save money; we mustn't share a bicycle downtown.",
        "pron": "may PARTnır vonts tu seyv MAni; vii MASınt şeer ı BAYsıkıl DAUNtaun",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('paylaşmamız yasak') bildirir; oysa burada %50 ihtimal ('might share') anlatılmaktadır."
      }
    ],
    "expTR": "Para biriktirme isteğine dayanarak seçilebilecek olası bir çözümü ifade ederken 'might + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express a possible practical option suggested by a goal.",
    "expUA": "Вживайте 'might + початкове дієслово (V1)' для вираження можливого рішення на основі мети."
  },
  {
    "level": "B1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Wh- İletişim İhtimali Sorusu (Why might...)",
    "tr": "Müşteri bugün yöneticimden neden özür dileyebilir?",
    "ua": "Чому́ кліє́нт мо́же ви́бачитися пе́ред мої́м ме́неджером сього́дні?",
    "uaPron": "çoMU kliYENT MOje VIbaçıtısya PEred moYİM MEnejerom syoHODni",
    "correctIndex": 3,
    "options": [
      {
        "en": "Why the customer might apologize to my manager today?",
        "pron": "vay dı KAStımır mayt ıPAlıcayz tu may MEnıcır tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'might' yardımcı fiili 'the customer' öznesinden önce gelmelidir."
      },
      {
        "en": "Why might the customer apologizes to my manager today?",
        "pron": "vay mayt dı KAStımır ıPAlıcayzız tu may MEnıcır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' sonrasında ana fiil '-s' takısı almaz, yalın ('apologize') kalır."
      },
      {
        "en": "Why might the customer to apologize to my manager today?",
        "pron": "vay mayt dı KAStımır tu ıPAlıcayz tu may MEnıcır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Why might the customer apologize to my manager today?",
        "pron": "vay mayt dı KAStımır ıPAlıcayz tu may MEnıcır tıDEY",
        "tag": "Uncertainty (Wh- Soru)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "Why does the customer might apologize to my manager today?",
        "pron": "vay daz dı KAStımır mayt ıPAlıcayz tu may MEnıcır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'might' kendi başına soru kurar; önüne 'does' yardımcı fiili getirilmez."
      }
    ],
    "expTR": "Olası bir davranışın nedenini soran Wh- sorularında 'Why + might / could + Özne + yalın fiil (V1)?' sırası takip edilir.",
    "expEN": "In Wh- questions asking about possible reasons for an action, follow 'Why + might / could + Subject + base verb (V1)?'.",
    "expUA": "У спеціальних питаннях про можливу причину дії використовується порядок 'Why + might / could + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "B1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Bütçe İpucu ve mustn't Tuzağı (can't + V1)",
    "tr": "İş arkadaşımın bir fatura için paraya ihtiyacı var; bugün maaşını boşa harcayamaz (harcıyor olamaz).",
    "ua": "Моє́му коле́зі потрі́бні гро́ші на раху́нок; він не мо́же витрача́ти зарпла́ту даре́мно сього́дні.",
    "uaPron": "moYEmu koLEzi potRİBni HROşi na raHUnok; vin ne MOje vıtraÇAtı zarPLAtu daREMno syoHODni",
    "correctIndex": 1,
    "options": [
      {
        "en": "My colleague needs money for a bill; he mustn't waste his salary today.",
        "pron": "may KOliig niidz MAni for ı bil; hii MASınt veyst hiz SElıri tıDEY",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('harcaması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't waste' kullanılır."
      },
      {
        "en": "My colleague needs money for a bill; he can't waste his salary today.",
        "pron": "may KOliig niidz MAni for ı bil; hii kent veyst hiz SElıri tıDEY",
        "tag": "Impossibility (can't + V1)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "My colleague needs money for a bill; he can't wastes his salary today.",
        "pron": "may KOliig niidz MAni for ı bil; hii kent veysts hiz SElıri tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('waste') kalır."
      },
      {
        "en": "My colleague needs money for a bill; he can't be waste his salary today.",
        "pron": "may KOliig niidz MAni for ı bil; hii kent bii veyst hiz SElıri tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('waste') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "My colleague needs money for a bill; he can't to waste his salary today.",
        "pron": "may KOliig niidz MAni for ı bil; hii kent tu veyst hiz SElıri tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra ana fiilin önüne 'to' edatı getirilmez."
      }
    ],
    "expTR": "Fatura ödemesi gibi zorunlu bir ihtiyaç varken paranın boşa harcanmasının imkânsız olduğunu belirtmek için 'can't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'can't + base verb (V1)' (never 'mustn't') when an urgent need makes wasting money logically impossible.",
    "expUA": "Вживайте 'can't + початкове дієслово (V1)' (ніколи не 'mustn't'), коли нагальна потреба робить марнування грошей неможливим."
  },
  {
    "level": "B1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Düzenli Çaba İpucu ve Alışkanlık Çıkarımı (must + V1)",
    "tr": "Arkadaşım her gün spor salonunda egzersiz yapıyor; iyi bir alışkanlık geliştiriyor olmalı.",
    "ua": "Моя́ подру́га трену́ється в спортза́лі щодня́; вона́, напе́вно, розвива́є га́рну зви́чку.",
    "uaPron": "moYA PODruha treNUyetsya v sportZAli şçoDNYA; voNA, naPEVno, rozvıVAye HARnu ZVIçku",
    "correctIndex": 4,
    "options": [
      {
        "en": "My friend is exercising every day at the gym; she must be develop a good habit.",
        "pron": "may frend iz EKsırsayzing EVri dey et dı cim; şii mast bii diVElıp ı gud HEbit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('develop') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must develop')."
      },
      {
        "en": "My friend is exercising every day at the gym; she must develops a good habit.",
        "pron": "may frend iz EKsırsayzing EVri dey et dı cim; şii mast diVElıps ı gud HEbit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('develop') kalır."
      },
      {
        "en": "My friend is exercising every day at the gym; she must to develop a good habit.",
        "pron": "may frend iz EKsırsayzing EVri dey et dı cim; şii mast tu diVElıp ı gud HEbit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My friend is exercising every day at the gym; she can't develop a good habit.",
        "pron": "may frend iz EKsırsayzing EVri dey et dı cim; şii kent diVElıp ı gud HEbit",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Her gün düzenli egzersiz yapması iyi bir alışkanlık geliştirdiğine dair güçlü kanıttır; 'can't develop' bağlama terstir."
      },
      {
        "en": "My friend is exercising every day at the gym; she must develop a good habit.",
        "pron": "may frend iz EKsırsayzing EVri dey et dı cim; şii mast diVElıp ı gud HEbit",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      }
    ],
    "expTR": "Düzenli egzersiz gibi somut bir rutinden yola çıkarak güçlü çıkarım yaparken 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' to deduce a positive outcome from a clear daily routine.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' для впевненого висновку на основі щоденної звички."
  },
  {
    "level": "B1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Mekan Çelişkisi ve mustn't Tuzağı (can't be)",
    "tr": "Tamirci fabrikada bir arabayı tamir ediyor; bugün havaalanında olamaz.",
    "ua": "Меха́нік ремонту́є маши́ну на заво́ді; він не мо́же бу́ти в аеропорту́ сього́дні.",
    "uaPron": "meHAnik remonTUye maŞInu na zaVOdi; vin ne MOje BUtı v aeroPORtu syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "The mechanic is repairing a car at the factory; he can't be at the airport today.",
        "pron": "dı mıKEnik iz riPEring ı kaar et dı FEKtıri; hii kent bii et di EERport tıDEY",
        "tag": "Impossibility (can't be)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "The mechanic is repairing a car at the factory; he mustn't be at the airport today.",
        "pron": "dı mıKEnik iz riPEring ı kaar et dı FEKtıri; hii MASınt bii et di EERport tıDEY",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('havaalanında olması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't be' kullanılır."
      },
      {
        "en": "The mechanic is repairing a car at the factory; he can't at the airport today.",
        "pron": "dı mıKEnik iz riPEring ı kaar et dı FEKtıri; hii kent et di EERport tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Yer bildirirken ('at the airport') 'can't' kipinden sonra 'be' yardımcı fiili eksik bırakılamaz."
      },
      {
        "en": "The mechanic is repairing a car at the factory; he can't is at the airport today.",
        "pron": "dı mıKEnik iz riPEring ı kaar et dı FEKtıri; hii kent iz et di EERport tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra 'is' çekimi değil yalın 'be' kullanılmalıdır."
      },
      {
        "en": "The mechanic is repairing a car at the factory; he can't to be at the airport today.",
        "pron": "dı mıKEnik iz riPEring ı kaar et dı FEKtıri; hii kent tu bii et di EERport tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra 'to' edatı kullanılmaz."
      }
    ],
    "expTR": "Tamircinin fabrikada çalışıyor olması gibi açık bir kanıt varken aynı anda havaalanında olamayacağını belirtmek için 'can't be + yer' kullanılır.",
    "expEN": "Use 'can't be + place' (never 'mustn't be') when an obvious clue shows someone cannot be at another location.",
    "expUA": "Вживайте 'can't be + місце' (ніколи не 'mustn't be'), коли очевидний факт вказує, що людина не може бути в іншому місці."
  },
  {
    "level": "B1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Tercih İpucu ve Seçim İhtimali (might + V1)",
    "tr": "Akrabam gürültüden nefret ediyor; bu mahallede bir daire seçebilir.",
    "ua": "Моя́ ро́дичка нена́видить шум; вона́ мо́же вибра́ти кварти́ру в цьо́му райо́ні.",
    "uaPron": "moYA ROdıçka neNAvıdıt şum; voNA MOje VIbratı kvarTIru v TSYOmu raYOni",
    "correctIndex": 2,
    "options": [
      {
        "en": "My relative hates noise; she might chooses an apartment in this neighborhood.",
        "pron": "may RElıtiv heyts noyz; şii mayt ÇUUzız en ıPARTmınt in dis NEYbırhud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' kipinden sonra gelen ana fiil '-es' takısı almaz, yalın ('choose') kalır."
      },
      {
        "en": "My relative hates noise; she might to choose an apartment in this neighborhood.",
        "pron": "may RElıtiv heyts noyz; şii mayt tu çuuz en ıPARTmınt in dis NEYbırhud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "My relative hates noise; she might choose an apartment in this neighborhood.",
        "pron": "may RElıtiv heyts noyz; şii mayt çuuz en ıPARTmınt in dis NEYbırhud",
        "tag": "Uncertainty (might + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "My relative hates noise; she might be choose an apartment in this neighborhood.",
        "pron": "may RElıtiv heyts noyz; şii mayt bii çuuz en ıPARTmınt in dis NEYbırhud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('choose') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "My relative hates noise; she mustn't choose an apartment in this neighborhood.",
        "pron": "may RElıtiv heyts noyz; şii MASınt çuuz en ıPARTmınt in dis NEYbırhud",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('seçmesi yasak') bildirir; oysa burada %50 ihtimal ('might choose') anlatılmaktadır."
      }
    ],
    "expTR": "Kişisel tercihlere dayanarak olası bir seçimi ifade ederken 'might + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'might + base verb (V1)' to express a possible choice suggested by someone's preferences.",
    "expUA": "Вживайте 'might + початкове дієслово (V1)' для вираження можливого вибору на основі вподобань."
  },
  {
    "level": "B1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Wh- Destek İhtimali Sorusu (Why might...)",
    "tr": "Gönüllü bugün kütüphanede gençleri neden cesaretlendirebilir?",
    "ua": "Чому́ волонте́р мо́же підбадьо́рити мо́лодь у бібліоте́ці сього́дні?",
    "uaPron": "çoMU volonTER MOje pidbaDYOrıtı MOlod u biblioTEtsi syoHODni",
    "correctIndex": 1,
    "options": [
      {
        "en": "Why the volunteer might encourage young people at the library today?",
        "pron": "vay dı volınTİİR mayt inKÖric yang Pİİpıl et dı LAYbreri tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'might' yardımcı fiili 'the volunteer' öznesinden önce gelmelidir."
      },
      {
        "en": "Why might the volunteer encourage young people at the library today?",
        "pron": "vay mayt dı volınTİİR inKÖric yang Pİİpıl et dı LAYbreri tıDEY",
        "tag": "Uncertainty (Wh- Soru)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "Why might the volunteer encourages young people at the library today?",
        "pron": "vay mayt dı volınTİİR inKÖricız yang Pİİpıl et dı LAYbreri tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' sonrasında ana fiil '-s' takısı almaz, yalın ('encourage') kalır."
      },
      {
        "en": "Why might the volunteer to encourage young people at the library today?",
        "pron": "vay mayt dı volınTİİR tu inKÖric yang Pİİpıl et dı LAYbreri tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Why does the volunteer might encourage young people at the library today?",
        "pron": "vay daz dı volınTİİR mayt inKÖric yang Pİİpıl et dı LAYbreri tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'might' kendi başına soru kurar; önüne 'does' yardımcı fiili getirilmez."
      }
    ],
    "expTR": "Olası bir eylemin nedenini soran Wh- sorularında 'Why + might / could + Özne + yalın fiil (V1)?' sırası takip edilir.",
    "expEN": "In Wh- questions asking about possible reasons for an action, follow 'Why + might / could + Subject + base verb (V1)?'.",
    "expUA": "У спеціальних питаннях про можливу причину дії використовується порядок 'Why + might / could + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "B1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Ulaşım Aksaklığı ve mustn't Tuzağı (can't + V1)",
    "tr": "Yolcu trafikte otobüsü kaçırdı; bugün havaalanına ulaşamaz (ulaşıyor olamaz).",
    "ua": "Пасажи́р пропусти́в авто́бус у за́торі; він не мо́же діста́тися аеропо́рту сього́дні.",
    "uaPron": "pasaJIR propusTIV avTObus u ZAtori; vin ne MOje disTAtısya aeroPORtu syoHODni",
    "correctIndex": 3,
    "options": [
      {
        "en": "The passenger missed the bus in traffic; he mustn't reach the airport today.",
        "pron": "dı PEsıncır mist dı bas in TREfik; hii MASınt riiç di EERport tıDEY",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('ulaşması yasak') bildirir; mantıksal imkânsızlık çıkarımı için 'can't reach' kullanılır."
      },
      {
        "en": "The passenger missed the bus in traffic; he can't reaches the airport today.",
        "pron": "dı PEsıncır mist dı bas in TREfik; hii kent Rİİçız di EERport tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra gelen ana fiil '-es' takısı almaz, yalın ('reach') kalır."
      },
      {
        "en": "The passenger missed the bus in traffic; he can't be reach the airport today.",
        "pron": "dı PEsıncır mist dı bas in TREfik; hii kent bii riiç di EERport tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('reach') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "The passenger missed the bus in traffic; he can't reach the airport today.",
        "pron": "dı PEsıncır mist dı bas in TREfik; hii kent riiç di EERport tıDEY",
        "tag": "Impossibility (can't + V1)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "The passenger missed the bus in traffic; he can't to reach the airport today.",
        "pron": "dı PEsıncır mist dı bas in TREfik; hii kent tu riiç di EERport tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra ana fiilin önüne 'to' edatı getirilmez."
      }
    ],
    "expTR": "Trafikte otobüsü kaçırmak gibi açık bir engel varken hedefe ulaşmanın imkânsız olduğunu belirtmek için 'can't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'can't + base verb (V1)' (never 'mustn't') when missing a bus makes reaching a destination logically impossible.",
    "expUA": "Вживайте 'can't + початкове дієслово (V1)' (ніколи не 'mustn't'), коли пропущений автобус робить прибуття неможливим."
  },
  {
    "level": "B1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - İş Yeri İpucu ve Başarı Çıkarımı (must + V1)",
    "tr": "Patronum iş arkadaşımı tebrik ediyor ve onun projesini övüyor; bugünkü raporu takdir ediyor olmalı.",
    "ua": "Мій бос віта́є мою́ коле́гу та хва́лить її проє́кт; він, напе́вно, ціну́є сього́днішній звіт.",
    "uaPron": "miy bos viTAye moYU koLEhu ta HVAlıt yiYİ proYEKT; vin, naPEVno, tsiNUye syoHODnişniy zvit",
    "correctIndex": 1,
    "options": [
      {
        "en": "My boss is congratulating my colleague and praising her project; he must be appreciate today's report.",
        "pron": "may bos iz kınGREçuleyting may KOliig end PREYzing hör PROcekt; hii mast bii ıPRİİşi-eyt tıDEYZ riPOORT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('appreciate') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must appreciate')."
      },
      {
        "en": "My boss is congratulating my colleague and praising her project; he must appreciate today's report.",
        "pron": "may bos iz kınGREçuleyting may KOliig end PREYzing hör PROcekt; hii mast ıPRİİşi-eyt tıDEYZ riPOORT",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "My boss is congratulating my colleague and praising her project; he must appreciates today's report.",
        "pron": "may bos iz kınGREçuleyting may KOliig end PREYzing hör PROcekt; hii mast ıPRİİşi-eyts tıDEYZ riPOORT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('appreciate') kalır."
      },
      {
        "en": "My boss is congratulating my colleague and praising her project; he must to appreciate today's report.",
        "pron": "may bos iz kınGREçuleyting may KOliig end PREYzing hör PROcekt; hii mast tu ıPRİİşi-eyt tıDEYZ riPOORT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "My boss is congratulating my colleague and praising her project; he can't appreciate today's report.",
        "pron": "may bos iz kınGREçuleyting may KOliig end PREYzing hör PROcekt; hii kent ıPRİİşi-eyt tıDEYZ riPOORT",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Tebrik edip projeyi övmesi raporu takdir ettiğine dair güçlü kanıttır; 'can't appreciate' bağlama terstir."
      }
    ],
    "expTR": "Tebrik etmek ve övmek gibi somut davranışlardan yola çıkarak durum fiilleriyle ('appreciate') güçlü çıkarım yaparken 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' with stative verbs like 'appreciate' when clear positive actions support your deduction.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' з дієсловами стану, як-от 'appreciate', коли очевидні дії підтверджують висновок."
  },
  {
    "level": "B1",
    "sentenceType": "IMPOSSIBILITY",
    "category": "Impossibility - Zaman Çelişkisi ve mustn't Tuzağı (can't + V1)",
    "tr": "Yöneticim henüz bir dakika önce sözleşmeyi imzaladı; şimdi şartları reddediyor olamaz.",
    "ua": "Мій ме́неджер що́йно підписа́в контра́кт хвили́ну тому́; вона́ не мо́же відхили́ти умо́ви за́раз.",
    "uaPron": "miy MEnejer ŞÇOYno pidpıSAv konTRAKT hvıLInu toMU; voNA ne MOje vidhıLItı uMOvı ZAraz",
    "correctIndex": 3,
    "options": [
      {
        "en": "My manager just signed the contract a minute ago; she mustn't refuse the terms now.",
        "pron": "may MEnıcır cast saynd dı KONtrekt ı Mİnıt ıGOU; şii MASınt riFYUUZ dı törmz nau",
        "tag": "mustn't Tuzağı (Yasak)",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' Tuzağı: 'mustn't' yasak ('reddetmesi yasak') bildirir; sözleşme imzalandığı için mantıksal imkânsızlık çıkarımında 'can't refuse' kullanılır."
      },
      {
        "en": "My manager just signed the contract a minute ago; she can't refuses the terms now.",
        "pron": "may MEnıcır cast saynd dı KONtrekt ı Mİnıt ıGOU; şii kent riFYUUZIZ dı törmz nau",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'can't' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('refuse') kalır."
      },
      {
        "en": "My manager just signed the contract a minute ago; she can't be refuse the terms now.",
        "pron": "may MEnıcır cast saynd dı KONtrekt ı Mİnıt ıGOU; şii kent bii riFYUUZ dı törmz nau",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('refuse') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "My manager just signed the contract a minute ago; she can't refuse the terms now.",
        "pron": "may MEnıcır cast saynd dı KONtrekt ı Mİnıt ıGOU; şii kent riFYUUZ dı törmz nau",
        "tag": "Impossibility (can't + V1)",
        "tagClass": "kt-impossibility",
        "whyNotTR": ""
      },
      {
        "en": "My manager just signed the contract a minute ago; she can't to refuse the terms now.",
        "pron": "may MEnıcır cast saynd dı KONtrekt ı Mİnıt ıGOU; şii kent tu riFYUUZ dı törmz nau",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'can't' kipinden sonra ana fiilin önüne 'to' edatı getirilmez."
      }
    ],
    "expTR": "Sözleşmenin az önce imzalanmış olması gibi kesin bir kanıt varken şartların reddedilmesinin imkânsız olduğunu belirtmek için 'can't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'can't + base verb (V1)' (never 'mustn't') when signing a contract makes refusing its terms logically impossible.",
    "expUA": "Вживайте 'can't + початкове дієслово (V1)' (ніколи не 'mustn't'), коли підписання контракту робить відмову неможливою."
  },
  {
    "level": "B1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Başarı İpucu ve Kutlama İhtimali (could + V1)",
    "tr": "Takım arkadaşım bugün maratonu tamamladı; bu akşam başarıyı yerel sakinlerle kutlayabilir.",
    "ua": "Мій това́риш по кома́нді завершив марафо́н сього́дні; він мо́же відсвяткува́ти у́спіх із місце́вими жи́телями сього́дні вве́чері.",
    "uaPron": "miy toVAriş po koMANdi zaVERşıv maraFON syoHODni; vin MOje vidsvyatkuVAtı USpih iz misTSEvımı JItelyamı syoHODni VVEçeri",
    "correctIndex": 0,
    "options": [
      {
        "en": "My teammate completed the marathon today; he could celebrate the success with local residents tonight.",
        "pron": "may TİİMmeyt kımPLİİtid dı MErıθan tıDEY; hii kud SElıbreyt dı sıkSES vid LOUkıl REzıdınts tıNAYT",
        "tag": "Uncertainty (could + V1)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      },
      {
        "en": "My teammate completed the marathon today; he could celebrates the success with local residents tonight.",
        "pron": "may TİİMmeyt kımPLİİtid dı MErıθan tıDEY; hii kud SElıbreyts dı sıkSES vid LOUkıl REzıdınts tıNAYT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'could' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('celebrate') kalır."
      },
      {
        "en": "My teammate completed the marathon today; he could to celebrate the success with local residents tonight.",
        "pron": "may TİİMmeyt kımPLİİtid dı MErıθan tıDEY; hii kud tu SElıbreyt dı sıkSES vid LOUkıl REzıdınts tıNAYT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'could' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "My teammate completed the marathon today; he could be celebrate the success with local residents tonight.",
        "pron": "may TİİMmeyt kımPLİİtid dı MErıθan tıDEY; hii kud bii SElıbreyt dı sıkSES vid LOUkıl REzıdınts tıNAYT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede ana fiil ('celebrate') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez."
      },
      {
        "en": "My teammate completed the marathon today; he mustn't celebrate the success with local residents tonight.",
        "pron": "may TİİMmeyt kımPLİİtid dı MErıθan tıDEY; hii MASınt SElıbreyt dı sıkSES vid LOUkıl REzıdınts tıNAYT",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: 'mustn't' yasak ('kutlaması yasak') bildirir; oysa burada %50 ihtimal ('could celebrate') anlatılmaktadır."
      }
    ],
    "expTR": "Önemli bir başarının ardından gerçekleşebilecek olası sosyal planları ifade ederken 'could + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'could + base verb (V1)' to express a possible celebration following an achievement.",
    "expUA": "Вживайте 'could + початкове дієслово (V1)' для вираження можливого святкування після успіху."
  },
  {
    "level": "B1",
    "sentenceType": "UNCERTAINTY",
    "category": "Uncertainty - Wh- Etkinlik Düzenleme İhtimali Sorusu (Where might...)",
    "tr": "Şirket gelecek ay nerede bir toplum etkinliği düzenleyebilir?",
    "ua": "Де компа́нія мо́же організува́ти грома́дський за́хід насту́пного мі́сяця?",
    "uaPron": "de komPAniya MOje orhanizuVAtı hroMADskıy ZAhid nasTUPnoho Mİsyatsya",
    "correctIndex": 4,
    "options": [
      {
        "en": "Where the company might organize a community event next month?",
        "pron": "veer dı KAMpıni mayt OORgınayz ı kıMYUUnıti iVENT nekst manθ",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Wh- Soru Dizilimi Hatası: Soru cümlesinde 'might' yardımcı fiili 'the company' öznesinden önce gelmelidir."
      },
      {
        "en": "Where might the company organizes a community event next month?",
        "pron": "veer mayt dı KAMpıni OORgınayzız ı kıMYUUnıti iVENT nekst manθ",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'might' sonrasında ana fiil '-s' takısı almaz, yalın ('organize') kalır."
      },
      {
        "en": "Where might the company to organize a community event next month?",
        "pron": "veer mayt dı KAMpıni tu OORgınayz ı kıMYUUnıti iVENT nekst manθ",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'might' kipinden sonra fiilin önüne 'to' edatı konulmaz."
      },
      {
        "en": "Where does the company might organize a community event next month?",
        "pron": "veer daz dı KAMpıni mayt OORgınayz ı kıMYUUnıti iVENT nekst manθ",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Yardımcı Fiil Hatası: 'might' kendi başına soru kurar; önüne 'does' yardımcı fiili getirilmez."
      },
      {
        "en": "Where might the company organize a community event next month?",
        "pron": "veer mayt dı KAMpıni OORgınayz ı kıMYUUnıti iVENT nekst manθ",
        "tag": "Uncertainty (Wh- Soru)",
        "tagClass": "kt-uncertainty",
        "whyNotTR": ""
      }
    ],
    "expTR": "Gelecekteki olası bir etkinliğin yerini soran Wh- sorularında 'Where + might / could + Özne + yalın fiil (V1)?' sırası takip edilir.",
    "expEN": "In Wh- questions asking about possible event venues, follow 'Where + might / could + Subject + base verb (V1)?'.",
    "expUA": "У спеціальних питаннях про можливе місце проведення заходу використовується порядок 'Where + might / could + Підмет + початкове дієслово (V1)?'."
  },
  {
    "level": "B1",
    "sentenceType": "CERTAINTY",
    "category": "Strong Certainty - Ödül ve Katkı İpucuyla Hak Etme Çıkarımı (must + V1)",
    "tr": "İtfaiyeci bugün şehir merkezinde üç kişiyi kurtardı; bir ödülü hak ediyor olmalı!",
    "ua": "Поже́жник врятува́в трьох люде́й у це́нтрі мі́ста сього́дні; він, напе́вно, заслуго́вує на нагоро́ду!",
    "uaPron": "poJEJnık vryatuVAv tryoh lyuDEY u TSENTri MİSta syoHODni; vin, naPEVno, zasluHOvuye na nahoROdu",
    "correctIndex": 2,
    "options": [
      {
        "en": "The firefighter saved three people downtown today; he must be deserve an award!",
        "pron": "dı FAYırfaytır seyvd θrii Pİİpıl DAUNtaun tıDEY; hii mast bii diZÖRV en ıVOORD",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Durum vs. Eylem Karışıklığı: Cümlede zaten ana fiil ('deserve') olduğu için araya gereksiz 'be' yardımcı fiili eklenmez ('must deserve')."
      },
      {
        "en": "The firefighter saved three people downtown today; he must deserves an award!",
        "pron": "dı FAYırfaytır seyvd θrii Pİİpıl DAUNtaun tıDEY; hii mast diZÖRVZ en ıVOORD",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası Çekim Eki Hatası: 'must' kipinden sonra gelen ana fiil '-s' takısı almaz, yalın ('deserve') kalır."
      },
      {
        "en": "The firefighter saved three people downtown today; he must deserve an award!",
        "pron": "dı FAYırfaytır seyvd θrii Pİİpıl DAUNtaun tıDEY; hii mast diZÖRV en ıVOORD",
        "tag": "Strong Certainty (must + V1)",
        "tagClass": "kt-certainty",
        "whyNotTR": ""
      },
      {
        "en": "The firefighter saved three people downtown today; he must to deserve an award!",
        "pron": "dı FAYırfaytır seyvd θrii Pİİpıl DAUNtaun tıDEY; hii mast tu diZÖRV en ıVOORD",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal Sonrası 'to' Hatası: 'must' kipinden sonra fiilin önüne 'to' edatı getirilmez."
      },
      {
        "en": "The firefighter saved three people downtown today; he can't deserve an award!",
        "pron": "dı FAYırfaytır seyvd θrii Pİİpıl DAUNtaun tıDEY; hii kent diZÖRV en ıVOORD",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Kanıt Derecesi Uyumsuzluğu: Üç kişiyi kurtarması bir ödülü hak ettiğine dair güçlü kanıttır; 'can't deserve' bağlama terstir."
      }
    ],
    "expTR": "Kahramanca bir davranış veya somut bir başarıdan yola çıkarak durum fiilleriyle ('deserve') güçlü çıkarım yaparken 'must + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'must + base verb (V1)' with stative verbs like 'deserve' when strong evidence supports your conclusion.",
    "expUA": "Вживайте 'must + початкове дієслово (V1)' з дієсловами стану, як-от 'deserve', коли вагомі факти підтверджують висновок."
  }
];
