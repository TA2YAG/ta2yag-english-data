// 28 - Sequence of Tenses & Backshift (Zaman Kayması ve Zaman Uyumu)
// Yazar: Yaşar Barış Güçlü (TA2YAG) - İlk 50 Soru (ID 1-50)
const SOT_QUESTION_BANK = [
  {
    "id": 1,
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "en": "I thought you ___ at home yesterday evening.",
    "tr": "Dün akşam evde olduğunu sanıyordum.",
    "ua": "Я думав, що ти був удома вчора ввечері.",
    "pron": "Ay thot yu vör et hom yestırdey ivning.",
    "options": [
      "were",
      "are",
      "will be",
      "am",
      "be"
    ],
    "answer": "were",
    "whyNotTR": "Ana fiil 'thought' geçmiş zamanda olduğu için 'are' bir derece geçmişe kayarak 'were' olur."
  },
  {
    "id": 2,
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "en": "She said she ___ very tired after the long walk.",
    "tr": "Uzun yürüyüşten sonra çok yorgun olduğunu söyledi.",
    "ua": "Вона сказала, що дуже втомилася після довгої прогулянки.",
    "pron": "Şi sed şi vaz veri tayırd eftır dı long vok.",
    "options": [
      "was",
      "is",
      "will be",
      "are",
      "been"
    ],
    "answer": "was",
    "whyNotTR": "Ana fiil 'said' geçmiş zaman olduğu için 'is' yerine zaman kaymasıyla 'was' kullanılır."
  },
  {
    "id": 3,
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "en": "We didn't know the cafe ___ closed on Sundays.",
    "tr": "Kafenin pazar günleri kapalı olduğunu bilmiyorduk.",
    "ua": "Ми не знали, що кафе зачинене по неділях.",
    "pron": "Vi didn't no dı kafey vaz klozd on sandeyz.",
    "options": [
      "was",
      "is",
      "will be",
      "were",
      "has"
    ],
    "answer": "was",
    "whyNotTR": "'Didn't know' geçmiş zaman bildirdiği için yan cümlede 'is' yerine 'was' tercih edilir."
  },
  {
    "id": 4,
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "en": "He told me he ___ a new blue jacket.",
    "tr": "Bana yeni mavi bir ceket aldığını söyledi.",
    "ua": "Він сказав мені, що купив нову синю куртку.",
    "pron": "Hi told mi hi hed e nyu blu cekıt.",
    "options": [
      "had",
      "has",
      "have",
      "having",
      "will have"
    ],
    "answer": "had",
    "whyNotTR": "'Told' geçmiş zamanda olduğu için sahip olma bildiren 'has' fiili 'had' biçimine kayar."
  },
  {
    "id": 5,
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "en": "Did you know that Mark ___ speak Spanish?",
    "tr": "Mark'ın İspanyolca konuşabildiğini biliyor muydun?",
    "ua": "Ти знав, що Марк вміє говорити іспанською?",
    "pron": "Did yu no det mark kud spik speniş?",
    "options": [
      "could",
      "can",
      "will",
      "may",
      "shall"
    ],
    "answer": "could",
    "whyNotTR": "'Did you know' geçmiş zaman sorusu olduğu için 'can' yardımcı fiili 'could' olarak kayar."
  },
  {
    "id": 6,
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "en": "My friend promised he ___ help me with my bags.",
    "tr": "Arkadaşım çantalarıma yardım edeceğine söz verdi.",
    "ua": "Мій друг пообіцяв, що допоможе мені з сумками.",
    "pron": "May frend promıst hi vud help mi vit may begz.",
    "options": [
      "would",
      "will",
      "can",
      "shall",
      "is"
    ],
    "answer": "would",
    "whyNotTR": "'Promised' geçmiş zaman olduğu için gelecek bildiren 'will' fiili 'would' olur."
  },
  {
    "id": 7,
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "en": "She wasn't sure if the bus ___ on time.",
    "tr": "Otobüsün zamanında gelip gelmeyeceğinden emin değildi.",
    "ua": "Вона не була впевнена, чи приїде автобус вчасно.",
    "pron": "Şi vazınt şur if dı bas vud erayv on taym.",
    "options": [
      "would arrive",
      "will arrive",
      "arrives",
      "arrive",
      "arriving"
    ],
    "answer": "would arrive",
    "whyNotTR": "'Wasn't sure' geçmişte olduğu için 'will arrive' yerine 'would arrive' kullanılır."
  },
  {
    "id": 8,
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "en": "They realized they ___ enough water for the hike.",
    "tr": "Yürüyüş için yeterli suları olmadığını fark ettiler.",
    "ua": "Вони зрозуміли, що в них недостатньо води для походу.",
    "pron": "Dey riyılayzd dey didn't hev inaf votır for dı hayk.",
    "options": [
      "didn't have",
      "don't have",
      "won't have",
      "doesn't have",
      "not have"
    ],
    "answer": "didn't have",
    "whyNotTR": "Ana fiil 'realized' geçmiş zaman olduğu için 'don't have' yerine 'didn't have' gelir."
  },
  {
    "id": 9,
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "en": "Why did she say she ___ hungry?",
    "tr": "Neden aç olmadığını söyledi?",
    "ua": "Чому вона сказала, що не голодна?",
    "pron": "Vay did şi sey şi vazınt hangri?",
    "options": [
      "wasn't",
      "isn't",
      "aren't",
      "won't be",
      "not be"
    ],
    "answer": "wasn't",
    "whyNotTR": "'Did she say' geçmiş zamanda olduğu için 'isn't' bir derece geçmişe kayarak 'wasn't' olur."
  },
  {
    "id": 10,
    "level": "A1",
    "sentenceType": "TENSE_BACKSHIFT",
    "en": "I noticed that you ___ wearing your favorite scarf.",
    "tr": "En sevdiğin atkıyı taktığını fark ettim.",
    "ua": "Я помітив, що ти одягнув свій улюблений шарф.",
    "pron": "Ay notıst det yu vör vering yor feyvırıt skarf.",
    "options": [
      "were",
      "are",
      "will be",
      "am",
      "is"
    ],
    "answer": "were",
    "whyNotTR": "'Noticed' geçmiş zaman olduğu için şimdiki zaman 'are wearing' yerine 'were wearing' kullanılır."
  },
  {
    "id": 11,
    "level": "A1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "en": "He said he was busy ___ and couldn't meet us.",
    "tr": "O gün meşgul olduğunu ve bizimle buluşamayacağını söyledi.",
    "ua": "Він сказав, що зайнятий того дня і не зможе з нами зустрітися.",
    "pron": "Hi sed hi vaz bizi det dey end kudınt mit as.",
    "options": [
      "that day",
      "today",
      "tomorrow",
      "now",
      "next week"
    ],
    "answer": "that day",
    "whyNotTR": "Zaman kaymasında 'today' zarfı geçmişe uyarlanarak 'that day' şekline dönüşür."
  },
  {
    "id": 12,
    "level": "A1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "en": "Anna told me she would call me ___.",
    "tr": "Anna beni ertesi gün arayacağını söyledi.",
    "ua": "Анна сказала мені, що зателефонує мені наступного дня.",
    "pron": "Ena told mi şi vud kol mi dı nekst dey.",
    "options": [
      "the next day",
      "tomorrow",
      "yesterday",
      "now",
      "ago"
    ],
    "answer": "the next day",
    "whyNotTR": "Geçmiş aktarımda 'tomorrow' yerine 'the next day' veya 'the following day' kullanılır."
  },
  {
    "id": 13,
    "level": "A1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "en": "We thought the train was leaving right ___.",
    "tr": "Trenin tam o anda kalkmakta olduğunu sandık.",
    "ua": "Ми думали, що поїзд відправляється саме тоді.",
    "pron": "Vi thot dı treyn vaz living rayt den.",
    "options": [
      "then",
      "now",
      "tomorrow",
      "today",
      "soon"
    ],
    "answer": "then",
    "whyNotTR": "Geçmiş zaman bağlamında 'now' zaman zarfı 'then' (o anda) olarak değişir."
  },
  {
    "id": 14,
    "level": "A1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "en": "They said they liked living ___ because it was quiet.",
    "tr": "Orada yaşamayı sevdiklerini çünkü sessiz olduğunu söylediler.",
    "ua": "Вони сказали, що їм подобається жити там, бо там тихо.",
    "pron": "Dey sed dey laykt living der bikoz it vaz kvayıt.",
    "options": [
      "there",
      "here",
      "this place",
      "now",
      "today"
    ],
    "answer": "there",
    "whyNotTR": "Zaman ve yer kaymasında yakını gösteren 'here' kelimesi 'there' olarak değişir."
  },
  {
    "id": 15,
    "level": "A1",
    "sentenceType": "NO_BACKSHIFT",
    "en": "She says she ___ coffee every morning before work.",
    "tr": "İşe gitmeden önce her sabah kahve içtiğini söylüyor.",
    "ua": "Вона каже, що п'є каву щоранку перед роботою.",
    "pron": "Şi sez şi drinks kofi evri morning bifor vörk.",
    "options": [
      "drinks",
      "drank",
      "had drunk",
      "was drinking",
      "would drink"
    ],
    "answer": "drinks",
    "whyNotTR": "Ana fiil 'says' geniş zamanda olduğu için zaman kayması yapılmaz; 'drinks' korunur."
  },
  {
    "id": 16,
    "level": "A1",
    "sentenceType": "NO_BACKSHIFT",
    "en": "Our teacher told us that water ___ at 100 degrees.",
    "tr": "Öğretmenimiz bize suyun 100 derecede kaynadığını söyledi.",
    "ua": "Наш вчитель сказав нам, що вода кипить при 100 градусах.",
    "pron": "Aur tiçır told as det votır boylz et van handrıd digriz.",
    "options": [
      "boils",
      "boiled",
      "had boiled",
      "was boiling",
      "would boil"
    ],
    "answer": "boils",
    "whyNotTR": "Değişmeyen doğa ve bilim gerçeklerinde ana fiil geçmiş olsa bile zaman kayması yapılmaz."
  },
  {
    "id": 17,
    "level": "A1",
    "sentenceType": "NO_BACKSHIFT",
    "en": "I know that you ___ very hard for your exam.",
    "tr": "Sınavın için çok sıkı çalıştığını biliyorum.",
    "ua": "Я знаю, що ти дуже старанно готуєшся до іспиту.",
    "pron": "Ay no det yu stadi veri hard for yor igzem.",
    "options": [
      "study",
      "studied",
      "had studied",
      "would study",
      "was studying"
    ],
    "answer": "study",
    "whyNotTR": "'I know' şimdiki zaman olduğu için yan cümlede zaman kayması gerekmez."
  },
  {
    "id": 18,
    "level": "A2",
    "sentenceType": "TENSE_BACKSHIFT",
    "en": "When I arrived at the station, I realized I ___ my ticket.",
    "tr": "İstasyona vardığımda biletimi unuttuğumu fark ettim.",
    "ua": "Коли я прибув на станцію, я зрозумів, що забув свій квиток.",
    "pron": "Ven ay erayvd et dı steyşın, ay riyılayzd ay hed forgatın may tikıt.",
    "options": [
      "had forgotten",
      "have forgotten",
      "forget",
      "will forget",
      "forgetting"
    ],
    "answer": "had forgotten",
    "whyNotTR": "Bileti unutma eylemi istasyona varmadan önce gerçekleştiği için Past Perfect ('had forgotten') kullanılır."
  },
  {
    "id": 19,
    "level": "A2",
    "sentenceType": "TENSE_BACKSHIFT",
    "en": "He explained that he ___ in Ankara for five years before moving.",
    "tr": "Taşınmadan önce beş yıl boyunca Ankara'da yaşadığını açıkladı.",
    "ua": "Він пояснив, що жив в Анкарі п'ять років до переїзду.",
    "pron": "Hi ikspleynd det hi hed livd in ankara for fayv yirz bifor muving.",
    "options": [
      "had lived",
      "has lived",
      "lives",
      "will live",
      "is living"
    ],
    "answer": "had lived",
    "whyNotTR": "Ana fiil 'explained' geçmiş zaman olduğu için Present Perfect ('has lived') Past Perfect'e ('had lived') kayar."
  },
  {
    "id": 20,
    "level": "A2",
    "sentenceType": "TENSE_BACKSHIFT",
    "en": "We hoped the weather ___ better for our weekend trip.",
    "tr": "Hafta sonu gezimiz için havanın daha iyi olacağını umuyorduk.",
    "ua": "Ми сподівалися, що погода буде кращою для нашої поїздки на вихідні.",
    "pron": "Vi hopt dı vedır vud bi betır for aur vikend trip.",
    "options": [
      "would be",
      "will be",
      "is",
      "has been",
      "was being"
    ],
    "answer": "would be",
    "whyNotTR": "'Hoped' geçmişte olduğu için geleceğe dönük beklenti 'will be' yerine 'would be' ile kurulur."
  },
  {
    "id": 21,
    "level": "A2",
    "sentenceType": "TENSE_BACKSHIFT",
    "en": "She didn't tell us where she ___ her new coat.",
    "tr": "Yeni paltosunu nereden aldığını bize söylemedi.",
    "ua": "Вона не сказала нам, де купила своє нове пальто.",
    "pron": "Şi didn't tel as ver şi hed bot hör nyu kot.",
    "options": [
      "had bought",
      "has bought",
      "buys",
      "will buy",
      "buying"
    ],
    "answer": "had bought",
    "whyNotTR": "Söylememe eyleminden daha önce gerçekleşen satın alma eylemi için 'had bought' kullanılır."
  },
  {
    "id": 22,
    "level": "A2",
    "sentenceType": "TENSE_BACKSHIFT",
    "en": "They thought we ___ still waiting at the bus stop.",
    "tr": "Hâlâ otobüs durağında beklediğimizi sandılar.",
    "ua": "Вони думали, що ми все ще чекаємо на автобусній зупинці.",
    "pron": "Dey thot vi vör stil veyting et dı bas stap.",
    "options": [
      "were",
      "are",
      "have been",
      "will be",
      "am"
    ],
    "answer": "were",
    "whyNotTR": "'Thought' geçmiş zamanda olduğu için 'are waiting' yapısı 'were waiting' olarak kayar."
  },
  {
    "id": 23,
    "level": "A2",
    "sentenceType": "TENSE_BACKSHIFT",
    "en": "I wasn't aware that you ___ finish the report so quickly.",
    "tr": "Raporu bu kadar hızlı bitirebileceğinin farkında değildim.",
    "ua": "Я не знав, що ти можеш так швидко закінчити звіт.",
    "pron": "Ay vazınt ever det yu kud finiş dı riport so kvikli.",
    "options": [
      "could",
      "can",
      "will",
      "may",
      "must"
    ],
    "answer": "could",
    "whyNotTR": "'Wasn't aware' geçmiş zaman olduğu için yetenek/olasılık bildiren 'can' yerine 'could' gelir."
  },
  {
    "id": 24,
    "level": "A2",
    "sentenceType": "TENSE_BACKSHIFT",
    "en": "Why didn't you mention that you ___ seen this movie?",
    "tr": "Bu filmi daha önce izlediğinden neden bahsetmedin?",
    "ua": "Чому ти не згадав, що вже бачив цей фільм?",
    "pron": "Vay didn't yu menşın det yu hed sin dis muvi?",
    "options": [
      "had",
      "have",
      "has",
      "will have",
      "having"
    ],
    "answer": "had",
    "whyNotTR": "'Didn't mention' geçmiş zaman olduğu için 'have seen' yapısı 'had seen' olarak kayar."
  },
  {
    "id": 25,
    "level": "A2",
    "sentenceType": "TENSE_BACKSHIFT",
    "en": "He felt certain that his team ___ win the match.",
    "tr": "Takımının maçı kazanacağından emindi.",
    "ua": "Він був упевнений, що його команда виграє матч.",
    "pron": "Hi felt sörtın det hiz tim vud vin dı meç.",
    "options": [
      "would",
      "will",
      "can",
      "shall",
      "is"
    ],
    "answer": "would",
    "whyNotTR": "'Felt' geçmiş zaman fiili olduğu için 'will' yerine 'would' kullanılmalıdır."
  },
  {
    "id": 26,
    "level": "A2",
    "sentenceType": "TIME_PLACE_SHIFT",
    "en": "She mentioned that she had visited Spain ___.",
    "tr": "Bir önceki yıl İspanya'yı ziyaret ettiğinden bahsetti.",
    "ua": "Вона згадала, що відвідала Іспанію попереднього року.",
    "pron": "Şi menşınd det şi hed vizitıd speyn dı priviyıs yir.",
    "options": [
      "the previous year",
      "next year",
      "tomorrow",
      "now",
      "this year"
    ],
    "answer": "the previous year",
    "whyNotTR": "Geçmiş aktarımda 'last year' zaman ifadesi 'the previous year' (veya 'the year before') olur."
  },
  {
    "id": 27,
    "level": "A2",
    "sentenceType": "TIME_PLACE_SHIFT",
    "en": "They promised they would send the books ___.",
    "tr": "Kitapları ertesi hafta göndereceklerine söz verdiler.",
    "ua": "Вони пообіцяли, що надішлють книги наступного тижня.",
    "pron": "Dey promıst dey vud send dı buks dı foloving vik.",
    "options": [
      "the following week",
      "next week",
      "yesterday",
      "now",
      "ago"
    ],
    "answer": "the following week",
    "whyNotTR": "'Promised' geçmiş zaman olduğu için 'next week' ifadesi 'the following week' olarak değişir."
  },
  {
    "id": 28,
    "level": "A2",
    "sentenceType": "TIME_PLACE_SHIFT",
    "en": "I didn't know you had arrived in town two days ___.",
    "tr": "Şehre iki gün önce geldiğini bilmiyordum.",
    "ua": "Я не знав, що ти приїхав до міста два дні тому.",
    "pron": "Ay didn't no yu hed erayvd in taun tu deyz bifor.",
    "options": [
      "before",
      "ago",
      "later",
      "tomorrow",
      "now"
    ],
    "answer": "before",
    "whyNotTR": "Zaman kayması kurallarında 'ago' kelimesi 'before' (veya 'earlier') şekline dönüşür."
  },
  {
    "id": 29,
    "level": "A2",
    "sentenceType": "TIME_PLACE_SHIFT",
    "en": "He asked if we had seen his keys ___ morning.",
    "tr": "O sabah anahtarlarını görüp görmediğimizi sordu.",
    "ua": "Він запитав, чи бачили ми його ключі того ранку.",
    "pron": "Hi eskt if vi hed sin hiz kiz det morning.",
    "options": [
      "that",
      "this",
      "tomorrow",
      "next",
      "now"
    ],
    "answer": "that",
    "whyNotTR": "Zaman kaymasında 'this morning' ifadesi 'that morning' olarak değişir."
  },
  {
    "id": 30,
    "level": "A2",
    "sentenceType": "TIME_PLACE_SHIFT",
    "en": "We thought they were staying at ___ hotel.",
    "tr": "O otelde kaldıklarını sanıyorduk.",
    "ua": "Ми думали, що вони зупинилися в тому готелі.",
    "pron": "Vi thot dey vör steying et det hotel.",
    "options": [
      "that",
      "this",
      "these",
      "here",
      "now"
    ],
    "answer": "that",
    "whyNotTR": "İşaret sıfatı 'this' geçmiş zaman aktarımında 'that' olarak uzaklaştırılır."
  },
  {
    "id": 31,
    "level": "A2",
    "sentenceType": "NO_BACKSHIFT",
    "en": "Everyone knows that the Earth ___ around the Sun.",
    "tr": "Herkes Dünya'nın Güneş'in etrafında döndüğünü bilir.",
    "ua": "Усі знають, що Земля обертається навколо Сонця.",
    "pron": "Evrivan noz det di örth muvz eraund dı san.",
    "options": [
      "moves",
      "moved",
      "had moved",
      "was moving",
      "would move"
    ],
    "answer": "moves",
    "whyNotTR": "Hem ana fiil 'knows' geniş zamanda olduğu hem de bilimsel bir gerçek ifade edildiği için zaman kayması yapılmaz."
  },
  {
    "id": 32,
    "level": "A2",
    "sentenceType": "NO_BACKSHIFT",
    "en": "She has just told me that she ___ coming to dinner.",
    "tr": "Bana akşam yemeğine geleceğini az önce söyledi.",
    "ua": "Вона щойно сказала мені, що прийде на вечерю.",
    "pron": "Şi hez cast told mi det şi iz kaming tu dinır.",
    "options": [
      "is",
      "was",
      "had been",
      "were",
      "would be"
    ],
    "answer": "is",
    "whyNotTR": "'Has just told' (Present Perfect) yakın zaman bildirdiği ve eylem hâlâ geçerli olduğu için zaman kayması yapılmaz."
  },
  {
    "id": 33,
    "level": "A2",
    "sentenceType": "NO_BACKSHIFT",
    "en": "The guide reminded us that Paris ___ the capital of France.",
    "tr": "Rehber bize Paris'in Fransa'nın başkenti olduğunu hatırlattı.",
    "ua": "Гід нагадав нам, що Париж є столицею Франції.",
    "pron": "Dı gayd rimayndıd as det peris iz dı kepitıl of frens.",
    "options": [
      "is",
      "was",
      "had been",
      "were",
      "would be"
    ],
    "answer": "is",
    "whyNotTR": "Hâlâ geçerli olan değişmez coğrafi gerçeklerde zaman kayması yapılmaz."
  },
  {
    "id": 34,
    "level": "B1",
    "sentenceType": "TENSE_BACKSHIFT",
    "en": "By the time we got there, we found out the meeting ___ already started.",
    "tr": "Oraya vardığımızda toplantının çoktan başladığını öğrendik.",
    "ua": "Коли ми дісталися туди, ми дізналися, що зустріч уже почалася.",
    "pron": "Bay dı taym vi gat der, vi faund aut dı miting hed olredi startıd.",
    "options": [
      "had",
      "has",
      "have",
      "was",
      "is"
    ],
    "answer": "had",
    "whyNotTR": "Toplantının başlaması bizim varmamızdan daha önce gerçekleştiği için Past Perfect ('had started') zorunludur."
  },
  {
    "id": 35,
    "level": "B1",
    "sentenceType": "TENSE_BACKSHIFT",
    "en": "She admitted that she ___ been waiting for over an hour.",
    "tr": "Bir saatten fazladır beklemekte olduğunu itiraf etti.",
    "ua": "Вона зізналася, що чекала більше години.",
    "pron": "Şi edmitıd det şi hed bin veyting for ovır en aur.",
    "options": [
      "had",
      "has",
      "have",
      "was",
      "is"
    ],
    "answer": "had",
    "whyNotTR": "Present Perfect Continuous ('has been waiting') ana fiil 'admitted' geçmiş olduğu için Past Perfect Continuous'a ('had been waiting') kayar."
  },
  {
    "id": 36,
    "level": "B1",
    "sentenceType": "TENSE_BACKSHIFT",
    "en": "Nobody expected that the small team ___ win the championship.",
    "tr": "Kimse küçük takımın şampiyonluğu kazanacağını beklemiyordu.",
    "ua": "Ніхто не очікував, що маленька команда виграє чемпіонат.",
    "pron": "Nobadi ikspektıd det dı smol tim vud vin dı çempiyınşip.",
    "options": [
      "would",
      "will",
      "can",
      "shall",
      "has"
    ],
    "answer": "would",
    "whyNotTR": "Geçmişteki bir beklenti ('expected') ifade edildiği için 'will' yerine 'would' kullanılır."
  },
  {
    "id": 37,
    "level": "B1",
    "sentenceType": "TENSE_BACKSHIFT",
    "en": "He warned us that the roads ___ be icy after midnight.",
    "tr": "Gece yarısından sonra yolların buzlu olabileceği konusunda bizi uyardı.",
    "ua": "Він попередив нас, що дороги можуть бути слизькими після опівночі.",
    "pron": "Hi vornd as det dı rodz mayt bi aysi eftır midnayt.",
    "options": [
      "might",
      "may",
      "will",
      "can",
      "shall"
    ],
    "answer": "might",
    "whyNotTR": "Ana fiil 'warned' geçmiş zaman olduğu için olasılık bildiren 'may' fiili 'might' olarak kayar."
  },
  {
    "id": 38,
    "level": "B1",
    "sentenceType": "TENSE_BACKSHIFT",
    "en": "I assumed you ___ already heard the good news from Sarah.",
    "tr": "İyi haberi Sarah'dan çoktan duyduğunu varsaydım.",
    "ua": "Я припустив, що ти вже чув гарну новину від Сари.",
    "pron": "Ay esyumd yu hed olredi hörd dı gud nyuz from sera.",
    "options": [
      "had",
      "have",
      "has",
      "will have",
      "were"
    ],
    "answer": "had",
    "whyNotTR": "'Assumed' geçmiş zaman olduğu için 'have heard' yapısı 'had heard' biçimine dönüşür."
  },
  {
    "id": 39,
    "level": "B1",
    "sentenceType": "TENSE_BACKSHIFT",
    "en": "Did you realize how much time we ___ wasted?",
    "tr": "Ne kadar çok zaman boşa harcadığımızı fark ettin mi?",
    "ua": "Ти зрозумів, скільки часу ми змарнували?",
    "pron": "Did yu riyılayz hau maç taym vi hed veystıd?",
    "options": [
      "had",
      "have",
      "has",
      "are",
      "will"
    ],
    "answer": "had",
    "whyNotTR": "'Did you realize' geçmişte olduğu için daha önceki zaman kaybı 'had wasted' ile anlatılır."
  },
  {
    "id": 40,
    "level": "B1",
    "sentenceType": "TENSE_BACKSHIFT",
    "en": "They confirmed that the flight ___ been delayed due to fog.",
    "tr": "Uçuşun sis nedeniyle ertelendiğini doğruladılar.",
    "ua": "Вони підтвердили, що рейс затримали через туман.",
    "pron": "Dey könförmd det dı flayt hed bin dileyd dyu tu fog.",
    "options": [
      "had",
      "has",
      "have",
      "is",
      "was"
    ],
    "answer": "had",
    "whyNotTR": "Edilgen Present Perfect ('has been delayed') ana fiil geçmiş olduğu için 'had been delayed' olur."
  },
  {
    "id": 41,
    "level": "B1",
    "sentenceType": "TENSE_BACKSHIFT",
    "en": "She couldn't believe she ___ forgotten her passport at home.",
    "tr": "Pasaportunu evde unuttuğuna inanamadı.",
    "ua": "Вона не могла повірити, що забула паспорт удома.",
    "pron": "Şi kudınt biliv şi hed forgatın hör pesport et hom.",
    "options": [
      "had",
      "has",
      "have",
      "was",
      "did"
    ],
    "answer": "had",
    "whyNotTR": "İnanamama anından daha önce gerçekleşen unutma eylemi için 'had forgotten' gereklidir."
  },
  {
    "id": 42,
    "level": "B1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "en": "The manager announced that the new policy would start ___.",
    "tr": "Müdür yeni politikanın ertesi ay başlayacağını duyurdu.",
    "ua": "Менеджер оголосив, що нова політика почнеться наступного місяця.",
    "pron": "Dı menıcır enaunst det dı nyu polisi vud start dı foloving manth.",
    "options": [
      "the following month",
      "next month",
      "this month",
      "last month",
      "now"
    ],
    "answer": "the following month",
    "whyNotTR": "'Announced' geçmiş zaman olduğu için 'next month' zarfı 'the following month' olarak kayar."
  },
  {
    "id": 43,
    "level": "B1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "en": "He claimed he had never seen that man ___.",
    "tr": "O adamı daha önce hiç görmediğini iddia etti.",
    "ua": "Він стверджував, що ніколи раніше не бачив того чоловіка.",
    "pron": "Hi kleymd hi hed nevır sin det men bifor.",
    "options": [
      "before",
      "now",
      "tomorrow",
      "today",
      "soon"
    ],
    "answer": "before",
    "whyNotTR": "Geçmiş aktarımda 'o zamandan önce' anlamını vermek için 'before' kullanılır."
  },
  {
    "id": 44,
    "level": "B1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "en": "She remarked that she had felt much happier ___.",
    "tr": "O günlerde kendini çok daha mutlu hissettiğini belirtti.",
    "ua": "Вона зауважила, що почувалася набагато щасливішою в ті дні.",
    "pron": "Şi rimarkt det şi hed felt maç hepiyır in doz deyz.",
    "options": [
      "in those days",
      "these days",
      "nowadays",
      "today",
      "tomorrow"
    ],
    "answer": "in those days",
    "whyNotTR": "'These days' zaman ifadesi geçmiş zaman kaymasında 'in those days' biçimine dönüşür."
  },
  {
    "id": 45,
    "level": "B1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "en": "They decided they wouldn't stay ___ any longer.",
    "tr": "Orada daha fazla kalmamaya karar verdiler.",
    "ua": "Вони вирішили, що більше там не залишаться.",
    "pron": "Dey disaydıd dey vudınt stey der eni longır.",
    "options": [
      "there",
      "here",
      "this place",
      "now",
      "today"
    ],
    "answer": "there",
    "whyNotTR": "'Decided' geçmiş zaman olduğu için yer zarfı 'here' yerine 'there' kullanılır."
  },
  {
    "id": 46,
    "level": "B1",
    "sentenceType": "TIME_PLACE_SHIFT",
    "en": "We learned that the bridge had been built ten years ___.",
    "tr": "Köprünün on yıl önce inşa edildiğini öğrendik.",
    "ua": "Ми дізналися, що міст був побудований десять років тому.",
    "pron": "Vi lörnd det dı bric hed bin bilt ten yirz örliyır.",
    "options": [
      "earlier",
      "ago",
      "later",
      "tomorrow",
      "now"
    ],
    "answer": "earlier",
    "whyNotTR": "Past Perfect ile birlikte 'ago' yerine 'earlier' veya 'before' kullanılır."
  },
  {
    "id": 47,
    "level": "B1",
    "sentenceType": "NO_BACKSHIFT",
    "en": "You will soon see that patience ___ always the best choice.",
    "tr": "Sabrın her zaman en iyi seçim olduğunu yakında göreceksin.",
    "ua": "Ти скоро побачиш, що терпіння — це завжди найкращий вибір.",
    "pron": "Yu vil sun si det peyşıns iz olveyz dı best çoys.",
    "options": [
      "is",
      "was",
      "had been",
      "would be",
      "were"
    ],
    "answer": "is",
    "whyNotTR": "Ana fiil 'will see' gelecek zamanda olduğu için yan cümlede zaman kayması yapılmaz."
  },
  {
    "id": 48,
    "level": "B1",
    "sentenceType": "NO_BACKSHIFT",
    "en": "The scientist proved that light ___ faster than sound.",
    "tr": "Bilim insanı ışığın sesten daha hızlı hareket ettiğini kanıtladı.",
    "ua": "Вчений довів, що світло рухається швидше за звук.",
    "pron": "Dı sayıntıst pruvd det layt trevılz festır den saund.",
    "options": [
      "travels",
      "traveled",
      "had traveled",
      "was traveling",
      "would travel"
    ],
    "answer": "travels",
    "whyNotTR": "Evrensel fizik yasalarında ana fiil 'proved' geçmiş zaman olsa bile zaman kayması uygulanmaz."
  },
  {
    "id": 49,
    "level": "B1",
    "sentenceType": "NO_BACKSHIFT",
    "en": "I still believe that honesty ___ the foundation of trust.",
    "tr": "Dürüstlüğün güvenin temeli olduğuna hâlâ inanıyorum.",
    "ua": "Я все ще вірю, що чесність є основою довіри.",
    "pron": "Ay stil biliv det anısti iz dı faundeyşın of trast.",
    "options": [
      "is",
      "was",
      "had been",
      "were",
      "would be"
    ],
    "answer": "is",
    "whyNotTR": "'I still believe' şimdiki zaman olduğu ve genel bir ilkeyi belirttiği için zaman kayması yapılmaz."
  },
  {
    "id": 50,
    "level": "B1",
    "sentenceType": "NO_BACKSHIFT",
    "en": "She told me this morning that she ___ in London right now.",
    "tr": "Bu sabah bana şu anda Londra'da olduğunu söyledi.",
    "ua": "Вона сказала мені сьогодні вранці, що зараз перебуває в Лондоні.",
    "pron": "Şi told mi dis morning det şi iz in landın rayt nau.",
    "options": [
      "is",
      "was",
      "had been",
      "were",
      "would be"
    ],
    "answer": "is",
    "whyNotTR": "Durum konuşma anında ('right now') hâlâ geçerli ve doğru olduğu için zaman kayması yapılmayabilir."
  }
];
