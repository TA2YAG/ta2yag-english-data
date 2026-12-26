const QPA_QUESTION_BANK = [
  {
    "level": "A1",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Nothing + Tekil Olumlu Fiil (Ev Eşyaları)",
    "tr": "Masanın üzerinde hiçbir şey yok.",
    "ua": "На столі́ нічо́го нема́є.",
    "uaPron": "na stoLİ niÇOho neMAye",
    "correctIndex": 2,
    "options": [
      {
        "en": "Nothing isn't on the table.",
        "pron": "NAθing İzınt on dı TEYbıl",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nothing' zaten olumsuz anlam taşır; yanına tekrar 'isn't' getirilerek çift olumsuzluk yapılmaz."
      },
      {
        "en": "Nothing are on the table.",
        "pron": "NAθing aar on dı TEYbıl",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Nothing' belgisiz zamiri daima tekil fiil ('is') alır; çoğul 'are' kullanılamaz."
      },
      {
        "en": "Nothing is on the table.",
        "pron": "NAθing iz on dı TEYbıl",
        "tag": "Nothing + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Nothings is on the table.",
        "pron": "NAθingz iz on dı TEYbıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Belgisiz zamir olan 'nothing' kelimesine çoğul '-s' takısı getirilmez."
      },
      {
        "en": "Nothing were on the table.",
        "pron": "NAθing vöör on dı TEYbıl",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Nothing' tekil özne kabul edilir; çoğul yardımcı fiil ('were') ile kullanılamaz."
      }
    ],
    "expTR": "'Nothing' belgisiz zamiri hem kendi başına olumsuzluk verir ('isn't' almaz) hem de daima tekil fiil ('is') ile kullanılır.",
    "expEN": "'Nothing' is already negative (no 'isn't') and always takes a singular verb ('is').",
    "expUA": "Займенник 'nothing' вже має заперечне значення (без 'isn't') і вимагає дієслова в однині ('is')."
  },
  {
    "level": "A1",
    "sentenceType": "PAIR_WORDS",
    "category": "Either ... or + Yakın Özne Uyumu (Ev ve Aile)",
    "tr": "Ya erkek kardeşim ya da kız kardeşim yemek pişirir.",
    "ua": "Або́ мій брат, або́ моя́ сестра́ готу́є ї́жу.",
    "uaPron": "aBO miy brat, aBO moYA sesTRA hoTUye Yİju",
    "correctIndex": 0,
    "options": [
      {
        "en": "Either my brother or my sister cooks.",
        "pron": "İİdır may BRAdır or may SİStır kuks",
        "tag": "Either ... or",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Either my brother or my sister cook.",
        "pron": "İİdır may BRAdır or may SİStır kuk",
        "tag": "Yakın Özne Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either ... or / Neither ... nor' Yakın Özne Uyumu Hatası: Fiile en yakın özne 'my sister' (tekil) olduğu için Geniş Zamanda fiile '-s' eklenmelidir ('cooks')."
      },
      {
        "en": "Either my brother and my sister cooks.",
        "pron": "İİdır may BRAdır end may SİStır kuks",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil her zaman 'or' ile eşleşir."
      },
      {
        "en": "Both my brother or my sister cooks.",
        "pron": "bouθ may BRAdır or may SİStır kuks",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı 'or' ile kullanılamaz; 'either ... or' gerekir."
      },
      {
        "en": "Either my brother nor my sister cooks.",
        "pron": "İİdır may BRAdır nor may SİStır kuks",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' ile 'nor' birlikte kullanılmaz; olumlu seçim için 'either ... or' eşleşmesi korunmalıdır."
      }
    ],
    "expTR": "'Either ... or' kalıbında fiil kendisine en yakın özneye ('my sister' = tekil) göre çekimlenir ve '-s' alır ('cooks').",
    "expEN": "With 'either ... or', the verb agrees with the closest subject ('my sister' = singular) and takes '-s' ('cooks').",
    "expUA": "У конструкції 'either ... or' дієслово узгоджується з найближчим підметом ('my sister' — однина): 'cooks'."
  },
  {
    "level": "A1",
    "sentenceType": "ALL_EVERY",
    "category": "All + Çoğul İsim + Çoğul Fiil (Park Ortamı)",
    "tr": "Parktaki tüm köpekler koşar.",
    "ua": "Усі́ соба́ки в па́рку бі́гають.",
    "uaPron": "uSİ soBAkı v PARku Bİhayut",
    "correctIndex": 4,
    "options": [
      {
        "en": "All the dogs in the park runs.",
        "pron": "ool dı doogz in dı paark ranz",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'All the dogs' çoğul bir öznedir; Geniş Zamanda fiil '-s' almaz ('run')."
      },
      {
        "en": "Every the dogs in the park run.",
        "pron": "EVri dı doogz in dı paark ran",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every' kelimesinden sonra 'the' ve çoğul isim ('dogs') getirilemez."
      },
      {
        "en": "All the dog in the park run.",
        "pron": "ool dı doog in dı paark ran",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Sayılabilir isimlerle 'All' kullanıldığında isim çoğul ('dogs') olmalıdır."
      },
      {
        "en": "Each dogs in the park runs.",
        "pron": "iiç doogz in dı paark ranz",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra çoğul isim ('dogs') kullanılamaz."
      },
      {
        "en": "All the dogs in the park run.",
        "pron": "ool dı doogz in dı paark ran",
        "tag": "All + Çoğul Fiil",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      }
    ],
    "expTR": "'All + çoğul isim' ('All the dogs') çoğul bir özne oluşturur ve Geniş Zamanda yalın çoğul fiil ('run') alır.",
    "expEN": "'All + plural noun' ('All the dogs') forms a plural subject and takes the plural verb ('run').",
    "expUA": "'All + іменник у множині' ('All the dogs') вимагає дієслова у множині ('run')."
  },
  {
    "level": "A1",
    "sentenceType": "PAIR_WORDS",
    "category": "Wh- Sorusu - Which of the two + Tekil Fiil (Meslekler)",
    "tr": "İki doktordan hangisi çalışıyor?",
    "ua": "Яки́й із двох лікарі́в працю́є?",
    "uaPron": "yaKIY iz dvoh likaRİV praTSYUye",
    "correctIndex": 1,
    "options": [
      {
        "en": "Which of the two doctors work?",
        "pron": "viç ov dı tuu DAKtırz vöörk",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Which of the two + çoğul isim' yapısı iki seçenekten tek bir tanesini sorduğu için tekil fiil ('works') alır."
      },
      {
        "en": "Which of the two doctors works?",
        "pron": "viç ov dı tuu DAKtırz vöörks",
        "tag": "Which of the two (Tekil)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Which of the two doctor works?",
        "pron": "viç ov dı tuu DAKtır vöörks",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'the two' ifadesinden sonra gelen isim çoğul ('doctors') olmalıdır."
      },
      {
        "en": "Which of the two doctors are working?",
        "pron": "viç ov dı tuu DAKtırz aar VÖÖRking",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Which of the two' tekil özne kabul edildiği için çoğul 'are' yardımcı fiiliyle kullanılamaz."
      },
      {
        "en": "Which of the two doctors does works?",
        "pron": "viç ov dı tuu DAKtırz daz vöörks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Which' özneyi sorduğunda araya 'does' yardımcı fiili girmez; doğrudan '-s' takılı fiil ('works') gelir."
      }
    ],
    "expTR": "'Which of the two + çoğul isim' kalıbı iki kişiden tek bir tanesini sorduğu için fiil tekil ('works') çekimlenir.",
    "expEN": "'Which of the two + plural noun' asks about one single person out of two, so it takes a singular verb ('works').",
    "expUA": "Конструкція 'Which of the two + множина' запитує про одну особу з двох, тому дієслово стоїть в однині ('works')."
  },
  {
    "level": "A1",
    "sentenceType": "ALL_EVERY",
    "category": "Every + Tekil İsim + Geçmiş Zaman (Okul ve Zaman)",
    "tr": "Dün akşam her öğrenci bir kitap okudu.",
    "ua": "Учо́ра вве́чері ко́жен студе́нт чита́в кни́гу.",
    "uaPron": "uÇOra VVEçeri KOjen stuDENT çıTAV KNIhu",
    "correctIndex": 3,
    "options": [
      {
        "en": "Every students read a book yesterday evening.",
        "pron": "EVri STUUdınts red ı buk YEStırdey İİVning",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every' kelimesinden sonra çoğul isim ('students') gelmez; tekil ('student') olmalıdır."
      },
      {
        "en": "Each students read a book yesterday evening.",
        "pron": "iiç STUUdınts red ı buk YEStırdey İİVning",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra çoğul 'students' kullanılamaz."
      },
      {
        "en": "Every student reads a book yesterday evening.",
        "pron": "EVri STUUdınt riidz ı buk YEStırdey İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'yesterday evening' geçmiş zaman bildirdiği için Geniş Zaman ('reads') değil Geçmiş Zaman ('read') kullanılır."
      },
      {
        "en": "Every student read a book yesterday evening.",
        "pron": "EVri STUUdınt red ı buk YEStırdey İİVning",
        "tag": "Every + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "All student read a book yesterday evening.",
        "pron": "ool STUUdınt red ı buk YEStırdey İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' sayılabilir tekil isim ('student') ile değil çoğul isimle ('All students') kullanılır."
      }
    ],
    "expTR": "'Every' kelimesinden sonra her zaman tekil sayılabilir isim ('student') gelir; 'read' fiilinin 2. hâli de aynı yazılır ama 'red' şeklinde okunur.",
    "expEN": "'Every' is always followed by a singular countable noun ('student'), and the past form of 'read' is pronounced 'red'.",
    "expUA": "Після 'every' завжди стоїть іменник в однині ('student'), а минулий час 'read' вимовляється як 'red'."
  },
  {
    "level": "A1",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Everybody + Tekil Fiil (Sınıf Ortamı)",
    "tr": "Sınıftaki herkes kitabı seviyor.",
    "ua": "Усі́ в кла́сі лю́блять цю кни́гу.",
    "uaPron": "uSİ v KLAsi LYUblyat tsyu KNIhu",
    "correctIndex": 0,
    "options": [
      {
        "en": "Everybody in the class likes the book.",
        "pron": "EVribadi in dı kles layks dı buk",
        "tag": "Everybody + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Everybody in the class like the book.",
        "pron": "EVribadi in dı kles layk dı buk",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everybody' belgisiz zamiri tekil kabul edilir; Geniş Zamanda fiile '-s' takısı eklenmelidir ('likes')."
      },
      {
        "en": "Everybody in the class are liking the book.",
        "pron": "EVribadi in dı kles aar LAYking dı buk",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everybody' tekil özne olduğu için çoğul 'are' yardımcı fiiliyle kullanılamaz."
      },
      {
        "en": "Everybodys in the class likes the book.",
        "pron": "EVribadiz in dı kles layks dı buk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Belgisiz zamir olan 'everybody' kelimesine çoğul '-s' takısı getirilmez."
      },
      {
        "en": "Nobody in the class doesn't like the book.",
        "pron": "NOUbadi in dı kles DAZınt layk dı buk",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' zaten olumsuz olduğu için tekrar 'doesn't' eklenmez."
      }
    ],
    "expTR": "'Everybody' belgisiz zamiri İngilizcede tekil özne sayılır ve Geniş Zamanda fiile '-s' alır ('likes').",
    "expEN": "'Everybody' is treated as a singular subject in English and takes '-s' in the Present Simple ('likes').",
    "expUA": "Займенник 'everybody' в англійській мові вживається в однині та вимагає закінчення '-s' ('likes')."
  },
  {
    "level": "A1",
    "sentenceType": "PAIR_WORDS",
    "category": "Both ... and + Çoğul Fiil Uyumu (Ev ve Aile)",
    "tr": "Hem annem hem de babam yemek pişirir.",
    "ua": "І моя́ ма́ма, і мій та́то готу́ють ї́жу.",
    "uaPron": "i moYA MAma, i miy TAto hoTUyut Yİju",
    "correctIndex": 3,
    "options": [
      {
        "en": "Both my mother or my father cook.",
        "pron": "bouθ may MAdır or may FAdır kuk",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı yalnızca 'and' ile eşleşir ('both ... and'); 'or' kullanılamaz."
      },
      {
        "en": "Both my mother and my father cooks.",
        "pron": "bouθ may MAdır end may FAdır kuks",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... and' yapısı iki kişiyi birleştirdiği için özne çoğul olur ve fiil '-s' almaz ('cook')."
      },
      {
        "en": "Either my mother and my father cook.",
        "pron": "İİdır may MAdır end may FAdır kuk",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil 'or' ile kullanılır."
      },
      {
        "en": "Both my mother and my father cook.",
        "pron": "bouθ may MAdır end may FAdır kuk",
        "tag": "Both ... and (Çoğul)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Neither my mother nor my father don't cook.",
        "pron": "Nİİdır may MAdır nor may FAdır dount kuk",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'don't cook' şeklinde olumsuz yapılmaz."
      }
    ],
    "expTR": "'Both ... and' (hem ... hem de) kalıbı iki kişiyi birleştirdiği için daima çoğul fiil ('cook') ile kullanılır.",
    "expEN": "The pair 'both ... and' joins two subjects and always takes a plural verb ('cook').",
    "expUA": "Парний сполучник 'both ... and' об'єднує два підмети і завжди вимагає дієслова у множині ('cook')."
  },
  {
    "level": "A1",
    "sentenceType": "ALL_EVERY",
    "category": "Every + Tekil İsim ve Tekil Fiil (Okul Eşyaları)",
    "tr": "Bugün her öğrencinin bir kalemi var.",
    "ua": "Сього́дні ко́жен студе́нт ма́є ру́чку.",
    "uaPron": "syoHODni KOjen stuDENT MAye RUÇku",
    "correctIndex": 1,
    "options": [
      {
        "en": "Every students have a pen today.",
        "pron": "EVri STUUdınts hev ı pen tuDEY",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every' kelimesinden sonra çoğul isim ('students') ve çoğul fiil ('have') gelmez."
      },
      {
        "en": "Every student has a pen today.",
        "pron": "EVri STUUdınt hez ı pen tuDEY",
        "tag": "Every + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "Every student have a pen today.",
        "pron": "EVri STUUdınt hev ı pen tuDEY",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every student' tekil özne olduğu için 'have' değil 'has' kullanılmalıdır."
      },
      {
        "en": "Each students has a pen today.",
        "pron": "iiç STUUdınts hez ı pen tuDEY",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra isim mutlaka tekil ('student') olmalıdır."
      },
      {
        "en": "All student has a pen today.",
        "pron": "ool STUUdınt hez ı pen tuDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' sayılabilir tekil isim ('student') ile değil çoğul isimle ('All students have') kullanılır."
      }
    ],
    "expTR": "'Every' her zaman tekil sayılabilir isim ('student') ve tekil fiil ('has') ile kullanılır.",
    "expEN": "'Every' is always followed by a singular countable noun ('student') and a singular verb ('has').",
    "expUA": "Після 'every' завжди стоїть злічуваний іменник в однині ('student') та дієслово в однині ('has')."
  },
  {
    "level": "A1",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Nobody + Tekil Olumlu Fiil (Mutfak)",
    "tr": "Bugün mutfakta hiç kimse çay içmiyor.",
    "ua": "Сього́дні ніхто́ на ку́хні не п'є чай.",
    "uaPron": "syoHODni nihTO na KUHni ne pye çay",
    "correctIndex": 4,
    "options": [
      {
        "en": "Nobody in the kitchen doesn't drink tea today.",
        "pron": "NOUbadi in dı Kİçın DAZınt drink tii tuDEY",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' zaten olumsuz anlam taşır; yanına tekrar 'doesn't' getirilmez."
      },
      {
        "en": "Nobody in the kitchen drink tea today.",
        "pron": "NOUbadi in dı Kİçın drink tii tuDEY",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Nobody' tekil özne sayılır; Geniş Zamanda fiile '-s' eklenmelidir ('drinks')."
      },
      {
        "en": "Nobody in the kitchen don't drink tea today.",
        "pron": "NOUbadi in dı Kİçın dount drink tii tuDEY",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' hem tekildir hem de olumsuz olduğu için 'don't' ile kullanılamaz."
      },
      {
        "en": "Nobody in the kitchen are drinking tea today.",
        "pron": "NOUbadi in dı Kİçın aar DRİNking tii tuDEY",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Nobody' tekil özne olduğu için çoğul 'are' ile kullanılamaz."
      },
      {
        "en": "Nobody in the kitchen drinks tea today.",
        "pron": "NOUbadi in dı Kİçın drinks tii tuDEY",
        "tag": "Nobody + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Nobody' belgisiz zamiri hem kendi başına olumsuzluk verir ('doesn't' almaz) hem de 3. tekil şahıs fiili ('drinks') alır.",
    "expEN": "'Nobody' is already negative (no 'doesn't') and takes a singular verb ('drinks').",
    "expUA": "Займенник 'nobody' вже містить заперечення (без 'doesn't') і вимагає дієслова в однині ('drinks')."
  },
  {
    "level": "A1",
    "sentenceType": "PAIR_WORDS",
    "category": "Neither ... nor + Yakın Özne Uyumu (Kardeşler)",
    "tr": "Ne kız kardeşim ne de erkek kardeşim bekliyor.",
    "ua": "Ні моя́ сестра́, ні мій брат не чека́ють.",
    "uaPron": "ni moYA sesTRA, ni miy brat ne çeKAyut",
    "correctIndex": 2,
    "options": [
      {
        "en": "Neither my sister nor my brother wait.",
        "pron": "Nİİdır may SİStır nor may BRAdır veyt",
        "tag": "Yakın Özne Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either ... or / Neither ... nor' Yakın Özne Uyumu Hatası: Fiile en yakın özne 'my brother' (tekil) olduğu için fiile '-s' eklenmelidir ('waits')."
      },
      {
        "en": "Neither my sister or my brother waits.",
        "pron": "Nİİdır may SİStır or may BRAdır veyts",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither' bağlacı 'or' ile değil her zaman 'nor' ile eşleşir ('neither ... nor')."
      },
      {
        "en": "Neither my sister nor my brother waits.",
        "pron": "Nİİdır may SİStır nor may BRAdır veyts",
        "tag": "Neither ... nor",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Neither my sister nor my brother doesn't wait.",
        "pron": "Nİİdır may SİStır nor may BRAdır DAZınt veyt",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'doesn't wait' şeklinde olumsuz yapılmaz."
      },
      {
        "en": "Either my sister nor my brother waits.",
        "pron": "İİdır may SİStır nor may BRAdır veyts",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' ile 'nor' birlikte kullanılamaz; olumsuz eşleşme için 'neither ... nor' gerekir."
      }
    ],
    "expTR": "'Neither ... nor' yapısında fiil en yakın özneye ('my brother' = tekil) uyar ve olumlu tekil formda ('waits') yazılır.",
    "expEN": "With 'neither ... nor', the verb agrees with the closest subject ('my brother' = singular) and stays positive ('waits').",
    "expUA": "У конструкції 'neither ... nor' дієслово узгоджується з найближчим підметом ('my brother' — однина): 'waits'."
  },
  {
    "level": "A1",
    "sentenceType": "ALL_EVERY",
    "category": "Each + Tekil İsim ve Tekil Fiil (Günlük Beslenme)",
    "tr": "Her çocuk her gün bir elma yer.",
    "ua": "Ко́жна дити́на їсть я́блуко щодня́.",
    "uaPron": "KOJna dıTIna yist YABluko şçoDNYA",
    "correctIndex": 1,
    "options": [
      {
        "en": "Each children eat an apple every day.",
        "pron": "iiç ÇİLdrın iit en Epıl EVri dey",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra çoğul isim ('children') ve çoğul fiil ('eat') gelmez; tekil ('child eats') olmalıdır."
      },
      {
        "en": "Each child eats an apple every day.",
        "pron": "iiç çayld iits en Epıl EVri dey",
        "tag": "Each + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "Each child eat an apple every day.",
        "pron": "iiç çayld iit en Epıl EVri dey",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each child' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı eklenmelidir ('eats')."
      },
      {
        "en": "Each children eats an apple every day.",
        "pron": "iiç ÇİLdrın iits en Epıl EVri dey",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kendisinden hemen sonra tekil sayılabilir isim ('child') alır."
      },
      {
        "en": "All child eats an apple every day.",
        "pron": "ool çayld iits en Epıl EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' kelimesi sayılabilir tekil isim ('child') ile değil çoğul isimle ('All children eat') kullanılır."
      }
    ],
    "expTR": "'Each' (her bir) kelimesinden sonra mutlaka tekil sayılabilir isim ('child') ve tekil fiil ('eats') gelir.",
    "expEN": "'Each' is always followed by a singular countable noun ('child') and a singular verb ('eats').",
    "expUA": "Після 'each' завжди стоїть злічуваний іменник в однині ('child') та дієслово в однині ('eats')."
  },
  {
    "level": "A1",
    "sentenceType": "PAIR_WORDS",
    "category": "Neither of + Tekil Olumlu Fiil Uyumu (Ulaşım)",
    "tr": "İki otobüsten hiçbiri bugün gelmiyor.",
    "ua": "Жо́ден із двох авто́бусів сього́дні не прихо́дить.",
    "uaPron": "JOden iz dvoh avTObusiv syoHODni ne prıHOdıt",
    "correctIndex": 4,
    "options": [
      {
        "en": "Neither of the two buses doesn't come today.",
        "pron": "Nİİdır ov dı tuu BAsız DAZınt kam tuDEY",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither' zaten olumsuz anlam taşır; yanına tekrar 'doesn't' getirilerek çift olumsuzluk yapılmaz."
      },
      {
        "en": "Neither of the two buses come today.",
        "pron": "Nİİdır ov dı tuu BAsız kam tuDEY",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither of the two + çoğul isim' yapısı iki seçenekten hiçbiri anlamında tekil fiil ('comes') alır."
      },
      {
        "en": "Neither of the two buses don't come today.",
        "pron": "Nİİdır ov dı tuu BAsız dount kam tuDEY",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither' kelimesinin bulunduğu cümlede 'don't' olumsuz yardımcı fiili kullanılamaz."
      },
      {
        "en": "Neither of the two bus comes today.",
        "pron": "Nİİdır ov dı tuu bas kamz tuDEY",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'the two' ifadesinden sonra gelen isim çoğul ('buses') olmalıdır."
      },
      {
        "en": "Neither of the two buses comes today.",
        "pron": "Nİİdır ov dı tuu BAsız kamz tuDEY",
        "tag": "Neither of + Tekil Fiil",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Neither of the two + çoğul isim' yapısı kendi içinde olumsuz olduğu için fiil olumlu ve tekil çekimlenir ('comes').",
    "expEN": "'Neither of the two + plural noun' is already negative, so it takes a positive singular verb ('comes').",
    "expUA": "Конструкція 'Neither of the two + множина' вже має заперечне значення, тому дієслово вживається у стверджувальній формі однини ('comes')."
  },
  {
    "level": "A1",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Someone + Tekil Fiil (Ev Ortamı)",
    "tr": "Odadaki birisi pencereyi açıyor.",
    "ua": "Хтось у кімна́ті відчиня́є вікно́.",
    "uaPron": "htos u kimNAti vidçıNYAye vikNO",
    "correctIndex": 0,
    "options": [
      {
        "en": "Someone in the room opens the window.",
        "pron": "SAMvan in dı ruum OUpınz dı VİNdou",
        "tag": "Someone + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Someone in the room open the window.",
        "pron": "SAMvan in dı ruum OUpın dı VİNdou",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Someone' belgisiz zamiri tekil kabul edilir; Geniş Zamanda fiile '-s' takısı eklenmelidir ('opens')."
      },
      {
        "en": "Someone in the room are opening the window.",
        "pron": "SAMvan in dı ruum aar OUpıning dı VİNdou",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Someone' tekil özne olduğu için çoğul 'are' yardımcı fiiliyle kullanılamaz."
      },
      {
        "en": "Someones in the room opens the window.",
        "pron": "SAMvanz in dı ruum OUpınz dı VİNdou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Belgisiz zamir olan 'someone' kelimesine çoğul '-s' takısı getirilmez."
      },
      {
        "en": "Nobody in the room doesn't open the window.",
        "pron": "NOUbadi in dı ruum DAZınt OUpın dı VİNdou",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' zaten olumsuz olduğu için tekrar 'doesn't' eklenmez."
      }
    ],
    "expTR": "'Someone' belgisiz zamiri İngilizcede 3. tekil şahıs gibi çekimlenir ve Geniş Zamanda fiile '-s' alır ('opens').",
    "expEN": "'Someone' acts as a third-person singular subject and takes '-s' in the Present Simple ('opens').",
    "expUA": "Займенник 'someone' узгоджується в третій особі однини та вимагає закінчення '-s' ('opens')."
  },
  {
    "level": "A1",
    "sentenceType": "ALL_EVERY",
    "category": "Wh- Sorusu + Every + Tekil İsim (Okul Ortamı)",
    "tr": "Her öğrencinin neden bir kitaba ihtiyacı var?",
    "ua": "Чому́ ко́жному студе́нтові потрі́бна кни́га?",
    "uaPron": "çoMU KOjnomu stuDENtovi potRİBna KNIha",
    "correctIndex": 3,
    "options": [
      {
        "en": "Why do every student need a book?",
        "pron": "vay duu EVri STUUdınt niid ı buk",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'every student' tekil bir özne olduğu için Geniş Zaman sorusunda 'do' değil 'does' kullanılır."
      },
      {
        "en": "Why does every students need a book?",
        "pron": "vay daz EVri STUUdınts niid ı buk",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'every' kelimesinden sonra çoğul 'students' değil tekil 'student' gelmelidir."
      },
      {
        "en": "Why does every student needs a book?",
        "pron": "vay daz EVri STUUdınt niidz ı buk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'does' yardımcı fiili varken ana fiil yalın kalır, '-s' almaz ('need')."
      },
      {
        "en": "Why does every student need a book?",
        "pron": "vay daz EVri STUUdınt niid ı buk",
        "tag": "Wh- + Every (Tekil)",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "Why are every student needing a book?",
        "pron": "vay aar EVri STUUdınt Nİİding ı buk",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'every student' tekil olduğu için 'are' kullanılamaz ve 'need' durum fiili '-ing' almaz."
      }
    ],
    "expTR": "'Every student' tekil özne sayıldığı için Wh- sorularında 'does' yardımcı fiili ve yalın fiil ('need') ile kullanılır.",
    "expEN": "Because 'every student' is singular, form Wh- questions with 'does' and the base verb ('need').",
    "expUA": "Оскільки 'every student' вживається в однині, у питанні використовується 'does' і початкова форма дієслова ('need')."
  },
  {
    "level": "A1",
    "sentenceType": "PAIR_WORDS",
    "category": "Both ... and + Çoğul Fiil Uyumu (Ev Hayvanları)",
    "tr": "Hem kedi hem de köpek uyuyor.",
    "ua": "І кіт, і соба́ка сплять.",
    "uaPron": "i kit, i soBAka splyat",
    "correctIndex": 2,
    "options": [
      {
        "en": "Both the cat or the dog sleep.",
        "pron": "bouθ dı ket or dı doog sliip",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı yalnızca 'and' ile eşleşir ('both ... and'); 'or' kullanılamaz."
      },
      {
        "en": "Both the cat and the dog sleeps.",
        "pron": "bouθ dı ket end dı doog sliips",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... and' yapısı iki canlıyı birleştirdiği için özne çoğul olur ve fiil '-s' almaz ('sleep')."
      },
      {
        "en": "Both the cat and the dog sleep.",
        "pron": "bouθ dı ket end dı doog sliip",
        "tag": "Both ... and (Çoğul)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Either the cat and the dog sleep.",
        "pron": "İİdır dı ket end dı doog sliip",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil 'or' ile kullanılır."
      },
      {
        "en": "Neither the cat nor the dog don't sleep.",
        "pron": "Nİİdır dı ket nor dı doog dount sliip",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'don't sleep' şeklinde olumsuz yapılmaz."
      }
    ],
    "expTR": "'Both ... and' (hem ... hem de) kalıbı iki özneyi birleştirdiği için daima çoğul fiil ('sleep') ile kullanılır.",
    "expEN": "The pair 'both ... and' joins two subjects and always takes a plural verb ('sleep').",
    "expUA": "Парний сполучник 'both ... and' об'єднує два підмети і завжди вимагає дієслова у множині ('sleep')."
  },
  {
    "level": "A1",
    "sentenceType": "PAIR_WORDS",
    "category": "Both ... and + Çoğul Fiil Uyumu (Uçuş Seçenekleri)",
    "tr": "Hem sabah uçuşu hem de akşam uçuşu bugün zamanında kalkıyor.",
    "ua": "І ра́нковий рейс, і вечі́рній рейс сього́дні виліта́ють вча́сно.",
    "uaPron": "i RANkovıy reys, i veÇİRniy reys syoHODni vıliTAyut VÇASno",
    "correctIndex": 0,
    "options": [
      {
        "en": "Both the morning flight and the evening flight leave on time today.",
        "pron": "bouθ dı MOORning flayt end dı İİVning flayt liiv on taym tuDEY",
        "tag": "Both ... and (Çoğul)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Both the morning flight or the evening flight leave on time today.",
        "pron": "bouθ dı MOORning flayt or dı İİVning flayt liiv on taym tuDEY",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both' bağlacı her zaman 'and' ile eşleşir ('both ... and'); 'both ... or' hatalı bir eşleşmedir."
      },
      {
        "en": "Both the morning flight and the evening flight leaves on time today.",
        "pron": "bouθ dı MOORning flayt end dı İİVning flayt liivz on taym tuDEY",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... and' yapısı iki öğeyi birleştirdiği için özne çoğul olur ve fiil '-s' almaz ('leave')."
      },
      {
        "en": "Either the morning flight and the evening flight leave on time today.",
        "pron": "İİdır dı MOORning flayt end dı İİVning flayt liiv on taym tuDEY",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' bağlacı 'and' ile değil 'or' ile kullanılır ('either ... or')."
      },
      {
        "en": "Both the morning flight and the evening flight is leaving on time today.",
        "pron": "bouθ dı MOORning flayt end dı İİVning flayt iz Lİİving on taym tuDEY",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Çoğul özne ile 'is' değil 'are' yardımcı fiili kullanılmalıdır."
      }
    ],
    "expTR": "'Both ... and' (hem ... hem de) kalıbı her zaman doğru eşleşmeli ve çoğul fiil ('leave') ile kullanılmalıdır.",
    "expEN": "The pair 'both ... and' always takes a plural verb ('leave') and never pairs with 'or'.",
    "expUA": "Парний сполучник 'both ... and' завжди вживається з дієсловом у множині ('leave')."
  },
  {
    "level": "A1",
    "sentenceType": "PAIR_WORDS",
    "category": "Neither of + Çift Olumsuzluk Tuzağı (Tren Biletleri)",
    "tr": "İki hızlı trenden hiçbiri doğrudan sahil kasabasına gitmiyor.",
    "ua": "Жо́ден із двох швидкісни́х по́тягів не ї́де пря́мо до прибере́жного місте́чка.",
    "uaPron": "JOden iz dvoh şvıdkısNIH POtyahiv ne Yİde PRYAmo do prıbeREJnoho misTEÇka",
    "correctIndex": 2,
    "options": [
      {
        "en": "Neither of the two express trains doesn't go directly to the coastal town.",
        "pron": "Nİİdır ov dı tuu iksPRES treynz DAZınt gou diREKTli tu dı KOUstıl taun",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither' zaten olumsuz anlam taşır; yanına tekrar 'doesn't' getirilerek çift olumsuzluk yapılamaz."
      },
      {
        "en": "Neither of the two express trains don't go directly to the coastal town.",
        "pron": "Nİİdır ov dı tuu iksPRES treynz dount gou diREKTli tu dı KOUstıl taun",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither' kelimesinin bulunduğu cümlede yardımcı fiil olumsuz ('don't') olamaz; fiil olumlu çekimlenir."
      },
      {
        "en": "Neither of the two express trains goes directly to the coastal town.",
        "pron": "Nİİdır ov dı tuu iksPRES treynz gouz diREKTli tu dı KOUstıl taun",
        "tag": "Neither (Doğru Kullanım)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Neither of the two express trains going directly to the coastal town.",
        "pron": "Nİİdır ov dı tuu iksPRES treynz GOUing diREKTli tu dı KOUstıl taun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede çekimli ana fiil eksiktir; Geniş Zamanda 'goes' kullanılmalıdır."
      },
      {
        "en": "Either of the two express trains goes directly to the coastal town.",
        "pron": "İİdır ov dı tuu iksPRES treynz gouz diREKTli tu dı KOUstıl taun",
        "tag": "Anlam Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' olumlu seçim ('ikisi de / herhangi biri') bildirir; 'hiçbiri' anlamı için 'Neither' gerekir."
      }
    ],
    "expTR": "'Neither of...' yapısı zaten olumsuz anlam verdiği için fiil olumlu ve tekil çekimlenir ('goes').",
    "expEN": "'Neither of...' is already negative, so use a positive singular verb ('goes') without 'doesn't'.",
    "expUA": "'Neither of...' вже має заперечне значення, тому дієслово вживається у стверджувальній формі однини ('goes')."
  },
  {
    "level": "A1",
    "sentenceType": "PAIR_WORDS",
    "category": "Either ... or + Wh- Sorusu (Kafe Siparişleri)",
    "tr": "Kafede kahvaltı için ya taze kruvasan ya da meyveli krep mi sipariş edelim?",
    "ua": "Нам замо́вити на сніда́нок у кафе́ або́ сві́жий круаса́н, або́ млинці́ з фру́ктами?",
    "uaPron": "nam zaMOvıtı na sniDAnok u kaFE aBO SVİjıy kruaSAN, aBO mlınTSİ z FRUKtamı",
    "correctIndex": 1,
    "options": [
      {
        "en": "Which should we order for breakfast at the cafe, either fresh croissants nor fruit pancakes?",
        "pron": "viç şud vii OORdır for BREKfıst et dı kaFEY, İİdır freş krıSANTS nor fruut PENkeyks",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' bağlacı 'nor' ile değil, her zaman 'or' ile eşleşir ('either ... or')."
      },
      {
        "en": "What should we order for breakfast at the cafe, either fresh croissants or fruit pancakes?",
        "pron": "vat şud vii OORdır for BREKfıst et dı kaFEY, İİdır freş krıSANTS or fruut PENkeyks",
        "tag": "Either ... or",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "What should we order for breakfast at the cafe, neither fresh croissants or fruit pancakes?",
        "pron": "vat şud vii OORdır for BREKfıst et dı kaFEY, Nİİdır freş krıSANTS or fruut PENkeyks",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither' kelimesi 'or' ile eşleşemez; ayrıca cümle olumlu iki seçenek sunmaktadır."
      },
      {
        "en": "What should we order for breakfast at the cafe, either fresh croissants and fruit pancakes?",
        "pron": "vat şud vii OORdır for BREKfıst et dı kaFEY, İİdır freş krıSANTS end fruut PENkeyks",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' bağlacı 'and' ile eşleşmez; 'ya ... ya da' anlamı için 'either ... or' kullanılır."
      },
      {
        "en": "What we should order for breakfast at the cafe, either fresh croissants or fruit pancakes?",
        "pron": "vat vii şud OORdır for BREKfıst et dı kaFEY, İİdır freş krıSANTS or fruut PENkeyks",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'should' yardımcı fiili özneden ('we') önce gelmelidir."
      }
    ],
    "expTR": "'Ya ... ya da' anlamındaki ikili seçimlerde 'either ... or' kalıbı bir arada kullanılır.",
    "expEN": "For 'either ... or' choices, always pair 'either' with 'or'.",
    "expUA": "Для вибору 'або ... або' завжди використовуйте точну пару 'either ... or'."
  },
  {
    "level": "A1",
    "sentenceType": "PAIR_WORDS",
    "category": "Neither ... nor + Yakın Özneye Uyum (Takım Arkadaşları)",
    "tr": "Ne takım kaptanı ne de oyuncular bu hafta sonu seyahat planını değiştirmek istiyor.",
    "ua": "Ні капіта́н кома́нди, ні гравці́ не хо́чуть змі́нювати план по́дорожі на цих вихідни́х.",
    "uaPron": "ni kapiTAN koMANdı, ni hravTSİ ne HOçut ZMİnyuvatı plan POdoroji na tsıh vıhidNIH",
    "correctIndex": 3,
    "options": [
      {
        "en": "Neither the team captain or the players want to change the trip plan this weekend.",
        "pron": "Nİİdır dı tiim KEPtın or dı PLEYırz vont tu çeync dı trip plen dis Vİİkend",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither' bağlacı her zaman 'nor' ile kullanılır ('neither ... nor'); 'or' getirilemez."
      },
      {
        "en": "Neither the team captain nor the players don't want to change the trip plan this weekend.",
        "pron": "Nİİdır dı tiim KEPtın nor dı PLEYırz dount vont tu çeync dı trip plen dis Vİİkend",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither ... nor' zaten olumsuz olduğu için fiil 'don't want' şeklinde olumsuz yapılmaz."
      },
      {
        "en": "Neither the team captain nor the players wants to change the trip plan this weekend.",
        "pron": "Nİİdır dı tiim KEPtın nor dı PLEYırz vonts tu çeync dı trip plen dis Vİİkend",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither ... nor' yapısında fiil kendisine en yakın özneye ('the players' = çoğul) uyar; bu yüzden 'want' olmalıdır."
      },
      {
        "en": "Neither the team captain nor the players want to change the trip plan this weekend.",
        "pron": "Nİİdır dı tiim KEPtın nor dı PLEYırz vont tu çeync dı trip plen dis Vİİkend",
        "tag": "Neither ... nor",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Both the team captain nor the players want to change the trip plan this weekend.",
        "pron": "bouθ dı tiim KEPtın nor dı PLEYırz vont tu çeync dı trip plen dis Vİİkend",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both' bağlacı 'nor' ile kullanılamaz; 'ne ... ne de' için 'neither ... nor' gerekir."
      }
    ],
    "expTR": "'Neither ... nor' yapısında fiil en yakın özneye ('the players' = çoğul) göre çekimlenir ve olumlu formda ('want') yazılır.",
    "expEN": "With 'neither ... nor', the verb agrees with the closest subject ('the players' = plural) and stays positive ('want').",
    "expUA": "У конструкції 'neither ... nor' дієслово узгоджується з найближчим підметом ('the players' — множина) і стоїть у стверджувальній формі ('want')."
  },
  {
    "level": "A1",
    "sentenceType": "PAIR_WORDS",
    "category": "Both of + Wh- Sorusu (Dostluk Buluşmaları)",
    "tr": "İki yakın arkadaşın neden bugün sahil kafesindeki buluşmaya geç kaldı?",
    "ua": "Чому́ оби́два твої́ бли́зькі дру́зі сього́дні запізни́лися на зу́стріч у прибере́жному кафе́?",
    "uaPron": "çoMU oBIdva tvoYİ BLIZki DRUzi syoHODni zapizNIlısya na ZUStriç u prıbeREJnomu kaFE",
    "correctIndex": 4,
    "options": [
      {
        "en": "Why was both of your close friends late for the meetup at the beach cafe today?",
        "pron": "vay vaz bouθ ov yor klous frendz leyt for dı MİİTap et dı biiç kaFEY tuDEY",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both of your close friends' iki kişiyi belirttiği için çoğuldur; 'was' değil 'were' kullanılmalıdır."
      },
      {
        "en": "Why did both of your close friends was late for the meetup at the beach cafe today?",
        "pron": "vay did bouθ ov yor klous frendz vaz leyt for dı MİİTap et dı biiç kaFEY tuDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'late' bir sıfat olduğu için 'to be' ('were') fiiliyle soru kurulur; 'did' ve 'was' birlikte kullanılmaz."
      },
      {
        "en": "Why both of your close friends were late for the meetup at the beach cafe today?",
        "pron": "vay bouθ ov yor klous frendz vöör leyt for dı MİİTap et dı biiç kaFEY tuDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'were' yardımcı fiili özneden önce gelmelidir."
      },
      {
        "en": "Why were both of your close friend late for the meetup at the beach cafe today?",
        "pron": "vay vöör bouθ ov yor klous frend leyt for dı MİİTap et dı biiç kaFEY tuDEY",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both of' ifadesinden sonra isim her zaman çoğul ('friends') olmalıdır."
      },
      {
        "en": "Why were both of your close friends late for the meetup at the beach cafe today?",
        "pron": "vay vöör bouθ ov yor klous frendz leyt for dı MİİTap et dı biiç kaFEY tuDEY",
        "tag": "Both of (Çoğul)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Both of + çoğul isim' (iki arkadaş) her zaman çoğul fiil ('were') ile kullanılır.",
    "expEN": "'Both of + plural noun' refers to two people and always takes a plural verb ('were').",
    "expUA": "'Both of + іменник у множині' завжди узгоджується з дієсловом у множині ('were')."
  },
  {
    "level": "A1",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Everyone + Tekil Fiil (Grup Gezisi)",
    "tr": "Tur otobüsündeki herkes kıyı gezisi konusunda heyecanlı.",
    "ua": "Усі́ в туристи́чному авто́бусі в за́хваті від берегово́ї по́дорожі.",
    "uaPron": "uSİ v turısTIçnomu avTObusi v ZAHvati vid berehoVOyi POdoroji",
    "correctIndex": 0,
    "options": [
      {
        "en": "Everyone on the tour bus is excited about the coastal trip.",
        "pron": "EVrivon on dı tuur bas iz ikSAYtıd ıBAUT dı KOUstıl trip",
        "tag": "Everyone + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Everyone on the tour bus are excited about the coastal trip.",
        "pron": "EVrivon on dı tuur bas aar ikSAYtıd ıBAUT dı KOUstıl trip",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone' (herkes) anlamca çoğul gibi görünse de İngilizcede her zaman tekil fiil ('is') alır; 'are' yanlıştır."
      },
      {
        "en": "Everyone on the tour bus were excited about the coastal trip.",
        "pron": "EVrivon on dı tuur bas vöör ikSAYtıd ıBAUT dı KOUstıl trip",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Belgisiz zamir 'everyone' çoğul fiil ('were') almaz; tekil fiil gerekir."
      },
      {
        "en": "Everyone on the tour bus excited about the coastal trip.",
        "pron": "EVrivon on dı tuur bas ikSAYtıd ıBAUT dı KOUstıl trip",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'excited' sıfatından önce mutlaka tekil 'is' yardımcı fiili bulunmalıdır."
      },
      {
        "en": "Everyones on the tour bus is excited about the coastal trip.",
        "pron": "EVrivonz on dı tuur bas iz ikSAYtıd ıBAUT dı KOUstıl trip",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone' zamirine çoğul '-s' takısı eklenmez."
      }
    ],
    "expTR": "'Everyone' ve 'everybody' belgisiz zamirleri İngilizcede her zaman tekil fiil ('is / was / has') ile kullanılır.",
    "expEN": "Indefinite pronouns like 'everyone' and 'everybody' always take a singular verb ('is').",
    "expUA": "Неозначений займенник 'everyone' в англійській мові завжди вживається з дієсловом в однині ('is')."
  },
  {
    "level": "A1",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Nobody + Tekil Fiil (Dostluk Buluşması)",
    "tr": "Grupta hiç kimse yeni açılan çatı katı kafesinin adresini bilmiyor.",
    "ua": "Ніхто́ в гру́пі не зна́є а́дреси ново́го кафе́ на да́ху.",
    "uaPron": "nihTO v HRUpi ne ZNAye ADresı noVOho kaFE na DAhu",
    "correctIndex": 2,
    "options": [
      {
        "en": "Nobody in the group know the address of the new rooftop cafe.",
        "pron": "NOUbadi in dı gruup nou dı ıDRES ov dı nyuu RUUFtap kaFEY",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Nobody' (hiç kimse) tekil özne kabul edilir; Geniş Zamanda fiile '-s' takısı eklenmelidir ('knows')."
      },
      {
        "en": "Nobody in the group doesn't know the address of the new rooftop cafe.",
        "pron": "NOUbadi in dı gruup DAZınt nou dı ıDRES ov dı nyuu RUUFtap kaFEY",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Nobody' zaten olumsuz bir zamirdir; yanına tekrar 'doesn't' getirilmez."
      },
      {
        "en": "Nobody in the group knows the address of the new rooftop cafe.",
        "pron": "NOUbadi in dı gruup nouz dı ıDRES ov dı nyuu RUUFtap kaFEY",
        "tag": "Nobody + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Nobody in the group are knowing the address of the new rooftop cafe.",
        "pron": "NOUbadi in dı gruup aar NOUing dı ıDRES ov dı nyuu RUUFtap kaFEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem 'nobody' ile 'are' kullanılmaz hem de 'know' durum fiili olduğu için '-ing' almaz."
      },
      {
        "en": "Nobody in the group don't know the address of the new rooftop cafe.",
        "pron": "NOUbadi in dı gruup dount nou dı ıDRES ov dı nyuu RUUFtap kaFEY",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Nobody' tekil ve olumsuz bir zamirdir; 'don't' ile kullanılamaz."
      }
    ],
    "expTR": "'Nobody' hem tekil fiil ('knows') alır hem de kendi başına olumsuz olduğu için ayrıca 'doesn't' almaz.",
    "expEN": "'Nobody' takes a singular verb ('knows') and is already negative, so do not add 'doesn't'.",
    "expUA": "'Nobody' вимагає дієслова в однині ('knows') і вже має заперечне значення без 'doesn't'."
  },
  {
    "level": "A1",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Wh- Sorusu + Everyone (Havaalanı)",
    "tr": "Havaalanı bekleme salonundaki herkes neden biniş kapısına doğru yürüyor?",
    "ua": "Чому́ всі в за́лі очі́кування аеропо́рту йдуть до ви́ходу на поса́дку?",
    "uaPron": "çoMU vsi v ZAli oÇİkuvannya aeroPORtu ydut do VIhodu na poSADku",
    "correctIndex": 1,
    "options": [
      {
        "en": "Why are everyone in the airport lounge walking toward the boarding gate?",
        "pron": "vay aar EVrivon in dı ERport launc VOOking tord dı BOORding geyt",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone' tekil özne olduğu için Şimdiki Zaman sorusunda 'are' değil 'is' kullanılır."
      },
      {
        "en": "Why is everyone in the airport lounge walking toward the boarding gate?",
        "pron": "vay iz EVrivon in dı ERport launc VOOking tord dı BOORding geyt",
        "tag": "Wh- + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Why do everyone in the airport lounge walking toward the boarding gate?",
        "pron": "vay duu EVrivon in dı ERport launc VOOking tord dı BOORding geyt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Şimdiki Zamanda ('walking') yardımcı fiil olarak 'do' değil 'is' kullanılır."
      },
      {
        "en": "Why everyone is in the airport lounge walking toward the boarding gate?",
        "pron": "vay EVrivon iz in dı ERport launc VOOking tord dı BOORding geyt",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'is' yardımcı fiili özneden ('everyone') önce gelmelidir."
      },
      {
        "en": "Why were everyone in the airport lounge walking toward the boarding gate?",
        "pron": "vay vöör EVrivon in dı ERport launc VOOking tord dı BOORding geyt",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone' çoğul yardımcı fiil ('were') almaz."
      }
    ],
    "expTR": "'Everyone' ile kurulan sorularda özne tekil sayıldığı için yardımcı fiil her zaman 'is' olarak seçilir ('Why is everyone...').",
    "expEN": "In questions with 'everyone', treat the subject as singular and use 'is' ('Why is everyone...').",
    "expUA": "У питаннях зі словом 'everyone' підмет вважається одниною, тому вживається 'is' ('Why is everyone...')."
  },
  {
    "level": "A1",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Everything + Tekil Fiil (Seyahat Hazırlığı)",
    "tr": "Yarınki tren yolculuğumuz için her şey sırt çantamda hazır.",
    "ua": "Усе́ для на́шої за́втрашньої по́дорожі по́тягом уже́ гото́ве в моє́му рюкзаку́.",
    "uaPron": "uSE dlya NAşoyi ZAVtraşnyoyi POdoroji POtyahom uJE hoTOve v moYEmu ryukzaKU",
    "correctIndex": 3,
    "options": [
      {
        "en": "Everything for our train journey tomorrow are ready in my backpack.",
        "pron": "EVriθing for aur treyn CÖRni tuMArou aar REdi in may BEKpek",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everything' (her şey) belgisiz zamiri tekil kabul edilir; 'are' değil 'is' kullanılır."
      },
      {
        "en": "Everything for our train journey tomorrow were ready in my backpack.",
        "pron": "EVriθing for aur treyn CÖRni tuMArou vöör REdi in may BEKpek",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everything' tekil özne olduğu için çoğul olan 'were' kullanılmaz."
      },
      {
        "en": "Everythings for our train journey tomorrow is ready in my backpack.",
        "pron": "EVriθingz for aur treyn CÖRni tuMArou iz REdi in may BEKpek",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everything' kelimesi çoğul '-s' takısı almaz."
      },
      {
        "en": "Everything for our train journey tomorrow is ready in my backpack.",
        "pron": "EVriθing for aur treyn CÖRni tuMArou iz REdi in may BEKpek",
        "tag": "Everything + Tekil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Everything for our train journey tomorrow ready in my backpack.",
        "pron": "EVriθing for aur treyn CÖRni tuMArou REdi in may BEKpek",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede 'is' yardımcı fiili eksik bırakılmıştır."
      }
    ],
    "expTR": "'Everything' (her şey) ve 'nothing' (hiçbir şey) zamirleri her zaman tekil fiil ('is') ile kullanılır.",
    "expEN": "'Everything' and 'nothing' always take a singular verb ('is').",
    "expUA": "'Everything' та 'nothing' завжди вживаються з дієсловом в однині ('is')."
  },
  {
    "level": "A1",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Someone + Wh- Sorusu (Kafe Siparişi)",
    "tr": "Kafedeki masamızda kim taze portakal suyu ve sandviç istedi?",
    "ua": "Хто за на́шим сто́ликом у кафе́ замо́вив сві́жий апельси́новий сік і са́ндвіч?",
    "uaPron": "hto za NAşım STOlıkom u kaFE zaMOvıv SVİjıy apelSInovıy sik i SANDviç",
    "correctIndex": 4,
    "options": [
      {
        "en": "Who at our cafe table want fresh orange juice and a sandwich?",
        "pron": "huu et aur kaFEY TEYbıl vont freş OOrınc cuus end ı SENDviç",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Who' özne olarak sorulduğunda tekil kabul edilir; Geniş Zamanda fiile '-s' eklenmelidir ('wants')."
      },
      {
        "en": "Someone at our cafe table want fresh orange juice and a sandwich?",
        "pron": "SAMvan et aur kaFEY TEYbıl vont freş OOrınc cuus end ı SENDviç",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Someone' tekil zamir olduğu için fiil 'want' değil 'wants' olmalıdır ve soru yapısı eksiktir."
      },
      {
        "en": "Who at our cafe table are wanting fresh orange juice and a sandwich?",
        "pron": "huu et aur kaFEY TEYbıl aar VONting freş OOrınc cuus end ı SENDviç",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Who' öznesi tekildir ('are' almaz) ve 'want' durum fiili olduğu için '-ing' almaz."
      },
      {
        "en": "Who at our cafe table does wants fresh orange juice and a sandwich?",
        "pron": "huu et aur kaFEY TEYbıl daz vonts freş OOrınc cuus end ı SENDviç",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Who' özneyi sorduğunda 'does' kullanılmaz; doğrudan '-s' takılı fiil ('wants') gelir."
      },
      {
        "en": "Who at our cafe table wants fresh orange juice and a sandwich?",
        "pron": "huu et aur kaFEY TEYbıl vonts freş OOrınc cuus end ı SENDviç",
        "tag": "Who / Someone (Tekil)",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      }
    ],
    "expTR": "Özne soran 'Who' ve belgisiz zamir 'someone' her zaman 3. tekil şahıs gibi çekimlenir ('wants').",
    "expEN": "Subject 'Who' and 'someone' always take a singular verb ('wants').",
    "expUA": "Питальне 'Who' та займенник 'someone' завжди вимагають дієслова в однині ('wants')."
  },
  {
    "level": "A1",
    "sentenceType": "ALL_EVERY",
    "category": "Every + Tekil İsim + Tekil Fiil (Uçuş Biniş Kartı)",
    "tr": "Her yolcu kapıda geçerli bir biniş kartı göstermek zorundadır.",
    "ua": "Ко́жен пасажи́р пови́нен показа́ти ді́йсний посадко́вий тало́н бі́ля ви́ходу.",
    "uaPron": "KOjen pasaJIR poVInen pokaZAtı DİYsnıy posadKOvıy taLON Bİlya VIhodu",
    "correctIndex": 0,
    "options": [
      {
        "en": "Every passenger has to show a valid boarding pass at the gate.",
        "pron": "EVri PEsıncır hez tu şou ı VElıd BOORding pas et dı geyt",
        "tag": "Every + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "Every passengers have to show a valid boarding pass at the gate.",
        "pron": "EVri PEsıncırz hev tu şou ı VElıd BOORding pas et dı geyt",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every' kelimesinden sonra kesinlikle çoğul isim ('passengers') ve çoğul fiil ('have') gelmez; tekil ('passenger has') olmalıdır."
      },
      {
        "en": "Every passenger have to show a valid boarding pass at the gate.",
        "pron": "EVri PEsıncır hev tu şou ı VElıd BOORding pas et dı geyt",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every passenger' tekil özne olduğu için 'have' değil 'has' kullanılmalıdır."
      },
      {
        "en": "Every passengers has to show a valid boarding pass at the gate.",
        "pron": "EVri PEsıncırz hez tu şou ı VElıd BOORding pas et dı geyt",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every' her zaman tekil sayılabilir isim ('passenger') ile kullanılır."
      },
      {
        "en": "All passenger has to show a valid boarding pass at the gate.",
        "pron": "ool PEsıncır hez tu şou ı VElıd BOORding pas et dı geyt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' sayılabilir tekil isimle ('passenger') kullanılmaz; çoğul isim ('All passengers have') gerektirir."
      }
    ],
    "expTR": "'Every' kelimesinden sonra mutlaka tekil isim ('passenger') ve tekil fiil ('has') gelir.",
    "expEN": "'Every' is always followed by a singular noun ('passenger') and a singular verb ('has').",
    "expUA": "Після 'every' завжди вживається іменник в однині ('passenger') та дієслово в однині ('has')."
  },
  {
    "level": "A1",
    "sentenceType": "ALL_EVERY",
    "category": "Each + Tekil İsim + Tekil Fiil (Takım Arkadaşları)",
    "tr": "Her takım arkadaşı piknik gezisi için taze meyve ve atıştırmalık getirir.",
    "ua": "Ко́жен граве́ць кома́нди прино́сить сві́жі фру́кти та заку́ски на пікні́к.",
    "uaPron": "KOjen hraVETS koMANdı prıNOsıt SVİji FRUKtı ta zaKUSkı na pikNİK",
    "correctIndex": 2,
    "options": [
      {
        "en": "Each teammates bring fresh fruit and snacks for the picnic trip.",
        "pron": "iiç TİİMmeyts bring freş fruut end sneks for dı PİKnık trip",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Each' kelimesinden sonra çoğul isim ('teammates') kullanılmaz; tekil isim ('teammate') gelmelidir."
      },
      {
        "en": "Each teammate bring fresh fruit and snacks for the picnic trip.",
        "pron": "iiç TİİMmeyt bring freş fruut end sneks for dı PİKnık trip",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Each teammate' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı ('brings') eklenmelidir."
      },
      {
        "en": "Each teammate brings fresh fruit and snacks for the picnic trip.",
        "pron": "iiç TİİMmeyt bringz freş fruut end sneks for dı PİKnık trip",
        "tag": "Each + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "Each teammates brings fresh fruit and snacks for the picnic trip.",
        "pron": "iiç TİİMmeyts bringz freş fruut end sneks for dı PİKnık trip",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Each' kendisinden hemen sonra tekil sayılabilir isim ('teammate') alır."
      },
      {
        "en": "Each teammate are bringing fresh fruit and snacks for the picnic trip.",
        "pron": "iiç TİİMmeyt aar BRİNging freş fruut end sneks for dı PİKnık trip",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Each teammate' tekil olduğu için 'are' yardımcı fiiliyle kullanılamaz."
      }
    ],
    "expTR": "'Each' (her bir) kelimesi de tıpkı 'every' gibi tekil sayılabilir isim ('teammate') ve tekil fiil ('brings') ile kullanılır.",
    "expEN": "Just like 'every', 'each' takes a singular countable noun ('teammate') and a singular verb ('brings').",
    "expUA": "Як і 'every', слово 'each' вимагає іменника в однині ('teammate') та дієслова в однині ('brings')."
  },
  {
    "level": "A1",
    "sentenceType": "ALL_EVERY",
    "category": "All + Çoğul İsim + Çoğul Fiil (Tren Biletleri)",
    "tr": "Grup gezisindeki tüm tren biletleri pencere kenarı koltuklar içindir.",
    "ua": "Усі́ квитки́ на по́їзд у групові́й по́дорожі призна́чені для місць бі́ля вікна́.",
    "uaPron": "uSİ kvıtKI na POyizd u hrupoVİY POdoroji prızNAçeni dlya mists Bİlya vikNA",
    "correctIndex": 1,
    "options": [
      {
        "en": "All the train tickets in our group trip is for window seats.",
        "pron": "ool dı treyn Tİkıts in aur gruup trip iz for VİNdou siits",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'All the train tickets' çoğul bir öznedir; 'is' yerine 'are' kullanılmalıdır."
      },
      {
        "en": "All the train tickets in our group trip are for window seats.",
        "pron": "ool dı treyn Tİkıts in aur gruup trip aar for VİNdou siits",
        "tag": "All + Çoğul Fiil",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "All the train ticket in our group trip are for window seats.",
        "pron": "ool dı treyn Tİkıt in aur gruup trip aar for VİNdou siits",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Sayılabilir isimlerle 'All' kullanıldığında isim çoğul ('tickets') olmalıdır."
      },
      {
        "en": "Every the train tickets in our group trip are for window seats.",
        "pron": "EVri dı treyn Tİkıts in aur gruup trip aar for VİNdou siits",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every' kelimesinden sonra 'the' ve çoğul isim ('tickets') getirilemez."
      },
      {
        "en": "All the train tickets in our group trip was for window seats.",
        "pron": "ool dı treyn Tİkıts in aur gruup trip vaz for VİNdou siits",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Çoğul özne ile tekil olan 'was' kullanılamaz."
      }
    ],
    "expTR": "'All + çoğul isim' ('All the train tickets') çoğul bir özne oluşturur ve çoğul fiil ('are') alır.",
    "expEN": "'All + plural noun' ('All the train tickets') forms a plural subject and takes a plural verb ('are').",
    "expUA": "'All + іменник у множині' ('All the train tickets') вимагає дієслова у множині ('are')."
  },
  {
    "level": "A1",
    "sentenceType": "ALL_EVERY",
    "category": "Wh- Sorusu + Each / Every (Grup Gezisi)",
    "tr": "Her gezgin hafta sonu gezisi için hangi sırt çantasını seçiyor?",
    "ua": "Яки́й рюкза́к ко́жен мандрівни́к обира́є для по́дорожі на вихідни́х?",
    "uaPron": "yaKIY ryukZAK KOjen mandrivNIK obıRAye dlya POdoroji na vıhidNIH",
    "correctIndex": 3,
    "options": [
      {
        "en": "Which backpack do every traveler choose for the weekend trip?",
        "pron": "viç BEKpek duu EVri TREvılır çuuz for dı Vİİkend trip",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'every traveler' tekil bir özne olduğu için Geniş Zaman sorusunda 'do' değil 'does' kullanılır."
      },
      {
        "en": "Which backpack does every travelers choose for the weekend trip?",
        "pron": "viç BEKpek daz EVri TREvılırZ çuuz for dı Vİİkend trip",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'every' kelimesinden sonra çoğul 'travelers' değil tekil 'traveler' gelmelidir."
      },
      {
        "en": "Which backpack does every traveler chooses for the weekend trip?",
        "pron": "viç BEKpek daz EVri TREvılır ÇUUzız for dı Vİİkend trip",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Soruda 'does' yardımcı fiili varken ana fiil yalın kalır, '-s' almaz ('choose')."
      },
      {
        "en": "Which backpack does every traveler choose for the weekend trip?",
        "pron": "viç BEKpek daz EVri TREvılır çuuz for dı Vİİkend trip",
        "tag": "Wh- + Every (Tekil)",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "Which backpack are every traveler choosing for the weekend trip?",
        "pron": "viç BEKpek aar EVri TREvılır ÇUUzing for dı Vİİkend trip",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'every traveler' tekil olduğu için 'are' kullanılamaz."
      }
    ],
    "expTR": "'Every traveler' tekil sayıldığı için Wh- sorularında 'does' yardımcı fiili ve yalın fiil ('choose') ile kullanılır.",
    "expEN": "Because 'every traveler' is singular, form Wh- questions with 'does' and the base verb ('choose').",
    "expUA": "Оскільки 'every traveler' вживається в однині, у питаннях використовується 'does' та початкова форма дієслова ('choose')."
  },
  {
    "level": "A1",
    "sentenceType": "ALL_EVERY",
    "category": "None of + Çift Olumsuzluk Tuzağı (Kafe Siparişleri)",
    "tr": "Kafedeki arkadaşlarımızdan hiçbiri kahvesine şeker eklemiyor.",
    "ua": "Жо́ден із на́ших дру́зів у кафе́ не дода́є цу́кор у свою́ ка́ву.",
    "uaPron": "JOden iz NAşıh DRUziv u kaFE ne dodaYE TSUkor u svoYU KAvu",
    "correctIndex": 4,
    "options": [
      {
        "en": "None of our friends at the cafe don't add sugar to their coffee.",
        "pron": "nan ov aur frendz et dı kaFEY dount ed ŞUgır tu deır KOfi",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'None of' zaten 'hiçbiri' anlamıyla olumsuzluk verir; tekrar 'don't' kullanılarak çift olumsuzluk yapılmaz."
      },
      {
        "en": "None of our friends at the cafe doesn't add sugar to their coffee.",
        "pron": "nan ov aur frendz et dı kaFEY DAZınt ed ŞUgır tu deır KOfi",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'None of' kelimesinin geçtiği cümlede 'doesn't' olumsuz yardımcı fiili kullanılamaz."
      },
      {
        "en": "None of our friend at the cafe adds sugar to their coffee.",
        "pron": "nan ov aur frend et dı kaFEY edz ŞUgır tu deır KOfi",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'None of' ifadesinden sonra grup belirtmek için çoğul isim ('friends') gelmelidir."
      },
      {
        "en": "None of our friends at the cafe adding sugar to their coffee.",
        "pron": "nan ov aur frendz et dı kaFEY Eding ŞUgır tu deır KOfi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümlede çekimli fiil eksiktir; Geniş Zamanda 'adds / add' kullanılmalıdır."
      },
      {
        "en": "None of our friends at the cafe adds sugar to their coffee.",
        "pron": "nan ov aur frendz et dı kaFEY edz ŞUgır tu deır KOfi",
        "tag": "None of (Olumlu Fiil)",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      }
    ],
    "expTR": "'None of + çoğul isim' yapısı kendi içinde olumsuz ('hiçbiri') anlam taşıdığı için fiil olumlu ('adds') çekimlenir.",
    "expEN": "'None of + plural noun' is already negative, so the verb stays positive ('adds').",
    "expUA": "'None of + іменник у множині' вже має заперечне значення, тому дієслово вживається у стверджувальній формі ('adds')."
  },
  {
    "level": "A1",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Everyone + Tekil Fiil (Spor Salonu)",
    "tr": "Soyunma odasındaki herkes dostluk maçı için tamamen hazır.",
    "ua": "Усі́ в роздяга́льні по́вністю гото́ві до товари́ського ма́тчу.",
    "uaPron": "uSİ v rozdyaHALni POVnistyu hoTOvi do tovaRISkoho MATçu",
    "correctIndex": 2,
    "options": [
      {
        "en": "Everyone in the locker room are completely ready for the friendly match.",
        "pron": "EVrivon in dı LAkır ruum aar kımPLİİTli REdi for dı FRENDli meç",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everyone' belgisiz zamiri daima tekil fiil ('is') alır; çoğul 'are' kullanılamaz."
      },
      {
        "en": "Everyone in the locker room were completely ready for the friendly match.",
        "pron": "EVrivon in dı LAkır ruum vöör kımPLİİTli REdi for dı FRENDli meç",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: Belgisiz zamirlerle çoğul olan 'were' değil tekil fiil kullanılır."
      },
      {
        "en": "Everyone in the locker room is completely ready for the friendly match.",
        "pron": "EVrivon in dı LAkır ruum iz kımPLİİTli REdi for dı FRENDli meç",
        "tag": "Everyone + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Everyones in the locker room is completely ready for the friendly match.",
        "pron": "EVrivonz in dı LAkır ruum iz kımPLİİTli REdi for dı FRENDli meç",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Belgisiz zamir olan 'everyone' kelimesine çoğul '-s' takısı getirilmez."
      },
      {
        "en": "Nobody in the locker room isn't ready for the friendly match.",
        "pron": "NOUbadi in dı LAkır ruum İzınt REdi for dı FRENDli meç",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' zaten olumsuz olduğu için tekrar 'isn't' eklenmez."
      }
    ],
    "expTR": "'Everyone' anlamca topluluk bildirse de İngilizcede tekil özne sayılır ve tekil fiil ('is') alır.",
    "expEN": "'Everyone' always takes a singular verb ('is') in English.",
    "expUA": "Займенник 'everyone' в англійській мові завжди узгоджується з дієсловом в однині ('is')."
  },
  {
    "level": "A1",
    "sentenceType": "PAIR_WORDS",
    "category": "Both ... and + Çoğul Fiil (Dostluk Buluşması)",
    "tr": "Hem Cuma öğleden sonrası hem de Pazar günü sahil yürüyüşümüz için uygundur.",
    "ua": "І п'я́тниця пі́сля обі́ду, і неді́ля підхо́дять для на́шої прогу́лянки бі́ля мо́ря.",
    "uaPron": "i PYAtnıtsya PİSlya oBİdu, i neDİlya pidHOdyat dlya NAşoyi proHUlyankı Bİlya MOrya",
    "correctIndex": 0,
    "options": [
      {
        "en": "Both Friday afternoon and Sunday are suitable for our seaside walk.",
        "pron": "bouθ FRAYdey eftırNUUN end SANdey aar SUUtıbıl for aur Sİİsayd vook",
        "tag": "Both ... and (Çoğul)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Both Friday afternoon or Sunday are suitable for our seaside walk.",
        "pron": "bouθ FRAYdey eftırNUUN or SANdey aar SUUtıbıl for aur Sİİsayd vook",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' Eşleşme Hatası: 'Both' bağlacı yalnızca 'and' ile eşleşir ('both ... and'); 'or' kullanılamaz."
      },
      {
        "en": "Both Friday afternoon and Sunday is suitable for our seaside walk.",
        "pron": "bouθ FRAYdey eftırNUUN end SANdey iz SUUtıbıl for aur Sİİsayd vook",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... and' yapısı iki zaman dilimini birleştirdiği için özne çoğul olur ve 'are' alır."
      },
      {
        "en": "Either Friday afternoon and Sunday are suitable for our seaside walk.",
        "pron": "İİdır FRAYdey eftırNUUN end SANdey aar SUUtıbıl for aur Sİİsayd vook",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil 'or' ile kullanılır."
      },
      {
        "en": "Neither Friday afternoon nor Sunday aren't suitable for our seaside walk.",
        "pron": "Nİİdır FRAYdey eftırNUUN nor SANdey aarnt SUUtıbıl for aur Sİİsayd vook",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' cümlesinde olumsuz fiil ('aren't') kullanılmaz."
      }
    ],
    "expTR": "İki seçeneğin birlikte uygun olduğunu anlatırken 'both ... and' kalıbı ve çoğul fiil ('are') kullanılır.",
    "expEN": "Use 'both ... and' with a plural verb ('are') when two options are both suitable.",
    "expUA": "Конструкція 'both ... and' завжди поєднується з дієсловом у множині ('are')."
  },
  {
    "level": "A1",
    "sentenceType": "ALL_EVERY",
    "category": "Every + Tekil İsim ve Tekil Fiil (Yeni Şehir Gezisi)",
    "tr": "Müze girişinde her ziyaretçi ücretsiz bir şehir haritası alır.",
    "ua": "Ко́жен відві́дувач отри́мує безкошто́вну ка́рту мі́ста бі́ля вхо́ду в музе́й.",
    "uaPron": "KOjen vidVİduvaç otRImuye bezkoşTOVnu KARtu MİSta Bİlya VHOdu v muZEY",
    "correctIndex": 4,
    "options": [
      {
        "en": "Every visitors receive a free city map at the museum entrance.",
        "pron": "EVri Vİzıtırz riSİİV ı frii Sİti mep et dı myuZİım ENtrıns",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every' kelimesinden sonra çoğul isim ('visitors') ve çoğul fiil ('receive') gelmez."
      },
      {
        "en": "Every visitor receive a free city map at the museum entrance.",
        "pron": "EVri Vİzıtır riSİİV ı frii Sİti mep et dı myuZİım ENtrıns",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every visitor' tekil olduğu için fiile '-s' eklenmelidir ('receives')."
      },
      {
        "en": "Each visitors receives a free city map at the museum entrance.",
        "pron": "iiç Vİzıtırz riSİİVZ ı frii Sİti mep et dı myuZİım ENtrıns",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra isim mutlaka tekil ('visitor') olmalıdır."
      },
      {
        "en": "All visitor receives a free city map at the museum entrance.",
        "pron": "ool Vİzıtır riSİİVZ ı frii Sİti mep et dı myuZİım ENtrıns",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' kelimesi sayılabilir tekil isim ('visitor') ile değil çoğul isimle ('All visitors receive') kullanılır."
      },
      {
        "en": "Every visitor receives a free city map at the museum entrance.",
        "pron": "EVri Vİzıtır riSİİVZ ı frii Sİti mep et dı myuZİım ENtrıns",
        "tag": "Every + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Every' her zaman tekil sayılabilir isim ('visitor') ve tekil fiil ('receives') ile kullanılır.",
    "expEN": "'Every' is always followed by a singular countable noun ('visitor') and a singular verb ('receives').",
    "expUA": "Після 'every' завжди стоїть злічуваний іменник в однині ('visitor') та дієслово в однині ('receives')."
  },
  {
    "level": "A1",
    "sentenceType": "PAIR_WORDS",
    "category": "Neither ... nor + Yakın Özne Uyumu (Kafe Siparişleri)",
    "tr": "Ne fırın ustası ne de garsonlar bugün erken mola veriyor.",
    "ua": "Ні пе́кар, ні офіціа́нти сього́дні не беру́ть ра́нню пере́рву.",
    "uaPron": "ni PEkar, ni ofitsiANtı syoHODni ne beRUT RANnyu peRERvu",
    "correctIndex": 1,
    "options": [
      {
        "en": "Neither the baker nor the waiters takes an early break today.",
        "pron": "Nİİdır dı BEYkır nor dı VEYtırz teyks en ÖÖRLi breyk tuDEY",
        "tag": "Yakın Özne Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either ... or / Neither ... nor' Yakın Özne Uyumu Hatası: Fiile en yakın özne 'the waiters' (çoğul) olduğu için fiil '-s' almaz ('take')."
      },
      {
        "en": "Neither the baker nor the waiters take an early break today.",
        "pron": "Nİİdır dı BEYkır nor dı VEYtırz teyk en ÖÖRLi breyk tuDEY",
        "tag": "Neither ... nor",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Neither the baker or the waiters take an early break today.",
        "pron": "Nİİdır dı BEYkır or dı VEYtırz teyk en ÖÖRLi breyk tuDEY",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither' bağlacı 'or' ile değil 'nor' ile eşleşir ('neither ... nor')."
      },
      {
        "en": "Neither the baker nor the waiters don't take an early break today.",
        "pron": "Nİİdır dı BEYkır nor dı VEYtırz dount teyk en ÖÖRLi breyk tuDEY",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'don't take' şeklinde olumsuz yapılmaz."
      },
      {
        "en": "Either the baker nor the waiters take an early break today.",
        "pron": "İİdır dı BEYkır nor dı VEYtırz teyk en ÖÖRLi breyk tuDEY",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' ile 'nor' birlikte kullanılamaz; olumsuz eşleşme için 'neither ... nor' gerekir."
      }
    ],
    "expTR": "'Neither ... nor' bağlacında fiil kendisine en yakın özneye ('the waiters' = çoğul) göre çekimlenir ve olumlu ('take') yazılır.",
    "expEN": "With 'neither ... nor', the verb agrees with the nearest subject ('the waiters' = plural) and stays positive ('take').",
    "expUA": "У конструкції 'neither ... nor' дієслово узгоджується з найближчим підметом ('the waiters' — множина) і стоїть у стверджувальній формі ('take')."
  },
  {
    "level": "A1",
    "sentenceType": "ALL_EVERY",
    "category": "Wh- Sorusu + Each + Tekil İsim (Feribot Yolculuğu)",
    "tr": "Feribottaki her yolcu neden sıcak çayını güvertede içiyor?",
    "ua": "Чому́ ко́жен пасажи́р на поро́мі п'є гаря́чий чай на па́лубі?",
    "uaPron": "çoMU KOjen pasaJIR na poROmi pye haRYAçıy çay na PAlubi",
    "correctIndex": 3,
    "options": [
      {
        "en": "Why do each passenger on the ferry drink hot tea on the deck?",
        "pron": "vay duu iiç PEsıncır on dı FEri drink hat tii on dı dek",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'each passenger' tekil özne olduğu için soruda 'do' değil 'does' kullanılır."
      },
      {
        "en": "Why does each passengers on the ferry drink hot tea on the deck?",
        "pron": "vay daz iiç PEsıncırz on dı FEri drink hat tii on dı dek",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra çoğul 'passengers' gelmez."
      },
      {
        "en": "Why does each passenger on the ferry drinks hot tea on the deck?",
        "pron": "vay daz iiç PEsıncır on dı FEri drinks hat tii on dı dek",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'does' yardımcı fiili kullanıldığında ana fiil yalın kalır ('drink')."
      },
      {
        "en": "Why does each passenger on the ferry drink hot tea on the deck?",
        "pron": "vay daz iiç PEsıncır on dı FEri drink hat tii on dı dek",
        "tag": "Wh- + Each (Tekil)",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "Why are each passenger on the ferry drinking hot tea on the deck?",
        "pron": "vay aar iiç PEsıncır on dı FEri DRİNking hat tii on dı dek",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'each passenger' tekil olduğu için 'are' kullanılamaz."
      }
    ],
    "expTR": "'Each passenger' tekil sayıldığı için Geniş Zaman Wh- sorularında 'does' yardımcı fiili ve yalın fiil ('drink') ile kullanılır.",
    "expEN": "Because 'each passenger' is singular, use 'does' and the base verb ('drink') in present simple Wh- questions.",
    "expUA": "Оскільки 'each passenger' вживається в однині, у питальному реченні використовується 'does' і початкова форма дієслова ('drink')."
  },
  {
    "level": "A1",
    "sentenceType": "PAIR_WORDS",
    "category": "Both ... and + Çoğul Fiil Uyumu (Otel Seçenekleri)",
    "tr": "Hem nehir kenarındaki otel hem de merkezdeki pansiyon ücretsiz kahvaltı sunuyor.",
    "ua": "І готе́ль бі́ля рі́чки, і центра́льний хо́стел пропону́ють безкошто́вний сніда́нок.",
    "uaPron": "i hoTEL Bİlya RİÇkı, i tsenTRALnıy HOStel propoNUyut bezkoşTOVnıy sniDAnok",
    "correctIndex": 3,
    "options": [
      {
        "en": "Both the riverside hotel or the central hostel offer free breakfast.",
        "pron": "bouθ dı Rİvırsayd houTEL or dı SENtrıl HAstıl Afır frii BREKfıst",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı yalnızca 'and' ile eşleşir ('both ... and'); 'or' kullanılamaz."
      },
      {
        "en": "Both the riverside hotel and the central hostel offers free breakfast.",
        "pron": "bouθ dı Rİvırsayd houTEL end dı SENtrıl HAstıl Afırz frii BREKfıst",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... and' yapısı iki konaklama yerini birleştirdiği için özne çoğul olur ve fiil '-s' almaz ('offer')."
      },
      {
        "en": "Either the riverside hotel and the central hostel offer free breakfast.",
        "pron": "İİdır dı Rİvırsayd houTEL end dı SENtrıl HAstıl Afır frii BREKfıst",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil 'or' ile kullanılır."
      },
      {
        "en": "Both the riverside hotel and the central hostel offer free breakfast.",
        "pron": "bouθ dı Rİvırsayd houTEL end dı SENtrıl HAstıl Afır frii BREKfıst",
        "tag": "Both ... and (Çoğul)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Neither the riverside hotel nor the central hostel don't offer free breakfast.",
        "pron": "Nİİdır dı Rİvırsayd houTEL nor dı SENtrıl HAstıl dount Afır frii BREKfıst",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'don't offer' şeklinde olumsuz yapılmaz."
      }
    ],
    "expTR": "'Both ... and' (hem ... hem de) kalıbı iki öğeyi birleştirdiği için daima çoğul fiil ('offer') ile kullanılır.",
    "expEN": "The pair 'both ... and' joins two subjects and always takes a plural verb ('offer').",
    "expUA": "Парний сполучник 'both ... and' об'єднує два підмети і завжди вимагає дієслова у множині ('offer')."
  },
  {
    "level": "A1",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Somebody + Tekil Fiil (Otel Lobisi)",
    "tr": "Otel lobisinde birisi resepsiyon masasında oda anahtarını unutuyor.",
    "ua": "Хтось у хо́лі готе́лю забува́є ключ від но́мера на сті́йці реєстра́ції.",
    "uaPron": "htos u HOli hoTElyu zabuVAye klyuç vid NOmera na STİYtsi reyesTRAtsiyi",
    "correctIndex": 1,
    "options": [
      {
        "en": "Somebody in the hotel lobby forget a room key on the reception desk.",
        "pron": "SAMbadi in dı houTEL LAbi fırGET ı ruum kii on dı riSEPşın desk",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Somebody' tekil özne kabul edilir; Geniş Zamanda fiile '-s' takısı eklenmelidir ('forgets')."
      },
      {
        "en": "Somebody in the hotel lobby forgets a room key on the reception desk.",
        "pron": "SAMbadi in dı houTEL LAbi fırGETS ı ruum kii on dı riSEPşın desk",
        "tag": "Somebody + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Somebody in the hotel lobby are forgetting a room key on the reception desk.",
        "pron": "SAMbadi in dı houTEL LAbi aar fırGEting ı ruum kii on dı riSEPşın desk",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: Belgisiz zamir 'somebody' çoğul yardımcı fiil ('are') almaz."
      },
      {
        "en": "Somebodys in the hotel lobby forgets a room key on the reception desk.",
        "pron": "SAMbadiz in dı houTEL LAbi fırGETS ı ruum kii on dı riSEPşın desk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Somebody' zamirine çoğul '-s' takısı getirilmez."
      },
      {
        "en": "Somebody in the hotel lobby do forget a room key on the reception desk.",
        "pron": "SAMbadi in dı houTEL LAbi duu fırGET ı ruum kii on dı riSEPşın desk",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Somebody' tekil şahıs olduğu için çoğul yardımcı fiil 'do' ile kullanılamaz."
      }
    ],
    "expTR": "'Somebody' ve 'someone' belgisiz zamirleri 3. tekil şahıs gibi çekimlenir ve Geniş Zamanda fiile '-s' alır ('forgets').",
    "expEN": "Indefinite pronouns 'somebody' and 'someone' take a singular verb ('forgets') in the Present Simple.",
    "expUA": "Неозначений займенник 'somebody' узгоджується з дієсловом в однині ('forgets')."
  },
  {
    "level": "A1",
    "sentenceType": "ALL_EVERY",
    "category": "Each + Tekil İsim ve Tekil Fiil (Spor Antrenmanı)",
    "tr": "Antrenman sonrasında her koşucu temiz bir şişe soğuk su alır.",
    "ua": "Ко́жен бігу́н бере́ чи́сту пля́шку холо́дної води́ пі́сля тренува́ння.",
    "uaPron": "KOjen biHUN beRE ÇIStu PLYAşku hoLODnoyi voDI PİSlya trenuVANnya",
    "correctIndex": 4,
    "options": [
      {
        "en": "Each runners take a clean bottle of cold water after training.",
        "pron": "iiç RAnırz teyk ı kliin BAtıl ov kould VOtır EFtır TREYning",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra çoğul isim ('runners') ve çoğul fiil ('take') gelmez."
      },
      {
        "en": "Each runner take a clean bottle of cold water after training.",
        "pron": "iiç RAnır teyk ı kliin BAtıl ov kould VOtır EFtır TREYning",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each runner' tekil özne olduğu için fiile '-s' eklenmelidir ('takes')."
      },
      {
        "en": "Each runners takes a clean bottle of cold water after training.",
        "pron": "iiç RAnırz teyks ı kliin BAtıl ov kould VOtır EFtır TREYning",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kendisinden hemen sonra tekil sayılabilir isim ('runner') alır."
      },
      {
        "en": "All runner takes a clean bottle of cold water after training.",
        "pron": "ool RAnır teyks ı kliin BAtıl ov kould VOtır EFtır TREYning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' kelimesi sayılabilir tekil isim ('runner') ile değil çoğul isimle ('All runners take') kullanılır."
      },
      {
        "en": "Each runner takes a clean bottle of cold water after training.",
        "pron": "iiç RAnır teyks ı kliin BAtıl ov kould VOtır EFtır TREYning",
        "tag": "Each + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Each' (her bir) kelimesinden sonra mutlaka tekil sayılabilir isim ('runner') ve tekil fiil ('takes') gelir.",
    "expEN": "'Each' is always followed by a singular countable noun ('runner') and a singular verb ('takes').",
    "expUA": "Після 'each' завжди ставиться злічуваний іменник в однині ('runner') та дієслово в однині ('takes')."
  },
  {
    "level": "A1",
    "sentenceType": "PAIR_WORDS",
    "category": "Wh- Sorusu - Which of the two + Tekil Fiil (Şehir Gezisi)",
    "tr": "İki şehir otobüsünden hangisi doğrudan botanik parkının önünde duruyor?",
    "ua": "Яки́й із двох міськи́х авто́бусів зупиня́ється пря́мо пе́ред ботані́чним па́рком?",
    "uaPron": "yaKIY iz dvoh misKIH avTObusiv zupıNYAyetsya PRYAmo PEred botaNİÇnım PARkom",
    "correctIndex": 0,
    "options": [
      {
        "en": "Which of the two city buses stops right in front of the botanical park?",
        "pron": "viç ov dı tuu Sİti BAsız staps rayt in frant ov dı bıTEnıkıl paark",
        "tag": "Which of the two (Tekil)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Which of the two city buses stop right in front of the botanical park?",
        "pron": "viç ov dı tuu Sİti BAsız stap rayt in frant ov dı bıTEnıkıl paark",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Which of the two + çoğul isim' yapısı iki seçenekten tek bir tanesini sorduğu için tekil fiil ('stops') alır."
      },
      {
        "en": "Which of the two city bus stops right in front of the botanical park?",
        "pron": "viç ov dı tuu Sİti bas staps rayt in frant ov dı bıTEnıkıl paark",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'the two' ifadesinden sonra gelen isim çoğul ('buses') olmalıdır."
      },
      {
        "en": "Which of the two city buses are stopping right in front of the botanical park?",
        "pron": "viç ov dı tuu Sİti BAsız aar STAping rayt in frant ov dı bıTEnıkıl paark",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "İki otobüsten hangisinin genel güzergah olarak orada durduğu sorulurken tekil çekim ('stops') kullanılır; 'are' yanlıştır."
      },
      {
        "en": "Which of the two city buses does stops right in front of the botanical park?",
        "pron": "viç ov dı tuu Sİti BAsız daz staps rayt in frant ov dı bıTEnıkıl paark",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Which' özneyi sorduğunda araya 'does' yardımcı fiili girmez; doğrudan '-s' takılı fiil ('stops') gelir."
      }
    ],
    "expTR": "'Which of the two + çoğul isim' yapısı iki seçenek arasından tek bir tanesini sorduğu için fiil tekil ('stops') çekimlenir.",
    "expEN": "'Which of the two + plural noun' asks about one single choice out of two, so it takes a singular verb ('stops').",
    "expUA": "Конструкція 'Which of the two + множина' запитує про один варіант із двох, тому дієслово стоїть в однині ('stops')."
  },
  {
    "level": "A1",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Nobody + Tekil Olumlu Fiil (Dostluk Buluşması)",
    "tr": "Buluşmamızda hiç kimse yüksek sesli müzik istemiyor çünkü rahatça sohbet ediyoruz.",
    "ua": "Ніхто́ на на́шій зу́стрічі не хо́че гучно́ї му́зики, бо ми спокі́йно спілку́ємося.",
    "uaPron": "nihTO na NAşiy ZUStriçi ne HOçe huçNOyi MUzıkı, bo mı spoKİYno spilKUyemosya",
    "correctIndex": 2,
    "options": [
      {
        "en": "Nobody at our meetup doesn't want loud music because we chat comfortably.",
        "pron": "NOUbadi et aur MİİTap DAZınt vont laud MYUUzık biKOZ vii çet KAMftıbli",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' zaten olumsuz anlam taşır; yanına tekrar 'doesn't' getirilmez."
      },
      {
        "en": "Nobody at our meetup want loud music because we chat comfortably.",
        "pron": "NOUbadi et aur MİİTap vont laud MYUUzık biKOZ vii çet KAMftıbli",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Nobody' tekil özne sayılır; Geniş Zamanda fiile '-s' eklenmelidir ('wants')."
      },
      {
        "en": "Nobody at our meetup wants loud music because we chat comfortably.",
        "pron": "NOUbadi et aur MİİTap vonts laud MYUUzık biKOZ vii çet KAMftıbli",
        "tag": "Nobody + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Nobody at our meetup don't want loud music because we chat comfortably.",
        "pron": "NOUbadi et aur MİİTap dount vont laud MYUUzık biKOZ vii çet KAMftıbli",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' hem tekildir hem de olumsuz olduğu için 'don't' ile kullanılamaz."
      },
      {
        "en": "Nobody at our meetup are wanting loud music because we chat comfortably.",
        "pron": "NOUbadi et aur MİİTap aar VONting laud MYUUzık biKOZ vii çet KAMftıbli",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem 'nobody' tekil olduğu için 'are' almaz hem de 'want' durum fiili olduğu için '-ing' almaz."
      }
    ],
    "expTR": "'Nobody' belgisiz zamiri hem kendi başına olumsuzluk verir ('doesn't' almaz) hem de 3. tekil şahıs fiili ('wants') alır.",
    "expEN": "'Nobody' is already negative (no 'doesn't') and takes a singular verb ('wants').",
    "expUA": "Займенник 'nobody' вже містить заперечення (без 'doesn't') і вимагає дієслова в однині ('wants')."
  },
  {
    "level": "A1",
    "sentenceType": "PAIR_WORDS",
    "category": "Either ... or + Yakın Özne Uyumu (Aile Buluşması)",
    "tr": "Bu Cumartesi ya kuzenim ya da teyzemler akşam yemeği için taze meyveli kek getiriyor.",
    "ua": "Ціє́ї субо́ти або́ мій двою́рідний брат, або́ мої́ ті́тки прино́сять на вече́рю сві́жий фрукто́вий пирі́г.",
    "uaPron": "tsiYEyi suBOtı aBO miy dvoYUrıdnıy brat, aBO moYİ TİTki prıNOsyat na veÇEryu SVİjıy frukTOvıy pıRİH",
    "correctIndex": 1,
    "options": [
      {
        "en": "Either my cousin or my aunts brings a fresh fruit cake for dinner this Saturday.",
        "pron": "İİdır may KAzın or may ents bringz ı freş fruut keyk for Dİnır dis SEtırdey",
        "tag": "Yakın Özne Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either ... or / Neither ... nor' Yakın Özne Uyumu Hatası: Fiile en yakın özne 'my aunts' (çoğul) olduğu için fiil '-s' almaz ('bring')."
      },
      {
        "en": "Either my cousin or my aunts bring a fresh fruit cake for dinner this Saturday.",
        "pron": "İİdır may KAzın or may ents bring ı freş fruut keyk for Dİnır dis SEtırdey",
        "tag": "Either ... or",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Either my cousin and my aunts bring a fresh fruit cake for dinner this Saturday.",
        "pron": "İİdır may KAzın end may ents bring ı freş fruut keyk for Dİnır dis SEtırdey",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil her zaman 'or' ile eşleşir."
      },
      {
        "en": "Both my cousin or my aunts bring a fresh fruit cake for dinner this Saturday.",
        "pron": "bouθ may KAzın or may ents bring ı freş fruut keyk for Dİnır dis SEtırdey",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı 'or' ile kullanılamaz; 'either ... or' gerekir."
      },
      {
        "en": "Either my cousin nor my aunts bring a fresh fruit cake for dinner this Saturday.",
        "pron": "İİdır may KAzın nor may ents bring ı freş fruut keyk for Dİnır dis SEtırdey",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' ile 'nor' birlikte kullanılmaz; olumlu seçim için 'either ... or' eşleşmesi korunmalıdır."
      }
    ],
    "expTR": "'Either ... or' yapısında fiil kendisine en yakın özneye ('my aunts' = çoğul) göre çekimlenir ve '-s' almaz ('bring').",
    "expEN": "With 'either ... or', the verb agrees with the closer subject ('my aunts' = plural) and takes 'bring'.",
    "expUA": "У конструкції 'either ... or' дієслово узгоджується з найближчим підметом ('my aunts' — множина): 'bring'."
  },
  {
    "level": "A1",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Nothing + Tekil Olumlu Fiil (Piknik Sepeti)",
    "tr": "Büyük piknik sepetimizde hiçbir şey eksik değil çünkü her şeyi dikkatlice paketledik.",
    "ua": "У на́шому вели́кому ко́шику для пікніка́ нічо́го не браку́є, бо ми все ува́жно скла́ли.",
    "uaPron": "u NAşomu veLIkomu KOşıku dlya pikniKA niÇOho ne braKUye, bo mı vse uVAJno SKLAlı",
    "correctIndex": 4,
    "options": [
      {
        "en": "Nothing in our large picnic basket isn't missing because we packed everything carefully.",
        "pron": "NAθing in aur laarc PİKnık BESkıt İzınt Mİsing biKOZ vii pekt EVriθing KERfıli",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nothing' zaten olumsuz olduğu için yanına tekrar 'isn't' getirilmez."
      },
      {
        "en": "Nothing in our large picnic basket are missing because we packed everything carefully.",
        "pron": "NAθing in aur laarc PİKnık BESkıt aar Mİsing biKOZ vii pekt EVriθing KERfıli",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Nothing' belgisiz zamiri daima tekil fiil ('is') alır; 'are' kullanılamaz."
      },
      {
        "en": "Nothing in our large picnic basket were missing because we packed everything carefully.",
        "pron": "NAθing in aur laarc PİKnık BESkıt vöör Mİsing biKOZ vii pekt EVriθing KERfıli",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Nothing' tekil özne kabul edilir; çoğul yardımcı fiil ('were') ile kullanılamaz."
      },
      {
        "en": "Nothings in our large picnic basket is missing because we packed everything carefully.",
        "pron": "NAθingz in aur laarc PİKnık BESkıt iz Mİsing biKOZ vii pekt EVriθing KERfıli",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Belgisiz zamir olan 'nothing' kelimesine çoğul '-s' takısı eklenmez."
      },
      {
        "en": "Nothing in our large picnic basket is missing because we packed everything carefully.",
        "pron": "NAθing in aur laarc PİKnık BESkıt iz Mİsing biKOZ vii pekt EVriθing KERfıli",
        "tag": "Nothing + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Nothing' hem kendi başına olumsuz anlam taşır ('isn't' almaz) hem de daima tekil fiil ('is') ile çekimlenir.",
    "expEN": "'Nothing' is already negative (no 'isn't') and always takes a singular verb ('is').",
    "expUA": "Займенник 'nothing' вже має заперечне значення (без 'isn't') і вимагає дієслова в однині ('is')."
  },
  {
    "level": "A1",
    "sentenceType": "ALL_EVERY",
    "category": "Every + Tekil İsim ve Tekil Fiil (Kitap Kulübü)",
    "tr": "Kitap kulübümüzdeki her üye toplantıdan önce kısa bir hikaye okur.",
    "ua": "Ко́жен уча́сник на́шого книжко́вого клу́бу чита́є коро́тке оповіда́ння пе́ред зу́стріччю.",
    "uaPron": "KOjen uÇASnık NAşoho knıjKOvoho KLUbu çıTAye koROTke opoviDANnya PEred ZUStriççyu",
    "correctIndex": 0,
    "options": [
      {
        "en": "Every member in our book club reads a short story before the meeting.",
        "pron": "EVri MEMbır in aur buk klab riidz ı şoort STOri biFOOR dı Mİİting",
        "tag": "Every + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "Every members in our book club read a short story before the meeting.",
        "pron": "EVri MEMbırz in aur buk klab riid ı şoort STOri biFOOR dı Mİİting",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every' kelimesinden sonra çoğul isim ('members') ve çoğul fiil ('read') gelmez."
      },
      {
        "en": "Every member in our book club read a short story before the meeting.",
        "pron": "EVri MEMbır in aur buk klab riid ı şoort STOri biFOOR dı Mİİting",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every member' tekil özne olduğu için Geniş Zamanda fiile '-s' eklenmelidir ('reads')."
      },
      {
        "en": "Each members in our book club reads a short story before the meeting.",
        "pron": "iiç MEMbırz in aur buk klab riidz ı şoort STOri biFOOR dı Mİİting",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra isim mutlaka tekil ('member') olmalıdır."
      },
      {
        "en": "All member in our book club reads a short story before the meeting.",
        "pron": "ool MEMbır in aur buk klab riidz ı şoort STOri biFOOR dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' sayılabilir tekil isim ('member') ile değil çoğul isimle ('All members read') kullanılır."
      }
    ],
    "expTR": "'Every' kelimesinden sonra mutlaka tekil sayılabilir isim ('member') ve tekil fiil ('reads') kullanılır.",
    "expEN": "'Every' is always followed by a singular countable noun ('member') and a singular verb ('reads').",
    "expUA": "Після 'every' завжди стоїть злічуваний іменник в однині ('member') та дієслово в однині ('reads')."
  },
  {
    "level": "A1",
    "sentenceType": "INDEFINITE",
    "category": "Wh- Sorusu + Everyone + Tekil Fiil (Tiyatro Salonu)",
    "tr": "Küçük tiyatro salonundaki herkes neden oyunun sonunda ayağa kalkıyor ve alkışlıyor?",
    "ua": "Чому́ всі в мале́нькому театра́льному за́лі встаю́ть і аплоду́ють у кінці́ виста́ви?",
    "uaPron": "çoMU vsi v maLENkomu teatRALnomu ZAli vstaYUT i aploDUyut u kinTSİ vısTAvı",
    "correctIndex": 3,
    "options": [
      {
        "en": "Why are everyone in the small theater hall standing up and clapping at the end of the play?",
        "pron": "vay aar EVrivon in dı smool THİıtır hool STENding ap end KLEping et dı end ov dı pley",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everyone' tekil özne olduğu için Şimdiki Zaman sorusunda 'are' değil 'is' kullanılır."
      },
      {
        "en": "Why do everyone in the small theater hall standing up and clapping at the end of the play?",
        "pron": "vay duu EVrivon in dı smool THİıtır hool STENding ap end KLEping et dı end ov dı pley",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Şimdiki Zamanda ('standing up') yardımcı fiil olarak 'do' değil tekil 'is' kullanılır."
      },
      {
        "en": "Why everyone is in the small theater hall standing up and clapping at the end of the play?",
        "pron": "vay EVrivon iz in dı smool THİıtır hool STENding ap end KLEping et dı end ov dı pley",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'is' yardımcı fiili 'everyone' öznesinden önce gelmelidir."
      },
      {
        "en": "Why is everyone in the small theater hall standing up and clapping at the end of the play?",
        "pron": "vay iz EVrivon in dı smool THİıtır hool STENding ap end KLEping et dı end ov dı pley",
        "tag": "Wh- + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Why were everyone in the small theater hall standing up and clapping at the end of the play?",
        "pron": "vay vöör EVrivon in dı smool THİıtır hool STENding ap end KLEping et dı end ov dı pley",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everyone' çoğul yardımcı fiil ('were') almaz."
      }
    ],
    "expTR": "'Everyone' tekil sayıldığı için Wh- sorularında yardımcı fiil her zaman tekil ('is') olarak seçilir ('Why is everyone...').",
    "expEN": "Because 'everyone' is singular, form Wh- questions with 'is' ('Why is everyone...').",
    "expUA": "Оскільки 'everyone' узгоджується в однині, у питанні вживається 'is' ('Why is everyone...')."
  },
  {
    "level": "A1",
    "sentenceType": "ALL_EVERY",
    "category": "All + Çoğul İsim + Çoğul Fiil (Orman Kampı)",
    "tr": "Orman kampımızdaki tüm renkli çadırlar temiz göl kıyısının yakınındadır.",
    "ua": "Усі́ різнокольоро́ві наме́ти в на́шому лісово́му та́борі розташо́вані бі́ля чи́стого бе́рега о́зера.",
    "uaPron": "uSİ riznokolyoROvi naMEtı v NAşomu lisoVOmu TAbori roztaŞOvani Bİlya ÇIStoho BEreha Ozera",
    "correctIndex": 2,
    "options": [
      {
        "en": "All the colorful tents at our forest camp is near the clean lakeshore.",
        "pron": "ool dı KAlırfıl tents et aur FOrıst kemp iz niır dı kliin LEYKşor",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'All the colorful tents' çoğul bir öznedir; 'is' yerine çoğul 'are' kullanılmalıdır."
      },
      {
        "en": "Every the colorful tents at our forest camp are near the clean lakeshore.",
        "pron": "EVri dı KAlırfıl tents et aur FOrıst kemp aar niır dı kliin LEYKşor",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every' kelimesinden sonra çoğul isim ('tents') getirilemez."
      },
      {
        "en": "All the colorful tents at our forest camp are near the clean lakeshore.",
        "pron": "ool dı KAlırfıl tents et aur FOrıst kemp aar niır dı kliin LEYKşor",
        "tag": "All + Çoğul Fiil",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "All the colorful tent at our forest camp are near the clean lakeshore.",
        "pron": "ool dı KAlırfıl tent et aur FOrıst kemp aar niır dı kliin LEYKşor",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Sayılabilir isimlerle 'All' kullanıldığında isim çoğul ('tents') olmalıdır."
      },
      {
        "en": "Each colorful tents at our forest camp is near the clean lakeshore.",
        "pron": "iiç KAlırfıl tents et aur FOrıst kemp iz niır dı kliin LEYKşor",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra çoğul isim ('tents') kullanılamaz."
      }
    ],
    "expTR": "'All + çoğul isim' ('All the colorful tents') çoğul bir özne oluşturur ve çoğul fiil ('are') ile kullanılır.",
    "expEN": "'All + plural noun' ('All the colorful tents') forms a plural subject and takes a plural verb ('are').",
    "expUA": "'All + іменник у множині' ('All the colorful tents') вимагає дієслова у множині ('are')."
  },
  {
    "level": "A1",
    "sentenceType": "PAIR_WORDS",
    "category": "Both ... and + Çoğul Fiil Uyumu (Pastane ve Fırın)",
    "tr": "Hem köşedeki fırın hem de meydandaki pastane öğle vaktinde taze ekmek satıyor.",
    "ua": "І кутова́ пека́рня, і конди́терська на пло́щі продаю́ть сві́жий хліб опі́вдні.",
    "uaPron": "i kutoVA peKARnya, i konDIterska na PLOşçi prodaYUT SVİjıy hlib oPİVdni",
    "correctIndex": 4,
    "options": [
      {
        "en": "Both the corner bakery or the square pastry shop sell fresh bread at noon.",
        "pron": "bouθ dı KOORnır BEYkıri or dı skveır PEYStri şap sel freş bred et nuun",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı yalnızca 'and' ile eşleşir ('both ... and'); 'or' kullanılamaz."
      },
      {
        "en": "Both the corner bakery and the square pastry shop sells fresh bread at noon.",
        "pron": "bouθ dı KOORnır BEYkıri end dı skveır PEYStri şap selz freş bred et nuun",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... and' yapısı iki işletmeyi birleştirdiği için özne çoğul olur ve fiil '-s' almaz ('sell')."
      },
      {
        "en": "Either the corner bakery and the square pastry shop sell fresh bread at noon.",
        "pron": "İİdır dı KOORnır BEYkıri end dı skveır PEYStri şap sel freş bred et nuun",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil 'or' ile kullanılır."
      },
      {
        "en": "Neither the corner bakery nor the square pastry shop don't sell fresh bread at noon.",
        "pron": "Nİİdır dı KOORnır BEYkıri nor dı skveır PEYStri şap dount sel freş bred et nuun",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'don't sell' şeklinde olumsuz yapılmaz."
      },
      {
        "en": "Both the corner bakery and the square pastry shop sell fresh bread at noon.",
        "pron": "bouθ dı KOORnır BEYkıri end dı skveır PEYStri şap sel freş bred et nuun",
        "tag": "Both ... and (Çoğul)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Both ... and' (hem ... hem de) kalıbı iki özneyi birleştirdiği için daima çoğul fiil ('sell') ile kullanılır.",
    "expEN": "The pair 'both ... and' joins two subjects and always takes a plural verb ('sell').",
    "expUA": "Парний сполучник 'both ... and' об'єднує два підмети і завжди вимагає дієслова у множині ('sell')."
  },
  {
    "level": "A1",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Everybody + Tekil Fiil (Sanat Atölyesi)",
    "tr": "Sanat atölyesindeki herkes suluboya resim dersinden keyif alıyor.",
    "ua": "Усі́ в худо́жній сту́дії насоло́джуються уро́ком акваре́льного живо́пису.",
    "uaPron": "uSİ v huDOJniy STUdiyi nasoLODjuyutsya uROkom akvaRELnoho jıVOpısu",
    "correctIndex": 0,
    "options": [
      {
        "en": "Everybody in the art studio enjoys the watercolor painting lesson.",
        "pron": "EVribadi in di aart STUUdiou inCOYZ dı VOtırkalır PEYNting LEsın",
        "tag": "Everybody + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Everybody in the art studio enjoy the watercolor painting lesson.",
        "pron": "EVribadi in di aart STUUdiou inCOY dı VOtırkalır PEYNting LEsın",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everybody' belgisiz zamiri tekil kabul edilir; Geniş Zamanda fiile '-s' eklenmelidir ('enjoys')."
      },
      {
        "en": "Everybody in the art studio are enjoying the watercolor painting lesson.",
        "pron": "EVribadi in di aart STUUdiou aar inCOYing dı VOtırkalır PEYNting LEsın",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everybody' tekil özne olduğu için çoğul 'are' yardımcı fiiliyle kullanılamaz."
      },
      {
        "en": "Everybodys in the art studio enjoys the watercolor painting lesson.",
        "pron": "EVribadiz in di aart STUUdiou inCOYZ dı VOtırkalır PEYNting LEsın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Belgisiz zamir olan 'everybody' kelimesine çoğul '-s' takısı getirilmez."
      },
      {
        "en": "Nobody in the art studio doesn't enjoy the watercolor painting lesson.",
        "pron": "NOUbadi in di aart STUUdiou DAZınt inCOY dı VOtırkalır PEYNting LEsın",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' zaten olumsuz olduğu için tekrar 'doesn't' eklenmez."
      }
    ],
    "expTR": "'Everybody' ve 'everyone' belgisiz zamirleri İngilizcede tekil özne sayılır ve Geniş Zamanda fiile '-s' alır ('enjoys').",
    "expEN": "Indefinite pronouns like 'everybody' are singular in English and take '-s' in the Present Simple ('enjoys').",
    "expUA": "Неозначений займенник 'everybody' в англійській мові вживається в однині та вимагає закінчення '-s' ('enjoys')."
  },
  {
    "level": "A1",
    "sentenceType": "ALL_EVERY",
    "category": "Each + Tekil İsim ve Tekil Fiil (Yüzme Havuzu)",
    "tr": "Kapalı havuzdaki her yüzücü dersten önce temiz bir mavi bone takar.",
    "ua": "Ко́жен плаве́ць у кри́тому басе́йні одяга́є чи́сту си́ню ша́почку пе́ред уро́ком.",
    "uaPron": "KOjen plaVETS u KRItomu baSEYni odyaHAye ÇIStu Sİnyu ŞApoçku PEred uROkom",
    "correctIndex": 2,
    "options": [
      {
        "en": "Each swimmers at the indoor pool wear a clean blue cap before the lesson.",
        "pron": "iiç SVİmırz et di İNdoor puul veır ı kliin bluu kep biFOOR dı LEsın",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra çoğul isim ('swimmers') ve çoğul fiil ('wear') gelmez."
      },
      {
        "en": "Each swimmer at the indoor pool wear a clean blue cap before the lesson.",
        "pron": "iiç SVİmır et di İNdoor puul veır ı kliin bluu kep biFOOR dı LEsın",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each swimmer' tekil özne olduğu için fiile '-s' eklenmelidir ('wears')."
      },
      {
        "en": "Each swimmer at the indoor pool wears a clean blue cap before the lesson.",
        "pron": "iiç SVİmır et di İNdoor puul veırz ı kliin bluu kep biFOOR dı LEsın",
        "tag": "Each + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "Each swimmers at the indoor pool wears a clean blue cap before the lesson.",
        "pron": "iiç SVİmırz et di İNdoor puul veırz ı kliin bluu kep biFOOR dı LEsın",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kendisinden hemen sonra tekil sayılabilir isim ('swimmer') alır."
      },
      {
        "en": "All swimmer at the indoor pool wears a clean blue cap before the lesson.",
        "pron": "ool SVİmır et di İNdoor puul veırz ı kliin bluu kep biFOOR dı LEsın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' sayılabilir tekil isim ('swimmer') ile değil çoğul isimle ('All swimmers wear') kullanılır."
      }
    ],
    "expTR": "'Each' (her bir) kelimesinden sonra mutlaka tekil sayılabilir isim ('swimmer') ve tekil fiil ('wears') gelir.",
    "expEN": "'Each' is always followed by a singular countable noun ('swimmer') and a singular verb ('wears').",
    "expUA": "Після 'each' завжди стоїть злічуваний іменник в однині ('swimmer') та дієслово в однині ('wears')."
  },
  {
    "level": "A1",
    "sentenceType": "INDEFINITE",
    "category": "Wh- Sorusu + Everyone + Tekil Fiil (Aile Mutfağı)",
    "tr": "Mutfaktaki herkes aile öğle yemeği için ne pişiriyor?",
    "ua": "Що всі на ку́хні готу́ють на сіме́йний обі́д?",
    "uaPron": "şço vsi na KUHni hoTUyut na siMEYnıy oBİD",
    "correctIndex": 1,
    "options": [
      {
        "en": "What are everyone in the kitchen cooking for the family lunch?",
        "pron": "vat aar EVrivon in dı Kİçın KUking for dı FEMıli lanç",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everyone' tekil özne olduğu için Şimdiki Zaman sorusunda 'are' değil 'is' kullanılır."
      },
      {
        "en": "What is everyone in the kitchen cooking for the family lunch?",
        "pron": "vat iz EVrivon in dı Kİçın KUking for dı FEMıli lanç",
        "tag": "Wh- + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "What do everyone in the kitchen cooking for the family lunch?",
        "pron": "vat duu EVrivon in dı Kİçın KUking for dı FEMıli lanç",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Şimdiki Zamanda ('cooking') yardımcı fiil olarak 'do' değil tekil 'is' kullanılır."
      },
      {
        "en": "What everyone is in the kitchen cooking for the family lunch?",
        "pron": "vat EVrivon iz in dı Kİçın KUking for dı FEMıli lanç",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'is' yardımcı fiili 'everyone' öznesinden önce gelmelidir."
      },
      {
        "en": "What were everyone in the kitchen cooking for the family lunch?",
        "pron": "vat vöör EVrivon in dı Kİçın KUking for dı FEMıli lanç",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everyone' çoğul yardımcı fiil ('were') almaz."
      }
    ],
    "expTR": "'Everyone' tekil özne sayıldığı için Wh- sorularında yardımcı fiil her zaman tekil ('is') olarak seçilir ('What is everyone...').",
    "expEN": "Because 'everyone' is singular, form Wh- questions with 'is' ('What is everyone...').",
    "expUA": "Оскільки 'everyone' узгоджується в однині, у питанні вживається 'is' ('What is everyone...')."
  },
  {
    "level": "A1",
    "sentenceType": "PAIR_WORDS",
    "category": "Neither ... nor + Yakın Özne Uyumu (Ada Yolculuğu)",
    "tr": "Ne rehberler ne de tekne kaptanı fırtınalı havalarda adaya yelken açıyor.",
    "ua": "Ні гі́ди, ні капіта́н човна́ не вихо́дять у мо́ре до о́строва в штормову́ пого́ду.",
    "uaPron": "ni Hİdı, ni kapiTAN çovNA ne vıHOdyat u MOre do OStrova v ştormoVU poHOdu",
    "correctIndex": 3,
    "options": [
      {
        "en": "Neither the guides nor the boat captain sail to the island in stormy weather.",
        "pron": "Nİİdır dı gaydz nor dı bout KEPtın seyl tu di AYlınd in STOORmi VEdır",
        "tag": "Yakın Özne Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either ... or / Neither ... nor' Yakın Özne Uyumu Hatası: Fiile en yakın özne 'the boat captain' (tekil) olduğu için fiile '-s' eklenmelidir ('sails')."
      },
      {
        "en": "Neither the guides or the boat captain sails to the island in stormy weather.",
        "pron": "Nİİdır dı gaydz or dı bout KEPtın seylz tu di AYlınd in STOORmi VEdır",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither' bağlacı 'or' ile değil her zaman 'nor' ile eşleşir ('neither ... nor')."
      },
      {
        "en": "Neither the guides nor the boat captain doesn't sail to the island in stormy weather.",
        "pron": "Nİİdır dı gaydz nor dı bout KEPtın DAZınt seyl tu di AYlınd in STOORmi VEdır",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'doesn't sail' şeklinde olumsuz yapılmaz."
      },
      {
        "en": "Neither the guides nor the boat captain sails to the island in stormy weather.",
        "pron": "Nİİdır dı gaydz nor dı bout KEPtın seylz tu di AYlınd in STOORmi VEdır",
        "tag": "Neither ... nor",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Either the guides nor the boat captain sails to the island in stormy weather.",
        "pron": "İİdır dı gaydz nor dı bout KEPtın seylz tu di AYlınd in STOORmi VEdır",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' ile 'nor' birlikte kullanılamaz; olumsuz eşleşme için 'neither ... nor' gerekir."
      }
    ],
    "expTR": "'Neither ... nor' kalıbında ilk özne ('the guides') çoğul olsa bile fiil kendisine en yakın özneye ('the boat captain' = tekil) uyar ve '-s' alır ('sails').",
    "expEN": "With 'neither ... nor', the verb agrees with the closest subject ('the boat captain' = singular) and takes '-s' ('sails').",
    "expUA": "У конструкції 'neither ... nor' дієслово узгоджується з найближчим підметом ('the boat captain' — однина): 'sails'."
  },
  {
    "level": "A2",
    "sentenceType": "PAIR_WORDS",
    "category": "Both ... and + Çoğul Fiil Uyumu (Seyahat Hazırlığı)",
    "tr": "Hem pasaportum hem de biletim bavulumun içinde.",
    "ua": "І мій па́спорт, і мій квито́к у мої́й валі́зі.",
    "uaPron": "i miy PASport, i miy kvıTOK u moYİY vaLİzi",
    "correctIndex": 1,
    "options": [
      {
        "en": "Both my passport or my ticket are in my suitcase.",
        "pron": "bouθ may PESport or may Tİkıt aar in may SUUTkeys",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı yalnızca 'and' ile eşleşir ('both ... and'); 'or' kullanılamaz."
      },
      {
        "en": "Both my passport and my ticket are in my suitcase.",
        "pron": "bouθ may PESport end may Tİkıt aar in may SUUTkeys",
        "tag": "Both ... and (Çoğul)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Both my passport and my ticket is in my suitcase.",
        "pron": "bouθ may PESport end may Tİkıt iz in may SUUTkeys",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... and' yapısı iki nesneyi birleştirdiği için özne çoğul olur; 'is' değil 'are' kullanılmalıdır."
      },
      {
        "en": "Either my passport and my ticket are in my suitcase.",
        "pron": "İİdır may PESport end may Tİkıt aar in may SUUTkeys",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil 'or' ile kullanılır."
      },
      {
        "en": "Neither my passport nor my ticket aren't in my suitcase.",
        "pron": "Nİİdır may PESport nor may Tİkıt aarnt in may SUUTkeys",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'aren't' şeklinde olumsuz yapılmaz."
      }
    ],
    "expTR": "'Both ... and' (hem ... hem de) kalıbı iki öğeyi birleştirdiği için daima çoğul fiil ('are') ile kullanılır.",
    "expEN": "The pair 'both ... and' joins two items and always takes a plural verb ('are').",
    "expUA": "Парний сполучник 'both ... and' об'єднує два предмети і завжди вимагає дієслова у множині ('are')."
  },
  {
    "level": "A2",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Nobody + Tekil Olumlu Fiil (Tren İstasyonu)",
    "tr": "Tren istasyonunda hiç kimse sorunu bilmiyor.",
    "ua": "Ніхто́ на залізни́чному вокза́лі не зна́є про пробле́му.",
    "uaPron": "nihTO na zalizNIÇnomu vokZAli ne ZNAye pro probLEmu",
    "correctIndex": 4,
    "options": [
      {
        "en": "Nobody at the train station doesn't know the problem.",
        "pron": "NOUbadi et dı treyn STEYşın DAZınt nou dı PRAblım",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' zaten olumsuz anlam taşır; yanına tekrar 'doesn't' getirilerek çift olumsuzluk yapılmaz."
      },
      {
        "en": "Nobody at the train station know the problem.",
        "pron": "NOUbadi et dı treyn STEYşın nou dı PRAblım",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Nobody' tekil özne kabul edilir; Geniş Zamanda fiile '-s' takısı eklenmelidir ('knows')."
      },
      {
        "en": "Nobody at the train station don't know the problem.",
        "pron": "NOUbadi et dı treyn STEYşın dount nou dı PRAblım",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' hem tekil hem olumsuz olduğu için 'don't' ile kullanılamaz."
      },
      {
        "en": "Nobody at the train station are knowing the problem.",
        "pron": "NOUbadi et dı treyn STEYşın aar NOUing dı PRAblım",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Nobody' tekil özne olduğu için çoğul 'are' ile kullanılamaz."
      },
      {
        "en": "Nobody at the train station knows the problem.",
        "pron": "NOUbadi et dı treyn STEYşın nouz dı PRAblım",
        "tag": "Nobody + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Nobody' belgisiz zamiri hem kendi başına olumsuzluk verir ('doesn't' almaz) hem de 3. tekil şahıs fiili ('knows') alır.",
    "expEN": "'Nobody' is already negative (no 'doesn't') and takes a singular verb ('knows').",
    "expUA": "Займенник 'nobody' вже містить заперечення (без 'doesn't') і вимагає дієслова в однині ('knows')."
  },
  {
    "level": "A2",
    "sentenceType": "ALL_EVERY",
    "category": "Every + Tekil İsim ve Tekil Fiil (Tatil ve Bavul)",
    "tr": "Her turist tatilden önce bir bavul hazırlar.",
    "ua": "Ко́жен тури́ст паку́є валі́зу пе́ред відпу́сткою.",
    "uaPron": "KOjen tuRIST paKUye vaLİzu PEred vidPUSTkoyu",
    "correctIndex": 0,
    "options": [
      {
        "en": "Every tourist packs a suitcase before the vacation.",
        "pron": "EVri TUrist peks ı SUUTkeys biFOOR dı veyKEYşın",
        "tag": "Every + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "Every tourists pack a suitcase before the vacation.",
        "pron": "EVri TUristS pek ı SUUTkeys biFOOR dı veyKEYşın",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every' kelimesinden sonra çoğul isim ('tourists') ve çoğul fiil ('pack') gelmez."
      },
      {
        "en": "Every tourist pack a suitcase before the vacation.",
        "pron": "EVri TUrist pek ı SUUTkeys biFOOR dı veyKEYşın",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every tourist' tekil özne olduğu için Geniş Zamanda fiile '-s' eklenmelidir ('packs')."
      },
      {
        "en": "Each tourists packs a suitcase before the vacation.",
        "pron": "iiç TUrists peks ı SUUTkeys biFOOR dı veyKEYşın",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra isim mutlaka tekil ('tourist') olmalıdır."
      },
      {
        "en": "All tourist packs a suitcase before the vacation.",
        "pron": "ool TUrist peks ı SUUTkeys biFOOR dı veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' sayılabilir tekil isim ('tourist') ile değil çoğul isimle ('All tourists pack') kullanılır."
      }
    ],
    "expTR": "'Every' kelimesinden sonra mutlaka tekil sayılabilir isim ('tourist') ve tekil fiil ('packs') gelir.",
    "expEN": "'Every' is always followed by a singular countable noun ('tourist') and a singular verb ('packs').",
    "expUA": "Після 'every' завжди стоїть злічуваний іменник в однині ('tourist') та дієслово в однині ('packs')."
  },
  {
    "level": "A2",
    "sentenceType": "PAIR_WORDS",
    "category": "Neither ... nor + Yakın Özne Uyumu (Restoran Ortamı)",
    "tr": "Ne kasiyer ne de garsonlar siparişimizi hatırlıyor.",
    "ua": "Ні каси́р, ні офіціа́нти не пам'ята́ють на́ше замо́влення.",
    "uaPron": "ni kaSIR, ni ofitsiANtı ne pamyaTAyut NAşe zaMOVlennya",
    "correctIndex": 3,
    "options": [
      {
        "en": "Neither the cashier nor the waiters remembers our order.",
        "pron": "Nİİdır dı keŞİIR nor dı VEYtırz riMEMbırz aur OORdır",
        "tag": "Yakın Özne Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either ... or / Neither ... nor' Yakın Özne Uyumu Hatası: Fiile en yakın özne 'the waiters' (çoğul) olduğu için fiil '-s' almaz ('remember')."
      },
      {
        "en": "Neither the cashier or the waiters remember our order.",
        "pron": "Nİİdır dı keŞİIR or dı VEYtırz riMEMbır aur OORdır",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither' bağlacı 'or' ile değil her zaman 'nor' ile eşleşir ('neither ... nor')."
      },
      {
        "en": "Neither the cashier nor the waiters don't remember our order.",
        "pron": "Nİİdır dı keŞİIR nor dı VEYtırz dount riMEMbır aur OORdır",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'don't remember' şeklinde olumsuz yapılmaz."
      },
      {
        "en": "Neither the cashier nor the waiters remember our order.",
        "pron": "Nİİdır dı keŞİIR nor dı VEYtırz riMEMbır aur OORdır",
        "tag": "Neither ... nor",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Either the cashier nor the waiters remember our order.",
        "pron": "İİdır dı keŞİIR nor dı VEYtırz riMEMbır aur OORdır",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' ile 'nor' birlikte kullanılamaz; olumsuz eşleşme için 'neither ... nor' gerekir."
      }
    ],
    "expTR": "'Neither ... nor' yapısında fiil kendisine en yakın özneye ('the waiters' = çoğul) göre çekimlenir ve olumlu ('remember') yazılır.",
    "expEN": "With 'neither ... nor', the verb agrees with the closest subject ('the waiters' = plural) and stays positive ('remember').",
    "expUA": "У конструкції 'neither ... nor' дієслово узгоджується з найближчим підметом ('the waiters' — множина): 'remember'."
  },
  {
    "level": "A2",
    "sentenceType": "INDEFINITE",
    "category": "Wh- Sorusu + Everybody + Tekil Fiil (Sosyal Hayat & Parti)",
    "tr": "Partideki herkes neden bu şarkıyı seviyor?",
    "ua": "Чому́ всі на вечі́рці лю́блять цю пі́сню?",
    "uaPron": "çoMU vsi na veÇİRtsi LYUblyat tsyu PİSnyu",
    "correctIndex": 2,
    "options": [
      {
        "en": "Why do everybody at the party love this song?",
        "pron": "vay duu EVribadi et dı PAARti lav dis soong",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'everybody' tekil özne olduğu için Geniş Zaman sorusunda 'do' değil 'does' kullanılır."
      },
      {
        "en": "Why does everybody at the party loves this song?",
        "pron": "vay daz EVribadi et dı PAARti lavz dis soong",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'does' yardımcı fiili kullanıldığında ana fiil yalın kalır, '-s' almaz ('love')."
      },
      {
        "en": "Why does everybody at the party love this song?",
        "pron": "vay daz EVribadi et dı PAARti lav dis soong",
        "tag": "Wh- + Everybody (Tekil)",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Why are everybody at the party loving this song?",
        "pron": "vay aar EVribadi et dı PAARti LAving dis soong",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'everybody' tekil olduğu için 'are' kullanılamaz ve 'love' durum fiili '-ing' almaz."
      },
      {
        "en": "Why everybody does love this song at the party?",
        "pron": "vay EVribadi daz lav dis soong et dı PAARti",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'does' yardımcı fiili 'everybody' öznesinden önce gelmelidir."
      }
    ],
    "expTR": "'Everybody' tekil özne sayıldığı için Geniş Zaman Wh- sorularında 'does' yardımcı fiili ve yalın fiil ('love') ile kurulur.",
    "expEN": "Because 'everybody' is singular, form Present Simple Wh- questions with 'does' and the base verb ('love').",
    "expUA": "Оскільки 'everybody' вживається в однині, у питанні використовується 'does' та початкова форма дієслова ('love')."
  },
  {
    "level": "A2",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Everybody + Tekil Fiil (Havaalanı)",
    "tr": "Havaalanındaki herkes şoförü bekliyor.",
    "ua": "Усі́ в аеропо́рту чека́ють на водія́.",
    "uaPron": "uSİ v aeroPORtu çeKAyut na vodiYA",
    "correctIndex": 3,
    "options": [
      {
        "en": "Everybody at the airport wait for the driver.",
        "pron": "EVribadi et di ERport veyt for dı DRAYvır",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everybody' belgisiz zamiri tekil kabul edilir; Geniş Zamanda fiile '-s' takısı eklenmelidir ('waits')."
      },
      {
        "en": "Everybody at the airport are waiting for the driver.",
        "pron": "EVribadi et di ERport aar VEYting for dı DRAYvır",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everybody' tekil özne olduğu için çoğul 'are' yardımcı fiiliyle kullanılamaz."
      },
      {
        "en": "Everybodys at the airport waits for the driver.",
        "pron": "EVribadiz et di ERport veyts for dı DRAYvır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Belgisiz zamir olan 'everybody' kelimesine çoğul '-s' takısı getirilmez."
      },
      {
        "en": "Everybody at the airport waits for the driver.",
        "pron": "EVribadi et di ERport veyts for dı DRAYvır",
        "tag": "Everybody + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Nobody at the airport doesn't wait for the driver.",
        "pron": "NOUbadi et di ERport DAZınt veyt for dı DRAYvır",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' zaten olumsuz olduğu için tekrar 'doesn't' eklenmez."
      }
    ],
    "expTR": "'Everybody' belgisiz zamiri İngilizcede tekil özne sayılır ve Geniş Zamanda fiile '-s' alır ('waits').",
    "expEN": "'Everybody' is treated as a singular subject in English and takes '-s' in the Present Simple ('waits').",
    "expUA": "Займенник 'everybody' в англійській мові вживається в однині та вимагає закінчення '-s' ('waits')."
  },
  {
    "level": "A2",
    "sentenceType": "PAIR_WORDS",
    "category": "Either ... or + Yakın Özne Uyumu (Aile Ziyareti)",
    "tr": "Ya amcam ya da kuzenlerim annemleri ziyaret eder.",
    "ua": "Або́ мій дя́дько, або́ мої́ двою́рідні брати́ відві́дують мої́х батькі́в.",
    "uaPron": "aBO miy DYADko, aBO moYİ dvoYUrıdni braTI vidVİduyut moYİH batKİV",
    "correctIndex": 0,
    "options": [
      {
        "en": "Either my uncle or my cousins visit my parents.",
        "pron": "İİdır may ANkıl or may KAzınz Vİzıt may PERınts",
        "tag": "Either ... or",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Either my uncle or my cousins visits my parents.",
        "pron": "İİdır may ANkıl or may KAzınz Vİzıts may PERınts",
        "tag": "Yakın Özne Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either ... or / Neither ... nor' Yakın Özne Uyumu Hatası: Fiile en yakın özne 'my cousins' (çoğul) olduğu için fiil '-s' almaz ('visit')."
      },
      {
        "en": "Either my uncle and my cousins visit my parents.",
        "pron": "İİdır may ANkıl end may KAzınz Vİzıt may PERınts",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil her zaman 'or' ile eşleşir."
      },
      {
        "en": "Both my uncle or my cousins visit my parents.",
        "pron": "bouθ may ANkıl or may KAzınz Vİzıt may PERınts",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı 'or' ile kullanılamaz; 'either ... or' gerekir."
      },
      {
        "en": "Either my uncle nor my cousins visit my parents.",
        "pron": "İİdır may ANkıl nor may KAzınz Vİzıt may PERınts",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' ile 'nor' birlikte kullanılmaz; olumlu seçim için 'either ... or' eşleşmesi korunmalıdır."
      }
    ],
    "expTR": "'Either ... or' kalıbında fiil kendisine en yakın özneye ('my cousins' = çoğul) göre çekimlenir ve '-s' almaz ('visit').",
    "expEN": "With 'either ... or', the verb agrees with the closest subject ('my cousins' = plural) and takes 'visit'.",
    "expUA": "У конструкції 'either ... or' дієслово узгоджується з найближчим підметом ('my cousins' — множина): 'visit'."
  },
  {
    "level": "A2",
    "sentenceType": "ALL_EVERY",
    "category": "Each + Tekil İsim ve Tekil Fiil (Sosyal Hayat & Misafirler)",
    "tr": "Her misafir dairemize bir hediye getirir.",
    "ua": "Ко́жен гість прино́сить подару́нок до на́шої кварти́ри.",
    "uaPron": "KOjen hist prıNOsıt podaRUnok do NAşoyi kvarTIrı",
    "correctIndex": 4,
    "options": [
      {
        "en": "Each guests bring a gift to our apartment.",
        "pron": "iiç gests bring ı gift tu aur ıPAARTmınt",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra çoğul isim ('guests') ve çoğul fiil ('bring') gelmez."
      },
      {
        "en": "Each guest bring a gift to our apartment.",
        "pron": "iiç gest bring ı gift tu aur ıPAARTmınt",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each guest' tekil özne olduğu için Geniş Zamanda fiile '-s' eklenmelidir ('brings')."
      },
      {
        "en": "Each guests brings a gift to our apartment.",
        "pron": "iiç gests bringz ı gift tu aur ıPAARTmınt",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kendisinden hemen sonra tekil sayılabilir isim ('guest') alır."
      },
      {
        "en": "All guest brings a gift to our apartment.",
        "pron": "ool gest bringz ı gift tu aur ıPAARTmınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' kelimesi sayılabilir tekil isim ('guest') ile değil çoğul isimle ('All guests bring') kullanılır."
      },
      {
        "en": "Each guest brings a gift to our apartment.",
        "pron": "iiç gest bringz ı gift tu aur ıPAARTmınt",
        "tag": "Each + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Each' (her bir) kelimesinden sonra mutlaka tekil sayılabilir isim ('guest') ve tekil fiil ('brings') gelir.",
    "expEN": "'Each' is always followed by a singular countable noun ('guest') and a singular verb ('brings').",
    "expUA": "Після 'each' завжди стоїть злічуваний іменник в однині ('guest') та дієслово в однині ('brings')."
  },
  {
    "level": "A2",
    "sentenceType": "PAIR_WORDS",
    "category": "Wh- Sorusu - Which of the two + Tekil Fiil (Şehir İçi Ulaşım)",
    "tr": "İki metrodan hangisi alışveriş merkezinin yakınında duruyor?",
    "ua": "Яке́ з двох метро́ зупиня́ється бі́ля торго́вого це́нтру?",
    "uaPron": "yaKE z dvoh metRO zupıNYAyetsya Bİlya torHOvoho TSENtru",
    "correctIndex": 2,
    "options": [
      {
        "en": "Which of the two subways stop near the shopping mall?",
        "pron": "viç ov dı tuu SABveyz stap niır dı ŞAping mool",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Which of the two + çoğul isim' yapısı iki seçenekten tek bir tanesini sorduğu için tekil fiil ('stops') alır."
      },
      {
        "en": "Which of the two subway stops near the shopping mall?",
        "pron": "viç ov dı tuu SABvey staps niır dı ŞAping mool",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'the two' ifadesinden sonra gelen isim çoğul ('subways') olmalıdır."
      },
      {
        "en": "Which of the two subways stops near the shopping mall?",
        "pron": "viç ov dı tuu SABveyz staps niır dı ŞAping mool",
        "tag": "Which of the two (Tekil)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Which of the two subways are stopping near the shopping mall?",
        "pron": "viç ov dı tuu SABveyz aar STAping niır dı ŞAping mool",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Which of the two' tekil özne kabul edildiği için çoğul 'are' yardımcı fiiliyle kullanılamaz."
      },
      {
        "en": "Which of the two subways does stops near the shopping mall?",
        "pron": "viç ov dı tuu SABveyz daz staps niır dı ŞAping mool",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Which' özneyi sorduğunda araya 'does' yardımcı fiili girmez; doğrudan '-s' takılı fiil ('stops') gelir."
      }
    ],
    "expTR": "'Which of the two + çoğul isim' kalıbı iki seçenek arasından tek bir tanesini sorduğu için fiil tekil ('stops') çekimlenir.",
    "expEN": "'Which of the two + plural noun' asks about one single choice out of two, so it takes a singular verb ('stops').",
    "expUA": "Конструкція 'Which of the two + множина' запитує про один варіант із двох, тому дієслово стоїть в однині ('stops')."
  },
  {
    "level": "A2",
    "sentenceType": "ALL_EVERY",
    "category": "All + Çoğul İsim + Çoğul Fiil (Ev Arkadaşları ve Rutin)",
    "tr": "Tüm ev arkadaşlarım mutfakta kahvaltı hazırlar.",
    "ua": "Усі́ мої́ сусі́ди по кімна́ті готу́ють сніда́нок на ку́хні.",
    "uaPron": "uSİ moYİ suSİdı po kimNAti hoTUyut sniDAnok na KUHni",
    "correctIndex": 1,
    "options": [
      {
        "en": "All my roommates makes breakfast in the kitchen.",
        "pron": "ool may RUUMmeyts meyks BREKfıst in dı Kİçın",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'All my roommates' çoğul bir öznedir; Geniş Zamanda fiil '-s' almaz ('make')."
      },
      {
        "en": "All my roommates make breakfast in the kitchen.",
        "pron": "ool may RUUMmeyts meyk BREKfıst in dı Kİçın",
        "tag": "All + Çoğul Fiil",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "Every my roommates make breakfast in the kitchen.",
        "pron": "EVri may RUUMmeyts meyk BREKfıst in dı Kİçın",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every' kelimesinden sonra 'my' ve çoğul isim ('roommates') getirilemez."
      },
      {
        "en": "All my roommate make breakfast in the kitchen.",
        "pron": "ool may RUUMmeyt meyk BREKfıst in dı Kİçın",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Sayılabilir isimlerle 'All' kullanıldığında isim çoğul ('roommates') olmalıdır."
      },
      {
        "en": "Each roommates makes breakfast in the kitchen.",
        "pron": "iiç RUUMmeyts meyks BREKfıst in dı Kİçın",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra çoğul isim ('roommates') kullanılamaz."
      }
    ],
    "expTR": "'All + çoğul isim' ('All my roommates') çoğul bir özne oluşturur ve Geniş Zamanda yalın çoğul fiil ('make') alır.",
    "expEN": "'All + plural noun' ('All my roommates') forms a plural subject and takes the plural verb ('make').",
    "expUA": "'All + іменник у множині' ('All my roommates') вимагає дієслова у множині ('make')."
  },
  {
    "level": "A2",
    "sentenceType": "PAIR_WORDS",
    "category": "Neither ... nor + Yakın Özne Uyumu (Günlük Rutin)",
    "tr": "Ne komşum ne de hemşire bugün arabayı tamir ediyor.",
    "ua": "Ні мій сусі́д, ні медсестра́ сього́дні не ла́годять маши́ну.",
    "uaPron": "ni miy suSİD, ni medsesTRA syoHODni ne LAhodyat maŞInu",
    "correctIndex": 4,
    "options": [
      {
        "en": "Neither my neighbor nor the nurse fix the car today.",
        "pron": "Nİİdır may NEYbır nor dı nörs fiks dı kaar tuDEY",
        "tag": "Yakın Özne Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either ... or / Neither ... nor' Yakın Özne Uyumu Hatası: Fiile en yakın özne 'the nurse' (tekil) olduğu için Geniş Zamanda fiile '-es' takısı eklenmelidir ('fixes')."
      },
      {
        "en": "Neither my neighbor or the nurse fixes the car today.",
        "pron": "Nİİdır may NEYbır or dı nörs FİKız dı kaar tuDEY",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither' bağlacı 'or' ile değil her zaman 'nor' ile eşleşir ('neither ... nor')."
      },
      {
        "en": "Neither my neighbor nor the nurse doesn't fix the car today.",
        "pron": "Nİİdır may NEYbır nor dı nörs DAZınt fiks dı kaar tuDEY",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'doesn't fix' şeklinde olumsuz yapılmaz."
      },
      {
        "en": "Either my neighbor nor the nurse fixes the car today.",
        "pron": "İİdır may NEYbır nor dı nörs FİKız dı kaar tuDEY",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' ile 'nor' birlikte kullanılamaz; olumsuz eşleşme için 'neither ... nor' gerekir."
      },
      {
        "en": "Neither my neighbor nor the nurse fixes the car today.",
        "pron": "Nİİdır may NEYbır nor dı nörs FİKsız dı kaar tuDEY",
        "tag": "Neither ... nor",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Neither ... nor' yapısında fiil kendisine en yakın özneye ('the nurse' = tekil) uyar ve olumlu tekil formda ('fixes') çekimlenir.",
    "expEN": "With 'neither ... nor', the verb agrees with the closest subject ('the nurse' = singular) and takes '-es' ('fixes').",
    "expUA": "У конструкції 'neither ... nor' дієслово узгоджується з найближчим підметом ('the nurse' — однина): 'fixes'."
  },
  {
    "level": "A2",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Someone + Tekil Fiil (Ofis ve İletişim)",
    "tr": "Birisi her sabah ofise bir mesaj gönderiyor.",
    "ua": "Хтось щора́нку надсила́є повідо́млення в о́фіс.",
    "uaPron": "htos şçoRANku nadsıLAye poviDOMlennya v Ofis",
    "correctIndex": 1,
    "options": [
      {
        "en": "Someone send a message to the office every morning.",
        "pron": "SAMvan send ı MEsıc tu di Ofıs EVri MOORning",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Someone' belgisiz zamiri tekil kabul edilir; Geniş Zamanda fiile '-s' takısı eklenmelidir ('sends')."
      },
      {
        "en": "Someone sends a message to the office every morning.",
        "pron": "SAMvan sendz ı MEsıc tu di Ofıs EVri MOORning",
        "tag": "Someone + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Someone are sending a message to the office every morning.",
        "pron": "SAMvan aar SENding ı MEsıc tu di Ofıs EVri MOORning",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Someone' tekil özne olduğu için çoğul 'are' yardımcı fiiliyle kullanılamaz."
      },
      {
        "en": "Someones sends a message to the office every morning.",
        "pron": "SAMvanz sendz ı MEsıc tu di Ofıs EVri MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Belgisiz zamir olan 'someone' kelimesine çoğul '-s' takısı getirilmez."
      },
      {
        "en": "Nobody doesn't send a message to the office every morning.",
        "pron": "NOUbadi DAZınt send ı MEsıc tu di Ofıs EVri MOORning",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' zaten olumsuz olduğu için tekrar 'doesn't' eklenmez."
      }
    ],
    "expTR": "'Someone' belgisiz zamiri İngilizcede 3. tekil şahıs gibi çekimlenir ve Geniş Zamanda fiile '-s' alır ('sends').",
    "expEN": "'Someone' acts as a singular subject in English and takes '-s' in the Present Simple ('sends').",
    "expUA": "Неозначений займенник 'someone' в англійській мові вживається в однині та вимагає закінчення '-s' ('sends')."
  },
  {
    "level": "A2",
    "sentenceType": "ALL_EVERY",
    "category": "Every + Tekil İsim ve Tekil Fiil (Sinema ve Bilet)",
    "tr": "Her misafir filmden önce bir bilet satın alır.",
    "ua": "Ко́жен гість купу́є квито́к пе́ред фі́льмом.",
    "uaPron": "KOjen hist kuPUye kvıTOK PEred FİLmom",
    "correctIndex": 3,
    "options": [
      {
        "en": "Every guests buy a ticket before the movie.",
        "pron": "EVri gests bay ı Tİkıt biFOOR dı MUUvi",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every' kelimesinden sonra çoğul isim ('guests') ve çoğul fiil ('buy') gelmez."
      },
      {
        "en": "Every guest buy a ticket before the movie.",
        "pron": "EVri gest bay ı Tİkıt biFOOR dı MUUvi",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every guest' tekil özne olduğu için Geniş Zamanda fiile '-s' eklenmelidir ('buys')."
      },
      {
        "en": "Each guests buys a ticket before the movie.",
        "pron": "iiç gests bayz ı Tİkıt biFOOR dı MUUvi",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra isim mutlaka tekil ('guest') olmalıdır."
      },
      {
        "en": "Every guest buys a ticket before the movie.",
        "pron": "EVri gest bayz ı Tİkıt biFOOR dı MUUvi",
        "tag": "Every + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "All guest buys a ticket before the movie.",
        "pron": "ool gest bayz ı Tİkıt biFOOR dı MUUvi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' sayılabilir tekil isim ('guest') ile değil çoğul isimle ('All guests buy') kullanılır."
      }
    ],
    "expTR": "'Every' kelimesinden sonra mutlaka tekil sayılabilir isim ('guest') ve tekil fiil ('buys') gelir.",
    "expEN": "'Every' is always followed by a singular countable noun ('guest') and a singular verb ('buys').",
    "expUA": "Після 'every' завжди стоїть злічуваний іменник в однині ('guest') та дієслово в однині ('buys')."
  },
  {
    "level": "A2",
    "sentenceType": "INDEFINITE",
    "category": "Wh- Sorusu + Everybody + Tekil Fiil (Hafta Sonu Dinlenme)",
    "tr": "Hafta sonu herkes nerede dinleniyor?",
    "ua": "Де всі відпочива́ють на вихідни́х?",
    "uaPron": "de vsi vidpoçıVAyut na vıhidNIH",
    "correctIndex": 0,
    "options": [
      {
        "en": "Where does everybody rest on the weekend?",
        "pron": "veer daz EVribadi rest on dı Vİİkend",
        "tag": "Wh- + Everybody (Tekil)",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Where do everybody rest on the weekend?",
        "pron": "veer duu EVribadi rest on dı Vİİkend",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'everybody' tekil özne olduğu için Geniş Zaman sorusunda 'do' değil 'does' kullanılır."
      },
      {
        "en": "Where does everybody rests on the weekend?",
        "pron": "veer daz EVribadi rests on dı Vİİkend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'does' yardımcı fiili varken ana fiil yalın kalır, '-s' almaz ('rest')."
      },
      {
        "en": "Where are everybody resting on the weekend?",
        "pron": "veer aar EVribadi RESting on dı Vİİkend",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'everybody' tekil olduğu için 'are' kullanılamaz."
      },
      {
        "en": "Where everybody does rest on the weekend?",
        "pron": "veer EVribadi daz rest on dı Vİİkend",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'does' yardımcı fiili 'everybody' öznesinden önce gelmelidir."
      }
    ],
    "expTR": "'Everybody' tekil özne sayıldığı için Geniş Zaman Wh- sorularında 'does' yardımcı fiili ve yalın fiil ('rest') ile kurulur.",
    "expEN": "Because 'everybody' is singular, form Present Simple Wh- questions with 'does' and the base verb ('rest').",
    "expUA": "Оскільки 'everybody' вживається в однині, у питанні використовується 'does' та початкова форма дієслова ('rest')."
  },
  {
    "level": "A2",
    "sentenceType": "PAIR_WORDS",
    "category": "Either ... or + Yakın Özne Uyumu (Sosyal Hayat)",
    "tr": "Ya arkadaşlarım ya da kuzenim hafta sonu bir oyun seçiyor.",
    "ua": "Або́ мої́ дру́зі, або́ мій двою́рідний брат обира́є гру на вихідни́х.",
    "uaPron": "aBO moYİ DRUzi, aBO miy dvoYUrıdnıy brat obıRAye hru na vıhidNIH",
    "correctIndex": 2,
    "options": [
      {
        "en": "Either my friends or my cousin choose a game on the weekend.",
        "pron": "İİdır may frendz or may KAzın çuuz ı geym on dı Vİİkend",
        "tag": "Yakın Özne Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either ... or / Neither ... nor' Yakın Özne Uyumu Hatası: Fiile en yakın özne 'my cousin' (tekil) olduğu için Geniş Zamanda fiile '-es' takısı eklenmelidir ('chooses')."
      },
      {
        "en": "Either my friends and my cousin chooses a game on the weekend.",
        "pron": "İİdır may frendz end may KAzın ÇUUzız ı geym on dı Vİİkend",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil her zaman 'or' ile eşleşir."
      },
      {
        "en": "Either my friends or my cousin chooses a game on the weekend.",
        "pron": "İİdır may frendz or may KAzın ÇUUzız ı geym on dı Vİİkend",
        "tag": "Either ... or",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Both my friends or my cousin chooses a game on the weekend.",
        "pron": "bouθ may frendz or may KAzın ÇUUzız ı geym on dı Vİİkend",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı 'or' ile kullanılamaz; 'either ... or' gerekir."
      },
      {
        "en": "Either my friends nor my cousin chooses a game on the weekend.",
        "pron": "İİdır may frendz nor may KAzın ÇUUzız ı geym on dı Vİİkend",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' ile 'nor' birlikte kullanılmaz; olumlu seçim için 'either ... or' eşleşmesi korunmalıdır."
      }
    ],
    "expTR": "'Either ... or' kalıbında ilk özne ('my friends') çoğul olsa bile fiil kendisine en yakın özneye ('my cousin' = tekil) uyar ve '-es' alır ('chooses').",
    "expEN": "With 'either ... or', the verb agrees with the closest subject ('my cousin' = singular) and takes '-es' ('chooses').",
    "expUA": "У конструкції 'either ... or' дієслово узгоджується з найближчим підметом ('my cousin' — однина): 'chooses'."
  },
  {
    "level": "A2",
    "sentenceType": "PAIR_WORDS",
    "category": "Both ... and + Çoğul Fiil Uyumu (Seyahat ve Konaklama)",
    "tr": "Hem amcam hem de teyzem tatilde küçük bir otelde kalıyor.",
    "ua": "І мій дя́дько, і моя́ ті́тка зупиня́ються в мале́нькому готе́лі у відпу́стці.",
    "uaPron": "i miy DYADko, i moYA TİTka zupıNYAyutsya v maLENkomu hoTEli u vidPUSTtsi",
    "correctIndex": 2,
    "options": [
      {
        "en": "Both my uncle or my aunt stay at a small hotel on vacation.",
        "pron": "bouθ may ANkıl or may ent stey et ı smool houTEL on veyKEYşın",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı yalnızca 'and' ile eşleşir ('both ... and'); 'or' kullanılamaz."
      },
      {
        "en": "Both my uncle and my aunt stays at a small hotel on vacation.",
        "pron": "bouθ may ANkıl end may ent steyz et ı smool houTEL on veyKEYşın",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... and' yapısı iki kişiyi birleştirdiği için özne çoğul olur ve Geniş Zamanda fiil '-s' almaz ('stay')."
      },
      {
        "en": "Both my uncle and my aunt stay at a small hotel on vacation.",
        "pron": "bouθ may ANkıl end may ent stey et ı smool houTEL on veyKEYşın",
        "tag": "Both ... and (Çoğul)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Either my uncle and my aunt stay at a small hotel on vacation.",
        "pron": "İİdır may ANkıl end may ent stey et ı smool houTEL on veyKEYşın",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil 'or' ile kullanılır."
      },
      {
        "en": "Neither my uncle nor my aunt don't stay at a small hotel on vacation.",
        "pron": "Nİİdır may ANkıl nor may ent dount stey et ı smool houTEL on veyKEYşın",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'don't stay' şeklinde olumsuz yapılmaz."
      }
    ],
    "expTR": "'Both ... and' (hem ... hem de) kalıbı iki kişiyi birleştirdiği için daima çoğul fiil ('stay') ile kullanılır.",
    "expEN": "The pair 'both ... and' joins two people and always takes a plural verb ('stay').",
    "expUA": "Парний сполучник 'both ... and' об'єднує двох осіб і завжди вимагає дієслова у множині ('stay')."
  },
  {
    "level": "A2",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Everybody + Tekil Fiil (Hava Durumu)",
    "tr": "Bahçedeki herkes soğuk yağmurdan dolayı üşüyor.",
    "ua": "Усі́ в саду́ почува́ються холо́дно че́рез холо́дний дощ.",
    "uaPron": "uSİ v saDU poçuVAyutsya hoLODno ÇErez hoLODnıy doşç",
    "correctIndex": 0,
    "options": [
      {
        "en": "Everybody in the garden feels cold because of the rain.",
        "pron": "EVribadi in dı GAARdın fiilz kould biKOZ ov dı reyn",
        "tag": "Everybody + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Everybody in the garden feel cold because of the rain.",
        "pron": "EVribadi in dı GAARdın fiil kould biKOZ ov dı reyn",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everybody' belgisiz zamiri tekil kabul edilir; Geniş Zamanda fiile '-s' takısı eklenmelidir ('feels')."
      },
      {
        "en": "Everybody in the garden are feeling cold because of the rain.",
        "pron": "EVribadi in dı GAARdın aar Fİİling kould biKOZ ov dı reyn",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everybody' tekil özne olduğu için çoğul 'are' yardımcı fiiliyle kullanılamaz."
      },
      {
        "en": "Everybodys in the garden feels cold because of the rain.",
        "pron": "EVribadiz in dı GAARdın fiilz kould biKOZ ov dı reyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Belgisiz zamir olan 'everybody' kelimesine çoğul '-s' takısı getirilmez."
      },
      {
        "en": "Nobody in the garden doesn't feel cold because of the rain.",
        "pron": "NOUbadi in dı GAARdın DAZınt fiil kould biKOZ ov dı reyn",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' zaten olumsuz olduğu için tekrar 'doesn't' eklenmez."
      }
    ],
    "expTR": "'Everybody' belgisiz zamiri İngilizcede tekil özne sayılır ve Geniş Zamanda fiile '-s' alır ('feels').",
    "expEN": "'Everybody' acts as a singular subject in English and takes '-s' in the Present Simple ('feels').",
    "expUA": "Неозначений займенник 'everybody' в англійській мові вживається в однині та вимагає закінчення '-s' ('feels')."
  },
  {
    "level": "A2",
    "sentenceType": "ALL_EVERY",
    "category": "Each + Tekil İsim ve Tekil Fiil (Süpermarket ve Alışveriş)",
    "tr": "Süpermarketteki her müşteri kasiyere nakit ödeme yapar.",
    "ua": "Ко́жен покупе́ць у суперма́ркеті пла́тить каси́рові готі́вкою.",
    "uaPron": "KOjen pokuPETS u superMARketi PLAtıt kaSIrovi hoTİVkoyu",
    "correctIndex": 4,
    "options": [
      {
        "en": "Each guests at the supermarket pay the cashier in money.",
        "pron": "iiç gests et dı SUUpırmarkıt pey dı keŞİIR in MAni",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra çoğul isim ('guests') ve çoğul fiil ('pay') gelmez."
      },
      {
        "en": "Each guest at the supermarket pay the cashier.",
        "pron": "iiç gest et dı SUUpırmarkıt pey dı keŞİIR",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each guest' tekil özne olduğu için Geniş Zamanda fiile '-s' eklenmelidir ('pays')."
      },
      {
        "en": "Each guests at the supermarket pays the cashier.",
        "pron": "iiç gests et dı SUUpırmarkıt peyz dı keŞİIR",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kendisinden hemen sonra tekil sayılabilir isim ('guest') alır."
      },
      {
        "en": "All guest at the supermarket pays the cashier.",
        "pron": "ool gest et dı SUUpırmarkıt peyz dı keŞİIR",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' kelimesi sayılabilir tekil isim ('guest') ile değil çoğul isimle ('All guests pay') kullanılır."
      },
      {
        "en": "Each guest at the supermarket pays the cashier.",
        "pron": "iiç gest et dı SUUpırmarkıt peyz dı keŞİIR",
        "tag": "Each + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Each' (her bir) kelimesinden sonra mutlaka tekil sayılabilir isim ('guest') ve tekil fiil ('pays') gelir.",
    "expEN": "'Each' is always followed by a singular countable noun ('guest') and a singular verb ('pays').",
    "expUA": "Після 'each' завжди стоїть злічуваний іменник в однині ('guest') та дієслово в однині ('pays')."
  },
  {
    "level": "A2",
    "sentenceType": "PAIR_WORDS",
    "category": "Wh- Sorusu - Which of the two + Tekil Fiil (Alışveriş ve Kıyafet)",
    "tr": "İki ceketten hangisi seyahat için daha iyi uyuyor?",
    "ua": "Яка́ з двох ку́рток кра́ще підхо́дить для по́дорожі?",
    "uaPron": "yaKA z dvoh KURtok KRAşçe pidHOdıt dlya POdoroji",
    "correctIndex": 1,
    "options": [
      {
        "en": "Which of the two jackets look good for the trip?",
        "pron": "viç ov dı tuu CEkıts luk gud for dı trip",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Which of the two + çoğul isim' yapısı iki seçenekten tek bir tanesini sorduğu için tekil fiil ('looks') alır."
      },
      {
        "en": "Which of the two jackets looks good for the trip?",
        "pron": "viç ov dı tuu CEkıts luks gud for dı trip",
        "tag": "Which of the two (Tekil)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Which of the two jacket looks good for the trip?",
        "pron": "viç ov dı tuu CEkıt luks gud for dı trip",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'the two' ifadesinden sonra gelen isim çoğul ('jackets') olmalıdır."
      },
      {
        "en": "Which of the two jackets are looking good for the trip?",
        "pron": "viç ov dı tuu CEkıts aar LUking gud for dı trip",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Which of the two' tekil özne kabul edildiği için çoğul 'are' yardımcı fiiliyle kullanılamaz."
      },
      {
        "en": "Which of the two jackets does looks good for the trip?",
        "pron": "viç ov dı tuu CEkıts daz luks gud for dı trip",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Which' özneyi sorduğunda araya 'does' yardımcı fiili girmez; doğrudan '-s' takılı fiil ('looks') gelir."
      }
    ],
    "expTR": "'Which of the two + çoğul isim' kalıbı iki seçenek arasından tek bir tanesini sorduğu için fiil tekil ('looks') çekimlenir.",
    "expEN": "'Which of the two + plural noun' asks about one single choice out of two, so it takes a singular verb ('looks').",
    "expUA": "Конструкція 'Which of the two + множина' запитує про один варіант із двох, тому дієслово стоїть в однині ('looks')."
  },
  {
    "level": "A2",
    "sentenceType": "PAIR_WORDS",
    "category": "Neither of + Tekil Olumlu Fiil Uyumu (Seyahat ve Ulaşım)",
    "tr": "İki şoförden hiçbiri havaalanına erken varmıyor.",
    "ua": "Жо́ден із двох воді́їв не прибува́є в аеропо́рт ра́но.",
    "uaPron": "JOden iz dvoh vodiYİV ne prıbuVAye v aeroPORT RAno",
    "correctIndex": 3,
    "options": [
      {
        "en": "Neither of the two drivers doesn't arrive at the airport early.",
        "pron": "Nİİdır ov dı tuu DRAYvırz DAZınt ıRAYV et di ERport ÖÖRli",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither' zaten olumsuz anlam taşır; yanına tekrar 'doesn't' getirilerek çift olumsuzluk yapılmaz."
      },
      {
        "en": "Neither of the two drivers arrive at the airport early.",
        "pron": "Nİİdır ov dı tuu DRAYvırz ıRAYV et di ERport ÖÖRli",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither of the two + çoğul isim' yapısı iki kişiden hiçbiri anlamında tekil fiil ('arrives') alır."
      },
      {
        "en": "Neither of the two drivers don't arrive at the airport early.",
        "pron": "Nİİdır ov dı tuu DRAYvırz dount ıRAYV et di ERport ÖÖRli",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither' kelimesinin bulunduğu cümlede 'don't' olumsuz yardımcı fiili kullanılamaz."
      },
      {
        "en": "Neither of the two drivers arrives at the airport early.",
        "pron": "Nİİdır ov dı tuu DRAYvırz ıRAYVZ et di ERport ÖÖRli",
        "tag": "Neither of + Tekil Fiil",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Neither of the two driver arrives at the airport early.",
        "pron": "Nİİdır ov dı tuu DRAYvır ıRAYVZ et di ERport ÖÖRli",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'the two' ifadesinden sonra gelen isim çoğul ('drivers') olmalıdır."
      }
    ],
    "expTR": "'Neither of the two + çoğul isim' yapısı kendi içinde olumsuz olduğu için fiil olumlu ve tekil çekimlenir ('arrives').",
    "expEN": "'Neither of the two + plural noun' is already negative, so it takes a positive singular verb ('arrives').",
    "expUA": "Конструкція 'Neither of the two + множина' вже має заперечне значення, тому дієслово вживається у стверджувальній формі однини ('arrives')."
  },
  {
    "level": "A2",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Nobody + Tekil Olumlu Fiil (Ofis ve İletişim)",
    "tr": "Ofiste hiç kimse e-postayı anlamıyor.",
    "ua": "Ніхто́ в о́фісі не розумі́є електро́нного листа́.",
    "uaPron": "nihTO v Ofisi ne rozuMİye elektrONnoho lısTA",
    "correctIndex": 0,
    "options": [
      {
        "en": "Nobody in the office understands the email.",
        "pron": "NOUbadi in di Ofıs andırSTENDZ di İİmeyl",
        "tag": "Nobody + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Nobody in the office doesn't understand the email.",
        "pron": "NOUbadi in di Ofıs DAZınt andırSTEND di İİmeyl",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' zaten olumsuz anlam taşır; yanına tekrar 'doesn't' getirilerek çift olumsuzluk yapılmaz."
      },
      {
        "en": "Nobody in the office understand the email.",
        "pron": "NOUbadi in di Ofıs andırSTEND di İİmeyl",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Nobody' tekil özne kabul edilir; Geniş Zamanda fiile '-s' takısı eklenmelidir ('understands')."
      },
      {
        "en": "Nobody in the office don't understand the email.",
        "pron": "NOUbadi in di Ofıs dount andırSTEND di İİmeyl",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' hem tekil hem olumsuz olduğu için 'don't' ile kullanılamaz."
      },
      {
        "en": "Nobody in the office are understanding the email.",
        "pron": "NOUbadi in di Ofıs aar andırSTENding di İİmeyl",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Nobody' tekil özne olduğu için çoğul 'are' ile kullanılamaz."
      }
    ],
    "expTR": "'Nobody' belgisiz zamiri hem kendi başına olumsuzluk verir ('doesn't' almaz) hem de 3. tekil şahıs fiili ('understands') alır.",
    "expEN": "'Nobody' is already negative (no 'doesn't') and takes a singular verb ('understands').",
    "expUA": "Займенник 'nobody' вже містить заперечення (без 'doesn't') і вимагає дієслова в однині ('understands')."
  },
  {
    "level": "A2",
    "sentenceType": "PAIR_WORDS",
    "category": "Either ... or + Yakın Özne Uyumu (Komşuluk ve İletişim)",
    "tr": "Ya annemler ya da ev arkadaşım komşuya mesaj atıyor.",
    "ua": "Або́ мої́ батьки́, або́ мій сусі́д по кімна́ті пи́ше повідо́млення сусі́дові.",
    "uaPron": "aBO moYİ batKI, aBO miy suSİD po kimNAti PIşe poviDOMlennya suSİdovi",
    "correctIndex": 3,
    "options": [
      {
        "en": "Either my parents or my roommate text the neighbor.",
        "pron": "İİdır may PERınts or may RUUMmeyt tekst dı NEYbır",
        "tag": "Yakın Özne Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either ... or / Neither ... nor' Yakın Özne Uyumu Hatası: Fiile en yakın özne 'my roommate' (tekil) olduğu için Geniş Zamanda fiile '-s' takısı eklenmelidir ('texts')."
      },
      {
        "en": "Either my parents and my roommate texts the neighbor.",
        "pron": "İİdır may PERınts end may RUUMmeyt teksts dı NEYbır",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil her zaman 'or' ile eşleşir."
      },
      {
        "en": "Both my parents or my roommate texts the neighbor.",
        "pron": "bouθ may PERınts or may RUUMmeyt teksts dı NEYbır",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı 'or' ile kullanılamaz; 'either ... or' gerekir."
      },
      {
        "en": "Either my parents or my roommate texts the neighbor.",
        "pron": "İİdır may PERınts or may RUUMmeyt teksts dı NEYbır",
        "tag": "Either ... or",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Either my parents nor my roommate texts the neighbor.",
        "pron": "İİdır may PERınts nor may RUUMmeyt teksts dı NEYbır",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' ile 'nor' birlikte kullanılmaz; olumlu seçim için 'either ... or' eşleşmesi korunmalıdır."
      }
    ],
    "expTR": "'Either ... or' kalıbında ilk özne ('my parents') çoğul olsa bile fiil kendisine en yakın özneye ('my roommate' = tekil) uyar ve '-s' alır ('texts').",
    "expEN": "With 'either ... or', the verb agrees with the closest subject ('my roommate' = singular) and takes '-s' ('texts').",
    "expUA": "У конструкції 'either ... or' дієслово узгоджується з найближчим підметом ('my roommate' — однина): 'texts'."
  },
  {
    "level": "A2",
    "sentenceType": "ALL_EVERY",
    "category": "Every + Tekil İsim ve Tekil Fiil (Müzik ve Parti Hazırlığı)",
    "tr": "Her öğrenci partiden önce bir şarkı çalışır.",
    "ua": "Ко́жен студе́нт репети́рує пі́сню пе́ред вечі́ркою.",
    "uaPron": "KOjen stuDENT repeTIruye PİSnyu PEred veÇİRkoyu",
    "correctIndex": 1,
    "options": [
      {
        "en": "Every students practice a song before the party.",
        "pron": "EVri STUUdınts PREKtıs ı soong biFOOR dı PAARti",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every' kelimesinden sonra çoğul isim ('students') ve çoğul fiil ('practice') gelmez."
      },
      {
        "en": "Every student practices a song before the party.",
        "pron": "EVri STUUdınt PREKtısız ı soong biFOOR dı PAARti",
        "tag": "Every + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "Every student practice a song before the party.",
        "pron": "EVri STUUdınt PREKtıs ı soong biFOOR dı PAARti",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every student' tekil özne olduğu için Geniş Zamanda fiile '-s' eklenmelidir ('practices')."
      },
      {
        "en": "Each students practices a song before the party.",
        "pron": "iiç STUUdınts PREKtısız ı soong biFOOR dı PAARti",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra isim mutlaka tekil ('student') olmalıdır."
      },
      {
        "en": "All student practices a song before the party.",
        "pron": "ool STUUdınt PREKtısız ı soong biFOOR dı PAARti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' sayılabilir tekil isim ('student') ile değil çoğul isimle ('All students practice') kullanılır."
      }
    ],
    "expTR": "'Every' kelimesinden sonra mutlaka tekil sayılabilir isim ('student') ve tekil fiil ('practices') gelir.",
    "expEN": "'Every' is always followed by a singular countable noun ('student') and a singular verb ('practices').",
    "expUA": "Після 'every' завжди стоїть злічуваний іменник в однині ('student') та дієслово в однині ('practices')."
  },
  {
    "level": "A2",
    "sentenceType": "PAIR_WORDS",
    "category": "Both ... and + Çoğul Fiil Uyumu (Tatil ve Seyahat)",
    "tr": "Hem hemşire hem de kasiyer bayram tatilinde seyahat eder.",
    "ua": "І медсестра́, і каси́р подорожу́ють на свя́то.",
    "uaPron": "i medsesTRA, i kaSIR podoroJUyut na SVYAto",
    "correctIndex": 4,
    "options": [
      {
        "en": "Both the nurse or the cashier travel on the holiday.",
        "pron": "bouθ dı nörs or dı keŞİIR TREvıl on dı HAlıdey",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı yalnızca 'and' ile eşleşir ('both ... and'); 'or' kullanılamaz."
      },
      {
        "en": "Both the nurse and the cashier travels on the holiday.",
        "pron": "bouθ dı nörs end dı keŞİIR TREvılz on dı HAlıdey",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... and' yapısı iki kişiyi birleştirdiği için özne çoğul olur ve Geniş Zamanda fiil '-s' almaz ('travel')."
      },
      {
        "en": "Either the nurse and the cashier travel on the holiday.",
        "pron": "İİdır dı nörs end dı keŞİIR TREvıl on dı HAlıdey",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil 'or' ile kullanılır."
      },
      {
        "en": "Neither the nurse nor the cashier don't travel on the holiday.",
        "pron": "Nİİdır dı nörs nor dı keŞİIR dount TREvıl on dı HAlıdey",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'don't travel' şeklinde olumsuz yapılmaz."
      },
      {
        "en": "Both the nurse and the cashier travel on the holiday.",
        "pron": "bouθ dı nörs end dı keŞİIR TREvıl on dı HAlıdey",
        "tag": "Both ... and (Çoğul)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Both ... and' (hem ... hem de) kalıbı iki kişiyi birleştirdiği için daima çoğul fiil ('travel') ile kullanılır.",
    "expEN": "The pair 'both ... and' joins two people and always takes a plural verb ('travel').",
    "expUA": "Парний сполучник 'both ... and' об'єднує двох осіб і завжди вимагає дієслова у множині ('travel')."
  },
  {
    "level": "A2",
    "sentenceType": "ALL_EVERY",
    "category": "Wh- Sorusu + Each + Tekil İsim (Doğum Günü Partisi)",
    "tr": "Her misafir doğum günü partisi için hangi hediyeyi seçiyor?",
    "ua": "Яки́й подару́нок ко́жен гість обира́є на вечі́рку до дня наро́дження?",
    "uaPron": "yaKIY podaRUnok KOjen hist obıRAye na veÇİRku do dnya naRODjennya",
    "correctIndex": 2,
    "options": [
      {
        "en": "What gift do each guest choose for the birthday party?",
        "pron": "vat gift duu iiç gest çuuz for dı BÖRθdey PAARti",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'each guest' tekil özne olduğu için Geniş Zaman sorusunda 'do' değil 'does' kullanılır."
      },
      {
        "en": "What gift does each guests choose for the birthday party?",
        "pron": "vat gift daz iiç gests çuuz for dı BÖRθdey PAARti",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra çoğul isim ('guests') gelmez; tekil ('guest') olmalıdır."
      },
      {
        "en": "What gift does each guest choose for the birthday party?",
        "pron": "vat gift daz iiç gest çuuz for dı BÖRθdey PAARti",
        "tag": "Wh- + Each (Tekil)",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "What gift does each guest chooses for the birthday party?",
        "pron": "vat gift daz iiç gest ÇUUzız for dı BÖRθdey PAARti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'does' yardımcı fiili varken ana fiil yalın kalır, '-es' almaz ('choose')."
      },
      {
        "en": "What gift are each guest choosing for the birthday party?",
        "pron": "vat gift aar iiç gest ÇUUzing for dı BÖRθdey PAARti",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'each guest' tekil olduğu için 'are' kullanılamaz."
      }
    ],
    "expTR": "'Each guest' tekil sayıldığı için Geniş Zaman Wh- sorularında 'does' yardımcı fiili ve yalın fiil ('choose') ile kurulur.",
    "expEN": "Because 'each guest' is singular, form Present Simple Wh- questions with 'does' and the base verb ('choose').",
    "expUA": "Оскільки 'each guest' вживається в однині, у питанні використовується 'does' і початкова форма дієслова ('choose')."
  },
  {
    "level": "A2",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Nothing + Tekil Olumlu Fiil (Ev ve Eşyalar)",
    "tr": "Oturma odasında masanın üzerinde hiçbir şey yok.",
    "ua": "У віта́льні на столі́ нічо́го нема́є.",
    "uaPron": "u viTALni na stoLİ niÇOho neMAye",
    "correctIndex": 2,
    "options": [
      {
        "en": "Nothing in the living room isn't on the table.",
        "pron": "NAθing in dı Lİving ruum İzınt on dı TEYbıl",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nothing' zaten olumsuz anlam taşır; yanına tekrar 'isn't' getirilerek çift olumsuzluk yapılmaz."
      },
      {
        "en": "Nothing in the living room are on the table.",
        "pron": "NAθing in dı Lİving ruum aar on dı TEYbıl",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Nothing' belgisiz zamiri daima tekil fiil ('is') alır; çoğul 'are' kullanılamaz."
      },
      {
        "en": "Nothing in the living room is on the table.",
        "pron": "NAθing in dı Lİving ruum iz on dı TEYbıl",
        "tag": "Nothing + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Nothings in the living room is on the table.",
        "pron": "NAθingz in dı Lİving ruum iz on dı TEYbıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Belgisiz zamir olan 'nothing' kelimesine çoğul '-s' takısı getirilmez."
      },
      {
        "en": "Nothing in the living room were on the table.",
        "pron": "NAθing in dı Lİving ruum vöör on dı TEYbıl",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Nothing' tekil özne kabul edilir; çoğul yardımcı fiil ('were') ile kullanılamaz."
      }
    ],
    "expTR": "'Nothing' belgisiz zamiri hem kendi başına olumsuzluk verir ('isn't' almaz) hem de daima tekil fiil ('is') ile kullanılır.",
    "expEN": "'Nothing' is already negative (no 'isn't') and always takes a singular verb ('is').",
    "expUA": "Займенник 'nothing' вже має заперечне значення (без 'isn't') і вимагає дієслова в однині ('is')."
  },
  {
    "level": "A2",
    "sentenceType": "PAIR_WORDS",
    "category": "Neither ... nor + Yakın Özne Uyumu (Seyahat ve Ulaşım)",
    "tr": "Ne ev arkadaşım ne de kuzenlerim havaalanına araba sürüyor.",
    "ua": "Ні мій сусі́д по кімна́ті, ні мої́ двою́рідні брати́ не ї́дуть маши́ною в аеропо́рт.",
    "uaPron": "ni miy suSİD po kimNAti, ni moYİ dvoYUrıdni braTI ne Yİdut maŞInoyu v aeroPORT",
    "correctIndex": 4,
    "options": [
      {
        "en": "Neither my roommate nor my cousins drives to the airport.",
        "pron": "Nİİdır may RUUMmeyt nor may KAzınz drayvz tu di ERport",
        "tag": "Yakın Özne Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either ... or / Neither ... nor' Yakın Özne Uyumu Hatası: Fiile en yakın özne 'my cousins' (çoğul) olduğu için Geniş Zamanda fiil '-s' almaz ('drive')."
      },
      {
        "en": "Neither my roommate or my cousins drive to the airport.",
        "pron": "Nİİdır may RUUMmeyt or may KAzınz drayv tu di ERport",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither' bağlacı 'or' ile değil her zaman 'nor' ile eşleşir ('neither ... nor')."
      },
      {
        "en": "Neither my roommate nor my cousins don't drive to the airport.",
        "pron": "Nİİdır may RUUMmeyt nor may KAzınz dount drayv tu di ERport",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'don't drive' şeklinde olumsuz yapılmaz."
      },
      {
        "en": "Either my roommate nor my cousins drive to the airport.",
        "pron": "İİdır may RUUMmeyt nor may KAzınz drayv tu di ERport",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' ile 'nor' birlikte kullanılmaz; olumsuz eşleşme için 'neither ... nor' gerekir."
      },
      {
        "en": "Neither my roommate nor my cousins drive to the airport.",
        "pron": "Nİİdır may RUUMmeyt nor may KAzınz drayv tu di ERport",
        "tag": "Neither ... nor",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Neither ... nor' yapısında fiil kendisine en yakın özneye ('my cousins' = çoğul) göre çekimlenir ve olumlu ('drive') yazılır.",
    "expEN": "With 'neither ... nor', the verb agrees with the closest subject ('my cousins' = plural) and stays positive ('drive').",
    "expUA": "У конструкції 'neither ... nor' дієслово узгоджується з найближчим підметом ('my cousins' — множина): 'drive'."
  },
  {
    "level": "A2",
    "sentenceType": "ALL_EVERY",
    "category": "Every + Tekil İsim ve Tekil Fiil (Sınav Hazırlığı)",
    "tr": "Her öğrenci sınavdan önce ödevini bitirir.",
    "ua": "Ко́жен студе́нт закі́нчує дома́шнє завда́ння пе́ред і́спитом.",
    "uaPron": "KOjen stuDENT zaKİNçuye doMAŞnye zavDANnya PEred İSpıtom",
    "correctIndex": 0,
    "options": [
      {
        "en": "Every student finishes the homework before the exam.",
        "pron": "EVri STUUdınt Fİnışız dı HOUMvörk biFOOR di igZEM",
        "tag": "Every + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "Every students finish the homework before the exam.",
        "pron": "EVri STUUdınts Fİnış dı HOUMvörk biFOOR di igZEM",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every' kelimesinden sonra çoğul isim ('students') ve çoğul fiil ('finish') gelmez."
      },
      {
        "en": "Every student finish the homework before the exam.",
        "pron": "EVri STUUdınt Fİnış dı HOUMvörk biFOOR di igZEM",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every student' tekil özne olduğu için Geniş Zamanda fiile '-es' eklenmelidir ('finishes')."
      },
      {
        "en": "Each students finishes the homework before the exam.",
        "pron": "iiç STUUdınts Fİnışız dı HOUMvörk biFOOR di igZEM",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra isim mutlaka tekil ('student') olmalıdır."
      },
      {
        "en": "All student finishes the homework before the exam.",
        "pron": "ool STUUdınt Fİnışız dı HOUMvörk biFOOR di igZEM",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' sayılabilir tekil isim ('student') ile değil çoğul isimle ('All students finish') kullanılır."
      }
    ],
    "expTR": "'Every' kelimesinden sonra mutlaka tekil sayılabilir isim ('student') ve tekil fiil ('finishes') gelir.",
    "expEN": "'Every' is always followed by a singular countable noun ('student') and a singular verb ('finishes').",
    "expUA": "Після 'every' завжди стоїть злічуваний іменник в однині ('student') та дієслово в однині ('finishes')."
  },
  {
    "level": "A2",
    "sentenceType": "PAIR_WORDS",
    "category": "Both ... and + Çoğul Fiil Uyumu (Günlük Rutin & Spor)",
    "tr": "Hem amcam hem de komşum parkta egzersiz yapıyor.",
    "ua": "І мій дя́дько, і мій сусі́д трену́ються в па́рку.",
    "uaPron": "i miy DYADko, i miy suSİD treNUyutsya v PARku",
    "correctIndex": 3,
    "options": [
      {
        "en": "Both my uncle or my neighbor exercise at the park.",
        "pron": "bouθ may ANkıl or may NEYbır EKırsayz et dı paark",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı yalnızca 'and' ile eşleşir ('both ... and'); 'or' kullanılamaz."
      },
      {
        "en": "Both my uncle and my neighbor exercises at the park.",
        "pron": "bouθ may ANkıl end may NEYbır EKırsayzız et dı paark",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... and' yapısı iki kişiyi birleştirdiği için özne çoğul olur ve Geniş Zamanda fiil '-s' almaz ('exercise')."
      },
      {
        "en": "Either my uncle and my neighbor exercise at the park.",
        "pron": "İİdır may ANkıl end may NEYbır EKırsayz et dı paark",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil 'or' ile kullanılır."
      },
      {
        "en": "Both my uncle and my neighbor exercise at the park.",
        "pron": "bouθ may ANkıl end may NEYbır EKırsayz et dı paark",
        "tag": "Both ... and (Çoğul)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Neither my uncle nor my neighbor don't exercise at the park.",
        "pron": "Nİİdır may ANkıl nor may NEYbır dount EKırsayz et dı paark",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'don't exercise' şeklinde olumsuz yapılmaz."
      }
    ],
    "expTR": "'Both ... and' (hem ... hem de) kalıbı iki kişiyi birleştirdiği için daima çoğul fiil ('exercise') ile kullanılır.",
    "expEN": "The pair 'both ... and' joins two people and always takes a plural verb ('exercise').",
    "expUA": "Парний сполучник 'both ... and' об'єднує двох осіб і завжди вимагає дієслова у множині ('exercise')."
  },
  {
    "level": "A2",
    "sentenceType": "ALL_EVERY",
    "category": "Wh- Sorusu + Each + Tekil İsim (Sağlık ve Hastane)",
    "tr": "Her hemşire hastanede hangi ilacı verir?",
    "ua": "Які́ лі́ки дає́ ко́жна медсестра́ в ліка́рні?",
    "uaPron": "yaKİ Lİkı daYE KOJna medsesTRA v liKARni",
    "correctIndex": 1,
    "options": [
      {
        "en": "What medicine do each nurse give at the hospital?",
        "pron": "vat MEdısın duu iiç nörs giv et dı HAspıtıl",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'each nurse' tekil özne olduğu için Geniş Zaman sorusunda 'do' değil 'does' kullanılır."
      },
      {
        "en": "What medicine does each nurse give at the hospital?",
        "pron": "vat MEdısın daz iiç nörs giv et dı HAspıtıl",
        "tag": "Wh- + Each (Tekil)",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "What medicine does each nurses give at the hospital?",
        "pron": "vat MEdısın daz iiç NÖRsız giv et dı HAspıtıl",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra çoğul isim ('nurses') gelmez; tekil ('nurse') olmalıdır."
      },
      {
        "en": "What medicine does each nurse gives at the hospital?",
        "pron": "vat MEdısın daz iiç nörs givz et dı HAspıtıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'does' yardımcı fiili varken ana fiil yalın kalır, '-s' almaz ('give')."
      },
      {
        "en": "What medicine are each nurse giving at the hospital?",
        "pron": "vat MEdısın aar iiç nörs Gİving et dı HAspıtıl",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'each nurse' tekil olduğu için 'are' kullanılamaz."
      }
    ],
    "expTR": "'Each nurse' tekil sayıldığı için Geniş Zaman Wh- sorularında 'does' yardımcı fiili ve yalın fiil ('give') ile kurulur.",
    "expEN": "Because 'each nurse' is singular, form Present Simple Wh- questions with 'does' and the base verb ('give').",
    "expUA": "Оскільки 'each nurse' вживається в однині, у питанні використовується 'does' і початкова форма дієслова ('give')."
  },
  {
    "level": "A2",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Someone + Tekil Fiil (Alışveriş Merkezi)",
    "tr": "Alışveriş merkezinde birisi bir çantayı unutuyor.",
    "ua": "Хтось у торго́вому це́нтрі забува́є су́мку.",
    "uaPron": "htos u torHOvomu TSENtri zabuVAye SUMku",
    "correctIndex": 4,
    "options": [
      {
        "en": "Someone at the shopping mall forget a bag.",
        "pron": "SAMvan et dı ŞAping mool fırGET ı beg",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Someone' belgisiz zamiri tekil kabul edilir; Geniş Zamanda fiile '-s' takısı eklenmelidir ('forgets')."
      },
      {
        "en": "Someone at the shopping mall are forgetting a bag.",
        "pron": "SAMvan et dı ŞAping mool aar fırGEting ı beg",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Someone' tekil özne olduğu için çoğul 'are' yardımcı fiiliyle kullanılamaz."
      },
      {
        "en": "Someones at the shopping mall forgets a bag.",
        "pron": "SAMvanz et dı ŞAping mool fırGETS ı beg",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Belgisiz zamir olan 'someone' kelimesine çoğul '-s' takısı getirilmez."
      },
      {
        "en": "Nobody at the shopping mall doesn't forget a bag.",
        "pron": "NOUbadi et dı ŞAping mool DAZınt fırGET ı beg",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' zaten olumsuz olduğu için tekrar 'doesn't' eklenmez."
      },
      {
        "en": "Someone at the shopping mall forgets a bag.",
        "pron": "SAMvan et dı ŞAping mool fırGETS ı beg",
        "tag": "Someone + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Someone' belgisiz zamiri İngilizcede 3. tekil şahıs gibi çekimlenir ve Geniş Zamanda fiile '-s' alır ('forgets').",
    "expEN": "'Someone' acts as a third-person singular subject and takes '-s' in the Present Simple ('forgets').",
    "expUA": "Займенник 'someone' узгоджується в третій особі однини та вимагає закінчення '-s' ('forgets')."
  },
  {
    "level": "A2",
    "sentenceType": "PAIR_WORDS",
    "category": "Either ... or + Yakın Özne Uyumu (Restoran Ortamı)",
    "tr": "Ya garson ya da kasiyerler yemeği getiriyor.",
    "ua": "Або́ офіціа́нт, або́ каси́ри прино́сять ї́жу.",
    "uaPron": "aBO ofitsiANT, aBO kaSIrı prıNOsyat Yİju",
    "correctIndex": 1,
    "options": [
      {
        "en": "Either the waiter or the cashiers brings the food.",
        "pron": "İİdır dı VEYtır or dı keŞİIRZ bringz dı fuud",
        "tag": "Yakın Özne Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either ... or / Neither ... nor' Yakın Özne Uyumu Hatası: Fiile en yakın özne 'the cashiers' (çoğul) olduğu için Geniş Zamanda fiil '-s' almaz ('bring')."
      },
      {
        "en": "Either the waiter or the cashiers bring the food.",
        "pron": "İİdır dı VEYtır or dı keŞİIRZ bring dı fuud",
        "tag": "Either ... or",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Either the waiter and the cashiers bring the food.",
        "pron": "İİdır dı VEYtır end dı keŞİIRZ bring dı fuud",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil her zaman 'or' ile eşleşir."
      },
      {
        "en": "Both the waiter or the cashiers bring the food.",
        "pron": "bouθ dı VEYtır or dı keŞİIRZ bring dı fuud",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı 'or' ile kullanılamaz; 'either ... or' gerekir."
      },
      {
        "en": "Either the waiter nor the cashiers bring the food.",
        "pron": "İİdır dı VEYtır nor dı keŞİIRZ bring dı fuud",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' ile 'nor' birlikte kullanılmaz; olumlu seçim için 'either ... or' eşleşmesi korunmalıdır."
      }
    ],
    "expTR": "'Either ... or' kalıbında fiil kendisine en yakın özneye ('the cashiers' = çoğul) göre çekimlenir ve '-s' almaz ('bring').",
    "expEN": "With 'either ... or', the verb agrees with the closest subject ('the cashiers' = plural) and takes 'bring'.",
    "expUA": "У конструкції 'either ... or' дієслово узгоджується з найближчим підметом ('the cashiers' — множина): 'bring'."
  },
  {
    "level": "A2",
    "sentenceType": "ALL_EVERY",
    "category": "Every + Tekil İsim ve Tekil Fiil (Otel ve Seyahat)",
    "tr": "Her turist otelde bir bilet alır.",
    "ua": "Ко́жен тури́ст отри́мує квито́к у готе́лі.",
    "uaPron": "KOjen tuRIST otRImuye kvıTOK u hoTEli",
    "correctIndex": 3,
    "options": [
      {
        "en": "Every tourists receive a ticket at the hotel.",
        "pron": "EVri TUrists riSİİV ı Tİkıt et dı houTEL",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every' kelimesinden sonra çoğul isim ('tourists') ve çoğul fiil ('receive') gelmez."
      },
      {
        "en": "Every tourist receive a ticket at the hotel.",
        "pron": "EVri TUrist riSİİV ı Tİkıt et dı houTEL",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every tourist' tekil özne olduğu için Geniş Zamanda fiile '-s' eklenmelidir ('receives')."
      },
      {
        "en": "Each tourists receives a ticket at the hotel.",
        "pron": "iiç TUrists riSİİVZ ı Tİkıt et dı houTEL",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra isim mutlaka tekil ('tourist') olmalıdır."
      },
      {
        "en": "Every tourist receives a ticket at the hotel.",
        "pron": "EVri TUrist riSİİVZ ı Tİkıt et dı houTEL",
        "tag": "Every + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "All tourist receives a ticket at the hotel.",
        "pron": "ool TUrist riSİİVZ ı Tİkıt et dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' sayılabilir tekil isim ('tourist') ile değil çoğul isimle ('All tourists receive') kullanılır."
      }
    ],
    "expTR": "'Every' kelimesinden sonra mutlaka tekil sayılabilir isim ('tourist') ve tekil fiil ('receives') gelir.",
    "expEN": "'Every' is always followed by a singular countable noun ('tourist') and a singular verb ('receives').",
    "expUA": "Після 'every' завжди стоїть злічуваний іменник в однині ('tourist') та дієслово в однині ('receives')."
  },
  {
    "level": "A2",
    "sentenceType": "PAIR_WORDS",
    "category": "Wh- Sorusu - Which of the two + Tekil Fiil (Havaalanı Ulaşımı)",
    "tr": "İki otobüsten hangisi bugün havaalanından ayrılıyor?",
    "ua": "Яки́й із двох авто́бусів сього́дні вируша́є з аеропо́рту?",
    "uaPron": "yaKIY iz dvoh avTObusiv syoHODni vıruŞAye z aeroPORtu",
    "correctIndex": 0,
    "options": [
      {
        "en": "Which of the two buses leaves the airport today?",
        "pron": "viç ov dı tuu BAsız liivz di ERport tuDEY",
        "tag": "Which of the two (Tekil)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Which of the two buses leave the airport today?",
        "pron": "viç ov dı tuu BAsız liiv di ERport tuDEY",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Which of the two + çoğul isim' yapısı iki seçenekten tek bir tanesini sorduğu için tekil fiil ('leaves') alır."
      },
      {
        "en": "Which of the two bus leaves the airport today?",
        "pron": "viç ov dı tuu bas liivz di ERport tuDEY",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'the two' ifadesinden sonra gelen isim çoğul ('buses') olmalıdır."
      },
      {
        "en": "Which of the two buses are leaving the airport today?",
        "pron": "viç ov dı tuu BAsız aar Lİİving di ERport tuDEY",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Which of the two' tekil özne kabul edildiği için çoğul 'are' yardımcı fiiliyle kullanılamaz."
      },
      {
        "en": "Which of the two buses does leaves the airport today?",
        "pron": "viç ov dı tuu BAsız daz liivz di ERport tuDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Which' özneyi sorduğunda araya 'does' yardımcı fiili girmez; doğrudan '-s' takılı fiil ('leaves') gelir."
      }
    ],
    "expTR": "'Which of the two + çoğul isim' kalıbı iki seçenek arasından tek bir tanesini sorduğu için fiil tekil ('leaves') çekimlenir.",
    "expEN": "'Which of the two + plural noun' asks about one single choice out of two, so it takes a singular verb ('leaves').",
    "expUA": "Конструкція 'Which of the two + множина' запитує про один варіант із двох, тому дієслово стоїть в однині ('leaves')."
  },
  {
    "level": "A2",
    "sentenceType": "ALL_EVERY",
    "category": "All + Çoğul İsim + Çoğul Fiil (Parti ve Sosyal Hayat)",
    "tr": "Tüm misafirler partideki müziği seviyor.",
    "ua": "Усі́ го́сті лю́блять му́зику на вечі́рці.",
    "uaPron": "uSİ HOSti LYUblyat MUzıku na veÇİRtsi",
    "correctIndex": 2,
    "options": [
      {
        "en": "All the guests loves the music at the party.",
        "pron": "ool dı gests lavz dı MYUUzık et dı PAARti",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'All the guests' çoğul bir öznedir; Geniş Zamanda fiil '-s' almaz ('love')."
      },
      {
        "en": "Every the guests love the music at the party.",
        "pron": "EVri dı gests lav dı MYUUzık et dı PAARti",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every' kelimesinden sonra 'the' ve çoğul isim ('guests') getirilemez."
      },
      {
        "en": "All the guests love the music at the party.",
        "pron": "ool dı gests lav dı MYUUzık et dı PAARti",
        "tag": "All + Çoğul Fiil",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "All the guest love the music at the party.",
        "pron": "ool dı gest lav dı MYUUzık et dı PAARti",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Sayılabilir isimlerle 'All' kullanıldığında isim çoğul ('guests') olmalıdır."
      },
      {
        "en": "Each guests loves the music at the party.",
        "pron": "iiç gests lavz dı MYUUzık et dı PAARti",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra çoğul isim ('guests') kullanılamaz."
      }
    ],
    "expTR": "'All + çoğul isim' ('All the guests') çoğul bir özne oluşturur ve Geniş Zamanda yalın çoğul fiil ('love') alır.",
    "expEN": "'All + plural noun' ('All the guests') forms a plural subject and takes the plural verb ('love').",
    "expUA": "'All + іменник у множині' ('All the guests') вимагає дієслова у множині ('love')."
  },
  {
    "level": "A2",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Everybody + Tekil Fiil (Tatil ve Hava Durumu)",
    "tr": "Tatilde herkes karı izliyor.",
    "ua": "Усі́ на відпочи́нку ди́вляться на сніг.",
    "uaPron": "uSİ na vidpoÇINku DIVlyatsya na snih",
    "correctIndex": 3,
    "options": [
      {
        "en": "Everybody on vacation watch the snow.",
        "pron": "EVribadi on veyKEYşın vaç dı snou",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everybody' belgisiz zamiri tekil kabul edilir; Geniş Zamanda fiile '-es' takısı eklenmelidir ('watches')."
      },
      {
        "en": "Everybody on vacation are watching the snow.",
        "pron": "EVribadi on veyKEYşın aar VAçing dı snou",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everybody' tekil özne olduğu için çoğul 'are' yardımcı fiiliyle kullanılamaz."
      },
      {
        "en": "Everybodys on vacation watches the snow.",
        "pron": "EVribadiz on veyKEYşın VAçız dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Belgisiz zamir olan 'everybody' kelimesine çoğul '-s' takısı getirilmez."
      },
      {
        "en": "Everybody on vacation watches the snow.",
        "pron": "EVribadi on veyKEYşın VAçız dı snou",
        "tag": "Everybody + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Nobody on vacation doesn't watch the snow.",
        "pron": "NOUbadi on veyKEYşın DAZınt vaç dı snou",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' zaten olumsuz olduğu için tekrar 'doesn't' eklenmez."
      }
    ],
    "expTR": "'Everybody' belgisiz zamiri İngilizcede tekil özne sayılır ve Geniş Zamanda fiile '-es' alır ('watches').",
    "expEN": "'Everybody' is treated as a singular subject in English and takes '-es' in the Present Simple ('watches').",
    "expUA": "Займенник 'everybody' в англійській мові вживається в однині та вимагає закінчення '-es' ('watches')."
  },
  {
    "level": "A2",
    "sentenceType": "PAIR_WORDS",
    "category": "Neither ... nor + Yakın Özne Uyumu (Aile ve Ev)",
    "tr": "Ne kuzenim ne de ebeveynlerim hafta sonu evde kalıyor.",
    "ua": "Ні мій двою́рідний брат, ні мої́ батьки́ не залиша́ються вдо́ма на вихідни́х.",
    "uaPron": "ni miy dvoYUrıdnıy brat, ni moYİ batKI ne zalıŞAyutsya VDOma na vıhidNIH",
    "correctIndex": 0,
    "options": [
      {
        "en": "Neither my cousin nor my parents stay at home on the weekend.",
        "pron": "Nİİdır may KAzın nor may PERınts stey et houm on dı Vİİkend",
        "tag": "Neither ... nor",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Neither my cousin nor my parents stays at home on the weekend.",
        "pron": "Nİİdır may KAzın nor may PERınts steyz et houm on dı Vİİkend",
        "tag": "Yakın Özne Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either ... or / Neither ... nor' Yakın Özne Uyumu Hatası: Fiile en yakın özne 'my parents' (çoğul) olduğu için Geniş Zamanda fiil '-s' almaz ('stay')."
      },
      {
        "en": "Neither my cousin or my parents stay at home on the weekend.",
        "pron": "Nİİdır may KAzın or may PERınts stey et houm on dı Vİİkend",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither' bağlacı 'or' ile değil her zaman 'nor' ile eşleşir ('neither ... nor')."
      },
      {
        "en": "Neither my cousin nor my parents don't stay at home on the weekend.",
        "pron": "Nİİdır may KAzın nor may PERınts dount stey et houm on dı Vİİkend",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'don't stay' şeklinde olumsuz yapılmaz."
      },
      {
        "en": "Either my cousin nor my parents stay at home on the weekend.",
        "pron": "İİdır may KAzın nor may PERınts stey et houm on dı Vİİkend",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' ile 'nor' birlikte kullanılmaz; olumsuz eşleşme için 'neither ... nor' gerekir."
      }
    ],
    "expTR": "'Neither ... nor' yapısında fiil kendisine en yakın özneye ('my parents' = çoğul) göre çekimlenir ve olumlu ('stay') yazılır.",
    "expEN": "With 'neither ... nor', the verb agrees with the closest subject ('my parents' = plural) and stays positive ('stay').",
    "expUA": "У конструкції 'neither ... nor' дієслово узгоджується з найближчим підметом ('my parents' — множина): 'stay'."
  },
  {
    "level": "A2",
    "sentenceType": "ALL_EVERY",
    "category": "Each + Tekil İsim ve Tekil Fiil (Ev İşleri)",
    "tr": "Her ev arkadaşı yemekten sonra yatak odasını temizler.",
    "ua": "Ко́жен сусі́д по кімна́ті прибира́є спа́льню пі́сля ї́жі.",
    "uaPron": "KOjen suSİD po kimNAti prıbıRAye SPALnyu PİSlya Yİji",
    "correctIndex": 4,
    "options": [
      {
        "en": "Each roommates clean the bedroom after dinner.",
        "pron": "iiç RUUMmeyts kliin dı BEDruum AAFtır Dİnır",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra çoğul isim ('roommates') ve çoğul fiil ('clean') gelmez."
      },
      {
        "en": "Each roommate clean the bedroom after dinner.",
        "pron": "iiç RUUMmeyt kliin dı BEDruum AAFtır Dİnır",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each roommate' tekil özne olduğu için Geniş Zamanda fiile '-s' eklenmelidir ('cleans')."
      },
      {
        "en": "Each roommates cleans the bedroom after dinner.",
        "pron": "iiç RUUMmeyts kliinz dı BEDruum AAFtır Dİnır",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kendisinden hemen sonra tekil sayılabilir isim ('roommate') alır."
      },
      {
        "en": "All roommate cleans the bedroom after dinner.",
        "pron": "ool RUUMmeyt kliinz dı BEDruum AAFtır Dİnır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' kelimesi sayılabilir tekil isim ('roommate') ile değil çoğul isimle ('All roommates clean') kullanılır."
      },
      {
        "en": "Each roommate cleans the bedroom after dinner.",
        "pron": "iiç RUUMmeyt kliinz dı BEDruum AAFtır Dİnır",
        "tag": "Each + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Each' (her bir) kelimesinden sonra mutlaka tekil sayılabilir isim ('roommate') ve tekil fiil ('cleans') gelir.",
    "expEN": "'Each' is always followed by a singular countable noun ('roommate') and a singular verb ('cleans').",
    "expUA": "Після 'each' завжди стоїть злічуваний іменник в однині ('roommate') та дієслово в однині ('cleans')."
  },
  {
    "level": "A2",
    "sentenceType": "PAIR_WORDS",
    "category": "Both ... and + Çoğul Fiil Uyumu (Alışveriş ve Giyim)",
    "tr": "Hem ayakkabılar hem de ceket mağazada ucuz değil ama iyi görünüyor.",
    "ua": "І взуття́, і ку́ртка до́бре ви́глядають у магази́ні.",
    "uaPron": "i vzutTYA, i KURtka DOBre vıhlyaDAyut u mahaZIni",
    "correctIndex": 2,
    "options": [
      {
        "en": "Both the shoes or the jacket look good in the store.",
        "pron": "bouθ dı şuuz or dı CEkıt luk gud in dı stoor",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı yalnızca 'and' ile eşleşir ('both ... and'); 'or' kullanılamaz."
      },
      {
        "en": "Both the shoes and the jacket looks good in the store.",
        "pron": "bouθ dı şuuz end dı CEkıt luks gud in dı stoor",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... and' yapısı iki öğeyi birleştirdiği için özne çoğul olur ve Geniş Zamanda fiil '-s' almaz ('look')."
      },
      {
        "en": "Both the shoes and the jacket look good in the store.",
        "pron": "bouθ dı şuuz end dı CEkıt luk gud in dı stoor",
        "tag": "Both ... and (Çoğul)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Either the shoes and the jacket look good in the store.",
        "pron": "İİdır dı şuuz end dı CEkıt luk gud in dı stoor",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil 'or' ile kullanılır."
      },
      {
        "en": "Neither the shoes nor the jacket don't look good in the store.",
        "pron": "Nİİdır dı şuuz nor dı CEkıt dount luk gud in dı stoor",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'don't look' şeklinde olumsuz yapılmaz."
      }
    ],
    "expTR": "'Both ... and' (hem ... hem de) kalıbı iki öğeyi birleştirdiği için daima çoğul fiil ('look') ile kullanılır.",
    "expEN": "The pair 'both ... and' joins two items and always takes a plural verb ('look').",
    "expUA": "Парний сполучник 'both ... and' об'єднує два предмети і завжди вимагає дієслова у множині ('look')."
  },
  {
    "level": "A2",
    "sentenceType": "INDEFINITE",
    "category": "Wh- Sorusu + Somebody + Tekil Fiil (Kafe ve İletişim)",
    "tr": "Kafede birisi neden şoförü arıyor?",
    "ua": "Чому́ хтось у кафе́ телефону́є водіє́ві?",
    "uaPron": "çoMU htos u kaFE telefoNUye vodiYEvi",
    "correctIndex": 1,
    "options": [
      {
        "en": "Why do somebody in the cafe call the driver?",
        "pron": "vay duu SAMbadi in dı kaFEY kool dı DRAYvır",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'somebody' tekil özne olduğu için Geniş Zaman sorusunda 'do' değil 'does' kullanılır."
      },
      {
        "en": "Why does somebody in the cafe call the driver?",
        "pron": "vay daz SAMbadi in dı kaFEY kool dı DRAYvır",
        "tag": "Wh- + Somebody (Tekil)",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Why does somebody in the cafe calls the driver?",
        "pron": "vay daz SAMbadi in dı kaFEY koolz dı DRAYvır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'does' yardımcı fiili varken ana fiil yalın kalır, '-s' almaz ('call')."
      },
      {
        "en": "Why are somebody in the cafe calling the driver?",
        "pron": "vay aar SAMbadi in dı kaFEY KOOling dı DRAYvır",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'somebody' tekil olduğu için 'are' kullanılamaz."
      },
      {
        "en": "Why somebody does call the driver in the cafe?",
        "pron": "vay SAMbadi daz kool dı DRAYvır in dı kaFEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'does' yardımcı fiili 'somebody' öznesinden önce gelmelidir."
      }
    ],
    "expTR": "'Somebody' tekil özne sayıldığı için Geniş Zaman Wh- sorularında 'does' yardımcı fiili ve yalın fiil ('call') ile kurulur.",
    "expEN": "Because 'somebody' is singular, form Present Simple Wh- questions with 'does' and the base verb ('call').",
    "expUA": "Оскільки 'somebody' вживається в однині, у питанні використовується 'does' та початкова форма дієслова ('call')."
  },
  {
    "level": "A2",
    "sentenceType": "PAIR_WORDS",
    "category": "Neither of + Tekil Olumlu Fiil Uyumu (Alışveriş ve Ulaşım)",
    "tr": "İki otobüsten hiçbiri marketin yakınında durmuyor.",
    "ua": "Жо́ден із двох авто́бусів не зупиня́ється бі́ля продукто́вого магази́ну.",
    "uaPron": "JOden iz dvoh avTObusiv ne zupıNYAyetsya Bİlya produkTOvoho mahaZInu",
    "correctIndex": 1,
    "options": [
      {
        "en": "Neither of the two buses doesn't stop near the grocery store.",
        "pron": "Nİİdır ov dı tuu BAsız DAZınt stap niır dı GROUsıri stoor",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither' zaten olumsuz anlam taşır; yanına tekrar 'doesn't' getirilerek çift olumsuzluk yapılmaz."
      },
      {
        "en": "Neither of the two buses stops near the grocery store.",
        "pron": "Nİİdır ov dı tuu BAsız staps niır dı GROUsıri stoor",
        "tag": "Neither of + Tekil Fiil",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Neither of the two buses stop near the grocery store.",
        "pron": "Nİİdır ov dı tuu BAsız stap niır dı GROUsıri stoor",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither of the two + çoğul isim' yapısı iki seçenekten hiçbiri anlamında tekil fiil ('stops') alır."
      },
      {
        "en": "Neither of the two buses don't stop near the grocery store.",
        "pron": "Nİİdır ov dı tuu BAsız dount stap niır dı GROUsıri stoor",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither' kelimesinin bulunduğu cümlede 'don't' olumsuz yardımcı fiili kullanılamaz."
      },
      {
        "en": "Neither of the two bus stops near the grocery store.",
        "pron": "Nİİdır ov dı tuu bas staps niır dı GROUsıri stoor",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'the two' ifadesinden sonra gelen isim çoğul ('buses') olmalıdır."
      }
    ],
    "expTR": "'Neither of the two + çoğul isim' yapısı kendi içinde olumsuz olduğu için fiil olumlu ve tekil çekimlenir ('stops').",
    "expEN": "'Neither of the two + plural noun' is already negative, so it takes a positive singular verb ('stops').",
    "expUA": "Конструкція 'Neither of the two + множина' вже має заперечне значення, тому дієслово вживається у стверджувальній формі однини ('stops')."
  },
  {
    "level": "A2",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Nobody + Tekil Olumlu Fiil (Otel ve İletişim)",
    "tr": "Otelde hiç kimse misafirin mesajını hatırlamıyor.",
    "ua": "Ніхто́ в готе́лі не пам'ята́є повідо́млення го́стя.",
    "uaPron": "nihTO v hoTEli ne pamyaTAye poviDOMlennya HOStya",
    "correctIndex": 4,
    "options": [
      {
        "en": "Nobody at the hotel doesn't remember the guest's message.",
        "pron": "NOUbadi et dı houTEL DAZınt riMEMbır dı gests MEsıc",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' zaten olumsuz anlam taşır; yanına tekrar 'doesn't' getirilerek çift olumsuzluk yapılmaz."
      },
      {
        "en": "Nobody at the hotel remember the guest's message.",
        "pron": "NOUbadi et dı houTEL riMEMbır dı gests MEsıc",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Nobody' tekil özne kabul edilir; Geniş Zamanda fiile '-s' takısı eklenmelidir ('remembers')."
      },
      {
        "en": "Nobody at the hotel don't remember the guest's message.",
        "pron": "NOUbadi et dı houTEL dount riMEMbır dı gests MEsıc",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' hem tekil hem olumsuz olduğu için 'don't' ile kullanılamaz."
      },
      {
        "en": "Nobody at the hotel are remembering the guest's message.",
        "pron": "NOUbadi et dı houTEL aar riMEMbıring dı gests MEsıc",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Nobody' tekil özne olduğu için çoğul 'are' ile kullanılamaz."
      },
      {
        "en": "Nobody at the hotel remembers the guest's message.",
        "pron": "NOUbadi et dı houTEL riMEMbırz dı gests MEsıc",
        "tag": "Nobody + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Nobody' belgisiz zamiri hem kendi başına olumsuzluk verir ('doesn't' almaz) hem de 3. tekil şahıs fiili ('remembers') alır.",
    "expEN": "'Nobody' is already negative (no 'doesn't') and takes a singular verb ('remembers').",
    "expUA": "Займенник 'nobody' вже містить заперечення (без 'doesn't') і вимагає дієслова в однині ('remembers')."
  },
  {
    "level": "A2",
    "sentenceType": "ALL_EVERY",
    "category": "Every + Tekil İsim ve Tekil Fiil (Ev Yaşamı)",
    "tr": "Her ev arkadaşı oturma odasında vakit geçirir.",
    "ua": "Ко́жен сусі́д по кімна́ті прово́дить час у віта́льні.",
    "uaPron": "KOjen suSİD po kimNAti proVOdıt ças u viTALni",
    "correctIndex": 2,
    "options": [
      {
        "en": "Every roommates spend time in the living room.",
        "pron": "EVri RUUMmeyts spend taym in dı Lİving ruum",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every' kelimesinden sonra çoğul isim ('roommates') ve çoğul fiil ('spend') gelmez."
      },
      {
        "en": "Every roommate spend time in the living room.",
        "pron": "EVri RUUMmeyt spend taym in dı Lİving ruum",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every roommate' tekil özne olduğu için Geniş Zamanda fiile '-s' eklenmelidir ('spends')."
      },
      {
        "en": "Every roommate spends time in the living room.",
        "pron": "EVri RUUMmeyt spendz taym in dı Lİving ruum",
        "tag": "Every + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "Each roommates spends time in the living room.",
        "pron": "iiç RUUMmeyts spendz taym in dı Lİving ruum",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra isim mutlaka tekil ('roommate') olmalıdır."
      },
      {
        "en": "All roommate spends time in the living room.",
        "pron": "ool RUUMmeyt spendz taym in dı Lİving ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' sayılabilir tekil isim ('roommate') ile değil çoğul isimle ('All roommates spend') kullanılır."
      }
    ],
    "expTR": "'Every' kelimesinden sonra mutlaka tekil sayılabilir isim ('roommate') ve tekil fiil ('spends') gelir.",
    "expEN": "'Every' is always followed by a singular countable noun ('roommate') and a singular verb ('spends').",
    "expUA": "Після 'every' завжди стоїть злічуваний іменник в однині ('roommate') та дієслово в однині ('spends')."
  },
  {
    "level": "A2",
    "sentenceType": "PAIR_WORDS",
    "category": "Either ... or + Yakın Özne Uyumu (Aile ve Mutfak)",
    "tr": "Ya teyzem ya da kuzenlerim mutfakta öğle yemeği hazırlıyor.",
    "ua": "Або́ моя́ ті́тка, або́ мої́ двою́рідні брати́ готу́ють обі́д на ку́хні.",
    "uaPron": "aBO moYA TİTka, aBO moYİ dvoYUrıdni braTI hoTUyut oBİD na KUHni",
    "correctIndex": 0,
    "options": [
      {
        "en": "Either my aunt or my cousins prepare lunch in the kitchen.",
        "pron": "İİdır may ent or may KAzınz priPER lanç in dı Kİçın",
        "tag": "Either ... or",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Either my aunt or my cousins prepares lunch in the kitchen.",
        "pron": "İİdır may ent or may KAzınz priPERZ lanç in dı Kİçın",
        "tag": "Yakın Özne Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either ... or / Neither ... nor' Yakın Özne Uyumu Hatası: Fiile en yakın özne 'my cousins' (çoğul) olduğu için Geniş Zamanda fiil '-s' almaz ('prepare')."
      },
      {
        "en": "Either my aunt and my cousins prepare lunch in the kitchen.",
        "pron": "İİdır may ent end may KAzınz priPER lanç in dı Kİçın",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil her zaman 'or' ile eşleşir."
      },
      {
        "en": "Both my aunt or my cousins prepare lunch in the kitchen.",
        "pron": "bouθ may ent or may KAzınz priPER lanç in dı Kİçın",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı 'or' ile kullanılamaz; 'either ... or' gerekir."
      },
      {
        "en": "Either my aunt nor my cousins prepare lunch in the kitchen.",
        "pron": "İİdır may ent nor may KAzınz priPER lanç in dı Kİçın",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' ile 'nor' birlikte kullanılmaz; olumlu seçim için 'either ... or' eşleşmesi korunmalıdır."
      }
    ],
    "expTR": "'Either ... or' kalıbında fiil kendisine en yakın özneye ('my cousins' = çoğul) göre çekimlenir ve '-s' almaz ('prepare').",
    "expEN": "With 'either ... or', the verb agrees with the closest subject ('my cousins' = plural) and takes 'prepare'.",
    "expUA": "У конструкції 'either ... or' дієслово узгоджується з найближчим підметом ('my cousins' — множина): 'prepare'."
  },
  {
    "level": "A2",
    "sentenceType": "INDEFINITE",
    "category": "Wh- Sorusu + Everybody + Tekil Fiil (Sosyal Hayat & Sinema)",
    "tr": "Filmden önce herkes nerede buluşuyor?",
    "ua": "Де всі зустріча́ються пе́ред фі́льмом?",
    "uaPron": "de vsi zustriÇAyutsya PEred FİLmom",
    "correctIndex": 3,
    "options": [
      {
        "en": "Where do everybody meet before the movie?",
        "pron": "veer duu EVribadi miit biFOOR dı MUUvi",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'everybody' tekil özne olduğu için Geniş Zaman sorusunda 'do' değil 'does' kullanılır."
      },
      {
        "en": "Where does everybody meets before the movie?",
        "pron": "veer daz EVribadi miits biFOOR dı MUUvi",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'does' yardımcı fiili varken ana fiil yalın kalır, '-s' almaz ('meet')."
      },
      {
        "en": "Where are everybody meeting before the movie?",
        "pron": "veer aar EVribadi Mİİting biFOOR dı MUUvi",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'everybody' tekil olduğu için 'are' kullanılamaz."
      },
      {
        "en": "Where does everybody meet before the movie?",
        "pron": "veer daz EVribadi miit biFOOR dı MUUvi",
        "tag": "Wh- + Everybody (Tekil)",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Where everybody does meet before the movie?",
        "pron": "veer EVribadi daz miit biFOOR dı MUUvi",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'does' yardımcı fiili 'everybody' öznesinden önce gelmelidir."
      }
    ],
    "expTR": "'Everybody' tekil özne sayıldığı için Geniş Zaman Wh- sorularında 'does' yardımcı fiili ve yalın fiil ('meet') ile kurulur.",
    "expEN": "Because 'everybody' is singular, form Present Simple Wh- questions with 'does' and the base verb ('meet').",
    "expUA": "Оскільки 'everybody' вживається в однині, у питанні використовується 'does' та початкова форма дієслова ('meet')."
  },
  {
    "level": "A2",
    "sentenceType": "PAIR_WORDS",
    "category": "Both ... and + Çoğul Fiil Uyumu (Sağlık ve Günlük Rutin)",
    "tr": "Hem teyzem hem de komşum her gün yüzüyor.",
    "ua": "І моя́ ті́тка, і мій сусі́д пла́вають щодня́.",
    "uaPron": "i moYA TİTka, i miy suSİD PLAvayut şçoDNYA",
    "correctIndex": 4,
    "options": [
      {
        "en": "Both my aunt or my neighbor swim every day.",
        "pron": "bouθ may ent or may NEYbır svim EVri dey",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı yalnızca 'and' ile eşleşir ('both ... and'); 'or' kullanılamaz."
      },
      {
        "en": "Both my aunt and my neighbor swims every day.",
        "pron": "bouθ may ent end may NEYbır svimz EVri dey",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... and' yapısı iki kişiyi birleştirdiği için özne çoğul olur ve Geniş Zamanda fiil '-s' almaz ('swim')."
      },
      {
        "en": "Either my aunt and my neighbor swim every day.",
        "pron": "İİdır may ent end may NEYbır svim EVri dey",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil 'or' ile kullanılır."
      },
      {
        "en": "Neither my aunt nor my neighbor don't swim every day.",
        "pron": "Nİİdır may ent nor may NEYbır dount svim EVri dey",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'don't swim' şeklinde olumsuz yapılmaz."
      },
      {
        "en": "Both my aunt and my neighbor swim every day.",
        "pron": "bouθ may ent end may NEYbır svim EVri dey",
        "tag": "Both ... and (Çoğul)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Both ... and' (hem ... hem de) kalıbı iki kişiyi birleştirdiği için daima çoğul fiil ('swim') ile kullanılır.",
    "expEN": "The pair 'both ... and' joins two people and always takes a plural verb ('swim').",
    "expUA": "Парний сполучник 'both ... and' об'єднує двох осіб і завжди вимагає дієслова у множині ('swim')."
  },
  {
    "level": "A2",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Everybody + Tekil Fiil (Ofis ve Mektup)",
    "tr": "Ofisteki herkes amcamdan gelen mektubu okuyor.",
    "ua": "Усі́ в о́фісі чита́ють листа́ від мого́ дя́дька.",
    "uaPron": "uSİ v Ofisi çıTAyut lısTA vid moHO DYADka",
    "correctIndex": 2,
    "options": [
      {
        "en": "Everybody in the office read the letter from my uncle.",
        "pron": "EVribadi in di Ofıs riid dı LEtır fram may ANkıl",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everybody' belgisiz zamiri tekil kabul edilir; Geniş Zamanda fiile '-s' takısı eklenmelidir ('reads')."
      },
      {
        "en": "Everybody in the office are reading the letter from my uncle.",
        "pron": "EVribadi in di Ofıs aar Rİİding dı LEtır fram may ANkıl",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everybody' tekil özne olduğu için çoğul 'are' yardımcı fiiliyle kullanılamaz."
      },
      {
        "en": "Everybody in the office reads the letter from my uncle.",
        "pron": "EVribadi in di Ofıs riidz dı LEtır fram may ANkıl",
        "tag": "Everybody + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Everybodys in the office reads the letter from my uncle.",
        "pron": "EVribadiz in di Ofıs riidz dı LEtır fram may ANkıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Belgisiz zamir olan 'everybody' kelimesine çoğul '-s' takısı getirilmez."
      },
      {
        "en": "Nobody in the office doesn't read the letter from my uncle.",
        "pron": "NOUbadi in di Ofıs DAZınt riid dı LEtır fram may ANkıl",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' zaten olumsuz olduğu için tekrar 'doesn't' eklenmez."
      }
    ],
    "expTR": "'Everybody' belgisiz zamiri İngilizcede tekil özne sayılır ve Geniş Zamanda fiile '-s' alır ('reads').",
    "expEN": "'Everybody' acts as a singular subject in English and takes '-s' in the Present Simple ('reads').",
    "expUA": "Неозначений займенник 'everybody' в англійській мові вживається в однині та вимагає закінчення '-s' ('reads')."
  },
  {
    "level": "A2",
    "sentenceType": "ALL_EVERY",
    "category": "Each + Tekil İsim ve Tekil Fiil (Restoran ve Kıyafet)",
    "tr": "Restorandaki her garson temiz kıyafetler giyer.",
    "ua": "Ко́жен офіціа́нт у рестора́ні но́сить чи́стий о́дяг.",
    "uaPron": "KOjen ofitsiANT u restoRAni NOsıt ÇIStıy Odyah",
    "correctIndex": 0,
    "options": [
      {
        "en": "Each waiter in the restaurant wears clean clothes.",
        "pron": "iiç VEYtır in dı REStırant veırz kliin kloudz",
        "tag": "Each + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "Each waiters in the restaurant wear clean clothes.",
        "pron": "iiç VEYtırz in dı REStırant veır kliin kloudz",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra çoğul isim ('waiters') ve çoğul fiil ('wear') gelmez."
      },
      {
        "en": "Each waiter in the restaurant wear clean clothes.",
        "pron": "iiç VEYtır in dı REStırant veır kliin kloudz",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each waiter' tekil özne olduğu için Geniş Zamanda fiile '-s' eklenmelidir ('wears')."
      },
      {
        "en": "Each waiters in the restaurant wears clean clothes.",
        "pron": "iiç VEYtırz in dı REStırant veırz kliin kloudz",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kendisinden hemen sonra tekil sayılabilir isim ('waiter') alır."
      },
      {
        "en": "All waiter in the restaurant wears clean clothes.",
        "pron": "ool VEYtır in dı REStırant veırz kliin kloudz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' kelimesi sayılabilir tekil isim ('waiter') ile değil çoğul isimle ('All waiters wear') kullanılır."
      }
    ],
    "expTR": "'Each' (her bir) kelimesinden sonra mutlaka tekil sayılabilir isim ('waiter') ve tekil fiil ('wears') gelir.",
    "expEN": "'Each' is always followed by a singular countable noun ('waiter') and a singular verb ('wears').",
    "expUA": "Після 'each' завжди стоїть злічуваний іменник в однині ('waiter') та дієслово в однині ('wears')."
  },
  {
    "level": "A2",
    "sentenceType": "PAIR_WORDS",
    "category": "Neither ... nor + Yakın Özne Uyumu (İş ve Fikirler)",
    "tr": "Ne kasiyer ne de şoförler fikri beğeniyor.",
    "ua": "Ні каси́р, ні водії́ не схва́люють цю іде́ю.",
    "uaPron": "ni kaSIR, ni vodiYİ ne SHVAlyuyut tsyu iDEyu",
    "correctIndex": 3,
    "options": [
      {
        "en": "Neither the cashier nor the drivers likes the idea.",
        "pron": "Nİİdır dı keŞİİR nor dı DRAYvırz layks di ayDİı",
        "tag": "Yakın Özne Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either ... or / Neither ... nor' Yakın Özne Uyumu Hatası: Fiile en yakın özne 'the drivers' (çoğul) olduğu için Geniş Zamanda fiil '-s' almaz ('like')."
      },
      {
        "en": "Neither the cashier or the drivers like the idea.",
        "pron": "Nİİdır dı keŞİİR or dı DRAYvırz layk di ayDİı",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither' bağlacı 'or' ile değil her zaman 'nor' ile eşleşir ('neither ... nor')."
      },
      {
        "en": "Neither the cashier nor the drivers don't like the idea.",
        "pron": "Nİİdır dı keŞİİR nor dı DRAYvırz dount layk di ayDİı",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'don't like' şeklinde olumsuz yapılmaz."
      },
      {
        "en": "Neither the cashier nor the drivers like the idea.",
        "pron": "Nİİdır dı keŞİİR nor dı DRAYvırz layk di ayDİı",
        "tag": "Neither ... nor",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Either the cashier nor the drivers like the idea.",
        "pron": "İİdır dı keŞİİR nor dı DRAYvırz layk di ayDİı",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' ile 'nor' birlikte kullanılmaz; olumsuz eşleşme için 'neither ... nor' gerekir."
      }
    ],
    "expTR": "'Neither ... nor' yapısında fiil kendisine en yakın özneye ('the drivers' = çoğul) göre çekimlenir ve olumlu ('like') yazılır.",
    "expEN": "With 'neither ... nor', the verb agrees with the closest subject ('the drivers' = plural) and stays positive ('like').",
    "expUA": "У конструкції 'neither ... nor' дієслово узгоджується з найближчим підметом ('the drivers' — множина): 'like'."
  },
  {
    "level": "A2",
    "sentenceType": "ALL_EVERY",
    "category": "Wh- Sorusu + All + Çoğul İsim (Hafta Sonu ve Spor)",
    "tr": "Hafta sonu tüm arkadaşlarım neden parkta egzersiz yapıyor?",
    "ua": "Чому́ всі мої́ дру́зі трену́ються в па́рку на вихідни́х?",
    "uaPron": "çoMU vsi moYİ DRUzi treNUyutsya v PARku na vıhidNIH",
    "correctIndex": 1,
    "options": [
      {
        "en": "Why does all my friends exercise at the park on the weekend?",
        "pron": "vay daz ool may frendz EKırsayz et dı paark on dı Vİİkend",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'All my friends' çoğul bir özne olduğu için Geniş Zaman sorusunda tekil 'does' değil çoğul 'do' kullanılır."
      },
      {
        "en": "Why do all my friends exercise at the park on the weekend?",
        "pron": "vay duu ool may frendz EKırsayz et dı paark on dı Vİİkend",
        "tag": "Wh- + All (Çoğul)",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "Why do all my friend exercise at the park on the weekend?",
        "pron": "vay duu ool may frend EKırsayz et dı paark on dı Vİİkend",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Sayılabilir isimlerle 'all' kullanıldığında isim çoğul ('friends') olmalıdır."
      },
      {
        "en": "Why do every my friends exercise at the park on the weekend?",
        "pron": "vay duu EVri may frendz EKırsayz et dı paark on dı Vİİkend",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every' kelimesinden sonra 'my' ve çoğul isim ('friends') getirilemez."
      },
      {
        "en": "Why is all my friends exercising at the park on the weekend?",
        "pron": "vay iz ool may frendz EKırsayzing et dı paark on dı Vİİkend",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'All my friends' çoğul özne olduğu için tekil 'is' yardımcı fiiliyle kullanılamaz."
      }
    ],
    "expTR": "'All + çoğul isim' ('all my friends') çoğul bir özne oluşturduğu için Geniş Zaman Wh- sorularında 'do' yardımcı fiiliyle kurulur.",
    "expEN": "'All + plural noun' ('all my friends') forms a plural subject, so use 'do' in Present Simple Wh- questions.",
    "expUA": "'All + іменник у множині' ('all my friends') утворює множину, тому в питанні вживається 'do'."
  },
  {
    "level": "B1",
    "sentenceType": "PAIR_WORDS",
    "category": "Both ... and + Çoğul Fiil Uyumu (İş Hayatı ve Projeler)",
    "tr": "Hem müdürüm hem de iş arkadaşım şirketteki projeyi destekliyor.",
    "ua": "І мій ме́неджер, і мій коле́га підтри́мують проє́кт у компа́нії.",
    "uaPron": "i miy MEnejer, i miy koLEha pidTRImuyut proYEKT u komPAniyi",
    "correctIndex": 2,
    "options": [
      {
        "en": "Both my manager or my colleague support the project at the company.",
        "pron": "bouθ may MEnıcır or may KAliig sıPOORT dı PRAcekt et dı KAMpıni",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı yalnızca 'and' ile eşleşir ('both ... and'); 'or' kullanılamaz."
      },
      {
        "en": "Both my manager and my colleague supports the project at the company.",
        "pron": "bouθ may MEnıcır end may KAliig sıPOORTS dı PRAcekt et dı KAMpıni",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... and' yapısı iki kişiyi birleştirdiği için özne çoğul olur ve Geniş Zamanda fiil '-s' almaz ('support')."
      },
      {
        "en": "Both my manager and my colleague support the project at the company.",
        "pron": "bouθ may MEnıcır end may KAliig sıPOORT dı PRAcekt et dı KAMpıni",
        "tag": "Both ... and (Çoğul)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Either my manager and my colleague support the project at the company.",
        "pron": "İİdır may MEnıcır end may KAliig sıPOORT dı PRAcekt et dı KAMpıni",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil 'or' ile kullanılır."
      },
      {
        "en": "Neither my manager nor my colleague don't support the project at the company.",
        "pron": "Nİİdır may MEnıcır nor may KAliig dount sıPOORT dı PRAcekt et dı KAMpıni",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'don't support' şeklinde olumsuz yapılmaz."
      }
    ],
    "expTR": "'Both ... and' (hem ... hem de) kalıbı iki kişiyi birleştirdiği için daima çoğul fiil ('support') ile kullanılır.",
    "expEN": "The pair 'both ... and' joins two people and always takes a plural verb ('support').",
    "expUA": "Парний сполучник 'both ... and' об'єднує двох осіб і завжди вимагає дієслова у множині ('support')."
  },
  {
    "level": "B1",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Everybody + Tekil Fiil (Spor ve Güven)",
    "tr": "Stadyumdaki herkes antrenöre güveniyor.",
    "ua": "Усі́ на стадіо́ні довіря́ють тре́неру.",
    "uaPron": "uSİ na stadiOni doviRYAyut TREneru",
    "correctIndex": 0,
    "options": [
      {
        "en": "Everybody at the stadium trusts the coach.",
        "pron": "EVribadi et dı STEYdiım trasts dı kouç",
        "tag": "Everybody + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Everybody at the stadium trust the coach.",
        "pron": "EVribadi et dı STEYdiım trast dı kouç",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everybody' belgisiz zamiri tekil kabul edilir; Geniş Zamanda fiile '-s' takısı eklenmelidir ('trusts')."
      },
      {
        "en": "Everybody at the stadium are trusting the coach.",
        "pron": "EVribadi et dı STEYdiım aar TRASting dı kouç",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everybody' tekil özne olduğu için çoğul 'are' yardımcı fiiliyle kullanılamaz."
      },
      {
        "en": "Everybodys at the stadium trusts the coach.",
        "pron": "EVribadiz et dı STEYdiım trasts dı kouç",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Belgisiz zamir olan 'everybody' kelimesine çoğul '-s' takısı getirilmez."
      },
      {
        "en": "Nobody at the stadium doesn't trust the coach.",
        "pron": "NOUbadi et dı STEYdiım DAZınt trast dı kouç",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' zaten olumsuz olduğu için tekrar 'doesn't' eklenmez."
      }
    ],
    "expTR": "'Everybody' belgisiz zamiri İngilizcede tekil özne sayılır ve Geniş Zamanda fiile '-s' alır ('trusts').",
    "expEN": "'Everybody' acts as a singular subject in English and takes '-s' in the Present Simple ('trusts').",
    "expUA": "Неозначений займенник 'everybody' в англійській мові вживається в однині та вимагає закінчення '-s' ('trusts')."
  },
  {
    "level": "B1",
    "sentenceType": "ALL_EVERY",
    "category": "Every + Tekil İsim ve Tekil Fiil (Seyahat ve Program)",
    "tr": "Her yolcu tren istasyonunda tarifeyi kontrol eder.",
    "ua": "Ко́жен пасажи́р перевіря́є ро́зклад на залізни́чному вокза́лі.",
    "uaPron": "KOjen pasaJIR pereviRYAye ROZklad na zalizNIÇnomu vokZAli",
    "correctIndex": 4,
    "options": [
      {
        "en": "Every passengers check the schedule at the train station.",
        "pron": "EVri PEsıncırz çek dı SKEcuul et dı treyn STEYşın",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every' kelimesinden sonra çoğul isim ('passengers') ve çoğul fiil ('check') gelmez."
      },
      {
        "en": "Every passenger check the schedule at the train station.",
        "pron": "EVri PEsıncır çek dı SKEcuul et dı treyn STEYşın",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every passenger' tekil özne olduğu için Geniş Zamanda fiile '-s' eklenmelidir ('checks')."
      },
      {
        "en": "Each passengers checks the schedule at the train station.",
        "pron": "iiç PEsıncırz çeks dı SKEcuul et dı treyn STEYşın",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra isim mutlaka tekil ('passenger') olmalıdır."
      },
      {
        "en": "All passenger checks the schedule at the train station.",
        "pron": "ool PEsıncır çeks dı SKEcuul et dı treyn STEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' sayılabilir tekil isim ('passenger') ile değil çoğul isimle ('All passengers check') kullanılır."
      },
      {
        "en": "Every passenger checks the schedule at the train station.",
        "pron": "EVri PEsıncır çeks dı SKEcuul et dı treyn STEYşın",
        "tag": "Every + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Every' kelimesinden sonra mutlaka tekil sayılabilir isim ('passenger') ve tekil fiil ('checks') gelir.",
    "expEN": "'Every' is always followed by a singular countable noun ('passenger') and a singular verb ('checks').",
    "expUA": "Після 'every' завжди стоїть злічуваний іменник в однині ('passenger') та дієслово в однині ('checks')."
  },
  {
    "level": "B1",
    "sentenceType": "PAIR_WORDS",
    "category": "Neither ... nor + Yakın Özne Uyumu (İş Ortamı ve Sorunlar)",
    "tr": "Ne ortağım ne de iş arkadaşlarım gürültüden şikayet ediyor.",
    "ua": "Ні мій партне́р, ні мої́ коле́ги не ска́ржаться на шум.",
    "uaPron": "ni miy partNER, ni moYİ koLEhı ne SKARjatsya na şum",
    "correctIndex": 1,
    "options": [
      {
        "en": "Neither my partner nor my coworkers complains about the noise.",
        "pron": "Nİİdır may PAARTnır nor may KOUvörkırz kımPLEYNZ ıBAUT dı noyz",
        "tag": "Yakın Özne Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either ... or / Neither ... nor' Yakın Özne Uyumu Hatası: Fiile en yakın özne 'my coworkers' (çoğul) olduğu için Geniş Zamanda fiil '-s' almaz ('complain')."
      },
      {
        "en": "Neither my partner nor my coworkers complain about the noise.",
        "pron": "Nİİdır may PAARTnır nor may KOUvörkırz kımPLEYN ıBAUT dı noyz",
        "tag": "Neither ... nor",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Neither my partner or my coworkers complain about the noise.",
        "pron": "Nİİdır may PAARTnır or may KOUvörkırz kımPLEYN ıBAUT dı noyz",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither' bağlacı 'or' ile değil her zaman 'nor' ile eşleşir ('neither ... nor')."
      },
      {
        "en": "Neither my partner nor my coworkers don't complain about the noise.",
        "pron": "Nİİdır may PAARTnır nor may KOUvörkırz dount kımPLEYN ıBAUT dı noyz",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'don't complain' şeklinde olumsuz yapılmaz."
      },
      {
        "en": "Either my partner nor my coworkers complain about the noise.",
        "pron": "İİdır may PAARTnır nor may KOUvörkırz kımPLEYN ıBAUT dı noyz",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' ile 'nor' birlikte kullanılmaz; olumsuz eşleşme için 'neither ... nor' gerekir."
      }
    ],
    "expTR": "'Neither ... nor' yapısında fiil kendisine en yakın özneye ('my coworkers' = çoğul) göre çekimlenir ve olumlu ('complain') yazılır.",
    "expEN": "With 'neither ... nor', the verb agrees with the closest subject ('my coworkers' = plural) and stays positive ('complain').",
    "expUA": "У конструкції 'neither ... nor' дієслово узгоджується з найближчим підметом ('my coworkers' — множина): 'complain'."
  },
  {
    "level": "B1",
    "sentenceType": "ALL_EVERY",
    "category": "Wh- Sorusu + Each + Tekil İsim (Alışveriş ve Fiş Kontrolü)",
    "tr": "Her müşteri mağazada neden fişi kontrol ediyor?",
    "ua": "Чому́ ко́жен покупе́ць перевіря́є чек у магази́ні?",
    "uaPron": "çoMU KOjen pokuPETS pereviRYAye çek u mahaZİni",
    "correctIndex": 3,
    "options": [
      {
        "en": "Why do each customer check the receipt at the store?",
        "pron": "vay duu iiç KAStımır çek dı riSİİT et dı stoor",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'each customer' tekil özne olduğu için Geniş Zaman sorusunda 'do' değil 'does' kullanılır."
      },
      {
        "en": "Why does each customers check the receipt at the store?",
        "pron": "vay daz iiç KAStımırz çek dı riSİİT et dı stoor",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra çoğul isim ('customers') gelmez; tekil ('customer') olmalıdır."
      },
      {
        "en": "Why does each customer checks the receipt at the store?",
        "pron": "vay daz iiç KAStımır çeks dı riSİİT et dı stoor",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'does' yardımcı fiili varken ana fiil yalın kalır, '-s' almaz ('check')."
      },
      {
        "en": "Why does each customer check the receipt at the store?",
        "pron": "vay daz iiç KAStımır çek dı riSİİT et dı stoor",
        "tag": "Wh- + Each (Tekil)",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "Why are each customer checking the receipt at the store?",
        "pron": "vay aar iiç KAStımır ÇEking dı riSİİT et dı stoor",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'each customer' tekil olduğu için 'are' kullanılamaz."
      }
    ],
    "expTR": "'Each customer' tekil sayıldığı için Geniş Zaman Wh- sorularında 'does' yardımcı fiili ve yalın fiil ('check') ile kurulur.",
    "expEN": "Because 'each customer' is singular, form Present Simple Wh- questions with 'does' and the base verb ('check').",
    "expUA": "Оскільки 'each customer' вживається в однині, у питанні використовується 'does' та початкова форма дієслова ('check')."
  },
  {
    "level": "B1",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Nobody + Tekil Olumlu Fiil (Ulaşım ve Trafik)",
    "tr": "Otoyolda hiç kimse gecikmenin sebebini bilmiyor.",
    "ua": "Ніхто́ на шосе́ не зна́є причи́ни затри́мки.",
    "uaPron": "nihTO na şoSE ne ZNAye prıÇInı zaTRIMkı",
    "correctIndex": 4,
    "options": [
      {
        "en": "Nobody on the highway doesn't know the reason for the delay.",
        "pron": "NOUbadi on dı HAYvey DAZınt nou dı Rİİzın for dı diLEY",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' zaten olumsuz anlam taşır; yanına tekrar 'doesn't' getirilerek çift olumsuzluk yapılmaz."
      },
      {
        "en": "Nobody on the highway know the reason for the delay.",
        "pron": "NOUbadi on dı HAYvey nou dı Rİİzın for dı diLEY",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Nobody' tekil özne kabul edilir; Geniş Zamanda fiile '-s' takısı eklenmelidir ('knows')."
      },
      {
        "en": "Nobody on the highway don't know the reason for the delay.",
        "pron": "NOUbadi on dı HAYvey dount nou dı Rİİzın for dı diLEY",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' hem tekil hem olumsuz olduğu için 'don't' ile kullanılamaz."
      },
      {
        "en": "Nobody on the highway are knowing the reason for the delay.",
        "pron": "NOUbadi on dı HAYvey aar NOUing dı Rİİzın for dı diLEY",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Nobody' tekil özne olduğu için çoğul 'are' ile kullanılamaz."
      },
      {
        "en": "Nobody on the highway knows the reason for the delay.",
        "pron": "NOUbadi on dı HAYvey nouz dı Rİİzın for dı diLEY",
        "tag": "Nobody + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Nobody' belgisiz zamiri hem kendi başına olumsuzluk verir ('doesn't' almaz) hem de 3. tekil şahıs fiili ('knows') alır.",
    "expEN": "'Nobody' is already negative (no 'doesn't') and takes a singular verb ('knows').",
    "expUA": "Займенник 'nobody' вже містить заперечення (без 'doesn't') і вимагає дієслова в однині ('knows')."
  },
  {
    "level": "B1",
    "sentenceType": "PAIR_WORDS",
    "category": "Either ... or + Yakın Özne Uyumu (Topluluk ve Gönüllülük)",
    "tr": "Ya polis memuru ya da gönüllüler mahalledeki trafiği organize ediyor.",
    "ua": "Або́ поліце́йський, або́ волонте́ри організо́вують рух у райо́ні.",
    "uaPron": "aBO poliTSEYskıy, aBO volonTErı orhaniZOvuyut ruh u raYOni",
    "correctIndex": 1,
    "options": [
      {
        "en": "Either the police officer or the volunteers organizes the traffic in the neighborhood.",
        "pron": "İİdır dı pıLİİS Ofısır or dı valınTİIRZ OORgınayzız dı TREfık in dı NEYbırhud",
        "tag": "Yakın Özne Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either ... or / Neither ... nor' Yakın Özne Uyumu Hatası: Fiile en yakın özne 'the volunteers' (çoğul) olduğu için Geniş Zamanda fiil '-s' almaz ('organize')."
      },
      {
        "en": "Either the police officer or the volunteers organize the traffic in the neighborhood.",
        "pron": "İİdır dı pıLİİS Ofısır or dı valınTİIRZ OORgınayz dı TREfık in dı NEYbırhud",
        "tag": "Either ... or",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Either the police officer and the volunteers organize the traffic in the neighborhood.",
        "pron": "İİdır dı pıLİİS Ofısır end dı valınTİIRZ OORgınayz dı TREfık in dı NEYbırhud",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil her zaman 'or' ile eşleşir."
      },
      {
        "en": "Both the police officer or the volunteers organize the traffic in the neighborhood.",
        "pron": "bouθ dı pıLİİS Ofısır or dı valınTİIRZ OORgınayz dı TREfık in dı NEYbırhud",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı 'or' ile kullanılamaz; 'either ... or' gerekir."
      },
      {
        "en": "Either the police officer nor the volunteers organize the traffic in the neighborhood.",
        "pron": "İİdır dı pıLİİS Ofısır nor dı valınTİIRZ OORgınayz dı TREfık in dı NEYbırhud",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' ile 'nor' birlikte kullanılmaz; olumlu seçim için 'either ... or' eşleşmesi korunmalıdır."
      }
    ],
    "expTR": "'Either ... or' kalıbında fiil kendisine en yakın özneye ('the volunteers' = çoğul) göre çekimlenir ve '-s' almaz ('organize').",
    "expEN": "With 'either ... or', the verb agrees with the closest subject ('the volunteers' = plural) and takes 'organize'.",
    "expUA": "У конструкції 'either ... or' дієслово узгоджується з найближчим підметом ('the volunteers' — множина): 'organize'."
  },
  {
    "level": "B1",
    "sentenceType": "ALL_EVERY",
    "category": "Each + Tekil İsim ve Tekil Fiil (Spor ve Antrenman)",
    "tr": "Her takım arkadaşı koşu pistinde enerjisini geliştirir.",
    "ua": "Ко́жен това́риш по кома́нді розвива́є свою́ ене́ргію на бігові́й дорі́жці.",
    "uaPron": "KOjen toVArış po koMANdi rozvıVAye svoYU eNERhiyu na bihoVİY doRİJtsi",
    "correctIndex": 3,
    "options": [
      {
        "en": "Each teammates improve their energy on the running track.",
        "pron": "iiç TİİMmeyts imPRUUV deır ENırci on dı RAning trek",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra çoğul isim ('teammates') ve çoğul fiil ('improve') gelmez."
      },
      {
        "en": "Each teammate improve energy on the running track.",
        "pron": "iiç TİİMmeyt imPRUUV ENırci on dı RAning trek",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each teammate' tekil özne olduğu için Geniş Zamanda fiile '-s' eklenmelidir ('improves')."
      },
      {
        "en": "Each teammates improves energy on the running track.",
        "pron": "iiç TİİMmeyts imPRUUVZ ENırci on dı RAning trek",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kendisinden hemen sonra tekil sayılabilir isim ('teammate') alır."
      },
      {
        "en": "Each teammate improves energy on the running track.",
        "pron": "iiç TİİMmeyt imPRUUVZ ENırci on dı RAning trek",
        "tag": "Each + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "All teammate improves energy on the running track.",
        "pron": "ool TİİMmeyt imPRUUVZ ENırci on dı RAning trek",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' kelimesi sayılabilir tekil isim ('teammate') ile değil çoğul isimle ('All teammates improve') kullanılır."
      }
    ],
    "expTR": "'Each' (her bir) kelimesinden sonra mutlaka tekil sayılabilir isim ('teammate') ve tekil fiil ('improves') gelir.",
    "expEN": "'Each' is always followed by a singular countable noun ('teammate') and a singular verb ('improves').",
    "expUA": "Після 'each' завжди стоїть злічуваний іменник в однині ('teammate') та дієслово в однині ('improves')."
  },
  {
    "level": "B1",
    "sentenceType": "PAIR_WORDS",
    "category": "Wh- Sorusu - Which of the two + Tekil Fiil (Ulaşım ve Güzergah)",
    "tr": "İki köprüden hangisi şehir merkezine ulaşıyor?",
    "ua": "Яки́й із двох мості́в веде́ до це́нтру мі́ста?",
    "uaPron": "yaKIY iz dvoh mosTİV veDE do TSENtru MİSta",
    "correctIndex": 0,
    "options": [
      {
        "en": "Which of the two bridges reaches downtown?",
        "pron": "viç ov dı tuu BRİcız Rİİçız DAUNtaun",
        "tag": "Which of the two (Tekil)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Which of the two bridges reach downtown?",
        "pron": "viç ov dı tuu BRİcız riiç DAUNtaun",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Which of the two + çoğul isim' yapısı iki seçenekten tek bir tanesini sorduğu için tekil fiil ('reaches') alır."
      },
      {
        "en": "Which of the two bridge reaches downtown?",
        "pron": "viç ov dı tuu bric Rİİçız DAUNtaun",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'the two' ifadesinden sonra gelen isim çoğul ('bridges') olmalıdır."
      },
      {
        "en": "Which of the two bridges are reaching downtown?",
        "pron": "viç ov dı tuu BRİcız aar Rİİçing DAUNtaun",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Which of the two' tekil özne kabul edildiği için çoğul 'are' yardımcı fiiliyle kullanılamaz."
      },
      {
        "en": "Which of the two bridges does reaches downtown?",
        "pron": "viç ov dı tuu BRİcız daz Rİİçız DAUNtaun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Which' özneyi sorduğunda araya 'does' yardımcı fiili girmez; doğrudan '-es' takılı fiil ('reaches') gelir."
      }
    ],
    "expTR": "'Which of the two + çoğul isim' kalıbı iki seçenek arasından tek bir tanesini sorduğu için fiil tekil ('reaches') çekimlenir.",
    "expEN": "'Which of the two + plural noun' asks about one single choice out of two, so it takes a singular verb ('reaches').",
    "expUA": "Конструкція 'Which of the two + множина' запитує про один варіант із двох, тому дієслово стоїть в однині ('reaches')."
  },
  {
    "level": "B1",
    "sentenceType": "ALL_EVERY",
    "category": "All + Çoğul İsim + Çoğul Fiil (İş ve Toplantı)",
    "tr": "Tüm iş arkadaşlarım toplantıda yeni fikri tartışıyor.",
    "ua": "Усі́ мої́ коле́ги обгово́рюють нову́ іде́ю на зу́стрічі.",
    "uaPron": "uSİ moYİ koLEhı obhoVOryuyut noVU iDEyu na ZUStriçi",
    "correctIndex": 2,
    "options": [
      {
        "en": "All my colleagues discusses the new idea at the meeting.",
        "pron": "ool may KAliigz dısKAsız dı nyuu ayDİı et dı Mİİting",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'All my colleagues' çoğul bir öznedir; Geniş Zamanda fiil '-es' almaz ('discuss')."
      },
      {
        "en": "Every my colleagues discuss the new idea at the meeting.",
        "pron": "EVri may KAliigz dısKAS dı nyuu ayDİı et dı Mİİting",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every' kelimesinden sonra 'my' ve çoğul isim ('colleagues') getirilemez."
      },
      {
        "en": "All my colleagues discuss the new idea at the meeting.",
        "pron": "ool may KAliigz dısKAS dı nyuu ayDİı et dı Mİİting",
        "tag": "All + Çoğul Fiil",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "All my colleague discuss the new idea at the meeting.",
        "pron": "ool may KAliig dısKAS dı nyuu ayDİı et dı Mİİting",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Sayılabilir isimlerle 'All' kullanıldığında isim çoğul ('colleagues') olmalıdır."
      },
      {
        "en": "Each colleagues discusses the new idea at the meeting.",
        "pron": "iiç KAliigz dısKAsız dı nyuu ayDİı et dı Mİİting",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra çoğul isim ('colleagues') kullanılamaz."
      }
    ],
    "expTR": "'All + çoğul isim' ('All my colleagues') çoğul bir özne oluşturur ve Geniş Zamanda yalın çoğul fiil ('discuss') alır.",
    "expEN": "'All + plural noun' ('All my colleagues') forms a plural subject and takes the plural verb ('discuss').",
    "expUA": "'All + іменник у множині' ('All my colleagues') вимагає дієслова у множині ('discuss')."
  },
  {
    "level": "B1",
    "sentenceType": "PAIR_WORDS",
    "category": "Neither of + Tekil Olumlu Fiil Uyumu (İş ve Sözleşmeler)",
    "tr": "İki müşteriden hiçbiri fabrikadaki yeni sözleşmeyi kabul etmiyor.",
    "ua": "Жо́ден із двох кліє́нтів не прийма́є нови́й контра́кт на фа́бриці.",
    "uaPron": "JOden iz dvoh kliYENtiv ne prıyMAye noVIY konTRAKT na FABrıtsi",
    "correctIndex": 1,
    "options": [
      {
        "en": "Neither of the two customers doesn't accept the new contract at the factory.",
        "pron": "Nİİdır ov dı tuu KAStımırz DAZınt ıkSEPT dı nyuu KANtrekt et dı FEKtıri",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither' zaten olumsuz anlam taşır; yanına tekrar 'doesn't' getirilerek çift olumsuzluk yapılmaz."
      },
      {
        "en": "Neither of the two customers agrees to the new contract at the factory.",
        "pron": "Nİİdır ov dı tuu KAStımırz ıGRİİZ tu dı nyuu KANtrekt et dı FEKtıri",
        "tag": "Neither of + Tekil Fiil",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Neither of the two customers agree to the new contract at the factory.",
        "pron": "Nİİdır ov dı tuu KAStımırz ıGRİİ tu dı nyuu KANtrekt et dı FEKtıri",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither of the two + çoğul isim' yapısı iki kişiden hiçbiri anlamında resmi ve standart kullanımda tekil fiil ('agrees') alır."
      },
      {
        "en": "Neither of the two customers don't agree to the new contract at the factory.",
        "pron": "Nİİdır ov dı tuu KAStımırz dount ıGRİİ tu dı nyuu KANtrekt et dı FEKtıri",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither' kelimesinin bulunduğu cümlede 'don't' olumsuz yardımcı fiili kullanılamaz."
      },
      {
        "en": "Neither of the two customer agrees to the new contract at the factory.",
        "pron": "Nİİdır ov dı tuu KAStımır ıGRİİZ tu dı nyuu KANtrekt et dı FEKtıri",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'the two' ifadesinden sonra gelen isim çoğul ('customers') olmalıdır."
      }
    ],
    "expTR": "'Neither of the two + çoğul isim' yapısı kendi içinde olumsuz olduğu için fiil olumlu ve tekil çekimlenir ('agrees').",
    "expEN": "'Neither of the two + plural noun' is already negative, so it takes a positive singular verb ('agrees').",
    "expUA": "Конструкція 'Neither of the two + множина' вже має заперечне значення, тому дієслово вживається у стверджувальній формі однини ('agrees')."
  },
  {
    "level": "B1",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Everything + Tekil Fiil (Teknoloji ve İletişim)",
    "tr": "Kütüphanedeki internet bağlantısı için her şey sorunsuz çalışıyor.",
    "ua": "Усе́ для інтерне́т-з'є́днання в бібліоте́ці працю́є без пробле́м.",
    "uaPron": "uSE dlya interNET-zYEDnannya v biblioTEtsi praTSYUye bez probLEM",
    "correctIndex": 3,
    "options": [
      {
        "en": "Everything for the internet connection in the library work without a problem.",
        "pron": "EVriθing for di İNtırnet kıNEKşın in dı LAYbreri vöörk viDAUT ı PRAblım",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everything' belgisiz zamiri tekil kabul edilir; Geniş Zamanda fiile '-s' takısı eklenmelidir ('works')."
      },
      {
        "en": "Everything for the internet connection in the library are working without a problem.",
        "pron": "EVriθing for di İNtırnet kıNEKşın in dı LAYbreri aar VÖÖRking viDAUT ı PRAblım",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everything' tekil özne olduğu için çoğul 'are' yardımcı fiiliyle kullanılamaz."
      },
      {
        "en": "Everythings for the internet connection in the library works without a problem.",
        "pron": "EVriθingz for di İNtırnet kıNEKşın in dı LAYbreri vöörks viDAUT ı PRAblım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Belgisiz zamir olan 'everything' kelimesine çoğul '-s' takısı getirilmez."
      },
      {
        "en": "Everything for the internet connection in the library works without a problem.",
        "pron": "EVriθing for di İNtırnet kıNEKşın in dı LAYbreri vöörks viDAUT ı PRAblım",
        "tag": "Everything + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Nothing for the internet connection in the library doesn't work without a problem.",
        "pron": "NAθing for di İNtırnet kıNEKşın in dı LAYbreri DAZınt vöörk viDAUT ı PRAblım",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nothing' zaten olumsuz olduğu için tekrar 'doesn't' eklenmez."
      }
    ],
    "expTR": "'Everything' belgisiz zamiri İngilizcede tekil özne sayılır ve Geniş Zamanda fiile '-s' alır ('works').",
    "expEN": "'Everything' is treated as a singular subject in English and takes '-s' in the Present Simple ('works').",
    "expUA": "Займенник 'everything' в англійській мові вживається в однині та вимагає закінчення '-s' ('works')."
  },
  {
    "level": "B1",
    "sentenceType": "ALL_EVERY",
    "category": "Every + Tekil İsim ve Tekil Fiil (Güvenlik ve Ekipman)",
    "tr": "Her itfaiyeci karanlık binaya girmeden önce bir el feneri taşır.",
    "ua": "Ко́жен поже́жник но́сить ліхта́рик пе́ред тим, як зайти́ в буді́влю.",
    "uaPron": "KOjen poJEJnık NOsıt lihTArık PEred tım, yak zayTI v buDİVlyu",
    "correctIndex": 0,
    "options": [
      {
        "en": "Every firefighter carries a flashlight before entering the building.",
        "pron": "EVri FAYırfaytır KErız ı FLEŞlayt biFOOR ENtıring dı BİLding",
        "tag": "Every + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "Every firefighters carry a flashlight before entering the building.",
        "pron": "EVri FAYırfaytırz KEri ı FLEŞlayt biFOOR ENtıring dı BİLding",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every' kelimesinden sonra çoğul isim ('firefighters') ve çoğul fiil ('carry') gelmez."
      },
      {
        "en": "Every firefighter carry a flashlight before entering the building.",
        "pron": "EVri FAYırfaytır KEri ı FLEŞlayt biFOOR ENtıring dı BİLding",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every firefighter' tekil özne olduğu için Geniş Zamanda fiile '-ies' eklenmelidir ('carries')."
      },
      {
        "en": "Each firefighters carries a flashlight before entering the building.",
        "pron": "iiç FAYırfaytırz KErız ı FLEŞlayt biFOOR ENtıring dı BİLding",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra isim mutlaka tekil ('firefighter') olmalıdır."
      },
      {
        "en": "All firefighter carries a flashlight before entering the building.",
        "pron": "ool FAYırfaytır KErız ı FLEŞlayt biFOOR ENtıring dı BİLding",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' sayılabilir tekil isim ('firefighter') ile değil çoğul isimle ('All firefighters carry') kullanılır."
      }
    ],
    "expTR": "'Every' kelimesinden sonra mutlaka tekil sayılabilir isim ('firefighter') ve tekil fiil ('carries') gelir.",
    "expEN": "'Every' is always followed by a singular countable noun ('firefighter') and a singular verb ('carries').",
    "expUA": "Після 'every' завжди стоїть злічуваний іменник в однині ('firefighter') та дієслово в однині ('carries')."
  },
  {
    "level": "B1",
    "sentenceType": "PAIR_WORDS",
    "category": "Neither ... nor + Yakın Özne Uyumu (Finans ve Ödeme)",
    "tr": "Ne akrabam ne de gençler fatura için kredi kartı kullanıyor.",
    "ua": "Ні мій ро́дич, ні мо́лодь не опла́чують раху́нок креди́тною ка́рткою.",
    "uaPron": "ni miy ROdıç, ni MOlod ne opLAçuyut raHUnok kreDITnoyu KARTkoyu",
    "correctIndex": 4,
    "options": [
      {
        "en": "Neither my relative nor young people pays the bill by credit card.",
        "pron": "Nİİdır may RElıtıv nor yang Pİİpıl peyz dı bil bay KREdıt kaard",
        "tag": "Yakın Özne Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either ... or / Neither ... nor' Yakın Özne Uyumu Hatası: Fiile en yakın özne 'young people' (çoğul) olduğu için Geniş Zamanda fiil '-s' almaz ('pay')."
      },
      {
        "en": "Neither my relative or young people pay the bill by credit card.",
        "pron": "Nİİdır may RElıtıv or yang Pİİpıl pey dı bil bay KREdıt kaard",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither' bağlacı 'or' ile değil her zaman 'nor' ile eşleşir ('neither ... nor')."
      },
      {
        "en": "Neither my relative nor young people don't pay the bill by credit card.",
        "pron": "Nİİdır may RElıtıv nor yang Pİİpıl dount pey dı bil bay KREdıt kaard",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'don't pay' şeklinde olumsuz yapılmaz."
      },
      {
        "en": "Either my relative nor young people pay the bill by credit card.",
        "pron": "İİdır may RElıtıv nor yang Pİİpıl pey dı bil bay KREdıt kaard",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' ile 'nor' birlikte kullanılmaz; olumsuz eşleşme için 'neither ... nor' gerekir."
      },
      {
        "en": "Neither my relative nor young people pay the bill by credit card.",
        "pron": "Nİİdır may RElıtıv nor yang Pİİpıl pey dı bil bay KREdıt kaard",
        "tag": "Neither ... nor",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Neither ... nor' yapısında fiil kendisine en yakın özneye ('young people' = çoğul) göre çekimlenir ve olumlu ('pay') yazılır.",
    "expEN": "With 'neither ... nor', the verb agrees with the closest subject ('young people' = plural) and stays positive ('pay').",
    "expUA": "У конструкції 'neither ... nor' дієслово узгоджується з найближчим підметом ('young people' — множина): 'pay'."
  },
  {
    "level": "B1",
    "sentenceType": "INDEFINITE",
    "category": "Wh- Sorusu + Somebody + Tekil Fiil (Tamir ve Günlük Sorunlar)",
    "tr": "Birisi neden tamirciden yardım istiyor?",
    "ua": "Чому́ хтось про́сить допомо́ги у меха́ніка?",
    "uaPron": "çoMU htos PROsıt dopoMOhi u meHAnika",
    "correctIndex": 2,
    "options": [
      {
        "en": "Why do somebody ask the mechanic for help?",
        "pron": "vay duu SAMbadi esk dı mıKEnık for help",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'somebody' tekil özne olduğu için Geniş Zaman sorusunda 'do' değil 'does' kullanılır."
      },
      {
        "en": "Why does somebody asks the mechanic for help?",
        "pron": "vay daz SAMbadi esks dı mıKEnık for help",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'does' yardımcı fiili varken ana fiil yalın kalır, '-s' almaz ('ask')."
      },
      {
        "en": "Why does somebody ask the mechanic for help?",
        "pron": "vay daz SAMbadi esk dı mıKEnık for help",
        "tag": "Wh- + Somebody (Tekil)",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Why are somebody asking the mechanic for help?",
        "pron": "vay aar SAMbadi ESking dı mıKEnık for help",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'somebody' tekil olduğu için 'are' kullanılamaz."
      },
      {
        "en": "Why somebody does ask the mechanic for help?",
        "pron": "vay SAMbadi daz esk dı mıKEnık for help",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'does' yardımcı fiili 'somebody' öznesinden önce gelmelidir."
      }
    ],
    "expTR": "'Somebody' tekil özne sayıldığı için Geniş Zaman Wh- sorularında 'does' yardımcı fiili ve yalın fiil ('ask') ile kurulur.",
    "expEN": "Because 'somebody' is singular, form Present Simple Wh- questions with 'does' and the base verb ('ask').",
    "expUA": "Оскільки 'somebody' вживається в однині, у питанні використовується 'does' та початкова форма дієслова ('ask')."
  },
  {
    "level": "B1",
    "sentenceType": "PAIR_WORDS",
    "category": "Both ... and + Çoğul Fiil Uyumu (İş ve Topluluk)",
    "tr": "Hem patronum hem de gönüllü mahalledeki toplantıyı planlıyor.",
    "ua": "І мій бос, і волонте́р пла́нують зу́стріч у райо́ні.",
    "uaPron": "i miy bos, i volonTER PLA-nuyut ZUStriç u raYOni",
    "correctIndex": 3,
    "options": [
      {
        "en": "Both my boss or the volunteer plan the meeting in the neighborhood.",
        "pron": "bouθ may boos or dı valınTİİR plen dı Mİİting in dı NEYbırhud",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı yalnızca 'and' ile eşleşir ('both ... and'); 'or' kullanılamaz."
      },
      {
        "en": "Both my boss and the volunteer plans the meeting in the neighborhood.",
        "pron": "bouθ may boos end dı valınTİİR plenz dı Mİİting in dı NEYbırhud",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... and' yapısı iki kişiyi birleştirdiği için özne çoğul olur ve Geniş Zamanda fiil '-s' almaz ('plan')."
      },
      {
        "en": "Either my boss and the volunteer plan the meeting in the neighborhood.",
        "pron": "İİdır may boos end dı valınTİİR plen dı Mİİting in dı NEYbırhud",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil 'or' ile kullanılır."
      },
      {
        "en": "Both my boss and the volunteer plan the meeting in the neighborhood.",
        "pron": "bouθ may boos end dı valınTİİR plen dı Mİİting in dı NEYbırhud",
        "tag": "Both ... and (Çoğul)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Neither my boss nor the volunteer don't plan the meeting in the neighborhood.",
        "pron": "Nİİdır may boos nor dı valınTİİR dount plen dı Mİİting in dı NEYbırhud",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'don't plan' şeklinde olumsuz yapılmaz."
      }
    ],
    "expTR": "'Both ... and' (hem ... hem de) kalıbı iki kişiyi birleştirdiği için daima çoğul fiil ('plan') ile kullanılır.",
    "expEN": "The pair 'both ... and' joins two people and always takes a plural verb ('plan').",
    "expUA": "Парний сполучник 'both ... and' об'єднує двох осіб і завжди вимагає дієслова у множині ('plan')."
  },
  {
    "level": "B1",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Everybody + Tekil Fiil (Üniversite ve Beklenti)",
    "tr": "Üniversitedeki herkes iyi bir sonuç bekliyor.",
    "ua": "Усі́ в університе́ті очі́кують на хоро́ший результа́т.",
    "uaPron": "uSİ v universıTEti oÇİkuyut na hoROşıy rezulTAT",
    "correctIndex": 0,
    "options": [
      {
        "en": "Everybody at the university expects a good result.",
        "pron": "EVribadi et dı yuunıVÖRsıti ikSPEKTS ı gud riZALT",
        "tag": "Everybody + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Everybody at the university expect a good result.",
        "pron": "EVribadi et dı yuunıVÖRsıti ikSPEKT ı gud riZALT",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everybody' belgisiz zamiri tekil kabul edilir; Geniş Zamanda fiile '-s' takısı eklenmelidir ('expects')."
      },
      {
        "en": "Everybody at the university are expecting a good result.",
        "pron": "EVribadi et dı yuunıVÖRsıti aar ikSPEKting ı gud riZALT",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everybody' tekil özne olduğu için çoğul 'are' yardımcı fiiliyle kullanılamaz."
      },
      {
        "en": "Everybodys at the university expects a good result.",
        "pron": "EVribadiz et dı yuunıVÖRsıti ikSPEKTS ı gud riZALT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Belgisiz zamir olan 'everybody' kelimesine çoğul '-s' takısı getirilmez."
      },
      {
        "en": "Nobody at the university doesn't expect a good result.",
        "pron": "NOUbadi et dı yuunıVÖRsıti DAZınt ikSPEKT ı gud riZALT",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' zaten olumsuz olduğu için tekrar 'doesn't' eklenmez."
      }
    ],
    "expTR": "'Everybody' belgisiz zamiri İngilizcede tekil özne sayılır ve Geniş Zamanda fiile '-s' alır ('expects').",
    "expEN": "'Everybody' is treated as a singular subject in English and takes '-s' in the Present Simple ('expects').",
    "expUA": "Займенник 'everybody' в англійській мові вживається в однині та вимагає закінчення '-s' ('expects')."
  },
  {
    "level": "B1",
    "sentenceType": "ALL_EVERY",
    "category": "Each + Tekil İsim ve Tekil Fiil (Spor Salonu)",
    "tr": "Spor salonundaki her takım arkadaşı bir sırt çantası taşır.",
    "ua": "Ко́жен това́риш по кома́нді в спортза́лі но́сить рюкза́к.",
    "uaPron": "KOjen toVArış po koMANdi v sportZAli NOsıt ryukZAK",
    "correctIndex": 4,
    "options": [
      {
        "en": "Each teammates at the gym carry a backpack.",
        "pron": "iiç TİİMmeyts et dı cim KEri ı BEKpek",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra çoğul isim ('teammates') ve çoğul fiil ('carry') gelmez."
      },
      {
        "en": "Each teammate at the gym carry a backpack.",
        "pron": "iiç TİİMmeyt et dı cim KEri ı BEKpek",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each teammate' tekil özne olduğu için Geniş Zamanda fiile '-ies' eklenmelidir ('carries')."
      },
      {
        "en": "Each teammates at the gym carries a backpack.",
        "pron": "iiç TİİMmeyts et dı cim KErız ı BEKpek",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kendisinden hemen sonra tekil sayılabilir isim ('teammate') alır."
      },
      {
        "en": "All teammate at the gym carries a backpack.",
        "pron": "ool TİİMmeyt et dı cim KErız ı BEKpek",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' kelimesi sayılabilir tekil isim ('teammate') ile değil çoğul isimle ('All teammates carry') kullanılır."
      },
      {
        "en": "Each teammate at the gym carries a backpack.",
        "pron": "iiç TİİMmeyt et dı cim KErız ı BEKpek",
        "tag": "Each + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Each' (her bir) kelimesinden sonra mutlaka tekil sayılabilir isim ('teammate') ve tekil fiil ('carries') gelir.",
    "expEN": "'Each' is always followed by a singular countable noun ('teammate') and a singular verb ('carries').",
    "expUA": "Після 'each' завжди стоїть злічуваний іменник в однині ('teammate') та дієслово в однині ('carries')."
  },
  {
    "level": "B1",
    "sentenceType": "PAIR_WORDS",
    "category": "Either ... or + Yakın Özne Uyumu (Kurallar ve Açıklama)",
    "tr": "Ya müdür ya da yerel sakinler kuralı açıklıyor.",
    "ua": "Або́ ме́неджер, або́ місце́ві жи́телі пояснюють пра́вило.",
    "uaPron": "aBO MEnejer, aBO misTEvi JIteli poYASnyuyut PRAvılo",
    "correctIndex": 2,
    "options": [
      {
        "en": "Either the manager or the local residents explains the rule.",
        "pron": "İİdır dı MEnıcır or dı LOUkıl REzıdınts iksPLEYNZ dı ruul",
        "tag": "Yakın Özne Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either ... or / Neither ... nor' Yakın Özne Uyumu Hatası: Fiile en yakın özne 'the local residents' (çoğul) olduğu için Geniş Zamanda fiil '-s' almaz ('explain')."
      },
      {
        "en": "Either the manager and the local residents explain the rule.",
        "pron": "İİdır dı MEnıcır end dı LOUkıl REzıdınts iksPLEYN dı ruul",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil her zaman 'or' ile eşleşir."
      },
      {
        "en": "Either the manager or the local residents explain the rule.",
        "pron": "İİdır dı MEnıcır or dı LOUkıl REzıdınts iksPLEYN dı ruul",
        "tag": "Either ... or",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Both the manager or the local residents explain the rule.",
        "pron": "bouθ dı MEnıcır or dı LOUkıl REzıdınts iksPLEYN dı ruul",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı 'or' ile kullanılamaz; 'either ... or' gerekir."
      },
      {
        "en": "Either the manager nor the local residents explain the rule.",
        "pron": "İİdır dı MEnıcır nor dı LOUkıl REzıdınts iksPLEYN dı ruul",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' ile 'nor' birlikte kullanılmaz; olumlu seçim için 'either ... or' eşleşmesi korunmalıdır."
      }
    ],
    "expTR": "'Either ... or' kalıbında fiil kendisine en yakın özneye ('the local residents' = çoğul) göre çekimlenir ve '-s' almaz ('explain').",
    "expEN": "With 'either ... or', the verb agrees with the closest subject ('the local residents' = plural) and takes 'explain'.",
    "expUA": "У конструкції 'either ... or' дієслово узгоджується з найближчим підметом ('the local residents' — множина): 'explain'."
  },
  {
    "level": "B1",
    "sentenceType": "ALL_EVERY",
    "category": "Wh- Sorusu + Every + Tekil İsim (Havaalanı ve Seçim)",
    "tr": "Havaalanında her yolcu hangi şemsiyeyi seçiyor?",
    "ua": "Яку́ парасо́льку ко́жен пасажи́р обира́є в аеропо́рту?",
    "uaPron": "yaKU paraSOLku KOjen pasaJIR obıRAye v aeroPORtu",
    "correctIndex": 1,
    "options": [
      {
        "en": "Which umbrella do every passenger choose at the airport?",
        "pron": "viç amBRElı duu EVri PEsıncır çuuz et di ERport",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'every passenger' tekil özne olduğu için Geniş Zaman sorusunda 'do' değil 'does' kullanılır."
      },
      {
        "en": "Which umbrella does every passenger choose at the airport?",
        "pron": "viç amBRElı daz EVri PEsıncır çuuz et di ERport",
        "tag": "Wh- + Every (Tekil)",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "Which umbrella does every passengers choose at the airport?",
        "pron": "viç amBRElı daz EVri PEsıncırz çuuz et di ERport",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every' kelimesinden sonra çoğul isim ('passengers') gelmez; tekil ('passenger') olmalıdır."
      },
      {
        "en": "Which umbrella does every passenger chooses at the airport?",
        "pron": "viç amBRElı daz EVri PEsıncır ÇUUzız et di ERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'does' yardımcı fiili varken ana fiil yalın kalır, '-es' almaz ('choose')."
      },
      {
        "en": "Which umbrella are every passenger choosing at the airport?",
        "pron": "viç amBRElı aar EVri PEsıncır ÇUUzing et di ERport",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'every passenger' tekil olduğu için 'are' kullanılamaz."
      }
    ],
    "expTR": "'Every passenger' tekil sayıldığı için Geniş Zaman Wh- sorularında 'does' yardımcı fiili ve yalın fiil ('choose') ile kurulur.",
    "expEN": "Because 'every passenger' is singular, form Present Simple Wh- questions with 'does' and the base verb ('choose').",
    "expUA": "Оскільки 'every passenger' вживається в однині, у питанні використовується 'does' та початкова форма дієслова ('choose')."
  },
  {
    "level": "B1",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Nobody + Tekil Olumlu Fiil (Kalabalık ve Dikkat)",
    "tr": "Kalabalıktaki hiç kimse caddedeki anahtarları fark etmiyor.",
    "ua": "Ніхто́ в на́товпі не поміча́є ключі́ на ву́лиці.",
    "uaPron": "nihTO v NAtovpi ne pomiÇAye klyuÇİ na VUlıtsi",
    "correctIndex": 0,
    "options": [
      {
        "en": "Nobody in the crowd notices the keys on the street.",
        "pron": "NOUbadi in dı kraud NOUtısız dı kiiz on dı striit",
        "tag": "Nobody + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Nobody in the crowd doesn't notice the keys on the street.",
        "pron": "NOUbadi in dı kraud DAZınt NOUtıs dı kiiz on dı striit",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' zaten olumsuz anlam taşır; yanına tekrar 'doesn't' getirilerek çift olumsuzluk yapılmaz."
      },
      {
        "en": "Nobody in the crowd notice the keys on the street.",
        "pron": "NOUbadi in dı kraud NOUtıs dı kiiz on dı striit",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Nobody' tekil özne kabul edilir; Geniş Zamanda fiile '-s' takısı eklenmelidir ('notices')."
      },
      {
        "en": "Nobody in the crowd don't notice the keys on the street.",
        "pron": "NOUbadi in dı kraud dount NOUtıs dı kiiz on dı striit",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' hem tekil hem olumsuz olduğu için 'don't' ile kullanılamaz."
      },
      {
        "en": "Nobody in the crowd are noticing the keys on the street.",
        "pron": "NOUbadi in dı kraud aar NOUtısing dı kiiz on dı striit",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Nobody' tekil özne olduğu için çoğul 'are' yardımcı fiiliyle kullanılamaz."
      }
    ],
    "expTR": "'Nobody' belgisiz zamiri hem kendi başına olumsuzluk verir ('doesn't' almaz) hem de 3. tekil şahıs fiili ('notices') alır.",
    "expEN": "'Nobody' is already negative (no 'doesn't') and takes a singular verb ('notices').",
    "expUA": "Займенник 'nobody' вже містить заперечення (без 'doesn't') і вимагає дієслова в однині ('notices')."
  },
  {
    "level": "B1",
    "sentenceType": "PAIR_WORDS",
    "category": "Neither ... nor + Yakın Özne Uyumu (Spor ve Duygular)",
    "tr": "Ne antrenör ne de gençler stadyumda sakatlıktan endişeleniyor.",
    "ua": "Ні тре́нер, ні мо́лодь не хвилю́ються че́рез тра́вму на стадіо́ні.",
    "uaPron": "ni TREner, ni MOlod ne hvıLYUyutsya ÇErez TRAVmu na stadiOni",
    "correctIndex": 3,
    "options": [
      {
        "en": "Neither the coach nor young people worries about the injury at the stadium.",
        "pron": "Nİİdır dı kouç nor yang Pİİpıl VÖRiz ıBAUT di İNcıri et dı STEYdiım",
        "tag": "Yakın Özne Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either ... or / Neither ... nor' Yakın Özne Uyumu Hatası: Fiile en yakın özne 'young people' (çoğul) olduğu için Geniş Zamanda fiil '-ies' almaz ('worry')."
      },
      {
        "en": "Neither the coach or young people worry about the injury at the stadium.",
        "pron": "Nİİdır dı kouç or yang Pİİpıl VÖRi ıBAUT di İNcıri et dı STEYdiım",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither' bağlacı 'or' ile değil her zaman 'nor' ile eşleşir ('neither ... nor')."
      },
      {
        "en": "Neither the coach nor young people don't worry about the injury at the stadium.",
        "pron": "Nİİdır dı kouç nor yang Pİİpıl dount VÖRi ıBAUT di İNcıri et dı STEYdiım",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'don't worry' şeklinde olumsuz yapılmaz."
      },
      {
        "en": "Neither the coach nor young people worry about the injury at the stadium.",
        "pron": "Nİİdır dı kouç nor yang Pİİpıl VÖRi ıBAUT di İNcıri et dı STEYdiım",
        "tag": "Neither ... nor",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Either the coach nor young people worry about the injury at the stadium.",
        "pron": "İİdır dı kouç nor yang Pİİpıl VÖRi ıBAUT di İNcıri et dı STEYdiım",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' ile 'nor' birlikte kullanılmaz; olumsuz eşleşme için 'neither ... nor' gerekir."
      }
    ],
    "expTR": "'Neither ... nor' yapısında fiil kendisine en yakın özneye ('young people' = çoğul) göre çekimlenir ve olumlu ('worry') yazılır.",
    "expEN": "With 'neither ... nor', the verb agrees with the closest subject ('young people' = plural) and stays positive ('worry').",
    "expUA": "У конструкції 'neither ... nor' дієслово узгоджується з найближчим підметом ('young people' — множина): 'worry'."
  },
  {
    "level": "B1",
    "sentenceType": "ALL_EVERY",
    "category": "Every + Tekil İsim ve Tekil Fiil (İş ve İletişim)",
    "tr": "Her iş arkadaşı toplantıda tavsiye paylaşır.",
    "ua": "Ко́жен коле́га ді́литься пора́дою на зу́стрічі.",
    "uaPron": "KOjen koLEha Dİlıtsya poRAdoyu na ZUStriçi",
    "correctIndex": 1,
    "options": [
      {
        "en": "Every coworkers share advice at the meeting.",
        "pron": "EVri KOUvörkırz şeer edVAYS et dı Mİİting",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every' kelimesinden sonra çoğul isim ('coworkers') ve çoğul fiil ('share') gelmez."
      },
      {
        "en": "Every coworker shares advice at the meeting.",
        "pron": "EVri KOUvörkır şeerz edVAYS et dı Mİİting",
        "tag": "Every + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "Every coworker share advice at the meeting.",
        "pron": "EVri KOUvörkır şeer edVAYS et dı Mİİting",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every coworker' tekil özne olduğu için Geniş Zamanda fiile '-s' eklenmelidir ('shares')."
      },
      {
        "en": "Each coworkers shares advice at the meeting.",
        "pron": "iiç KOUvörkırz şeerz edVAYS et dı Mİİting",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra isim mutlaka tekil ('coworker') olmalıdır."
      },
      {
        "en": "All coworker shares advice at the meeting.",
        "pron": "ool KOUvörkır şeerz edVAYS et dı Mİİting",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' sayılabilir tekil isim ('coworker') ile değil çoğul isimle ('All coworkers share') kullanılır."
      }
    ],
    "expTR": "'Every' kelimesinden sonra mutlaka tekil sayılabilir isim ('coworker') ve tekil fiil ('shares') gelir.",
    "expEN": "'Every' is always followed by a singular countable noun ('coworker') and a singular verb ('shares').",
    "expUA": "Після 'every' завжди стоїть злічуваний іменник в однині ('coworker') та дієслово в однині ('shares')."
  },
  {
    "level": "B1",
    "sentenceType": "PAIR_WORDS",
    "category": "Wh- Sorusu - Which of the two + Tekil Fiil (Sahiplik)",
    "tr": "İki bisikletten hangisi akrabana ait?",
    "ua": "Яки́й із двох велосипе́дів нале́жить твоє́му ро́дичу?",
    "uaPron": "yaKIY iz dvoh velosıPEdiv naLEjıt tvoYEmu ROdıçu",
    "correctIndex": 4,
    "options": [
      {
        "en": "Which of the two bicycles belong to your relative?",
        "pron": "viç ov dı tuu BAYsıkılz biLONG tu yor RElıtıv",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Which of the two + çoğul isim' yapısı iki seçenekten tek bir tanesini sorduğu için tekil fiil ('belongs') alır."
      },
      {
        "en": "Which of the two bicycle belongs to your relative?",
        "pron": "viç ov dı tuu BAYsıkıl biLONGZ tu yor RElıtıv",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'the two' ifadesinden sonra gelen isim çoğul ('bicycles') olmalıdır."
      },
      {
        "en": "Which of the two bicycles are belonging to your relative?",
        "pron": "viç ov dı tuu BAYsıkılz aar biLONging tu yor RElıtıv",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Which of the two' tekil özne kabul edildiği için çoğul 'are' yardımcı fiiliyle kullanılamaz ve 'belong' durum fiili '-ing' almaz."
      },
      {
        "en": "Which of the two bicycles does belongs to your relative?",
        "pron": "viç ov dı tuu BAYsıkılz daz biLONGZ tu yor RElıtıv",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Which' özneyi sorduğunda araya 'does' yardımcı fiili girmez; doğrudan '-s' takılı fiil ('belongs') gelir."
      },
      {
        "en": "Which of the two bicycles belongs to your relative?",
        "pron": "viç ov dı tuu BAYsıkılz biLONGZ tu yor RElıtıv",
        "tag": "Which of the two (Tekil)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Which of the two + çoğul isim' kalıbı iki nesneden tek bir tanesini sorduğu için fiil tekil ('belongs') çekimlenir.",
    "expEN": "'Which of the two + plural noun' asks about one single item out of two, so it takes a singular verb ('belongs').",
    "expUA": "Конструкція 'Which of the two + множина' запитує про один предмет із двох, тому дієслово стоїть в однині ('belongs')."
  },
  {
    "level": "B1",
    "sentenceType": "ALL_EVERY",
    "category": "All + Çoğul İsim + Çoğul Fiil (Gelecek ve İnanç)",
    "tr": "Şirketteki tüm gönüllüler geleceğe inanıyor.",
    "ua": "Усі́ волонте́ри в компа́нії ві́рять у майбу́тнє.",
    "uaPron": "uSİ volonTErı v komPAniyi Vİryat u mayBUTnye",
    "correctIndex": 2,
    "options": [
      {
        "en": "All the volunteers at the company believes in the future.",
        "pron": "ool dı valınTİIRZ et dı KAMpıni biLİİVZ in dı FYUUçır",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'All the volunteers' çoğul bir öznedir; Geniş Zamanda fiil '-s' almaz ('believe')."
      },
      {
        "en": "Every the volunteers at the company believe in the future.",
        "pron": "EVri dı valınTİIRZ et dı KAMpıni biLİİV in dı FYUUçır",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every' kelimesinden sonra 'the' ve çoğul isim ('volunteers') getirilemez."
      },
      {
        "en": "All the volunteers at the company believe in the future.",
        "pron": "ool dı valınTİIRZ et dı KAMpıni biLİİV in dı FYUUçır",
        "tag": "All + Çoğul Fiil",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "All the volunteer at the company believe in the future.",
        "pron": "ool dı valınTİİR et dı KAMpıni biLİİV in dı FYUUçır",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Sayılabilir isimlerle 'All' kullanıldığında isim çoğul ('volunteers') olmalıdır."
      },
      {
        "en": "Each volunteers at the company believes in the future.",
        "pron": "iiç valınTİIRZ et dı KAMpıni biLİİVZ in dı FYUUçır",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra çoğul isim ('volunteers') kullanılamaz."
      }
    ],
    "expTR": "'All + çoğul isim' ('All the volunteers') çoğul bir özne oluşturur ve Geniş Zamanda yalın çoğul fiil ('believe') alır.",
    "expEN": "'All + plural noun' ('All the volunteers') forms a plural subject and takes the plural verb ('believe').",
    "expUA": "'All + іменник у множині' ('All the volunteers') вимагає дієслова у множині ('believe')."
  },
  {
    "level": "B1",
    "sentenceType": "PAIR_WORDS",
    "category": "Both ... and + Çoğul Fiil Uyumu (İş ve Planlama)",
    "tr": "Hem patronum hem de müdürüm şirketteki yeni programa karar veriyor.",
    "ua": "І мій бос, і мій ме́неджер вирі́шують нови́й ро́зклад у компа́нії.",
    "uaPron": "i miy bos, i miy MEnejer vıRİşuyut noVIY ROZklad u komPAniyi",
    "correctIndex": 3,
    "options": [
      {
        "en": "Both my boss or my manager decide the new schedule at the company.",
        "pron": "bouθ may boos or may MEnıcır diSAYD dı nyuu SKEcuul et dı KAMpıni",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı yalnızca 'and' ile eşleşir ('both ... and'); 'or' kullanılamaz."
      },
      {
        "en": "Both my boss and my manager decides the new schedule at the company.",
        "pron": "bouθ may boos end may MEnıcır diSAYDZ dı nyuu SKEcuul et dı KAMpıni",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... and' yapısı iki kişiyi birleştirdiği için özne çoğul olur ve Geniş Zamanda fiil '-s' almaz ('decide')."
      },
      {
        "en": "Either my boss and my manager decide the new schedule at the company.",
        "pron": "İİdır may boos end may MEnıcır diSAYD dı nyuu SKEcuul et dı KAMpıni",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil 'or' ile kullanılır."
      },
      {
        "en": "Both my boss and my manager decide the new schedule at the company.",
        "pron": "bouθ may boos end may MEnıcır diSAYD dı nyuu SKEcuul et dı KAMpıni",
        "tag": "Both ... and (Çoğul)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Neither my boss nor my manager don't decide the new schedule at the company.",
        "pron": "Nİİdır may boos nor may MEnıcır dount diSAYD dı nyuu SKEcuul et dı KAMpıni",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'don't decide' şeklinde olumsuz yapılmaz."
      }
    ],
    "expTR": "'Both ... and' (hem ... hem de) kalıbı iki kişiyi birleştirdiği için daima çoğul fiil ('decide') ile kullanılır.",
    "expEN": "The pair 'both ... and' joins two people and always takes a plural verb ('decide').",
    "expUA": "Парний сполучник 'both ... and' об'єднує двох осіб і завжди вимагає дієслова у множині ('decide')."
  },
  {
    "level": "B1",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Everybody + Tekil Fiil (Kütüphane ve Sınav)",
    "tr": "Kütüphanedeki herkes sınavdan önce sessizliği tercih ediyor.",
    "ua": "Усі́ в бібліоте́ці віддаю́ть перева́гу ти́ші пе́ред і́спитом.",
    "uaPron": "uSİ v biblioTEtsi viddaYUT pereVAhu TIşi PEred İSpıtom",
    "correctIndex": 1,
    "options": [
      {
        "en": "Everybody in the library prefer silence before the exam.",
        "pron": "EVribadi in dı LAYbreri priFÖR SAYlıns biFOOR di igZEM",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everybody' belgisiz zamiri tekil kabul edilir; Geniş Zamanda fiile '-s' takısı eklenmelidir ('prefers')."
      },
      {
        "en": "Everybody in the library prefers silence before the exam.",
        "pron": "EVribadi in dı LAYbreri priFÖRZ SAYlıns biFOOR di igZEM",
        "tag": "Everybody + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Everybody in the library are preferring silence before the exam.",
        "pron": "EVribadi in dı LAYbreri aar priFÖRing SAYlıns biFOOR di igZEM",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everybody' tekil özne olduğu için çoğul 'are' yardımcı fiiliyle kullanılamaz ve 'prefer' durum fiili '-ing' almaz."
      },
      {
        "en": "Everybodys in the library prefers silence before the exam.",
        "pron": "EVribadiz in dı LAYbreri priFÖRZ SAYlıns biFOOR di igZEM",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Belgisiz zamir olan 'everybody' kelimesine çoğul '-s' takısı getirilmez."
      },
      {
        "en": "Nobody in the library doesn't prefer silence before the exam.",
        "pron": "NOUbadi in dı LAYbreri DAZınt priFÖR SAYlıns biFOOR di igZEM",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' zaten olumsuz olduğu için tekrar 'doesn't' eklenmez."
      }
    ],
    "expTR": "'Everybody' belgisiz zamiri İngilizcede tekil özne sayılır ve Geniş Zamanda fiile '-s' alır ('prefers').",
    "expEN": "'Everybody' is treated as a singular subject in English and takes '-s' in the Present Simple ('prefers').",
    "expUA": "Займенник 'everybody' в англійській мові вживається в однині та вимагає закінчення '-s' ('prefers')."
  },
  {
    "level": "B1",
    "sentenceType": "ALL_EVERY",
    "category": "Each + Tekil İsim ve Tekil Fiil (Spor ve Yüzme Havuzu)",
    "tr": "Her takım arkadaşı maçtan önce yüzme havuzunda antrenman yapar.",
    "ua": "Ко́жен това́риш по кома́нді трену́ється в басе́йні пе́ред гро́ю.",
    "uaPron": "KOjen toVArış po koMANdi treNUyetsya v baSEYni PEred HROyu",
    "correctIndex": 4,
    "options": [
      {
        "en": "Each teammates train at the swimming pool before the game.",
        "pron": "iiç TİİMmeyts treyn et dı SVİming puul biFOOR dı geym",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra çoğul isim ('teammates') ve çoğul fiil ('train') gelmez."
      },
      {
        "en": "Each teammate train at the swimming pool before the game.",
        "pron": "iiç TİİMmeyt treyn et dı SVİming puul biFOOR dı geym",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each teammate' tekil özne olduğu için Geniş Zamanda fiile '-s' eklenmelidir ('trains')."
      },
      {
        "en": "Each teammates trains at the swimming pool before the game.",
        "pron": "iiç TİİMmeyts treynz et dı SVİming puul biFOOR dı geym",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kendisinden hemen sonra tekil sayılabilir isim ('teammate') alır."
      },
      {
        "en": "All teammate trains at the swimming pool before the game.",
        "pron": "ool TİİMmeyt treynz et dı SVİming puul biFOOR dı geym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' kelimesi sayılabilir tekil isim ('teammate') ile değil çoğul isimle ('All teammates train') kullanılır."
      },
      {
        "en": "Each teammate trains at the swimming pool before the game.",
        "pron": "iiç TİİMmeyt treynz et dı SVİming puul biFOOR dı geym",
        "tag": "Each + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Each' (her bir) kelimesinden sonra mutlaka tekil sayılabilir isim ('teammate') ve tekil fiil ('trains') gelir.",
    "expEN": "'Each' is always followed by a singular countable noun ('teammate') and a singular verb ('trains').",
    "expUA": "Після 'each' завжди стоїть злічуваний іменник в однині ('teammate') та дієслово в однині ('trains')."
  },
  {
    "level": "B1",
    "sentenceType": "PAIR_WORDS",
    "category": "Either ... or + Yakın Özne Uyumu (Otoyol ve Trafik)",
    "tr": "Ya yolcular ya da şoför otoyoldaki kazayı fark ediyor.",
    "ua": "Або́ пасажи́ри, або́ воді́й поміча́є ава́рію на шосе́.",
    "uaPron": "aBO pasaJIrı, aBO voDİY pomiÇAye aVAriyu na şoSE",
    "correctIndex": 0,
    "options": [
      {
        "en": "Either the passengers or the driver notices the accident on the highway.",
        "pron": "İİdır dı PEsıncırz or dı DRAYvır NOUtısız di EKsıdınt on dı HAYvey",
        "tag": "Either ... or",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Either the passengers or the driver notice the accident on the highway.",
        "pron": "İİdır dı PEsıncırz or dı DRAYvır NOUtıs di EKsıdınt on dı HAYvey",
        "tag": "Yakın Özne Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either ... or / Neither ... nor' Yakın Özne Uyumu Hatası: Fiile en yakın özne 'the driver' (tekil) olduğu için Geniş Zamanda fiile '-s' eklenmelidir ('notices')."
      },
      {
        "en": "Either the passengers and the driver notices the accident on the highway.",
        "pron": "İİdır dı PEsıncırz end dı DRAYvır NOUtısız di EKsıdınt on dı HAYvey",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil her zaman 'or' ile eşleşir."
      },
      {
        "en": "Both the passengers or the driver notices the accident on the highway.",
        "pron": "bouθ dı PEsıncırz or dı DRAYvır NOUtısız di EKsıdınt on dı HAYvey",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı 'or' ile kullanılamaz; 'either ... or' gerekir."
      },
      {
        "en": "Either the passengers nor the driver notices the accident on the highway.",
        "pron": "İİdır dı PEsıncırz nor dı DRAYvır NOUtısız di EKsıdınt on dı HAYvey",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' ile 'nor' birlikte kullanılmaz; olumlu seçim için 'either ... or' eşleşmesi korunmalıdır."
      }
    ],
    "expTR": "'Either ... or' kalıbında ilk özne ('the passengers') çoğul olsa bile fiil kendisine en yakın özneye ('the driver' = tekil) uyar ve '-s' alır ('notices').",
    "expEN": "With 'either ... or', the verb agrees with the closest subject ('the driver' = singular) and takes '-s' ('notices').",
    "expUA": "У конструкції 'either ... or' дієслово узгоджується з найближчим підметом ('the driver' — однина): 'notices'."
  },
  {
    "level": "B1",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Nothing + Tekil Olumlu Fiil (Eşyalar ve Sahiplik)",
    "tr": "Sırt çantasındaki hiçbir şey iş arkadaşıma ait değil.",
    "ua": "Нічо́го в рюкзаку́ не нале́жить моє́му коле́зі.",
    "uaPron": "niÇOho v ryukzaKU ne naLEjıt moYEmu koLEzi",
    "correctIndex": 2,
    "options": [
      {
        "en": "Nothing in the backpack doesn't belong to my coworker.",
        "pron": "NAθing in dı BEKpek DAZınt biLONG tu may KOUvörkır",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nothing' zaten olumsuz anlam taşır; yanına tekrar 'doesn't' getirilerek çift olumsuzluk yapılmaz."
      },
      {
        "en": "Nothing in the backpack belong to my coworker.",
        "pron": "NAθing in dı BEKpek biLONG tu may KOUvörkır",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Nothing' belgisiz zamiri tekil kabul edilir; Geniş Zamanda fiile '-s' takısı eklenmelidir ('belongs')."
      },
      {
        "en": "Nothing in the backpack belongs to my coworker.",
        "pron": "NAθing in dı BEKpek biLONGZ tu may KOUvörkır",
        "tag": "Nothing + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Nothings in the backpack belongs to my coworker.",
        "pron": "NAθingz in dı BEKpek biLONGZ tu may KOUvörkır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Belgisiz zamir olan 'nothing' kelimesine çoğul '-s' takısı getirilmez."
      },
      {
        "en": "Nothing in the backpack are belonging to my coworker.",
        "pron": "NAθing in dı BEKpek aar biLONging tu may KOUvörkır",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Nothing' tekil özne olduğu için çoğul 'are' yardımcı fiiliyle kullanılamaz ve 'belong' durum fiili '-ing' almaz."
      }
    ],
    "expTR": "'Nothing' belgisiz zamiri hem kendi başına olumsuzluk verir ('doesn't' almaz) hem de 3. tekil şahıs fiili ('belongs') alır.",
    "expEN": "'Nothing' is already negative (no 'doesn't') and takes a singular verb ('belongs').",
    "expUA": "Займенник 'nothing' вже містить заперечення (без 'doesn't') і вимагає дієслова в однині ('belongs')."
  },
  {
    "level": "B1",
    "sentenceType": "PAIR_WORDS",
    "category": "Neither ... nor + Yakın Özne Uyumu (Topluluk ve Kurallar)",
    "tr": "Ne iş arkadaşım ne de yerel sakinler mahalledeki yeni kuralı kabul ediyor.",
    "ua": "Ні мій коле́га, ні місце́ві жи́телі не пого́джуються з нови́м пра́вилом у райо́ні.",
    "uaPron": "ni miy koLEha, ni misTEvi JIteli ne poHODjuyutsya z noVIM PRAvılom u raYOni",
    "correctIndex": 2,
    "options": [
      {
        "en": "Neither my colleague nor the local residents agrees with the new rule in the neighborhood.",
        "pron": "Nİİdır may KAliig nor dı LOUkıl REzıdınts ıGRİİZ vid dı nyuu ruul in dı NEYbırhud",
        "tag": "Yakın Özne Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either ... or / Neither ... nor' Yakın Özne Uyumu Hatası: Fiile en yakın özne 'the local residents' (çoğul) olduğu için Geniş Zamanda fiil '-s' almaz ('agree')."
      },
      {
        "en": "Neither my colleague or the local residents agree with the new rule in the neighborhood.",
        "pron": "Nİİdır may KAliig or dı LOUkıl REzıdınts ıGRİİ vid dı nyuu ruul in dı NEYbırhud",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither' bağlacı 'or' ile değil her zaman 'nor' ile eşleşir ('neither ... nor')."
      },
      {
        "en": "Neither my colleague nor the local residents agree with the new rule in the neighborhood.",
        "pron": "Nİİdır may KAliig nor dı LOUkıl REzıdınts ıGRİİ vid dı nyuu ruul in dı NEYbırhud",
        "tag": "Neither ... nor",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Neither my colleague nor the local residents don't agree with the new rule in the neighborhood.",
        "pron": "Nİİdır may KAliig nor dı LOUkıl REzıdınts dount ıGRİİ vid dı nyuu ruul in dı NEYbırhud",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'don't agree' şeklinde olumsuz yapılmaz."
      },
      {
        "en": "Either my colleague nor the local residents agree with the new rule in the neighborhood.",
        "pron": "İİdır may KAliig nor dı LOUkıl REzıdınts ıGRİİ vid dı nyuu ruul in dı NEYbırhud",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' ile 'nor' birlikte kullanılmaz; olumsuz eşleşme için 'neither ... nor' gerekir."
      }
    ],
    "expTR": "'Neither ... nor' yapısında fiil kendisine en yakın özneye ('the local residents' = çoğul) göre çekimlenir ve olumlu ('agree') yazılır.",
    "expEN": "With 'neither ... nor', the verb agrees with the closest subject ('the local residents' = plural) and stays positive ('agree').",
    "expUA": "У конструкції 'neither ... nor' дієслово узгоджується з найближчим підметом ('the local residents' — множина): 'agree'."
  },
  {
    "level": "B1",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Nobody + Tekil Olumlu Fiil (İş ve Raporlar)",
    "tr": "Şirkette hiç kimse rapordaki hatayı fark etmiyor.",
    "ua": "Ніхто́ в компа́нії не усвідо́млює поми́лку у зві́ті.",
    "uaPron": "nihTO v komPAniyi ne usviDOMlyuye poMILku u ZVİti",
    "correctIndex": 4,
    "options": [
      {
        "en": "Nobody at the company doesn't realize the mistake in the report.",
        "pron": "NOUbadi et dı KAMpıni DAZınt Rİılayz dı misTEYK in dı riPOORT",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' zaten olumsuz anlam taşır; yanına tekrar 'doesn't' getirilerek çift olumsuzluk yapılmaz."
      },
      {
        "en": "Nobody at the company realize the mistake in the report.",
        "pron": "NOUbadi et dı KAMpıni Rİılayz dı misTEYK in dı riPOORT",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Nobody' tekil özne kabul edilir; Geniş Zamanda fiile '-s' takısı eklenmelidir ('realizes')."
      },
      {
        "en": "Nobody at the company don't realize the mistake in the report.",
        "pron": "NOUbadi et dı KAMpıni dount Rİılayz dı misTEYK in dı riPOORT",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' hem tekil hem olumsuz olduğu için 'don't' ile kullanılamaz."
      },
      {
        "en": "Nobody at the company are realizing the mistake in the report.",
        "pron": "NOUbadi et dı KAMpıni aar Rİılayzing dı misTEYK in dı riPOORT",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Nobody' tekil özne olduğu için çoğul 'are' yardımcı fiiliyle kullanılamaz ve 'realize' durum fiili '-ing' almaz."
      },
      {
        "en": "Nobody at the company realizes the mistake in the report.",
        "pron": "NOUbadi et dı KAMpıni Rİılayzız dı misTEYK in dı riPOORT",
        "tag": "Nobody + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Nobody' belgisiz zamiri hem kendi başına olumsuzluk verir ('doesn't' almaz) hem de 3. tekil şahıs fiili ('realizes') alır.",
    "expEN": "'Nobody' is already negative (no 'doesn't') and takes a singular verb ('realizes').",
    "expUA": "Займенник 'nobody' вже містить заперечення (без 'doesn't') і вимагає дієслова в однині ('realizes')."
  },
  {
    "level": "B1",
    "sentenceType": "ALL_EVERY",
    "category": "Every + Tekil İsim ve Tekil Fiil (Banka ve Teknoloji)",
    "tr": "Her müşteri dizüstü bilgisayarda banka hesabını kontrol eder.",
    "ua": "Ко́жен кліє́нт перевіря́є ба́нківський раху́нок на ноутбу́ці.",
    "uaPron": "KOjen kliYENT pereviRYAye BANkivskıy raHUnok na noutBUtsi",
    "correctIndex": 0,
    "options": [
      {
        "en": "Every customer checks the bank account on the laptop.",
        "pron": "EVri KAStımır çeks dı benk ıKAUNT on dı LEPtap",
        "tag": "Every + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "Every customers check the bank account on the laptop.",
        "pron": "EVri KAStımırz çek dı benk ıKAUNT on dı LEPtap",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every' kelimesinden sonra çoğul isim ('customers') ve çoğul fiil ('check') gelmez."
      },
      {
        "en": "Every customer check the bank account on the laptop.",
        "pron": "EVri KAStımır çek dı benk ıKAUNT on dı LEPtap",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every customer' tekil özne olduğu için Geniş Zamanda fiile '-s' eklenmelidir ('checks')."
      },
      {
        "en": "Each customers checks the bank account on the laptop.",
        "pron": "iiç KAStımırz çeks dı benk ıKAUNT on dı LEPtap",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra isim mutlaka tekil ('customer') olmalıdır."
      },
      {
        "en": "All customer checks the bank account on the laptop.",
        "pron": "ool KAStımır çeks dı benk ıKAUNT on dı LEPtap",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' sayılabilir tekil isim ('customer') ile değil çoğul isimle ('All customers check') kullanılır."
      }
    ],
    "expTR": "'Every' kelimesinden sonra mutlaka tekil sayılabilir isim ('customer') ve tekil fiil ('checks') gelir.",
    "expEN": "'Every' is always followed by a singular countable noun ('customer') and a singular verb ('checks').",
    "expUA": "Після 'every' завжди стоїть злічуваний іменник в однині ('customer') та дієслово в однині ('checks')."
  },
  {
    "level": "B1",
    "sentenceType": "PAIR_WORDS",
    "category": "Wh- Sorusu - Which of the two + Tekil Fiil (Spor ve Rekabet)",
    "tr": "İki takım arkadaşından hangisi stadyumdaki oyunu kazanıyor?",
    "ua": "Хто з двох това́ришів по кома́нді виграє́ гру на стадіо́ні?",
    "uaPron": "hto z dvoh toVArışiv po koMANdi vıhraYE hru na stadiOni",
    "correctIndex": 3,
    "options": [
      {
        "en": "Which of the two teammates win the game at the stadium?",
        "pron": "viç ov dı tuu TİİMmeyts vin dı geym et dı STEYdiım",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Which of the two + çoğul isim' yapısı iki seçenekten tek bir tanesini sorduğu için tekil fiil ('wins') alır."
      },
      {
        "en": "Which of the two teammate wins the game at the stadium?",
        "pron": "viç ov dı tuu TİİMmeyt vinz dı geym et dı STEYdiım",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'the two' ifadesinden sonra gelen isim çoğul ('teammates') olmalıdır."
      },
      {
        "en": "Which of the two teammates are winning the game at the stadium?",
        "pron": "viç ov dı tuu TİİMmeyts aar Vİning dı geym et dı STEYdiım",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Which of the two' tekil özne kabul edildiği için çoğul 'are' yardımcı fiiliyle kullanılamaz."
      },
      {
        "en": "Which of the two teammates wins the game at the stadium?",
        "pron": "viç ov dı tuu TİİMmeyts vinz dı geym et dı STEYdiım",
        "tag": "Which of the two (Tekil)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Which of the two teammates does wins the game at the stadium?",
        "pron": "viç ov dı tuu TİİMmeyts daz vinz dı geym et dı STEYdiım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Which' özneyi sorduğunda araya 'does' yardımcı fiili girmez; doğrudan '-s' takılı fiil ('wins') gelir."
      }
    ],
    "expTR": "'Which of the two + çoğul isim' kalıbı iki kişiden tek bir tanesini sorduğu için fiil tekil ('wins') çekimlenir.",
    "expEN": "'Which of the two + plural noun' asks about one single person out of two, so it takes a singular verb ('wins').",
    "expUA": "Конструкція 'Which of the two + множина' запитує про одну особу з двох, тому дієслово стоїть в однині ('wins')."
  },
  {
    "level": "B1",
    "sentenceType": "ALL_EVERY",
    "category": "All + Çoğul İsim + Çoğul Fiil (Seyahat ve Sıra Bekleme)",
    "tr": "Tren istasyonundaki tüm yolcular sırada bekliyor.",
    "ua": "Усі́ пасажи́ри на залізни́чному вокза́лі чека́ють у че́рзі.",
    "uaPron": "uSİ pasaJIrı na zalizNIÇnomu vokZAli çeKAyut u ÇERzi",
    "correctIndex": 1,
    "options": [
      {
        "en": "All the passengers at the train station waits in line.",
        "pron": "ool dı PEsıncırz et dı treyn STEYşın veyts in layn",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'All the passengers' çoğul bir öznedir; Geniş Zamanda fiil '-s' almaz ('wait')."
      },
      {
        "en": "All the passengers at the train station wait in line.",
        "pron": "ool dı PEsıncırz et dı treyn STEYşın veyt in layn",
        "tag": "All + Çoğul Fiil",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "Every the passengers at the train station wait in line.",
        "pron": "EVri dı PEsıncırz et dı treyn STEYşın veyt in layn",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every' kelimesinden sonra 'the' ve çoğul isim ('passengers') getirilemez."
      },
      {
        "en": "All the passenger at the train station wait in line.",
        "pron": "ool dı PEsıncır et dı treyn STEYşın veyt in layn",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Sayılabilir isimlerle 'All' kullanıldığında isim çoğul ('passengers') olmalıdır."
      },
      {
        "en": "Each passengers at the train station waits in line.",
        "pron": "iiç PEsıncırz et dı treyn STEYşın veyts in layn",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra çoğul isim ('passengers') kullanılamaz."
      }
    ],
    "expTR": "'All + çoğul isim' ('All the passengers') çoğul bir özne oluşturur ve Geniş Zamanda yalın çoğul fiil ('wait') alır.",
    "expEN": "'All + plural noun' ('All the passengers') forms a plural subject and takes the plural verb ('wait').",
    "expUA": "'All + іменник у множині' ('All the passengers') вимагає дієслова у множині ('wait')."
  },
  {
    "level": "B1",
    "sentenceType": "PAIR_WORDS",
    "category": "Both ... and + Çoğul Fiil Uyumu (İş ve Sorumluluk)",
    "tr": "Hem müdürüm hem de ortağım ofisteki bütçeyi ve maaşı tartışıyor.",
    "ua": "І мій ме́неджер, і мій партне́р обгово́рюють зарпла́ту в о́фісі.",
    "uaPron": "i miy MEnejer, i miy partNER obhoVOryuyut zarPLAtu v Ofisi",
    "correctIndex": 1,
    "options": [
      {
        "en": "Both my manager or my partner discuss the salary at the office.",
        "pron": "bouθ may MEnıcır or may PAARTnır dısKAS dı SElıri et di Ofıs",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı yalnızca 'and' ile eşleşir ('both ... and'); 'or' kullanılamaz."
      },
      {
        "en": "Both my manager and my partner discuss the salary at the office.",
        "pron": "bouθ may MEnıcır end may PAARTnır dısKAS dı SElıri et di Ofıs",
        "tag": "Both ... and (Çoğul)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Both my manager and my partner discusses the salary at the office.",
        "pron": "bouθ may MEnıcır end may PAARTnır dısKAsız dı SElıri et di Ofıs",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... and' yapısı iki kişiyi birleştirdiği için özne çoğul olur ve Geniş Zamanda fiil '-es' almaz ('discuss')."
      },
      {
        "en": "Either my manager and my partner discuss the salary at the office.",
        "pron": "İİdır may MEnıcır end may PAARTnır dısKAS dı SElıri et di Ofıs",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil 'or' ile kullanılır."
      },
      {
        "en": "Neither my manager nor my partner don't discuss the salary at the office.",
        "pron": "Nİİdır may MEnıcır nor may PAARTnır dount dısKAS dı SElıri et di Ofıs",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'don't discuss' şeklinde olumsuz yapılmaz."
      }
    ],
    "expTR": "'Both ... and' (hem ... hem de) kalıbı iki kişiyi birleştirdiği için daima çoğul fiil ('discuss') ile kullanılır.",
    "expEN": "The pair 'both ... and' joins two people and always takes a plural verb ('discuss').",
    "expUA": "Парний сполучник 'both ... and' об'єднує двох осіб і завжди вимагає дієслова у множині ('discuss')."
  },
  {
    "level": "B1",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Everybody + Tekil Fiil (Dostluk ve Anılar)",
    "tr": "Gruptaki herkes üniversitedeki güzel anıyı hatırlıyor.",
    "ua": "Усі́ пам'ята́ють чу́довий спо́гад в університе́ті.",
    "uaPron": "uSİ pamyaTAyut ÇUdovıy SPOhad v universıTEti",
    "correctIndex": 4,
    "options": [
      {
        "en": "Everybody at the university remember the good memory.",
        "pron": "EVribadi et dı yuunıVÖRsıti riMEMbır dı gud MEMıri",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everybody' belgisiz zamiri tekil kabul edilir; Geniş Zamanda fiile '-s' takısı eklenmelidir ('remembers')."
      },
      {
        "en": "Everybody at the university are remembering the good memory.",
        "pron": "EVribadi et dı yuunıVÖRsıti aar riMEMbıring dı gud MEMıri",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everybody' tekil özne olduğu için çoğul 'are' yardımcı fiiliyle kullanılamaz."
      },
      {
        "en": "Everybodys at the university remembers the good memory.",
        "pron": "EVribadiz et dı yuunıVÖRsıti riMEMbırz dı gud MEMıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Belgisiz zamir olan 'everybody' kelimesine çoğul '-s' takısı getirilmez."
      },
      {
        "en": "Nobody at the university doesn't remember the good memory.",
        "pron": "NOUbadi et dı yuunıVÖRsıti DAZınt riMEMbır dı gud MEMıri",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' zaten olumsuz olduğu için tekrar 'doesn't' eklenmez."
      },
      {
        "en": "Everybody at the university remembers the good memory.",
        "pron": "EVribadi et dı yuunıVÖRsıti riMEMbırz dı gud MEMıri",
        "tag": "Everybody + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Everybody' belgisiz zamiri İngilizcede tekil özne sayılır ve Geniş Zamanda fiile '-s' alır ('remembers').",
    "expEN": "'Everybody' is treated as a singular subject in English and takes '-s' in the Present Simple ('remembers').",
    "expUA": "Займенник 'everybody' в англійській мові вживається в однині та вимагає закінчення '-s' ('remembers')."
  },
  {
    "level": "B1",
    "sentenceType": "ALL_EVERY",
    "category": "Each + Tekil İsim ve Tekil Fiil (Tamir ve Bakım)",
    "tr": "Fabrikadaki her tamirci kırık ekranı tamir eder.",
    "ua": "Ко́жен меха́нік на фа́бриці ла́годить злама́ний екра́н.",
    "uaPron": "KOjen meHAnik na FABrıtsi LAhodıt zlaMAnıy ekRAN",
    "correctIndex": 2,
    "options": [
      {
        "en": "Each mechanics at the factory repair the broken screen.",
        "pron": "iiç mıKEnıks et dı FEKtıri riPER dı BROUkın skriin",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra çoğul isim ('mechanics') ve çoğul fiil ('repair') gelmez."
      },
      {
        "en": "Each mechanic at the factory repair the broken screen.",
        "pron": "iiç mıKEnık et dı FEKtıri riPER dı BROUkın skriin",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each mechanic' tekil özne olduğu için Geniş Zamanda fiile '-s' eklenmelidir ('repairs')."
      },
      {
        "en": "Each mechanic at the factory repairs the broken screen.",
        "pron": "iiç mıKEnık et dı FEKtıri riPERZ dı BROUkın skriin",
        "tag": "Each + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "Each mechanics at the factory repairs the broken screen.",
        "pron": "iiç mıKEnıks et dı FEKtıri riPERZ dı BROUkın skriin",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kendisinden hemen sonra tekil sayılabilir isim ('mechanic') alır."
      },
      {
        "en": "All mechanic at the factory repairs the broken screen.",
        "pron": "ool mıKEnık et dı FEKtıri riPERZ dı BROUkın skriin",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' sayılabilir tekil isim ('mechanic') ile değil çoğul isimle ('All mechanics repair') kullanılır."
      }
    ],
    "expTR": "'Each' (her bir) kelimesinden sonra mutlaka tekil sayılabilir isim ('mechanic') ve tekil fiil ('repairs') gelir.",
    "expEN": "'Each' is always followed by a singular countable noun ('mechanic') and a singular verb ('repairs').",
    "expUA": "Після 'each' завжди стоїть злічуваний іменник в однині ('mechanic') та дієслово в однині ('repairs')."
  },
  {
    "level": "B1",
    "sentenceType": "PAIR_WORDS",
    "category": "Either ... or + Yakın Özne Uyumu (İletişim ve Öneriler)",
    "tr": "Ya müşteriler ya da patron yeni bir hedef öneriyor.",
    "ua": "Або́ кліє́нти, або́ бос пропону́є нову́ ціль.",
    "uaPron": "aBO kliYENtı, aBO bos propoNUye noVU tsil",
    "correctIndex": 0,
    "options": [
      {
        "en": "Either the customers or the boss suggests a new goal.",
        "pron": "İİdır dı KAStımırz or dı boos sıCESTS ı nyuu goul",
        "tag": "Either ... or",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Either the customers or the boss suggest a new goal.",
        "pron": "İİdır dı KAStımırz or dı boos sıCEST ı nyuu goul",
        "tag": "Yakın Özne Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either ... or / Neither ... nor' Yakın Özne Uyumu Hatası: Fiile en yakın özne 'the boss' (tekil) olduğu için Geniş Zamanda fiile '-s' eklenmelidir ('suggests')."
      },
      {
        "en": "Either the customers and the boss suggests a new goal.",
        "pron": "İİdır dı KAStımırz end dı boos sıCESTS ı nyuu goul",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil her zaman 'or' ile eşleşir."
      },
      {
        "en": "Both the customers or the boss suggests a new goal.",
        "pron": "bouθ dı KAStımırz or dı boos sıCESTS ı nyuu goul",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı 'or' ile kullanılamaz; 'either ... or' gerekir."
      },
      {
        "en": "Either the customers nor the boss suggests a new goal.",
        "pron": "İİdır dı KAStımırz nor dı boos sıCESTS ı nyuu goul",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' ile 'nor' birlikte kullanılmaz; olumlu seçim için 'either ... or' eşleşmesi korunmalıdır."
      }
    ],
    "expTR": "'Either ... or' kalıbında ilk özne ('the customers') çoğul olsa bile fiil kendisine en yakın özneye ('the boss' = tekil) uyar ve '-s' alır ('suggests').",
    "expEN": "With 'either ... or', the verb agrees with the closest subject ('the boss' = singular) and takes '-s' ('suggests').",
    "expUA": "У конструкції 'either ... or' дієслово узгоджується з найближчим підметом ('the boss' — однина): 'suggests'."
  },
  {
    "level": "B1",
    "sentenceType": "INDEFINITE",
    "category": "Wh- Sorusu + Nobody + Tekil Olumlu Fiil (Cüzdan ve Kayıp Eşya)",
    "tr": "Trende cüzdanı neden hiç kimse bulamıyor?",
    "ua": "Чому́ ніхто́ не знахо́дить гамане́ць у по́тязі?",
    "uaPron": "çoMU nihTO ne znaHOdıt hamaNETS u POtyazi",
    "correctIndex": 3,
    "options": [
      {
        "en": "Why doesn't nobody find the wallet on the train?",
        "pron": "vay DAZınt NOUbadi faynd dı VAlıt on dı treyn",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'nobody' zaten olumsuz olduğu için soruda 'doesn't' değil olumlu 'does' kullanılır."
      },
      {
        "en": "Why do nobody find the wallet on the train?",
        "pron": "vay duu NOUbadi faynd dı VAlıt on dı treyn",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'nobody' tekil özne olduğu için Geniş Zaman sorusunda 'do' değil 'does' kullanılır."
      },
      {
        "en": "Why does nobody finds the wallet on the train?",
        "pron": "vay daz NOUbadi fayndz dı VAlıt on dı treyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'does' yardımcı fiili varken ana fiil yalın kalır, '-s' almaz ('find')."
      },
      {
        "en": "Why does nobody find the wallet on the train?",
        "pron": "vay daz NOUbadi faynd dı VAlıt on dı treyn",
        "tag": "Wh- + Nobody (Tekil)",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Why are nobody finding the wallet on the train?",
        "pron": "vay aar NOUbadi FAYNding dı VAlıt on dı treyn",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'nobody' tekil olduğu için 'are' kullanılamaz."
      }
    ],
    "expTR": "'Nobody' tekil ve kendi başına olumsuz bir zamir olduğu için Wh- sorularında olumlu tekil yardımcı fiille ('Why does nobody find...?') kurulur.",
    "expEN": "Because 'nobody' is singular and already negative, form Wh- questions with positive 'does' and the base verb ('Why does nobody find...?').",
    "expUA": "Оскільки 'nobody' вживається в однині та вже містить заперечення, питання будується зі стверджувальним 'does' ('Why does nobody find...?')."
  },
  {
    "level": "B1",
    "sentenceType": "PAIR_WORDS",
    "category": "Neither ... nor + Yakın Özne Uyumu (İş ve Deneyim)",
    "tr": "Ne antrenör ne de takım arkadaşlarım bu zorlu deneyimden sonra pes ediyor.",
    "ua": "Ні тре́нер, ні мої́ това́риші по кома́нді не здаю́ться пі́сля цьо́го до́свіду.",
    "uaPron": "ni TREner, ni moYİ toVArışi po koMANdi ne zdaYUTsya PİSlya TSOho DOSvidu",
    "correctIndex": 4,
    "options": [
      {
        "en": "Neither the coach nor my teammates gives up after this experience.",
        "pron": "Nİİdır dı kouç nor may TİİMmeyts givz ap AAFtır dis ikSPİriıns",
        "tag": "Yakın Özne Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either ... or / Neither ... nor' Yakın Özne Uyumu Hatası: Fiile en yakın özne 'my teammates' (çoğul) olduğu için Geniş Zamanda fiil '-s' almaz ('give up')."
      },
      {
        "en": "Neither the coach or my teammates give up after this experience.",
        "pron": "Nİİdır dı kouç or may TİİMmeyts giv ap AAFtır dis ikSPİriıns",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither' bağlacı 'or' ile değil her zaman 'nor' ile eşleşir ('neither ... nor')."
      },
      {
        "en": "Neither the coach nor my teammates don't give up after this experience.",
        "pron": "Nİİdır dı kouç nor may TİİMmeyts dount giv ap AAFtır dis ikSPİriıns",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'don't give up' şeklinde olumsuz yapılmaz."
      },
      {
        "en": "Either the coach nor my teammates give up after this experience.",
        "pron": "İİdır dı kouç nor may TİİMmeyts giv ap AAFtır dis ikSPİriıns",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' ile 'nor' birlikte kullanılmaz; olumsuz eşleşme için 'neither ... nor' gerekir."
      },
      {
        "en": "Neither the coach nor my teammates give up after this experience.",
        "pron": "Nİİdır dı kouç nor may TİİMmeyts giv ap AAFtır dis ikSPİriıns",
        "tag": "Neither ... nor",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Neither ... nor' yapısında fiil kendisine en yakın özneye ('my teammates' = çoğul) göre çekimlenir ve olumlu ('give up') yazılır.",
    "expEN": "With 'neither ... nor', the verb agrees with the closest subject ('my teammates' = plural) and stays positive ('give up').",
    "expUA": "У конструкції 'neither ... nor' дієслово узгоджується з найближчим підметом ('my teammates' — множина): 'give up'."
  },
  {
    "level": "B1",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Everyone + Tekil Fiil (Dostluk ve Değerler)",
    "tr": "Mahalledeki herkes güçlü bir dostluğa değer veriyor.",
    "ua": "Усі́ в райо́ні ціну́ють міцну́ дру́жбу.",
    "uaPron": "uSİ v raYOni tsiNUyut mitsNU DRUJbu",
    "correctIndex": 0,
    "options": [
      {
        "en": "Everyone in the neighborhood values a strong friendship.",
        "pron": "EVrivan in dı NEYbırhud VELYuuz ı stroong FRENDşip",
        "tag": "Everyone + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Everyone in the neighborhood value a strong friendship.",
        "pron": "EVrivan in dı NEYbırhud VELYuu ı stroong FRENDşip",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everyone' belgisiz zamiri tekil kabul edilir; Geniş Zamanda fiile '-s' takısı eklenmelidir ('values')."
      },
      {
        "en": "Everyone in the neighborhood are valuing a strong friendship.",
        "pron": "EVrivan in dı NEYbırhud aar VELYUing ı stroong FRENDşip",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Everyone' tekil özne olduğu için çoğul 'are' yardımcı fiiliyle kullanılamaz."
      },
      {
        "en": "Everyones in the neighborhood values a strong friendship.",
        "pron": "EVrivanz in dı NEYbırhud VELYuuz ı stroong FRENDşip",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Belgisiz zamir olan 'everyone' kelimesine çoğul '-s' takısı getirilmez."
      },
      {
        "en": "Nobody in the neighborhood doesn't value a strong friendship.",
        "pron": "NOUbadi in dı NEYbırhud DAZınt VELYuu ı stroong FRENDşip",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' zaten olumsuz olduğu için tekrar 'doesn't' eklenmez."
      }
    ],
    "expTR": "'Everyone' belgisiz zamiri İngilizcede tekil özne sayılır ve Geniş Zamanda fiile '-s' alır ('values').",
    "expEN": "'Everyone' is treated as a singular subject in English and takes '-s' in the Present Simple ('values').",
    "expUA": "Займенник 'everyone' в англійській мові вживається в однині та вимагає закінчення '-s' ('values')."
  },
  {
    "level": "B1",
    "sentenceType": "ALL_EVERY",
    "category": "Every + Tekil İsim ve Tekil Fiil (Günlük Alışkanlıklar)",
    "tr": "Her iş arkadaşı ofiste sağlıklı bir alışkanlık geliştirir.",
    "ua": "Ко́жен коле́га форму́є кори́сну зви́чку в о́фісі.",
    "uaPron": "KOjen koLEha forMUye koRISnu ZVIÇku v Ofisi",
    "correctIndex": 3,
    "options": [
      {
        "en": "Every coworkers build a healthy habit at the office.",
        "pron": "EVri KOUvörkırz bild ı HELθi HEbıt et di Ofıs",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every' kelimesinden sonra çoğul isim ('coworkers') ve çoğul fiil ('build') gelmez."
      },
      {
        "en": "Every coworker build a healthy habit at the office.",
        "pron": "EVri KOUvörkır bild ı HELθi HEbıt et di Ofıs",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every coworker' tekil özne olduğu için Geniş Zamanda fiile '-s' eklenmelidir ('builds')."
      },
      {
        "en": "Each coworkers builds a healthy habit at the office.",
        "pron": "iiç KOUvörkırz bildz ı HELθi HEbıt et di Ofıs",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra isim mutlaka tekil ('coworker') olmalıdır."
      },
      {
        "en": "Every coworker builds a healthy habit at the office.",
        "pron": "EVri KOUvörkır bildz ı HELθi HEbıt et di Ofıs",
        "tag": "Every + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "All coworker builds a healthy habit at the office.",
        "pron": "ool KOUvörkır bildz ı HELθi HEbıt et di Ofıs",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' sayılabilir tekil isim ('coworker') ile değil çoğul isimle ('All coworkers build') kullanılır."
      }
    ],
    "expTR": "'Every' kelimesinden sonra mutlaka tekil sayılabilir isim ('coworker') ve tekil fiil ('builds') gelir.",
    "expEN": "'Every' is always followed by a singular countable noun ('coworker') and a singular verb ('builds').",
    "expUA": "Після 'every' завжди стоїть злічуваний іменник в однині ('coworker') та дієслово в однині ('builds')."
  },
  {
    "level": "B1",
    "sentenceType": "PAIR_WORDS",
    "category": "Neither of + Tekil Olumlu Fiil Uyumu (Teknoloji ve Batarya)",
    "tr": "İki dizüstü bilgisayardan hiçbiri tam dolu bir bataryaya sahip değil.",
    "ua": "Жо́ден із двох ноутбу́ків не ма́є по́вністю заря́дженої батаре́ї.",
    "uaPron": "JOden iz dvoh noutBUkiv ne MAye POVnistyu zaRYAdjenoyi bataREyi",
    "correctIndex": 1,
    "options": [
      {
        "en": "Neither of the two laptops doesn't have a full battery.",
        "pron": "Nİİdır ov dı tuu LEPtaps DAZınt hev ı ful BEtıri",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither' zaten olumsuz anlam taşır; yanına tekrar 'doesn't' getirilerek çift olumsuzluk yapılmaz."
      },
      {
        "en": "Neither of the two laptops has a full battery.",
        "pron": "Nİİdır ov dı tuu LEPtaps hez ı ful BEtıri",
        "tag": "Neither of + Tekil Fiil",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Neither of the two laptops have a full battery.",
        "pron": "Nİİdır ov dı tuu LEPtaps hev ı ful BEtıri",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither of the two + çoğul isim' yapısı iki cihazdan hiçbiri anlamında standart kullanımda tekil fiil ('has') alır."
      },
      {
        "en": "Neither of the two laptops don't have a full battery.",
        "pron": "Nİİdır ov dı tuu LEPtaps dount hev ı ful BEtıri",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither' kelimesinin bulunduğu cümlede 'don't' olumsuz yardımcı fiili kullanılamaz."
      },
      {
        "en": "Neither of the two laptop has a full battery.",
        "pron": "Nİİdır ov dı tuu LEPtap hez ı ful BEtıri",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'the two' ifadesinden sonra gelen isim çoğul ('laptops') olmalıdır."
      }
    ],
    "expTR": "'Neither of the two + çoğul isim' yapısı kendi içinde olumsuz olduğu için fiil olumlu ve tekil çekimlenir ('has').",
    "expEN": "'Neither of the two + plural noun' is already negative, so it takes a positive singular verb ('has').",
    "expUA": "Конструкція 'Neither of the two + множина' вже має заперечне значення, тому дієслово вживається у стверджувальній формі однини ('has')."
  },
  {
    "level": "B1",
    "sentenceType": "ALL_EVERY",
    "category": "Wh- Sorusu + All + Çoğul İsim (Karar ve Seçim)",
    "tr": "Şirketteki tüm gönüllüler neden bu zor seçimi destekliyor?",
    "ua": "Чому́ всі волонте́ри в компа́нії підтри́мують цей скла́дний ви́бір?",
    "uaPron": "çoMU vsi volonTErı v komPAniyi pidTRImuyut tsey sklaDNIY VIbir",
    "correctIndex": 2,
    "options": [
      {
        "en": "Why does all the volunteers at the company support this choice?",
        "pron": "vay daz ool dı valınTİIRZ et dı KAMpıni sıPOORT dis çoys",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'All the volunteers' çoğul bir özne olduğu için Geniş Zaman sorusunda tekil 'does' değil çoğul 'do' kullanılır."
      },
      {
        "en": "Why do all the volunteer at the company support this choice?",
        "pron": "vay duu ool dı valınTİİR et dı KAMpıni sıPOORT dis çoys",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Sayılabilir isimlerle 'all' kullanıldığında isim çoğul ('volunteers') olmalıdır."
      },
      {
        "en": "Why do all the volunteers at the company support this choice?",
        "pron": "vay duu ool dı valınTİIRZ et dı KAMpıni sıPOORT dis çoys",
        "tag": "Wh- + All (Çoğul)",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "Why do every the volunteers at the company support this choice?",
        "pron": "vay duu EVri dı valınTİIRZ et dı KAMpıni sıPOORT dis çoys",
        "tag": "Every + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Every' kelimesinden sonra 'the' ve çoğul isim ('volunteers') getirilemez."
      },
      {
        "en": "Why is all the volunteers at the company supporting this choice?",
        "pron": "vay iz ool dı valınTİIRZ et dı KAMpıni sıPOORting dis çoys",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'All the volunteers' çoğul özne olduğu için tekil 'is' yardımcı fiiliyle kullanılamaz."
      }
    ],
    "expTR": "'All + çoğul isim' ('all the volunteers') çoğul bir özne oluşturduğu için Geniş Zaman Wh- sorularında 'do' yardımcı fiiliyle kurulur.",
    "expEN": "'All + plural noun' ('all the volunteers') forms a plural subject, so use 'do' in Present Simple Wh- questions.",
    "expUA": "'All + іменник у множині' ('all the volunteers') утворює множину, тому в питанні вживається 'do'."
  },
  {
    "level": "B1",
    "sentenceType": "PAIR_WORDS",
    "category": "Both ... and + Çoğul Fiil Uyumu (Spor ve Takım Ruhu)",
    "tr": "Hem antrenör hem de takım arkadaşım gençlere stadyumda güven veriyor.",
    "ua": "І тре́нер, і мій това́риш по кома́нді надиха́ють мо́лодь на стадіо́ні.",
    "uaPron": "i TREner, i miy toVArış po koMANdi nadıHAyut MOlod na stadiOni",
    "correctIndex": 0,
    "options": [
      {
        "en": "Both the coach and my teammate encourage young people at the stadium.",
        "pron": "bouθ dı kouç end may TİİMmeyt inKÖrıc yang Pİİpıl et dı STEYdiım",
        "tag": "Both ... and (Çoğul)",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      },
      {
        "en": "Both the coach or my teammate encourage young people at the stadium.",
        "pron": "bouθ dı kouç or may TİİMmeyt inKÖrıc yang Pİİpıl et dı STEYdiım",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı yalnızca 'and' ile eşleşir ('both ... and'); 'or' kullanılamaz."
      },
      {
        "en": "Both the coach and my teammate encourages young people at the stadium.",
        "pron": "bouθ dı kouç end may TİİMmeyt inKÖrıcız yang Pİİpıl et dı STEYdiım",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... and' yapısı iki kişiyi birleştirdiği için özne çoğul olur ve Geniş Zamanda fiil '-s' almaz ('encourage')."
      },
      {
        "en": "Either the coach and my teammate encourage young people at the stadium.",
        "pron": "İİdır dı kouç end may TİİMmeyt inKÖrıc yang Pİİpıl et dı STEYdiım",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil 'or' ile kullanılır."
      },
      {
        "en": "Neither the coach nor my teammate don't encourage young people at the stadium.",
        "pron": "Nİİdır dı kouç nor may TİİMmeyt dount inKÖrıc yang Pİİpıl et dı STEYdiım",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Neither ... nor' zaten olumsuz olduğu için fiil 'don't encourage' şeklinde olumsuz yapılmaz."
      }
    ],
    "expTR": "'Both ... and' (hem ... hem de) kalıbı iki kişiyi birleştirdiği için daima çoğul fiil ('encourage') ile kullanılır.",
    "expEN": "The pair 'both ... and' joins two people and always takes a plural verb ('encourage').",
    "expUA": "Парний сполучник 'both ... and' об'єднує двох осіб і завжди вимагає дієслова у множині ('encourage')."
  },
  {
    "level": "B1",
    "sentenceType": "INDEFINITE",
    "category": "Indefinite Pronouns - Somebody + Tekil Fiil (İletişim ve Öneri)",
    "tr": "Toplantıda birisi bütçe için yeni bir çözüm öneriyor.",
    "ua": "Хтось на зу́стрічі пропону́є нове́ рі́шення для бюдже́ту.",
    "uaPron": "htos na ZUStriçi propoNUye noVE Rİşennya dlya byudJEtu",
    "correctIndex": 3,
    "options": [
      {
        "en": "Somebody at the meeting suggest a new solution for the budget.",
        "pron": "SAMbadi et dı Mİİting sıCEST ı nyuu sıLUUşın for dı BAcıt",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Somebody' belgisiz zamiri tekil kabul edilir; Geniş Zamanda fiile '-s' takısı eklenmelidir ('suggests')."
      },
      {
        "en": "Somebody at the meeting are suggesting a new solution for the budget.",
        "pron": "SAMbadi et dı Mİİting aar sıCESting ı nyuu sıLUUşın for dı BAcıt",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'Somebody' tekil özne olduğu için çoğul 'are' yardımcı fiiliyle kullanılamaz."
      },
      {
        "en": "Somebodys at the meeting suggests a new solution for the budget.",
        "pron": "SAMbadiz et dı Mİİting sıCESTS ı nyuu sıLUUşın for dı BAcıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Belgisiz zamir olan 'somebody' kelimesine çoğul '-s' takısı getirilmez."
      },
      {
        "en": "Somebody at the meeting suggests a new solution for the budget.",
        "pron": "SAMbadi et dı Mİİting sıCESTS ı nyuu sıLUUşın for dı BAcıt",
        "tag": "Somebody + Tekil Fiil",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Nobody at the meeting doesn't suggest a new solution for the budget.",
        "pron": "NOUbadi et dı Mİİting DAZınt sıCEST ı nyuu sıLUUşın for dı BAcıt",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'Nobody' zaten olumsuz olduğu için tekrar 'doesn't' eklenmez."
      }
    ],
    "expTR": "'Somebody' belgisiz zamiri İngilizcede tekil özne sayılır ve Geniş Zamanda fiile '-s' alır ('suggests').",
    "expEN": "'Somebody' is treated as a singular subject in English and takes '-s' in the Present Simple ('suggests').",
    "expUA": "Займенник 'somebody' в англійській мові вживається в однині та вимагає закінчення '-s' ('suggests')."
  },
  {
    "level": "B1",
    "sentenceType": "ALL_EVERY",
    "category": "Each + Tekil İsim ve Tekil Fiil (Seyahat ve Güvenlik)",
    "tr": "Havaalanındaki her yolcu kalkıştan önce biletini ve pasaportunu gösterir.",
    "ua": "Ко́жен пасажи́р в аеропо́рту пока́зує квито́к і па́спорт пе́ред ви́льотом.",
    "uaPron": "KOjen pasaJIR v aeroPORtu poKAzuye kvıTOK i PASport PEred VIlyotom",
    "correctIndex": 1,
    "options": [
      {
        "en": "Each passengers at the airport show the ticket and passport before departure.",
        "pron": "iiç PEsıncırz et di ERport şou dı Tİkıt end PESport biFOOR diPAARçır",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kelimesinden sonra çoğul isim ('passengers') ve çoğul fiil ('show') gelmez."
      },
      {
        "en": "Each passenger at the airport shows the ticket and passport before departure.",
        "pron": "iiç PEsıncır et di ERport şouz dı Tİkıt end PESport biFOOR diPAARçır",
        "tag": "Each + Tekil İsim",
        "tagClass": "kt-allevery",
        "whyNotTR": ""
      },
      {
        "en": "Each passenger at the airport show the ticket and passport before departure.",
        "pron": "iiç PEsıncır et di ERport şou dı Tİkıt end PESport biFOOR diPAARçır",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each passenger' tekil özne olduğu için Geniş Zamanda fiile '-s' eklenmelidir ('shows')."
      },
      {
        "en": "Each passengers at the airport shows the ticket and passport before departure.",
        "pron": "iiç PEsıncırz et di ERport şouz dı Tİkıt end PESport biFOOR diPAARçır",
        "tag": "Each + Çoğul Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'Every / Each' Sonrası Çoğul İsim ve Çoğul Fiil Tuzağı: 'Each' kendisinden hemen sonra tekil sayılabilir isim ('passenger') alır."
      },
      {
        "en": "All passenger at the airport shows the ticket and passport before departure.",
        "pron": "ool PEsıncır et di ERport şouz dı Tİkıt end PESport biFOOR diPAARçır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'All' sayılabilir tekil isim ('passenger') ile değil çoğul isimle ('All passengers show') kullanılır."
      }
    ],
    "expTR": "'Each' (her bir) kelimesinden sonra mutlaka tekil sayılabilir isim ('passenger') ve tekil fiil ('shows') gelir.",
    "expEN": "'Each' is always followed by a singular countable noun ('passenger') and a singular verb ('shows').",
    "expUA": "Після 'each' завжди стоїть злічуваний іменник в однині ('passenger') та дієслово в однині ('shows')."
  },
  {
    "level": "B1",
    "sentenceType": "PAIR_WORDS",
    "category": "Either ... or + Yakın Özne Uyumu (İletişim ve Duygular)",
    "tr": "Ya meslektaşlarım ya da patronum bu zorlu projeye saygı duyuyor.",
    "ua": "Або́ мої́ коле́ги, або́ мій бос поважа́є цей скла́дний проє́кт.",
    "uaPron": "aBO moYİ koLEhı, aBO miy bos povaJAye tsey sklaDNIY proYEKT",
    "correctIndex": 4,
    "options": [
      {
        "en": "Either my colleagues or my boss respect this difficult project.",
        "pron": "İİdır may KAliigz or may boos riSPEKT dis Dİfıkılt PRAcekt",
        "tag": "Yakın Özne Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either ... or / Neither ... nor' Yakın Özne Uyumu Hatası: Fiile en yakın özne 'my boss' (tekil) olduğu için Geniş Zamanda fiile '-s' eklenmelidir ('respects')."
      },
      {
        "en": "Either my colleagues and my boss respects this difficult project.",
        "pron": "İİdır may KAliigz end may boos riSPEKTS dis Dİfıkılt PRAcekt",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Either' bağlacı 'and' ile değil her zaman 'or' ile eşleşir."
      },
      {
        "en": "Both my colleagues or my boss respects this difficult project.",
        "pron": "bouθ may KAliigz or may boos riSPEKTS dis Dİfıkılt PRAcekt",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Both ... or' veya 'Either ... and' Eşleşme Hatası: 'Both' bağlacı 'or' ile kullanılamaz; 'either ... or' gerekir."
      },
      {
        "en": "Either my colleagues nor my boss respects this difficult project.",
        "pron": "İİdır may KAliigz nor may boos riSPEKTS dis Dİfıkılt PRAcekt",
        "tag": "Eşleşme Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Either' ile 'nor' birlikte kullanılmaz; olumlu seçim için 'either ... or' eşleşmesi korunmalıdır."
      },
      {
        "en": "Either my colleagues or my boss respects this difficult project.",
        "pron": "İİdır may KAliigz or may boos riSPEKTS dis Dİfıkılt PRAcekt",
        "tag": "Either ... or",
        "tagClass": "kt-pair",
        "whyNotTR": ""
      }
    ],
    "expTR": "'Either ... or' kalıbında ilk özne ('my colleagues') çoğul olsa bile fiil kendisine en yakın özneye ('my boss' = tekil) uyar ve '-s' alır ('respects').",
    "expEN": "With 'either ... or', the verb agrees with the closest subject ('my boss' = singular) and takes '-s' ('respects').",
    "expUA": "У конструкції 'either ... or' дієслово узгоджується з найближчим підметом ('my boss' — однина): 'respects'."
  },
  {
    "level": "B1",
    "sentenceType": "INDEFINITE",
    "category": "Wh- Sorusu + Nothing + Tekil Olumlu Fiil (Günlük Sorunlar ve İletişim)",
    "tr": "Bu eski dizüstü bilgisayarda neden hiçbir şey düzgün çalışmıyor?",
    "ua": "Чому́ на цьо́му старо́му ноутбу́ці нічо́го не працю́є пра́вильно?",
    "uaPron": "çoMU na TSOmu staROmu noutBUtsi niÇOho ne praTSYUye PRAvılno",
    "correctIndex": 2,
    "options": [
      {
        "en": "Why doesn't nothing work properly on this old laptop?",
        "pron": "vay DAZınt NAθing vöörk PRApırli on dis ould LEPtap",
        "tag": "Çift Olumsuzluk",
        "tagClass": "kt-trap",
        "whyNotTR": "'Neither / Nobody / Nothing' ile Çift Olumsuzluk Tuzağı: 'nothing' zaten olumsuz anlam taşıdığı için soruda 'doesn't' değil olumlu 'does' kullanılır."
      },
      {
        "en": "Why do nothing work properly on this old laptop?",
        "pron": "vay duu NAθing vöörk PRApırli on dis ould LEPtap",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'nothing' tekil özne olduğu için Geniş Zaman sorusunda 'do' değil 'does' kullanılır."
      },
      {
        "en": "Why does nothing work properly on this old laptop?",
        "pron": "vay daz NAθing vöörk PRApırli on dis ould LEPtap",
        "tag": "Wh- + Nothing (Tekil)",
        "tagClass": "kt-indef",
        "whyNotTR": ""
      },
      {
        "en": "Why does nothing works properly on this old laptop?",
        "pron": "vay daz NAθing vöörks PRApırli on dis ould LEPtap",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'does' yardımcı fiili varken ana fiil yalın kalır, '-s' almaz ('work')."
      },
      {
        "en": "Why are nothing working properly on this old laptop?",
        "pron": "vay aar NAθing VÖÖRking PRApırli on dis ould LEPtap",
        "tag": "Tekil-Çoğul Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everyone / Nobody / Someone' Çoğul Fiil Tuzağı: 'nothing' tekil olduğu için 'are' kullanılamaz."
      }
    ],
    "expTR": "'Nothing' tekil ve kendi başına olumsuz bir zamir olduğu için Wh- sorularında olumlu tekil yardımcı fiille ('Why does nothing work...?') kurulur.",
    "expEN": "Because 'nothing' is singular and already negative, form Wh- questions with positive 'does' and the base verb ('Why does nothing work...?').",
    "expUA": "Оскільки 'nothing' вживається в однині та вже містить заперечення, питання будується зі стверджувальним 'does' ('Why does nothing work...?')."
  }
];
