const PV_QUESTION_BANK = [
  {
    "level": "A1",
    "sentenceType": "SOCIAL",
    "category": "1. Nesne Almayanlar - Uyanmak (wake up)",
    "tr": "Ben her gün evde erken uyanırım.",
    "ua": "Я прокида́юся вдо́ма ра́но щодня́.",
    "uaPron": "ya prokıDAyusya VDOma RAno şçodNYA",
    "correctIndex": 2,
    "options": [
      {
        "en": "I wake on at home every day.",
        "pron": "ay veyk on et houm EVri dey",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Uyanmak anlamı 'wake on' ile değil 'wake up' ile kurulur."
      },
      {
        "en": "I wakes up at home every day.",
        "pron": "ay veyks ap et houm EVri dey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'I' öznesiyle fiil '-s' takısı almaz ('wake up')."
      },
      {
        "en": "I wake up at home every day.",
        "pron": "ay veyk ap et houm EVri dey",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "I wake it up at home every day.",
        "pron": "ay veyk it ap et houm EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'wake up' burada öznenin kendi uyanmasını anlatır, nesne ('it') almaz."
      },
      {
        "en": "I woke up at home every day.",
        "pron": "ay vouk ap et houm EVri dey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'every day' geniş zaman bildirdiği için geçmiş zaman ('woke') kullanılmaz."
      }
    ],
    "expTR": "'Wake up' (uyanmak) nesne almayan bir deyimsel fiildir ve edatı bitişik kullanılır.",
    "expEN": "'Wake up' is an intransitive phrasal verb and takes no object here.",
    "expUA": "'Wake up' (прокидатися) не потребує додатка."
  },
  {
    "level": "A1",
    "sentenceType": "SOCIAL",
    "category": "1. Nesne Almayanlar - Oturmak (sit down)",
    "tr": "Lütfen odaya gel ve otur.",
    "ua": "Будь ла́ска, зайди́ в кімна́ту і сядь.",
    "uaPron": "bud LASka, zayDI v kimNAtu i syad",
    "correctIndex": 0,
    "options": [
      {
        "en": "Please come in and sit down.",
        "pron": "pliiz kam in end sit daun",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "Please come in and sit up.",
        "pron": "pliiz kam in end sit ap",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Oturmak için 'sit up' değil 'sit down' kullanılır."
      },
      {
        "en": "Please come out and sit down.",
        "pron": "pliiz kam aut end sit daun",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'come out' dışarı çıkmak demektir; içeri gelmek 'come in'dir."
      },
      {
        "en": "Please come in and sits down.",
        "pron": "pliiz kam in end sits daun",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Emir cümlelerinde fiil yalın kalır ('sit down')."
      },
      {
        "en": "Please come in and sit down it.",
        "pron": "pliiz kam in end sit daun it",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'sit down' nesne almayan bir fiildir; sonuna 'it' gelmez."
      }
    ],
    "expTR": "'Come in' (içeri gelmek) ve 'sit down' (oturmak) nesne almayan temel kalıplardır.",
    "expEN": "'Come in' and 'sit down' are intransitive phrasal verbs without objects.",
    "expUA": "'Come in' і 'sit down' вживаються без додатка."
  },
  {
    "level": "A1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Yazmak (write down)",
    "tr": "Öğrenci onu kitaba yazıyor.",
    "ua": "У́чень запи́сує це в кни́гу.",
    "uaPron": "Uçen zaPIsuye tse v KNIhu",
    "correctIndex": 4,
    "options": [
      {
        "en": "The student writes down it in the book.",
        "pron": "dı STUUdınt rayts daun it in dı buk",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Zamir ('it') bölünebilen fiillerde sona atılamaz; ortaya gelmelidir ('writes it down')."
      },
      {
        "en": "The student write it down in the book.",
        "pron": "dı STUUdınt rayt it daun in dı buk",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'The student' tekil özne olduğu için fiil '-s' alır ('writes')."
      },
      {
        "en": "The student writes it up in the book.",
        "pron": "dı STUUdınt rayts it ap in dı buk",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Not almak, yazmak anlamı 'write down' ile kurulur."
      },
      {
        "en": "The student writes it off in the book.",
        "pron": "dı STUUdınt rayts it of in dı buk",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Yazarak kaydetmek için 'write down' kullanılır."
      },
      {
        "en": "The student writes it down in the book.",
        "pron": "dı STUUdınt rayts it daun in dı buk",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Write down' (not almak) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya gelir: 'writes it down'.",
    "expEN": "'Write down' is separable, so the pronoun 'it' must go in the middle.",
    "expUA": "'Write down' — роздільне дієслово, тому займенник 'it' ставиться всередину."
  },
  {
    "level": "A1",
    "sentenceType": "SOCIAL",
    "category": "3. Bölünemeyenler - Aramak (look for)",
    "tr": "Kız kardeşim şimdi kalemini arıyor.",
    "ua": "Моя́ сестра́ за́раз шука́є свою́ ру́чку.",
    "uaPron": "moYA sestRA ZAraz şuKAye svoYU RUÇku",
    "correctIndex": 1,
    "options": [
      {
        "en": "My sister is looking her pen for now.",
        "pron": "may SİStır iz LUking hör pen for nau",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "'look for' bölünemeyen bir fiildir; nesne ('her pen') araya giremez."
      },
      {
        "en": "My sister is looking for her pen now.",
        "pron": "may SİStır iz LUking for hör pen nau",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "My sister is looking at her pen now.",
        "pron": "may SİStır iz LUking et hör pen nau",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look at' bakmak demektir; kayıp bir şeyi aramak 'look for'dur."
      },
      {
        "en": "My sister look for her pen now.",
        "pron": "may SİStır luk for hör pen nau",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'now' şimdiki zaman bildirdiği için 'is looking for' olmalıdır."
      },
      {
        "en": "My sister is looking after her pen now.",
        "pron": "may SİStır iz LUking AFtır hör pen nau",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look after' birine/bir şeye göz kulak olmak demektir."
      }
    ],
    "expTR": "'Look for' (aramak) nesne alan ama bölünemeyen bir deyimsel fiildir; nesne daima sonda yer alır.",
    "expEN": "'Look for' is an inseparable phrasal verb; the object always follows the particle.",
    "expUA": "'Look for' не розділяється; додаток завжди стоїть після прийменника."
  },
  {
    "level": "A1",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Dışarı Çıkmak (go out)",
    "tr": "Biz akşamları parka dışarı çıkarız.",
    "ua": "Уве́чері ми вихо́димо в парк.",
    "uaPron": "uVEçeri mı vıHOdımo v park",
    "correctIndex": 3,
    "options": [
      {
        "en": "We go in to the park in the evening.",
        "pron": "vii gou in tu dı paark in dı İİVning",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'go in' içeri girmek demektir; dışarı çıkmak 'go out'tur."
      },
      {
        "en": "We goes out to the park in the evening.",
        "pron": "vii gouz aut tu dı paark in dı İİVning",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'We' öznesinde fiil '-es' takısı almaz ('go out')."
      },
      {
        "en": "We go out it to the park in the evening.",
        "pron": "vii gou aut it tu dı paark in dı İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'go out' nesne almaz; sonuna 'it' eklenmez."
      },
      {
        "en": "We go out to the park in the evening.",
        "pron": "vii gou aut tu dı paark in dı İİVning",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "We go off to the park in the evening.",
        "pron": "vii gou of tu dı paark in dı İİVning",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Evden dışarı çıkmak anlamı 'go out' ile verilir."
      }
    ],
    "expTR": "'Go out' (dışarı çıkmak) nesne almayan bir deyimsel fiildir.",
    "expEN": "'Go out' is an intransitive phrasal verb used for leaving home to go somewhere.",
    "expUA": "'Go out' (виходити на вулицю) не потребує прямого додатка."
  },
  {
    "level": "A1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Temizlemek (clean up)",
    "tr": "Annem dün mutfağı (onu) temizledi.",
    "ua": "Моя́ ма́ма вчо́ра прибрала́ її (ку́хню).",
    "uaPron": "moYA MAma VÇOra prıbRAla yiYİ (KUHnyu)",
    "correctIndex": 1,
    "options": [
      {
        "en": "My mother cleaned up it yesterday.",
        "pron": "may MAadır kliind ap it YEStırdey",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Zamir ('it') bölünebilen fiillerde en sona gelemez; ortaya gelmelidir ('cleaned it up')."
      },
      {
        "en": "My mother cleaned it up yesterday.",
        "pron": "may MAadır kliind it ap YEStırdey",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "My mother clean it up yesterday.",
        "pron": "may MAadır kliin it ap YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'yesterday' geçmiş zaman bildirdiği için 'cleaned' kullanılmalıdır."
      },
      {
        "en": "My mother cleaned it off yesterday.",
        "pron": "may MAadır kliind it of YEStırdey",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Odayı/mutfağı toparlayıp temizlemek için 'clean up' kullanılır."
      },
      {
        "en": "My mother cleaned up them yesterday.",
        "pron": "may MAadır kliind ap dem YEStırdey",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Zamir nesneler edattan sonra sona atılamaz."
      }
    ],
    "expTR": "'Clean up' bölünebilir; zaman eki ana fiile ('cleaned') gelir ve zamir ('it') ortaya yerleşir.",
    "expEN": "'Clean up' is separable; tense goes on 'cleaned' and the pronoun 'it' goes in the middle.",
    "expUA": "'Clean up' — роздільне дієслово; час змінює 'cleaned', а займенник 'it' стоїть посередині."
  },
  {
    "level": "A1",
    "sentenceType": "SOCIAL",
    "category": "3. Bölünemeyenler - Bakmak / İlgilenmek (look after)",
    "tr": "Babam evde köpeğe bakar.",
    "ua": "Мій та́то догляда́є за соба́кою вдо́ма.",
    "uaPron": "miy TAto dohlyaDAye za soBAkoyu VDOma",
    "correctIndex": 4,
    "options": [
      {
        "en": "My father looks the dog after at home.",
        "pron": "may FAadır luks dı dog AFtır et houm",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "'look after' bölünemeyen bir fiildir; nesne ('the dog') araya giremez."
      },
      {
        "en": "My father look after the dog at home.",
        "pron": "may FAadır luk AFtır dı dog et houm",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'My father' tekil özne olduğu için 'looks after' kullanılmalıdır."
      },
      {
        "en": "My father looks for the dog at home.",
        "pron": "may FAadır luks for dı dog et houm",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look for' aramak demektir; bakımını üstlenmek 'look after'dır."
      },
      {
        "en": "My father looks up the dog at home.",
        "pron": "may FAadır luks ap dı dog et houm",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Evcil hayvana veya çocuğa bakmak için 'look after' kullanılır."
      },
      {
        "en": "My father looks after the dog at home.",
        "pron": "may FAadır luks AFtır dı dog et houm",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Look after' (bakmak, ilgilenmek) bölünemeyen bir fiildir; nesne daima edattan sonra gelir.",
    "expEN": "'Look after' is inseparable; the object must always come after 'after'.",
    "expUA": "'Look after' (доглядати) не розділяється; додаток завжди стоїть після прийменника."
  },
  {
    "level": "A1",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Geri Gelmek (come back)",
    "tr": "Arkadaşım şehre bugün geri geliyor.",
    "ua": "Мій друг сього́дні поверта́ється в мі́сто.",
    "uaPron": "miy druh syoHODni poverTAyetsya v MİSto",
    "correctIndex": 2,
    "options": [
      {
        "en": "My friend comes in to the city today.",
        "pron": "may frend kamz in tu dı Sİti tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Geri dönmek, geri gelmek için 'come back' kullanılır."
      },
      {
        "en": "My friend come back to the city today.",
        "pron": "may frend kam bek tu dı Sİti tuDEY",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'My friend' tekil öznesinde fiil '-s' takısı alır ('comes back')."
      },
      {
        "en": "My friend comes back to the city today.",
        "pron": "may frend kamz bek tu dı Sİti tuDEY",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "My friend comes back it to the city today.",
        "pron": "may frend kamz bek it tu dı Sİti tuDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'come back' nesne almaz; sonuna 'it' eklenmez."
      },
      {
        "en": "My friend comes off to the city today.",
        "pron": "may frend kamz of tu dı Sİti tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "'come off' yerinden çıkmak/kopmak demektir."
      }
    ],
    "expTR": "'Come back' (geri gelmek / dönmek) nesne almayan bir deyimsel fiildir.",
    "expEN": "'Come back' is an intransitive phrasal verb meaning to return.",
    "expUA": "'Come back' (повертатися) не вживається з прямим додатком."
  },
  {
    "level": "A1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Geri Ödemek (pay back)",
    "tr": "O, parayı (onu) bana bugün geri ödüyor.",
    "ua": "Він сього́дні поверта́є мені́ їх (гро́ші).",
    "uaPron": "vin syoHODni poverTAye meNİ yih (HROşi)",
    "correctIndex": 0,
    "options": [
      {
        "en": "He pays it back to me today.",
        "pron": "hii peyz it bek tu mii tuDEY",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "He pays back it to me today.",
        "pron": "hii peyz bek it tu mii tuDEY",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Zamir ('it') bölünebilen fiillerde sona atılamaz; ortaya gelmelidir ('pays it back')."
      },
      {
        "en": "He pay it back to me today.",
        "pron": "hii pey it bek tu mii tuDEY",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'He' tekil özne olduğu için 'pays' kullanılmalıdır."
      },
      {
        "en": "He pays it off to me today.",
        "pron": "hii peyz it of tu mii tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Alınan borcu/parayı birine geri vermek için 'pay back' kullanılır."
      },
      {
        "en": "He pays it up to me today.",
        "pron": "hii peyz it ap tu mii tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Doğru deyimsel fiil 'pay back'tir."
      }
    ],
    "expTR": "'Pay back' (geri ödemek) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya gelir: 'pays it back'.",
    "expEN": "'Pay back' is separable, so the pronoun 'it' must be placed in the middle.",
    "expUA": "'Pay back' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "A1",
    "sentenceType": "SOCIAL",
    "category": "1. Nesne Almayanlar - Ayağa Kalkmak (stand up)",
    "tr": "Öğrenciler sınıfta ayağa kalkıyorlar.",
    "ua": "У́чні встаю́ть у кла́сі.",
    "uaPron": "UÇni vstaYUT u KLAsi",
    "correctIndex": 3,
    "options": [
      {
        "en": "The students stand down in the class.",
        "pron": "dı STUUdınts stend daun in dı klas",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Ayağa kalkmak için 'stand down' değil 'stand up' kullanılır."
      },
      {
        "en": "The students stands up in the class.",
        "pron": "dı STUUdınts stendz ap in dı klas",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'The students' çoğul olduğu için fiil '-s' almaz ('stand up')."
      },
      {
        "en": "The students stand up it in the class.",
        "pron": "dı STUUdınts stend ap it in dı klas",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'stand up' nesne almayan bir fiildir."
      },
      {
        "en": "The students stand up in the class.",
        "pron": "dı STUUdınts stend ap in dı klas",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "The students stand on in the class.",
        "pron": "dı STUUdınts stend on in dı klas",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Ayağa kalkmak anlamı 'stand up' ile kurulur."
      }
    ],
    "expTR": "'Stand up' (ayağa kalkmak) nesne almayan ve edatı bitişik yazılan bir kalıptır.",
    "expEN": "'Stand up' is an intransitive phrasal verb taking no object.",
    "expUA": "'Stand up' (вставати) вживається без додатка."
  },
  {
    "level": "A1",
    "sentenceType": "SOCIAL",
    "category": "1. Nesne Almayanlar - Dışarıda Yemek (eat out)",
    "tr": "Onlar bugün şehirde dışarıda yemek yiyorlar.",
    "ua": "Вони́ сього́дні їдя́ть поза́ до́мом у мі́сті.",
    "uaPron": "voNI syoHODni yiDYAT poZA DOmom u MİSti",
    "correctIndex": 1,
    "options": [
      {
        "en": "They eat up in the city today.",
        "pron": "dey iit ap in dı Sİti tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "'eat up' yemeği sonuna kadar bitirmek demektir; restoranda dışarıda yemek için 'eat out' kullanılır."
      },
      {
        "en": "They eat out in the city today.",
        "pron": "dey iit aut in dı Sİti tuDEY",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "They eats out in the city today.",
        "pron": "dey iits aut in dı Sİti tuDEY",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'They' çoğul özne olduğu için fiil '-s' takısı almaz ('eat out')."
      },
      {
        "en": "They eat out it in the city today.",
        "pron": "dey iit aut it in dı Sİti tuDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'eat out' nesne almayan bir deyimsel fiildir; sonuna 'it' gelmez."
      },
      {
        "en": "They eat in in the city today.",
        "pron": "dey iit in in dı Sİti tuDEY",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'eat in' evde yemek yemek anlamındadır; dışarıda yemek için 'eat out' kullanılır."
      }
    ],
    "expTR": "'Eat out' (dışarıda yemek) nesne almayan bir deyimsel fiildir ve edatı bitişik kullanılır.",
    "expEN": "'Eat out' is an intransitive phrasal verb meaning to have a meal away from home.",
    "expUA": "'Eat out' (їсти поза домом) вживається без прямого додатка."
  },
  {
    "level": "A1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Geri Aramak (call back)",
    "tr": "Lütfen onu akşam geri ara.",
    "ua": "Будь ла́ска, передзвони́ йому́ вве́чері.",
    "uaPron": "bud LASka, peredzvoNI yoMU VVEçeri",
    "correctIndex": 3,
    "options": [
      {
        "en": "Please call back him in the evening.",
        "pron": "pliiz kool bek him in dı İİVning",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde nesne zamir ('him') olduğunda sona atılamaz; ortaya gelmelidir ('call him back')."
      },
      {
        "en": "Please calls him back in the evening.",
        "pron": "pliiz koolz him bek in dı İİVning",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Emir cümlelerinde fiil her zaman yalın halde kullanılır ('call')."
      },
      {
        "en": "Please call him out in the evening.",
        "pron": "pliiz kool him aut in dı İİVning",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Telefonla geri aramak anlamı 'call back' ile kurulur, 'call out' ile değil."
      },
      {
        "en": "Please call him back in the evening.",
        "pron": "pliiz kool him bek in dı İİVning",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "Please call he back in the evening.",
        "pron": "pliiz kool hii bek in dı İİVning",
        "tag": "Zamir Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Fiilden sonra özne zamiri ('he') değil, nesne zamiri ('him') kullanılmalıdır."
      }
    ],
    "expTR": "'Call back' (geri aramak) bölünebilen bir fiildir; zamir ('him') mutlaka ortaya gelir: 'call him back'.",
    "expEN": "'Call back' is separable, so the object pronoun 'him' must go in the middle.",
    "expUA": "'Call back' — роздільне дієслово, тому займенник 'him' ставиться посередині."
  },
  {
    "level": "A1",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Dışarı Koşmak (run out)",
    "tr": "Köpek sokağa dışarı koşuyor.",
    "ua": "Соба́ка вибіга́є на ву́лицю.",
    "uaPron": "soBAka vıbiHAye na VUlıtsyu",
    "correctIndex": 0,
    "options": [
      {
        "en": "The dog runs out to the street.",
        "pron": "dı dog ranz aut tu dı striit",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "The dog run out to the street.",
        "pron": "dı dog ran aut tu dı striit",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'The dog' tekil özne olduğu için fiil '-s' takısı alır ('runs out')."
      },
      {
        "en": "The dog runs out it to the street.",
        "pron": "dı dog ranz aut it tu dı striit",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'run out' burada nesne almayan bir hareket fiilidir; sonuna 'it' eklenmez."
      },
      {
        "en": "The dog runs in to the street.",
        "pron": "dı dog ranz in tu dı striit",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'run in' içeri koşmak demektir; dışarı koşmak 'run out'tur."
      },
      {
        "en": "The dog runs off to the street.",
        "pron": "dı dog ranz of tu dı striit",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Evden veya bahçeden dışarı doğru koşmak için 'run out' kullanılır."
      }
    ],
    "expTR": "'Run out' (dışarı koşmak) nesne almayan bir deyimsel fiildir.",
    "expEN": "'Run out' is an intransitive phrasal verb describing movement from inside to outside.",
    "expUA": "'Run out' (вибігати назовні) не потребує додатка."
  },
  {
    "level": "A1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Yardım Etmek (help out)",
    "tr": "Erkek kardeşim evde bana yardım eder.",
    "ua": "Мій брат допомага́є мені́ вдо́ма.",
    "uaPron": "miy brat dopomaHAye meNİ VDOma",
    "correctIndex": 4,
    "options": [
      {
        "en": "My brother helps out me at home.",
        "pron": "may BRAadır helps aut mii et houm",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('me') edattan sonra sona atılamaz; ortaya gelmelidir ('helps me out')."
      },
      {
        "en": "My brother help me out at home.",
        "pron": "may BRAadır help mii aut et houm",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'My brother' tekil özne olduğu için fiil '-s' almalıdır ('helps')."
      },
      {
        "en": "My brother helps me off at home.",
        "pron": "may BRAadır helps mii of et houm",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Birine destek olmak, yardım etmek için 'help out' kalıbı kullanılır."
      },
      {
        "en": "My brother helps I out at home.",
        "pron": "may BRAadır helps ay aut et houm",
        "tag": "Zamir Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Fiilden sonra özne zamiri ('I') değil, nesne zamiri ('me') kullanılır."
      },
      {
        "en": "My brother helps me out at home.",
        "pron": "may BRAadır helps mii aut et houm",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Help out' (yardım etmek) bölünebilen bir fiildir; zamir ('me') mutlaka ortaya gelir: 'helps me out'.",
    "expEN": "'Help out' is separable, so the object pronoun 'me' goes between 'helps' and 'out'.",
    "expUA": "'Help out' — роздільне дієслово, тому займенник 'me' ставиться посередині."
  },
  {
    "level": "A1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Sesli Okumak (read out)",
    "tr": "O, onu sınıfta sesli okuyor.",
    "ua": "Вона́ чита́є це вго́лос у кла́сі.",
    "uaPron": "voNA çıTAye tse VHOlos u KLAsi",
    "correctIndex": 2,
    "options": [
      {
        "en": "She reads out it in the class.",
        "pron": "şii riidz aut it in dı klas",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Zamir ('it') bölünebilen fiillerde sona atılamaz; ortaya gelmelidir ('reads it out')."
      },
      {
        "en": "She read it out in the class.",
        "pron": "şii riid it aut in dı klas",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Geniş Zamanda 'She' öznesiyle fiil '-s' takısı alır ('reads')."
      },
      {
        "en": "She reads it out in the class.",
        "pron": "şii riidz it aut in dı klas",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "She reads it off in the class.",
        "pron": "şii riidz it of in dı klas",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir metni başkalarının duyması için yüksek sesle okumak 'read out'tur."
      },
      {
        "en": "She reads it down in the class.",
        "pron": "şii riidz it daun in dı klas",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Doğru deyimsel fiil 'read out' kalıbıdır."
      }
    ],
    "expTR": "'Read out' (sesli okumak) bölünebilen bir deyimsel fiildir; zamir ('it') ortaya yerleşir.",
    "expEN": "'Read out' is separable, placing the pronoun 'it' between the verb and particle.",
    "expUA": "'Read out' — роздільне дієслово, тому займенник 'it' ставиться всередину."
  },
  {
    "level": "A1",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Yürüyerek Dönmek (walk back)",
    "tr": "Sabah yürüyerek eve geri döndük.",
    "ua": "Вра́нці ми поверну́лися пі́шки додо́му.",
    "uaPron": "VRANtsi mı poverNULısya PİŞkı doDOmu",
    "correctIndex": 0,
    "options": [
      {
        "en": "We walked back home in the morning.",
        "pron": "vii vookt bek houm in dı MOORning",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "We walk back home in the morning.",
        "pron": "vii vook bek houm in dı MOORning",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Tamamlanmış geçmiş eylem için fiil '-ed' almalıdır ('walked back')."
      },
      {
        "en": "We walked back it home in the morning.",
        "pron": "vii vookt bek it houm in dı MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'walk back' nesne almaz; araya 'it' getirilemez."
      },
      {
        "en": "We walked off home in the morning.",
        "pron": "vii vookt of houm in dı MOORning",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Geldiği yere geri yürümek anlamı 'walk back' ile kurulur."
      },
      {
        "en": "We walked in home in the morning.",
        "pron": "vii vookt in houm in dı MOORning",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "'home' zarfıyla 'in' edatı kullanılmaz; doğrusu 'walked back home'dur."
      }
    ],
    "expTR": "'Walk back' (yürüyerek geri dönmek) nesne almayan bir deyimsel fiildir.",
    "expEN": "'Walk back' is an intransitive phrasal verb meaning to return on foot.",
    "expUA": "'Walk back' (повертатися пішки) не потребує додатка."
  },
  {
    "level": "A1",
    "sentenceType": "SOCIAL",
    "category": "1. Nesne Almayanlar - Geç Kalkmak (sleep in)",
    "tr": "Sen her gün evde geç kalkarsın.",
    "ua": "Ти щодня́ спиш допі́зна вдо́ма.",
    "uaPron": "tı şçodNYA spış doPİZna VDOma",
    "correctIndex": 2,
    "options": [
      {
        "en": "You sleep out every day at home.",
        "pron": "yuu sliip aut EVri dey et houm",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'sleep out' dışarıda uyumak demektir; sabah normalden geç uyanmak 'sleep in'dir."
      },
      {
        "en": "You sleeps in every day at home.",
        "pron": "yuu sliips in EVri dey et houm",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'You' öznesiyle fiil '-s' takısı almaz ('sleep in')."
      },
      {
        "en": "You sleep in every day at home.",
        "pron": "yuu sliip in EVri dey et houm",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "You sleep in it every day at home.",
        "pron": "yuu sliip in it EVri dey et houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'sleep in' nesne almayan bir kalıptır; sonuna 'it' eklenmez."
      },
      {
        "en": "You slept in every day at home.",
        "pron": "yuu slept in EVri dey et houm",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'every day' alışkanlık bildirdiği için Geniş Zaman ('sleep in') gerekir."
      }
    ],
    "expTR": "'Sleep in' (sabah geç uyanmak / fazla uyumak) nesne almayan bir kalıptır.",
    "expEN": "'Sleep in' is an intransitive phrasal verb meaning to sleep later than usual.",
    "expUA": "'Sleep in' (спати довше звичайного) вживається без додатка."
  },
  {
    "level": "A1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Kitapta Aramak / Bakmak (look up)",
    "tr": "Bugün ona kitapta bak (araştır).",
    "ua": "Подиви́ся це в кни́зі сього́дні.",
    "uaPron": "podıVIsya tse v KNIzi syoHODni",
    "correctIndex": 4,
    "options": [
      {
        "en": "Look up it in the book today.",
        "pron": "luk ap it in dı buk tuDEY",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Zamir ('it') bölünebilen fiillerde sona atılamaz; ortaya gelmelidir ('Look it up')."
      },
      {
        "en": "Looks it up in the book today.",
        "pron": "luks it ap in dı buk tuDEY",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Emir cümlelerinde fiil yalın halde kullanılır ('Look')."
      },
      {
        "en": "Look it out in the book today.",
        "pron": "luk it aut in dı buk tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Kitapta bir bilgiyi veya kelimeyi arayıp bulmak 'look up' ile ifade edilir."
      },
      {
        "en": "Look it off in the book today.",
        "pron": "luk it of in dı buk tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Doğru deyimsel fiil 'look up'tır."
      },
      {
        "en": "Look it up in the book today.",
        "pron": "luk it ap in dı buk tuDEY",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Look up' (kitapta/listede aramak) bölünebilir; zamir ('it') mutlaka ortaya girer: 'Look it up'.",
    "expEN": "'Look up' is separable, so the pronoun 'it' must be placed between 'look' and 'up'.",
    "expUA": "'Look up' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "A1",
    "sentenceType": "TRAVEL",
    "category": "3. Bölünemeyenler - Aramak (look for)",
    "tr": "O, arabasını nerede arıyor?",
    "ua": "Де він шука́є свою́ маши́ну?",
    "uaPron": "de vin şuKAye svoYU maŞInu",
    "correctIndex": 1,
    "options": [
      {
        "en": "Where does he look his car for?",
        "pron": "veer daz hii luk hiz kaar for",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "'look for' bölünemeyen bir fiildir; nesne ('his car') araya giremez."
      },
      {
        "en": "Where does he look for his car?",
        "pron": "veer daz hii luk for hiz kaar",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "Where does he looks for his car?",
        "pron": "veer daz hii luks for hiz kaar",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'does' yardımcı fiili varken ana fiil '-s' takısı almaz ('look')."
      },
      {
        "en": "Where he looks for his car?",
        "pron": "veer hii luks for hiz kaar",
        "tag": "Soru Hali",
        "tagClass": "pv-trap",
        "whyNotTR": "Wh- sorularında özneden önce 'does' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "Where does he look at his car?",
        "pron": "veer daz hii luk et hiz kaar",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look at' bakmak demektir; kayıp aracı aramak 'look for'dur."
      }
    ],
    "expTR": "'Look for' bölünemeyen bir deyimsel fiildir; Wh- sorularında da 'for' edatı nesnenin önünde kalır.",
    "expEN": "'Look for' is inseparable, so 'for' stays directly before 'his car'.",
    "expUA": "'Look for' не розділяється, тому 'for' стоїть перед додатком 'his car'."
  },
  {
    "level": "A1",
    "sentenceType": "SOCIAL",
    "category": "1. Nesne Almayanlar - Kapanmak (close down)",
    "tr": "Mağaza akşamları kapanır.",
    "ua": "Магази́н зачиня́ється вве́чері.",
    "uaPron": "mahaZIN zaçıNYAyetsya VVEçeri",
    "correctIndex": 3,
    "options": [
      {
        "en": "The store closes up in the evening.",
        "pron": "dı stoor KLOUzız ap in dı İİVning",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir dükkânın veya işletmenin gün sonunda kapanması için 'close down' kullanılır."
      },
      {
        "en": "The store close down in the evening.",
        "pron": "dı stoor klouz daun in dı İİVning",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'The store' tekil özne olduğu için fiil '-s' takısı alır ('closes down')."
      },
      {
        "en": "The store closes down it in the evening.",
        "pron": "dı stoor KLOUzız daun it in dı İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'close down' burada öznenin kendi kapanmasını anlatır, 'it' almaz."
      },
      {
        "en": "The store closes down in the evening.",
        "pron": "dı stoor KLOUzız daun in dı İİVning",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "The store closes out in the evening.",
        "pron": "dı stoor KLOUzız aut in dı İİVning",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Mağazanın kapanması anlamı 'close down' ile kurulur."
      }
    ],
    "expTR": "'Close down' (kapanmak) burada nesne almayan bir deyimsel fiil olarak kullanılmıştır.",
    "expEN": "'Close down' is used intransitively here to mean the store shuts for the day.",
    "expUA": "'Close down' (зачинятися) тут вживається без прямого додатка."
  },
  {
    "level": "A1",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Dışarı Çıkmak (come out)",
    "tr": "Kedi odadan dışarı çıkıyor.",
    "ua": "Кіт вихо́дить із кімна́ти.",
    "uaPron": "kit vıHOdıt iz kimNAtı",
    "correctIndex": 1,
    "options": [
      {
        "en": "The cat come out of the room.",
        "pron": "dı ket kam aut ov dı ruum",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'The cat' tekil özne olduğu için fiil '-s' takısı alır ('comes out')."
      },
      {
        "en": "The cat comes out of the room.",
        "pron": "dı ket kamz aut ov dı ruum",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "The cat comes in of the room.",
        "pron": "dı ket kamz in ov dı ruum",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'come in' içeri girmek demektir; dışarı çıkmak 'come out'tur."
      },
      {
        "en": "The cat comes out it of the room.",
        "pron": "dı ket kamz aut it ov dı ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'come out' nesne almayan bir deyimsel fiildir; 'it' eklenmez."
      },
      {
        "en": "The cat comes off of the room.",
        "pron": "dı ket kamz of ov dı ruum",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir odadan dışarı çıkmak anlamı 'come out' ile kurulur."
      }
    ],
    "expTR": "'Come out' (dışarı çıkmak) nesne almayan bir deyimsel fiildir.",
    "expEN": "'Come out' is an intransitive phrasal verb meaning to leave a room or space.",
    "expUA": "'Come out' (виходити назовні) не потребує прямого додатка."
  },
  {
    "level": "A1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Not Almak / Yazmak (write down)",
    "tr": "Lütfen onları kitabına (defterine) yaz.",
    "ua": "Будь ла́ска, запиши́ їх у свою́ кни́гу.",
    "uaPron": "bud LASka, zapıŞI yih u svoYU KNIhu",
    "correctIndex": 3,
    "options": [
      {
        "en": "Please write down them in your book.",
        "pron": "pliiz rayt daun dem in yor buk",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde nesne çoğul zamir ('them') olduğunda sona atılamaz; ortaya gelmelidir ('write them down')."
      },
      {
        "en": "Please writes them down in your book.",
        "pron": "pliiz rayts dem daun in yor buk",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Emir cümlelerinde fiil her zaman yalın halde kullanılır ('write')."
      },
      {
        "en": "Please write them off in your book.",
        "pron": "pliiz rayt dem of in yor buk",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir bilgiyi kağıda/kitaba not etmek için 'write down' kullanılır."
      },
      {
        "en": "Please write them down in your book.",
        "pron": "pliiz rayt dem daun in yor buk",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "Please write they down in your book.",
        "pron": "pliiz rayt dey daun in yor buk",
        "tag": "Zamir Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Fiilden sonra özne zamiri ('they') değil, nesne zamiri ('them') kullanılmalıdır."
      }
    ],
    "expTR": "'Write down' bölünebilen bir fiildir; çoğul zamir ('them') mutlaka ortaya gelir: 'write them down'.",
    "expEN": "'Write down' is separable, so the object pronoun 'them' must go in the middle.",
    "expUA": "'Write down' — роздільне дієслово, тому займенник 'them' ставиться посередині."
  },
  {
    "level": "A1",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - İçeri Yürümek (walk in)",
    "tr": "Öğretmen bugün sınıfa içeri yürüyor (giriyor).",
    "ua": "Вчи́тель сього́дні захо́дить у клас.",
    "uaPron": "VÇItel syoHODni zaHOdıt u klas",
    "correctIndex": 0,
    "options": [
      {
        "en": "The teacher walks in the class today.",
        "pron": "dı Tİİçır vooks in dı klas tuDEY",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "The teacher walk in the class today.",
        "pron": "dı Tİİçır vook in dı klas tuDEY",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'The teacher' tekil özne olduğu için fiil '-s' takısı alır ('walks in')."
      },
      {
        "en": "The teacher walks out the class today.",
        "pron": "dı Tİİçır vooks aut dı klas tuDEY",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'walk out' dışarı çıkmak demektir; içeri girmek 'walk in'dir."
      },
      {
        "en": "The teacher walks in it the class today.",
        "pron": "dı Tİİçır vooks in it dı klas tuDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'walk in' buraya fazladan 'it' zamiri almaz."
      },
      {
        "en": "The teacher walks off the class today.",
        "pron": "dı Tİİçır vooks of dı klas tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "İçeri doğru yürümek anlamı 'walk in' ile kurulur."
      }
    ],
    "expTR": "'Walk in' (içeri girmek / yürümek) nesne almayan hareket bildiren bir kalıptır.",
    "expEN": "'Walk in' is an intransitive phrasal verb describing walking inside.",
    "expUA": "'Walk in' (заходити всередину) не потребує прямого додатка."
  },
  {
    "level": "A1",
    "sentenceType": "SOCIAL",
    "category": "3. Bölünemeyenler - Aramak (look for)",
    "tr": "Bugün çantanı mı arıyorsun?",
    "ua": "Ти сього́дні шука́єш свою́ су́мку?",
    "uaPron": "tı syoHODni şuKAyeş svoYU SUMku",
    "correctIndex": 4,
    "options": [
      {
        "en": "Do you look your bag for today?",
        "pron": "duu yuu luk yor beg for tuDEY",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "'look for' bölünemeyen bir deyimsel fiildir; nesne ('your bag') araya giremez."
      },
      {
        "en": "Does you look for your bag today?",
        "pron": "daz yuu luk for yor beg tuDEY",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'you' öznesiyle soru sorarken 'Does' değil 'Do' kullanılır."
      },
      {
        "en": "Do you look at your bag today?",
        "pron": "duu yuu luk et yor beg tuDEY",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look at' bakmak demektir; aramak anlamı 'look for' ile verilir."
      },
      {
        "en": "Do you looking for your bag today?",
        "pron": "duu yuu LUking for yor beg tuDEY",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'Do' yardımcı fiilinden sonra ana fiil '-ing' almaz, yalın kalır ('look')."
      },
      {
        "en": "Do you look for your bag today?",
        "pron": "duu yuu luk for yor beg tuDEY",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Look for' (aramak) bölünemeyen bir fiildir; nesne ('your bag') mutlaka 'for' edatından sonra gelir.",
    "expEN": "'Look for' is inseparable, so 'your bag' must follow 'for'.",
    "expUA": "'Look for' не розділяється, тому 'your bag' стоїть після 'for'."
  },
  {
    "level": "A1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - İçip Bitirmek (drink up)",
    "tr": "Çocuk onu her sabah içip bitirir.",
    "ua": "Дити́на випива́є це до кінця́ щора́нку.",
    "uaPron": "dıTIna vıpıVAye tse do kinTSYA şçoRANku",
    "correctIndex": 2,
    "options": [
      {
        "en": "The child drinks up it every morning.",
        "pron": "dı çayld drinks ap it EVri MOORning",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('drinks it up')."
      },
      {
        "en": "The child drink it up every morning.",
        "pron": "dı çayld drink it ap EVri MOORning",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'The child' tekil özne olduğu için fiil '-s' takısı alır ('drinks')."
      },
      {
        "en": "The child drinks it up every morning.",
        "pron": "dı çayld drinks it ap EVri MOORning",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "The child drinks it off every morning.",
        "pron": "dı çayld drinks it of EVri MOORning",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bardağı veya içeceği son damlasına kadar bitirmek 'drink up' ile ifade edilir."
      },
      {
        "en": "The child drinks it out every morning.",
        "pron": "dı çayld drinks it aut EVri MOORning",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Doğru deyimsel fiil 'drink up'tır."
      }
    ],
    "expTR": "'Drink up' (içip bitirmek) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya yerleşir.",
    "expEN": "'Drink up' is separable, so the object pronoun 'it' goes between 'drinks' and 'up'.",
    "expUA": "'Drink up' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "A1",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - İçeri Girmek (go in)",
    "tr": "Onlar her akşam eve içeri girerler.",
    "ua": "Вони́ захо́дять у буди́нок щове́чора.",
    "uaPron": "voNI zaHOdyat u buDInok şçoVEçora",
    "correctIndex": 1,
    "options": [
      {
        "en": "They goes in the house every evening.",
        "pron": "dey gouz in dı haus EVri İİVning",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'They' çoğul özne olduğu için fiil '-es' takısı almaz ('go in')."
      },
      {
        "en": "They go in the house every evening.",
        "pron": "dey gou in dı haus EVri İİVning",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "They go out the house every evening.",
        "pron": "dey gou aut dı haus EVri İİVning",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'go out' dışarı çıkmak demektir; içeri girmek 'go in'dir."
      },
      {
        "en": "They go in it the house every evening.",
        "pron": "dey gou in it dı haus EVri İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'go in' burada fazladan 'it' zamiri almaz."
      },
      {
        "en": "They went in the house every evening.",
        "pron": "dey vent in dı haus EVri İİVning",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'every evening' geniş zaman bildirdiği için geçmiş zaman ('went') kullanılmaz."
      }
    ],
    "expTR": "'Go in' (içeri girmek) nesne almayan ve edatı bitişik yazılan bir deyimsel fiildir.",
    "expEN": "'Go in' is an intransitive phrasal verb meaning to enter.",
    "expUA": "'Go in' (заходити всередину) не потребує прямого додатка."
  },
  {
    "level": "A1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Telefonla Aramak (call up)",
    "tr": "Akşamları onu (kız arkadaşımı/kardeşimi) telefonla ararım.",
    "ua": "Уве́чері я телефо́ную їй.",
    "uaPron": "uVEçeri ya teleFOnuyu yiy",
    "correctIndex": 4,
    "options": [
      {
        "en": "I call up her in the evening.",
        "pron": "ay kool ap hör in dı İİVning",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('her') edattan sonra sona atılamaz; ortaya gelmelidir ('call her up')."
      },
      {
        "en": "I calls her up in the evening.",
        "pron": "ay koolz hör ap in dı İİVning",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'I' öznesiyle fiil '-s' takısı almaz ('call')."
      },
      {
        "en": "I call she up in the evening.",
        "pron": "ay kool şii ap in dı İİVning",
        "tag": "Zamir Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Fiilden sonra özne zamiri ('she') değil, nesne zamiri ('her') kullanılır."
      },
      {
        "en": "I call her off in the evening.",
        "pron": "ay kool hör of in dı İİVning",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "'call off' iptal etmek demektir; telefonla aramak 'call up'tır."
      },
      {
        "en": "I call her up in the evening.",
        "pron": "ay kool hör ap in dı İİVning",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Call up' (telefonla aramak) bölünebilen bir fiildir; zamir ('her') mutlaka ortaya girer: 'call her up'.",
    "expEN": "'Call up' is separable, so the object pronoun 'her' goes between 'call' and 'up'.",
    "expUA": "'Call up' — роздільне дієслово, тому займенник 'her' ставиться посередині."
  },
  {
    "level": "A1",
    "sentenceType": "SOCIAL",
    "category": "3. Bölünemeyenler - Bakmak / İlgilenmek (look after)",
    "tr": "Kız kardeşim bugün çocuğa bakıyor.",
    "ua": "Моя́ сестра́ сього́дні догляда́є за дити́ною.",
    "uaPron": "moYA sestRA syoHODni dohlyaDAye za dıTInoyu",
    "correctIndex": 0,
    "options": [
      {
        "en": "My sister looks after the child today.",
        "pron": "may SİStır luks AFtır dı çayld tuDEY",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "My sister looks the child after today.",
        "pron": "may SİStır luks dı çayld AFtır tuDEY",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "'look after' bölünemeyen bir fiildir; nesne ('the child') araya giremez."
      },
      {
        "en": "My sister look after the child today.",
        "pron": "may SİStır luk AFtır dı çayld tuDEY",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'My sister' tekil özne olduğu için 'looks after' kullanılmalıdır."
      },
      {
        "en": "My sister looks for the child today.",
        "pron": "may SİStır luks for dı çayld tuDEY",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look for' aramak demektir; çocuğa göz kulak olmak 'look after'dır."
      },
      {
        "en": "My sister looks at the child today.",
        "pron": "may SİStır luks et dı çayld tuDEY",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look at' sadece bakmak demektir; bakımını üstlenmek 'look after'dır."
      }
    ],
    "expTR": "'Look after' (bakmak, ilgilenmek) bölünemeyen bir fiildir; nesne daima 'after' edatından sonra gelir.",
    "expEN": "'Look after' is inseparable; the object must always come after 'after'.",
    "expUA": "'Look after' (доглядати) не розділяється; додаток завжди стоїть після 'after'."
  },
  {
    "level": "A1",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Koşarak Dönmek (run back)",
    "tr": "Köpek eve doğru geri koşuyor.",
    "ua": "Соба́ка біжи́ть наза́д до буди́нку.",
    "uaPron": "soBAka biJIT naZAD do buDINku",
    "correctIndex": 3,
    "options": [
      {
        "en": "The dog run back to the house.",
        "pron": "dı dog ran bek tu dı haus",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'The dog' tekil özne olduğu için fiil '-s' takısı alır ('runs back')."
      },
      {
        "en": "The dog runs back it to the house.",
        "pron": "dı dog ranz bek it tu dı haus",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'run back' nesne almayan bir fiildir; 'it' eklenmez."
      },
      {
        "en": "The dog runs out to the house.",
        "pron": "dı dog ranz aut tu dı haus",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Geri dönmek için 'run out' değil 'run back' kullanılır."
      },
      {
        "en": "The dog runs back to the house.",
        "pron": "dı dog ranz bek tu dı haus",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "The dog runs off to the house.",
        "pron": "dı dog ranz of tu dı haus",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Geldiği yere geri koşmak anlamı 'run back' ile kurulur."
      }
    ],
    "expTR": "'Run back' (koşarak geri dönmek) nesne almayan bir deyimsel fiildir.",
    "expEN": "'Run back' is an intransitive phrasal verb meaning to return quickly on foot.",
    "expUA": "'Run back' (бігти назад) не потребує прямого додатка."
  },
  {
    "level": "A1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Temizlemek / Toplamak (clean up)",
    "tr": "Biz mutfakta onları temizleriz.",
    "ua": "Ми прибира́ємо їх на ку́хні.",
    "uaPron": "mı prıbıRAyemo yih na KUHni",
    "correctIndex": 2,
    "options": [
      {
        "en": "We clean up them in the kitchen.",
        "pron": "vii kliin ap dem in dı Kİçın",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('them') edattan sonra sona atılamaz; ortaya gelmelidir ('clean them up')."
      },
      {
        "en": "We cleans them up in the kitchen.",
        "pron": "vii kliinz dem ap in dı Kİçın",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'We' çoğul özne olduğu için fiil '-s' takısı almaz ('clean')."
      },
      {
        "en": "We clean them up in the kitchen.",
        "pron": "vii kliin dem ap in dı Kİçın",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "We clean they up in the kitchen.",
        "pron": "vii kliin dey ap in dı Kİçın",
        "tag": "Zamir Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Fiilden sonra özne zamiri ('they') değil, nesne zamiri ('them') kullanılmalıdır."
      },
      {
        "en": "We clean them off in the kitchen.",
        "pron": "vii kliin dem of in dı Kİçın",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Eşyaları toplayıp temizlemek için 'clean up' kullanılır."
      }
    ],
    "expTR": "'Clean up' bölünebilen bir fiildir; çoğul zamir ('them') mutlaka ortaya girer: 'clean them up'.",
    "expEN": "'Clean up' is separable, so the pronoun 'them' must be placed in the middle.",
    "expUA": "'Clean up' — роздільне дієслово, тому займенник 'them' ставиться посередині."
  },
  {
    "level": "A1",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Dışarı Yürümek (walk out)",
    "tr": "Doktor akşamları hastaneden dışarı yürür (çıkar).",
    "ua": "Лі́кар уве́чері вихо́дить із ліка́рні.",
    "uaPron": "Lİkar uVEçeri vıHOdıt iz liKARni",
    "correctIndex": 2,
    "options": [
      {
        "en": "The doctor walk out of the hospital.",
        "pron": "dı DOKtır vook aut ov dı HOSpitıl",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'The doctor' tekil özne olduğu için fiil '-s' takısı alır ('walks out')."
      },
      {
        "en": "The doctor walks in of the hospital.",
        "pron": "dı DOKtır vooks in ov dı HOSpitıl",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'walk in' içeri yürümek demektir; binadan dışarı çıkmak 'walk out'tur."
      },
      {
        "en": "The doctor walks out of the hospital.",
        "pron": "dı DOKtır vooks aut ov dı HOSpitıl",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "The doctor walks out it of the hospital.",
        "pron": "dı DOKtır vooks aut it ov dı HOSpitıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'walk out' nesne almayan bir deyimsel fiildir; sonuna 'it' eklenmez."
      },
      {
        "en": "The doctor walks off of the hospital.",
        "pron": "dı DOKtır vooks of ov dı HOSpitıl",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir binadan dışarı yürüyerek çıkmak anlamı 'walk out' ile kurulur."
      }
    ],
    "expTR": "'Walk out' (yürüyerek dışarı çıkmak) nesne almayan bir deyimsel fiildir.",
    "expEN": "'Walk out' is an intransitive phrasal verb meaning to leave a building on foot.",
    "expUA": "'Walk out' (виходити пішки назовні) не потребує прямого додатка."
  },
  {
    "level": "A1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Yiyip Bitirmek (eat up)",
    "tr": "Biz kahvaltıda onları (ekmekleri/elmaları) yiyip bitiririz.",
    "ua": "Ми з'їда́ємо їх до кінця́ за сніда́нком.",
    "uaPron": "mı zyidAyemo yih do kinTSYA za sniDANkom",
    "correctIndex": 0,
    "options": [
      {
        "en": "We eat them up at breakfast.",
        "pron": "vii iit dem ap et BREKfıst",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "We eat up them at breakfast.",
        "pron": "vii iit ap dem et BREKfıst",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('them') edattan sonra sona atılamaz; ortaya gelmelidir ('eat them up')."
      },
      {
        "en": "We eats them up at breakfast.",
        "pron": "vii iits dem ap et BREKfıst",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'We' çoğul özne olduğu için fiil '-s' takısı almaz ('eat')."
      },
      {
        "en": "We eat they up at breakfast.",
        "pron": "vii iit dey ap et BREKfıst",
        "tag": "Zamir Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Fiilden sonra özne zamiri ('they') değil, nesne zamiri ('them') kullanılmalıdır."
      },
      {
        "en": "We eat them off at breakfast.",
        "pron": "vii iit dem of et BREKfıst",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Yiyecekleri tamamen bitirmek için 'eat up' kullanılır."
      }
    ],
    "expTR": "'Eat up' bölünebilen bir fiildir; çoğul zamir ('them') mutlaka ortaya gelir: 'eat them up'.",
    "expEN": "'Eat up' is separable, so the pronoun 'them' must be placed in the middle.",
    "expUA": "'Eat up' — роздільне дієслово, тому займенник 'them' ставиться посередині."
  },
  {
    "level": "A1",
    "sentenceType": "SOCIAL",
    "category": "3. Bölünemeyenler - Aramak (look for)",
    "tr": "Kedi mutfakta suyunu arıyor.",
    "ua": "Кіт шука́є свою́ во́ду на ку́хні.",
    "uaPron": "kit şuKAye svoYU VOdu na KUHni",
    "correctIndex": 4,
    "options": [
      {
        "en": "The cat looks its water for in the kitchen.",
        "pron": "dı ket luks its VOtır for in dı Kİçın",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "'look for' bölünemeyen bir deyimsel fiildir; nesne ('its water') araya giremez."
      },
      {
        "en": "The cat look for its water in the kitchen.",
        "pron": "dı ket luk for its VOtır in dı Kİçın",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'The cat' tekil özne olduğu için fiil '-s' takısı alır ('looks for')."
      },
      {
        "en": "The cat looks at its water in the kitchen.",
        "pron": "dı ket luks et its VOtır in dı Kİçın",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look at' bakmak demektir; suyunu aramak için 'look for' kullanılır."
      },
      {
        "en": "The cat looks after its water in the kitchen.",
        "pron": "dı ket luks AFtır its VOtır in dı Kİçın",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look after' birine bakmak/ilgilenmek demektir; aramak 'look for'dur."
      },
      {
        "en": "The cat looks for its water in the kitchen.",
        "pron": "dı ket luks for its VOtır in dı Kİçın",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Look for' (aramak) bölünemeyen bir fiildir; nesne ('its water') mutlaka 'for' edatından sonra gelir.",
    "expEN": "'Look for' is inseparable, so the object 'its water' must follow 'for'.",
    "expUA": "'Look for' не розділяється, тому додаток 'its water' стоїть після 'for'."
  },
  {
    "level": "A1",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Uyanmak (wake up)",
    "tr": "Sen sabah saat kaçta (ne zaman) uyanırsın?",
    "ua": "Коли́ ти прокида́єшся вра́нці?",
    "uaPron": "koLI tı prokıDAyeşsya VRANtsi",
    "correctIndex": 1,
    "options": [
      {
        "en": "When does you wake up in the morning?",
        "pron": "ven daz yuu veyk ap in dı MOORning",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'you' öznesiyle soru sorarken 'does' değil 'do' yardımcı fiili kullanılır."
      },
      {
        "en": "When do you wake up in the morning?",
        "pron": "ven duu yuu veyk ap in dı MOORning",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "When do you wake on in the morning?",
        "pron": "ven duu yuu veyk on in dı MOORning",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Uyanmak anlamı 'wake up' ile kurulur, 'wake on' ile değil."
      },
      {
        "en": "When you wake up in the morning?",
        "pron": "ven yuu veyk ap in dı MOORning",
        "tag": "Soru Hali",
        "tagClass": "pv-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında özneden önce 'do' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "When do you waking up in the morning?",
        "pron": "ven duu yuu VEYking ap in dı MOORning",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'do' yardımcı fiilinden sonra ana fiil '-ing' almaz, yalın kalır ('wake up')."
      }
    ],
    "expTR": "'Wake up' (uyanmak) nesne almayan bir deyimsel fiildir ve Wh- sorularında edatı sonda kalır.",
    "expEN": "'Wake up' is an intransitive phrasal verb; 'up' stays immediately after 'wake'.",
    "expUA": "'Wake up' (прокидатися) не потребує додатка."
  },
  {
    "level": "A1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Kitapta Aramak (look up)",
    "tr": "Öğretmen dün ona kitapta baktı (araştırdı).",
    "ua": "Вчи́тель учо́ра подиви́вся це в кни́зі.",
    "uaPron": "VÇItel uÇOra podıVIVsya tse v KNIzi",
    "correctIndex": 3,
    "options": [
      {
        "en": "The teacher looked up it in the book.",
        "pron": "dı Tİİçır lukt ap it in dı buk",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Zamir ('it') bölünebilen fiillerde edattan sonra sona atılamaz; ortaya gelmelidir ('looked it up')."
      },
      {
        "en": "The teacher look it up in the book yesterday.",
        "pron": "dı Tİİçır luk it ap in dı buk YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmiş zaman eylemi için ana fiil '-ed' almalıdır ('looked')."
      },
      {
        "en": "The teacher looked it out in the book.",
        "pron": "dı Tİİçır lukt it aut in dı buk",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Kitapta bilgi veya kelime arayıp bulmak 'look up' ile ifade edilir."
      },
      {
        "en": "The teacher looked it up in the book.",
        "pron": "dı Tİİçır lukt it ap in dı buk",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "The teacher looked it off in the book.",
        "pron": "dı Tİİçır lukt it of in dı buk",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Doğru deyimsel fiil 'look up'tır."
      }
    ],
    "expTR": "'Look up' bölünebilen bir fiildir; zaman eki ana fiile ('looked') gelir ve zamir ('it') ortaya yerleşir.",
    "expEN": "'Look up' is separable; tense goes on 'looked' and the pronoun 'it' goes in the middle.",
    "expUA": "'Look up' — роздільне дієслово; час змінює 'looked', а займенник 'it' стоїть посередині."
  },
  {
    "level": "A1",
    "sentenceType": "SOCIAL",
    "category": "1. Nesne Almayanlar - Oturmak (sit down)",
    "tr": "Kız kardeşim masada sandalyeye oturuyor.",
    "ua": "Моя́ сестра́ сіда́є за стіл.",
    "uaPron": "moYA sestRA siDAye za stil",
    "correctIndex": 0,
    "options": [
      {
        "en": "My sister sits down at the table.",
        "pron": "may SİStır sits daun et dı TEYbıl",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "My sister sit down at the table.",
        "pron": "may SİStır sit daun et dı TEYbıl",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'My sister' tekil özne olduğu için fiil '-s' takısı alır ('sits down')."
      },
      {
        "en": "My sister sits up at the table.",
        "pron": "may SİStır sits ap et dı TEYbıl",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Oturmak için 'sit up' değil 'sit down' kullanılır."
      },
      {
        "en": "My sister sits down it at the table.",
        "pron": "may SİStır sits daun it et dı TEYbıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'sit down' nesne almayan bir deyimsel fiildir; sonuna 'it' eklenmez."
      },
      {
        "en": "My sister sits off at the table.",
        "pron": "may SİStır sits of et dı TEYbıl",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Doğru deyimsel fiil 'sit down'dır."
      }
    ],
    "expTR": "'Sit down' (oturmak) nesne almayan bir deyimsel fiildir.",
    "expEN": "'Sit down' is an intransitive phrasal verb taking no direct object.",
    "expUA": "'Sit down' (сідати) не потребує прямого додатка."
  },
  {
    "level": "A1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Geri Ödemek (pay back)",
    "tr": "Onlar dün parayı (onu) bana geri ödediler.",
    "ua": "Вони́ вчо́ра поверну́ли мені́ їх (гро́ші).",
    "uaPron": "voNI VÇOra poverNULı meNİ yih (HROşi)",
    "correctIndex": 4,
    "options": [
      {
        "en": "They paid back it to me yesterday.",
        "pron": "dey peyd bek it tu mii YEStırdey",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('paid it back')."
      },
      {
        "en": "They payed it back to me yesterday.",
        "pron": "dey peyd it bek tu mii YEStırdey",
        "tag": "Yazım / Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'pay' düzensiz bir fiildir; geçmiş zaman yazımı 'payed' değil 'paid'dir."
      },
      {
        "en": "They pay it back to me yesterday.",
        "pron": "dey pey it bek tu mii YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'yesterday' geçmiş zaman bildirdiği için 'paid' kullanılmalıdır."
      },
      {
        "en": "They paid it off to me yesterday.",
        "pron": "dey peyd it of tu mii YEStırdey",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir kişiye borcu geri ödemek için 'pay back' kullanılır."
      },
      {
        "en": "They paid it back to me yesterday.",
        "pron": "dey peyd it bek tu mii YEStırdey",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Pay back' bölünebilir; 'pay' fiilinin geçmiş hali 'paid'dir ve zamir ('it') ortaya yerleşir.",
    "expEN": "'Pay back' is separable; the past form is 'paid' and 'it' goes in the middle.",
    "expUA": "'Pay back' — роздільне дієслово; минулий час — 'paid', а займенник 'it' ставиться посередині."
  },
  {
    "level": "A1",
    "sentenceType": "TRAVEL",
    "category": "3. Bölünemeyenler - Aramak (look for)",
    "tr": "Erkek kardeşim bugün arabasını mı arıyor?",
    "ua": "Мій брат сього́дні шука́є свою́ маши́ну?",
    "uaPron": "miy brat syoHODni şuKAye svoYU maŞInu",
    "correctIndex": 2,
    "options": [
      {
        "en": "Does my brother look his car for today?",
        "pron": "daz may BRAadır luk hiz kaar for tuDEY",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "'look for' bölünemeyen bir fiildir; nesne ('his car') araya giremez."
      },
      {
        "en": "Do my brother look for his car today?",
        "pron": "duu may BRAadır luk for hiz kaar tuDEY",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'my brother' tekil özne olduğu için soru 'Does' ile başlamalıdır."
      },
      {
        "en": "Does my brother look for his car today?",
        "pron": "daz may BRAadır luk for hiz kaar tuDEY",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "Does my brother looks for his car today?",
        "pron": "daz may BRAadır luks for hiz kaar tuDEY",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'Does' yardımcı fiili varken ana fiil '-s' takısı almaz ('look')."
      },
      {
        "en": "Does my brother look at his car today?",
        "pron": "daz may BRAadır luk et hiz kaar tuDEY",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look at' bakmak demektir; aramak için 'look for' kullanılır."
      }
    ],
    "expTR": "'Look for' bölünemeyen bir deyimsel fiildir; nesne ('his car') mutlaka 'for' edatından sonra gelir.",
    "expEN": "'Look for' is inseparable, so 'his car' must follow 'for'.",
    "expUA": "'Look for' не розділяється, тому 'his car' стоїть після 'for'."
  },
  {
    "level": "A1",
    "sentenceType": "SOCIAL",
    "category": "1. Nesne Almayanlar - Dışarıda Yemek (eat out)",
    "tr": "Babam bugün akşam yemeğinde dışarıda yemek yiyor.",
    "ua": "Мій та́то сього́дні вече́ряє поза́ до́мом.",
    "uaPron": "miy TAto syoHODni veÇEryaye poZA DOmom",
    "correctIndex": 1,
    "options": [
      {
        "en": "My father eat out at dinner today.",
        "pron": "may FAadır iit aut et Dİnır tuDEY",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'My father' tekil özne olduğu için fiil '-s' takısı alır ('eats out')."
      },
      {
        "en": "My father eats out at dinner today.",
        "pron": "may FAadır iits aut et Dİnır tuDEY",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "My father eats up at dinner today.",
        "pron": "may FAadır iits ap et Dİnır tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "'eat up' yemeği sonuna kadar bitirmek demektir; dışarıda yemek 'eat out'tur."
      },
      {
        "en": "My father eats out it at dinner today.",
        "pron": "may FAadır iits aut it et Dİnır tuDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'eat out' nesne almayan bir deyimsel fiildir; sonuna 'it' eklenmez."
      },
      {
        "en": "My father eats in at dinner today.",
        "pron": "may FAadır iits in et Dİnır tuDEY",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'eat in' evde yemek yemek demektir; dışarıda yemek 'eat out'tur."
      }
    ],
    "expTR": "'Eat out' (dışarıda yemek) nesne almayan bir deyimsel fiildir.",
    "expEN": "'Eat out' is an intransitive phrasal verb meaning to dine outside the home.",
    "expUA": "'Eat out' (їсти поза домом) не потребує прямого додатка."
  },
  {
    "level": "A1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Yıkamak (wash up)",
    "tr": "Annem dün mutfakta onları yıkadı.",
    "ua": "Моя́ ма́ма вчо́ра поми́ла їх на ку́хні.",
    "uaPron": "moYA MAma VÇOra poMIla yih na KUHni",
    "correctIndex": 3,
    "options": [
      {
        "en": "My mother washed up them in the kitchen.",
        "pron": "may MAadır voşt ap dem in dı Kİçın",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('them') edattan sonra sona atılamaz; ortaya gelmelidir ('washed them up')."
      },
      {
        "en": "My mother wash them up in the kitchen.",
        "pron": "may MAadır voş dem ap in dı Kİçın",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmiş zaman eylemi için ana fiil '-ed' almalıdır ('washed')."
      },
      {
        "en": "My mother washed them off in the kitchen.",
        "pron": "may MAadır voşt dem of in dı Kİçın",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Mutfakta bulaşıkları yıkamak anlamı 'wash up' ile kurulur."
      },
      {
        "en": "My mother washed them up in the kitchen.",
        "pron": "may MAadır voşt dem ap in dı Kİçın",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "My mother washed they up in the kitchen.",
        "pron": "may MAadır voşt dey ap in dı Kİçın",
        "tag": "Zamir Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Fiilden sonra özne zamiri ('they') değil, nesne zamiri ('them') kullanılmalıdır."
      }
    ],
    "expTR": "'Wash up' (yıkamak) bölünebilen bir fiildir; zamir ('them') mutlaka ortaya girer: 'washed them up'.",
    "expEN": "'Wash up' is separable, so the pronoun 'them' must be placed in the middle.",
    "expUA": "'Wash up' — роздільне дієслово, тому займенник 'them' ставиться посередині."
  },
  {
    "level": "A1",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Geri Dönmek (go back)",
    "tr": "Ben akşam eve geri dönerim.",
    "ua": "Я поверта́юся додо́му вве́чері.",
    "uaPron": "ya poverTAyusya doDOmu VVEçeri",
    "correctIndex": 4,
    "options": [
      {
        "en": "I goes back home in the evening.",
        "pron": "ay gouz bek houm in dı İİVning",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'I' öznesiyle fiil '-es' takısı almaz ('go back')."
      },
      {
        "en": "I go out home in the evening.",
        "pron": "ay gou aut houm in dı İİVning",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'go out' dışarı çıkmak demektir; eve geri dönmek 'go back'tir."
      },
      {
        "en": "I go back it home in the evening.",
        "pron": "ay gou bek it houm in dı İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'go back' nesne almayan bir deyimsel fiildir; 'it' eklenmez."
      },
      {
        "en": "I go off home in the evening.",
        "pron": "ay gou of houm in dı İİVning",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Geldiği yere geri gitmek/dönmek anlamı 'go back' ile kurulur."
      },
      {
        "en": "I go back home in the evening.",
        "pron": "ay gou bek houm in dı İİVning",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Go back' (geri gitmek / dönmek) nesne almayan bir deyimsel fiildir.",
    "expEN": "'Go back' is an intransitive phrasal verb meaning to return.",
    "expUA": "'Go back' (повертатися) не потребує прямого додатка."
  },
  {
    "level": "A1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Sesli Okumak (read out)",
    "tr": "Öğretmen dün onu sınıfta sesli okudu.",
    "ua": "Вчи́тель учо́ра прочита́в це вго́лос у кла́сі.",
    "uaPron": "VÇItel uÇOra proçıTAV tse VHOlos u KLAsi",
    "correctIndex": 1,
    "options": [
      {
        "en": "The teacher read out it in class.",
        "pron": "dı Tİİçır red aut it in klas",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('read it out')."
      },
      {
        "en": "The teacher read it out in class.",
        "pron": "dı Tİİçır red it aut in klas",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "The teacher readed it out in class.",
        "pron": "dı Tİİçır Rİİdıd it aut in klas",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'read' düzensiz bir fiildir; geçmiş zaman yazımı 'readed' değil 'read' (telaffuzu: red) olur."
      },
      {
        "en": "The teacher read it off in class.",
        "pron": "dı Tİİçır red it of in klas",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir yazıyı başkalarının duyması için yüksek sesle okumak 'read out'tur."
      },
      {
        "en": "The teacher read it down in class.",
        "pron": "dı Tİİçır red it daun in klas",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Doğru deyimsel fiil 'read out' kalıbıdır."
      }
    ],
    "expTR": "'Read out' (sesli okumak) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'read it out'.",
    "expEN": "'Read out' is separable, so the pronoun 'it' must be placed in the middle.",
    "expUA": "'Read out' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "A1",
    "sentenceType": "SOCIAL",
    "category": "3. Bölünemeyenler - Bakmak / İlgilenmek (look after)",
    "tr": "Annem bugün kediye bakıyor (ilgileniyor).",
    "ua": "Моя́ ма́ма сього́дні догляда́є за кото́м.",
    "uaPron": "moYA MAma syoHODni dohlyaDAye za koTOM",
    "correctIndex": 3,
    "options": [
      {
        "en": "My mother looks the cat after.",
        "pron": "may MAadır luks dı ket AFtır",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "'look after' bölünemeyen bir fiildir; nesne ('the cat') araya giremez."
      },
      {
        "en": "My mother look after the cat.",
        "pron": "may MAadır luk AFtır dı ket",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'My mother' tekil özne olduğu için fiil '-s' takısı alır ('looks after')."
      },
      {
        "en": "My mother looks for the cat.",
        "pron": "may MAadır luks for dı ket",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look for' aramak demektir; kediye bakmak/ilgilenmek 'look after'dır."
      },
      {
        "en": "My mother looks after the cat.",
        "pron": "may MAadır luks AFtır dı ket",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "My mother looks at the cat.",
        "pron": "may MAadır luks et dı ket",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look at' sadece gözle bakmak demektir; bakımını üstlenmek 'look after'dır."
      }
    ],
    "expTR": "'Look after' (bakmak, ilgilenmek) bölünemeyen bir fiildir; nesne ('the cat') daima edattan sonra gelir.",
    "expEN": "'Look after' is inseparable; the object must always come after 'after'.",
    "expUA": "'Look after' (доглядати) не розділяється; додаток завжди стоїть після 'after'."
  },
  {
    "level": "A1",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - İçeri Gelmek (come in)",
    "tr": "Arkadaşım bugün eve içeri geliyor.",
    "ua": "Мій друг сього́дні захо́дить у буди́нок.",
    "uaPron": "miy druh syoHODni zaHOdıt u buDInok",
    "correctIndex": 0,
    "options": [
      {
        "en": "My friend comes in the house today.",
        "pron": "may frend kamz in dı haus tuDEY",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "My friend come in the house today.",
        "pron": "may frend kam in dı haus tuDEY",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'My friend' tekil özne olduğu için fiil '-s' takısı alır ('comes in')."
      },
      {
        "en": "My friend comes out the house today.",
        "pron": "may frend kamz aut dı haus tuDEY",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'come out' dışarı çıkmak demektir; içeri gelmek 'come in'dir."
      },
      {
        "en": "My friend comes in it the house today.",
        "pron": "may frend kamz in it dı haus tuDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'come in' buraya fazladan 'it' zamiri almaz."
      },
      {
        "en": "My friend comes off the house today.",
        "pron": "may frend kamz of dı haus tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "İçeri girmek anlamı 'come in' ile kurulur."
      }
    ],
    "expTR": "'Come in' (içeri gelmek) nesne almayan bir deyimsel fiildir.",
    "expEN": "'Come in' is an intransitive phrasal verb meaning to enter a room or house.",
    "expUA": "'Come in' (заходити всередину) не потребує прямого додатка."
  },
  {
    "level": "A1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - İçip Bitirmek (drink up)",
    "tr": "Babam dün çayını (onu) içip bitirdi.",
    "ua": "Мій та́то вчо́ра ви́пив його́ до кінця́.",
    "uaPron": "miy TAto VÇOra VIpıv yoHO do kinTSYA",
    "correctIndex": 2,
    "options": [
      {
        "en": "My father drank up it yesterday.",
        "pron": "may FAadır drenk ap it YEStırdey",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('drank it up')."
      },
      {
        "en": "My father drinked it up yesterday.",
        "pron": "may FAadır DRİNkt it ap YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'drink' düzensiz bir fiildir; geçmiş zaman hali 'drinked' değil 'drank'tir."
      },
      {
        "en": "My father drank it up yesterday.",
        "pron": "may FAadır drenk it ap YEStırdey",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "My father drank it off yesterday.",
        "pron": "may FAadır drenk it of YEStırdey",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "İçeceği sonuna kadar bitirmek için 'drink up' kullanılır."
      },
      {
        "en": "My father drinks it up yesterday.",
        "pron": "may FAadır drinks it ap YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'yesterday' geçmiş zaman bildirdiği için 'drank it up' kullanılmalıdır."
      }
    ],
    "expTR": "'Drink up' (içip bitirmek) bölünebilir; 'drink' fiilinin geçmiş hali 'drank'tir ve zamir ('it') ortaya yerleşir.",
    "expEN": "'Drink up' is separable; the past form is 'drank' and 'it' goes in the middle.",
    "expUA": "'Drink up' — роздільне дієслово; минулий час — 'drank', а займенник 'it' ставиться посередині."
  },
  {
    "level": "A1",
    "sentenceType": "SOCIAL",
    "category": "1. Nesne Almayanlar - Ayağa Kalkmak (stand up)",
    "tr": "Doktor odada ayağa kalktı.",
    "ua": "Лі́кар встав у кімна́ті.",
    "uaPron": "Lİkar vstav u kimNAti",
    "correctIndex": 4,
    "options": [
      {
        "en": "The doctor standed up in the room.",
        "pron": "dı DOKtır STENdıd ap in dı ruum",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'stand' düzensiz bir fiildir; geçmiş zaman hali 'standed' değil 'stood'dur."
      },
      {
        "en": "The doctor stood down in the room.",
        "pron": "dı DOKtır stud daun in dı ruum",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Ayağa kalkmak için 'stood down' değil 'stood up' kullanılır."
      },
      {
        "en": "The doctor stood up it in the room.",
        "pron": "dı DOKtır stud ap it in dı ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'stand up' nesne almayan bir deyimsel fiildir; 'it' eklenmez."
      },
      {
        "en": "The doctor stood on in the room.",
        "pron": "dı DOKtır stud on in dı ruum",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Doğru deyimsel fiil 'stand up' (geçmişi 'stood up') kalıbıdır."
      },
      {
        "en": "The doctor stood up in the room.",
        "pron": "dı DOKtır stud ap in dı ruum",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Stand up' (ayağa kalkmak) nesne almayan bir fiildir ve geçmiş zamanda 'stood up' olur.",
    "expEN": "'Stand up' is an intransitive phrasal verb; its past form is 'stood up'.",
    "expUA": "'Stand up' (вставати) не потребує додатка; у минулому часі — 'stood up'."
  },
  {
    "level": "A1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Geri Aramak (call back)",
    "tr": "Kız kardeşim dün onu geri aradı.",
    "ua": "Моя́ сестра́ вчо́ра передзвони́ла йому́.",
    "uaPron": "moYA sestRA VÇOra peredzvoNIla yoMU",
    "correctIndex": 1,
    "options": [
      {
        "en": "My sister called back him yesterday.",
        "pron": "may SİStır koold bek him YEStırdey",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('him') edattan sonra sona atılamaz; ortaya gelmelidir ('called him back')."
      },
      {
        "en": "My sister called him back yesterday.",
        "pron": "may SİStır koold him bek YEStırdey",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "My sister call him back yesterday.",
        "pron": "may SİStır kool him bek YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'yesterday' geçmiş zaman bildirdiği için fiil '-ed' almalıdır ('called')."
      },
      {
        "en": "My sister called he back yesterday.",
        "pron": "may SİStır koold hii bek YEStırdey",
        "tag": "Zamir Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Fiilden sonra özne zamiri ('he') değil, nesne zamiri ('him') kullanılmalıdır."
      },
      {
        "en": "My sister called him off yesterday.",
        "pron": "may SİStır koold him of YEStırdey",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Telefonla geri aramak anlamı 'call back' ile kurulur."
      }
    ],
    "expTR": "'Call back' (geri aramak) bölünebilir; zaman eki ana fiile ('called') gelir ve zamir ('him') ortaya yerleşir.",
    "expEN": "'Call back' is separable; tense goes on 'called' and the pronoun 'him' goes in the middle.",
    "expUA": "'Call back' — роздільне дієслово; час змінює 'called', а займенник 'him' ставиться посередині."
  },
  {
    "level": "A1",
    "sentenceType": "TRAVEL",
    "category": "3. Bölünemeyenler - Aramak (look for)",
    "tr": "Onlar parkta köpeği mi arıyorlar?",
    "ua": "Вони́ шука́ють соба́ку в па́рку?",
    "uaPron": "voNI şuKAyut soBAku v PARku",
    "correctIndex": 3,
    "options": [
      {
        "en": "Do they look the dog for in the park?",
        "pron": "duu dey luk dı dog for in dı paark",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "'look for' bölünemeyen bir fiildir; nesne ('the dog') araya giremez."
      },
      {
        "en": "Does they look for the dog in the park?",
        "pron": "daz dey luk for dı dog in dı paark",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'they' çoğul özne olduğu için soru 'Does' ile değil 'Do' ile başlamalıdır."
      },
      {
        "en": "Do they look at the dog in the park?",
        "pron": "duu dey luk et dı dog in dı paark",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look at' bakmak demektir; kayıp köpeği aramak için 'look for' kullanılır."
      },
      {
        "en": "Do they look for the dog in the park?",
        "pron": "duu dey luk for dı dog in dı paark",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "Do they looking for the dog in the park?",
        "pron": "duu dey LUking for dı dog in dı paark",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'Do' yardımcı fiilinden sonra ana fiil '-ing' almaz, yalın kalır ('look')."
      }
    ],
    "expTR": "'Look for' bölünemeyen bir deyimsel fiildir; nesne ('the dog') mutlaka 'for' edatından sonra gelir.",
    "expEN": "'Look for' is inseparable, so 'the dog' must follow 'for'.",
    "expUA": "'Look for' не розділяється, тому 'the dog' стоїть після 'for'."
  },
  {
    "level": "A1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Yardım Etmek (help out)",
    "tr": "Sen mağazada bana yardım edersin.",
    "ua": "Ти допомага́єш мені́ в магази́ні.",
    "uaPron": "tı dopomaHAyeş meNİ v mahaZİni",
    "correctIndex": 0,
    "options": [
      {
        "en": "You help me out at the store.",
        "pron": "yuu help mii aut et dı stoor",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "You help out me at the store.",
        "pron": "yuu help aut mii et dı stoor",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('me') edattan sonra sona atılamaz; ortaya gelmelidir ('help me out')."
      },
      {
        "en": "You helps me out at the store.",
        "pron": "yuu helps mii aut et dı stoor",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'You' öznesiyle fiil '-s' takısı almaz ('help')."
      },
      {
        "en": "You help I out at the store.",
        "pron": "yuu help ay aut et dı stoor",
        "tag": "Zamir Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Fiilden sonra özne zamiri ('I') değil, nesne zamiri ('me') kullanılmalıdır."
      },
      {
        "en": "You help me off at the store.",
        "pron": "yuu help mii of et dı stoor",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Birine destek olmak, yardım etmek için 'help out' kalıbı kullanılır."
      }
    ],
    "expTR": "'Help out' (yardım etmek) bölünebilen bir fiildir; zamir ('me') mutlaka ortaya girer: 'help me out'.",
    "expEN": "'Help out' is separable, so the pronoun 'me' must go between 'help' and 'out'.",
    "expUA": "'Help out' — роздільне дієслово, тому займенник 'me' ставиться посередині."
  },
  {
    "level": "A1",
    "sentenceType": "SOCIAL",
    "category": "1. Nesne Almayanlar - Geç Kalkmak (sleep in)",
    "tr": "Erkek kardeşim dün evde geç kalktı.",
    "ua": "Мій брат учо́ра спав допі́зна вдо́ма.",
    "uaPron": "miy brat uÇOra spav doPİZna VDOma",
    "correctIndex": 2,
    "options": [
      {
        "en": "My brother sleeped in at home yesterday.",
        "pron": "may BRAadır SLİİpt in et houm YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'sleep' düzensiz bir fiildir; geçmiş zaman hali 'sleeped' değil 'slept'tir."
      },
      {
        "en": "My brother slept out at home yesterday.",
        "pron": "may BRAadır slept aut et houm YEStırdey",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'sleep out' dışarıda uyumak demektir; sabah geç uyanmak 'sleep in'dir."
      },
      {
        "en": "My brother slept in at home yesterday.",
        "pron": "may BRAadır slept in et houm YEStırdey",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "My brother slept in it at home yesterday.",
        "pron": "may BRAadır slept in it et houm YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'sleep in' nesne almayan bir deyimsel fiildir; 'it' eklenmez."
      },
      {
        "en": "My brother sleeps in at home yesterday.",
        "pron": "may BRAadır sliips in et houm YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'yesterday' geçmiş zaman bildirdiği için 'slept in' kullanılmalıdır."
      }
    ],
    "expTR": "'Sleep in' (geç uyanmak) nesne almayan bir fiildir ve geçmiş zamanda 'slept in' olur.",
    "expEN": "'Sleep in' is an intransitive phrasal verb; its past form is 'slept in'.",
    "expUA": "'Sleep in' (спати допізна) не потребує додатка; у минулому часі — 'slept in'."
  },
  {
    "level": "A1",
    "sentenceType": "TRAVEL",
    "category": "Yolculuk ve Havaalanı - Uçağın Kalkışı (take off)",
    "tr": "Varşova uçağımız saat kaçta kalkıyor?",
    "ua": "О ко́трій годи́ні виліта́є наш рейс до Варша́ви?",
    "uaPron": "o KOTriy hoDIni vıliTAye naş reys do varŞAvı",
    "correctIndex": 0,
    "options": [
      {
        "en": "What time does our flight to Warsaw take off?",
        "pron": "vat taym daz aur flayt tu VOORso teyk of",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "What time does our flight to Warsaw take out?",
        "pron": "vat taym daz aur flayt tu VOORso teyk aut",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "'take out' dışarı çıkarmak veya paket servis almak demektir; uçağın havalanması için 'take off' kullanılır."
      },
      {
        "en": "What time does our flight to Warsaw get off?",
        "pron": "vat taym daz aur flayt tu VOORso get of",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'get off' yolcunun otobüsten veya uçaktan inmesi demektir; uçağın kalkışı için 'take off' kullanılır."
      },
      {
        "en": "What time does our flight to Warsaw takes off?",
        "pron": "vat taym daz aur flayt tu VOORso teyks of",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Soru cümlesinde 'does' yardımcı fiili bulunduğu için ana fiil '-s' takısı almaz (take off)."
      },
      {
        "en": "What time our flight to Warsaw takes off?",
        "pron": "vat taym aur flayt tu VOORso teyks of",
        "tag": "Soru Hali",
        "tagClass": "pv-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında özneden önce 'does' yardımcı fiili bulunmalıdır."
      }
    ],
    "expTR": "Uçağın yerden havalanması ve kalkış yapması için 'take off' deyimsel fiili kullanılır.",
    "expEN": "Use the phrasal verb 'take off' when an airplane leaves the ground and begins to fly.",
    "expUA": "Для позначення зльоту літака використовується фразове дієслово 'take off'."
  },
  {
    "level": "A1",
    "sentenceType": "TRAVEL",
    "category": "Yolculuk ve Ulaşım - Feribota Binmek (get on)",
    "tr": "Yolcular şimdi merkez iskelede büyük feribota biniyorlar.",
    "ua": "Пасажи́ри за́раз сіда́ють на вели́кий поро́м на центра́льному прича́лі.",
    "uaPron": "pasaJIrı ZAraz siDAyut na veLIkıy poROM na tsentRALnomu prıÇAli",
    "correctIndex": 1,
    "options": [
      {
        "en": "The passengers are getting in the big ferry at the central pier now.",
        "pron": "dı PEsıncırz aar GEting in dı big FEri et dı SENtrıl piır nau",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Otobüs, tren, uçak ve feribot gibi büyük toplu taşıma araçlarına binmek için 'get in' değil 'get on' kullanılır."
      },
      {
        "en": "The passengers are getting on the big ferry at the central pier now.",
        "pron": "dı PEsıncırz aar GEting on dı big FEri et dı SENtrıl piır nau",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "The passengers are getting off the big ferry at the central pier now.",
        "pron": "dı PEsıncırz aar GEting of dı big FEri et dı SENtrıl piır nau",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'get off' araçtan inmek demektir; binmek anlamı için 'get on' gereklidir."
      },
      {
        "en": "The passengers are get on the big ferry at the central pier now.",
        "pron": "dı PEsıncırz aar get on dı big FEri et dı SENtrıl piır nau",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Şimdiki Zamanda 'are' yardımcı fiilinden sonra ana fiil '-ing' almalıdır (getting on)."
      },
      {
        "en": "The passengers are getting up the big ferry at the central pier now.",
        "pron": "dı PEsıncırz aar GEting ap dı big FEri et dı SENtrıl piır nau",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "'get up' yataktan kalkmak veya ayağa kalkmak anlamındadır."
      }
    ],
    "expTR": "Feribot, otobüs, tren ve uçak gibi toplu taşıma araçlarına binmek için 'get on', inmek için 'get off' kullanılır.",
    "expEN": "Use 'get on' for boarding large public transport such as a ferry, bus, train, or plane.",
    "expUA": "Для посадки на пором, автобус, поїзд або літак використовується 'get on'."
  },
  {
    "level": "A1",
    "sentenceType": "SOCIAL",
    "category": "Günlük Yaşam - Dışarıda Yemek (eat out)",
    "tr": "Biz cuma akşamları genellikle sahildeki küçük restoranda dışarıda yemek yeriz.",
    "ua": "По п'я́тницях уве́чері ми зазвича́й вече́ряємо поза до́мом у мале́нькому рестора́ні на бе́резі.",
    "uaPron": "po PYATnıtsyah uVEçeri mı zazvıÇAY veÇEryayemo poza DOmom u maLENkomu restoRAni na BErezi",
    "correctIndex": 2,
    "options": [
      {
        "en": "We usually eat up at the small restaurant on the coast on Friday evenings.",
        "pron": "vii YUUjuıli iit ap et dı smool REStırant on dı koust on FRAYdey İİVningz",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "'eat up' tabaktaki yemeği son lokmasına kadar bitirmek demektir; restoranda dışarıda yemek için 'eat out' kullanılır."
      },
      {
        "en": "We usually eat off at the small restaurant on the coast on Friday evenings.",
        "pron": "vii YUUjuıli iit of et dı smool REStırant on dı koust on FRAYdey İİVningz",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "'eat out' (ev dışında, restoranda yemek) kalıbında 'off' edatı kullanılmaz."
      },
      {
        "en": "We usually eat out at the small restaurant on the coast on Friday evenings.",
        "pron": "vii YUUjuıli iit aut et dı smool REStırant on dı koust on FRAYdey İİVningz",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "We usually eats out at the small restaurant on the coast on Friday evenings.",
        "pron": "vii YUUjuıli iits aut et dı smool REStırant on dı koust on FRAYdey İİVningz",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'We' çoğul özne olduğu için fiile '-s' takısı eklenmez."
      },
      {
        "en": "We usually eat in at the small restaurant on the coast on Friday evenings.",
        "pron": "vii YUUjuıli iit in et dı smool REStırant on dı koust on FRAYdey İİVningz",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'eat in' evde yemek yemek demektir; restoranda yemek için 'eat out' kullanılır."
      }
    ],
    "expTR": "Ev dışında bir kafe veya restoranda yemek yemek için 'eat out' deyimsel fiili kullanılır.",
    "expEN": "Use 'eat out' to mean having a meal at a restaurant or cafe instead of at home.",
    "expUA": "Щоб сказати про вечерю в ресторані чи кафе поза домом, використовується 'eat out'."
  },
  {
    "level": "A1",
    "sentenceType": "SEPARABLE",
    "category": "Ayrılabilen Fiil - Zamir Ortada (put on)",
    "tr": "Hava dışarıda çok soğuk; lütfen kalın ceketini giy.",
    "ua": "Надво́рі ду́же хо́лодно; будь ла́ска, одягни́ її (те́плу ку́ртку).",
    "uaPron": "nadVOri DUje HOlodno; bud LASka, odyahNI yiYİ (TEPlu KURTku)",
    "correctIndex": 3,
    "options": [
      {
        "en": "It is very cold outside; please put on it.",
        "pron": "it iz VEri kould autSAYD; pliiz put on it",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Ayrılabilen deyimsel fiillerde nesne bir zamir ('it') ise edattan ('on') sonra değil, araya gelmelidir: 'put it on'."
      },
      {
        "en": "It is very cold outside; please take it off.",
        "pron": "it iz VEri kould autSAYD; pliiz teyk it of",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'take off' kıyafet çıkarmak demektir; giymek için 'put it on' kullanılmalıdır."
      },
      {
        "en": "It is very cold outside; please put it in.",
        "pron": "it iz VEri kould autSAYD; pliiz put it in",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Kıyafet giymek anlamı 'put on' ile kurulur, 'put in' ile değil."
      },
      {
        "en": "It is very cold outside; please put it on.",
        "pron": "it iz VEri kould autSAYD; pliiz put it on",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "It is very cold outside; please puts it on.",
        "pron": "it iz VEri kould autSAYD; pliiz puts it on",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Emir cümlelerinde fiil her zaman yalın halde kullanılır ('put')."
      }
    ],
    "expTR": "'Put on' (giymek) ayrılabilen bir deyimsel fiildir. Nesne 'it' gibi bir zamir olduğunda mutlaka araya girer: 'put it on'.",
    "expEN": "'Put on' is a separable phrasal verb. When the object is a pronoun like 'it', it must go in the middle: 'put it on'.",
    "expUA": "'Put on' — роздільне фразове дієслово. Якщо додатком є займенник 'it', він обов'язково ставиться всередину: 'put it on'."
  },
  {
    "level": "A1",
    "sentenceType": "SEPARABLE",
    "category": "Ayrılabilen Fiil - Zamir Ortada (turn off)",
    "tr": "Yatmadan önce yatak odasındaki ışığı kapatır mısın?",
    "ua": "Ти ви́мкнеш його́ (сві́тло в спа́льні) пе́ред сном?",
    "uaPron": "tı VIMkneş yoHO (SVİTlo v SPALni) PEred snom",
    "correctIndex": 4,
    "options": [
      {
        "en": "Can you turn off it before going to bed?",
        "pron": "ken yuu töörn of it biFOOR GOUing tu bed",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Nesne 'it' zamiri olduğu için 'turn off it' yanlıştır; zamir mutlaka ortaya gelmelidir ('turn it off')."
      },
      {
        "en": "Can you turn it on before going to bed?",
        "pron": "ken yuu töörn it on biFOOR GOUing tu bed",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'turn it on' açmak demektir; ışığı kapatmak için 'turn it off' kullanılmalıdır."
      },
      {
        "en": "Can you close it off before going to bed?",
        "pron": "ken yuu klouz it of biFOOR GOUing tu bed",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Işığı veya elektriği kapatmak için 'close' değil 'turn off' kullanılır."
      },
      {
        "en": "Can you turning it off before going to bed?",
        "pron": "ken yuu TÖÖRning it of biFOOR GOUing tu bed",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'Can' yardımcı fiilinden sonra ana fiil yalın halde gelmelidir ('turn')."
      },
      {
        "en": "Can you turn it off before going to bed?",
        "pron": "ken yuu töörn it of biFOOR GOUing tu bed",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Turn off' (kapatmak) ayrılabilen bir deyimsel fiildir ve 'it' zamiri daima ortaya yerleşir: 'turn it off'.",
    "expEN": "'Turn off' is separable, so the pronoun 'it' must be placed between the verb and the particle: 'turn it off'.",
    "expUA": "'Turn off' — роздільне фразове дієслово, тому займенник 'it' ставиться посередині: 'turn it off'."
  },
  {
    "level": "A2",
    "sentenceType": "TRAVEL",
    "category": "Havaalanı - Biniş Kaydı (check in)",
    "tr": "Uluslararası uçuşlar için havaalanında biniş kaydını nerede yaptırıyoruz?",
    "ua": "Де ми реєстру́ємося на міжнаро́дні ре́йси в аеропорту́?",
    "uaPron": "de mı reyestRUyemosya na mijnarODni REYsı v aeroporTU",
    "correctIndex": 1,
    "options": [
      {
        "en": "Where do we check on for international flights at the airport?",
        "pron": "veer duu vii çek on for intırNEşınıl flayts et dı ERport",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Havaalanında veya otelde giriş/biniş kaydı yaptırmak için 'check on' değil 'check in' kullanılır."
      },
      {
        "en": "Where do we check in for international flights at the airport?",
        "pron": "veer duu vii çek in for intırNEşınıl flayts et dı ERport",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "Where do we check out for international flights at the airport?",
        "pron": "veer duu vii çek aut for intırNEşınıl flayts et dı ERport",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'check out' otelden çıkış yapmak demektir; uçuş kaydı için 'check in' kullanılır."
      },
      {
        "en": "Where we check in for international flights at the airport?",
        "pron": "veer vii çek in for intırNEşınıl flayts et dı ERport",
        "tag": "Soru Hali",
        "tagClass": "pv-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında özneden önce 'do' yardımcı fiili gereklidir."
      },
      {
        "en": "Where do we checking in for international flights at the airport?",
        "pron": "veer duu vii ÇEking in for intırNEşınıl flayts et dı ERport",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'do' yardımcı fiilinden sonra ana fiil '-ing' almaz, yalın kalır ('check in')."
      }
    ],
    "expTR": "Havaalanında bilet ve bagaj kaydı yaptırmak için 'check in' deyimsel fiili kullanılır.",
    "expEN": "Use 'check in' when registering at an airport desk before a flight.",
    "expUA": "Для реєстрації на рейс в аеропорту використовується фразове дієслово 'check in'."
  },
  {
    "level": "A2",
    "sentenceType": "SEPARABLE",
    "category": "Ayrılabilen Fiil - Arabayla Almak (pick someone up)",
    "tr": "Kardeşim tren garında; onu şimdi arabayla alacağım.",
    "ua": "Мій брат на вокза́лі; я за́раз заберу́ його́ маши́ною.",
    "uaPron": "miy brat na vokZAli; ya ZAraz zabeRU yoHO maŞInoyu",
    "correctIndex": 0,
    "options": [
      {
        "en": "My brother is at the train station; I will pick him up now.",
        "pron": "may BRAadır iz et dı treyn STEYşın; ay vil pik him ap nau",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "My brother is at the train station; I will pick up him now.",
        "pron": "may BRAadır iz et dı treyn STEYşın; ay vil pik ap him nau",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Nesne 'him' zamiri olduğunda 'pick up him' denilemez; zamir mutlaka ortaya girmelidir ('pick him up')."
      },
      {
        "en": "My brother is at the train station; I will take him off now.",
        "pron": "may BRAadır iz et dı treyn STEYşın; ay vil teyk him of nau",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Birini arabayla bir yerden almak için 'take off' değil 'pick up' kullanılır."
      },
      {
        "en": "My brother is at the train station; I will pick him out now.",
        "pron": "may BRAadır iz et dı treyn STEYşın; ay vil pik him aut nau",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "'pick out' seçenekler arasından seçmek demektir; arabayla almak için 'pick up' kullanılır."
      },
      {
        "en": "My brother is at the train station; I will picked him up now.",
        "pron": "may BRAadır iz et dı treyn STEYşın; ay vil pikt him ap nau",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'will' yardımcı fiilinden sonra fiil her zaman yalın halde ('pick') kullanılır."
      }
    ],
    "expTR": "'Pick someone up' (birini arabayla almak) ayrılabilir bir fiildir; zamir ('him') mutlaka ortaya gelir: 'pick him up'.",
    "expEN": "'Pick someone up' is separable, so the object pronoun 'him' must go in the middle: 'pick him up'.",
    "expUA": "'Pick someone up' — роздільне дієслово, тому займенник 'him' обов'язково ставиться посередині: 'pick him up'."
  },
  {
    "level": "A2",
    "sentenceType": "SOCIAL",
    "category": "Günlük Yaşam - Spora Başlamak (take up)",
    "tr": "Geçen ay daha sağlıklı hissetmek için yüzmeye başladım.",
    "ua": "Мину́лого мі́сяця я поча́в займа́тися пла́ванням, щоб почува́тися здорові́шим.",
    "uaPron": "mıNUlo-ho Mİsyatsya ya poÇAV zayMAtısya PLAvannyam, şçob poçuVAtısya zdoroVİşim",
    "correctIndex": 2,
    "options": [
      {
        "en": "I gave up swimming last month to feel healthier.",
        "pron": "ay geyv ap SVİming last mant tu fiil HELtiır",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'give up' bir alışkanlığı bırakmak veya vazgeçmek demektir; yeni bir spora başlamak için 'take up' kullanılır."
      },
      {
        "en": "I taked up swimming last month to feel healthier.",
        "pron": "ay teykt ap SVİming last mant tu fiil HELtiır",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'take' düzensiz bir fiildir; Geçmiş Zaman (V2) hali 'taked' değil 'took' olmalıdır."
      },
      {
        "en": "I took up swimming last month to feel healthier.",
        "pron": "ay tuk ap SVİming last mant tu fiil HELtiır",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "I took on swimming last month to feel healthier.",
        "pron": "ay tuk on SVİming last mant tu fiil HELtiır",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Yeni bir hobiye veya spora başlamak için 'take on' değil 'take up' kalıbı kullanılır."
      },
      {
        "en": "I take up swimming last month to feel healthier.",
        "pron": "ay teyk ap SVİming last mant tu fiil HELtiır",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'last month' (geçen ay) geçmiş zaman bildirdiği için fiil V2 ('took up') olmalıdır."
      }
    ],
    "expTR": "Yeni bir hobiye veya spora başlamak için 'take up' (geçmiş zamanda 'took up') deyimsel fiili kullanılır.",
    "expEN": "Use 'take up' (past form 'took up') when you start a new hobby or sport.",
    "expUA": "Для початку нового хобі або виду спорту використовується 'take up' (у минулому часі — 'took up')."
  },
  {
    "level": "A2",
    "sentenceType": "TRAVEL",
    "category": "Yolculuk - Yola Çıkmak (set off)",
    "tr": "Yarın sabah dağ köyüne saat kaçta yola çıkıyorsunuz?",
    "ua": "О ко́трій годи́ні ви вируша́єте в гірське́ село́ за́втра вра́нці?",
    "uaPron": "o KOTriy hoDIni vı vıruŞAyete v hirsKE seLO ZAVtra VRANtsi",
    "correctIndex": 3,
    "options": [
      {
        "en": "What time are you setting out of for the mountain village tomorrow morning?",
        "pron": "vat taym aar yuu SEting aut ov for dı MAUNtın Vİlıc tuMOrou MOORning",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Yolculuğa çıkmak için 'set off' (veya 'set out') tek başına kullanılır, arkasına 'of' eklenmez."
      },
      {
        "en": "What time are you getting off for the mountain village tomorrow morning?",
        "pron": "vat taym aar yuu GEting of for dı MAUNtın Vİlıc tuMOrou MOORning",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'get off' araçtan inmek demektir; yolculuğa başlamak için 'set off' kullanılır."
      },
      {
        "en": "What time you are setting off for the mountain village tomorrow morning?",
        "pron": "vat taym yuu aar SEting of for dı MAUNtın Vİlıc tuMOrou MOORning",
        "tag": "Soru Hali",
        "tagClass": "pv-trap",
        "whyNotTR": "Soru cümlesinde 'are' yardımcı fiili özneden ('you') önce gelmelidir."
      },
      {
        "en": "What time are you setting off for the mountain village tomorrow morning?",
        "pron": "vat taym aar yuu SEting of for dı MAUNtın Vİlıc tuMOrou MOORning",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "What time are you set off for the mountain village tomorrow morning?",
        "pron": "vat taym aar yuu set of for dı MAUNtın Vİlıc tuMOrou MOORning",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Şimdiki Zamanda 'are' yardımcı fiilinden sonra ana fiil '-ing' almalıdır ('setting off')."
      }
    ],
    "expTR": "Bir geziye veya yolculuğa başlamak, yola koyulmak için 'set off' deyimsel fiili kullanılır.",
    "expEN": "Use 'set off' to mean starting a journey or trip.",
    "expUA": "Щоб сказати про початок подорожі або виїзд у дорогу, використовується 'set off'."
  },
  {
    "level": "A2",
    "sentenceType": "SOCIAL",
    "category": "Sosyal İletişim - Vakit Geçirmek (hang out)",
    "tr": "Gençler hafta sonları genellikle nehir kenarındaki parkta takılırlar.",
    "ua": "Молодь зазвича́й прово́дить час у па́рку бі́ля рі́чки на вихідни́х.",
    "uaPron": "MOlod zazvıÇAY proVOdıt ças u PARku Bİlya RİÇkı na vıhidNIH",
    "correctIndex": 4,
    "options": [
      {
        "en": "Young people usually hang on in the riverside park on weekends.",
        "pron": "yang Pİİpıl YUUjuıli heng on in dı Rİvırsayd paark on Vİİkendz",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "'hang on' telefonda veya bir yerde kısa süre beklemek demektir; arkadaşlarla keyifli vakit geçirmek için 'hang out' kullanılır."
      },
      {
        "en": "Young people usually hang up in the riverside park on weekends.",
        "pron": "yang Pİİpıl YUUjuıli heng ap in dı Rİvırsayd paark on Vİİkendz",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'hang up' telefonu kapatmak demektir; sosyal ortamda takılmak için 'hang out' kullanılır."
      },
      {
        "en": "Young people usually hangs out in the riverside park on weekends.",
        "pron": "yang Pİİpıl YUUjuıli hengz aut in dı Rİvırsayd paark on Vİİkendz",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'Young people' çoğul bir özne olduğu için fiile '-s' takısı eklenmez."
      },
      {
        "en": "Young people usually hang off in the riverside park on weekends.",
        "pron": "yang Pİİpıl YUUjuıli heng of in dı Rİvırsayd paark on Vİİkendz",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "'hang off' diye bir kullanım yoktur; doğrusu 'hang out' kalıbıdır."
      },
      {
        "en": "Young people usually hang out in the riverside park on weekends.",
        "pron": "yang Pİİpıl YUUjuıli heng aut in dı Rİvırsayd paark on Vİİkendz",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      }
    ],
    "expTR": "Arkadaşlarla veya bir mekânda rahatça vakit geçirmek için 'hang out' deyimsel fiili kullanılır.",
    "expEN": "Use 'hang out' to mean spending time relaxing or socializing in a place.",
    "expUA": "Для вільного проведення часу з друзями використовується фразове дієслово 'hang out'."
  },
  {
    "level": "B1",
    "sentenceType": "SOCIAL",
    "category": "Sosyal İletişim - Dört Gözle Beklemek (look forward to + V-ing)",
    "tr": "Seninle yarın öğleden sonra kafede buluşmayı gerçekten dört gözle bekliyoruz.",
    "ua": "Ми ду́же чека́ємо на зу́стріч із тобо́ю в кав'я́рні за́втра пі́сля обі́ду.",
    "uaPron": "mı DUje çeKAyemo na ZUStriç iz toBOyu v kavYARni ZAVtra Pİslya oBİdu",
    "correctIndex": 1,
    "options": [
      {
        "en": "We are really looking forward to meet you at the cafe tomorrow afternoon.",
        "pron": "vii aar Rİİli LUking FOORvırd tu miit yuu et dı keFEY tuMOrou aftırNUUN",
        "tag": "Hatalı Kalıp (-ing Kuralı)",
        "tagClass": "pv-trap",
        "whyNotTR": "'look forward to' kalıbındaki 'to' bir edattır; arkasından fiil geldiğinde yalın halde ('meet') değil '-ing' alarak ('meeting') gelmelidir."
      },
      {
        "en": "We are really looking forward to meeting you at the cafe tomorrow afternoon.",
        "pron": "vii aar Rİİli LUking FOORvırd tu Mİİting yuu et dı keFEY tuMOrou aftırNUUN",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "We are really looking forward for meeting you at the cafe tomorrow afternoon.",
        "pron": "vii aar Rİİli LUking FOORvırd for Mİİting yuu et dı keFEY tuMOrou aftırNUUN",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bu deyimsel fiilde 'for' değil 'to' edatı kullanılır: 'look forward to'."
      },
      {
        "en": "We really look forward to meet you at the cafe tomorrow afternoon.",
        "pron": "vii Rİİli luk FOORvırd tu miit yuu et dı keFEY tuMOrou aftırNUUN",
        "tag": "Hatalı Kalıp (-ing Kuralı)",
        "tagClass": "pv-trap",
        "whyNotTR": "'look forward to' yapısından sonra gelen fiil mutlaka '-ing' almalıdır ('meeting')."
      },
      {
        "en": "We are really looking after meeting you at the cafe tomorrow afternoon.",
        "pron": "vii aar Rİİli LUking AFtır Mİİting yuu et dı keFEY tuMOrou aftırNUUN",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look after' birine bakmak/ilgilenmek demektir; heyecanla beklemek için 'look forward to' kullanılır."
      }
    ],
    "expTR": "'Look forward to' yapısından sonra bir fiil geliyorsa daima '-ing' takısı alır: 'looking forward to meeting you'.",
    "expEN": "In 'look forward to', 'to' is a preposition, so any following verb must end in '-ing' ('meeting').",
    "expUA": "Після виразу 'look forward to' дієслово завжди вживається із закінченням '-ing' ('meeting')."
  },
  {
    "level": "B1",
    "sentenceType": "SOCIAL",
    "category": "Günlük Yaşam - Tükenmek, Bitmek (run out of)",
    "tr": "Bu sabah taze kahve çekirdeğimiz tükendi, bu yüzden markete gitmem gerekiyor.",
    "ua": "Сього́дні вра́нці в нас закі́нчилася сві́жа ка́ва, тому́ мені́ тре́ба сходи́ти в магази́н.",
    "uaPron": "syoHODni VRANtsi v nas zaKİNçılasya SVİja KAva, toMU meNİ TREba shoDItı v mahaZIN",
    "correctIndex": 0,
    "options": [
      {
        "en": "We ran out of fresh coffee beans this morning, so I need to go to the store.",
        "pron": "vii ren aut ov freş KOfi biinz dis MOORning, sou ay niid tu gou tu dı stoor",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "We ran out from fresh coffee beans this morning, so I need to go to the store.",
        "pron": "vii ren aut from freş KOfi biinz dis MOORning, sou ay niid tu gou tu dı stoor",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir şeyin tükenmesi anlamında 'run out from' değil 'run out of' kullanılır."
      },
      {
        "en": "We runned out of fresh coffee beans this morning, so I need to go to the store.",
        "pron": "vii rand aut ov freş KOfi biinz dis MOORning, sou ay niid tu gou tu dı stoor",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'run' düzensiz bir fiildir; Geçmiş Zaman (V2) hali 'runned' değil 'ran' olmalıdır."
      },
      {
        "en": "We ran off of fresh coffee beans this morning, so I need to go to the store.",
        "pron": "vii ren of ov freş KOfi biinz dis MOORning, sou ay niid tu gou tu dı stoor",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Stok veya malzemenin bitmesi için 'ran off' değil 'ran out of' kalıbı kullanılır."
      },
      {
        "en": "We run out of fresh coffee beans this morning, so I need to go to the store.",
        "pron": "vii ran aut ov freş KOfi biinz dis MOORning, sou ay niid tu gou tu dı stoor",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'this morning' tamamlanmış geçmiş bir zamanı ifade ettiği için 'ran out of' kullanılmalıdır."
      }
    ],
    "expTR": "Evdeki kahve, süt veya zaman gibi bir kaynağın tamamen bitmesi için 'run out of' (geçmiş zamanda 'ran out of') kullanılır.",
    "expEN": "Use 'run out of' (past form 'ran out of') when you have used all of something and none is left.",
    "expUA": "Коли щось закінчується (кава, час, гроші), використовується 'run out of' (у минулому — 'ran out of')."
  },
  {
    "level": "B1",
    "sentenceType": "SEPARABLE",
    "category": "Ayrılabilen Fiil - Eşyaları Yerine Koymak (put away)",
    "tr": "Misafirler gelmeden önce masadaki eski dergileri kaldırıp yerine koyar mısın?",
    "ua": "Ти прибере́ш їх (старі́ журна́ли зі столу́) на мі́сце до прихо́ду госте́й?",
    "uaPron": "tı prıbeREŞ yih (staRİ jurNAli zi stoLU) na MİStse do prıHOdu hosTEY",
    "correctIndex": 3,
    "options": [
      {
        "en": "Could you put away them on the table before the guests arrive?",
        "pron": "kud yuu put ıVEY dem on dı TEYbıl biFOOR dı gests ıRAYV",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Nesne çoğul bir zamir ('them') olduğunda edattan sonra gelemez; araya girmelidir: 'put them away'."
      },
      {
        "en": "Could you put them off on the table before the guests arrive?",
        "pron": "kud yuu put dem of on dı TEYbıl biFOOR dı gests ıRAYV",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'put off' ertelemek demektir; eşyaları toplayıp yerine koymak için 'put them away' kullanılır."
      },
      {
        "en": "Could you take them off from the table before the guests arrive?",
        "pron": "kud yuu teyk dem of from dı TEYbıl biFOOR dı gests ıRAYV",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Eşyaları düzenli biçimde yerine kaldırmak anlamını veren kalıp 'put away'dir."
      },
      {
        "en": "Could you put them away from the table before the guests arrive?",
        "pron": "kud yuu put dem ıVEY from dı TEYbıl biFOOR dı gests ıRAYV",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "Could you putting them away from the table before the guests arrive?",
        "pron": "kud yuu PUting dem ıVEY from dı TEYbıl biFOOR dı gests ıRAYV",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'Could' kipinden sonra ana fiil yalın halde gelmelidir ('put')."
      }
    ],
    "expTR": "'Put away' (yerine kaldırmak) ayrılabilen bir fiildir; zamir ('them') mutlaka araya girer: 'put them away'.",
    "expEN": "'Put away' is separable, so the pronoun 'them' must be placed in the middle: 'put them away'.",
    "expUA": "'Put away' — роздільне дієслово, тому займенник 'them' обов'язково ставиться посередині: 'put them away'."
  },
  {
    "level": "B1",
    "sentenceType": "SOCIAL",
    "category": "Sosyal İlişkiler - İyi Anlaşmak (get along with)",
    "tr": "Yeni yürüyüş kulübündeki diğer üyelerle nasıl anlaşıyorsun?",
    "ua": "Як ти ла́днаєш з і́ншими уча́сниками нового́ пішохі́дного клу́бу?",
    "uaPron": "yak tı LADnayeş z İNşımı uÇASnıkamı noVOho pişoHİDnoho KLUbu",
    "correctIndex": 2,
    "options": [
      {
        "en": "How do you get along to the other members of the new hiking club?",
        "pron": "hau duu yuu get ıLONG tu dı Adır MEMbırz ov dı nyuu HAYking klab",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Biriyle iyi anlaşmak anlamında 'get along to' değil 'get along with' kullanılır."
      },
      {
        "en": "How do you get over with the other members of the new hiking club?",
        "pron": "hau duu yuu get OUvır vid dı Adır MEMbırz ov dı nyuu HAYking klab",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'get over' bir hastalığı veya üzüntüyü atlatmak demektir; iyi anlaşmak için 'get along with' kullanılır."
      },
      {
        "en": "How do you get along with the other members of the new hiking club?",
        "pron": "hau duu yuu get ıLONG vid dı Adır MEMbırz ov dı nyuu HAYking klab",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "How you get along with the other members of the new hiking club?",
        "pron": "hau yuu get ıLONG vid dı Adır MEMbırz ov dı nyuu HAYking klab",
        "tag": "Soru Hali",
        "tagClass": "pv-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında özneden önce 'do' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "How does you get along with the other members of the new hiking club?",
        "pron": "hau daz yuu get ıLONG vid dı Adır MEMbırz ov dı nyuu HAYking klab",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'you' öznesiyle 'does' değil 'do' yardımcı fiili kullanılır."
      }
    ],
    "expTR": "İnsanlarla uyumlu olmak ve iyi anlaşmak için 'get along with' deyimsel fiili kullanılır.",
    "expEN": "Use 'get along with' to talk about having a friendly, harmonious relationship with someone.",
    "expUA": "Щоб сказати про гарні стосунки з людьми, використовується 'get along with'."
  },
  {
    "level": "B1",
    "sentenceType": "TRAVEL",
    "category": "Havaalanı ve Ulaşım - Yolcu Etmek (see someone off)",
    "tr": "Dün sabah iki yakın arkadaşımı havaalanında yolcu etmek için erken kalktım.",
    "ua": "Учо́ра вра́нці я вста́ла ра́но, щоб прове́сти двох близьки́х дру́зів в аеропорту́.",
    "uaPron": "uÇOra VRANtsi ya VSTAla RAno, şçob proVEStı dvoh blızKIH DRUziv v aeroporTU",
    "correctIndex": 4,
    "options": [
      {
        "en": "I woke up early yesterday morning to see out two close friends at the airport.",
        "pron": "ay vouk ap ÖÖRli YEStırdey MOORning tu sii aut tuu klous frendz et dı ERport",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Yolculuğa çıkan birini uğurlamak/yolcu etmek için 'see out' değil 'see off' kullanılır."
      },
      {
        "en": "I woke up early yesterday morning to look off two close friends at the airport.",
        "pron": "ay vouk ap ÖÖRli YEStırdey MOORning tu luk of tuu klous frendz et dı ERport",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Uğurlamak anlamındaki deyimsel fiil 'look off' değil 'see off'tur."
      },
      {
        "en": "I waked up early yesterday morning to see off two close friends at the airport.",
        "pron": "ay veykt ap ÖÖRli YEStırdey MOORning tu sii of tuu klous frendz et dı ERport",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'wake' düzensiz bir fiildir; Geçmiş Zaman (V2) hali 'waked' değil 'woke' olmalıdır."
      },
      {
        "en": "I woke up early yesterday morning to pick off two close friends at the airport.",
        "pron": "ay vouk ap ÖÖRli YEStırdey MOORning tu pik of tuu klous frendz et dı ERport",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Havaalanında veya garda birini uğurlamak için 'see off' kullanılır."
      },
      {
        "en": "I woke up early yesterday morning to see off two close friends at the airport.",
        "pron": "ay vouk ap ÖÖRli YEStırdey MOORning tu sii of tuu klous frendz et dı ERport",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      }
    ],
    "expTR": "Yolculuğa çıkan birini havaalanı, gar veya limandan uğurlamak için 'see someone off' deyimsel fiili kullanılır.",
    "expEN": "Use 'see someone off' when you go to an airport, station, or port to say goodbye to someone leaving on a trip.",
    "expUA": "Щоб провести когось у подорож в аеропорту чи на вокзалі, використовується 'see someone off'."
  },
  {
    "level": "A2",
    "sentenceType": "TRAVEL",
    "category": "3. Bölünemeyenler - Toplu Taşımaya Binmek (get on)",
    "tr": "Turistler metroya nerede binerler?",
    "ua": "Де тури́сти сіда́ють у метро́?",
    "uaPron": "de tuRIStı siDAyut u metRO",
    "correctIndex": 1,
    "options": [
      {
        "en": "Where do tourists get in the subway?",
        "pron": "veer duu TUUrists get in dı SABvey",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Metro, otobüs ve tren gibi toplu taşıma araçlarına binmek için 'get in' değil 'get on' kullanılır."
      },
      {
        "en": "Where do tourists get on the subway?",
        "pron": "veer duu TUUrists get on dı SABvey",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "Where do tourists get the subway on?",
        "pron": "veer duu TUUrists get dı SABvey on",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "'get on' (binmek) bölünemeyen bir deyimsel fiildir; nesne ('the subway') araya giremez."
      },
      {
        "en": "Where does tourists get on the subway?",
        "pron": "veer daz TUUrists get on dı SABvey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'tourists' çoğul özne olduğu için soru 'does' ile değil 'do' ile sorulmalıdır."
      },
      {
        "en": "Where do tourists get off the subway?",
        "pron": "veer duu TUUrists get of dı SABvey",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'get off' metrodan inmek demektir; binmek anlamı 'get on' ile kurulur."
      }
    ],
    "expTR": "'Get on' (toplu taşımaya binmek) bölünemeyen bir deyimsel fiildir; nesne edattan sonra gelir.",
    "expEN": "'Get on' is an inseparable phrasal verb used for boarding public transit like the subway.",
    "expUA": "'Get on' (сідати в транспорт) не розділяється; додаток стоїть після прийменника."
  },
  {
    "level": "A2",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Kıyafet Denemek (try on)",
    "tr": "Kuzenim ceketi beğendi ve alışveriş merkezinde onu denedi.",
    "ua": "Мій двою́рідний брат вподо́бав ку́ртку і примі́ряв її в торго́вому це́нтрі.",
    "uaPron": "miy dvoYUrıdnıy brat vpoDObav KURTku i prıMİryav yiYİ v torHOvomu TSENtri",
    "correctIndex": 3,
    "options": [
      {
        "en": "My cousin liked the jacket and tried on it at the shopping mall.",
        "pron": "may KAzın laykt dı CEkıt end trayd on it et dı ŞAping mool",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('tried it on')."
      },
      {
        "en": "My cousin liked the jacket and tryed it on at the shopping mall.",
        "pron": "may KAzın laykt dı CEkıt end trayd it on et dı ŞAping mool",
        "tag": "Yazım / Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'try' fiili geçmiş zamanda '-y' düşerek '-ied' alır ('tried')."
      },
      {
        "en": "My cousin liked the jacket and tried it off at the shopping mall.",
        "pron": "may KAzın laykt dı CEkıt end trayd it of et dı ŞAping mool",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir kıyafeti üzerine giyip denemek için 'try on' kullanılır, 'try off' değil."
      },
      {
        "en": "My cousin liked the jacket and tried it on at the shopping mall.",
        "pron": "may KAzın laykt dı CEkıt end trayd it on et dı ŞAping mool",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "My cousin liked the jacket and try it on at the shopping mall.",
        "pron": "may KAzın laykt dı CEkıt end tray it on et dı ŞAping mool",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Cümle geçmiş zamanda olduğu için ikinci fiil de geçmiş zaman ('tried') olmalıdır."
      }
    ],
    "expTR": "'Try on' (kıyafet denemek) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'tried it on'.",
    "expEN": "'Try on' is separable, so the pronoun 'it' must go between 'tried' and 'on'.",
    "expUA": "'Try on' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "A2",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - Tükenmek / Bitmek (run out of)",
    "tr": "Bugün ofiste kahvemiz bitti (tükendi).",
    "ua": "Сього́дні в о́фісі в нас закі́нчилася ка́ва.",
    "uaPron": "syoHODni v Ofisi v nas zaKİNçılasya KAva",
    "correctIndex": 0,
    "options": [
      {
        "en": "We ran out of coffee at the office today.",
        "pron": "vii ren aut ov KOfi et dı Ofıs tuDEY",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "We ran out from coffee at the office today.",
        "pron": "vii ren aut from KOfi et dı Ofıs tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir şeyin tükenmesi anlamındaki üç kelimeli kalıp 'run out from' değil 'run out of'dur."
      },
      {
        "en": "We runned out of coffee at the office today.",
        "pron": "vii rand aut ov KOfi et dı Ofıs tuDEY",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'run' düzensiz bir fiildir; geçmiş zaman hali 'runned' değil 'ran'dir."
      },
      {
        "en": "We ran coffee out of at the office today.",
        "pron": "vii ren KOfi aut ov et dı Ofıs tuDEY",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne ('coffee') en sona gelmelidir."
      },
      {
        "en": "We ran off of coffee at the office today.",
        "pron": "vii ren of ov KOfi et dı Ofıs tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Doğru üç kelimeli kalıp 'run out of' (geçmişi 'ran out of') şeklindedir."
      }
    ],
    "expTR": "'Run out of' (tükenmek) üç kelimeli ve bölünemeyen bir fiildir; nesne ('coffee') daima en sona gelir.",
    "expEN": "'Run out of' is an inseparable three-word phrasal verb; the object always comes at the end.",
    "expUA": "'Run out of' — нероздільне трислівне дієслово; додаток завжди стоїть у кінці."
  },
  {
    "level": "A2",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Giymek (put on)",
    "tr": "Yağmura bak! Lütfen onları (ayakkabılarını) giy.",
    "ua": "Подиви́ся на дощ! Будь ла́ска, взуй їх.",
    "uaPron": "podıVIsya na doşç! bud LASka, vzuy yih",
    "correctIndex": 4,
    "options": [
      {
        "en": "Look at the rain! Please put on them.",
        "pron": "luk et dı reyn! pliiz put on dem",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde çoğul zamir ('them') edattan sonra sona atılamaz; ortaya gelmelidir ('put them on')."
      },
      {
        "en": "Look at the rain! Please take them off.",
        "pron": "luk et dı reyn! pliiz teyk dem of",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'take off' çıkarmak demektir; yağmurda ayakkabıları giymek için 'put them on' kullanılır."
      },
      {
        "en": "Look at the rain! Please put they on.",
        "pron": "luk et dı reyn! pliiz put dey on",
        "tag": "Zamir Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Fiilden sonra özne zamiri ('they') değil, nesne zamiri ('them') kullanılmalıdır."
      },
      {
        "en": "Look at the rain! Please put them in.",
        "pron": "luk et dı reyn! pliiz put dem in",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Kıyafet veya ayakkabı giymek anlamı 'put on' ile kurulur."
      },
      {
        "en": "Look at the rain! Please put them on.",
        "pron": "luk et dı reyn! pliiz put dem on",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Put on' (giymek) bölünebilen bir fiildir; zamir ('them') mutlaka ortaya girer: 'put them on'.",
    "expEN": "'Put on' is separable, so the object pronoun 'them' must go between 'put' and 'on'.",
    "expUA": "'Put on' — роздільне дієслово, тому займенник 'them' ставиться посередині."
  },
  {
    "level": "A2",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Eve Taşınmak (move in)",
    "tr": "Ev arkadaşın daireye ne zaman taşındı?",
    "ua": "Коли́ твій сусі́д по кімна́ті в'ї́хав у кварти́ру?",
    "uaPron": "koLI tviy suSİD po kimNAti VYİhav u kvarTIru",
    "correctIndex": 2,
    "options": [
      {
        "en": "When did your roommate moved in to the apartment?",
        "pron": "ven did yor RUUMmeyt muuvd in tu dı ıPAARTmınt",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Soru cümlesinde 'did' yardımcı fiili varken ana fiil geçmiş zaman eki almaz, yalın kalır ('move in')."
      },
      {
        "en": "When did your roommate move out to the apartment?",
        "pron": "ven did yor RUUMmeyt muuv aut tu dı ıPAARTmınt",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'move out' evden taşınarak ayrılmak demektir; yeni daireye yerleşmek 'move in'dir."
      },
      {
        "en": "When did your roommate move in to the apartment?",
        "pron": "ven did yor RUUMmeyt muuv in tu dı ıPAARTmınt",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "When your roommate moved in to the apartment?",
        "pron": "ven yor RUUMmeyt muuvd in tu dı ıPAARTmınt",
        "tag": "Soru Hali",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "When did your roommate move in it to the apartment?",
        "pron": "ven did yor RUUMmeyt muuv in it tu dı ıPAARTmınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'move in' doğrudan nesne almaz; araya 'it' eklenmez."
      }
    ],
    "expTR": "'Move in' (yeni bir eve/daireye taşınmak) nesne almayan bir deyimsel fiildir.",
    "expEN": "'Move in' is an intransitive phrasal verb meaning to start living in a new place.",
    "expUA": "'Move in' (в'їжджати в нове житло) вживається без прямого додатка."
  },
  {
    "level": "A2",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - İyi Anlaşmak (get along with)",
    "tr": "Herkes komşumla iyi anlaşır mı?",
    "ua": "Чи всі до́бре ла́днають із мої́м сусі́дом?",
    "uaPron": "çı vsi DOBre LADnayut iz moYİM suSİdom",
    "correctIndex": 0,
    "options": [
      {
        "en": "Does everybody get along with my neighbor?",
        "pron": "daz EVribadi get ıLONG vid may NEYbır",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "Does everybody get along to my neighbor?",
        "pron": "daz EVribadi get ıLONG tu may NEYbır",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Biriyle iyi anlaşmak anlamında 'get along to' değil 'get along with' kullanılır."
      },
      {
        "en": "Does everybody get my neighbor along with?",
        "pron": "daz EVribadi get may NEYbır ıLONG vid",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne ('my neighbor') en sona gelmelidir."
      },
      {
        "en": "Do everybody get along with my neighbor?",
        "pron": "duu EVribadi get ıLONG vid may NEYbır",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'everybody' dilbilgisinde tekil sayıldığı için soru 'Does' ile başlamalıdır."
      },
      {
        "en": "Does everybody gets along with my neighbor?",
        "pron": "daz EVribadi gets ıLONG vid may NEYbır",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'Does' yardımcı fiili varken ana fiil '-s' takısı almaz ('get')."
      }
    ],
    "expTR": "'Get along with' (iyi anlaşmak) üç kelimeli ve bölünemeyen bir fiildir; nesne ('my neighbor') sonda yer alır.",
    "expEN": "'Get along with' is an inseparable three-word phrasal verb; the object always comes at the end.",
    "expUA": "'Get along with' — нероздільне трислівне дієслово; додаток завжди стоїть у кінці."
  },
  {
    "level": "A2",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Geri Vermek (give back)",
    "tr": "Dün onu (kitabı) öğretmene geri verdin mi?",
    "ua": "Ти вчо́ра поверну́в його́ (підру́чник) вчи́телю?",
    "uaPron": "tı VÇOra poverNUV yoHO (pidRUÇnık) VÇItelyu",
    "correctIndex": 2,
    "options": [
      {
        "en": "Did you give back it to the teacher yesterday?",
        "pron": "did yuu giv bek it tu dı Tİİçır YEStırdey",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('give it back')."
      },
      {
        "en": "Did you gave it back to the teacher yesterday?",
        "pron": "did yuu geyv it bek tu dı Tİİçır YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Soru cümlesinde 'Did' yardımcı fiili varken ana fiil yalın kalır ('give')."
      },
      {
        "en": "Did you give it back to the teacher yesterday?",
        "pron": "did yuu giv it bek tu dı Tİİçır YEStırdey",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "Did you give it off to the teacher yesterday?",
        "pron": "did yuu giv it of tu dı Tİİçır YEStırdey",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Ödünç alınan bir şeyi sahibine iade etmek için 'give back' kullanılır."
      },
      {
        "en": "Did you give it up to the teacher yesterday?",
        "pron": "did yuu giv it ap tu dı Tİİçır YEStırdey",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'give up' bırakmak/vazgeçmek demektir; geri vermek 'give back'tir."
      }
    ],
    "expTR": "'Give back' (geri vermek) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'give it back'.",
    "expEN": "'Give back' is separable, so the pronoun 'it' must go between 'give' and 'back'.",
    "expUA": "'Give back' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "A2",
    "sentenceType": "TRAVEL",
    "category": "3. Bölünemeyenler - Toplu Taşımadan İnmek (get off)",
    "tr": "Tren garında otobüsten nerede ineriz?",
    "ua": "Де ми вихо́димо з авто́буса бі́ля вокза́лу?",
    "uaPron": "de mı vıHOdımo z avTObusa Bİlya vokZAlu",
    "correctIndex": 4,
    "options": [
      {
        "en": "Where do we get out the bus at the train station?",
        "pron": "veer duu vii get aut dı bas et dı treyn STEYşın",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Otobüs, tren ve uçaktan inmek için 'get out' değil 'get off' kullanılır."
      },
      {
        "en": "Where do we get the bus off at the train station?",
        "pron": "veer duu vii get dı bas of et dı treyn STEYşın",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "'get off' bölünemeyen bir fiildir; nesne ('the bus') araya giremez."
      },
      {
        "en": "Where do we get on the bus at the train station?",
        "pron": "veer duu vii get on dı bas et dı treyn STEYşın",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'get on' otobüse binmek demektir; inmek anlamı 'get off' ile verilir."
      },
      {
        "en": "Where we get off the bus at the train station?",
        "pron": "veer vii get of dı bas et dı treyn STEYşın",
        "tag": "Soru Hali",
        "tagClass": "pv-trap",
        "whyNotTR": "Geniş Zaman Wh- sorularında özneden önce 'do' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "Where do we get off the bus at the train station?",
        "pron": "veer duu vii get of dı bas et dı treyn STEYşın",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Get off' (toplu taşımadan inmek) bölünemeyen bir fiildir; nesne ('the bus') edattan sonra gelir.",
    "expEN": "'Get off' is inseparable, so 'the bus' must come directly after 'off'.",
    "expUA": "'Get off' (виходити з автобуса) не розділяється; додаток стоїть після 'off'."
  },
  {
    "level": "A2",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - Dört Gözle Beklemek (look forward to)",
    "tr": "Annem ve babam tatillerini dört gözle bekliyorlar.",
    "ua": "Мої́ батьки́ з нетерпі́нням чека́ють на свою́ відпу́стку.",
    "uaPron": "moYİ batKI z neterPİNnyam çeKAyut na svoYU vidPUSTku",
    "correctIndex": 1,
    "options": [
      {
        "en": "My parents are looking forward for their vacation.",
        "pron": "may PErınts aar LUking FOORvırd for deır veyKEYşın",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bu üç kelimeli kalıpta 'for' değil 'to' edatı kullanılır: 'look forward to'."
      },
      {
        "en": "My parents are looking forward to their vacation.",
        "pron": "may PErınts aar LUking FOORvırd tu deır veyKEYşın",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "My parents are looking their vacation forward to.",
        "pron": "may PErınts aar LUking deır veyKEYşın FOORvırd tu",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne ('their vacation') en sona gelir."
      },
      {
        "en": "My parents is looking forward to their vacation.",
        "pron": "may PErınts iz LUking FOORvırd tu deır veyKEYşın",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'My parents' çoğul özne olduğu için 'is' yerine 'are' kullanılmalıdır."
      },
      {
        "en": "My parents are looking after their vacation.",
        "pron": "may PErınts aar LUking AFtır deır veyKEYşın",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look after' ilgilenmek/bakmak demektir; heyecanla beklemek 'look forward to'dur."
      }
    ],
    "expTR": "'Look forward to' (dört gözle beklemek) üç kelimeli ve bölünemeyen bir fiildir; nesne ('their vacation') en sonda yer alır.",
    "expEN": "'Look forward to' is an inseparable three-word phrasal verb; the object always comes at the end.",
    "expUA": "'Look forward to' — нероздільне трислівне дієслово; додаток завжди стоїть у кінці."
  },
  {
    "level": "A2",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Eşyaları Paketlemek (pack up)",
    "tr": "Teyzem onları (kıyafetlerini) bavuluna yerleştirdi (paketledi).",
    "ua": "Моя́ ті́тка спакува́ла їх у свою́ валі́зу.",
    "uaPron": "moYA TİTka spakuVAla yih u svoYU vaLİzu",
    "correctIndex": 3,
    "options": [
      {
        "en": "My aunt packed up them in her suitcase.",
        "pron": "may ent pekt ap dem in hör SUUTkeys",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('them') edattan sonra sona atılamaz; ortaya gelmelidir ('packed them up')."
      },
      {
        "en": "My aunt pack them up in her suitcase.",
        "pron": "may ent pek dem ap in hör SUUTkeys",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmiş zaman eylemi için ana fiil '-ed' almalıdır ('packed')."
      },
      {
        "en": "My aunt packed they up in her suitcase.",
        "pron": "may ent pekt dey ap in hör SUUTkeys",
        "tag": "Zamir Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Fiilden sonra özne zamiri ('they') değil, nesne zamiri ('them') kullanılmalıdır."
      },
      {
        "en": "My aunt packed them up in her suitcase.",
        "pron": "may ent pekt dem ap in hör SUUTkeys",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "My aunt packed them off in her suitcase.",
        "pron": "may ent pekt dem of in hör SUUTkeys",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Eşyaları toplayıp bavula paketlemek anlamı 'pack up' ile kurulur."
      }
    ],
    "expTR": "'Pack up' (paketlemek / toplamak) bölünebilen bir fiildir; zamir ('them') mutlaka ortaya girer: 'packed them up'.",
    "expEN": "'Pack up' is separable, so the pronoun 'them' must be placed in the middle.",
    "expUA": "'Pack up' — роздільне дієслово, тому займенник 'them' ставиться посередині."
  },
  {
    "level": "A2",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Otele Yerleşmek (move in)",
    "tr": "Turist akşam yemeğinden önce otele yerleşti (taşındı).",
    "ua": "Тури́ст засели́вся в готе́ль пе́ред вече́рею.",
    "uaPron": "tuRIST zaseLIVsya v hoTEL PEred veÇEreyu",
    "correctIndex": 0,
    "options": [
      {
        "en": "The tourist moved in at the hotel before dinner.",
        "pron": "dı TUUrıst muuvd in et dı houTEL biFOOR Dİnır",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "The tourist move in at the hotel before dinner.",
        "pron": "dı TUUrıst muuv in et dı houTEL biFOOR Dİnır",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Tamamlanmış geçmiş eylem için ana fiil '-d' almalıdır ('moved in')."
      },
      {
        "en": "The tourist moved out at the hotel before dinner.",
        "pron": "dı TUUrıst muuvd aut et dı houTEL biFOOR Dİnır",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'move out' konaklanan yerden ayrılmak demektir; yerleşmek 'move in'dir."
      },
      {
        "en": "The tourist moved in it at the hotel before dinner.",
        "pron": "dı TUUrıst muuvd in it et dı houTEL biFOOR Dİnır",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'move in' doğrudan nesne almaz; sonuna 'it' zamiri eklenmez."
      },
      {
        "en": "The tourist moved off at the hotel before dinner.",
        "pron": "dı TUUrıst muuvd of et dı houTEL biFOOR Dİnır",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir odaya veya eve yerleşmek anlamı 'move in' ile kurulur."
      }
    ],
    "expTR": "'Move in' (bir yere yerleşmek / taşınmak) nesne almayan bir deyimsel fiildir.",
    "expEN": "'Move in' is an intransitive phrasal verb meaning to settle into a room or place.",
    "expUA": "'Move in' (заселятися) не потребує прямого додатка."
  },
  {
    "level": "A2",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Kıyafet Çıkarmak (take off)",
    "tr": "Amcam bir ceket giydi ve havaalanında onu çıkardı.",
    "ua": "Мій дя́дько одягну́в ку́ртку і зняв її в аеропорту́.",
    "uaPron": "miy DYADko odyahNUV KURTku i znyav yiYİ v aeroporTU",
    "correctIndex": 2,
    "options": [
      {
        "en": "My uncle wore a jacket, and he took off it at the airport.",
        "pron": "may ANkıl voor ı CEkıt, end hii tuk of it et dı ERport",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('took it off')."
      },
      {
        "en": "My uncle wore a jacket, and he taked it off at the airport.",
        "pron": "may ANkıl voor ı CEkıt, end hii teykt it of et dı ERport",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'take' düzensiz bir fiildir; Geçmiş Zaman (V2) hali 'taked' değil 'took'tur."
      },
      {
        "en": "My uncle wore a jacket, and he took it off at the airport.",
        "pron": "may ANkıl voor ı CEkıt, end hii tuk it of et dı ERport",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "My uncle wore a jacket, and he put it on at the airport.",
        "pron": "may ANkıl voor ı CEkıt, end hii put it on et dı ERport",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'put it on' giymek demektir; üzerindeki ceketi çıkarmak 'took it off'dur."
      },
      {
        "en": "My uncle wore a jacket, and he took it out at the airport.",
        "pron": "may ANkıl voor ı CEkıt, end hii tuk it aut et dı ERport",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Üzerindeki bir kıyafeti çıkarmak için 'take off' kullanılır, 'take out' değil."
      }
    ],
    "expTR": "'Take off' (kıyafet çıkarmak) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'took it off'.",
    "expEN": "'Take off' is separable, so the pronoun 'it' must go between 'took' and 'off'.",
    "expUA": "'Take off' (знімати одяг) — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "A2",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - Dört Gözle Beklemek (look forward to + V-ing)",
    "tr": "Bugün kimse teste girmeyi (test olmayı) dört gözle beklemiyor.",
    "ua": "Ніхто́ не чека́є з нетерпі́нням на склада́ння те́сту сього́дні.",
    "uaPron": "nihTO ne çeKAye z neterPİNnyam na sklaDANnya TEStu syoHODni",
    "correctIndex": 4,
    "options": [
      {
        "en": "Nobody is looking forward to take the test today.",
        "pron": "NOUbadi iz LUking FOORvırd tu teyk dı test tuDEY",
        "tag": "Hatalı Kalıp (-ing Kuralı)",
        "tagClass": "pv-trap",
        "whyNotTR": "'look forward to' kalıbındaki 'to' edat olduğu için arkasından gelen fiil yalın kalmaz, '-ing' alır ('taking')."
      },
      {
        "en": "Nobody are looking forward to taking the test today.",
        "pron": "NOUbadi aar LUking FOORvırd tu TEYking dı test tuDEY",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'Nobody' tekil özne sayıldığı için yardımcı fiil 'are' değil 'is' olmalıdır."
      },
      {
        "en": "Nobody is looking forward for taking the test today.",
        "pron": "NOUbadi iz LUking FOORvırd for TEYking dı test tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bu üç kelimeli kalıpta 'for' değil 'to' edatı kullanılır: 'look forward to'."
      },
      {
        "en": "Nobody is looking taking the test forward to today.",
        "pron": "NOUbadi iz LUking TEYking dı test FOORvırd tu tuDEY",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne en sona gelmelidir."
      },
      {
        "en": "Nobody is looking forward to taking the test today.",
        "pron": "NOUbadi iz LUking FOORvırd tu TEYking dı test tuDEY",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Look forward to' üç kelimeli ve bölünemeyen bir fiildir; arkasından fiil gelirse daima '-ing' alır ('taking').",
    "expEN": "'Look forward to' is an inseparable three-word phrasal verb followed by a gerund ('taking').",
    "expUA": "Після трислівного дієслова 'look forward to' дієслово завжди вживається із закінченням '-ing' ('taking')."
  },
  {
    "level": "A2",
    "sentenceType": "SOCIAL",
    "category": "3. Bölünemeyenler - Bakmak / İlgilenmek (look after)",
    "tr": "Hemşire hastanede herkesle ilgilenir (herkese bakar).",
    "ua": "Медсестра́ догляда́є за всіма́ в ліка́рні.",
    "uaPron": "medsestRA dohlyaDAye za vsiMA v liKARni",
    "correctIndex": 1,
    "options": [
      {
        "en": "The nurse looks everybody after at the hospital.",
        "pron": "dı nöörs luks EVribadi AFtır et dı HOSpitıl",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "'look after' bölünemeyen bir deyimsel fiildir; nesne ('everybody') araya giremez."
      },
      {
        "en": "The nurse looks after everybody at the hospital.",
        "pron": "dı nöörs luks AFtır EVribadi et dı HOSpitıl",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "The nurse look after everybody at the hospital.",
        "pron": "dı nöörs luk AFtır EVribadi et dı HOSpitıl",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'The nurse' tekil özne olduğu için fiil '-s' takısı alır ('looks after')."
      },
      {
        "en": "The nurse looks for everybody at the hospital.",
        "pron": "dı nöörs luks for EVribadi et dı HOSpitıl",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look for' aramak demektir; hastalara bakmak/ilgilenmek 'look after'dır."
      },
      {
        "en": "The nurse looks at everybody at the hospital.",
        "pron": "dı nöörs luks et EVribadi et dı HOSpitıl",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look at' sadece bakmak anlamındadır; bakımını üstlenmek 'look after'dır."
      }
    ],
    "expTR": "'Look after' (bakmak, ilgilenmek) bölünemeyen bir fiildir; nesne ('everybody') daima 'after' edatından sonra gelir.",
    "expEN": "'Look after' is inseparable; the object 'everybody' must follow 'after'.",
    "expUA": "'Look after' (доглядати) не розділяється; додаток завжди стоїть після 'after'."
  },
  {
    "level": "A2",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Yerine Kaldırmak (put away)",
    "tr": "Ev arkadaşım kıyafetlerini yıkadı ve onları yatak odasında yerine koydu.",
    "ua": "Мій сусі́д по кімна́ті ви́прав свій о́дяг і прибра́в його́ на мі́сце в спа́льні.",
    "uaPron": "miy suSİD po kimNAti VIprav sviy Odyah i prıbRAV yoHO na MİStse v SPALni",
    "correctIndex": 3,
    "options": [
      {
        "en": "My roommate washed his clothes and put away them in the bedroom.",
        "pron": "may RUUMmeyt voşt hiz kloudz end put ıVEY dem in dı BEDruum",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde çoğul zamir ('them') edattan sonra sona atılamaz; ortaya gelmelidir ('put them away')."
      },
      {
        "en": "My roommate washed his clothes and put they away in the bedroom.",
        "pron": "may RUUMmeyt voşt hiz kloudz end put dey ıVEY in dı BEDruum",
        "tag": "Zamir Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Fiilden sonra özne zamiri ('they') değil, nesne zamiri ('them') kullanılmalıdır."
      },
      {
        "en": "My roommate washed his clothes and put them off in the bedroom.",
        "pron": "may RUUMmeyt voşt hiz kloudz end put dem of in dı BEDruum",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "'put off' ertelemek demektir; eşyaları düzenli yerine kaldırmak 'put away'dir."
      },
      {
        "en": "My roommate washed his clothes and put them away in the bedroom.",
        "pron": "may RUUMmeyt voşt hiz kloudz end put dem ıVEY in dı BEDruum",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "My roommate washed his clothes and puts them away in the bedroom.",
        "pron": "may RUUMmeyt voşt hiz kloudz end puts dem ıVEY in dı BEDruum",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Cümle geçmiş zamanda olduğu için 'put' fiili '-s' takısı almaz (geçmiş hali de 'put'tur)."
      }
    ],
    "expTR": "'Put away' (yerine kaldırmak) bölünebilen bir fiildir; zamir ('them') mutlaka ortaya girer: 'put them away'.",
    "expEN": "'Put away' is separable, so the object pronoun 'them' must go between 'put' and 'away'.",
    "expUA": "'Put away' — роздільне дієслово, тому займенник 'them' ставиться посередині."
  },
  {
    "level": "A2",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Evden Taşınmak (move out)",
    "tr": "Misafirler daireden ne zaman taşındılar (ayrıldılar)?",
    "ua": "Коли́ го́сті ви́їхали з кварти́ри?",
    "uaPron": "koLI HOSti VIyıhalı z kvarTIrı",
    "correctIndex": 2,
    "options": [
      {
        "en": "When did the guests moved out of the apartment?",
        "pron": "ven did dı gests muuvd aut ov dı ıPAARTmınt",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Soru cümlesinde 'did' yardımcı fiili varken ana fiil geçmiş zaman eki almaz, yalın kalır ('move out')."
      },
      {
        "en": "When did the guests move in of the apartment?",
        "pron": "ven did dı gests muuv in ov dı ıPAARTmınt",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'move in' eve yerleşmek demektir; evden taşınarak ayrılmak 'move out'tur."
      },
      {
        "en": "When did the guests move out of the apartment?",
        "pron": "ven did dı gests muuv aut ov dı ıPAARTmınt",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "When the guests moved out of the apartment?",
        "pron": "ven dı gests muuvd aut ov dı ıPAARTmınt",
        "tag": "Soru Hali",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "When did the guests move out it of the apartment?",
        "pron": "ven did dı gests muuv aut it ov dı ıPAARTmınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'move out' doğrudan nesne almaz; araya 'it' zamiri eklenmez."
      }
    ],
    "expTR": "'Move out' (bir evden/daireden taşınarak ayrılmak) nesne almayan bir deyimsel fiildir.",
    "expEN": "'Move out' is an intransitive phrasal verb meaning to leave a home permanently.",
    "expUA": "'Move out' (виїжджати з квартири) вживається без прямого додатка."
  },
  {
    "level": "A2",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - Tükenmek / Bitmek (run out of)",
    "tr": "Kasiyerin dün markette poşetleri (çantaları) bitti.",
    "ua": "Учо́ра в каси́ра в магази́ні закі́нчилися паке́ти.",
    "uaPron": "uÇOra v kaSIra v mahaZİni zaKİNçılısya paKEtı",
    "correctIndex": 0,
    "options": [
      {
        "en": "The cashier ran out of bags at the grocery store yesterday.",
        "pron": "dı keŞİİR ren aut ov begz et dı GROUsıri stoor YEStırdey",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "The cashier ran out from bags at the grocery store yesterday.",
        "pron": "dı keŞİİR ren aut from begz et dı GROUsıri stoor YEStırdey",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir malzemenin bitmesi anlamındaki üç kelimeli kalıp 'run out from' değil 'run out of'dur."
      },
      {
        "en": "The cashier runned out of bags at the grocery store yesterday.",
        "pron": "dı keŞİİR rand aut ov begz et dı GROUsıri stoor YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'run' düzensiz bir fiildir; geçmiş zaman hali 'runned' değil 'ran'dir."
      },
      {
        "en": "The cashier ran bags out of at the grocery store yesterday.",
        "pron": "dı keŞİİR ren begz aut ov et dı GROUsıri stoor YEStırdey",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne ('bags') en sona gelmelidir."
      },
      {
        "en": "The cashier run out of bags at the grocery store yesterday.",
        "pron": "dı keŞİİR ran aut ov begz et dı GROUsıri stoor YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'yesterday' geçmiş zaman bildirdiği için 'ran out of' kullanılmalıdır."
      }
    ],
    "expTR": "'Run out of' (tükenmek / bitmek) üç kelimeli ve bölünemeyen bir fiildir; nesne ('bags') daima sonda yer alır.",
    "expEN": "'Run out of' is an inseparable three-word phrasal verb; the object always comes at the end.",
    "expUA": "'Run out of' — нероздільне трислівне дієслово; додаток завжди стоїть у кінці."
  },
  {
    "level": "A2",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Bırakmak / Vazgeçmek (give up)",
    "tr": "Teyzem her gün kahve içerdi, bu yüzden onu bıraktı.",
    "ua": "Моя́ ті́тка пила́ ка́ву щодня́, тому́ вона́ ки́нула її пи́ти.",
    "uaPron": "moYA TİTka pıLA KAvu şçodNYA, toMU voNA KInula yiYİ PItı",
    "correctIndex": 4,
    "options": [
      {
        "en": "My aunt drank coffee every day, so she gave up it.",
        "pron": "may ent drenk KOfi EVri dey, sou şii geyv ap it",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('gave it up')."
      },
      {
        "en": "My aunt drank coffee every day, so she gived it up.",
        "pron": "may ent drenk KOfi EVri dey, sou şii givd it ap",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'give' düzensiz bir fiildir; geçmiş zaman hali 'gived' değil 'gave'dir."
      },
      {
        "en": "My aunt drank coffee every day, so she took it up.",
        "pron": "may ent drenk KOfi EVri dey, sou şii tuk it ap",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'take up' yeni bir şeye başlamak demektir; bir alışkanlığı bırakmak 'gave it up'tır."
      },
      {
        "en": "My aunt drank coffee every day, so she gave it off.",
        "pron": "may ent drenk KOfi EVri dey, sou şii geyv it of",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir alışkanlıktan vazgeçmek anlamı 'give up' ile kurulur."
      },
      {
        "en": "My aunt drank coffee every day, so she gave it up.",
        "pron": "may ent drenk KOfi EVri dey, sou şii geyv it ap",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Give up' (bırakmak / vazgeçmek) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'gave it up'.",
    "expEN": "'Give up' is separable, so the object pronoun 'it' must go between 'gave' and 'up'.",
    "expUA": "'Give up' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "A2",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Geri Dönmek (get back)",
    "tr": "Şoför tren garına ne zaman geri döndü?",
    "ua": "Коли́ воді́й поверну́вся на вокза́л?",
    "uaPron": "koLI voDİY poverNUVsya na vokZAL",
    "correctIndex": 1,
    "options": [
      {
        "en": "When did the driver got back to the train station?",
        "pron": "ven did dı DRAYvır got bek tu dı treyn STEYşın",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Soru cümlesinde 'did' yardımcı fiili varken ana fiil geçmiş zaman ('got') olmaz, yalın kalır ('get back')."
      },
      {
        "en": "When did the driver get back to the train station?",
        "pron": "ven did dı DRAYvır get bek tu dı treyn STEYşın",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "When did the driver get off to the train station?",
        "pron": "ven did dı DRAYvır get of tu dı treyn STEYşın",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'get off' araçtan inmek demektir; geri dönmek 'get back'tir."
      },
      {
        "en": "When the driver got back to the train station?",
        "pron": "ven dı DRAYvır got bek tu dı treyn STEYşın",
        "tag": "Soru Hali",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "When did the driver get back it to the train station?",
        "pron": "ven did dı DRAYvır get bek it tu dı treyn STEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'get back' nesne almayan bir deyimsel fiildir; araya 'it' eklenmez."
      }
    ],
    "expTR": "'Get back' (geri dönmek) nesne almayan bir deyimsel fiildir ve edatı bitişik kullanılır.",
    "expEN": "'Get back' is an intransitive phrasal verb meaning to return to a place.",
    "expUA": "'Get back' (повертатися) не потребує прямого додатка."
  },
  {
    "level": "A2",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - İyi Anlaşmak (get along with)",
    "tr": "Garson kasiyerle neden iyi anlaşmıyor?",
    "ua": "Чому́ офіціа́нт не ла́днає з каси́ром?",
    "uaPron": "çoMU ofitsiANT ne LADnaye z kaSIrom",
    "correctIndex": 3,
    "options": [
      {
        "en": "Why doesn't the waiter get along to the cashier?",
        "pron": "vay DAZınt dı VEYtır get ıLONG tu dı keŞİİR",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Biriyle iyi anlaşmak anlamındaki üç kelimeli kalıp 'get along to' değil 'get along with'dir."
      },
      {
        "en": "Why don't the waiter get along with the cashier?",
        "pron": "vay dount dı VEYtır get ıLONG vid dı keŞİİR",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'the waiter' tekil özne olduğu için olumsuz soru 'doesn't' ile kurulmalıdır."
      },
      {
        "en": "Why doesn't the waiter get the cashier along with?",
        "pron": "vay DAZınt dı VEYtır get dı keŞİİR ıLONG vid",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne ('the cashier') en sona gelmelidir."
      },
      {
        "en": "Why doesn't the waiter get along with the cashier?",
        "pron": "vay DAZınt dı VEYtır get ıLONG vid dı keŞİİR",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "Why doesn't the waiter gets along with the cashier?",
        "pron": "vay DAZınt dı VEYtır gets ıLONG vid dı keŞİİR",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'doesn't' yardımcı fiili varken ana fiil '-s' takısı almaz ('get')."
      }
    ],
    "expTR": "'Get along with' (iyi anlaşmak) üç kelimeli ve bölünemeyen bir fiildir; nesne ('the cashier') daima sonda yer alır.",
    "expEN": "'Get along with' is an inseparable three-word phrasal verb; the object always comes at the end.",
    "expUA": "'Get along with' — нероздільне трислівне дієслово; додаток завжди стоїть у кінці."
  },
  {
    "level": "A2",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Kıyafet Denemek (try on)",
    "tr": "Misafir ceketi beğendi ve alışveriş merkezinde onu denedi.",
    "ua": "Гість вподо́бав ку́ртку і примі́ряв її в торго́вому це́нтрі.",
    "uaPron": "hist vpoDObav KURTku i prıMİryav yiYİ v torHOvomu TSENtri",
    "correctIndex": 3,
    "options": [
      {
        "en": "The guest liked the jacket and tried on it at the shopping mall.",
        "pron": "dı gest laykt dı CEkıt end trayd on it et dı ŞAping mool",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('tried it on')."
      },
      {
        "en": "The guest liked the jacket and tryed it on at the shopping mall.",
        "pron": "dı gest laykt dı CEkıt end trayd it on et dı ŞAping mool",
        "tag": "Yazım / Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'try' fiili geçmiş zamanda '-y' düşerek '-ied' alır ('tried')."
      },
      {
        "en": "The guest liked the jacket and tried it off at the shopping mall.",
        "pron": "dı gest laykt dı CEkıt end trayd it of et dı ŞAping mool",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir kıyafeti üzerine giyip denemek için 'try on' kullanılır, 'try off' değil."
      },
      {
        "en": "The guest liked the jacket and tried it on at the shopping mall.",
        "pron": "dı gest laykt dı CEkıt end trayd it on et dı ŞAping mool",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "The guest liked the jacket and try it on at the shopping mall.",
        "pron": "dı gest laykt dı CEkıt end tray it on et dı ŞAping mool",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Cümle geçmiş zamanda olduğu için ikinci fiil de geçmiş zaman ('tried') olmalıdır."
      }
    ],
    "expTR": "'Try on' (kıyafet denemek) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'tried it on'.",
    "expEN": "'Try on' is separable, so the pronoun 'it' must go between 'tried' and 'on'.",
    "expUA": "'Try on' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "A2",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Yerine Kaldırmak (put away)",
    "tr": "Erkek kardeşim kıyafetlerini yıkadı ve onları yatak odasında yerine koydu.",
    "ua": "Мій брат ви́прав свій о́дяг і прибра́в його́ на мі́сце в спа́льні.",
    "uaPron": "miy brat VIprav sviy Odyah i prıbRAV yoHO na MİStse v SPALni",
    "correctIndex": 3,
    "options": [
      {
        "en": "My brother washed his clothes and put away them in the bedroom.",
        "pron": "may BRAadır voşt hiz kloudz end put ıVEY dem in dı BEDruum",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde çoğul zamir ('them') edattan sonra sona atılamaz; ortaya gelmelidir ('put them away')."
      },
      {
        "en": "My brother washed his clothes and put they away in the bedroom.",
        "pron": "may BRAadır voşt hiz kloudz end put dey ıVEY in dı BEDruum",
        "tag": "Zamir Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Fiilden sonra özne zamiri ('they') değil, nesne zamiri ('them') kullanılmalıdır."
      },
      {
        "en": "My brother washed his clothes and put them off in the bedroom.",
        "pron": "may BRAadır voşt hiz kloudz end put dem of in dı BEDruum",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "'put off' ertelemek demektir; eşyaları düzenli yerine kaldırmak 'put away'dir."
      },
      {
        "en": "My brother washed his clothes and put them away in the bedroom.",
        "pron": "may BRAadır voşt hiz kloudz end put dem ıVEY in dı BEDruum",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "My brother washed his clothes and puts them away in the bedroom.",
        "pron": "may BRAadır voşt hiz kloudz end puts dem ıVEY in dı BEDruum",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Cümle geçmiş zamanda olduğu için 'put' fiili '-s' takısı almaz (geçmiş hali de 'put'tur)."
      }
    ],
    "expTR": "'Put away' (yerine kaldırmak) bölünebilen bir fiildir; zamir ('them') mutlaka ortaya girer: 'put them away'.",
    "expEN": "'Put away' is separable, so the object pronoun 'them' must go between 'put' and 'away'.",
    "expUA": "'Put away' — роздільне дієслово, тому займенник 'them' ставиться посередині."
  },
  {
    "level": "A2",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Evden Taşınmak (move out)",
    "tr": "Komşularım daireden ne zaman taşındılar (ayrıldılar)?",
    "ua": "Коли́ мої́ сусі́ди ви́їхали з кварти́ри?",
    "uaPron": "koLI moYİ suSİdı VIyıhalı z kvarTIrı",
    "correctIndex": 2,
    "options": [
      {
        "en": "When did my neighbors moved out of the apartment?",
        "pron": "ven did may NEYbırz muuvd aut ov dı ıPAARTmınt",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Soru cümlesinde 'did' yardımcı fiili varken ana fiil geçmiş zaman eki almaz, yalın kalır ('move out')."
      },
      {
        "en": "When did my neighbors move in of the apartment?",
        "pron": "ven did may NEYbırz muuv in ov dı ıPAARTmınt",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'move in' eve yerleşmek demektir; evden taşınarak ayrılmak 'move out'tur."
      },
      {
        "en": "When did my neighbors move out of the apartment?",
        "pron": "ven did may NEYbırz muuv aut ov dı ıPAARTmınt",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "When my neighbors moved out of the apartment?",
        "pron": "ven may NEYbırz muuvd aut ov dı ıPAARTmınt",
        "tag": "Soru Hali",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "When did my neighbors move out it of the apartment?",
        "pron": "ven did may NEYbırz muuv aut it ov dı ıPAARTmınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'move out' doğrudan nesne almaz; araya 'it' zamiri eklenmez."
      }
    ],
    "expTR": "'Move out' (bir evden/daireden taşınarak ayrılmak) nesne almayan bir deyimsel fiildir.",
    "expEN": "'Move out' is an intransitive phrasal verb meaning to leave a home permanently.",
    "expUA": "'Move out' (виїжджати з квартири) вживається без прямого додатка."
  },
  {
    "level": "A2",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Bırakmak / Vazgeçmek (give up)",
    "tr": "Amcam her gün kahve içerdi, bu yüzden onu bıraktı.",
    "ua": "Мій дя́дько пив ка́ву щодня́, тому́ він ки́нув її пи́ти.",
    "uaPron": "miy DYADko pıv KAvu şçodNYA, toMU vin KInuv yiYİ PItı",
    "correctIndex": 4,
    "options": [
      {
        "en": "My uncle drank coffee every day, so he gave up it.",
        "pron": "may ANkıl drenk KOfi EVri dey, sou hii geyv ap it",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('gave it up')."
      },
      {
        "en": "My uncle drank coffee every day, so he gived it up.",
        "pron": "may ANkıl drenk KOfi EVri dey, sou hii givd it ap",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'give' düzensiz bir fiildir; geçmiş zaman hali 'gived' değil 'gave'dir."
      },
      {
        "en": "My uncle drank coffee every day, so he took it up.",
        "pron": "may ANkıl drenk KOfi EVri dey, sou hii tuk it ap",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'take up' yeni bir şeye başlamak demektir; bir alışkanlığı bırakmak 'gave it up'tır."
      },
      {
        "en": "My uncle drank coffee every day, so he gave it off.",
        "pron": "may ANkıl drenk KOfi EVri dey, sou hii geyv it of",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir alışkanlıktan vazgeçmek anlamı 'give up' ile kurulur."
      },
      {
        "en": "My uncle drank coffee every day, so he gave it up.",
        "pron": "may ANkıl drenk KOfi EVri dey, sou hii geyv it ap",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Give up' (bırakmak / vazgeçmek) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'gave it up'.",
    "expEN": "'Give up' is separable, so the object pronoun 'it' must go between 'gave' and 'up'.",
    "expUA": "'Give up' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "A2",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - İyi Anlaşmak (get along with)",
    "tr": "Kız kardeşim garsonla neden iyi anlaşmıyor?",
    "ua": "Чому́ моя́ сестра́ не ла́днає з офіціа́нтом?",
    "uaPron": "çoMU moYA sestRA ne LADnaye z ofitsiANtom",
    "correctIndex": 3,
    "options": [
      {
        "en": "Why doesn't my sister get along to the waiter?",
        "pron": "vay DAZınt may SİStır get ıLONG tu dı VEYtır",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Biriyle iyi anlaşmak anlamındaki üç kelimeli kalıp 'get along to' değil 'get along with'dir."
      },
      {
        "en": "Why don't my sister get along with the waiter?",
        "pron": "vay dount may SİStır get ıLONG vid dı VEYtır",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'my sister' tekil özne olduğu için olumsuz soru 'doesn't' ile kurulmalıdır."
      },
      {
        "en": "Why doesn't my sister get the waiter along with?",
        "pron": "vay DAZınt may SİStır get dı VEYtır ıLONG vid",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne ('the waiter') en sona gelmelidir."
      },
      {
        "en": "Why doesn't my sister get along with the waiter?",
        "pron": "vay DAZınt may SİStır get ıLONG vid dı VEYtır",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "Why doesn't my sister gets along with the waiter?",
        "pron": "vay DAZınt may SİStır gets ıLONG vid dı VEYtır",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'doesn't' yardımcı fiili varken ana fiil '-s' takısı almaz ('get')."
      }
    ],
    "expTR": "'Get along with' (iyi anlaşmak) üç kelimeli ve bölünemeyen bir fiildir; nesne ('the waiter') daima sonda yer alır.",
    "expEN": "'Get along with' is an inseparable three-word phrasal verb; the object always comes at the end.",
    "expUA": "'Get along with' — нероздільне трислівне дієслово; додаток завжди стоїть у кінці."
  },
  {
    "level": "A2",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Biniş Kaydı Yaptırmak (check in)",
    "tr": "Ev arkadaşım havaalanında saat kaçta biniş kaydı yaptırdı?",
    "ua": "О ко́трій годи́ні мій сусі́д по кімна́ті зареєструва́вся в аеропорту́?",
    "uaPron": "o KOTriy hoDIni miy suSİD po kimNAti zareyestruVAVsya v aeroporTU",
    "correctIndex": 1,
    "options": [
      {
        "en": "What time did my roommate checked in at the airport?",
        "pron": "vat taym did may RUUMmeyt çekt in et dı ERport",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Soru cümlesinde 'did' yardımcı fiili varken ana fiil '-ed' almaz, yalın kalır ('check in')."
      },
      {
        "en": "What time did my roommate check in at the airport?",
        "pron": "vat taym did may RUUMmeyt çek in et dı ERport",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "What time did my roommate check out at the airport?",
        "pron": "vat taym did may RUUMmeyt çek aut et dı ERport",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'check out' otelden çıkış yapmak demektir; uçuş kaydı yaptırmak 'check in'dir."
      },
      {
        "en": "What time my roommate checked in at the airport?",
        "pron": "vat taym may RUUMmeyt çekt in et dı ERport",
        "tag": "Soru Hali",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "What time did my roommate check in it at the airport?",
        "pron": "vat taym did may RUUMmeyt çek in it et dı ERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'check in' doğrudan nesne almaz; sonuna 'it' zamiri eklenmez."
      }
    ],
    "expTR": "'Check in' (havaalanında/otelde giriş kaydı yaptırmak) nesne almayan bir deyimsel fiildir.",
    "expEN": "'Check in' is an intransitive phrasal verb meaning to register at an airport or hotel.",
    "expUA": "'Check in' (реєструватися на рейс або в готелі) вживається без прямого додатка."
  },
  {
    "level": "A2",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Arabayla Almak (pick up)",
    "tr": "Erkek kardeşim tren garındaydı, bu yüzden kuzenim onu arabayla aldı.",
    "ua": "Мій брат був на вокза́лі, тому́ мій двою́рідний брат забра́в його́.",
    "uaPron": "miy brat buv na vokZAli, toMU miy dvoYUrıdnıy brat zabRAV yoHO",
    "correctIndex": 3,
    "options": [
      {
        "en": "My brother was at the train station, so my cousin picked up him.",
        "pron": "may BRAadır vaz et dı treyn STEYşın, sou may KAzın pikt ap him",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('him') edattan sonra sona atılamaz; ortaya gelmelidir ('picked him up')."
      },
      {
        "en": "My brother was at the train station, so my cousin picked he up.",
        "pron": "may BRAadır vaz et dı treyn STEYşın, sou may KAzın pikt hii ap",
        "tag": "Zamir Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Fiilden sonra özne zamiri ('he') değil, nesne zamiri ('him') kullanılmalıdır."
      },
      {
        "en": "My brother was at the train station, so my cousin picked him off.",
        "pron": "may BRAadır vaz et dı treyn STEYşın, sou may KAzın pikt him of",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Birini istasyondan veya havaalanından almak anlamı 'pick up' ile kurulur."
      },
      {
        "en": "My brother was at the train station, so my cousin picked him up.",
        "pron": "may BRAadır vaz et dı treyn STEYşın, sou may KAzın pikt him ap",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "My brother was at the train station, so my cousin pick him up.",
        "pron": "may BRAadır vaz et dı treyn STEYşın, sou may KAzın pik him ap",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Cümle geçmiş zamanda ('was') olduğu için ana fiil '-ed' almalıdır ('picked')."
      }
    ],
    "expTR": "'Pick up' (birini bir yerden almak) bölünebilen bir fiildir; zamir ('him') mutlaka ortaya girer: 'picked him up'.",
    "expEN": "'Pick up' is separable, so the object pronoun 'him' must go between 'picked' and 'up'.",
    "expUA": "'Pick up' — роздільне дієслово, тому займенник 'him' ставиться посередині."
  },
  {
    "level": "A2",
    "sentenceType": "SOCIAL",
    "category": "1. Nesne Almayanlar - Vakit Geçirmek (hang out)",
    "tr": "Hafta sonu kafede herkes takılır (vakit geçirir) mı?",
    "ua": "Чи всі прово́дять час у кав'я́рні на вихідни́х?",
    "uaPron": "çı vsi proVOdyat ças u kavYARni na vıhidNIH",
    "correctIndex": 0,
    "options": [
      {
        "en": "Does everybody hang out at the cafe on the weekend?",
        "pron": "daz EVribadi heng aut et dı keFEY on dı Vİİkend",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "Do everybody hang out at the cafe on the weekend?",
        "pron": "duu EVribadi heng aut et dı keFEY on dı Vİİkend",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'everybody' dilbilgisinde tekil özne sayıldığı için soru 'Does' ile başlamalıdır."
      },
      {
        "en": "Does everybody hang up at the cafe on the weekend?",
        "pron": "daz EVribadi heng ap et dı keFEY on dı Vİİkend",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'hang up' telefonu kapatmak demektir; bir mekânda vakit geçirmek 'hang out'tur."
      },
      {
        "en": "Does everybody hang out it at the cafe on the weekend?",
        "pron": "daz EVribadi heng aut it et dı keFEY on dı Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'hang out' nesne almayan bir deyimsel fiildir; sonuna 'it' eklenmez."
      },
      {
        "en": "Does everybody hangs out at the cafe on the weekend?",
        "pron": "daz EVribadi hengz aut et dı keFEY on dı Vİİkend",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'Does' yardımcı fiili varken ana fiil '-s' takısı almaz ('hang out')."
      }
    ],
    "expTR": "'Hang out' (vakit geçirmek / takılmak) nesne almayan bir deyimsel fiildir.",
    "expEN": "'Hang out' is an intransitive phrasal verb meaning to spend time relaxing socially.",
    "expUA": "'Hang out' (проводити час) не потребує прямого додатка."
  },
  {
    "level": "A2",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Geri Göndermek (send back)",
    "tr": "Birisi mektubu aldı ve dün onu geri gönderdi.",
    "ua": "Хтось отри́мав листа́ і вчо́ра відпра́вив його́ наза́д.",
    "uaPron": "htos otRImav lısTA i VÇOra vidPRAvıv yoHO naZAD",
    "correctIndex": 4,
    "options": [
      {
        "en": "Someone received the letter and sent back it yesterday.",
        "pron": "SAMvan riSİİVD dı LEtır end sent bek it YEStırdey",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('sent it back')."
      },
      {
        "en": "Someone received the letter and sended it back yesterday.",
        "pron": "SAMvan riSİİVD dı LEtır end SENdıd it bek YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'send' düzensiz bir fiildir; Geçmiş Zaman (V2) hali 'sended' değil 'sent'tir."
      },
      {
        "en": "Someone received the letter and sent it off yesterday.",
        "pron": "SAMvan riSİİVD dı LEtır end sent it of YEStırdey",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir şeyi geldiği yere iade edip geri göndermek için 'send back' kullanılır."
      },
      {
        "en": "Someone received the letter and send it back yesterday.",
        "pron": "SAMvan riSİİVD dı LEtır end send it bek YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'yesterday' geçmiş zaman bildirdiği için 'sent it back' kullanılmalıdır."
      },
      {
        "en": "Someone received the letter and sent it back yesterday.",
        "pron": "SAMvan riSİİVD dı LEtır end sent it bek YEStırdey",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Send back' (geri göndermek) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'sent it back'.",
    "expEN": "'Send back' is separable, so the object pronoun 'it' must go between 'sent' and 'back'.",
    "expUA": "'Send back' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "A2",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Yola Çıkmak (set off)",
    "tr": "Annem ve babam sabah tatilleri için yola çıktılar.",
    "ua": "Мої́ батьки́ виру́шили у свою́ відпу́стку вра́нці.",
    "uaPron": "moYİ batKI vıRUşılı u svoYU vidPUSTku VRANtsi",
    "correctIndex": 2,
    "options": [
      {
        "en": "My parents setted off for their vacation in the morning.",
        "pron": "may PErınts SEtıd of for deır veyKEYşın in dı MOORning",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'set' düzensiz bir fiildir; geçmiş zaman hali 'setted' değil yine 'set'tir ('set off')."
      },
      {
        "en": "My parents set out of for their vacation in the morning.",
        "pron": "may PErınts set aut ov for deır veyKEYşın in dı MOORning",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Yola koyulmak için 'set off' kullanılır, arkasına 'out of' getirilmez."
      },
      {
        "en": "My parents set off for their vacation in the morning.",
        "pron": "may PErınts set of for deır veyKEYşın in dı MOORning",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "My parents set off it for their vacation in the morning.",
        "pron": "may PErınts set of it for deır veyKEYşın in dı MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'set off' nesne almayan bir deyimsel fiildir; 'it' eklenmez."
      },
      {
        "en": "My parents get off for their vacation in the morning.",
        "pron": "may PErınts get of for deır veyKEYşın in dı MOORning",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'get off' araçtan inmek demektir; yolculuğa çıkmak 'set off'tur."
      }
    ],
    "expTR": "'Set off' (yola çıkmak) nesne almayan bir deyimsel fiildir ve 'set' fiilinin geçmiş hali yine 'set'tir.",
    "expEN": "'Set off' is an intransitive phrasal verb meaning to start a journey; the past form of 'set' is 'set'.",
    "expUA": "'Set off' (вирушати в дорогу) не потребує додатка; минулий час від 'set' — 'set'."
  },
  {
    "level": "A2",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - Tükenmek / Bitmek (run out of)",
    "tr": "Komşumun dün akşam ilacı bitti (tükendi).",
    "ua": "Учо́ра вве́чері в мого́ сусі́да закі́нчилися лі́ки.",
    "uaPron": "uÇOra VVEçeri v moHO suSİda zaKİNçılısya Lİkı",
    "correctIndex": 1,
    "options": [
      {
        "en": "My neighbor ran out from medicine yesterday evening.",
        "pron": "may NEYbır ren aut from MEdısın YEStırdey İİVning",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir şeyin tükenmesi anlamındaki üç kelimeli kalıp 'run out from' değil 'run out of'dur."
      },
      {
        "en": "My neighbor ran out of medicine yesterday evening.",
        "pron": "may NEYbır ren aut ov MEdısın YEStırdey İİVning",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "My neighbor runned out of medicine yesterday evening.",
        "pron": "may NEYbır rand aut ov MEdısın YEStırdey İİVning",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'run' düzensiz bir fiildir; Geçmiş Zaman (V2) hali 'runned' değil 'ran'dir."
      },
      {
        "en": "My neighbor ran medicine out of yesterday evening.",
        "pron": "may NEYbır ren MEdısın aut ov YEStırdey İİVning",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne ('medicine') en sona gelmelidir."
      },
      {
        "en": "My neighbor runs out of medicine yesterday evening.",
        "pron": "may NEYbır ranz aut ov MEdısın YEStırdey İİVning",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'yesterday evening' geçmiş zaman bildirdiği için 'ran out of' kullanılmalıdır."
      }
    ],
    "expTR": "'Run out of' (tükenmek) üç kelimeli ve bölünemeyen bir fiildir; nesne ('medicine') daima sonda yer alır.",
    "expEN": "'Run out of' is an inseparable three-word phrasal verb; the object always comes at the end.",
    "expUA": "'Run out of' — нероздільне трислівне дієслово; додаток завжди стоїть у кінці."
  },
  {
    "level": "A2",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Yerden Almak / Teslim Almak (pick up)",
    "tr": "Şoför havaalanında bavulu gördü ve onu aldı.",
    "ua": "Воді́й поба́чив валі́зу в аеропорту́ і забра́в її.",
    "uaPron": "voDİY poBAçıv vaLİzu v aeroporTU i zabRAV yiYİ",
    "correctIndex": 3,
    "options": [
      {
        "en": "The driver saw the suitcase at the airport and picked up it.",
        "pron": "dı DRAYvır soo dı SUUTkeys et dı ERport end pikt ap it",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('picked it up')."
      },
      {
        "en": "The driver saw the suitcase at the airport and pick it up.",
        "pron": "dı DRAYvır soo dı SUUTkeys et dı ERport end pik it ap",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Cümle geçmiş zamanda ('saw') olduğu için ikinci fiil de '-ed' almalıdır ('picked')."
      },
      {
        "en": "The driver saw the suitcase at the airport and picked it off.",
        "pron": "dı DRAYvır soo dı SUUTkeys et dı ERport end pikt it of",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir eşyayı yerden veya teslim noktasından almak için 'pick up' kullanılır."
      },
      {
        "en": "The driver saw the suitcase at the airport and picked it up.",
        "pron": "dı DRAYvır soo dı SUUTkeys et dı ERport end pikt it ap",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "The driver saw the suitcase at the airport and picked it in.",
        "pron": "dı DRAYvır soo dı SUUTkeys et dı ERport end pikt it in",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Doğru deyimsel fiil 'pick up'tır."
      }
    ],
    "expTR": "'Pick up' (almak) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'picked it up'.",
    "expEN": "'Pick up' is separable, so the pronoun 'it' must go between 'picked' and 'up'.",
    "expUA": "'Pick up' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "A2",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - İyi Anlaşmak (get along with)",
    "tr": "Amcam ofisindeki herkesle iyi anlaşır.",
    "ua": "Мій дя́дько до́бре ла́днає з усіма́ у своє́му о́фісі.",
    "uaPron": "miy DYADko DOBre LADnaye z usiMA u svoYEmu Ofisi",
    "correctIndex": 0,
    "options": [
      {
        "en": "My uncle gets along with everybody at his office.",
        "pron": "may ANkıl gets ıLONG vid EVribadi et hiz Ofıs",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "My uncle gets along to everybody at his office.",
        "pron": "may ANkıl gets ıLONG tu EVribadi et hiz Ofıs",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Biriyle iyi anlaşmak anlamında 'get along to' değil 'get along with' kullanılır."
      },
      {
        "en": "My uncle gets everybody along with at his office.",
        "pron": "may ANkıl gets EVribadi ıLONG vid et hiz Ofıs",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne ('everybody') en sona gelmelidir."
      },
      {
        "en": "My uncle get along with everybody at his office.",
        "pron": "may ANkıl get ıLONG vid EVribadi et hiz Ofıs",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'My uncle' tekil özne olduğu için Geniş Zamanda fiil '-s' takısı alır ('gets')."
      },
      {
        "en": "My uncle gets over with everybody at his office.",
        "pron": "may ANkıl gets OUvır vid EVribadi et hiz Ofıs",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'get over' bir üzüntüyü/hastalığı atlatmak demektir; iyi anlaşmak 'get along with'dir."
      }
    ],
    "expTR": "'Get along with' (iyi anlaşmak) üç kelimeli ve bölünemeyen bir fiildir; nesne ('everybody') daima sonda yer alır.",
    "expEN": "'Get along with' is an inseparable three-word phrasal verb; the object always comes at the end.",
    "expUA": "'Get along with' — нероздільне трислівне дієслово; додаток завжди стоїть у кінці."
  },
  {
    "level": "A2",
    "sentenceType": "TRAVEL",
    "category": "3. Bölünemeyenler - Toplu Taşımadan İnmek (get off)",
    "tr": "Misafir dün otobüsten nerede indi?",
    "ua": "Де гість ви́йшов з авто́буса вчо́ра?",
    "uaPron": "de hist VIyşov z avTObusa VÇOra",
    "correctIndex": 4,
    "options": [
      {
        "en": "Where did the guest get out the bus yesterday?",
        "pron": "veer did dı gest get aut dı bas YEStırdey",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Otobüs, tren ve uçak gibi toplu taşıma araçlarından inmek için 'get out' değil 'get off' kullanılır."
      },
      {
        "en": "Where did the guest get the bus off yesterday?",
        "pron": "veer did dı gest get dı bas of YEStırdey",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "'get off' bölünemeyen bir fiildir; nesne ('the bus') araya giremez."
      },
      {
        "en": "Where did the guest got off the bus yesterday?",
        "pron": "veer did dı gest got of dı bas YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Soru cümlesinde 'did' yardımcı fiili varken ana fiil yalın kalır ('get off')."
      },
      {
        "en": "Where the guest got off the bus yesterday?",
        "pron": "veer dı gest got of dı bas YEStırdey",
        "tag": "Soru Hali",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "Where did the guest get off the bus yesterday?",
        "pron": "veer did dı gest get of dı bas YEStırdey",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Get off' (toplu taşımadan inmek) bölünemeyen bir deyimsel fiildir; nesne ('the bus') edattan sonra gelir.",
    "expEN": "'Get off' is inseparable, so 'the bus' must come immediately after 'off'.",
    "expUA": "'Get off' (виходити з автобуса) не розділяється; додаток стоїть після 'off'."
  },
  {
    "level": "A2",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - Dört Gözle Beklemek (look forward to + V-ing)",
    "tr": "Teyzem tatilde şehri ziyaret etmeyi dört gözle bekliyor.",
    "ua": "Моя́ ті́тка з нетерпі́нням чека́є на пої́здку до мі́ста на свя́та.",
    "uaPron": "moYA TİTka z neterPİNnyam çeKAye na poYİZDku do MİSta na SVYAta",
    "correctIndex": 2,
    "options": [
      {
        "en": "My aunt is looking forward to visit the city on holiday.",
        "pron": "may ent iz LUking FOORvırd tu Vİzit dı Sİti on HAlıdey",
        "tag": "Hatalı Kalıp (-ing Kuralı)",
        "tagClass": "pv-trap",
        "whyNotTR": "'look forward to' kalıbındaki 'to' edat olduğu için arkasından gelen fiil yalın kalmaz, '-ing' alır ('visiting')."
      },
      {
        "en": "My aunt is looking forward for visiting the city on holiday.",
        "pron": "may ent iz LUking FOORvırd for Vİzıting dı Sİti on HAlıdey",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bu üç kelimeli kalıpta 'for' değil 'to' edatı kullanılır: 'look forward to'."
      },
      {
        "en": "My aunt is looking forward to visiting the city on holiday.",
        "pron": "may ent iz LUking FOORvırd tu Vİzıting dı Sİti on HAlıdey",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "My aunt are looking forward to visiting the city on holiday.",
        "pron": "may ent aar LUking FOORvırd tu Vİzıting dı Sİti on HAlıdey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'My aunt' tekil özne olduğu için yardımcı fiil 'are' değil 'is' olmalıdır."
      },
      {
        "en": "My aunt is looking visiting the city forward to on holiday.",
        "pron": "may ent iz LUking Vİzıting dı Sİti FOORvırd tu on HAlıdey",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne en sona gelmelidir."
      }
    ],
    "expTR": "'Look forward to' üç kelimeli ve bölünemeyen bir fiildir; arkasından fiil gelirse daima '-ing' alır ('visiting').",
    "expEN": "'Look forward to' is an inseparable three-word phrasal verb followed by a gerund ('visiting').",
    "expUA": "Після трислівного дієслова 'look forward to' дієслово завжди вживається із закінченням '-ing' ('visiting')."
  },
  {
    "level": "A2",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Otelden Çıkış Yapmak (check out)",
    "tr": "Turistler dün otelden saat kaçta çıkış yaptılar?",
    "ua": "О ко́трій годи́ні тури́сти ви́писалися з готе́лю вчо́ра?",
    "uaPron": "o KOTriy hoDIni tuRIStı VIpısalısya z hoTElyu VÇOra",
    "correctIndex": 2,
    "options": [
      {
        "en": "What time did the tourists checked out of the hotel yesterday?",
        "pron": "vat taym did dı TUUrists çekt aut ov dı houTEL YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Soru cümlesinde 'did' yardımcı fiili varken ana fiil '-ed' almaz, yalın kalır ('check out')."
      },
      {
        "en": "What time did the tourists check in of the hotel yesterday?",
        "pron": "vat taym did dı TUUrists çek in ov dı houTEL YEStırdey",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'check in' otele giriş yapmak demektir; çıkış yapmak 'check out'tur."
      },
      {
        "en": "What time did the tourists check out of the hotel yesterday?",
        "pron": "vat taym did dı TUUrists çek aut ov dı houTEL YEStırdey",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "What time the tourists checked out of the hotel yesterday?",
        "pron": "vat taym dı TUUrists çekt aut ov dı houTEL YEStırdey",
        "tag": "Soru Hali",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "What time did the tourists check out it of the hotel yesterday?",
        "pron": "vat taym did dı TUUrists çek aut it ov dı houTEL YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'check out' doğrudan nesne almaz; araya 'it' zamiri eklenmez."
      }
    ],
    "expTR": "'Check out' (otelden çıkış yapmak) nesne almayan bir deyimsel fiildir.",
    "expEN": "'Check out' is an intransitive phrasal verb meaning to leave a hotel after paying.",
    "expUA": "'Check out' (виписатися з готелю) вживається без прямого додатка."
  },
  {
    "level": "A2",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Giymek (put on)",
    "tr": "Hava soğuktu, bu yüzden hemşire yeni ceketini aldı ve onu giydi.",
    "ua": "Пого́да була́ холо́дною, тому́ медсестра́ взяла́ нову́ ку́ртку й одягну́ла її.",
    "uaPron": "poHOda buLA hoLODnoyu, toMU medsestRA vzyaLA noVU KURTku y odyahNUla yiYİ",
    "correctIndex": 0,
    "options": [
      {
        "en": "The weather was cold, so the nurse took her new jacket and put it on.",
        "pron": "dı VEdır vaz kould, sou dı nöörs tuk hör nyuu CEkıt end put it on",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "The weather was cold, so the nurse took her new jacket and put on it.",
        "pron": "dı VEdır vaz kould, sou dı nöörs tuk hör nyuu CEkıt end put on it",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('put it on')."
      },
      {
        "en": "The weather was cold, so the nurse took her new jacket and took it off.",
        "pron": "dı VEdır vaz kould, sou dı nöörs tuk hör nyuu CEkıt end tuk it of",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'take off' kıyafet çıkarmak demektir; giymek anlamı 'put it on' ile kurulur."
      },
      {
        "en": "The weather was cold, so the nurse took her new jacket and puts it on.",
        "pron": "dı VEdır vaz kould, sou dı nöörs tuk hör nyuu CEkıt end puts it on",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Cümle geçmiş zamanda ('was', 'took') olduğu için 'put' fiili '-s' takısı almaz."
      },
      {
        "en": "The weather was cold, so the nurse took her new jacket and put it in.",
        "pron": "dı VEdır vaz kould, sou dı nöörs tuk hör nyuu CEkıt end put it in",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Kıyafet giymek için 'put on' kullanılır, 'put in' değil."
      }
    ],
    "expTR": "'Put on' (giymek) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'put it on'.",
    "expEN": "'Put on' is separable, so the object pronoun 'it' must go between 'put' and 'on'.",
    "expUA": "'Put on' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "A2",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - Dört Gözle Beklemek (look forward to + V-ing)",
    "tr": "Kuzenim bu hafta sonu doğum günü partisine gitmeyi dört gözle bekliyor.",
    "ua": "Мій двою́рідний брат з нетерпі́нням чека́є на похі́д на вечі́рку на вихідни́х.",
    "uaPron": "miy dvoYUrıdnıy brat z neterPİNnyam çeKAye na poHİD na veÇİRku na vıhidNIH",
    "correctIndex": 4,
    "options": [
      {
        "en": "My cousin is looking forward to go to the birthday party this weekend.",
        "pron": "may KAzın iz LUking FOORvırd tu gou tu dı BÖÖRTdey PAARti dis Vİİkend",
        "tag": "Hatalı Kalıp (-ing Kuralı)",
        "tagClass": "pv-trap",
        "whyNotTR": "'look forward to' kalıbındaki 'to' edat olduğu için arkasından gelen fiil '-ing' alır ('going')."
      },
      {
        "en": "My cousin is looking forward for going to the birthday party this weekend.",
        "pron": "may KAzın iz LUking FOORvırd for GOUing tu dı BÖÖRTdey PAARti dis Vİİkend",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bu üç kelimeli kalıpta 'for' değil 'to' edatı kullanılır: 'look forward to'."
      },
      {
        "en": "My cousin are looking forward to going to the birthday party this weekend.",
        "pron": "may KAzın aar LUking FOORvırd tu GOUing tu dı BÖÖRTdey PAARti dis Vİİkend",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'My cousin' tekil özne olduğu için yardımcı fiil 'are' değil 'is' olmalıdır."
      },
      {
        "en": "My cousin is looking going to the birthday party forward to this weekend.",
        "pron": "may KAzın iz LUking GOUing tu dı BÖÖRTdey PAARti FOORvırd tu dis Vİİkend",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne en sona gelmelidir."
      },
      {
        "en": "My cousin is looking forward to going to the birthday party this weekend.",
        "pron": "may KAzın iz LUking FOORvırd tu GOUing tu dı BÖÖRTdey PAARti dis Vİİkend",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Look forward to' üç kelimeli ve bölünemeyen bir fiildir; arkasından fiil gelirse daima '-ing' alır ('going').",
    "expEN": "'Look forward to' is an inseparable three-word phrasal verb followed by a gerund ('going').",
    "expUA": "Після трислівного дієслова 'look forward to' дієслово завжди вживається із закінченням '-ing' ('going')."
  },
  {
    "level": "A2",
    "sentenceType": "TRAVEL",
    "category": "3. Bölünemeyenler - Toplu Taşımaya Binmek (get on)",
    "tr": "Misafir sabah tren istasyonunda trene bindi mi?",
    "ua": "Чи сів гість на по́їзд на вокза́лі вра́нці?",
    "uaPron": "çı siv hist na POyizd na vokZAli VRANtsi",
    "correctIndex": 1,
    "options": [
      {
        "en": "Did the guest get in the train at the train station in the morning?",
        "pron": "did dı gest get in dı treyn et dı treyn STEYşın in dı MOORning",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Tren, otobüs ve metro gibi toplu taşıma araçlarına binmek için 'get in' değil 'get on' kullanılır."
      },
      {
        "en": "Did the guest get on the train at the train station in the morning?",
        "pron": "did dı gest get on dı treyn et dı treyn STEYşın in dı MOORning",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "Did the guest get the train on at the train station in the morning?",
        "pron": "did dı gest get dı treyn on et dı treyn STEYşın in dı MOORning",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "'get on' bölünemeyen bir deyimsel fiildir; nesne ('the train') araya giremez."
      },
      {
        "en": "Did the guest got on the train at the train station in the morning?",
        "pron": "did dı gest got on dı treyn et dı treyn STEYşın in dı MOORning",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Soru cümlesinde 'Did' yardımcı fiili varken ana fiil yalın kalır ('get on')."
      },
      {
        "en": "Did the guest get off the train at the train station in the morning?",
        "pron": "did dı gest get of dı treyn et dı treyn STEYşın in dı MOORning",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'get off' trenden inmek demektir; binmek anlamı 'get on' ile kurulur."
      }
    ],
    "expTR": "'Get on' (toplu taşımaya binmek) bölünemeyen bir deyimsel fiildir; nesne ('the train') edattan sonra gelir.",
    "expEN": "'Get on' is an inseparable phrasal verb; 'the train' must come directly after 'on'.",
    "expUA": "'Get on' (сідати в поїзд) не розділяється; додаток стоїть після 'on'."
  },
  {
    "level": "A2",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Geri Göndermek (send back)",
    "tr": "Garson yanlış yemeği getirdi, bu yüzden onu geri gönderdik.",
    "ua": "Офіціа́нт прині́с не ту ї́жу, тому́ ми відпра́вили її наза́д.",
    "uaPron": "ofitsiANT prıNİS ne tu Yİju, toMU mı vidPRAvılı yiYİ naZAD",
    "correctIndex": 3,
    "options": [
      {
        "en": "The waiter brought the bad food, so we sent back it.",
        "pron": "dı VEYtır broot dı bed fuud, sou vii sent bek it",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('sent it back')."
      },
      {
        "en": "The waiter brought the bad food, so we sended it back.",
        "pron": "dı VEYtır broot dı bed fuud, sou vii SENdıd it bek",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'send' düzensiz bir fiildir; Geçmiş Zaman (V2) hali 'sended' değil 'sent'tir."
      },
      {
        "en": "The waiter brought the bad food, so we sent it off.",
        "pron": "dı VEYtır broot dı bed fuud, sou vii sent it of",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Beğenilmeyen veya yanlış gelen bir şeyi iade etmek için 'send back' kullanılır."
      },
      {
        "en": "The waiter brought the bad food, so we sent it back.",
        "pron": "dı VEYtır broot dı bed fuud, sou vii sent it bek",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "The waiter brought the bad food, so we send it back.",
        "pron": "dı VEYtır broot dı bed fuud, sou vii send it bek",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Cümle geçmiş zamanda ('brought') olduğu için 'sent it back' kullanılmalıdır."
      }
    ],
    "expTR": "'Send back' (geri göndermek) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'sent it back'.",
    "expEN": "'Send back' is separable, so the pronoun 'it' must go between 'sent' and 'back'.",
    "expUA": "'Send back' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "A2",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - Tükenmek / Bitmek (run out of)",
    "tr": "Ev arkadaşımın dün akşam zamanı tükendi (bitti).",
    "ua": "Учо́ра вве́чері в мого́ сусі́да по кімна́ті закі́нчився час.",
    "uaPron": "uÇOra VVEçeri v moHO suSİda po kimNAti zaKİNçıvsya ças",
    "correctIndex": 1,
    "options": [
      {
        "en": "My roommate ran out from time yesterday evening.",
        "pron": "may RUUMmeyt ren aut from taym YEStırdey İİVning",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir şeyin tükenmesi anlamındaki üç kelimeli kalıp 'run out from' değil 'run out of'dur."
      },
      {
        "en": "My roommate ran out of time yesterday evening.",
        "pron": "may RUUMmeyt ren aut ov taym YEStırdey İİVning",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "My roommate runned out of time yesterday evening.",
        "pron": "may RUUMmeyt rand aut ov taym YEStırdey İİVning",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'run' düzensiz bir fiildir; Geçmiş Zaman (V2) hali 'runned' değil 'ran'dir."
      },
      {
        "en": "My roommate ran time out of yesterday evening.",
        "pron": "may RUUMmeyt ren taym aut ov YEStırdey İİVning",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne ('time') en sona gelmelidir."
      },
      {
        "en": "My roommate runs out of time yesterday evening.",
        "pron": "may RUUMmeyt ranz aut ov taym YEStırdey İİVning",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'yesterday evening' geçmiş zaman bildirdiği için 'ran out of' kullanılmalıdır."
      }
    ],
    "expTR": "'Run out of' (tükenmek) üç kelimeli ve bölünemeyen bir fiildir; nesne ('time') daima sonda yer alır.",
    "expEN": "'Run out of' is an inseparable three-word phrasal verb; the object always comes at the end.",
    "expUA": "'Run out of' — нероздільне трислівне дієслово; додаток завжди стоїть у кінці."
  },
  {
    "level": "A2",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Kıyafet Denemek (try on)",
    "tr": "Kasiyer yeni ayakkabıları gördü ve mağazada onları denedi.",
    "ua": "Каси́р поба́чив нове́ взуття́ і примі́ряв його́ в магази́ні.",
    "uaPron": "kaSIR poBAçıv noVE vzutTYA i prıMİryav yoHO v mahaZİni",
    "correctIndex": 4,
    "options": [
      {
        "en": "The cashier saw the new shoes and tried on them at the store.",
        "pron": "dı keŞİİR soo dı nyuu şuuz end trayd on dem et dı stoor",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('them') edattan sonra sona atılamaz; ortaya gelmelidir ('tried them on')."
      },
      {
        "en": "The cashier saw the new shoes and tryed them on at the store.",
        "pron": "dı keŞİİR soo dı nyuu şuuz end trayd dem on et dı stoor",
        "tag": "Yazım / Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'try' fiili geçmiş zamanda '-y' düşerek '-ied' alır ('tried')."
      },
      {
        "en": "The cashier saw the new shoes and tried they on at the store.",
        "pron": "dı keŞİİR soo dı nyuu şuuz end trayd dey on et dı stoor",
        "tag": "Zamir Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Fiilden sonra özne zamiri ('they') değil, nesne zamiri ('them') kullanılmalıdır."
      },
      {
        "en": "The cashier saw the new shoes and tried them off at the store.",
        "pron": "dı keŞİİR soo dı nyuu şuuz end trayd dem of et dı stoor",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Ayakkabı veya kıyafeti giyip denemek için 'try on' kullanılır."
      },
      {
        "en": "The cashier saw the new shoes and tried them on at the store.",
        "pron": "dı keŞİİR soo dı nyuu şuuz end trayd dem on et dı stoor",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Try on' (denemek) bölünebilen bir fiildir; çoğul zamir ('them') mutlaka ortaya girer: 'tried them on'.",
    "expEN": "'Try on' is separable, so the object pronoun 'them' must go between 'tried' and 'on'.",
    "expUA": "'Try on' — роздільне дієслово, тому займенник 'them' ставиться посередині."
  },
  {
    "level": "A2",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Yola Çıkmak (set off)",
    "tr": "Şoför şehir için sabah saat kaçta yola çıktı?",
    "ua": "О ко́трій годи́ні воді́й виру́шив до мі́ста вра́нці?",
    "uaPron": "o KOTriy hoDIni voDİY vıRUşiv do MİSta VRANtsi",
    "correctIndex": 2,
    "options": [
      {
        "en": "What time did the driver setted off for the city in the morning?",
        "pron": "vat taym did dı DRAYvır SEtıd of for dı Sİti in dı MOORning",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'set' düzensiz bir fiildir; geçmiş ve yalın hali yine 'set'tir ('set off')."
      },
      {
        "en": "What time did the driver get off for the city in the morning?",
        "pron": "vat taym did dı DRAYvır get of for dı Sİti in dı MOORning",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'get off' araçtan inmek demektir; yola çıkmak 'set off'tur."
      },
      {
        "en": "What time did the driver set off for the city in the morning?",
        "pron": "vat taym did dı DRAYvır set of for dı Sİti in dı MOORning",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "What time the driver set off for the city in the morning?",
        "pron": "vat taym dı DRAYvır set of for dı Sİti in dı MOORning",
        "tag": "Soru Hali",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "What time did the driver set off it for the city in the morning?",
        "pron": "vat taym did dı DRAYvır set of it for dı Sİti in dı MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'set off' nesne almayan bir deyimsel fiildir; araya 'it' eklenmez."
      }
    ],
    "expTR": "'Set off' (yola çıkmak) nesne almayan bir deyimsel fiildir.",
    "expEN": "'Set off' is an intransitive phrasal verb meaning to begin a journey.",
    "expUA": "'Set off' (вирушати в дорогу) не потребує прямого додатка."
  },
  {
    "level": "A2",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - İyi Anlaşmak (get along with)",
    "tr": "Annem ve babam yeni komşularıyla iyi anlaşırlar.",
    "ua": "Мої́ батьки́ до́бре ла́днають зі свої́ми нови́ми сусі́дами.",
    "uaPron": "moYİ batKI DOBre LADnayut zi svoYİmı noVImı suSİdamı",
    "correctIndex": 0,
    "options": [
      {
        "en": "My parents get along with their new neighbors.",
        "pron": "may PErınts get ıLONG vid deır nyuu NEYbırz",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "My parents get along to their new neighbors.",
        "pron": "may PErınts get ıLONG tu deır nyuu NEYbırz",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Biriyle iyi anlaşmak anlamındaki üç kelimeli kalıp 'get along to' değil 'get along with'dir."
      },
      {
        "en": "My parents get their new neighbors along with.",
        "pron": "may PErınts get deır nyuu NEYbırz ıLONG vid",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne ('their new neighbors') en sona gelmelidir."
      },
      {
        "en": "My parents gets along with their new neighbors.",
        "pron": "may PErınts gets ıLONG vid deır nyuu NEYbırz",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'My parents' çoğul özne olduğu için fiil '-s' takısı almaz ('get')."
      },
      {
        "en": "My parents get over with their new neighbors.",
        "pron": "may PErınts get OUvır vid deır nyuu NEYbırz",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'get over' bir üzüntüyü veya hastalığı atlatmak demektir; iyi anlaşmak 'get along with'dir."
      }
    ],
    "expTR": "'Get along with' (iyi anlaşmak) üç kelimeli ve bölünemeyen bir fiildir; nesne ('their new neighbors') daima sonda yer alır.",
    "expEN": "'Get along with' is an inseparable three-word phrasal verb; the object always comes at the end.",
    "expUA": "'Get along with' — нероздільне трислівне дієслово; додаток завжди стоїть у кінці."
  },
  {
    "level": "A2",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Eşyaları Paketlemek (pack up)",
    "tr": "Birisi hediyeleri buldu ve dün onları paketledi (topladı).",
    "ua": "Хтось знайшо́в подару́нки і вчо́ра запакува́в їх.",
    "uaPron": "htos znayŞOV podaRUNkı i VÇOra zapakuVAV yih",
    "correctIndex": 3,
    "options": [
      {
        "en": "Someone found the gifts and packed up them yesterday.",
        "pron": "SAMvan faund dı gifts end pekt ap dem YEStırdey",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('them') edattan sonra sona atılamaz; ortaya gelmelidir ('packed them up')."
      },
      {
        "en": "Someone found the gifts and packed they up yesterday.",
        "pron": "SAMvan faund dı gifts end pekt dey ap YEStırdey",
        "tag": "Zamir Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Fiilden sonra özne zamiri ('they') değil, nesne zamiri ('them') kullanılmalıdır."
      },
      {
        "en": "Someone found the gifts and packed them off yesterday.",
        "pron": "SAMvan faund dı gifts end pekt dem of YEStırdey",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Eşyaları veya hediyeleri paketlemek anlamı 'pack up' ile kurulur."
      },
      {
        "en": "Someone found the gifts and packed them up yesterday.",
        "pron": "SAMvan faund dı gifts end pekt dem ap YEStırdey",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "Someone found the gifts and pack them up yesterday.",
        "pron": "SAMvan faund dı gifts end pek dem ap YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Cümle geçmiş zamanda ('found') olduğu için ikinci fiil de '-ed' almalıdır ('packed')."
      }
    ],
    "expTR": "'Pack up' (paketlemek / toplamak) bölünebilen bir fiildir; zamir ('them') mutlaka ortaya girer: 'packed them up'.",
    "expEN": "'Pack up' is separable, so the object pronoun 'them' must go between 'packed' and 'up'.",
    "expUA": "'Pack up' — роздільне дієслово, тому займенник 'them' ставиться посередині."
  },
  {
    "level": "A2",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Geri Dönmek (get back)",
    "tr": "Annem ve babam tatilden dün akşam saat kaçta geri döndüler?",
    "ua": "О ко́трій годи́ні мої́ батьки́ поверну́лися з відпу́стки вчо́ра вве́чері?",
    "uaPron": "o KOTriy hoDIni moYİ batKI poverNULısya z vidPUSTkı vÇOra VVEçeri",
    "correctIndex": 1,
    "options": [
      {
        "en": "What time did my parents got back from their vacation yesterday evening?",
        "pron": "vat taym did may PErınts got bek fram deır veyKEYşın YEStırdey İİVning",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Soru cümlesinde 'did' yardımcı fiili varken ana fiil geçmiş zaman ('got') olmaz, yalın kalır ('get back')."
      },
      {
        "en": "What time did my parents get back from their vacation yesterday evening?",
        "pron": "vat taym did may PErınts get bek fram deır veyKEYşın YEStırdey İİVning",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "What time did my parents get off from their vacation yesterday evening?",
        "pron": "vat taym did may PErınts get of fram deır veyKEYşın YEStırdey İİVning",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'get off' araçtan inmek demektir; tatilden geri dönmek 'get back'tir."
      },
      {
        "en": "What time my parents got back from their vacation yesterday evening?",
        "pron": "vat taym may PErınts got bek fram deır veyKEYşın YEStırdey İİVning",
        "tag": "Soru Hali",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "What time did my parents get back it from their vacation yesterday evening?",
        "pron": "vat taym did may PErınts get bek it fram deır veyKEYşın YEStırdey İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'get back' nesne almayan bir deyimsel fiildir; araya 'it' zamiri eklenmez."
      }
    ],
    "expTR": "'Get back' (geri dönmek) nesne almayan bir deyimsel fiildir ve edatı bitişik kullanılır.",
    "expEN": "'Get back' is an intransitive phrasal verb meaning to return from a trip.",
    "expUA": "'Get back' (повертатися) не потребує прямого додатка."
  },
  {
    "level": "A2",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Geri Getirmek (bring back)",
    "tr": "Amcam güzel bir hediye buldu ve onu bana geri getirdi.",
    "ua": "Мій дя́дько знайшо́в чу́довий подару́нок і прині́с його́ мені́ наза́д.",
    "uaPron": "miy DYADko znayŞOV ÇUdovıy podaRUnok i prıNİS yoHO meNİ naZAD",
    "correctIndex": 3,
    "options": [
      {
        "en": "My uncle found a good gift and brought back it to me.",
        "pron": "may ANkıl faund ı gud gift end broot bek it tu mii",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('brought it back')."
      },
      {
        "en": "My uncle found a good gift and bringed it back to me.",
        "pron": "may ANkıl faund ı gud gift end BRİNgd it bek tu mii",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'bring' düzensiz bir fiildir; Geçmiş Zaman (V2) hali 'bringed' değil 'brought'tur."
      },
      {
        "en": "My uncle found a good gift and brought it off to me.",
        "pron": "may ANkıl faund ı gud gift end broot it of tu mii",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir yerden birine hediye veya eşya getirip vermek 'bring back' ile kurulur."
      },
      {
        "en": "My uncle found a good gift and brought it back to me.",
        "pron": "may ANkıl faund ı gud gift end broot it bek tu mii",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "My uncle found a good gift and bring it back to me.",
        "pron": "may ANkıl faund ı gud gift end bring it bek tu mii",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Cümle geçmiş zamanda ('found') olduğu için ikinci fiil de geçmiş zaman ('brought') olmalıdır."
      }
    ],
    "expTR": "'Bring back' (geri getirmek) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'brought it back'.",
    "expEN": "'Bring back' is separable, so the pronoun 'it' must go between 'brought' and 'back'.",
    "expUA": "'Bring back' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "A2",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - Tükenmek / Bitmek (run out of)",
    "tr": "Garsonun restoranda soğuk suyu tükendi (bitti).",
    "ua": "В офіціа́нта в рестора́ні закі́нчилася холо́дна вода́.",
    "uaPron": "v ofitsiANta v restoRAni zaKİNçılasya hoLODna voDA",
    "correctIndex": 0,
    "options": [
      {
        "en": "The waiter ran out of cold water at the restaurant.",
        "pron": "dı VEYtır ren aut ov kould VOtır et dı REStırant",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "The waiter ran out from cold water at the restaurant.",
        "pron": "dı VEYtır ren aut from kould VOtır et dı REStırant",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir şeyin tükenmesi anlamındaki üç kelimeli kalıp 'run out from' değil 'run out of'dur."
      },
      {
        "en": "The waiter runned out of cold water at the restaurant.",
        "pron": "dı VEYtır rand aut ov kould VOtır et dı REStırant",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'run' düzensiz bir fiildir; Geçmiş Zaman (V2) hali 'runned' değil 'ran'dir."
      },
      {
        "en": "The waiter ran cold water out of at the restaurant.",
        "pron": "dı VEYtır ren kould VOtır aut ov et dı REStırant",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne ('cold water') en sona gelmelidir."
      },
      {
        "en": "The waiter run out of cold water at the restaurant.",
        "pron": "dı VEYtır ran aut ov kould VOtır et dı REStırant",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Tekil özneyle geçmişte tamamlanan durum için 'ran out of' kullanılmalıdır."
      }
    ],
    "expTR": "'Run out of' (tükenmek) üç kelimeli ve bölünemeyen bir fiildir; nesne ('cold water') daima sonda yer alır.",
    "expEN": "'Run out of' is an inseparable three-word phrasal verb; the object always comes at the end.",
    "expUA": "'Run out of' — нероздільне трислівне дієслово; додаток завжди стоїть у кінці."
  },
  {
    "level": "A2",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Ertelemek (put off)",
    "tr": "Kuzenim doğum günü partisi istedi ama onu hafta sonuna erteledi.",
    "ua": "Моя́ двою́рідна сестра́ хоті́ла вечі́рку до дня наро́дження, але́ відклала́ її на вихідні́.",
    "uaPron": "moYA dvoYUrıdna sestRA hoTİla veÇİRku do dnya naRODjennya, aLE vidKLAla yiYİ na vıhidNİ",
    "correctIndex": 4,
    "options": [
      {
        "en": "My cousin wanted a birthday party, but she put off it until the weekend.",
        "pron": "may KAzın VONtıd ı BÖÖRTdey PAARti, bat şii put of it anTİL dı Vİİkend",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('put it off')."
      },
      {
        "en": "My cousin wanted a birthday party, but she putted it off until the weekend.",
        "pron": "may KAzın VONtıd ı BÖÖRTdey PAARti, bat şii PUtıd it of anTİL dı Vİİkend",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'put' düzensiz bir fiildir; geçmiş zaman hali 'putted' değil yine 'put'tur."
      },
      {
        "en": "My cousin wanted a birthday party, but she put it on until the weekend.",
        "pron": "may KAzın VONtıd ı BÖÖRTdey PAARti, bat şii put it on anTİL dı Vİİkend",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'put on' giymek demektir; bir etkinliği ileri tarihe ertelemek 'put off'tur."
      },
      {
        "en": "My cousin wanted a birthday party, but she puts it off until the weekend.",
        "pron": "may KAzın VONtıd ı BÖÖRTdey PAARti, bat şii puts it of anTİL dı Vİİkend",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Cümle geçmiş zamanda ('wanted') olduğu için 'put' fiili '-s' takısı almaz."
      },
      {
        "en": "My cousin wanted a birthday party, but she put it off until the weekend.",
        "pron": "may KAzın VONtıd ı BÖÖRTdey PAARti, bat şii put it of anTİL dı Vİİkend",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Put off' (ertelemek) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'put it off'.",
    "expEN": "'Put off' is separable, so the pronoun 'it' must go between 'put' and 'off'.",
    "expUA": "'Put off' (відкладати) — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "A2",
    "sentenceType": "SOCIAL",
    "category": "3. Bölünemeyenler - Bakmak / İlgilenmek (look after)",
    "tr": "Hemşire hastanede çocuğa her gün bakar.",
    "ua": "Медсестра́ щодня́ догляда́є за дити́ною в ліка́рні.",
    "uaPron": "medsestRA şçodNYA dohlyaDAye za dıTInoyu v liKARni",
    "correctIndex": 2,
    "options": [
      {
        "en": "The nurse looks the child after at the hospital every day.",
        "pron": "dı nöörs luks dı çayld AFtır et dı HOSpitıl EVri dey",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "'look after' bölünemeyen bir deyimsel fiildir; nesne ('the child') araya giremez."
      },
      {
        "en": "The nurse look after the child at the hospital every day.",
        "pron": "dı nöörs luk AFtır dı çayld et dı HOSpitıl EVri dey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'The nurse' tekil özne olduğu için Geniş Zamanda fiil '-s' takısı alır ('looks')."
      },
      {
        "en": "The nurse looks after the child at the hospital every day.",
        "pron": "dı nöörs luks AFtır dı çayld et dı HOSpitıl EVri dey",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "The nurse looks for the child at the hospital every day.",
        "pron": "dı nöörs luks for dı çayld et dı HOSpitıl EVri dey",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look for' aramak demektir; çocuğa bakmak/ilgilenmek 'look after'dır."
      },
      {
        "en": "The nurse looks at the child at the hospital every day.",
        "pron": "dı nöörs luks et dı çayld et dı HOSpitıl EVri dey",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look at' sadece bakmak demektir; bakımını üstlenmek 'look after'dır."
      }
    ],
    "expTR": "'Look after' (bakmak, ilgilenmek) bölünemeyen bir fiildir; nesne ('the child') daima 'after' edatından sonra gelir.",
    "expEN": "'Look after' is inseparable; the object 'the child' must come directly after 'after'.",
    "expUA": "'Look after' (доглядати) не розділяється; додаток завжди стоїть після 'after'."
  },
  {
    "level": "A2",
    "sentenceType": "TRAVEL",
    "category": "3. Bölünemeyenler - Toplu Taşımadan İnmek (get off)",
    "tr": "Ev arkadaşım sabah dairemizin yakınında metrodan indi.",
    "ua": "Мій сусі́д по кімна́ті ви́йшов із метро́ бі́ля на́шої кварти́ри вра́нці.",
    "uaPron": "miy suSİD po kimNAti VIyşov iz metRO Bİlya NAşoyi kvarTIrı VRANtsi",
    "correctIndex": 1,
    "options": [
      {
        "en": "My roommate got out the subway near our apartment in the morning.",
        "pron": "may RUUMmeyt got aut dı SABvey niır aur ıPAARTmınt in dı MOORning",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Metro, otobüs ve tren gibi toplu taşıma araçlarından inmek için 'get out' değil 'get off' kullanılır."
      },
      {
        "en": "My roommate got off the subway near our apartment in the morning.",
        "pron": "may RUUMmeyt got of dı SABvey niır aur ıPAARTmınt in dı MOORning",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "My roommate got the subway off near our apartment in the morning.",
        "pron": "may RUUMmeyt got dı SABvey of niır aur ıPAARTmınt in dı MOORning",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "'get off' bölünemeyen bir fiildir; nesne ('the subway') araya giremez."
      },
      {
        "en": "My roommate get off the subway near our apartment in the morning.",
        "pron": "may RUUMmeyt get of dı SABvey niır aur ıPAARTmınt in dı MOORning",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Tamamlanmış geçmiş eylem için 'get' fiilinin 2. hâli ('got off') kullanılmalıdır."
      },
      {
        "en": "My roommate got on the subway near our apartment in the morning.",
        "pron": "may RUUMmeyt got on dı SABvey niır aur ıPAARTmınt in dı MOORning",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'get on' metroya binmek demektir; inmek anlamı 'get off' ile verilir."
      }
    ],
    "expTR": "'Get off' (toplu taşımadan inmek) bölünemeyen bir deyimsel fiildir; nesne ('the subway') edattan sonra gelir.",
    "expEN": "'Get off' is inseparable, so 'the subway' must follow 'off'.",
    "expUA": "'Get off' (виходити з метро) не розділяється; додаток стоїть після 'off'."
  },
  {
    "level": "A2",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Geri Vermek (give back)",
    "tr": "Kasiyer masada paramı gördü ve onu bana geri verdi.",
    "ua": "Каси́р поба́чив мої́ гро́ші на столі́ й поверну́в їх мені́.",
    "uaPron": "kaSIR poBAçıv moYİ HROşi na stoLİ y poverNUV yih meNİ",
    "correctIndex": 3,
    "options": [
      {
        "en": "The cashier saw my money on the table and gave back it to me.",
        "pron": "dı keŞİİR soo may MAni on dı TEYbıl end geyv bek it tu mii",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('gave it back')."
      },
      {
        "en": "The cashier saw my money on the table and gived it back to me.",
        "pron": "dı keŞİİR soo may MAni on dı TEYbıl end givd it bek tu mii",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'give' düzensiz bir fiildir; Geçmiş Zaman (V2) hali 'gived' değil 'gave'dir."
      },
      {
        "en": "The cashier saw my money on the table and gave it up to me.",
        "pron": "dı keŞİİR soo may MAni on dı TEYbıl end geyv it ap tu mii",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'give up' bırakmak/vazgeçmek demektir; birinin parasını geri vermek 'give back'tir."
      },
      {
        "en": "The cashier saw my money on the table and gave it back to me.",
        "pron": "dı keŞİİR soo may MAni on dı TEYbıl end geyv it bek tu mii",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "The cashier saw my money on the table and give it back to me.",
        "pron": "dı keŞİİR soo may MAni on dı TEYbıl end giv it bek tu mii",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Cümle geçmiş zamanda ('saw') olduğu için ikinci fiil de geçmiş zaman ('gave') olmalıdır."
      }
    ],
    "expTR": "'Give back' (geri vermek) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'gave it back'.",
    "expEN": "'Give back' is separable, so the pronoun 'it' must go between 'gave' and 'back'.",
    "expUA": "'Give back' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "A2",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - İyi Anlaşmak (get along with)",
    "tr": "Komşum ev arkadaşlarıyla her zaman iyi anlaşır.",
    "ua": "Мій сусі́д завжди́ до́бре ла́днає зі свої́ми сусі́дами по кімна́ті.",
    "uaPron": "miy suSİD zavjDI DOBre LADnaye zi svoYİmı suSİdamı po kimNAti",
    "correctIndex": 0,
    "options": [
      {
        "en": "My neighbor always gets along with his roommates.",
        "pron": "may NEYbır OOLveyz gets ıLONG vid hiz RUUMmeyts",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "My neighbor always gets along to his roommates.",
        "pron": "may NEYbır OOLveyz gets ıLONG tu hiz RUUMmeyts",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Biriyle iyi anlaşmak anlamındaki üç kelimeli kalıp 'get along to' değil 'get along with'dir."
      },
      {
        "en": "My neighbor always gets his roommates along with.",
        "pron": "may NEYbır OOLveyz gets hiz RUUMmeyts ıLONG vid",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne ('his roommates') en sona gelmelidir."
      },
      {
        "en": "My neighbor always get along with his roommates.",
        "pron": "may NEYbır OOLveyz get ıLONG vid hiz RUUMmeyts",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'My neighbor' tekil özne olduğu için Geniş Zamanda fiil '-s' takısı alır ('gets')."
      },
      {
        "en": "My neighbor always gets over with his roommates.",
        "pron": "may NEYbır OOLveyz gets OUvır vid hiz RUUMmeyts",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'get over' bir üzüntüyü veya hastalığı atlatmak demektir; iyi anlaşmak 'get along with'dir."
      }
    ],
    "expTR": "'Get along with' (iyi anlaşmak) üç kelimeli ve bölünemeyen bir fiildir; nesne ('his roommates') daima sonda yer alır.",
    "expEN": "'Get along with' is an inseparable three-word phrasal verb; the object always comes at the end.",
    "expUA": "'Get along with' — нероздільне трислівне дієслово; додаток завжди стоїть у кінці."
  },
  {
    "level": "A2",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Dışarı Çıkarmak (take out)",
    "tr": "Şoför çantaları gördü ve onları arabadan dışarı çıkardı.",
    "ua": "Воді́й поба́чив су́мки і ви́тягнув їх із маши́ни.",
    "uaPron": "voDİY poBAçıv SUMkı i VItyahnuv yih iz maŞInı",
    "correctIndex": 4,
    "options": [
      {
        "en": "The driver saw the bags and took out them of the car.",
        "pron": "dı DRAYvır soo dı begz end tuk aut dem ov dı kaar",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('them') edattan sonra sona atılamaz; ortaya gelmelidir ('took them out')."
      },
      {
        "en": "The driver saw the bags and taked them out of the car.",
        "pron": "dı DRAYvır soo dı begz end teykt dem aut ov dı kaar",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'take' düzensiz bir fiildir; Geçmiş Zaman (V2) hali 'taked' değil 'took'tur."
      },
      {
        "en": "The driver saw the bags and took they out of the car.",
        "pron": "dı DRAYvır soo dı begz end tuk dey aut ov dı kaar",
        "tag": "Zamir Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Fiilden sonra özne zamiri ('they') değil, nesne zamiri ('them') kullanılmalıdır."
      },
      {
        "en": "The driver saw the bags and took them off of the car.",
        "pron": "dı DRAYvır soo dı begz end tuk dem of ov dı kaar",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir eşyayı içeriden dışarı çıkarmak için 'take out' kullanılır, 'take off' değil."
      },
      {
        "en": "The driver saw the bags and took them out of the car.",
        "pron": "dı DRAYvır soo dı begz end tuk dem aut ov dı kaar",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Take out' (dışarı çıkarmak) bölünebilen bir fiildir; çoğul zamir ('them') mutlaka ortaya girer: 'took them out'.",
    "expEN": "'Take out' is separable, so the object pronoun 'them' must go between 'took' and 'out'.",
    "expUA": "'Take out' (виймати) — роздільне дієслово, тому займенник 'them' ставиться посередині."
  },
  {
    "level": "A2",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - Dört Gözle Beklemek (look forward to + V-ing)",
    "tr": "Kız kardeşim arkadaşlarıyla kafede buluşmayı dört gözle bekliyor.",
    "ua": "Моя́ сестра́ з нетерпі́нням чека́є на зу́стріч зі свої́ми дру́зями в кав'я́рні.",
    "uaPron": "moYA sestRA z neterPİNnyam çeKAye na ZUStriç zi svoYİmı DRUzyamı v kavYARni",
    "correctIndex": 2,
    "options": [
      {
        "en": "My sister is looking forward to meet her friends at the cafe.",
        "pron": "may SİStır iz LUking FOORvırd tu miit hör frendz et dı keFEY",
        "tag": "Hatalı Kalıp (-ing Kuralı)",
        "tagClass": "pv-trap",
        "whyNotTR": "'look forward to' kalıbındaki 'to' edat olduğu için arkasından gelen fiil '-ing' alır ('meeting')."
      },
      {
        "en": "My sister is looking forward for meeting her friends at the cafe.",
        "pron": "may SİStır iz LUking FOORvırd for Mİİting hör frendz et dı keFEY",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bu üç kelimeli kalıpta 'for' değil 'to' edatı kullanılır: 'look forward to'."
      },
      {
        "en": "My sister is looking forward to meeting her friends at the cafe.",
        "pron": "may SİStır iz LUking FOORvırd tu Mİİting hör frendz et dı keFEY",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "My sister are looking forward to meeting her friends at the cafe.",
        "pron": "may SİStır aar LUking FOORvırd tu Mİİting hör frendz et dı keFEY",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'My sister' tekil özne olduğu için yardımcı fiil 'are' değil 'is' olmalıdır."
      },
      {
        "en": "My sister is looking meeting her friends forward to at the cafe.",
        "pron": "may SİStır iz LUking Mİİting hör frendz FOORvırd tu et dı keFEY",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne en sona gelmelidir."
      }
    ],
    "expTR": "'Look forward to' üç kelimeli ve bölünemeyen bir fiildir; arkasından fiil gelirse daima '-ing' alır ('meeting').",
    "expEN": "'Look forward to' is an inseparable three-word phrasal verb followed by a gerund ('meeting').",
    "expUA": "Після трислівного дієслова 'look forward to' дієслово завжди вживається із закінченням '-ing' ('meeting')."
  },
  {
    "level": "B1",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Aracın Bozulması (break down)",
    "tr": "İş arkadaşımın arabası dün otoyolda neden bozuldu?",
    "ua": "Чому́ маши́на мого́ коле́ги злама́лася на шосе́ вчо́ра?",
    "uaPron": "çoMU maŞIna moHO koLEhı zlaMAlasya na şoSE vÇOra",
    "correctIndex": 1,
    "options": [
      {
        "en": "Why did my coworker's car broke down on the highway yesterday?",
        "pron": "vay did may KOUvöörkırz kaar brouk daun on dı HAYvey YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. hâlde ('broke') olmaz, yalın kalır ('break down')."
      },
      {
        "en": "Why did my coworker's car break down on the highway yesterday?",
        "pron": "vay did may KOUvöörkırz kaar breyk daun on dı HAYvey YEStırdey",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "Why did my coworker's car break off on the highway yesterday?",
        "pron": "vay did may KOUvöörkırz kaar breyk of on dı HAYvey YEStırdey",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir aracın veya makinenin arızalanıp durması 'break down' ile ifade edilir, 'break off' ile değil."
      },
      {
        "en": "Why my coworker's car broke down on the highway yesterday?",
        "pron": "vay may KOUvöörkırz kaar brouk daun on dı HAYvey YEStırdey",
        "tag": "Soru Hali",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "Why did my coworker's car break down it on the highway yesterday?",
        "pron": "vay did may KOUvöörkırz kaar breyk daun it on dı HAYvey YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'break down' (bozulmak) nesne almayan bir deyimsel fiildir; sonuna 'it' zamiri eklenmez."
      }
    ],
    "expTR": "'Break down' (aracın arızalanıp bozulması) nesne almayan bir deyimsel fiildir ve edatı bitişik kullanılır.",
    "expEN": "'Break down' is an intransitive phrasal verb used when a vehicle stops working.",
    "expUA": "'Break down' (зламатися про авто) не потребує прямого додатка."
  },
  {
    "level": "B1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Yerden Almak (pick up)",
    "tr": "Yolcu sırt çantasını kalabalıkta düşürdü ve otobüs ayrılmadan önce onu yerden aldı.",
    "ua": "Пасажи́р упусти́в свій рюкза́к у на́товпі й підня́в його́ до відпра́влення авто́буса.",
    "uaPron": "pasaJIR upusTIV sviy ryukZAK u NAtovpi y pidNYAV yoHO do vidPRAVlennya avTObusa",
    "correctIndex": 3,
    "options": [
      {
        "en": "The passenger dropped his backpack in the crowd and picked up it before the bus left.",
        "pron": "dı PEsıncır drapt hiz BEKpek in dı kraud end pikt ap it biFOOR dı bas left",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('picked it up')."
      },
      {
        "en": "The passenger dropped his backpack in the crowd and pick it up before the bus left.",
        "pron": "dı PEsıncır drapt hiz BEKpek in dı kraud end pik it ap biFOOR dı bas left",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Cümle geçmiş zamanda ('dropped', 'left') olduğu için fiil '-ed' almalıdır ('picked')."
      },
      {
        "en": "The passenger dropped his backpack in the crowd and picked it off before the bus left.",
        "pron": "dı PEsıncır drapt hiz BEKpek in dı kraud end pikt it of biFOOR dı bas left",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Yere düşen bir eşyayı yerden kaldırmak için 'pick up' kullanılır, 'pick off' değil."
      },
      {
        "en": "The passenger dropped his backpack in the crowd and picked it up before the bus left.",
        "pron": "dı PEsıncır drapt hiz BEKpek in dı kraud end pikt it ap biFOOR dı bas left",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "The passenger dropped his backpack in the crowd and picked it out before the bus left.",
        "pron": "dı PEsıncır drapt hiz BEKpek in dı kraud end pikt it aut biFOOR dı bas left",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'pick out' seçenekler arasından seçmek demektir; yerden almak 'pick up'tır."
      }
    ],
    "expTR": "'Pick up' (yerden almak) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'picked it up'.",
    "expEN": "'Pick up' is separable, so the object pronoun 'it' must go between 'picked' and 'up'.",
    "expUA": "'Pick up' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "B1",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - Dört Gözle Beklemek (look forward to + V-ing)",
    "tr": "Antrenörüm takım arkadaşlarımızla stadyumda yarışmayı dört gözle bekliyor.",
    "ua": "Мій тре́нер з нетерпі́нням чека́є на змага́ння на стадіо́ні з на́шими това́ришами по кома́нді.",
    "uaPron": "miy TREner z neterPİNnyam çeKAye na zmaHANnya na stadiOni z NAşımı toVArışamı po koMANdi",
    "correctIndex": 0,
    "options": [
      {
        "en": "My coach is looking forward to competing at the stadium with our teammates.",
        "pron": "may kouç iz LUking FOORvırd tu kımPİİting et dı STEYdiım vid aur TİİMmeyts",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "My coach is looking forward to compete at the stadium with our teammates.",
        "pron": "may kouç iz LUking FOORvırd tu kımPİİT et dı STEYdiım vid aur TİİMmeyts",
        "tag": "Hatalı Kalıp (-ing Kuralı)",
        "tagClass": "pv-trap",
        "whyNotTR": "'look forward to' kalıbındaki 'to' edat olduğu için arkasından gelen fiil '-ing' alır ('competing')."
      },
      {
        "en": "My coach is looking forward for competing at the stadium with our teammates.",
        "pron": "may kouç iz LUking FOORvırd for kımPİİting et dı STEYdiım vid aur TİİMmeyts",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bu üç kelimeli kalıpta 'for' değil 'to' edatı kullanılır: 'look forward to'."
      },
      {
        "en": "My coach is looking competing at the stadium forward to with our teammates.",
        "pron": "may kouç iz LUking kımPİİting et dı STEYdiım FOORvırd tu vid aur TİİMmeyts",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne en sona gelmelidir."
      },
      {
        "en": "My coach are looking forward to competing at the stadium with our teammates.",
        "pron": "may kouç aar LUking FOORvırd tu kımPİİting et dı STEYdiım vid aur TİİMmeyts",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'My coach' tekil özne olduğu için yardımcı fiil 'are' değil 'is' olmalıdır."
      }
    ],
    "expTR": "'Look forward to' üç kelimeli ve bölünemeyen bir fiildir; arkasından fiil gelirse daima '-ing' alır ('competing').",
    "expEN": "'Look forward to' is an inseparable three-word phrasal verb followed by a gerund ('competing').",
    "expUA": "Після трислівного дієслова 'look forward to' дієслово завжди вживається із закінченням '-ing' ('competing')."
  },
  {
    "level": "B1",
    "sentenceType": "SOCIAL",
    "category": "3. Bölünemeyenler - Aramak (look for)",
    "tr": "Meslektaşım şimdi ofiste anahtarlarını ve cüzdanını arıyor.",
    "ua": "Моя́ коле́га за́раз шука́є свої́ ключі́ та гамане́ць в о́фісі.",
    "uaPron": "moYA koLEha ZAraz şuKAye svoYİ klyuÇİ ta hamaNETS v Ofisi",
    "correctIndex": 4,
    "options": [
      {
        "en": "My colleague is looking her keys and wallet for in the office now.",
        "pron": "may KOliig iz LUking hör kiiz end VOlIt for in di Ofıs nau",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "'look for' bölünemeyen bir deyimsel fiildir; nesne ('her keys and wallet') araya giremez."
      },
      {
        "en": "My colleague is looking at her keys and wallet in the office now.",
        "pron": "may KOliig iz LUking et hör kiiz end VOlIt in di Ofıs nau",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look at' bakmak demektir; kayıp eşyaları aramak 'look for'dur."
      },
      {
        "en": "My colleague look for her keys and wallet in the office now.",
        "pron": "may KOliig luk for hör kiiz end VOlIt in di Ofıs nau",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'now' konuşma anını bildirdiği için 'is looking for' kullanılmalıdır."
      },
      {
        "en": "My colleague is looking after her keys and wallet in the office now.",
        "pron": "may KOliig iz LUking AFtır hör kiiz end VOlIt in di Ofıs nau",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look after' birine bakmak/ilgilenmek demektir; aramak 'look for'dur."
      },
      {
        "en": "My colleague is looking for her keys and wallet in the office now.",
        "pron": "may KOliig iz LUking for hör kiiz end VOlIt in di Ofıs nau",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Look for' (aramak) nesne alan ama bölünemeyen bir fiildir; nesne daima 'for' edatından sonra gelir.",
    "expEN": "'Look for' is an inseparable phrasal verb; the object always comes after 'for'.",
    "expUA": "'Look for' (шукати) не розділяється; додаток завжди стоїть після прийменника 'for'."
  },
  {
    "level": "B1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Ertelemek (put off)",
    "tr": "Müdürüm toplantıyı iptal etmedi ama onu hafta sonuna kadar erteledi.",
    "ua": "Мій ме́неджер не скасува́в зу́стріч, а відкла́в її до вихідни́х.",
    "uaPron": "miy MEnejer ne skasuVAV ZUStriç, a vidKLAV yiYİ do vıhidNIH",
    "correctIndex": 2,
    "options": [
      {
        "en": "My manager did not cancel the meeting, but she put off it until the weekend.",
        "pron": "may MEnıcır did nat KENsıl dı Mİİting, bat şii put of it anTİL dı Vİİkend",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('put it off')."
      },
      {
        "en": "My manager did not cancel the meeting, but she putted it off until the weekend.",
        "pron": "may MEnıcır did nat KENsıl dı Mİİting, bat şii PUtıd it of anTİL dı Vİİkend",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'put' düzensiz bir fiildir; geçmiş zaman hali 'putted' değil yine 'put'tur."
      },
      {
        "en": "My manager did not cancel the meeting, but she put it off until the weekend.",
        "pron": "may MEnıcır did nat KENsıl dı Mİİting, bat şii put it of anTİL dı Vİİkend",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "My manager did not cancel the meeting, but she put it on until the weekend.",
        "pron": "may MEnıcır did nat KENsıl dı Mİİting, bat şii put it on anTİL dı Vİİkend",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'put on' giymek demektir; toplantıyı ileri tarihe ertelemek 'put off'tur."
      },
      {
        "en": "My manager did not cancel the meeting, but she puts it off until the weekend.",
        "pron": "may MEnıcır did nat KENsıl dı Mİİting, bat şii puts it of anTİL dı Vİİkend",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Cümle geçmiş zamanda ('did not cancel') olduğu için 'put' fiili '-s' takısı almaz."
      }
    ],
    "expTR": "'Put off' (ertelemek) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'put it off'.",
    "expEN": "'Put off' is separable, so the object pronoun 'it' must go between 'put' and 'off'.",
    "expUA": "'Put off' (відкладати) — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "B1",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Biniş Kaydı Yaptırmak (check in)",
    "tr": "Akrabam tatilinden önce havaalanında saat kaçta biniş kaydı yaptırdı?",
    "ua": "О ко́трій годи́ні мій ро́дич зареєструва́вся в аеропорту́ пе́ред відпу́сткою?",
    "uaPron": "o KOTriy hoDIni miy ROdıç zareyestruVAVsya v aeroporTU PEred vidPUSTkoyu",
    "correctIndex": 1,
    "options": [
      {
        "en": "What time did my relative checked in at the airport before his vacation?",
        "pron": "vat taym did may RElıtiv çekt in et di ERport biFOOR hiz veyKEYşın",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Soru cümlesinde 'did' yardımcı fiili varken ana fiil '-ed' almaz, yalın kalır ('check in')."
      },
      {
        "en": "What time did my relative check in at the airport before his vacation?",
        "pron": "vat taym did may RElıtiv çek in et di ERport biFOOR hiz veyKEYşın",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "What time did my relative check out at the airport before his vacation?",
        "pron": "vat taym did may RElıtiv çek aut et di ERport biFOOR hiz veyKEYşın",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'check out' otelden çıkış yapmak demektir; uçuş kaydı yaptırmak 'check in'dir."
      },
      {
        "en": "What time my relative checked in at the airport before his vacation?",
        "pron": "vat taym may RElıtiv çekt in et di ERport biFOOR hiz veyKEYşın",
        "tag": "Soru Hali",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "What time did my relative check in it at the airport before his vacation?",
        "pron": "vat taym did may RElıtiv çek in it et di ERport biFOOR hiz veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'check in' doğrudan nesne almaz; sonuna 'it' zamiri eklenmez."
      }
    ],
    "expTR": "'Check in' (biniş/giriş kaydı yaptırmak) nesne almayan bir deyimsel fiildir.",
    "expEN": "'Check in' is an intransitive phrasal verb meaning to register at an airport or hotel.",
    "expUA": "'Check in' (реєструватися на рейс) не потребує прямого додатка."
  },
  {
    "level": "B1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Kapatmak (turn off)",
    "tr": "Ortağım dizüstü bilgisayardan gelen gürültüyü fark etti ve onu kapattı.",
    "ua": "Мій партне́р помі́тив шум від ноутбу́ка і ви́мкнув його́.",
    "uaPron": "miy partNER poMİtıv şum vid noutBUka i VIMknuv yoHO",
    "correctIndex": 3,
    "options": [
      {
        "en": "My partner noticed the noise from the laptop and turned off it.",
        "pron": "may PAARTnır NOUtıst dı noyz fram dı LEPtap end töörnd of it",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('turned it off')."
      },
      {
        "en": "My partner noticed the noise from the laptop and turned it on.",
        "pron": "may PAARTnır NOUtıst dı noyz fram dı LEPtap end töörnd it on",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'turn it on' açmak demektir; cihazı kapatmak 'turned it off'tur."
      },
      {
        "en": "My partner noticed the noise from the laptop and turn it off.",
        "pron": "may PAARTnır NOUtıst dı noyz fram dı LEPtap end töörn it of",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Cümle geçmiş zamanda ('noticed') olduğu için ikinci fiil de '-ed' almalıdır ('turned')."
      },
      {
        "en": "My partner noticed the noise from the laptop and turned it off.",
        "pron": "may PAARTnır NOUtıst dı noyz fram dı LEPtap end töörnd it of",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "My partner noticed the noise from the laptop and closed it off.",
        "pron": "may PAARTnır NOUtıst dı noyz fram dı LEPtap end klouzd it of",
        "tag": "Yanlış Edat / Fiil",
        "tagClass": "pv-trap",
        "whyNotTR": "Elektronik cihazları kapatmak için 'close' değil 'turn off' kullanılır."
      }
    ],
    "expTR": "'Turn off' (cihazı kapatmak) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'turned it off'.",
    "expEN": "'Turn off' is separable, so the object pronoun 'it' must go between 'turned' and 'off'.",
    "expUA": "'Turn off' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "B1",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - Tükenmek / Bitmek (run out of)",
    "tr": "Müşterinin antrenmandan sonra koşu pistinde enerjisi tükendi.",
    "ua": "У кліє́нта закі́нчилася ене́ргія на бігові́й дорі́жці пі́сля тренува́ння.",
    "uaPron": "u kliYENta zaKİNçılasya eNERhiya na bihoVİY doRİJtsi PİSlya trenuVANnya",
    "correctIndex": 0,
    "options": [
      {
        "en": "The customer ran out of energy on the running track after training.",
        "pron": "dı KAStımır ren aut ov ENırci on dı RAning trek AFtır TREYning",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "The customer ran out from energy on the running track after training.",
        "pron": "dı KAStımır ren aut from ENırci on dı RAning trek AFtır TREYning",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir şeyin tükenmesi anlamındaki üç kelimeli kalıp 'run out from' değil 'run out of'dur."
      },
      {
        "en": "The customer runned out of energy on the running track after training.",
        "pron": "dı KAStımır rand aut ov ENırci on dı RAning trek AFtır TREYning",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'run' düzensiz bir fiildir; Geçmiş Zaman (V2) hali 'runned' değil 'ran'dir."
      },
      {
        "en": "The customer ran energy out of on the running track after training.",
        "pron": "dı KAStımır ren ENırci aut ov on dı RAning trek AFtır TREYning",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne ('energy') en sona gelmelidir."
      },
      {
        "en": "The customer run out of energy on the running track after training.",
        "pron": "dı KAStımır ran aut ov ENırci on dı RAning trek AFtır TREYning",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmişte tamamlanan durum için 'ran out of' kullanılmalıdır."
      }
    ],
    "expTR": "'Run out of' (tükenmek) üç kelimeli ve bölünemeyen bir fiildir; nesne ('energy') daima en sona gelir.",
    "expEN": "'Run out of' is an inseparable three-word phrasal verb; the object always comes at the end.",
    "expUA": "'Run out of' — нероздільне трислівне дієслово; додаток завжди стоїть у кінці."
  },
  {
    "level": "B1",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - İyi Anlaşmak (get along with)",
    "tr": "Gençler bu mahalledeki yerel sakinlerle iyi anlaşırlar mı?",
    "ua": "Чи до́бре мо́лодь ла́днає з місце́вими жи́телями в цьо́му райо́ні?",
    "uaPron": "çı DOBre MOlod LADnaye z misTSEvımı JItelyamı v TSYOmu raYOni",
    "correctIndex": 4,
    "options": [
      {
        "en": "Do young people get along to local residents in this neighborhood?",
        "pron": "duu yang Pİİpıl get ıLONG tu LOUkıl REzıdınts in dis NEYbırhud",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Biriyle iyi anlaşmak anlamındaki üç kelimeli kalıp 'get along to' değil 'get along with'dir."
      },
      {
        "en": "Does young people get along with local residents in this neighborhood?",
        "pron": "daz yang Pİİpıl get ıLONG vid LOUkıl REzıdınts in dis NEYbırhud",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'young people' çoğul özne olduğu için soru 'Does' ile değil 'Do' ile başlamalıdır."
      },
      {
        "en": "Do young people get local residents along with in this neighborhood?",
        "pron": "duu yang Pİİpıl get LOUkıl REzıdınts ıLONG vid in dis NEYbırhud",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne ('local residents') en sona gelmelidir."
      },
      {
        "en": "Do young people get over with local residents in this neighborhood?",
        "pron": "duu yang Pİİpıl get OUvır vid LOUkıl REzıdınts in dis NEYbırhud",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'get over' bir hastalığı veya üzüntüyü atlatmak demektir; iyi anlaşmak 'get along with'dir."
      },
      {
        "en": "Do young people get along with local residents in this neighborhood?",
        "pron": "duu yang Pİİpıl get ıLONG vid LOUkıl REzıdınts in dis NEYbırhud",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Get along with' (iyi anlaşmak) üç kelimeli ve bölünemeyen bir fiildir; nesne ('local residents') daima sonda yer alır.",
    "expEN": "'Get along with' is an inseparable three-word phrasal verb; the object always comes at the end.",
    "expUA": "'Get along with' — нероздільне трислівне дієслово; додаток завжди стоїть у кінці."
  },
  {
    "level": "B1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Bırakmak / Vazgeçmek (give up)",
    "tr": "Patronum hatasını fark etti ve ondan vazgeçmeye (onu bırakmaya) karar verdi.",
    "ua": "Мій бос усвідо́мив свою́ поми́лку й вирішив відмо́витися від не́ї.",
    "uaPron": "miy bos usviDOmıv svoYU poMIlku y VIrişiv vidMOvıtısya vid NEyi",
    "correctIndex": 2,
    "options": [
      {
        "en": "My boss realized his mistake and decided to give up it.",
        "pron": "may bos Rİİılayzd hiz mıSTEYK end dıSAYdıd tu giv ap it",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('give it up')."
      },
      {
        "en": "My boss realized his mistake and decided to take it up.",
        "pron": "may bos Rİİılayzd hiz mıSTEYK end dıSAYdıd tu teyk it ap",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'take up' yeni bir işe/spora başlamak demektir; vazgeçmek/bırakmak 'give it up'tır."
      },
      {
        "en": "My boss realized his mistake and decided to give it up.",
        "pron": "may bos Rİİılayzd hiz mıSTEYK end dıSAYdıd tu giv it ap",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "My boss realized his mistake and decided to give it off.",
        "pron": "may bos Rİİılayzd hiz mıSTEYK end dıSAYdıd tu giv it of",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir davranıştan veya düşünceden vazgeçmek anlamı 'give up' ile kurulur."
      },
      {
        "en": "My boss realized his mistake and decided to giving it up.",
        "pron": "may bos Rİİılayzd hiz mıSTEYK end dıSAYdıd tu Gİving it ap",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'decided to' yapısından sonra fiil '-ing' almaz, yalın kalır ('give')."
      }
    ],
    "expTR": "'Give up' (bırakmak / vazgeçmek) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'give it up'.",
    "expEN": "'Give up' is separable, so the object pronoun 'it' must go between 'give' and 'up'.",
    "expUA": "'Give up' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "B1",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Kalkış Yapmak (take off)",
    "tr": "Yolcular yoğun trafik yüzünden havaalanına geç ulaştı ama uçak henüz kalkmamıştı.",
    "ua": "Пасажи́ри діста́лися аеропо́рту пі́зно че́рез си́льний рух, але́ літа́к ще не злетів.",
    "uaPron": "pasaJIrı disTAlısya aeroPORtu PİZno ÇErez SILnıy ruh, aLE liTAK şçe ne zleTİV",
    "correctIndex": 4,
    "options": [
      {
        "en": "The passengers reached the airport late because of heavy traffic, but the plane had not took off yet.",
        "pron": "dı PEsıncırz riiçt di ERport leyt biKOZ ov HEvi TREfik, bat dı pleyn hed nat tuk of yet",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'had not' yardımcı fiilinden sonra fiilin 2. hâli ('took') değil 3. hâli ('taken off') kullanılır."
      },
      {
        "en": "The passengers reached the airport late because of heavy traffic, but the plane had not taken out yet.",
        "pron": "dı PEsıncırz riiçt di ERport leyt biKOZ ov HEvi TREfik, bat dı pleyn hed nat TEYkın aut yet",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "'take out' dışarı çıkarmak demektir; uçağın havalanması için 'take off' kullanılır."
      },
      {
        "en": "The passengers reached the airport late because of heavy traffic, but the plane had not taken off it yet.",
        "pron": "dı PEsıncırz riiçt di ERport leyt biKOZ ov HEvi TREfik, bat dı pleyn hed nat TEYkın of it yet",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "Uçağın kalkması anlamındaki 'take off' nesne almaz; sonuna 'it' zamiri eklenmez."
      },
      {
        "en": "The passengers reached the airport late because of heavy traffic, but the plane had not got off yet.",
        "pron": "dı PEsıncırz riiçt di ERport leyt biKOZ ov HEvi TREfik, bat dı pleyn hed nat got of yet",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'get off' araçtan inmek demektir; uçağın kalkışı için 'taken off' kullanılmalıdır."
      },
      {
        "en": "The passengers reached the airport late because of heavy traffic, but the plane had not taken off yet.",
        "pron": "dı PEsıncırz riiçt di ERport leyt biKOZ ov HEvi TREfik, bat dı pleyn hed nat TEYkın of yet",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Take off' (uçağın havalanması) nesne almayan bir deyimsel fiildir ve Past Perfect yapıda 'had not taken off' olur.",
    "expEN": "'Take off' is an intransitive phrasal verb; in the Past Perfect it becomes 'had not taken off'.",
    "expUA": "'Take off' (злітати про літак) не потребує прямого додатка; у Past Perfect — 'had not taken off'."
  },
  {
    "level": "B1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Geri Ödemek (pay back)",
    "tr": "Takım arkadaşım benden biraz para ödünç aldı ve dün onu bana geri ödedi.",
    "ua": "Мій това́риш по кома́нді пози́чив у ме́не тро́хи гро́шей і вчо́ра поверну́в їх мені́.",
    "uaPron": "miy toVArış po koMANdi poZIçıv u MEne TROhı HROşey i vÇOra poverNUV yih meNİ",
    "correctIndex": 1,
    "options": [
      {
        "en": "My teammate borrowed some money from me and paid back it to me yesterday.",
        "pron": "may TİİMmeyt BOroud sam MAni fram mii end peyd bek it tu mii YEStırdey",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('paid it back')."
      },
      {
        "en": "My teammate borrowed some money from me and paid it back to me yesterday.",
        "pron": "may TİİMmeyt BOroud sam MAni fram mii end peyd it bek tu mii YEStırdey",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "My teammate borrowed some money from me and payed it back to me yesterday.",
        "pron": "may TİİMmeyt BOroud sam MAni fram mii end peyd it bek tu mii YEStırdey",
        "tag": "Yazım / Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'pay' düzensiz bir fiildir; Geçmiş Zaman (V2) yazımı 'payed' değil 'paid'dir."
      },
      {
        "en": "My teammate borrowed some money from me and paid it off to me yesterday.",
        "pron": "may TİİMmeyt BOroud sam MAni fram mii end peyd it of tu mii YEStırdey",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Ödünç alınan parayı bir kişiye iade etmek için 'pay back' kullanılır."
      },
      {
        "en": "My teammate borrowed some money from me and pay it back to me yesterday.",
        "pron": "may TİİMmeyt BOroud sam MAni fram mii end pey it bek tu mii YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'yesterday' geçmiş zaman bildirdiği için 'paid it back' kullanılmalıdır."
      }
    ],
    "expTR": "'Pay back' (geri ödemek) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'paid it back'.",
    "expEN": "'Pay back' is separable, so the object pronoun 'it' must go between 'paid' and 'back'.",
    "expUA": "'Pay back' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "B1",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - Dört Gözle Beklemek (look forward to + V-ing)",
    "tr": "Gönüllüler bu hafta sonu şehir merkezinde yeni bir proje planlamayı dört gözle bekliyorlar.",
    "ua": "Волонте́ри з нетерпі́нням чека́ють на планува́ння нового́ проє́кту в це́нтрі мі́ста ци́ми вихідни́ми.",
    "uaPron": "volonTErı z neterPİNnyam çeKAyut na planuVANnya noVOho proYEKtu v TSENtri MİSta TSImı vıhidNImı",
    "correctIndex": 3,
    "options": [
      {
        "en": "The volunteers are looking forward to plan a new project downtown this weekend.",
        "pron": "dı valınTİİRZ aar LUking FOORvırd tu plen ı nyuu PRAcekt daunTAUN dis Vİİkend",
        "tag": "Hatalı Kalıp (-ing Kuralı)",
        "tagClass": "pv-trap",
        "whyNotTR": "'look forward to' kalıbındaki 'to' edat olduğu için arkasından gelen fiil '-ing' alır ('planning')."
      },
      {
        "en": "The volunteers are looking forward for planning a new project downtown this weekend.",
        "pron": "dı valınTİİRZ aar LUking FOORvırd for PLEning ı nyuu PRAcekt daunTAUN dis Vİİkend",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bu üç kelimeli kalıpta 'for' değil 'to' edatı kullanılır: 'look forward to'."
      },
      {
        "en": "The volunteers is looking forward to planning a new project downtown this weekend.",
        "pron": "dı valınTİİRZ iz LUking FOORvırd tu PLEning ı nyuu PRAcekt daunTAUN dis Vİİkend",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'The volunteers' çoğul özne olduğu için yardımcı fiil 'is' değil 'are' olmalıdır."
      },
      {
        "en": "The volunteers are looking forward to planning a new project downtown this weekend.",
        "pron": "dı valınTİİRZ aar LUking FOORvırd tu PLEning ı nyuu PRAcekt daunTAUN dis Vİİkend",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "The volunteers are looking planning a new project forward to downtown this weekend.",
        "pron": "dı valınTİİRZ aar LUking PLEning ı nyuu PRAcekt FOORvırd tu daunTAUN dis Vİİkend",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne en sona gelmelidir."
      }
    ],
    "expTR": "'Look forward to' üç kelimeli ve bölünemeyen bir fiildir; arkasından fiil gelirse daima '-ing' alır ('planning').",
    "expEN": "'Look forward to' is an inseparable three-word phrasal verb followed by a gerund ('planning').",
    "expUA": "Після трислівного дієслова 'look forward to' дієслово завжди вживається із закінченням '-ing' ('planning')."
  },
  {
    "level": "B1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Yerine Koymak / Kaldırmak (put away)",
    "tr": "Tamirci el fenerini ve pilleri onardı, sonra onları çantasına yerleştirdi.",
    "ua": "Меха́нік полаго́див ліхта́рик і батаре́йки, а по́тім прибра́в їх у свою́ су́мку.",
    "uaPron": "meHAnik polaHOdıv lihTArık i bataREYkı, a POtim prıbRAV yih u svoYU SUMku",
    "correctIndex": 0,
    "options": [
      {
        "en": "The mechanic repaired the flashlight and batteries, then put them away in his bag.",
        "pron": "dı mıKEnik riPERD dı FLEŞlayt end BEtıriiz, den put dem ıVEY in hiz beg",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "The mechanic repaired the flashlight and batteries, then put away them in his bag.",
        "pron": "dı mıKEnik riPERD dı FLEŞlayt end BEtıriiz, den put ıVEY dem in hiz beg",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde çoğul zamir ('them') edattan sonra sona atılamaz; ortaya gelmelidir ('put them away')."
      },
      {
        "en": "The mechanic repaired the flashlight and batteries, then put they away in his bag.",
        "pron": "dı mıKEnik riPERD dı FLEŞlayt end BEtıriiz, den put dey ıVEY in hiz beg",
        "tag": "Zamir Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Fiilden sonra özne zamiri ('they') değil, nesne zamiri ('them') kullanılmalıdır."
      },
      {
        "en": "The mechanic repaired the flashlight and batteries, then put them off in his bag.",
        "pron": "dı mıKEnik riPERD dı FLEŞlayt end BEtıriiz, den put dem of in hiz beg",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "'put off' ertelemek demektir; eşyaları toplayıp yerine koymak 'put away'dir."
      },
      {
        "en": "The mechanic repaired the flashlight and batteries, then puts them away in his bag.",
        "pron": "dı mıKEnik riPERD dı FLEŞlayt end BEtıriiz, den puts dem ıVEY in hiz beg",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Cümle geçmiş zamanda ('repaired') olduğu için 'put' fiili '-s' takısı almaz."
      }
    ],
    "expTR": "'Put away' (yerine kaldırmak) bölünebilen bir fiildir; çoğul zamir ('them') mutlaka ortaya girer: 'put them away'.",
    "expEN": "'Put away' is separable, so the object pronoun 'them' must go between 'put' and 'away'.",
    "expUA": "'Put away' — роздільне дієслово, тому займенник 'them' ставиться посередині."
  },
  {
    "level": "B1",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - Tükenmek / Bitmek (run out of)",
    "tr": "Şirket neden bugün kâğıt ve zaman konusunda sıkıntı yaşadı (bunları tüketti)?",
    "ua": "Чому́ компа́нія сього́дні ви́черпала запа́си папе́ру та ча́су?",
    "uaPron": "çoMU komPAniya syoHODni VIçerpala zaPAsı paPEru ta ÇAsu",
    "correctIndex": 2,
    "options": [
      {
        "en": "Why did the company ran out of time and energy today?",
        "pron": "vay did dı KAMpıni ren aut ov taym end ENırci tuDEY",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. hâlde ('ran') olmaz, yalın kalır ('run out of')."
      },
      {
        "en": "Why did the company run out from time and energy today?",
        "pron": "vay did dı KAMpıni ran aut from taym end ENırci tuDEY",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir kaynağın tükenmesi anlamındaki üç kelimeli kalıp 'run out from' değil 'run out of'dur."
      },
      {
        "en": "Why did the company run out of time and energy today?",
        "pron": "vay did dı KAMpıni ran aut ov taym end ENırci tuDEY",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "Why did the company run time and energy out of today?",
        "pron": "vay did dı KAMpıni ran taym end ENırci aut ov tuDEY",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne en sona gelmelidir."
      },
      {
        "en": "Why the company ran out of time and energy today?",
        "pron": "vay dı KAMpıni ren aut ov taym end ENırci tuDEY",
        "tag": "Soru Hali",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili bulunmalıdır."
      }
    ],
    "expTR": "'Run out of' (tükenmek / bitirmek) üç kelimeli ve bölünemeyen bir fiildir; Wh- sorularında 'did' sonrası yalın kalır.",
    "expEN": "'Run out of' is an inseparable three-word phrasal verb; after 'did', the main verb stays in base form ('run').",
    "expUA": "'Run out of' — нероздільне трислівне дієслово; після 'did' основне дієслово вживається в початковій формі ('run')."
  },
  {
    "level": "B1",
    "sentenceType": "SOCIAL",
    "category": "3. Bölünemeyenler - Aramak (look for)",
    "tr": "Polis memuru köprünün yakınındaki kazadan sonra görgü tanığı (birini) aradı.",
    "ua": "Поліце́йський шука́в кого́сь пі́сля ава́рії бі́ля мо́сту.",
    "uaPron": "poliTSEYskıy şuKAV koHOS PİSlya aVAriyi Bİlya MOStu",
    "correctIndex": 4,
    "options": [
      {
        "en": "The police officer looked someone for near the bridge after the accident.",
        "pron": "dı pıLİİS Ofısır lukt SAMvan for niır dı bric AFtır di EKsidınt",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "'look for' bölünemeyen bir fiildir; nesne ('someone') araya giremez."
      },
      {
        "en": "The police officer looked at someone near the bridge after the accident.",
        "pron": "dı pıLİİS Ofısır lukt et SAMvan niır dı bric AFtır di EKsidınt",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look at' bakmak demektir; birini aramak anlamı 'look for' ile verilir."
      },
      {
        "en": "The police officer look for someone near the bridge after the accident.",
        "pron": "dı pıLİİS Ofısır luk for SAMvan niır dı bric AFtır di EKsidınt",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Tamamlanmış geçmiş eylem için ana fiil '-ed' almalıdır ('looked for')."
      },
      {
        "en": "The police officer looked after someone near the bridge after the accident.",
        "pron": "dı pıLİİS Ofısır lukt AFtır SAMvan niır dı bric AFtır di EKsidınt",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look after' birine bakmak/ilgilenmek demektir; aramak 'look for'dur."
      },
      {
        "en": "The police officer looked for someone near the bridge after the accident.",
        "pron": "dı pıLİİS Ofısır lukt for SAMvan niır dı bric AFtır di EKsidınt",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Look for' (aramak) nesne alan ama bölünemeyen bir fiildir; nesne ('someone') daima 'for' edatından sonra gelir.",
    "expEN": "'Look for' is an inseparable phrasal verb; the object always comes after 'for'.",
    "expUA": "'Look for' (шукати) не розділяється; додаток завжди стоїть після прийменника 'for'."
  },
  {
    "level": "B1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Seçmek / Ayırmak (pick out)",
    "tr": "İtfaiyeci kütüphanedeki güvenlik kurallarını okudu ve en önemlilerini (onları) seçti.",
    "ua": "Поже́жник прочита́в пра́вила в бібліоте́ці й обра́в їх (найважли́віші).",
    "uaPron": "poJEJnık proçıTAV PRAvıla v biblioTEtsi y obRAV yih",
    "correctIndex": 1,
    "options": [
      {
        "en": "The firefighter read the rules in the library and picked out them.",
        "pron": "dı FAYırfaytır red dı ruulz in dı LAYbreri end pikt aut dem",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('them') edattan sonra sona atılamaz; ortaya gelmelidir ('picked them out')."
      },
      {
        "en": "The firefighter read the rules in the library and picked them out.",
        "pron": "dı FAYırfaytır red dı ruulz in dı LAYbreri end pikt dem aut",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "The firefighter read the rules in the library and picked they out.",
        "pron": "dı FAYırfaytır red dı ruulz in dı LAYbreri end pikt dey aut",
        "tag": "Zamir Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Fiilden sonra özne zamiri ('they') değil, nesne zamiri ('them') kullanılmalıdır."
      },
      {
        "en": "The firefighter read the rules in the library and picked them off.",
        "pron": "dı FAYırfaytır red dı ruulz in dı LAYbreri end pikt dem of",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Seçenekler arasından seçip ayırmak anlamı 'pick out' ile kurulur."
      },
      {
        "en": "The firefighter read the rules in the library and pick them out.",
        "pron": "dı FAYırfaytır red dı ruulz in dı LAYbreri end pik dem aut",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Cümle geçmiş zamanda olduğu için ikinci fiil de '-ed' almalıdır ('picked')."
      }
    ],
    "expTR": "'Pick out' (seçmek / ayırmak) bölünebilen bir fiildir; zamir ('them') mutlaka ortaya girer: 'picked them out'.",
    "expEN": "'Pick out' is separable, so the object pronoun 'them' must go between 'picked' and 'out'.",
    "expUA": "'Pick out' (обирати) — роздільне дієслово, тому займенник 'them' ставиться посередині."
  },
  {
    "level": "B1",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Ulaşmak / Geçmek (get through)",
    "tr": "Meslektaşım yoğun kalabalığın arasından nasıl geçti (ulaştı)?",
    "ua": "Як мій коле́га пройшо́в крізь вели́кий на́товп?",
    "uaPron": "yak miy koLEha proyŞOV kriz veLIkıy NAtovp",
    "correctIndex": 3,
    "options": [
      {
        "en": "How did my colleague got through the big crowd?",
        "pron": "hau did may KOliig got truu dı big kraud",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. hâlde ('got') olmaz, yalın kalır ('get through')."
      },
      {
        "en": "How did my colleague get off the big crowd?",
        "pron": "hau did may KOliig get of dı big kraud",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'get off' araçtan inmek demektir; zorlu bir kalabalığı veya engeli aşmak 'get through'dur."
      },
      {
        "en": "How my colleague got through the big crowd?",
        "pron": "hau may KOliig got truu dı big kraud",
        "tag": "Soru Hali",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "How did my colleague get through the big crowd?",
        "pron": "hau did may KOliig get truu dı big kraud",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "How did my colleague get the big crowd through?",
        "pron": "hau did may KOliig get dı big kraud truu",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "'get through' (bir yerden/kalabalıktan geçmek) bölünemeyen bir yapıdır; 'through' edatı önde kalır."
      }
    ],
    "expTR": "'Get through' (bir kalabalığı veya zorluğu aşıp geçmek) bölünemeyen bir deyimsel fiildir.",
    "expEN": "'Get through' is an inseparable phrasal verb meaning to manage to pass through a crowd or obstacle.",
    "expUA": "'Get through' (пройти крізь натовп) не розділяється."
  },
  {
    "level": "B1",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - İyi Anlaşmak (get along with)",
    "tr": "Ortağım fabrikadaki yeni çalışanlarla (iş arkadaşlarıyla) neden anlaşamıyor?",
    "ua": "Чому́ мій партне́р не ла́днає з нови́ми коле́гами на фа́бриці?",
    "uaPron": "çoMU miy partNER ne LADnaye z noVImı koLEhamı na FABrıtsi",
    "correctIndex": 0,
    "options": [
      {
        "en": "Why doesn't my partner get along with the new coworkers at the factory?",
        "pron": "vay DAZınt may PAARTnır get ıLONG vid dı nyuu KOUvöörkırz et dı FEKtıri",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "Why doesn't my partner get along to the new coworkers at the factory?",
        "pron": "vay DAZınt may PAARTnır get ıLONG tu dı nyuu KOUvöörkırz et dı FEKtıri",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Biriyle iyi anlaşmak anlamındaki üç kelimeli kalıp 'get along to' değil 'get along with'dir."
      },
      {
        "en": "Why don't my partner get along with the new coworkers at the factory?",
        "pron": "vay dount may PAARTnır get ıLONG vid dı nyuu KOUvöörkırz et dı FEKtıri",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'my partner' tekil özne olduğu için olumsuz soru 'doesn't' ile kurulmalıdır."
      },
      {
        "en": "Why doesn't my partner get the new coworkers along with at the factory?",
        "pron": "vay DAZınt may PAARTnır get dı nyuu KOUvöörkırz ıLONG vid et dı FEKtıri",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne en sona gelmelidir."
      },
      {
        "en": "Why doesn't my partner gets along with the new coworkers at the factory?",
        "pron": "vay DAZınt may PAARTnır gets ıLONG vid dı nyuu KOUvöörkırz et dı FEKtıri",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'doesn't' yardımcı fiili varken ana fiil '-s' takısı almaz ('get')."
      }
    ],
    "expTR": "'Get along with' (iyi anlaşmak) üç kelimeli ve bölünemeyen bir fiildir; nesne ('the new coworkers') daima sonda yer alır.",
    "expEN": "'Get along with' is an inseparable three-word phrasal verb; the object always comes at the end.",
    "expUA": "'Get along with' — нероздільне трислівне дієслово; додаток завжди стоїть у кінці."
  },
  {
    "level": "B1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Yıkamak / Temizlemek (clean up)",
    "tr": "Yüzme havuzunda çok fazla gürültü ve kirlilik vardı, bu yüzden antrenör onu temizledi.",
    "ua": "У басе́йні було́ бага́то шу́му та безла́ду, тому́ тре́нер прибра́в його́.",
    "uaPron": "u baSEYni buLO baHAto ŞUmu ta bezLAdu, toMU TREner prıbRAV yoHO",
    "correctIndex": 2,
    "options": [
      {
        "en": "There was a lot of mess at the swimming pool, so the coach cleaned up it.",
        "pron": "der vaz ı lat ov mes et dı SVİming puul, sou dı kouç kliind ap it",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('cleaned it up')."
      },
      {
        "en": "There was a lot of mess at the swimming pool, so the coach clean it up.",
        "pron": "der vaz ı lat ov mes et dı SVİming puul, sou dı kouç kliin it ap",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Cümle geçmiş zamanda ('was') olduğu için ana fiil '-ed' almalıdır ('cleaned')."
      },
      {
        "en": "There was a lot of noise and trash at the swimming pool, so the coach cleaned it up.",
        "pron": "der vaz ı lat ov noyz end treş et dı SVİming puul, sou dı kouç kliind it ap",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "There was a lot of noise and trash at the swimming pool, so the coach cleaned it off.",
        "pron": "der vaz ı lat ov noyz end treş et dı SVİming puul, sou dı kouç kliind it of",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir yeri veya çevreyi toplayıp temizlemek için 'clean up' kullanılır."
      },
      {
        "en": "There was a lot of noise and trash at the swimming pool, so the coach cleans it up.",
        "pron": "der vaz ı lat ov noyz end treş et dı SVİming puul, sou dı kouç kliinz it ap",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmişteki durumu anlatırken 'cleaned it up' kullanılmalıdır."
      }
    ],
    "expTR": "'Clean up' (temizlemek / toplamak) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'cleaned it up'.",
    "expEN": "'Clean up' is separable, so the object pronoun 'it' must go between 'cleaned' and 'up'.",
    "expUA": "'Clean up' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "B1",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Yola Çıkmak (set off)",
    "tr": "Gönüllü sabah şehir merkezi için saat kaçta yola çıktı?",
    "ua": "О ко́трій годи́ні волонте́р виру́шив до це́нтру мі́ста вра́нці?",
    "uaPron": "o KOTriy hoDIni volonTER vıRUşiv do TSENtru MİSta VRANtsi",
    "correctIndex": 2,
    "options": [
      {
        "en": "What time did the volunteer setted off for downtown in the morning?",
        "pron": "vat taym did dı valınTİİR SEtıd of for daunTAUN in dı MOORning",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'set' düzensiz bir fiildir; geçmiş ve yalın hali yine 'set'tir ('set off')."
      },
      {
        "en": "What time did the volunteer get off for downtown in the morning?",
        "pron": "vat taym did dı valınTİİR get of for daunTAUN in dı MOORning",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'get off' araçtan inmek demektir; yolculuğa başlamak 'set off'tur."
      },
      {
        "en": "What time did the volunteer set off for downtown in the morning?",
        "pron": "vat taym did dı valınTİİR set of for daunTAUN in dı MOORning",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "What time the volunteer set off for downtown in the morning?",
        "pron": "vat taym dı valınTİİR set of for daunTAUN in dı MOORning",
        "tag": "Soru Hali",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "What time did the volunteer set off it for downtown in the morning?",
        "pron": "vat taym did dı valınTİİR set of it for daunTAUN in dı MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'set off' nesne almayan bir deyimsel fiildir; araya 'it' zamiri eklenmez."
      }
    ],
    "expTR": "'Set off' (yola çıkmak) nesne almayan bir deyimsel fiildir ve edatı bitişik kullanılır.",
    "expEN": "'Set off' is an intransitive phrasal verb meaning to start a journey.",
    "expUA": "'Set off' (вирушати в дорогу) не потребує прямого додатка."
  },
  {
    "level": "B1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Geri Getirmek (bring back)",
    "tr": "İş arkadaşım şemsiyemi ödünç aldı ve dün onu ofise geri getirdi.",
    "ua": "Мій коле́га пози́чив мою́ парасо́льку і вчо́ра прині́с її наза́д в о́фіс.",
    "uaPron": "miy koLEha poZIçıv moYU paraSOLku i vÇOra prıNİS yiYİ naZAD v Ofis",
    "correctIndex": 0,
    "options": [
      {
        "en": "My coworker borrowed my umbrella and brought it back to the office yesterday.",
        "pron": "may KOUvöörkır BOroud may amBREla end broot it bek tu di Ofıs YEStırdey",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "My coworker borrowed my umbrella and brought back it to the office yesterday.",
        "pron": "may KOUvöörkır BOroud may amBREla end broot bek it tu di Ofıs YEStırdey",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('brought it back')."
      },
      {
        "en": "My coworker borrowed my umbrella and bringed it back to the office yesterday.",
        "pron": "may KOUvöörkır BOroud may amBREla end BRİNgd it bek tu di Ofıs YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'bring' düzensiz bir fiildir; Geçmiş Zaman (V2) hali 'bringed' değil 'brought'tur."
      },
      {
        "en": "My coworker borrowed my umbrella and brought it off to the office yesterday.",
        "pron": "may KOUvöörkır BOroud may amBREla end broot it of tu di Ofıs YEStırdey",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Ödünç alınan bir eşyayı geri getirmek için 'bring back' kullanılır, 'bring off' değil."
      },
      {
        "en": "My coworker borrowed my umbrella and bring it back to the office yesterday.",
        "pron": "may KOUvöörkır BOroud may amBREla end bring it bek tu di Ofıs YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'yesterday' geçmiş zaman bildirdiği için 'brought it back' kullanılmalıdır."
      }
    ],
    "expTR": "'Bring back' (geri getirmek) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'brought it back'.",
    "expEN": "'Bring back' is separable, so the object pronoun 'it' must go between 'brought' and 'back'.",
    "expUA": "'Bring back' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "B1",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - Dört Gözle Beklemek (look forward to + V-ing)",
    "tr": "Yerel sakinler mahallede yeni bir köprü inşa etmeyi dört gözle bekliyorlar.",
    "ua": "Місце́ві жи́телі з нетерпі́нням чека́ють на будівни́цтво ново́го мо́сту в райо́ні.",
    "uaPron": "misTSEvi JIteli z neterPİNnyam çeKAyut na budivNITStvo noVOho MOStu v raYOni",
    "correctIndex": 4,
    "options": [
      {
        "en": "Local residents are looking forward to build a new bridge in the neighborhood.",
        "pron": "LOUkıl REzıdınts aar LUking FOORvırd tu bild ı nyuu bric in dı NEYbırhud",
        "tag": "Hatalı Kalıp (-ing Kuralı)",
        "tagClass": "pv-trap",
        "whyNotTR": "'look forward to' kalıbındaki 'to' edat olduğu için arkasından gelen fiil '-ing' alır ('building')."
      },
      {
        "en": "Local residents are looking forward for building a new bridge in the neighborhood.",
        "pron": "LOUkıl REzıdınts aar LUking FOORvırd for BİLding ı nyuu bric in dı NEYbırhud",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bu üç kelimeli kalıpta 'for' değil 'to' edatı kullanılır: 'look forward to'."
      },
      {
        "en": "Local residents is looking forward to building a new bridge in the neighborhood.",
        "pron": "LOUkıl REzıdınts iz LUking FOORvırd tu BİLding ı nyuu bric in dı NEYbırhud",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'Local residents' çoğul özne olduğu için yardımcı fiil 'is' değil 'are' olmalıdır."
      },
      {
        "en": "Local residents are looking building a new bridge forward to in the neighborhood.",
        "pron": "LOUkıl REzıdınts aar LUking BİLding ı nyuu bric FOORvırd tu in dı NEYbırhud",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne en sona gelmelidir."
      },
      {
        "en": "Local residents are looking forward to building a new bridge in the neighborhood.",
        "pron": "LOUkıl REzıdınts aar LUking FOORvırd tu BİLding ı nyuu bric in dı NEYbırhud",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Look forward to' üç kelimeli ve bölünemeyen bir fiildir; arkasından fiil gelirse daima '-ing' alır ('building').",
    "expEN": "'Look forward to' is an inseparable three-word phrasal verb followed by a gerund ('building').",
    "expUA": "Після трислівного дієслова 'look forward to' дієслово завжди вживається із закінченням '-ing' ('building')."
  },
  {
    "level": "B1",
    "sentenceType": "SOCIAL",
    "category": "3. Bölünemeyenler - Bakmak / İlgilenmek (look after)",
    "tr": "Akrabam hafta sonları bahçede köpeğime bakar.",
    "ua": "Мій ро́дич догляда́є за мої́м соба́кою в саду́ на вихідни́х.",
    "uaPron": "miy ROdıç dohlyaDAye za moYİM soBAkoyu v saDU na vıhidNIH",
    "correctIndex": 1,
    "options": [
      {
        "en": "My relative looks my dog after in the garden on weekends.",
        "pron": "may RElıtiv luks may dog AFtır in dı GAARdın on Vİİkendz",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "'look after' bölünemeyen bir deyimsel fiildir; nesne ('my dog') araya giremez."
      },
      {
        "en": "My relative looks after my dog in the garden on weekends.",
        "pron": "may RElıtiv luks AFtır may dog in dı GAARdın on Vİİkendz",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "My relative look after my dog in the garden on weekends.",
        "pron": "may RElıtiv luk AFtır may dog in dı GAARdın on Vİİkendz",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'My relative' tekil özne olduğu için Geniş Zamanda fiil '-s' takısı alır ('looks')."
      },
      {
        "en": "My relative looks for my dog in the garden on weekends.",
        "pron": "may RElıtiv luks for may dog in dı GAARdın on Vİİkendz",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look for' aramak demektir; bakımını üstlenmek 'look after'dır."
      },
      {
        "en": "My relative looks at my dog in the garden on weekends.",
        "pron": "may RElıtiv luks et may dog in dı GAARdın on Vİİkendz",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look at' bakmak demektir; ilgilenmek 'look after' ile ifade edilir."
      }
    ],
    "expTR": "'Look after' (bakmak, ilgilenmek) bölünemeyen bir fiildir; nesne ('my dog') daima 'after' edatından sonra gelir.",
    "expEN": "'Look after' is inseparable; the object 'my dog' must come directly after 'after'.",
    "expUA": "'Look after' (доглядати) не розділяється; додаток завжди стоїть після 'after'."
  },
  {
    "level": "B1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Dışarı Çıkarmak (take out)",
    "tr": "Müşteri kredi kartını ve fişi (onları) çantasından çıkardı ve hesabı ödedi.",
    "ua": "Кліє́нт ви́йняв їх (креди́тну ка́ртку та чек) зі своєї́ су́мки й оплати́в раху́нок.",
    "uaPron": "kliYENT VIynyav yih (kreDITnu KARTku ta çek) zi svoYEyi SUMkı y oplaTIV raHUnok",
    "correctIndex": 3,
    "options": [
      {
        "en": "The customer took out them of his bag and paid the bill.",
        "pron": "dı KAStımır tuk aut dem ov hiz beg end peyd dı bil",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('them') edattan sonra sona atılamaz; ortaya gelmelidir ('took them out')."
      },
      {
        "en": "The customer taked them out of his bag and paid the bill.",
        "pron": "dı KAStımır teykt dem aut ov hiz beg end peyd dı bil",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'take' düzensiz bir fiildir; Geçmiş Zaman (V2) hali 'taked' değil 'took'tur."
      },
      {
        "en": "The customer took they out of his bag and paid the bill.",
        "pron": "dı KAStımır tuk dey aut ov hiz beg end peyd dı bil",
        "tag": "Zamir Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Fiilden sonra özne zamiri ('they') değil, nesne zamiri ('them') kullanılmalıdır."
      },
      {
        "en": "The customer took them out of his bag and paid the bill.",
        "pron": "dı KAStımır tuk dem aut ov hiz beg end peyd dı bil",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "The customer took them off of his bag and paid the bill.",
        "pron": "dı KAStımır tuk dem of ov hiz beg end peyd dı bil",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Çantadan eşya çıkarmak için 'take out' kullanılır, 'take off' değil."
      }
    ],
    "expTR": "'Take out' (dışarı çıkarmak) bölünebilen bir fiildir; çoğul zamir ('them') mutlaka ortaya girer: 'took them out'.",
    "expEN": "'Take out' is separable, so the object pronoun 'them' must go between 'took' and 'out'.",
    "expUA": "'Take out' (виймати) — роздільне дієслово, тому займенник 'them' ставиться посередині."
  },
  {
    "level": "B1",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Geri Dönmek (come back)",
    "tr": "Yolcular otoyoldaki kazadan sonra ne zaman geri döndüler?",
    "ua": "Коли́ пасажи́ри поверну́лися пі́сля ава́рії на шосе́?",
    "uaPron": "koLI pasaJIrı poverNULısya PİSlya aVAriyi na şoSE",
    "correctIndex": 1,
    "options": [
      {
        "en": "When did the passengers came back after the accident on the highway?",
        "pron": "ven did dı PEsıncırz keym bek AFtır di EKsidınt on dı HAYvey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. hâlde ('came') olmaz, yalın kalır ('come back')."
      },
      {
        "en": "When did the passengers come back after the accident on the highway?",
        "pron": "ven did dı PEsıncırz kam bek AFtır di EKsidınt on dı HAYvey",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "When did the passengers come out after the accident on the highway?",
        "pron": "ven did dı PEsıncırz kam aut AFtır di EKsidınt on dı HAYvey",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'come out' dışarı çıkmak demektir; geri dönmek 'come back'tir."
      },
      {
        "en": "When the passengers came back after the accident on the highway?",
        "pron": "ven dı PEsıncırz keym bek AFtır di EKsidınt on dı HAYvey",
        "tag": "Soru Hali",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "When did the passengers come back it after the accident on the highway?",
        "pron": "ven did dı PEsıncırz kam bek it AFtır di EKsidınt on dı HAYvey",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'come back' nesne almayan bir deyimsel fiildir; araya 'it' zamiri eklenmez."
      }
    ],
    "expTR": "'Come back' (geri dönmek) nesne almayan bir deyimsel fiildir ve 'did' sonrasında yalın halde ('come back') kullanılır.",
    "expEN": "'Come back' is an intransitive phrasal verb; after 'did', use the base form 'come back'.",
    "expUA": "'Come back' (повертатися) не потребує прямого додатка; після 'did' вживається початкова форма 'come back'."
  },
  {
    "level": "B1",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - Tükenmek / Bitmek (run out of)",
    "tr": "Tamircinin bisikleti onarmak için zamanı tükendi (bitti).",
    "ua": "У меха́ніка закі́нчився час на ремо́нт велосипе́да.",
    "uaPron": "u meHAnika zaKİNçıvsya ças na reMONT velosıPEda",
    "correctIndex": 3,
    "options": [
      {
        "en": "The mechanic ran out from time to repair the bicycle.",
        "pron": "dı mıKEnik ren aut from taym tu riPER dı BAYsikıl",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir şeyin tükenmesi anlamındaki üç kelimeli kalıp 'run out from' değil 'run out of'dur."
      },
      {
        "en": "The mechanic runned out of time to repair the bicycle.",
        "pron": "dı mıKEnik rand aut ov taym tu riPER dı BAYsikıl",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'run' düzensiz bir fiildir; Geçmiş Zaman (V2) hali 'runned' değil 'ran'dir."
      },
      {
        "en": "The mechanic ran time out of to repair the bicycle.",
        "pron": "dı mıKEnik ren taym aut ov tu riPER dı BAYsikıl",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne ('time') en sona gelmelidir."
      },
      {
        "en": "The mechanic ran out of time to repair the bicycle.",
        "pron": "dı mıKEnik ren aut ov taym tu riPER dı BAYsikıl",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "The mechanic run out of time to repair the bicycle.",
        "pron": "dı mıKEnik ran aut ov taym tu riPER dı BAYsikıl",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Tekil özneyle geçmişte tamamlanan durum için 'ran out of' kullanılmalıdır."
      }
    ],
    "expTR": "'Run out of' (tükenmek) üç kelimeli ve bölünemeyen bir fiildir; nesne ('time') daima sonda yer alır.",
    "expEN": "'Run out of' is an inseparable three-word phrasal verb; the object always comes at the end.",
    "expUA": "'Run out of' — нероздільне трислівне дієслово; додаток завжди стоїть у кінці."
  },
  {
    "level": "B1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Açmak (turn on)",
    "tr": "Patronum toplantıdan önce büyük ekranı kontrol etti ve onu açtı.",
    "ua": "Мій бос переві́рив вели́кий екра́н пе́ред зу́стріччю й увімкну́в його́.",
    "uaPron": "miy bos pereVİrıv veLIkıy ekRAN PEred ZUStriççyu y uvimkNUV yoHO",
    "correctIndex": 0,
    "options": [
      {
        "en": "My boss checked the big screen before the meeting and turned it on.",
        "pron": "may bos çekt dı big skriin biFOOR dı Mİİting end töörnd it on",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "My boss checked the big screen before the meeting and turned on it.",
        "pron": "may bos çekt dı big skriin biFOOR dı Mİİting end töörnd on it",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('turned it on')."
      },
      {
        "en": "My boss checked the big screen before the meeting and turned it off.",
        "pron": "may bos çekt dı big skriin biFOOR dı Mİİting end töörnd it of",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'turn it off' kapatmak demektir; ekranı açmak 'turned it on'dur."
      },
      {
        "en": "My boss checked the big screen before the meeting and turn it on.",
        "pron": "may bos çekt dı big skriin biFOOR dı Mİİting end töörn it on",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Cümle geçmiş zamanda ('checked') olduğu için ikinci fiil de '-ed' almalıdır ('turned')."
      },
      {
        "en": "My boss checked the big screen before the meeting and opened it on.",
        "pron": "may bos çekt dı big skriin biFOOR dı Mİİting end OUpınd it on",
        "tag": "Yanlış Edat / Fiil",
        "tagClass": "pv-trap",
        "whyNotTR": "Elektrikli bir cihazı veya ekranı açmak için 'open' değil 'turn on' kullanılır."
      }
    ],
    "expTR": "'Turn on' (cihazı açmak) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'turned it on'.",
    "expEN": "'Turn on' is separable, so the object pronoun 'it' must go between 'turned' and 'on'.",
    "expUA": "'Turn on' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "B1",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - İyi Anlaşmak (get along with)",
    "tr": "Takım arkadaşım spor salonunda antrenörle iyi anlaşır.",
    "ua": "Мій това́риш по кома́нді до́бре ла́днає з тре́нером у спортза́лі.",
    "uaPron": "miy toVArış po koMANdi DOBre LADnaye z TREnerom u sportZAli",
    "correctIndex": 4,
    "options": [
      {
        "en": "My teammate gets along to the coach at the gym.",
        "pron": "may TİİMmeyt gets ıLONG tu dı kouç et dı cim",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Biriyle iyi anlaşmak anlamındaki üç kelimeli kalıp 'get along to' değil 'get along with'dir."
      },
      {
        "en": "My teammate gets the coach along with at the gym.",
        "pron": "may TİİMmeyt gets dı kouç ıLONG vid et dı cim",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne ('the coach') en sona gelmelidir."
      },
      {
        "en": "My teammate get along with the coach at the gym.",
        "pron": "may TİİMmeyt get ıLONG vid dı kouç et dı cim",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'My teammate' tekil özne olduğu için Geniş Zamanda fiil '-s' takısı alır ('gets')."
      },
      {
        "en": "My teammate gets over with the coach at the gym.",
        "pron": "may TİİMmeyt gets OUvır vid dı kouç et dı cim",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'get over' bir üzüntüyü veya hastalığı atlatmak demektir; iyi anlaşmak 'get along with'dir."
      },
      {
        "en": "My teammate gets along with the coach at the gym.",
        "pron": "may TİİMmeyt gets ıLONG vid dı kouç et dı cim",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Get along with' (iyi anlaşmak) üç kelimeli ve bölünemeyen bir fiildir; nesne ('the coach') daima sonda yer alır.",
    "expEN": "'Get along with' is an inseparable three-word phrasal verb; the object always comes at the end.",
    "expUA": "'Get along with' — нероздільне трислівне дієслово; додаток завжди стоїть у кінці."
  },
  {
    "level": "B1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - İptal Etmek (call off)",
    "tr": "Müdür kötü hava yüzünden dışarıdaki programı (onu) iptal etti.",
    "ua": "Ме́неджер скасува́в його́ (ро́зклад на вулиці) че́рез пога́ну пого́ду.",
    "uaPron": "MEnejer skasuVAV yoHO (ROZklad na VUlıtsi) ÇErez poHAnu poHOdu",
    "correctIndex": 2,
    "options": [
      {
        "en": "The manager called off it because of the bad weather.",
        "pron": "dı MEnıcır koold of it biKOZ ov dı bed VEdır",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('called it off')."
      },
      {
        "en": "The manager call it off because of the bad weather.",
        "pron": "dı MEnıcır kool it of biKOZ ov dı bed VEdır",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Tamamlanmış geçmiş eylem için ana fiil '-ed' almalıdır ('called')."
      },
      {
        "en": "The manager called it off because of the bad weather.",
        "pron": "dı MEnıcır koold it of biKOZ ov dı bed VEdır",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "The manager called it up because of the bad weather.",
        "pron": "dı MEnıcır koold it ap biKOZ ov dı bed VEdır",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'call up' telefonla aramak demektir; bir etkinliği iptal etmek 'call off'tur."
      },
      {
        "en": "The manager called it out because of the bad weather.",
        "pron": "dı MEnıcır koold it aut biKOZ ov dı bed VEdır",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir planı veya programı iptal etmek anlamı 'call off' ile kurulur."
      }
    ],
    "expTR": "'Call off' (iptal etmek) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'called it off'.",
    "expEN": "'Call off' is separable, so the object pronoun 'it' must go between 'called' and 'off'.",
    "expUA": "'Call off' (скасовувати) — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "B1",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - Tükenmek / Bitmek (run out of)",
    "tr": "Meslektaşım sunum (toplantı) sırasında internet bağlantısı kesilince (interneti bitince) neden endişelendi?",
    "ua": "Чому́ мій коле́га хвилюва́вся, коли́ під час зу́стрічі закі́нчився інтерне́т?",
    "uaPron": "çoMU miy koLEha hvılyuVAVsya, koLI pid ças ZUStriçi zaKİNçıvsya interNET",
    "correctIndex": 3,
    "options": [
      {
        "en": "Why did my colleague worry when he ran out from internet connection during the meeting?",
        "pron": "vay did may KOliig VÖÖri ven hii ren aut from İNtırnet kıNEKşın DUring dı Mİİting",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir kaynağın tükenmesi veya bitmesi anlamındaki üç kelimeli kalıp 'run out from' değil 'run out of'dur."
      },
      {
        "en": "Why did my colleague worry when he runned out of internet connection during the meeting?",
        "pron": "vay did may KOliig VÖÖri ven hii rand aut ov İNtırnet kıNEKşın DUring dı Mİİting",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'run' düzensiz bir fiildir; Geçmiş Zaman (V2) hali 'runned' değil 'ran'dir."
      },
      {
        "en": "Why did my colleague worry when he ran internet connection out of during the meeting?",
        "pron": "vay did may KOliig VÖÖri ven hii ren İNtırnet kıNEKşın aut ov DUring dı Mİİting",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne en sona gelmelidir."
      },
      {
        "en": "Why did my colleague worry when he ran out of internet connection during the meeting?",
        "pron": "vay did may KOliig VÖÖri ven hii ren aut ov İNtırnet kıNEKşın DUring dı Mİİting",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "Why did my colleague worry when he run out of internet connection during the meeting?",
        "pron": "vay did may KOliig VÖÖri ven hii ran aut ov İNtırnet kıNEKşın DUring dı Mİİting",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Cümle geçmiş zamanda ('did ... worry') olduğu için yan cümlede 'ran out of' kullanılmalıdır."
      }
    ],
    "expTR": "'Run out of' (tükenmek / bitmek) üç kelimeli ve bölünemeyen bir fiildir; nesne daima en sona gelir.",
    "expEN": "'Run out of' is an inseparable three-word phrasal verb; the object always comes at the end.",
    "expUA": "'Run out of' — нероздільне трислівне дієслово; додаток завжди стоїть у кінці."
  },
  {
    "level": "B1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Geri Vermek (give back)",
    "tr": "Polis memuru kütüphanede sırt çantasını buldu ve onu öğrenciye geri verdi.",
    "ua": "Поліце́йський знайшо́в рюкза́к у бібліоте́ці й поверну́в його́ студе́нту.",
    "uaPron": "poliTSEYskıy znayŞOV ryukZAK u biblioTEtsi y poverNUV yoHO stuDENtu",
    "correctIndex": 1,
    "options": [
      {
        "en": "The police officer found the backpack at the library and gave back it to the student.",
        "pron": "dı pıLİİS Ofısır faund dı BEKpek et dı LAYbreri end geyv bek it tu dı STUUdınt",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('gave it back')."
      },
      {
        "en": "The police officer found the backpack at the library and gave it back to the student.",
        "pron": "dı pıLİİS Ofısır faund dı BEKpek et dı LAYbreri end geyv it bek tu dı STUUdınt",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "The police officer found the backpack at the library and gived it back to the student.",
        "pron": "dı pıLİİS Ofısır faund dı BEKpek et dı LAYbreri end givd it bek tu dı STUUdınt",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'give' düzensiz bir fiildir; Geçmiş Zaman (V2) hali 'gived' değil 'gave'dir."
      },
      {
        "en": "The police officer found the backpack at the library and gave it up to the student.",
        "pron": "dı pıLİİS Ofısır faund dı BEKpek et dı LAYbreri end geyv it ap tu dı STUUdınt",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'give up' bırakmak/vazgeçmek demektir; eşyayı sahibine iade etmek 'give back'tir."
      },
      {
        "en": "The police officer found the backpack at the library and give it back to the student.",
        "pron": "dı pıLİİS Ofısır faund dı BEKpek et dı LAYbreri end giv it bek tu dı STUUdınt",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Cümle geçmiş zamanda ('found') olduğu için ikinci fiil de geçmiş zaman ('gave') olmalıdır."
      }
    ],
    "expTR": "'Give back' (geri vermek) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'gave it back'.",
    "expEN": "'Give back' is separable, so the object pronoun 'it' must go between 'gave' and 'back'.",
    "expUA": "'Give back' (повертати) — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "B1",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Gecikmek / Geride Kalmak (fall behind)",
    "tr": "Genç sporcular (gençler) yaralanmadan sonra antrenman programında geride kalmadılar.",
    "ua": "Мо́лодь не відста́ла від гра́фіка тренува́нь пі́сля тра́вми.",
    "uaPron": "MOlod ne vidSTAla vid HRAFika trenuVAN PİSlya TRAVmı",
    "correctIndex": 4,
    "options": [
      {
        "en": "Young people did not fell behind in the training schedule after the injury.",
        "pron": "yang Pİİpıl did nat fel biHAYND in dı TREYning SKEcuul AFtır di İNcıri",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'did not' yardımcı fiilinden sonra fiil 2. hâlde ('fell') olmaz, yalın kalır ('fall behind')."
      },
      {
        "en": "Young people did not fall off in the training schedule after the injury.",
        "pron": "yang Pİİpıl did nat fool of in dı TREYning SKEcuul AFtır di İNcıri",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir programın veya grubun gerisinde kalmak anlamı 'fall behind' ile kurulur."
      },
      {
        "en": "Young people did not fall behind it in the training schedule after the injury.",
        "pron": "yang Pİİpıl did nat fool biHAYND it in dı TREYning SKEcuul AFtır di İNcıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'fall behind' burada nesne almayan bir deyimsel fiildir; sonuna 'it' zamiri eklenmez."
      },
      {
        "en": "Young people not fell behind in the training schedule after the injury.",
        "pron": "yang Pİİpıl nat fel biHAYND in dı TREYning SKEcuul AFtır di İNcıri",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmiş Zaman olumsuz cümlelerde 'did not' yardımcı fiili kullanılmalıdır."
      },
      {
        "en": "Young people did not fall behind in the training schedule after the injury.",
        "pron": "yang Pİİpıl did nat fool biHAYND in dı TREYning SKEcuul AFtır di İNcıri",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Fall behind' (geride kalmak) nesne almayan bir deyimsel fiildir ve edatı bitişik kullanılır.",
    "expEN": "'Fall behind' is an intransitive phrasal verb meaning to fail to keep up with a schedule.",
    "expUA": "'Fall behind' (відставати від графіка) не потребує прямого додатка."
  },
  {
    "level": "B1",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - Dört Gözle Beklemek (look forward to + V-ing)",
    "tr": "Antrenör gelecek ay stadyumda kupa kazanmayı dört gözle bekliyor.",
    "ua": "Тре́нер з нетерпі́нням чека́є на перемо́гу на стадіо́ні насту́пного мі́сяця.",
    "uaPron": "TREner z neterPİNnyam çeKAye na pereMOhu na stadiOni nasTUPnoho Mİsyatsya",
    "correctIndex": 0,
    "options": [
      {
        "en": "The coach is looking forward to winning at the stadium next month.",
        "pron": "dı kouç iz LUking FOORvırd tu Vİning et dı STEYdiım nekst mant",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "The coach is looking forward to win at the stadium next month.",
        "pron": "dı kouç iz LUking FOORvırd tu vin et dı STEYdiım nekst mant",
        "tag": "Hatalı Kalıp (-ing Kuralı)",
        "tagClass": "pv-trap",
        "whyNotTR": "'look forward to' kalıbındaki 'to' edat olduğu için arkasından gelen fiil '-ing' alır ('winning')."
      },
      {
        "en": "The coach is looking forward for winning at the stadium next month.",
        "pron": "dı kouç iz LUking FOORvırd for Vİning et dı STEYdiım nekst mant",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bu üç kelimeli kalıpta 'for' değil 'to' edatı kullanılır: 'look forward to'."
      },
      {
        "en": "The coach is looking winning at the stadium forward to next month.",
        "pron": "dı kouç iz LUking Vİning et dı STEYdiım FOORvırd tu nekst mant",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne en sona gelmelidir."
      },
      {
        "en": "The coach are looking forward to winning at the stadium next month.",
        "pron": "dı kouç aar LUking FOORvırd tu Vİning et dı STEYdiım nekst mant",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'The coach' tekil özne olduğu için yardımcı fiil 'are' değil 'is' olmalıdır."
      }
    ],
    "expTR": "'Look forward to' üç kelimeli ve bölünemeyen bir fiildir; arkasından fiil gelirse daima '-ing' alır ('winning').",
    "expEN": "'Look forward to' is an inseparable three-word phrasal verb followed by a gerund ('winning').",
    "expUA": "Після трислівного дієслова 'look forward to' дієслово завжди вживається із закінченням '-ing' ('winning')."
  },
  {
    "level": "B1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Yazmak / Not Almak (write down)",
    "tr": "Müşteri önemli tavsiyeyi (onu) faturanın (makbuzun) arkasına yazdı.",
    "ua": "Кліє́нт записа́в важли́ву пора́ду (її) на че́ку.",
    "uaPron": "kliYENT zapıSAV vajLIvu poRAdu (yiYİ) na ÇEku",
    "correctIndex": 2,
    "options": [
      {
        "en": "The customer wrote down it on the receipt.",
        "pron": "dı KAStımır rout daun it on dı riSİİT",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('wrote it down')."
      },
      {
        "en": "The customer writed it down on the receipt.",
        "pron": "dı KAStımır RAYtıd it daun on dı riSİİT",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'write' düzensiz bir fiildir; Geçmiş Zaman (V2) hali 'writed' değil 'wrote'tur."
      },
      {
        "en": "The customer wrote it down on the receipt.",
        "pron": "dı KAStımır rout it daun on dı riSİİT",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "The customer wrote it off on the receipt.",
        "pron": "dı KAStımır rout it of on dı riSİİT",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir bilgiyi kağıda not etmek anlamı 'write down' ile kurulur."
      },
      {
        "en": "The customer write it down on the receipt yesterday.",
        "pron": "dı KAStımır rayt it daun on dı riSİİT YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmişte tamamlanan eylem için 'wrote it down' kullanılmalıdır."
      }
    ],
    "expTR": "'Write down' (not almak) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'wrote it down'.",
    "expEN": "'Write down' is separable, so the object pronoun 'it' must go between 'wrote' and 'down'.",
    "expUA": "'Write down' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "B1",
    "sentenceType": "SOCIAL",
    "category": "3. Bölünemeyenler - Aramak (look for)",
    "tr": "Yolcular tren garındaki uzun kuyrukta neden biletlerini arıyorlar?",
    "ua": "Чому́ пасажи́ри шука́ють свої́ квитки́ у до́вгій че́рзі на вокза́лі?",
    "uaPron": "çoMU pasaJIrı şuKAyut svoYİ kvıtKI u DOVhiy ÇERzi na vokZAli",
    "correctIndex": 4,
    "options": [
      {
        "en": "Why are the passengers looking their tickets for in the long line at the train station?",
        "pron": "vay aar dı PEsıncırz LUking deır Tİkıts for in dı long layn et dı treyn STEYşın",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "'look for' bölünemeyen bir fiildir; nesne ('their tickets') araya giremez."
      },
      {
        "en": "Why are the passengers looking at their tickets in the long line at the train station?",
        "pron": "vay aar dı PEsıncırz LUking et deır Tİkıts in dı long layn et dı treyn STEYşın",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look at' bakmak demektir; kayıp biletleri aramak 'look for'dur."
      },
      {
        "en": "Why is the passengers looking for their tickets in the long line at the train station?",
        "pron": "vay iz dı PEsıncırz LUking for deır Tİkıts in dı long layn et dı treyn STEYşın",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'the passengers' çoğul özne olduğu için soru 'Why are' ile başlamalıdır."
      },
      {
        "en": "Why the passengers are looking for their tickets in the long line at the train station?",
        "pron": "vay dı PEsıncırz aar LUking for deır Tİkıts in dı long layn et dı treyn STEYşın",
        "tag": "Soru Hali",
        "tagClass": "pv-trap",
        "whyNotTR": "Wh- sorularında özneden önce 'are' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "Why are the passengers looking for their tickets in the long line at the train station?",
        "pron": "vay aar dı PEsıncırz LUking for deır Tİkıts in dı long layn et dı treyn STEYşın",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Look for' (aramak) nesne alan ama bölünemeyen bir fiildir; nesne daima 'for' edatından sonra gelir.",
    "expEN": "'Look for' is an inseparable phrasal verb; the object always comes after 'for'.",
    "expUA": "'Look for' (шукати) не розділяється; додаток завжди стоїть після прийменника 'for'."
  },
  {
    "level": "B1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Bırakmak / Vazgeçmek (give up)",
    "tr": "Akrabam kötü alışkanlığından (ondan) vazgeçmeye karar verdi ve yeni bir spora başladı.",
    "ua": "Мій ро́дич ви́рішив відмо́витися від не́ї (пога́ної зви́чки) й поча́в займа́тися но́вим спо́ртом.",
    "uaPron": "miy ROdıç VIrişiv vidMOvıtısya vid NEyi (poHAno-yi ZVIçkı) y poÇAV zayMAtısya NOvım SPORtom",
    "correctIndex": 1,
    "options": [
      {
        "en": "My relative decided to give up it and started a new sport.",
        "pron": "may RElıtiv dıSAYdıd tu giv ap it end STAARtıd ı nyuu sport",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('give it up')."
      },
      {
        "en": "My relative decided to give it up and started exercising at the gym.",
        "pron": "may RElıtiv dıSAYdıd tu giv it ap end STAARtıd EKırsayzing et dı cim",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "My relative decided to take it up and stopped exercising at the gym.",
        "pron": "may RElıtiv dıSAYdıd tu teyk it ap end stapt EKırsayzing et dı cim",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'take up' başlamak demektir; bir alışkanlığı bırakmak 'give it up'tır."
      },
      {
        "en": "My relative decided to give it off and started exercising at the gym.",
        "pron": "may RElıtiv dıSAYdıd tu giv it of end STAARtıd EKırsayzing et dı cim",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Kötü bir alışkanlığı bırakmak anlamı 'give up' ile kurulur."
      },
      {
        "en": "My relative decided to giving it up and started exercising at the gym.",
        "pron": "may RElıtiv dıSAYdıd tu Gİving it ap end STAARtıd EKırsayzing et dı cim",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'decided to' yapısından sonra fiil '-ing' almaz, yalın kalır ('give')."
      }
    ],
    "expTR": "'Give up' (bırakmak / vazgeçmek) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'give it up'.",
    "expEN": "'Give up' is separable, so the object pronoun 'it' must go between 'give' and 'up'.",
    "expUA": "'Give up' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "B1",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Kalkış Yapmak (take off)",
    "tr": "Fırtına (yağmur) yüzünden uçuşumuz akşam saat kaçta kalktı?",
    "ua": "О ко́трій годи́ні наш рейс злеті́в уве́чері че́рез дощ?",
    "uaPron": "o KOTriy hoDIni naş reys zleTİV uVEçeri ÇErez doşç",
    "correctIndex": 3,
    "options": [
      {
        "en": "What time did our plane took off in the evening because of the rain?",
        "pron": "vat taym did aur pleyn tuk of in di İİVning biKOZ ov dı reyn",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Soru cümlesinde 'did' yardımcı fiili varken ana fiil 2. hâlde ('took') olmaz, yalın kalır ('take off')."
      },
      {
        "en": "What time did our plane take out in the evening because of the rain?",
        "pron": "vat taym did aur pleyn teyk aut in di İİVning biKOZ ov dı reyn",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "'take out' dışarı çıkarmak demektir; uçağın havalanması 'take off'tur."
      },
      {
        "en": "What time our plane took off in the evening because of the rain?",
        "pron": "vat taym aur pleyn tuk of in di İİVning biKOZ ov dı reyn",
        "tag": "Soru Hali",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "What time did our plane take off in the evening because of the rain?",
        "pron": "vat taym did aur pleyn teyk of in di İİVning biKOZ ov dı reyn",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "What time did our plane get off in the evening because of the rain?",
        "pron": "vat taym did aur pleyn get of in di İİVning biKOZ ov dı reyn",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'get off' araçtan inmek demektir; uçağın kalkışı 'take off'tur."
      }
    ],
    "expTR": "'Take off' (uçağın havalanması) nesne almayan bir deyimsel fiildir ve 'did' sonrasında yalın halde ('take off') kullanılır.",
    "expEN": "'Take off' is an intransitive phrasal verb; after 'did', use the base form 'take off'.",
    "expUA": "'Take off' (злітати про літак) не потребує прямого додатка; після 'did' вживається початкова форма 'take off'."
  },
  {
    "level": "B1",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - İyi Anlaşmak (get along with)",
    "tr": "Gönüllüler üniversitedeki yeni öğrencilerle her zaman iyi anlaşırlar.",
    "ua": "Волонте́ри завжди́ до́бре ла́днають із нови́ми студе́нтами в університе́ті.",
    "uaPron": "volonTErı zavjDI DOBre LADnayut iz noVImı stuDENtamı v universıTEti",
    "correctIndex": 0,
    "options": [
      {
        "en": "The volunteers always get along with the new students at the university.",
        "pron": "dı valınTİİRZ OOLveyz get ıLONG vid dı nyuu STUUdınts et dı yuunıVÖÖRsıti",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "The volunteers always get along to the new students at the university.",
        "pron": "dı valınTİİRZ OOLveyz get ıLONG tu dı nyuu STUUdınts et dı yuunıVÖÖRsıti",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Biriyle iyi anlaşmak anlamındaki üç kelimeli kalıp 'get along to' değil 'get along with'dir."
      },
      {
        "en": "The volunteers always get the new students along with at the university.",
        "pron": "dı valınTİİRZ OOLveyz get dı nyuu STUUdınts ıLONG vid et dı yuunıVÖÖRsıti",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne en sona gelmelidir."
      },
      {
        "en": "The volunteers always gets along with the new students at the university.",
        "pron": "dı valınTİİRZ OOLveyz gets ıLONG vid dı nyuu STUUdınts et dı yuunıVÖÖRsıti",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'The volunteers' çoğul özne olduğu için Geniş Zamanda fiil '-s' takısı almaz ('get')."
      },
      {
        "en": "The volunteers always get over with the new students at the university.",
        "pron": "dı valınTİİRZ OOLveyz get OUvır vid dı nyuu STUUdınts et dı yuunıVÖÖRsıti",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'get over' bir üzüntüyü veya hastalığı atlatmak demektir; iyi anlaşmak 'get along with'dir."
      }
    ],
    "expTR": "'Get along with' (iyi anlaşmak) üç kelimeli ve bölünemeyen bir fiildir; nesne ('the new students') daima sonda yer alır.",
    "expEN": "'Get along with' is an inseparable three-word phrasal verb; the object always comes at the end.",
    "expUA": "'Get along with' — нероздільне трислівне дієслово; додаток завжди стоїть у кінці."
  },
  {
    "level": "B1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Onarmak / Düzeltmek (fix up)",
    "tr": "Tamirci eski bisikleti kontrol etti ve onu hafta sonundan önce onarıp yeniledi.",
    "ua": "Меха́нік переві́рив стари́й велосипе́д і відремонтува́в його́ до вихідни́х.",
    "uaPron": "meHAnik pereVİrıv staRIy velosıPED i vidremontuVAV yoHO do vıhidNIH",
    "correctIndex": 2,
    "options": [
      {
        "en": "The mechanic checked the old bicycle and fixed up it before the weekend.",
        "pron": "dı mıKEnik çekt di ould BAYsikıl end fikst ap it biFOOR dı Vİİkend",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('fixed it up')."
      },
      {
        "en": "The mechanic checked the old bicycle and fix it up before the weekend.",
        "pron": "dı mıKEnik çekt di ould BAYsikıl end fiks it ap biFOOR dı Vİİkend",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Cümle geçmiş zamanda ('checked') olduğu için ikinci fiil de '-ed' almalıdır ('fixed')."
      },
      {
        "en": "The mechanic checked the old bicycle and fixed it up before the weekend.",
        "pron": "dı mıKEnik çekt di ould BAYsikıl end fikst it ap biFOOR dı Vİİkend",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "The mechanic checked the old bicycle and fixed it off before the weekend.",
        "pron": "dı mıKEnik çekt di ould BAYsikıl end fikst it of biFOOR dı Vİİkend",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir eşyayı, aracı veya odayı onarıp yenilemek anlamı 'fix up' ile kurulur."
      },
      {
        "en": "The mechanic checked the old bicycle and fixes it up before the weekend.",
        "pron": "dı mıKEnik çekt di ould BAYsikıl end FİKzız it ap biFOOR dı Vİİkend",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmişte tamamlanan eylem için 'fixed it up' kullanılmalıdır."
      }
    ],
    "expTR": "'Fix up' (onarmak / yenilemek) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'fixed it up'.",
    "expEN": "'Fix up' is separable, so the object pronoun 'it' must go between 'fixed' and 'up'.",
    "expUA": "'Fix up' (відремонтувати) — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "B1",
    "sentenceType": "TRAVEL",
    "category": "1. Nesne Almayanlar - Otelden Çıkış Yapmak (check out)",
    "tr": "Müdürüm toplantıdan önce otelden saat kaçta çıkış yaptı?",
    "ua": "О ко́трій годи́ні мій ме́неджер ви́писався з готе́лю пе́ред зу́стріччю?",
    "uaPron": "o KOTriy hoDIni miy MEnejer VIpısavsya z hoTElyu PEred ZUStriççyu",
    "correctIndex": 1,
    "options": [
      {
        "en": "What time did my manager checked out of the hotel before the meeting?",
        "pron": "vat taym did may MEnıcır çekt aut ov dı houTEL biFOOR dı Mİİting",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Soru cümlesinde 'did' yardımcı fiili varken ana fiil '-ed' almaz, yalın kalır ('check out')."
      },
      {
        "en": "What time did my manager check out of the hotel before the meeting?",
        "pron": "vat taym did may MEnıcır çek aut ov dı houTEL biFOOR dı Mİİting",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "What time did my manager check in of the hotel before the meeting?",
        "pron": "vat taym did may MEnıcır çek in ov dı houTEL biFOOR dı Mİİting",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'check in' otele giriş yapmak demektir; otelden ayrılmak 'check out'tur."
      },
      {
        "en": "What time my manager checked out of the hotel before the meeting?",
        "pron": "vat taym may MEnıcır çekt aut ov dı houTEL biFOOR dı Mİİting",
        "tag": "Soru Hali",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "What time did my manager check out it of the hotel before the meeting?",
        "pron": "vat taym did may MEnıcır çek aut it ov dı houTEL biFOOR dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'check out' nesne almayan bir deyimsel fiildir; araya 'it' zamiri eklenmez."
      }
    ],
    "expTR": "'Check out' (otelden çıkış yapmak) nesne almayan bir deyimsel fiildir ve 'did' sonrasında yalın halde ('check out') kullanılır.",
    "expEN": "'Check out' is an intransitive phrasal verb; after 'did', use the base form 'check out'.",
    "expUA": "'Check out' (виписатися з готелю) не потребує прямого додатка; після 'did' вживається початкова форма 'check out'."
  },
  {
    "level": "B1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Yerine Koymak / Kaldırmak (put away)",
    "tr": "Patronum sözleşmeyi ve raporu okudu, sonra onları ofiste yerine koydu.",
    "ua": "Мій бос прочита́в контра́кт і звіт, а по́тім прибра́в їх на мі́сце в о́фісі.",
    "uaPron": "miy bos proçıTAV konTRAKT i zvit, a POtim prıbRAV yih na MİStse v Ofisi",
    "correctIndex": 3,
    "options": [
      {
        "en": "My boss read the contract and report, then put away them in the office.",
        "pron": "may bos red dı KONtrekt end riPORT, den put ıVEY dem in di Ofıs",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('them') edattan sonra sona atılamaz; ortaya gelmelidir ('put them away')."
      },
      {
        "en": "My boss read the contract and report, then put they away in the office.",
        "pron": "may bos red dı KONtrekt end riPORT, den put dey ıVEY in di Ofıs",
        "tag": "Zamir Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Fiilden sonra özne zamiri ('they') değil, nesne zamiri ('them') kullanılmalıdır."
      },
      {
        "en": "My boss read the contract and report, then put them off in the office.",
        "pron": "may bos red dı KONtrekt end riPORT, den put dem of in di Ofıs",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "'put off' ertelemek demektir; belgeleri toplayıp yerine kaldırmak 'put away'dir."
      },
      {
        "en": "My boss read the contract and report, then put them away in the office.",
        "pron": "may bos red dı KONtrekt end riPORT, den put dem ıVEY in di Ofıs",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "My boss read the contract and report, then puts them away in the office.",
        "pron": "may bos red dı KONtrekt end riPORT, den puts dem ıVEY in di Ofıs",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Cümle geçmiş zamanda olduğu için 'put' fiili '-s' takısı almaz (geçmiş hali de 'put'tur)."
      }
    ],
    "expTR": "'Put away' (yerine kaldırmak) bölünebilen bir fiildir; çoğul zamir ('them') mutlaka ortaya girer: 'put them away'.",
    "expEN": "'Put away' is separable, so the object pronoun 'them' must go between 'put' and 'away'.",
    "expUA": "'Put away' — роздільне дієслово, тому займенник 'them' ставиться посередині."
  },
  {
    "level": "B1",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - Dört Gözle Beklemek (look forward to + V-ing)",
    "tr": "Antrenör deneyimini takım arkadaşlarımızla paylaşmayı dört gözle bekliyor.",
    "ua": "Тре́нер з нетерпі́нням чека́є на те, щоб поділи́тися свої́м до́свідом із на́шими това́ришами по кома́нді.",
    "uaPron": "TREner z neterPİNnyam çeKAye na te, şçob podiLItısya svoYİM DOSvidom iz NAşımı toVArışamı po koMANdi",
    "correctIndex": 0,
    "options": [
      {
        "en": "The coach is looking forward to sharing his experience with our teammates.",
        "pron": "dı kouç iz LUking FOORvırd tu ŞEring hiz ikSPİİriıns vid aur TİİMmeyts",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "The coach is looking forward to share his experience with our teammates.",
        "pron": "dı kouç iz LUking FOORvırd tu şer hiz ikSPİİriıns vid aur TİİMmeyts",
        "tag": "Hatalı Kalıp (-ing Kuralı)",
        "tagClass": "pv-trap",
        "whyNotTR": "'look forward to' kalıbındaki 'to' edat olduğu için arkasından gelen fiil '-ing' alır ('sharing')."
      },
      {
        "en": "The coach is looking forward for sharing his experience with our teammates.",
        "pron": "dı kouç iz LUking FOORvırd for ŞEring hiz ikSPİİriıns vid aur TİİMmeyts",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bu üç kelimeli kalıpta 'for' değil 'to' edatı kullanılır: 'look forward to'."
      },
      {
        "en": "The coach is looking sharing his experience forward to with our teammates.",
        "pron": "dı kouç iz LUking ŞEring hiz ikSPİİriıns FOORvırd tu vid aur TİİMmeyts",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne en sona gelmelidir."
      },
      {
        "en": "The coach are looking forward to sharing his experience with our teammates.",
        "pron": "dı kouç aar LUking FOORvırd tu ŞEring hiz ikSPİİriıns vid aur TİİMmeyts",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'The coach' tekil özne olduğu için yardımcı fiil 'are' değil 'is' olmalıdır."
      }
    ],
    "expTR": "'Look forward to' üç kelimeli ve bölünemeyen bir fiildir; arkasından fiil gelirse daima '-ing' alır ('sharing').",
    "expEN": "'Look forward to' is an inseparable three-word phrasal verb followed by a gerund ('sharing').",
    "expUA": "Після трислівного дієслова 'look forward to' дієслово завжди вживається із закінченням '-ing' ('sharing')."
  },
  {
    "level": "B1",
    "sentenceType": "SOCIAL",
    "category": "3. Bölünemeyenler - Bakmak / İlgilenmek (look after)",
    "tr": "Yerel sakinler mahallemizdeki parka göz kulak olurlar (bakarlar).",
    "ua": "Місце́ві жи́телі догляда́ють за па́рком у на́шому райо́ні.",
    "uaPron": "misTSEvi JIteli dohlyaDAyut za PARkom u NAşomu raYOni",
    "correctIndex": 4,
    "options": [
      {
        "en": "Local residents look the park after in our neighborhood.",
        "pron": "LOUkıl REzıdınts luk dı paark AFtır in aur NEYbırhud",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "'look after' bölünemeyen bir deyimsel fiildir; nesne ('the park') araya giremez."
      },
      {
        "en": "Local residents looks after the park in our neighborhood.",
        "pron": "LOUkıl REzıdınts luks AFtır dı paark in aur NEYbırhud",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'Local residents' çoğul özne olduğu için Geniş Zamanda fiil '-s' takısı almaz ('look')."
      },
      {
        "en": "Local residents look for the park in our neighborhood.",
        "pron": "LOUkıl REzıdınts luk for dı paark in aur NEYbırhud",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look for' aramak demektir; bir yerin bakımını üstlenmek 'look after'dır."
      },
      {
        "en": "Local residents look at the park in our neighborhood.",
        "pron": "LOUkıl REzıdınts luk et dı paark in aur NEYbırhud",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'look at' bakmak demektir; ilgilenmek 'look after' ile ifade edilir."
      },
      {
        "en": "Local residents look after the park in our neighborhood.",
        "pron": "LOUkıl REzıdınts luk AFtır dı paark in aur NEYbırhud",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Look after' (bakmak, ilgilenmek) bölünemeyen bir fiildir; nesne ('the park') daima 'after' edatından sonra gelir.",
    "expEN": "'Look after' is inseparable; the object 'the park' must come directly after 'after'.",
    "expUA": "'Look after' (доглядати) не розділяється; додаток завжди стоїть після 'after'."
  },
  {
    "level": "B1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Yerden / Teslim Almak (pick up)",
    "tr": "Kasiyer fişi müşteriye verdi ve o da onu aldı.",
    "ua": "Каси́р дав чек кліє́нту, і той взяв його́.",
    "uaPron": "kaSIR dav çek kliYENtu, i toy vzyav yoHO",
    "correctIndex": 2,
    "options": [
      {
        "en": "The cashier gave the receipt to the customer, and he picked up it.",
        "pron": "dı keŞİİR geyv dı riSİİT tu dı KAStımır, end hii pikt ap it",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('picked it up')."
      },
      {
        "en": "The cashier gave the receipt to the customer, and he pick it up.",
        "pron": "dı keŞİİR geyv dı riSİİT tu dı KAStımır, end hii pik it ap",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Cümle geçmiş zamanda ('gave') olduğu için ikinci fiil de '-ed' almalıdır ('picked')."
      },
      {
        "en": "The cashier gave the receipt to the customer, and he picked it up.",
        "pron": "dı keŞİİR geyv dı riSİİT tu dı KAStımır, end hii pikt it ap",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "The cashier gave the receipt to the customer, and he picked it off.",
        "pron": "dı keŞİİR geyv dı riSİİT tu dı KAStımır, end hii pikt it of",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Uzatılan veya masaya konulan bir şeyi almak için 'pick up' kullanılır, 'pick off' değil."
      },
      {
        "en": "The cashier gave the receipt to the customer, and he picks it up.",
        "pron": "dı keŞİİR geyv dı riSİİT tu dı KAStımır, end hii piks it ap",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmişteki olayı anlatırken 'picked it up' kullanılmalıdır."
      }
    ],
    "expTR": "'Pick up' (almak) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'picked it up'.",
    "expEN": "'Pick up' is separable, so the object pronoun 'it' must go between 'picked' and 'up'.",
    "expUA": "'Pick up' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "B1",
    "sentenceType": "TRAVEL",
    "category": "3. Bölünemeyenler - Toplu Taşımaya Binmek (get on)",
    "tr": "Yolcular şehir merkezinde otobüse nereden bindiler?",
    "ua": "Де пасажи́ри сі́ли в авто́бус у це́нтрі мі́ста?",
    "uaPron": "de pasaJIrı Sİlı v avTObus u TSENtri MİSta",
    "correctIndex": 1,
    "options": [
      {
        "en": "Where did the passengers get in the bus downtown?",
        "pron": "veer did dı PEsıncırz get in dı bas daunTAUN",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Otobüs, tren ve metro gibi toplu taşıma araçlarına binmek için 'get in' değil 'get on' kullanılır."
      },
      {
        "en": "Where did the passengers get on the bus downtown?",
        "pron": "veer did dı PEsıncırz get on dı bas daunTAUN",
        "tag": "Travel & Airport",
        "tagClass": "pv-travel",
        "whyNotTR": ""
      },
      {
        "en": "Where did the passengers get the bus on downtown?",
        "pron": "veer did dı PEsıncırz get dı bas on daunTAUN",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "'get on' bölünemeyen bir deyimsel fiildir; nesne ('the bus') araya giremez."
      },
      {
        "en": "Where did the passengers got on the bus downtown?",
        "pron": "veer did dı PEsıncırz got on dı bas daunTAUN",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Soru cümlesinde 'did' yardımcı fiili varken ana fiil yalın kalır ('get on')."
      },
      {
        "en": "Where the passengers got on the bus downtown?",
        "pron": "veer dı PEsıncırz got on dı bas daunTAUN",
        "tag": "Soru Hali",
        "tagClass": "pv-trap",
        "whyNotTR": "Geçmiş Zaman Wh- sorularında özneden önce 'did' yardımcı fiili bulunmalıdır."
      }
    ],
    "expTR": "'Get on' (toplu taşımaya binmek) bölünemeyen bir fiildir; nesne ('the bus') edattan sonra gelir.",
    "expEN": "'Get on' is inseparable, so 'the bus' must come directly after 'on'.",
    "expUA": "'Get on' (сідати в автобус) не розділяється; додаток стоїть після 'on'."
  },
  {
    "level": "B1",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - Tükenmek / Bitmek (run out of)",
    "tr": "Ortağım maaşını harcadı ve hafta sonundan önce parası tükendi.",
    "ua": "Мій партне́р ви́тратив свою́ зарпла́ту, і в ньо́го закі́нчилися гро́ші до вихідни́х.",
    "uaPron": "miy partNER VItratıv svoYU zarPLAtu, i v NYOho zaKİNçılısya HROşi do vıhidNIH",
    "correctIndex": 3,
    "options": [
      {
        "en": "My partner spent his salary and ran out from money before the weekend.",
        "pron": "may PAARTnır spent hiz SElıri end ren aut from MAni biFOOR dı Vİİkend",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Bir kaynağın tükenmesi anlamındaki üç kelimeli kalıp 'run out from' değil 'run out of'dur."
      },
      {
        "en": "My partner spent his salary and runned out of money before the weekend.",
        "pron": "may PAARTnır spent hiz SElıri end rand aut ov MAni biFOOR dı Vİİkend",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'run' düzensiz bir fiildir; Geçmiş Zaman (V2) hali 'runned' değil 'ran'dir."
      },
      {
        "en": "My partner spent his salary and ran money out of before the weekend.",
        "pron": "may PAARTnır spent hiz SElıri end ren MAni aut ov biFOOR dı Vİİkend",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne ('money') en sona gelmelidir."
      },
      {
        "en": "My partner spent his salary and ran out of money before the weekend.",
        "pron": "may PAARTnır spent hiz SElıri end ren aut ov MAni biFOOR dı Vİİkend",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      },
      {
        "en": "My partner spent his salary and run out of money before the weekend.",
        "pron": "may PAARTnır spent hiz SElıri end ran aut ov MAni biFOOR dı Vİİkend",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Cümle geçmiş zamanda ('spent') olduğu için 'ran out of' kullanılmalıdır."
      }
    ],
    "expTR": "'Run out of' (tükenmek / bitirmek) üç kelimeli ve bölünemeyen bir fiildir; nesne ('money') daima sonda yer alır.",
    "expEN": "'Run out of' is an inseparable three-word phrasal verb; the object always comes at the end.",
    "expUA": "'Run out of' — нероздільне трислівне дієслово; додаток завжди стоїть у кінці."
  },
  {
    "level": "B1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Kapatmak (turn off)",
    "tr": "İş arkadaşım dizüstü bilgisayarı (onu) kapattığında ekrandaki gürültü durdu.",
    "ua": "Шум на екра́ні припини́вся, коли́ мій коле́га ви́мкнув його́ (ноутбу́к).",
    "uaPron": "şum na ekRAni prıpıNIVsya, koLI miy koLEha VIMknuv yoHO (noutBUK)",
    "correctIndex": 0,
    "options": [
      {
        "en": "The noise on the screen stopped when my coworker turned it off.",
        "pron": "dı noyz on dı skriin stapt ven may KOUvöörkır töörnd it of",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "The noise on the screen stopped when my coworker turned off it.",
        "pron": "dı noyz on dı skriin stapt ven may KOUvöörkır töörnd of it",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('turned it off')."
      },
      {
        "en": "The noise on the screen stopped when my coworker turned it on.",
        "pron": "dı noyz on dı skriin stapt ven may KOUvöörkır töörnd it on",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'turn it on' açmak demektir; cihazı kapatmak 'turned it off'tur."
      },
      {
        "en": "The noise on the screen stopped when my coworker turn it off.",
        "pron": "dı noyz on dı skriin stapt ven may KOUvöörkır töörn it of",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Cümle geçmiş zamanda ('stopped') olduğu için ikinci fiil de '-ed' almalıdır ('turned')."
      },
      {
        "en": "The noise on the screen stopped when my coworker closed it off.",
        "pron": "dı noyz on dı skriin stapt ven may KOUvöörkır klouzd it of",
        "tag": "Yanlış Edat / Fiil",
        "tagClass": "pv-trap",
        "whyNotTR": "Elektronik cihazları kapatmak için 'close' değil 'turn off' kullanılır."
      }
    ],
    "expTR": "'Turn off' (kapatmak) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'turned it off'.",
    "expEN": "'Turn off' is separable, so the object pronoun 'it' must go between 'turned' and 'off'.",
    "expUA": "'Turn off' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  },
  {
    "level": "B1",
    "sentenceType": "SOCIAL",
    "category": "4. Üç Kelimeli Olanlar - İyi Anlaşmak (get along with)",
    "tr": "Tamirci şirketteki müşterilerle neden bu kadar iyi anlaşır?",
    "ua": "Чому́ меха́нік так до́бре ла́днає з кліє́нтами в компа́нії?",
    "uaPron": "çoMU meHAnik tak DOBre LADnaye z kliYENtamı v komPAniyi",
    "correctIndex": 4,
    "options": [
      {
        "en": "Why does the mechanic get along to the customers at the company?",
        "pron": "vay daz dı mıKEnik get ıLONG tu dı KAStımırz et dı KAMpıni",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Biriyle iyi anlaşmak anlamındaki üç kelimeli kalıp 'get along to' değil 'get along with'dir."
      },
      {
        "en": "Why do the mechanic get along with the customers at the company?",
        "pron": "vay duu dı mıKEnik get ıLONG vid dı KAStımırz et dı KAMpıni",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'the mechanic' tekil özne olduğu için soru 'Does' ile sorulmalıdır."
      },
      {
        "en": "Why does the mechanic get the customers along with at the company?",
        "pron": "vay daz dı mıKEnik get dı KAStımırz ıLONG vid et dı KAMpıni",
        "tag": "Bölünemez Kuralı",
        "tagClass": "pv-trap",
        "whyNotTR": "Üç kelimeli deyimsel fiiller asla bölünmez; nesne en sona gelmelidir."
      },
      {
        "en": "Why does the mechanic gets along with the customers at the company?",
        "pron": "vay daz dı mıKEnik gets ıLONG vid dı KAStımırz et dı KAMpıni",
        "tag": "Zaman Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'does' yardımcı fiili varken ana fiil '-s' takısı almaz ('get')."
      },
      {
        "en": "Why does the mechanic get along with the customers at the company?",
        "pron": "vay daz dı mıKEnik get ıLONG vid dı KAStımırz et dı KAMpıni",
        "tag": "Daily Life & Social",
        "tagClass": "pv-social",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Get along with' (iyi anlaşmak) üç kelimeli ve bölünemeyen bir fiildir; nesne ('the customers') daima sonda yer alır.",
    "expEN": "'Get along with' is an inseparable three-word phrasal verb; the object always comes at the end.",
    "expUA": "'Get along with' — нероздільне трислівне дієслово; додаток завжди стоїть у кінці."
  },
  {
    "level": "B1",
    "sentenceType": "SEPARABLE",
    "category": "2. Bölünebilenler - Bırakmak / Vazgeçmek (give up)",
    "tr": "Gençler alışkanlığı (hatayı) fark ettiler ve ondan vazgeçmeye karar verdiler.",
    "ua": "Мо́лодь усвідо́мила поми́лку і ви́рішила відмо́витися від не́ї.",
    "uaPron": "MOlod usviDOmıla poMIlku i VIrişıla vidMOvıtısya vid NEyi",
    "correctIndex": 2,
    "options": [
      {
        "en": "Young people realized the mistake and decided to give up it.",
        "pron": "yang Pİİpıl Rİİılayzd dı mıSTEYK end dıSAYdıd tu giv ap it",
        "tag": "Zamir Kuralı Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "Bölünebilen fiillerde zamir ('it') edattan sonra sona atılamaz; ortaya gelmelidir ('give it up')."
      },
      {
        "en": "Young people realized the mistake and decided to take it up.",
        "pron": "yang Pİİpıl Rİİılayzd dı mıSTEYK end dıSAYdıd tu teyk it ap",
        "tag": "Anlam Hatası",
        "tagClass": "pv-trap",
        "whyNotTR": "'take up' yeni bir işe/spora başlamak demektir; vazgeçmek/bırakmak 'give it up'tır."
      },
      {
        "en": "Young people realized the mistake and decided to give it up.",
        "pron": "yang Pİİpıl Rİİılayzd dı mıSTEYK end dıSAYdıd tu giv it ap",
        "tag": "Separable (Zamir Ortada)",
        "tagClass": "pv-separable",
        "whyNotTR": ""
      },
      {
        "en": "Young people realized the mistake and decided to give it off.",
        "pron": "yang Pİİpıl Rİİılayzd dı mıSTEYK end dıSAYdıd tu giv it of",
        "tag": "Yanlış Edat",
        "tagClass": "pv-trap",
        "whyNotTR": "Yanlış bir alışkanlıktan veya düşünceden vazgeçmek anlamı 'give up' ile kurulur."
      },
      {
        "en": "Young people realized the mistake and decided to giving it up.",
        "pron": "yang Pİİpıl Rİİılayzd dı mıSTEYK end dıSAYdıd tu Gİving it ap",
        "tag": "Hatalı Kalıp",
        "tagClass": "pv-trap",
        "whyNotTR": "'decided to' yapısından sonra fiil '-ing' almaz, yalın kalır ('give')."
      }
    ],
    "expTR": "'Give up' (bırakmak / vazgeçmek) bölünebilen bir fiildir; zamir ('it') mutlaka ortaya girer: 'give it up'.",
    "expEN": "'Give up' is separable, so the object pronoun 'it' must go between 'give' and 'up'.",
    "expUA": "'Give up' — роздільне дієслово, тому займенник 'it' ставиться посередині."
  }
];
