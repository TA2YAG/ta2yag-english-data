const MOPA_QUESTION_BANK = [
  {
    "level": "A1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Havaalanı Kuralları (have to)",
    "tr": "Uçağa binmeden önce biniş kapısında pasaportunu göstermek zorundasın.",
    "ua": "Ти пови́нен показа́ти свій па́спорт бі́ля ви́ходу на поса́дку пе́ред тим, як сі́сти в літа́к.",
    "uaPron": "tı poVInen pokaZAtı sviy PASport Bİlya VIhodu na poSADku PEred tım, yak SİStı v liTAK",
    "correctIndex": 1,
    "options": [
      {
        "en": "You have show your passport at the boarding gate before getting on the plane.",
        "pron": "yuu hev şou yor PASport et dı BOORding geyt biFOOR GEting on dı pleyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' zorunluluk anlamında tek başına kullanılmaz; mutlaka 'have to show' şeklinde 'to' almalıdır."
      },
      {
        "en": "You have to show your passport at the boarding gate before getting on the plane.",
        "pron": "yuu hev tu şou yor PASport et dı BOORding geyt biFOOR GEting on dı pleyn",
        "tag": "Obligation (have to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "You must to show your passport at the boarding gate before getting on the plane.",
        "pron": "yuu mast tu şou yor PASport et dı BOORding geyt biFOOR GEting on dı pleyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra asla 'to' gelmez; doğrudan yalın fiil ('must show') kullanılmalıdır."
      },
      {
        "en": "You don't have to show your passport at the boarding gate before getting on the plane.",
        "pron": "yuu dount hev tu şou yor PASport et dı BOORding geyt biFOOR GEting on dı pleyn",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' zorunluluk olmadığını ('göstermek zorunda değilsin') ifade eder; oysa cümle zorunluluk bildiriyor."
      },
      {
        "en": "You should show your passport at the boarding gate before getting on the plane.",
        "pron": "yuu şud şou yor PASport et dı BOORding geyt biFOOR GEting on dı pleyn",
        "tag": "Tavsiye (Advice)",
        "tagClass": "kt-advice",
        "whyNotTR": "'should' yalnızca tavsiye ('göstermelisin') verir; kesin kural ve zorunluluk için 'have to' kullanılır."
      }
    ],
    "expTR": "Havaalanı ve uçuş kuralları gibi dış kaynaklı resmi zorunluluklarda 'have to + V1' kalıbı kullanılır.",
    "expEN": "Use 'have to + base verb' for official rules and external obligations such as airport security checks.",
    "expUA": "Для офіційних правил та зовнішніх обов'язків (наприклад, в аеропорту) вживається конструкція 'have to + дієслово'."
  },
  {
    "level": "A1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Wh- Sorusu (What time do we have to)",
    "tr": "Yarın sabah tren istasyonuna saat kaçta varmak zorundayız?",
    "ua": "О ко́трій годи́ні ми повинні́ прибу́ти на залізни́чний вокза́л за́втра вра́нці?",
    "uaPron": "o KOTriy hoDIni mı poVINni prıBUtı na zalizNIÇnıy vokZAL ZAVtra VRANtsi",
    "correctIndex": 0,
    "options": [
      {
        "en": "What time do we have to arrive at the train station tomorrow morning?",
        "pron": "vat taym duu vii hev tu ıRAYv et dı treyn STEYşın tıMOrou MOORning",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "What time have we to arrive at the train station tomorrow morning?",
        "pron": "vat taym hev vii tu ıRAYv et dı treyn STEYşın tıMOrou MOORning",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' yapısı soru yapılırken öznenin başına 'do / does' yardımcı fiili gelir ('do we have to')."
      },
      {
        "en": "What time do we must arrive at the train station tomorrow morning?",
        "pron": "vat taym duu vii mast ıRAYv et dı treyn STEYşın tıMOrou MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' yardımcı fiili 'do' ile birlikte kullanılmaz; programlı zorunluluk sorularında 'do we have to' tercih edilir."
      },
      {
        "en": "What time do we have to arrives at the train station tomorrow morning?",
        "pron": "vat taym duu vii hev tu ıRAYvz et dı treyn STEYşın tıMOrou MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' kalıbından sonra gelen ana fiil her zaman yalın ('arrive') kalır, '-s' almaz."
      },
      {
        "en": "What time should we to arrive at the train station tomorrow morning?",
        "pron": "vat taym şud vii tu ıRAYv et dı treyn STEYşın tıMOrou MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' sonrasında 'to' kullanılmaz ve cümle tavsiye değil zorunluluk sormaktadır."
      }
    ],
    "expTR": "'have to' ile Wh- sorusu sorarken 'Wh- + do/does + özne + have to + V1' dizilimi kullanılır.",
    "expEN": "To form a Wh- question with 'have to', use 'Wh- + do/does + subject + have to + base verb'.",
    "expUA": "Щоб утворити спеціальне питання з 'have to', використовуйте порядок слів: 'Wh- + do/does + підмет + have to + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Spor Salonu Kuralları (must)",
    "tr": "Tüm üyeler spor salonunda temiz spor ayakkabısı giymelidir.",
    "ua": "Усі́ уча́сники повинні́ носи́ти чи́сті кросі́вки в спортза́лі.",
    "uaPron": "uSİ uÇASnıkı poVINni noSItı ÇİSti kroSİVkı v sportZAli",
    "correctIndex": 2,
    "options": [
      {
        "en": "All members must to wear clean sneakers in the gym.",
        "pron": "ool MEMbırz mast tu veer kliin SNİİkırz in dı cim",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra asla 'to' getirilmez; doğru kullanım 'must wear' şeklindedir."
      },
      {
        "en": "All members must wearing clean sneakers in the gym.",
        "pron": "ool MEMbırz mast VEring kliin SNİİkırz in dı cim",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra fiile '-ing' eki eklenmez; fiil yalın ('wear') olmalıdır."
      },
      {
        "en": "All members must wear clean sneakers in the gym.",
        "pron": "ool MEMbırz mast veer kliin SNİİkırz in dı cim",
        "tag": "Obligation (must)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "All members don't have to wear clean sneakers in the gym.",
        "pron": "ool MEMbırz dount hev tu veer kliin SNİİkırz in dı cim",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' giyme zorunluluğu olmadığını söyler; oysa bu bir salon kuralıdır."
      },
      {
        "en": "All members must wears clean sneakers in the gym.",
        "pron": "ool MEMbırz mast veerz kliin SNİİkırz in dı cim",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Modal fiillerden ('must') sonra gelen fiile '-s' takısı eklenmez."
      }
    ],
    "expTR": "Yazılı kurallarda ve güçlü gerekliliklerde 'must + yalın fiil (V1)' kullanılır; 'to' veya ek almaz.",
    "expEN": "Use 'must + base verb' for written rules and strong obligations; never add 'to' or verb endings.",
    "expUA": "Для письмових правил та суворих вимог вживається 'must + початкова форма дієслова' без 'to' чи закінчень."
  },
  {
    "level": "A1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - 3. Tekil Şahıs Zorunluluk (has to)",
    "tr": "Arkadaşım Leo bugün öğleden sonra feribot biletini gişeden almak zorunda.",
    "ua": "Мій друг Ле́о пови́нен купи́ти квито́к на поро́м у ка́сі сього́дні вдень.",
    "uaPron": "miy druh LEo poVInen kuPItı kvıTOK na poROM u KAsi syoHODni vden",
    "correctIndex": 3,
    "options": [
      {
        "en": "My friend Leo have to buy his ferry ticket at the desk this afternoon.",
        "pron": "may frend Lİou hev tu bay hiz FEri Tİkıt et dı desk dis EFtırnuun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "3. tekil şahıs öznelerde ('My friend Leo' / He) 'have to' değil 'has to' kullanılmalıdır."
      },
      {
        "en": "My friend Leo has buy his ferry ticket at the desk this afternoon.",
        "pron": "may frend Lİou hez bay hiz FEri Tİkıt et dı desk dis EFtırnuun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'has' sonrasında zorunluluk anlamı için mutlaka 'to' ('has to buy') bulunmalıdır."
      },
      {
        "en": "My friend Leo musts buy his ferry ticket at the desk this afternoon.",
        "pron": "may frend Lİou masts bay hiz FEri Tİkıt et dı desk dis EFtırnuun",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipi hiçbir öznede '-s' takısı ('musts') almaz."
      },
      {
        "en": "My friend Leo has to buy his ferry ticket at the desk this afternoon.",
        "pron": "may frend Lİou hez tu bay hiz FEri Tİkıt et dı desk dis EFtırnuun",
        "tag": "Obligation (has to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "My friend Leo doesn't have to buy his ferry ticket at the desk this afternoon.",
        "pron": "may frend Lİou DAzınt hev tu bay hiz FEri Tİkıt et dı desk dis EFtırnuun",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't have to' almak zorunda olmadığını belirtir; olumlu zorunluluk için 'has to' gerekir."
      }
    ],
    "expTR": "'He / She / It' öznelerinde zorunluluk ifade ederken 'have to' yapısı 'has to + V1' şekline dönüşür.",
    "expEN": "With 'He / She / It' subjects, 'have to' becomes 'has to + base verb' to express obligation.",
    "expUA": "З підметами 'He / She / It' конструкція 'have to' змінюється на 'has to + V1' для вираження обов'язку."
  },
  {
    "level": "A1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Geçmiş Zaman Zorunluluğu (had to)",
    "tr": "Dün uçuşumuz geciktiği için havaalanında iki saat beklemek zorunda kaldık.",
    "ua": "Учо́ра нам довело́ся чека́ти в аеропорту́ дві годи́ни, бо наш рейс затри́мали.",
    "uaPron": "uÇOra nam doveLOsya çeKAtı v aeroPORtu dvi hoDInı, bo naş reys zaTRImalı",
    "correctIndex": 4,
    "options": [
      {
        "en": "Yesterday we musted wait at the airport for two hours because our flight was delayed.",
        "pron": "YEStırdey vii MAStıd veyt et di EERport for tuu AUırz biKOZ aur flayt vaz diLEYD",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinin geçmiş zaman hali yoktur ('musted' diye bir kelime bulunmaz); geçmiş zorunlulukta 'had to' kullanılır."
      },
      {
        "en": "Yesterday we must wait at the airport for two hours because our flight was delayed.",
        "pron": "YEStırdey vii mast veyt et di EERport for tuu AUırz biKOZ aur flayt vaz diLEYD",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Yesterday' (dün) geçmiş zaman belirttiği için 'must' yerine 'had to' kullanılmalıdır."
      },
      {
        "en": "Yesterday we had wait at the airport for two hours because our flight was delayed.",
        "pron": "YEStırdey vii hed veyt et di EERport for tuu AUırz biKOZ aur flayt vaz diLEYD",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' zorunluluk anlamında 'to' olmadan kullanılmaz; 'had to wait' olmalıdır."
      },
      {
        "en": "Yesterday we didn't have to wait at the airport for two hours because our flight was delayed.",
        "pron": "YEStırdey vii Dİdınt hev tu veyt et di EERport for tuu AUırz biKOZ aur flayt vaz diLEYD",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'didn't have to' beklemek zorunda kalmadık anlamı verir; olumlu geçmiş zorunluluk için 'had to' gerekir."
      },
      {
        "en": "Yesterday we had to wait at the airport for two hours because our flight was delayed.",
        "pron": "YEStırdey vii hed tu veyt et di EERport for tuu AUırz biKOZ aur flayt vaz diLEYD",
        "tag": "Obligation (had to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      }
    ],
    "expTR": "'must' ve 'have to' yapılarının geçmiş zaman hali her zaman 'had to + V1' olarak kurulur.",
    "expEN": "The past tense of both 'must' and 'have to' is always 'had to + base verb'.",
    "expUA": "Минулий час для 'must' та 'have to' завжди утворюється за допомогою 'had to + початкова форма дієслова'."
  },
  {
    "level": "A1",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Yasak Bildirimi (mustn't)",
    "tr": "Yolcular tren istasyonunda çantalarını sahipsiz bırakmamalıdır (yasaktır).",
    "ua": "Пасажи́рам заборо́нено залиша́ти свої́ су́мки без на́гляду на залізни́чному вокза́лі.",
    "uaPron": "pasaJIram zaboROneno zalıŞAtı svoYİ SUMkı bez NAHlyadu na zalizNIÇnomu vokZAli",
    "correctIndex": 1,
    "options": [
      {
        "en": "Passengers don't have to leave their bags unattended at the train station.",
        "pron": "PEsıncırz dount hev tu liiv deır begz anıTENdıd et dı treyn STEYşın",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' zorunluluk olmadığını ('bırakmak zorunda değiller') söyler; güvenlik yasağı için 'mustn't' şarttır."
      },
      {
        "en": "Passengers mustn't leave their bags unattended at the train station.",
        "pron": "PEsıncırz MASınt liiv deır begz anıTENdıd et dı treyn STEYşın",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "Passengers mustn't to leave their bags unattended at the train station.",
        "pron": "PEsıncırz MASınt tu liiv deır begz anıTENdıd et dı treyn STEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez; doğru kullanım 'mustn't leave' şeklindedir."
      },
      {
        "en": "Passengers mustn't leaves their bags unattended at the train station.",
        "pron": "PEsıncırz MASınt liivz deır begz anıTENdıd et dı treyn STEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında fiil yalın ('leave') kullanılır, '-s' almaz."
      },
      {
        "en": "Passengers shouldn't leave their bags unattended at the train station.",
        "pron": "PEsıncırz ŞUdınt liiv deır begz anıTENdıd et dı treyn STEYşın",
        "tag": "Tavsiye (Advice)",
        "tagClass": "kt-advice",
        "whyNotTR": "'shouldn't' yumuşak bir tavsiye ('bırakmasalar iyi olur') verir; katı güvenlik yasağı için 'mustn't' kullanılır."
      }
    ],
    "expTR": "Kesin güvenlik kuralları ve yasaklarda 'mustn't + V1' kullanılır; 'don't have to' ise isteğe bağlılık bildirir.",
    "expEN": "Use 'mustn't + base verb' for strict safety rules and prohibitions; 'don't have to' means something is optional.",
    "expUA": "Для суворих правил безпеки та заборон вживається 'mustn't + V1'; 'don't have to' означає необов'язковість."
  },
  {
    "level": "A1",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Zorunluluk Yokluğu (don't have to)",
    "tr": "Biletleri internetten almak zorunda değiliz; feribotta ödeyebiliriz.",
    "ua": "Нам не обов'язко́во купува́ти квитки́ онла́йн; ми мо́жемо оплати́ти на поро́мі.",
    "uaPron": "nam ne obovyazKOvo kupuVAtı kvıtKI onLAYN; mı MOjemo oplaTItı na poROmi",
    "correctIndex": 0,
    "options": [
      {
        "en": "We don't have to buy tickets online; we can pay on the ferry.",
        "pron": "vii dount hev tu bay Tİkıts ONlayn; vii ken pey on dı FEri",
        "tag": "No Obligation (don't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "We mustn't buy tickets online; we can pay on the ferry.",
        "pron": "vii MASınt bay Tİkıts ONlayn; vii ken pey on dı FEri",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' internetten bilet almanın yasak olduğunu söyler; oysa cümle sadece zorunluluk olmadığını belirtiyor."
      },
      {
        "en": "We haven't to buy tickets online; we can pay on the ferry.",
        "pron": "vii HEvınt tu bay Tİkıts ONlayn; vii ken pey on dı FEri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'haven't to' ile değil 'don't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "We doesn't have to buy tickets online; we can pay on the ferry.",
        "pron": "vii DAzınt hev tu bay Tİkıts ONlayn; vii ken pey on dı FEri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'We' öznesi ile 'doesn't' değil 'don't have to' kullanılır."
      },
      {
        "en": "We don't have buy tickets online; we can pay on the ferry.",
        "pron": "vii dount hev bay Tİkıts ONlayn; vii ken pey on dı FEri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have' sonrasında mutlaka 'to' ('don't have to buy') gelmelidir."
      }
    ],
    "expTR": "Bir şeyi yapma zorunluluğu yoksa (isteğe bağlıysa) 'don't / doesn't have to + V1' kullanılır.",
    "expEN": "When there is no obligation and something is optional, use 'don't / doesn't have to + base verb'.",
    "expUA": "Коли немає обов'язку і дія є необов'язковою, вживається 'don't / doesn't have to + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Uçak İçi Yasaklar (mustn't)",
    "tr": "Uçak kalkış yaparken yolcular koridorda yürümemelidir (yasaktır).",
    "ua": "Пасажи́рам заборо́нено ходи́ти в прохо́ді під час зльо́ту літака́.",
    "uaPron": "pasaJIram zaboROneno hoDItı v proHOdi pid ças ZLYOtu litaKA",
    "correctIndex": 2,
    "options": [
      {
        "en": "Passengers don't have to walk in the aisle while the plane is taking off.",
        "pron": "PEsıncırz dount hev tu vook in di ayl vayl dı pleyn iz TEYking of",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' yürümek zorunda değiller (isterlerse yürüyebilirler) anlamı verir; kalkışta yürümek yasaktır."
      },
      {
        "en": "Passengers mustn't to walk in the aisle while the plane is taking off.",
        "pron": "PEsıncırz MASınt tu vook in di ayl vayl dı pleyn iz TEYking of",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında 'to' kullanılmaz ('mustn't walk')."
      },
      {
        "en": "Passengers mustn't walk in the aisle while the plane is taking off.",
        "pron": "PEsıncırz MASınt vook in di ayl vayl dı pleyn iz TEYking of",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "Passengers mustn't walking in the aisle while the plane is taking off.",
        "pron": "PEsıncırz MASınt VOOking in di ayl vayl dı pleyn iz TEYking of",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra fiil '-ing' almaz, yalın ('walk') kalır."
      },
      {
        "en": "Passengers must walk in the aisle while the plane is taking off.",
        "pron": "PEsıncırz mast vook in di ayl vayl dı pleyn iz TEYking of",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'must walk' yürümek zorundadırlar anlamı verir; cümle yasak bildirmektedir."
      }
    ],
    "expTR": "Uçak kalkışı sırasındaki katı emniyet yasakları için 'mustn't + V1' yapısı kullanılır.",
    "expEN": "Use 'mustn't + base verb' for strict safety prohibitions while the plane is taking off.",
    "expUA": "Для суворих заборон безпеки під час зльоту літака вживається 'mustn't + початкова форма дієслова'."
  },
  {
    "level": "A1",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - 3. Tekil Şahıs (doesn't have to)",
    "tr": "Clara Pazar günleri erken uyanmak zorunda değil, çünkü okul kapalı.",
    "ua": "Кла́рі не обов'язко́во прокида́тися ра́но в неді́лю, тому́ що шко́ла зачи́нена.",
    "uaPron": "KLAri ne obovyazKOvo prokıDAtısya RAno v neDİlyu, toMU şço ŞKOla zaÇInena",
    "correctIndex": 3,
    "options": [
      {
        "en": "Clara mustn't wake up early on Sundays because the school is closed.",
        "pron": "KLAra MASınt veyk ap ÖRli on SANdeyz biKOZ dı skuul iz klouzd",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' erken uyanmasının yasak olduğunu söyler; oysa sadece uyanma zorunluluğu yok."
      },
      {
        "en": "Clara don't have to wake up early on Sundays because the school is closed.",
        "pron": "KLAra dount hev tu veyk ap ÖRli on SANdeyz biKOZ dı skuul iz klouzd",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Clara' (She) 3. tekil şahıs olduğu için 'don't' yerine 'doesn't have to' kullanılmalıdır."
      },
      {
        "en": "Clara doesn't has to wake up early on Sundays because the school is closed.",
        "pron": "KLAra DAzınt hez tu veyk ap ÖRli on SANdeyz biKOZ dı skuul iz klouzd",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't' yardımcı fiilinden sonra 'has' değil yalın hali olan 'have to' gelir."
      },
      {
        "en": "Clara doesn't have to wake up early on Sundays because the school is closed.",
        "pron": "KLAra DAzınt hev tu veyk ap ÖRli on SANdeyz biKOZ dı skuul iz klouzd",
        "tag": "No Obligation (doesn't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "Clara hasn't to wake up early on Sundays because the school is closed.",
        "pron": "KLAra HEzınt tu veyk ap ÖRli on SANdeyz biKOZ dı skuul iz klouzd",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'hasn't to' şeklinde değil 'doesn't have to' şeklinde kurulur."
      }
    ],
    "expTR": "3. tekil şahıslarda zorunluluk olmadığını anlatmak için 'doesn't have to + V1' kalıbı kullanılır.",
    "expEN": "Use 'doesn't have to + base verb' with third-person singular subjects to express lack of obligation.",
    "expUA": "З підметами 3-ї особи однини для вираження відсутності обов'язку вживається 'doesn't have to + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Wh- Sorusu ve Yasak (Why mustn't we)",
    "tr": "Müzenin içinde neden flaşlı fotoğraf çekmemeliyiz?",
    "ua": "Чому́ нам заборо́нено фотографува́ти зі спа́лахом усере́дині музе́ю?",
    "uaPron": "çoMU nam zaboROneno fotohrafuVAtı zi SPA运动om useREdıni muZEyu",
    "correctIndex": 4,
    "options": [
      {
        "en": "Why don't we have to take flash photos inside the museum?",
        "pron": "vay dount vii hev tu teyk fleş FOUtouz inSAYD dı myuZİım",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't we have to' neden zorunda değiliz diye sorar; oysa müze yasağının nedeni sorulmaktadır."
      },
      {
        "en": "Why mustn't we to take flash photos inside the museum?",
        "pron": "vay MASınt vii tu teyk fleş FOUtouz inSAYD dı myuZİım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında 'to' kullanılmaz ('Why mustn't we take')."
      },
      {
        "en": "Why we mustn't take flash photos inside the museum?",
        "pron": "vay vii MASınt teyk fleş FOUtouz inSAYD dı myuZİım",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde yardımcı fiil olan 'mustn't' özneden ('we') önce gelmelidir."
      },
      {
        "en": "Why mustn't we taking flash photos inside the museum?",
        "pron": "vay MASınt vii TEYking fleş FOUtouz inSAYD dı myuZİım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında fiil '-ing' almaz, yalın ('take') olmalıdır."
      },
      {
        "en": "Why mustn't we take flash photos inside the museum?",
        "pron": "vay MASınt vii teyk fleş FOUtouz inSAYD dı myuZİım",
        "tag": "Prohibition (Wh- Soru)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      }
    ],
    "expTR": "Yasakların sebebini sorarken 'Why + mustn't + özne + V1' soru kalıbı kullanılır.",
    "expEN": "To ask about the reason for a prohibition, use 'Why + mustn't + subject + base verb'.",
    "expUA": "Щоб запитати про причину заборони, використовується конструкція 'Why + mustn't + підмет + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "ADVICE",
    "category": "Advice - Spor ve Sağlıklı Yaşam Tavsiyesi (should)",
    "tr": "Açık havada koştuktan sonra bol su içmelisin.",
    "ua": "Тобі́ ва́рто пи́ти бага́то води́ пі́сля пробі́жки на сві́жому пові́трі.",
    "uaPron": "toBİ VARto PItı baHAto voDI PİSLya proBİJkı na SVİjomu poVİTri",
    "correctIndex": 1,
    "options": [
      {
        "en": "You should to drink plenty of water after running outdoors.",
        "pron": "yuu şud tu drink PLENti ov VOtır EFtır RAning autDOORZ",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra asla 'to' gelmez; doğru yapı 'should drink' şeklindedir."
      },
      {
        "en": "You should drink plenty of water after running outdoors.",
        "pron": "yuu şud drink PLENti ov VOtır EFtır RAning autDOORZ",
        "tag": "Advice (should)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "You should drinks plenty of water after running outdoors.",
        "pron": "yuu şud drinks PLENti ov VOtır EFtır RAning autDOORZ",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' sonrasında gelen fiile '-s' takısı eklenmez."
      },
      {
        "en": "You mustn't drink plenty of water after running outdoors.",
        "pron": "yuu MASınt drink PLENti ov VOtır EFtır RAning autDOORZ",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' su içmeyi yasaklar; cümle sağlıklı bir tavsiye vermektedir."
      },
      {
        "en": "You should drinking plenty of water after running outdoors.",
        "pron": "yuu şud DRİNking PLENti ov VOtır EFtır RAning autDOORZ",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra fiil '-ing' almaz, yalın ('drink') kalır."
      }
    ],
    "expTR": "Dostça tavsiyelerde ve yararlı önerilerde 'should + yalın fiil (V1)' kullanılır; 'to' veya fiil eki almaz.",
    "expEN": "Use 'should + base verb' for friendly advice and helpful suggestions; never add 'to' or verb endings.",
    "expUA": "Для дружніх порад та корисних рекомендацій вживається 'should + початкова форма дієслова' без 'to'."
  },
  {
    "level": "A1",
    "sentenceType": "ADVICE",
    "category": "Advice - Wh- Tavsiye Sorusu (Which cafe should we)",
    "tr": "Hızlı bir kahve içmek ve sohbet etmek için hangi kafeye gitmeliyiz?",
    "ua": "У яке́ кафе́ нам ва́рто піти́, щоб шви́дко ви́пити ка́ви та поспілкува́тися?",
    "uaPron": "u yaKE kaFE nam VARto piTI, şçob ŞVIDko VIpıtı KAvı ta pospilkuVAtısya",
    "correctIndex": 0,
    "options": [
      {
        "en": "Which cafe should we visit for a quick coffee and a chat?",
        "pron": "viç kaFEY şud vii Vİzıt for ı kvik KOFi end ı çet",
        "tag": "Advice (Wh- Soru)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "Which cafe we should visit for a quick coffee and a chat?",
        "pron": "viç kaFEY vii şud Vİzıt for ı kvik KOFi end ı çet",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'should' yardımcı fiili özneden ('we') önce gelmelidir."
      },
      {
        "en": "Which cafe should we to visit for a quick coffee and a chat?",
        "pron": "viç kaFEY şud vii tu Vİzıt for ı kvik KOFi end ı çet",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra 'to' kullanılmaz ('should we visit')."
      },
      {
        "en": "Which cafe do we should visit for a quick coffee and a chat?",
        "pron": "viç kaFEY duu vii şud Vİzıt for ı kvik KOFi end ı çet",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' bir modal fiildir; soru yaparken 'do / does' yardımcı fiiline ihtiyaç duymaz."
      },
      {
        "en": "Which cafe should we visited for a quick coffee and a chat?",
        "pron": "viç kaFEY şud vii Vİzıtıd for ı kvik KOFi end ı çet",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra fiilin 2./3. hali değil yalın hali ('visit') kullanılır."
      }
    ],
    "expTR": "Öneri veya fikir isterken 'Wh- + should + özne + V1' soru yapısı kullanılır.",
    "expEN": "When asking for suggestions or ideas, use the question pattern 'Wh- + should + subject + base verb'.",
    "expUA": "Коли запитуємо пораду чи пропозицію, вживається структура 'Wh- + should + підмет + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "ADVICE",
    "category": "Advice - Olumsuz Tavsiye (shouldn't)",
    "tr": "Yarın erken bir uçuşun var; bu gece çok geç saatlere kadar ayakta kalmamalısın.",
    "ua": "У те́бе за́втра ра́нній рейс; тобі́ не ва́рто ляга́ти спа́ти ду́же пі́зно сього́дні вве́чері.",
    "uaPron": "u TEbe ZAVtra RANniy reys; toBİ ne VARto lyaHAtı SPAtı DUje PİZno syoHODni VVEçeri",
    "correctIndex": 2,
    "options": [
      {
        "en": "You have an early flight tomorrow; you shouldn't to stay up too late tonight.",
        "pron": "yuu hev en ÖRli flayt tıMOrou; yuu ŞUdınt tu stey ap tuu leyt tıNAYT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'shouldn't' kipinden sonra 'to' gelmez ('shouldn't stay up')."
      },
      {
        "en": "You have an early flight tomorrow; you don't have to stay up too late tonight.",
        "pron": "yuu hev en ÖRli flayt tıMOrou; yuu dount hev tu stey ap tuu leyt tıNAYT",
        "tag": "Anlam Farkı",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' zorunda değilsin anlamı verir; burada arkadaşça bir uyarı/tavsiye ('shouldn't') vardır."
      },
      {
        "en": "You have an early flight tomorrow; you shouldn't stay up too late tonight.",
        "pron": "yuu hev en ÖRli flayt tıMOrou; yuu ŞUdınt stey ap tuu leyt tıNAYT",
        "tag": "Advice (shouldn't)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "You have an early flight tomorrow; you shouldn't stays up too late tonight.",
        "pron": "yuu hev en ÖRli flayt tıMOrou; yuu ŞUdınt steyz ap tuu leyt tıNAYT",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'shouldn't' sonrasında fiil yalın ('stay') kalır, '-s' almaz."
      },
      {
        "en": "You have an early flight tomorrow; you should stay up too late tonight.",
        "pron": "yuu hev en ÖRli flayt tıMOrou; yuu şud stey ap tuu leyt tıNAYT",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu 'should' geç yatmayı tavsiye eder; oysa erken uçuş için geç yatmamak önerilmektedir."
      }
    ],
    "expTR": "Yapılmaması daha iyi olan durumlar için olumsuz tavsiye kipi 'shouldn't + V1' kullanılır.",
    "expEN": "Use 'shouldn't + base verb' to advise someone against doing something.",
    "expUA": "Щоб порадити чогось не робити, використовуйте 'shouldn't + початкова форма дієслова'."
  },
  {
    "level": "A1",
    "sentenceType": "ADVICE",
    "category": "Advice - Seyahat Hazırlığı Tavsiyesi (should)",
    "tr": "Yolculuktan önce hava durumunu kontrol etmeli ve yanına hafif bir ceket almalısın.",
    "ua": "Пе́ред по́дорожжю тобі́ ва́рто переві́рити пого́ду та взя́ти з собо́ю ле́гку ку́ртку.",
    "uaPron": "PEred POdorojjyu toBİ VARto pereVİrıtı poHOdu ta VZYAtı z soBOyu LEHku KURTku",
    "correctIndex": 3,
    "options": [
      {
        "en": "You should checking the weather and pack a light jacket before your trip.",
        "pron": "yuu şud ÇEking dı VEdır end pek ı layt CEkıt biFOOR yor trip",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra fiil '-ing' almaz; yalın ('check') olmalıdır."
      },
      {
        "en": "You should to check the weather and pack a light jacket before your trip.",
        "pron": "yuu şud tu çek dı VEdır end pek ı layt CEkıt biFOOR yor trip",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' sonrasında 'to' getirilmez ('should check')."
      },
      {
        "en": "You mustn't check the weather and pack a light jacket before your trip.",
        "pron": "yuu MASınt çek dı VEdır end pek ı layt CEkıt biFOOR yor trip",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' yasak bildirir; cümle faydalı bir seyahat tavsiyesi vermektedir."
      },
      {
        "en": "You should check the weather and pack a light jacket before your trip.",
        "pron": "yuu şud çek dı VEdır end pek ı layt CEkıt biFOOR yor trip",
        "tag": "Advice (should)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "You should checked the weather and packed a light jacket before your trip.",
        "pron": "yuu şud çekt dı VEdır end pekt ı layt CEkıt biFOOR yor trip",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' sonrasında fiiller geçmiş zaman eki ('-ed') almaz, yalın kalır."
      }
    ],
    "expTR": "'should' kipinden sonra 'and' ile bağlanan her iki fiil de yalın halde ('check and pack') kullanılır.",
    "expEN": "Both verbs connected by 'and' after 'should' remain in their base form ('check and pack').",
    "expUA": "Обидва дієслова, з'єднані сполучником 'and' після 'should', вживаються в початковій формі ('check and pack')."
  },
  {
    "level": "A1",
    "sentenceType": "ADVICE",
    "category": "Advice - Wh- Tavsiye Sorusu (Where should I)",
    "tr": "Şehir merkezindeki en iyi taze meyve suyunu denemek için nereye gitmeliyim?",
    "ua": "Куди́ мені́ ва́рто піти́, щоб спро́бувати найкра́щий сві́жий сік у це́нтрі мі́ста?",
    "uaPron": "kuDI meNİ VARto piTI, şçob SPRObuvatı nayKRAŞçıy SVİjıy sik u TSENtri MİSta",
    "correctIndex": 4,
    "options": [
      {
        "en": "Where I should go to try the best fresh juice downtown?",
        "pron": "veer ay şud gou tu tray dı best freş cuus daunTAUN",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'should' yardımcı fiili özneden ('I') önce gelmelidir ('Where should I go')."
      },
      {
        "en": "Where should I to go to try the best fresh juice downtown?",
        "pron": "veer şud ay tu gou tu tray dı best freş cuus daunTAUN",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' sonrasında 'to' kullanılmaz ('Where should I go')."
      },
      {
        "en": "Where should I going to try the best fresh juice downtown?",
        "pron": "veer şud ay GOUing tu tray dı best freş cuus daunTAUN",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra fiil '-ing' almaz, yalın ('go') kullanılır."
      },
      {
        "en": "Where do I should go to try the best fresh juice downtown?",
        "pron": "veer duu ay şud gou tu tray dı best freş cuus daunTAUN",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinin olduğu sorularda ayrıca 'do' yardımcı fiili kullanılmaz."
      },
      {
        "en": "Where should I go to try the best fresh juice downtown?",
        "pron": "veer şud ay gou tu tray dı best freş cuus daunTAUN",
        "tag": "Advice (Wh- Soru)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      }
    ],
    "expTR": "Yer tavsiyesi isterken 'Where + should + özne + V1' soru kalıbı kullanılır.",
    "expEN": "Use 'Where + should + subject + base verb' when asking for place recommendations.",
    "expUA": "Щоб попросити рекомендацію щодо місця, використовуйте структуру 'Where + should + підмет + V1'."
  },
  /* ==========================================================================
     PAKET 1 (SORULAR: 1 - 15 | A1: 5, A2: 5, B1: 5)
     Katı Kelime Havuzu Uyumlu • modals-obligation-prohibition-advice-questions.js
     ========================================================================== */
  // --- A1 SORULARI (1 - 5 | Maksimum 7 Kelime, Sadece A1 Havuzu) ---
  {
    "level": "A1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Wh- Zorunluluk Sorusu (Where do we have to)",
    "tr": "Bugün nerede beklemek zorundayız?",
    "ua": "Де ми повинні́ чека́ти сього́дні?",
    "uaPron": "de mı poVINni çeKAtı syoHODni",
    "correctIndex": 2,
    "options": [
      {
        "en": "Where have we to wait today?",
        "pron": "veer hev vii tu veyt tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' yapısı soru yapılırken özneden önce 'do / does' yardımcı fiili gelmelidir ('Where do we have to')."
      },
      {
        "en": "Where do we must wait today?",
        "pron": "veer duu vii mast veyt tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipi 'do' yardımcı fiiliyle birlikte kullanılmaz; zorunluluk sorularında 'do we have to' tercih edilir."
      },
      {
        "en": "Where do we have to wait today?",
        "pron": "veer duu vii hev tu veyt tıDEY",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "Where do we have wait today?",
        "pron": "veer duu vii hev veyt tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' zorunluluk anlamında 'to' olmadan kullanılmaz; 'have to wait' olmalıdır."
      },
      {
        "en": "Where should we to wait today?",
        "pron": "veer şud vii tu veyt tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra asla 'to' getirilmez ve cümle tavsiye değil zorunluluk sormaktadır."
      }
    ],
    "expTR": "'have to' ile yer sorusu sorarken 'Where + do/does + özne + have to + yalın fiil (V1)?' dizilimi kullanılır.",
    "expEN": "To ask a 'Where' question with 'have to', use 'Where + do/does + subject + have to + base verb?'.",
    "expUA": "Щоб поставити питання зі словом 'Where' та 'have to', вживайте схему 'Where + do/does + підмет + have to + V1?'."
  },
  {
    "level": "A1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - 3. Tekil Şahıs Zorunluluğu (has to)",
    "tr": "Erkek kardeşim her gün ders çalışmak zorunda.",
    "ua": "Мій брат пови́нен вчи́тися щодня́.",
    "uaPron": "miy brat poVInen VÇItısya şçoDNYA",
    "correctIndex": 0,
    "options": [
      {
        "en": "My brother has to study every day.",
        "pron": "may BRAdır hez tu STAdi EVri dey",
        "tag": "Obligation (has to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "My brother have to study every day.",
        "pron": "may BRAdır hev tu STAdi EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "3. tekil şahıs öznelerde ('My brother' / He) 'have to' değil 'has to' kullanılmalıdır."
      },
      {
        "en": "My brother musts study every day.",
        "pron": "may BRAdır masts STAdi EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipi hiçbir öznede '-s' takısı ('musts') almaz."
      },
      {
        "en": "My brother doesn't have to study every day.",
        "pron": "may BRAdır DAzınt hev tu STAdi EVri dey",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't have to' zorunluluk olmadığını ('çalışmak zorunda değil') ifade eder; cümle olumlu zorunluluk bildiriyor."
      },
      {
        "en": "My brother has to studies every day.",
        "pron": "may BRAdır hez tu STAdiz EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'has to' kalıbından sonra gelen ana fiil her zaman yalın ('study') kalır, '-ies' almaz."
      }
    ],
    "expTR": "'He / She / It' öznelerinde zorunluluk ifade ederken 'has to + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "With 'He / She / It' subjects, use 'has to + base verb' to express obligation.",
    "expUA": "З підметами 'He / She / It' для вираження обов'язку вживається 'has to + початкова форма дієслова'."
  },
  {
    "level": "A1",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Yasak Bildirimi (mustn't)",
    "tr": "Çocuk sokak kapısını açmamalıdır (yasaktır).",
    "ua": "Дити́ні заборо́нено відчиня́ти ву́личні две́рі.",
    "uaPron": "dıTIni zaboROneno vidçıNYAtı VUlıçni DVEri",
    "correctIndex": 4,
    "options": [
      {
        "en": "The child don't have to open the street door.",
        "pron": "dı çayld dount hev tu OUpın dı striit door",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' zorunluluk olmadığını söyler ve tekil öznede 'don't' kullanılmaz; yasak için 'mustn't' gerekir."
      },
      {
        "en": "The child mustn't to open the street door.",
        "pron": "dı çayld MASınt tu OUpın dı striit door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez; doğru kullanım 'mustn't open' şeklindedir."
      },
      {
        "en": "The child mustn't opens the street door.",
        "pron": "dı çayld MASınt OUpınz dı striit door",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında ana fiil yalın ('open') kullanılır, '-s' takısı almaz."
      },
      {
        "en": "The child doesn't have to open the street door.",
        "pron": "dı çayld DAzınt hev tu OUpın dı striit door",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't have to' açmak zorunda değil anlamı verir; oysa cümle kesin bir yasak bildirmektedir."
      },
      {
        "en": "The child mustn't open the street door.",
        "pron": "dı çayld MASınt OUpın dı striit door",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      }
    ],
    "expTR": "Kesin yasaklarda tüm öznelerle 'mustn't + yalın fiil (V1)' kullanılır; 'to' veya '-s' eki almaz.",
    "expEN": "For strict prohibitions, use 'mustn't + base verb' for all subjects without 'to' or verb endings.",
    "expUA": "Для суворих заборон з усіма підметами вживається 'mustn't + початкова форма дієслова' без 'to'."
  },
  {
    "level": "A1",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Zorunluluk Yokluğu (don't have to)",
    "tr": "Bugün akşam yemeği pişirmek zorunda değiliz.",
    "ua": "Нам не обов'язко́во готува́ти вече́рю сього́дні.",
    "uaPron": "nam ne obovyazKOvo hotuVAtı veÇEryu syoHODni",
    "correctIndex": 1,
    "options": [
      {
        "en": "We mustn't cook dinner today.",
        "pron": "vii MASınt kuk Dİnır tıDEY",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' akşam yemeği pişirmenin yasak olduğunu söyler; oysa cümle sadece zorunluluk olmadığını belirtiyor."
      },
      {
        "en": "We don't have to cook dinner today.",
        "pron": "vii dount hev tu kuk Dİnır tıDEY",
        "tag": "No Obligation (don't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "We haven't to cook dinner today.",
        "pron": "vii HEvınt tu kuk Dİnır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'haven't to' ile değil 'don't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "We doesn't have to cook dinner today.",
        "pron": "vii DAzınt hev tu kuk Dİnır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'We' çoğul öznesi ile 'doesn't' değil 'don't have to' kullanılır."
      },
      {
        "en": "We don't have cook dinner today.",
        "pron": "vii dount hev kuk Dİnır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have' sonrasında mutlaka 'to' ('don't have to cook') bulunmalıdır."
      }
    ],
    "expTR": "Bir işi yapma zorunluluğu yoksa 'don't have to + yalın fiil (V1)' kalıbı kullanılır.",
    "expEN": "When there is no obligation to do something, use 'don't have to + base verb'.",
    "expUA": "Коли немає обов'язку щось робити, вживається конструкція 'don't have to + початкова форма дієслова'."
  },
  {
    "level": "A1",
    "sentenceType": "ADVICE",
    "category": "Advice - Günlük Sağlık Tavsiyesi (should)",
    "tr": "Koştuktan sonra su içmelisin.",
    "ua": "Тобі́ ва́рто пи́ти во́ду пі́сля пробі́жки.",
    "uaPron": "toBİ VARto PItı VOdu PİSlya proBİJkı",
    "correctIndex": 3,
    "options": [
      {
        "en": "You should to drink water after you run.",
        "pron": "yuu şud tu drink VOtır EFtır yuu ran",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra asla 'to' gelmez; doğru kullanım 'should drink' şeklindedir."
      },
      {
        "en": "You should drinks water after you run.",
        "pron": "yuu şud drinks VOtır EFtır yuu ran",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' sonrasında gelen fiile '-s' takısı eklenmez."
      },
      {
        "en": "You mustn't drink water after you run.",
        "pron": "yuu MASınt drink VOtır EFtır yuu ran",
        "tag": "Zıt Kip Çeldiricisi",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' su içmeyi yasaklar; oysa cümle yararlı bir tavsiye vermektedir."
      },
      {
        "en": "You should drink water after you run.",
        "pron": "yuu şud drink VOtır EFtır yuu ran",
        "tag": "Advice (should)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "You should drinking water after you run.",
        "pron": "yuu şud DRİNking VOtır EFtır yuu ran",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra fiil '-ing' almaz, yalın ('drink') kalır."
      }
    ],
    "expTR": "Samimi tavsiyelerde 'should + yalın fiil (V1)' kullanılır; 'to' veya fiil eki almaz.",
    "expEN": "Use 'should + base verb' for friendly advice without 'to' or verb endings.",
    "expUA": "Для дружніх порад вживається 'should + початкова форма дієслова' без частки 'to'."
  },
  // --- A2 SORULARI (6 - 10 | A1 + A2 Havuzu) ---
  {
    "level": "A2",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Seyahat ve Wh- Zorunluluk Sorusu (What time do ... have to)",
    "tr": "Turistler havaalanına saat kaçta varmak zorunda?",
    "ua": "О ко́трій годи́ні тури́сти повинні́ прибу́ти в аеропо́рт?",
    "uaPron": "o KOTriy hoDIni tuRİStı poVINni prıBUtı v aeroPORT",
    "correctIndex": 1,
    "options": [
      {
        "en": "What time have the tourists to arrive at the airport?",
        "pron": "vat taym hev dı TUUrists tu ıRAYV et di EERport",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' soru yapılırken öznenin başına 'do / does' yardımcı fiili getirilmelidir ('do the tourists have to')."
      },
      {
        "en": "What time do the tourists have to arrive at the airport?",
        "pron": "vat taym duu dı TUUrists hev tu ıRAYV et di EERport",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "What time does the tourists have to arrive at the airport?",
        "pron": "vat taym daz dı TUUrists hev tu ıRAYV et di EERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'the tourists' çoğul özne ('they') olduğu için 'does' yerine 'do' yardımcı fiili kullanılır."
      },
      {
        "en": "What time do the tourists must arrive at the airport?",
        "pron": "vat taym duu dı TUUrists mast ıRAYV et di EERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipi 'do' yardımcı fiiliyle birlikte kullanılmaz."
      },
      {
        "en": "What time do the tourists have to arrives at the airport?",
        "pron": "vat taym duu dı TUUrists hev tu ıRAYVZ et di EERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' sonrasında fiil her zaman yalın ('arrive') kalır, '-s' almaz."
      }
    ],
    "expTR": "Çoğul öznelerle programlı saat zorunluluğu sorulurken 'What time + do + çoğul özne + have to + V1?' kalıbı kullanılır.",
    "expEN": "When asking about a scheduled obligation for plural subjects, use 'What time + do + plural subject + have to + base verb?'.",
    "expUA": "Для запитання про обов'язковий час прибуття для множини вживається схема 'What time + do + підмет + have to + V1?'."
  },
  {
    "level": "A2",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Geçmiş Zaman Zorunluluğu (had to)",
    "tr": "Kuzenim dün yağmurda arabasını tamir etmek zorunda kaldı.",
    "ua": "Мій кузе́н учо́ра му́сив ремонтуа́ти свою́ маши́ну під доще́м.",
    "uaPron": "miy kuZEN uÇOra MUsıv remontuVAtı svoYU maŞInu pid doŞÇEM",
    "correctIndex": 3,
    "options": [
      {
        "en": "My cousin must fix his car in the rain yesterday.",
        "pron": "may KAzın mast fiks hiz kaar in dı reyn YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'yesterday' (dün) geçmiş zaman belirttiği için 'must' yerine geçmiş zorunluluk bildiren 'had to' kullanılmalıdır."
      },
      {
        "en": "My cousin musted fix his car in the rain yesterday.",
        "pron": "may KAzın MAStıd fiks hiz kaar in dı reyn YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinin '-ed' almış geçmiş hali yoktur ('musted' hatalıdır); geçmişte 'had to' kullanılır."
      },
      {
        "en": "My cousin has to fix his car in the rain yesterday.",
        "pron": "may KAzın hez tu fiks hiz kaar in dı reyn YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'has to' şimdiki/geniş zaman zorunluluğudur; 'yesterday' ile 'had to' gerekir."
      },
      {
        "en": "My cousin had to fix his car in the rain yesterday.",
        "pron": "may KAzın hed tu fiks hiz kaar in dı reyn YEStırdey",
        "tag": "Obligation (had to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "My cousin didn't have to fix his car in the rain yesterday.",
        "pron": "may KAzın Dİdınt hev tu fiks hiz kaar in dı reyn YEStırdey",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'didn't have to' tamir etmek zorunda kalmadı anlamı verir; olumlu geçmiş zorunluluk için 'had to' şarttır."
      }
    ],
    "expTR": "Geçmişte yaşanan bir mecburiyeti anlatırken tüm öznelerle 'had to + yalın fiil (V1)' kullanılır.",
    "expEN": "To express a past obligation, use 'had to + base verb' for all subjects.",
    "expUA": "Для вираження обов'язку в минулому для всіх підметів вживається 'had to + початкова форма дієслова'."
  },
  {
    "level": "A2",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Seyahat Güvenliği ve Yasak (mustn't)",
    "tr": "Turist otelde pasaportunu ve biletini unutmamalıdır (kesinlikle unutmamalı).",
    "ua": "Тури́ст не пови́нен забу́ти свій па́спорт і квито́к у готе́лі.",
    "uaPron": "tuRİST ne poVInen zaBUtı sviy PASport i kvıTOK u hoTEli",
    "correctIndex": 0,
    "options": [
      {
        "en": "The tourist mustn't forget his passport and ticket at the hotel.",
        "pron": "dı TUUrıst MASınt forGET hiz PASport end Tİkıt et dı houTEL",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "The tourist doesn't have to forget his passport and ticket at the hotel.",
        "pron": "dı TUUrıst DAzınt hev tu forGET hiz PASport end Tİkıt et dı houTEL",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't have to' unutmak zorunda değil anlamı verir; kritik bir uyarı ve yasak için 'mustn't' kullanılmalıdır."
      },
      {
        "en": "The tourist mustn't to forget his passport and ticket at the hotel.",
        "pron": "dı TUUrıst MASınt tu forGET hiz PASport end Tİkıt et dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' kullanılmaz ('mustn't forget')."
      },
      {
        "en": "The tourist mustn't forgets his passport and ticket at the hotel.",
        "pron": "dı TUUrıst MASınt forGETS hiz PASport end Tİkıt et dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında fiil yalın ('forget') kalır, '-s' almaz."
      },
      {
        "en": "The tourist mustn't forgot his passport and ticket at the hotel.",
        "pron": "dı TUUrıst MASınt forGAT hiz PASport end Tİkıt et dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra fiilin 2. hali ('forgot') değil yalın hali ('forget') kullanılır."
      }
    ],
    "expTR": "Olumsuz sonuç doğuracak kesin uyarılarda 'mustn't + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'mustn't + base verb' for critical warnings where an action must not happen.",
    "expUA": "Для критичних застережень вживається конструкція 'mustn't + початкова форма дієслова'."
  },
  {
    "level": "A2",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Gereksizlik Durumu (doesn't have to)",
    "tr": "Ev arkadaşım hafta sonu için bavul hazırlamak zorunda değil.",
    "ua": "Моє́му сусі́дові по кімна́ті не обов'язко́во пакува́ти валі́зу на вихідні́.",
    "uaPron": "moYEmu suSİdovi po kimNAti ne obovyazKOvo pakuVAtı vaLİzu na vıhidNİ",
    "correctIndex": 4,
    "options": [
      {
        "en": "My roommate mustn't pack a suitcase for the weekend.",
        "pron": "may RUUMmeyt MASınt pek ı SUUTkeys for dı VİİKend",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' bavul hazırlamasının yasak olduğunu söyler; oysa cümle sadece buna gerek olmadığını ifade ediyor."
      },
      {
        "en": "My roommate don't have to pack a suitcase for the weekend.",
        "pron": "may RUUMmeyt dount hev tu pek ı SUUTkeys for dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'My roommate' 3. tekil şahıs olduğu için 'don't' yerine 'doesn't have to' kullanılmalıdır."
      },
      {
        "en": "My roommate hasn't to pack a suitcase for the weekend.",
        "pron": "may RUUMmeyt HEzınt tu pek ı SUUTkeys for dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'hasn't to' ile değil 'doesn't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "My roommate doesn't has to pack a suitcase for the weekend.",
        "pron": "may RUUMmeyt DAzınt hez tu pek ı SUUTkeys for dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't' yardımcı fiilinden sonra 'has' değil yalın hali olan 'have to' gelir."
      },
      {
        "en": "My roommate doesn't have to pack a suitcase for the weekend.",
        "pron": "may RUUMmeyt DAzınt hev tu pek ı SUUTkeys for dı VİİKend",
        "tag": "No Obligation (doesn't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      }
    ],
    "expTR": "3. tekil şahıslarda bir işin gerekli olmadığını anlatırken 'doesn't have to + V1' kullanılır.",
    "expEN": "With third-person singular subjects, use 'doesn't have to + base verb' to express lack of necessity.",
    "expUA": "З підметами 3-ї особи однини для вираження відсутності потреби вживається 'doesn't have to + V1'."
  },
  {
    "level": "A2",
    "sentenceType": "ADVICE",
    "category": "Advice - Olumsuz Sağlık Tavsiyesi (shouldn't)",
    "tr": "Bir sağlık sorunun olduğunda yüzmemelisin.",
    "ua": "Тобі́ не ва́рто пла́вати, коли́ в те́бе є пробле́ма зі здоро́в'ям.",
    "uaPron": "toBİ ne VARto PLAvatı, koLI v TEbe ye probLEma zi zdoROvyam",
    "correctIndex": 2,
    "options": [
      {
        "en": "You shouldn't to swim when you have a health problem.",
        "pron": "yuu ŞUdınt tu svim ven yuu hev ı helθ PRAblım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'shouldn't' kipinden sonra asla 'to' gelmez ('shouldn't swim')."
      },
      {
        "en": "You don't have to swim when you have a health problem.",
        "pron": "yuu dount hev tu svim ven yuu hev ı helθ PRAblım",
        "tag": "Anlam Farkı",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' yüzmek zorunda değilsin anlamı verir; burada sağlık için koruyucu bir tavsiye ('shouldn't') vardır."
      },
      {
        "en": "You shouldn't swim when you have a health problem.",
        "pron": "yuu ŞUdınt svim ven yuu hev ı helθ PRAblım",
        "tag": "Advice (shouldn't)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "You shouldn't swims when you have a health problem.",
        "pron": "yuu ŞUdınt svimz ven yuu hev ı helθ PRAblım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'shouldn't' sonrasında fiil yalın ('swim') kalır, '-s' almaz."
      },
      {
        "en": "You should swim when you have a health problem.",
        "pron": "yuu şud svim ven yuu hev ı helθ PRAblım",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu 'should' yüzmeyi tavsiye eder; oysa sağlık sorunu varken yüzmemek önerilmektedir."
      }
    ],
    "expTR": "Yapılmaması tavsiye edilen durumlarda 'shouldn't + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'shouldn't + base verb' to advise against doing something.",
    "expUA": "Щоб порадити чогось не робити, вживається 'shouldn't + початкова форма дієслова'."
  },
  // --- B1 SORULARI (11 - 15 | A1 + A2 + B1 Havuzu) ---
  {
    "level": "B1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Geçmiş Zaman Wh- Zorunluluk Sorusu (Why did ... have to)",
    "tr": "Yolcular dün şehir merkezindeki toplantılarını neden iptal etmek zorunda kaldı?",
    "ua": "Чому́ пасажи́рам довело́ся скасува́ти свою́ зу́стріч у це́нтрі мі́ста вчо́ра?",
    "uaPron": "çoMU pasaJIram doveLOsya skasuVAtı svoYU ZUStriç u TSENtri MİSta VÇOra",
    "correctIndex": 3,
    "options": [
      {
        "en": "Why must the passengers cancel their meeting downtown yesterday?",
        "pron": "vay mast dı PEsıncırz KENsıl deır Mİİting daunTAUN YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'yesterday' geçmiş zaman belirttiği için 'must' yerine geçmiş soru kalıbı 'Why did ... have to' kullanılmalıdır."
      },
      {
        "en": "Why had the passengers to cancel their meeting downtown yesterday?",
        "pron": "vay hed dı PEsıncırz tu KENsıl deır Mİİting daunTAUN YEStırdey",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Geçmiş zaman 'have to' soruları 'had' başa alınarak değil 'did + özne + have to' ile kurulur."
      },
      {
        "en": "Why did the passengers had to cancel their meeting downtown yesterday?",
        "pron": "vay did dı PEsıncırz hed tu KENsıl deır Mİİting daunTAUN YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'did' yardımcı fiili geçmiş zamanı taşıdığı için devamında 'had to' değil yalın hali olan 'have to' gelir."
      },
      {
        "en": "Why did the passengers have to cancel their meeting downtown yesterday?",
        "pron": "vay did dı PEsıncırz hev tu KENsıl deır Mİİting daunTAUN YEStırdey",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "Why do the passengers have to cancel their meeting downtown yesterday?",
        "pron": "vay duu dı PEsıncırz hev tu KENsıl deır Mİİting daunTAUN YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle sonundaki 'yesterday' nedeniyle geniş zaman 'do' değil geçmiş zaman 'did' kullanılmalıdır."
      }
    ],
    "expTR": "Geçmişteki bir zorunluluğun sebebini sorarken 'Why + did + özne + have to + yalın fiil (V1)?' dizilimi kullanılır.",
    "expEN": "To ask why a past obligation happened, use 'Why + did + subject + have to + base verb?'.",
    "expUA": "Щоб запитати про причину обов'язку в минулому, вживається конструкція 'Why + did + підмет + have to + V1?'."
  },
  {
    "level": "B1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Ödeme ve Fatura Kuralı (must)",
    "tr": "Müşteri kredi kartıyla ödeme yapmadan önce hesabı ve fişi kontrol etmelidir.",
    "ua": "Кліє́нт пови́нен переві́рити раху́нок і чек пе́ред опла́тою креди́тною ка́рткою.",
    "uaPron": "kliYENT poVInen pereVİrıtı raHUnok i çek PEred opLAtoyu kreDITnoyu KARTkoyu",
    "correctIndex": 1,
    "options": [
      {
        "en": "The customer must to check the bill and receipt before paying by credit card.",
        "pron": "dı KAStımır mast tu çek dı bil end riSİİT biFOOR PEYing bay KREdıt kaard",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra asla 'to' getirilmez; doğru kullanım 'must check' şeklindedir."
      },
      {
        "en": "The customer must check the bill and receipt before paying by credit card.",
        "pron": "dı KAStımır mast çek dı bil end riSİİT biFOOR PEYing bay KREdıt kaard",
        "tag": "Obligation (must)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "The customer must checks the bill and receipt before paying by credit card.",
        "pron": "dı KAStımır mast çeks dı bil end riSİİT biFOOR PEYing bay KREdıt kaard",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' sonrasında gelen fiile '-s' takısı eklenmez."
      },
      {
        "en": "The customer doesn't have to check the bill and receipt before paying by credit card.",
        "pron": "dı KAStımır DAzınt hev tu çek dı bil end riSİİT biFOOR PEYing bay KREdıt kaard",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't have to' kontrol etmek zorunda değil anlamı verir; cümle gereklilik ve kural bildirmektedir."
      },
      {
        "en": "The customer must checking the bill and receipt before paying by credit card.",
        "pron": "dı KAStımır mast ÇEking dı bil end riSİİT biFOOR PEYing bay KREdıt kaard",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra fiil '-ing' almaz, yalın ('check') kalır."
      }
    ],
    "expTR": "Önemli prosedür ve gerekliliklerde 'must + yalın fiil (V1)' kullanılır; 'to' veya şahıs eki almaz.",
    "expEN": "Use 'must + base verb' for important procedures and obligations without 'to' or person endings.",
    "expUA": "Для важливих правил та обов'язків вживається 'must + початкова форма дієслова' без 'to'."
  },
  {
    "level": "B1",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Takım Disiplini ve Yasak (mustn't)",
    "tr": "Takım arkadaşları enerji harcamamalı (boşa harcamamalı) veya antrenörün programı hakkında şikayet etmemelidir.",
    "ua": "Товари́ші по кома́нді не повинні́ ви́трачати ене́ргію даре́мно або́ ска́ржитися на розклад тре́нера.",
    "uaPron": "tovaRİşi po koMANdi ne poVINni Vİtraçatı eNERhiyu daREMno aBO SKARjıtısya na ROZklad TREnera",
    "correctIndex": 4,
    "options": [
      {
        "en": "Teammates don't have to waste energy or complain about the coach's schedule.",
        "pron": "TİİMmeyts dount hev tu veyst ENırci oor kımPLEYN ıBAUT dı KOUçız SKEcuul",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' şikayet etmek zorunda değiller (isterlerse edebilirler) anlamı verir; kesin yasak için 'mustn't' gerekir."
      },
      {
        "en": "Teammates mustn't to waste energy or complain about the coach's schedule.",
        "pron": "TİİMmeyts MASınt tu veyst ENırci oor kımPLEYN ıBAUT dı KOUçız SKEcuul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra 'to' kullanılmaz ('mustn't waste')."
      },
      {
        "en": "Teammates mustn't wasting energy or complaining about the coach's schedule.",
        "pron": "TİİMmeyts MASınt VEYSting ENırci oor kımPLEYning ıBAUT dı KOUçız SKEcuul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında fiiller '-ing' almaz, yalın ('waste ... complain') kalır."
      },
      {
        "en": "Teammates must waste energy or complain about the coach's schedule.",
        "pron": "TİİMmeyts mast veyst ENırci oor kımPLEYN ıBAUT dı KOUçız SKEcuul",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu 'must' enerjiyi boşa harcamayı emreder; cümle olumsuz yasak bildirmektedir."
      },
      {
        "en": "Teammates mustn't waste energy or complain about the coach's schedule.",
        "pron": "TİİMmeyts MASınt veyst ENırci oor kımPLEYN ıBAUT dı KOUçız SKEcuul",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      }
    ],
    "expTR": "'mustn't' kipinden sonra 'or' ile bağlanan her iki fiil de yalın halde ('waste or complain') kullanılır.",
    "expEN": "Both verbs joined by 'or' after 'mustn't' stay in their base form ('waste or complain').",
    "expUA": "Обидва дієслова, поєднані сполучником 'or' після 'mustn't', вживаються в початковій формі ('waste or complain')."
  },
  {
    "level": "B1",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Ücretsiz Hizmet ve Gereksizlik (don't have to)",
    "tr": "Yerel sakinler kütüphaneden kitap ödünç almak için para ödemek zorunda değil.",
    "ua": "Місце́вим жи́телям не обов'язко́во плати́ти гро́ші, щоб пози́чити кни́ги в бібліоте́ці.",
    "uaPron": "misTSEvım JItelyam ne obovyazKOvo plaTItı HROşi, şçob poZIçıtı KNIhı v biblioTEtsi",
    "correctIndex": 0,
    "options": [
      {
        "en": "Local residents don't have to pay money to borrow books from the library.",
        "pron": "LOUkıl REzıdınts dount hev tu pey MAni tu BArou buks fram dı LAYbreri",
        "tag": "No Obligation (don't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "Local residents mustn't pay money to borrow books from the library.",
        "pron": "LOUkıl REzıdınts MASınt pey MAni tu BArou buks fram dı LAYbreri",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' para ödemenin yasak olduğunu söyler; ücretsiz hizmette zorunluluk yokluğu 'don't have to' ile verilir."
      },
      {
        "en": "Local residents haven't to pay money to borrow books from the library.",
        "pron": "LOUkıl REzıdınts HEvınt tu pey MAni tu BArou buks fram dı LAYbreri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'haven't to' ile değil 'don't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "Local residents don't have pay money to borrow books from the library.",
        "pron": "LOUkıl REzıdınts dount hev pey MAni tu BArou buks fram dı LAYbreri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have' sonrasında mutlaka 'to' ('don't have to pay') bulunmalıdır."
      },
      {
        "en": "Local residents doesn't have to pay money to borrow books from the library.",
        "pron": "LOUkıl REzıdınts DAzınt hev tu pey MAni tu BArou buks fram dı LAYbreri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Local residents' çoğul özne olduğu için 'doesn't' yerine 'don't have to' kullanılır."
      }
    ],
    "expTR": "Ücretsiz bir hizmetten yararlanırken ödeme zorunluluğu olmadığını anlatmak için 'don't have to + V1' kullanılır.",
    "expEN": "Use 'don't have to + base verb' to state that payment is not required for a free service.",
    "expUA": "Щоб сказати, що оплата не потрібна, вживається конструкція 'don't have to + початкова форма дієслова'."
  },
  {
    "level": "B1",
    "sentenceType": "ADVICE",
    "category": "Advice - Spor ve Alışkanlık Wh- Sorusu (Which ... should)",
    "tr": "Gençler enerjilerini ve alışkanlıklarını geliştirmek için hangi koşu pistini seçmelidir?",
    "ua": "Яку́ бігову́ дорі́жку ва́рто обра́ти мо́лоді, щоб покра́щити свою́ ене́ргію та зви́чки?",
    "uaPron": "yaKU bihoVU doRİJku VARto obRAtı MOlodi, şçob pokRAşçıtı svoYU eNERhiyu ta ZVIçkı",
    "correctIndex": 2,
    "options": [
      {
        "en": "Which running track young people should choose to improve their energy and habits?",
        "pron": "viç RAning trek yang Pİİpıl şud çuuz tu imPRUUV deır ENırci end HEbıts",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'should' yardımcı fiili özneden ('young people') önce gelmelidir."
      },
      {
        "en": "Which running track should young people to choose to improve their energy and habits?",
        "pron": "viç RAning trek şud yang Pİİpıl tu çuuz tu imPRUUV deır ENırci end HEbıts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra asla 'to' getirilmez ('should young people choose')."
      },
      {
        "en": "Which running track should young people choose to improve their energy and habits?",
        "pron": "viç RAning trek şud yang Pİİpıl çuuz tu imPRUUV deır ENırci end HEbıts",
        "tag": "Advice (Wh- Soru)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "Which running track do young people should choose to improve their energy and habits?",
        "pron": "viç RAning trek duu yang Pİİpıl şud çuuz tu imPRUUV deır ENırci end HEbıts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' bir modal fiildir; soru yapılırken 'do / does' yardımcı fiiline ihtiyaç duymaz."
      },
      {
        "en": "Which running track should young people chose to improve their energy and habits?",
        "pron": "viç RAning trek şud yang Pİİpıl çouz tu imPRUUV deır ENırci end HEbıts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' sonrasında fiilin geçmiş hali ('chose') değil yalın hali ('choose') kullanılır."
      }
    ],
    "expTR": "Seçim tavsiyesi sorarken 'Which + isim + should + özne + yalın fiil (V1)?' soru yapısı kullanılır.",
    "expEN": "When asking for advice on a choice, use 'Which + noun + should + subject + base verb?'.",
    "expUA": "Коли запитуємо пораду щодо вибору, вживається структура 'Which + іменник + should + підмет + V1?'."
  },
  /* ==========================================================================
     PAKET 2 (SORULAR: 16 - 30 | A1: 5, A2: 5, B1: 5)
     Katı Kelime Havuzu Uyumlu • modals-obligation-prohibition-advice-questions.js
     ========================================================================== */
  // --- A1 SORULARI (16 - 20 | Maksimum 7 Kelime, Sadece A1 Havuzu) ---
  {
    "level": "A1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Wh- Zorunluluk Sorusu (When does ... have to)",
    "tr": "Babam bugün doktoru ne zaman aramak zorunda?",
    "ua": "Коли́ мій та́то пови́нен зателефонува́ти лі́карю сього́дні?",
    "uaPron": "koLI miy TAto poVInen zatelefonuVAtı Lİkaryu syoHODni",
    "correctIndex": 3,
    "options": [
      {
        "en": "When has my father to call the doctor today?",
        "pron": "ven hez may FAdır tu kool dı DAKtır tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' yapısı soru yapılırken başa 'has' değil 'does' yardımcı fiili getirilmelidir ('When does my father have to')."
      },
      {
        "en": "When does my father has to call the doctor today?",
        "pron": "ven daz may FAdır hez tu kool dı DAKtır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'does' yardımcı fiili kullanıldığında devamında 'has to' değil yalın hali olan 'have to' gelir."
      },
      {
        "en": "When do my father have to call the doctor today?",
        "pron": "ven duu may FAdır hev tu kool dı DAKtır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'my father' (He) 3. tekil şahıs olduğu için 'do' yerine 'does' yardımcı fiili kullanılmalıdır."
      },
      {
        "en": "When does my father have to call the doctor today?",
        "pron": "ven daz may FAdır hev tu kool dı DAKtır tıDEY",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "When must my father to call the doctor today?",
        "pron": "ven mast may FAdır tu kool dı DAKtır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra asla 'to' getirilmez ('must my father call')."
      }
    ],
    "expTR": "3. tekil şahıslarla zaman sorusu sorarken 'When + does + tekil özne + have to + yalın fiil (V1)?' kalıbı kullanılır.",
    "expEN": "To ask a 'When' question with a third-person singular subject, use 'When + does + subject + have to + base verb?'.",
    "expUA": "Для питання зі словом 'When' для 3-ї особи однини вживайте 'When + does + підмет + have to + V1?'."
  },
  {
    "level": "A1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Geçmiş Zaman Zorunluluğu (had to)",
    "tr": "Öğrenciler dün okula yürümek zorunda kaldı.",
    "ua": "У́чні вчо́ра му́сили йти пі́шки до шко́ли.",
    "uaPron": "UÇni VÇOra MUsılı ytı PİŞkı do ŞKOlı",
    "correctIndex": 1,
    "options": [
      {
        "en": "The students must walk to school yesterday.",
        "pron": "dı STUUdınts mast vook tu skuul YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'yesterday' (dün) geçmiş zaman belirttiği için 'must' yerine geçmiş zorunluluk bildiren 'had to' kullanılmalıdır."
      },
      {
        "en": "The students had to walk to school yesterday.",
        "pron": "dı STUUdınts hed tu vook tu skuul YEStırdey",
        "tag": "Obligation (had to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "The students musted walk to school yesterday.",
        "pron": "dı STUUdınts MAStıd vook tu skuul YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinin '-ed' almış geçmiş hali yoktur ('musted' yanlıştır); geçmişte 'had to' kullanılır."
      },
      {
        "en": "The students have to walk to school yesterday.",
        "pron": "dı STUUdınts hev tu vook tu skuul YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' geniş/şimdiki zaman bildirir; 'yesterday' ile 'had to' kullanılmalıdır."
      },
      {
        "en": "The students didn't have to walk to school yesterday.",
        "pron": "dı STUUdınts Dİdınt hev tu vook tu skuul YEStırdey",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'didn't have to' yürümek zorunda kalmadılar anlamı verir; olumlu geçmiş zorunluluk için 'had to' gerekir."
      }
    ],
    "expTR": "Geçmişteki bir mecburiyeti anlatırken tüm öznelerle 'had to + yalın fiil (V1)' kullanılır.",
    "expEN": "To express a past obligation for any subject, use 'had to + base verb'.",
    "expUA": "Для вираження обов'язку в минулому для всіх підметів вживається 'had to + початкова форма дієслова'."
  },
  {
    "level": "A1",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Sınıf İçi Yasak (mustn't)",
    "tr": "Öğrenci sınıfta yemek yememelidir (yasaktır).",
    "ua": "У́чневі заборо́нено ї́сти в кла́сі.",
    "uaPron": "UÇnevi zaboROneno YİStı v KLAsi",
    "correctIndex": 0,
    "options": [
      {
        "en": "The student mustn't eat food in class.",
        "pron": "dı STUUdınt MASınt iit fuud in kles",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "The student doesn't have to eat food in class.",
        "pron": "dı STUUdınt DAzınt hev tu iit fuud in kles",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't have to' yemek zorunda değil anlamı verir; sınıf kuralı ve yasak için 'mustn't' kullanılmalıdır."
      },
      {
        "en": "The student mustn't to eat food in class.",
        "pron": "dı STUUdınt MASınt tu iit fuud in kles",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't eat')."
      },
      {
        "en": "The student mustn't eats food in class.",
        "pron": "dı STUUdınt MASınt iits fuud in kles",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında ana fiil yalın ('eat') kalır, '-s' almaz."
      },
      {
        "en": "The student mustn't eating food in class.",
        "pron": "dı STUUdınt MASınt İİting fuud in kles",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra fiil '-ing' almaz, yalın ('eat') olmalıdır."
      }
    ],
    "expTR": "Kesin yasaklarda tüm öznelerle 'mustn't + yalın fiil (V1)' kullanılır; 'to' veya fiil eki almaz.",
    "expEN": "For strict prohibitions, use 'mustn't + base verb' without 'to' or verb endings.",
    "expUA": "Для суворих заборон вживається 'mustn't + початкова форма дієслова' без частки 'to'."
  },
  {
    "level": "A1",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Gereksizlik (doesn't have to)",
    "tr": "Annem bugün arabayı yıkamak zorunda değil.",
    "ua": "Мої́й ма́мі не обов'язко́во ми́ти маши́ну сього́дні.",
    "uaPron": "moYİY MAmi ne obovyazKOvo MItı maŞInu syoHODni",
    "correctIndex": 4,
    "options": [
      {
        "en": "My mother mustn't wash the car today.",
        "pron": "may MAdır MASınt voş dı kaar tıDEY",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' arabayı yıkamasının yasak olduğunu söyler; oysa cümle sadece zorunluluk olmadığını belirtiyor."
      },
      {
        "en": "My mother don't have to wash the car today.",
        "pron": "may MAdır dount hev tu voş dı kaar tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'My mother' (She) 3. tekil şahıs olduğu için 'don't' yerine 'doesn't have to' kullanılmalıdır."
      },
      {
        "en": "My mother hasn't to wash the car today.",
        "pron": "may MAdır HEzınt tu voş dı kaar tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'hasn't to' ile değil 'doesn't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "My mother doesn't has to wash the car today.",
        "pron": "may MAdır DAzınt hez tu voş dı kaar tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't' yardımcı fiilinden sonra 'has' değil yalın hali olan 'have to' gelir."
      },
      {
        "en": "My mother doesn't have to wash the car today.",
        "pron": "may MAdır DAzınt hev tu voş dı kaar tıDEY",
        "tag": "No Obligation (doesn't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      }
    ],
    "expTR": "3. tekil şahıslarda bir işi yapma zorunluluğu olmadığını belirtmek için 'doesn't have to + V1' kullanılır.",
    "expEN": "With third-person singular subjects, use 'doesn't have to + base verb' to show there is no obligation.",
    "expUA": "З підметами 3-ї особи однини для вираження відсутності обов'язку вживається 'doesn't have to + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "ADVICE",
    "category": "Advice - Olumsuz Günlük Tavsiye (shouldn't)",
    "tr": "Akşamları kahve içmemelisin.",
    "ua": "Тобі́ не ва́рто пи́ти ка́ву вве́чері.",
    "uaPron": "toBİ ne VARto PItı KAvu VVEçeri",
    "correctIndex": 2,
    "options": [
      {
        "en": "You shouldn't to drink coffee in the evening.",
        "pron": "yuu ŞUdınt tu drink KOFi in di İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'shouldn't' kipinden sonra asla 'to' gelmez ('shouldn't drink')."
      },
      {
        "en": "You don't have to drink coffee in the evening.",
        "pron": "yuu dount hev tu drink KOFi in di İİVning",
        "tag": "Anlam Farkı",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' içmek zorunda değilsin anlamı verir; burada uyku/sağlık için arkadaşça tavsiye ('shouldn't') vardır."
      },
      {
        "en": "You shouldn't drink coffee in the evening.",
        "pron": "yuu ŞUdınt drink KOFi in di İİVning",
        "tag": "Advice (shouldn't)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "You shouldn't drinks coffee in the evening.",
        "pron": "yuu ŞUdınt drinks KOFi in di İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'shouldn't' sonrasında fiil yalın ('drink') kalır, '-s' almaz."
      },
      {
        "en": "You should drink coffee in the evening.",
        "pron": "yuu şud drink KOFi in di İİVning",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu 'should' içmeyi tavsiye eder; oysa cümle olumsuz tavsiye vermektedir."
      }
    ],
    "expTR": "Yapılmaması önerilen durumlarda 'shouldn't + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'shouldn't + base verb' to advise someone not to do something.",
    "expUA": "Щоб порадити чогось не робити, вживається 'shouldn't + початкова форма дієслова'."
  },
  // --- A2 SORULARI (21 - 25 | A1 + A2 Havuzu) ---
  {
    "level": "A2",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - İş ve Büro Kuralı (must)",
    "tr": "Herkes tatilden önce ofiste e-postaları okumalı ve cevaplamalıdır.",
    "ua": "Усі́ повинні́ прочита́ти та відповісти́ на електро́нні листи́ в о́фісі пе́ред відпу́сткою.",
    "uaPron": "uSİ poVINni proçıTAtı ta vidpovisTI na elekTRONni lısTI v Ofisi PEred vidPUSTkoyu",
    "correctIndex": 2,
    "options": [
      {
        "en": "Everybody must to read and answer emails at the office before vacation.",
        "pron": "EVribadi mast tu riid end ENsır İİmeylz et di Ofıs biFOOR veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra asla 'to' getirilmez ('must read and answer')."
      },
      {
        "en": "Everybody must reads and answers emails at the office before vacation.",
        "pron": "EVribadi mast riidz end ENsırz İİmeylz et di Ofıs biFOOR veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everybody' tekil olsa da modal fiillerden ('must') sonra gelen fiiller '-s' almaz, yalın kalır."
      },
      {
        "en": "Everybody must read and answer emails at the office before vacation.",
        "pron": "EVribadi mast riid end ENsır İİmeylz et di Ofıs biFOOR veyKEYşın",
        "tag": "Obligation (must)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "Everybody doesn't have to read and answer emails at the office before vacation.",
        "pron": "EVribadi DAzınt hev tu riid end ENsır İİmeylz et di Ofıs biFOOR veyKEYşın",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't have to' zorunluluk olmadığını söyler; oysa cümle iş yeri gerekliliği bildirmektedir."
      },
      {
        "en": "Everybody must reading and answering emails at the office before vacation.",
        "pron": "EVribadi mast Rİİding end ENsıring İİmeylz et di Ofıs biFOOR veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra fiiller '-ing' almaz, yalın ('read and answer') kalır."
      }
    ],
    "expTR": "'Everybody' gibi belgisiz zamirlerle de 'must + yalın fiil (V1)' kullanılır ve 'and' ile bağlanan fiiller yalın kalır.",
    "expEN": "With indefinite pronouns like 'Everybody', use 'must + base verb'; both verbs joined by 'and' stay in base form.",
    "expUA": "З займенником 'Everybody' також вживається 'must + початкова форма дієслова' без закінчень."
  },
  {
    "level": "A2",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Wh- Zorunluluk Sorusu (What do ... have to)",
    "tr": "Misafirler tren istasyonunda şoföre ne göstermek veya vermek zorunda?",
    "ua": "Що го́сті повинні́ да́ти водіє́ві на залізни́чному вокза́лі?",
    "uaPron": "şço HOSti poVINni DAtı vodiYEvi na zalizNIÇnomu vokZAli",
    "correctIndex": 0,
    "options": [
      {
        "en": "What do the guests have to give the driver at the train station?",
        "pron": "vat duu dı gests hev tu giv dı DRAYvır et dı treyn STEYşın",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "What have the guests to give the driver at the train station?",
        "pron": "vat hev dı gests tu giv dı DRAYvır et dı treyn STEYşın",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' soru yapılırken özneden önce 'do / does' yardımcı fiili gelmelidir ('What do the guests have to')."
      },
      {
        "en": "What does the guests have to give the driver at the train station?",
        "pron": "vat daz dı gests hev tu giv dı DRAYvır et dı treyn STEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'the guests' çoğul özne olduğu için 'does' yerine 'do' yardımcı fiili kullanılmalıdır."
      },
      {
        "en": "What do the guests must give the driver at the train station?",
        "pron": "vat duu dı gests mast giv dı DRAYvır et dı treyn STEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipi 'do' yardımcı fiiliyle birlikte kullanılmaz."
      },
      {
        "en": "What do the guests have give the driver at the train station?",
        "pron": "vat duu dı gests hev giv dı DRAYvır et dı treyn STEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' sonrasında zorunluluk anlamı için mutlaka 'to' ('have to give') bulunmalıdır."
      }
    ],
    "expTR": "Nesne veya belge soran zorunluluk cümlelerinde 'What + do/does + özne + have to + yalın fiil (V1)?' dizilimi kullanılır.",
    "expEN": "Use 'What + do/does + subject + have to + base verb?' when asking what someone is required to give or bring.",
    "expUA": "Для запитання про те, що потрібно надати, вживайте 'What + do/does + підмет + have to + V1?'."
  },
  {
    "level": "A2",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Geç Kalma Uyarısı ve Yasak (mustn't)",
    "tr": "Amcam ve teyzem bugün treni kaçırmamalıdır (kesinlikle geç kalmamalıdır).",
    "ua": "Мій дя́дько і ті́тка не повинні́ запізни́тися на по́тяг сього́дні.",
    "uaPron": "miy DYADko i TİTka ne poVINni zapizNItısya na POtyah syoHODni",
    "correctIndex": 3,
    "options": [
      {
        "en": "My uncle and aunt don't have to leave late for the train today.",
        "pron": "may ANkıl end ent dount hev tu liiv leyt for dı treyn tıDEY",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' geç çıkmak zorunda değiller anlamı verir; kesin uyarı için 'mustn't' kullanılmalıdır."
      },
      {
        "en": "My uncle and aunt mustn't to leave late for the train today.",
        "pron": "may ANkıl end ent MASınt tu liiv leyt for dı treyn tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't leave')."
      },
      {
        "en": "My uncle and aunt mustn't leaving late for the train today.",
        "pron": "may ANkıl end ent MASınt Lİİving leyt for dı treyn tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında fiil '-ing' almaz, yalın ('leave') kalır."
      },
      {
        "en": "My uncle and aunt mustn't leave late for the train today.",
        "pron": "may ANkıl end ent MASınt liiv leyt for dı treyn tıDEY",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "My uncle and aunt must leave late for the train today.",
        "pron": "may ANkıl end ent mast liiv leyt for dı treyn tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu 'must' geç yola çıkmayı emreder; cümle olumsuz bir yasak/uyarı bildirmektedir."
      }
    ],
    "expTR": "Olumsuz bir sonucu önlemek için verilen kesin uyarılarda 'mustn't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'mustn't + base verb' for strict warnings to prevent missing a train or appointment.",
    "expUA": "Для суворих попереджень, щоб не запізнитися, вживається 'mustn't + початкова форма дієслова'."
  },
  {
    "level": "A2",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Alışveriş ve Gereksizlik (don't have to)",
    "tr": "Süpermarkette çok fazla para harcamak zorunda değiliz.",
    "ua": "Нам не обов'язко́во ви́трачати бага́то гро́шей у суперма́ркеті.",
    "uaPron": "nam ne obovyazKOvo Vİtraçatı baHAto HROşey u superMARketi",
    "correctIndex": 1,
    "options": [
      {
        "en": "We mustn't spend much money at the supermarket.",
        "pron": "vii MASınt spend maç MAni et dı SUUpırmarkıt",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' para harcamanın yasak olduğunu söyler; oysa cümle sadece harcama zorunluluğu olmadığını belirtiyor."
      },
      {
        "en": "We don't have to spend much money at the supermarket.",
        "pron": "vii dount hev tu spend maç MAni et dı SUUpırmarkıt",
        "tag": "No Obligation (don't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "We haven't to spend much money at the supermarket.",
        "pron": "vii HEvınt tu spend maç MAni et dı SUUpırmarkıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'haven't to' ile değil 'don't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "We don't have spend much money at the supermarket.",
        "pron": "vii dount hev spend maç MAni et dı SUUpırmarkıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have' sonrasında mutlaka 'to' ('don't have to spend') bulunmalıdır."
      },
      {
        "en": "We doesn't have to spend much money at the supermarket.",
        "pron": "vii DAzınt hev tu spend maç MAni et dı SUUpırmarkıt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'We' öznesi ile 'doesn't' değil 'don't have to' kullanılır."
      }
    ],
    "expTR": "Bir şeyi yapma zorunluluğu yoksa 'don't have to + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'don't have to + base verb' when there is no necessity or obligation.",
    "expUA": "Коли немає потреби або обов'язку, вживається конструкція 'don't have to + початкова форма дієслова'."
  },
  {
    "level": "A2",
    "sentenceType": "ADVICE",
    "category": "Advice - Hava Durumu ve Arkadaş Tavsiyesi (should)",
    "tr": "Hava soğuk olduğu için sıcak bir ceket giymelisin.",
    "ua": "Тобі́ ва́рто одягну́ти те́плу ку́ртку, бо пого́да холо́дна.",
    "uaPron": "toBİ VARto odyahNUtı TEPlu KURTku, bo poHOda hoLODna",
    "correctIndex": 4,
    "options": [
      {
        "en": "You should to wear a warm jacket because the weather is cold.",
        "pron": "yuu şud tu veer ı voorm CEkıt biKOZ dı VEdır iz kould",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra asla 'to' getirilmez ('should wear')."
      },
      {
        "en": "You should wearing a warm jacket because the weather is cold.",
        "pron": "yuu şud VEring ı voorm CEkıt biKOZ dı VEdır iz kould",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' sonrasında fiil '-ing' almaz, yalın ('wear') kalır."
      },
      {
        "en": "You mustn't wear a warm jacket because the weather is cold.",
        "pron": "yuu MASınt veer ı voorm CEkıt biKOZ dı VEdır iz kould",
        "tag": "Zıt Kip Çeldiricisi",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' ceket giymeyi yasaklar; oysa cümle soğuk havaya karşı samimi bir tavsiye vermektedir."
      },
      {
        "en": "You should wears a warm jacket because the weather is cold.",
        "pron": "yuu şud veerz ı voorm CEkıt biKOZ dı VEdır iz kould",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' sonrasında gelen fiile '-s' takısı eklenmez."
      },
      {
        "en": "You should wear a warm jacket because the weather is cold.",
        "pron": "yuu şud veer ı voorm CEkıt biKOZ dı VEdır iz kould",
        "tag": "Advice (should)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      }
    ],
    "expTR": "Hava koşullarına göre arkadaşça öneri sunarken 'should + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'should + base verb' to give friendly advice about weather and clothing.",
    "expUA": "Для дружніх порад щодо одягу та погоди вживається 'should + початкова форма дієслова'."
  },
  // --- B1 SORULARI (26 - 30 | A1 + A2 + B1 Havuzu) ---
  {
    "level": "B1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - İş Ortamı ve Wh- Sorusu (When does ... have to)",
    "tr": "İş arkadaşım raporu ve programı müdüre ne zaman açıklamak zorunda?",
    "ua": "Коли́ мій коле́га пови́нен поясни́ти звіт і розклад ме́неджеру?",
    "uaPron": "koLI miy koLEha poVInen poyasNItı zvit i ROZklad MEnejeru",
    "correctIndex": 0,
    "options": [
      {
        "en": "When does my colleague have to explain the report and schedule to the manager?",
        "pron": "ven daz may KAliig hev tu ikSPLEYN dı riPOORT end SKEcuul tu dı MEnıcır",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "When has my colleague to explain the report and schedule to the manager?",
        "pron": "ven hez may KAliig tu ikSPLEYN dı riPOORT end SKEcuul tu dı MEnıcır",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' soru yapılırken özneden önce 'does' yardımcı fiili gelmelidir ('When does my colleague have to')."
      },
      {
        "en": "When does my colleague has to explain the report and schedule to the manager?",
        "pron": "ven daz may KAliig hez tu ikSPLEYN dı riPOORT end SKEcuul tu dı MEnıcır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'does' yardımcı fiili varken 'has to' değil yalın hali olan 'have to' kullanılır."
      },
      {
        "en": "When must my colleague to explain the report and schedule to the manager?",
        "pron": "ven mast may KAliig tu ikSPLEYN dı riPOORT end SKEcuul tu dı MEnıcır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra asla 'to' getirilmez ('must my colleague explain')."
      },
      {
        "en": "When does my colleague have to explains the report and schedule to the manager?",
        "pron": "ven daz may KAliig hev tu ikSPLEYNZ dı riPOORT end SKEcuul tu dı MEnıcır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' kalıbından sonra gelen ana fiil her zaman yalın ('explain') kalır."
      }
    ],
    "expTR": "İş yerindeki teslim veya sunum zamanını sorarken 'When + does + tekil özne + have to + V1?' yapısı kullanılır.",
    "expEN": "Use 'When + does + singular subject + have to + base verb?' when asking about work deadlines.",
    "expUA": "Для запитання про робочі терміни в однині вживається 'When + does + підмет + have to + V1?'."
  },
  {
    "level": "B1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Geçmiş Zaman Mecburiyeti (had to)",
    "tr": "Dün yoğun trafik ve kaza yüzünden köprüyü yürüyerek geçmek zorunda kaldık.",
    "ua": "Учо́ра че́рез си́льний тра́фік і ава́рію нам довело́ся перейти́ міст пі́шки.",
    "uaPron": "uÇOra ÇErez SILnıy TRAfik i aVAriyu nam doveLOsya pereyTI mist PİŞkı",
    "correctIndex": 4,
    "options": [
      {
        "en": "Yesterday we must cross the bridge on foot because of heavy traffic and an accident.",
        "pron": "YEStırdey vii mast kroos dı bric on fut biKOZ ov HEvi TREfik end en EKsıdınt",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'Yesterday' (dün) geçmiş zaman belirttiği için 'must' yerine geçmiş zorunluluk bildiren 'had to' kullanılmalıdır."
      },
      {
        "en": "Yesterday we musted cross the bridge on foot because of heavy traffic and an accident.",
        "pron": "YEStırdey vii MAStıd kroos dı bric on fut biKOZ ov HEvi TREfik end en EKsıdınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinin '-ed' almış geçmiş hali yoktur ('musted' yanlıştır); geçmişte 'had to' kullanılır."
      },
      {
        "en": "Yesterday we have to cross the bridge on foot because of heavy traffic and an accident.",
        "pron": "YEStırdey vii hev tu kroos dı bric on fut biKOZ ov HEvi TREfik end en EKsıdınt",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' şimdiki/geniş zaman bildirir; 'Yesterday' ile 'had to' gerekir."
      },
      {
        "en": "Yesterday we didn't have to cross the bridge on foot because of heavy traffic and an accident.",
        "pron": "YEStırdey vii Dİdınt hev tu kroos dı bric on fut biKOZ ov HEvi TREfik end en EKsıdınt",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'didn't have to' geçmek zorunda kalmadık anlamı verir; olumlu geçmiş zorunluluk için 'had to' şarttır."
      },
      {
        "en": "Yesterday we had to cross the bridge on foot because of heavy traffic and an accident.",
        "pron": "YEStırdey vii hed tu kroos dı bric on fut biKOZ ov HEvi TREfik end en EKsıdınt",
        "tag": "Obligation (had to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişteki beklenmedik bir aksilik yüzünden doğan mecburiyeti anlatırken 'had to + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'had to + base verb' to describe a past obligation caused by an unexpected delay or problem.",
    "expUA": "Для опису вимушеної дії в минулому через несподівану проблему вживається 'had to + V1'."
  },
  {
    "level": "B1",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Güvenlik ve Sıra Kuralı (mustn't)",
    "tr": "Gönüllüler kazadan sonra kalabalıkta sırayı bozmamalı (sıradan çıkmamalı) veya gürültü yapmamalıdır.",
    "ua": "Волонте́рам заборо́нено пору́шувати че́ргу або́ шумі́ти в на́товпі пі́сля ава́рії.",
    "uaPron": "volonTEram zaboROneno poRUşuvatı ÇERhu aBO şuMİtı v NAtovpi PİSlya aVAriyi",
    "correctIndex": 2,
    "options": [
      {
        "en": "The volunteers don't have to leave the line or make noise in the crowd after the accident.",
        "pron": "dı valınTİİRZ dount hev tu liiv dı layn oor meyk noyz in dı kraud EFtır di EKsıdınt",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' yapmak zorunda değiller anlamı verir; düzen ve güvenlik yasağı için 'mustn't' kullanılmalıdır."
      },
      {
        "en": "The volunteers mustn't to leave the line or make noise in the crowd after the accident.",
        "pron": "dı valınTİİRZ MASınt tu liiv dı layn oor meyk noyz in dı kraud EFtır di EKsıdınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't leave')."
      },
      {
        "en": "The volunteers mustn't leave the line or make noise in the crowd after the accident.",
        "pron": "dı valınTİİRZ MASınt liiv dı layn oor meyk noyz in dı kraud EFtır di EKsıdınt",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "The volunteers mustn't leaving the line or making noise in the crowd after the accident.",
        "pron": "dı valınTİİRZ MASınt Lİİving dı layn oor MEYking noyz in dı kraud EFtır di EKsıdınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında fiiller '-ing' almaz, yalın ('leave ... make') kalır."
      },
      {
        "en": "The volunteers must leave the line or make noise in the crowd after the accident.",
        "pron": "dı valınTİİRZ mast liiv dı layn oor meyk noyz in dı kraud EFtır di EKsıdınt",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu 'must' gürültü yapmayı emreder; cümle olumsuz yasak bildirmektedir."
      }
    ],
    "expTR": "'mustn't' kipinden sonra 'or' ile bağlanan her iki eylem de yalın halde ('leave or make') kullanılır.",
    "expEN": "Both verbs joined by 'or' after 'mustn't' remain in their base form ('leave or make').",
    "expUA": "Обидва дієслова, поєднані сполучником 'or' після 'mustn't', вживаються в початковій формі ('leave or make')."
  },
  {
    "level": "B1",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Teknoloji ve Gereksizlik (doesn't have to)",
    "tr": "Ortağım proje için yeni bir dizüstü bilgisayar satın almak zorunda değil.",
    "ua": "Моє́му партне́ру не обов'язко́во купува́ти нови́й ноутбу́к для проє́кту.",
    "uaPron": "moYEmu partNEru ne obovyazKOvo kupuVAtı noVIY noutBUK dlya proYEktu",
    "correctIndex": 1,
    "options": [
      {
        "en": "My partner mustn't buy a new laptop for the project.",
        "pron": "may PAARTnır MASınt bay ı nuu LEPtap for dı PRAcekt",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' satın almasının yasak olduğunu söyler; oysa cümle sadece buna gerek olmadığını ifade ediyor."
      },
      {
        "en": "My partner doesn't have to buy a new laptop for the project.",
        "pron": "may PAARTnır DAzınt hev tu bay ı nuu LEPtap for dı PRAcekt",
        "tag": "No Obligation (doesn't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "My partner don't have to buy a new laptop for the project.",
        "pron": "may PAARTnır dount hev tu bay ı nuu LEPtap for dı PRAcekt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'My partner' 3. tekil şahıs olduğu için 'don't' yerine 'doesn't have to' kullanılmalıdır."
      },
      {
        "en": "My partner hasn't to buy a new laptop for the project.",
        "pron": "may PAARTnır HEzınt tu bay ı nuu LEPtap for dı PRAcekt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'hasn't to' ile değil 'doesn't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "My partner doesn't has to buy a new laptop for the project.",
        "pron": "may PAARTnır DAzınt hez tu bay ı nuu LEPtap for dı PRAcekt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't' yardımcı fiilinden sonra 'has' değil yalın hali olan 'have to' gelir."
      }
    ],
    "expTR": "3. tekil şahıslarda masraf veya eylem zorunluluğu olmadığını anlatmak için 'doesn't have to + V1' kullanılır.",
    "expEN": "With third-person singular subjects, use 'doesn't have to + base verb' to indicate something is unnecessary.",
    "expUA": "З підметами 3-ї особи однини для вираження відсутності потреби вживається 'doesn't have to + V1'."
  },
  {
    "level": "B1",
    "sentenceType": "ADVICE",
    "category": "Advice - İletişim ve Dostluk Tavsiyesi (should)",
    "tr": "Bir hata yaptığımızda özür dilemeli ve durumu sakin bir şekilde açıklamalıyız.",
    "ua": "Коли́ ми ро́бимо по́милку, нам ва́рто ви́бачитися та спокі́йно поясни́ти ситуа́цію.",
    "uaPron": "koLI mı RObımo POmılku, nam VARto VIbaçıtısya ta spoKİWno poyasNItı sıtuAtsiyu",
    "correctIndex": 3,
    "options": [
      {
        "en": "When we make a mistake, we should to apologize and explain the reason calmly.",
        "pron": "ven vii meyk ı mıSTEYK, vii şud tu ıPAlıcayz end ikSPLEYN dı Rİİzın KAAMli",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra asla 'to' getirilmez ('should apologize and explain')."
      },
      {
        "en": "When we make a mistake, we mustn't apologize and explain the reason calmly.",
        "pron": "ven vii meyk ı mıSTEYK, vii MASınt ıPAlıcayz end ikSPLEYN dı Rİİzın KAAMli",
        "tag": "Zıt Kip Çeldiricisi",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' özür dilemeyi yasaklar; oysa cümle yapıcı bir tavsiye vermektedir."
      },
      {
        "en": "When we make a mistake, we should apologized and explained the reason calmly.",
        "pron": "ven vii meyk ı mıSTEYK, vii şud ıPAlıcayzd end ikSPLEYND dı Rİİzın KAAMli",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' sonrasında fiiller '-ed' almaz, yalın ('apologize and explain') kalır."
      },
      {
        "en": "When we make a mistake, we should apologize and explain the reason calmly.",
        "pron": "ven vii meyk ı mıSTEYK, vii şud ıPAlıcayz end ikSPLEYN dı Rİİzın KAAMli",
        "tag": "Advice (should)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "When we make a mistake, we don't have to apologize and explain the reason calmly.",
        "pron": "ven vii meyk ı mıSTEYK, vii dount hev tu ıPAlıcayz end ikSPLEYN dı Rİİzın KAAMli",
        "tag": "Anlam Farkı",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' zorunda değiliz anlamı verir; cümle doğru davranışı öneren bir tavsiye ('should') sunmaktadır."
      }
    ],
    "expTR": "Olumlu davranış önerilerinde 'should' kipinden sonra 'and' ile bağlanan tüm fiiller yalın ('apologize and explain') kullanılır.",
    "expEN": "In positive advice sentences, all verbs joined by 'and' after 'should' remain in their base form.",
    "expUA": "У порадах усі дієслова, з'єднані сполучником 'and' після 'should', вживаються в початковій формі."
  },
  /* ==========================================================================
     PAKET 3 (SORULAR: 31 - 45 | A1: 5, A2: 5, B1: 5)
     Katı Kelime Havuzu Uyumlu • modals-obligation-prohibition-advice-questions.js
     ========================================================================== */
  // --- A1 SORULARI (31 - 35 | Maksimum 7 Kelime, Sadece A1 Havuzu) ---
  {
    "level": "A1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Wh- Zorunluluk Sorusu (What do ... have to)",
    "tr": "Onlar bugün ne satın almak zorunda?",
    "ua": "Що вони́ повинні́ купи́ти сього́дні?",
    "uaPron": "şço voNI poVINni kuPItı syoHODni",
    "correctIndex": 1,
    "options": [
      {
        "en": "What have they to buy today?",
        "pron": "vat hev dey tu bay tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' yapısı soru yapılırken özneden önce 'do / does' yardımcı fiili gelmelidir ('What do they have to')."
      },
      {
        "en": "What do they have to buy today?",
        "pron": "vat duu dey hev tu bay tıDEY",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "What does they have to buy today?",
        "pron": "vat daz dey hev tu bay tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'they' çoğul özne olduğu için 'does' yerine 'do' yardımcı fiili kullanılmalıdır."
      },
      {
        "en": "What do they must buy today?",
        "pron": "vat duu dey mast bay tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipi 'do' yardımcı fiiliyle birlikte kullanılmaz."
      },
      {
        "en": "What do they have buy today?",
        "pron": "vat duu dey hev bay tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' zorunluluk anlamında 'to' olmadan kullanılmaz; 'have to buy' olmalıdır."
      }
    ],
    "expTR": "'have to' ile nesne sorusu sorarken 'What + do/does + özne + have to + yalın fiil (V1)?' dizilimi kullanılır.",
    "expEN": "To ask a 'What' question with 'have to', use 'What + do/does + subject + have to + base verb?'.",
    "expUA": "Щоб поставити питання зі словом 'What' та 'have to', вживайте схему 'What + do/does + підмет + have to + V1?'."
  },
  {
    "level": "A1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Sınıf İçi Gereklilik (must)",
    "tr": "Onlar sınıfta öğretmene yardım etmelidir.",
    "ua": "Вони́ повинні́ допомага́ти вчи́телю в кла́сі.",
    "uaPron": "voNI poVINni dopomaHAtı VÇItelyu v KLAsi",
    "correctIndex": 4,
    "options": [
      {
        "en": "They must to help the teacher in class.",
        "pron": "dey mast tu help dı Tİİçır in kles",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra asla 'to' getirilmez; doğru kullanım 'must help' şeklindedir."
      },
      {
        "en": "They must helps the teacher in class.",
        "pron": "dey mast helps dı Tİİçır in kles",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' sonrasında gelen fiile '-s' takısı eklenmez."
      },
      {
        "en": "They must helping the teacher in class.",
        "pron": "dey mast HELping dı Tİİçır in kles",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra fiil '-ing' almaz, yalın ('help') kalır."
      },
      {
        "en": "They don't have to help the teacher in class.",
        "pron": "dey dount hev tu help dı Tİİçır in kles",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' yardım etmek zorunda değiller anlamı verir; cümle gereklilik bildirmektedir."
      },
      {
        "en": "They must help the teacher in class.",
        "pron": "dey mast help dı Tİİçır in kles",
        "tag": "Obligation (must)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      }
    ],
    "expTR": "Güçlü gereklilik ve kural bildirirken 'must + yalın fiil (V1)' kullanılır; 'to' veya fiil eki almaz.",
    "expEN": "Use 'must + base verb' to express strong obligation without 'to' or verb endings.",
    "expUA": "Для вираження сильного обов'язку вживається 'must + початкова форма дієслова' без частки 'to'."
  },
  {
    "level": "A1",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Ev İçi Yasak (mustn't)",
    "tr": "Masanın üstüne oturmamalısın (yasaktır).",
    "ua": "Тобі́ заборо́нено сиді́ти на столі́.",
    "uaPron": "toBİ zaboROneno sıDİtı na stoLİ",
    "correctIndex": 2,
    "options": [
      {
        "en": "You don't have to sit on the table.",
        "pron": "yuu dount hev tu sit on dı TEYbıl",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' oturmak zorunda değilsin anlamı verir; yasak bildirmek için 'mustn't' kullanılmalıdır."
      },
      {
        "en": "You mustn't to sit on the table.",
        "pron": "yuu MASınt tu sit on dı TEYbıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't sit')."
      },
      {
        "en": "You mustn't sit on the table.",
        "pron": "yuu MASınt sit on dı TEYbıl",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "You mustn't sits on the table.",
        "pron": "yuu MASınt sits on dı TEYbıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında fiil yalın ('sit') kalır, '-s' almaz."
      },
      {
        "en": "You mustn't sitting on the table.",
        "pron": "yuu MASınt Sİting on dı TEYbıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra fiil '-ing' almaz, yalın ('sit') olmalıdır."
      }
    ],
    "expTR": "Kesin yasaklarda tüm öznelerle 'mustn't + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "For strict prohibitions, use 'mustn't + base verb' for all subjects.",
    "expUA": "Для суворих заборон з усіма підметами вживається 'mustn't + початкова форма дієслова'."
  },
  {
    "level": "A1",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Gereksizlik (doesn't have to)",
    "tr": "Kız kardeşim bugün çalışmak zorunda değil.",
    "ua": "Мої́й сестрі́ не обов'язко́во працюва́ти сього́дні.",
    "uaPron": "moYİY sesTRİ ne obovyazKOvo pratsyuVAtı syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "My sister doesn't have to work today.",
        "pron": "may SİStır DAzınt hev tu vörk tıDEY",
        "tag": "No Obligation (doesn't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "My sister mustn't work today.",
        "pron": "may SİStır MASınt vörk tıDEY",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' çalışmasının yasak olduğunu söyler; oysa cümle sadece çalışma zorunluluğu olmadığını belirtiyor."
      },
      {
        "en": "My sister don't have to work today.",
        "pron": "may SİStır dount hev tu vörk tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'My sister' (She) 3. tekil şahıs olduğu için 'don't' yerine 'doesn't have to' kullanılmalıdır."
      },
      {
        "en": "My sister hasn't to work today.",
        "pron": "may SİStır HEzınt tu vörk tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'hasn't to' ile değil 'doesn't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "My sister doesn't has to work today.",
        "pron": "may SİStır DAzınt hez tu vörk tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't' yardımcı fiilinden sonra 'has' değil yalın hali olan 'have to' gelir."
      }
    ],
    "expTR": "3. tekil şahıslarda zorunluluk olmadığını anlatmak için 'doesn't have to + yalın fiil (V1)' kullanılır.",
    "expEN": "With third-person singular subjects, use 'doesn't have to + base verb' to express lack of obligation.",
    "expUA": "З підметами 3-ї особи однини для вираження відсутності обов'язку вживається 'doesn't have to + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "ADVICE",
    "category": "Advice - Dinlenme Tavsiyesi (should)",
    "tr": "Çocuk bugün yatakta uyumalıdır.",
    "ua": "Дити́ні ва́рто поспа́ти в лі́жку сього́дні.",
    "uaPron": "dıTIni VARto poSPAtı v LİJku syoHODni",
    "correctIndex": 3,
    "options": [
      {
        "en": "The child should to sleep in bed today.",
        "pron": "dı çayld şud tu sliip in bed tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra asla 'to' gelmez ('should sleep')."
      },
      {
        "en": "The child should sleeps in bed today.",
        "pron": "dı çayld şud sliips in bed tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'The child' tekil olsa da 'should' sonrasında fiile '-s' takısı eklenmez."
      },
      {
        "en": "The child mustn't sleep in bed today.",
        "pron": "dı çayld MASınt sliip in bed tıDEY",
        "tag": "Zıt Kip Çeldiricisi",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' yatakta uyumayı yasaklar; oysa cümle dinlenme tavsiyesi vermektedir."
      },
      {
        "en": "The child should sleep in bed today.",
        "pron": "dı çayld şud sliip in bed tıDEY",
        "tag": "Advice (should)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "The child should sleeping in bed today.",
        "pron": "dı çayld şud SLİİping in bed tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra fiil '-ing' almaz, yalın ('sleep') kalır."
      }
    ],
    "expTR": "3. tekil şahıslarla tavsiye verirken de 'should + yalın fiil (V1)' kullanılır ve fiil '-s' almaz.",
    "expEN": "Even with third-person singular subjects, use 'should + base verb' without '-s' or 'to'.",
    "expUA": "Навіть із підметами 3-ї особи однини вживається 'should + початкова форма дієслова' без закінчення '-s'."
  },
  // --- A2 SORULARI (36 - 40 | A1 + A2 Havuzu) ---
  {
    "level": "A2",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Geçmiş Zaman Zorunluluğu (had to)",
    "tr": "Hemşire dün hastanede kalmak zorunda kaldı.",
    "ua": "Медсестра́ вчо́ра му́сила залиши́тися в ліка́рні.",
    "uaPron": "medsesTRA VÇOra MUsıla zalıŞItısya v liKARni",
    "correctIndex": 2,
    "options": [
      {
        "en": "The nurse must stay at the hospital yesterday.",
        "pron": "dı nörs mast stey et dı HASpıtıl YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'yesterday' (dün) geçmiş zaman belirttiği için 'must' yerine geçmiş zorunluluk bildiren 'had to' kullanılmalıdır."
      },
      {
        "en": "The nurse musted stay at the hospital yesterday.",
        "pron": "dı nörs MAStıd stey et dı HASpıtıl YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinin '-ed' almış geçmiş hali yoktur ('musted' yanlıştır); geçmişte 'had to' kullanılır."
      },
      {
        "en": "The nurse had to stay at the hospital yesterday.",
        "pron": "dı nörs hed tu stey et dı HASpıtıl YEStırdey",
        "tag": "Obligation (had to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "The nurse has to stay at the hospital yesterday.",
        "pron": "dı nörs hez tu stey et dı HASpıtıl YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'has to' şimdiki/geniş zaman bildirir; 'yesterday' ile 'had to' gerekir."
      },
      {
        "en": "The nurse didn't have to stay at the hospital yesterday.",
        "pron": "dı nörs Dİdınt hev tu stey et dı HASpıtıl YEStırdey",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'didn't have to' kalmak zorunda kalmadı anlamı verir; olumlu geçmiş zorunluluk için 'had to' şarttır."
      }
    ],
    "expTR": "Geçmişte yaşanan bir mecburiyeti anlatırken 'had to + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'had to + base verb' to describe an obligation that happened in the past.",
    "expUA": "Для опису обов'язку, що відбувся в минулому, вживається 'had to + початкова форма дієслова'."
  },
  {
    "level": "A2",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Wh- Yer Zorunluluğu Sorusu (Where does ... have to)",
    "tr": "Şoför otobüsü nerede durdurmak zorunda?",
    "ua": "Де воді́й пови́нен зупини́ти авто́бус?",
    "uaPron": "de voDİY poVInen zupıNItı avTObus",
    "correctIndex": 4,
    "options": [
      {
        "en": "Where has the driver to stop the bus?",
        "pron": "veer hez dı DRAYvır tu stap dı bas",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' soru yapılırken özneden önce 'does' yardımcı fiili gelmelidir ('Where does the driver have to')."
      },
      {
        "en": "Where does the driver has to stop the bus?",
        "pron": "veer daz dı DRAYvır hez tu stap dı bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'does' yardımcı fiili varken 'has to' değil yalın hali olan 'have to' kullanılır."
      },
      {
        "en": "Where do the driver have to stop the bus?",
        "pron": "veer duu dı DRAYvır hev tu stap dı bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'the driver' 3. tekil şahıs olduğu için 'do' yerine 'does' yardımcı fiili kullanılmalıdır."
      },
      {
        "en": "Where must the driver to stop the bus?",
        "pron": "veer mast dı DRAYvır tu stap dı bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra asla 'to' getirilmez ('must the driver stop')."
      },
      {
        "en": "Where does the driver have to stop the bus?",
        "pron": "veer daz dı DRAYvır hev tu stap dı bas",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      }
    ],
    "expTR": "Tekil öznelerle yer kuralını sorarken 'Where + does + tekil özne + have to + yalın fiil (V1)?' dizilimi kullanılır.",
    "expEN": "Use 'Where + does + singular subject + have to + base verb?' when asking about a required stop or location.",
    "expUA": "Для запитання про обов'язкове місце зупинки в однині вживається 'Where + does + підмет + have to + V1?'."
  },
  {
    "level": "A2",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Sinema Salonu Kuralı (mustn't)",
    "tr": "Misafirler sinema salonuna yiyecek getirmemelidir (yasaktır).",
    "ua": "Гостя́м заборо́нено прино́сити ї́жу в кінотеа́тр.",
    "uaPron": "hosTYAM zaboROneno prıNOsıtı Yİju v kinoteATR",
    "correctIndex": 1,
    "options": [
      {
        "en": "Guests don't have to bring food into the movie theater.",
        "pron": "gests dount hev tu bring fuud İNtu dı MUUvi Tİİıtır",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' getirmek zorunda değiller (isterlerse getirebilirler) anlamı verir; kesin yasak için 'mustn't' gerekir."
      },
      {
        "en": "Guests mustn't bring food into the movie theater.",
        "pron": "gests MASınt bring fuud İNtu dı MUUvi Tİİıtır",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "Guests mustn't to bring food into the movie theater.",
        "pron": "gests MASınt tu bring fuud İNtu dı MUUvi Tİİıtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't bring')."
      },
      {
        "en": "Guests mustn't bringing food into the movie theater.",
        "pron": "gests MASınt BRİNging fuud İNtu dı MUUvi Tİİıtır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında fiil '-ing' almaz, yalın ('bring') kalır."
      },
      {
        "en": "Guests must bring food into the movie theater.",
        "pron": "gests mast bring fuud İNtu dı MUUvi Tİİıtır",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu 'must' yiyecek getirmeyi zorunlu kılar; oysa cümle yasak bildirmektedir."
      }
    ],
    "expTR": "Ortak kullanım alanlarındaki kesin kurallarda 'mustn't + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'mustn't + base verb' for strict rules in public venues like movie theaters.",
    "expUA": "Для суворих правил у громадських місцях вживається 'mustn't + початкова форма дієслова'."
  },
  {
    "level": "A2",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Ulaşım Seçeneği (don't have to)",
    "tr": "Bu havada metroya binmek zorunda değiliz; yürüyebiliriz.",
    "ua": "Нам не обов'язко́во ї́хати на метро́ в таку́ пого́ду; ми мо́жемо піти́ пі́шки.",
    "uaPron": "nam ne obovyazKOvo Yİhatı na metRO v taKU poHOdu; mı MOjemo piTI PİŞkı",
    "correctIndex": 3,
    "options": [
      {
        "en": "We mustn't take the subway in this weather; we can walk.",
        "pron": "vii MASınt teyk dı SABvey in dis VEdır; vii ken vook",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' metronun yasak olduğunu söyler; oysa cümle sadece zorunluluk olmadığını ve yürüyebileceğimizi belirtiyor."
      },
      {
        "en": "We haven't to take the subway in this weather; we can walk.",
        "pron": "vii HEvınt tu teyk dı SABvey in dis VEdır; vii ken vook",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'haven't to' ile değil 'don't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "We don't have take the subway in this weather; we can walk.",
        "pron": "vii dount hev teyk dı SABvey in dis VEdır; vii ken vook",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have' sonrasında mutlaka 'to' ('don't have to take') bulunmalıdır."
      },
      {
        "en": "We don't have to take the subway in this weather; we can walk.",
        "pron": "vii dount hev tu teyk dı SABvey in dis VEdır; vii ken vook",
        "tag": "No Obligation (don't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "We doesn't have to take the subway in this weather; we can walk.",
        "pron": "vii DAzınt hev tu teyk dı SABvey in dis VEdır; vii ken vook",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'We' öznesi ile 'doesn't' değil 'don't have to' kullanılır."
      }
    ],
    "expTR": "Alternatif varken bir aracı kullanma zorunluluğu olmadığını belirtmek için 'don't have to + V1' kullanılır.",
    "expEN": "Use 'don't have to + base verb' when there is an alternative and no obligation.",
    "expUA": "Коли є альтернатива і немає обов'язку, вживається конструкція 'don't have to + V1'."
  },
  {
    "level": "A2",
    "sentenceType": "ADVICE",
    "category": "Advice - Wh- Hediye Tavsiyesi Sorusu (What gift should we)",
    "tr": "Teyzemin doğum günü için nasıl bir hediye seçmeliyiz?",
    "ua": "Яки́й подару́нок нам ва́рто обра́ти на день наро́дження моє́ї ті́тки?",
    "uaPron": "yaKIY podaRUnok nam VARto obRAtı na den naRODjennya moYEyi TİTki",
    "correctIndex": 0,
    "options": [
      {
        "en": "What gift should we choose for my aunt's birthday?",
        "pron": "vat gift şud vii çuuz for may ents BÖRθdey",
        "tag": "Advice (Wh- Soru)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "What gift we should choose for my aunt's birthday?",
        "pron": "vat gift vii şud çuuz for may ents BÖRθdey",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'should' yardımcı fiili özneden ('we') önce gelmelidir."
      },
      {
        "en": "What gift should we to choose for my aunt's birthday?",
        "pron": "vat gift şud vii tu çuuz for may ents BÖRθdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra asla 'to' getirilmez ('should we choose')."
      },
      {
        "en": "What gift do we should choose for my aunt's birthday?",
        "pron": "vat gift duu vii şud çuuz for may ents BÖRθdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' bir modal fiildir; soru yapılırken 'do / does' yardımcı fiiline ihtiyaç duymaz."
      },
      {
        "en": "What gift should we chose for my aunt's birthday?",
        "pron": "vat gift şud vii çouz for may ents BÖRθdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' sonrasında fiilin geçmiş hali ('chose') değil yalın hali ('choose') kullanılır."
      }
    ],
    "expTR": "Fikir veya öneri isterken 'What + isim + should + özne + yalın fiil (V1)?' soru kalıbı kullanılır.",
    "expEN": "Use 'What + noun + should + subject + base verb?' when asking for gift or choice advice.",
    "expUA": "Коли запитуємо пораду щодо вибору подарунка, вживається 'What + іменник + should + підмет + V1?'."
  },
  // --- B1 SORULARI (41 - 45 | A1 + A2 + B1 Havuzu) ---
  {
    "level": "B1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Geçmiş Zaman Onarım Zorunluluğu (had to)",
    "tr": "Tamirci hafta sonundan önce bisikleti onarmak zorunda kaldı.",
    "ua": "Меха́нік му́сив відремонтува́ти велосипе́д пе́ред вихідни́ми.",
    "uaPron": "meHAnik MUsıv vidremontuVAtı velosıPED PEred vıhidNImı",
    "correctIndex": 1,
    "options": [
      {
        "en": "The mechanic must repair the bicycle before the weekend.",
        "pron": "dı mıKEnik mast riPEER dı BAYsıkıl biFOOR dı VİİKend",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle geçmişte tamamlanmış bir mecburiyeti ('zorunda kaldı') anlattığı için 'must' yerine 'had to' kullanılmalıdır."
      },
      {
        "en": "The mechanic had to repair the bicycle before the weekend.",
        "pron": "dı mıKEnik hed tu riPEER dı BAYsıkıl biFOOR dı VİİKend",
        "tag": "Obligation (had to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "The mechanic musted repair the bicycle before the weekend.",
        "pron": "dı mıKEnik MAStıd riPEER dı BAYsıkıl biFOOR dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinin '-ed' almış geçmiş hali yoktur ('musted' yanlıştır); geçmişte 'had to' kullanılır."
      },
      {
        "en": "The mechanic had repair the bicycle before the weekend.",
        "pron": "dı mıKEnik hed riPEER dı BAYsıkıl biFOOR dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' zorunluluk anlamında 'to' olmadan kullanılmaz; 'had to repair' olmalıdır."
      },
      {
        "en": "The mechanic didn't have to repair the bicycle before the weekend.",
        "pron": "dı mıKEnik Dİdınt hev tu riPEER dı BAYsıkıl biFOOR dı VİİKend",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'didn't have to' onarmak zorunda kalmadı anlamı verir; olumlu geçmiş zorunluluk için 'had to' gerekir."
      }
    ],
    "expTR": "Geçmişteki bir iş veya onarım zorunluluğunu anlatırken 'had to + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'had to + base verb' to express a past obligation to complete a repair or task.",
    "expUA": "Для вираження минулого обов'язку виконати ремонт чи завдання вживається 'had to + V1'."
  },
  {
    "level": "B1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Wh- Bütçe Zorunluluğu Sorusu (How much money do we have to)",
    "tr": "Üniversite projesi için ne kadar para biriktirmek zorundayız?",
    "ua": "Скі́льки гро́шей ми повинні́ заоща́дити для університе́тського проє́кту?",
    "uaPron": "SKİLkı HROşey mı poVINni zaoŞÇAdıtı dlya universıTETSkoHo proYEktu",
    "correctIndex": 3,
    "options": [
      {
        "en": "How much money have we to save for the university project?",
        "pron": "hau maç MAni hev vii tu seyv for dı yuunıVÖRsıti PRAcekt",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' soru yapılırken özneden önce 'do' yardımcı fiili gelmelidir ('How much money do we have to')."
      },
      {
        "en": "How much money do we must save for the university project?",
        "pron": "hau maç MAni duu vii mast seyv for dı yuunıVÖRsıti PRAcekt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipi 'do' yardımcı fiiliyle birlikte kullanılmaz."
      },
      {
        "en": "How much money do we have save for the university project?",
        "pron": "hau maç MAni duu vii hev seyv for dı yuunıVÖRsıti PRAcekt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' sonrasında zorunluluk anlamı için mutlaka 'to' ('have to save') bulunmalıdır."
      },
      {
        "en": "How much money do we have to save for the university project?",
        "pron": "hau maç MAni duu vii hev tu seyv for dı yuunıVÖRsıti PRAcekt",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "How much money does we have to save for the university project?",
        "pron": "hau maç MAni daz vii hev tu seyv for dı yuunıVÖRsıti PRAcekt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'we' çoğul özne olduğu için 'does' yerine 'do' yardımcı fiili kullanılmalıdır."
      }
    ],
    "expTR": "Miktar soran zorunluluk cümlelerinde 'How much + isim + do/does + özne + have to + V1?' dizilimi kullanılır.",
    "expEN": "Use 'How much + noun + do/does + subject + have to + base verb?' when asking about required amounts.",
    "expUA": "Для запитання про необхідну суму вживається конструкція 'How much + іменник + do/does + підмет + have to + V1?'."
  },
  {
    "level": "B1",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Trafik Kuralları ve Yasak (mustn't)",
    "tr": "Gençler otoyolda trafik kurallarını ihlal etmemelidir (yasaktır).",
    "ua": "Мо́лоді заборо́нено пору́шувати пра́вила доро́жнього ру́ху на шосе́.",
    "uaPron": "MOlodi zaboROneno poRUşuvatı PRAvıla doROJnyoho RUhu na şoSE",
    "correctIndex": 0,
    "options": [
      {
        "en": "Young people mustn't break the traffic rules on the highway.",
        "pron": "yang Pİİpıl MASınt breyk dı TREfik ruulz on dı HAYvey",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "Young people don't have to break the traffic rules on the highway.",
        "pron": "yang Pİİpıl dount hev tu breyk dı TREfik ruulz on dı HAYvey",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' kural ihlali yapmak zorunda değiller anlamı verir; yasal yasak için 'mustn't' şarttır."
      },
      {
        "en": "Young people mustn't to break the traffic rules on the highway.",
        "pron": "yang Pİİpıl MASınt tu breyk dı TREfik ruulz on dı HAYvey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't break')."
      },
      {
        "en": "Young people mustn't broke the traffic rules on the highway.",
        "pron": "yang Pİİpıl MASınt brouk dı TREfik ruulz on dı HAYvey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında fiilin 2. hali ('broke') değil yalın hali ('break') kullanılır."
      },
      {
        "en": "Young people must break the traffic rules on the highway.",
        "pron": "yang Pİİpıl mast breyk dı TREfik ruulz on dı HAYvey",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu 'must' kuralları bozmayı emreder; cümle yasal yasak bildirmektedir."
      }
    ],
    "expTR": "Yasal yasakları ve trafik kurallarını ifade ederken 'mustn't + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'mustn't + base verb' to express legal prohibitions and traffic safety rules.",
    "expUA": "Для вираження законодавчих заборон та правил дорожнього руху вживається 'mustn't + V1'."
  },
  {
    "level": "B1",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - İş Yeri Gereksizliği (doesn't have to)",
    "tr": "İş arkadaşım fabrikaya dizüstü bilgisayar taşımak zorunda değil.",
    "ua": "Моє́му коле́зі не обов'язко́во носи́ти ноутбу́к на заво́д.",
    "uaPron": "moYEmu koLEzi ne obovyazKOvo noSItı noutBUK na zaVOD",
    "correctIndex": 4,
    "options": [
      {
        "en": "My coworker mustn't carry a laptop to the factory.",
        "pron": "may KOUvörkır MASınt KEri ı LEPtap tu dı FEktıri",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' bilgisayar götürmesinin yasak olduğunu söyler; oysa cümle sadece buna gerek olmadığını ifade ediyor."
      },
      {
        "en": "My coworker don't have to carry a laptop to the factory.",
        "pron": "may KOUvörkır dount hev tu KEri ı LEPtap tu dı FEktıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'My coworker' 3. tekil şahıs olduğu için 'don't' yerine 'doesn't have to' kullanılmalıdır."
      },
      {
        "en": "My coworker hasn't to carry a laptop to the factory.",
        "pron": "may KOUvörkır HEzınt tu KEri ı LEPtap tu dı FEktıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'hasn't to' ile değil 'doesn't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "My coworker doesn't has to carry a laptop to the factory.",
        "pron": "may KOUvörkır DAzınt hez tu KEri ı LEPtap tu dı FEktıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't' yardımcı fiilinden sonra 'has' değil yalın hali olan 'have to' gelir."
      },
      {
        "en": "My coworker doesn't have to carry a laptop to the factory.",
        "pron": "may KOUvörkır DAzınt hev tu KEri ı LEPtap tu dı FEktıri",
        "tag": "No Obligation (doesn't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      }
    ],
    "expTR": "3. tekil şahıslarda bir eşyayı taşıma veya getirme zorunluluğu olmadığını belirtmek için 'doesn't have to + V1' kullanılır.",
    "expEN": "With third-person singular subjects, use 'doesn't have to + base verb' when bringing an item is not required.",
    "expUA": "З підметами 3-ї особи однини для вираження відсутності потреби вживається 'doesn't have to + V1'."
  },
  {
    "level": "B1",
    "sentenceType": "ADVICE",
    "category": "Advice - Motivasyon ve Olumsuz Tavsiye (shouldn't)",
    "tr": "Enerjini boşa harcamamalı ve her hata hakkında endişelenmemelisin.",
    "ua": "Тобі́ не ва́рто ви́трачати ене́ргію даре́мно та хвилюва́тися че́рез ко́жну по́милку.",
    "uaPron": "toBİ ne VARto Vİtraçatı eNERhiyu daREMno ta hvılyuVAtısya ÇErez KOJnu POmılku",
    "correctIndex": 2,
    "options": [
      {
        "en": "You shouldn't to waste your energy or worry about every mistake.",
        "pron": "yuu ŞUdınt tu veyst yor ENırci oor VÖri ıBAUT EVri mıSTEYK",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'shouldn't' kipinden sonra asla 'to' getirilmez ('shouldn't waste or worry')."
      },
      {
        "en": "You don't have to waste your energy or worry about every mistake.",
        "pron": "yuu dount hev tu veyst yor ENırci oor VÖri ıBAUT EVri mıSTEYK",
        "tag": "Anlam Farkı",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' zorunda değilsin anlamı verir; burada motive edici bir tavsiye ('shouldn't') vardır."
      },
      {
        "en": "You shouldn't waste your energy or worry about every mistake.",
        "pron": "yuu ŞUdınt veyst yor ENırci oor VÖri ıBAUT EVri mıSTEYK",
        "tag": "Advice (shouldn't)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "You shouldn't wasting your energy or worrying about every mistake.",
        "pron": "yuu ŞUdınt VEYSting yor ENırci oor VÖriing ıBAUT EVri mıSTEYK",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'shouldn't' sonrasında fiiller '-ing' almaz, yalın ('waste ... worry') kalır."
      },
      {
        "en": "You should waste your energy or worry about every mistake.",
        "pron": "yuu şud veyst yor ENırci oor VÖri ıBAUT EVri mıSTEYK",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu 'should' enerjiyi boşa harcamayı tavsiye eder; cümle olumsuz tavsiye vermektedir."
      }
    ],
    "expTR": "'shouldn't' kipinden sonra 'or' ile bağlanan her iki fiil de yalın halde ('waste or worry') kullanılır.",
    "expEN": "Both verbs joined by 'or' after 'shouldn't' stay in their base form ('waste or worry').",
    "expUA": "Обидва дієслова, поєднані сполучником 'or' після 'shouldn't', вживаються в початковій формі ('waste or worry')."
  },
  /* ==========================================================================
     PAKET 4 (SORULAR: 46 - 60 | A1: 5, A2: 5, B1: 5)
     Katı Kelime Havuzu Uyumlu • modals-obligation-prohibition-advice-questions.js
     ========================================================================== */
  // --- A1 SORULARI (46 - 50 | Maksimum 7 Kelime, Sadece A1 Havuzu) ---
  {
    "level": "A1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Wh- Zaman Zorunluluğu Sorusu (When do ... have to)",
    "tr": "Onlar eve ne zaman gitmek zorunda?",
    "ua": "Коли́ вони́ повинні́ йти додо́му?",
    "uaPron": "koLI voNI poVINni ytı doDOmu",
    "correctIndex": 4,
    "options": [
      {
        "en": "When have they to go home?",
        "pron": "ven hev dey tu gou houm",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' yapısı soru yapılırken özneden önce 'do / does' yardımcı fiili gelmelidir ('When do they have to')."
      },
      {
        "en": "When does they have to go home?",
        "pron": "ven daz dey hev tu gou houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'they' çoğul özne olduğu için 'does' yerine 'do' yardımcı fiili kullanılmalıdır."
      },
      {
        "en": "When do they must go home?",
        "pron": "ven duu dey mast gou houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipi 'do' yardımcı fiiliyle birlikte kullanılmaz."
      },
      {
        "en": "When do they have go home?",
        "pron": "ven duu dey hev gou houm",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' zorunluluk anlamında 'to' olmadan kullanılmaz; 'have to go' olmalıdır."
      },
      {
        "en": "When do they have to go home?",
        "pron": "ven duu dey hev tu gou houm",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      }
    ],
    "expTR": "Çoğul öznelerle zaman sorusu sorarken 'When + do + çoğul özne + have to + yalın fiil (V1)?' dizilimi kullanılır.",
    "expEN": "To ask a 'When' question with plural subjects, use 'When + do + plural subject + have to + base verb?'.",
    "expUA": "Для питання зі словом 'When' у множині вживайте схему 'When + do + підмет + have to + V1?'."
  },
  {
    "level": "A1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - 3. Tekil Şahıs Zorunluluğu (has to)",
    "tr": "Öğretmen kitabı okumak zorunda.",
    "ua": "Вчи́тель пови́нен прочита́ти кни́гу.",
    "uaPron": "VÇItel poVInen proçıTAtı KNIhu",
    "correctIndex": 1,
    "options": [
      {
        "en": "The teacher have to read the book.",
        "pron": "dı Tİİçır hev tu riid dı buk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "3. tekil şahıs öznelerde ('The teacher') 'have to' değil 'has to' kullanılmalıdır."
      },
      {
        "en": "The teacher has to read the book.",
        "pron": "dı Tİİçır hez tu riid dı buk",
        "tag": "Obligation (has to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "The teacher musts read the book.",
        "pron": "dı Tİİçır masts riid dı buk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipi hiçbir öznede '-s' takısı ('musts') almaz."
      },
      {
        "en": "The teacher doesn't have to read the book.",
        "pron": "dı Tİİçır DAzınt hev tu riid dı buk",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't have to' okumak zorunda değil anlamı verir; cümle olumlu zorunluluk bildirmektedir."
      },
      {
        "en": "The teacher has to reads the book.",
        "pron": "dı Tİİçır hez tu riidz dı buk",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'has to' kalıbından sonra gelen ana fiil her zaman yalın ('read') kalır, '-s' almaz."
      }
    ],
    "expTR": "'He / She / It' öznelerinde zorunluluk ifade ederken 'has to + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "With third-person singular subjects, use 'has to + base verb' to express obligation.",
    "expUA": "З підметами 3-ї особи однини для вираження обов'язку вживається 'has to + початкова форма дієслова'."
  },
  {
    "level": "A1",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Ev İçi Yasak (mustn't)",
    "tr": "Köpek yatağın üstünde uyumamalıdır (yasaktır).",
    "ua": "Соба́ці заборо́нено спа́ти на лі́жку.",
    "uaPron": "soBAtsi zaboROneno SPAtı na LİJku",
    "correctIndex": 3,
    "options": [
      {
        "en": "The dog doesn't have to sleep on the bed.",
        "pron": "dı dog DAzınt hev tu sliip on dı bed",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't have to' uyumak zorunda değil anlamı verir; ev içi yasak için 'mustn't' kullanılmalıdır."
      },
      {
        "en": "The dog mustn't to sleep on the bed.",
        "pron": "dı dog MASınt tu sliip on dı bed",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't sleep')."
      },
      {
        "en": "The dog mustn't sleeps on the bed.",
        "pron": "dı dog MASınt sliips on dı bed",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında ana fiil yalın ('sleep') kalır, '-s' almaz."
      },
      {
        "en": "The dog mustn't sleep on the bed.",
        "pron": "dı dog MASınt sliip on dı bed",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "The dog mustn't sleeping on the bed.",
        "pron": "dı dog MASınt SLİİping on dı bed",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra fiil '-ing' almaz, yalın ('sleep') olmalıdır."
      }
    ],
    "expTR": "Kesin yasaklarda tüm öznelerle 'mustn't + yalın fiil (V1)' kullanılır; 'to' veya fiil eki almaz.",
    "expEN": "For strict prohibitions, use 'mustn't + base verb' without 'to' or verb endings.",
    "expUA": "Для суворих заборон вживається 'mustn't + початкова форма дієслова' без частки 'to'."
  },
  {
    "level": "A1",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Ödeme Gereksizliği (don't have to)",
    "tr": "Bugün para ödemek zorunda değilsin.",
    "ua": "Тобі́ не обов'язко́во плати́ти гро́ші сього́дні.",
    "uaPron": "toBİ ne obovyazKOvo plaTItı HROşi syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "You don't have to pay money today.",
        "pron": "yuu dount hev tu pey MAni tıDEY",
        "tag": "No Obligation (don't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "You mustn't pay money today.",
        "pron": "yuu MASınt pey MAni tıDEY",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' para ödemenin yasak olduğunu söyler; oysa cümle sadece zorunluluk olmadığını belirtiyor."
      },
      {
        "en": "You haven't to pay money today.",
        "pron": "yuu HEvınt tu pey MAni tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'haven't to' ile değil 'don't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "You don't have pay money today.",
        "pron": "yuu dount hev pey MAni tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have' sonrasında mutlaka 'to' ('don't have to pay') bulunmalıdır."
      },
      {
        "en": "You doesn't have to pay money today.",
        "pron": "yuu DAzınt hev tu pey MAni tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'You' öznesi ile 'doesn't' değil 'don't have to' kullanılır."
      }
    ],
    "expTR": "Bir şeyi yapma zorunluluğu yoksa 'don't have to + yalın fiil (V1)' kalıbı kullanılır.",
    "expEN": "When there is no obligation to do something, use 'don't have to + base verb'.",
    "expUA": "Коли немає обов'язку щось робити, вживається конструкція 'don't have to + початкова форма дієслова'."
  },
  {
    "level": "A1",
    "sentenceType": "ADVICE",
    "category": "Advice - Olumsuz Beslenme Tavsiyesi (shouldn't)",
    "tr": "Akşamları ekmek yememelidir.",
    "ua": "Їй не ва́рто ї́сти хліб уве́чері.",
    "uaPron": "yiy ne VARto YİStı hlib uVEçeri",
    "correctIndex": 2,
    "options": [
      {
        "en": "She shouldn't to eat bread in the evening.",
        "pron": "şii ŞUdınt tu iit bred in di İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'shouldn't' kipinden sonra asla 'to' gelmez ('shouldn't eat')."
      },
      {
        "en": "She shouldn't eats bread in the evening.",
        "pron": "şii ŞUdınt iits bred in di İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'She' tekil olsa da 'shouldn't' sonrasında fiile '-s' takısı eklenmez."
      },
      {
        "en": "She shouldn't eat bread in the evening.",
        "pron": "şii ŞUdınt iit bred in di İİVning",
        "tag": "Advice (shouldn't)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "She doesn't have to eat bread in the evening.",
        "pron": "şii DAzınt hev tu iit bred in di İİVning",
        "tag": "Anlam Farkı",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't have to' yemek zorunda değil anlamı verir; burada beslenme tavsiyesi ('shouldn't') vardır."
      },
      {
        "en": "She should eat bread in the evening.",
        "pron": "şii şud iit bred in di İİVning",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu 'should' yemeyi tavsiye eder; oysa cümle olumsuz tavsiye vermektedir."
      }
    ],
    "expTR": "3. tekil şahıslarla olumsuz tavsiye verirken 'shouldn't + yalın fiil (V1)' kullanılır ve fiil '-s' almaz.",
    "expEN": "With third-person singular subjects, use 'shouldn't + base verb' without '-s' or 'to'.",
    "expUA": "З підметами 3-ї особи однини для негативної поради вживається 'shouldn't + V1' без закінчення '-s'."
  },
  // --- A2 SORULARI (51 - 55 | A1 + A2 Havuzu) ---
  {
    "level": "A2",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Wh- Ulaşım Zorunluluğu Sorusu (How do ... have to)",
    "tr": "Turistler otele nasıl seyahat etmek zorunda?",
    "ua": "Як тури́сти повинні́ діста́тися до готе́лю?",
    "uaPron": "yak tuRİStı poVINni disTAtısya do hoTElyu",
    "correctIndex": 1,
    "options": [
      {
        "en": "How have the tourists to travel to the hotel?",
        "pron": "hau hev dı TUUrists tu TREvıl tu dı houTEL",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' soru yapılırken özneden önce 'do / does' yardımcı fiili gelmelidir ('How do the tourists have to')."
      },
      {
        "en": "How do the tourists have to travel to the hotel?",
        "pron": "hau duu dı TUUrists hev tu TREvıl tu dı houTEL",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "How does the tourists have to travel to the hotel?",
        "pron": "hau daz dı TUUrists hev tu TREvıl tu dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'the tourists' çoğul özne olduğu için 'does' yerine 'do' yardımcı fiili kullanılmalıdır."
      },
      {
        "en": "How do the tourists must travel to the hotel?",
        "pron": "hau duu dı TUUrists mast TREvıl tu dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipi 'do' yardımcı fiiliyle birlikte kullanılmaz."
      },
      {
        "en": "How do the tourists have travel to the hotel?",
        "pron": "hau duu dı TUUrists hev TREvıl tu dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' zorunluluk anlamında 'to' olmadan kullanılmaz; 'have to travel' olmalıdır."
      }
    ],
    "expTR": "Ulaşım şekli veya yöntem soran zorunluluk cümlelerinde 'How + do/does + özne + have to + V1?' dizilimi kullanılır.",
    "expEN": "Use 'How + do/does + subject + have to + base verb?' when asking about required travel methods.",
    "expUA": "Для запитання про спосіб подорожі вживається конструкція 'How + do/does + підмет + have to + V1?'."
  },
  {
    "level": "A2",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Geçmiş Zaman Hazırlık Zorunluluğu (had to)",
    "tr": "Ev arkadaşım dün misafirler için akşam yemeği hazırlamak zorunda kaldı.",
    "ua": "Мій сусі́д по кімна́ті вчо́ра му́сив приготува́ти вече́рю для госте́й.",
    "uaPron": "miy suSİD po kimNAti VÇOra MUsıv prıhotuVAtı veÇEryu dlya hosTEY",
    "correctIndex": 4,
    "options": [
      {
        "en": "My roommate must prepare dinner for the guests yesterday.",
        "pron": "may RUUMmeyt mast priPEER Dİnır for dı gests YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'yesterday' (dün) geçmiş zaman belirttiği için 'must' yerine geçmiş zorunluluk bildiren 'had to' kullanılmalıdır."
      },
      {
        "en": "My roommate musted prepare dinner for the guests yesterday.",
        "pron": "may RUUMmeyt MAStıd priPEER Dİnır for dı gests YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinin '-ed' almış geçmiş hali yoktur ('musted' yanlıştır); geçmişte 'had to' kullanılır."
      },
      {
        "en": "My roommate has to prepare dinner for the guests yesterday.",
        "pron": "may RUUMmeyt hez tu priPEER Dİnır for dı gests YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'has to' geniş/şimdiki zaman zorunluluğudur; 'yesterday' ile 'had to' gerekir."
      },
      {
        "en": "My roommate didn't have to prepare dinner for the guests yesterday.",
        "pron": "may RUUMmeyt Dİdınt hev tu priPEER Dİnır for dı gests YEStırdey",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'didn't have to' hazırlamak zorunda kalmadı anlamı verir; olumlu geçmiş zorunluluk için 'had to' şarttır."
      },
      {
        "en": "My roommate had to prepare dinner for the guests yesterday.",
        "pron": "may RUUMmeyt hed tu priPEER Dİnır for dı gests YEStırdey",
        "tag": "Obligation (had to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişte yaşanan bir mecburiyeti anlatırken tüm öznelerle 'had to + yalın fiil (V1)' kullanılır.",
    "expEN": "To describe a past obligation for any subject, use 'had to + base verb'.",
    "expUA": "Для вираження обов'язку в минулому для всіх підметів вживається 'had to + початкова форма дієслова'."
  },
  {
    "level": "A2",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Mağaza Kuralı ve Uyarı (mustn't)",
    "tr": "Kasiyer markette turistin parasını unutmamalıdır (kesinlikle unutmamalı).",
    "ua": "Каси́р не пови́нен забу́ти гро́ші тури́ста в продукто́вому магази́ні.",
    "uaPron": "kaSIR ne poVInen zaBUtı HROşi tuRİSta v produkTOvomu mahaZIni",
    "correctIndex": 2,
    "options": [
      {
        "en": "The cashier doesn't have to forget the tourist's money at the grocery store.",
        "pron": "dı keŞİİR DAzınt hev tu forGET dı TUUrısts MAni et dı GROUsıri stoor",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't have to' unutmak zorunda değil anlamı verir; kesin uyarı için 'mustn't' kullanılmalıdır."
      },
      {
        "en": "The cashier mustn't to forget the tourist's money at the grocery store.",
        "pron": "dı keŞİİR MASınt tu forGET dı TUUrısts MAni et dı GROUsıri stoor",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't forget')."
      },
      {
        "en": "The cashier mustn't forget the tourist's money at the grocery store.",
        "pron": "dı keŞİİR MASınt forGET dı TUUrısts MAni et dı GROUsıri stoor",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "The cashier mustn't forgets the tourist's money at the grocery store.",
        "pron": "dı keŞİİR MASınt forGETS dı TUUrısts MAni et dı GROUsıri stoor",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında fiil yalın ('forget') kalır, '-s' almaz."
      },
      {
        "en": "The cashier mustn't forgot the tourist's money at the grocery store.",
        "pron": "dı keŞİİR MASınt forGAT dı TUUrısts MAni et dı GROUsıri stoor",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra fiilin 2. hali ('forgot') değil yalın hali ('forget') kullanılır."
      }
    ],
    "expTR": "Kesin iş yeri kuralları ve uyarılarda 'mustn't + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'mustn't + base verb' for strict workplace rules and warnings.",
    "expUA": "Для суворих робочих правил та застережень вживається 'mustn't + початкова форма дієслова'."
  },
  {
    "level": "A2",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Gereksizlik Durumu (doesn't have to)",
    "tr": "Komşum bugün süpermarketten ilaç satın almak zorunda değil.",
    "ua": "Моє́му сусі́дові не обов'язко́во купува́ти лі́ки в суперма́ркеті сього́дні.",
    "uaPron": "moYEmu suSİdovi ne obovyazKOvo kuPUvatı Lİkı v superMARketi syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "My neighbor doesn't have to buy medicine at the supermarket today.",
        "pron": "may NEYbır DAzınt hev tu bay MEdısın et dı SUUpırmarkıt tıDEY",
        "tag": "No Obligation (doesn't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "My neighbor mustn't buy medicine at the supermarket today.",
        "pron": "may NEYbır MASınt bay MEdısın et dı SUUpırmarkıt tıDEY",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' satın almasının yasak olduğunu söyler; oysa cümle sadece buna gerek olmadığını ifade ediyor."
      },
      {
        "en": "My neighbor don't have to buy medicine at the supermarket today.",
        "pron": "may NEYbır dount hev tu bay MEdısın et dı SUUpırmarkıt tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'My neighbor' 3. tekil şahıs olduğu için 'don't' yerine 'doesn't have to' kullanılmalıdır."
      },
      {
        "en": "My neighbor hasn't to buy medicine at the supermarket today.",
        "pron": "may NEYbır HEzınt tu bay MEdısın et dı SUUpırmarkıt tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'hasn't to' ile değil 'doesn't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "My neighbor doesn't has to buy medicine at the supermarket today.",
        "pron": "may NEYbır DAzınt hez tu bay MEdısın et dı SUUpırmarkıt tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't' yardımcı fiilinden sonra 'has' değil yalın hali olan 'have to' gelir."
      }
    ],
    "expTR": "3. tekil şahıslarda bir işi yapma zorunluluğu olmadığını anlatırken 'doesn't have to + V1' kullanılır.",
    "expEN": "With third-person singular subjects, use 'doesn't have to + base verb' when there is no necessity.",
    "expUA": "З підметами 3-ї особи однини для вираження відсутності потреби вживається 'doesn't have to + V1'."
  },
  {
    "level": "A2",
    "sentenceType": "ADVICE",
    "category": "Advice - Sınav Sonrası Dinlenme Tavsiyesi (should)",
    "tr": "Sınavdan sonra oturma odasında kalmalı ve dinlenmelisin.",
    "ua": "Тобі́ ва́рто залиши́тися у віта́льні та відпочи́ти пі́сля і́спиту.",
    "uaPron": "toBİ VARto zalıŞItısya u viTALni ta vidpoÇItı PİSlya İSpıtu",
    "correctIndex": 3,
    "options": [
      {
        "en": "You should to stay in the living room and rest after the exam.",
        "pron": "yuu şud tu stey in dı Lİving ruum end rest EFtır di igZEM",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra asla 'to' getirilmez ('should stay and rest')."
      },
      {
        "en": "You should staying in the living room and resting after the exam.",
        "pron": "yuu şud STEYing in dı Lİving ruum end RESting EFtır di igZEM",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' sonrasında fiiller '-ing' almaz, yalın ('stay and rest') kalır."
      },
      {
        "en": "You mustn't stay in the living room and rest after the exam.",
        "pron": "yuu MASınt stey in dı Lİving ruum end rest EFtır di igZEM",
        "tag": "Zıt Kip Çeldiricisi",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' dinlenmeyi yasaklar; oysa cümle samimi bir tavsiye vermektedir."
      },
      {
        "en": "You should stay in the living room and rest after the exam.",
        "pron": "yuu şud stey in dı Lİving ruum end rest EFtır di igZEM",
        "tag": "Advice (should)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "You should stayed in the living room and rested after the exam.",
        "pron": "yuu şud steyd in dı Lİving ruum end REStıd EFtır di igZEM",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra fiiller geçmiş zaman eki ('-ed') almaz, yalın kalır."
      }
    ],
    "expTR": "'should' kipinden sonra 'and' ile bağlanan her iki fiil de yalın halde ('stay and rest') kullanılır.",
    "expEN": "Both verbs joined by 'and' after 'should' remain in their base form ('stay and rest').",
    "expUA": "Обидва дієслова, з'єднані сполучником 'and' після 'should', вживаються в початковій формі ('stay and rest')."
  },
  // --- B1 SORULARI (56 - 60 | A1 + A2 + B1 Havuzu) ---
  {
    "level": "B1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Wh- Yer Zorunluluğu Sorusu (Where does ... have to)",
    "tr": "Gönüllü sırt çantalarını nereye taşımak zorunda?",
    "ua": "Куди́ волонте́р пови́нен перенести́ рюкзаки́?",
    "uaPron": "kuDI volonTER poVInen perenesTI ryukzaKI",
    "correctIndex": 2,
    "options": [
      {
        "en": "Where has the volunteer to carry the backpacks?",
        "pron": "veer hez dı valınTİİR tu KEri dı BEKpeks",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' soru yapılırken özneden önce 'does' yardımcı fiili gelmelidir ('Where does the volunteer have to')."
      },
      {
        "en": "Where does the volunteer has to carry the backpacks?",
        "pron": "veer daz dı valınTİİR hez tu KEri dı BEKpeks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'does' yardımcı fiili varken 'has to' değil yalın hali olan 'have to' kullanılır."
      },
      {
        "en": "Where does the volunteer have to carry the backpacks?",
        "pron": "veer daz dı valınTİİR hev tu KEri dı BEKpeks",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "Where do the volunteer have to carry the backpacks?",
        "pron": "veer duu dı valınTİİR hev tu KEri dı BEKpeks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'the volunteer' 3. tekil şahıs olduğu için 'do' yerine 'does' yardımcı fiili kullanılmalıdır."
      },
      {
        "en": "Where must the volunteer to carry the backpacks?",
        "pron": "veer mast dı valınTİİR tu KEri dı BEKpeks",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra asla 'to' getirilmez ('must the volunteer carry')."
      }
    ],
    "expTR": "3. tekil şahıs öznelerle yer soran zorunluluk cümlelerinde 'Where + does + tekil özne + have to + V1?' kalıbı kullanılır.",
    "expEN": "Use 'Where + does + singular subject + have to + base verb?' for third-person singular location obligations.",
    "expUA": "Для запитання про місце обов'язку в 3-й особі однини вживається 'Where + does + підмет + have to + V1?'."
  },
  {
    "level": "B1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Geçmiş Zaman İş Zorunluluğu (had to)",
    "tr": "Patronum bir bağlantı sorunu yüzünden toplantıyı iptal etmek zorunda kaldı.",
    "ua": "Мій бос му́сив скасува́ти зу́стріч че́рез пробле́му зі з'єдна́нням.",
    "uaPron": "miy bos MUsıv skasuVAtı ZUStriç ÇErez probLEmu zi zyedNANnyam",
    "correctIndex": 0,
    "options": [
      {
        "en": "My boss had to cancel the meeting because of a connection problem.",
        "pron": "may boos hed tu KENsıl dı Mİİting biKOZ ov ı kıNEKşın PRAblım",
        "tag": "Obligation (had to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "My boss must cancel the meeting because of a connection problem.",
        "pron": "may boos mast KENsıl dı Mİİting biKOZ ov ı kıNEKşın PRAblım",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle geçmişte tamamlanmış bir mecburiyeti ('zorunda kaldı') anlattığı için 'must' yerine 'had to' kullanılmalıdır."
      },
      {
        "en": "My boss musted cancel the meeting because of a connection problem.",
        "pron": "may boos MAStıd KENsıl dı Mİİting biKOZ ov ı kıNEKşın PRAblım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinin '-ed' almış geçmiş hali yoktur ('musted' yanlıştır); geçmişte 'had to' kullanılır."
      },
      {
        "en": "My boss had cancel the meeting because of a connection problem.",
        "pron": "may boos hed KENsıl dı Mİİting biKOZ ov ı kıNEKşın PRAblım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' zorunluluk anlamında 'to' olmadan kullanılmaz; 'had to cancel' olmalıdır."
      },
      {
        "en": "My boss didn't have to cancel the meeting because of a connection problem.",
        "pron": "may boos Dİdınt hev tu KENsıl dı Mİİting biKOZ ov ı kıNEKşın PRAblım",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'didn't have to' iptal etmek zorunda kalmadı anlamı verir; olumlu geçmiş zorunluluk için 'had to' gerekir."
      }
    ],
    "expTR": "Geçmişteki bir teknik aksaklık nedeniyle oluşan mecburiyeti anlatırken 'had to + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'had to + base verb' to describe a past obligation caused by a technical problem.",
    "expUA": "Для опису обов'язку в минулому через технічну проблему вживається 'had to + початкова форма дієслова'."
  },
  {
    "level": "B1",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Finansal Güvenlik Yasağı (mustn't)",
    "tr": "Müdür şirketin banka hesabını veya kredi kartını paylaşmamalıdır (yasaktır).",
    "ua": "Ме́неджеру заборо́нено діли́тися ба́нківським раху́нком або́ креди́тною ка́рткою компа́нії.",
    "uaPron": "MEnejeru zaboROneno diLItısya BANkivskım raHUNkom aBO kreDITnoyu KARTkoyu komPAniyi",
    "correctIndex": 4,
    "options": [
      {
        "en": "The manager doesn't have to share the company's bank account or credit card.",
        "pron": "dı MEnıcır DAzınt hev tu şeer dı KAMpıniz benk ıKAUNT oor KREdıt kaard",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't have to' paylaşmak zorunda değil anlamı verir; güvenlik yasağı için 'mustn't' kullanılmalıdır."
      },
      {
        "en": "The manager mustn't to share the company's bank account or credit card.",
        "pron": "dı MEnıcır MASınt tu şeer dı KAMpıniz benk ıKAUNT oor KREdıt kaard",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't share')."
      },
      {
        "en": "The manager mustn't shares the company's bank account or credit card.",
        "pron": "dı MEnıcır MASınt şeerz dı KAMpıniz benk ıKAUNT oor KREdıt kaard",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında fiil yalın ('share') kalır, '-s' almaz."
      },
      {
        "en": "The manager must share the company's bank account or credit card.",
        "pron": "dı MEnıcır mast şeer dı KAMpıniz benk ıKAUNT oor KREdıt kaard",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu 'must' paylaşmayı emreder; cümle gizlilik ve güvenlik yasağı bildirmektedir."
      },
      {
        "en": "The manager mustn't share the company's bank account or credit card.",
        "pron": "dı MEnıcır MASınt şeer dı KAMpıniz benk ıKAUNT oor KREdıt kaard",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      }
    ],
    "expTR": "Kurumsal gizlilik ve güvenlik yasaklarında 'mustn't + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'mustn't + base verb' for strict corporate security prohibitions.",
    "expUA": "Для суворих корпоративних заборон безпеки вживається 'mustn't + початкова форма дієслова'."
  },
  {
    "level": "B1",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Hava Durumu ve Gereksizlik (don't have to)",
    "tr": "Hava iyileştiği için şemsiye ödünç almak zorunda değiliz.",
    "ua": "Нам не обов'язко́во позича́ти парасо́льку, бо пого́да покра́щується.",
    "uaPron": "nam ne obovyazKOvo pozıÇAtı paraSOLku, bo poHOda pokRAşçuyetsya",
    "correctIndex": 1,
    "options": [
      {
        "en": "We mustn't borrow an umbrella because the weather is improving.",
        "pron": "vii MASınt BArou en amBREla biKOZ dı VEdır iz imPRUUving",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' şemsiye ödünç almanın yasak olduğunu söyler; oysa cümle sadece buna gerek olmadığını belirtiyor."
      },
      {
        "en": "We don't have to borrow an umbrella because the weather is improving.",
        "pron": "vii dount hev tu BArou en amBREla biKOZ dı VEdır iz imPRUUving",
        "tag": "No Obligation (don't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "We haven't to borrow an umbrella because the weather is improving.",
        "pron": "vii HEvınt tu BArou en amBREla biKOZ dı VEdır iz imPRUUving",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'haven't to' ile değil 'don't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "We don't have borrow an umbrella because the weather is improving.",
        "pron": "vii dount hev BArou en amBREla biKOZ dı VEdır iz imPRUUving",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have' sonrasında mutlaka 'to' ('don't have to borrow') bulunmalıdır."
      },
      {
        "en": "We doesn't have to borrow an umbrella because the weather is improving.",
        "pron": "vii DAzınt hev tu BArou en amBREla biKOZ dı VEdır iz imPRUUving",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'We' öznesi ile 'doesn't' değil 'don't have to' kullanılır."
      }
    ],
    "expTR": "Koşullar düzeldiği için bir şeye gerek kalmadığını anlatırken 'don't have to + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'don't have to + base verb' when changing conditions make an action unnecessary.",
    "expUA": "Коли зміна умов робить дію непотрібною, вживається 'don't have to + початкова форма дієслова'."
  },
  {
    "level": "B1",
    "sentenceType": "ADVICE",
    "category": "Advice - Gelecek ve Hedef Wh- Tavsiye Sorusu (How should)",
    "tr": "Gençler geleceklerini nasıl planlamalı ve hedeflerine nasıl ulaşmalıdır?",
    "ua": "Як мо́лоді ва́рто плану́вати своє́ майбу́тнє та досяга́ти своїх ці́лей?",
    "uaPron": "yak MOlodi VARto planuVAtı svoYE mayBUTnye ta dosyaHAtı svoYİH TSİley",
    "correctIndex": 3,
    "options": [
      {
        "en": "How young people should plan their future and reach their goals?",
        "pron": "hau yang Pİİpıl şud plen deır FYUUçır end riiç deır goulz",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Soru cümlesinde 'should' yardımcı fiili özneden ('young people') önce gelmelidir."
      },
      {
        "en": "How should young people to plan their future and reach their goals?",
        "pron": "hau şud yang Pİİpıl tu plen deır FYUUçır end riiç deır goulz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra asla 'to' getirilmez ('should young people plan')."
      },
      {
        "en": "How do young people should plan their future and reach their goals?",
        "pron": "hau duu yang Pİİpıl şud plen deır FYUUçır end riiç deır goulz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' bir modal fiildir; soru yapılırken 'do / does' yardımcı fiiline ihtiyaç duymaz."
      },
      {
        "en": "How should young people plan their future and reach their goals?",
        "pron": "hau şud yang Pİİpıl plen deır FYUUçır end riiç deır goulz",
        "tag": "Advice (Wh- Soru)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "How should young people planned their future and reached their goals?",
        "pron": "hau şud yang Pİİpıl plend deır FYUUçır end riiçt deır goulz",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra fiiller '-ed' almaz, yalın ('plan and reach') kalır."
      }
    ],
    "expTR": "Yöntem veya yol gösterici tavsiye isterken 'How + should + özne + yalın fiil (V1)?' soru kalıbı kullanılır.",
    "expEN": "Use 'How + should + subject + base verb?' when asking for guidance or advice on methods.",
    "expUA": "Коли запитуємо пораду щодо способу дій, вживається конструкція 'How + should + підмет + V1?'."
  },
  /* ==========================================================================
     PAKET 5 (SORULAR: 61 - 75 | A1: 5, A2: 5, B1: 5)
     Katı Kelime Havuzu Uyumlu • modals-obligation-prohibition-advice-questions.js
     ========================================================================== */
  // --- A1 SORULARI (61 - 65 | Maksimum 7 Kelime, Sadece A1 Havuzu) ---
  {
    "level": "A1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Geçmiş Zaman Zorunluluğu (had to)",
    "tr": "Dün odayı temizlemek zorunda kaldım.",
    "ua": "Учо́ра я му́сив прибра́ти кімна́ту.",
    "uaPron": "uÇOra ya MUsıv prıbRAtı kimNAtu",
    "correctIndex": 3,
    "options": [
      {
        "en": "I must clean the room yesterday.",
        "pron": "ay mast kliin dı ruum YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'yesterday' (dün) geçmiş zaman belirttiği için 'must' yerine geçmiş zorunluluk bildiren 'had to' kullanılmalıdır."
      },
      {
        "en": "I musted clean the room yesterday.",
        "pron": "ay MAStıd kliin dı ruum YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinin '-ed' almış geçmiş hali yoktur ('musted' yanlıştır); geçmişte 'had to' kullanılır."
      },
      {
        "en": "I have to clean the room yesterday.",
        "pron": "ay hev tu kliin dı ruum YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' geniş/şimdiki zaman zorunluluğudur; 'yesterday' ile 'had to' gerekir."
      },
      {
        "en": "I had to clean the room yesterday.",
        "pron": "ay hed tu kliin dı ruum YEStırdey",
        "tag": "Obligation (had to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "I didn't have to clean the room yesterday.",
        "pron": "ay Dİdınt hev tu kliin dı ruum YEStırdey",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'didn't have to' temizlemek zorunda kalmadım anlamı verir; olumlu geçmiş zorunluluk için 'had to' şarttır."
      }
    ],
    "expTR": "Geçmişteki bir mecburiyeti anlatırken tüm öznelerle 'had to + yalın fiil (V1)' kullanılır.",
    "expEN": "To express a past obligation for any subject, use 'had to + base verb'.",
    "expUA": "Для вираження обов'язку в минулому для всіх підметів вживається 'had to + початкова форма дієслова'."
  },
  {
    "level": "A1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Wh- Kişi Zorunluluğu Sorusu (Who has to)",
    "tr": "Bugün pencereyi kim kapatmak zorunda?",
    "ua": "Хто пови́нен зачини́ти вікно́ сього́дні?",
    "uaPron": "hto poVInen zaçıNItı vikNO syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "Who has to close the window today?",
        "pron": "huu hez tu klouz dı VİNdou tıDEY",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "Who have to close the window today?",
        "pron": "huu hev tu klouz dı VİNdou tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Who' özne konumunda 3. tekil şahıs gibi çekimlenir; 'have to' yerine 'has to' kullanılmalıdır."
      },
      {
        "en": "Who must to close the window today?",
        "pron": "huu mast tu klouz dı VİNdou tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra asla 'to' getirilmez ('Who must close')."
      },
      {
        "en": "Who has close the window today?",
        "pron": "huu hez klouz dı VİNdou tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'has' zorunluluk anlamında 'to' olmadan kullanılmaz; 'has to close' olmalıdır."
      },
      {
        "en": "Who does has to close the window today?",
        "pron": "huu daz hez tu klouz dı VİNdou tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Özne soran 'Who' sorularında araya 'does' yardımcı fiili girmez ('Who has to close')."
      }
    ],
    "expTR": "İşi kimin yapmak zorunda olduğunu sorarken 'Who + has to + yalın fiil (V1)?' kalıbı kullanılır.",
    "expEN": "When asking who is obligated to do something, use 'Who + has to + base verb?'.",
    "expUA": "Коли запитуємо, хто повинен виконати дію, вживається 'Who + has to + початкова форма дієслова?'."
  },
  {
    "level": "A1",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Evcil Hayvan Yasağı (mustn't)",
    "tr": "Kedi çayı içmemelidir (yasaktır).",
    "ua": "Ко́тові заборо́нено пи́ти чай.",
    "uaPron": "KOtovi zaboROneno PItı çay",
    "correctIndex": 2,
    "options": [
      {
        "en": "The cat doesn't have to drink the tea.",
        "pron": "dı ket DAzınt hev tu drink dı tii",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't have to' içmek zorunda değil anlamı verir; kesin yasak için 'mustn't' kullanılmalıdır."
      },
      {
        "en": "The cat mustn't to drink the tea.",
        "pron": "dı ket MASınt tu drink dı tii",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't drink')."
      },
      {
        "en": "The cat mustn't drink the tea.",
        "pron": "dı ket MASınt drink dı tii",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "The cat mustn't drinks the tea.",
        "pron": "dı ket MASınt drinks dı tii",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında fiil yalın ('drink') kalır, '-s' almaz."
      },
      {
        "en": "The cat mustn't drinking the tea.",
        "pron": "dı ket MASınt DRİNking dı tii",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra fiil '-ing' almaz, yalın ('drink') olmalıdır."
      }
    ],
    "expTR": "Kesin yasaklarda tüm öznelerle 'mustn't + yalın fiil (V1)' kullanılır; 'to' veya fiil eki almaz.",
    "expEN": "For strict prohibitions, use 'mustn't + base verb' without 'to' or verb endings.",
    "expUA": "Для суворих заборон вживається 'mustn't + початкова форма дієслова' без частки 'to'."
  },
  {
    "level": "A1",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Gereksizlik Durumu (don't have to)",
    "tr": "Bugün şehre yürümek zorunda değiliz.",
    "ua": "Нам не обов'язко́во йти пі́шки в мі́сто сього́дні.",
    "uaPron": "nam ne obovyazKOvo ytı PİŞkı v MİSto syoHODni",
    "correctIndex": 4,
    "options": [
      {
        "en": "We mustn't walk to the city today.",
        "pron": "vii MASınt vook tu dı Sİti tıDEY",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' yürümek yasak anlamı verir; oysa cümle sadece yürümek zorunda olmadığımızı belirtiyor."
      },
      {
        "en": "We haven't to walk to the city today.",
        "pron": "vii HEvınt tu vook tu dı Sİti tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'haven't to' ile değil 'don't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "We don't have walk to the city today.",
        "pron": "vii dount hev vook tu dı Sİti tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have' sonrasında mutlaka 'to' ('don't have to walk') bulunmalıdır."
      },
      {
        "en": "We doesn't have to walk to the city today.",
        "pron": "vii DAzınt hev tu vook tu dı Sİti tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'We' çoğul öznesi ile 'doesn't' değil 'don't have to' kullanılır."
      },
      {
        "en": "We don't have to walk to the city today.",
        "pron": "vii dount hev tu vook tu dı Sİti tıDEY",
        "tag": "No Obligation (don't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      }
    ],
    "expTR": "Bir işi yapma zorunluluğu yoksa 'don't have to + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "When there is no obligation to do something, use 'don't have to + base verb'.",
    "expUA": "Коли немає обов'язку щось робити, вживається конструкція 'don't have to + початкова форма дієслова'."
  },
  {
    "level": "A1",
    "sentenceType": "ADVICE",
    "category": "Advice - Günlük Beslenme Tavsiyesi (should)",
    "tr": "Sabahları bir elma yemelisin.",
    "ua": "Тобі́ ва́рто з'ї́сти я́блуко вра́нці.",
    "uaPron": "toBİ VARto ZYİStı YAbluko VRANtsi",
    "correctIndex": 1,
    "options": [
      {
        "en": "You should to eat an apple in the morning.",
        "pron": "yuu şud tu iit en Epıl in dı MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra asla 'to' gelmez ('should eat')."
      },
      {
        "en": "You should eat an apple in the morning.",
        "pron": "yuu şud iit en Epıl in dı MOORning",
        "tag": "Advice (should)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "You should eats an apple in the morning.",
        "pron": "yuu şud iits en Epıl in dı MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' sonrasında gelen fiile '-s' takısı eklenmez."
      },
      {
        "en": "You mustn't eat an apple in the morning.",
        "pron": "yuu MASınt iit en Epıl in dı MOORning",
        "tag": "Zıt Kip Çeldiricisi",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' elma yemeyi yasaklar; oysa cümle sağlıklı bir tavsiye vermektedir."
      },
      {
        "en": "You should eating an apple in the morning.",
        "pron": "yuu şud İİting en Epıl in dı MOORning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra fiil '-ing' almaz, yalın ('eat') kalır."
      }
    ],
    "expTR": "Sağlıklı alışkanlık önerilerinde 'should + yalın fiil (V1)' kullanılır; 'to' veya fiil eki almaz.",
    "expEN": "Use 'should + base verb' for healthy habit suggestions without 'to' or verb endings.",
    "expUA": "Для корисних порад вживається 'should + початкова форма дієслова' без частки 'to'."
  },
  // --- A2 SORULARI (66 - 70 | A1 + A2 Havuzu) ---
  {
    "level": "A2",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - İletişim ve İş Kuralı (must)",
    "tr": "Herkes tatilden önce mesajları anlamalı ve cevaplamalıdır.",
    "ua": "Усі́ повинні́ зрозумі́ти та відповісти́ на повідо́млення пе́ред відпу́сткою.",
    "uaPron": "uSİ poVINni zrozuMİtı ta vidpovisTI na poviDOMlennya PEred vidPUSTkoyu",
    "correctIndex": 4,
    "options": [
      {
        "en": "Everybody must to understand and answer the messages before the holiday.",
        "pron": "EVribadi mast tu andırSTEND end ENsır dı MEsıcız biFOOR dı HAlıdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra asla 'to' getirilmez ('must understand and answer')."
      },
      {
        "en": "Everybody must understands and answers the messages before the holiday.",
        "pron": "EVribadi mast andırSTENDZ end ENsırz dı MEsıcız biFOOR dı HAlıdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Everybody' tekil olsa da 'must' sonrasında gelen fiiller '-s' almaz, yalın kalır."
      },
      {
        "en": "Everybody doesn't have to understand and answer the messages before the holiday.",
        "pron": "EVribadi DAzınt hev tu andırSTEND end ENsır dı MEsıcız biFOOR dı HAlıdey",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't have to' zorunluluk olmadığını söyler; oysa cümle gereklilik bildirmektedir."
      },
      {
        "en": "Everybody must understanding and answering the messages before the holiday.",
        "pron": "EVribadi mast andırSTENding end ENsıring dı MEsıcız biFOOR dı HAlıdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra fiiller '-ing' almaz, yalın kalır."
      },
      {
        "en": "Everybody must understand and answer the messages before the holiday.",
        "pron": "EVribadi mast andırSTEND end ENsır dı MEsıcız biFOOR dı HAlıdey",
        "tag": "Obligation (must)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      }
    ],
    "expTR": "'must' kipinden sonra 'and' ile bağlanan her iki fiil de yalın halde ('understand and answer') kullanılır.",
    "expEN": "Both verbs joined by 'and' after 'must' remain in their base form ('understand and answer').",
    "expUA": "Обидва дієслова, з'єднані сполучником 'and' після 'must', вживаються в початковій формі."
  },
  {
    "level": "A2",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Wh- Kişi Zorunluluğu Sorusu (Who has to)",
    "tr": "Restoranda yemeği kim sipariş etmek zorunda?",
    "ua": "Хто пови́нен замо́вити ї́жу в рестора́ні?",
    "uaPron": "hto poVInen zaMOvıtı Yİju v restoRAni",
    "correctIndex": 2,
    "options": [
      {
        "en": "Who have to order the food at the restaurant?",
        "pron": "huu hev tu OORdır dı fuud et dı REstırant",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Who' özne konumunda 3. tekil şahıs gibi çekimlenir; 'have to' yerine 'has to' kullanılmalıdır."
      },
      {
        "en": "Who must to order the food at the restaurant?",
        "pron": "huu mast tu OORdır dı fuud et dı REstırant",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra asla 'to' getirilmez ('Who must order')."
      },
      {
        "en": "Who has to order the food at the restaurant?",
        "pron": "huu hez tu OORdır dı fuud et dı REstırant",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "Who does has to order the food at the restaurant?",
        "pron": "huu daz hez tu OORdır dı fuud et dı REstırant",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Özne soran 'Who' sorularında araya 'does' yardımcı fiili girmez."
      },
      {
        "en": "Who has order the food at the restaurant?",
        "pron": "huu hez OORdır dı fuud et dı REstırant",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'has' zorunluluk anlamında 'to' olmadan kullanılmaz; 'has to order' olmalıdır."
      }
    ],
    "expTR": "Sorumluluğun kimde olduğunu sorarken 'Who + has to + yalın fiil (V1)?' soru yapısı kullanılır.",
    "expEN": "Use 'Who + has to + base verb?' when asking who is responsible for an action.",
    "expUA": "Коли запитуємо, хто відповідальний за дію, вживається 'Who + has to + початкова форма дієслова?'."
  },
  {
    "level": "A2",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Restoran ve Hizmet Kuralı (mustn't)",
    "tr": "Garson restoranda sıcak yemeği düşürmemeli veya kaybetmemelidir (kesinlikle yapmamalı).",
    "ua": "Офіціа́нт не пови́нен загуби́ти замо́влення в рестора́ні.",
    "uaPron": "ofitsiANT ne poVInen zahuBItı zaMOVlennya v restoRAni",
    "correctIndex": 0,
    "options": [
      {
        "en": "The waiter mustn't lose the guest's order at the restaurant.",
        "pron": "dı VEYtır MASınt luuz dı gests OORdır et dı REstırant",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "The waiter doesn't have to lose the guest's order at the restaurant.",
        "pron": "dı VEYtır DAzınt hev tu luuz dı gests OORdır et dı REstırant",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't have to' kaybetmek zorunda değil anlamı verir; kesin kural ve uyarı için 'mustn't' gerekir."
      },
      {
        "en": "The waiter mustn't to lose the guest's order at the restaurant.",
        "pron": "dı VEYtır MASınt tu luuz dı gests OORdır et dı REstırant",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't lose')."
      },
      {
        "en": "The waiter mustn't loses the guest's order at the restaurant.",
        "pron": "dı VEYtır MASınt LUUzız dı gests OORdır et dı REstırant",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında fiil yalın ('lose') kalır, '-s' almaz."
      },
      {
        "en": "The waiter mustn't lost the guest's order at the restaurant.",
        "pron": "dı VEYtır MASınt lost dı gests OORdır et dı REstırant",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra fiilin geçmiş hali ('lost') değil yalın hali ('lose') kullanılır."
      }
    ],
    "expTR": "İş yerinde kesinlikle yapılmaması gereken hatalar için 'mustn't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'mustn't + base verb' for strict rules against making critical mistakes at work.",
    "expUA": "Для суворих правил щодо недопущення помилок на роботі вживається 'mustn't + V1'."
  },
  {
    "level": "A2",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Tatil ve Gereksizlik (don't have to)",
    "tr": "Anne babam tatilde mektup yazmak zorunda değil.",
    "ua": "Мої́м батька́м не обов'язко́во писа́ти листи́ на відпочи́нку.",
    "uaPron": "moYİM batKAM ne obovyazKOvo pıSAtı lısTI na vidpoÇINku",
    "correctIndex": 3,
    "options": [
      {
        "en": "My parents mustn't write letters on vacation.",
        "pron": "may PEIrınts MASınt rayt LEtırz on veyKEYşın",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' mektup yazmanın yasak olduğunu söyler; oysa cümle sadece zorunluluk olmadığını belirtiyor."
      },
      {
        "en": "My parents haven't to write letters on vacation.",
        "pron": "may PEIrınts HEvınt tu rayt LEtırz on veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'haven't to' ile değil 'don't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "My parents doesn't have to write letters on vacation.",
        "pron": "may PEIrınts DAzınt hev tu rayt LEtırz on veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'My parents' çoğul özne olduğu için 'doesn't' yerine 'don't have to' kullanılmalıdır."
      },
      {
        "en": "My parents don't have to write letters on vacation.",
        "pron": "may PEIrınts dount hev tu rayt LEtırz on veyKEYşın",
        "tag": "No Obligation (don't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "My parents don't have write letters on vacation.",
        "pron": "may PEIrınts dount hev rayt LEtırz on veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have' sonrasında mutlaka 'to' ('don't have to write') bulunmalıdır."
      }
    ],
    "expTR": "Çoğul öznelerde bir eylemin isteğe bağlı olduğunu anlatmak için 'don't have to + V1' kullanılır.",
    "expEN": "With plural subjects, use 'don't have to + base verb' when an action is optional.",
    "expUA": "З підметами у множині для вираження необов'язковості вживається 'don't have to + V1'."
  },
  {
    "level": "A2",
    "sentenceType": "ADVICE",
    "category": "Advice - Olumsuz İletişim Tavsiyesi (shouldn't)",
    "tr": "Derste arkadaşlarına mesaj atmamalısın.",
    "ua": "Тобі́ не ва́рто писа́ти повідо́млення дру́зям на уро́ці.",
    "uaPron": "toBİ ne VARto pıSAtı poviDOMlennya DRUzyam na uROtsi",
    "correctIndex": 1,
    "options": [
      {
        "en": "You shouldn't to text your friends in class.",
        "pron": "yuu ŞUdınt tu tekst yor frendz in kles",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'shouldn't' kipinden sonra asla 'to' getirilmez ('shouldn't text')."
      },
      {
        "en": "You shouldn't text your friends in class.",
        "pron": "yuu ŞUdınt tekst yor frendz in kles",
        "tag": "Advice (shouldn't)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "You don't have to text your friends in class.",
        "pron": "yuu dount hev tu tekst yor frendz in kles",
        "tag": "Anlam Farkı",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' mesaj atmak zorunda değilsin anlamı verir; burada doğru davranışı öneren tavsiye ('shouldn't') vardır."
      },
      {
        "en": "You shouldn't texts your friends in class.",
        "pron": "yuu ŞUdınt teksts yor frendz in kles",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'shouldn't' sonrasında fiil yalın ('text') kalır, '-s' almaz."
      },
      {
        "en": "You should text your friends in class.",
        "pron": "yuu şud tekst yor frendz in kles",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu 'should' derste mesaj atmayı tavsiye eder; oysa cümle olumsuz tavsiye vermektedir."
      }
    ],
    "expTR": "Yapılmaması önerilen davranışlar için 'shouldn't + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'shouldn't + base verb' to advise against inappropriate actions.",
    "expUA": "Щоб порадити не робити чогось недоречного, вживається 'shouldn't + V1'."
  },
  // --- B1 SORULARI (71 - 75 | A1 + A2 + B1 Havuzu) ---
  {
    "level": "B1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Wh- Sözleşme ve Karar Sorusu (When do ... have to)",
    "tr": "Ortaklar sözleşme ve hedef üzerinde ne zaman anlaşmak zorunda?",
    "ua": "Коли́ партне́ри повинні́ пого́дити контра́кт і ціль?",
    "uaPron": "koLI partNErı poVINni poHOdıtı konTRAKT i tsil",
    "correctIndex": 4,
    "options": [
      {
        "en": "When have the partners to agree on the contract and goal?",
        "pron": "ven hev dı PAARTnırz tu ıGRİİ on dı KANtrekt end goul",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' soru yapılırken özneden önce 'do' yardımcı fiili gelmelidir ('When do the partners have to')."
      },
      {
        "en": "When does the partners have to agree on the contract and goal?",
        "pron": "ven daz dı PAARTnırz hev tu ıGRİİ on dı KANtrekt end goul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'the partners' çoğul özne olduğu için 'does' yerine 'do' yardımcı fiili kullanılmalıdır."
      },
      {
        "en": "When do the partners must agree on the contract and goal?",
        "pron": "ven duu dı PAARTnırz mast ıGRİİ on dı KANtrekt end goul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipi 'do' yardımcı fiiliyle birlikte kullanılmaz."
      },
      {
        "en": "When do the partners have agree on the contract and goal?",
        "pron": "ven duu dı PAARTnırz hev ıGRİİ on dı KANtrekt end goul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' zorunluluk anlamında 'to' olmadan kullanılmaz; 'have to agree' olmalıdır."
      },
      {
        "en": "When do the partners have to agree on the contract and goal?",
        "pron": "ven duu dı PAARTnırz hev tu ıGRİİ on dı KANtrekt end goul",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      }
    ],
    "expTR": "İş ortaklarının karar süresini sorarken 'When + do + çoğul özne + have to + yalın fiil (V1)?' dizilimi kullanılır.",
    "expEN": "Use 'When + do + plural subject + have to + base verb?' when asking about agreement deadlines.",
    "expUA": "Для запитання про термін узгодження в множині вживається 'When + do + підмет + have to + V1?'."
  },
  {
    "level": "B1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Geçmiş Zaman Acil Durum Zorunluluğu (had to)",
    "tr": "İtfaiyeci dün binada el feneri ve pil aramak zorunda kaldı.",
    "ua": "Поже́жник учо́ра му́сив шука́ти ліхта́рик і батаре́йку в буді́влі.",
    "uaPron": "poJEJnık uÇOra MUsıv şuKAtı lihTArık i bataREYku v buDİVli",
    "correctIndex": 1,
    "options": [
      {
        "en": "The firefighter must search for a flashlight and battery in the building yesterday.",
        "pron": "dı FAYırfaytır mast sörç for ı FLEŞlayt end BEtıri in dı BİLding YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'yesterday' (dün) geçmiş zaman belirttiği için 'must' yerine geçmiş zorunluluk bildiren 'had to' kullanılmalıdır."
      },
      {
        "en": "The firefighter had to search for a flashlight and battery in the building yesterday.",
        "pron": "dı FAYırfaytır hed tu sörç for ı FLEŞlayt end BEtıri in dı BİLding YEStırdey",
        "tag": "Obligation (had to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "The firefighter musted search for a flashlight and battery in the building yesterday.",
        "pron": "dı FAYırfaytır MAStıd sörç for ı FLEŞlayt end BEtıri in dı BİLding YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinin '-ed' almış geçmiş hali yoktur ('musted' yanlıştır); geçmişte 'had to' kullanılır."
      },
      {
        "en": "The firefighter has to search for a flashlight and battery in the building yesterday.",
        "pron": "dı FAYırfaytır hez tu sörç for ı FLEŞlayt end BEtıri in dı BİLding YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'has to' şimdiki/geniş zaman zorunluluğudur; 'yesterday' ile 'had to' gerekir."
      },
      {
        "en": "The firefighter didn't have to search for a flashlight and battery in the building yesterday.",
        "pron": "dı FAYırfaytır Dİdınt hev tu sörç for ı FLEŞlayt end BEtıri in dı BİLding YEStırdey",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'didn't have to' aramak zorunda kalmadı anlamı verir; olumlu geçmiş zorunluluk için 'had to' şarttır."
      }
    ],
    "expTR": "Geçmişteki bir görev zorunluluğunu anlatırken 'had to + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'had to + base verb' to express a past duty or emergency obligation.",
    "expUA": "Для вираження службового обов'язку в минулому вживається 'had to + початкова форма дієслова'."
  },
  {
    "level": "B1",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Spor Müsabakası ve Güvenlik Yasağı (mustn't)",
    "tr": "Yolcular stadyumda koşu pistini geçmemelidir (kesinlikle yasaktır).",
    "ua": "Пасажи́рам заборо́нено перетина́ти бігову́ дорі́жку на стадіо́ні.",
    "uaPron": "pasaJIram zaboROneno peretıNAtı bihoVU doRİJku na stadiOni",
    "correctIndex": 3,
    "options": [
      {
        "en": "The passengers don't have to cross the running track at the stadium.",
        "pron": "dı PEsıncırz dount hev tu kroos dı RAning trek et dı STEYdiım",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' geçmek zorunda değiller anlamı verir; güvenlik yasağı için 'mustn't' kullanılmalıdır."
      },
      {
        "en": "The passengers mustn't to cross the running track at the stadium.",
        "pron": "dı PEsıncırz MASınt tu kroos dı RAning trek et dı STEYdiım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't cross')."
      },
      {
        "en": "The passengers mustn't crossing the running track at the stadium.",
        "pron": "dı PEsıncırz MASınt KROOsing dı RAning trek et dı STEYdiım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında fiil '-ing' almaz, yalın ('cross') kalır."
      },
      {
        "en": "The passengers mustn't cross the running track at the stadium.",
        "pron": "dı PEsıncırz MASınt kroos dı RAning trek et dı STEYdiım",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "The passengers must cross the running track at the stadium.",
        "pron": "dı PEsıncırz mast kroos dı RAning trek et dı STEYdiım",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu 'must' geçmeyi zorunlu kılar; oysa cümle güvenlik yasağı bildirmektedir."
      }
    ],
    "expTR": "Stadyum ve spor alanlarındaki katı güvenlik yasaklarında 'mustn't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'mustn't + base verb' for strict safety prohibitions in stadiums and sports venues.",
    "expUA": "Для суворих заборон безпеки на стадіонах вживається 'mustn't + початкова форма дієслова'."
  },
  {
    "level": "B1",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - İş Ortamı Gereksizliği (doesn't have to)",
    "tr": "Akrabam bugün şehir merkezinde bir iş aramak zorunda değil.",
    "ua": "Моє́му ро́дичеві не обов'язко́во шука́ти робо́ту в це́нтрі мі́ста сього́дні.",
    "uaPron": "moYEmu ROdıçevi ne obovyazKOvo şuKAtı roBOtu v TSENtri MİSta syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "My relative doesn't have to look for a job downtown today.",
        "pron": "may RElıtıv DAzınt hev tu luk for ı cab daunTAUN tıDEY",
        "tag": "No Obligation (doesn't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "My relative mustn't look for a job downtown today.",
        "pron": "may RElıtıv MASınt luk for ı cab daunTAUN tıDEY",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' iş aramasının yasak olduğunu söyler; oysa cümle sadece zorunluluk olmadığını belirtiyor."
      },
      {
        "en": "My relative don't have to look for a job downtown today.",
        "pron": "may RElıtıv dount hev tu luk for ı cab daunTAUN tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'My relative' 3. tekil şahıs olduğu için 'don't' yerine 'doesn't have to' kullanılmalıdır."
      },
      {
        "en": "My relative hasn't to look for a job downtown today.",
        "pron": "may RElıtıv HEzınt tu luk for ı cab daunTAUN tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'hasn't to' ile değil 'doesn't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "My relative doesn't has to look for a job downtown today.",
        "pron": "may RElıtıv DAzınt hez tu luk for ı cab daunTAUN tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't' yardımcı fiilinden sonra 'has' değil yalın hali olan 'have to' gelir."
      }
    ],
    "expTR": "3. tekil şahıslarda zorunluluk olmadığını anlatırken 'doesn't have to + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "With third-person singular subjects, use 'doesn't have to + base verb' to show lack of obligation.",
    "expUA": "З підметами 3-ї особи однини для вираження відсутності обов'язку вживається 'doesn't have to + V1'."
  },
  {
    "level": "B1",
    "sentenceType": "ADVICE",
    "category": "Advice - İşbirliği ve Destek Tavsiyesi (should)",
    "tr": "Takım arkadaşlarımızı desteklemeli ve deneyimlerimizi paylaşmalıyız.",
    "ua": "Нам ва́рто підтри́мувати на́ших това́ришів по кома́нді та діли́тися на́шим до́свідом.",
    "uaPron": "nam VARto pidTRImuvatı NAşıh toVArişiv po koMANdi ta diLItısya NAşım DOSvidom",
    "correctIndex": 2,
    "options": [
      {
        "en": "We should to support our teammates and share our experience.",
        "pron": "vii şud tu sıPOORT aur TİİMmeyts end şeer aur ikSPİİriıns",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra asla 'to' getirilmez ('should support and share')."
      },
      {
        "en": "We mustn't support our teammates and share our experience.",
        "pron": "vii MASınt sıPOORT aur TİİMmeyts end şeer aur ikSPİİriıns",
        "tag": "Zıt Kip Çeldiricisi",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' desteklemeyi yasaklar; oysa cümle yapıcı bir tavsiye vermektedir."
      },
      {
        "en": "We should support our teammates and share our experience.",
        "pron": "vii şud sıPOORT aur TİİMmeyts end şeer aur ikSPİİriıns",
        "tag": "Advice (should)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "We should supported our teammates and shared our experience.",
        "pron": "vii şud sıPOORtıd aur TİİMmeyts end şeerd aur ikSPİİriıns",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' sonrasında fiiller '-ed' almaz, yalın ('support and share') kalır."
      },
      {
        "en": "We should supporting our teammates and sharing our experience.",
        "pron": "vii şud sıPOORting aur TİİMmeyts end ŞEring aur ikSPİİriıns",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra fiiller '-ing' almaz, yalın kalır."
      }
    ],
    "expTR": "Olumlu takım tavsiyelerinde 'should' kipinden sonra 'and' ile bağlanan tüm fiiller yalın ('support and share') kullanılır.",
    "expEN": "In positive teamwork advice, all verbs joined by 'and' after 'should' remain in their base form.",
    "expUA": "У позитивних порадах усі дієслова, з'єднані сполучником 'and' після 'should', вживаються в початковій формі."
  },
  /* ==========================================================================
     PAKET 6 (SORULAR: 76 - 90 | A1: 5, A2: 5, B1: 5)
     Katı Kelime Havuzu Uyumlu • modals-obligation-prohibition-advice-questions.js
     ========================================================================== */
  // --- A1 SORULARI (76 - 80 | Maksimum 7 Kelime, Sadece A1 Havuzu) ---
  {
    "level": "A1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Wh- Nesne Zorunluluğu Sorusu (What does ... have to)",
    "tr": "O bugün ne yazmak zorunda?",
    "ua": "Що він пови́нен написа́ти сього́дні?",
    "uaPron": "şço vin poVInen napıSAtı syoHODni",
    "correctIndex": 2,
    "options": [
      {
        "en": "What has he to write today?",
        "pron": "vat hez hii tu rayt tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' yapısı soru yapılırken özneden önce 'does' yardımcı fiili gelmelidir ('What does he have to')."
      },
      {
        "en": "What does he has to write today?",
        "pron": "vat daz hii hez tu rayt tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'does' yardımcı fiili kullanıldığında devamında 'has to' değil yalın hali olan 'have to' gelir."
      },
      {
        "en": "What does he have to write today?",
        "pron": "vat daz hii hev tu rayt tıDEY",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "What do he have to write today?",
        "pron": "vat duu hii hev tu rayt tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'he' 3. tekil şahıs olduğu için 'do' yerine 'does' yardımcı fiili kullanılmalıdır."
      },
      {
        "en": "What must he to write today?",
        "pron": "vat mast hii tu rayt tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra asla 'to' getirilmez ('What must he write')."
      }
    ],
    "expTR": "3. tekil şahıslarla nesne sorusu sorarken 'What + does + tekil özne + have to + yalın fiil (V1)?' dizilimi kullanılır.",
    "expEN": "To ask a 'What' question with a third-person singular subject, use 'What + does + subject + have to + base verb?'.",
    "expUA": "Для питання зі словом 'What' для 3-ї особи однини вживайте 'What + does + підмет + have to + V1?'."
  },
  {
    "level": "A1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Mesleki Gereklilik (must)",
    "tr": "Doktor bugün çocuğu görmelidir.",
    "ua": "Лі́кар пови́нен огля́нути дити́ну сього́дні.",
    "uaPron": "Lİkar poVInen ohLYAnutı dıTInu syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "The doctor must see the child today.",
        "pron": "dı DAKtır mast sii dı çayld tıDEY",
        "tag": "Obligation (must)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "The doctor must to see the child today.",
        "pron": "dı DAKtır mast tu sii dı çayld tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra asla 'to' getirilmez; doğru kullanım 'must see' şeklindedir."
      },
      {
        "en": "The doctor must sees the child today.",
        "pron": "dı DAKtır mast siiz dı çayld tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'The doctor' tekil olsa da 'must' sonrasında gelen fiile '-s' takısı eklenmez."
      },
      {
        "en": "The doctor doesn't have to see the child today.",
        "pron": "dı DAKtır DAzınt hev tu sii dı çayld tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't have to' görmek zorunda değil anlamı verir; cümle gereklilik bildirmektedir."
      },
      {
        "en": "The doctor must seeing the child today.",
        "pron": "dı DAKtır mast Sİİing dı çayld tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra fiil '-ing' almaz, yalın ('see') kalır."
      }
    ],
    "expTR": "Acil veya güçlü gerekliliklerde 'must + yalın fiil (V1)' kullanılır; 'to' veya fiil eki almaz.",
    "expEN": "Use 'must + base verb' for urgent or strong obligations without 'to' or verb endings.",
    "expUA": "Для нагальних або сильних обов'язків вживається 'must + початкова форма дієслова' без 'to'."
  },
  {
    "level": "A1",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Ev İçi Güvenlik Yasağı (mustn't)",
    "tr": "Sandalyenin üstünde ayakta durmamalıyız (yasaktır).",
    "ua": "Нам заборо́нено стоя́ти на стільці́.",
    "uaPron": "nam zaboROneno stoYAtı na stilTSİ",
    "correctIndex": 4,
    "options": [
      {
        "en": "We don't have to stand on the chair.",
        "pron": "vii dount hev tu stend on dı çeer",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' durmak zorunda değiliz anlamı verir; güvenlik yasağı için 'mustn't' kullanılmalıdır."
      },
      {
        "en": "We mustn't to stand on the chair.",
        "pron": "vii MASınt tu stend on dı çeer",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't stand')."
      },
      {
        "en": "We mustn't standing on the chair.",
        "pron": "vii MASınt STENding on dı çeer",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra fiil '-ing' almaz, yalın ('stand') olmalıdır."
      },
      {
        "en": "We must stand on the chair.",
        "pron": "vii mast stend on dı çeer",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu 'must' sandalyeye çıkmayı emreder; cümle yasak bildirmektedir."
      },
      {
        "en": "We mustn't stand on the chair.",
        "pron": "vii MASınt stend on dı çeer",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      }
    ],
    "expTR": "Tehlikeli veya yasak davranışlar için 'mustn't + yalın fiil (V1)' kalıbı kullanılır.",
    "expEN": "Use 'mustn't + base verb' for dangerous or prohibited actions.",
    "expUA": "Для небезпечних або заборонених дій вживається 'mustn't + початкова форма дієслова'."
  },
  {
    "level": "A1",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Alışveriş Gereksizliği (don't have to)",
    "tr": "Onlar bugün ekmek satın almak zorunda değil.",
    "ua": "Їм не обов'язко́во купува́ти хліб сього́дні.",
    "uaPron": "yim ne obovyazKOvo kupuVAtı hlib syoHODni",
    "correctIndex": 1,
    "options": [
      {
        "en": "They mustn't buy bread today.",
        "pron": "dey MASınt bay bred tıDEY",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' ekmek almanın yasak olduğunu söyler; oysa cümle sadece zorunluluk olmadığını belirtiyor."
      },
      {
        "en": "They don't have to buy bread today.",
        "pron": "dey dount hev tu bay bred tıDEY",
        "tag": "No Obligation (don't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "They haven't to buy bread today.",
        "pron": "dey HEvınt tu bay bred tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'haven't to' ile değil 'don't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "They don't have buy bread today.",
        "pron": "dey dount hev bay bred tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have' sonrasında mutlaka 'to' ('don't have to buy') bulunmalıdır."
      },
      {
        "en": "They doesn't have to buy bread today.",
        "pron": "dey DAzınt hev tu bay bred tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'They' çoğul öznesi ile 'doesn't' değil 'don't have to' kullanılır."
      }
    ],
    "expTR": "Çoğul öznelerde bir işi yapma zorunluluğu olmadığını belirtmek için 'don't have to + V1' kullanılır.",
    "expEN": "With plural subjects, use 'don't have to + base verb' when there is no obligation.",
    "expUA": "З підметами у множині для вираження відсутності обов'язку вживається 'don't have to + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "ADVICE",
    "category": "Advice - Sağlıklı Rutin Tavsiyesi (should)",
    "tr": "Kız kardeşim her gün kahvaltı yapmalıdır (yemelidir).",
    "ua": "Мої́й сестрі́ ва́рто сні́дати щодня́.",
    "uaPron": "moYİY sesTRİ VARto SNİdatı şçoDNYA",
    "correctIndex": 3,
    "options": [
      {
        "en": "My sister should to eat breakfast every day.",
        "pron": "may SİStır şud tu iit BREKfıst EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra asla 'to' gelmez ('should eat')."
      },
      {
        "en": "My sister should eats breakfast every day.",
        "pron": "may SİStır şud iits BREKfıst EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'My sister' tekil olsa da 'should' sonrasında fiile '-s' takısı eklenmez."
      },
      {
        "en": "My sister mustn't eat breakfast every day.",
        "pron": "may SİStır MASınt iit BREKfıst EVri dey",
        "tag": "Zıt Kip Çeldiricisi",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kahvaltı yapmayı yasaklar; oysa cümle sağlıklı bir tavsiye vermektedir."
      },
      {
        "en": "My sister should eat breakfast every day.",
        "pron": "may SİStır şud iit BREKfıst EVri dey",
        "tag": "Advice (should)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "My sister should eating breakfast every day.",
        "pron": "may SİStır şud İİting BREKfıst EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra fiil '-ing' almaz, yalın ('eat') kalır."
      }
    ],
    "expTR": "3. tekil şahıslarla olumlu tavsiye verirken 'should + yalın fiil (V1)' kullanılır ve fiil '-s' almaz.",
    "expEN": "With third-person singular subjects, use 'should + base verb' for advice without '-s' or 'to'.",
    "expUA": "З підметами 3-ї особи однини для поради вживається 'should + початкова форма дієслова' без закінчення '-s'."
  },
  // --- A2 SORULARI (81 - 85 | A1 + A2 Havuzu) ---
  {
    "level": "A2",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - İş ve İletişim Zorunluluğu (has to)",
    "tr": "Amcam bugün ofise bir e-posta göndermek zorunda.",
    "ua": "Мій дя́дько пови́нен надісла́ти електро́нний лист в о́фіс сього́дні.",
    "uaPron": "miy DYADko poVInen nadisLAtı elekTRONnıy lıst v Ofis syoHODni",
    "correctIndex": 1,
    "options": [
      {
        "en": "My uncle have to send an email to the office today.",
        "pron": "may ANkıl hev tu send en İİmeyl tu di Ofıs tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "3. tekil şahıs öznelerde ('My uncle') 'have to' değil 'has to' kullanılmalıdır."
      },
      {
        "en": "My uncle has to send an email to the office today.",
        "pron": "may ANkıl hez tu send en İİmeyl tu di Ofıs tıDEY",
        "tag": "Obligation (has to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "My uncle musts send an email to the office today.",
        "pron": "may ANkıl masts send en İİmeyl tu di Ofıs tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipi hiçbir öznede '-s' takısı ('musts') almaz."
      },
      {
        "en": "My uncle doesn't have to send an email to the office today.",
        "pron": "may ANkıl DAzınt hev tu send en İİmeyl tu di Ofıs tıDEY",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't have to' göndermek zorunda değil anlamı verir; cümle olumlu zorunluluk bildirmektedir."
      },
      {
        "en": "My uncle has to sends an email to the office today.",
        "pron": "may ANkıl hez tu sendz en İİmeyl tu di Ofıs tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'has to' kalıbından sonra gelen ana fiil her zaman yalın ('send') kalır, '-s' almaz."
      }
    ],
    "expTR": "'He / She / It' öznelerinde zorunluluk ifade ederken 'has to + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "With third-person singular subjects, use 'has to + base verb' to express obligation.",
    "expUA": "З підметами 3-ї особи однини для вираження обов'язку вживається 'has to + початкова форма дієслова'."
  },
  {
    "level": "A2",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Wh- Buluşma Yeri Zorunluluğu Sorusu (Where do ... have to)",
    "tr": "Bu hafta sonu kuzenimizle nerede buluşmak zorundayız?",
    "ua": "Де ми повинні́ зустрі́тися з на́шим кузе́ном ци́ми вихідни́ми?",
    "uaPron": "de mı poVINni zusTRİtısya z NAşım kuZEnom TSImı vıhidNImı",
    "correctIndex": 3,
    "options": [
      {
        "en": "Where have we to meet our cousin this weekend?",
        "pron": "veer hev vii tu miit aur KAzın dis VİİKend",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' soru yapılırken özneden önce 'do' yardımcı fiili gelmelidir ('Where do we have to')."
      },
      {
        "en": "Where does we have to meet our cousin this weekend?",
        "pron": "veer daz vii hev tu miit aur KAzın dis VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'we' çoğul özne olduğu için 'does' yerine 'do' yardımcı fiili kullanılmalıdır."
      },
      {
        "en": "Where do we must meet our cousin this weekend?",
        "pron": "veer duu vii mast miit aur KAzın dis VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipi 'do' yardımcı fiiliyle birlikte kullanılmaz."
      },
      {
        "en": "Where do we have to meet our cousin this weekend?",
        "pron": "veer duu vii hev tu miit aur KAzın dis VİİKend",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "Where do we have meet our cousin this weekend?",
        "pron": "veer duu vii hev miit aur KAzın dis VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' zorunluluk anlamında 'to' olmadan kullanılmaz; 'have to meet' olmalıdır."
      }
    ],
    "expTR": "Buluşma yerini soran zorunluluk cümlelerinde 'Where + do/does + özne + have to + V1?' dizilimi kullanılır.",
    "expEN": "Use 'Where + do/does + subject + have to + base verb?' when asking about required meeting places.",
    "expUA": "Для запитання про обов'язкове місце зустрічі вживається 'Where + do/does + підмет + have to + V1?'."
  },
  {
    "level": "A2",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Seyahat Belgesi Uyarısı (mustn't)",
    "tr": "Turist alışveriş merkezinde pasaportunu kaybetmemelidir (kesinlikle kaybetmemeli).",
    "ua": "Тури́ст не пови́нен загуби́ти свій па́спорт у торго́вому це́нтрі.",
    "uaPron": "tuRİST ne poVInen zahuBItı sviy PASport u torHOvomu TSENtri",
    "correctIndex": 0,
    "options": [
      {
        "en": "The tourist mustn't lose his passport at the shopping mall.",
        "pron": "dı TUUrıst MASınt luuz hiz PASport et dı ŞAping mool",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "The tourist doesn't have to lose his passport at the shopping mall.",
        "pron": "dı TUUrıst DAzınt hev tu luuz hiz PASport et dı ŞAping mool",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't have to' kaybetmek zorunda değil anlamı verir; kritik uyarı ve yasak için 'mustn't' gerekir."
      },
      {
        "en": "The tourist mustn't to lose his passport at the shopping mall.",
        "pron": "dı TUUrıst MASınt tu luuz hiz PASport et dı ŞAping mool",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't lose')."
      },
      {
        "en": "The tourist mustn't loses his passport at the shopping mall.",
        "pron": "dı TUUrıst MASınt LUUzız hiz PASport et dı ŞAping mool",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında fiil yalın ('lose') kalır, '-s' almaz."
      },
      {
        "en": "The tourist mustn't lost his passport at the shopping mall.",
        "pron": "dı TUUrıst MASınt lost hiz PASport et dı ŞAping mool",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra fiilin geçmiş hali ('lost') değil yalın hali ('lose') kullanılır."
      }
    ],
    "expTR": "Ciddi sonuçlar doğuracak durumlara karşı kesin uyarılarda 'mustn't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'mustn't + base verb' for critical warnings against losing important documents.",
    "expUA": "Для критичних застережень щодо втрати документів вживається 'mustn't + початкова форма дієслова'."
  },
  {
    "level": "A2",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Ev İçi Kural ve Gereksizlik (don't have to)",
    "tr": "Dairede ayakkabı giymek zorunda değiliz.",
    "ua": "Нам не обов'язко́во носи́ти взуття́ у кварти́рі.",
    "uaPron": "nam ne obovyazKOvo noSItı vzutTYA u kvarTIri",
    "correctIndex": 4,
    "options": [
      {
        "en": "We mustn't wear shoes in the apartment.",
        "pron": "vii MASınt veer şuuz in di ıPAARTmınt",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' ayakkabı giymenin yasak olduğunu söyler; oysa cümle sadece giyme zorunluluğu olmadığını belirtiyor."
      },
      {
        "en": "We haven't to wear shoes in the apartment.",
        "pron": "vii HEvınt tu veer şuuz in di ıPAARTmınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'haven't to' ile değil 'don't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "We don't have wear shoes in the apartment.",
        "pron": "vii dount hev veer şuuz in di ıPAARTmınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have' sonrasında mutlaka 'to' ('don't have to wear') bulunmalıdır."
      },
      {
        "en": "We doesn't have to wear shoes in the apartment.",
        "pron": "vii DAzınt hev tu veer şuuz in di ıPAARTmınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'We' öznesi ile 'doesn't' değil 'don't have to' kullanılır."
      },
      {
        "en": "We don't have to wear shoes in the apartment.",
        "pron": "vii dount hev tu veer şuuz in di ıPAARTmınt",
        "tag": "No Obligation (don't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      }
    ],
    "expTR": "Bir şeyi yapma zorunluluğu yoksa (isteğe bağlıysa) 'don't have to + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'don't have to + base verb' when there is no obligation to do something.",
    "expUA": "Коли немає обов'язку щось робити, вживається конструкція 'don't have to + початкова форма дієслова'."
  },
  {
    "level": "A2",
    "sentenceType": "ADVICE",
    "category": "Advice - Etkinlik Hazırlığı Tavsiyesi (should)",
    "tr": "Ev arkadaşım doğum günü partisinden önce şarkıyı pratik yapmalıdır.",
    "ua": "Моє́му сусі́дові по кімна́ті ва́рто попрактикува́ти пі́сню пе́ред вечі́ркою.",
    "uaPron": "moYEmu suSİdovi po kimNAti VARto popraktıkuVAtı PİSNyu PEred veÇİRkoyu",
    "correctIndex": 2,
    "options": [
      {
        "en": "My roommate should to practice the song before the birthday party.",
        "pron": "may RUUMmeyt şud tu PREktıs dı song biFOOR dı BÖRθdey PAARti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra asla 'to' getirilmez ('should practice')."
      },
      {
        "en": "My roommate should practices the song before the birthday party.",
        "pron": "may RUUMmeyt şud PREktısız dı song biFOOR dı BÖRθdey PAARti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'My roommate' tekil olsa da 'should' sonrasında fiile '-s' takısı eklenmez."
      },
      {
        "en": "My roommate should practice the song before the birthday party.",
        "pron": "may RUUMmeyt şud PREktıs dı song biFOOR dı BÖRθdey PAARti",
        "tag": "Advice (should)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "My roommate mustn't practice the song before the birthday party.",
        "pron": "may RUUMmeyt MASınt PREktıs dı song biFOOR dı BÖRθdey PAARti",
        "tag": "Zıt Kip Çeldiricisi",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' pratik yapmayı yasaklar; oysa cümle faydalı bir öneri vermektedir."
      },
      {
        "en": "My roommate should practicing the song before the birthday party.",
        "pron": "may RUUMmeyt şud PREktısing dı song biFOOR dı BÖRθdey PAARti",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra fiil '-ing' almaz, yalın ('practice') kalır."
      }
    ],
    "expTR": "3. tekil şahıslarla öneri sunarken 'should + yalın fiil (V1)' kullanılır ve fiil ek almaz.",
    "expEN": "Use 'should + base verb' for suggestions with third-person singular subjects without verb endings.",
    "expUA": "Для порад із підметами 3-ї особи однини вживається 'should + початкова форма дієслова' без закінчень."
  },
  // --- B1 SORULARI (86 - 90 | A1 + A2 + B1 Havuzu) ---
  {
    "level": "B1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Geçmiş Zaman Görev Zorunluluğu (had to)",
    "tr": "Polis memuru dün köprünün yakınındaki trafiği kontrol etmek zorunda kaldı.",
    "ua": "Поліце́йський учо́ра му́сив переві́рити тра́фік бі́ля мо́сту.",
    "uaPron": "poliTSEYSkiy uÇOra MUsıv pereVİrıtı TRAfik Bİlya MOStu",
    "correctIndex": 3,
    "options": [
      {
        "en": "The police officer must check the traffic near the bridge yesterday.",
        "pron": "dı pıLİİS Ofısır mast çek dı TREfik niır dı bric YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'yesterday' (dün) geçmiş zaman belirttiği için 'must' yerine geçmiş zorunluluk bildiren 'had to' kullanılmalıdır."
      },
      {
        "en": "The police officer musted check the traffic near the bridge yesterday.",
        "pron": "dı pıLİİS Ofısır MAStıd çek dı TREfik niır dı bric YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinin '-ed' almış geçmiş hali yoktur ('musted' yanlıştır); geçmişte 'had to' kullanılır."
      },
      {
        "en": "The police officer has to check the traffic near the bridge yesterday.",
        "pron": "dı pıLİİS Ofısır hez tu çek dı TREfik niır dı bric YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'has to' şimdiki/geniş zaman zorunluluğudur; 'yesterday' ile 'had to' gerekir."
      },
      {
        "en": "The police officer had to check the traffic near the bridge yesterday.",
        "pron": "dı pıLİİS Ofısır hed tu çek dı TREfik niır dı bric YEStırdey",
        "tag": "Obligation (had to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "The police officer didn't have to check the traffic near the bridge yesterday.",
        "pron": "dı pıLİİS Ofısır Dİdınt hev tu çek dı TREfik niır dı bric YEStırdey",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'didn't have to' kontrol etmek zorunda kalmadı anlamı verir; olumlu geçmiş zorunluluk için 'had to' şarttır."
      }
    ],
    "expTR": "Geçmişteki bir görev zorunluluğunu anlatırken 'had to + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'had to + base verb' to express a past duty or obligation.",
    "expUA": "Для вираження службового обов'язку в минулому вживається 'had to + початкова форма дієслова'."
  },
  {
    "level": "B1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Spor ve Wh- Hazırlık Sorusu (What does ... have to)",
    "tr": "Stadyumda yarışmadan önce antrenörüm neyi organize etmek zorunda?",
    "ua": "Що мій тре́нер пови́нен організува́ти пе́ред тим, як ми змага́тимемося на стадіо́ні?",
    "uaPron": "şço miy TREner poVInen orhanizuVAtı PEred tım, yak mı zmaHAtımemosya na stadiOni",
    "correctIndex": 0,
    "options": [
      {
        "en": "What does my coach have to organize before we compete at the stadium?",
        "pron": "vat daz may kouç hev tu OORgınayz biFOOR vii kımPİİT et dı STEYdiım",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "What has my coach to organize before we compete at the stadium?",
        "pron": "vat hez may kouç tu OORgınayz biFOOR vii kımPİİT et dı STEYdiım",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' soru yapılırken özneden önce 'does' yardımcı fiili gelmelidir ('What does my coach have to')."
      },
      {
        "en": "What does my coach has to organize before we compete at the stadium?",
        "pron": "vat daz may kouç hez tu OORgınayz biFOOR vii kımPİİT et dı STEYdiım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'does' yardımcı fiili varken 'has to' değil yalın hali olan 'have to' kullanılır."
      },
      {
        "en": "What do my coach have to organize before we compete at the stadium?",
        "pron": "vat duu may kouç hev tu OORgınayz biFOOR vii kımPİİT et dı STEYdiım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'my coach' 3. tekil şahıs olduğu için 'do' yerine 'does' yardımcı fiili kullanılmalıdır."
      },
      {
        "en": "What must my coach to organize before we compete at the stadium?",
        "pron": "vat mast may kouç tu OORgınayz biFOOR vii kımPİİT et dı STEYdiım",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra asla 'to' getirilmez ('What must my coach organize')."
      }
    ],
    "expTR": "Tekil öznelerle görev veya hazırlık sorarken 'What + does + tekil özne + have to + V1?' kalıbı kullanılır.",
    "expEN": "Use 'What + does + singular subject + have to + base verb?' when asking about required preparations.",
    "expUA": "Для запитання про необхідну підготовку в однині вживається 'What + does + підмет + have to + V1?'."
  },
  {
    "level": "B1",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Eşya Güvenliği ve Yasak (mustn't)",
    "tr": "Müşteri masanın üzerindeki dizüstü bilgisayar ekranını düşürmemelidir (kesinlikle düşürmemeli).",
    "ua": "Кліє́нт не пови́нен упусти́ти екра́н ноутбу́ка на стіл.",
    "uaPron": "kliYENT ne poVInen upusTItı ekRAN noutBUka na stil",
    "correctIndex": 2,
    "options": [
      {
        "en": "The customer doesn't have to drop the laptop screen on the table.",
        "pron": "dı KAStımır DAzınt hev tu drap dı LEPtap skriin on dı TEYbıl",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't have to' düşürmek zorunda değil anlamı verir; kesin dikkat ve yasak için 'mustn't' gerekir."
      },
      {
        "en": "The customer mustn't to drop the laptop screen on the table.",
        "pron": "dı KAStımır MASınt tu drap dı LEPtap skriin on dı TEYbıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't drop')."
      },
      {
        "en": "The customer mustn't drop the laptop screen on the table.",
        "pron": "dı KAStımır MASınt drap dı LEPtap skriin on dı TEYbıl",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "The customer mustn't drops the laptop screen on the table.",
        "pron": "dı KAStımır MASınt draps dı LEPtap skriin on dı TEYbıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında fiil yalın ('drop') kalır, '-s' almaz."
      },
      {
        "en": "The customer mustn't dropping the laptop screen on the table.",
        "pron": "dı KAStımır MASınt DRAping dı LEPtap skriin on dı TEYbıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra fiil '-ing' almaz, yalın ('drop') olmalıdır."
      }
    ],
    "expTR": "Hassas eşyalara zarar verilmesini önleyen kesin uyarılarda 'mustn't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'mustn't + base verb' for strict warnings to avoid damaging fragile items.",
    "expUA": "Для суворих застережень, щоб не пошкодити крихкі речі, вживається 'mustn't + V1'."
  },
  {
    "level": "B1",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - İş Yeri Gereksizliği (doesn't have to)",
    "tr": "İş arkadaşım bugün ofisi boyamak zorunda değil.",
    "ua": "Моє́му коле́зі не обов'язко́во фарбува́ти о́фіс сього́дні.",
    "uaPron": "moYEmu koLEzi ne obovyazKOvo farbuVAtı Ofis syoHODni",
    "correctIndex": 4,
    "options": [
      {
        "en": "My coworker mustn't paint the office today.",
        "pron": "may KOUvörkır MASınt peynt di Ofıs tıDEY",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' boyamasının yasak olduğunu söyler; oysa cümle sadece zorunluluk olmadığını belirtiyor."
      },
      {
        "en": "My coworker don't have to paint the office today.",
        "pron": "may KOUvörkır dount hev tu peynt di Ofıs tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'My coworker' 3. tekil şahıs olduğu için 'don't' yerine 'doesn't have to' kullanılmalıdır."
      },
      {
        "en": "My coworker hasn't to paint the office today.",
        "pron": "may KOUvörkır HEzınt tu peynt di Ofıs tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'hasn't to' ile değil 'doesn't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "My coworker doesn't has to paint the office today.",
        "pron": "may KOUvörkır DAzınt hez tu peynt di Ofıs tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't' yardımcı fiilinden sonra 'has' değil yalın hali olan 'have to' gelir."
      },
      {
        "en": "My coworker doesn't have to paint the office today.",
        "pron": "may KOUvörkır DAzınt hev tu peynt di Ofıs tıDEY",
        "tag": "No Obligation (doesn't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      }
    ],
    "expTR": "3. tekil şahıslarda bir işi yapma zorunluluğu olmadığını anlatırken 'doesn't have to + V1' kullanılır.",
    "expEN": "With third-person singular subjects, use 'doesn't have to + base verb' to indicate lack of obligation.",
    "expUA": "З підметами 3-ї особи однини для вираження відсутності обов'язку вживається 'doesn't have to + V1'."
  },
  {
    "level": "B1",
    "sentenceType": "ADVICE",
    "category": "Advice - Kütüphane ve Çalışma Tavsiyesi (shouldn't)",
    "tr": "Kütüphanede ders çalışırken gürültü hakkında şikayet etmemelisin.",
    "ua": "Тобі́ не ва́рто ска́ржитися на шум, коли́ ти вчи́шся в бібліоте́ці.",
    "uaPron": "toBİ ne VARto SKARjıtısya na şum, koLI tı VÇIşsya v biblioTEtsi",
    "correctIndex": 1,
    "options": [
      {
        "en": "You shouldn't to complain about the noise when you study at the library.",
        "pron": "yuu ŞUdınt tu kımPLEYN ıBAUT dı noyz ven yuu STAdi et dı LAYbreri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'shouldn't' kipinden sonra asla 'to' getirilmez ('shouldn't complain')."
      },
      {
        "en": "You shouldn't complain about the noise when you study at the library.",
        "pron": "yuu ŞUdınt kımPLEYN ıBAUT dı noyz ven yuu STAdi et dı LAYbreri",
        "tag": "Advice (shouldn't)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "You don't have to complain about the noise when you study at the library.",
        "pron": "yuu dount hev tu kımPLEYN ıBAUT dı noyz ven yuu STAdi et dı LAYbreri",
        "tag": "Anlam Farkı",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' şikayet etmek zorunda değilsin anlamı verir; burada yapıcı bir tavsiye ('shouldn't') vardır."
      },
      {
        "en": "You shouldn't complains about the noise when you study at the library.",
        "pron": "yuu ŞUdınt kımPLEYNZ ıBAUT dı noyz ven yuu STAdi et dı LAYbreri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'shouldn't' sonrasında fiil yalın ('complain') kalır, '-s' almaz."
      },
      {
        "en": "You should complain about the noise when you study at the library.",
        "pron": "yuu şud kımPLEYN ıBAUT dı noyz ven yuu STAdi et dı LAYbreri",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu 'should' şikayet etmeyi tavsiye eder; oysa cümle olumsuz tavsiye vermektedir."
      }
    ],
    "expTR": "Olumsuz davranış önerilerinde 'shouldn't + yalın fiil (V1)' kullanılır; 'to' veya fiil eki almaz.",
    "expEN": "Use 'shouldn't + base verb' for negative advice without 'to' or verb endings.",
    "expUA": "Для негативної поради вживається 'shouldn't + початкова форма дієслова' без частки 'to'."
  },
  /* ==========================================================================
     PAKET 7 (SORULAR: 91 - 105 | A1: 5, A2: 5, B1: 5)
     Katı Kelime Havuzu Uyumlu • modals-obligation-prohibition-advice-questions.js
     ========================================================================== */
  // --- A1 SORULARI (91 - 95 | Maksimum 7 Kelime, Sadece A1 Havuzu) ---
  {
    "level": "A1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Geçmiş Zaman Zorunluluğu (had to)",
    "tr": "Arkadaşım dün otobüsü beklemek zorunda kaldı.",
    "ua": "Мій друг учо́ра му́сив чека́ти на авто́бус.",
    "uaPron": "miy druh uÇOra MUsıv çeKAtı na avTObus",
    "correctIndex": 1,
    "options": [
      {
        "en": "My friend must wait for the bus yesterday.",
        "pron": "may frend mast veyt for dı bas YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'yesterday' (dün) geçmiş zaman belirttiği için 'must' yerine geçmiş zorunluluk bildiren 'had to' kullanılmalıdır."
      },
      {
        "en": "My friend had to wait for the bus yesterday.",
        "pron": "may frend hed tu veyt for dı bas YEStırdey",
        "tag": "Obligation (had to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "My friend musted wait for the bus yesterday.",
        "pron": "may frend MAStıd veyt for dı bas YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinin '-ed' almış geçmiş hali yoktur ('musted' yanlıştır); geçmişte 'had to' kullanılır."
      },
      {
        "en": "My friend has to wait for the bus yesterday.",
        "pron": "may frend hez tu veyt for dı bas YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'has to' şimdiki/geniş zaman bildirir; 'yesterday' ile 'had to' gerekir."
      },
      {
        "en": "My friend didn't have to wait for the bus yesterday.",
        "pron": "may frend Dİdınt hev tu veyt for dı bas YEStırdey",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'didn't have to' beklemek zorunda kalmadı anlamı verir; olumlu geçmiş zorunluluk için 'had to' şarttır."
      }
    ],
    "expTR": "Geçmişte yaşanan bir mecburiyeti anlatırken tüm öznelerle 'had to + yalın fiil (V1)' kullanılır.",
    "expEN": "To express a past obligation for any subject, use 'had to + base verb'.",
    "expUA": "Для вираження обов'язку в минулому для всіх підметів вживається 'had to + початкова форма дієслова'."
  },
  {
    "level": "A1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Wh- Zorunluluk Sorusu (Where does ... have to)",
    "tr": "O bugün nerede çalışmak zorunda?",
    "ua": "Де вона́ пови́нна працюва́ти сього́дні?",
    "uaPron": "de voNA poVINna pratsyuVAtı syoHODni",
    "correctIndex": 3,
    "options": [
      {
        "en": "Where has she to work today?",
        "pron": "veer hez şii tu vörk tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' soru yapılırken özneden önce 'does' yardımcı fiili gelmelidir ('Where does she have to')."
      },
      {
        "en": "Where does she has to work today?",
        "pron": "veer daz şii hez tu vörk tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'does' yardımcı fiili varken 'has to' değil yalın hali olan 'have to' kullanılır."
      },
      {
        "en": "Where do she have to work today?",
        "pron": "veer duu şii hev tu vörk tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'she' 3. tekil şahıs olduğu için 'do' yerine 'does' yardımcı fiili kullanılmalıdır."
      },
      {
        "en": "Where does she have to work today?",
        "pron": "veer daz şii hev tu vörk tıDEY",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "Where must she to work today?",
        "pron": "veer mast şii tu vörk tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra asla 'to' getirilmez ('Where must she work')."
      }
    ],
    "expTR": "3. tekil şahıslarla yer sorusu sorarken 'Where + does + tekil özne + have to + yalın fiil (V1)?' dizilimi kullanılır.",
    "expEN": "To ask a 'Where' question with a third-person singular subject, use 'Where + does + subject + have to + base verb?'.",
    "expUA": "Для питання зі словом 'Where' для 3-ї особи однини вживайте 'Where + does + підмет + have to + V1?'."
  },
  {
    "level": "A1",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Sokak Güvenliği Yasağı (mustn't)",
    "tr": "Çocuk sokakta koşmamalıdır (yasaktır).",
    "ua": "Дити́ні заборо́нено бі́гати на ву́лиці.",
    "uaPron": "dıTIni zaboROneno Bİhatı na VUlıtsi",
    "correctIndex": 0,
    "options": [
      {
        "en": "The child mustn't run in the street.",
        "pron": "dı çayld MASınt ran in dı striit",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "The child doesn't have to run in the street.",
        "pron": "dı çayld DAzınt hev tu ran in dı striit",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't have to' koşmak zorunda değil anlamı verir; tehlikeye karşı yasak için 'mustn't' kullanılmalıdır."
      },
      {
        "en": "The child mustn't to run in the street.",
        "pron": "dı çayld MASınt tu ran in dı striit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't run')."
      },
      {
        "en": "The child mustn't runs in the street.",
        "pron": "dı çayld MASınt ranz in dı striit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında fiil yalın ('run') kalır, '-s' almaz."
      },
      {
        "en": "The child mustn't running in the street.",
        "pron": "dı çayld MASınt RAning in dı striit",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra fiil '-ing' almaz, yalın ('run') olmalıdır."
      }
    ],
    "expTR": "Tehlikeli durumlara karşı kesin yasaklarda 'mustn't + yalın fiil (V1)' kullanılır; 'to' veya fiil eki almaz.",
    "expEN": "Use 'mustn't + base verb' for strict safety prohibitions without 'to' or verb endings.",
    "expUA": "Для суворих заборон безпеки вживається 'mustn't + початкова форма дієслова' без частки 'to'."
  },
  {
    "level": "A1",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Ev İşi Gereksizliği (doesn't have to)",
    "tr": "Erkek kardeşim bugün masayı temizlemek zorunda değil.",
    "ua": "Моє́му бра́тові не обов'язко́во прибира́ти стіл сього́дні.",
    "uaPron": "moYEmu BRAtovi ne obovyazKOvo prıbıRAtı stil syoHODni",
    "correctIndex": 4,
    "options": [
      {
        "en": "My brother mustn't clean the table today.",
        "pron": "may BRAdır MASınt kliin dı TEYbıl tıDEY",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' temizlemesinin yasak olduğunu söyler; oysa cümle sadece zorunluluk olmadığını belirtiyor."
      },
      {
        "en": "My brother don't have to clean the table today.",
        "pron": "may BRAdır dount hev tu kliin dı TEYbıl tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'My brother' (He) 3. tekil şahıs olduğu için 'don't' yerine 'doesn't have to' kullanılmalıdır."
      },
      {
        "en": "My brother hasn't to clean the table today.",
        "pron": "may BRAdır HEzınt tu kliin dı TEYbıl tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'hasn't to' ile değil 'doesn't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "My brother doesn't has to clean the table today.",
        "pron": "may BRAdır DAzınt hez tu kliin dı TEYbıl tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't' yardımcı fiilinden sonra 'has' değil yalın hali olan 'have to' gelir."
      },
      {
        "en": "My brother doesn't have to clean the table today.",
        "pron": "may BRAdır DAzınt hev tu kliin dı TEYbıl tıDEY",
        "tag": "No Obligation (doesn't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      }
    ],
    "expTR": "3. tekil şahıslarda bir işi yapma zorunluluğu olmadığını belirtmek için 'doesn't have to + V1' kullanılır.",
    "expEN": "With third-person singular subjects, use 'doesn't have to + base verb' to show lack of obligation.",
    "expUA": "З підметами 3-ї особи однини для вираження відсутності обов'язку вживається 'doesn't have to + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "ADVICE",
    "category": "Advice - Olumsuz Günlük Tavsiye (shouldn't)",
    "tr": "Akşamları televizyon izlememeliyiz.",
    "ua": "Нам не ва́рто диви́тися телеві́зор уве́чері.",
    "uaPron": "nam ne VARto dıVItısya teleVİzor uVEçeri",
    "correctIndex": 2,
    "options": [
      {
        "en": "We shouldn't to watch TV in the evening.",
        "pron": "vii ŞUdınt tu voç TİİVİİ in di İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'shouldn't' kipinden sonra asla 'to' gelmez ('shouldn't watch')."
      },
      {
        "en": "We don't have to watch TV in the evening.",
        "pron": "vii dount hev tu voç TİİVİİ in di İİVning",
        "tag": "Anlam Farkı",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' izlemek zorunda değiliz anlamı verir; burada alışkanlık tavsiyesi ('shouldn't') vardır."
      },
      {
        "en": "We shouldn't watch TV in the evening.",
        "pron": "vii ŞUdınt voç TİİVİİ in di İİVning",
        "tag": "Advice (shouldn't)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "We shouldn't watches TV in the evening.",
        "pron": "vii ŞUdınt VOçız TİİVİİ in di İİVning",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'shouldn't' sonrasında fiil yalın ('watch') kalır, '-es' almaz."
      },
      {
        "en": "We should watch TV in the evening.",
        "pron": "vii şud voç TİİVİİ in di İİVning",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu 'should' izlemeyi tavsiye eder; oysa cümle olumsuz tavsiye vermektedir."
      }
    ],
    "expTR": "Yapılmaması önerilen alışkanlıklar için 'shouldn't + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'shouldn't + base verb' to advise against certain habits.",
    "expUA": "Щоб порадити відмовитися від певної звички, вживається 'shouldn't + V1'."
  },
  // --- A2 SORULARI (96 - 100 | A1 + A2 Havuzu) ---
  {
    "level": "A2",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Wh- Sınav Zamanı Sorusu (When does ... have to)",
    "tr": "Ev arkadaşım sınavına ne zaman başlamak zorunda?",
    "ua": "Коли́ мій сусі́д по кімна́ті пови́нен розпоча́ти свій і́спит?",
    "uaPron": "koLI miy suSİD po kimNAti poVInen rozpoÇAtı sviy İSpıt",
    "correctIndex": 0,
    "options": [
      {
        "en": "When does my roommate have to start his exam?",
        "pron": "ven daz may RUUMmeyt hev tu staart hiz igZEM",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "When has my roommate to start his exam?",
        "pron": "ven hez may RUUMmeyt tu staart hiz igZEM",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' soru yapılırken özneden önce 'does' yardımcı fiili gelmelidir ('When does my roommate have to')."
      },
      {
        "en": "When does my roommate has to start his exam?",
        "pron": "ven daz may RUUMmeyt hez tu staart hiz igZEM",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'does' yardımcı fiili varken 'has to' değil yalın hali olan 'have to' kullanılır."
      },
      {
        "en": "When do my roommate have to start his exam?",
        "pron": "ven duu may RUUMmeyt hev tu staart hiz igZEM",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'my roommate' 3. tekil şahıs olduğu için 'do' yerine 'does' yardımcı fiili kullanılmalıdır."
      },
      {
        "en": "When must my roommate to start his exam?",
        "pron": "ven mast may RUUMmeyt tu staart hiz igZEM",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra asla 'to' getirilmez ('When must my roommate start')."
      }
    ],
    "expTR": "Tekil öznelerle programlı başlangıç saatini sorarken 'When + does + tekil özne + have to + V1?' dizilimi kullanılır.",
    "expEN": "Use 'When + does + singular subject + have to + base verb?' when asking about scheduled start times.",
    "expUA": "Для запитання про час початку за розкладом в однині вживається 'When + does + підмет + have to + V1?'."
  },
  {
    "level": "A2",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Geçmiş Zaman İş Zorunluluğu (had to)",
    "tr": "Anne babam dün yeni bir daireye taşınmak zorunda kaldı.",
    "ua": "Мої́ батьки́ вчо́ра му́сили переї́хати в нову́ кварти́ру.",
    "uaPron": "moYİ batKI VÇOra MUsılı pereYİhatı v noVU kvarTIru",
    "correctIndex": 3,
    "options": [
      {
        "en": "My parents must move to a new apartment yesterday.",
        "pron": "may PEIrınts mast muuv tu ı nuu ıPAARTmınt YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'yesterday' (dün) geçmiş zaman belirttiği için 'must' yerine geçmiş zorunluluk bildiren 'had to' kullanılmalıdır."
      },
      {
        "en": "My parents musted move to a new apartment yesterday.",
        "pron": "may PEIrınts MAStıd muuv tu ı nuu ıPAARTmınt YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinin '-ed' almış geçmiş hali yoktur ('musted' yanlıştır); geçmişte 'had to' kullanılır."
      },
      {
        "en": "My parents have to move to a new apartment yesterday.",
        "pron": "may PEIrınts hev tu muuv tu ı nuu ıPAARTmınt YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' geniş/şimdiki zaman zorunluluğudur; 'yesterday' ile 'had to' gerekir."
      },
      {
        "en": "My parents had to move to a new apartment yesterday.",
        "pron": "may PEIrınts hed tu muuv tu ı nuu ıPAARTmınt YEStırdey",
        "tag": "Obligation (had to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "My parents didn't have to move to a new apartment yesterday.",
        "pron": "may PEIrınts Dİdınt hev tu muuv tu ı nuu ıPAARTmınt YEStırdey",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'didn't have to' taşınmak zorunda kalmadılar anlamı verir; olumlu geçmiş zorunluluk için 'had to' şarttır."
      }
    ],
    "expTR": "Geçmişte yaşanan bir mecburiyeti anlatırken çoğul öznelerle de 'had to + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'had to + base verb' to express a past obligation for plural subjects as well.",
    "expUA": "Для вираження обов'язку в минулому у множині також вживається 'had to + початкова форма дієслова'."
  },
  {
    "level": "A2",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Sürüş Güvenliği ve Yasak (mustn't)",
    "tr": "Şoför karda hızlı araba sürmemelidir (yasaktır).",
    "ua": "Водіє́ві заборо́нено шви́дко ї́хати по сні́гу.",
    "uaPron": "vodiYEvi zaboROneno ŞVIDko Yİhatı po SNİhu",
    "correctIndex": 1,
    "options": [
      {
        "en": "The driver doesn't have to drive fast in the snow.",
        "pron": "dı DRAYvır DAzınt hev tu drayv fest in dı snou",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't have to' hızlı sürmek zorunda değil anlamı verir; trafik güvenliği yasağı için 'mustn't' gerekir."
      },
      {
        "en": "The driver mustn't drive fast in the snow.",
        "pron": "dı DRAYvır MASınt drayv fest in dı snou",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "The driver mustn't to drive fast in the snow.",
        "pron": "dı DRAYvır MASınt tu drayv fest in dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't drive')."
      },
      {
        "en": "The driver mustn't drives fast in the snow.",
        "pron": "dı DRAYvır MASınt drayvz fest in dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında fiil yalın ('drive') kalır, '-s' almaz."
      },
      {
        "en": "The driver mustn't driving fast in the snow.",
        "pron": "dı DRAYvır MASınt DRAYving fest in dı snou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra fiil '-ing' almaz, yalın ('drive') olmalıdır."
      }
    ],
    "expTR": "Olumsuz hava koşullarında geçerli katı trafik yasaklarında 'mustn't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'mustn't + base verb' for strict driving prohibitions in bad weather.",
    "expUA": "Для суворих правил безпеки руху в негоду вживається 'mustn't + початкова форма дієслова'."
  },
  {
    "level": "A2",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Tatil ve Gereksizlik (don't have to)",
    "tr": "Hafta sonu erken kalkmak ve ofise gitmek zorunda değiliz.",
    "ua": "Нам не обов'язко́во прокида́тися ра́но та йти в о́фіс на вихідни́х.",
    "uaPron": "nam ne obovyazKOvo prokıDAtısya RAno ta ytı v Ofis na vıhidNIH",
    "correctIndex": 4,
    "options": [
      {
        "en": "We mustn't wake up early and go to the office on the weekend.",
        "pron": "vii MASınt veyk ap ÖRli end gou tu di Ofıs on dı VİİKend",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' ofise gitmenin yasak olduğunu söyler; oysa cümle sadece zorunluluk olmadığını belirtiyor."
      },
      {
        "en": "We haven't to wake up early and go to the office on the weekend.",
        "pron": "vii HEvınt tu veyk ap ÖRli end gou tu di Ofıs on dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'haven't to' ile değil 'don't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "We don't have wake up early and go to the office on the weekend.",
        "pron": "vii dount hev veyk ap ÖRli end gou tu di Ofıs on dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have' sonrasında mutlaka 'to' ('don't have to wake up') bulunmalıdır."
      },
      {
        "en": "We doesn't have to wake up early and go to the office on the weekend.",
        "pron": "vii DAzınt hev tu veyk ap ÖRli end gou tu di Ofıs on dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'We' öznesi ile 'doesn't' değil 'don't have to' kullanılır."
      },
      {
        "en": "We don't have to wake up early and go to the office on the weekend.",
        "pron": "vii dount hev tu veyk ap ÖRli end gou tu di Ofıs on dı VİİKend",
        "tag": "No Obligation (don't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      }
    ],
    "expTR": "'don't have to' kalıbından sonra 'and' ile bağlanan her iki fiil de yalın ('wake up and go') kullanılır.",
    "expEN": "Both verbs joined by 'and' after 'don't have to' stay in their base form ('wake up and go').",
    "expUA": "Обидва дієслова, з'єднані сполучником 'and' після 'don't have to', вживаються в початковій формі."
  },
  {
    "level": "A2",
    "sentenceType": "ADVICE",
    "category": "Advice - Dil Öğrenme Tavsiyesi (should)",
    "tr": "Her hafta sonu arkadaşlarınla İngilizce konuşma pratiği yapmalısın.",
    "ua": "Тобі́ ва́рто практикува́ти розмо́вну англі́йську з дру́зями щовихідни́х.",
    "uaPron": "toBİ VARto praktıkuVAtı rozMOVnu anhLİYSku z DRUzyamı şçovıhidNIH",
    "correctIndex": 2,
    "options": [
      {
        "en": "You should to practice speaking with your friends every weekend.",
        "pron": "yuu şud tu PREktıs SPİİking vit yor frendz EVri VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra asla 'to' getirilmez ('should practice')."
      },
      {
        "en": "You should practices speaking with your friends every weekend.",
        "pron": "yuu şud PREktısız SPİİking vit yor frendz EVri VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' sonrasında gelen fiile '-s' takısı eklenmez."
      },
      {
        "en": "You should practice speaking with your friends every weekend.",
        "pron": "yuu şud PREktıs SPİİking vit yor frendz EVri VİİKend",
        "tag": "Advice (should)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "You mustn't practice speaking with your friends every weekend.",
        "pron": "yuu MASınt PREktıs SPİİking vit yor frendz EVri VİİKend",
        "tag": "Zıt Kip Çeldiricisi",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' pratik yapmayı yasaklar; oysa cümle motive edici bir tavsiye vermektedir."
      },
      {
        "en": "You should practiced speaking with your friends every weekend.",
        "pron": "yuu şud PREktıst SPİİking vit yor frendz EVri VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra fiilin geçmiş hali ('practiced') değil yalın hali ('practice') kullanılır."
      }
    ],
    "expTR": "Olumlu öğrenme tavsiyelerinde 'should + yalın fiil (V1)' kullanılır; 'to' veya fiil eki almaz.",
    "expEN": "Use 'should + base verb' for positive learning advice without 'to' or verb endings.",
    "expUA": "Для корисних порад щодо навчання вживається 'should + початкова форма дієслова' без 'to'."
  },
  // --- B1 SORULARI (101 - 105 | A1 + A2 + B1 Havuzu) ---
  {
    "level": "B1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Wh- İletişim ve Planlama Sorusu (Who do we have to)",
    "tr": "Proje hakkında fikir birliğine varmak için kiminle tartışmak (görüşmek) zorundayız?",
    "ua": "З ким ми повинні́ обговори́ти проє́кт, щоб дійти́ зго́ди?",
    "uaPron": "z kım mı poVINni obhovoRItı proYEKT, şçob diyTI ZHOdı",
    "correctIndex": 3,
    "options": [
      {
        "en": "Who have we to discuss the project with to reach an agreement?",
        "pron": "huu hev vii tu dıSKAS dı PRAcekt vit tu riiç en ıGRİİmınt",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' soru yapılırken özneden önce 'do' yardımcı fiili gelmelidir ('Who do we have to')."
      },
      {
        "en": "Who does we have to discuss the project with to reach an agreement?",
        "pron": "huu daz vii hev tu dıSKAS dı PRAcekt vit tu riiç en ıGRİİmınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'we' çoğul özne olduğu için 'does' yerine 'do' yardımcı fiili kullanılmalıdır."
      },
      {
        "en": "Who do we must discuss the project with to reach an agreement?",
        "pron": "huu duu vii mast dıSKAS dı PRAcekt vit tu riiç en ıGRİİmınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipi 'do' yardımcı fiiliyle birlikte kullanılmaz."
      },
      {
        "en": "Who do we have to discuss the project with to reach an agreement?",
        "pron": "huu duu vii hev tu dıSKAS dı PRAcekt vit tu riiç en ıGRİİmınt",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "Who do we have discuss the project with to reach an agreement?",
        "pron": "huu duu vii hev dıSKAS dı PRAcekt vit tu riiç en ıGRİİmınt",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' zorunluluk anlamında 'to' olmadan kullanılmaz; 'have to discuss' olmalıdır."
      }
    ],
    "expTR": "Nesne/kişi soran 'Who' zorunluluk sorularında 'Who + do/does + özne + have to + V1?' dizilimi kullanılır.",
    "expEN": "When 'Who' asks about the object of an obligation, use 'Who + do/does + subject + have to + base verb?'.",
    "expUA": "Коли 'Who' стосується об'єкта дії, вживається 'Who + do/does + підмет + have to + V1?'."
  },
  {
    "level": "B1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Geçmiş Zaman İş Zorunluluğu (had to)",
    "tr": "Müşteri dün banka hesabını kontrol etmek ve faturayı ödemek zorunda kaldı.",
    "ua": "Кліє́нт учо́ра му́сив переві́рити свій ба́нківський раху́нок і оплати́ти раху́нок.",
    "uaPron": "kliYENT uÇOra MUsıv pereVİrıtı sviy BANkivskıy raHUnok i oplaTItı raHUnok",
    "correctIndex": 1,
    "options": [
      {
        "en": "The customer must check his bank account and pay the bill yesterday.",
        "pron": "dı KAStımır mast çek hiz benk ıKAUNT end pey dı bil YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'yesterday' (dün) geçmiş zaman belirttiği için 'must' yerine geçmiş zorunluluk bildiren 'had to' kullanılmalıdır."
      },
      {
        "en": "The customer had to check his bank account and pay the bill yesterday.",
        "pron": "dı KAStımır hed tu çek hiz benk ıKAUNT end pey dı bil YEStırdey",
        "tag": "Obligation (had to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "The customer musted check his bank account and pay the bill yesterday.",
        "pron": "dı KAStımır MAStıd çek hiz benk ıKAUNT end pey dı bil YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinin '-ed' almış geçmiş hali yoktur ('musted' yanlıştır); geçmişte 'had to' kullanılır."
      },
      {
        "en": "The customer has to check his bank account and pay the bill yesterday.",
        "pron": "dı KAStımır hez tu çek hiz benk ıKAUNT end pey dı bil YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'has to' şimdiki/geniş zaman zorunluluğudur; 'yesterday' ile 'had to' gerekir."
      },
      {
        "en": "The customer didn't have to check his bank account and pay the bill yesterday.",
        "pron": "dı KAStımır Dİdınt hev tu çek hiz benk ıKAUNT end pey dı bil YEStırdey",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'didn't have to' ödemek zorunda kalmadı anlamı verir; olumlu geçmiş zorunluluk için 'had to' şarttır."
      }
    ],
    "expTR": "'had to' kalıbından sonra 'and' ile bağlanan her iki fiil de yalın ('check and pay') kullanılır.",
    "expEN": "Both verbs joined by 'and' after 'had to' remain in their base form ('check and pay').",
    "expUA": "Обидва дієслова, з'єднані сполучником 'and' після 'had to', вживаються в початковій формі."
  },
  {
    "level": "B1",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Havuz Güvenliği ve Yasak (mustn't)",
    "tr": "Gençler yüzme havuzunun yakınında koşmamalıdır (kesinlikle yasaktır).",
    "ua": "Мо́лоді заборо́нено бі́гати бі́ля басе́йну.",
    "uaPron": "MOlodi zaboROneno Bİhatı Bİlya baSEYnu",
    "correctIndex": 4,
    "options": [
      {
        "en": "Young people don't have to run near the swimming pool.",
        "pron": "yang Pİİpıl dount hev tu ran niır dı SVİming puul",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' koşmak zorunda değiller anlamı verir; yaralanmayı önleyen yasak için 'mustn't' gerekir."
      },
      {
        "en": "Young people mustn't to run near the swimming pool.",
        "pron": "yang Pİİpıl MASınt tu ran niır dı SVİming puul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't run')."
      },
      {
        "en": "Young people mustn't running near the swimming pool.",
        "pron": "yang Pİİpıl MASınt RAning niır dı SVİming puul",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında fiil '-ing' almaz, yalın ('run') kalır."
      },
      {
        "en": "Young people must run near the swimming pool.",
        "pron": "yang Pİİpıl mast ran niır dı SVİming puul",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu 'must' koşmayı zorunlu kılar; oysa cümle güvenlik yasağı bildirmektedir."
      },
      {
        "en": "Young people mustn't run near the swimming pool.",
        "pron": "yang Pİİpıl MASınt ran niır dı SVİming puul",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      }
    ],
    "expTR": "Yüzme havuzu ve spor tesislerindeki katı güvenlik yasaklarında 'mustn't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'mustn't + base verb' for strict safety prohibitions around swimming pools.",
    "expUA": "Для суворих правил безпеки біля басейну вживається 'mustn't + початкова форма дієслова'."
  },
  {
    "level": "B1",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Ekipman ve Gereksizlik (doesn't have to)",
    "tr": "Takım arkadaşım bugün spor salonuna bisiklet getirmek zorunda değil.",
    "ua": "Моє́му това́ришу по кома́нді не обов'язко́во приво́зити велосипе́д у спортза́л сього́дні.",
    "uaPron": "moYEmu toVArişu po koMANdi ne obovyazKOvo prıVOzıtı velosıPED u sportZAL syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "My teammate doesn't have to bring a bicycle to the gym today.",
        "pron": "may TİİMmeyt DAzınt hev tu bring ı BAYsıkıl tu dı cim tıDEY",
        "tag": "No Obligation (doesn't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "My teammate mustn't bring a bicycle to the gym today.",
        "pron": "may TİİMmeyt MASınt bring ı BAYsıkıl tu dı cim tıDEY",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' getirmesinin yasak olduğunu söyler; oysa cümle sadece zorunluluk olmadığını belirtiyor."
      },
      {
        "en": "My teammate don't have to bring a bicycle to the gym today.",
        "pron": "may TİİMmeyt dount hev tu bring ı BAYsıkıl tu dı cim tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'My teammate' 3. tekil şahıs olduğu için 'don't' yerine 'doesn't have to' kullanılmalıdır."
      },
      {
        "en": "My teammate hasn't to bring a bicycle to the gym today.",
        "pron": "may TİİMmeyt HEzınt tu bring ı BAYsıkıl tu dı cim tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'hasn't to' ile değil 'doesn't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "My teammate doesn't has to bring a bicycle to the gym today.",
        "pron": "may TİİMmeyt DAzınt hez tu bring ı BAYsıkıl tu dı cim tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't' yardımcı fiilinden sonra 'has' değil yalın hali olan 'have to' gelir."
      }
    ],
    "expTR": "3. tekil şahıslarda bir eşyayı getirme zorunluluğu olmadığını anlatırken 'doesn't have to + V1' kullanılır.",
    "expEN": "With third-person singular subjects, use 'doesn't have to + base verb' when bringing equipment is optional.",
    "expUA": "З підметами 3-ї особи однини для вираження необов'язковості вживається 'doesn't have to + V1'."
  },
  {
    "level": "B1",
    "sentenceType": "ADVICE",
    "category": "Advice - İş ve Tavsiye Alma Önerisi (should)",
    "tr": "Büyük bir karar vermeden önce müdürümüzün tavsiyesine güvenmeli ve onu dinlemeliyiz.",
    "ua": "Нам ва́рто дові́ряти пора́дам на́шого ме́неджера та слу́хати його́ пе́ред ухва́ленням рі́шення.",
    "uaPron": "nam VARto doVİryatı poRAdam NAşoho MEnejera ta SLUhatı yoHO PEred uhVAlennyam Rİşennya",
    "correctIndex": 2,
    "options": [
      {
        "en": "We should to trust and listen to our manager's advice before making a choice.",
        "pron": "vii şud tu trast end Lİsın tu aur MEnıcırz edVAYS biFOOR MEYking ı çoys",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra asla 'to' getirilmez ('should trust and listen')."
      },
      {
        "en": "We mustn't trust and listen to our manager's advice before making a choice.",
        "pron": "vii MASınt trast end Lİsın tu aur MEnıcırz edVAYS biFOOR MEYking ı çoys",
        "tag": "Zıt Kip Çeldiricisi",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' tavsiyeye güvenmeyi yasaklar; oysa cümle yapıcı bir öneri sunmaktadır."
      },
      {
        "en": "We should trust and listen to our manager's advice before making a choice.",
        "pron": "vii şud trast end Lİsın tu aur MEnıcırz edVAYS biFOOR MEYking ı çoys",
        "tag": "Advice (should)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "We should trusted and listened to our manager's advice before making a choice.",
        "pron": "vii şud TRAStıd end Lİsınd tu aur MEnıcırz edVAYS biFOOR MEYking ı çoys",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' sonrasında fiiller '-ed' almaz, yalın ('trust and listen') kalır."
      },
      {
        "en": "We should trusting and listening to our manager's advice before making a choice.",
        "pron": "vii şud TRASting end Lİsınıng tu aur MEnıcırz edVAYS biFOOR MEYking ı çoys",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra fiiller '-ing' almaz, yalın kalır."
      }
    ],
    "expTR": "Olumlu iş tavsiyelerinde 'should' kipinden sonra 'and' ile bağlanan her iki fiil de yalın ('trust and listen') kullanılır.",
    "expEN": "In positive workplace advice, both verbs joined by 'and' after 'should' remain in their base form.",
    "expUA": "У корисних порадах обидва дієслова, з'єднані сполучником 'and' після 'should', вживаються в початковій формі."
  },
  /* ==========================================================================
     PAKET 8 (SORULAR: 106 - 120 | A1: 5, A2: 5, B1: 5)
     Katı Kelime Havuzu Uyumlu • modals-obligation-prohibition-advice-questions.js
     ========================================================================== */
  // --- A1 SORULARI (106 - 110 | Maksimum 7 Kelime, Sadece A1 Havuzu) ---
  {
    "level": "A1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Wh- Nesne Zorunluluğu Sorusu (What does ... have to)",
    "tr": "O bugün ne okumak zorunda?",
    "ua": "Що вона́ пови́нна прочита́ти сього́дні?",
    "uaPron": "şço voNA poVINna proçıTAtı syoHODni",
    "correctIndex": 4,
    "options": [
      {
        "en": "What has she to read today?",
        "pron": "vat hez şii tu riid tıDEY",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' yapısı soru yapılırken özneden önce 'does' yardımcı fiili gelmelidir ('What does she have to')."
      },
      {
        "en": "What does she has to read today?",
        "pron": "vat daz şii hez tu riid tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'does' yardımcı fiili kullanıldığında devamında 'has to' değil yalın hali olan 'have to' gelir."
      },
      {
        "en": "What do she have to read today?",
        "pron": "vat duu şii hev tu riid tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'she' 3. tekil şahıs olduğu için 'do' yerine 'does' yardımcı fiili kullanılmalıdır."
      },
      {
        "en": "What must she to read today?",
        "pron": "vat mast şii tu riid tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra asla 'to' getirilmez ('What must she read')."
      },
      {
        "en": "What does she have to read today?",
        "pron": "vat daz şii hev tu riid tıDEY",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      }
    ],
    "expTR": "3. tekil şahıslarla nesne sorusu sorarken 'What + does + tekil özne + have to + yalın fiil (V1)?' dizilimi kullanılır.",
    "expEN": "To ask a 'What' question with a third-person singular subject, use 'What + does + subject + have to + base verb?'.",
    "expUA": "Для питання зі словом 'What' для 3-ї особи однини вживайте 'What + does + підмет + have to + V1?'."
  },
  {
    "level": "A1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Geçmiş Zaman Zorunluluğu (had to)",
    "tr": "Onlar mağazada ödeme yapmak zorunda kaldı.",
    "ua": "Вони́ му́сили заплати́ти в магази́ні.",
    "uaPron": "voNI MUsılı zaplaTItı v mahaZIni",
    "correctIndex": 1,
    "options": [
      {
        "en": "They musted pay at the store.",
        "pron": "dey MAStıd pey et dı stoor",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinin '-ed' almış geçmiş hali yoktur ('musted' yanlıştır); geçmişte 'had to' kullanılır."
      },
      {
        "en": "They had to pay at the store.",
        "pron": "dey hed tu pey et dı stoor",
        "tag": "Obligation (had to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "They had pay at the store.",
        "pron": "dey hed pey et dı stoor",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' zorunluluk anlamında 'to' olmadan kullanılmaz; 'had to pay' olmalıdır."
      },
      {
        "en": "They didn't have to pay at the store.",
        "pron": "dey Dİdınt hev tu pey et dı stoor",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'didn't have to' ödemek zorunda kalmadılar anlamı verir; olumlu geçmiş zorunluluk için 'had to' şarttır."
      },
      {
        "en": "They has to pay at the store.",
        "pron": "dey hez tu pey et dı stoor",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Hem geçmiş zaman ('zorunda kaldı') hem de çoğul özne ('They') nedeniyle 'has to' kullanılamaz."
      }
    ],
    "expTR": "Geçmişte yaşanan bir ödeme veya işlem mecburiyetini anlatırken 'had to + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'had to + base verb' to express a past obligation to pay or complete a task.",
    "expUA": "Для вираження обов'язку оплатити в минулому вживається 'had to + початкова форма дієслова'."
  },
  {
    "level": "A1",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Sınıf Kuralları ve Yasak (mustn't)",
    "tr": "Öğrenciler sınıfta konuşmamalıdır (yasaktır).",
    "ua": "У́чням заборо́нено розмовля́ти в кла́сі.",
    "uaPron": "UÇnyam zaboROneno rozmovLYAtı v KLAsi",
    "correctIndex": 3,
    "options": [
      {
        "en": "Students don't have to speak in class.",
        "pron": "STUUdınts dount hev tu spiik in kles",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' konuşmak zorunda değiller anlamı verir; sınıf içi yasak için 'mustn't' kullanılmalıdır."
      },
      {
        "en": "Students mustn't to speak in class.",
        "pron": "STUUdınts MASınt tu spiik in kles",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't speak')."
      },
      {
        "en": "Students mustn't speaking in class.",
        "pron": "STUUdınts MASınt SPİİking in kles",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra fiil '-ing' almaz, yalın ('speak') olmalıdır."
      },
      {
        "en": "Students mustn't speak in class.",
        "pron": "STUUdınts MASınt spiik in kles",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "Students must speak in class.",
        "pron": "STUUdınts mast spiik in kles",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu 'must' konuşmayı zorunlu kılar; oysa cümle yasak bildirmektedir."
      }
    ],
    "expTR": "Kesin yasaklarda tüm öznelerle 'mustn't + yalın fiil (V1)' kullanılır; 'to' veya fiil eki almaz.",
    "expEN": "For strict prohibitions, use 'mustn't + base verb' without 'to' or verb endings.",
    "expUA": "Для суворих заборон вживається 'mustn't + початкова форма дієслова' без частки 'to'."
  },
  {
    "level": "A1",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Gereksizlik Durumu (doesn't have to)",
    "tr": "Babam bugün çalışmak zorunda değil.",
    "ua": "Моє́му та́тові не обов'язко́во працюва́ти сього́дні.",
    "uaPron": "moYEmu TAtovi ne obovyazKOvo pratsyuVAtı syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "My father doesn't have to work today.",
        "pron": "may FAdır DAzınt hev tu vörk tıDEY",
        "tag": "No Obligation (doesn't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "My father mustn't work today.",
        "pron": "may FAdır MASınt vörk tıDEY",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' çalışmasının yasak olduğunu söyler; oysa cümle sadece zorunluluk olmadığını belirtiyor."
      },
      {
        "en": "My father don't have to work today.",
        "pron": "may FAdır dount hev tu vörk tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'My father' (He) 3. tekil şahıs olduğu için 'don't' yerine 'doesn't have to' kullanılmalıdır."
      },
      {
        "en": "My father hasn't to work today.",
        "pron": "may FAdır HEzınt tu vörk tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'hasn't to' ile değil 'doesn't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "My father doesn't has to work today.",
        "pron": "may FAdır DAzınt hez tu vörk tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't' yardımcı fiilinden sonra 'has' değil yalın hali olan 'have to' gelir."
      }
    ],
    "expTR": "3. tekil şahıslarda çalışma zorunluluğu olmadığını belirtmek için 'doesn't have to + V1' kullanılır.",
    "expEN": "With third-person singular subjects, use 'doesn't have to + base verb' to show lack of obligation.",
    "expUA": "З підметами 3-ї особи однини для вираження відсутності обов'язку вживається 'doesn't have to + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "ADVICE",
    "category": "Advice - Günlük Sağlık Tavsiyesi (should)",
    "tr": "Her gün su içmeliyiz.",
    "ua": "Нам ва́рто пи́ти во́ду щодня́.",
    "uaPron": "nam VARto PItı VOdu şçoDNYA",
    "correctIndex": 2,
    "options": [
      {
        "en": "We should to drink water every day.",
        "pron": "vii şud tu drink VOtır EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra asla 'to' gelmez ('should drink')."
      },
      {
        "en": "We should drinking water every day.",
        "pron": "vii şud DRİNking VOtır EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra fiil '-ing' almaz, yalın ('drink') kalır."
      },
      {
        "en": "We should drink water every day.",
        "pron": "vii şud drink VOtır EVri dey",
        "tag": "Advice (should)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "We mustn't drink water every day.",
        "pron": "vii MASınt drink VOtır EVri dey",
        "tag": "Zıt Kip Çeldiricisi",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' su içmeyi yasaklar; oysa cümle sağlıklı bir tavsiye vermektedir."
      },
      {
        "en": "We should drinks water every day.",
        "pron": "vii şud drinks VOtır EVri dey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' sonrasında gelen fiile '-s' takısı eklenmez."
      }
    ],
    "expTR": "Sağlıklı alışkanlık önerilerinde 'should + yalın fiil (V1)' kullanılır; 'to' veya fiil eki almaz.",
    "expEN": "Use 'should + base verb' for healthy daily suggestions without 'to' or verb endings.",
    "expUA": "Для корисних щоденних порад вживається 'should + початкова форма дієслова' без частки 'to'."
  },
  // --- A2 SORULARI (111 - 115 | A1 + A2 Havuzu) ---
  {
    "level": "A2",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Wh- Seyahat Zamanı Sorusu (When does ... have to)",
    "tr": "Turist otelden ne zaman ayrılmak zorunda?",
    "ua": "Коли́ тури́ст пови́нен ви́їхати з готе́лю?",
    "uaPron": "koLI tuRİST poVInen VIyıhatı z hoTElyu",
    "correctIndex": 1,
    "options": [
      {
        "en": "When has the tourist to leave the hotel?",
        "pron": "ven hez dı TUUrıst tu liiv dı houTEL",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' soru yapılırken özneden önce 'does' yardımcı fiili gelmelidir ('When does the tourist have to')."
      },
      {
        "en": "When does the tourist have to leave the hotel?",
        "pron": "ven daz dı TUUrıst hev tu liiv dı houTEL",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "When does the tourist has to leave the hotel?",
        "pron": "ven daz dı TUUrıst hez tu liiv dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'does' yardımcı fiili varken 'has to' değil yalın hali olan 'have to' kullanılır."
      },
      {
        "en": "When do the tourist have to leave the hotel?",
        "pron": "ven duu dı TUUrıst hev tu liiv dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'the tourist' 3. tekil şahıs olduğu için 'do' yerine 'does' yardımcı fiili kullanılmalıdır."
      },
      {
        "en": "When must the tourist to leave the hotel?",
        "pron": "ven mast dı TUUrıst tu liiv dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra asla 'to' getirilmez ('When must the tourist leave')."
      }
    ],
    "expTR": "Tekil öznelerle ayrılış zamanını sorarken 'When + does + tekil özne + have to + yalın fiil (V1)?' dizilimi kullanılır.",
    "expEN": "Use 'When + does + singular subject + have to + base verb?' when asking about check-out or departure times.",
    "expUA": "Для запитання про час виїзду в однині вживається 'When + does + підмет + have to + V1?'."
  },
  {
    "level": "A2",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Geçmiş Zaman İş Zorunluluğu (had to)",
    "tr": "Garson dün akşam yemeği hazırlamak zorunda kaldı.",
    "ua": "Офіціа́нт учо́ра му́сив приготува́ти вече́рю.",
    "uaPron": "ofitsiANT uÇOra MUsıv prıhotuVAtı veÇEryu",
    "correctIndex": 3,
    "options": [
      {
        "en": "The waiter must prepare dinner yesterday.",
        "pron": "dı VEYtır mast priPEER Dİnır YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'yesterday' (dün) geçmiş zaman belirttiği için 'must' yerine geçmiş zorunluluk bildiren 'had to' kullanılmalıdır."
      },
      {
        "en": "The waiter musted prepare dinner yesterday.",
        "pron": "dı VEYtır MAStıd priPEER Dİnır YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinin '-ed' almış geçmiş hali yoktur ('musted' yanlıştır); geçmişte 'had to' kullanılır."
      },
      {
        "en": "The waiter has to prepare dinner yesterday.",
        "pron": "dı VEYtır hez tu priPEER Dİnır YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'has to' şimdiki/geniş zaman zorunluluğudur; 'yesterday' ile 'had to' gerekir."
      },
      {
        "en": "The waiter had to prepare dinner yesterday.",
        "pron": "dı VEYtır hed tu priPEER Dİnır YEStırdey",
        "tag": "Obligation (had to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "The waiter didn't have to prepare dinner yesterday.",
        "pron": "dı VEYtır Dİdınt hev tu priPEER Dİnır YEStırdey",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'didn't have to' hazırlamak zorunda kalmadı anlamı verir; olumlu geçmiş zorunluluk için 'had to' şarttır."
      }
    ],
    "expTR": "Geçmişte yaşanan bir görev zorunluluğunu anlatırken 'had to + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'had to + base verb' to describe an obligation that happened in the past.",
    "expUA": "Для опису обов'язку, що відбувся в минулому, вживається 'had to + початкова форма дієслова'."
  },
  {
    "level": "A2",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Bahçe ve Düzen Kuralı (mustn't)",
    "tr": "Misafirler bahçede oyun oynamamalıdır (yasaktır).",
    "ua": "Гостя́м заборо́нено гра́ти в і́гри в саду́.",
    "uaPron": "hosTYAM zaboROneno HRAtı v İhrı v saDU",
    "correctIndex": 0,
    "options": [
      {
        "en": "Guests mustn't play games in the garden.",
        "pron": "gests MASınt pley geymz in dı GAARdın",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "Guests don't have to play games in the garden.",
        "pron": "gests dount hev tu pley geymz in dı GAARdın",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' oynamak zorunda değiller anlamı verir; yasak bildirmek için 'mustn't' kullanılmalıdır."
      },
      {
        "en": "Guests mustn't to play games in the garden.",
        "pron": "gests MASınt tu pley geymz in dı GAARdın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't play')."
      },
      {
        "en": "Guests mustn't playing games in the garden.",
        "pron": "gests MASınt PLEYing geymz in dı GAARdın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında fiil '-ing' almaz, yalın ('play') kalır."
      },
      {
        "en": "Guests must play games in the garden.",
        "pron": "gests mast pley geymz in dı GAARdın",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu 'must' oynamayı zorunlu kılar; oysa cümle yasak bildirmektedir."
      }
    ],
    "expTR": "Ortak kullanım alanlarındaki yasaklarda 'mustn't + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'mustn't + base verb' for strict prohibitions in shared or private spaces.",
    "expUA": "Для суворих заборон у спільних зонах вживається 'mustn't + початкова форма дієслова'."
  },
  {
    "level": "A2",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Hafta Sonu Gereksizliği (doesn't have to)",
    "tr": "Kuzenim hafta sonu alışveriş merkezine gitmek zorunda değil.",
    "ua": "Моє́му кузе́нові не обов'язко́во йти в торго́вий центр на вихідни́х.",
    "uaPron": "moYEmu kuZEnovi ne obovyazKOvo ytı v torHOvıy tsentr na vıhidNIH",
    "correctIndex": 4,
    "options": [
      {
        "en": "My cousin mustn't go to the shopping mall on the weekend.",
        "pron": "may KAzın MASınt gou tu dı ŞAping mool on dı VİİKend",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' gitmesinin yasak olduğunu söyler; oysa cümle sadece gitme zorunluluğu olmadığını belirtiyor."
      },
      {
        "en": "My cousin don't have to go to the shopping mall on the weekend.",
        "pron": "may KAzın dount hev tu gou tu dı ŞAping mool on dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'My cousin' 3. tekil şahıs olduğu için 'don't' yerine 'doesn't have to' kullanılmalıdır."
      },
      {
        "en": "My cousin hasn't to go to the shopping mall on the weekend.",
        "pron": "may KAzın HEzınt tu gou tu dı ŞAping mool on dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'hasn't to' ile değil 'doesn't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "My cousin doesn't has to go to the shopping mall on the weekend.",
        "pron": "may KAzın DAzınt hez tu gou tu dı ŞAping mool on dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't' yardımcı fiilinden sonra 'has' değil yalın hali olan 'have to' gelir."
      },
      {
        "en": "My cousin doesn't have to go to the shopping mall on the weekend.",
        "pron": "may KAzın DAzınt hev tu gou tu dı ŞAping mool on dı VİİKend",
        "tag": "No Obligation (doesn't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      }
    ],
    "expTR": "3. tekil şahıslarda zorunluluk olmadığını anlatırken 'doesn't have to + yalın fiil (V1)' kullanılır.",
    "expEN": "With third-person singular subjects, use 'doesn't have to + base verb' to express lack of obligation.",
    "expUA": "З підметами 3-ї особи однини для вираження відсутності обов'язку вживається 'doesn't have to + V1'."
  },
  {
    "level": "A2",
    "sentenceType": "ADVICE",
    "category": "Advice - Hava Durumu ve Sağlık Tavsiyesi (shouldn't)",
    "tr": "Yağmurda parkta egzersiz yapmamalısın.",
    "ua": "Тобі́ не ва́рто займа́тися спо́ртом у па́рку під доще́м.",
    "uaPron": "toBİ ne VARto zayMAtısya SPORtom u PARku pid doŞÇEM",
    "correctIndex": 2,
    "options": [
      {
        "en": "You shouldn't to exercise in the park in the rain.",
        "pron": "yuu ŞUdınt tu EKsırsayz in dı paark in dı reyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'shouldn't' kipinden sonra asla 'to' getirilmez ('shouldn't exercise')."
      },
      {
        "en": "You don't have to exercise in the park in the rain.",
        "pron": "yuu dount hev tu EKsırsayz in dı paark in dı reyn",
        "tag": "Anlam Farkı",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' egzersiz yapmak zorunda değilsin anlamı verir; burada sağlığı koruyan bir tavsiye ('shouldn't') vardır."
      },
      {
        "en": "You shouldn't exercise in the park in the rain.",
        "pron": "yuu ŞUdınt EKsırsayz in dı paark in dı reyn",
        "tag": "Advice (shouldn't)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "You shouldn't exercises in the park in the rain.",
        "pron": "yuu ŞUdınt EKsırsayzız in dı paark in dı reyn",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'shouldn't' sonrasında fiil yalın ('exercise') kalır, '-s' almaz."
      },
      {
        "en": "You should exercise in the park in the rain.",
        "pron": "yuu şud EKsırsayz in dı paark in dı reyn",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu 'should' yağmurda egzersiz yapmayı tavsiye eder; oysa cümle olumsuz tavsiye vermektedir."
      }
    ],
    "expTR": "Olumsuz hava koşullarında yapılmaması önerilen durumlar için 'shouldn't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'shouldn't + base verb' to advise against exercising in bad weather.",
    "expUA": "Щоб порадити не тренуватися в негоду, вживається 'shouldn't + початкова форма дієслова'."
  },
  // --- B1 SORULARI (116 - 120 | A1 + A2 + B1 Havuzu) ---
  {
    "level": "B1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Spor ve Wh- Kontrol Sorusu (What does ... have to)",
    "tr": "Antrenör maçtan önce neyi kontrol etmek zorunda?",
    "ua": "Що тре́нер пови́нен переві́рити пе́ред гро́ю?",
    "uaPron": "şço TREner poVInen pereVİrıtı PEred HROyu",
    "correctIndex": 4,
    "options": [
      {
        "en": "What has the coach to check before the game?",
        "pron": "vat hez dı kouç tu çek biFOOR dı geym",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' soru yapılırken özneden önce 'does' yardımcı fiili gelmelidir ('What does the coach have to')."
      },
      {
        "en": "What does the coach has to check before the game?",
        "pron": "vat daz dı kouç hez tu çek biFOOR dı geym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'does' yardımcı fiili varken 'has to' değil yalın hali olan 'have to' kullanılır."
      },
      {
        "en": "What do the coach have to check before the game?",
        "pron": "vat duu dı kouç hev tu çek biFOOR dı geym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'the coach' 3. tekil şahıs olduğu için 'do' yerine 'does' yardımcı fiili kullanılmalıdır."
      },
      {
        "en": "What must the coach to check before the game?",
        "pron": "vat mast dı kouç tu çek biFOOR dı geym",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra asla 'to' getirilmez ('What must the coach check')."
      },
      {
        "en": "What does the coach have to check before the game?",
        "pron": "vat daz dı kouç hev tu çek biFOOR dı geym",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      }
    ],
    "expTR": "Tekil öznelerle kontrol veya hazırlık sorarken 'What + does + tekil özne + have to + V1?' dizilimi kullanılır.",
    "expEN": "Use 'What + does + singular subject + have to + base verb?' when asking what needs to be checked.",
    "expUA": "Для запитання про те, що потрібно перевірити в однині, вживається 'What + does + підмет + have to + V1?'."
  },
  {
    "level": "B1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Geçmiş Zaman Ulaşım Zorunluluğu (had to)",
    "tr": "Yolcular dün trafik yüzünden tren istasyonunda beklemek zorunda kaldı.",
    "ua": "Пасажи́ри вчо́ра му́сили чека́ти на залізни́чному вокза́лі че́рез тра́фік.",
    "uaPron": "pasaJIrı VÇOra MUsılı çeKAtı na zalizNIÇnomu vokZAli ÇErez TRAfik",
    "correctIndex": 2,
    "options": [
      {
        "en": "The passengers must wait at the train station because of the traffic yesterday.",
        "pron": "dı PEsıncırz mast veyt et dı treyn STEYşın biKOZ ov dı TREfik YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'yesterday' (dün) geçmiş zaman belirttiği için 'must' yerine geçmiş zorunluluk bildiren 'had to' kullanılmalıdır."
      },
      {
        "en": "The passengers musted wait at the train station because of the traffic yesterday.",
        "pron": "dı PEsıncırz MAStıd veyt et dı treyn STEYşın biKOZ ov dı TREfik YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinin '-ed' almış geçmiş hali yoktur ('musted' yanlıştır); geçmişte 'had to' kullanılır."
      },
      {
        "en": "The passengers had to wait at the train station because of the traffic yesterday.",
        "pron": "dı PEsıncırz hed tu veyt et dı treyn STEYşın biKOZ ov dı TREfik YEStırdey",
        "tag": "Obligation (had to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "The passengers have to wait at the train station because of the traffic yesterday.",
        "pron": "dı PEsıncırz hev tu veyt et dı treyn STEYşın biKOZ ov dı TREfik YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' şimdiki/geniş zaman zorunluluğudur; 'yesterday' ile 'had to' gerekir."
      },
      {
        "en": "The passengers didn't have to wait at the train station because of the traffic yesterday.",
        "pron": "dı PEsıncırz Dİdınt hev tu veyt et dı treyn STEYşın biKOZ ov dı TREfik YEStırdey",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'didn't have to' beklemek zorunda kalmadılar anlamı verir; olumlu geçmiş zorunluluk için 'had to' şarttır."
      }
    ],
    "expTR": "Geçmişteki bir aksilik yüzünden yaşanan mecburiyeti anlatırken 'had to + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'had to + base verb' to describe a past obligation caused by traffic delays.",
    "expUA": "Для опису вимушеного очікування в минулому через трафік вживається 'had to + V1'."
  },
  {
    "level": "B1",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Şirket ve Teknoloji Yasağı (mustn't)",
    "tr": "İş arkadaşları şirkette internet bağlantısını kesmemelidir (bozmamalıdır).",
    "ua": "Коле́гам заборо́нено перерива́ти інтерне́т-з'єдна́ння в компа́нії.",
    "uaPron": "koLEham zaboROneno pererıVAtı interNET-zyedNANnya v komPAniyi",
    "correctIndex": 0,
    "options": [
      {
        "en": "Coworkers mustn't break the internet connection at the company.",
        "pron": "KOUvörkırz MASınt breyk di İNtırnet kıNEKşın et dı KAMpıni",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "Coworkers don't have to break the internet connection at the company.",
        "pron": "KOUvörkırz dount hev tu breyk di İNtırnet kıNEKşın et dı KAMpıni",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' bozmak zorunda değiller anlamı verir; iş yeri yasağı için 'mustn't' kullanılmalıdır."
      },
      {
        "en": "Coworkers mustn't to break the internet connection at the company.",
        "pron": "KOUvörkırz MASınt tu breyk di İNtırnet kıNEKşın et dı KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't break')."
      },
      {
        "en": "Coworkers mustn't breaking the internet connection at the company.",
        "pron": "KOUvörkırz MASınt BREYking di İNtırnet kıNEKşın et dı KAMpıni",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında fiil '-ing' almaz, yalın ('break') kalır."
      },
      {
        "en": "Coworkers must break the internet connection at the company.",
        "pron": "KOUvörkırz mast breyk di İNtırnet kıNEKşın et dı KAMpıni",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu 'must' bağlantıyı kesmeyi zorunlu kılar; oysa cümle yasak bildirmektedir."
      }
    ],
    "expTR": "İş yerindeki sistem ve bağlantı yasaklarında 'mustn't + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'mustn't + base verb' for strict workplace rules against disrupting connections.",
    "expUA": "Для суворих робочих правил щодо збереження зв'язку вживається 'mustn't + V1'."
  },
  {
    "level": "B1",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Yönetim ve Gereksizlik (doesn't have to)",
    "tr": "Patronum bugün sözleşmeyi açıklamak zorunda değil.",
    "ua": "Моє́му бо́сові не обов'язко́во пояснюва́ти контра́кт сього́дні.",
    "uaPron": "moYEmu BOsovi ne obovyazKOvo poYASnyuvatı konTRAKT syoHODni",
    "correctIndex": 3,
    "options": [
      {
        "en": "My boss mustn't explain the contract today.",
        "pron": "may boos MASınt ikSPLEYN dı KANtrekt tıDEY",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' açıklamasının yasak olduğunu söyler; oysa cümle sadece zorunluluk olmadığını belirtiyor."
      },
      {
        "en": "My boss don't have to explain the contract today.",
        "pron": "may boos dount hev tu ikSPLEYN dı KANtrekt tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'My boss' 3. tekil şahıs olduğu için 'don't' yerine 'doesn't have to' kullanılmalıdır."
      },
      {
        "en": "My boss hasn't to explain the contract today.",
        "pron": "may boos HEzınt tu ikSPLEYN dı KANtrekt tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'hasn't to' ile değil 'doesn't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "My boss doesn't have to explain the contract today.",
        "pron": "may boos DAzınt hev tu ikSPLEYN dı KANtrekt tıDEY",
        "tag": "No Obligation (doesn't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "My boss doesn't has to explain the contract today.",
        "pron": "may boos DAzınt hez tu ikSPLEYN dı KANtrekt tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't' yardımcı fiilinden sonra 'has' değil yalın hali olan 'have to' gelir."
      }
    ],
    "expTR": "3. tekil şahıslarda bir görevi yapma zorunluluğu olmadığını belirtmek için 'doesn't have to + V1' kullanılır.",
    "expEN": "With third-person singular subjects, use 'doesn't have to + base verb' to indicate lack of obligation.",
    "expUA": "З підметами 3-ї особи однини для вираження відсутності обов'язку вживається 'doesn't have to + V1'."
  },
  {
    "level": "B1",
    "sentenceType": "ADVICE",
    "category": "Advice - Sağlık ve Güven Tavsiyesi (should)",
    "tr": "Bir kaza veya yaralanmadan sonra dinlenmeli ve doktora güvenmeliyiz.",
    "ua": "Нам ва́рто відпочи́ти та дові́ряти лі́карю пі́сля неща́сного ви́падку або́ тра́вми.",
    "uaPron": "nam VARto vidpoÇItı ta doVİryatı Lİkaryu PİSlya neŞÇASnoho VIpadku aBO TRAVmı",
    "correctIndex": 1,
    "options": [
      {
        "en": "We should to rest and trust the doctor after an accident or injury.",
        "pron": "vii şud tu rest end trast dı DAKtır EFtır en EKsıdınt oor İNcıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra asla 'to' getirilmez ('should rest and trust')."
      },
      {
        "en": "We should rest and trust the doctor after an accident or injury.",
        "pron": "vii şud rest end trast dı DAKtır EFtır en EKsıdınt oor İNcıri",
        "tag": "Advice (should)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "We mustn't rest and trust the doctor after an accident or injury.",
        "pron": "vii MASınt rest end trast dı DAKtır EFtır en EKsıdınt oor İNcıri",
        "tag": "Zıt Kip Çeldiricisi",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' dinlenmeyi yasaklar; oysa cümle iyileşme için tavsiye vermektedir."
      },
      {
        "en": "We should rested and trusted the doctor after an accident or injury.",
        "pron": "vii şud REStıd end TRAStıd dı DAKtır EFtır en EKsıdınt oor İNcıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' sonrasında fiiller '-ed' almaz, yalın ('rest and trust') kalır."
      },
      {
        "en": "We should resting and trusting the doctor after an accident or injury.",
        "pron": "vii şud RESting end TRASting dı DAKtır EFtır en EKsıdınt oor İNcıri",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra fiiller '-ing' almaz, yalın kalır."
      }
    ],
    "expTR": "Olumlu sağlık tavsiyelerinde 'should' kipinden sonra 'and' ile bağlanan her iki fiil de yalın ('rest and trust') kullanılır.",
    "expEN": "In positive health advice, both verbs joined by 'and' after 'should' remain in their base form.",
    "expUA": "У корисних порадах щодо здоров'я обидва дієслова, з'єднані сполучником 'and' після 'should', вживаються у початковій формі."
  },
  /* ==========================================================================
     PAKET 9 (SORULAR: 121 - 135 | A1: 5, A2: 5, B1: 5)
     Katı Kelime Havuzu Uyumlu • modals-obligation-prohibition-advice-questions.js
     ========================================================================== */
  // --- A1 SORULARI (121 - 125 | Maksimum 7 Kelime, Sadece A1 Havuzu) ---
  {
    "level": "A1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Günlük Ulaşım Zorunluluğu (have to)",
    "tr": "Otobüsü beklemek zorundayız.",
    "ua": "Ми повинні́ чека́ти на авто́бус.",
    "uaPron": "mı poVINni çeKAtı na avTObus",
    "correctIndex": 2,
    "options": [
      {
        "en": "We have wait for the bus.",
        "pron": "vii hev veyt for dı bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' zorunluluk anlamında 'to' olmadan kullanılmaz; 'have to wait' olmalıdır."
      },
      {
        "en": "We must to wait for the bus.",
        "pron": "vii mast tu veyt for dı bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra asla 'to' getirilmez ('must wait')."
      },
      {
        "en": "We have to wait for the bus.",
        "pron": "vii hev tu veyt for dı bas",
        "tag": "Obligation (have to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "We don't have to wait for the bus.",
        "pron": "vii dount hev tu veyt for dı bas",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' beklemek zorunda değiliz anlamı verir; cümle olumlu zorunluluk bildirmektedir."
      },
      {
        "en": "We has to wait for the bus.",
        "pron": "vii hez tu veyt for dı bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'We' çoğul öznesi ile 'has to' değil 'have to' kullanılır."
      }
    ],
    "expTR": "Çoğul öznelerde günlük zorunluluk bildirirken 'have to + yalın fiil (V1)' kalıbı kullanılır.",
    "expEN": "Use 'have to + base verb' with plural subjects to express daily obligations.",
    "expUA": "З підметами у множині для вираження обов'язку вживається 'have to + початкова форма дієслова'."
  },
  {
    "level": "A1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Geçmiş Zaman Zorunluluğu (had to)",
    "tr": "Öğretmen pencereyi açmak zorunda kaldı.",
    "ua": "Вчи́тель му́сив відчини́ти вікно́.",
    "uaPron": "VÇItel MUsıv vidçıNItı vikNO",
    "correctIndex": 0,
    "options": [
      {
        "en": "The teacher had to open the window.",
        "pron": "dı Tİİçır hed tu OUpın dı VİNdou",
        "tag": "Obligation (had to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "The teacher musted open the window.",
        "pron": "dı Tİİçır MAStıd OUpın dı VİNdou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinin '-ed' almış geçmiş hali yoktur ('musted' yanlıştır); geçmişte 'had to' kullanılır."
      },
      {
        "en": "The teacher had open the window.",
        "pron": "dı Tİİçır hed OUpın dı VİNdou",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'had' zorunluluk anlamında 'to' olmadan kullanılmaz; 'had to open' olmalıdır."
      },
      {
        "en": "The teacher didn't have to open the window.",
        "pron": "dı Tİİçır Dİdınt hev tu OUpın dı VİNdou",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'didn't have to' açmak zorunda kalmadı anlamı verir; olumlu geçmiş zorunluluk için 'had to' şarttır."
      },
      {
        "en": "The teacher has to open the window.",
        "pron": "dı Tİİçır hez tu OUpın dı VİNdou",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "Cümle geçmişte gerçekleşen bir zorunluluğu ('zorunda kaldı') anlattığı için 'has to' değil 'had to' kullanılır."
      }
    ],
    "expTR": "Geçmişte yaşanan bir mecburiyeti anlatırken tüm öznelerle 'had to + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'had to + base verb' to express a past obligation for any subject.",
    "expUA": "Для вираження обов'язку в минулому для всіх підметів вживається 'had to + початкова форма дієслова'."
  },
  {
    "level": "A1",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Sınıf İçi Yasak (mustn't)",
    "tr": "Öğrenciler sınıfta telefonlara bakmamalıdır (yasaktır).",
    "ua": "У́чням заборо́нено диви́тися в телефо́ни в кла́сі.",
    "uaPron": "UÇnyam zaboROneno dıVItısya v teleFOnı v KLAsi",
    "correctIndex": 4,
    "options": [
      {
        "en": "Students don't have to look at phones in class.",
        "pron": "STUUdınts dount hev tu luk et founz in kles",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' bakmak zorunda değiller anlamı verir; sınıf kuralı ve yasak için 'mustn't' kullanılmalıdır."
      },
      {
        "en": "Students mustn't to look at phones in class.",
        "pron": "STUUdınts MASınt tu luk et founz in kles",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't look')."
      },
      {
        "en": "Students mustn't looking at phones in class.",
        "pron": "STUUdınts MASınt LUking et founz in kles",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra fiil '-ing' almaz, yalın ('look') olmalıdır."
      },
      {
        "en": "Students must look at phones in class.",
        "pron": "STUUdınts mast luk et founz in kles",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu 'must' telefonlara bakmayı zorunlu kılar; oysa cümle yasak bildirmektedir."
      },
      {
        "en": "Students mustn't look at phones in class.",
        "pron": "STUUdınts MASınt luk et founz in kles",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      }
    ],
    "expTR": "Kesin yasaklarda tüm öznelerle 'mustn't + yalın fiil (V1)' kullanılır; 'to' veya fiil eki almaz.",
    "expEN": "For strict prohibitions, use 'mustn't + base verb' without 'to' or verb endings.",
    "expUA": "Для суворих заборон вживається 'mustn't + початкова форма дієслова' без частки 'to'."
  },
  {
    "level": "A1",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Ev İşi Gereksizliği (doesn't have to)",
    "tr": "Annem akşam yemeği pişirmek zorunda değil.",
    "ua": "Мої́й ма́мі не обов'язко́во готува́ти вече́рю.",
    "uaPron": "moYİY MAmi ne obovyazKOvo hotuVAtı veÇEryu",
    "correctIndex": 1,
    "options": [
      {
        "en": "My mother mustn't cook dinner.",
        "pron": "may MAdır MASınt kuk Dİnır",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' pişirmesinin yasak olduğunu söyler; oysa cümle sadece zorunluluk olmadığını belirtiyor."
      },
      {
        "en": "My mother doesn't have to cook dinner.",
        "pron": "may MAdır DAzınt hev tu kuk Dİnır",
        "tag": "No Obligation (doesn't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "My mother don't have to cook dinner.",
        "pron": "may MAdır dount hev tu kuk Dİnır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'My mother' (She) 3. tekil şahıs olduğu için 'don't' yerine 'doesn't have to' kullanılmalıdır."
      },
      {
        "en": "My mother hasn't to cook dinner.",
        "pron": "may MAdır HEzınt tu kuk Dİnır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'hasn't to' ile değil 'doesn't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "My mother doesn't has to cook dinner.",
        "pron": "may MAdır DAzınt hez tu kuk Dİnır",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't' yardımcı fiilinden sonra 'has' değil yalın hali olan 'have to' gelir."
      }
    ],
    "expTR": "3. tekil şahıslarda bir işi yapma zorunluluğu olmadığını belirtmek için 'doesn't have to + V1' kullanılır.",
    "expEN": "With third-person singular subjects, use 'doesn't have to + base verb' to show lack of obligation.",
    "expUA": "З підметами 3-ї особи однини для вираження відсутності обов'язку вживається 'doesn't have to + V1'."
  },
  {
    "level": "A1",
    "sentenceType": "ADVICE",
    "category": "Advice - Sağlık Tavsiyesi (should)",
    "tr": "Bugün doktoru dinlemelisin.",
    "ua": "Тобі́ ва́рто послу́хати лі́каря сього́дні.",
    "uaPron": "toBİ VARto poSLUhatı Lİkarya syoHODni",
    "correctIndex": 3,
    "options": [
      {
        "en": "You should to listen to the doctor today.",
        "pron": "yuu şud tu Lİsın tu dı DAKtır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra asla 'to' gelmez ('should listen')."
      },
      {
        "en": "You should listening to the doctor today.",
        "pron": "yuu şud Lİsınıng tu dı DAKtır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra fiil '-ing' almaz, yalın ('listen') kalır."
      },
      {
        "en": "You mustn't listen to the doctor today.",
        "pron": "yuu MASınt Lİsın tu dı DAKtır tıDEY",
        "tag": "Zıt Kip Çeldiricisi",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' doktoru dinlemeyi yasaklar; oysa cümle yapıcı bir tavsiye vermektedir."
      },
      {
        "en": "You should listen to the doctor today.",
        "pron": "yuu şud Lİsın tu dı DAKtır tıDEY",
        "tag": "Advice (should)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "You should listens to the doctor today.",
        "pron": "yuu şud Lİsınz tu dı DAKtır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' sonrasında gelen fiile '-s' takısı eklenmez."
      }
    ],
    "expTR": "Olumlu tavsiyelerde 'should + yalın fiil (V1)' kullanılır; 'to' veya fiil eki almaz.",
    "expEN": "Use 'should + base verb' for positive advice without 'to' or verb endings.",
    "expUA": "Для корисних порад вживається 'should + початкова форма дієслова' без частки 'to'."
  },
  // --- A2 SORULARI (126 - 130 | A1 + A2 Havuzu) ---
  {
    "level": "A2",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Wh- Kişi Zorunluluğu Sorusu (Who has to)",
    "tr": "Bavulu otele kim getirmek zorunda?",
    "ua": "Хто пови́нен привезти́ валі́зу в готе́ль?",
    "uaPron": "hto poVInen prıvezTI vaLİzu v hoTEL",
    "correctIndex": 1,
    "options": [
      {
        "en": "Who have to bring the suitcase to the hotel?",
        "pron": "huu hev tu bring dı SUUTkeys tu dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'Who' özne konumunda 3. tekil şahıs gibi çekimlenir; 'have to' yerine 'has to' kullanılmalıdır."
      },
      {
        "en": "Who has to bring the suitcase to the hotel?",
        "pron": "huu hez tu bring dı SUUTkeys tu dı houTEL",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "Who must to bring the suitcase to the hotel?",
        "pron": "huu mast tu bring dı SUUTkeys tu dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinden sonra asla 'to' getirilmez ('Who must bring')."
      },
      {
        "en": "Who does has to bring the suitcase to the hotel?",
        "pron": "huu daz hez tu bring dı SUUTkeys tu dı houTEL",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "Özne soran 'Who' sorularında araya 'does' yardımcı fiili girmez."
      },
      {
        "en": "Who has bring the suitcase to the hotel?",
        "pron": "huu hez bring dı SUUTkeys tu dı houTEL",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'has' zorunluluk anlamında 'to' olmadan kullanılmaz; 'has to bring' olmalıdır."
      }
    ],
    "expTR": "Sorumluluğun kimde olduğunu sorarken 'Who + has to + yalın fiil (V1)?' soru yapısı kullanılır.",
    "expEN": "Use 'Who + has to + base verb?' when asking who is obligated to bring or do something.",
    "expUA": "Коли запитуємо, хто повинен виконати дію, вживається 'Who + has to + початкова форма дієслова?'."
  },
  {
    "level": "A2",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Geçmiş Zaman İş Zorunluluğu (had to)",
    "tr": "Kasiyer dün markette parayı bulmak zorunda kaldı.",
    "ua": "Каси́р учо́ра му́сив знайти́ гро́ші в продукто́вому магази́ні.",
    "uaPron": "kaSIR uÇOra MUsıv znayTI HROşi v produkTOvomu mahaZIni",
    "correctIndex": 4,
    "options": [
      {
        "en": "The cashier must find the money at the grocery store yesterday.",
        "pron": "dı keŞİİR mast faynd dı MAni et dı GROUsıri stoor YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'yesterday' (dün) geçmiş zaman belirttiği için 'must' yerine geçmiş zorunluluk bildiren 'had to' kullanılmalıdır."
      },
      {
        "en": "The cashier musted find the money at the grocery store yesterday.",
        "pron": "dı keŞİİR MAStıd faynd dı MAni et dı GROUsıri stoor YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinin '-ed' almış geçmiş hali yoktur ('musted' yanlıştır); geçmişte 'had to' kullanılır."
      },
      {
        "en": "The cashier has to find the money at the grocery store yesterday.",
        "pron": "dı keŞİİR hez tu faynd dı MAni et dı GROUsıri stoor YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'has to' şimdiki/geniş zaman zorunluluğudur; 'yesterday' ile 'had to' gerekir."
      },
      {
        "en": "The cashier didn't have to find the money at the grocery store yesterday.",
        "pron": "dı keŞİİR Dİdınt hev tu faynd dı MAni et dı GROUsıri stoor YEStırdey",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'didn't have to' bulmak zorunda kalmadı anlamı verir; olumlu geçmiş zorunluluk için 'had to' şarttır."
      },
      {
        "en": "The cashier had to find the money at the grocery store yesterday.",
        "pron": "dı keŞİİR hed tu faynd dı MAni et dı GROUsıri stoor YEStırdey",
        "tag": "Obligation (had to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      }
    ],
    "expTR": "Geçmişte yaşanan bir mecburiyeti anlatırken 'had to + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'had to + base verb' to describe a past obligation.",
    "expUA": "Для вираження обов'язку в минулому вживається 'had to + початкова форма дієслова'."
  },
  {
    "level": "A2",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Ev İçi Kural ve Yasak (mustn't)",
    "tr": "Oturma odasında oyun oynamamalıyız (yasaktır).",
    "ua": "Нам заборо́нено гра́ти в і́гри у віта́льні.",
    "uaPron": "nam zaboROneno HRAtı v İhrı u viTALni",
    "correctIndex": 2,
    "options": [
      {
        "en": "We don't have to play games in the living room.",
        "pron": "vii dount hev tu pley geymz in dı Lİving ruum",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' oynamak zorunda değiliz anlamı verir; yasak bildirmek için 'mustn't' kullanılmalıdır."
      },
      {
        "en": "We mustn't to play games in the living room.",
        "pron": "vii MASınt tu pley geymz in dı Lİving ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't play')."
      },
      {
        "en": "We mustn't play games in the living room.",
        "pron": "vii MASınt pley geymz in dı Lİving ruum",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "We mustn't playing games in the living room.",
        "pron": "vii MASınt PLEYing geymz in dı Lİving ruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra fiil '-ing' almaz, yalın ('play') olmalıdır."
      },
      {
        "en": "We must play games in the living room.",
        "pron": "vii mast pley geymz in dı Lİving ruum",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu 'must' oynamayı zorunlu kılar; oysa cümle yasak bildirmektedir."
      }
    ],
    "expTR": "Kesin yasaklarda tüm öznelerle 'mustn't + yalın fiil (V1)' kullanılır; 'to' veya fiil eki almaz.",
    "expEN": "Use 'mustn't + base verb' for strict prohibitions without 'to' or verb endings.",
    "expUA": "Для суворих заборон вживається 'mustn't + початкова форма дієслова' без частки 'to'."
  },
  {
    "level": "A2",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Hafta Sonu Gereksizliği (don't have to)",
    "tr": "Hafta sonu ev ödevi yapmak zorunda değilsin.",
    "ua": "Тобі́ не обов'язко́во роби́ти дома́шнє завда́ння на вихідни́х.",
    "uaPron": "toBİ ne obovyazKOvo roBItı doMAŞnye zavDANnya na vıhidNIH",
    "correctIndex": 0,
    "options": [
      {
        "en": "You don't have to do homework on the weekend.",
        "pron": "yuu dount hev tu duu HOUMvörk on dı VİİKend",
        "tag": "No Obligation (don't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "You mustn't do homework on the weekend.",
        "pron": "yuu MASınt duu HOUMvörk on dı VİİKend",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' ödev yapmanın yasak olduğunu söyler; oysa cümle sadece zorunluluk olmadığını belirtiyor."
      },
      {
        "en": "You haven't to do homework on the weekend.",
        "pron": "yuu HEvınt tu duu HOUMvörk on dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'haven't to' ile değil 'don't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "You don't have do homework on the weekend.",
        "pron": "yuu dount hev duu HOUMvörk on dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have' sonrasında mutlaka 'to' ('don't have to do') bulunmalıdır."
      },
      {
        "en": "You doesn't have to do homework on the weekend.",
        "pron": "yuu DAzınt hev tu duu HOUMvörk on dı VİİKend",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'You' öznesi ile 'doesn't' değil 'don't have to' kullanılır."
      }
    ],
    "expTR": "Bir şeyi yapma zorunluluğu yoksa 'don't have to + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'don't have to + base verb' when there is no obligation to do something.",
    "expUA": "Коли немає обов'язку щось робити, вживається конструкція 'don't have to + початкова форма дієслова'."
  },
  {
    "level": "A2",
    "sentenceType": "ADVICE",
    "category": "Advice - Tatil Hazırlığı Tavsiyesi (should)",
    "tr": "Tatil için kıyafet ve ayakkabı seçmeliyiz.",
    "ua": "Нам ва́рто обра́ти о́дяг і взуття́ для відпу́стки.",
    "uaPron": "nam VARto obRAtı Odyah i vzutTYA dlya vidPUSTkı",
    "correctIndex": 3,
    "options": [
      {
        "en": "We should to choose clothes and shoes for the vacation.",
        "pron": "vii şud tu çuuz kloudz end şuuz for dı veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra asla 'to' getirilmez ('should choose')."
      },
      {
        "en": "We should choosing clothes and shoes for the vacation.",
        "pron": "vii şud ÇUUzing kloudz end şuuz for dı veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra fiil '-ing' almaz, yalın ('choose') kalır."
      },
      {
        "en": "We mustn't choose clothes and shoes for the vacation.",
        "pron": "vii MASınt çuuz kloudz end şuuz for dı veyKEYşın",
        "tag": "Zıt Kip Çeldiricisi",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kıyafet seçmeyi yasaklar; oysa cümle tatil hazırlığı için tavsiye vermektedir."
      },
      {
        "en": "We should choose clothes and shoes for the vacation.",
        "pron": "vii şud çuuz kloudz end şuuz for dı veyKEYşın",
        "tag": "Advice (should)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "We should chose clothes and shoes for the vacation.",
        "pron": "vii şud çouz kloudz end şuuz for dı veyKEYşın",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' sonrasında fiilin geçmiş hali ('chose') değil yalın hali ('choose') kullanılır."
      }
    ],
    "expTR": "Olumlu hazırlık tavsiyelerinde 'should + yalın fiil (V1)' kullanılır; 'to' veya fiil eki almaz.",
    "expEN": "Use 'should + base verb' for positive preparation advice without 'to' or verb endings.",
    "expUA": "Для корисних порад щодо підготовки вживається 'should + початкова форма дієслова' без 'to'."
  },
  // --- B1 SORULARI (131 - 135 | A1 + A2 + B1 Havuzu) ---
  {
    "level": "B1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Wh- Ulaşım Zamanı Sorusu (What time do we have to)",
    "tr": "Havaalanına saat kaçta ulaşmak zorundayız?",
    "ua": "О ко́трій годи́ні ми повинні́ діста́тися до аеропо́рту?",
    "uaPron": "o KOTriy hoDIni mı poVINni disTAtısya do aeroPORtu",
    "correctIndex": 3,
    "options": [
      {
        "en": "What time have we to reach the airport?",
        "pron": "vat taym hev vii tu riiç di EERport",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' soru yapılırken özneden önce 'do' yardımcı fiili gelmelidir ('What time do we have to')."
      },
      {
        "en": "What time do we must reach the airport?",
        "pron": "vat taym duu vii mast riiç di EERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipi 'do' yardımcı fiiliyle birlikte kullanılmaz."
      },
      {
        "en": "What time do we have reach the airport?",
        "pron": "vat taym duu vii hev riiç di EERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' zorunluluk anlamında 'to' olmadan kullanılmaz; 'have to reach' olmalıdır."
      },
      {
        "en": "What time do we have to reach the airport?",
        "pron": "vat taym duu vii hev tu riiç di EERport",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "What time does we have to reach the airport?",
        "pron": "vat taym daz vii hev tu riiç di EERport",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'we' çoğul özne olduğu için 'does' yerine 'do' yardımcı fiili kullanılmalıdır."
      }
    ],
    "expTR": "Varış saatini soran zorunluluk cümlelerinde 'What time + do/does + özne + have to + V1?' dizilimi kullanılır.",
    "expEN": "Use 'What time + do/does + subject + have to + base verb?' when asking about required arrival times.",
    "expUA": "Для запитання про необхідний час прибуття вживається 'What time + do/does + підмет + have to + V1?'."
  },
  {
    "level": "B1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Geçmiş Zaman İş Zorunluluğu (had to)",
    "tr": "Yönetici dün şirketteki gürültü ve sorun hakkında tartışmak (görüşmek) zorunda kaldı.",
    "ua": "Ме́неджер учо́ра му́сив обговори́ти шум і пробле́му в компа́нії.",
    "uaPron": "MEnejer uÇOra MUsıv obhovoRItı şum i probLEmu v komPAniyi",
    "correctIndex": 0,
    "options": [
      {
        "en": "The manager had to discuss the noise and problem at the company yesterday.",
        "pron": "dı MEnıcır hed tu dıSKAS dı noyz end PRAblım et dı KAMpıni YEStırdey",
        "tag": "Obligation (had to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "The manager must discuss the noise and problem at the company yesterday.",
        "pron": "dı MEnıcır mast dıSKAS dı noyz end PRAblım et dı KAMpıni YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'yesterday' (dün) geçmiş zaman belirttiği için 'must' yerine geçmiş zorunluluk bildiren 'had to' kullanılmalıdır."
      },
      {
        "en": "The manager musted discuss the noise and problem at the company yesterday.",
        "pron": "dı MEnıcır MAStıd dıSKAS dı noyz end PRAblım et dı KAMpıni YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinin '-ed' almış geçmiş hali yoktur ('musted' yanlıştır); geçmişte 'had to' kullanılır."
      },
      {
        "en": "The manager has to discuss the noise and problem at the company yesterday.",
        "pron": "dı MEnıcır hez tu dıSKAS dı noyz end PRAblım et dı KAMpıni YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'has to' şimdiki/geniş zaman zorunluluğudur; 'yesterday' ile 'had to' gerekir."
      },
      {
        "en": "The manager didn't have to discuss the noise and problem at the company yesterday.",
        "pron": "dı MEnıcır Dİdınt hev tu dıSKAS dı noyz end PRAblım et dı KAMpıni YEStırdey",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'didn't have to' görüşmek zorunda kalmadı anlamı verir; olumlu geçmiş zorunluluk için 'had to' şarttır."
      }
    ],
    "expTR": "Geçmişteki bir iş görüşmesi veya sorun çözme zorunluluğunu anlatırken 'had to + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'had to + base verb' to describe a past obligation to discuss an issue.",
    "expUA": "Для вираження обов'язку обговорити проблему в минулому вживається 'had to + V1'."
  },
  {
    "level": "B1",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Toplu Taşıma Uyarısı ve Yasak (mustn't)",
    "tr": "Yolcular metroda veya otobüste çantalarını unutmamalıdır (kesinlikle unutmamalı).",
    "ua": "Пасажи́ри не повинні́ забува́ти свої́ су́мки в метро́ або́ авто́бусі.",
    "uaPron": "pasaJIrı ne poVINni zabuVAtı svoYİ SUMkı v metRO aBO avTObusi",
    "correctIndex": 4,
    "options": [
      {
        "en": "Passengers don't have to forget their bags on the subway or bus.",
        "pron": "PEsıncırz dount hev tu forGET deır begz on dı SABvey oor bas",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' unutmak zorunda değiller anlamı verir; güvenlik uyarısı ve yasak için 'mustn't' gerekir."
      },
      {
        "en": "Passengers mustn't to forget their bags on the subway or bus.",
        "pron": "PEsıncırz MASınt tu forGET deır begz on dı SABvey oor bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't forget')."
      },
      {
        "en": "Passengers mustn't forgetting their bags on the subway or bus.",
        "pron": "PEsıncırz MASınt forGEting deır begz on dı SABvey oor bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında fiil '-ing' almaz, yalın ('forget') kalır."
      },
      {
        "en": "Passengers mustn't forgot their bags on the subway or bus.",
        "pron": "PEsıncırz MASınt forGAT deır begz on dı SABvey oor bas",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra fiilin 2. hali ('forgot') değil yalın hali ('forget') kullanılır."
      },
      {
        "en": "Passengers mustn't forget their bags on the subway or bus.",
        "pron": "PEsıncırz MASınt forGET deır begz on dı SABvey oor bas",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      }
    ],
    "expTR": "Toplu taşımada eşya güvenliğiyle ilgili kesin uyarılarda 'mustn't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'mustn't + base verb' for critical reminders and safety rules on public transit.",
    "expUA": "Для критичних застережень у громадському транспорті вживається 'mustn't + V1'."
  },
  {
    "level": "B1",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Yardımlaşma ve Gereksizlik (don't have to)",
    "tr": "Bugün arkadaşımıza şemsiye ödünç vermek zorunda değiliz.",
    "ua": "Нам не обов'язко́во позича́ти парасо́льку на́шому дру́гові сього́дні.",
    "uaPron": "nam ne obovyazKOvo pozıÇAtı paraSOLku NAşomu DRUhovi syoHODni",
    "correctIndex": 2,
    "options": [
      {
        "en": "We mustn't lend an umbrella to our friend today.",
        "pron": "vii MASınt lend en amBREla tu aur frend tıDEY",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' ödünç vermenin yasak olduğunu söyler; oysa cümle sadece zorunluluk olmadığını belirtiyor."
      },
      {
        "en": "We haven't to lend an umbrella to our friend today.",
        "pron": "vii HEvınt tu lend en amBREla tu aur frend tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'haven't to' ile değil 'don't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "We don't have to lend an umbrella to our friend today.",
        "pron": "vii dount hev tu lend en amBREla tu aur frend tıDEY",
        "tag": "No Obligation (don't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "We don't have lend an umbrella to our friend today.",
        "pron": "vii dount hev lend en amBREla tu aur frend tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have' sonrasında mutlaka 'to' ('don't have to lend') bulunmalıdır."
      },
      {
        "en": "We doesn't have to lend an umbrella to our friend today.",
        "pron": "vii DAzınt hev tu lend en amBREla tu aur frend tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'We' öznesi ile 'doesn't' değil 'don't have to' kullanılır."
      }
    ],
    "expTR": "Bir şeyi yapma zorunluluğu olmadığını anlatırken 'don't have to + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'don't have to + base verb' when there is no obligation to lend or provide something.",
    "expUA": "Коли немає обов'язку щось позичати чи надавати, вживається 'don't have to + V1'."
  },
  {
    "level": "B1",
    "sentenceType": "ADVICE",
    "category": "Advice - Sınav ve Alışkanlık Geliştirme Tavsiyesi (should)",
    "tr": "Sınavdan önce alışkanlıklarımızı geliştirmeli ve kütüphanede ders çalışmalıyız.",
    "ua": "Нам ва́рто покра́щити на́ші зви́чки та вчи́тися в бібліоте́ці пе́ред і́спитом.",
    "uaPron": "nam VARto pokRAşçıtı NAşi ZVIçkı ta VÇItısya v biblioTEtsi PEred İSpıtom",
    "correctIndex": 1,
    "options": [
      {
        "en": "We should to improve our habits and study at the library before the exam.",
        "pron": "vii şud tu imPRUUV aur HEbıts end STAdi et dı LAYbreri biFOOR di igZEM",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra asla 'to' getirilmez ('should improve and study')."
      },
      {
        "en": "We should improve our habits and study at the library before the exam.",
        "pron": "vii şud imPRUUV aur HEbıts end STAdi et dı LAYbreri biFOOR di igZEM",
        "tag": "Advice (should)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "We mustn't improve our habits and study at the library before the exam.",
        "pron": "vii MASınt imPRUUV aur HEbıts end STAdi et dı LAYbreri biFOOR di igZEM",
        "tag": "Zıt Kip Çeldiricisi",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' ders çalışmayı yasaklar; oysa cümle yapıcı bir tavsiye vermektedir."
      },
      {
        "en": "We should improved our habits and studied at the library before the exam.",
        "pron": "vii şud imPRUUVD aur HEbıts end STAdid et dı LAYbreri biFOOR di igZEM",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' sonrasında fiiller '-ed' almaz, yalın ('improve and study') kalır."
      },
      {
        "en": "We should improving our habits and studying at the library before the exam.",
        "pron": "vii şud imPRUUving aur HEbıts end STAdiing et dı LAYbreri biFOOR di igZEM",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra fiiller '-ing' almaz, yalın kalır."
      }
    ],
    "expTR": "Olumlu çalışma tavsiyelerinde 'should' kipinden sonra 'and' ile bağlanan her iki fiil de yalın ('improve and study') kullanılır.",
    "expEN": "In positive study advice, both verbs joined by 'and' after 'should' remain in their base form.",
    "expUA": "У корисних порадах щодо навчання обидва дієслова, з'єднані сполучником 'and' після 'should', вживаються у початковій формі."
  },
  /* ==========================================================================
     PAKET 10 (SORULAR: 136 - 150 | A1: 5, A2: 5, B1: 5)
     Katı Kelime Havuzu Uyumlu • modals-obligation-prohibition-advice-questions.js
     ========================================================================== */
  // --- A1 SORULARI (136 - 140 | Maksimum 7 Kelime, Sadece A1 Havuzu) ---
  {
    "level": "A1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Geçmiş Zaman Zorunluluğu (had to)",
    "tr": "Dün kitapları okumak zorunda kaldık.",
    "ua": "Учо́ра ми му́сили прочита́ти книжки́.",
    "uaPron": "uÇOra mı MUsılı proçıTAtı knıjKI",
    "correctIndex": 1,
    "options": [
      {
        "en": "We must read the books yesterday.",
        "pron": "vii mast riid dı buks YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'yesterday' (dün) geçmiş zaman belirttiği için 'must' yerine geçmiş zorunluluk bildiren 'had to' kullanılmalıdır."
      },
      {
        "en": "We had to read the books yesterday.",
        "pron": "vii hed tu riid dı buks YEStırdey",
        "tag": "Obligation (had to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "We musted read the books yesterday.",
        "pron": "vii MAStıd riid dı buks YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinin '-ed' almış geçmiş hali yoktur ('musted' yanlıştır); geçmişte 'had to' kullanılır."
      },
      {
        "en": "We have to read the books yesterday.",
        "pron": "vii hev tu riid dı buks YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' şimdiki/geniş zaman zorunluluğudur; 'yesterday' ile 'had to' gerekir."
      },
      {
        "en": "We didn't have to read the books yesterday.",
        "pron": "vii Dİdınt hev tu riid dı buks YEStırdey",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'didn't have to' okumak zorunda kalmadık anlamı verir; olumlu geçmiş zorunluluk için 'had to' şarttır."
      }
    ],
    "expTR": "Geçmişte yaşanan bir mecburiyeti anlatırken tüm öznelerle 'had to + yalın fiil (V1)' kullanılır.",
    "expEN": "To express a past obligation for any subject, use 'had to + base verb'.",
    "expUA": "Для вираження обов'язку в минулому для всіх підметів вживається 'had to + початкова форма дієслова'."
  },
  {
    "level": "A1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Wh- Zaman Zorunluluğu Sorusu (When do ... have to)",
    "tr": "Onlar ne zaman yemek pişirmek zorunda?",
    "ua": "Коли́ вони́ повинні́ готува́ти ї́жу?",
    "uaPron": "koLI voNI poVINni hotuVAtı Yİju",
    "correctIndex": 3,
    "options": [
      {
        "en": "When have they to cook food?",
        "pron": "ven hev dey tu kuk fuud",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' yapısı soru yapılırken özneden önce 'do' yardımcı fiili gelmelidir ('When do they have to')."
      },
      {
        "en": "When does they have to cook food?",
        "pron": "ven daz dey hev tu kuk fuud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'they' çoğul özne olduğu için 'does' yerine 'do' yardımcı fiili kullanılmalıdır."
      },
      {
        "en": "When do they must cook food?",
        "pron": "ven duu dey mast kuk fuud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipi 'do' yardımcı fiiliyle birlikte kullanılmaz."
      },
      {
        "en": "When do they have to cook food?",
        "pron": "ven duu dey hev tu kuk fuud",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "When do they have cook food?",
        "pron": "ven duu dey hev kuk fuud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' zorunluluk anlamında 'to' olmadan kullanılmaz; 'have to cook' olmalıdır."
      }
    ],
    "expTR": "Çoğul öznelerle zaman sorusu sorarken 'When + do + çoğul özne + have to + yalın fiil (V1)?' dizilimi kullanılır.",
    "expEN": "To ask a 'When' question with plural subjects, use 'When + do + plural subject + have to + base verb?'.",
    "expUA": "Для питання зі словом 'When' у множині вживайте схему 'When + do + підмет + have to + V1?'."
  },
  {
    "level": "A1",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Ev İçi Yasak (mustn't)",
    "tr": "Köpek masada yemek yememelidir (yasaktır).",
    "ua": "Соба́ці заборо́нено ї́сти за столо́м.",
    "uaPron": "soBAtsi zaboROneno YİStı za stoLOM",
    "correctIndex": 0,
    "options": [
      {
        "en": "The dog mustn't eat at the table.",
        "pron": "dı dog MASınt iit et dı TEYbıl",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "The dog doesn't have to eat at the table.",
        "pron": "dı dog DAzınt hev tu iit et dı TEYbıl",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't have to' yemek zorunda değil anlamı verir; kesin yasak için 'mustn't' kullanılmalıdır."
      },
      {
        "en": "The dog mustn't to eat at the table.",
        "pron": "dı dog MASınt tu iit et dı TEYbıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't eat')."
      },
      {
        "en": "The dog mustn't eats at the table.",
        "pron": "dı dog MASınt iits et dı TEYbıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında ana fiil yalın ('eat') kalır, '-s' almaz."
      },
      {
        "en": "The dog mustn't eating at the table.",
        "pron": "dı dog MASınt İİting et dı TEYbıl",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra fiil '-ing' almaz, yalın ('eat') olmalıdır."
      }
    ],
    "expTR": "Kesin yasaklarda tüm öznelerle 'mustn't + yalın fiil (V1)' kullanılır; 'to' veya fiil eki almaz.",
    "expEN": "For strict prohibitions, use 'mustn't + base verb' without 'to' or verb endings.",
    "expUA": "Для суворих заборон вживається 'mustn't + початкова форма дієслова' без частки 'to'."
  },
  {
    "level": "A1",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Gereksizlik Durumu (don't have to)",
    "tr": "Bugün ders çalışmak zorunda değilsin.",
    "ua": "Тобі́ не обов'язко́во вчи́тися сього́дні.",
    "uaPron": "toBİ ne obovyazKOvo VÇItısya syoHODni",
    "correctIndex": 4,
    "options": [
      {
        "en": "You mustn't study today.",
        "pron": "yuu MASınt STAdi tıDEY",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' ders çalışmanın yasak olduğunu söyler; oysa cümle sadece zorunluluk olmadığını belirtiyor."
      },
      {
        "en": "You haven't to study today.",
        "pron": "yuu HEvınt tu STAdi tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'haven't to' ile değil 'don't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "You don't have study today.",
        "pron": "yuu dount hev STAdi tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have' sonrasında mutlaka 'to' ('don't have to study') bulunmalıdır."
      },
      {
        "en": "You doesn't have to study today.",
        "pron": "yuu DAzınt hev tu STAdi tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'You' öznesi ile 'doesn't' değil 'don't have to' kullanılır."
      },
      {
        "en": "You don't have to study today.",
        "pron": "yuu dount hev tu STAdi tıDEY",
        "tag": "No Obligation (don't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      }
    ],
    "expTR": "Bir şeyi yapma zorunluluğu yoksa 'don't have to + yalın fiil (V1)' kalıbı kullanılır.",
    "expEN": "When there is no obligation to do something, use 'don't have to + base verb'.",
    "expUA": "Коли немає обов'язку щось робити, вживається конструкція 'don't have to + початкова форма дієслова'."
  },
  {
    "level": "A1",
    "sentenceType": "ADVICE",
    "category": "Advice - Günlük Hareket Tavsiyesi (should)",
    "tr": "Parkta yürümelisin.",
    "ua": "Тобі́ ва́рто погуля́ти в па́рку.",
    "uaPron": "toBİ VARto pohuLYAtı v PARku",
    "correctIndex": 2,
    "options": [
      {
        "en": "You should to walk in the park.",
        "pron": "yuu şud tu vook in dı paark",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra asla 'to' gelmez ('should walk')."
      },
      {
        "en": "You should walking in the park.",
        "pron": "yuu şud VOOking in dı paark",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra fiil '-ing' almaz, yalın ('walk') kalır."
      },
      {
        "en": "You should walk in the park.",
        "pron": "yuu şud vook in dı paark",
        "tag": "Advice (should)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "You mustn't walk in the park.",
        "pron": "yuu MASınt vook in dı paark",
        "tag": "Zıt Kip Çeldiricisi",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' parkta yürümeyi yasaklar; oysa cümle sağlıklı bir tavsiye vermektedir."
      },
      {
        "en": "You should walks in the park.",
        "pron": "yuu şud vooks in dı paark",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' sonrasında gelen fiile '-s' takısı eklenmez."
      }
    ],
    "expTR": "Samimi tavsiyelerde 'should + yalın fiil (V1)' kullanılır; 'to' veya fiil eki almaz.",
    "expEN": "Use 'should + base verb' for friendly advice without 'to' or verb endings.",
    "expUA": "Для дружніх порад вживається 'should + початкова форма дієслова' без частки 'to'."
  },
  // --- A2 SORULARI (141 - 145 | A1 + A2 Havuzu) ---
  {
    "level": "A2",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Wh- Varış Zamanı Sorusu (What time do ... have to)",
    "tr": "Misafirler restorana saat kaçta varmak zorunda?",
    "ua": "О ко́трій годи́ні го́сті повинні́ прибу́ти до рестора́ну?",
    "uaPron": "o KOTriy hoDIni HOSti poVINni prıBUtı do restoRAnu",
    "correctIndex": 4,
    "options": [
      {
        "en": "What time have the guests to arrive at the restaurant?",
        "pron": "vat taym hev dı gests tu ıRAYV et dı REstırant",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' soru yapılırken özneden önce 'do' yardımcı fiili gelmelidir ('What time do the guests have to')."
      },
      {
        "en": "What time does the guests have to arrive at the restaurant?",
        "pron": "vat taym daz dı gests hev tu ıRAYV et dı REstırant",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'the guests' çoğul özne olduğu için 'does' yerine 'do' yardımcı fiili kullanılmalıdır."
      },
      {
        "en": "What time do the guests must arrive at the restaurant?",
        "pron": "vat taym duu dı gests mast ıRAYV et dı REstırant",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipi 'do' yardımcı fiiliyle birlikte kullanılmaz."
      },
      {
        "en": "What time do the guests have arrive at the restaurant?",
        "pron": "vat taym duu dı gests hev ıRAYV et dı REstırant",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' zorunluluk anlamında 'to' olmadan kullanılmaz; 'have to arrive' olmalıdır."
      },
      {
        "en": "What time do the guests have to arrive at the restaurant?",
        "pron": "vat taym duu dı gests hev tu ıRAYV et dı REstırant",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      }
    ],
    "expTR": "Çoğul öznelerle programlı varış saatini sorarken 'What time + do + çoğul özne + have to + V1?' dizilimi kullanılır.",
    "expEN": "Use 'What time + do + plural subject + have to + base verb?' when asking about scheduled arrival times.",
    "expUA": "Для запитання про час прибуття за розкладом у множині вживається 'What time + do + підмет + have to + V1?'."
  },
  {
    "level": "A2",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Geçmiş Zaman Sağlık Zorunluluğu (had to)",
    "tr": "Hemşire dün çocuğa ilaç vermek zorunda kaldı.",
    "ua": "Медсестра́ вчо́ра му́сила да́ти лі́ки дити́ні.",
    "uaPron": "medsesTRA VÇOra MUsıla DAtı Lİkı dıTIni",
    "correctIndex": 1,
    "options": [
      {
        "en": "The nurse must give medicine to the child yesterday.",
        "pron": "dı nörs mast giv MEdısın tu dı çayld YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'yesterday' (dün) geçmiş zaman belirttiği için 'must' yerine geçmiş zorunluluk bildiren 'had to' kullanılmalıdır."
      },
      {
        "en": "The nurse had to give medicine to the child yesterday.",
        "pron": "dı nörs hed tu giv MEdısın tu dı çayld YEStırdey",
        "tag": "Obligation (had to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "The nurse musted give medicine to the child yesterday.",
        "pron": "dı nörs MAStıd giv MEdısın tu dı çayld YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinin '-ed' almış geçmiş hali yoktur ('musted' yanlıştır); geçmişte 'had to' kullanılır."
      },
      {
        "en": "The nurse has to give medicine to the child yesterday.",
        "pron": "dı nörs hez tu giv MEdısın tu dı çayld YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'has to' şimdiki/geniş zaman zorunluluğudur; 'yesterday' ile 'had to' gerekir."
      },
      {
        "en": "The nurse didn't have to give medicine to the child yesterday.",
        "pron": "dı nörs Dİdınt hev tu giv MEdısın tu dı çayld YEStırdey",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'didn't have to' vermek zorunda kalmadı anlamı verir; olumlu geçmiş zorunluluk için 'had to' şarttır."
      }
    ],
    "expTR": "Geçmişteki bir görev zorunluluğunu anlatırken tüm öznelerle 'had to + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'had to + base verb' to describe a past obligation for any subject.",
    "expUA": "Для вираження обов'язку в минулому для всіх підметів вживається 'had to + початкова форма дієслова'."
  },
  {
    "level": "A2",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Ev İçi Kural ve Yasak (mustn't)",
    "tr": "Ev arkadaşım yatak odasında müzik çalmamalıdır (yasaktır).",
    "ua": "Моє́му сусі́дові по кімна́ті заборо́нено вмика́ти му́зику в спа́льні.",
    "uaPron": "moYEmu suSİdovi po kimNAti zaboROneno vmıKAtı MUzıku v SPALni",
    "correctIndex": 3,
    "options": [
      {
        "en": "My roommate doesn't have to play music in the bedroom.",
        "pron": "may RUUMmeyt DAzınt hev tu pley MYUUzik in dı BEDruum",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't have to' çalmak zorunda değil anlamı verir; ev içi kural ve yasak için 'mustn't' kullanılmalıdır."
      },
      {
        "en": "My roommate mustn't to play music in the bedroom.",
        "pron": "may RUUMmeyt MASınt tu pley MYUUzik in dı BEDruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't play')."
      },
      {
        "en": "My roommate mustn't playing music in the bedroom.",
        "pron": "may RUUMmeyt MASınt PLEYing MYUUzik in dı BEDruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra fiil '-ing' almaz, yalın ('play') olmalıdır."
      },
      {
        "en": "My roommate mustn't play music in the bedroom.",
        "pron": "may RUUMmeyt MASınt pley MYUUzik in dı BEDruum",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "My roommate mustn't plays music in the bedroom.",
        "pron": "may RUUMmeyt MASınt pleyz MYUUzik in dı BEDruum",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında ana fiil yalın ('play') kalır, '-s' almaz."
      }
    ],
    "expTR": "Ortak yaşam alanlarındaki yasaklarda 'mustn't + yalın fiil (V1)' kullanılır; 'to' veya fiil eki almaz.",
    "expEN": "Use 'mustn't + base verb' for strict house rules without 'to' or verb endings.",
    "expUA": "Для суворих домашніх правил вживається 'mustn't + початкова форма дієслова' без частки 'to'."
  },
  {
    "level": "A2",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - Ev İşi Gereksizliği (doesn't have to)",
    "tr": "Teyzem bugün akşam yemeği hazırlamak zorunda değil.",
    "ua": "Мої́й ті́тці не обов'язко́во готува́ти вече́рю сього́дні.",
    "uaPron": "moYİY TİTtsi ne obovyazKOvo hotuVAtı veÇEryu syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "My aunt doesn't have to prepare dinner today.",
        "pron": "may ent DAzınt hev tu priPEER Dİnır tıDEY",
        "tag": "No Obligation (doesn't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "My aunt mustn't prepare dinner today.",
        "pron": "may ent MASınt priPEER Dİnır tıDEY",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' hazırlamasının yasak olduğunu söyler; oysa cümle sadece zorunluluk olmadığını belirtiyor."
      },
      {
        "en": "My aunt don't have to prepare dinner today.",
        "pron": "may ent dount hev tu priPEER Dİnır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'My aunt' (She) 3. tekil şahıs olduğu için 'don't' yerine 'doesn't have to' kullanılmalıdır."
      },
      {
        "en": "My aunt hasn't to prepare dinner today.",
        "pron": "may ent HEzınt tu priPEER Dİnır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'hasn't to' ile değil 'doesn't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "My aunt doesn't has to prepare dinner today.",
        "pron": "may ent DAzınt hez tu priPEER Dİnır tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't' yardımcı fiilinden sonra 'has' değil yalın hali olan 'have to' gelir."
      }
    ],
    "expTR": "3. tekil şahıslarda bir işi yapma zorunluluğu olmadığını belirtmek için 'doesn't have to + V1' kullanılır.",
    "expEN": "With third-person singular subjects, use 'doesn't have to + base verb' to show lack of obligation.",
    "expUA": "З підметами 3-ї особи однини для вираження відсутності обов'язку вживається 'doesn't have to + V1'."
  },
  {
    "level": "A2",
    "sentenceType": "ADVICE",
    "category": "Advice - Alışveriş ve Bütçe Tavsiyesi (shouldn't)",
    "tr": "Alışveriş merkezinde çok fazla para harcamamalısın.",
    "ua": "Тобі́ не ва́рто ви́трачати бага́то гро́шей у торго́вому це́нтрі.",
    "uaPron": "toBİ ne VARto Vİtraçatı baHAto HROşey u torHOvomu TSENtri",
    "correctIndex": 2,
    "options": [
      {
        "en": "You shouldn't to spend much money at the shopping mall.",
        "pron": "yuu ŞUdınt tu spend maç MAni et dı ŞAping mool",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'shouldn't' kipinden sonra asla 'to' getirilmez ('shouldn't spend')."
      },
      {
        "en": "You don't have to spend much money at the shopping mall.",
        "pron": "yuu dount hev tu spend maç MAni et dı ŞAping mool",
        "tag": "Anlam Farkı",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' harcamak zorunda değilsin anlamı verir; burada bütçe koruma tavsiyesi ('shouldn't') vardır."
      },
      {
        "en": "You shouldn't spend much money at the shopping mall.",
        "pron": "yuu ŞUdınt spend maç MAni et dı ŞAping mool",
        "tag": "Advice (shouldn't)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "You shouldn't spends much money at the shopping mall.",
        "pron": "yuu ŞUdınt spendz maç MAni et dı ŞAping mool",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'shouldn't' sonrasında fiil yalın ('spend') kalır, '-s' almaz."
      },
      {
        "en": "You should spend much money at the shopping mall.",
        "pron": "yuu şud spend maç MAni et dı ŞAping mool",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu 'should' çok para harcamayı tavsiye eder; oysa cümle olumsuz tavsiye vermektedir."
      }
    ],
    "expTR": "Yapılmaması önerilen harcama alışkanlıkları için 'shouldn't + yalın fiil (V1)' yapısı kullanılır.",
    "expEN": "Use 'shouldn't + base verb' to advise against overspending.",
    "expUA": "Щоб порадити не витрачати зайві гроші, вживається 'shouldn't + початкова форма дієслова'."
  },
  // --- B1 SORULARI (146 - 150 | A1 + A2 + B1 Havuzu) ---
  {
    "level": "B1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Wh- Kişi Zorunluluğu Sorusu (Who do ... have to)",
    "tr": "Gönüllüler şehir merkezinde kimi desteklemek zorunda?",
    "ua": "Кого́ волонте́ри повинні́ підтри́мати в це́нтрі мі́ста?",
    "uaPron": "koHO volonTErı poVINni pidTRImatı v TSENtri MİSta",
    "correctIndex": 3,
    "options": [
      {
        "en": "Who have the volunteers to support downtown?",
        "pron": "huu hev dı valınTİİRZ tu sıPOORT daunTAUN",
        "tag": "Soru Hali",
        "tagClass": "kt-trap",
        "whyNotTR": "'have to' soru yapılırken özneden önce 'do' yardımcı fiili gelmelidir ('Who do the volunteers have to')."
      },
      {
        "en": "Who does the volunteers have to support downtown?",
        "pron": "huu daz dı valınTİİRZ hev tu sıPOORT daunTAUN",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'the volunteers' çoğul özne olduğu için 'does' yerine 'do' yardımcı fiili kullanılmalıdır."
      },
      {
        "en": "Who do the volunteers must support downtown?",
        "pron": "huu duu dı valınTİİRZ mast sıPOORT daunTAUN",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipi 'do' yardımcı fiiliyle birlikte kullanılmaz."
      },
      {
        "en": "Who do the volunteers have to support downtown?",
        "pron": "huu duu dı valınTİİRZ hev tu sıPOORT daunTAUN",
        "tag": "Obligation (Wh- Soru)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "Who do the volunteers have support downtown?",
        "pron": "huu duu dı valınTİİRZ hev sıPOORT daunTAUN",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'have' zorunluluk anlamında 'to' olmadan kullanılmaz; 'have to support' olmalıdır."
      }
    ],
    "expTR": "Nesne konumundaki kişiyi soran zorunluluk sorularında 'Who + do/does + özne + have to + V1?' dizilimi kullanılır.",
    "expEN": "When 'Who' asks about the object of an obligation, use 'Who + do/does + subject + have to + base verb?'.",
    "expUA": "Коли 'Who' стосується об'єкта дії, вживається конструкція 'Who + do/does + підмет + have to + V1?'."
  },
  {
    "level": "B1",
    "sentenceType": "OBLIGATION",
    "category": "Obligation - Geçmiş Zaman Arama Zorunluluğu (had to)",
    "tr": "Tamirci dün cüzdanı ve anahtarları aramak zorunda kaldı.",
    "ua": "Меха́нік учо́ра му́сив шука́ти гамане́ць і ключі́.",
    "uaPron": "meHAnik uÇOra MUsıv şuKAtı hamaNETS i klyuÇİ",
    "correctIndex": 1,
    "options": [
      {
        "en": "The mechanic must look for the wallet and keys yesterday.",
        "pron": "dı mıKEnik mast luk for dı VAlıt end kiiz YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'yesterday' (dün) geçmiş zaman belirttiği için 'must' yerine geçmiş zorunluluk bildiren 'had to' kullanılmalıdır."
      },
      {
        "en": "The mechanic had to look for the wallet and keys yesterday.",
        "pron": "dı mıKEnik hed tu luk for dı VAlıt end kiiz YEStırdey",
        "tag": "Obligation (had to)",
        "tagClass": "kt-obligation",
        "whyNotTR": ""
      },
      {
        "en": "The mechanic musted look for the wallet and keys yesterday.",
        "pron": "dı mıKEnik MAStıd luk for dı VAlıt end kiiz YEStırdey",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'must' kipinin '-ed' almış geçmiş hali yoktur ('musted' yanlıştır); geçmişte 'had to' kullanılır."
      },
      {
        "en": "The mechanic has to look for the wallet and keys yesterday.",
        "pron": "dı mıKEnik hez tu luk for dı VAlıt end kiiz YEStırdey",
        "tag": "Zaman Hatası",
        "tagClass": "kt-trap",
        "whyNotTR": "'has to' şimdiki/geniş zaman zorunluluğudur; 'yesterday' ile 'had to' gerekir."
      },
      {
        "en": "The mechanic didn't have to look for the wallet and keys yesterday.",
        "pron": "dı mıKEnik Dİdınt hev tu luk for dı VAlıt end kiiz YEStırdey",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "'didn't have to' aramak zorunda kalmadı anlamı verir; olumlu geçmiş zorunluluk için 'had to' şarttır."
      }
    ],
    "expTR": "Geçmişteki bir arayış veya işlem mecburiyetini anlatırken 'had to + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'had to + base verb' to describe a past obligation to search for lost items.",
    "expUA": "Для вираження вимушеного пошуку в минулому вживається 'had to + початкова форма дієслова'."
  },
  {
    "level": "B1",
    "sentenceType": "PROHIBITION",
    "category": "Prohibition - Düzen ve Sıra Yasağı (mustn't)",
    "tr": "Yolcular kalabalıkta sırayı geçmemelidir (sıranın önüne geçmemelidir).",
    "ua": "Пасажи́рам заборо́нено перетина́ти че́ргу в на́товпі.",
    "uaPron": "pasaJIram zaboROneno peretıNAtı ÇERhu v NAtovpi",
    "correctIndex": 4,
    "options": [
      {
        "en": "Passengers don't have to cross the queue in the crowd.",
        "pron": "PEsıncırz dount hev tu kroos dı kyuu in dı kraud",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'don't have to' geçmek zorunda değiller anlamı verir; düzen kuralı ve yasak için 'mustn't' kullanılmalıdır."
      },
      {
        "en": "Passengers mustn't to cross the queue in the crowd.",
        "pron": "PEsıncırz MASınt tu kroos dı kyuu in dı kraud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' kipinden sonra asla 'to' getirilmez ('mustn't cross')."
      },
      {
        "en": "Passengers mustn't crossing the queue in the crowd.",
        "pron": "PEsıncırz MASınt KROOsing dı kyuu in dı kraud",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' sonrasında fiil '-ing' almaz, yalın ('cross') kalır."
      },
      {
        "en": "Passengers must cross the queue in the crowd.",
        "pron": "PEsıncırz mast kroos dı kyuu in dı kraud",
        "tag": "Zıt Anlam Tuzağı",
        "tagClass": "kt-trap",
        "whyNotTR": "Olumlu 'must' sırayı bozmayı emreder; oysa cümle yasak bildirmektedir."
      },
      {
        "en": "Passengers mustn't cross the queue in the crowd.",
        "pron": "PEsıncırz MASınt kroos dı kyuu in dı kraud",
        "tag": "Prohibition (mustn't)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      }
    ],
    "expTR": "Toplumsal düzen ve kuyruk kurallarıyla ilgili yasaklarda 'mustn't + yalın fiil (V1)' kullanılır.",
    "expEN": "Use 'mustn't + base verb' for strict rules maintaining order in crowds and queues.",
    "expUA": "Для суворих правил дотримання порядку в черзі вживається 'mustn't + початкова форма дієслова'."
  },
  {
    "level": "B1",
    "sentenceType": "PROHIBITION",
    "category": "No Obligation - İş Yeri Gereksizliği (doesn't have to)",
    "tr": "Meslektaşım bugün raporu açıklamak zorunda değil.",
    "ua": "Моє́му коле́зі не обов'язко́во пояснюва́ти звіт сього́дні.",
    "uaPron": "moYEmu koLEzi ne obovyazKOvo poYASnyuvatı zvit syoHODni",
    "correctIndex": 0,
    "options": [
      {
        "en": "My colleague doesn't have to explain the report today.",
        "pron": "may KAliig DAzınt hev tu ikSPLEYN dı riPOORT tıDEY",
        "tag": "No Obligation (doesn't have to)",
        "tagClass": "kt-prohibition",
        "whyNotTR": ""
      },
      {
        "en": "My colleague mustn't explain the report today.",
        "pron": "may KAliig MASınt ikSPLEYN dı riPOORT tıDEY",
        "tag": "mustn't vs. don't have to",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' açıklamasının yasak olduğunu söyler; oysa cümle sadece zorunluluk olmadığını belirtiyor."
      },
      {
        "en": "My colleague don't have to explain the report today.",
        "pron": "may KAliig dount hev tu ikSPLEYN dı riPOORT tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'My colleague' 3. tekil şahıs olduğu için 'don't' yerine 'doesn't have to' kullanılmalıdır."
      },
      {
        "en": "My colleague hasn't to explain the report today.",
        "pron": "may KAliig HEzınt tu ikSPLEYN dı riPOORT tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "Zorunluluk yokluğu 'hasn't to' ile değil 'doesn't have to' yardımcı fiiliyle kurulur."
      },
      {
        "en": "My colleague doesn't has to explain the report today.",
        "pron": "may KAliig DAzınt hez tu ikSPLEYN dı riPOORT tıDEY",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'doesn't' yardımcı fiilinden sonra 'has' değil yalın hali olan 'have to' gelir."
      }
    ],
    "expTR": "3. tekil şahıslarda bir görevi yapma zorunluluğu olmadığını belirtmek için 'doesn't have to + V1' kullanılır.",
    "expEN": "With third-person singular subjects, use 'doesn't have to + base verb' to indicate lack of obligation.",
    "expUA": "З підметами 3-ї особи однини для вираження відсутності обов'язку вживається 'doesn't have to + V1'."
  },
  {
    "level": "B1",
    "sentenceType": "ADVICE",
    "category": "Advice - Takım Ruhu ve Destek Tavsiyesi (should)",
    "tr": "Takım arkadaşlarımızı teşvik etmeli ve onlara güvenmeliyiz.",
    "ua": "Нам ва́рто підбадьо́рювати на́ших това́ришів по кома́нді та дові́ряти їм.",
    "uaPron": "nam VARto pidbaDYOryuvatı NAşıh toVArişiv po koMANdi ta doVİryatı yim",
    "correctIndex": 2,
    "options": [
      {
        "en": "We should to encourage and trust our teammates.",
        "pron": "vii şud tu inKÖrıc end trast aur TİİMmeyts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra asla 'to' getirilmez ('should encourage and trust')."
      },
      {
        "en": "We mustn't encourage and trust our teammates.",
        "pron": "vii MASınt inKÖrıc end trast aur TİİMmeyts",
        "tag": "Zıt Kip Çeldiricisi",
        "tagClass": "kt-trap",
        "whyNotTR": "'mustn't' teşvik etmeyi yasaklar; oysa cümle yapıcı bir takım tavsiyesi vermektedir."
      },
      {
        "en": "We should encourage and trust our teammates.",
        "pron": "vii şud inKÖrıc end trast aur TİİMmeyts",
        "tag": "Advice (should)",
        "tagClass": "kt-advice",
        "whyNotTR": ""
      },
      {
        "en": "We should encouraged and trusted our teammates.",
        "pron": "vii şud inKÖrıcd end TRAStıd aur TİİMmeyts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' sonrasında fiiller '-ed' almaz, yalın ('encourage and trust') kalır."
      },
      {
        "en": "We should encouraging and trusting our teammates.",
        "pron": "vii şud inKÖrıcing end TRASting aur TİİMmeyts",
        "tag": "Hatalı Kalıp",
        "tagClass": "kt-trap",
        "whyNotTR": "'should' kipinden sonra fiiller '-ing' almaz, yalın kalır."
      }
    ],
    "expTR": "Olumlu takım tavsiyelerinde 'should' kipinden sonra 'and' ile bağlanan her iki fiil de yalın ('encourage and trust') kullanılır.",
    "expEN": "In positive team advice, both verbs joined by 'and' after 'should' remain in their base form.",
    "expUA": "У корисних командних порадах обидва дієслова, з'єднані сполучником 'and' після 'should', вживаються у початковій формі."
  }
];