const SOT_QUESTION_BANK = [
  {
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "category": "Zaman Kayması - Olumlu Cümle (am/is -> was)",
    "tr": "Havanın dışarıda çok soğuk olduğunu fark ettim.",
    "ua": "Я помі́тив, що на ву́лиці ду́же хо́лодно.",
    "uaPron": "ya poMİtıv, şço na VUlitsi DUje HOlodno",
    "correctIndex": 1,
    "options": [
      {
        "en": "I noticed that the weather is very cold outside.",
        "pron": "ay NOUtıst det dı VEdır iz VEri kould autSAYD",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana fiil ('noticed') geçmiş zaman olduğu için yan cümlede Geniş Zaman ('is') yerine Geçmiş Zaman ('was') kullanılmalıdır."
      },
      {
        "en": "I noticed that the weather was very cold outside.",
        "pron": "ay NOUtıst det dı VEdır vaz VEri kould autSAYD",
        "tag": "Tense Backshift",
        "tagClass": "kt-backshift",
        "whyNotTR": ""
      },
      {
        "en": "I noticed that the weather were very cold outside.",
        "pron": "ay NOUtıst det dı VEdır vör VEri kould autSAYD",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sayılamayan tekil isim ('the weather') ile 'were' değil 'was' yardımcı fiili kullanılır."
      },
      {
        "en": "I noticed that was the weather very cold outside.",
        "pron": "ay NOUtıst det vaz dı VEdır VEri kould autSAYD",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Düz yan cümlede devrik soru sırası kullanılmaz; özne ('the weather') fiilden ('was') önce gelmelidir."
      },
      {
        "en": "I noticed that the weather will be very cold outside.",
        "pron": "ay NOUtıst det dı VEdır vil bii VEri kould autSAYD",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişte fark edilen mevcut bir durum aktarılırken gelecek zaman ('will be') kullanılmaz."
      }
    ],
    "expTR": "Ana fiil 'noticed' geçmiş zamanda olduğunda yan cümledeki 'is' fiili bir derece geçmişe kayarak 'was' olur.",
    "expEN": "When the main verb 'noticed' is in the past tense, 'is' in the subordinate clause shifts back to 'was'.",
    "expUA": "Коли головне дієслово 'noticed' стоїть у минулому часі, 'is' у підрядному реченні змінюється на 'was'."
  },
  {
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "category": "Zaman Kayması - Olumsuz Cümle (doesn't -> didn't)",
    "tr": "Arkadaşım kahvesinde şeker istemediğini söyledi.",
    "ua": "Мій друг сказа́в, що він не хо́че цу́кру в ка́ві.",
    "uaPron": "miy druh skaZAV, şço vin ne HOçe TSUkru v KAvi",
    "correctIndex": 3,
    "options": [
      {
        "en": "My friend said that he doesn't want sugar in his coffee.",
        "pron": "may frend sed det hii DAzınt vont ŞUgır in hiz KAfi",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana fiil ('said') geçmiş zaman olduğu için olumsuz Geniş Zaman ('doesn't want') yerine 'didn't want' kullanılmalıdır."
      },
      {
        "en": "My friend said that he didn't wanted sugar in his coffee.",
        "pron": "may frend sed det hii Dİdınt VONtıd ŞUgır in hiz KAfi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'didn't' yardımcı fiilinden sonra gelen ana fiil ('want') '-ed' almaz, yalın halde kalmalıdır."
      },
      {
        "en": "My friend said that didn't he want sugar in his coffee.",
        "pron": "may frend sed det Dİdınt hii vont ŞUgır in hiz KAfi",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz düz yan cümlede 'didn't' yardımcı fiili öznenin ('he') önüne geçmez."
      },
      {
        "en": "My friend said that he didn't want sugar in his coffee.",
        "pron": "may frend sed det hii Dİdınt vont ŞUgır in hiz KAfi",
        "tag": "Tense Backshift",
        "tagClass": "kt-backshift",
        "whyNotTR": ""
      },
      {
        "en": "My friend said that he won't want sugar in his coffee.",
        "pron": "may frend sed det hii vount vont ŞUgır in hiz KAfi",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişte bildirilen bir tercihi aktarırken 'won't' yerine geçmiş zaman ('didn't want') gerekir."
      }
    ],
    "expTR": "Geçmiş zamanlı 'said' fiilinden sonra olumsuz Geniş Zaman ('doesn't want') bir derece geçmişe kayarak 'didn't want' olur.",
    "expEN": "After the past verb 'said', negative Present Simple ('doesn't want') shifts back to 'didn't want'.",
    "expUA": "Після дієслова 'said' у минулому часі заперечний Present Simple ('doesn't want') переходить у 'didn't want'."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "category": "Zaman ve Yer Zarfları - Olumlu Cümle (today -> that day)",
    "tr": "Mia o gün şehir kütüphanesinin kapalı olduğunu biliyordu.",
    "ua": "Мі́я зна́ла, що міська́ бібліоте́ка була́ зачи́нена того́ дня.",
    "uaPron": "Mİya ZNAla, şço misKA biblioTEka buLA zaÇInena toHO dnya",
    "correctIndex": 0,
    "options": [
      {
        "en": "Mia knew that the city library was closed that day.",
        "pron": "Mİİı nyuu det dı Sİti LAYbreri vaz klouzd det dey",
        "tag": "Time & Place Shift",
        "tagClass": "kt-shift",
        "whyNotTR": ""
      },
      {
        "en": "Mia knew that the city library is closed today.",
        "pron": "Mİİı nyuu det dı Sİti LAYbreri iz klouzd tıDEY",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana fiil ('knew') geçmiş zaman olduğu için hem 'was' hem de 'that day' dönüşümü uygulanmalıdır."
      },
      {
        "en": "Mia knew that the city library was closed today.",
        "pron": "Mİİı nyuu det dı Sİti LAYbreri vaz klouzd tıDEY",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş zaman aktarımında 'today' zaman zarfı geçmiş referansa uyarlanarak 'that day' olarak değişir."
      },
      {
        "en": "Mia knew that was the city library closed that day.",
        "pron": "Mİİı nyuu det vaz dı Sİti LAYbreri klouzd det dey",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Düz yan cümlede 'was' yardımcı fiili özneden ('the city library') önce yer almaz."
      },
      {
        "en": "Mia knew that the city library were closed that day.",
        "pron": "Mİİı nyuu det dı Sİti LAYbreri vör klouzd det dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekil isim ('the city library') ile 'were' değil 'was' kullanılır."
      }
    ],
    "expTR": "Geçmiş zamanlı 'knew' fiilinden sonra 'is -> was' kaymasıyla birlikte 'today' zarfı 'that day' şekline dönüşür.",
    "expEN": "After the past verb 'knew', 'is' shifts to 'was' and the time expression 'today' becomes 'that day'.",
    "expUA": "Після дієслова 'knew' у минулому часі 'is' змінюється на 'was', а обставина часу 'today' — на 'that day'."
  },
  {
    "level": "A1",
    "sentenceType": "NO_BACKSHIFT",
    "category": "Kayma Olmayan İstisnalar - Yes/No Sorusu (Present Ana Fiil: Does... know)",
    "tr": "Leo kafedeki taze ekmeğin her sabah sıcak olduğunu biliyor mu?",
    "ua": "Ле́о зна́є, що сві́жий хліб у кафе́ щора́нку гаря́чий?",
    "uaPron": "LEo ZNAye, şço SVİjıy hlib u kaFE şçoRANku haRYAçıy",
    "correctIndex": 4,
    "options": [
      {
        "en": "Does Leo know that the fresh bread at the cafe was hot every morning?",
        "pron": "daz Lİİou nou det dı freş bred et dı kaFEY vaz hat EVri MOORning",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana soru Geniş Zamanda ('Does Leo know') sorulduğu ve her sabah süren bir durum anlatıldığı için 'was' değil 'is' kullanılır."
      },
      {
        "en": "Does Leo know that the fresh bread at the cafe are hot every morning?",
        "pron": "daz Lİİou nou det dı freş bred et dı kaFEY aar hat EVri MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sayılamayan tekil isim ('the fresh bread') ile 'are' değil 'is' fiili kullanılır."
      },
      {
        "en": "Does Leo knows that the fresh bread at the cafe is hot every morning?",
        "pron": "daz Lİİou nouz det dı freş bred et dı kaFEY iz hat EVri MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'Does' yardımcı fiili varken ana fiil yalın kalır, '-s' takısı almaz ('know')."
      },
      {
        "en": "Leo knows that the fresh bread at the cafe is hot every morning?",
        "pron": "Lİİou nouz det dı freş bred et dı kaFEY iz hat EVri MOORning",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Kurallı Yes/No soru cümlesinde özneden önce 'Does' yardımcı fiili ('Does Leo know...') yer almalıdır."
      },
      {
        "en": "Does Leo know that the fresh bread at the cafe is hot every morning?",
        "pron": "daz Lİİou nou det dı freş bred et dı kaFEY iz hat EVri MOORning",
        "tag": "No Backshift",
        "tagClass": "kt-nobackshift",
        "whyNotTR": ""
      }
    ],
    "expTR": "Ana fiil Geniş Zamanda ('Does Leo know') olduğunda yan cümlede zaman kayması yapılmaz; 'is' olduğu gibi korunur.",
    "expEN": "When the main verb is in the Present Simple ('Does Leo know'), no backshift occurs and 'is' remains unchanged.",
    "expUA": "Коли головне дієслово вжито в теперішньому часі ('Does Leo know'), зсув часів не відбувається і 'is' зберігається."
  },
  {
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "category": "Zaman Kayması - Wh- Sorusu (will -> would)",
    "tr": "Neden otobüsün erken geleceğini umuyordun?",
    "ua": "Чому́ ти сподіва́вся, що авто́бус приї́де ра́но?",
    "uaPron": "çoMU tı spodiVAVsya, şço avTObus prıYİde RAno",
    "correctIndex": 2,
    "options": [
      {
        "en": "Why did you hope that the bus will arrive early?",
        "pron": "vay did yuu houp det dı bas vil ıRAYV ÖRli",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana soru ('Why did you hope') geçmiş zamanda olduğu için 'will' yerine 'would' kullanılmalıdır."
      },
      {
        "en": "Why did you hope that the bus would arrived early?",
        "pron": "vay did yuu houp det dı bas vud ıRAYVD ÖRli",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would' modal fiilinden sonra gelen esas fiil ('arrive') '-ed' almaz, yalın halde kalmalıdır."
      },
      {
        "en": "Why did you hope that the bus would arrive early?",
        "pron": "vay did yuu houp det dı bas vud ıRAYV ÖRli",
        "tag": "Tense Backshift",
        "tagClass": "kt-backshift",
        "whyNotTR": ""
      },
      {
        "en": "Why you hoped that the bus would arrive early?",
        "pron": "vay yuu houpt det dı bas vud ıRAYV ÖRli",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Doğrudan Wh- soru cümlesinde özneden önce 'did' yardımcı fiili ('Why did you hope') bulunmalıdır."
      },
      {
        "en": "Why did you hope that would the bus arrive early?",
        "pron": "vay did yuu houp det vud dı bas ıRAYV ÖRli",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru devrikliği yalnızca ana cümlede ('did you hope') yapılır; yan cümle düz sırada ('the bus would arrive') kurulur."
      }
    ],
    "expTR": "Geçmiş zamanlı 'Why did you hope' sorusundan sonra gelecek beklentisi bildiren 'will' kipi 'would' ('would arrive') olarak kayar.",
    "expEN": "After the past question 'Why did you hope', 'will' shifts back to 'would' ('would arrive').",
    "expUA": "Після питання в минулому часі 'Why did you hope' дієслово 'will' змінюється на 'would' ('would arrive')."
  },
/* ==========================================================================
     A1 — PAKET 2 (SORULAR: 6 - 10 / 450) — 28-sequence-of-tenses-backshift-questions.js
     ========================================================================== */
  ,{
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "category": "Zaman Kayması - Olumsuz Soru (is -> was)",
    "tr": "Kütüphanenin Pazar günleri kapalı olduğunu bilmiyor muydun?",
    "ua": "Хіба́ ти не знав, що бібліоте́ка зачи́нена по неді́лях?",
    "uaPron": "hiBA tı ne znav, şço biblioTEka zaÇInena po neDİlyah",
    "correctIndex": 4,
    "options": [
      {
        "en": "Didn't you know that the library is closed on Sundays?",
        "pron": "Dİdınt yuu nou det dı LAYbreri iz klouzd on SANdeyz",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana soru ('Didn't you know') geçmiş zamanda olduğu için yan cümlede 'is' yerine 'was' kullanılmalıdır."
      },
      {
        "en": "Didn't you knew that the library was closed on Sundays?",
        "pron": "Dİdınt yuu nyuu det dı LAYbreri vaz klouzd on SANdeyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Didn't' yardımcı fiili varken ana fiil 2. hâlde ('knew') değil yalın hâlde ('know') kalmalıdır."
      },
      {
        "en": "Didn't you know that was the library closed on Sundays?",
        "pron": "Dİdınt yuu nou det vaz dı LAYbreri klouzd on SANdeyz",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru devrikliği yalnızca ana cümlede ('Didn't you know') yapılır; yan cümle düz sırada ('the library was closed') kurulur."
      },
      {
        "en": "Didn't you know that the library were closed on Sundays?",
        "pron": "Dİdınt yuu nou det dı LAYbreri vör klouzd on SANdeyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekil isim ('the library') ile 'were' değil 'was' yardımcı fiili kullanılır."
      },
      {
        "en": "Didn't you know that the library was closed on Sundays?",
        "pron": "Dİdınt yuu nou det dı LAYbreri vaz klouzd on SANdeyz",
        "tag": "Tense Backshift",
        "tagClass": "kt-backshift",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmiş zamanlı olumsuz soru ('Didn't you know') sonrasında yan cümledeki 'is' fiili bir derece geçmişe kayarak 'was' olur.",
    "expEN": "After the past negative question 'Didn't you know', 'is' in the subordinate clause shifts back to 'was'.",
    "expUA": "Після заперечного питання в минулому часі 'Didn't you know' дієслово 'is' у підрядному реченні змінюється на 'was'."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "category": "Zaman ve Yer Zarfları - Olumlu Cümle (here -> there)",
    "tr": "Sarah sırt çantasının orada bankın üzerinde olduğunu fark etti.",
    "ua": "Са́ра помі́тила, що її́ рюкза́к лежа́в там на ла́вці.",
    "uaPron": "SAra poMİtıla, şço yiYİ ryukZAK leJAV tam na LAVtsi",
    "correctIndex": 1,
    "options": [
      {
        "en": "Sarah noticed that her backpack is on the bench here.",
        "pron": "SEra NOUtıst det hör BEKpek iz on dı benç hiır",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana fiil ('noticed') geçmiş zaman olduğu için hem 'was' hem de 'there' dönüşümü uygulanmalıdır."
      },
      {
        "en": "Sarah noticed that her backpack was on the bench there.",
        "pron": "SEra NOUtıst det hör BEKpek vaz on dı benç deır",
        "tag": "Time & Place Shift",
        "tagClass": "kt-shift",
        "whyNotTR": ""
      },
      {
        "en": "Sarah noticed that her backpack was on the bench here.",
        "pron": "SEra NOUtıst det hör BEKpek vaz on dı benç hiır",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş zaman aktarımında yakını gösteren 'here' yer zarfı geçmiş referansa uyarlanarak 'there' olur."
      },
      {
        "en": "Sarah noticed that was her backpack on the bench there.",
        "pron": "SEra NOUtıst det vaz hör BEKpek on dı benç deır",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Düz yan cümlede 'was' yardımcı fiili özneden ('her backpack') önce gelmez."
      },
      {
        "en": "Sarah noticed that her backpack were on the bench there.",
        "pron": "SEra NOUtıst det hör BEKpek vör on dı benç deır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekil isim ('her backpack') ile 'were' değil 'was' kullanılır."
      }
    ],
    "expTR": "Geçmiş zamanlı 'noticed' fiilinden sonra 'is -> was' kaymasıyla birlikte yer zarfı 'here' kelimesi 'there' olarak değişir.",
    "expEN": "After the past verb 'noticed', 'is' shifts to 'was' and the place adverb 'here' changes to 'there'.",
    "expUA": "Після дієслова 'noticed' у минулому часі 'is' змінюється на 'was', а обставина місця 'here' — на 'there'."
  },
  {
    "level": "A1",
    "sentenceType": "NO_BACKSHIFT",
    "category": "Kayma Olmayan İstisnalar - Olumlu Cümle (Genel Doğa Gerçeği)",
    "tr": "Öğretmenimiz bize Güneş'in doğudan doğduğunu hatırlattı.",
    "ua": "Наш вчи́тель нагада́в нам, що со́нце схо́дить на схо́ді.",
    "uaPron": "naş VÇItel nahaDAV nam, şço SONtse SHOdıt na SHOdi",
    "correctIndex": 3,
    "options": [
      {
        "en": "Our teacher reminded us that the sun rose in the east.",
        "pron": "aur Tİİçır riMAYNdıd as det dı san rouz in di iist",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Değişmeyen doğa ve bilim gerçeklerinde ana fiil geçmiş ('reminded') olsa bile zaman kayması yapılmaz; Geniş Zaman ('rises') korunur."
      },
      {
        "en": "Our teacher reminded us that the sun rise in the east.",
        "pron": "aur Tİİçır riMAYNdıd as det dı san rayz in di iist",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'the sun' tekil özne ('it') olduğu için Geniş Zamanda fiile '-s' takısı eklenmelidir (rises)."
      },
      {
        "en": "Our teacher reminded us that does the sun rise in the east.",
        "pron": "aur Tİİçır riMAYNdıd as det daz dı san rayz in di iist",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Düz yan cümlede 'does' yardımcı fiili öznenin ('the sun') önüne getirilmez."
      },
      {
        "en": "Our teacher reminded us that the sun rises in the east.",
        "pron": "aur Tİİçır riMAYNdıd as det dı san RAYzız in di iist",
        "tag": "No Backshift",
        "tagClass": "kt-nobackshift",
        "whyNotTR": ""
      },
      {
        "en": "Our teacher reminded us that the sun is rising in the east.",
        "pron": "aur Tİİçır riMAYNdıd as det dı san iz RAYzing in di iist",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Her zaman geçerli olan evrensel doğa gerçekleri Şimdiki Zaman yerine Geniş Zaman ('rises') ile ifade edilir."
      }
    ],
    "expTR": "Güneş'in doğudan doğması değişmeyen evrensel bir doğa gerçeği olduğu için ana fiil geçmiş ('reminded') olsa bile zaman kayması yapılmaz ve 'rises' korunur.",
    "expEN": "Because the sun rising in the east is an unchanging universal fact, no backshift occurs and 'rises' is kept even after 'reminded'.",
    "expUA": "Оскільки схід сонця на сході є незмінним природним фактом, зсув часів не відбувається і форма 'rises' зберігається навіть після 'reminded'."
  },
  {
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "category": "Zaman Kayması - Yes/No Sorusu (has -> had)",
    "tr": "Mark'ın yeni bir mavi bisikleti olduğunu biliyor muydun?",
    "ua": "Чи знав ти, що у Ма́рка був нови́й си́ній велосипе́д?",
    "uaPron": "çı znav tı, şço u MARka buv noVIY Sİniy velosıPED",
    "correctIndex": 0,
    "options": [
      {
        "en": "Did you know that Mark had a new blue bicycle?",
        "pron": "did yuu nou det maark hed ı nyuu bluu BAYsıkıl",
        "tag": "Tense Backshift",
        "tagClass": "kt-backshift",
        "whyNotTR": ""
      },
      {
        "en": "Did you know that Mark has a new blue bicycle?",
        "pron": "did yuu nou det maark hez ı nyuu bluu BAYsıkıl",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana soru ('Did you know') geçmiş zamanda olduğu için sahiplik bildiren 'has' fiili 'had' olarak geçmişe kaymalıdır."
      },
      {
        "en": "Did you know that Mark have a new blue bicycle?",
        "pron": "did yuu nou det maark hev ı nyuu bluu BAYsıkıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem 'Mark' tekil öznesiyle uyumsuzdur hem de geçmiş zaman kayması ('had') uygulanmamıştır."
      },
      {
        "en": "Did you know that had Mark a new blue bicycle?",
        "pron": "did yuu nou det hed maark ı nyuu bluu BAYsıkıl",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Yan cümlede devrik soru sırası kullanılmaz; özne ('Mark') fiilden ('had') önce gelmelidir."
      },
      {
        "en": "You knew that Mark had a new blue bicycle?",
        "pron": "yuu nyuu det maark hed ı nyuu bluu BAYsıkıl",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Kurallı Yes/No soru cümlesi için cümle başında 'Did' yardımcı fiili ('Did you know...') bulunmalıdır."
      }
    ],
    "expTR": "Geçmiş zamanlı 'Did you know' sorusundan sonra sahiplik bildiren 'has' fiili bir derece geçmişe kayarak 'had' biçimine dönüşür.",
    "expEN": "After the past question 'Did you know', the possessive verb 'has' shifts back to 'had'.",
    "expUA": "Після питання в минулому часі 'Did you know' дієслово володіння 'has' змінюється на 'had'."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "category": "Zaman ve Yer Zarfları - Wh- Sorusu (now -> then)",
    "tr": "Neden trenin tam o anda hareket ettiğini sandın?",
    "ua": "Чому́ ти поду́мав, що по́тяг вируша́в са́ме тоді́?",
    "uaPron": "çoMU tı poDUmav, şço POtyah vıruŞAV SAme toDİ",
    "correctIndex": 2,
    "options": [
      {
        "en": "Why did you think that the train is leaving right now?",
        "pron": "vay did yuu θingk det dı treyn iz Lİİving rayt nau",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana soru ('Why did you think') geçmiş zamanda olduğu için hem 'was leaving' hem de 'right then' dönüşümü yapılmalıdır."
      },
      {
        "en": "Why did you think that the train was leaving right now?",
        "pron": "vay did yuu θingk det dı treyn vaz Lİİving rayt nau",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş zaman bağlamında 'now' zaman zarfı 'then' ('right then' = tam o anda) olarak değişmelidir."
      },
      {
        "en": "Why did you think that the train was leaving right then?",
        "pron": "vay did yuu θingk det dı treyn vaz Lİİving rayt den",
        "tag": "Time & Place Shift",
        "tagClass": "kt-shift",
        "whyNotTR": ""
      },
      {
        "en": "Why you thought that the train was leaving right then?",
        "pron": "vay yuu θoot det dı treyn vaz Lİİving rayt den",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Kurallı Wh- soru cümlesinde özneden ('you') önce 'did' yardımcı fiili ('Why did you think') yer almalıdır."
      },
      {
        "en": "Why did you think that was the train leaving right then?",
        "pron": "vay did yuu θingk det vaz dı treyn Lİİving rayt den",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru devrikliği yalnızca ana cümlede ('did you think') yapılır; yan cümle düz sırada ('the train was leaving') kurulur."
      }
    ],
    "expTR": "Geçmiş zamanlı 'Why did you think' sorusundan sonra 'is leaving -> was leaving' kaymasıyla birlikte 'now' zarfı 'then' ('right then') olur.",
    "expEN": "After the past question 'Why did you think', 'is leaving' shifts to 'was leaving' and 'now' becomes 'then' ('right then').",
    "expUA": "Після питання 'Why did you think' у минулому часі 'is leaving' змінюється на 'was leaving', а 'now' — на 'then' ('right then')."
  },
/* ==========================================================================
     A1 — PAKET 3 (SORULAR: 11 - 15 / 450) — 28-sequence-of-tenses-backshift-questions.js
     ========================================================================== */
  ,{
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "category": "Zaman Kayması - Olumlu Cümle (can -> could)",
    "tr": "Emma kardeşinin iki dil konuşabildiğini söyledi.",
    "ua": "Е́мма сказа́ла, що її́ брат вмі́є говори́ти двома́ мо́вами.",
    "uaPron": "EMma skaZAla, şço yiYİ brat VMİye hovoRItı dvoMA MOvamı",
    "correctIndex": 3,
    "options": [
      {
        "en": "Emma said that her brother can speak two languages.",
        "pron": "EMı sed det hör BRAdır ken spiik tuu LENGvicız",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana fiil ('said') geçmiş zaman olduğu için yetenek bildiren 'can' yardımcı fiili 'could' olarak geçmişe kaymalıdır."
      },
      {
        "en": "Emma said that her brother could to speak two languages.",
        "pron": "EMı sed det hör BRAdır kud tu spiik tuu LENGvicız",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could' modal fiilinden sonra gelen ana fiilin ('speak') önüne 'to' edatı getirilmez."
      },
      {
        "en": "Emma said that could her brother speak two languages.",
        "pron": "EMı sed det kud hör BRAdır spiik tuu LENGvicız",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Düz yan cümlede devrik soru sırası kullanılmaz; özne ('her brother') yardımcı fiilden ('could') önce gelmelidir."
      },
      {
        "en": "Emma said that her brother could speak two languages.",
        "pron": "EMı sed det hör BRAdır kud spiik tuu LENGvicız",
        "tag": "Tense Backshift",
        "tagClass": "kt-backshift",
        "whyNotTR": ""
      },
      {
        "en": "Emma said that her brother could speaks two languages.",
        "pron": "EMı sed det hör BRAdır kud spiiks tuu LENGvicız",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could' modal fiilinden sonra gelen esas fiil ('speak') '-s' takısı almaz, yalın halde kalır."
      }
    ],
    "expTR": "Geçmiş zamanlı 'said' fiilinden sonra yetenek bildiren 'can' yardımcı fiili bir derece geçmişe kayarak 'could' ('could speak') olur.",
    "expEN": "After the past reporting verb 'said', the modal 'can' shifts back to 'could' ('could speak').",
    "expUA": "Після дієслова 'said' у минулому часі модальне дієслово 'can' змінюється на 'could' ('could speak')."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "category": "Zaman ve Yer Zarfları - Olumsuz Cümle (tomorrow -> the next day)",
    "tr": "Daniel ertesi gün parka gitmeyeceğini söyledi.",
    "ua": "Да́ніель сказа́в, що він не пі́де до па́рку насту́пного дня.",
    "uaPron": "DAniel skaZAV, şço vin ne Pİde do PARku naSTUPnoho dnya",
    "correctIndex": 0,
    "options": [
      {
        "en": "Daniel said that he would not go to the park the next day.",
        "pron": "DENyıl sed det hii vud nat gou tu dı paark dı nekst dey",
        "tag": "Time & Place Shift",
        "tagClass": "kt-shift",
        "whyNotTR": ""
      },
      {
        "en": "Daniel said that he will not go to the park tomorrow.",
        "pron": "DENyıl sed det hii vil nat gou tu dı paark tıMOrou",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana fiil ('said') geçmiş zaman olduğu için hem 'would not' hem de 'the next day' dönüşümü uygulanmalıdır."
      },
      {
        "en": "Daniel said that he would not go to the park tomorrow.",
        "pron": "DENyıl sed det hii vud nat gou tu dı paark tıMOrou",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş zaman aktarımında 'tomorrow' zaman zarfı geçmiş referansa uyarlanarak 'the next day' olur."
      },
      {
        "en": "Daniel said that would he not go to the park the next day.",
        "pron": "DENyıl sed det vud hii nat gou tu dı paark dı nekst dey",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz düz yan cümlede 'would' yardımcı fiili öznenin ('he') önüne geçmez."
      },
      {
        "en": "Daniel said that he would not went to the park the next day.",
        "pron": "DENyıl sed det hii vud nat vent tu dı paark dı nekst dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would not' sonrasında gelen ana fiil 2. hâlde ('went') değil yalın hâlde ('go') kullanılmalıdır."
      }
    ],
    "expTR": "Geçmiş zamanlı 'said' fiilinden sonra 'will not -> would not' kaymasıyla birlikte 'tomorrow' zarfı 'the next day' olarak değişir.",
    "expEN": "After the past verb 'said', 'will not' shifts to 'would not' and 'tomorrow' changes to 'the next day'.",
    "expUA": "Після дієслова 'said' у минулому часі 'will not' змінюється на 'would not', а 'tomorrow' — на 'the next day'."
  },
  {
    "level": "A1",
    "sentenceType": "NO_BACKSHIFT",
    "category": "Kayma Olmayan İstisnalar - Olumsuz Cümle (Present Ana Fiil: says)",
    "tr": "Anna akşamları siyah çay içmediğini söylüyor.",
    "ua": "А́нна ка́же, що вона́ не п'є чо́рний чай вечора́ми.",
    "uaPron": "ANna KAje, şço voNA ne pye ÇORnıy çay veçoRAmı",
    "correctIndex": 2,
    "options": [
      {
        "en": "Anna says that she didn't drink black tea in the evenings.",
        "pron": "Enı sez det şii Dİdınt dringk blek tii in di İİVningz",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana fiil Geniş Zamanda ('says') olduğu ve her akşam geçerli bir alışkanlık anlatıldığı için zaman kayması yapılmaz; 'doesn't drink' korunur."
      },
      {
        "en": "Anna says that she don't drink black tea in the evenings.",
        "pron": "Enı sez det şii dount dringk blek tii in di İİVningz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'she' tekil özne olduğu için Geniş Zaman olumsuz cümlede 'don't' yerine 'doesn't' kullanılmalıdır."
      },
      {
        "en": "Anna says that she doesn't drink black tea in the evenings.",
        "pron": "Enı sez det şii DAzınt dringk blek tii in di İİVningz",
        "tag": "No Backshift",
        "tagClass": "kt-nobackshift",
        "whyNotTR": ""
      },
      {
        "en": "Anna says that she doesn't drinks black tea in the evenings.",
        "pron": "Enı sez det şii DAzınt dringks blek tii in di İİVningz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't' yardımcı fiilinden sonra gelen ana fiil ('drink') '-s' takısı almaz, yalın kalır."
      },
      {
        "en": "Anna says that doesn't she drink black tea in the evenings.",
        "pron": "Enı sez det DAzınt şii dringk blek tii in di İİVningz",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Düz yan cümlede 'doesn't' yardımcı fiili özneden ('she') önce gelmez."
      }
    ],
    "expTR": "Ana fiil Geniş Zamanda ('says') olduğunda yan cümlede zaman kayması yapılmaz; 'doesn't drink' olduğu gibi korunur.",
    "expEN": "When the main verb is in the Present Simple ('says'), no backshift occurs and 'doesn't drink' remains unchanged.",
    "expUA": "Коли головне дієслово вжито в теперішньому часі ('says'), зсув часів не відбувається і 'doesn't drink' зберігається."
  },
  {
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "category": "Zaman Kayması - Olumlu Cümle (live -> lived)",
    "tr": "Paul bana kuzeninin göl yakınında yaşadığını söyledi.",
    "ua": "Пол сказа́в мені́, що його́ двою́рідний брат жив бі́ля о́зера.",
    "uaPron": "pol skaZAV meNİ, şço yoHO dvoYUrıdnıy brat jıv Bİlya Ozera",
    "correctIndex": 4,
    "options": [
      {
        "en": "Paul told me that his cousin lives near the lake.",
        "pron": "pool tould mii det hiz KAzın livz niır dı leyk",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana fiil ('told') geçmiş zaman olduğu için Geniş Zaman ('lives') yerine Geçmiş Zaman ('lived') kullanılmalıdır."
      },
      {
        "en": "Paul told me that his cousin live near the lake.",
        "pron": "pool tould mii det hiz KAzın liv niır dı leyk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem 'his cousin' tekil öznesiyle uyumsuzdur hem de geçmiş zaman eki ('-d') eksik bırakılmıştır."
      },
      {
        "en": "Paul told me that did his cousin live near the lake.",
        "pron": "pool tould mii det did hiz KAzın liv niır dı leyk",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu düz yan cümlede 'did' yardımcı fiili özneden önce kullanılmaz."
      },
      {
        "en": "Paul told me that his cousin is living near the lake.",
        "pron": "pool tould mii det hiz KAzın iz Lİving niır dı leyk",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'told' geçmiş zaman bildirdiği için Şimdiki Zaman ('is living') yerine Geçmiş Zaman ('lived') gerekir."
      },
      {
        "en": "Paul told me that his cousin lived near the lake.",
        "pron": "pool tould mii det hiz KAzın livd niır dı leyk",
        "tag": "Tense Backshift",
        "tagClass": "kt-backshift",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmiş zamanlı 'told' fiilinden sonra Geniş Zaman ('lives') bir derece geçmişe kayarak Simple Past ('lived') olur.",
    "expEN": "After the past verb 'told', Present Simple ('lives') shifts back to Simple Past ('lived').",
    "expUA": "Після дієслова 'told' у минулому часі Present Simple ('lives') переходить у Simple Past ('lived')."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "category": "Zaman ve Yer Zarfları - Yes/No Sorusu (this -> that)",
    "tr": "O mavi trenin merkeze gittiğini biliyor muydun?",
    "ua": "Чи знав ти, що той си́ній по́тяг ї́хав до це́нтру?",
    "uaPron": "çı znav tı, şço toy Sİniy POtyah Yİhav do TSENtru",
    "correctIndex": 1,
    "options": [
      {
        "en": "Did you know that this blue train went downtown?",
        "pron": "did yuu nou det dis bluu treyn vent DAUNtaun",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş zaman aktarımında yakını gösteren 'this' işaret sıfatı geçmiş referansa uyarlanarak 'that' olur."
      },
      {
        "en": "Did you know that that blue train went downtown?",
        "pron": "did yuu nou det det bluu treyn vent DAUNtaun",
        "tag": "Time & Place Shift",
        "tagClass": "kt-shift",
        "whyNotTR": ""
      },
      {
        "en": "Did you know that that blue train goes downtown?",
        "pron": "did yuu nou det det bluu treyn gouz DAUNtaun",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana soru ('Did you know') geçmiş zamanda olduğu için 'goes' fiili de 'went' olarak geçmişe kaymalıdır."
      },
      {
        "en": "Did you know that went that blue train downtown?",
        "pron": "did yuu nou det vent det bluu treyn DAUNtaun",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru devrikliği yalnızca ana cümlede ('Did you know') yapılır; yan cümle düz sırada ('that blue train went') kurulur."
      },
      {
        "en": "You knew that that blue train went downtown?",
        "pron": "yuu nyuu det det bluu treyn vent DAUNtaun",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Kurallı Yes/No soru cümlesi için cümle başında 'Did' yardımcı fiili ('Did you know...') bulunmalıdır."
      }
    ],
    "expTR": "Geçmiş zamanlı 'Did you know' sorusundan sonra 'goes -> went' kaymasıyla birlikte 'this' işaret sıfatı 'that' ('that blue train') olur.",
    "expEN": "After the past question 'Did you know', 'goes' shifts to 'went' and the demonstrative 'this' becomes 'that' ('that blue train').",
    "expUA": "Після питання 'Did you know' у минулому часі 'goes' змінюється на 'went', а вказівний займенник 'this' — на 'that' ('that blue train')."
  },
/* ==========================================================================
     A1 — PAKET 4 (SORULAR: 16 - 20 / 450) — 28-sequence-of-tenses-backshift-questions.js
     ========================================================================== */
  ,{
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "category": "Zaman Kayması - Olumsuz Soru (can't -> couldn't)",
    "tr": "Lucas'ın soğuk suda yüzemediğini fark etmedin mi?",
    "ua": "Хіба́ ти не помі́тив, що Лу́кас не міг пла́вати в холо́дній воді́?",
    "uaPron": "hiBA tı ne poMİtıv, şço LUkas ne mih PLAvatı v hoLODniy voDİ",
    "correctIndex": 2,
    "options": [
      {
        "en": "Didn't you notice that Lucas can't swim in cold water?",
        "pron": "Dİdınt yuu NOUtıs det LUUkıs kent svim in kould VOOtır",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana soru ('Didn't you notice') geçmiş zamanda olduğu için yetenek bildiren 'can't' kipi 'couldn't' olarak geçmişe kaymalıdır."
      },
      {
        "en": "Didn't you noticed that Lucas couldn't swim in cold water?",
        "pron": "Dİdınt yuu NOUtıst det LUUkıs KUdınt svim in kould VOOtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Didn't' yardımcı fiili varken ana fiil 2. hâlde ('noticed') değil yalın hâlde ('notice') kalmalıdır."
      },
      {
        "en": "Didn't you notice that Lucas couldn't swim in cold water?",
        "pron": "Dİdınt yuu NOUtıs det LUUkıs KUdınt svim in kould VOOtır",
        "tag": "Tense Backshift",
        "tagClass": "kt-backshift",
        "whyNotTR": ""
      },
      {
        "en": "Didn't you notice that couldn't Lucas swim in cold water?",
        "pron": "Dİdınt yuu NOUtıs det KUdınt LUUkıs svim in kould VOOtır",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru devrikliği yalnızca ana cümlede ('Didn't you notice') yapılır; yan cümle düz sırada ('Lucas couldn't swim') kurulur."
      },
      {
        "en": "Didn't you notice that Lucas couldn't to swim in cold water?",
        "pron": "Dİdınt yuu NOUtıs det LUUkıs KUdınt tu svim in kould VOOtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'couldn't' modal fiilinden sonra gelen ana fiilin ('swim') önüne 'to' edatı getirilmez."
      }
    ],
    "expTR": "Geçmiş zamanlı olumsuz soru ('Didn't you notice') sonrasında yetenek bildiren 'can't' kipi bir derece geçmişe kayarak 'couldn't' ('couldn't swim') olur.",
    "expEN": "After the past negative question 'Didn't you notice', 'can't' shifts back to 'couldn't' ('couldn't swim').",
    "expUA": "Після заперечного питання в минулому часі 'Didn't you notice' дієслово 'can't' змінюється на 'couldn't' ('couldn't swim')."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "category": "Zaman ve Yer Zarfları - Olumlu Cümle (yesterday -> the day before)",
    "tr": "Chloe bir gün önce çiçekçide çalıştığını söyledi.",
    "ua": "Хло́я сказа́ла, що вона́ працюва́ла у квітко́вому магази́ні напередо́дні.",
    "uaPron": "HLOya skaZAla, şço voNA pratsyuVAla u kvitKOvomu mahaZIni napereDODni",
    "correctIndex": 4,
    "options": [
      {
        "en": "Chloe said that she works at the flower shop yesterday.",
        "pron": "KLOUi sed det şii vörks et dı FLAUır şap YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana fiil ('said') geçmiş zaman olduğu için hem 'worked' hem de 'the day before' dönüşümü uygulanmalıdır."
      },
      {
        "en": "Chloe said that she worked at the flower shop yesterday.",
        "pron": "KLOUi sed det şii vörkt et dı FLAUır şap YEStırdey",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş zaman aktarımında 'yesterday' zaman zarfı geçmiş referansa uyarlanarak 'the day before' olur."
      },
      {
        "en": "Chloe said that did she work at the flower shop the day before.",
        "pron": "KLOUi sed det did şii vörk et dı FLAUır şap dı dey biFOOR",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Düz yan cümlede 'did' yardımcı fiili öznenin ('she') önüne geçmez."
      },
      {
        "en": "Chloe said that she work at the flower shop the day before.",
        "pron": "KLOUi sed det şii vörk et dı FLAUır şap dı dey biFOOR",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'work' fiiline geçmiş zaman eki ('-ed') eklenmelidir ('worked')."
      },
      {
        "en": "Chloe said that she worked at the flower shop the day before.",
        "pron": "KLOUi sed det şii vörkt et dı FLAUır şap dı dey biFOOR",
        "tag": "Time & Place Shift",
        "tagClass": "kt-shift",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmiş zamanlı 'said' fiilinden sonra eylem 'worked' olarak kayar ve 'yesterday' zaman zarfı 'the day before' şekline dönüşür.",
    "expEN": "After the past verb 'said', the verb shifts to 'worked' and 'yesterday' changes to 'the day before'.",
    "expUA": "Після дієслова 'said' у минулому часі дієслово переходить у 'worked', а 'yesterday' — у 'the day before'."
  },
  {
    "level": "A1",
    "sentenceType": "NO_BACKSHIFT",
    "category": "Kayma Olmayan İstisnalar - Olumlu Cümle (Genel Bilimsel Gerçek)",
    "tr": "Aşçımız bize temiz suyun yüz derecede kaynadığını söyledi.",
    "ua": "Наш ку́хар сказа́в нам, що чи́ста вода́ кипи́ть при ста гра́дусах.",
    "uaPron": "naş KUhar skaZAV nam, şço ÇISta voDA kıPIT prı sta HRAduzah",
    "correctIndex": 0,
    "options": [
      {
        "en": "Our cook told us that clean water boils at one hundred degrees.",
        "pron": "aur kuk tould as det kliin VOOtır boylz et van HANdrıd diGRİİZ",
        "tag": "No Backshift",
        "tagClass": "kt-nobackshift",
        "whyNotTR": ""
      },
      {
        "en": "Our cook told us that clean water boiled at one hundred degrees.",
        "pron": "aur kuk tould as det kliin VOOtır boyld et van HANdrıd diGRİİZ",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Değişmeyen bilimsel gerçeklerde ana fiil geçmiş ('told') olsa bile zaman kayması yapılmaz; Geniş Zaman ('boils') korunur."
      },
      {
        "en": "Our cook told us that clean water boil at one hundred degrees.",
        "pron": "aur kuk tould as det kliin VOOtır boyl et van HANdrıd diGRİİZ",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sayılamayan tekil isim ('clean water') ile Geniş Zamanda fiile '-s' takısı eklenmelidir ('boils')."
      },
      {
        "en": "Our cook told us that does clean water boil at one hundred degrees.",
        "pron": "aur kuk tould as det daz kliin VOOtır boyl et van HANdrıd diGRİİZ",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Düz yan cümlede 'does' yardımcı fiili özneden ('clean water') önce kullanılmaz."
      },
      {
        "en": "Our cook told us that clean water is boiling at one hundred degrees.",
        "pron": "aur kuk tould as det kliin VOOtır iz BOYling et van HANdrıd diGRİİZ",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Her zaman geçerli olan fizik kuralları Şimdiki Zaman yerine Geniş Zaman ('boils') ile ifade edilir."
      }
    ],
    "expTR": "Suyun 100 derecede kaynaması değişmeyen bilimsel bir gerçek olduğu için ana fiil geçmiş ('told') olsa bile zaman kayması yapılmaz ve 'boils' korunur.",
    "expEN": "Because water boiling at 100 degrees is an unchanging scientific fact, no backshift occurs and 'boils' is kept even after 'told'.",
    "expUA": "Оскільки кипіння води при 100 градусах є незмінним науковим фактом, зсув часів не відбувається і 'boils' зберігається навіть після 'told'."
  },
  {
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "category": "Zaman Kayması - Wh- Sorusu (want -> wanted)",
    "tr": "Neden Nora'nın kırmızı bir şapka istediğini düşündün?",
    "ua": "Чому́ ти поду́мав, що Но́ра хоті́ла черво́ний капелю́х?",
    "uaPron": "çoMU tı poDUmav, şço NOra hoTİla çerVOnıy kapeLYUH",
    "correctIndex": 3,
    "options": [
      {
        "en": "Why did you think that Nora wants a red hat?",
        "pron": "vay did yuu θingk det NOOrı vonts ı red het",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana soru ('Why did you think') geçmiş zamanda olduğu için Geniş Zaman ('wants') yerine Geçmiş Zaman ('wanted') kullanılmalıdır."
      },
      {
        "en": "Why did you think that Nora want a red hat?",
        "pron": "vay did yuu θingk det NOOrı vont ı red het",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'want' fiiline geçmiş zaman eki ('-ed') eklenmelidir ('wanted')."
      },
      {
        "en": "Why you thought that Nora wanted a red hat?",
        "pron": "vay yuu θoot det NOOrı VONtıd ı red het",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Kurallı Wh- soru cümlesinde özneden ('you') önce 'did' yardımcı fiili ('Why did you think') bulunmalıdır."
      },
      {
        "en": "Why did you think that Nora wanted a red hat?",
        "pron": "vay did yuu θingk det NOOrı VONtıd ı red het",
        "tag": "Tense Backshift",
        "tagClass": "kt-backshift",
        "whyNotTR": ""
      },
      {
        "en": "Why did you think that did Nora want a red hat?",
        "pron": "vay did yuu θingk det did NOOrı vont ı red het",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru devrikliği yalnızca ana cümlede ('did you think') yapılır; yan cümle düz sırada ('Nora wanted') kurulur."
      }
    ],
    "expTR": "Geçmiş zamanlı 'Why did you think' sorusundan sonra Geniş Zaman ('wants') bir derece geçmişe kayarak Simple Past ('wanted') olur.",
    "expEN": "After the past question 'Why did you think', Present Simple ('wants') shifts back to Simple Past ('wanted').",
    "expUA": "Після питання 'Why did you think' у минулому часі Present Simple ('wants') переходить у Simple Past ('wanted')."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "category": "Zaman ve Yer Zarfları - Olumsuz Cümle (these -> those)",
    "tr": "Ben o taze elmaların tatlı olmadığını düşündü.",
    "ua": "Бен поду́мав, що ті сві́жі я́блука не були́ соло́дкими.",
    "uaPron": "ben poDUmav, şço ti SVİji YAbluka ne buLI soLODkımı",
    "correctIndex": 1,
    "options": [
      {
        "en": "Ben thought that these fresh apples were not sweet.",
        "pron": "ben θoot det diiz freş Epılz vör nat sviit",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş zaman aktarımında yakını gösteren çoğul 'these' işaret sıfatı geçmiş referansa uyarlanarak 'those' olur."
      },
      {
        "en": "Ben thought that those fresh apples were not sweet.",
        "pron": "ben θoot det douz freş Epılz vör nat sviit",
        "tag": "Time & Place Shift",
        "tagClass": "kt-shift",
        "whyNotTR": ""
      },
      {
        "en": "Ben thought that those fresh apples are not sweet.",
        "pron": "ben θoot det douz freş Epılz aar nat sviit",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana fiil ('thought') geçmiş zaman olduğu için 'are not' yerine 'were not' kullanılmalıdır."
      },
      {
        "en": "Ben thought that those fresh apples was not sweet.",
        "pron": "ben θoot det douz freş Epılz vaz nat sviit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Çoğul özne ('those fresh apples') ile 'was not' değil 'were not' yardımcı fiili kullanılır."
      },
      {
        "en": "Ben thought that were those fresh apples not sweet.",
        "pron": "ben θoot det vör douz freş Epılz nat sviit",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Düz yan cümlede 'were' yardımcı fiili öznenin ('those fresh apples') önüne getirilmez."
      }
    ],
    "expTR": "Geçmiş zamanlı 'thought' fiilinden sonra 'are not -> were not' kaymasıyla birlikte çoğul 'these' işaret sıfatı 'those' ('those fresh apples') olur.",
    "expEN": "After the past verb 'thought', 'are not' shifts to 'were not' and plural 'these' changes to 'those' ('those fresh apples').",
    "expUA": "Після дієслова 'thought' у минулому часі 'are not' змінюється на 'were not', а множина 'these' — на 'those' ('those fresh apples')."
  },
/* ==========================================================================
     A1 — PAKET 5 (SORULAR: 21 - 25 / 450) — 28-sequence-of-tenses-backshift-questions.js
     ========================================================================== */
  ,{
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "category": "Zaman Kayması - Olumlu Cümle (has -> had)",
    "tr": "Komşumuz bahçede küçük bir köpeği olduğunu söyledi.",
    "ua": "На́ша сусі́дка сказа́ла, що у не́ї був мале́нький пе́сик у дворі́.",
    "uaPron": "NAşa suSİDka skaZAla, şço u NEyi buv maLENkıy PEsık u dvoRİ",
    "correctIndex": 0,
    "options": [
      {
        "en": "Our neighbor said that she had a small dog in the yard.",
        "pron": "aur NEYbır sed det şii hed ı smool doog in dı yaard",
        "tag": "Tense Backshift",
        "tagClass": "kt-backshift",
        "whyNotTR": ""
      },
      {
        "en": "Our neighbor said that she has a small dog in the yard.",
        "pron": "aur NEYbır sed det şii hez ı smool doog in dı yaard",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana fiil ('said') geçmiş zaman olduğu için sahiplik bildiren 'has' fiili 'had' olarak geçmişe kaymalıdır."
      },
      {
        "en": "Our neighbor said that she have a small dog in the yard.",
        "pron": "aur NEYbır sed det şii hev ı smool doog in dı yaard",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem 'she' tekil öznesiyle uyumsuzdur hem de geçmiş zaman kayması ('had') uygulanmamıştır."
      },
      {
        "en": "Our neighbor said that had she a small dog in the yard.",
        "pron": "aur NEYbır sed det hed şii ı smool doog in dı yaard",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Düz yan cümlede devrik soru sırası kullanılmaz; özne ('she') fiilden ('had') önce gelmelidir."
      },
      {
        "en": "Our neighbor said that she is having a small dog in the yard.",
        "pron": "aur NEYbır sed det şii iz HEving ı smool doog in dı yaard",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Sahiplik bildiren 'have' fiili burada Şimdiki Zaman ('is having') ile kullanılmaz; Geçmiş Zaman ('had') gerekir."
      }
    ],
    "expTR": "Geçmiş zamanlı 'said' fiilinden sonra sahiplik bildiren Geniş Zaman ('has') fiili bir derece geçmişe kayarak 'had' olur.",
    "expEN": "After the past verb 'said', the possessive Present Simple verb 'has' shifts back to 'had'.",
    "expUA": "Після дієслова 'said' у минулому часі дієслово володіння 'has' змінюється на 'had'."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "category": "Zaman ve Yer Zarfları - Olumsuz Soru (here -> there)",
    "tr": "Otobüs durağının orada köşede olduğunu bilmiyor muydun?",
    "ua": "Хіба́ ти не знав, що авто́бусна зупи́нка була́ там на ро́зі?",
    "uaPron": "hiBA tı ne znav, şço avTObusna zuPINka buLA tam na ROzi",
    "correctIndex": 4,
    "options": [
      {
        "en": "Didn't you know that the bus stop is on the corner here?",
        "pron": "Dİdınt yuu nou det dı bas stap iz on dı KOORnır hiır",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana soru ('Didn't you know') geçmiş zamanda olduğu için hem 'was' hem de 'there' dönüşümü yapılmalıdır."
      },
      {
        "en": "Didn't you know that the bus stop was on the corner here?",
        "pron": "Dİdınt yuu nou det dı bas stap vaz on dı KOORnır hiır",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş zaman aktarımında yakını gösteren 'here' yer zarfı geçmiş referansa uyarlanarak 'there' olur."
      },
      {
        "en": "Didn't you knew that the bus stop was on the corner there?",
        "pron": "Dİdınt yuu nyuu det dı bas stap vaz on dı KOORnır deır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Didn't' yardımcı fiili varken ana fiil 2. hâlde ('knew') değil yalın hâlde ('know') kalmalıdır."
      },
      {
        "en": "Didn't you know that was the bus stop on the corner there?",
        "pron": "Dİdınt yuu nou det vaz dı bas stap on dı KOORnır deır",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru devrikliği yalnızca ana cümlede ('Didn't you know') yapılır; yan cümle düz sırada ('the bus stop was') kurulur."
      },
      {
        "en": "Didn't you know that the bus stop was on the corner there?",
        "pron": "Dİdınt yuu nou det dı bas stap vaz on dı KOORnır deır",
        "tag": "Time & Place Shift",
        "tagClass": "kt-shift",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmiş zamanlı olumsuz soru ('Didn't you know') sonrasında 'is -> was' kaymasıyla birlikte yer zarfı 'here' kelimesi 'there' olur.",
    "expEN": "After the past negative question 'Didn't you know', 'is' shifts to 'was' and 'here' changes to 'there'.",
    "expUA": "Після заперечного питання 'Didn't you know' у минулому часі 'is' змінюється на 'was', а 'here' — на 'there'."
  },
  {
    "level": "A1",
    "sentenceType": "NO_BACKSHIFT",
    "category": "Kayma Olmayan İstisnalar - Yes/No Sorusu (Present Ana Fiil: Do... think)",
    "tr": "Sabah treninin hafta içi her gün zamanında geldiğini düşünüyor musun?",
    "ua": "Ти ду́маєш, що ра́нковий по́тяг прибува́є вча́сно в бу́дні дні?",
    "uaPron": "tı DUmayeş, şço RANkovıy POtyah prıbuVAye VÇASno v BUDni dni",
    "correctIndex": 2,
    "options": [
      {
        "en": "Do you think that the morning train arrived on time on weekdays?",
        "pron": "duu yuu θingk det dı MOORning treyn ıRAYVD on taym on VİİKdeyz",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana soru Geniş Zamanda ('Do you think') sorulduğu ve hafta içi her gün süren bir düzen anlatıldığı için 'arrives' korunmalıdır."
      },
      {
        "en": "Do you think that the morning train arrive on time on weekdays?",
        "pron": "duu yuu θingk det dı MOORning treyn ıRAYV on taym on VİİKdeyz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekil özne ('the morning train') ile Geniş Zamanda fiile '-s' takısı eklenmelidir ('arrives')."
      },
      {
        "en": "Do you think that the morning train arrives on time on weekdays?",
        "pron": "duu yuu θingk det dı MOORning treyn ıRAYVZ on taym on VİİKdeyz",
        "tag": "No Backshift",
        "tagClass": "kt-nobackshift",
        "whyNotTR": ""
      },
      {
        "en": "You think that the morning train arrives on time on weekdays?",
        "pron": "yuu θingk det dı MOORning treyn ıRAYVZ on taym on VİİKdeyz",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Kurallı Yes/No soru cümlesi için cümle başında 'Do' yardımcı fiili ('Do you think...') yer almalıdır."
      },
      {
        "en": "Do you think that does the morning train arrive on time on weekdays?",
        "pron": "duu yuu θingk det daz dı MOORning treyn ıRAYV on taym on VİİKdeyz",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru devrikliği yalnızca ana cümlede ('Do you think') yapılır; yan cümle düz sırada ('the morning train arrives') kurulur."
      }
    ],
    "expTR": "Ana fiil Geniş Zamanda ('Do you think') olduğunda yan cümlede zaman kayması yapılmaz; 'arrives' olduğu gibi korunur.",
    "expEN": "When the main verb is in the Present Simple ('Do you think'), no backshift occurs and 'arrives' remains unchanged.",
    "expUA": "Коли головне дієслово вжито в теперішньому часі ('Do you think'), зсув часів не відбувається і 'arrives' зберігається."
  },
  {
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "category": "Zaman Kayması - Olumsuz Cümle (isn't -> wasn't)",
    "tr": "Tom akşam yemeğinden sonra hiç aç olmadığını söyledi.",
    "ua": "Том сказа́в, що він зо́всім не був голо́дний пі́сля вече́рі.",
    "uaPron": "tom skaZAV, şço vin ZOVsim ne buv hoLODnıy PİSlya veÇEri",
    "correctIndex": 3,
    "options": [
      {
        "en": "Tom said that he isn't hungry at all after dinner.",
        "pron": "tam sed det hii İzınt HANGgri et ool AFtır Dİnır",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana fiil ('said') geçmiş zaman olduğu için 'isn't' yerine Geçmiş Zaman ('wasn't') kullanılmalıdır."
      },
      {
        "en": "Tom said that he weren't hungry at all after dinner.",
        "pron": "tam sed det hii VÖRNT HANGgri et ool AFtır Dİnır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekil özne ('he') ile 'weren't' değil 'wasn't' yardımcı fiili kullanılır."
      },
      {
        "en": "Tom said that wasn't he hungry at all after dinner.",
        "pron": "tam sed det VAzınt hii HANGgri et ool AFtır Dİnır",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz düz yan cümlede 'wasn't' yardımcı fiili öznenin ('he') önüne getirilmez."
      },
      {
        "en": "Tom said that he wasn't hungry at all after dinner.",
        "pron": "tam sed det hii VAzınt HANGgri et ool AFtır Dİnır",
        "tag": "Tense Backshift",
        "tagClass": "kt-backshift",
        "whyNotTR": ""
      },
      {
        "en": "Tom said that he won't be hungry at all after dinner.",
        "pron": "tam sed det hii vount bii HANGgri et ool AFtır Dİnır",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişte bildirilen mevcut bir durumu aktarırken gelecek zaman ('won't be') kullanılmaz."
      }
    ],
    "expTR": "Geçmiş zamanlı 'said' fiilinden sonra olumsuz 'isn't' fiili bir derece geçmişe kayarak 'wasn't' olur.",
    "expEN": "After the past verb 'said', the negative verb 'isn't' shifts back to 'wasn't'.",
    "expUA": "Після дієслова 'said' у минулому часі заперечна форма 'isn't' змінюється на 'wasn't'."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "category": "Zaman ve Yer Zarfları - Wh- Sorusu (today -> that day)",
    "tr": "Neden fırının o gün erken kapandığını düşündün?",
    "ua": "Чому́ ти поду́мав, що пека́рня зачини́лася ра́но того́ дня?",
    "uaPron": "çoMU tı poDUmav, şço peKARnya zaçıNIlasya RAno toHO dnya",
    "correctIndex": 1,
    "options": [
      {
        "en": "Why did you think that the bakery closes early today?",
        "pron": "vay did yuu θingk det dı BEYkıri KLOUzız ÖRli tıDEY",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana soru ('Why did you think') geçmiş zamanda olduğu için hem 'closed' hem de 'that day' dönüşümü yapılmalıdır."
      },
      {
        "en": "Why did you think that the bakery closed early that day?",
        "pron": "vay did yuu θingk det dı BEYkıri klouzd ÖRli det dey",
        "tag": "Time & Place Shift",
        "tagClass": "kt-shift",
        "whyNotTR": ""
      },
      {
        "en": "Why did you think that the bakery closed early today?",
        "pron": "vay did yuu θingk det dı BEYkıri klouzd ÖRli tıDEY",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş zaman aktarımında 'today' zaman zarfı geçmiş referansa uyarlanarak 'that day' olarak değişmelidir."
      },
      {
        "en": "Why you thought that the bakery closed early that day?",
        "pron": "vay yuu θoot det dı BEYkıri klouzd ÖRli det dey",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Kurallı Wh- soru cümlesinde özneden ('you') önce 'did' yardımcı fiili ('Why did you think') yer almalıdır."
      },
      {
        "en": "Why did you think that did the bakery close early that day?",
        "pron": "vay did yuu θingk det did dı BEYkıri klouz ÖRli det dey",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru devrikliği yalnızca ana cümlede ('did you think') yapılır; yan cümle düz sırada ('the bakery closed') kurulur."
      }
    ],
    "expTR": "Geçmiş zamanlı 'Why did you think' sorusundan sonra 'closes -> closed' kaymasıyla birlikte 'today' zaman zarfı 'that day' şekline dönüşür.",
    "expEN": "After the past question 'Why did you think', 'closes' shifts to 'closed' and 'today' becomes 'that day'.",
    "expUA": "Після питання 'Why did you think' у минулому часі 'closes' змінюється на 'closed', а 'today' — на 'that day'."
  },
/* ==========================================================================
     A1 — PAKET 6 (SORULAR: 26 - 30 / 450) — 28-sequence-of-tenses-backshift-questions.js
     ========================================================================== */
  ,{
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "category": "Zaman Kayması - Olumlu Cümle (wear -> wore)",
    "tr": "Sam iş yerinde temiz mavi bir gömlek giydiğini fark etti.",
    "ua": "Сем помі́тив, що він но́сив чи́сту си́ню соро́чку на робо́ті.",
    "uaPron": "sem poMİtıv, şço vin NOsıv ÇIStu Sİnyu soROÇku na roBOti",
    "correctIndex": 2,
    "options": [
      {
        "en": "Sam noticed that he wears a clean blue shirt at work.",
        "pron": "sem NOUtıst det hii veerz ı kliin bluu şört et vörk",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana fiil ('noticed') geçmiş zaman olduğu için Geniş Zaman ('wears') yerine Geçmiş Zaman ('wore') kullanılmalıdır."
      },
      {
        "en": "Sam noticed that he weared a clean blue shirt at work.",
        "pron": "sem NOUtıst det hii viırd ı kliin bluu şört et vörk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'wear' düzensiz bir fiildir; geçmiş zaman hâli 'weared' değil 'wore' olarak çekimlenir."
      },
      {
        "en": "Sam noticed that he wore a clean blue shirt at work.",
        "pron": "sem NOUtıst det hii voor ı kliin bluu şört et vörk",
        "tag": "Tense Backshift",
        "tagClass": "kt-backshift",
        "whyNotTR": ""
      },
      {
        "en": "Sam noticed that did he wear a clean blue shirt at work.",
        "pron": "sem NOUtıst det did hii veer ı kliin bluu şört et vörk",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Düz yan cümlede 'did' yardımcı fiili öznenin ('he') önüne getirilmez."
      },
      {
        "en": "Sam noticed that he will wear a clean blue shirt at work.",
        "pron": "sem NOUtıst det hii vil veer ı kliin bluu şört et vörk",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişte fark edilen mevcut bir durumu aktarırken gelecek zaman ('will wear') kullanılmaz."
      }
    ],
    "expTR": "Ana fiil 'noticed' geçmiş zamanda olduğunda yan cümledeki Geniş Zaman ('wears') fiili bir derece geçmişe kayarak Simple Past ('wore') olur.",
    "expEN": "When the main verb 'noticed' is in the past tense, Present Simple ('wears') shifts back to Simple Past ('wore').",
    "expUA": "Коли головне дієслово 'noticed' стоїть у минулому часі, Present Simple ('wears') змінюється на Simple Past ('wore')."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "category": "Zaman ve Yer Zarfları - Olumsuz Cümle (tonight -> that night)",
    "tr": "Lily o gece müzik kulübünde şarkı söylemeyeceğini söyledi.",
    "ua": "Лі́лі сказа́ла, що вона́ не співа́тиме у музи́чному клу́бі тіє́ї но́чі.",
    "uaPron": "Lİli skaZAla, şço voNA ne spiVAtıme u muZIÇnomu KLUbi tiYEyi NOçi",
    "correctIndex": 0,
    "options": [
      {
        "en": "Lily said that she would not sing at the music club that night.",
        "pron": "Lİli sed det şii vud nat sing et dı MYUUzik klab det nayt",
        "tag": "Time & Place Shift",
        "tagClass": "kt-shift",
        "whyNotTR": ""
      },
      {
        "en": "Lily said that she will not sing at the music club tonight.",
        "pron": "Lİli sed det şii vil nat sing et dı MYUUzik klab tıNAYT",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana fiil ('said') geçmiş zaman olduğu için hem 'would not' hem de 'that night' dönüşümü uygulanmalıdır."
      },
      {
        "en": "Lily said that she would not sing at the music club tonight.",
        "pron": "Lİli sed det şii vud nat sing et dı MYUUzik klab tıNAYT",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş zaman aktarımında 'tonight' zaman zarfı geçmiş referansa uyarlanarak 'that night' olur."
      },
      {
        "en": "Lily said that would she not sing at the music club that night.",
        "pron": "Lİli sed det vud şii nat sing et dı MYUUzik klab det nayt",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz düz yan cümlede 'would' yardımcı fiili öznenin ('she') önüne geçmez."
      },
      {
        "en": "Lily said that she would not sang at the music club that night.",
        "pron": "Lİli sed det şii vud nat seng et dı MYUUzik klab det nayt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would not' sonrasında gelen ana fiil 2. hâlde ('sang') değil yalın hâlde ('sing') kalmalıdır."
      }
    ],
    "expTR": "Geçmiş zamanlı 'said' fiilinden sonra 'will not -> would not' kaymasıyla birlikte 'tonight' zarfı 'that night' şekline dönüşür.",
    "expEN": "After the past verb 'said', 'will not' shifts to 'would not' and 'tonight' changes to 'that night'.",
    "expUA": "Після дієслова 'said' у минулому часі 'will not' змінюється на 'would not', а 'tonight' — на 'that night'."
  },
  {
    "level": "A1",
    "sentenceType": "NO_BACKSHIFT",
    "category": "Kayma Olmayan İstisnalar - Olumsuz Soru (Present Ana Fiil: Don't... know)",
    "tr": "Kışın göldeki suyun çok soğuk olduğunu bilmiyor musun?",
    "ua": "Хіба́ ти не зна́єш, що вода́ в о́зері взи́мку ду́же холо́дна?",
    "uaPron": "hiBA tı ne ZNAyeş, şço voDA v Ozeri VZIMku DUje hoLODna",
    "correctIndex": 4,
    "options": [
      {
        "en": "Don't you know that the water in the lake was very cold in winter?",
        "pron": "dount yuu nou det dı VOOtır in dı leyk vaz VEri kould in VİNtır",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana soru Geniş Zamanda ('Don't you know') sorulduğu ve her kış geçerli olan genel bir doğa durumu anlatıldığı için 'is' korunmalıdır."
      },
      {
        "en": "Don't you know that the water in the lake are very cold in winter?",
        "pron": "dount yuu nou det dı VOOtır in dı leyk aar VEri kould in VİNtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sayılamayan tekil isim ('the water') ile 'are' değil 'is' fiili kullanılır."
      },
      {
        "en": "You don't know that the water in the lake is very cold in winter?",
        "pron": "yuu dount nou det dı VOOtır in dı leyk iz VEri kould in VİNtır",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Kurallı olumsuz Yes/No soru cümlesinde 'Don't' yardımcı fiili özneden ('you') önce yer almalıdır."
      },
      {
        "en": "Don't you knows that the water in the lake is very cold in winter?",
        "pron": "dount yuu nouz det dı VOOtır in dı leyk iz VEri kould in VİNtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Don't' yardımcı fiili varken ana fiil ('know') '-s' takısı almaz, yalın kalır."
      },
      {
        "en": "Don't you know that the water in the lake is very cold in winter?",
        "pron": "dount yuu nou det dı VOOtır in dı leyk iz VEri kould in VİNtır",
        "tag": "No Backshift",
        "tagClass": "kt-nobackshift",
        "whyNotTR": ""
      }
    ],
    "expTR": "Ana fiil Geniş Zamanda ('Don't you know') olduğunda ve genel bir doğa durumu ifade edildiğinde zaman kayması yapılmaz; 'is' korunur.",
    "expEN": "When the main verb is in the Present Simple ('Don't you know') and expresses a general truth, no backshift occurs and 'is' is kept.",
    "expUA": "Коли головне дієслово вжито в теперішньому часі ('Don't you know') і йдеться про загальний факт, зсув часів не відбувається і 'is' зберігається."
  },
  {
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "category": "Zaman Kayması - Yes/No Sorusu (can -> could)",
    "tr": "Max'in hızlı bir şekilde akşam yemeği pişirebildiğini biliyor muydun?",
    "ua": "Чи знав ти, що Макс вмів готува́ти вече́рю ду́же шви́дко?",
    "uaPron": "çı znav tı, şço maks vmiv hotuVAtı veÇEryu DUje ŞVIDko",
    "correctIndex": 1,
    "options": [
      {
        "en": "Did you know that Max can cook dinner very fast?",
        "pron": "did yuu nou det meks ken kuk Dİnır VEri fest",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana soru ('Did you know') geçmiş zamanda olduğu için yetenek bildiren 'can' kipi 'could' olarak geçmişe kaymalıdır."
      },
      {
        "en": "Did you know that Max could cook dinner very fast?",
        "pron": "did yuu nou det meks kud kuk Dİnır VEri fest",
        "tag": "Tense Backshift",
        "tagClass": "kt-backshift",
        "whyNotTR": ""
      },
      {
        "en": "Did you know that Max could cooked dinner very fast?",
        "pron": "did yuu nou det meks kud kukt Dİnır VEri fest",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could' modal fiilinden sonra gelen esas fiil ('cook') '-ed' almaz, yalın hâlde kalmalıdır."
      },
      {
        "en": "Did you know that could Max cook dinner very fast?",
        "pron": "did yuu nou det kud meks kuk Dİnır VEri fest",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru devrikliği yalnızca ana cümlede ('Did you know') yapılır; yan cümle düz sırada ('Max could cook') kurulur."
      },
      {
        "en": "You knew that Max could cook dinner very fast?",
        "pron": "yuu nyuu det meks kud kuk Dİnır VEri fest",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Kurallı Yes/No soru cümlesi için cümle başında 'Did' yardımcı fiili ('Did you know...') bulunmalıdır."
      }
    ],
    "expTR": "Geçmiş zamanlı 'Did you know' sorusundan sonra yetenek bildiren 'can' yardımcı fiili bir derece geçmişe kayarak 'could' ('could cook') olur.",
    "expEN": "After the past question 'Did you know', the ability modal 'can' shifts back to 'could' ('could cook').",
    "expUA": "Після питання в минулому часі 'Did you know' модальне дієслово 'can' змінюється на 'could' ('could cook')."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "category": "Zaman ve Yer Zarfları - Wh- Sorusu (here -> there)",
    "tr": "Neden temiz havluların orada kapının yanında olduğunu düşündün?",
    "ua": "Чому́ ти поду́мав, що чи́сті рушники́ були́ там бі́ля двере́й?",
    "uaPron": "çoMU tı poDUmav, şço ÇISti ruşnıKI buLI tam Bİlya dveREY",
    "correctIndex": 3,
    "options": [
      {
        "en": "Why did you think that the clean towels are near the door here?",
        "pron": "vay did yuu θingk det dı kliin TAUılz aar niır dı door hiır",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana soru ('Why did you think') geçmiş zamanda olduğu için hem 'were' hem de 'there' dönüşümü yapılmalıdır."
      },
      {
        "en": "Why did you think that the clean towels were near the door here?",
        "pron": "vay did yuu θingk det dı kliin TAUılz vör niır dı door hiır",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş zaman aktarımında yakını gösteren 'here' yer zarfı geçmiş referansa uyarlanarak 'there' olarak değişmelidir."
      },
      {
        "en": "Why did you think that the clean towels was near the door there?",
        "pron": "vay did yuu θingk det dı kliin TAUılz vaz niır dı door deır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Çoğul özne ('the clean towels') ile 'was' değil 'were' yardımcı fiili kullanılır."
      },
      {
        "en": "Why did you think that the clean towels were near the door there?",
        "pron": "vay did yuu θingk det dı kliin TAUılz vör niır dı door deır",
        "tag": "Time & Place Shift",
        "tagClass": "kt-shift",
        "whyNotTR": ""
      },
      {
        "en": "Why you thought that the clean towels were near the door there?",
        "pron": "vay yuu θoot det dı kliin TAUılz vör niır dı door deır",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Kurallı Wh- soru cümlesinde özneden ('you') önce 'did' yardımcı fiili ('Why did you think') yer almalıdır."
      }
    ],
    "expTR": "Geçmiş zamanlı 'Why did you think' sorusundan sonra 'are -> were' kaymasıyla birlikte 'here' yer zarfı 'there' şekline dönüşür.",
    "expEN": "After the past question 'Why did you think', 'are' shifts to 'were' and the place adverb 'here' becomes 'there'.",
    "expUA": "Після питання 'Why did you think' у минулому часі 'are' змінюється на 'were', а обставина місця 'here' — на 'there'."
  },
/* ==========================================================================
     A1 — PAKET 7 (SORULAR: 31 - 35 / 450) — 28-sequence-of-tenses-backshift-questions.js
     ========================================================================== */
  ,{
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "category": "Zaman Kayması - Olumlu Cümle (need -> needed)",
    "tr": "David yeni bir kışlık cekete ihtiyacı olduğunu söyledi.",
    "ua": "Де́від сказа́в, що йому́ потрі́бна нова́ зимо́ва ку́ртка.",
    "uaPron": "DEvid skaZAV, şço yoMU potRİBna noVA zıMOva KURTka",
    "correctIndex": 4,
    "options": [
      {
        "en": "David said that he needs a new winter jacket.",
        "pron": "DEYvıd sed det hii niidz ı nyuu VİNtır CEkıt",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana fiil ('said') geçmiş zaman olduğu için Geniş Zaman ('needs') yerine Geçmiş Zaman ('needed') kullanılmalıdır."
      },
      {
        "en": "David said that he need a new winter jacket.",
        "pron": "DEYvıd sed det hii niid ı nyuu VİNtır CEkıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem 'he' tekil öznesiyle uyumsuzdur hem de geçmiş zaman eki ('-ed') eksik bırakılmıştır."
      },
      {
        "en": "David said that did he need a new winter jacket.",
        "pron": "DEYvıd sed det did hii niid ı nyuu VİNtır CEkıt",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu düz yan cümlede 'did' yardımcı fiili öznenin ('he') önüne getirilmez."
      },
      {
        "en": "David said that he is needing a new winter jacket.",
        "pron": "DEYvıd sed det hii iz Nİİding ı nyuu VİNtır CEkıt",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İhtiyaç bildiren 'need' fiili burada Şimdiki Zaman ('is needing') ile kullanılmaz; Geçmiş Zaman ('needed') gerekir."
      },
      {
        "en": "David said that he needed a new winter jacket.",
        "pron": "DEYvıd sed det hii Nİİdıd ı nyuu VİNtır CEkıt",
        "tag": "Tense Backshift",
        "tagClass": "kt-backshift",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmiş zamanlı 'said' fiilinden sonra Geniş Zaman ('needs') fiili bir derece geçmişe kayarak Simple Past ('needed') olur.",
    "expEN": "After the past verb 'said', Present Simple ('needs') shifts back to Simple Past ('needed').",
    "expUA": "Після дієслова 'said' у минулому часі Present Simple ('needs') переходить у Simple Past ('needed')."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "category": "Zaman ve Yer Zarfları - Olumsuz Cümle (today -> that day)",
    "tr": "Olivia o gün müzeyi ziyaret etmeyeceğini söyledi.",
    "ua": "Олі́вія сказа́ла, що вона́ не відві́дає музе́й того́ дня.",
    "uaPron": "oLİviya skaZAla, şço voNA ne vidVİdaye muZEY toHO dnya",
    "correctIndex": 1,
    "options": [
      {
        "en": "Olivia said that she will not visit the museum today.",
        "pron": "oLİviı sed det şii vil nat Vİzıt dı myuuZİİım tıDEY",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana fiil ('said') geçmiş zaman olduğu için hem 'would not' hem de 'that day' dönüşümü uygulanmalıdır."
      },
      {
        "en": "Olivia said that she would not visit the museum that day.",
        "pron": "oLİviı sed det şii vud nat Vİzıt dı myuuZİİım det dey",
        "tag": "Time & Place Shift",
        "tagClass": "kt-shift",
        "whyNotTR": ""
      },
      {
        "en": "Olivia said that she would not visit the museum today.",
        "pron": "oLİviı sed det şii vud nat Vİzıt dı myuuZİİım tıDEY",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş zaman aktarımında 'today' zaman zarfı geçmiş referansa uyarlanarak 'that day' olarak değişir."
      },
      {
        "en": "Olivia said that would she not visit the museum that day.",
        "pron": "oLİviı sed det vud şii nat Vİzıt dı myuuZİİım det dey",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz düz yan cümlede 'would' yardımcı fiili öznenin ('she') önüne geçmez."
      },
      {
        "en": "Olivia said that she would not visited the museum that day.",
        "pron": "oLİviı sed det şii vud nat Vİzıtıd dı myuuZİİım det dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would not' sonrasında gelen ana fiil 2. hâlde ('visited') değil yalın hâlde ('visit') kalmalıdır."
      }
    ],
    "expTR": "Geçmiş zamanlı 'said' fiilinden sonra 'will not -> would not' kaymasıyla birlikte 'today' zarfı 'that day' şekline dönüşür.",
    "expEN": "After the past verb 'said', 'will not' shifts to 'would not' and 'today' changes to 'that day'.",
    "expUA": "Після дієслова 'said' у минулому часі 'will not' змінюється на 'would not', а 'today' — на 'that day'."
  },
  {
    "level": "A1",
    "sentenceType": "NO_BACKSHIFT",
    "category": "Kayma Olmayan İstisnalar - Olumlu Cümle (Present Ana Fiil: says)",
    "tr": "Komşumuz küçük bahçesindeki çiçekleri her sabah suladığını söylüyor.",
    "ua": "На́ша сусі́дка ка́же, що полива́є кві́ти у своє́му мале́нькому саду́ щора́нку.",
    "uaPron": "NAşa suSİDka KAje, şço polıVAye KVİtı u svoYEmu maLENkomu saDU şçoRANku",
    "correctIndex": 3,
    "options": [
      {
        "en": "Our neighbor says that she watered the flowers in her small garden every morning.",
        "pron": "aur NEYbır sez det şii VOOtırd dı FLAUırz in hör smool GAARdın EVri MOORning",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana fiil Geniş Zamanda ('says') olduğu ve her sabah tekrarlanan bir alışkanlık anlatıldığı için zaman kayması yapılmaz; 'waters' korunur."
      },
      {
        "en": "Our neighbor says that she water the flowers in her small garden every morning.",
        "pron": "aur NEYbır sez det şii VOOtır dı FLAUırz in hör smool GAARdın EVri MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'she' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı eklenmelidir ('waters')."
      },
      {
        "en": "Our neighbor says that she is watering the flowers in her small garden every morning.",
        "pron": "aur NEYbır sez det şii iz VOOtıring dı FLAUırz in hör smool GAARdın EVri MOORning",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'every morning' (her sabah) düzenli bir rutini bildirdiği için Şimdiki Zaman yerine Geniş Zaman ('waters') kullanılır."
      },
      {
        "en": "Our neighbor says that she waters the flowers in her small garden every morning.",
        "pron": "aur NEYbır sez det şii VOOtırz dı FLAUırz in hör smool GAARdın EVri MOORning",
        "tag": "No Backshift",
        "tagClass": "kt-nobackshift",
        "whyNotTR": ""
      },
      {
        "en": "Our neighbor says that does she water the flowers in her small garden every morning.",
        "pron": "aur NEYbır sez det daz şii VOOtır dı FLAUırz in hör smool GAARdın EVri MOORning",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Düz yan cümlede 'does' yardımcı fiili özneden ('she') önce kullanılmaz."
      }
    ],
    "expTR": "Ana fiil Geniş Zamanda ('says') olduğunda yan cümlede zaman kayması yapılmaz; düzenli eylemi bildiren 'waters' korunur.",
    "expEN": "When the main verb is in the Present Simple ('says'), no backshift occurs and 'waters' remains unchanged.",
    "expUA": "Коли головне дієслово вжито в теперішньому часі ('says'), зсув часів не відбувається і 'waters' зберігається."
  },
  {
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "category": "Zaman Kayması - Yes/No Sorusu (are -> were)",
    "tr": "Taze elmaların masadaki sepette olduğunu biliyor muydun?",
    "ua": "Чи знав ти, що сві́жі я́блука були́ в ко́шику на столі́?",
    "uaPron": "çı znav tı, şço SVİji YAbluka buLI v KOşıku na stoLİ",
    "correctIndex": 0,
    "options": [
      {
        "en": "Did you know that the fresh apples were in the basket on the table?",
        "pron": "did yuu nou det dı freş Epılz vör in dı BEskıt on dı TEYbıl",
        "tag": "Tense Backshift",
        "tagClass": "kt-backshift",
        "whyNotTR": ""
      },
      {
        "en": "Did you know that the fresh apples are in the basket on the table?",
        "pron": "did yuu nou det dı freş Epılz aar in dı BEskıt on dı TEYbıl",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana soru ('Did you know') geçmiş zamanda olduğu için çoğul özneyle kullanılan 'are' fiili 'were' olarak geçmişe kaymalıdır."
      },
      {
        "en": "Did you know that the fresh apples was in the basket on the table?",
        "pron": "did yuu nou det dı freş Epılz vaz in dı BEskıt on dı TEYbıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Çoğul özne ('the fresh apples') ile 'was' değil 'were' yardımcı fiili kullanılır."
      },
      {
        "en": "Did you know that were the fresh apples in the basket on the table?",
        "pron": "did yuu nou det vör dı freş Epılz in dı BEskıt on dı TEYbıl",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru devrikliği yalnızca ana cümlede ('Did you know') yapılır; yan cümle düz sırada ('the fresh apples were') kurulur."
      },
      {
        "en": "You knew that the fresh apples were in the basket on the table?",
        "pron": "yuu nyuu det dı freş Epılz vör in dı BEskıt on dı TEYbıl",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Kurallı Yes/No soru cümlesi için cümle başında 'Did' yardımcı fiili ('Did you know...') bulunmalıdır."
      }
    ],
    "expTR": "Geçmiş zamanlı 'Did you know' sorusundan sonra çoğul özneyle kullanılan 'are' fiili bir derece geçmişe kayarak 'were' olur.",
    "expEN": "After the past question 'Did you know', 'are' shifts back to 'were' for plural subjects.",
    "expUA": "Після питання в минулому часі 'Did you know' дієслово 'are' для множини змінюється на 'were'."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "category": "Zaman ve Yer Zarfları - Wh- Sorusu (here -> there)",
    "tr": "Neden mavi şemsiyenin orada sandalyenin yanında olduğunu düşündün?",
    "ua": "Чому́ ти поду́мав, що си́ня парасо́лька була́ там бі́ля стільця́?",
    "uaPron": "çoMU tı poDUmav, şço Sİnya paraSOLka buLA tam Bİlya stilTSYA",
    "correctIndex": 2,
    "options": [
      {
        "en": "Why did you think that the blue umbrella is near the chair here?",
        "pron": "vay did yuu θingk det dı bluu amBRElı iz niır dı çeır hiır",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana soru ('Why did you think') geçmiş zamanda olduğu için hem 'was' hem de 'there' dönüşümü yapılmalıdır."
      },
      {
        "en": "Why did you think that the blue umbrella was near the chair here?",
        "pron": "vay did yuu θingk det dı bluu amBRElı vaz niır dı çeır hiır",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş zaman aktarımında yakını gösteren 'here' yer zarfı geçmiş referansa uyarlanarak 'there' olarak değişmelidir."
      },
      {
        "en": "Why did you think that the blue umbrella was near the chair there?",
        "pron": "vay did yuu θingk det dı bluu amBRElı vaz niır dı çeır deır",
        "tag": "Time & Place Shift",
        "tagClass": "kt-shift",
        "whyNotTR": ""
      },
      {
        "en": "Why you thought that the blue umbrella was near the chair there?",
        "pron": "vay yuu θoot det dı bluu amBRElı vaz niır dı çeır deır",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Kurallı Wh- soru cümlesinde özneden ('you') önce 'did' yardımcı fiili ('Why did you think') yer almalıdır."
      },
      {
        "en": "Why did you think that was the blue umbrella near the chair there?",
        "pron": "vay did yuu θingk det vaz dı bluu amBRElı niır dı çeır deır",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru devrikliği yalnızca ana cümlede ('did you think') yapılır; yan cümle düz sırada ('the blue umbrella was') kurulur."
      }
    ],
    "expTR": "Geçmiş zamanlı 'Why did you think' sorusundan sonra 'is -> was' kaymasıyla birlikte 'here' yer zarfı 'there' şekline dönüşür.",
    "expEN": "After the past question 'Why did you think', 'is' shifts to 'was' and the place adverb 'here' becomes 'there'.",
    "expUA": "Після питання 'Why did you think' у минулому часі 'is' змінюється на 'was', а обставина місця 'here' — на 'there'."
  },
/* ==========================================================================
     A1 — PAKET 8 (SORULAR: 36 - 40 / 450) — 28-sequence-of-tenses-backshift-questions.js
     ========================================================================== */
  ,{
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "category": "Zaman Kayması - Olumsuz Soru (didn't have -> hadn't / didn't have)",
    "tr": "Emma'nın çantasında bozuk parası olmadığını fark etmedin mi?",
    "ua": "Хіба́ ти не помі́тив, що в Е́мми не було́ дрі́бних гро́шей у су́мці?",
    "uaPron": "hiBA tı ne poMİtıv, şço v EMmı ne buLO DRİBnıh HROşey u SUMtsi",
    "correctIndex": 1,
    "options": [
      {
        "en": "Didn't you notice that Emma doesn't have any coins in her bag?",
        "pron": "Dİdınt yuu NOUtıs det EMı DAzınt hev Eni koynz in hör beg",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana soru ('Didn't you notice') geçmiş zamanda olduğu için olumsuz Geniş Zaman ('doesn't have') yerine Geçmiş Zaman ('didn't have') kullanılmalıdır."
      },
      {
        "en": "Didn't you notice that Emma didn't have any coins in her bag?",
        "pron": "Dİdınt yuu NOUtıs det EMı Dİdınt hev Eni koynz in hör beg",
        "tag": "Tense Backshift",
        "tagClass": "kt-backshift",
        "whyNotTR": ""
      },
      {
        "en": "Didn't you noticed that Emma didn't have any coins in her bag?",
        "pron": "Dİdınt yuu NOUtıst det EMı Dİdınt hev Eni koynz in hör beg",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Didn't' yardımcı fiili varken ana fiil 2. hâlde ('noticed') değil yalın hâlde ('notice') kalmalıdır."
      },
      {
        "en": "Didn't you notice that didn't Emma have any coins in her bag?",
        "pron": "Dİdınt yuu NOUtıs det Dİdınt EMı hev Eni koynz in hör beg",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru devrikliği yalnızca ana cümlede ('Didn't you notice') yapılır; yan cümle düz sırada ('Emma didn't have') kurulur."
      },
      {
        "en": "Didn't you notice that Emma didn't had any coins in her bag?",
        "pron": "Dİdınt yuu NOUtıs det EMı Dİdınt hed Eni koynz in hör beg",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'didn't' yardımcı fiilinden sonra gelen ana fiil 2. hâlde ('had') değil yalın hâlde ('have') kullanılmalıdır."
      }
    ],
    "expTR": "Geçmiş zamanlı olumsuz soru ('Didn't you notice') sonrasında olumsuz sahiplik bildiren 'doesn't have' yapısı bir derece geçmişe kayarak 'didn't have' olur.",
    "expEN": "After the past negative question 'Didn't you notice', negative possession 'doesn't have' shifts back to 'didn't have'.",
    "expUA": "Після заперечного питання в минулому часі 'Didn't you notice' заперечення 'doesn't have' змінюється на 'didn't have'."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "category": "Zaman ve Yer Zarfları - Olumlu Cümle (tomorrow -> the next day)",
    "tr": "Noah ertesi gün babasına bahçede yardım edeceğine söz verdi.",
    "ua": "Но́а пообіця́в, що допомо́же ба́тькові в саду́ насту́пного дня.",
    "uaPron": "NOa poobiTSYAV, şço dopoMOje BATkovi v saDU naSTUPnoho dnya",
    "correctIndex": 3,
    "options": [
      {
        "en": "Noah promised that he will help his father in the garden tomorrow.",
        "pron": "NOUı PRAmıst det hii vil help hiz FAdır in dı GAARdın tıMOrou",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana fiil ('promised') geçmiş zaman olduğu için hem 'would help' hem de 'the next day' dönüşümü uygulanmalıdır."
      },
      {
        "en": "Noah promised that he would help his father in the garden tomorrow.",
        "pron": "NOUı PRAmıst det hii vud help hiz FAdır in dı GAARdın tıMOrou",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş zaman aktarımında 'tomorrow' zaman zarfı geçmiş referansa uyarlanarak 'the next day' olarak değişmelidir."
      },
      {
        "en": "Noah promised that would he help his father in the garden the next day.",
        "pron": "NOUı PRAmıst det vud hii help hiz FAdır in dı GAARdın dı nekst dey",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Düz yan cümlede devrik soru sırası kullanılmaz; özne ('he') yardımcı fiilden ('would') önce gelmelidir."
      },
      {
        "en": "Noah promised that he would help his father in the garden the next day.",
        "pron": "NOUı PRAmıst det hii vud help hiz FAdır in dı GAARdın dı nekst dey",
        "tag": "Time & Place Shift",
        "tagClass": "kt-shift",
        "whyNotTR": ""
      },
      {
        "en": "Noah promised that he would helped his father in the garden the next day.",
        "pron": "NOUı PRAmıst det hii vud helpt hiz FAdır in dı GAARdın dı nekst dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would' modal fiilinden sonra gelen esas fiil ('help') '-ed' almaz, yalın hâlde kalmalıdır."
      }
    ],
    "expTR": "Geçmiş zamanlı 'promised' fiilinden sonra 'will -> would' kaymasıyla birlikte 'tomorrow' zaman zarfı 'the next day' şekline dönüşür.",
    "expEN": "After the past verb 'promised', 'will' shifts to 'would' and 'tomorrow' changes to 'the next day'.",
    "expUA": "Після дієслова 'promised' у минулому часі 'will' змінюється на 'would', а 'tomorrow' — на 'the next day'."
  },
  {
    "level": "A1",
    "sentenceType": "NO_BACKSHIFT",
    "category": "Kayma Olmayan İstisnalar - Olumlu Cümle (Genel Doğa Gerçeği)",
    "tr": "Rehberimiz bize bu nehrin her zaman güneye aktığını anlattı.",
    "ua": "Наш гід розповів нам, що ця рі́чка завжди́ тече́ на пі́вдень.",
    "uaPron": "naş hid rozpoVİV nam, şço tsya RİÇka zavjDI teÇE na PİVden",
    "correctIndex": 0,
    "options": [
      {
        "en": "Our guide told us that this river always flows south.",
        "pron": "aur gayd tould as det dis Rİvır OOLveyz flouz sauθ",
        "tag": "No Backshift",
        "tagClass": "kt-nobackshift",
        "whyNotTR": ""
      },
      {
        "en": "Our guide told us that this river always flowed south.",
        "pron": "aur gayd tould as det dis Rİvır OOLveyz floud sauθ",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Değişmeyen coğrafi gerçeklerde ana fiil geçmiş ('told') olsa bile zaman kayması yapılmaz; Geniş Zaman ('flows') korunur."
      },
      {
        "en": "Our guide told us that this river always flow south.",
        "pron": "aur gayd tould as det dis Rİvır OOLveyz flou sauθ",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'this river' tekil özne ('it') olduğu için Geniş Zamanda fiile '-s' takısı eklenmelidir ('flows')."
      },
      {
        "en": "Our guide told us that does this river always flow south.",
        "pron": "aur gayd tould as det daz dis Rİvır OOLveyz flou sauθ",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Düz yan cümlede 'does' yardımcı fiili özneden ('this river') önce kullanılmaz."
      },
      {
        "en": "Our guide told us that this river is always flowing south.",
        "pron": "aur gayd tould as det dis Rİvır iz OOLveyz FLOUing sauθ",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Kalıcı coğrafi doğa gerçekleri Şimdiki Zaman yerine Geniş Zaman ('flows') ile ifade edilir."
      }
    ],
    "expTR": "Bir nehrin akış yönü değişmeyen coğrafi bir gerçek olduğu için ana fiil geçmiş ('told') olsa bile zaman kayması yapılmaz ve 'flows' korunur.",
    "expEN": "Because a river's direction is an unchanging geographical fact, no backshift occurs and 'flows' is kept even after 'told'.",
    "expUA": "Оскільки напрямок течії річки є незмінним географічним фактом, зсув часів не відбувається і 'flows' зберігається навіть після 'told'."
  },
  {
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "category": "Zaman Kayması - Olumlu Cümle (like -> liked)",
    "tr": "Lucas sabah kahvaltısında taze portakal suyunu sevdiğini söyledi.",
    "ua": "Лу́кас сказа́в, що він люби́в сві́жий апельси́новий сік на сніда́нок.",
    "uaPron": "LUkas skaZAV, şço vin lyuBIV SVİjıy apelSInovıy sik na sniDAnok",
    "correctIndex": 4,
    "options": [
      {
        "en": "Lucas said that he likes fresh orange juice for breakfast.",
        "pron": "LUUkıs sed det hii layks freş OOrınc cuus for BREKfıst",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana fiil ('said') geçmiş zaman olduğu için Geniş Zaman ('likes') yerine Geçmiş Zaman ('liked') kullanılmalıdır."
      },
      {
        "en": "Lucas said that he like fresh orange juice for breakfast.",
        "pron": "LUUkıs sed det hii layk freş OOrınc cuus for BREKfıst",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem 'he' tekil öznesiyle uyumsuzdur hem de geçmiş zaman eki ('-d') eksik bırakılmıştır."
      },
      {
        "en": "Lucas said that did he like fresh orange juice for breakfast.",
        "pron": "LUUkıs sed det did hii layk freş OOrınc cuus for BREKfıst",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu düz yan cümlede 'did' yardımcı fiili öznenin ('he') önüne getirilmez."
      },
      {
        "en": "Lucas said that he was liking fresh orange juice for breakfast.",
        "pron": "LUUkıs sed det hii vaz LAYking freş OOrınc cuus for BREKfıst",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Beğeni bildiren 'like' durum fiili '-ing' almaz; Simple Past ('liked') kullanılmalıdır."
      },
      {
        "en": "Lucas said that he liked fresh orange juice for breakfast.",
        "pron": "LUUkıs sed det hii laykt freş OOrınc cuus for BREKfıst",
        "tag": "Tense Backshift",
        "tagClass": "kt-backshift",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmiş zamanlı 'said' fiilinden sonra beğeni bildiren Geniş Zaman ('likes') fiili bir derece geçmişe kayarak Simple Past ('liked') olur.",
    "expEN": "After the past verb 'said', Present Simple ('likes') shifts back to Simple Past ('liked').",
    "expUA": "Після дієслова 'said' у минулому часі Present Simple ('likes') переходить у Simple Past ('liked')."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "category": "Zaman ve Yer Zarfları - Wh- Sorusu (yesterday -> the day before)",
    "tr": "Neden arkadaşının bir gün önce kütüphanede çalıştığını düşündün?",
    "ua": "Чому́ ти поду́мав, що твій друг працюва́в у бібліоте́ці напередо́дні?",
    "uaPron": "çoMU tı poDUmav, şço tviy druh pratsyuVAV u biblioTEtsi napereDODni",
    "correctIndex": 2,
    "options": [
      {
        "en": "Why did you think that your friend studies at the library yesterday?",
        "pron": "vay did yuu θingk det yor frend STAdiz et dı LAYbreri YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana soru ('Why did you think') geçmiş zamanda olduğu için hem 'studied' hem de 'the day before' dönüşümü uygulanmalıdır."
      },
      {
        "en": "Why did you think that your friend studied at the library yesterday?",
        "pron": "vay did yuu θingk det yor frend STAdid et dı LAYbreri YEStırdey",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş zaman aktarımında 'yesterday' zaman zarfı geçmiş referansa uyarlanarak 'the day before' olarak değişmelidir."
      },
      {
        "en": "Why did you think that your friend studied at the library the day before?",
        "pron": "vay did yuu θingk det yor frend STAdid et dı LAYbreri dı dey biFOOR",
        "tag": "Time & Place Shift",
        "tagClass": "kt-shift",
        "whyNotTR": ""
      },
      {
        "en": "Why you thought that your friend studied at the library the day before?",
        "pron": "vay yuu θoot det yor frend STAdid et dı LAYbreri dı dey biFOOR",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Kurallı Wh- soru cümlesinde özneden ('you') önce 'did' yardımcı fiili ('Why did you think') yer almalıdır."
      },
      {
        "en": "Why did you think that did your friend study at the library the day before?",
        "pron": "vay did yuu θingk det did yor frend STAdi et dı LAYbreri dı dey biFOOR",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru devrikliği yalnızca ana cümlede ('did you think') yapılır; yan cümle düz sırada ('your friend studied') kurulur."
      }
    ],
    "expTR": "Geçmiş zamanlı 'Why did you think' sorusundan sonra 'studied' fiiliyle birlikte 'yesterday' zarfı 'the day before' şekline dönüşür.",
    "expEN": "After the past question 'Why did you think', 'studied' is paired with 'the day before' instead of 'yesterday'.",
    "expUA": "Після питання 'Why did you think' у минулому часі дієслово 'studied' вживається з обставиною 'the day before' замість 'yesterday'."
  },
/* ==========================================================================
     A1 — PAKET 9 (SORULAR: 41 - 45 / 450) — 28-sequence-of-tenses-backshift-questions.js
     ========================================================================== */
  ,{
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "category": "Zaman Kayması - Yes/No Sorusu (will -> would)",
    "tr": "Trenin istasyona zamanında varacağını düşünüyor muydun?",
    "ua": "Чи ду́мав ти, що по́тяг прибу́де на ста́нцію вча́сно?",
    "uaPron": "çı DUmav tı, şço POtyah prıBUde na STANtsiyu VÇASno",
    "correctIndex": 0,
    "options": [
      {
        "en": "Did you think that the train would arrive at the station on time?",
        "pron": "did yuu θingk det dı treyn vud ıRAYV et dı STEYşın on taym",
        "tag": "Tense Backshift",
        "tagClass": "kt-backshift",
        "whyNotTR": ""
      },
      {
        "en": "Did you think that the train will arrive at the station on time?",
        "pron": "did yuu θingk det dı treyn vil ıRAYV et dı STEYşın on taym",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana soru ('Did you think') geçmiş zamanda olduğu için gelecek bildiren 'will' yerine 'would' kullanılmalıdır."
      },
      {
        "en": "Did you think that the train would arrived at the station on time?",
        "pron": "did yuu θingk det dı treyn vud ıRAYVD et dı STEYşın on taym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would' modal fiilinden sonra gelen esas fiil ('arrive') '-ed' almaz, yalın hâlde kalmalıdır."
      },
      {
        "en": "Did you think that would the train arrive at the station on time?",
        "pron": "did yuu θingk det vud dı treyn ıRAYV et dı STEYşın on taym",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru devrikliği yalnızca ana cümlede ('Did you think') yapılır; yan cümle düz sırada ('the train would arrive') kurulur."
      },
      {
        "en": "You thought that the train would arrive at the station on time?",
        "pron": "yuu θoot det dı treyn vud ıRAYV et dı STEYşın on taym",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Kurallı Yes/No soru cümlesi için cümle başında 'Did' yardımcı fiili ('Did you think...') yer almalıdır."
      }
    ],
    "expTR": "Geçmiş zamanlı 'Did you think' sorusundan sonra gelecek beklentisi bildiren 'will' yardımcı fiili bir derece geçmişe kayarak 'would' ('would arrive') olur.",
    "expEN": "After the past question 'Did you think', 'will' shifts back to 'would' ('would arrive').",
    "expUA": "Після питання в минулому часі 'Did you think' дієслово 'will' змінюється на 'would' ('would arrive')."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "category": "Zaman ve Yer Zarfları - Olumsuz Cümle (here -> there)",
    "tr": "Mia sıcak çayın orada masanın üzerinde olmadığını fark etti.",
    "ua": "Мі́я помі́тила, що гаря́чого ча́ю не було́ там на столі́.",
    "uaPron": "Mİya poMİtıla, şço haRYAçoho ÇAyu ne buLO tam na stoLİ",
    "correctIndex": 2,
    "options": [
      {
        "en": "Mia noticed that the hot tea is not on the table here.",
        "pron": "Mİİı NOUtıst det dı hat tii iz nat on dı TEYbıl hiır",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana fiil ('noticed') geçmiş zaman olduğu için hem 'was not' hem de 'there' dönüşümü uygulanmalıdır."
      },
      {
        "en": "Mia noticed that the hot tea was not on the table here.",
        "pron": "Mİİı NOUtıst det dı hat tii vaz nat on dı TEYbıl hiır",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş zaman aktarımında yakını gösteren 'here' yer zarfı geçmiş referansa uyarlanarak 'there' olarak değişmelidir."
      },
      {
        "en": "Mia noticed that the hot tea was not on the table there.",
        "pron": "Mİİı NOUtıst det dı hat tii vaz nat on dı TEYbıl deır",
        "tag": "Time & Place Shift",
        "tagClass": "kt-shift",
        "whyNotTR": ""
      },
      {
        "en": "Mia noticed that was the hot tea not on the table there.",
        "pron": "Mİİı NOUtıst det vaz dı hat tii nat on dı TEYbıl deır",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz düz yan cümlede 'was' yardımcı fiili öznenin ('the hot tea') önüne getirilmez."
      },
      {
        "en": "Mia noticed that the hot tea were not on the table there.",
        "pron": "Mİİı NOUtıst det dı hat tii vör nat on dı TEYbıl deır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sayılamayan tekil isim ('the hot tea') ile 'were not' değil 'was not' kullanılır."
      }
    ],
    "expTR": "Geçmiş zamanlı 'noticed' fiilinden sonra 'is not -> was not' kaymasıyla birlikte 'here' yer zarfı 'there' şekline dönüşür.",
    "expEN": "After the past verb 'noticed', 'is not' shifts to 'was not' and the place adverb 'here' changes to 'there'.",
    "expUA": "Після дієслова 'noticed' у минулому часі 'is not' змінюється на 'was not', а обставина місця 'here' — на 'there'."
  },
  {
    "level": "A1",
    "sentenceType": "NO_BACKSHIFT",
    "category": "Kayma Olmayan İstisnalar - Olumlu Cümle (Present Ana Fiil: reminds)",
    "tr": "Doktorumuz bize temiz havanın her zaman sağlıklı olduğunu hatırlatıyor.",
    "ua": "Наш лі́кар нага́дує нам, що сві́же пові́тря завжди́ кори́сне.",
    "uaPron": "naş Lİkar naHAduye nam, şço SVİje poVİtrya zavjDI koRIsne",
    "correctIndex": 4,
    "options": [
      {
        "en": "Our doctor reminds us that fresh air was always healthy.",
        "pron": "aur DAKtır riMAYNDZ as det freş eır vaz OOLveyz HELθi",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana fiil Geniş Zamanda ('reminds') olduğu ve genel bir sağlık gerçeği ifade edildiği için 'was' değil 'is' korunur."
      },
      {
        "en": "Our doctor reminds us that fresh air are always healthy.",
        "pron": "aur DAKtır riMAYNDZ as det freş eır aar OOLveyz HELθi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sayılamayan tekil isim ('fresh air') ile 'are' değil 'is' yardımcı fiili kullanılır."
      },
      {
        "en": "Our doctor reminds us that is fresh air always healthy.",
        "pron": "aur DAKtır riMAYNDZ as det iz freş eır OOLveyz HELθi",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Düz yan cümlede 'is' yardımcı fiili özneden ('fresh air') önce kullanılmaz."
      },
      {
        "en": "Our doctor remind us that fresh air is always healthy.",
        "pron": "aur DAKtır riMAYND as det freş eır iz OOLveyz HELθi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Our doctor' tekil özne ('he/she') olduğu için Geniş Zamanda ana fiile '-s' takısı eklenmelidir ('reminds')."
      },
      {
        "en": "Our doctor reminds us that fresh air is always healthy.",
        "pron": "aur DAKtır riMAYNDZ as det freş eır iz OOLveyz HELθi",
        "tag": "No Backshift",
        "tagClass": "kt-nobackshift",
        "whyNotTR": ""
      }
    ],
    "expTR": "Hem ana fiil Geniş Zamanda ('reminds') olduğu hem de genel bir sağlık gerçeği ifade edildiği için zaman kayması yapılmaz; 'is' korunur.",
    "expEN": "Because the main verb 'reminds' is in the Present Simple and states a general truth, no backshift occurs and 'is' is kept.",
    "expUA": "Оскільки головне дієслово 'reminds' стоїть у теперішньому часі і виражає загальну істину, зсув часів не відбувається і 'is' зберігається."
  },
  {
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "category": "Zaman Kayması - Wh- Sorusu (can -> could)",
    "tr": "Neden Mark'ın ağır kutuyu taşıyabileceğini düşündün?",
    "ua": "Чому́ ти поду́мав, що Марк міг нести́ важку́ коро́бку?",
    "uaPron": "çoMU tı poDUmav, şço mark mih neSTI vajKU koROBku",
    "correctIndex": 1,
    "options": [
      {
        "en": "Why did you think that Mark can carry the heavy box?",
        "pron": "vay did yuu θingk det maark ken KEri dı HEvi baks",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana soru ('Why did you think') geçmiş zamanda olduğu için yetenek bildiren 'can' kipi 'could' olarak geçmişe kaymalıdır."
      },
      {
        "en": "Why did you think that Mark could carry the heavy box?",
        "pron": "vay did yuu θingk det maark kud KEri dı HEvi baks",
        "tag": "Tense Backshift",
        "tagClass": "kt-backshift",
        "whyNotTR": ""
      },
      {
        "en": "Why did you think that Mark could carried the heavy box?",
        "pron": "vay did yuu θingk det maark kud KErıd dı HEvi baks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'could' modal fiilinden sonra gelen esas fiil ('carry') '-ed' almaz, yalın hâlde kalmalıdır."
      },
      {
        "en": "Why did you think that could Mark carry the heavy box?",
        "pron": "vay did yuu θingk det kud maark KEri dı HEvi baks",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru devrikliği yalnızca ana cümlede ('did you think') yapılır; yan cümle düz sırada ('Mark could carry') kurulur."
      },
      {
        "en": "Why you thought that Mark could carry the heavy box?",
        "pron": "vay yuu θoot det maark kud KEri dı HEvi baks",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Kurallı Wh- soru cümlesinde özneden ('you') önce 'did' yardımcı fiili ('Why did you think') yer almalıdır."
      }
    ],
    "expTR": "Geçmiş zamanlı 'Why did you think' sorusundan sonra yetenek bildiren 'can' yardımcı fiili bir derece geçmişe kayarak 'could' ('could carry') olur.",
    "expEN": "After the past question 'Why did you think', the ability modal 'can' shifts back to 'could' ('could carry').",
    "expUA": "Після питання 'Why did you think' у минулому часі модальне дієслово 'can' змінюється на 'could' ('could carry')."
  },
  {
    "level": "A1",
    "sentenceType": "NO_BACKSHIFT",
    "category": "Kayma Olmayan İstisnalar - Olumsuz Soru (Present Ana Fiil: Don't... know)",
    "tr": "Kışın dağlarda sık sık kar yağdığını bilmiyor musun?",
    "ua": "Хіба́ ти не зна́єш, що в гора́х взи́мку ча́сто йде сніг?",
    "uaPron": "hiBA tı ne ZNAyeş, şço v hoRAH VZIMku ÇASto yde snih",
    "correctIndex": 3,
    "options": [
      {
        "en": "Don't you know that it often snowed in the mountains in winter?",
        "pron": "dount yuu nou det it OOfın snoud in dı MAUNtınz in VİNtır",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana soru Geniş Zamanda ('Don't you know') sorulduğu ve her kış tekrarlanan genel bir doğa olayı anlatıldığı için 'snows' korunur."
      },
      {
        "en": "Don't you know that it often snow in the mountains in winter?",
        "pron": "dount yuu nou det it OOfın snou in dı MAUNtınz in VİNtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'it' tekil öznesi ile Geniş Zamanda fiile '-s' takısı eklenmelidir ('snows')."
      },
      {
        "en": "You don't know that it often snows in the mountains in winter?",
        "pron": "yuu dount nou det it OOfın snouz in dı MAUNtınz in VİNtır",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Kurallı olumsuz Yes/No soru cümlesinde 'Don't' yardımcı fiili özneden ('you') önce yer almalıdır."
      },
      {
        "en": "Don't you know that it often snows in the mountains in winter?",
        "pron": "dount yuu nou det it OOfın snouz in dı MAUNtınz in VİNtır",
        "tag": "No Backshift",
        "tagClass": "kt-nobackshift",
        "whyNotTR": ""
      },
      {
        "en": "Don't you knows that it often snows in the mountains in winter?",
        "pron": "dount yuu nouz det it OOfın snouz in dı MAUNtınz in VİNtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Don't' yardımcı fiili varken ana fiil ('know') '-s' takısı almaz, yalın kalır."
      }
    ],
    "expTR": "Ana fiil Geniş Zamanda ('Don't you know') olduğunda ve her kış tekrarlanan genel bir doğa olayı anlatıldığında zaman kayması yapılmaz; 'snows' korunur.",
    "expEN": "When the main verb is in the Present Simple ('Don't you know') and describes a regular seasonal fact, no backshift occurs and 'snows' is kept.",
    "expUA": "Коли головне дієслово вжито в теперішньому часі ('Don't you know') і йдеться про регулярне природне явище, зсув часів не відбувається і 'snows' зберігається."
  },
/* ==========================================================================
     A1 — PAKET 10 (SORULAR: 46 - 50 / 450) — 28-sequence-of-tenses-backshift-questions.js
     ========================================================================== */
  ,{
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "category": "Zaman Kayması - Olumlu Cümle (is -> was)",
    "tr": "Çorbanın çok sıcak olduğunu fark ettim.",
    "ua": "Я помі́тив, що суп був ду́же гаря́чим.",
    "uaPron": "ya poMİtıv, şço sup buv DUje haRYAçım",
    "correctIndex": 2,
    "options": [
      {
        "en": "I noticed that the soup is very hot.",
        "pron": "ay NOUtıst det dı suup iz VEri hat",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana fiil ('noticed') geçmiş zaman olduğu için yan cümlede Geniş Zaman ('is') yerine Geçmiş Zaman ('was') kullanılmalıdır."
      },
      {
        "en": "I noticed that the soup were very hot.",
        "pron": "ay NOUtıst det dı suup vör VEri hat",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sayılamayan tekil isim ('the soup') ile 'were' değil 'was' yardımcı fiili kullanılır."
      },
      {
        "en": "I noticed that the soup was very hot.",
        "pron": "ay NOUtıst det dı suup vaz VEri hat",
        "tag": "Tense Backshift",
        "tagClass": "kt-backshift",
        "whyNotTR": ""
      },
      {
        "en": "I noticed that was the soup very hot.",
        "pron": "ay NOUtıst det vaz dı suup VEri hat",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Düz yan cümlede devrik soru sırası kullanılmaz; özne ('the soup') fiilden ('was') önce gelmelidir."
      },
      {
        "en": "I noticed that the soup will be hot.",
        "pron": "ay NOUtıst det dı suup vil bii hat",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmişte fark edilen mevcut bir durum aktarılırken gelecek zaman ('will be') kullanılmaz."
      }
    ],
    "expTR": "Ana fiil 'noticed' geçmiş zamanda olduğunda yan cümledeki 'is' fiili bir derece geçmişe kayarak 'was' olur.",
    "expEN": "When the main verb 'noticed' is in the past tense, 'is' in the subordinate clause shifts back to 'was'.",
    "expUA": "Коли головне дієслово 'noticed' стоїть у минулому часі, 'is' у підрядному реченні змінюється на 'was'."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "category": "Zaman ve Yer Zarfları - Olumsuz Cümle (here -> there)",
    "tr": "Sarı taksinin orada olmadığını fark etti.",
    "ua": "Вона́ помі́тила, що жо́втого таксі́ не було́ там.",
    "uaPron": "voNA poMİtıla, şço JOVtoho takSİ ne buLO tam",
    "correctIndex": 4,
    "options": [
      {
        "en": "She noticed that the yellow taxi isn't here.",
        "pron": "şii NOUtıst det dı YElou TEKsi İzınt hiır",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana fiil ('noticed') geçmiş zaman olduğu için hem 'wasn't' hem de 'there' dönüşümü uygulanmalıdır."
      },
      {
        "en": "She noticed that the yellow taxi wasn't here.",
        "pron": "şii NOUtıst det dı YElou TEKsi VAzınt hiır",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş zaman aktarımında yakını gösteren 'here' yer zarfı geçmiş referansa uyarlanarak 'there' olur."
      },
      {
        "en": "She noticed that wasn't the yellow taxi there.",
        "pron": "şii NOUtıst det VAzınt dı YElou TEKsi deır",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumsuz düz yan cümlede 'wasn't' yardımcı fiili öznenin ('the yellow taxi') önüne getirilmez."
      },
      {
        "en": "She noticed that the yellow taxi weren't there.",
        "pron": "şii NOUtıst det dı YElou TEKsi VÖRNT deır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Tekil isim ('the yellow taxi') ile 'weren't' değil 'wasn't' yardımcı fiili kullanılır."
      },
      {
        "en": "She noticed that the yellow taxi wasn't there.",
        "pron": "şii NOUtıst det dı YElou TEKsi VAzınt deır",
        "tag": "Time & Place Shift",
        "tagClass": "kt-shift",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmiş zamanlı 'noticed' fiilinden sonra 'isn't -> wasn't' kaymasıyla birlikte 'here' yer zarfı 'there' olarak değişir.",
    "expEN": "After the past verb 'noticed', 'isn't' shifts to 'wasn't' and 'here' changes to 'there'.",
    "expUA": "Після дієслова 'noticed' у минулому часі 'isn't' змінюється на 'wasn't', а 'here' — на 'there'."
  },
  {
    "level": "A1",
    "sentenceType": "NO_BACKSHIFT",
    "category": "Kayma Olmayan İstisnalar - Yes/No Sorusu (Present Ana Fiil: Do... know)",
    "tr": "Buzun suda eridiğini biliyor musun?",
    "ua": "Ти зна́єш, що лід та́не у воді́?",
    "uaPron": "tı ZNAyeş, şço lid TAne u voDİ",
    "correctIndex": 0,
    "options": [
      {
        "en": "Do you know that ice melts in water?",
        "pron": "duu yuu nou det ays melts in VOOtır",
        "tag": "No Backshift",
        "tagClass": "kt-nobackshift",
        "whyNotTR": ""
      },
      {
        "en": "Do you know that ice melted in water?",
        "pron": "duu yuu nou det ays MELtıd in VOOtır",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem ana soru Geniş Zamanda ('Do you know') sorulduğu hem de genel bir doğa gerçeği anlatıldığı için 'melts' korunur."
      },
      {
        "en": "Do you know that ice melt in water?",
        "pron": "duu yuu nou det ays melt in VOOtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Sayılamayan tekil isim ('ice') ile Geniş Zamanda fiile '-s' takısı eklenmelidir ('melts')."
      },
      {
        "en": "You know that ice melts in water?",
        "pron": "yuu nou det ays melts in VOOtır",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Kurallı Yes/No soru cümlesi için cümle başında 'Do' yardımcı fiili ('Do you know...') yer almalıdır."
      },
      {
        "en": "Do you knows that ice melts in water?",
        "pron": "duu yuu nouz det ays melts in VOOtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Do' yardımcı fiili varken ana fiil ('know') '-s' takısı almaz, yalın kalır."
      }
    ],
    "expTR": "Ana fiil Geniş Zamanda ('Do you know') olduğunda ve genel bir doğa gerçeği ifade edildiğinde zaman kayması yapılmaz; 'melts' korunur.",
    "expEN": "When the main verb is in the Present Simple ('Do you know') and expresses a general truth, no backshift occurs and 'melts' is kept.",
    "expUA": "Коли головне дієслово вжито в теперішньому часі ('Do you know') і йдеться про загальний факт, зсув часів не відбувається і 'melts' зберігається."
  },
  {
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "category": "Zaman Kayması - Wh- Sorusu (will -> would)",
    "tr": "Neden onun erken geleceğini sandın?",
    "ua": "Чому́ ти поду́мав, що він при́йде ра́но?",
    "uaPron": "çoMU tı poDUmav, şço vin PRIYde RAno",
    "correctIndex": 3,
    "options": [
      {
        "en": "Why did you think he will come early?",
        "pron": "vay did yuu θingk hii vil kam ÖRli",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana soru ('Why did you think') geçmiş zamanda olduğu için gelecek bildiren 'will' yerine 'would' kullanılmalıdır."
      },
      {
        "en": "Why did you think he would came early?",
        "pron": "vay did yuu θingk hii vud keym ÖRli",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'would' modal fiilinden sonra gelen esas fiil 2. hâlde ('came') değil yalın hâlde ('come') kalmalıdır."
      },
      {
        "en": "Why you thought he would come early?",
        "pron": "vay yuu θoot hii vud kam ÖRli",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Kurallı Wh- soru cümlesinde özneden ('you') önce 'did' yardımcı fiili ('Why did you think') yer almalıdır."
      },
      {
        "en": "Why did you think he would come early?",
        "pron": "vay did yuu θingk hii vud kam ÖRli",
        "tag": "Tense Backshift",
        "tagClass": "kt-backshift",
        "whyNotTR": ""
      },
      {
        "en": "Why did you think would he come early?",
        "pron": "vay did yuu θingk vud hii kam ÖRli",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru devrikliği yalnızca ana cümlede ('did you think') yapılır; yan cümle düz sırada ('he would come') kurulur."
      }
    ],
    "expTR": "Geçmiş zamanlı 'Why did you think' sorusundan sonra gelecek beklentisi bildiren 'will' yardımcı fiili bir derece geçmişe kayarak 'would' ('would come') olur.",
    "expEN": "After the past question 'Why did you think', 'will' shifts back to 'would' ('would come').",
    "expUA": "Після питання в минулому часі 'Why did you think' дієслово 'will' змінюється на 'would' ('would come')."
  },
  {
    "level": "A1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "category": "Zaman ve Yer Zarfları - Olumsuz Soru (today -> that day)",
    "tr": "O gün dükkanın kapandığını bilmiyor muydun?",
    "ua": "Хіба́ ти не знав, що магази́н зачини́вся того́ дня?",
    "uaPron": "hiBA tı ne znav, şço mahaZIN zaçıNIVsya toHO dnya",
    "correctIndex": 1,
    "options": [
      {
        "en": "Didn't you know the shop closes today?",
        "pron": "Dİdınt yuu nou dı şap KLOUzız tıDEY",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Ana soru ('Didn't you know') geçmiş zamanda olduğu için hem 'closed' hem de 'that day' dönüşümü uygulanmalıdır."
      },
      {
        "en": "Didn't you know the shop closed that day?",
        "pron": "Dİdınt yuu nou dı şap klouzd det dey",
        "tag": "Time & Place Shift",
        "tagClass": "kt-shift",
        "whyNotTR": ""
      },
      {
        "en": "Didn't you know the shop closed today?",
        "pron": "Dİdınt yuu nou dı şap klouzd tıDEY",
        "tag": "Bağlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş zaman aktarımında 'today' zaman zarfı geçmiş referansa uyarlanarak 'that day' olarak değişmelidir."
      },
      {
        "en": "Didn't you knew the shop closed that day?",
        "pron": "Dİdınt yuu nyuu dı şap klouzd det dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Didn't' yardımcı fiili varken ana fiil 2. hâlde ('knew') değil yalın hâlde ('know') kalmalıdır."
      },
      {
        "en": "Didn't you know did the shop close then?",
        "pron": "Dİdınt yuu nou did dı şap klouz den",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru devrikliği yalnızca ana cümlede ('Didn't you know') yapılır; yan cümle düz sırada ('the shop closed') kurulur."
      }
    ],
    "expTR": "Geçmiş zamanlı olumsuz soru ('Didn't you know') sonrasında 'closes -> closed' kaymasıyla birlikte 'today' zarfı 'that day' şekline dönüşür.",
    "expEN": "After the past negative question 'Didn't you know', 'closes' shifts to 'closed' and 'today' changes to 'that day'.",
    "expUA": "Після заперечного питання 'Didn't you know' у минулому часі 'closes' змінюється на 'closed', а 'today' — на 'that day'."
  }
];