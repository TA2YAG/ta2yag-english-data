  const LWC_QUESTION_BANK = [
    // ========================================================================
    // 1. BÖLÜM: A1 SEVİYESİ BAŞLANGIÇ SORULARI (1 - 15)
    // ========================================================================
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zıtlık Bağlacı - İsim Öbeği ile Kullanım (despite / in spite of)",
      tr: "Şiddetli yağmura rağmen sahil boyunca yürümeye devam ettik.",
      ua: "По́при си́льний дощ, ми продо́вжили йти вздовж бе́рега мо́ря.",
      uaPron: "POprı SILnıy doşç, mı proDOVjılı ytı vzdovj BEreha MOrya",
      correctIndex: 1,
      options: [
        {
          en: "Despite of the heavy rain, we kept walking along the seaside.",
          pron: "diSPAYT ov dı HEvi reyn, vii kept VOOking ıLONG dı Sİİsayd",
          tag: "Hayalet Kelime Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'despite' bağlacından sonra kesinlikle 'of' edatı gelmez; 'despite the heavy rain' veya 'in spite of the heavy rain' kullanılmalıdır."
        },
        {
          en: "Despite the heavy rain, we kept walking along the seaside.",
          pron: "diSPAYT dı HEvi reyn, vii kept VOOking ıLONG dı Sİİsayd",
          tag: "Contrast (Zıtlık)",
          tagClass: "kt-contrast",
          whyNotTR: ""
        },
        {
          en: "Although the heavy rain, we kept walking along the seaside.",
          pron: "oolDOU dı HEvi reyn, vii kept VOOking ıLONG dı Sİİsayd",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'although' bağlacından sonra yalnızca isim öbeği ('the heavy rain') değil, özne ve fiilden oluşan tam bir cümle gelmelidir."
        },
        {
          en: "Even though the heavy rain, we kept walking along the seaside.",
          pron: "İİvın dou dı HEvi reyn, vii kept VOOking ıLONG dı Sİİsayd",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'even though' arkasından isim değil tam cümle alır; isim öbeği için 'despite' veya 'in spite of' gerekir."
        },
        {
          en: "However the heavy rain, we kept walking along the seaside.",
          pron: "hauEvır dı HEvi reyn, vii kept VOOking ıLONG dı Sİİsayd",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'however' bir isim öbeğinin başına bu şekilde bağlaç olarak getirilemez."
        }
      ],
      expTR: "İsim öbeklerinin ('the heavy rain') önüne '-e rağmen' anlamı katmak için 'despite' veya 'in spite of' getirilir; 'despite' asla 'of' almaz.",
      expEN: "Use 'despite' or 'in spite of' before a noun phrase ('the heavy rain'); never add 'of' after 'despite'.",
      expUA: "Перед іменниковою групою ('the heavy rain') вживається 'despite' або 'in spite of'; після 'despite' прийменник 'of' не ставиться."
    },
    {
      level: "A1",
      sentenceType: "RESULT",
      category: "Sonuç Bağlacı - Sıfat Vurgusu (so + adjective + that)",
      tr: "Dağ havası o kadar tazeydi ki kendimizi hemen enerjik hissettik.",
      ua: "Гірське́ пові́тря було́ таки́м сві́жим, що ми одра́зу відчу́ли себе́ енергі́йними.",
      uaPron: "hirSKE poVİtrya buLO taKIM SVİjım, şço mı odRAzu vidÇUlı seBE enerHİYnımı",
      correctIndex: 3,
      options: [
        {
          en: "The mountain air was such fresh that we felt energetic immediately.",
          pron: "dı MAUNtın eer vaz saç freş det vii felt enırCEtik iMİİdiıtli",
          tag: "so / such Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'fresh' tek başına bir sıfattır ve arkasından isim gelmemiştir; bu nedenle 'such' değil 'so' kullanılmalıdır."
        },
        {
          en: "The mountain air was so fresh to we felt energetic immediately.",
          pron: "dı MAUNtın eer vaz sou freş tuu vii felt enırCEtik iMİİdiıtli",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Sonuç cümlesini bağlarken 'so + sıfat' yapısından sonra 'to' değil 'that' bağlacı kullanılır."
        },
        {
          en: "The mountain air was such a fresh that we felt energetic immediately.",
          pron: "dı MAUNtın eer vaz saç e freş det vii felt enırCEtik iMİİdiıtli",
          tag: "so / such Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Tekil sayılabilir bir isim olmadığı için 'such a' kalıbı yalnızca sıfatın ('fresh') önüne gelemez."
        },
        {
          en: "The mountain air was so fresh that we felt energetic immediately.",
          pron: "dı MAUNtın eer vaz sou freş det vii felt enırCEtik iMİİdiıtli",
          tag: "Result (Sonuç)",
          tagClass: "kt-result",
          whyNotTR: ""
        },
        {
          en: "The mountain air was very fresh that we felt energetic immediately.",
          pron: "dı MAUNtın eer vaz VEri freş det vii felt enırCEtik iMİİdiıtli",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'very ... that' diye bir sonuç bağlacı kalıbı yoktur; 'o kadar ... ki' anlamı 'so ... that' ile kurulur."
        }
      ],
      expTR: "Araya yalnızca bir sıfat ('fresh') girdiğinde sonuç bildirmek için 'so + sıfat + that' kalıbı kullanılır.",
      expEN: "When only an adjective ('fresh') stands between them, use 'so + adjective + that' to show a result.",
      expUA: "Якщо між ними стоїть лише прикметник ('fresh'), для вираження наслідку вживається конструкція 'so + прикметник + that'."
    },
    {
      level: "A1",
      sentenceType: "PURPOSE",
      category: "Amaç Bağlacı - Olumsuz Amaç (in order not to / so as not to)",
      tr: "Uyuyan arkadaşımızı uyandırmamak için odadan sessizce çıktık.",
      ua: "Ми ти́хо ви́йшли з кімна́ти, щоб не розбуди́ти на́шого спля́чого дру́га.",
      uaPron: "mı TIho VİYşlı z kimNAtı, şçob ne rozbuDItı NAşoho SPLYAçoho DRUha",
      correctIndex: 0,
      options: [
        {
          en: "We left the room quietly in order not to wake up our sleeping friend.",
          pron: "vii left dı ruum KVAYıtli in OORdır nat tuu veyk ap aur SLİİping frend",
          tag: "Purpose (Amaç)",
          tagClass: "kt-purpose",
          whyNotTR: ""
        },
        {
          en: "We left the room quietly to not wake up our sleeping friend.",
          pron: "vii left dı ruum KVAYıtli tuu nat veyk ap aur SLİİping frend",
          tag: "Olumsuz Amaç Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "İngilizcede olumsuz amaç bildirirken 'to not + V1' kullanılmaz; mutlaka 'in order not to' veya 'so as not to' tercih edilir."
        },
        {
          en: "We left the room quietly for not waking up our sleeping friend.",
          pron: "vii left dı ruum KVAYıtli for nat VEYking ap aur SLİİping frend",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Kişisel eylem amacı bildirirken 'for not V-ing' yerine 'in order not to + V1' kalıbı kullanılır."
        },
        {
          en: "We left the room quietly in order to not woke up our sleeping friend.",
          pron: "vii left dı ruum KVAYıtli in OORdır tuu nat vouk ap aur SLİİping frend",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'not' edatı 'to'dan önce gelmeli ('in order not to') ve fiil yalın halde ('wake up') kullanılmalıdır."
        },
        {
          en: "We left the room quietly despite waking up our sleeping friend.",
          pron: "vii left dı ruum KVAYıtli diSPAYT VEYking ap aur SLİİping frend",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'despite' zıtlık anlamı verir; '-mamak için' amaç anlamı 'in order not to' ile sağlanır."
        }
      ],
      expTR: "Olumsuz amaç bildirirken ('-mamak için') 'in order not to + V1' veya 'so as not to + V1' kullanılır; 'to not' yanlıştır.",
      expEN: "For negative purpose, always use 'in order not to + V1' or 'so as not to + V1', never 'to not'.",
      expUA: "Для вираження заперечної мети вживайте 'in order not to + V1' або 'so as not to + V1', а не 'to not'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zıtlık Bağlacı - Tam Cümle ile Kullanım (although / even though)",
      tr: "Sabah feribotu kalabalık olmasına rağmen herkes birbirine sıcak gülümsedi.",
      ua: "Хоча́ ра́нковий поро́м був перепо́внений, усі́ те́пло усміха́лися оди́н о́дному.",
      uaPron: "hoÇA RANkovıy poROM buv perePOvnenıy, uSİ TEPlo usmiHAlısya oDIN ODnomu",
      correctIndex: 2,
      options: [
        {
          en: "Despite the morning ferry was crowded, everyone smiled warmly.",
          pron: "diSPAYT dı MOORning FEri vaz KRAUdıd, EVrivan smayld VORMli",
          tag: "Tam Cümle Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'despite' arkasından özne ve fiil ('the morning ferry was crowded') içeren tam bir cümle alamaz; 'although' kullanılmalıdır."
        },
        {
          en: "In spite of the morning ferry was crowded, everyone smiled warmly.",
          pron: "in spayt ov dı MOORning FEri vaz KRAUdıd, EVrivan smayld VORMli",
          tag: "Tam Cümle Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'in spite of' yalnızca isim veya V-ing alır; tam cümle önünde 'although' veya 'even though' kullanılır."
        },
        {
          en: "Although the morning ferry was crowded, everyone smiled warmly.",
          pron: "oolDOU dı MOORning FEri vaz KRAUdıd, EVrivan smayld VORMli",
          tag: "Contrast (Zıtlık)",
          tagClass: "kt-contrast",
          whyNotTR: ""
        },
        {
          en: "Despite of the morning ferry was crowded, everyone smiled warmly.",
          pron: "diSPAYT ov dı MOORning FEri vaz KRAUdıd, EVrivan smayld VORMli",
          tag: "Hayalet Kelime Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "Hem 'despite of' diye bir kalıp yoktur hem de arkasından tam cümle gelmez."
        },
        {
          en: "So that the morning ferry was crowded, everyone smiled warmly.",
          pron: "sou det dı MOORning FEri vaz KRAUdıd, EVrivan smayld VORMli",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'so that' amaç bildirir; burada zıtlık ('-masına rağmen') olduğu için 'although' gerekir."
        }
      ],
      expTR: "Arkasından 'Özne + Fiil' ('the morning ferry was crowded') geliyorsa zıtlık bildirmek için 'although' veya 'even though' kullanılır.",
      expEN: "Use 'although' or 'even though' when followed by a full clause ('the morning ferry was crowded').",
      expUA: "Якщо далі йде повне речення ('the morning ferry was crowded'), вживається 'although' або 'even though'."
    },
    {
      level: "A1",
      sentenceType: "RESULT",
      category: "Sonuç Bağlacı - Sıfat + İsim Tamlaması (such a + adj + noun + that)",
      tr: "O kadar sıcak ve samimi bir kafeydi ki orada üç saat oturduk.",
      ua: "Це було́ таке́ за́тишне кафе́, що ми просиді́ли там три годи́ни.",
      uaPron: "tse buLO taKE ZAtışne kaFE, şço mı prosıDİlı tam trı hoDInı",
      correctIndex: 4,
      options: [
        {
          en: "It was so a cozy cafe that we stayed there for three hours.",
          pron: "it vaz sou e KOUzi kaFEY det vii steyd deer for trii AUırz",
          tag: "so / such Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'so' bağlacından sonra 'a cozy cafe' gibi bir isim tamlaması gelmez; isim varsa 'such a' kullanılır."
        },
        {
          en: "It was so cozy cafe that we stayed there for three hours.",
          pron: "it vaz sou KOUzi kaFEY det vii steyd deer for trii AUırz",
          tag: "so / such Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'cafe' tekil sayılabilir bir isim olduğu için 'such a cozy cafe that' kalıbı gereklidir."
        },
        {
          en: "It was such cozy cafe that we stayed there for three hours.",
          pron: "it vaz saç KOUzi kaFEY det vii steyd deer for trii AUırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Tekil sayılabilir isimlerin ('cafe') önünde 'such' kelimesinden sonra 'a' artikeli unutulmamalıdır."
        },
        {
          en: "It was such a cozy cafe to we stayed there for three hours.",
          pron: "it vaz saç e KOUzi kaFEY tuu vii steyd deer for trii AUırz",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Sonuç cümlesi 'to' ile değil 'that' bağlacı ile bağlanır."
        },
        {
          en: "It was such a cozy cafe that we stayed there for three hours.",
          pron: "it vaz saç e KOUzi kaFEY det vii steyd deer for trii AUırz",
          tag: "Result (Sonuç)",
          tagClass: "kt-result",
          whyNotTR: ""
        }
      ],
      expTR: "Sıfat + tekil sayılabilir isim ('cozy cafe') tamlamasından önce 'o kadar ... ki' demek için 'such a + sıfat + isim + that' kullanılır.",
      expEN: "Before an adjective + singular countable noun ('cozy cafe'), use 'such a + adjective + noun + that'.",
      expUA: "Перед прикметником та злічуваним іменником в однині ('cozy cafe') вживайте 'such a + прикметник + іменник + that'."
    },
    {
      level: "A1",
      sentenceType: "PURPOSE",
      category: "Amaç Bağlacı ve Wh- Sorusu (so that + Subject + could)",
      tr: "Rahatça sohbet edebilelim diye havaalanına neden bu kadar erken geldin?",
      ua: "Чому́ ти приї́хав в аеропо́рт так ра́но, щоб ми могли́ спокі́йно поспілкува́тися?",
      uaPron: "çoMU tı prıYİhav v aeroPORT tak RAno, şçob mı mohLI spoKİYno pospilkuVAtısya",
      correctIndex: 1,
      options: [
        {
          en: "Why did you arrive at the airport so early despite we could chat?",
          pron: "vay did yuu ıRAYV et dı EERport sou ÖÖRLi diSPAYT vii kud çet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'despite' zıtlık bildirir; '-ebilelim diye' amaç anlamı için 'so that + özne + could' kullanılmalıdır."
        },
        {
          en: "Why did you arrive at the airport so early so that we could chat?",
          pron: "vay did yuu ıRAYV et dı EERport sou ÖÖRLi sou det vii kud çet",
          tag: "Purpose (Amaç)",
          tagClass: "kt-purpose",
          whyNotTR: ""
        },
        {
          en: "Why did you arrive at the airport so early in order to we could chat?",
          pron: "vay did yuu ıRAYV et dı EERport sou ÖÖRLi in OORdır tuu vii kud çet",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'in order to' kalıbından sonra yeni bir özne ve cümle ('we could chat') gelmez, doğrudan fiil (V1) gelir."
        },
        {
          en: "Why did you arrive at the airport so early so that we can chat?",
          pron: "vay did yuu ıRAYV et dı EERport sou ÖÖRLi sou det vii ken çet",
          tag: "Zaman Uyumu Hatası",
          tagClass: "kt-trap",
          whyNotTR: "Ana cümle geçmiş zamanda ('did you arrive') olduğu için 'so that' sonrasında 'can' yerine 'could' kullanılır."
        },
        {
          en: "Why did you arrive at the airport so early to not miss chat?",
          pron: "vay did yuu ıRAYV et dı EERport sou ÖÖRLi tuu nat mis çet",
          tag: "Olumsuz Amaç Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "Hem anlam bozulmuş hem de 'to not' şeklinde hatalı olumsuzluk kullanılmıştır."
        }
      ],
      expTR: "Farklı bir özneyle ('we') amaç cümlesi kurarken ve geçmiş zamana uyum sağlarken 'so that + özne + could + V1' kullanılır.",
      expEN: "When introducing a purpose clause with a subject ('we') in the past, use 'so that + subject + could + V1'.",
      expUA: "Коли підрядне речення мети має власний підмет ('we') у минулому часі, використовується 'so that + підмет + could + V1'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zıtlık Bağlacı ve Wh- Sorusu (in spite of + Noun Phrase)",
      tr: "Uzun tren yolculuğuna rağmen yeni şehri keşfetmek için neden bu kadar heyecanlısın?",
      ua: "Чому́ ти та́к збу́джений дослі́джувати нове́ мі́сто по́при до́вгу по́дорож по́їздом?",
      uaPron: "çoMU tı tak ZBUdjenıy dosLİdjuvatı noVE MİSto POprı DOVhu POdoroj POyizdom",
      correctIndex: 0,
      options: [
        {
          en: "Why are you so excited to explore the new city in spite of the long train trip?",
          pron: "vay aar yuu sou ikSAYtıd tuu iksPLOOR dı nyuu Sİti in spayt ov dı long treyn trip",
          tag: "Contrast (Zıtlık)",
          tagClass: "kt-contrast",
          whyNotTR: ""
        },
        {
          en: "Why are you so excited to explore the new city despite of the long train trip?",
          pron: "vay aar yuu sou ikSAYtıd tuu iksPLOOR dı nyuu Sİti diSPAYT ov dı long treyn trip",
          tag: "Hayalet Kelime Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'despite' kelimesinden sonra 'of' gelmez; yalnızca 'in spite of' veya tek başına 'despite' doğrudur."
        },
        {
          en: "Why are you so excited to explore the new city although the long train trip?",
          pron: "vay aar yuu sou ikSAYtıd tuu iksPLOOR dı nyuu Sİti oolDOU dı long treyn trip",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'the long train trip' bir isim öbeğidir; önüne 'although' değil 'in spite of' veya 'despite' getirilir."
        },
        {
          en: "Why are you so excited to explore the new city even though the long train trip?",
          pron: "vay aar yuu sou ikSAYtıd tuu iksPLOOR dı nyuu Sİti İİvın dou dı long treyn trip",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'even though' arkasından tam cümle ister, isim öbeği almaz."
        },
        {
          en: "Why are you so excited to explore the new city so that the long train trip?",
          pron: "vay aar yuu sou ikSAYtıd tuu iksPLOOR dı nyuu Sİti sou det dı long treyn trip",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'so that' amaç cümlesi kurar; burada zıtlık olduğu için 'in spite of' gerekir."
        }
      ],
      expTR: "'The long train trip' gibi isim öbeklerinin önüne '-e rağmen' anlamı vermek için 'in spite of' veya 'despite' getirilir.",
      expEN: "Use 'in spite of' or 'despite' before noun phrases like 'the long train trip'.",
      expUA: "Перед іменниковими зворотами на кшталт 'the long train trip' вживається 'in spite of' або 'despite'."
    },
    {
      level: "A1",
      sentenceType: "RESULT",
      category: "Sonuç Bağlacı ve Wh- Sorusu (so + adverb + that)",
      tr: "Yolcular parkta o kadar hızlı yürüdüler ki onlara yetişemedik.",
      ua: "Пасажи́ри йшли в па́рку так шви́дко, що ми не змогли́ їх наздогна́ти.",
      uaPron: "pasaJIrı yşlı v PARku tak ŞVIDko, şço mı ne zmohLI yih nazdohNAtı",
      correctIndex: 2,
      options: [
        {
          en: "The passengers walked such quickly in the park that we could not catch them.",
          pron: "dı PEsıncırz vookt saç KVİKli in dı park det vii kud nat keç dem",
          tag: "so / such Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'quickly' bir zarftır; zarfların önünde 'such' değil 'so' kullanılır."
        },
        {
          en: "The passengers walked so a quickly in the park that we could not catch them.",
          pron: "dı PEsıncırz vookt sou e KVİKli in dı park det vii kud nat keç dem",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Zarfların ('quickly') önüne 'a' artikeli getirilmez."
        },
        {
          en: "The passengers walked so quickly in the park that we could not catch them.",
          pron: "dı PEsıncırz vookt sou KVİKli in dı park det vii kud nat keç dem",
          tag: "Result (Sonuç)",
          tagClass: "kt-result",
          whyNotTR: ""
        },
        {
          en: "The passengers walked so quickly in the park although we could not catch them.",
          pron: "dı PEsıncırz vookt sou KVİKli in dı park oolDOU vii kud nat keç dem",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'so + zarf' yapısının devamı 'although' ile değil 'that' bağlacı ile tamamlanır."
        },
        {
          en: "The passengers walked too quickly in the park that we could not catch them.",
          pron: "dı PEsıncırz vookt tuu KVİKli in dı park det vii kud nat keç dem",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'too' kelimesi 'that + cümle' ile birleşmez; sonuç cümlesi için 'so quickly that' kullanılır."
        }
      ],
      expTR: "Fiili niteleyen zarflarla ('quickly') sonuç bildirirken 'so + zarf + that' yapısı kullanılır.",
      expEN: "With adverbs modifying a verb ('quickly'), use 'so + adverb + that' to express a result.",
      expUA: "З прислівниками ('quickly') для вираження наслідку вживається структура 'so + прислівник + that'."
    },
    {
      level: "A1",
      sentenceType: "PURPOSE",
      category: "Amaç Bağlacı - Olumlu Amaç (in order to + V1)",
      tr: "Havaalanındaki uçağımıza yetişmek için evden erken ayrıldık.",
      ua: "Ми ви́йшли з до́му ра́но, щоб всти́гнути на наш літа́к в аеропорту́.",
      uaPron: "mı VİYşlı z DOmu RAno, şçob VSTIHnutı na naş liTAK v aeroporTU",
      correctIndex: 3,
      options: [
        {
          en: "We left home early in order to catching our flight at the airport.",
          pron: "vii left houm ÖÖRLi in OORdır tuu KEçing aur flayt et dı EERport",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'in order to' kalıbından sonra fiil '-ing' almaz, yalın halde ('catch') kullanılır."
        },
        {
          en: "We left home early so as catch our flight at the airport.",
          pron: "vii left houm ÖÖRLi sou ez keç aur flayt et dı EERport",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'so as' tek başına fiile bağlanmaz; mutlaka 'so as to catch' olmalıdır."
        },
        {
          en: "We left home early despite catching our flight at the airport.",
          pron: "vii left houm ÖÖRLi diSPAYT KEçing aur flayt et dı EERport",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'despite' zıtlık bildirir; amaç bildirmek için 'in order to' veya 'to' kullanılır."
        },
        {
          en: "We left home early in order to catch our flight at the airport.",
          pron: "vii left houm ÖÖRLi in OORdır tuu keç aur flayt et dı EERport",
          tag: "Purpose (Amaç)",
          tagClass: "kt-purpose",
          whyNotTR: ""
        },
        {
          en: "We left home early in order to caught our flight at the airport.",
          pron: "vii left houm ÖÖRLi in OORdır tuu koot aur flayt et dı EERport",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'to' mastar ekinden sonra geçmiş zaman fiil ('caught') değil yalın fiil ('catch') kullanılır."
        }
      ],
      expTR: "Olumlu bir eylem amacı bildirirken ('-mak için') 'to + V1' veya 'in order to + V1' kalıbı kullanılır.",
      expEN: "Use 'to + V1' or 'in order to + V1' to express a positive purpose.",
      expUA: "Для вираження ствердної мети дії використовуйте 'to + V1' або 'in order to + V1'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zıtlık Bağlacı - Vurgulu Zıtlık (even though + Clause)",
      tr: "Spor salonu evimizden uzak olmasına rağmen haftada dört gün gidiyoruz.",
      ua: "Хоча́ спортза́л далеко́ від на́шого до́му, ми хо́димо туди́ чоти́ри рази́ на ти́ждень.",
      uaPron: "hoÇA sportZAL daLEko vid NAşoho DOmu, mı HOdımo tuDI çoTIrı raZI na TIjden",
      correctIndex: 4,
      options: [
        {
          en: "Despite the gym is far from our home, we go there four days a week.",
          pron: "diSPAYT dı cim iz far from aur houm, vii gou deer foor deyz e viik",
          tag: "Tam Cümle Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'the gym is far from our home' tam bir cümledir; 'despite' arkasından tam cümle almaz, 'even though' veya 'although' gerekir."
        },
        {
          en: "In spite of the gym is far from our home, we go there four days a week.",
          pron: "in spayt ov dı cim iz far from aur houm, vii gou deer foor deyz e viik",
          tag: "Tam Cümle Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'in spite of' yalnızca isim veya V-ing alır; tam cümle önünde 'even though' kullanılır."
        },
        {
          en: "Despite of the gym is far from our home, we go there four days a week.",
          pron: "diSPAYT ov dı cim iz far from aur houm, vii gou deer foor deyz e viik",
          tag: "Hayalet Kelime Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "'despite of' hatalı bir kullanımdır ve tam cümle önünde yer alamaz."
        },
        {
          en: "In order to the gym is far from our home, we go there four days a week.",
          pron: "in OORdır tuu dı cim iz far from aur houm, vii gou deer foor deyz e viik",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'in order to' amaç bildirir ve arkasından yalnızca fiil (V1) alır."
        },
        {
          en: "Even though the gym is far from our home, we go there four days a week.",
          pron: "İİvın dou dı cim iz far from aur houm, vii gou deer foor deyz e viik",
          tag: "Contrast (Zıtlık)",
          tagClass: "kt-contrast",
          whyNotTR: ""
        }
      ],
      expTR: "Tam bir cümle ('the gym is far...') ile güçlü bir zıtlık kurarken 'even though' veya 'although' kullanılır.",
      expEN: "Use 'even though' or 'although' before a full clause ('the gym is far...') to show strong contrast.",
      expUA: "Перед повним реченням ('the gym is far...') для вираження сильного протиставлення вживайте 'even though' або 'although'."
    },
    {
      level: "A1",
      sentenceType: "RESULT",
      category: "Sonuç Bağlacı - Çoğul İsim Tamlaması (such + adj + plural noun + that)",
      tr: "Uçaktaki hostesler o kadar yardımsever insanlardı ki uçuş çok keyifli geçti.",
      ua: "Бортпрові́дники в літаку́ були́ таки́ми приві́тними людьми́, що полі́т мину́в ду́же приє́мно.",
      uaPron: "bortproVİDnıkı v litaKU buLI taKImı prıVİTnımı lyudMI, şço poLİT mıNUV DUje prıYEMno",
      correctIndex: 1,
      options: [
        {
          en: "The flight attendants were so helpful people that the flight was very pleasant.",
          pron: "dı flayt ıTENdınts vöör sou HELPfıl Pİİpıl det dı flayt vaz VEri PLEzınt",
          tag: "so / such Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'helpful people' sıfat + isim tamlamasıdır; isim bulunduğunda 'so' değil 'such' kullanılır."
        },
        {
          en: "The flight attendants were such helpful people that the flight was very pleasant.",
          pron: "dı flayt ıTENdınts vöör saç HELPfıl Pİİpıl det dı flayt vaz VEri PLEzınt",
          tag: "Result (Sonuç)",
          tagClass: "kt-result",
          whyNotTR: ""
        },
        {
          en: "The flight attendants were such a helpful people that the flight was very pleasant.",
          pron: "dı flayt ıTENdınts vöör saç e HELPfıl Pİİpıl det dı flayt vaz VEri PLEzınt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'people' çoğul bir isim olduğu için önüne 'a' artikeli gelmez; 'such helpful people' olmalıdır."
        },
        {
          en: "The flight attendants were such helpful people although the flight was very pleasant.",
          pron: "dı flayt ıTENdınts vöör saç HELPfıl Pİİpıl oolDOU dı flayt vaz VEri PLEzınt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'such ...' kalıbının devamındaki sonuç cümlesi 'although' ile değil 'that' ile bağlanır."
        },
        {
          en: "The flight attendants were so helpful people to the flight was very pleasant.",
          pron: "dı flayt ıTENdınts vöör sou HELPfıl Pİİpıl tuu dı flayt vaz VEri PLEzınt",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Hem isim olduğu için 'such' gereklidir hem de sonuç cümlesi 'that' ile bağlanır."
        }
      ],
      expTR: "Sıfat + çoğul isim ('helpful people') tamlamasıyla sonuç kurarken 'a/an' olmadan 'such + sıfat + çoğul isim + that' kullanılır.",
      expEN: "With an adjective + plural noun ('helpful people'), use 'such + adjective + plural noun + that' without 'a/an'.",
      expUA: "З прикметником та іменником у множині ('helpful people') вживайте 'such + прикметник + іменник + that' без артикля 'a/an'."
    },
    {
      level: "A1",
      sentenceType: "PURPOSE",
      category: "Amaç Bağlacı - Olumsuz Amaç (so as not to + V1)",
      tr: "Tren garında yolumuzu kaybetmemek için şehir haritasını dikkatle kontrol ettik.",
      ua: "Ми ува́жно переві́рили ка́рту мі́ста, щоб не заблука́ти на залізни́чному вокза́лі.",
      uaPron: "mı uVAjno pereVİrılı KARtu MİSta, şçob ne zabluKAtı na zalızNIÇnomu vokZAli",
      correctIndex: 0,
      options: [
        {
          en: "We checked the city map carefully so as not to get lost at the train station.",
          pron: "vii çekt dı Sİti mep KEERfıli sou ez nat tuu get lost et dı treyn STEYşın",
          tag: "Purpose (Amaç)",
          tagClass: "kt-purpose",
          whyNotTR: ""
        },
        {
          en: "We checked the city map carefully to not get lost at the train station.",
          pron: "vii çekt dı Sİti mep KEERfıli tuu nat get lost et dı treyn STEYşın",
          tag: "Olumsuz Amaç Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "Olumsuz amaçta 'to not + V1' kullanılmaz; 'so as not to' veya 'in order not to' kullanılmalıdır."
        },
        {
          en: "We checked the city map carefully so as to not got lost at the train station.",
          pron: "vii çekt dı Sİti mep KEERfıli sou ez tuu nat got lost et dı treyn STEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'not' kelimesi 'to' edatından önce gelmeli ('so as not to') ve fiil yalın ('get') olmalıdır."
        },
        {
          en: "We checked the city map carefully despite getting lost at the train station.",
          pron: "vii çekt dı Sİti mep KEERfıli diSPAYT GEting lost et dı treyn STEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'despite' zıtlık anlamı katar; '-mamak için' amaç anlamı 'so as not to' ile verilir."
        },
        {
          en: "We checked the city map carefully so that not get lost at the train station.",
          pron: "vii çekt dı Sİti mep KEERfıli sou det nat get lost et dı treyn STEYşın",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'so that' arkasından özne ve fiil içeren tam bir cümle ister; mastar için 'so as not to' kullanılır."
        }
      ],
      expTR: "Olumsuz amaç bildirirken ('kaybolmamak için') 'so as not to + V1' veya 'in order not to + V1' kalıbı kullanılır.",
      expEN: "Use 'so as not to + V1' or 'in order not to + V1' to express a negative purpose.",
      expUA: "Для вираження заперечної мети використовуйте 'so as not to + V1' або 'in order not to + V1'."
    },
    {
      level: "A1",
      sentenceType: "CONTRAST",
      category: "Zıtlık Bağlacı - İki Cümle Arası Geçiş (However)",
      tr: "Feribot bileti biraz pahalıydı. Ancak manzara gerçekten harikaydı.",
      ua: "Квито́к на поро́м був тро́хи дороги́м. Проте́ краєви́д був справді чудо́вим.",
      uaPron: "kvıTOK na poROM buv TROhı doroHIM. proTE krayeVID buv SPRAVdi çuDOvım",
      correctIndex: 3,
      options: [
        {
          en: "The ferry ticket was a bit expensive. Despite, the view was really wonderful.",
          pron: "dı FEri Tİkıt vaz e bit iksPENsiv. diSPAYT, dı vyuu vaz Rİİli VANdırfıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'despite' tek başına cümle başında zarf gibi virgülle ayrılıp kullanılmaz; bunun için 'However,' kullanılır."
        },
        {
          en: "The ferry ticket was a bit expensive. Although, the view was really wonderful.",
          pron: "dı FEri Tİkıt vaz e bit iksPENsiv. oolDOU, dı vyuu vaz Rİİli VANdırfıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'although' iki cümleyi tek cümlede birleştirir; noktadan sonra tek başına virgülle 'However,' gelir."
        },
        {
          en: "The ferry ticket was a bit expensive. In spite of, the view was really wonderful.",
          pron: "dı FEri Tİkıt vaz e bit iksPENsiv. in spayt ov, dı vyuu vaz Rİİli VANdırfıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'in spite of' arkasından mutlaka bir isim veya V-ing almalıdır; noktadan sonra tek başına kullanılmaz."
        },
        {
          en: "The ferry ticket was a bit expensive. However, the view was really wonderful.",
          pron: "dı FEri Tİkıt vaz e bit iksPENsiv. hauEvır, dı vyuu vaz Rİİli VANdırfıl",
          tag: "Contrast (Zıtlık)",
          tagClass: "kt-contrast",
          whyNotTR: ""
        },
        {
          en: "The ferry ticket was a bit expensive. So that, the view was really wonderful.",
          pron: "dı FEri Tİkıt vaz e bit iksPENsiv. sou det, dı vyuu vaz Rİİli VANdırfıl",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'so that' amaç bildirir ve cümle başında virgülle bu şekilde kullanılmaz."
        }
      ],
      expTR: "Noktadan sonra yeni bir cümleye zıtlık ('Ancak / Buna rağmen') anlamıyla başlarken 'However,' kullanılır.",
      expEN: "Use 'However,' at the beginning of a new sentence to introduce a contrasting idea.",
      expUA: "На початку нового речення для вираження протиставлення ('Однак / Проте') вживається 'However,'."
    },
    {
      level: "A1",
      sentenceType: "RESULT",
      category: "Sonuç Bağlacı ve Wh- Sorusu (such a + adj + noun + that)",
      tr: "Yolculuk arkadaşımız neden o kadar iyi bir rehberdi ki müzeyi kolayca bulduk?",
      ua: "Чому́ наш супу́тник був таки́м до́брим гі́дом, що ми ле́гко знайшли́ музе́й?",
      uaPron: "çoMU naş suPUTnık buv taKIM DOBrım Hİdom, şço mı LEHko znayŞLI muZEY",
      correctIndex: 2,
      options: [
        {
          en: "Why was our travel partner so a good guide that we found the museum easily?",
          pron: "vay vaz aur TREvıl PARTnır sou e gud gayd det vii faund dı myuZİım İİzıli",
          tag: "so / such Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'so a good guide' diye bir kalıp yoktur; sıfat + tekil isim varsa 'such a good guide' kullanılır."
        },
        {
          en: "Why was our travel partner so good guide that we found the museum easily?",
          pron: "vay vaz aur TREvıl PARTnır sou gud gayd det vii faund dı myuZİım İİzıli",
          tag: "so / such Hatası",
          tagClass: "kt-trap",
          whyNotTR: "'guide' tekil sayılabilir bir isim olduğu için 'such a good guide that' kalıbı gereklidir."
        },
        {
          en: "Why was our travel partner such a good guide that we found the museum easily?",
          pron: "vay vaz aur TREvıl PARTnır saç e gud gayd det vii faund dı myuZİım İİzıli",
          tag: "Result (Sonuç)",
          tagClass: "kt-result",
          whyNotTR: ""
        },
        {
          en: "Why was our travel partner such good guide that we found the museum easily?",
          pron: "vay vaz aur TREvıl PARTnır saç gud gayd det vii faund dı myuZİım İİzıli",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "Tekil sayılabilir isim ('guide') kullanıldığı için 'such' sonrasında 'a' artikeli eksik bırakılamaz."
        },
        {
          en: "Why was our travel partner such a good guide although we found the museum easily?",
          pron: "vay vaz aur TREvıl PARTnır saç e gud gayd oolDOU vii faund dı myuZİım İİzıli",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'such a ...' yapısının devamı 'although' ile değil 'that' bağlacı ile kurulur."
        }
      ],
      expTR: "'Good guide' (sıfat + tekil isim) tamlaması kullanıldığı için sonuç cümlesi 'such a good guide that' kalıbıyla kurulur.",
      expEN: "Because of the noun phrase 'good guide', form the result clause with 'such a good guide that'.",
      expUA: "Оскільки є іменникова група 'good guide', речення наслідку будується за схемою 'such a good guide that'."
    },
    {
      level: "A1",
      sentenceType: "PURPOSE",
      category: "Amaç Bağlacı - Şimdiki/Gelecek Amaç (so that + Subject + can)",
      tr: "Yarınki gezi hakkında konuşabilmemiz için seninle parkta buluşuyorum.",
      ua: "Я зустріча́юся з тобо́ю в па́рку, щоб ми могли́ поговори́ти про за́втрашню пої́здку.",
      uaPron: "ya zustriÇAyusya z toBOyu v PARku, şçob mı mohLI pohovoRItı pro ZAVtraşnyu poYİZDku",
      correctIndex: 4,
      options: [
        {
          en: "I am meeting you at the park in order to we can talk about tomorrow's trip.",
          pron: "ay em Mİİting yuu et dı park in OORdır tuu vii ken took ıBAUT tuMArouz trip",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'in order to' kalıbından sonra yeni bir özne ('we') getirilmez; tam cümle için 'so that' kullanılır."
        },
        {
          en: "I am meeting you at the park despite we can talk about tomorrow's trip.",
          pron: "ay em Mİİting yuu et dı park diSPAYT vii ken took ıBAUT tuMArouz trip",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'despite' zıtlık bildirir; amaç bildirmek için 'so that' kullanılmalıdır."
        },
        {
          en: "I am meeting you at the park so that talk about tomorrow's trip.",
          pron: "ay em Mİİting yuu et dı park sou det took ıBAUT tuMArouz trip",
          tag: "Hatalı Kalıp",
          tagClass: "kt-trap",
          whyNotTR: "'so that' bağlacından sonra mutlaka bir özne ve kip/fiil ('we can talk') gelmelidir."
        },
        {
          en: "I am meeting you at the park to not talk about tomorrow's trip.",
          pron: "ay em Mİİting yuu et dı park tuu nat took ıBAUT tuMArouz trip",
          tag: "Olumsuz Amaç Tuzağı",
          tagClass: "kt-trap",
          whyNotTR: "Hem cümle olumlu amaç bildirmektedir hem de 'to not' hatalı bir kullanımdır."
        },
        {
          en: "I am meeting you at the park so that we can talk about tomorrow's trip.",
          pron: "ay em Mİİting yuu et dı park sou det vii ken took ıBAUT tuMArouz trip",
          tag: "Purpose (Amaç)",
          tagClass: "kt-purpose",
          whyNotTR: ""
        }
      ],
      expTR: "İçinde özne ('we') bulunan bir amaç cümlesini şimdiki/gelecek zamanda bağlarken 'so that + özne + can + V1' kullanılır.",
      expEN: "To connect a purpose clause with a subject ('we') in the present/future, use 'so that + subject + can + V1'.",
      expUA: "Щоб приєднати підрядне речення мети з підметом ('we') у теперішньому/майбутньому часі, вживайте 'so that + підмет + can + V1'."
    },
/* ==========================================================================
   20-A1-B1 LINKING WORDS & CLAUSES (although, despite, because of, so, in order to)
   Dosya Adı: linking-words-questions.js
   Bölüm: A1 Seviyesi — Paket 1 (Sorular: 01 - 05 / 50)
   ========================================================================== */
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Yemek istediği için ekmek yiyor.",
    ua: "Він їсть хліб, тому́ що хо́че ї́сти.",
    uaPron: "vin yist hlib, toMU şço HOçe YİStı",
    correctIndex: 2,
    options: [
      {
        en: "He eats bread so he wants food.",
        pron: "hii iits bred sou hii vonts fuud",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "Sebep ve sonuç bağlaçları ters çevrilmiştir; 'yemek istemesi' sebep olduğu için 'so' yerine 'because' kullanılmalıdır."
      },
      {
        en: "He eats bread because of he wants food.",
        pron: "hii iits bred biKOZ ov hii vonts fuud",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; arkasından 'he wants food' gibi tam cümle gelirken 'because' kullanılır."
      },
      {
        en: "He eats bread because he wants food.",
        pron: "hii iits bred biKOZ hii vonts fuud",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "He eats bread in order to he wants food.",
        pron: "hii iits bred in ORdır tuu hii vonts fuud",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' amaç bildirir ve arkasından yalın fiil (V1) alır; tam cümleyle sebep bildirirken 'because' kullanılır."
      },
      {
        en: "He eats bread because he want food.",
        pron: "hii iits bred biKOZ hii vont fuud",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'he' tekil öznesi ile Geniş Zamanda fiil '-s' takısı almalıdır ('wants')."
      }
    ],
    expTR: "Bir eylemin nedenini tam bir cümleyle (Özne + Fiil) açıklarken 'because + Özne + Fiil' yapısı kullanılır.",
    expEN: "Use 'because + Subject + Verb' to explain the reason for an action with a full clause.",
    expUA: "Щоб пояснити причину дії повним реченням, використовуйте 'because + Підмет + Дієслово'."
  },
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sonuç Bildirme (so + Sonuç Cümlesi)",
    tr: "Annem akşam yemeği pişiriyor, bu yüzden yardım ediyorum.",
    ua: "Моя́ ма́ма готу́є вече́рю, тому́ я допомага́ю.",
    uaPron: "moYA MAma hoTUye veÇEryu, toMU ya dopomaHAyu",
    correctIndex: 0,
    options: [
      {
        en: "My mother cooks dinner, so I help.",
        pron: "may MAdır kuks Dİnır, sou ay help",
        tag: "Effect (so)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "My mother cooks dinner, because I help.",
        pron: "may MAdır kuks Dİnır, biKOZ ay help",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Yardım etmem' sebep değil sonuçtur; sonuç cümlesinin başına 'because' değil 'so' getirilmelidir."
      },
      {
        en: "My mother cooks dinner, because of I help.",
        pron: "may MAdır kuks Dİnır, biKOZ ov ay help",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' hem sebep edatıdır hem de tam cümle ('I help') almaz; sonuç bildirirken 'so' kullanılır."
      },
      {
        en: "My mother cooks dinner, although I help.",
        pron: "may MAdır kuks Dİnır, oolDOU ay help",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bağlacıdır; burada sebep-sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        en: "My mother cook dinner, so I help.",
        pron: "may MAdır kuk Dİnır, sou ay help",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'My mother' tekil özne ('she') olduğu için Geniş Zamanda fiile '-s' takısı eklenmelidir ('cooks')."
      }
    ],
    expTR: "İlk cümledeki durumun doğal sonucunu ikinci cümleye bağlarken virgülden sonra 'so' (bu yüzden) bağlacı kullanılır.",
    expEN: "Use 'so' after a comma to introduce the logical result of the first clause.",
    expUA: "Використовуйте сполучник 'so' після коми, щоб ввести наслідок першої частини речення."
  },
  {
    level: "A1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (to + Yalın Fiil V1)",
    tr: "Bugün ders çalışmak için okula gidiyor.",
    ua: "Вона́ йде до шко́ли, щоб вчи́тися сього́дні.",
    uaPron: "voNA yde do ŞKOlI, şçob VÇItısya syoHODni",
    correctIndex: 4,
    options: [
      {
        en: "She goes to school for study today.",
        pron: "şii gouz tuu skuul for STAdi tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Bir eylemin amacını fiille belirtirken 'for + V1' kullanılmaz; mastar edatı 'to + V1' ('to study') gerekir."
      },
      {
        en: "She goes to school so that study today.",
        pron: "şii gouz tuu skuul sou det STAdi tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra doğrudan yalın fiil gelmez, mutlaka özne + fiil gerekir; yalın fiil için 'to' kullanılır."
      },
      {
        en: "She goes to school to studying today.",
        pron: "şii gouz tuu skuul tuu STAdiing tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Amaç bildiren 'to' edatından sonra fiil '-ing' almaz, her zaman yalın halde ('study') kalır."
      },
      {
        en: "She goes to school because study today.",
        pron: "şii gouz tuu skuul biKOZ STAdi tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because' arkasından tam cümle ister; doğrudan yalın fiille amaç kurmak için 'to' kullanılır."
      },
      {
        en: "She goes to school to study today.",
        pron: "şii gouz tuu skuul tuu STAdi tıDEY",
        tag: "Purpose (to + V1)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      }
    ],
    expTR: "Bir yere gitme veya bir eylem yapma amacını belirtmek için 'to + yalın fiil (V1)' ('to study') kalıbı kullanılır.",
    expEN: "Use 'to + base verb (V1)' ('to study') to state the purpose of an action.",
    expUA: "Щоб вказати мету дії, використовуйте конструкцію 'to + початкове дієслово (V1)' ('to study')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Uyudukları için pencereyi kapatıyorlar.",
    ua: "Вони́ зачиня́ють вікно́, тому́ що сплять.",
    uaPron: "voNI zaçıNYAyut vikNO, toMU şço splyat",
    correctIndex: 1,
    options: [
      {
        en: "They close the window so they sleep.",
        pron: "dey klouz dı VİNdou sou dey sliip",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Uyumaları' pencereyi kapatmalarının sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "They close the window because they sleep.",
        pron: "dey klouz dı VİNdou biKOZ dey sliip",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "They close the window despite they sleep.",
        pron: "dey klouz dı VİNdou diSPAYT dey sliip",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'despite' hem zıtlık bildirir hem de tam cümle ('they sleep') almaz; burada sebep için 'because' gerekir."
      },
      {
        en: "They close the window because of they sleep.",
        pron: "dey klouz dı VİNdou biKOZ ov dey sliip",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' sadece isim alır; arkasından tam cümle ('they sleep') gelirken 'because' kullanılır."
      },
      {
        en: "They closes the window because they sleep.",
        pron: "dey KLOUzız dı VİNdou biKOZ dey sliip",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'They' çoğul öznesi ile Geniş Zamanda fiile '-s/-es' takısı eklenmez ('close')."
      }
    ],
    expTR: "İki eylem arasındaki nedeni ifade etmek için 'because + özne + fiil' ('because they sleep') kullanılır.",
    expEN: "Use 'because + subject + verb' ('because they sleep') to connect an action with its cause.",
    expUA: "Для поєднання дії з її причиною вживайте 'because + підмет + дієслово' ('because they sleep')."
  },
  {
    level: "A1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (to + Yalın Fiil V1)",
    tr: "Arkadaşım bugün konuşmak için beni arıyor.",
    ua: "Мій друг телефо́нує мені́, щоб поговори́ти сього́дні.",
    uaPron: "miy druh telefoNUye meNİ, şçob pohovoRItı syoHODni",
    correctIndex: 3,
    options: [
      {
        en: "My friend calls me so that speak today.",
        pron: "may frend koolz mii sou det spiik tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' sonrasında mutlaka bir özne gelmelidir; doğrudan yalın fiil ('speak') ile amaç kurmak için 'to' kullanılır."
      },
      {
        en: "My friend calls me for speak today.",
        pron: "may frend koolz mii for spiik tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç bildirirken 'for' edatı değil 'to' mastar edatı ('to speak') kullanılır."
      },
      {
        en: "My friend calls me to speaking today.",
        pron: "may frend koolz mii tuu SPİİking tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Amaç bildiren 'to' edatından sonra fiil '-ing' almaz, yalın halde ('speak') kullanılır."
      },
      {
        en: "My friend calls me to speak today.",
        pron: "may frend koolz mii tuu spiik tıDEY",
        tag: "Purpose (to + V1)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "My friend call me to speak today.",
        pron: "may frend kool mii tuu spiik tıDEY",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'My friend' tekil özne olduğu için Geniş Zamanda fiil '-s' takısı almalıdır ('calls')."
      }
    ],
    expTR: "Arama eyleminin amacını belirtmek için 'to + yalın fiil' ('to speak') kalıbı kullanılır.",
    expEN: "State the purpose of calling using 'to + base verb' ('to speak').",
    expUA: "Щоб вказати мету дзвінка, використовуйте 'to + початкове дієслово' ('to speak')."
  },
// ==========================================================================
  // A1 Seviyesi — Paket 2 (Sorular: 06 - 10 / 50)
  // ==========================================================================
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sonuç Bildirme (so + Sonuç Cümlesi)",
    tr: "Erkek kardeşim evde, bu yüzden oyun oynuyoruz.",
    ua: "Мій брат удо́ма, тому́ ми гра́ємося.",
    uaPron: "miy brat uDOma, toMU mı HRAyemosya",
    correctIndex: 1,
    options: [
      {
        en: "My brother is home, because we play.",
        pron: "may BRAdır iz houm, biKOZ vii pley",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Oyun oynamamız' sebep değil sonuçtur; sonuç cümlesinin başına 'because' değil 'so' getirilmelidir."
      },
      {
        en: "My brother is home, so we play.",
        pron: "may BRAdır iz houm, sou vii pley",
        tag: "Effect (so)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "My brother is home, because of we play.",
        pron: "may BRAdır iz houm, biKOZ ov vii pley",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' hem sebep edatıdır hem de tam cümle ('we play') almaz; sonuç için 'so' kullanılır."
      },
      {
        en: "My brother is home, although we play.",
        pron: "may BRAdır iz houm, oolDOU vii pley",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        en: "My brother are home, so we play.",
        pron: "may BRAdır aar houm, sou vii pley",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'My brother' tekil özne ('he') olduğu için 'are' değil 'is' yardımcı fiili kullanılır."
      }
    ],
    expTR: "İlk cümledeki durumun sonucunu ikinci cümleye bağlarken virgülden sonra 'so' (bu yüzden) bağlacı kullanılır.",
    expEN: "Use 'so' after a comma to introduce the result of the first clause.",
    expUA: "Використовуйте сполучник 'so' після коми, щоб ввести наслідок першої частини речення."
  },
  {
    level: "A1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (to + Yalın Fiil V1)",
    tr: "Oyun oynamak için parka yürüyoruz.",
    ua: "Ми йдемо́ в парк, щоб погра́тися.",
    uaPron: "mı ydeMO v park, şçob poHRAtısya",
    correctIndex: 3,
    options: [
      {
        en: "We walk to the park for play.",
        pron: "vii vook tuu dı park for pley",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for + V1' kullanılmaz; mastar edatı 'to + V1' ('to play') gerekir."
      },
      {
        en: "We walk to the park so that play.",
        pron: "vii vook tuu dı park sou det pley",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' sonrasında mutlaka özne + fiil gerekir; doğrudan yalın fiil için 'to' kullanılır."
      },
      {
        en: "We walk to the park to playing.",
        pron: "vii vook tuu dı park tuu PLEYing",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Amaç bildiren 'to' edatından sonra fiil '-ing' almaz, yalın halde ('play') kalır."
      },
      {
        en: "We walk to the park to play.",
        pron: "vii vook tuu dı park tuu pley",
        tag: "Purpose (to + V1)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "We walks to the park to play.",
        pron: "vii vooks tuu dı park tuu pley",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'We' çoğul öznesi ile Geniş Zamanda fiile '-s' takısı eklenmez ('walk')."
      }
    ],
    expTR: "Bir yere gitme amacını ifade etmek için 'to + yalın fiil (V1)' ('to play') yapısı kullanılır.",
    expEN: "Use 'to + base verb (V1)' ('to play') to express the purpose of going somewhere.",
    expUA: "Щоб виразити мету руху, використовуйте 'to + початкове дієслово (V1)' ('to play')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Çocuk koştuğu için su içiyor.",
    ua: "Дити́на п'є во́ду, тому́ що бі́гає.",
    uaPron: "dıTIna pye VOdu, toMU şço Bİhaye",
    correctIndex: 0,
    options: [
      {
        en: "The child drinks water because he runs.",
        pron: "dı çayld drinks VOtır biKOZ hii ranz",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "The child drinks water so he runs.",
        pron: "dı çayld drinks VOtır sou hii ranz",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Koşması' su içmesinin sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "The child drinks water because of he runs.",
        pron: "dı çayld drinks VOtır biKOZ ov hii ranz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; tam cümle ('he runs') gelirken 'because' kullanılır."
      },
      {
        en: "The child drinks water despite he runs.",
        pron: "dı çayld drinks VOtır diSPAYT hii ranz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'despite' hem zıtlık bildirir hem de tam cümle almaz; burada sebep için 'because' gerekir."
      },
      {
        en: "The child drink water because he runs.",
        pron: "dı çayld drink VOtır biKOZ hii ranz",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'The child' tekil özne olduğu için Geniş Zamanda fiil '-s' takısı almalıdır ('drinks')."
      }
    ],
    expTR: "Eylemin nedenini tam bir cümleyle açıklamak için 'because + özne + fiil' ('because he runs') kalıbı kullanılır.",
    expEN: "Use 'because + subject + verb' ('because he runs') to state the reason for an action.",
    expUA: "Для пояснення причини дії повним реченням вживайте 'because + підмет + дієслово' ('because he runs')."
  },
  {
    level: "A1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (to + Yalın Fiil V1)",
    tr: "Babam bakmak için kapıyı açıyor.",
    ua: "Мій та́то відчиня́є две́рі, щоб подиви́тися.",
    uaPron: "miy TAto vidçıNYAye DVErı, şçob podıVItısya",
    correctIndex: 4,
    options: [
      {
        en: "My father opens the door for look.",
        pron: "may FAdır OUpınz dı door for luk",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for' edatı değil 'to' mastar edatı ('to look') kullanılır."
      },
      {
        en: "My father opens the door so that look.",
        pron: "may FAdır OUpınz dı door sou det luk",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra özne gelmelidir; doğrudan yalın fiil ('look') için 'to' kullanılır."
      },
      {
        en: "My father opens the door to looking.",
        pron: "may FAdır OUpınz dı door tuu LUking",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Amaç bildiren 'to' edatından sonra fiil '-ing' almaz, yalın halde ('look') kullanılır."
      },
      {
        en: "My father open the door to look.",
        pron: "may FAdır OUpın dı door tuu luk",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'My father' tekil özne ('he') olduğu için Geniş Zamanda fiile '-s' takısı eklenmelidir ('opens')."
      },
      {
        en: "My father opens the door to look.",
        pron: "may FAdır OUpınz dı door tuu luk",
        tag: "Purpose (to + V1)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      }
    ],
    expTR: "Kapıyı açma amacını belirtmek için 'to + yalın fiil' ('to look') kalıbı kullanılır.",
    expEN: "State the purpose of opening the door using 'to + base verb' ('to look').",
    expUA: "Щоб вказати мету дії, використовуйте 'to + початкове дієслово' ('to look')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sonuç Bildirme (so + Sonuç Cümlesi)",
    tr: "Paran var, bu yüzden çay satın alıyorsun.",
    ua: "У те́бе є гро́ші, тому́ ти купу́єш чай.",
    uaPron: "u TEbe ye HROşi, toMU tı kuPUyeş çay",
    correctIndex: 2,
    options: [
      {
        en: "You have money, because you buy tea.",
        pron: "yuu hev MAni, biKOZ yuu bay tii",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Çay satın alman' sebep değil sonuçtur; sonuç cümlesinin başına 'because' değil 'so' gelmelidir."
      },
      {
        en: "You has money, so you buy tea.",
        pron: "yuu hez MAni, sou yuu bay tii",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'You' öznesi ile 'has' değil 'have' kullanılır."
      },
      {
        en: "You have money, so you buy tea.",
        pron: "yuu hev MAni, sou yuu bay tii",
        tag: "Effect (so)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "You have money, because of you buy tea.",
        pron: "yuu hev MAni, biKOZ ov yuu bay tii",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' tam cümle ('you buy tea') almaz ve sebep bildirir; sonuç için 'so' kullanılır."
      },
      {
        en: "You have money, in order to you buy tea.",
        pron: "yuu hev MAni, in ORdır tuu yuu bay tii",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' arkasından yalın fiil (V1) ister, tam cümle almaz; sonuç bildirirken 'so' kullanılır."
      }
    ],
    expTR: "İlk cümledeki durumun doğal sonucunu belirtmek için virgülden sonra 'so' bağlacı kullanılır.",
    expEN: "Use 'so' after a comma to express the logical result of having money.",
    expUA: "Використовуйте 'so' після коми, щоб виразити логічний наслідок."
  },
// ==========================================================================
  // A1 Seviyesi — Paket 3 (Sorular: 11 - 15 / 50)
  // ==========================================================================
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Öğrenci kitapları sevdiği için okuyor.",
    ua: "Учени́ця чита́є, тому́ що лю́бить книжки́.",
    uaPron: "uçeNItsya çıTAye, toMU şço LYUbıt knıjKI",
    correctIndex: 4,
    options: [
      {
        en: "The student reads so she likes books.",
        pron: "dı STUUdınt riidz sou şii layks buks",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Kitapları sevmesi' okumasının sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "The student reads because of she likes books.",
        pron: "dı STUUdınt riidz biKOZ ov şii layks buks",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; arkasından tam cümle ('she likes books') gelirken 'because' kullanılır."
      },
      {
        en: "The student reads despite she likes books.",
        pron: "dı STUUdınt riidz diSPAYT şii layks buks",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'despite' hem zıtlık bildirir hem de tam cümle almaz; burada sebep için 'because' gerekir."
      },
      {
        en: "The student read because she likes books.",
        pron: "dı STUUdınt riid biKOZ şii layks buks",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'The student' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı eklenmelidir ('reads')."
      },
      {
        en: "The student reads because she likes books.",
        pron: "dı STUUdınt riidz biKOZ şii layks buks",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      }
    ],
    expTR: "Bir eylemin nedenini tam bir cümleyle açıklamak için 'because + özne + fiil' ('because she likes books') yapısı kullanılır.",
    expEN: "Use 'because + subject + verb' ('because she likes books') to explain the reason for an action.",
    expUA: "Щоб пояснити причину дії повним реченням, використовуйте 'because + підмет + дієслово' ('because she likes books')."
  },
  {
    level: "A1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (to + Yalın Fiil V1)",
    tr: "Kız kardeşim bugün temizlik yapmak için eve gidiyor.",
    ua: "Моя́ сестра́ йде додо́му, щоб прибра́ти сього́дні.",
    uaPron: "moYA sesTRA yde doDOmu, şçob prıbRAtı syoHODni",
    correctIndex: 2,
    options: [
      {
        en: "My sister goes home for clean today.",
        pron: "may SİStır gouz houm for kliin tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for' edatı değil 'to' mastar edatı ('to clean') kullanılır."
      },
      {
        en: "My sister goes home to cleaning today.",
        pron: "may SİStır gouz houm tuu KLİİning tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Amaç bildiren 'to' edatından sonra fiil '-ing' almaz, yalın halde ('clean') kalır."
      },
      {
        en: "My sister goes home to clean today.",
        pron: "may SİStır gouz houm tuu kliin tıDEY",
        tag: "Purpose (to + V1)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "My sister goes home so that clean today.",
        pron: "may SİStır gouz houm sou det kliin tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra mutlaka özne gelmelidir; doğrudan yalın fiil ('clean') için 'to' kullanılır."
      },
      {
        en: "My sister go home to clean today.",
        pron: "may SİStır gou houm tuu kliin tıDEY",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'My sister' tekil özne ('she') olduğu için Geniş Zamanda fiile '-es' takısı eklenmelidir ('goes')."
      }
    ],
    expTR: "Eve gitme amacını ifade etmek için 'to + yalın fiil (V1)' ('to clean') kalıbı kullanılır.",
    expEN: "Use 'to + base verb (V1)' ('to clean') to state the purpose of going home.",
    expUA: "Щоб вказати мету дії, використовуйте 'to + початкове дієслово (V1)' ('to clean')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sonuç Bildirme (so + Sonuç Cümlesi)",
    tr: "Dersteyim, bu yüzden dinliyorum.",
    ua: "Я на уро́ці, тому́ я слу́хаю.",
    uaPron: "ya na uROtsi, toMU ya SLUhayu",
    correctIndex: 0,
    options: [
      {
        en: "I am in class, so I listen.",
        pron: "ay em in kles, sou ay Lİsın",
        tag: "Effect (so)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "I am in class, because I listen.",
        pron: "ay em in kles, biKOZ ay Lİsın",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Dinlemem' sebep değil sonuçtur; sonuç cümlesinin başına 'because' değil 'so' getirilmelidir."
      },
      {
        en: "I am in class, because of I listen.",
        pron: "ay em in kles, biKOZ ov ay Lİsın",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' hem sebep edatıdır hem de tam cümle ('I listen') almaz; sonuç için 'so' kullanılır."
      },
      {
        en: "I am in class, although I listen.",
        pron: "ay em in kles, oolDOU ay Lİsın",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        en: "I is in class, so I listen.",
        pron: "ay iz in kles, sou ay Lİsın",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'I' öznesi ile 'is' değil 'am' yardımcı fiili kullanılır."
      }
    ],
    expTR: "İlk cümledeki durumun sonucunu ikinci cümleye bağlarken virgülden sonra 'so' (bu yüzden) bağlacı kullanılır.",
    expEN: "Use 'so' after a comma to introduce the logical result of being in class.",
    expUA: "Використовуйте 'so' після коми, щоб ввести логічний наслідок першої частини речення."
  },
  {
    level: "A1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (to + Yalın Fiil V1)",
    tr: "Yemek yemek için masada oturuyorlar.",
    ua: "Вони́ сидя́ть за столо́м, щоб пої́сти.",
    uaPron: "voNI sıDYAT za stoLOM, şçob poYİStı",
    correctIndex: 3,
    options: [
      {
        en: "They sit at the table for eat.",
        pron: "dey sit et dı TEYbıl for iit",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for + V1' kullanılmaz; mastar edatı 'to + V1' ('to eat') gerekir."
      },
      {
        en: "They sit at the table to eating.",
        pron: "dey sit et dı TEYbıl tuu İİting",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Amaç bildiren 'to' edatından sonra fiil '-ing' almaz, yalın halde ('eat') kalır."
      },
      {
        en: "They sit at the table so that eat.",
        pron: "dey sit et dı TEYbıl sou det iit",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' sonrasında mutlaka özne + fiil gerekir; doğrudan yalın fiil ('eat') için 'to' kullanılır."
      },
      {
        en: "They sit at the table to eat.",
        pron: "dey sit et dı TEYbıl tuu iit",
        tag: "Purpose (to + V1)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "They sits at the table to eat.",
        pron: "dey sits et dı TEYbıl tuu iit",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'They' çoğul öznesi ile Geniş Zamanda fiile '-s' takısı eklenmez ('sit')."
      }
    ],
    expTR: "Masada oturma amacını belirtmek için 'to + yalın fiil (V1)' ('to eat') yapısı kullanılır.",
    expEN: "Use 'to + base verb (V1)' ('to eat') to express the purpose of sitting at the table.",
    expUA: "Щоб виразити мету дії, використовуйте 'to + початкове дієслово (V1)' ('to eat')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Yazı yazdığın için bir kalem satın alıyorsun.",
    ua: "Ти купу́єш ру́чку, тому́ що пи́шеш.",
    uaPron: "tı kuPUyeş RUÇku, toMU şço PIşeş",
    correctIndex: 1,
    options: [
      {
        en: "You buy a pen so you write.",
        pron: "yuu bay ı pen sou yuu rayt",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Yazı yazman' kalem almanın sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "You buy a pen because you write.",
        pron: "yuu bay ı pen biKOZ yuu rayt",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "You buy a pen because of you write.",
        pron: "yuu bay ı pen biKOZ ov yuu rayt",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; arkasından tam cümle ('you write') gelirken 'because' kullanılır."
      },
      {
        en: "You buy a pen in order to you write.",
        pron: "yuu bay ı pen in ORdır tuu yuu rayt",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' arkasından yalın fiil (V1) ister, tam cümle ('you write') almaz; sebep için 'because' kullanılır."
      },
      {
        en: "You buys a pen because you write.",
        pron: "yuu bayz ı pen biKOZ yuu rayt",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'You' öznesi ile Geniş Zamanda fiile '-s' takısı eklenmez ('buy')."
      }
    ],
    expTR: "Kalem satın alma nedenini tam bir cümleyle açıklamak için 'because + özne + fiil' ('because you write') kullanılır.",
    expEN: "Use 'because + subject + verb' ('because you write') to explain the reason for buying a pen.",
    expUA: "Щоб пояснити причину покупки повним реченням, вживайте 'because + підмет + дієслово' ('because you write')."
  },
// ==========================================================================
  // A1 Seviyesi — Paket 4 (Sorular: 16 - 20 / 50)
  // ==========================================================================
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Uyandığı için kahve içiyor.",
    ua: "Вона́ п'є ка́ву, тому́ що прокида́ється.",
    uaPron: "voNA pye KAvu, toMU şço prokıDAyetsya",
    correctIndex: 2,
    options: [
      {
        en: "She drinks coffee so she wakes up.",
        pron: "şii drinks KOFi sou şii veyks ap",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Uyanması' kahve içmesinin sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "She drinks coffee because of she wakes up.",
        pron: "şii drinks KOFi biKOZ ov şii veyks ap",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; arkasından tam cümle ('she wakes up') gelirken 'because' kullanılır."
      },
      {
        en: "She drinks coffee because she wakes up.",
        pron: "şii drinks KOFi biKOZ şii veyks ap",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "She drinks coffee despite she wakes up.",
        pron: "şii drinks KOFi diSPAYT şii veyks ap",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'despite' hem zıtlık bildirir hem de tam cümle almaz; burada sebep için 'because' gerekir."
      },
      {
        en: "She drink coffee because she wakes up.",
        pron: "şii drink KOFi biKOZ şii veyks ap",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'She' tekil öznesi ile Geniş Zamanda fiile '-s' takısı eklenmelidir ('drinks')."
      }
    ],
    expTR: "Kahve içme nedenini tam bir cümleyle açıklamak için 'because + özne + fiil' ('because she wakes up') kalıbı kullanılır.",
    expEN: "Use 'because + subject + verb' ('because she wakes up') to state the reason for drinking coffee.",
    expUA: "Щоб пояснити причину дії повним реченням, використовуйте 'because + підмет + дієслово' ('because she wakes up')."
  },
  {
    level: "A1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (to + Yalın Fiil V1)",
    tr: "Öğle yemeği yemek için eve geliyoruz.",
    ua: "Ми прихо́димо додо́му, щоб пообі́дати.",
    uaPron: "mı prıHOdımo doDOmu, şçob pooBİdatı",
    correctIndex: 4,
    options: [
      {
        en: "We come home for eat lunch.",
        pron: "vii kam houm for iit lanç",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for + V1' kullanılmaz; mastar edatı 'to + V1' ('to eat') gerekir."
      },
      {
        en: "We come home to eating lunch.",
        pron: "vii kam houm tuu İİting lanç",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Amaç bildiren 'to' edatından sonra fiil '-ing' almaz, yalın halde ('eat') kalır."
      },
      {
        en: "We come home so that eat lunch.",
        pron: "vii kam houm sou det iit lanç",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' sonrasında mutlaka özne + fiil gerekir; doğrudan yalın fiil ('eat') için 'to' kullanılır."
      },
      {
        en: "We comes home to eat lunch.",
        pron: "vii kamz houm tuu iit lanç",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'We' çoğul öznesi ile Geniş Zamanda fiile '-s' takısı eklenmez ('come')."
      },
      {
        en: "We come home to eat lunch.",
        pron: "vii kam houm tuu iit lanç",
        tag: "Purpose (to + V1)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      }
    ],
    expTR: "Eve gelme amacını belirtmek için 'to + yalın fiil (V1)' ('to eat') yapısı kullanılır.",
    expEN: "Use 'to + base verb (V1)' ('to eat') to express the purpose of coming home.",
    expUA: "Щоб виразити мету повернення додому, використовуйте 'to + початкове дієслово (V1)' ('to eat')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sonuç Bildirme (so + Sonuç Cümlesi)",
    tr: "Öğretmen konuşuyor, bu yüzden öğrenci dinliyor.",
    ua: "Вчи́тель говори́ть, тому́ у́чень слу́хає.",
    uaPron: "VÇItel hoVOrit, toMU Uçen SLUhaye",
    correctIndex: 1,
    options: [
      {
        en: "The teacher speaks, because the student listens.",
        pron: "dı Tİİçır spiiks, biKOZ dı STUUdınt Lİsınz",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Öğrencinin dinlemesi' sebep değil sonuçtur; sonuç cümlesinin başına 'because' değil 'so' getirilmelidir."
      },
      {
        en: "The teacher speaks, so the student listens.",
        pron: "dı Tİİçır spiiks, sou dı STUUdınt Lİsınz",
        tag: "Effect (so)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "The teacher speaks, because of the student listens.",
        pron: "dı Tİİçır spiiks, biKOZ ov dı STUUdınt Lİsınz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' hem sebep edatıdır hem de tam cümle almaz; sonuç için 'so' kullanılır."
      },
      {
        en: "The teacher speaks, although the student listens.",
        pron: "dı Tİİçır spiiks, oolDOU dı STUUdınt Lİsınz",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        en: "The teacher speak, so the student listens.",
        pron: "dı Tİİçır spiik, sou dı STUUdınt Lİsınz",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'The teacher' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı eklenmelidir ('speaks')."
      }
    ],
    expTR: "İlk cümledeki eylemin doğal sonucunu ikinci cümleye bağlarken virgülden sonra 'so' (bu yüzden) bağlacı kullanılır.",
    expEN: "Use 'so' after a comma to connect the first action with its logical result.",
    expUA: "Використовуйте сполучник 'so' після коми, щоб поєднати дію з її логічним наслідком."
  },
  {
    level: "A1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (to + Yalın Fiil V1)",
    tr: "Erkek kardeşim yardım etmek için arabayı yıkıyor.",
    ua: "Мій брат ми́є маши́ну, щоб допомогти́.",
    uaPron: "miy brat MIye maŞInu, şçob dopomohTI",
    correctIndex: 0,
    options: [
      {
        en: "My brother washes the car to help.",
        pron: "may BRAdır VOşız dı kaar tuu help",
        tag: "Purpose (to + V1)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "My brother washes the car for help.",
        pron: "may BRAdır VOşız dı kaar for help",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for' edatı değil 'to' mastar edatı ('to help') kullanılır."
      },
      {
        en: "My brother washes the car to helping.",
        pron: "may BRAdır VOşız dı kaar tuu HELping",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Amaç bildiren 'to' edatından sonra fiil '-ing' almaz, yalın halde ('help') kalır."
      },
      {
        en: "My brother washes the car so that help.",
        pron: "may BRAdır VOşız dı kaar sou det help",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra özne gelmelidir; doğrudan yalın fiil ('help') için 'to' kullanılır."
      },
      {
        en: "My brother wash the car to help.",
        pron: "may BRAdır voş dı kaar tuu help",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'My brother' tekil özne ('he') olduğu için Geniş Zamanda fiile '-es' takısı eklenmelidir ('washes')."
      }
    ],
    expTR: "Arabayı yıkama amacını belirtmek için 'to + yalın fiil (V1)' ('to help') kalıbı kullanılır.",
    expEN: "State the purpose of washing the car using 'to + base verb (V1)' ('to help').",
    expUA: "Щоб вказати мету дії, використовуйте 'to + початкове дієслово (V1)' ('to help')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Yemek pişirdiğim için masayı yıkıyorum.",
    ua: "Я ми́ю стіл, тому́ що готу́ю ї́жу.",
    uaPron: "ya MIyu stil, toMU şço hoTUyu Yİju",
    correctIndex: 3,
    options: [
      {
        en: "I wash the table so I cook.",
        pron: "ay voş dı TEYbıl sou ay kuk",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Yemek pişirmem' masayı yıkamamın sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "I wash the table because of I cook.",
        pron: "ay voş dı TEYbıl biKOZ ov ay kuk",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; arkasından tam cümle ('I cook') gelirken 'because' kullanılır."
      },
      {
        en: "I wash the table in order to I cook.",
        pron: "ay voş dı TEYbıl in ORdır tuu ay kuk",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' arkasından yalın fiil (V1) ister, tam cümle ('I cook') almaz; sebep için 'because' kullanılır."
      },
      {
        en: "I wash the table because I cook.",
        pron: "ay voş dı TEYbıl biKOZ ay kuk",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "I washes the table because I cook.",
        pron: "ay VOşız dı TEYbıl biKOZ ay kuk",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'I' öznesi ile Geniş Zamanda fiile '-es' takısı eklenmez ('wash')."
      }
    ],
    expTR: "Masayı yıkama nedenini tam bir cümleyle ifade etmek için 'because + özne + fiil' ('because I cook') yapısı kullanılır.",
    expEN: "Use 'because + subject + verb' ('because I cook') to express the reason for washing the table.",
    expUA: "Щоб пояснити причину дії повним реченням, вживайте 'because + підмет + дієслово' ('because I cook')."
  },
// ==========================================================================
  // A1 Seviyesi — Paket 5 (Sorular: 21 - 25 / 50)
  // ==========================================================================
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Arkadaşım ekmek satın aldığı için ödeme yapıyor.",
    ua: "Мій друг пла́тить, тому́ що купу́є хліб.",
    uaPron: "miy druh PLAtıt, toMU şço kuPUye hlib",
    correctIndex: 3,
    options: [
      {
        en: "My friend pays so he buys bread.",
        pron: "may frend peyz sou hii bayz bred",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Ekmek satın alması' ödeme yapmasının sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "My friend pays because of he buys bread.",
        pron: "may frend peyz biKOZ ov hii bayz bred",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; arkasından tam cümle ('he buys bread') gelirken 'because' kullanılır."
      },
      {
        en: "My friend pays despite he buys bread.",
        pron: "may frend peyz diSPAYT hii bayz bred",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'despite' hem zıtlık bildirir hem de tam cümle almaz; burada sebep için 'because' gerekir."
      },
      {
        en: "My friend pays because he buys bread.",
        pron: "may frend peyz biKOZ hii bayz bred",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "My friend pay because he buys bread.",
        pron: "may frend pey biKOZ hii bayz bred",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'My friend' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı eklenmelidir ('pays')."
      }
    ],
    expTR: "Ödeme yapma nedenini tam bir cümleyle açıklamak için 'because + özne + fiil' ('because he buys bread') kalıbı kullanılır.",
    expEN: "Use 'because + subject + verb' ('because he buys bread') to explain the reason for paying.",
    expUA: "Щоб пояснити причину оплати повним реченням, використовуйте 'because + підмет + дієслово' ('because he buys bread')."
  },
  {
    level: "A1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (to + Yalın Fiil V1)",
    tr: "Çalışmak için mağazaya gidiyorlar.",
    ua: "Вони́ йдуть до магази́ну, щоб працюва́ти.",
    uaPron: "voNI ydut do mahaZInu, şçob pratsyuVAtı",
    correctIndex: 1,
    options: [
      {
        en: "They go to the store for work.",
        pron: "dey gou tuu dı stoor for vöörk",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for' edatı yerine mastar edatı 'to + V1' ('to work') yapısı tercih edilir."
      },
      {
        en: "They go to the store to work.",
        pron: "dey gou tuu dı stoor tuu vöörk",
        tag: "Purpose (to + V1)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "They go to the store to working.",
        pron: "dey gou tuu dı stoor tuu VÖÖRking",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Amaç bildiren 'to' edatından sonra fiil '-ing' almaz, yalın halde ('work') kalır."
      },
      {
        en: "They go to the store so that work.",
        pron: "dey gou tuu dı stoor sou det vöörk",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' sonrasında mutlaka özne + fiil gerekir; doğrudan yalın fiil ('work') için 'to' kullanılır."
      },
      {
        en: "They goes to the store to work.",
        pron: "dey gouz tuu dı stoor tuu vöörk",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'They' çoğul öznesi ile Geniş Zamanda fiile '-es' takısı eklenmez ('go')."
      }
    ],
    expTR: "Mağazaya gitme amacını belirtmek için 'to + yalın fiil (V1)' ('to work') yapısı kullanılır.",
    expEN: "Use 'to + base verb (V1)' ('to work') to state the purpose of going to the store.",
    expUA: "Щоб вказати мету руху до магазину, використовуйте 'to + початкове дієслово (V1)' ('to work')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sonuç Bildirme (so + Sonuç Cümlesi)",
    tr: "Doktor çalışıyor, bu yüzden bekliyoruz.",
    ua: "Лі́кар працю́є, тому́ ми чека́ємо.",
    uaPron: "Lİkar praTSYUye, toMU mı çeKAyemo",
    correctIndex: 4,
    options: [
      {
        en: "The doctor works, because we wait.",
        pron: "dı DOKtır vöörks, biKOZ vii veyt",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Beklememiz' sebep değil sonuçtur; sonuç cümlesinin başına 'because' değil 'so' getirilmelidir."
      },
      {
        en: "The doctor works, because of we wait.",
        pron: "dı DOKtır vöörks, biKOZ ov vii veyt",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' hem sebep edatıdır hem de tam cümle ('we wait') almaz; sonuç için 'so' kullanılır."
      },
      {
        en: "The doctor works, although we wait.",
        pron: "dı DOKtır vöörks, oolDOU vii veyt",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        en: "The doctor work, so we wait.",
        pron: "dı DOKtır vöörk, sou vii veyt",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'The doctor' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı eklenmelidir ('works')."
      },
      {
        en: "The doctor works, so we wait.",
        pron: "dı DOKtır vöörks, sou vii veyt",
        tag: "Effect (so)",
        tagClass: "kt-cause",
        whyNotTR: ""
      }
    ],
    expTR: "İlk cümledeki durumun doğal sonucunu ikinci cümleye bağlarken virgülden sonra 'so' (bu yüzden) bağlacı kullanılır.",
    expEN: "Use 'so' after a comma to connect the first situation with its logical result.",
    expUA: "Використовуйте сполучник 'so' після коми, щоб поєднати ситуацію з її логічним наслідком."
  },
  {
    level: "A1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (to + Yalın Fiil V1)",
    tr: "Okumak için odada oturuyorsun.",
    ua: "Ти сиди́ш у кімна́ті, щоб чита́ти.",
    uaPron: "tı sıDIŞ u kimNAti, şçob çıTAtı",
    correctIndex: 0,
    options: [
      {
        en: "You sit in the room to read.",
        pron: "yuu sit in dı ruum tuu riid",
        tag: "Purpose (to + V1)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "You sit in the room for read.",
        pron: "yuu sit in dı ruum for riid",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for' edatı değil 'to' mastar edatı ('to read') kullanılır."
      },
      {
        en: "You sit in the room to reading.",
        pron: "yuu sit in dı ruum tuu Rİİding",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Amaç bildiren 'to' edatından sonra fiil '-ing' almaz, yalın halde ('read') kalır."
      },
      {
        en: "You sit in the room so that read.",
        pron: "yuu sit in dı ruum sou det riid",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra mutlaka özne gelmelidir; doğrudan yalın fiil ('read') için 'to' kullanılır."
      },
      {
        en: "You sits in the room to read.",
        pron: "yuu sits in dı ruum tuu riid",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'You' öznesi ile Geniş Zamanda fiile '-s' takısı eklenmez ('sit')."
      }
    ],
    expTR: "Odada oturma amacını belirtmek için 'to + yalın fiil (V1)' ('to read') kalıbı kullanılır.",
    expEN: "State the purpose of sitting in the room using 'to + base verb (V1)' ('to read').",
    expUA: "Щоб вказати мету дії, використовуйте 'to + початкове дієслово (V1)' ('to read')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Kahvaltıyı çok sevdiği için ekmek satın alıyor.",
    ua: "Вона́ купу́є хліб, тому́ що ду́же лю́бить сніда́нок.",
    uaPron: "voNA kuPUye hlib, toMU şço DUje LYUbıt sniDAnok",
    correctIndex: 2,
    options: [
      {
        en: "She buys bread so she loves breakfast.",
        pron: "şii bayz bred sou şii lavz BREKfıst",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Kahvaltıyı çok sevmesi' ekmek almasının sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "She buys bread because of she loves breakfast.",
        pron: "şii bayz bred biKOZ ov şii lavz BREKfıst",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; arkasından tam cümle ('she loves breakfast') gelirken 'because' kullanılır."
      },
      {
        en: "She buys bread because she loves breakfast.",
        pron: "şii bayz bred biKOZ şii lavz BREKfıst",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "She buys bread in order to she loves breakfast.",
        pron: "şii bayz bred in ORdır tuu şii lavz BREKfıst",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' amaç bildirir ve yalın fiil (V1) alır; tam cümleyle sebep bildirirken 'because' kullanılır."
      },
      {
        en: "She buy bread because she loves breakfast.",
        pron: "şii bay bred biKOZ şii lavz BREKfıst",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'She' tekil öznesi ile Geniş Zamanda fiile '-s' takısı eklenmelidir ('buys')."
      }
    ],
    expTR: "Ekmek satın alma nedenini tam bir cümleyle açıklamak için 'because + özne + fiil' ('because she loves breakfast') yapısı kullanılır.",
    expEN: "Use 'because + subject + verb' ('because she loves breakfast') to explain the reason for buying bread.",
    expUA: "Щоб пояснити причину покупки повним реченням, вживайте 'because + підмет + дієслово' ('because she loves breakfast')."
  },
// ==========================================================================
  // A1 Seviyesi — Paket 6 (Sorular: 26 - 30 / 50)
  // ==========================================================================
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Köpek su istediği için bekliyor.",
    ua: "Соба́ка чека́є, тому́ що хо́че води́.",
    uaPron: "soBAka çeKAye, toMU şço HOçe voDI",
    correctIndex: 1,
    options: [
      {
        en: "The dog waits so he wants water.",
        pron: "dı dog veyts sou hii vonts VOtır",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Su istemesi' beklemesinin sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "The dog waits because he wants water.",
        pron: "dı dog veyts biKOZ hii vonts VOtır",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "The dog waits because of he wants water.",
        pron: "dı dog veyts biKOZ ov hii vonts VOtır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; arkasından tam cümle ('he wants water') gelirken 'because' kullanılır."
      },
      {
        en: "The dog waits despite he wants water.",
        pron: "dı dog veyts diSPAYT hii vonts VOtır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'despite' hem zıtlık bildirir hem de tam cümle almaz; burada sebep için 'because' gerekir."
      },
      {
        en: "The dog wait because he wants water.",
        pron: "dı dog veyt biKOZ hii vonts VOtır",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'The dog' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı eklenmelidir ('waits')."
      }
    ],
    expTR: "Bekleme nedenini tam bir cümleyle açıklamak için 'because + özne + fiil' ('because he wants water') yapısı kullanılır.",
    expEN: "Use 'because + subject + verb' ('because he wants water') to explain the reason for waiting.",
    expUA: "Щоб пояснити причину очікування повним реченням, використовуйте 'because + підмет + дієслово' ('because he wants water')."
  },
  {
    level: "A1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (to + Yalın Fiil V1)",
    tr: "Yemek yemek için mutfağa gidiyor.",
    ua: "Він іде́ на ку́хню, щоб пої́сти.",
    uaPron: "vin iDE na KUHnyu, şçob poYİStı",
    correctIndex: 4,
    options: [
      {
        en: "He goes to the kitchen for eat.",
        pron: "hii gouz tuu dı Kİçın for iit",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for' edatı yerine mastar edatı 'to + V1' ('to eat') yapısı kullanılır."
      },
      {
        en: "He goes to the kitchen to eating.",
        pron: "hii gouz tuu dı Kİçın tuu İİting",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Amaç bildiren 'to' edatından sonra fiil '-ing' almaz, yalın halde ('eat') kalır."
      },
      {
        en: "He goes to the kitchen so that eat.",
        pron: "hii gouz tuu dı Kİçın sou det iit",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' sonrasında mutlaka özne + fiil gerekir; doğrudan yalın fiil ('eat') için 'to' kullanılır."
      },
      {
        en: "He go to the kitchen to eat.",
        pron: "hii gou tuu dı Kİçın tuu iit",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'He' tekil öznesi ile Geniş Zamanda fiile '-es' takısı eklenmelidir ('goes')."
      },
      {
        en: "He goes to the kitchen to eat.",
        pron: "hii gouz tuu dı Kİçın tuu iit",
        tag: "Purpose (to + V1)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      }
    ],
    expTR: "Mutfağa gitme amacını belirtmek için 'to + yalın fiil (V1)' ('to eat') kalıbı kullanılır.",
    expEN: "Use 'to + base verb (V1)' ('to eat') to express the purpose of going to the kitchen.",
    expUA: "Щоб вказати мету руху на кухню, використовуйте 'to + початкове дієслово (V1)' ('to eat')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sonuç Bildirme (so + Sonuç Cümlesi)",
    tr: "Suya ihtiyacım var, bu yüzden ödeme yapıyorum.",
    ua: "Мені́ потрібна́ вода́, тому́ я плачу́.",
    uaPron: "meNİ potribNA voDA, toMU ya plaÇU",
    correctIndex: 0,
    options: [
      {
        en: "I need water, so I pay.",
        pron: "ay niid VOtır, sou ay pey",
        tag: "Effect (so)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "I need water, because I pay.",
        pron: "ay niid VOtır, biKOZ ay pey",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Ödeme yapmam' sebep değil sonuçtur; sonuç cümlesinin başına 'because' değil 'so' getirilmelidir."
      },
      {
        en: "I need water, because of I pay.",
        pron: "ay niid VOtır, biKOZ ov ay pey",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' hem sebep edatıdır hem de tam cümle ('I pay') almaz; sonuç için 'so' kullanılır."
      },
      {
        en: "I need water, although I pay.",
        pron: "ay niid VOtır, oolDOU ay pey",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        en: "I needs water, so I pay.",
        pron: "ay niidz VOtır, sou ay pey",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'I' öznesi ile Geniş Zamanda fiile '-s' takısı eklenmez ('need')."
      }
    ],
    expTR: "İlk cümledeki ihtiyacın doğal sonucunu ikinci cümleye bağlarken virgülden sonra 'so' (bu yüzden) bağlacı kullanılır.",
    expEN: "Use 'so' after a comma to introduce the logical result of needing water.",
    expUA: "Використовуйте сполучник 'so' після коми, щоб ввести логічний наслідок потреби у воді."
  },
  {
    level: "A1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (to + Yalın Fiil V1)",
    tr: "Okumak için sandalyede oturuyor.",
    ua: "Вона́ сиди́ть на стільці́, щоб чита́ти.",
    uaPron: "voNA sıDIT na stilTSİ, şçob çıTAtı",
    correctIndex: 3,
    options: [
      {
        en: "She sits on the chair for read.",
        pron: "şii sits on dı çeer for riid",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for' edatı değil 'to' mastar edatı ('to read') kullanılır."
      },
      {
        en: "She sits on the chair to reading.",
        pron: "şii sits on dı çeer tuu Rİİding",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Amaç bildiren 'to' edatından sonra fiil '-ing' almaz, yalın halde ('read') kalır."
      },
      {
        en: "She sits on the chair so that read.",
        pron: "şii sits on dı çeer sou det riid",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra mutlaka özne gelmelidir; doğrudan yalın fiil ('read') için 'to' kullanılır."
      },
      {
        en: "She sits on the chair to read.",
        pron: "şii sits on dı çeer tuu riid",
        tag: "Purpose (to + V1)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "She sit on the chair to read.",
        pron: "şii sit on dı çeer tuu riid",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'She' tekil öznesi ile Geniş Zamanda fiile '-s' takısı eklenmelidir ('sits')."
      }
    ],
    expTR: "Sandalyede oturma amacını belirtmek için 'to + yalın fiil (V1)' ('to read') kalıbı kullanılır.",
    expEN: "State the purpose of sitting on the chair using 'to + base verb (V1)' ('to read').",
    expUA: "Щоб вказати мету дії, використовуйте 'to + початкове дієслово (V1)' ('to read')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Kahvaltı istediğim için elma yiyorum.",
    ua: "Я їм я́блука, тому́ що хо́чу сніда́нок.",
    uaPron: "ya yim YAbluka, toMU şço HOçu sniDAnok",
    correctIndex: 2,
    options: [
      {
        en: "I eat apples so I want breakfast.",
        pron: "ay iit Epılz sou ay vont BREKfıst",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Kahvaltı istemem' elma yememin sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "I eat apples because of I want breakfast.",
        pron: "ay iit Epılz biKOZ ov ay vont BREKfıst",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; arkasından tam cümle ('I want breakfast') gelirken 'because' kullanılır."
      },
      {
        en: "I eat apples because I want breakfast.",
        pron: "ay iit Epılz biKOZ ay vont BREKfıst",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "I eat apples in order to I want breakfast.",
        pron: "ay iit Epılz in ORdır tuu ay vont BREKfıst",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' amaç bildirir ve yalın fiil (V1) alır; tam cümleyle sebep bildirirken 'because' kullanılır."
      },
      {
        en: "I eats apples because I want breakfast.",
        pron: "ay iits Epılz biKOZ ay vont BREKfıst",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'I' öznesi ile Geniş Zamanda fiile '-s' takısı eklenmez ('eat')."
      }
    ],
    expTR: "Elma yeme nedenini tam bir cümleyle açıklamak için 'because + özne + fiil' ('because I want breakfast') yapısı kullanılır.",
    expEN: "Use 'because + subject + verb' ('because I want breakfast') to explain the reason for eating apples.",
    expUA: "Щоб пояснити причину дії повним реченням, вживайте 'because + підмет + дієслово' ('because I want breakfast')."
  },
// ==========================================================================
  // A1 Seviyesi — Paket 7 (Sorular: 31 - 35 / 50)
  // ==========================================================================
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sonuç Bildirme (so + Sonuç Cümlesi)",
    tr: "Kedim yemeği seviyor, bu yüzden yemek yiyor.",
    ua: "Моя́ кі́шка лю́бить ї́жу, тому́ вона́ їсть.",
    uaPron: "moYA KİŞka LYUbıt Yİju, toMU voNA yist",
    correctIndex: 4,
    options: [
      {
        en: "My cat likes food, because she eats.",
        pron: "may ket layks fuud, biKOZ şii iits",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Yemek yemesi' sebep değil sonuçtur; sonuç cümlesinin başına 'because' değil 'so' getirilmelidir."
      },
      {
        en: "My cat likes food, because of she eats.",
        pron: "may ket layks fuud, biKOZ ov şii iits",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' hem sebep edatıdır hem de tam cümle ('she eats') almaz; sonuç için 'so' kullanılır."
      },
      {
        en: "My cat likes food, although she eats.",
        pron: "may ket layks fuud, oolDOU şii iits",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        en: "My cat like food, so she eats.",
        pron: "may ket layk fuud, sou şii iits",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'My cat' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı eklenmelidir ('likes')."
      },
      {
        en: "My cat likes food, so she eats.",
        pron: "may ket layks fuud, sou şii iits",
        tag: "Effect (so)",
        tagClass: "kt-cause",
        whyNotTR: ""
      }
    ],
    expTR: "İlk cümledeki durumun doğal sonucunu ikinci cümleye bağlarken virgülden sonra 'so' (bu yüzden) bağlacı kullanılır.",
    expEN: "Use 'so' after a comma to introduce the logical result of the first clause.",
    expUA: "Використовуйте сполучник 'so' після коми, щоб ввести наслідок першої частини речення."
  },
  {
    level: "A1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (to + Yalın Fiil V1)",
    tr: "Yardım etmek için hastaneye gidiyor.",
    ua: "Він іде́ до ліка́рні, щоб допомогти́.",
    uaPron: "vin iDE do liKARni, şçob dopomohTI",
    correctIndex: 0,
    options: [
      {
        en: "He goes to the hospital to help.",
        pron: "hii gouz tuu dı HASpıtıl tuu help",
        tag: "Purpose (to + V1)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "He goes to the hospital for help.",
        pron: "hii gouz tuu dı HASpıtıl for help",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for' edatı yerine mastar edatı 'to + V1' ('to help') kalıbı kullanılır."
      },
      {
        en: "He goes to the hospital to helping.",
        pron: "hii gouz tuu dı HASpıtıl tuu HELping",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Amaç bildiren 'to' edatından sonra fiil '-ing' almaz, yalın halde ('help') kalır."
      },
      {
        en: "He goes to the hospital so that help.",
        pron: "hii gouz tuu dı HASpıtıl sou det help",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' sonrasında mutlaka özne + fiil gerekir; doğrudan yalın fiil ('help') için 'to' kullanılır."
      },
      {
        en: "He go to the hospital to help.",
        pron: "hii gou tuu dı HASpıtıl tuu help",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'He' tekil öznesi ile Geniş Zamanda fiile '-es' takısı eklenmelidir ('goes')."
      }
    ],
    expTR: "Hastaneye gitme amacını belirtmek için 'to + yalın fiil (V1)' ('to help') yapısı kullanılır.",
    expEN: "Use 'to + base verb (V1)' ('to help') to state the purpose of going to the hospital.",
    expUA: "Щоб вказати мету руху до лікарні, використовуйте 'to + початкове дієслово (V1)' ('to help')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Çalıştığı için yatakta uyuyor.",
    ua: "Він спить у лі́жку, тому́ що працю́є.",
    uaPron: "vin spit u LİJku, toMU şço praTSYUye",
    correctIndex: 3,
    options: [
      {
        en: "He sleeps in bed so he works.",
        pron: "hii sliips in bed sou hii vöörks",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Çalışması' uyumasının sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "He sleeps in bed because of he works.",
        pron: "hii sliips in bed biKOZ ov hii vöörks",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; arkasından tam cümle ('he works') gelirken 'because' kullanılır."
      },
      {
        en: "He sleeps in bed despite he works.",
        pron: "hii sliips in bed diSPAYT hii vöörks",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'despite' hem zıtlık bildirir hem de tam cümle almaz; burada sebep için 'because' gerekir."
      },
      {
        en: "He sleeps in bed because he works.",
        pron: "hii sliips in bed biKOZ hii vöörks",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "He sleep in bed because he works.",
        pron: "hii sliip in bed biKOZ hii vöörks",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'He' tekil öznesi ile Geniş Zamanda fiile '-s' takısı eklenmelidir ('sleeps')."
      }
    ],
    expTR: "Uyuma nedenini tam bir cümleyle açıklamak için 'because + özne + fiil' ('because he works') kalıbı kullanılır.",
    expEN: "Use 'because + subject + verb' ('because he works') to explain the reason for sleeping.",
    expUA: "Щоб пояснити причину сну повним реченням, використовуйте 'because + підмет + дієслово' ('because he works')."
  },
  {
    level: "A1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (to + Yalın Fiil V1)",
    tr: "Uyumak için akşam yürüyüş yapıyoruz.",
    ua: "Ми гуля́ємо вве́чері, щоб поспа́ти.",
    uaPron: "mı huLYAyemo VVEçeri, şçob poSPAtı",
    correctIndex: 1,
    options: [
      {
        en: "We walk in the evening for sleep.",
        pron: "vii vook in di İİVning for sliip",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for' edatı değil 'to' mastar edatı ('to sleep') kullanılır."
      },
      {
        en: "We walk in the evening to sleep.",
        pron: "vii vook in di İİVning tuu sliip",
        tag: "Purpose (to + V1)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "We walk in the evening to sleeping.",
        pron: "vii vook in di İİVning tuu SLİİping",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Amaç bildiren 'to' edatından sonra fiil '-ing' almaz, yalın halde ('sleep') kalır."
      },
      {
        en: "We walk in the evening so that sleep.",
        pron: "vii vook in di İİVning sou det sliip",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra mutlaka özne gelmelidir; doğrudan yalın fiil ('sleep') için 'to' kullanılır."
      },
      {
        en: "We walks in the evening to sleep.",
        pron: "vii vooks in di İİVning tuu sliip",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'We' çoğul öznesi ile Geniş Zamanda fiile '-s' takısı eklenmez ('walk')."
      }
    ],
    expTR: "Akşam yürüyüş yapma amacını belirtmek için 'to + yalın fiil (V1)' ('to sleep') kalıbı kullanılır.",
    expEN: "State the purpose of walking in the evening using 'to + base verb (V1)' ('to sleep').",
    expUA: "Щоб вказати мету вечірньої прогулянки, використовуйте 'to + початкове дієслово (V1)' ('to sleep')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sonuç Bildirme (so + Sonuç Cümlesi)",
    tr: "Erkek kardeşim çay istiyor, bu yüzden ödeme yapıyor.",
    ua: "Мій брат хо́че ча́ю, тому́ він пла́тить.",
    uaPron: "miy brat HOçe ÇAyu, toMU vin PLAtıt",
    correctIndex: 2,
    options: [
      {
        en: "My brother wants tea, because he pays.",
        pron: "may BRAdır vonts tii, biKOZ hii peyz",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Ödeme yapması' sebep değil sonuçtur; sonuç cümlesinin başına 'because' değil 'so' getirilmelidir."
      },
      {
        en: "My brother wants tea, because of he pays.",
        pron: "may BRAdır vonts tii, biKOZ ov hii peyz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' tam cümle ('he pays') almaz ve sebep bildirir; sonuç için 'so' kullanılır."
      },
      {
        en: "My brother wants tea, so he pays.",
        pron: "may BRAdır vonts tii, sou hii peyz",
        tag: "Effect (so)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "My brother wants tea, in order to he pays.",
        pron: "may BRAdır vonts tii, in ORdır tuu hii peyz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' arkasından yalın fiil (V1) ister, tam cümle almaz; sonuç bildirirken 'so' kullanılır."
      },
      {
        en: "My brother want tea, so he pays.",
        pron: "may BRAdır vont tii, sou hii peyz",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'My brother' tekil özne ('he') olduğu için Geniş Zamanda fiile '-s' takısı eklenmelidir ('wants')."
      }
    ],
    expTR: "İlk cümledeki isteğin doğal sonucunu ikinci cümleye bağlarken virgülden sonra 'so' (bu yüzden) bağlacı kullanılır.",
    expEN: "Use 'so' after a comma to connect the desire in the first clause with its logical result.",
    expUA: "Використовуйте 'so' після коми, щоб поєднати бажання в першій частині з його логічним наслідком."
  },
// ==========================================================================
  // A1 Seviyesi — Paket 8 (Sorular: 36 - 40 / 50)
  // ==========================================================================
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Otobüsü gördükleri için bekliyorlar.",
    ua: "Вони́ чека́ють, тому́ що ба́чать авто́бус.",
    uaPron: "voNI çeKAyut, toMU şço BAçat avTObus",
    correctIndex: 1,
    options: [
      {
        en: "They wait so they see the bus.",
        pron: "dey veyt sou dey sii dı bas",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Otobüsü görmeleri' beklemelerinin sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "They wait because they see the bus.",
        pron: "dey veyt biKOZ dey sii dı bas",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "They wait because of they see the bus.",
        pron: "dey veyt biKOZ ov dey sii dı bas",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; arkasından tam cümle ('they see the bus') gelirken 'because' kullanılır."
      },
      {
        en: "They wait despite they see the bus.",
        pron: "dey veyt diSPAYT dey sii dı bas",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'despite' hem zıtlık bildirir hem de tam cümle almaz; burada sebep için 'because' gerekir."
      },
      {
        en: "They waits because they see the bus.",
        pron: "dey veyts biKOZ dey sii dı bas",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'They' çoğul öznesi ile Geniş Zamanda fiile '-s' takısı eklenmez ('wait')."
      }
    ],
    expTR: "Bekleme nedenini tam bir cümleyle açıklamak için 'because + özne + fiil' ('because they see the bus') yapısı kullanılır.",
    expEN: "Use 'because + subject + verb' ('because they see the bus') to explain the reason for waiting.",
    expUA: "Щоб пояснити причину очікування повним реченням, використовуйте 'because + підмет + дієслово' ('because they see the bus')."
  },
  {
    level: "A1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (to + Yalın Fiil V1)",
    tr: "Kız kardeşim bakmak için çantayı açıyor.",
    ua: "Моя́ сестра́ відкрива́є су́мку, щоб подиви́тися.",
    uaPron: "moYA sesTRA vidkrıVAye SUMku, şçob podıVItısya",
    correctIndex: 3,
    options: [
      {
        en: "My sister opens the bag for look.",
        pron: "may SİStır OUpınz dı beg for luk",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for' edatı değil 'to' mastar edatı ('to look') kullanılır."
      },
      {
        en: "My sister opens the bag to looking.",
        pron: "may SİStır OUpınz dı beg tuu LUking",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Amaç bildiren 'to' edatından sonra fiil '-ing' almaz, yalın halde ('look') kalır."
      },
      {
        en: "My sister opens the bag so that look.",
        pron: "may SİStır OUpınz dı beg sou det luk",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra mutlaka özne gelmelidir; doğrudan yalın fiil ('look') için 'to' kullanılır."
      },
      {
        en: "My sister opens the bag to look.",
        pron: "may SİStır OUpınz dı beg tuu luk",
        tag: "Purpose (to + V1)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "My sister open the bag to look.",
        pron: "may SİStır OUpın dı beg tuu luk",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'My sister' tekil özne ('she') olduğu için Geniş Zamanda fiile '-s' takısı eklenmelidir ('opens')."
      }
    ],
    expTR: "Çantayı açma amacını belirtmek için 'to + yalın fiil (V1)' ('to look') kalıbı kullanılır.",
    expEN: "State the purpose of opening the bag using 'to + base verb (V1)' ('to look').",
    expUA: "Щоб вказати мету відкриття сумки, використовуйте 'to + початкове дієслово (V1)' ('to look')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sonuç Bildirme (so + Sonuç Cümlesi)",
    tr: "Telefonum var, bu yüzden arıyorum.",
    ua: "У ме́не є телефо́н, тому́ я телефо́ную.",
    uaPron: "u MEne ye teleFON, toMU ya telefoNUyu",
    correctIndex: 0,
    options: [
      {
        en: "I have a phone, so I call.",
        pron: "ay hev ı foun, sou ay kool",
        tag: "Effect (so)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "I have a phone, because I call.",
        pron: "ay hev ı foun, biKOZ ay kool",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Aramam' sebep değil sonuçtur; sonuç cümlesinin başına 'because' değil 'so' getirilmelidir."
      },
      {
        en: "I have a phone, because of I call.",
        pron: "ay hev ı foun, biKOZ ov ay kool",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' hem sebep edatıdır hem de tam cümle ('I call') almaz; sonuç için 'so' kullanılır."
      },
      {
        en: "I have a phone, although I call.",
        pron: "ay hev ı foun, oolDOU ay kool",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        en: "I has a phone, so I call.",
        pron: "ay hez ı foun, sou ay kool",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'I' öznesi ile 'has' değil 'have' yardımcı fiili kullanılır."
      }
    ],
    expTR: "İlk cümledeki durumun doğal sonucunu ikinci cümleye bağlarken virgülden sonra 'so' (bu yüzden) bağlacı kullanılır.",
    expEN: "Use 'so' after a comma to connect the first situation with its logical result.",
    expUA: "Використовуйте сполучник 'so' після коми, щоб поєднати ситуацію з її логічним наслідком."
  },
  {
    level: "A1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (to + Yalın Fiil V1)",
    tr: "Öğretmen konuşmak için sınıfta ayakta duruyor.",
    ua: "Вчи́тель стої́ть у кла́сі, щоб говори́ти.",
    uaPron: "VÇItel stoYİT u KLAsi, şçob hoVOritı",
    correctIndex: 4,
    options: [
      {
        en: "The teacher stands in class for speak.",
        pron: "dı Tİİçır stendz in kles for spiik",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for' edatı değil 'to' mastar edatı ('to speak') kullanılır."
      },
      {
        en: "The teacher stands in class to speaking.",
        pron: "dı Tİİçır stendz in kles tuu SPİİking",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Amaç bildiren 'to' edatından sonra fiil '-ing' almaz, yalın halde ('speak') kalır."
      },
      {
        en: "The teacher stands in class so that speak.",
        pron: "dı Tİİçır stendz in kles sou det spiik",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra mutlaka özne gelmelidir; doğrudan yalın fiil ('speak') için 'to' kullanılır."
      },
      {
        en: "The teacher stand in class to speak.",
        pron: "dı Tİİçır stend in kles tuu spiik",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'The teacher' tekil özne olduğu için Geniş Zamanda fiile '-s' takısı eklenmelidir ('stands')."
      },
      {
        en: "The teacher stands in class to speak.",
        pron: "dı Tİİçır stendz in kles tuu spiik",
        tag: "Purpose (to + V1)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      }
    ],
    expTR: "Sınıfta ayakta durma amacını belirtmek için 'to + yalın fiil (V1)' ('to speak') kalıbı kullanılır.",
    expEN: "State the purpose of standing in class using 'to + base verb (V1)' ('to speak').",
    expUA: "Щоб вказати мету дії в класі, використовуйте 'to + початкове дієслово (V1)' ('to speak')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Yemek pişirdiğimiz için mutfağı temizliyoruz.",
    ua: "Ми прибира́ємо ку́хню, тому́ що готу́ємо ї́жу.",
    uaPron: "mı prıbıRAyemo KUHnyu, toMU şço hoTUyemo Yİju",
    correctIndex: 2,
    options: [
      {
        en: "We clean the kitchen so we cook.",
        pron: "vii kliin dı Kİçın sou vii kuk",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Yemek pişirmemiz' mutfağı temizlememizin sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "We clean the kitchen because of we cook.",
        pron: "vii kliin dı Kİçın biKOZ ov vii kuk",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; arkasından tam cümle ('we cook') gelirken 'because' kullanılır."
      },
      {
        en: "We clean the kitchen because we cook.",
        pron: "vii kliin dı Kİçın biKOZ vii kuk",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "We clean the kitchen in order to we cook.",
        pron: "vii kliin dı Kİçın in ORdır tuu vii kuk",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' amaç bildirir ve yalın fiil (V1) alır; tam cümleyle sebep bildirirken 'because' kullanılır."
      },
      {
        en: "We cleans the kitchen because we cook.",
        pron: "vii kliinz dı Kİçın biKOZ vii kuk",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'We' çoğul öznesi ile Geniş Zamanda fiile '-s' takısı eklenmez ('clean')."
      }
    ],
    expTR: "Mutfağı temizleme nedenini tam bir cümleyle açıklamak için 'because + özne + fiil' ('because we cook') yapısı kullanılır.",
    expEN: "Use 'because + subject + verb' ('because we cook') to explain the reason for cleaning the kitchen.",
    expUA: "Щоб пояснити причину прибирання повним реченням, вживайте 'because + підмет + дієслово' ('because we cook')."
  },
// ==========================================================================
  // A1 Seviyesi — Paket 9 (Sorular: 41 - 45 / 50)
  // ==========================================================================
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Çocuğu izlediği için oturuyor.",
    ua: "Вона́ сиди́ть, тому́ що ди́виться за дити́ною.",
    uaPron: "voNA sıDIT, toMU şço DIvıtsya za dıTInoyu",
    correctIndex: 0,
    options: [
      {
        en: "She sits because she watches the child.",
        pron: "şii sits biKOZ şii VOçız dı çayld",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "She sits so she watches the child.",
        pron: "şii sits sou şii VOçız dı çayld",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Çocuğu izlemesi' oturmasının sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "She sits because of she watches the child.",
        pron: "şii sits biKOZ ov şii VOçız dı çayld",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; arkasından tam cümle ('she watches the child') gelirken 'because' kullanılır."
      },
      {
        en: "She sits despite she watches the child.",
        pron: "şii sits diSPAYT şii VOçız dı çayld",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'despite' hem zıtlık bildirir hem de tam cümle almaz; burada sebep için 'because' gerekir."
      },
      {
        en: "She sit because she watches the child.",
        pron: "şii sit biKOZ şii VOçız dı çayld",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'She' tekil öznesi ile Geniş Zamanda fiile '-s' takısı eklenmelidir ('sits')."
      }
    ],
    expTR: "Oturma nedenini tam bir cümleyle açıklamak için 'because + özne + fiil' ('because she watches the child') kalıbı kullanılır.",
    expEN: "Use 'because + subject + verb' ('because she watches the child') to explain the reason for sitting.",
    expUA: "Щоб пояснити причину дії повним реченням, використовуйте 'because + підмет + дієслово' ('because she watches the child')."
  },
  {
    level: "A1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (to + Yalın Fiil V1)",
    tr: "Çalışmak için şehre gidiyor.",
    ua: "Він ї́де до мі́ста, щоб працюва́ти.",
    uaPron: "vin Yİde do MİSta, şçob pratsyuVAtı",
    correctIndex: 3,
    options: [
      {
        en: "He goes to the city for work.",
        pron: "hii gouz tuu dı Sİti for vöörk",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for' edatı yerine mastar edatı 'to + V1' ('to work') yapısı kullanılır."
      },
      {
        en: "He goes to the city to working.",
        pron: "hii gouz tuu dı Sİti tuu VÖÖRking",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Amaç bildiren 'to' edatından sonra fiil '-ing' almaz, yalın halde ('work') kalır."
      },
      {
        en: "He goes to the city so that work.",
        pron: "hii gouz tuu dı Sİti sou det vöörk",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra mutlaka özne + fiil gerekir; doğrudan yalın fiil ('work') için 'to' kullanılır."
      },
      {
        en: "He goes to the city to work.",
        pron: "hii gouz tuu dı Sİti tuu vöörk",
        tag: "Purpose (to + V1)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "He go to the city to work.",
        pron: "hii gou tuu dı Sİti tuu vöörk",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'He' tekil öznesi ile Geniş Zamanda fiile '-es' takısı eklenmelidir ('goes')."
      }
    ],
    expTR: "Şehre gitme amacını belirtmek için 'to + yalın fiil (V1)' ('to work') kalıbı kullanılır.",
    expEN: "Use 'to + base verb (V1)' ('to work') to state the purpose of going to the city.",
    expUA: "Щоб вказати мету поїздки до міста, використовуйте 'to + початкове дієслово (V1)' ('to work')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sonuç Bildirme (so + Sonuç Cümlesi)",
    tr: "Evi biliyorum, bu yüzden yürüyorum.",
    ua: "Я зна́ю цей буди́нок, тому́ йду пі́шки.",
    uaPron: "ya ZNAyu tsey buDInok, toMU ydu PİŞkı",
    correctIndex: 2,
    options: [
      {
        en: "I know the house, because I walk.",
        pron: "ay nou dı haus, biKOZ ay vook",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Yürümem' sebep değil sonuçtur; sonuç cümlesinin başına 'because' değil 'so' getirilmelidir."
      },
      {
        en: "I know the house, because of I walk.",
        pron: "ay nou dı haus, biKOZ ov ay vook",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' hem sebep edatıdır hem de tam cümle ('I walk') almaz; sonuç için 'so' kullanılır."
      },
      {
        en: "I know the house, so I walk.",
        pron: "ay nou dı haus, sou ay vook",
        tag: "Effect (so)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "I know the house, although I walk.",
        pron: "ay nou dı haus, oolDOU ay vook",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        en: "I knows the house, so I walk.",
        pron: "ay nouz dı haus, sou ay vook",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'I' öznesi ile Geniş Zamanda fiile '-s' takısı eklenmez ('know')."
      }
    ],
    expTR: "İlk cümledeki durumun doğal sonucunu ikinci cümleye bağlarken virgülden sonra 'so' (bu yüzden) bağlacı kullanılır.",
    expEN: "Use 'so' after a comma to connect knowing the house with the result of walking.",
    expUA: "Використовуйте сполучник 'so' після коми, щоб поєднати першу частину з її логічним наслідком."
  },
  {
    level: "A1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (to + Yalın Fiil V1)",
    tr: "Her gün yemek satın almak için gidiyorlar.",
    ua: "Вони́ хо́дять щодня́, щоб купува́ти ї́жу.",
    uaPron: "voNI HOdyat şçoDNYA, şçob kupuVAtı Yİju",
    correctIndex: 4,
    options: [
      {
        en: "They go every day for buy food.",
        pron: "dey gou EVri dey for bay fuud",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for' edatı değil 'to' mastar edatı ('to buy') kullanılır."
      },
      {
        en: "They go every day to buying food.",
        pron: "dey gou EVri dey tuu BAying fuud",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Amaç bildiren 'to' edatından sonra fiil '-ing' almaz, yalın halde ('buy') kalır."
      },
      {
        en: "They go every day so that buy food.",
        pron: "dey gou EVri dey sou det bay fuud",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra mutlaka özne gelmelidir; doğrudan yalın fiil ('buy') için 'to' kullanılır."
      },
      {
        en: "They goes every day to buy food.",
        pron: "dey gouz EVri dey tuu bay fuud",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'They' çoğul öznesi ile Geniş Zamanda fiile '-es' takısı eklenmez ('go')."
      },
      {
        en: "They go every day to buy food.",
        pron: "dey gou EVri dey tuu bay fuud",
        tag: "Purpose (to + V1)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      }
    ],
    expTR: "Her gün gitme amacını belirtmek için 'to + yalın fiil (V1)' ('to buy') kalıbı kullanılır.",
    expEN: "State the purpose of going every day using 'to + base verb (V1)' ('to buy').",
    expUA: "Щоб вказати мету щоденної дії, використовуйте 'to + початкове дієслово (V1)' ('to buy')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Kediyi çok sevdiği için yardım ediyor.",
    ua: "Вона́ допомага́є, тому́ що ду́же лю́бить кі́шку.",
    uaPron: "voNA dopomaHAye, toMU şço DUje LYUbıt KİŞku",
    correctIndex: 1,
    options: [
      {
        en: "She helps so she loves the cat.",
        pron: "şii helps sou şii lavz dı ket",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Kediyi çok sevmesi' yardım etmesinin sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "She helps because she loves the cat.",
        pron: "şii helps biKOZ şii lavz dı ket",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "She helps because of she loves the cat.",
        pron: "şii helps biKOZ ov şii lavz dı ket",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; arkasından tam cümle ('she loves the cat') gelirken 'because' kullanılır."
      },
      {
        en: "She helps in order to she loves the cat.",
        pron: "şii helps in ORdır tuu şii lavz dı ket",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' amaç bildirir ve yalın fiil (V1) alır; tam cümleyle sebep bildirirken 'because' kullanılır."
      },
      {
        en: "She help because she loves the cat.",
        pron: "şii help biKOZ şii lavz dı ket",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'She' tekil öznesi ile Geniş Zamanda fiile '-s' takısı eklenmelidir ('helps')."
      }
    ],
    expTR: "Yardım etme nedenini tam bir cümleyle ifade etmek için 'because + özne + fiil' ('because she loves the cat') yapısı kullanılır.",
    expEN: "Use 'because + subject + verb' ('because she loves the cat') to explain the reason for helping.",
    expUA: "Щоб пояснити причину допомоги повним реченням, вживайте 'because + підмет + дієслово' ('because she loves the cat')."
  },
// ==========================================================================
  // A1 Seviyesi — Paket 10 (Sorular: 46 - 50 / 50 — A1 TAMAMLANDI!)
  // ==========================================================================
  {
    level: "A1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (to + Yalın Fiil V1)",
    tr: "Koşmak için parka gidiyorum.",
    ua: "Я йду в парк, щоб побі́гати.",
    uaPron: "ya ydu v park, şçob poBİhatı",
    correctIndex: 3,
    options: [
      {
        en: "I go to the park for run.",
        pron: "ay gou tuu dı park for ran",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for' edatı değil 'to' mastar edatı ('to run') kullanılır."
      },
      {
        en: "I go to the park to running.",
        pron: "ay gou tuu dı park tuu RAning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Amaç bildiren 'to' edatından sonra fiil '-ing' almaz, yalın halde ('run') kalır."
      },
      {
        en: "I go to the park so that run.",
        pron: "ay gou tuu dı park sou det ran",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra mutlaka özne gelmelidir; doğrudan yalın fiil ('run') için 'to' kullanılır."
      },
      {
        en: "I go to the park to run.",
        pron: "ay gou tuu dı park tuu ran",
        tag: "Purpose (to + V1)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "I goes to the park to run.",
        pron: "ay gouz tuu dı park tuu ran",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'I' öznesi ile Geniş Zamanda fiile '-es' takısı eklenmez ('go')."
      }
    ],
    expTR: "Parka gitme amacını belirtmek için 'to + yalın fiil (V1)' ('to run') kalıbı kullanılır.",
    expEN: "Use 'to + base verb (V1)' ('to run') to express the purpose of going to the park.",
    expUA: "Щоб вказати мету руху до парку, використовуйте 'to + початкове дієслово (V1)' ('to run')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sonuç Bildirme (so + Sonuç Cümlesi)",
    tr: "Babamın parası var, bu yüzden ödeme yapıyor.",
    ua: "У мого́ та́та є гро́ші, тому́ він пла́тить.",
    uaPron: "u moHO TAta ye HROşi, toMU vin PLAtıt",
    correctIndex: 1,
    options: [
      {
        en: "My father has money, because he pays.",
        pron: "may FAdır hez MAni, biKOZ hii peyz",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Ödeme yapması' sebep değil sonuçtur; sonuç cümlesinin başına 'because' değil 'so' getirilmelidir."
      },
      {
        en: "My father has money, so he pays.",
        pron: "may FAdır hez MAni, sou hii peyz",
        tag: "Effect (so)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "My father has money, because of he pays.",
        pron: "may FAdır hez MAni, biKOZ ov hii peyz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' hem sebep edatıdır hem de tam cümle ('he pays') almaz; sonuç için 'so' kullanılır."
      },
      {
        en: "My father has money, although he pays.",
        pron: "may FAdır hez MAni, oolDOU hii peyz",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        en: "My father have money, so he pays.",
        pron: "may FAdır hev MAni, sou hii peyz",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'My father' tekil özne ('he') olduğu için 'have' değil 'has' kullanılır."
      }
    ],
    expTR: "İlk cümledeki durumun doğal sonucunu ikinci cümleye bağlarken virgülden sonra 'so' (bu yüzden) bağlacı kullanılır.",
    expEN: "Use 'so' after a comma to connect having money with the result of paying.",
    expUA: "Використовуйте сполучник 'so' після коми, щоб поєднати першу частину з її логічним наслідком."
  },
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Bugün dersi olduğu için ders çalışıyor.",
    ua: "Вона́ вчи́ться сього́дні, тому́ що в не́ї уро́к.",
    uaPron: "voNA VÇItsya syoHODni, toMU şço v NEyi uROK",
    correctIndex: 4,
    options: [
      {
        en: "She studies today so she has class.",
        pron: "şii STAdiz tıDEY sou şii hez kles",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Dersi olması' ders çalışmasının sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "She studies today because of she has class.",
        pron: "şii STAdiz tıDEY biKOZ ov şii hez kles",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; arkasından tam cümle ('she has class') gelirken 'because' kullanılır."
      },
      {
        en: "She studies today despite she has class.",
        pron: "şii STAdiz tıDEY diSPAYT şii hez kles",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'despite' hem zıtlık bildirir hem de tam cümle almaz; burada sebep için 'because' gerekir."
      },
      {
        en: "She study today because she has class.",
        pron: "şii STAdi tıDEY biKOZ şii hez kles",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'She' tekil öznesi ile Geniş Zamanda 'study' fiili '-ies' takısı almalıdır ('studies')."
      },
      {
        en: "She studies today because she has class.",
        pron: "şii STAdiz tıDEY biKOZ şii hez kles",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      }
    ],
    expTR: "Ders çalışma nedenini tam bir cümleyle açıklamak için 'because + özne + fiil' ('because she has class') yapısı kullanılır.",
    expEN: "Use 'because + subject + verb' ('because she has class') to explain the reason for studying.",
    expUA: "Щоб пояснити причину навчання повним реченням, використовуйте 'because + підмет + дієслово' ('because she has class')."
  },
  {
    level: "A1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (to + Yalın Fiil V1)",
    tr: "Bugün okumak için kitabı açıyorsun.",
    ua: "Ти відкрива́єш кни́жку, щоб чита́ти сього́дні.",
    uaPron: "tı vidkrıVAyeş KNIJku, şçob çıTAtı syoHODni",
    correctIndex: 0,
    options: [
      {
        en: "You open the book to read today.",
        pron: "yuu OUpın dı buk tuu riid tıDEY",
        tag: "Purpose (to + V1)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "You open the book for read today.",
        pron: "yuu OUpın dı buk for riid tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for' edatı değil 'to' mastar edatı ('to read') kullanılır."
      },
      {
        en: "You open the book to reading today.",
        pron: "yuu OUpın dı buk tuu Rİİding tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Amaç bildiren 'to' edatından sonra fiil '-ing' almaz, yalın halde ('read') kalır."
      },
      {
        en: "You open the book so that read today.",
        pron: "yuu OUpın dı buk sou det riid tıDEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra mutlaka özne gelmelidir; doğrudan yalın fiil ('read') için 'to' kullanılır."
      },
      {
        en: "You opens the book to read today.",
        pron: "yuu OUpınz dı buk tuu riid tıDEY",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'You' öznesi ile Geniş Zamanda fiile '-s' takısı eklenmez ('open')."
      }
    ],
    expTR: "Kitabı açma amacını belirtmek için 'to + yalın fiil (V1)' ('to read') kalıbı kullanılır.",
    expEN: "State the purpose of opening the book using 'to + base verb (V1)' ('to read').",
    expUA: "Щоб вказати мету відкриття книжки, використовуйте 'to + початкове дієслово (V1)' ('to read')."
  },
  {
    level: "A1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Yardıma ihtiyacı olduğu için beni arıyor.",
    ua: "Вона́ телефо́нує мені́, тому́ що їй потрібна́ допомо́га.",
    uaPron: "voNA telefoNUye meNİ, toMU şço yiy potribNA dopoMOha",
    correctIndex: 2,
    options: [
      {
        en: "She calls me so she needs help.",
        pron: "şii koolz mii sou şii niidz help",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Yardıma ihtiyacı olması' beni aramasının sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "She calls me because of she needs help.",
        pron: "şii koolz mii biKOZ ov şii niidz help",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; arkasından tam cümle ('she needs help') gelirken 'because' kullanılır."
      },
      {
        en: "She calls me because she needs help.",
        pron: "şii koolz mii biKOZ şii niidz help",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "She calls me in order to she needs help.",
        pron: "şii koolz mii in ORdır tuu şii niidz help",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' amaç bildirir ve yalın fiil (V1) alır; tam cümleyle sebep bildirirken 'because' kullanılır."
      },
      {
        en: "She call me because she needs help.",
        pron: "şii kool mii biKOZ şii niidz help",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'She' tekil öznesi ile Geniş Zamanda fiile '-s' takısı eklenmelidir ('calls')."
      }
    ],
    expTR: "Arama nedenini tam bir cümleyle ifade etmek için 'because + özne + fiil' ('because she needs help') yapısı kullanılır.",
    expEN: "Use 'because + subject + verb' ('because she needs help') to explain the reason for calling.",
    expUA: "Щоб пояснити причину дзвінка повним реченням, вживайте 'because + підмет + дієслово' ('because she needs help')."
  },
// ==========================================================================
  // A2 Seviyesi — Paket 1 (Sorular: 01 - 05 / 50)
  // ==========================================================================
  {
    level: "A2",
    sentenceType: "CONTRAST",
    category: "Zıtlık ve Beklenmedik Durum (Although + Tam Cümle)",
    tr: "Kuzenimin sınavı olmasına rağmen anne babamızı ziyaret ediyor.",
    ua: "Хоча́ в мого́ кузе́на і́спит, він відві́дує на́ших батькі́в.",
    uaPron: "hoÇA v moHO kuZEna İSpıt, vin vidVİduye NAşıh batKİV",
    correctIndex: 2,
    options: [
      {
        en: "Although my cousin has an exam, but he visits our parents.",
        pron: "oolDOU may KAzın hez en igZEM, bat hii Vİzıts aur PErınts",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "İngilizcede aynı cümlede hem 'Although' hem de 'but' bağlacı birlikte kullanılamaz."
      },
      {
        en: "Despite my cousin has an exam, he visits our parents.",
        pron: "diSPAYT may KAzın hez en igZEM, hii Vİzıts aur PErınts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' yalnızca isim grubu veya V-ing alır; arkasından tam cümle ('my cousin has an exam') gelirken 'Although' kullanılır."
      },
      {
        en: "Although my cousin has an exam, he visits our parents.",
        pron: "oolDOU may KAzın hez en igZEM, hii Vİzıts aur PErınts",
        tag: "Contrast (Although)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "Because my cousin has an exam, he visits our parents.",
        pron: "biKOZ may KAzın hez en igZEM, hii Vİzıts aur PErınts",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Because' sebep bildirir; burada sınava rağmen gerçekleşen beklenmedik bir durum olduğu için 'Although' gerekir."
      },
      {
        en: "Although my cousin have an exam, he visits our parents.",
        pron: "oolDOU may KAzın hev en igZEM, hii Vİzıts aur PErınts",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'My cousin' tekil özne olduğu için Geniş Zamanda 'have' değil 'has' kullanılır."
      }
    ],
    expTR: "Beklenmedik bir zıtlığı tam bir cümleyle (Özne + Fiil) ifade ederken 'Although + Özne + Fiil' kalıbı kullanılır ve ikinci cümleye 'but' eklenmez.",
    expEN: "Use 'Although + Subject + Verb' to express an unexpected contrast with a full clause, without adding 'but'.",
    expUA: "Для вираження несподіваного контрасту повним реченням використовуйте 'Although + Підмет + Дієслово' без 'but'."
  },
  {
    level: "A2",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (in order to + Yalın Fiil V1)",
    tr: "Turist bilet almak amacıyla sabah havaalanına varıyor.",
    ua: "Тури́ст прибува́є в аеропо́рт вра́нці, щоб взя́ти квито́к.",
    uaPron: "tuRIST prıbuVAye v aeroPORT VRANtsi, şçob VZYAtı kvıTOK",
    correctIndex: 0,
    options: [
      {
        en: "The tourist arrives at the airport in the morning in order to get a ticket.",
        pron: "dı TUrist ıRAYVZ et di EERport in dı MORning in ORdır tuu get ı Tİkıt",
        tag: "Purpose (in order to)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "The tourist arrives at the airport in the morning so that get a ticket.",
        pron: "dı TUrist ıRAYVZ et di EERport in dı MORning sou det get ı Tİkıt",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra doğrudan yalın fiil gelmez, mutlaka özne + fiil gerekir; yalın fiil için 'in order to' kullanılır."
      },
      {
        en: "The tourist arrives at the airport in the morning in order to getting a ticket.",
        pron: "dı TUrist ıRAYVZ et di EERport in dı MORning in ORdır tuu GEting ı Tİkıt",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' kalıbından sonra fiil '-ing' almaz, her zaman yalın halde ('get') kalır."
      },
      {
        en: "The tourist arrives at the airport in the morning for get a ticket.",
        pron: "dı TUrist ıRAYVZ et di EERport in dı MORning for get ı Tİkıt",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for + V1' kullanılmaz; 'in order to + V1' ('in order to get') gerekir."
      },
      {
        en: "The tourist arrives at the airport in the morning in order to gets a ticket.",
        pron: "dı TUrist ıRAYVZ et di EERport in dı MORning in ORdır tuu gets ı Tİkıt",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' edatından sonra fiil '-s' takısı almaz, yalın ('get') kullanılır."
      }
    ],
    expTR: "Bir eylemin amacını daha vurgulu şekilde belirtmek için 'in order to + yalın fiil (V1)' ('in order to get') yapısı kullanılır.",
    expEN: "Use 'in order to + base verb (V1)' ('in order to get') to clearly state the purpose of an action.",
    expUA: "Щоб чітко вказати мету дії, використовуйте конструкцію 'in order to + початкове дієслово (V1)' ('in order to get')."
  },
  {
    level: "A2",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Arabası durduğu için komşum dün metroya bindi.",
    ua: "Мій сусі́д пої́хав на метро́ вчо́ра, тому́ що його́ маши́на зупини́лася.",
    uaPron: "miy suSİD poYİhav na metRO VÇOra, toMU şço yoHO maŞIna zupıNIlasya",
    correctIndex: 4,
    options: [
      {
        en: "My neighbor took the subway yesterday, so his car stopped.",
        pron: "may NEYbır tuk dı SABvey YEStırdey, sou hiz kaar stopt",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Arabasının durması' metroya binmesinin sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "My neighbor took the subway yesterday because of his car stopped.",
        pron: "may NEYbır tuk dı SABvey YEStırdey biKOZ ov hiz kaar stopt",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; arkasından tam cümle ('his car stopped') gelirken 'because' kullanılır."
      },
      {
        en: "My neighbor took the subway yesterday although his car stopped.",
        pron: "may NEYbır tuk dı SABvey YEStırdey oolDOU hiz kaar stopt",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'because' gereklidir."
      },
      {
        en: "My neighbor take the subway yesterday because his car stopped.",
        pron: "may NEYbır teyk dı SABvey YEStırdey biKOZ hiz kaar stopt",
        tag: "Zaman Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Cümlede 'yesterday' (dün) geçmiş zaman ifadesi bulunduğu için fiil V2 ('took') biçiminde olmalıdır."
      },
      {
        en: "My neighbor took the subway yesterday because his car stopped.",
        pron: "may NEYbır tuk dı SABvey YEStırdey biKOZ hiz kaar stopt",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      }
    ],
    expTR: "Geçmişte gerçekleşen bir durumun nedenini tam bir cümleyle açıklarken 'because + özne + fiil' ('because his car stopped') kalıbı kullanılır.",
    expEN: "Use 'because + subject + verb' ('because his car stopped') to explain the reason for a past action.",
    expUA: "Щоб пояснити причину дії в минулому повним реченням, вживайте 'because + підмет + дієслово' ('because his car stopped')."
  },
  {
    level: "A2",
    sentenceType: "CONTRAST",
    category: "Zıtlık ve Beklenmedik Durum (Even though + Tam Cümle)",
    tr: "Şarkıyı pratik yapmalarına rağmen partide kimse dinlemedi.",
    ua: "Хоча́ вони́ репети́рували пі́сню, на вечі́рці ніхто́ не слу́хав.",
    uaPron: "hoÇA voNI repeTIruvalı PİSnyu, na veÇİRtsi nihTO ne SLUhav",
    correctIndex: 1,
    options: [
      {
        en: "Even though they practiced the song, but nobody listened at the party.",
        pron: "İİvın dou dey PREKtıst dı song, bat NOUbadi Lİsınd et dı PARti",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Aynı cümlede hem 'Even though' hem de 'but' bağlacı birlikte kullanılamaz."
      },
      {
        en: "Even though they practiced the song, nobody listened at the party.",
        pron: "İİvın dou dey PREKtıst dı song, NOUbadi Lİsınd et dı PARti",
        tag: "Contrast (Even though)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "Despite they practiced the song, nobody listened at the party.",
        pron: "diSPAYT dey PREKtıst dı song, NOUbadi Lİsınd et dı PARti",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' yalnızca isim grubu veya V-ing alır; tam cümle ('they practiced the song') ile 'Even though' kullanılır."
      },
      {
        en: "Because they practiced the song, nobody listened at the party.",
        pron: "biKOZ dey PREKtıst dı song, NOUbadi Lİsınd et dı PARti",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Because' sebep bildirir; pratik yapmalarına rağmen dinlenmemesi bir zıtlık olduğu için 'Even though' gerekir."
      },
      {
        en: "Even though they practice the song, nobody listened at the party.",
        pron: "İİvın dou dey PREKtıs dı song, NOUbadi Lİsınd et dı PARti",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle geçmiş zamanda ('listened') olduğu için yan cümle de geçmiş zamanda ('practiced') olmalıdır."
      }
    ],
    expTR: "'Even though' (-e rağmen), 'although' ile aynı kurala sahiptir ve güçlü bir zıtlığı tam bir cümleyle ('Even though they practiced...') bağlar.",
    expEN: "'Even though' works like 'although' and introduces a strong contrast using a full clause ('Even though they practiced...').",
    expUA: "'Even though' працює так само, як 'although', і вводить виразний контраст повним реченням ('Even though they practiced...')."
  },
  {
    level: "A2",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (in order to + Yalın Fiil V1)",
    tr: "Hediyeler satın almak amacıyla tatilde para biriktirdik.",
    ua: "Ми заоща́джували гро́ші у відпу́стці, щоб купи́ти подару́нки.",
    uaPron: "mı zaoŞÇAdjuvalı HROşi u vidPUSTtsi, şçob kuPItı podaRUNkı",
    correctIndex: 3,
    options: [
      {
        en: "We saved money on vacation so that buy gifts.",
        pron: "vii seyvd MAni on veyKEYşın sou det bay gifts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' sonrasında mutlaka özne + fiil gelmelidir; doğrudan yalın fiil ('buy') için 'in order to' kullanılır."
      },
      {
        en: "We saved money on vacation in order to buying gifts.",
        pron: "vii seyvd MAni on veyKEYşın in ORdır tuu BAying gifts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' kalıbından sonra fiil '-ing' almaz, yalın halde ('buy') kalır."
      },
      {
        en: "We saved money on vacation for buy gifts.",
        pron: "vii seyvd MAni on veyKEYşın for bay gifts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for' edatı yerine 'in order to + V1' ('in order to buy') kalıbı kullanılır."
      },
      {
        en: "We saved money on vacation in order to buy gifts.",
        pron: "vii seyvd MAni on veyKEYşın in ORdır tuu bay gifts",
        tag: "Purpose (in order to)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "We saved money on vacation in order to bought gifts.",
        pron: "vii seyvd MAni on veyKEYşın in ORdır tuu boot gifts",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' sonrasında fiil geçmiş zaman (V2) biçiminde çekimlenmez, yalın ('buy') kullanılır."
      }
    ],
    expTR: "Ana fiil geçmiş zamanda ('saved') olsa bile 'in order to' edatından sonra gelen amaç fiili her zaman yalın (V1: 'buy') kalır.",
    expEN: "Even when the main verb is in the past ('saved'), the verb after 'in order to' always stays in base form (V1: 'buy').",
    expUA: "Навіть якщо головне дієслово стоїть у минулому часі ('saved'), після 'in order to' вживається початкова форма (V1: 'buy')."
  },
// ==========================================================================
  // A2 Seviyesi — Paket 2 (Sorular: 06 - 10 / 50)
  // ==========================================================================
  {
    level: "A2",
    sentenceType: "CAUSE_EFFECT",
    category: "Sonuç Bildirme (so + Sonuç Cümlesi)",
    tr: "Teyzemin ilaca ihtiyacı vardı, bu yüzden mağazaya yürüdü.",
    ua: "Мої́й ті́тці потрібні́ бу́ли лі́ки, тому́ вона́ пішла́ до магази́ну.",
    uaPron: "moYİY TİTtsi potRIBni buLI Lİkı, toMU voNA piŞLA do mahaZInu",
    correctIndex: 1,
    options: [
      {
        en: "My aunt needed medicine, because she walked to the store.",
        pron: "may ent Nİİdıd MEdısın, biKOZ şii vookt tuu dı stoor",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Mağazaya yürümesi' sebep değil sonuçtur; sonuç cümlesinin başına 'because' değil 'so' getirilmelidir."
      },
      {
        en: "My aunt needed medicine, so she walked to the store.",
        pron: "may ent Nİİdıd MEdısın, sou şii vookt tuu dı stoor",
        tag: "Effect (so)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "My aunt needed medicine, because of she walked to the store.",
        pron: "may ent Nİİdıd MEdısın, biKOZ ov şii vookt tuu dı stoor",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' hem sebep edatıdır hem de tam cümle ('she walked to the store') almaz; sonuç için 'so' kullanılır."
      },
      {
        en: "My aunt needed medicine, although she walked to the store.",
        pron: "may ent Nİİdıd MEdısın, oolDOU şii vookt tuu dı stoor",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        en: "My aunt need medicine, so she walked to the store.",
        pron: "may ent niid MEdısın, sou şii vookt tuu dı stoor",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana eylem geçmiş zamanda ('walked') olduğu için ilk fiil de geçmiş zamanda ('needed') olmalıdır."
      }
    ],
    expTR: "İlk cümledeki ihtiyacın doğal sonucunu ikinci cümleye bağlarken virgülden sonra 'so' (bu yüzden) bağlacı kullanılır.",
    expEN: "Use 'so' after a comma to connect the need in the first clause with its logical result.",
    expUA: "Використовуйте сполучник 'so' після коми, щоб поєднати потребу в першій частині з її логічним наслідком."
  },
  {
    level: "A2",
    sentenceType: "CONTRAST",
    category: "Zıtlık ve Beklenmedik Durum (Although + Tam Cümle)",
    tr: "Oda arkadaşım ceket giymesine rağmen yağmuru hissetti.",
    ua: "Хоча́ мій сусі́д по кімна́ті одягну́в ку́ртку, він відчу́в дощ.",
    uaPron: "hoÇA miy suSİD po kimNAti odyahNUV KURTku, vin vidÇUV doşç",
    correctIndex: 3,
    options: [
      {
        en: "Although my roommate wore a jacket, but he felt the rain.",
        pron: "oolDOU may RUUMmeyt voor ı CEkıt, bat hii felt dı reyn",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "İngilizcede aynı cümlede hem 'Although' hem de 'but' bağlacı birlikte kullanılamaz."
      },
      {
        en: "Despite my roommate wore a jacket, he felt the rain.",
        pron: "diSPAYT may RUUMmeyt voor ı CEkıt, hii felt dı reyn",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' yalnızca isim grubu veya V-ing alır; arkasından tam cümle ('my roommate wore a jacket') gelirken 'Although' kullanılır."
      },
      {
        en: "Because my roommate wore a jacket, he felt the rain.",
        pron: "biKOZ may RUUMmeyt voor ı CEkıt, hii felt dı reyn",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Because' sebep bildirir; ceket giymesine rağmen yağmuru hissetmesi bir zıtlık olduğu için 'Although' gerekir."
      },
      {
        en: "Although my roommate wore a jacket, he felt the rain.",
        pron: "oolDOU may RUUMmeyt voor ı CEkıt, hii felt dı reyn",
        tag: "Contrast (Although)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "Although my roommate wear a jacket, he felt the rain.",
        pron: "oolDOU may RUUMmeyt veer ı CEkıt, hii felt dı reyn",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle geçmiş zamanda ('felt') olduğu için yan cümledeki fiil de geçmiş zamanda ('wore') olmalıdır."
      }
    ],
    expTR: "Tam bir cümleyle (Özne + Fiil) zıtlık kurarken 'Although + Özne + Fiil' ('Although my roommate wore...') kalıbı kullanılır ve ikinci cümleye 'but' eklenmez.",
    expEN: "Use 'Although + Subject + Verb' ('Although my roommate wore...') to show contrast with a full clause, without 'but'.",
    expUA: "Для вираження контрасту повним реченням використовуйте 'Although + Підмет + Дієслово' ('Although my roommate wore...') без 'but'."
  },
  {
    level: "A2",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (in order to + Yalın Fiil V1)",
    tr: "Garson yemeğimizi getirmek amacıyla masaya geldi.",
    ua: "Офіціа́нт підійшо́в до сто́лу, щоб принести́ на́шу ї́жу.",
    uaPron: "ofitsiANT pidiyŞOV do STOlu, şçob prıneSTI NAşu Yİju",
    correctIndex: 0,
    options: [
      {
        en: "The waiter came to the table in order to bring our food.",
        pron: "dı VEYtır keym tuu dı TEYbıl in ORdır tuu bring aur fuud",
        tag: "Purpose (in order to)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "The waiter came to the table so that bring our food.",
        pron: "dı VEYtır keym tuu dı TEYbıl sou det bring aur fuud",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra doğrudan yalın fiil gelmez, mutlaka özne + fiil gerekir; yalın fiil için 'in order to' kullanılır."
      },
      {
        en: "The waiter came to the table in order to bringing our food.",
        pron: "dı VEYtır keym tuu dı TEYbıl in ORdır tuu BRİNGing aur fuud",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' kalıbından sonra fiil '-ing' almaz, her zaman yalın halde ('bring') kalır."
      },
      {
        en: "The waiter came to the table for bring our food.",
        pron: "dı VEYtır keym tuu dı TEYbıl for bring aur fuud",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for + V1' kullanılmaz; 'in order to + V1' ('in order to bring') gerekir."
      },
      {
        en: "The waiter came to the table in order to brought our food.",
        pron: "dı VEYtır keym tuu dı TEYbıl in ORdır tuu broot aur fuud",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' edatından sonra fiil geçmiş zaman (V2) biçiminde çekimlenmez, yalın ('bring') kullanılır."
      }
    ],
    expTR: "Bir eylemin amacını belirtirken 'in order to + yalın fiil (V1)' ('in order to bring') yapısı kullanılır.",
    expEN: "Use 'in order to + base verb (V1)' ('in order to bring') to express the purpose of an action.",
    expUA: "Щоб вказати мету дії, використовуйте конструкцію 'in order to + початкове дієслово (V1)' ('in order to bring')."
  },
  {
    level: "A2",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Birisi ayrılmak istediği için şoför otobüsü durdurdu.",
    ua: "Воді́й зупини́в авто́бус, тому́ що хтось хоті́в ви́йти.",
    uaPron: "voDİY zupıNIV avTObus, toMU şço htos hoTİV VIYtı",
    correctIndex: 4,
    options: [
      {
        en: "The driver stopped the bus, so someone wanted to leave.",
        pron: "dı DRAYvır stopt dı bas, sou SAMvan VONtıd tuu liiv",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Birisinin ayrılmak istemesi' otobüsü durdurmanın sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "The driver stopped the bus because of someone wanted to leave.",
        pron: "dı DRAYvır stopt dı bas biKOZ ov SAMvan VONtıd tuu liiv",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; arkasından tam cümle ('someone wanted to leave') gelirken 'because' kullanılır."
      },
      {
        en: "The driver stopped the bus although someone wanted to leave.",
        pron: "dı DRAYvır stopt dı bas oolDOU SAMvan VONtıd tuu liiv",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'because' gereklidir."
      },
      {
        en: "The driver stop the bus because someone wanted to leave.",
        pron: "dı DRAYvır stop dı bas biKOZ SAMvan VONtıd tuu liiv",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Olay geçmişte gerçekleştiği için ana fiil de geçmiş zamanda ('stopped') olmalıdır."
      },
      {
        en: "The driver stopped the bus because someone wanted to leave.",
        pron: "dı DRAYvır stopt dı bas biKOZ SAMvan VONtıd tuu liiv",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      }
    ],
    expTR: "Otobüsün durdurulma nedenini tam bir cümleyle açıklamak için 'because + özne + fiil' ('because someone wanted to leave') kalıbı kullanılır.",
    expEN: "Use 'because + subject + verb' ('because someone wanted to leave') to explain why the driver stopped the bus.",
    expUA: "Щоб пояснити причину зупинки автобуса повним реченням, вживайте 'because + підмет + дієслово' ('because someone wanted to leave')."
  },
  {
    level: "A2",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (in order to + Yalın Fiil V1)",
    tr: "Amcam herkesi akşam yemeğine davet etmek amacıyla bir e-posta gönderdi.",
    ua: "Мій дя́дько надісла́в електро́нного листа́, щоб запроси́ти всіх на вече́рю.",
    uaPron: "miy DYADko nadisLAV elektRONnoho lısTA, şçob zaproSItı vsih na veÇEryu",
    correctIndex: 2,
    options: [
      {
        en: "My uncle sent an email so that invite everybody to dinner.",
        pron: "may ANkıl sent en İİmeyl sou det inVAYT EVribadi tuu Dİnır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra mutlaka özne + fiil gelmelidir; doğrudan yalın fiil ('invite') için 'in order to' kullanılır."
      },
      {
        en: "My uncle sent an email in order to inviting everybody to dinner.",
        pron: "may ANkıl sent en İİmeyl in ORdır tuu inVAYting EVribadi tuu Dİnır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' kalıbından sonra fiil '-ing' almaz, yalın halde ('invite') kalır."
      },
      {
        en: "My uncle sent an email in order to invite everybody to dinner.",
        pron: "may ANkıl sent en İİmeyl in ORdır tuu inVAYT EVribadi tuu Dİnır",
        tag: "Purpose (in order to)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "My uncle sent an email for invite everybody to dinner.",
        pron: "may ANkıl sent en İİmeyl for inVAYT EVribadi tuu Dİnır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for' edatı yerine 'in order to + V1' ('in order to invite') kalıbı kullanılır."
      },
      {
        en: "My uncle sent an email in order to invited everybody to dinner.",
        pron: "may ANkıl sent en İİmeyl in ORdır tuu inVAYtıd EVribadi tuu Dİnır",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' sonrasında fiil geçmiş zaman (V2) biçiminde çekimlenmez, yalın ('invite') kullanılır."
      }
    ],
    expTR: "E-posta gönderme amacını belirtmek için 'in order to + yalın fiil (V1)' ('in order to invite') yapısı kullanılır.",
    expEN: "State the purpose of sending an email using 'in order to + base verb (V1)' ('in order to invite').",
    expUA: "Щоб вказати мету надсилання листа, використовуйте 'in order to + початкове дієслово (V1)' ('in order to invite')."
  },
// ==========================================================================
  // A2 Seviyesi — Paket 3 (Sorular: 11 - 15 / 50)
  // ==========================================================================
  {
    level: "A2",
    sentenceType: "CONTRAST",
    category: "Zıtlık ve Beklenmedik Durum (Although + Tam Cümle)",
    tr: "Kar olmasına rağmen anne babam sinemaya arabayla gitti.",
    ua: "Хоча́ був сніг, мої́ батьки́ пої́хали до кінотеа́тру на маши́ні.",
    uaPron: "hoÇA buv snih, moYİ batKI poYİhalı do kinoteATru na maŞIni",
    correctIndex: 2,
    options: [
      {
        en: "Although there was snow, but my parents drove to the movie theater.",
        pron: "oolDOU deer vaz snou, bat may PErınts drouv tuu dı MUUvi THİİtır",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "İngilizcede aynı cümlede hem 'Although' hem de 'but' bağlacı birlikte kullanılamaz."
      },
      {
        en: "Despite there was snow, my parents drove to the movie theater.",
        pron: "diSPAYT deer vaz snou, may PErınts drouv tuu dı MUUvi THİİtır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' yalnızca isim grubu veya V-ing alır; arkasından tam cümle ('there was snow') gelirken 'Although' kullanılır."
      },
      {
        en: "Although there was snow, my parents drove to the movie theater.",
        pron: "oolDOU deer vaz snou, may PErınts drouv tuu dı MUUvi THİİtır",
        tag: "Contrast (Although)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "Because there was snow, my parents drove to the movie theater.",
        pron: "biKOZ deer vaz snou, may PErınts drouv tuu dı MUUvi THİİtır",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Because' sebep bildirir; kara rağmen sinemaya gitmeleri beklenmedik bir zıtlık olduğu için 'Although' gerekir."
      },
      {
        en: "Although there is snow, my parents drove to the movie theater.",
        pron: "oolDOU deer iz snou, may PErınts drouv tuu dı MUUvi THİİtır",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle geçmiş zamanda ('drove') olduğu için yan cümle de geçmiş zamanda ('was') olmalıdır."
      }
    ],
    expTR: "Tam bir cümleyle (Özne + Fiil) zıtlık kurarken 'Although + Özne + Fiil' ('Although there was snow') kalıbı kullanılır ve ikinci cümleye 'but' eklenmez.",
    expEN: "Use 'Although + Subject + Verb' ('Although there was snow') to show contrast with a full clause, without adding 'but'.",
    expUA: "Для вираження контрасту повним реченням використовуйте 'Although + Підмет + Дієслово' ('Although there was snow') без 'but'."
  },
  {
    level: "A2",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (in order to + Yalın Fiil V1)",
    tr: "Misafir hafta sonu seyahat etmek amacıyla kıyafetlerini bavula koydu.",
    ua: "Го́стя скла́ла свій о́дяг у валі́зу, щоб подорожува́ти на вихідни́х.",
    uaPron: "HOstya SKLAla sviy Odyah u vaLİzu, şçob podorojuVAtı na vıhidNIH",
    correctIndex: 0,
    options: [
      {
        en: "The guest packed her clothes in a suitcase in order to travel on the weekend.",
        pron: "dı gest pekt höör kloudz in ı SUUTkeys in ORdır tuu TREvıl on dı Vİİkend",
        tag: "Purpose (in order to)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "The guest packed her clothes in a suitcase so that travel on the weekend.",
        pron: "dı gest pekt höör kloudz in ı SUUTkeys sou det TREvıl on dı Vİİkend",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra doğrudan yalın fiil gelmez, mutlaka özne + fiil gerekir; yalın fiil için 'in order to' kullanılır."
      },
      {
        en: "The guest packed her clothes in a suitcase in order to traveling on the weekend.",
        pron: "dı gest pekt höör kloudz in ı SUUTkeys in ORdır tuu TREvıling on dı Vİİkend",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' kalıbından sonra fiil '-ing' almaz, her zaman yalın halde ('travel') kalır."
      },
      {
        en: "The guest packed her clothes in a suitcase for travel on the weekend.",
        pron: "dı gest pekt höör kloudz in ı SUUTkeys for TREvıl on dı Vİİkend",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for + V1' kullanılmaz; 'in order to + V1' ('in order to travel') gerekir."
      },
      {
        en: "The guest packed her clothes in a suitcase in order to traveled on the weekend.",
        pron: "dı gest pekt höör kloudz in ı SUUTkeys in ORdır tuu TREvıld on dı Vİİkend",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' sonrasında fiil geçmiş zaman (V2) biçiminde çekimlenmez, yalın ('travel') kullanılır."
      }
    ],
    expTR: "Bavul hazırlama amacını belirtmek için 'in order to + yalın fiil (V1)' ('in order to travel') yapısı kullanılır.",
    expEN: "Use 'in order to + base verb (V1)' ('in order to travel') to express the purpose of packing a suitcase.",
    expUA: "Щоб вказати мету пакування валізи, використовуйте конструкцію 'in order to + початкове дієслово (V1)' ('in order to travel')."
  },
  {
    level: "A2",
    sentenceType: "CAUSE_EFFECT",
    category: "Sonuç Bildirme (so + Sonuç Cümlesi)",
    tr: "Kasiyer kalemini kaybetti, bu yüzden yardım istedi.",
    ua: "Каси́р загуби́в свою́ ру́чку, тому́ він попроси́в про допомо́гу.",
    uaPron: "kaSIR zahuBIV svoYU RUÇku, toMU vin poproSIV pro dopoMOhu",
    correctIndex: 4,
    options: [
      {
        en: "The cashier lost his pen, because he asked for help.",
        pron: "dı keŞİİR lost hiz pen, biKOZ hii askt for help",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Yardım istemesi' sebep değil sonuçtur; sonuç cümlesinin başına 'because' değil 'so' getirilmelidir."
      },
      {
        en: "The cashier lost his pen, because of he asked for help.",
        pron: "dı keŞİİR lost hiz pen, biKOZ ov hii askt for help",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' hem sebep edatıdır hem de tam cümle ('he asked for help') almaz; sonuç için 'so' kullanılır."
      },
      {
        en: "The cashier lost his pen, although he asked for help.",
        pron: "dı keŞİİR lost hiz pen, oolDOU hii askt for help",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        en: "The cashier lose his pen, so he asked for help.",
        pron: "dı keŞİİR luuz hiz pen, sou hii askt for help",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana olay geçmişte yaşandığı için ilk fiil de geçmiş zamanda ('lost') olmalıdır."
      },
      {
        en: "The cashier lost his pen, so he asked for help.",
        pron: "dı keŞİİR lost hiz pen, sou hii askt for help",
        tag: "Effect (so)",
        tagClass: "kt-cause",
        whyNotTR: ""
      }
    ],
    expTR: "İlk cümledeki durumun doğal sonucunu ikinci cümleye bağlarken virgülden sonra 'so' (bu yüzden) bağlacı kullanılır.",
    expEN: "Use 'so' after a comma to connect losing the pen with the logical result of asking for help.",
    expUA: "Використовуйте сполучник 'so' після коми, щоб поєднати втрату ручки з її логічним наслідком."
  },
  {
    level: "A2",
    sentenceType: "CONTRAST",
    category: "Zıtlık ve Beklenmedik Durum (Even though + Tam Cümle)",
    tr: "Yağmur olmasına rağmen hemşire hastaneye yürüdü.",
    ua: "Хоча́ був дощ, медсестра́ пішла́ до ліка́рні пі́шки.",
    uaPron: "hoÇA buv doşç, medsestRA piŞLA do liKARni PİŞkı",
    correctIndex: 1,
    options: [
      {
        en: "Even though there was rain, but the nurse walked to the hospital.",
        pron: "İİvın dou deer vaz reyn, bat dı nöörs vookt tuu dı HASpıtıl",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Aynı cümlede hem 'Even though' hem de 'but' bağlacı birlikte kullanılamaz."
      },
      {
        en: "Even though there was rain, the nurse walked to the hospital.",
        pron: "İİvın dou deer vaz reyn, dı nöörs vookt tuu dı HASpıtıl",
        tag: "Contrast (Even though)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "Despite there was rain, the nurse walked to the hospital.",
        pron: "diSPAYT deer vaz reyn, dı nöörs vookt tuu dı HASpıtıl",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' yalnızca isim grubu veya V-ing alır; tam cümle ('there was rain') ile 'Even though' kullanılır."
      },
      {
        en: "Because there was rain, the nurse walked to the hospital.",
        pron: "biKOZ deer vaz reyn, dı nöörs vookt tuu dı HASpıtıl",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Because' sebep bildirir; yağmura rağmen yürümesi beklenmedik bir durum olduğu için 'Even though' gerekir."
      },
      {
        en: "Even though there is rain, the nurse walked to the hospital.",
        pron: "İİvın dou deer iz reyn, dı nöörs vookt tuu dı HASpıtıl",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle geçmiş zamanda ('walked') olduğu için yan cümle de geçmiş zamanda ('was') olmalıdır."
      }
    ],
    expTR: "'Even though' (-e rağmen) güçlü bir zıtlığı tam bir cümleyle ('Even though there was rain') bağlar ve devamında 'but' almaz.",
    expEN: "'Even though' introduces a strong contrast with a full clause ('Even though there was rain') without using 'but'.",
    expUA: "'Even though' вводить виразний контраст повним реченням ('Even though there was rain') без вживання 'but'."
  },
  {
    level: "A2",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Kuzenim müziği sevdiği için o kafeyi seçti.",
    ua: "Моя́ кузи́на обра́ла те кафе́, тому́ що їй сподо́балася му́зика.",
    uaPron: "moYA kuZIna obRAla te kaFE, toMU şço yiy spoDObalasya MUzıka",
    correctIndex: 3,
    options: [
      {
        en: "My cousin chose that cafe, so she liked the music.",
        pron: "may KAzın çouz det kaFEY, sou şii laykt dı MYUUzik",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Müziği sevmesi' kafeyi seçmesinin sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "My cousin chose that cafe because of she liked the music.",
        pron: "may KAzın çouz det kaFEY biKOZ ov şii laykt dı MYUUzik",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; arkasından tam cümle ('she liked the music') gelirken 'because' kullanılır."
      },
      {
        en: "My cousin chose that cafe although she liked the music.",
        pron: "may KAzın çouz det kaFEY oolDOU şii laykt dı MYUUzik",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'because' gereklidir."
      },
      {
        en: "My cousin chose that cafe because she liked the music.",
        pron: "may KAzın çouz det kaFEY biKOZ şii laykt dı MYUUzik",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "My cousin choose that cafe because she liked the music.",
        pron: "may KAzın çuuz det kaFEY biKOZ şii laykt dı MYUUzik",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Cümle geçmiş zamanda olduğu için 'choose' fiilinin 2. hâli ('chose') kullanılmalıdır."
      }
    ],
    expTR: "Kafeyi seçme nedenini tam bir cümleyle açıklamak için 'because + özne + fiil' ('because she liked the music') kalıbı kullanılır.",
    expEN: "Use 'because + subject + verb' ('because she liked the music') to explain why she chose that cafe.",
    expUA: "Щоб пояснити причину вибору кафе повним реченням, вживайте 'because + підмет + дієслово' ('because she liked the music')."
  },
// ==========================================================================
  // A2 Seviyesi — Paket 4 (Sorular: 16 - 20 / 50)
  // ==========================================================================
  {
    level: "A2",
    sentenceType: "CONTRAST",
    category: "Zıtlık ve Beklenmedik Durum (Although + Tam Cümle)",
    tr: "Kütüphane kalabalık olmasına rağmen öğrenci sessizce kitap okudu.",
    ua: "Хоча́ в бібліоте́ці було́ ба́гато люде́й, студе́нт ти́хо чита́в кни́жку.",
    uaPron: "hoÇA v biblioTEtsi buLO baHAto lyuDEY, stuDENT TIho çıTAV KNIJku",
    correctIndex: 1,
    options: [
      {
        en: "Although the library was crowded, but the student read a book quietly.",
        pron: "oolDOU dı LAYbreri vaz KRAUdıd, bat dı STUUdınt red ı buk KVAYıtli",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "İngilizcede aynı cümlede hem 'Although' hem de 'but' bağlacı birlikte kullanılamaz."
      },
      {
        en: "Although the library was crowded, the student read a book quietly.",
        pron: "oolDOU dı LAYbreri vaz KRAUdıd, dı STUUdınt red ı buk KVAYıtli",
        tag: "Contrast (Although)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "Despite the library was crowded, the student read a book quietly.",
        pron: "diSPAYT dı LAYbreri vaz KRAUdıd, dı STUUdınt red ı buk KVAYıtli",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' yalnızca isim grubu veya V-ing alır; arkasından tam cümle ('the library was crowded') gelirken 'Although' kullanılır."
      },
      {
        en: "Because the library was crowded, the student read a book quietly.",
        pron: "biKOZ dı LAYbreri vaz KRAUdıd, dı STUUdınt red ı buk KVAYıtli",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Because' sebep bildirir; kalabalığa rağmen sessizce okuması beklenmedik bir zıtlık olduğu için 'Although' gerekir."
      },
      {
        en: "Although the library is crowded, the student read a book quietly.",
        pron: "oolDOU dı LAYbreri iz KRAUdıd, dı STUUdınt red ı buk KVAYıtli",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle geçmiş zamanda ('read' /red/) olduğu için yan cümle de geçmiş zamanda ('was') olmalıdır."
      }
    ],
    expTR: "Tam bir cümleyle (Özne + Fiil) zıtlık kurarken 'Although + Özne + Fiil' ('Although the library was crowded') kalıbı kullanılır ve ikinci cümleye 'but' eklenmez.",
    expEN: "Use 'Although + Subject + Verb' ('Although the library was crowded') to express contrast with a full clause, without adding 'but'.",
    expUA: "Для вираження контрасту повним реченням використовуйте 'Although + Підмет + Дієслово' ('Although the library was crowded') без 'but'."
  },
  {
    level: "A2",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (in order to + Yalın Fiil V1)",
    tr: "Sporcu yarıştan önce dinlenmek amacıyla erken uyudu.",
    ua: "Спортсме́н ліг спа́ти ра́но, щоб відпочи́ти пе́ред забі́гом.",
    uaPron: "sportsMEN lih SPAtı RAno, şçob vidpoÇItı PEred zaBİhom",
    correctIndex: 4,
    options: [
      {
        en: "The athlete slept early so that rest before the race.",
        pron: "di ETHliit slept ÖÖRli sou det rest biFOOR dı reys",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra doğrudan yalın fiil gelmez, mutlaka özne + fiil gerekir; yalın fiil için 'in order to' kullanılır."
      },
      {
        en: "The athlete slept early in order to resting before the race.",
        pron: "di ETHliit slept ÖÖRli in ORdır tuu RESting biFOOR dı reys",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' kalıbından sonra fiil '-ing' almaz, her zaman yalın halde ('rest') kalır."
      },
      {
        en: "The athlete slept early for rest before the race.",
        pron: "di ETHliit slept ÖÖRli for rest biFOOR dı reys",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for + V1' kullanılmaz; 'in order to + V1' ('in order to rest') gerekir."
      },
      {
        en: "The athlete slept early in order to rested before the race.",
        pron: "di ETHliit slept ÖÖRli in ORdır tuu REStıd biFOOR dı reys",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' sonrasında fiil geçmiş zaman (V2) biçiminde çekimlenmez, yalın ('rest') kullanılır."
      },
      {
        en: "The athlete slept early in order to rest before the race.",
        pron: "di ETHliit slept ÖÖRli in ORdır tuu rest biFOOR dı reys",
        tag: "Purpose (in order to)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      }
    ],
    expTR: "Erken uyuma amacını belirtmek için 'in order to + yalın fiil (V1)' ('in order to rest') yapısı kullanılır.",
    expEN: "Use 'in order to + base verb (V1)' ('in order to rest') to state the purpose of sleeping early.",
    expUA: "Щоб вказати мету раннього сну, використовуйте конструкцію 'in order to + початкове дієслово (V1)' ('in order to rest')."
  },
  {
    level: "A2",
    sentenceType: "CAUSE_EFFECT",
    category: "Sonuç Bildirme (so + Sonuç Cümlesi)",
    tr: "Uçak geç geldi, bu yüzden yolcular havaalanında bekledi.",
    ua: "Літа́к прибу́в пі́зно, тому́ пасажи́ри чека́ли в аеропорту́.",
    uaPron: "liTAK prıBUV PİZno, toMU pasaJIrı çeKAlı v aeroporTU",
    correctIndex: 0,
    options: [
      {
        en: "The plane arrived late, so the passengers waited at the airport.",
        pron: "dı pleyn ıRAYVD leyt, sou dı PEsıncırz VEYtıd et di EERport",
        tag: "Effect (so)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "The plane arrived late, because the passengers waited at the airport.",
        pron: "dı pleyn ıRAYVD leyt, biKOZ dı PEsıncırz VEYtıd et di EERport",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Yolcuların beklemesi' sebep değil sonuçtur; sonuç cümlesinin başına 'because' değil 'so' getirilmelidir."
      },
      {
        en: "The plane arrived late, because of the passengers waited at the airport.",
        pron: "dı pleyn ıRAYVD leyt, biKOZ ov dı PEsıncırz VEYtıd et di EERport",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' hem sebep edatıdır hem de tam cümle almaz; sonuç için 'so' kullanılır."
      },
      {
        en: "The plane arrived late, although the passengers waited at the airport.",
        pron: "dı pleyn ıRAYVD leyt, oolDOU dı PEsıncırz VEYtıd et di EERport",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        en: "The plane arrive late, so the passengers waited at the airport.",
        pron: "dı pleyn ıRAYV leyt, sou dı PEsıncırz VEYtıd et di EERport",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana olay geçmişte gerçekleştiği için ilk fiil de geçmiş zamanda ('arrived') olmalıdır."
      }
    ],
    expTR: "İlk cümledeki gecikmenin doğal sonucunu ikinci cümleye bağlarken virgülden sonra 'so' (bu yüzden) bağlacı kullanılır.",
    expEN: "Use 'so' after a comma to connect the late arrival with the logical result of passengers waiting.",
    expUA: "Використовуйте сполучник 'so' після коми, щоб поєднати запізнення літака з його логічним наслідком."
  },
  {
    level: "A2",
    sentenceType: "CONTRAST",
    category: "Zıtlık ve Beklenmedik Durum (Even though + Tam Cümle)",
    tr: "Sınav zor olmasına rağmen kız kardeşim bütün soruları cevapladı.",
    ua: "Хоча́ тест був складни́м, моя́ сестра́ відповіла́ на всі пита́ння.",
    uaPron: "hoÇA test buv skladNIM, moYA sesTRA vidpoviLA na vsi pıTANnya",
    correctIndex: 3,
    options: [
      {
        en: "Even though the test was difficult, but my sister answered all the questions.",
        pron: "İİvın dou dı test vaz Dİfıkılt, bat may SİStır ENsırd ool dı KVESçınz",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Aynı cümlede hem 'Even though' hem de 'but' bağlacı birlikte kullanılamaz."
      },
      {
        en: "Despite the test was difficult, my sister answered all the questions.",
        pron: "diSPAYT dı test vaz Dİfıkılt, may SİStır ENsırd ool dı KVESçınz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' yalnızca isim grubu veya V-ing alır; tam cümle ('the test was difficult') ile 'Even though' kullanılır."
      },
      {
        en: "Because the test was difficult, my sister answered all the questions.",
        pron: "biKOZ dı test vaz Dİfıkılt, may SİStır ENsırd ool dı KVESçınz",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Because' sebep bildirir; sınavın zor olmasına rağmen tüm soruları cevaplaması bir zıtlık olduğu için 'Even though' gerekir."
      },
      {
        en: "Even though the test was difficult, my sister answered all the questions.",
        pron: "İİvın dou dı test vaz Dİfıkılt, may SİStır ENsırd ool dı KVESçınz",
        tag: "Contrast (Even though)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "Even though the test is difficult, my sister answered all the questions.",
        pron: "İİvın dou dı test iz Dİfıkılt, may SİStır ENsırd ool dı KVESçınz",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle geçmiş zamanda ('answered') olduğu için yan cümle de geçmiş zamanda ('was') olmalıdır."
      }
    ],
    expTR: "'Even though' (-e rağmen) güçlü bir zıtlığı tam bir cümleyle ('Even though the test was difficult') bağlar ve devamında 'but' almaz.",
    expEN: "'Even though' introduces a strong contrast with a full clause ('Even though the test was difficult') without using 'but'.",
    expUA: "'Even though' вводить виразний контраст повним реченням ('Even though the test was difficult') без вживання 'but'."
  },
  {
    level: "A2",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Yeni bir iş bulduğu için arkadaşım bu şehre taşındı.",
    ua: "Мій друг переї́хав до цьо́го мі́ста, тому́ що знайшо́в нову́ робо́ту.",
    uaPron: "miy druh pereYİhav do TSYOho MİSta, toMU şço znayŞOV noVU roBOtu",
    correctIndex: 2,
    options: [
      {
        en: "My friend moved to this city, so he found a new job.",
        pron: "may frend muuvd tuu dis Sİti, sou hii faund ı nuu cab",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Yeni bir iş bulması' taşınmasının sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "My friend moved to this city because of he found a new job.",
        pron: "may frend muuvd tuu dis Sİti biKOZ ov hii faund ı nuu cab",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; arkasından tam cümle ('he found a new job') gelirken 'because' kullanılır."
      },
      {
        en: "My friend moved to this city because he found a new job.",
        pron: "may frend muuvd tuu dis Sİti biKOZ hii faund ı nuu cab",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "My friend moved to this city although he found a new job.",
        pron: "may frend muuvd tuu dis Sİti oolDOU hii faund ı nuu cab",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'because' gereklidir."
      },
      {
        en: "My friend move to this city because he found a new job.",
        pron: "may frend muuv tuu dis Sİti biKOZ hii faund ı nuu cab",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Olay geçmişte gerçekleştiği için ana fiil de geçmiş zamanda ('moved') olmalıdır."
      }
    ],
    expTR: "Şehre taşınma nedenini tam bir cümleyle açıklamak için 'because + özne + fiil' ('because he found a new job') kalıbı kullanılır.",
    expEN: "Use 'because + subject + verb' ('because he found a new job') to explain why he moved to this city.",
    expUA: "Щоб пояснити причину переїзду повним реченням, вживайте 'because + підмет + дієслово' ('because he found a new job')."
  },
// ==========================================================================
  // A2 Seviyesi — Paket 5 (Sorular: 21 - 25 / 50)
  // ==========================================================================
  {
    level: "A2",
    sentenceType: "CONTRAST",
    category: "Zıtlık ve Beklenmedik Durum (Even though + Tam Cümle)",
    tr: "Çorba sıcak olmasına rağmen aç çocuk onu hızlıca yedi.",
    ua: "Хоча́ суп був гаря́чим, голо́дна дити́на шви́дко йо́го з'ї́ла.",
    uaPron: "hoÇA sup buv haRYAçım, hoLODna dıTIna ŞVIDko yoHO ZYİla",
    correctIndex: 3,
    options: [
      {
        en: "Even though the soup was hot, but the hungry child ate it quickly.",
        pron: "İİvın dou dı suup vaz hat, bat dı HANGgri çayld eyt it KVİKli",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "İngilizcede aynı cümlede hem 'Even though' hem de 'but' bağlacı birlikte kullanılamaz."
      },
      {
        en: "Despite the soup was hot, the hungry child ate it quickly.",
        pron: "diSPAYT dı suup vaz hat, dı HANGgri çayld eyt it KVİKli",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' yalnızca isim grubu veya V-ing alır; arkasından tam cümle ('the soup was hot') gelirken 'Even though' kullanılır."
      },
      {
        en: "Because the soup was hot, the hungry child ate it quickly.",
        pron: "biKOZ dı suup vaz hat, dı HANGgri çayld eyt it KVİKli",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Because' sebep bildirir; çorbanın sıcak olmasına rağmen hızlıca yenmesi bir zıtlık olduğu için 'Even though' gerekir."
      },
      {
        en: "Even though the soup was hot, the hungry child ate it quickly.",
        pron: "İİvın dou dı suup vaz hat, dı HANGgri çayld eyt it KVİKli",
        tag: "Contrast (Even though)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "Even though the soup is hot, the hungry child ate it quickly.",
        pron: "İİvın dou dı suup iz hat, dı HANGgri çayld eyt it KVİKli",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle geçmiş zamanda ('ate') olduğu için yan cümle de geçmiş zamanda ('was') olmalıdır."
      }
    ],
    expTR: "'Even though' (-e rağmen) güçlü bir zıtlığı tam bir cümleyle ('Even though the soup was hot') bağlar ve devamında 'but' almaz.",
    expEN: "'Even though' introduces a strong contrast with a full clause ('Even though the soup was hot') without adding 'but'.",
    expUA: "'Even though' вводить виразний контраст повним реченням ('Even though the soup was hot') без вживання 'but'."
  },
  {
    level: "A2",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (in order to + Yalın Fiil V1)",
    tr: "Tamirci arabamızı tamir etmek amacıyla garaja gitti.",
    ua: "Меха́нік пішо́в до гаража́, щоб поремонтува́ти на́шу маши́ну.",
    uaPron: "meHAnik piŞOV do haraJA, şçob poremonuVAtı NAşu maŞInu",
    correctIndex: 0,
    options: [
      {
        en: "The mechanic went to the garage in order to fix our car.",
        pron: "dı mıKEnik vent tuu dı gıRAC in ORdır tuu fiks aur kaar",
        tag: "Purpose (in order to)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "The mechanic went to the garage so that fix our car.",
        pron: "dı mıKEnik vent tuu dı gıRAC sou det fiks aur kaar",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra doğrudan yalın fiil gelmez, mutlaka özne + fiil gerekir; yalın fiil için 'in order to' kullanılır."
      },
      {
        en: "The mechanic went to the garage in order to fixing our car.",
        pron: "dı mıKEnik vent tuu dı gıRAC in ORdır tuu FİKsing aur kaar",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' kalıbından sonra fiil '-ing' almaz, her zaman yalın halde ('fix') kalır."
      },
      {
        en: "The mechanic went to the garage for fix our car.",
        pron: "dı mıKEnik vent tuu dı gıRAC for fiks aur kaar",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for + V1' kullanılmaz; 'in order to + V1' ('in order to fix') gerekir."
      },
      {
        en: "The mechanic went to the garage in order to fixed our car.",
        pron: "dı mıKEnik vent tuu dı gıRAC in ORdır tuu fikst aur kaar",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' sonrasında fiil geçmiş zaman (V2) biçiminde çekimlenmez, yalın ('fix') kullanılır."
      }
    ],
    expTR: "Garaja gitme amacını belirtmek için 'in order to + yalın fiil (V1)' ('in order to fix') yapısı kullanılır.",
    expEN: "Use 'in order to + base verb (V1)' ('in order to fix') to state the purpose of going to the garage.",
    expUA: "Щоб вказати мету походу в гараж, використовуйте конструкцію 'in order to + початкове дієслово (V1)' ('in order to fix')."
  },
  {
    level: "A2",
    sentenceType: "CAUSE_EFFECT",
    category: "Sonuç Bildirme (so + Sonuç Cümlesi)",
    tr: "Restoran doluydu, bu yüzden akşam yemeğini evde yedik.",
    ua: "Рестора́н був повни́м, тому́ ми вече́ряли вдо́ма.",
    uaPron: "restoRAN buv POVnım, toMU mı veÇEryalı VDOma",
    correctIndex: 2,
    options: [
      {
        en: "The restaurant was full, because we ate dinner at home.",
        pron: "dı REStırant vaz ful, biKOZ vii eyt Dİnır et houm",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Akşam yemeğini evde yememiz' sebep değil sonuçtur; sonuç cümlesinin başına 'because' değil 'so' getirilmelidir."
      },
      {
        en: "The restaurant was full, because of we ate dinner at home.",
        pron: "dı REStırant vaz ful, biKOZ ov vii eyt Dİnır et houm",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' hem sebep edatıdır hem de tam cümle ('we ate dinner at home') almaz; sonuç için 'so' kullanılır."
      },
      {
        en: "The restaurant was full, so we ate dinner at home.",
        pron: "dı REStırant vaz ful, sou vii eyt Dİnır et houm",
        tag: "Effect (so)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "The restaurant was full, although we ate dinner at home.",
        pron: "dı REStırant vaz ful, oolDOU vii eyt Dİnır et houm",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        en: "The restaurant is full, so we ate dinner at home.",
        pron: "dı REStırant iz ful, sou vii eyt Dİnır et houm",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana olay geçmişte yaşandığı için ilk cümledeki fiil de geçmiş zamanda ('was') olmalıdır."
      }
    ],
    expTR: "İlk cümledeki durumun doğal sonucunu ikinci cümleye bağlarken virgülden sonra 'so' (bu yüzden) bağlacı kullanılır.",
    expEN: "Use 'so' after a comma to connect the full restaurant with the logical result of eating at home.",
    expUA: "Використовуйте сполучник 'so' після коми, щоб поєднати ситуацію в ресторані з її логічним наслідком."
  },
  {
    level: "A2",
    sentenceType: "CONTRAST",
    category: "Zıtlık ve Beklenmedik Durum (Although + Tam Cümle)",
    tr: "Büyükannem yorgun olmasına rağmen bizim için bir kek pişirdi.",
    ua: "Хоча́ моя́ бабу́ся була́ вто́мленою, вона́ спекла́ для нас пирі́г.",
    uaPron: "hoÇA moYA baBUsya buLA VTOMlenoyu, voNA speKLA dlya nas pıRİH",
    correctIndex: 4,
    options: [
      {
        en: "Although my grandmother was tired, but she baked a cake for us.",
        pron: "oolDOU may GRENDmadır vaz TAYırd, bat şii beykt ı keyk for as",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "İngilizcede aynı cümlede hem 'Although' hem de 'but' bağlacı birlikte kullanılamaz."
      },
      {
        en: "Despite my grandmother was tired, she baked a cake for us.",
        pron: "diSPAYT may GRENDmadır vaz TAYırd, şii beykt ı keyk for as",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' yalnızca isim grubu veya V-ing alır; arkasından tam cümle ('my grandmother was tired') gelirken 'Although' kullanılır."
      },
      {
        en: "Because my grandmother was tired, she baked a cake for us.",
        pron: "biKOZ may GRENDmadır vaz TAYırd, şii beykt ı keyk for as",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Because' sebep bildirir; yorgun olmasına rağmen kek pişirmesi beklenmedik bir zıtlık olduğu için 'Although' gerekir."
      },
      {
        en: "Although my grandmother is tired, she baked a cake for us.",
        pron: "oolDOU may GRENDmadır iz TAYırd, şii beykt ı keyk for as",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle geçmiş zamanda ('baked') olduğu için yan cümle de geçmiş zamanda ('was') olmalıdır."
      },
      {
        en: "Although my grandmother was tired, she baked a cake for us.",
        pron: "oolDOU may GRENDmadır vaz TAYırd, şii beykt ı keyk for as",
        tag: "Contrast (Although)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      }
    ],
    expTR: "Tam bir cümleyle (Özne + Fiil) zıtlık kurarken 'Although + Özne + Fiil' ('Although my grandmother was tired') kalıbı kullanılır ve ikinci cümleye 'but' eklenmez.",
    expEN: "Use 'Although + Subject + Verb' ('Although my grandmother was tired') to show contrast with a full clause, without adding 'but'.",
    expUA: "Для вираження контрасту повним реченням використовуйте 'Although + Підмет + Дієслово' ('Although my grandmother was tired') без 'but'."
  },
  {
    level: "A2",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Sanatçı bir resim yapmak istediği için yeni fırçalar satın aldı.",
    ua: "Худо́жниця купи́ла нові́ пе́нзлі, тому́ що хоті́ла намалюва́ти карти́ну.",
    uaPron: "huDOJnıtsya kuPIla noVİ PENzli, toMU şço hoTİla namalyuVAtı karTInu",
    correctIndex: 1,
    options: [
      {
        en: "The artist bought new brushes, so she wanted to paint a picture.",
        pron: "di AARtist boot nuu BRAşız, sou şii VONtıd tuu peynt ı PİKçır",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Bir resim yapmak istemesi' fırça satın almasının sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "The artist bought new brushes because she wanted to paint a picture.",
        pron: "di AARtist boot nuu BRAşız biKOZ şii VONtıd tuu peynt ı PİKçır",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "The artist bought new brushes because of she wanted to paint a picture.",
        pron: "di AARtist boot nuu BRAşız biKOZ ov şii VONtıd tuu peynt ı PİKçır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; arkasından tam cümle ('she wanted to paint a picture') gelirken 'because' kullanılır."
      },
      {
        en: "The artist bought new brushes although she wanted to paint a picture.",
        pron: "di AARtist boot nuu BRAşız oolDOU şii VONtıd tuu peynt ı PİKçır",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'because' gereklidir."
      },
      {
        en: "The artist buy new brushes because she wanted to paint a picture.",
        pron: "di AARtist bay nuu BRAşız biKOZ şii VONtıd tuu peynt ı PİKçır",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Olay geçmişte gerçekleştiği için ana fiil de geçmiş zamanda ('bought') olmalıdır."
      }
    ],
    expTR: "Yeni fırçalar satın alma nedenini tam bir cümleyle açıklamak için 'because + özne + fiil' ('because she wanted to paint a picture') kalıbı kullanılır.",
    expEN: "Use 'because + subject + verb' ('because she wanted to paint a picture') to explain why the artist bought new brushes.",
    expUA: "Щоб пояснити причину покупки пензлів повним реченням, вживайте 'because + підмет + дієслово' ('because she wanted to paint a picture')."
  },
// ==========================================================================
  // A2 Seviyesi — Paket 6 (Sorular: 26 - 30 / 50)
  // ==========================================================================
  {
    level: "A2",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (in order to + Yalın Fiil V1)",
    tr: "Çiftçi sebze yetiştirmek amacıyla erkenden tarlaya gitti.",
    ua: "Фе́рмер ра́но пішо́в у по́ле, щоб виро́щувати о́вочі.",
    uaPron: "FERmer RAno piŞOV u POle, şçob vıROşçuvatI Ovoçi",
    correctIndex: 2,
    options: [
      {
        en: "The farmer went to the field early so that grow vegetables.",
        pron: "dı FARmır vent tuu dı fiild ÖÖRli sou det grou VECtıbılz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra doğrudan yalın fiil gelmez, mutlaka özne + fiil gerekir; yalın fiil için 'in order to' kullanılır."
      },
      {
        en: "The farmer went to the field early in order to growing vegetables.",
        pron: "dı FARmır vent tuu dı fiild ÖÖRli in ORdır tuu GROUing VECtıbılz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' kalıbından sonra fiil '-ing' almaz, her zaman yalın halde ('grow') kalır."
      },
      {
        en: "The farmer went to the field early in order to grow vegetables.",
        pron: "dı FARmır vent tuu dı fiild ÖÖRli in ORdır tuu grou VECtıbılz",
        tag: "Purpose (in order to)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "The farmer went to the field early for grow vegetables.",
        pron: "dı FARmır vent tuu dı fiild ÖÖRli for grou VECtıbılz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for + V1' kullanılmaz; 'in order to + V1' ('in order to grow') gerekir."
      },
      {
        en: "The farmer went to the field early in order to grew vegetables.",
        pron: "dı FARmır vent tuu dı fiild ÖÖRli in ORdır tuu gruu VECtıbılz",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' sonrasında fiil geçmiş zaman (V2) biçiminde çekimlenmez, yalın ('grow') kullanılır."
      }
    ],
    expTR: "Tarlaya gitme amacını belirtmek için 'in order to + yalın fiil (V1)' ('in order to grow') yapısı kullanılır.",
    expEN: "Use 'in order to + base verb (V1)' ('in order to grow') to state the purpose of going to the field.",
    expUA: "Щоб вказати мету виходу в поле, використовуйте конструкцію 'in order to + початкове дієслово (V1)' ('in order to grow')."
  },
  {
    level: "A2",
    sentenceType: "CONTRAST",
    category: "Zıtlık ve Beklenmedik Durum (Although + Tam Cümle)",
    tr: "Mağaza uzak olmasına rağmen annem orada taze ekmek aldı.",
    ua: "Хоча́ магази́н був дале́ко, моя́ ма́ма купи́ла там сві́жий хліб.",
    uaPron: "hoÇA mahaZIN buv daLEko, moYA MAma kuPIla tam SVİjıy hlib",
    correctIndex: 4,
    options: [
      {
        en: "Although the store was far, but my mother bought fresh bread there.",
        pron: "oolDOU dı stoor vaz far, bat may MAdır boot freş bred deer",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "İngilizcede aynı cümlede hem 'Although' hem de 'but' bağlacı birlikte kullanılamaz."
      },
      {
        en: "Despite the store was far, my mother bought fresh bread there.",
        pron: "diSPAYT dı stoor vaz far, may MAdır boot freş bred deer",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' yalnızca isim grubu veya V-ing alır; arkasından tam cümle ('the store was far') gelirken 'Although' kullanılır."
      },
      {
        en: "Because the store was far, my mother bought fresh bread there.",
        pron: "biKOZ dı stoor vaz far, may MAdır boot freş bred deer",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Because' sebep bildirir; uzak olmasına rağmen alışveriş yapması beklenmedik bir zıtlık olduğu için 'Although' gerekir."
      },
      {
        en: "Although the store is far, my mother bought fresh bread there.",
        pron: "oolDOU dı stoor iz far, may MAdır boot freş bred deer",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle geçmiş zamanda ('bought') olduğu için yan cümle de geçmiş zamanda ('was') olmalıdır."
      },
      {
        en: "Although the store was far, my mother bought fresh bread there.",
        pron: "oolDOU dı stoor vaz far, may MAdır boot freş bred deer",
        tag: "Contrast (Although)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      }
    ],
    expTR: "Tam bir cümleyle (Özne + Fiil) zıtlık kurarken 'Although + Özne + Fiil' ('Although the store was far') kalıbı kullanılır ve ikinci cümleye 'but' eklenmez.",
    expEN: "Use 'Although + Subject + Verb' ('Although the store was far') to express contrast with a full clause, without adding 'but'.",
    expUA: "Для вираження контрасту повним реченням використовуйте 'Although + Підмет + Дієслово' ('Although the store was far') без 'but'."
  },
  {
    level: "A2",
    sentenceType: "CAUSE_EFFECT",
    category: "Sonuç Bildirme (so + Sonuç Cümlesi)",
    tr: "Anahtarını kaybetti, bu yüzden kapının önünde bekledi.",
    ua: "Він загуби́в свій ключ, тому́ чека́в пе́ред две́рима.",
    uaPron: "vin zahuBIV sviy klyuç, toMU çeKAV PEred DVErıma",
    correctIndex: 0,
    options: [
      {
        en: "He lost his key, so he waited in front of the door.",
        pron: "hii lost hiz kii, sou hii VEYtıd in frant ov dı door",
        tag: "Effect (so)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "He lost his key, because he waited in front of the door.",
        pron: "hii lost hiz kii, biKOZ hii VEYtıd in frant ov dı door",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Kapının önünde beklemesi' sebep değil sonuçtur; sonuç cümlesinin başına 'because' değil 'so' getirilmelidir."
      },
      {
        en: "He lost his key, because of he waited in front of the door.",
        pron: "hii lost hiz kii, biKOZ ov hii VEYtıd in frant ov dı door",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' hem sebep edatıdır hem de tam cümle ('he waited in front of the door') almaz; sonuç için 'so' kullanılır."
      },
      {
        en: "He lost his key, although he waited in front of the door.",
        pron: "hii lost hiz kii, oolDOU hii VEYtıd in frant ov dı door",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        en: "He lose his key, so he waited in front of the door.",
        pron: "hii luuz hiz kii, sou hii VEYtıd in frant ov dı door",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana olay geçmişte gerçekleştiği için ilk fiil de geçmiş zamanda ('lost') olmalıdır."
      }
    ],
    expTR: "İlk cümledeki durumun doğal sonucunu ikinci cümleye bağlarken virgülden sonra 'so' (bu yüzden) bağlacı kullanılır.",
    expEN: "Use 'so' after a comma to connect losing the key with the logical result of waiting outside.",
    expUA: "Використовуйте сполучник 'so' після коми, щоб поєднати втрату ключа з її логічним наслідком."
  },
  {
    level: "A2",
    sentenceType: "CONTRAST",
    category: "Zıtlık ve Beklenmedik Durum (Even though + Tam Cümle)",
    tr: "Saat geç olmasına rağmen öğrenciler ödevlerini bitirdi.",
    ua: "Хоча́ було́ пі́зно, у́чні закінчи́ли своє́ дома́шнє завда́ння.",
    uaPron: "hoÇA buLO PİZno, UÇni zakinÇIlı svoYE doMAŞnye zavDANnya",
    correctIndex: 1,
    options: [
      {
        en: "Even though it was late, but the students finished their homework.",
        pron: "İİvın dou it vaz leyt, bat dı STUUdınts Fİnişt deer HOUMvöörk",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "İngilizcede aynı cümlede hem 'Even though' hem de 'but' bağlacı birlikte kullanılamaz."
      },
      {
        en: "Even though it was late, the students finished their homework.",
        pron: "İİvın dou it vaz leyt, dı STUUdınts Fİnişt deer HOUMvöörk",
        tag: "Contrast (Even though)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "Despite it was late, the students finished their homework.",
        pron: "diSPAYT it vaz leyt, dı STUUdınts Fİnişt deer HOUMvöörk",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' yalnızca isim grubu veya V-ing alır; tam cümle ('it was late') ile 'Even though' kullanılır."
      },
      {
        en: "Because it was late, the students finished their homework.",
        pron: "biKOZ it vaz leyt, dı STUUdınts Fİnişt deer HOUMvöörk",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Because' sebep bildirir; saatin geç olmasına rağmen ödevi bitirmeleri beklenmedik bir zıtlık olduğu için 'Even though' gerekir."
      },
      {
        en: "Even though it is late, the students finished their homework.",
        pron: "İİvın dou it iz leyt, dı STUUdınts Fİnişt deer HOUMvöörk",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle geçmiş zamanda ('finished') olduğu için yan cümle de geçmiş zamanda ('was') olmalıdır."
      }
    ],
    expTR: "'Even though' (-e rağmen) güçlü bir zıtlığı tam bir cümleyle ('Even though it was late') bağlar ve devamında 'but' almaz.",
    expEN: "'Even though' introduces a strong contrast with a full clause ('Even though it was late') without adding 'but'.",
    expUA: "'Even though' вводить виразний контраст повним реченням ('Even though it was late') без вживання 'but'."
  },
  {
    level: "A2",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Tren çok hızlı hareket ettiği için pencereden dışarı baktık.",
    ua: "Ми диви́лися у вікно́, тому́ що по́їзд ру́хався ду́же шви́дко.",
    uaPron: "mı dıVIlısya u vikNO, toMU şço POyizd RUhavsya DUje ŞVIDko",
    correctIndex: 3,
    options: [
      {
        en: "We looked outside the window, so the train moved very fast.",
        pron: "vii lukt autSAYD dı VİNdou, sou dı treyn muuvd VEri fest",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Trenin çok hızlı hareket etmesi' dışarı bakmamızın sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "We looked outside the window because of the train moved very fast.",
        pron: "vii lukt autSAYD dı VİNdou biKOZ ov dı treyn muuvd VEri fest",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; arkasından tam cümle ('the train moved very fast') gelirken 'because' kullanılır."
      },
      {
        en: "We looked outside the window although the train moved very fast.",
        pron: "vii lukt autSAYD dı VİNdou oolDOU dı treyn muuvd VEri fest",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'because' gereklidir."
      },
      {
        en: "We looked outside the window because the train moved very fast.",
        pron: "vii lukt autSAYD dı VİNdou biKOZ dı treyn muuvd VEri fest",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "We look outside the window because the train moved very fast.",
        pron: "vii luk autSAYD dı VİNdou biKOZ dı treyn muuvd VEri fest",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Olay geçmişte gerçekleştiği için ana fiil de geçmiş zamanda ('looked') olmalıdır."
      }
    ],
    expTR: "Pencereden dışarı bakma nedenini tam bir cümleyle açıklamak için 'because + özne + fiil' ('because the train moved very fast') kalıbı kullanılır.",
    expEN: "Use 'because + subject + verb' ('because the train moved very fast') to explain why we looked outside.",
    expUA: "Щоб пояснити причину погляду у вікно повним реченням, вживайте 'because + підмет + дієслово' ('because the train moved very fast')."
  },
// ==========================================================================
  // A2 Seviyesi — Paket 7 (Sorular: 31 - 35 / 50)
  // ==========================================================================
  {
    level: "A2",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Mutfak sıcak olduğu için aşçı pencereyi açtı.",
    ua: "Ку́хар відчини́в вікно́, тому́ що на ку́хні було́ жа́рко.",
    uaPron: "KUhar vidçıNIV vikNO, toMU şço na KUHni buLO JARko",
    correctIndex: 4,
    options: [
      {
        en: "The chef opened the window, so the kitchen was hot.",
        pron: "dı şef OUpınd dı VİNdou, sou dı Kİçın vaz hat",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Mutfağın sıcak olması' pencereyi açmasının sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "The chef opened the window because of the kitchen was hot.",
        pron: "dı şef OUpınd dı VİNdou biKOZ ov dı Kİçın vaz hat",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; arkasından tam cümle ('the kitchen was hot') gelirken 'because' kullanılır."
      },
      {
        en: "The chef opened the window although the kitchen was hot.",
        pron: "dı şef OUpınd dı VİNdou oolDOU dı Kİçın vaz hat",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'because' gereklidir."
      },
      {
        en: "The chef open the window because the kitchen was hot.",
        pron: "dı şef OUpın dı VİNdou biKOZ dı Kİçın vaz hat",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Olay geçmişte gerçekleştiği için ana fiil de geçmiş zamanda ('opened') olmalıdır."
      },
      {
        en: "The chef opened the window because the kitchen was hot.",
        pron: "dı şef OUpınd dı VİNdou biKOZ dı Kİçın vaz hat",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      }
    ],
    expTR: "Pencereyi açma nedenini tam bir cümleyle açıklamak için 'because + özne + fiil' ('because the kitchen was hot') kalıbı kullanılır.",
    expEN: "Use 'because + subject + verb' ('because the kitchen was hot') to explain why the chef opened the window.",
    expUA: "Щоб пояснити причину відкриття вікна повним реченням, вживайте 'because + підмет + дієслово' ('because the kitchen was hot')."
  },
  {
    level: "A2",
    sentenceType: "CONTRAST",
    category: "Zıtlık ve Beklenmedik Durum (Although + Tam Cümle)",
    tr: "Müze kapalı olmasına rağmen turistler dışarıda fotoğraf çekti.",
    ua: "Хоча́ музе́й був зачи́нений, тури́сти фотографува́лися на́зовні.",
    uaPron: "hoÇA muZEY buv zaÇInenıy, tuRIStı fotohrafuVAlısya NAzovni",
    correctIndex: 1,
    options: [
      {
        en: "Although the museum was closed, but the tourists took photos outside.",
        pron: "oolDOU dı myuuZİİım vaz klouzd, bat dı TUristz tuk FOUtouz autSAYD",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "İngilizcede aynı cümlede hem 'Although' hem de 'but' bağlacı birlikte kullanılamaz."
      },
      {
        en: "Although the museum was closed, the tourists took photos outside.",
        pron: "oolDOU dı myuuZİİım vaz klouzd, dı TUristz tuk FOUtouz autSAYD",
        tag: "Contrast (Although)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "Despite the museum was closed, the tourists took photos outside.",
        pron: "diSPAYT dı myuuZİİım vaz klouzd, dı TUristz tuk FOUtouz autSAYD",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' yalnızca isim grubu veya V-ing alır; arkasından tam cümle ('the museum was closed') gelirken 'Although' kullanılır."
      },
      {
        en: "Because the museum was closed, the tourists took photos outside.",
        pron: "biKOZ dı myuuZİİım vaz klouzd, dı TUristz tuk FOUtouz autSAYD",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Because' sebep bildirir; müzenin kapalı olmasına rağmen fotoğraf çekmeleri beklenmedik bir zıtlık olduğu için 'Although' gerekir."
      },
      {
        en: "Although the museum is closed, the tourists took photos outside.",
        pron: "oolDOU dı myuuZİİım iz klouzd, dı TUristz tuk FOUtouz autSAYD",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle geçmiş zamanda ('took') olduğu için yan cümle de geçmiş zamanda ('was') olmalıdır."
      }
    ],
    expTR: "Tam bir cümleyle (Özne + Fiil) zıtlık kurarken 'Although + Özne + Fiil' ('Although the museum was closed') kalıbı kullanılır ve ikinci cümleye 'but' eklenmez.",
    expEN: "Use 'Although + Subject + Verb' ('Although the museum was closed') to express contrast with a full clause, without adding 'but'.",
    expUA: "Для вираження контрасту повним реченням використовуйте 'Although + Підмет + Дієслово' ('Although the museum was closed') без 'but'."
  },
  {
    level: "A2",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (in order to + Yalın Fiil V1)",
    tr: "Erkek kardeşim bir bisiklet satın almak amacıyla para biriktirdi.",
    ua: "Мій брат заоща́джував гро́ші, щоб купи́ти велосипе́д.",
    uaPron: "miy brat zaoŞÇAdjuval HROşi, şçob kuPItı velosıPED",
    correctIndex: 3,
    options: [
      {
        en: "My brother saved money so that buy a bicycle.",
        pron: "may BRAdır seyvd MAni sou det bay ı BAYsıkıl",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra doğrudan yalın fiil gelmez, mutlaka özne + fiil gerekir; yalın fiil için 'in order to' kullanılır."
      },
      {
        en: "My brother saved money in order to buying a bicycle.",
        pron: "may BRAdır seyvd MAni in ORdır tuu BAying ı BAYsıkıl",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' kalıbından sonra fiil '-ing' almaz, her zaman yalın halde ('buy') kalır."
      },
      {
        en: "My brother saved money for buy a bicycle.",
        pron: "may BRAdır seyvd MAni for bay ı BAYsıkıl",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for + V1' kullanılmaz; 'in order to + V1' ('in order to buy') gerekir."
      },
      {
        en: "My brother saved money in order to buy a bicycle.",
        pron: "may BRAdır seyvd MAni in ORdır tuu bay ı BAYsıkıl",
        tag: "Purpose (in order to)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "My brother saved money in order to bought a bicycle.",
        pron: "may BRAdır seyvd MAni in ORdır tuu boot ı BAYsıkıl",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' sonrasında fiil geçmiş zaman (V2) biçiminde çekimlenmez, yalın ('buy') kullanılır."
      }
    ],
    expTR: "Para biriktirme amacını belirtmek için 'in order to + yalın fiil (V1)' ('in order to buy') yapısı kullanılır.",
    expEN: "Use 'in order to + base verb (V1)' ('in order to buy') to state the purpose of saving money.",
    expUA: "Щоб вказати мету заощадження грошей, використовуйте конструкцію 'in order to + початкове дієслово (V1)' ('in order to buy')."
  },
  {
    level: "A2",
    sentenceType: "CONTRAST",
    category: "Zıtlık ve Beklenmedik Durum (Even though + Tam Cümle)",
    tr: "Çanta ağır olmasına rağmen teyzem onu yukarı taşıdı.",
    ua: "Хоча́ су́мка була́ важко́ю, моя́ ті́тка віднесла́ її́ наго́ру.",
    uaPron: "hoÇA SUMka buLA vajKOyu, moYA TİTka vidnesLA yiYİ naHOru",
    correctIndex: 0,
    options: [
      {
        en: "Even though the bag was heavy, my aunt carried it upstairs.",
        pron: "İİvın dou dı beg vaz HEvi, may ent KEridd it apSTEERZ",
        tag: "Contrast (Even though)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "Even though the bag was heavy, but my aunt carried it upstairs.",
        pron: "İİvın dou dı beg vaz HEvi, bat may ent KEridd it apSTEERZ",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "İngilizcede aynı cümlede hem 'Even though' hem de 'but' bağlacı birlikte kullanılamaz."
      },
      {
        en: "Despite the bag was heavy, my aunt carried it upstairs.",
        pron: "diSPAYT dı beg vaz HEvi, may ent KEridd it apSTEERZ",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' yalnızca isim grubu veya V-ing alır; tam cümle ('the bag was heavy') ile 'Even though' kullanılır."
      },
      {
        en: "Because the bag was heavy, my aunt carried it upstairs.",
        pron: "biKOZ dı beg vaz HEvi, may ent KEridd it apSTEERZ",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Because' sebep bildirir; çantanın ağır olmasına rağmen yukarı taşınması beklenmedik bir zıtlık olduğu için 'Even though' gerekir."
      },
      {
        en: "Even though the bag is heavy, my aunt carried it upstairs.",
        pron: "İİvın dou dı beg iz HEvi, may ent KEridd it apSTEERZ",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle geçmiş zamanda ('carried') olduğu için yan cümle de geçmiş zamanda ('was') olmalıdır."
      }
    ],
    expTR: "'Even though' (-e rağmen) güçlü bir zıtlığı tam bir cümleyle ('Even though the bag was heavy') bağlar ve devamında 'but' almaz.",
    expEN: "'Even though' introduces a strong contrast with a full clause ('Even though the bag was heavy') without adding 'but'.",
    expUA: "'Even though' вводить виразний контраст повним реченням ('Even though the bag was heavy') без вживання 'but'."
  },
  {
    level: "A2",
    sentenceType: "CAUSE_EFFECT",
    category: "Sonuç Bildirme (so + Sonuç Cümlesi)",
    tr: "Otobüs gecikti, bu yüzden işçiler taksiye bindi.",
    ua: "Авто́бус запізни́вся, тому́ працівники́ сі́ли в таксі́.",
    uaPron: "avTObus zapizNIVsya, toMU pratsivnıKI Sİlı v takSİ",
    correctIndex: 2,
    options: [
      {
        en: "The bus was late, because the workers took a taxi.",
        pron: "dı bas vaz leyt, biKOZ dı VÖÖRkerz tuk ı TEKsi",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'İşçilerin taksiye binmesi' sebep değil sonuçtur; sonuç cümlesinin başına 'because' değil 'so' getirilmelidir."
      },
      {
        en: "The bus was late, because of the workers took a taxi.",
        pron: "dı bas vaz leyt, biKOZ ov dı VÖÖRkerz tuk ı TEKsi",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' hem sebep edatıdır hem de tam cümle ('the workers took a taxi') almaz; sonuç için 'so' kullanılır."
      },
      {
        en: "The bus was late, so the workers took a taxi.",
        pron: "dı bas vaz leyt, sou dı VÖÖRkerz tuk ı TEKsi",
        tag: "Effect (so)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "The bus was late, although the workers took a taxi.",
        pron: "dı bas vaz leyt, oolDOU dı VÖÖRkerz tuk ı TEKsi",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        en: "The bus is late, so the workers took a taxi.",
        pron: "dı bas iz leyt, sou dı VÖÖRkerz tuk ı TEKsi",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana olay geçmişte gerçekleştiği için ilk cümledeki fiil de geçmiş zamanda ('was') olmalıdır."
      }
    ],
    expTR: "İlk cümledeki gecikmenin doğal sonucunu ikinci cümleye bağlarken virgülden sonra 'so' (bu yüzden) bağlacı kullanılır.",
    expEN: "Use 'so' after a comma to connect the late bus with the logical result of taking a taxi.",
    expUA: "Використовуйте сполучник 'so' після коми, щоб поєднати запізнення автобуса з його логічним наслідком."
  },
// ==========================================================================
  // A2 Seviyesi — Paket 8 (Sorular: 36 - 40 / 50)
  // ==========================================================================
  {
    level: "A2",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (in order to + Yalın Fiil V1)",
    tr: "Sekreter müdüre bir mesaj bırakmak amacıyla ofise girdi.",
    ua: "Секрета́рка увійшла́ до о́фісу, щоб зали́шити повідо́млення для ме́неджера.",
    uaPron: "sekreTARka uviyŞLA do Ofisu, şçob zaLIşıtı poviDOMlennya dlya MEnejera",
    correctIndex: 1,
    options: [
      {
        en: "The secretary entered the office so that leave a message for the manager.",
        pron: "dı SEKriteri ENtırd di Ofis sou det liiv ı MEsıc for dı MEnıcır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra doğrudan yalın fiil gelmez, mutlaka özne + fiil gerekir; yalın fiil için 'in order to' kullanılır."
      },
      {
        en: "The secretary entered the office in order to leave a message for the manager.",
        pron: "dı SEKriteri ENtırd di Ofis in ORdır tuu liiv ı MEsıc for dı MEnıcır",
        tag: "Purpose (in order to)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "The secretary entered the office in order to leaving a message for the manager.",
        pron: "dı SEKriteri ENtırd di Ofis in ORdır tuu Lİİving ı MEsıc for dı MEnıcır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' kalıbından sonra fiil '-ing' almaz, her zaman yalın halde ('leave') kalır."
      },
      {
        en: "The secretary entered the office for leave a message for the manager.",
        pron: "dı SEKriteri ENtırd di Ofis for liiv ı MEsıc for dı MEnıcır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for + V1' kullanılmaz; 'in order to + V1' ('in order to leave') gerekir."
      },
      {
        en: "The secretary entered the office in order to left a message for the manager.",
        pron: "dı SEKriteri ENtırd di Ofis in ORdır tuu left ı MEsıc for dı MEnıcır",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' sonrasında fiil geçmiş zaman (V2) biçiminde çekimlenmez, yalın ('leave') kullanılır."
      }
    ],
    expTR: "Ofise girme amacını belirtmek için 'in order to + yalın fiil (V1)' ('in order to leave') yapısı kullanılır.",
    expEN: "Use 'in order to + base verb (V1)' ('in order to leave') to state the purpose of entering the office.",
    expUA: "Щоб вказати мету входу до офісу, використовуйте конструкцію 'in order to + початкове дієслово (V1)' ('in order to leave')."
  },
  {
    level: "A2",
    sentenceType: "CONTRAST",
    category: "Zıtlık ve Beklenmedik Durum (Although + Tam Cümle)",
    tr: "Hava soğuk olmasına rağmen çocuklar bahçede futbol oynadı.",
    ua: "Хоча́ пого́да була́ холо́дною, ді́ти гра́ли у футбо́л у дворі́.",
    uaPron: "hoÇA poHOda buLA hoLODnoyu, Dİtı HRAly u futBOL u dvoRİ",
    correctIndex: 3,
    options: [
      {
        en: "Although the weather was cold, but the children played soccer in the yard.",
        pron: "oolDOU dı VEdır vaz kould, bat dı ÇİLdrın pleyd SAkır in dı yaard",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "İngilizcede aynı cümlede hem 'Although' hem de 'but' bağlacı birlikte kullanılamaz."
      },
      {
        en: "Despite the weather was cold, the children played soccer in the yard.",
        pron: "diSPAYT dı VEdır vaz kould, dı ÇİLdrın pleyd SAkır in dı yaard",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' yalnızca isim grubu veya V-ing alır; arkasından tam cümle ('the weather was cold') gelirken 'Although' kullanılır."
      },
      {
        en: "Because the weather was cold, the children played soccer in the yard.",
        pron: "biKOZ dı VEdır vaz kould, dı ÇİLdrın pleyd SAkır in dı yaard",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Because' sebep bildirir; soğuk havaya rağmen dışarıda oynamaları beklenmedik bir zıtlık olduğu için 'Although' gerekir."
      },
      {
        en: "Although the weather was cold, the children played soccer in the yard.",
        pron: "oolDOU dı VEdır vaz kould, dı ÇİLdrın pleyd SAkır in dı yaard",
        tag: "Contrast (Although)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "Although the weather is cold, the children played soccer in the yard.",
        pron: "oolDOU dı VEdır iz kould, dı ÇİLdrın pleyd SAkır in dı yaard",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle geçmiş zamanda ('played') olduğu için yan cümle de geçmiş zamanda ('was') olmalıdır."
      }
    ],
    expTR: "Tam bir cümleyle (Özne + Fiil) zıtlık kurarken 'Although + Özne + Fiil' ('Although the weather was cold') kalıbı kullanılır ve ikinci cümleye 'but' eklenmez.",
    expEN: "Use 'Although + Subject + Verb' ('Although the weather was cold') to show contrast with a full clause, without adding 'but'.",
    expUA: "Для вираження контрасту повним реченням використовуйте 'Although + Підмет + Дієслово' ('Although the weather was cold') без 'but'."
  },
  {
    level: "A2",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Büyükbabam gazetesini bulamadığı için yeni gözlüklerini taktı.",
    ua: "Мій діду́сь одягну́в свої́ нові́ окуля́ри, тому́ що не міг знайти́ свою́ газе́ту.",
    uaPron: "miy diDUS odyahNUV svoYİ noVİ okuLYArı, toMU şço ne mih znayTI svoYU haZEtu",
    correctIndex: 0,
    options: [
      {
        en: "My grandfather wore his new glasses because he couldn't find his newspaper.",
        pron: "may GRENDfaadır voor hiz nuu GLEsız biKOZ hii KUdınt faynd hiz NUUZpeypır",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "My grandfather wore his new glasses, so he couldn't find his newspaper.",
        pron: "may GRENDfaadır voor hiz nuu GLEsız, sou hii KUdınt faynd hiz NUUZpeypır",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Gazetesini bulamaması' gözlük takmasının sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "My grandfather wore his new glasses because of he couldn't find his newspaper.",
        pron: "may GRENDfaadır voor hiz nuu GLEsız biKOZ ov hii KUdınt faynd hiz NUUZpeypır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; arkasından tam cümle ('he couldn't find his newspaper') gelirken 'because' kullanılır."
      },
      {
        en: "My grandfather wore his new glasses although he couldn't find his newspaper.",
        pron: "may GRENDfaadır voor hiz nuu GLEsız oolDOU hii KUdınt faynd hiz NUUZpeypır",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'because' gereklidir."
      },
      {
        en: "My grandfather wear his new glasses because he couldn't find his newspaper.",
        pron: "may GRENDfaadır veer hiz nuu GLEsız biKOZ hii KUdınt faynd hiz NUUZpeypır",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Olay geçmişte gerçekleştiği için ana fiil de geçmiş zamanda ('wore') olmalıdır."
      }
    ],
    expTR: "Yeni gözlüklerini takma nedenini tam bir cümleyle açıklamak için 'because + özne + fiil' ('because he couldn't find his newspaper') kalıbı kullanılır.",
    expEN: "Use 'because + subject + verb' ('because he couldn't find his newspaper') to explain why he wore his new glasses.",
    expUA: "Щоб пояснити причину того, чому він одягнув окуляри, повним реченням, вживайте 'because + підмет + дієслово' ('because he couldn't find his newspaper')."
  },
  {
    level: "A2",
    sentenceType: "CONTRAST",
    category: "Zıtlık ve Beklenmedik Durum (Even though + Tam Cümle)",
    tr: "Biletler pahalı olmasına rağmen herkes konseri beğendi.",
    ua: "Хоча́ квитки́ бу́ли дороги́ми, усі́м сподо́бався конце́рт.",
    uaPron: "hoÇA kvıtKI buLI doroHImı, uSİM spoDObavsya konTSERT",
    correctIndex: 4,
    options: [
      {
        en: "Even though the tickets were expensive, but everybody enjoyed the concert.",
        pron: "İİvın dou dı Tİkıts vöör iksPENsiv, bat EVribadi inCOYD dı KANsırt",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "İngilizcede aynı cümlede hem 'Even though' hem de 'but' bağlacı birlikte kullanılamaz."
      },
      {
        en: "Despite the tickets were expensive, everybody enjoyed the concert.",
        pron: "diSPAYT dı Tİkıts vöör iksPENsiv, EVribadi inCOYD dı KANsırt",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' yalnızca isim grubu veya V-ing alır; tam cümle ('the tickets were expensive') ile 'Even though' kullanılır."
      },
      {
        en: "Because the tickets were expensive, everybody enjoyed the concert.",
        pron: "biKOZ dı Tİkıts vöör iksPENsiv, EVribadi inCOYD dı KANsırt",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Because' sebep bildirir; biletlerin pahalı olmasına rağmen konserin beğenilmesi beklenmedik bir zıtlık olduğu için 'Even though' gerekir."
      },
      {
        en: "Even though the tickets are expensive, everybody enjoyed the concert.",
        pron: "İİvın dou dı Tİkıts aar iksPENsiv, EVribadi inCOYD dı KANsırt",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle geçmiş zamanda ('enjoyed') olduğu için yan cümle de geçmiş zamanda ('were') olmalıdır."
      },
      {
        en: "Even though the tickets were expensive, everybody enjoyed the concert.",
        pron: "İİvın dou dı Tİkıts vöör iksPENsiv, EVribadi inCOYD dı KANsırt",
        tag: "Contrast (Even though)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      }
    ],
    expTR: "'Even though' (-e rağmen) güçlü bir zıtlığı tam bir cümleyle ('Even though the tickets were expensive') bağlar ve devamında 'but' almaz.",
    expEN: "'Even though' introduces a strong contrast with a full clause ('Even though the tickets were expensive') without adding 'but'.",
    expUA: "'Even though' вводить виразний контраст повним реченням ('Even though the tickets were expensive') без вживання 'but'."
  },
  {
    level: "A2",
    sentenceType: "CAUSE_EFFECT",
    category: "Sonuç Bildirme (so + Sonuç Cümlesi)",
    tr: "Asansör bozuktu, bu yüzden komşumuz merdivenleri kullandı.",
    ua: "Ліфт був злама́ний, тому́ наш сусі́д скориста́вся схо́дами.",
    uaPron: "lift buv ZLAmanıy, toMU naş suSİD skorısTAVsya SHOdamı",
    correctIndex: 2,
    options: [
      {
        en: "The elevator was broken, because our neighbor used the stairs.",
        pron: "di ELıveytır vaz BROUkın, biKOZ aur NEYbır yuuzd dı steerz",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Komşumuzun merdivenleri kullanması' sebep değil sonuçtur; sonuç cümlesinin başına 'because' değil 'so' getirilmelidir."
      },
      {
        en: "The elevator was broken, because of our neighbor used the stairs.",
        pron: "di ELıveytır vaz BROUkın, biKOZ ov aur NEYbır yuuzd dı steerz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' hem sebep edatıdır hem de tam cümle ('our neighbor used the stairs') almaz; sonuç için 'so' kullanılır."
      },
      {
        en: "The elevator was broken, so our neighbor used the stairs.",
        pron: "di ELıveytır vaz BROUkın, sou aur NEYbır yuuzd dı steerz",
        tag: "Effect (so)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "The elevator was broken, although our neighbor used the stairs.",
        pron: "di ELıveytır vaz BROUkın, oolDOU aur NEYbır yuuzd dı steerz",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        en: "The elevator is broken, so our neighbor used the stairs.",
        pron: "di ELıveytır iz BROUkın, sou aur NEYbır yuuzd dı steerz",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana olay geçmişte yaşandığı için ilk cümledeki fiil de geçmiş zamanda ('was') olmalıdır."
      }
    ],
    expTR: "İlk cümledeki durumun doğal sonucunu ikinci cümleye bağlarken virgülden sonra 'so' (bu yüzden) bağlacı kullanılır.",
    expEN: "Use 'so' after a comma to connect the broken elevator with the logical result of using the stairs.",
    expUA: "Використовуйте сполучник 'so' після коми, щоб поєднати поломку ліфта з її логічним наслідком."
  },
// ==========================================================================
  // A2 Seviyesi — Paket 9 (Sorular: 41 - 45 / 50)
  // ==========================================================================
  {
    level: "A2",
    sentenceType: "CONTRAST",
    category: "Zıtlık ve Beklenmedik Durum (Although + Tam Cümle)",
    tr: "Otel gürültülü olmasına rağmen anne babam iyi uyudu.",
    ua: "Хоча́ в готе́лі було́ шу́мно, мої́ батьки́ до́бре спа́ли.",
    uaPron: "hoÇA v hoTEli buLO ŞUMno, moYİ batKI DOBre SPAlı",
    correctIndex: 3,
    options: [
      {
        en: "Although the hotel was noisy, but my parents slept well.",
        pron: "oolDOU dı houTEL vaz NOYzi, bat may PErınts slept vel",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "İngilizcede aynı cümlede hem 'Although' hem de 'but' bağlacı birlikte kullanılamaz."
      },
      {
        en: "Despite the hotel was noisy, my parents slept well.",
        pron: "diSPAYT dı houTEL vaz NOYzi, may PErınts slept vel",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' yalnızca isim grubu veya V-ing alır; arkasından tam cümle ('the hotel was noisy') gelirken 'Although' kullanılır."
      },
      {
        en: "Because the hotel was noisy, my parents slept well.",
        pron: "biKOZ dı houTEL vaz NOYzi, may PErınts slept vel",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Because' sebep bildirir; gürültüye rağmen iyi uyumaları beklenmedik bir zıtlık olduğu için 'Although' gerekir."
      },
      {
        en: "Although the hotel was noisy, my parents slept well.",
        pron: "oolDOU dı houTEL vaz NOYzi, may PErınts slept vel",
        tag: "Contrast (Although)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "Although the hotel is noisy, my parents slept well.",
        pron: "oolDOU dı houTEL iz NOYzi, may PErınts slept vel",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle geçmiş zamanda ('slept') olduğu için yan cümle de geçmiş zamanda ('was') olmalıdır."
      }
    ],
    expTR: "Tam bir cümleyle (Özne + Fiil) zıtlık kurarken 'Although + Özne + Fiil' ('Although the hotel was noisy') kalıbı kullanılır ve ikinci cümleye 'but' eklenmez.",
    expEN: "Use 'Although + Subject + Verb' ('Although the hotel was noisy') to show contrast with a full clause, without adding 'but'.",
    expUA: "Для вираження контрасту повним реченням використовуйте 'Although + Підмет + Дієслово' ('Although the hotel was noisy') без 'but'."
  },
  {
    level: "A2",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (in order to + Yalın Fiil V1)",
    tr: "Öğrenci yeni kelimeleri yazmak amacıyla defterini açtı.",
    ua: "Уче́ниця відкри́ла свій зо́шит, щоб записа́ти нові́ слова́.",
    uaPron: "uÇEnıtsya vidKRIla sviy ZOşıt, şçob zapıSAtı noVİ sloVA",
    correctIndex: 0,
    options: [
      {
        en: "The student opened her notebook in order to write the new words.",
        pron: "dı STUUdınt OUpınd höör NOUTbuk in ORdır tuu rayt dı nuu vöördz",
        tag: "Purpose (in order to)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "The student opened her notebook so that write the new words.",
        pron: "dı STUUdınt OUpınd höör NOUTbuk sou det rayt dı nuu vöördz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra doğrudan yalın fiil gelmez, mutlaka özne + fiil gerekir; yalın fiil için 'in order to' kullanılır."
      },
      {
        en: "The student opened her notebook in order to writing the new words.",
        pron: "dı STUUdınt OUpınd höör NOUTbuk in ORdır tuu RAYting dı nuu vöördz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' kalıbından sonra fiil '-ing' almaz, her zaman yalın halde ('write') kalır."
      },
      {
        en: "The student opened her notebook for write the new words.",
        pron: "dı STUUdınt OUpınd höör NOUTbuk for rayt dı nuu vöördz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for + V1' kullanılmaz; 'in order to + V1' ('in order to write') gerekir."
      },
      {
        en: "The student opened her notebook in order to wrote the new words.",
        pron: "dı STUUdınt OUpınd höör NOUTbuk in ORdır tuu rout dı nuu vöördz",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' sonrasında fiil geçmiş zaman (V2) biçiminde çekimlenmez, yalın ('write') kullanılır."
      }
    ],
    expTR: "Defteri açma amacını belirtmek için 'in order to + yalın fiil (V1)' ('in order to write') yapısı kullanılır.",
    expEN: "Use 'in order to + base verb (V1)' ('in order to write') to state the purpose of opening the notebook.",
    expUA: "Щоб вказати мету відкриття зошита, використовуйте конструкцію 'in order to + початкове дієслово (V1)' ('in order to write')."
  },
  {
    level: "A2",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Kış erken geldiği için amcam sıcak bir palto satın aldı.",
    ua: "Мій дя́дько купи́в те́пле пальто́, тому́ що зима́ прийшла́ ра́но.",
    uaPron: "miy DYADko kuPIV TEPle palTO, toMU şço zıMA prıyŞLA RAno",
    correctIndex: 4,
    options: [
      {
        en: "My uncle bought a warm coat, so winter arrived early.",
        pron: "may ANkıl boot ı voorm kout, sou VİNtır ıRAYVD ÖÖRli",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Kışın erken gelmesi' palto satın almasının sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "My uncle bought a warm coat because of winter arrived early.",
        pron: "may ANkıl boot ı voorm kout biKOZ ov VİNtır ıRAYVD ÖÖRli",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; arkasından tam cümle ('winter arrived early') gelirken 'because' kullanılır."
      },
      {
        en: "My uncle bought a warm coat although winter arrived early.",
        pron: "may ANkıl boot ı voorm kout oolDOU VİNtır ıRAYVD ÖÖRli",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'because' gereklidir."
      },
      {
        en: "My uncle buy a warm coat because winter arrived early.",
        pron: "may ANkıl bay ı voorm kout biKOZ VİNtır ıRAYVD ÖÖRli",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Olay geçmişte gerçekleştiği için ana fiil de geçmiş zamanda ('bought') olmalıdır."
      },
      {
        en: "My uncle bought a warm coat because winter arrived early.",
        pron: "may ANkıl boot ı voorm kout biKOZ VİNtır ıRAYVD ÖÖRli",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      }
    ],
    expTR: "Sıcak bir palto alma nedenini tam bir cümleyle açıklamak için 'because + özne + fiil' ('because winter arrived early') kalıbı kullanılır.",
    expEN: "Use 'because + subject + verb' ('because winter arrived early') to explain why he bought a warm coat.",
    expUA: "Щоб пояснити причину покупки теплого пальта повним реченням, вживайте 'because + підмет + дієслово' ('because winter arrived early')."
  },
  {
    level: "A2",
    sentenceType: "CONTRAST",
    category: "Zıtlık ve Beklenmedik Durum (Even though + Tam Cümle)",
    tr: "Çorba tuzlu olmasına rağmen aç çocuk kâsesini bitirdi.",
    ua: "Хоча́ суп був соло́ним, голо́дний хло́пчик дої́в свою́ тарі́лку.",
    uaPron: "hoÇA sup buv soLOnım, hoLODnıy HLOPçık doYİV svoYU taRİLku",
    correctIndex: 1,
    options: [
      {
        en: "Even though the soup was salty, but the hungry boy finished his bowl.",
        pron: "İİvın dou dı suup vaz SOOLti, bat dı HANGgri boy Fİnişt hiz boul",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "İngilizcede aynı cümlede hem 'Even though' hem de 'but' bağlacı birlikte kullanılamaz."
      },
      {
        en: "Even though the soup was salty, the hungry boy finished his bowl.",
        pron: "İİvın dou dı suup vaz SOOLti, dı HANGgri boy Fİnişt hiz boul",
        tag: "Contrast (Even though)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "Despite the soup was salty, the hungry boy finished his bowl.",
        pron: "diSPAYT dı suup vaz SOOLti, dı HANGgri boy Fİnişt hiz boul",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' yalnızca isim grubu veya V-ing alır; tam cümle ('the soup was salty') ile 'Even though' kullanılır."
      },
      {
        en: "Because the soup was salty, the hungry boy finished his bowl.",
        pron: "biKOZ dı suup vaz SOOLti, dı HANGgri boy Fİnişt hiz boul",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Because' sebep bildirir; çorbanın tuzlu olmasına rağmen bitirilmesi beklenmedik bir zıtlık olduğu için 'Even though' gerekir."
      },
      {
        en: "Even though the soup is salty, the hungry boy finished his bowl.",
        pron: "İİvın dou dı suup iz SOOLti, dı HANGgri boy Fİnişt hiz boul",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle geçmiş zamanda ('finished') olduğu için yan cümle de geçmiş zamanda ('was') olmalıdır."
      }
    ],
    expTR: "'Even though' (-e rağmen) güçlü bir zıtlığı tam bir cümleyle ('Even though the soup was salty') bağlar ve devamında 'but' almaz.",
    expEN: "'Even though' introduces a strong contrast with a full clause ('Even though the soup was salty') without adding 'but'.",
    expUA: "'Even though' вводить виразний контраст повним реченням ('Even though the soup was salty') без вживання 'but'."
  },
  {
    level: "A2",
    sentenceType: "CAUSE_EFFECT",
    category: "Sonuç Bildirme (so + Sonuç Cümlesi)",
    tr: "Köprü kapalıydı, bu yüzden otobüs şoförü başka bir yoldan gitti.",
    ua: "Міст був закри́тий, тому́ воді́й авто́буса пої́хав і́ншою доро́гою.",
    uaPron: "mist buv zakRItıy, toMU voDİY avTObusa poYİhav İNşoyu doROhoyu",
    correctIndex: 2,
    options: [
      {
        en: "The bridge was closed, because the bus driver took another road.",
        pron: "dı bric vaz klouzd, biKOZ dı bas DRAYvır tuk ıNAdır roud",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Şoförün başka bir yoldan gitmesi' sebep değil sonuçtur; sonuç cümlesinin başına 'because' değil 'so' getirilmelidir."
      },
      {
        en: "The bridge was closed, because of the bus driver took another road.",
        pron: "dı bric vaz klouzd, biKOZ ov dı bas DRAYvır tuk ıNAdır roud",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' hem sebep edatıdır hem de tam cümle ('the bus driver took another road') almaz; sonuç için 'so' kullanılır."
      },
      {
        en: "The bridge was closed, so the bus driver took another road.",
        pron: "dı bric vaz klouzd, sou dı bas DRAYvır tuk ıNAdır roud",
        tag: "Effect (so)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "The bridge was closed, although the bus driver took another road.",
        pron: "dı bric vaz klouzd, oolDOU dı bas DRAYvır tuk ıNAdır roud",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        en: "The bridge is closed, so the bus driver took another road.",
        pron: "dı bric iz klouzd, sou dı bas DRAYvır tuk ıNAdır roud",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana olay geçmişte gerçekleştiği için ilk cümledeki fiil de geçmiş zamanda ('was') olmalıdır."
      }
    ],
    expTR: "İlk cümledeki kapalı köprü durumunun doğal sonucunu ikinci cümleye bağlarken virgülden sonra 'so' (bu yüzden) bağlacı kullanılır.",
    expEN: "Use 'so' after a comma to connect the closed bridge with the logical result of taking another road.",
    expUA: "Використовуйте сполучник 'so' після коми, щоб поєднати закриття мосту з його логічним наслідком."
  },
// ==========================================================================
  // A2 Seviyesi — Paket 10 (Sorular: 46 - 50 / 50 — A2 TAMAMLANDI!)
  // ==========================================================================
  {
    level: "A2",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (in order to + Yalın Fiil V1)",
    tr: "Kız kardeşim yeni mesajını okumak amacıyla telefonunu kontrol etti.",
    ua: "Моя́ сестра́ переві́рила свій телефо́н, щоб прочита́ти нове́ повідо́млення.",
    uaPron: "moYA sesTRA pereVİrıla sviy teleFON, şçob proçıTAtı noVE poviDOMlennya",
    correctIndex: 1,
    options: [
      {
        en: "My sister checked her phone so that read her new message.",
        pron: "may SİStır çekt höör foun sou det riid höör nuu MEsıc",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra doğrudan yalın fiil gelmez, mutlaka özne + fiil gerekir; yalın fiil için 'in order to' kullanılır."
      },
      {
        en: "My sister checked her phone in order to read her new message.",
        pron: "may SİStır çekt höör foun in ORdır tuu riid höör nuu MEsıc",
        tag: "Purpose (in order to)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "My sister checked her phone in order to reading her new message.",
        pron: "may SİStır çekt höör foun in ORdır tuu Rİİding höör nuu MEsıc",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' kalıbından sonra fiil '-ing' almaz, her zaman yalın halde ('read') kalır."
      },
      {
        en: "My sister checked her phone for read her new message.",
        pron: "may SİStır çekt höör foun for riid höör nuu MEsıc",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille amaç belirtirken 'for + V1' kullanılmaz; 'in order to + V1' ('in order to read') gerekir."
      },
      {
        en: "My sister checked her phone in order to reads her new message.",
        pron: "may SİStır çekt höör foun in ORdır tuu riidz höör nuu MEsıc",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' sonrasında fiil '-s' takısı almaz, yalın ('read') kullanılır."
      }
    ],
    expTR: "Telefonunu kontrol etme amacını belirtmek için 'in order to + yalın fiil (V1)' ('in order to read') yapısı kullanılır.",
    expEN: "Use 'in order to + base verb (V1)' ('in order to read') to state the purpose of checking her phone.",
    expUA: "Щоб вказати мету перевірки телефону, використовуйте конструкцію 'in order to + початкове дієслово (V1)' ('in order to read')."
  },
  {
    level: "A2",
    sentenceType: "CONTRAST",
    category: "Zıtlık ve Beklenmedik Durum (Although + Tam Cümle)",
    tr: "Otobüs durağı uzak olmasına rağmen arkadaşım oraya yürüdü.",
    ua: "Хоча́ авто́бусна зупи́нка була́ дале́ко, мій друг пішо́в туди́ пі́шки.",
    uaPron: "hoÇA avTObusna zuPINka buLA daLEko, miy druh piŞOV tuDI PİŞkı",
    correctIndex: 4,
    options: [
      {
        en: "Although the bus stop was far, but my friend walked there.",
        pron: "oolDOU dı bas stap vaz far, bat may frend vookt deer",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "İngilizcede aynı cümlede hem 'Although' hem de 'but' bağlacı birlikte kullanılamaz."
      },
      {
        en: "Despite the bus stop was far, my friend walked there.",
        pron: "diSPAYT dı bas stap vaz far, may frend vookt deer",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' yalnızca isim grubu veya V-ing alır; arkasından tam cümle ('the bus stop was far') gelirken 'Although' kullanılır."
      },
      {
        en: "Because the bus stop was far, my friend walked there.",
        pron: "biKOZ dı bas stap vaz far, may frend vookt deer",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Because' sebep bildirir; uzak olmasına rağmen yürümesi beklenmedik bir zıtlık olduğu için 'Although' gerekir."
      },
      {
        en: "Although the bus stop is far, my friend walked there.",
        pron: "oolDOU dı bas stap iz far, may frend vookt deer",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle geçmiş zamanda ('walked') olduğu için yan cümle de geçmiş zamanda ('was') olmalıdır."
      },
      {
        en: "Although the bus stop was far, my friend walked there.",
        pron: "oolDOU dı bas stap vaz far, may frend vookt deer",
        tag: "Contrast (Although)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      }
    ],
    expTR: "Tam bir cümleyle (Özne + Fiil) zıtlık kurarken 'Although + Özne + Fiil' ('Although the bus stop was far') kalıbı kullanılır ve ikinci cümleye 'but' eklenmez.",
    expEN: "Use 'Although + Subject + Verb' ('Although the bus stop was far') to show contrast with a full clause, without adding 'but'.",
    expUA: "Для вираження контрасту повним реченням використовуйте 'Although + Підмет + Дієслово' ('Although the bus stop was far') без 'but'."
  },
  {
    level: "A2",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because + Tam Cümle)",
    tr: "Hava soğuk olduğu için misafir sıcak çay istedi.",
    ua: "Гість попроси́в гаря́чого ча́ю, тому́ що пого́да була́ холо́дною.",
    uaPron: "hist poproSIV haRYAçoho ÇAyu, toMU şço poHOda buLA hoLODnoyu",
    correctIndex: 0,
    options: [
      {
        en: "The guest asked for hot tea because the weather was cold.",
        pron: "dı gest askt for hat tii biKOZ dı VEdır vaz kould",
        tag: "Cause (because)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "The guest asked for hot tea, so the weather was cold.",
        pron: "dı gest askt for hat tii, sou dı VEdır vaz kould",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Havanın soğuk olması' sıcak çay istemesinin sebebidir; sonuç bildiren 'so' yerine sebep bildiren 'because' kullanılmalıdır."
      },
      {
        en: "The guest asked for hot tea because of the weather was cold.",
        pron: "dı gest askt for hat tii biKOZ ov dı VEdır vaz kould",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' yalnızca isim grubu alır; arkasından tam cümle ('the weather was cold') gelirken 'because' kullanılır."
      },
      {
        en: "The guest asked for hot tea although the weather was cold.",
        pron: "dı gest askt for hat tii oolDOU dı VEdır vaz kould",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'because' gereklidir."
      },
      {
        en: "The guest ask for hot tea because the weather was cold.",
        pron: "dı gest ask for hat tii biKOZ dı VEdır vaz kould",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Olay geçmişte gerçekleştiği için ana fiil de geçmiş zamanda ('asked') olmalıdır."
      }
    ],
    expTR: "Sıcak çay isteme nedenini tam bir cümleyle açıklamak için 'because + özne + fiil' ('because the weather was cold') kalıbı kullanılır.",
    expEN: "Use 'because + subject + verb' ('because the weather was cold') to explain why the guest asked for hot tea.",
    expUA: "Щоб пояснити причину прохання про гарячий чай повним реченням, вживайте 'because + підмет + дієслово' ('because the weather was cold')."
  },
  {
    level: "A2",
    sentenceType: "CONTRAST",
    category: "Zıtlık ve Beklenmedik Durum (Even though + Tam Cümle)",
    tr: "Parti geç bitmesine rağmen kimse eve gitmedi.",
    ua: "Хоча́ вечі́рка закінчи́лася пі́зно, ніхто́ не пішо́в додо́му.",
    uaPron: "hoÇA veÇİRka zakinÇIlasya PİZno, nihTO ne piŞOV doDOmu",
    correctIndex: 2,
    options: [
      {
        en: "Even though the party ended late, but nobody went home.",
        pron: "İİvın dou dı PARti ENdıd leyt, bat NOUbadi vent houm",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "İngilizcede aynı cümlede hem 'Even though' hem de 'but' bağlacı birlikte kullanılamaz."
      },
      {
        en: "Despite the party ended late, nobody went home.",
        pron: "diSPAYT dı PARti ENdıd leyt, NOUbadi vent houm",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' yalnızca isim grubu veya V-ing alır; tam cümle ('the party ended late') ile 'Even though' kullanılır."
      },
      {
        en: "Even though the party ended late, nobody went home.",
        pron: "İİvın dou dı PARti ENdıd leyt, NOUbadi vent houm",
        tag: "Contrast (Even though)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "Because the party ended late, nobody went home.",
        pron: "biKOZ dı PARti ENdıd leyt, NOUbadi vent houm",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Because' sebep bildirir; partinin geç bitmesine rağmen kimsenin gitmemesi beklenmedik bir zıtlık olduğu için 'Even though' gerekir."
      },
      {
        en: "Even though the party ends late, nobody went home.",
        pron: "İİvın dou dı PARti endz leyt, NOUbadi vent houm",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle geçmiş zamanda ('went') olduğu için yan cümle de geçmiş zamanda ('ended') olmalıdır."
      }
    ],
    expTR: "'Even though' (-e rağmen) güçlü bir zıtlığı tam bir cümleyle ('Even though the party ended late') bağlar ve devamında 'but' almaz.",
    expEN: "'Even though' introduces a strong contrast with a full clause ('Even though the party ended late') without adding 'but'.",
    expUA: "'Even though' вводить виразний контраст повним реченням ('Even though the party ended late') без вживання 'but'."
  },
  {
    level: "A2",
    sentenceType: "CAUSE_EFFECT",
    category: "Sonuç Bildirme (so + Sonuç Cümlesi)",
    tr: "Kütüphane kapalıydı, bu yüzden öğrenciler evde ders çalıştı.",
    ua: "Бібліоте́ка була́ зачи́нена, тому́ студе́нти вчи́лися вдо́ма.",
    uaPron: "biblioTEka buLA zaÇInena, toMU stuDENTı VÇIlısya VDOma",
    correctIndex: 3,
    options: [
      {
        en: "The library was closed, because the students studied at home.",
        pron: "dı LAYbreri vaz klouzd, biKOZ dı STUUdınts STAdid et houm",
        tag: "Sebep-Sonuç Tersliği",
        tagClass: "kt-trap",
        whyNotTR: "'Öğrencilerin evde ders çalışması' sebep değil sonuçtur; sonuç cümlesinin başına 'because' değil 'so' getirilmelidir."
      },
      {
        en: "The library was closed, because of the students studied at home.",
        pron: "dı LAYbreri vaz klouzd, biKOZ ov dı STUUdınts STAdid et houm",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' hem sebep edatıdır hem de tam cümle ('the students studied at home') almaz; sonuç için 'so' kullanılır."
      },
      {
        en: "The library was closed, although the students studied at home.",
        pron: "dı LAYbreri vaz klouzd, oolDOU dı STUUdınts STAdid et houm",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'although' (-e rağmen) zıtlık bildirir; burada sebep-sonuç ilişkisi olduğu için 'so' gereklidir."
      },
      {
        en: "The library was closed, so the students studied at home.",
        pron: "dı LAYbreri vaz klouzd, sou dı STUUdınts STAdid et houm",
        tag: "Effect (so)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "The library is closed, so the students studied at home.",
        pron: "dı LAYbreri iz klouzd, sou dı STUUdınts STAdid et houm",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana olay geçmişte yaşandığı için ilk cümledeki fiil de geçmiş zamanda ('was') olmalıdır."
      }
    ],
    expTR: "İlk cümledeki kapalı kütüphane durumunun doğal sonucunu ikinci cümleye bağlarken virgülden sonra 'so' (bu yüzden) bağlacı kullanılır.",
    expEN: "Use 'so' after a comma to connect the closed library with the logical result of studying at home.",
    expUA: "Використовуйте сполучник 'so' після коми, щоб поєднати закриття бібліотеки з її логічним наслідком."
  },
// ==========================================================================
  // B1 Seviyesi — Paket 1 (Sorular: 01 - 05 / 50)
  // ==========================================================================
  {
    level: "B1",
    sentenceType: "CONTRAST",
    category: "Zıtlık Bildirme (Despite + İsim Grubu)",
    tr: "Yoğun trafiğe rağmen mühendis ofise zamanında vardı.",
    ua: "По́при си́льний тра́фік, інжене́р прибу́в до о́фісу вча́сно.",
    uaPron: "POprı SILnıy TRAfik, injeNER prıBUV do Ofisu VÇASno",
    correctIndex: 2,
    options: [
      {
        en: "Despite of the heavy traffic, the engineer arrived at the office on time.",
        pron: "diSPAYT ov dı HEvi TREfik, di encıNİİR ıRAYVD et di Ofis on taym",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' edatından sonra 'of' kullanılmaz ('in spite of' ile karıştırılmamalıdır)."
      },
      {
        en: "Although the heavy traffic, the engineer arrived at the office on time.",
        pron: "oolDOU dı HEvi TREfik, di encıNİİR ıRAYVD et di Ofis on taym",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Although' arkasından yalnızca isim grubu ('the heavy traffic') alamaz, tam cümle (Özne + Fiil) gerektirir."
      },
      {
        en: "Despite the heavy traffic, the engineer arrived at the office on time.",
        pron: "diSPAYT dı HEvi TREfik, di encıNİİR ıRAYVD et di Ofis on taym",
        tag: "Contrast (Despite)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "Because of the heavy traffic, the engineer arrived at the office on time.",
        pron: "biKOZ ov dı HEvi TREfik, di encıNİİR ıRAYVD et di Ofis on taym",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Because of' sebep bildirir; yoğun trafiğe rağmen zamanında varmak bir zıtlık olduğu için 'Despite' gerekir."
      },
      {
        en: "Despite the heavy traffic, but the engineer arrived at the office on time.",
        pron: "diSPAYT dı HEvi TREfik, bat di encıNİİR ıRAYVD et di Ofis on taym",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' ile başlayan zıtlık cümlelerinde ikinci cümlenin başına 'but' bağlacı getirilmez."
      }
    ],
    expTR: "İsim veya isim tamlaması ('the heavy traffic') ile zıtlık kurarken 'of' almadan doğrudan 'Despite + İsim Grubu' yapısı kullanılır.",
    expEN: "Use 'Despite + Noun Phrase' ('Despite the heavy traffic') without 'of' to express contrast.",
    expUA: "Щоб виразити контраст з іменниковою групою ('the heavy traffic'), використовуйте 'Despite' без прийменника 'of'."
  },
  {
    level: "B1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (so that + Özne + Modal)",
    tr: "Müdür herkesin anlayabilmesi için projeyi açıkça anlattı.",
    ua: "Ме́неджер чі́тко поясни́в прое́кт, щоб ко́жен міг йо́го зрозумі́ти.",
    uaPron: "MEnejer ÇİTko poyasNIV proEKT, şçob KOjen mih yoHO zrozuMİtı",
    correctIndex: 0,
    options: [
      {
        en: "The manager explained the project clearly so that everyone could understand it.",
        pron: "dı MEnıcır iksPLEYND dı PRACekt KLİİRli sou det EVrivan kud andırSTEND it",
        tag: "Purpose (so that)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "The manager explained the project clearly in order to everyone could understand it.",
        pron: "dı MEnıcır iksPLEYND dı PRACekt KLİİRli in ORdır tuu EVrivan kud andırSTEND it",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' yalnızca yalın fiil (V1) alır; arkasından yeni bir özne + fiil ('everyone could understand') gelirken 'so that' kullanılır."
      },
      {
        en: "The manager explained the project clearly so that everyone can understand it.",
        pron: "dı MEnıcır iksPLEYND dı PRACekt KLİİRli sou det EVrivan ken andırSTEND it",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle geçmiş zamanda ('explained') olduğu için 'so that' yan cümlesinde 'can' yerine 'could' kullanılmalıdır."
      },
      {
        en: "The manager explained the project clearly because of everyone could understand it.",
        pron: "dı MEnıcır iksPLEYND dı PRACekt KLİİRli biKOZ ov EVrivan kud andırSTEND it",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' hem sebep bildirir hem de tam cümle almaz; amaç bildiren tam cümle için 'so that' gerekir."
      },
      {
        en: "The manager explained the project clearly so that understanding it.",
        pron: "dı MEnıcır iksPLEYND dı PRACekt KLİİRli sou det andırSTENding it",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra fiil '-ing' almaz; mutlaka 'özne + modal + V1' ('everyone could understand') yapısı gelmelidir."
      }
    ],
    expTR: "Eylemi yapan kişiyle amaçtan etkilenen özne farklı olduğunda ('manager' / 'everyone'), geçmiş zamanda 'so that + özne + could + V1' kalıbı kullanılır.",
    expEN: "When the subject of the purpose clause differs ('everyone'), use 'so that + subject + could + V1' in past contexts.",
    expUA: "Коли підмет мети відрізняється ('everyone'), у минулому часі використовуйте 'so that + підмет + could + V1'."
  },
  {
    level: "B1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because of + İsim Grubu)",
    tr: "Açık hava konseri ani fırtına yüzünden iptal edildi.",
    ua: "Конце́рт просто не́ба скасува́ли че́рез рапто́вий шторм.",
    uaPron: "konTSERT PROSto NEba skasuVAly ÇErez rapTOvıy ştorm",
    correctIndex: 4,
    options: [
      {
        en: "The outdoor concert was canceled because the sudden storm.",
        pron: "di AUTdoor KANsırt vaz KENsıld biKOZ dı SAdın stoorm",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because' bağlacından sonra tam cümle (Özne + Fiil) gelmelidir; yalnızca isim grubu ('the sudden storm') için 'because of' kullanılır."
      },
      {
        en: "The outdoor concert was canceled despite the sudden storm.",
        pron: "di AUTdoor KANsırt vaz KENsıld diSPAYT dı SAdın stoorm",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'despite' (-e rağmen) zıtlık bildirir; burada konserin iptal edilme sebebi verildiği için 'because of' gereklidir."
      },
      {
        en: "The outdoor concert was canceled, so the sudden storm.",
        pron: "di AUTdoor KANsırt vaz KENsıld, sou dı SAdın stoorm",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so' sonuç bildirir ve tam cümle alır; isim grubuyla sebep belirtmek için 'because of' kullanılır."
      },
      {
        en: "The outdoor concert canceled because of the sudden storm.",
        pron: "di AUTdoor KANsırt KENsıld biKOZ ov dı SAdın stoorm",
        tag: "Edilgen Çatı Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Konser kendi kendini iptal etmez; edilgen geçmiş zaman ('was canceled') kullanılmalıdır."
      },
      {
        en: "The outdoor concert was canceled because of the sudden storm.",
        pron: "di AUTdoor KANsırt vaz KENsıld biKOZ ov dı SAdın stoorm",
        tag: "Cause (because of)",
        tagClass: "kt-cause",
        whyNotTR: ""
      }
    ],
    expTR: "Sebebi tam bir cümle yerine bir isim grubuyla ('the sudden storm') ifade ederken 'because' değil 'because of' edatı kullanılır.",
    expEN: "Use the preposition 'because of' before a noun phrase ('the sudden storm') instead of 'because'.",
    expUA: "Перед іменниковою групою ('the sudden storm') для позначення причини вживайте прийменник 'because of', а не 'because'."
  },
  {
    level: "B1",
    sentenceType: "CONTRAST",
    category: "Karşılaştırma ve Zıtlık (whereas + Tam Cümle)",
    tr: "Erkek kardeşim sessiz bir kütüphanede çalışmayı tercih ederken ben hareketli bir kafede ders çalışmaktan hoşlanıyorum.",
    ua: "Мій брат віддає́ перева́гу робо́ті в ти́хій бібліоте́ці, тоді́ як мені́ подо́бається вчи́тися в жва́вому кафе́.",
    uaPron: "miy brat viddaYE pereVAhu roBOti v TIhiy biblioTEtsi, toDİ yak meNİ poDObayetsya VÇItısya v JVAvomu kaFE",
    correctIndex: 1,
    options: [
      {
        en: "My brother prefers working in a quiet library, despite I enjoy studying in a busy cafe.",
        pron: "may BRAdır priFÖÖRZ VÖÖRking in ı KVAYıt LAYbreri, diSPAYT ay inCOY STAdiying in ı Bİzi kaFEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'despite' tam cümle ('I enjoy studying...') almaz; iki farklı tercihi kıyaslamak için 'whereas' bağlacı kullanılır."
      },
      {
        en: "My brother prefers working in a quiet library, whereas I enjoy studying in a busy cafe.",
        pron: "may BRAdır priFÖÖRZ VÖÖRking in ı KVAYıt LAYbreri, veerEZ ay inCOY STAdiying in ı Bİzi kaFEY",
        tag: "Contrast (whereas)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "My brother prefers working in a quiet library, because of I enjoy studying in a busy cafe.",
        pron: "may BRAdır priFÖÖRZ VÖÖRking in ı KVAYıt LAYbreri, biKOZ ov ay inCOY STAdiying in ı Bİzi kaFEY",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' hem sebep edatıdır hem de tam cümle almaz; doğrudan karşılaştırma için 'whereas' gerekir."
      },
      {
        en: "My brother prefers working in a quiet library, so I enjoy studying in a busy cafe.",
        pron: "may BRAdır priFÖÖRZ VÖÖRking in ı KVAYıt LAYbreri, sou ay inCOY STAdiying in ı Bİzi kaFEY",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'so' sonuç bildirir; burada iki kişinin zıt alışkanlıkları kıyaslandığı için 'whereas' (-iken / oysa) kullanılmalıdır."
      },
      {
        en: "My brother prefer working in a quiet library, whereas I enjoy studying in a busy cafe.",
        pron: "may BRAdır priFÖÖR VÖÖRking in ı KVAYıt LAYbreri, veerEZ ay inCOY STAdiying in ı Bİzi kaFEY",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'My brother' tekil özne ('he') olduğu için Geniş Zamanda fiile '-s' takısı eklenmelidir ('prefers')."
      }
    ],
    expTR: "İki özne veya iki durum arasındaki doğrudan zıtlığı ('oysa / -iken') vurgulamak için virgülden sonra 'whereas + tam cümle' yapısı kullanılır.",
    expEN: "Use 'whereas + full clause' after a comma to highlight a direct contrast between two people or habits.",
    expUA: "Використовуйте 'whereas + повне речення' після коми, щоб підкреслити прямий контраст між двома людьми або звичками."
  },
  {
    level: "B1",
    sentenceType: "CONTRAST",
    category: "Zıtlık Bildirme (In spite of + V-ing)",
    tr: "Bitkin hissetmesine rağmen doktor hastalara yardım etmeye devam etti.",
    ua: "Незважа́ючи на ви́снаження, лі́кар продо́вжував допомага́ти паціє́нтам.",
    uaPron: "nezvaJAyuçı na VISnajennya, Lİkar proDOVjuvav dopomaHAtı patsiYENtam",
    correctIndex: 3,
    options: [
      {
        en: "In spite feeling exhausted, the doctor continued helping the patients.",
        pron: "in spayt Fİİling igZOOStıd, dı DAKtır kınTİnyuud HELping dı PEYşınts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'In spite' tek başına kullanılmaz; mutlaka 'of' edatıyla birlikte ('In spite of') yazılmalıdır."
      },
      {
        en: "Although feeling exhausted, the doctor continued helping the patients.",
        pron: "oolDOU Fİİling igZOOStıd, dı DAKtır kınTİnyuud HELping dı PEYşınts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özne olmadan doğrudan V-ing ('feeling') ile zıtlık kurarken 'Although' değil 'In spite of' veya 'Despite' kullanılır."
      },
      {
        en: "In spite of he felt exhausted, the doctor continued helping the patients.",
        pron: "in spayt ov hii felt igZOOStıd, dı DAKtır kınTİnyuud HELping dı PEYşınts",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'In spite of' doğrudan tam cümle ('he felt exhausted') almaz; arkasından V-ing ('feeling') veya isim grubu gelmelidir."
      },
      {
        en: "In spite of feeling exhausted, the doctor continued helping the patients.",
        pron: "in spayt ov Fİİling igZOOStıd, dı DAKtır kınTİnyuud HELping dı PEYşınts",
        tag: "Contrast (In spite of + V-ing)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "Because of feeling exhausted, the doctor continued helping the patients.",
        pron: "biKOZ ov Fİİling igZOOStıd, dı DAKtır kınTİnyuud HELping dı PEYşınts",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Because of' sebep bildirir; bitkin hissetmesine rağmen çalışmaya devam etmesi bir zıtlık olduğu için 'In spite of' gerekir."
      }
    ],
    expTR: "'In spite of' edatından sonra fiil gelirse mutlaka '-ing' (Gerund: 'feeling') biçiminde kullanılır; doğrudan özne + çekimli fiil almaz.",
    expEN: "When a verb follows 'In spite of', it must take the '-ing' form ('feeling'), never a finite clause.",
    expUA: "Якщо після 'In spite of' йде дієслово, воно обов'язково вживається у формі '-ing' ('feeling')."
  },
// ==========================================================================
  // B1 Seviyesi — Paket 2 (Sorular: 06 - 10 / 50)
  // ==========================================================================
  {
    level: "B1",
    sentenceType: "PURPOSE",
    category: "Olumsuz Amaç Bildirme (in order not to + Yalın Fiil V1)",
    tr: "Önemli toplantıyı kaçırmamak amacıyla alarmını erken kurdu.",
    ua: "Вона́ поста́вила буди́льник ра́но, щоб не пропусти́ти важли́ву зу́стріч.",
    uaPron: "voNA poSTAvıla buDILnık RAno, şçob ne propuSTItı vajLIvu ZUStriç",
    correctIndex: 1,
    options: [
      {
        en: "She set her alarm early in order to not miss the important meeting.",
        pron: "şii set höör ıLARM ÖÖRli in ORdır tuu nat mis di imPORtınt Mİİting",
        tag: "Söz Dizimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Olumsuz amaç yapısında 'not' kelimesi 'to' edatından sonra değil, önce gelir ('in order not to miss')."
      },
      {
        en: "She set her alarm early in order not to miss the important meeting.",
        pron: "şii set höör ıLARM ÖÖRli in ORdır nat tuu mis di imPORtınt Mİİting",
        tag: "Purpose (in order not to)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "She set her alarm early so that not miss the important meeting.",
        pron: "şii set höör ıLARM ÖÖRli sou det nat mis di imPORtınt Mİİting",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra mutlaka 'özne + modal' ('so that she wouldn't miss') gelmelidir; doğrudan fiil için 'in order not to' kullanılır."
      },
      {
        en: "She set her alarm early in order not to missing the important meeting.",
        pron: "şii set höör ıLARM ÖÖRli in ORdır nat tuu Mİsing di imPORtınt Mİİting",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order not to' kalıbından sonra fiil '-ing' almaz, her zaman yalın halde ('miss') kalır."
      },
      {
        en: "She set her alarm early for not miss the important meeting.",
        pron: "şii set höör ıLARM ÖÖRli for nat mis di imPORtınt Mİİting",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille olumsuz amaç belirtirken 'for not + V1' kullanılmaz; 'in order not to + V1' gerekir."
      }
    ],
    expTR: "Bir şeyin olmamasını amaçlarken olumsuzluk eki 'not', 'to' edatının önüne yerleştirilir: 'in order not to + V1' ('in order not to miss').",
    expEN: "For negative purpose, place 'not' before 'to': 'in order not to + base verb' ('in order not to miss').",
    expUA: "Для заперечної мети ставте 'not' перед 'to': 'in order not to + V1' ('in order not to miss')."
  },
  {
    level: "B1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (due to + İsim Grubu)",
    tr: "Birçok uçuş yoğun sis nedeniyle ertelendi.",
    ua: "Бага́то ре́йсів бу́ло затри́мано че́рез густи́й тума́н.",
    uaPron: "baHAto REYsiv buLO zatRImano ÇErez huSTIY tuMAN",
    correctIndex: 4,
    options: [
      {
        en: "Many flights were delayed because the thick fog.",
        pron: "MEni flayts vöör diLEYD biKOZ dı thik fag",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because' bağlacından sonra tam cümle (Özne + Fiil) gelmelidir; yalnızca isim grubu ('the thick fog') için 'due to' kullanılır."
      },
      {
        en: "Many flights were delayed despite the thick fog.",
        pron: "MEni flayts vöör diLEYD diSPAYT dı thik fag",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'despite' (-e rağmen) zıtlık bildirir; burada gecikmenin nedeni verildiği için 'due to' gereklidir."
      },
      {
        en: "Many flights were delayed, so the thick fog.",
        pron: "MEni flayts vöör diLEYD, sou dı thik fag",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so' sonuç bildirir ve tam cümle alır; isim grubuyla sebep belirtmek için 'due to' kullanılır."
      },
      {
        en: "Many flights delayed due to the thick fog.",
        pron: "MEni flayts diLEYD duu tuu dı thik fag",
        tag: "Edilgen Çatı Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Uçuşlar kendi kendini ertelemez; edilgen geçmiş zaman ('were delayed') kullanılmalıdır."
      },
      {
        en: "Many flights were delayed due to the thick fog.",
        pron: "MEni flayts vöör diLEYD duu tuu dı thik fag",
        tag: "Cause (due to)",
        tagClass: "kt-cause",
        whyNotTR: ""
      }
    ],
    expTR: "'Due to' (-den dolayı / nedeniyle), 'because of' ile aynı görevi görür ve arkasından yalnızca bir isim veya isim grubu ('the thick fog') alır.",
    expEN: "'Due to' works like 'because of' and is followed by a noun or noun phrase ('the thick fog'), not a full clause.",
    expUA: "'Due to' працює як 'because of' і вимагає після себе іменника або іменникової групи ('the thick fog')."
  },
  {
    level: "B1",
    sentenceType: "CONTRAST",
    category: "Karşılaştırma ve Zıtlık (while + Tam Cümle)",
    tr: "Bazı çalışanlar evden çalışmayı severken, diğerleri ofiste olmayı tercih ediyor.",
    ua: "Де́які працівники́ лю́блять працюва́ти з до́му, тоді́ як і́нші віддаю́ть перева́гу робо́ті в о́фісі.",
    uaPron: "DEyakı pratsivnıKI LYUBlyat pratsyuVAtı z DOmu, toDİ yak İNşi viddaYUT pereVAhu roBOti v Ofisi",
    correctIndex: 0,
    options: [
      {
        en: "While some employees like working from home, others prefer being in the office.",
        pron: "vayl sam imploYİİZ layk VÖÖRking fram houm, Adırz priFÖÖR Bİİing in di Ofis",
        tag: "Contrast (while)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "Despite some employees like working from home, others prefer being in the office.",
        pron: "diSPAYT sam imploYİİZ layk VÖÖRking fram houm, Adırz priFÖÖR Bİİing in di Ofis",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' tam cümle almaz; iki grup arasındaki karşılaştırmalı zıtlığı ('-iken / oysa') göstermek için 'While' kullanılır."
      },
      {
        en: "Because of some employees like working from home, others prefer being in the office.",
        pron: "biKOZ ov sam imploYİİZ layk VÖÖRking fram houm, Adırz priFÖÖR Bİİing in di Ofis",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Because of' hem sebep edatıdır hem de tam cümle almaz; karşılaştırma için 'While' gerekir."
      },
      {
        en: "While some employees like working from home, so others prefer being in the office.",
        pron: "vayl sam imploYİİZ layk VÖÖRking fram houm, sou Adırz priFÖÖR Bİİing in di Ofis",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Cümle başında 'While' kullanıldığında ikinci cümlenin başına sonuç bağlacı 'so' getirilmez."
      },
      {
        en: "While some employees likes working from home, others prefer being in the office.",
        pron: "vayl sam imploYİİZ layks VÖÖRking fram houm, Adırz priFÖÖR Bİİing in di Ofis",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'some employees' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı eklenmez ('like')."
      }
    ],
    expTR: "'While' bağlacı B1 seviyesinde 'whereas' gibi iki farklı grubun zıt tercihlerini ('-iken / oysa') kıyaslamak için kullanılır.",
    expEN: "At B1 level, 'While' functions like 'whereas' to contrast two different groups or preferences.",
    expUA: "На рівні B1 сполучник 'While' використовується подібно до 'whereas' для зіставлення двох різних груп чи вподобань."
  },
  {
    level: "B1",
    sentenceType: "CONTRAST",
    category: "Zıtlık Bildirme (Despite + V-ing)",
    tr: "Erken ayrılmasına rağmen treni yine de kaçırdı.",
    ua: "По́при те, що він ви́йшов ра́но, він все одно́ запізни́вся на по́тяг.",
    uaPron: "POprı te, şço vin VIYşov RAno, vin vse odNO zapizNIVsya na POtyah",
    correctIndex: 3,
    options: [
      {
        en: "Despite of leaving early, he still missed the train.",
        pron: "diSPAYT ov Lİİving ÖÖRli, hii stil mist dı treyn",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' edatından sonra 'of' kullanılmaz ('in spite of' ile karıştırılmamalıdır)."
      },
      {
        en: "Despite he left early, he still missed the train.",
        pron: "diSPAYT hii left ÖÖRli, hii stil mist dı treyn",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' doğrudan özne + çekimli fiil ('he left') almaz; arkasından V-ing ('leaving') veya isim grubu gelmelidir."
      },
      {
        en: "Although leaving early, he still missed the train.",
        pron: "oolDOU Lİİving ÖÖRli, hii stil mist dı treyn",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özne olmadan doğrudan V-ing ('leaving') ile zıtlık kurarken 'Although' değil 'Despite' kullanılır."
      },
      {
        en: "Despite leaving early, he still missed the train.",
        pron: "diSPAYT Lİİving ÖÖRli, hii stil mist dı treyn",
        tag: "Contrast (Despite + V-ing)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "Because of leaving early, he still missed the train.",
        pron: "biKOZ ov Lİİving ÖÖRli, hii stil mist dı treyn",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Because of' sebep bildirir; erken çıkmasına rağmen treni kaçırması bir zıtlık olduğu için 'Despite' gerekir."
      }
    ],
    expTR: "İki cümlenin öznesi aynı olduğunda, 'Despite' edatından sonra fiili '-ing' (Gerund: 'leaving') biçiminde kullanarak zıtlık kurabiliriz.",
    expEN: "When both clauses share the same subject, you can follow 'Despite' with a gerund ('Despite leaving early') to show contrast.",
    expUA: "Коли обидві частини мають спільний підмет, після 'Despite' можна вжити герундій ('Despite leaving early') для вираження контрасту."
  },
  {
    level: "B1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (so that + Özne + can)",
    tr: "Müşterilerin binayı kolayca bulabilmesi için net tabelalar koyuyoruz.",
    ua: "Ми ста́вимо чіткі́ вказівники́, щоб кліє́нти могли́ ле́гко знайти́ буді́влю.",
    uaPron: "mı STAvımo çitKİ vkazivnıKI, şçob kliYENtı mohLI LEHko znayTI buDİVlyu",
    correctIndex: 2,
    options: [
      {
        en: "We put up clear signs in order to customers can find the building easily.",
        pron: "vii put ap kliir saynz in ORdır tuu KAStımırz ken faynd dı BİLding İİzıli",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' yalnızca yalın fiil (V1) alır; arkasından yeni bir özne + modal ('customers can find') gelirken 'so that' kullanılır."
      },
      {
        en: "We put up clear signs so that customers could find the building easily.",
        pron: "vii put ap kliir saynz sou det KAStımırz kud faynd dı BİLding İİzıli",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle Geniş Zamanda ('We put up') olduğu için 'so that' yan cümlesinde 'could' yerine 'can' kullanılmalıdır."
      },
      {
        en: "We put up clear signs so that customers can find the building easily.",
        pron: "vii put ap kliir saynz sou det KAStımırz ken faynd dı BİLding İİzıli",
        tag: "Purpose (so that)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "We put up clear signs so that finding the building easily.",
        pron: "vii put ap kliir saynz sou det FAYNding dı BİLding İİzıli",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra fiil '-ing' almaz; mutlaka 'özne + modal + V1' ('customers can find') yapısı gelmelidir."
      },
      {
        en: "We put up clear signs due to customers can find the building easily.",
        pron: "vii put ap kliir saynz duu tuu KAStımırz ken faynd dı BİLding İİzıli",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'due to' hem sebep edatıdır hem de tam cümle almaz; amaç bildiren tam cümle için 'so that' gerekir."
      }
    ],
    expTR: "Ana cümle Geniş Zamanda ('put up') olduğunda ve amaç farklı bir özneyi ('customers') etkilediğinde 'so that + özne + can + V1' kalıbı kullanılır.",
    expEN: "When the main clause is in the present ('put up') and the purpose involves another subject ('customers'), use 'so that + subject + can + V1'.",
    expUA: "Коли головне речення в теперішньому часі ('put up'), а мета стосується іншого підмета ('customers'), вживайте 'so that + підмет + can + V1'."
  },
// ==========================================================================
  // B1 Seviyesi — Paket 3 (Sorular: 11 - 15 / 50)
  // ==========================================================================
  {
    level: "B1",
    sentenceType: "CONTRAST",
    category: "Zıtlık Bildirme (In spite of + İsim Grubu)",
    tr: "Soğuk havaya rağmen gönüllüler parkı bütün sabah temizledi.",
    ua: "Незважа́ючи на холо́дну пого́ду, волонте́ри прибира́ли парк уве́сь ра́нок.",
    uaPron: "nezvaJAyuçı na hoLODnu poHOdu, volonTErı prıbıRAly park uVES RAnok",
    correctIndex: 4,
    options: [
      {
        en: "In spite the cold weather, the volunteers cleaned the park all morning.",
        pron: "in spayt dı kould VEdır, dı valınTİİRZ kliind dı park ool MORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'In spite' tek başına kullanılmaz; mutlaka 'of' edatıyla birlikte ('In spite of') yazılmalıdır."
      },
      {
        en: "Although the cold weather, the volunteers cleaned the park all morning.",
        pron: "oolDOU dı kould VEdır, dı valınTİİRZ kliind dı park ool MORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Although' arkasından yalnızca isim grubu ('the cold weather') alamaz, tam cümle (Özne + Fiil) gerektirir."
      },
      {
        en: "Because of the cold weather, the volunteers cleaned the park all morning.",
        pron: "biKOZ ov dı kould VEdır, dı valınTİİRZ kliind dı park ool MORning",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Because of' sebep bildirir; soğuk havaya rağmen parkı temizlemeleri bir zıtlık olduğu için 'In spite of' gerekir."
      },
      {
        en: "In spite of the cold weather, but the volunteers cleaned the park all morning.",
        pron: "in spayt ov dı kould VEdır, bat dı valınTİİRZ kliind dı park ool MORning",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'In spite of' ile başlayan zıtlık cümlelerinde ikinci cümlenin başına 'but' bağlacı getirilmez."
      },
      {
        en: "In spite of the cold weather, the volunteers cleaned the park all morning.",
        pron: "in spayt ov dı kould VEdır, dı valınTİİRZ kliind dı park ool MORning",
        tag: "Contrast (In spite of)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      }
    ],
    expTR: "Bir isim grubu ('the cold weather') ile zıtlık kurarken 'In spite of + İsim Grubu' yapısı kullanılır ve ikinci cümleye 'but' eklenmez.",
    expEN: "Use 'In spite of + Noun Phrase' ('In spite of the cold weather') to express contrast without adding 'but'.",
    expUA: "Щоб виразити контраст з іменниковою групою ('the cold weather'), використовуйте 'In spite of' без 'but'."
  },
  {
    level: "B1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (so that + Özne + could)",
    tr: "Koç oyuncuların yeni kuralları görebilmesi için planı tahtaya çizdi.",
    ua: "Тре́нер намалюва́в план на до́шці, щоб гравці́ могли́ поба́чити нові́ пра́вила.",
    uaPron: "TREner namalyuVAV plan na DOŞtsi, şçob hravTSİ mohLI poBAçıtı noVİ PRAvıla",
    correctIndex: 1,
    options: [
      {
        en: "The coach drew the plan on the board in order to the players could see the new rules.",
        pron: "dı kouç druu dı plen on dı boord in ORdır tuu dı PLEYırz kud sii dı nuu ruulz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' yalnızca yalın fiil (V1) alır; arkasından yeni bir özne + modal ('the players could see') gelirken 'so that' kullanılır."
      },
      {
        en: "The coach drew the plan on the board so that the players could see the new rules.",
        pron: "dı kouç druu dı plen on dı boord sou det dı PLEYırz kud sii dı nuu ruulz",
        tag: "Purpose (so that)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "The coach drew the plan on the board so that the players can see the new rules.",
        pron: "dı kouç druu dı plen on dı boord sou det dı PLEYırz ken sii dı nuu ruulz",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle geçmiş zamanda ('drew') olduğu için 'so that' yan cümlesinde 'can' yerine 'could' kullanılmalıdır."
      },
      {
        en: "The coach drew the plan on the board due to the players could see the new rules.",
        pron: "dı kouç druu dı plen on dı boord duu tuu dı PLEYırz kud sii dı nuu ruulz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'due to' hem sebep edatıdır hem de tam cümle almaz; amaç bildiren tam cümle için 'so that' gerekir."
      },
      {
        en: "The coach drew the plan on the board so that seeing the new rules.",
        pron: "dı kouç druu dı plen on dı boord sou det Sİİing dı nuu ruulz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra fiil '-ing' almaz; mutlaka 'özne + modal + V1' ('the players could see') yapısı gelmelidir."
      }
    ],
    expTR: "Amaç cümlesinin öznesi ana cümleden farklı olduğunda ('the coach' / 'the players'), geçmiş zamanda 'so that + özne + could + V1' kalıbı kullanılır.",
    expEN: "When the purpose clause has a different subject ('the players'), use 'so that + subject + could + V1' in past contexts.",
    expUA: "Коли підмет мети інший ('the players'), у минулому часі використовуйте 'so that + підмет + could + V1'."
  },
  {
    level: "B1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because of + İsim Grubu)",
    tr: "Yolcular arızalı bir makine yüzünden istasyonda bekledi.",
    ua: "Пасажи́ри чека́ли на ста́нції че́рез злама́ну маши́ну.",
    uaPron: "pasaJIrı çeKAlı na STANtsiyi ÇErez ZLAmanu maŞInu",
    correctIndex: 3,
    options: [
      {
        en: "The passengers waited at the station because a broken machine.",
        pron: "dı PEsıncırz VEYtıd et dı STEYşın biKOZ ı BROUkın mıŞİİN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because' bağlacından sonra tam cümle (Özne + Fiil) gelmelidir; yalnızca isim grubu ('a broken machine') için 'because of' kullanılır."
      },
      {
        en: "The passengers waited at the station despite a broken machine.",
        pron: "dı PEsıncırz VEYtıd et dı STEYşın diSPAYT ı BROUkın mıŞİİN",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'despite' (-e rağmen) zıtlık bildirir; burada bekleme nedeni verildiği için 'because of' gereklidir."
      },
      {
        en: "The passengers waited at the station, so a broken machine.",
        pron: "dı PEsıncırz VEYtıd et dı STEYşın, sou ı BROUkın mıŞİİN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so' sonuç bildirir ve tam cümle alır; isim grubuyla sebep belirtmek için 'because of' kullanılır."
      },
      {
        en: "The passengers waited at the station because of a broken machine.",
        pron: "dı PEsıncırz VEYtıd et dı STEYşın biKOZ ov ı BROUkın mıŞİİN",
        tag: "Cause (because of)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "The passengers wait at the station because of a broken machine.",
        pron: "dı PEsıncırz veyt et dı STEYşın biKOZ ov ı BROUkın mıŞİİN",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Olay geçmişte gerçekleştiği için ana fiil geçmiş zaman ('waited') olmalıdır."
      }
    ],
    expTR: "Sebep tam bir cümle yerine bir isim tamlamasıyla ('a broken machine') verildiğinde 'because' değil 'because of' edatı kullanılır.",
    expEN: "Use the preposition 'because of' before a noun phrase ('a broken machine') instead of 'because'.",
    expUA: "Перед іменниковою групою ('a broken machine') для позначення причини вживайте прийменник 'because of', а не 'because'."
  },
  {
    level: "B1",
    sentenceType: "CONTRAST",
    category: "Karşılaştırma ve Zıtlık (whereas + Tam Cümle)",
    tr: "Ben sıcak içeceklerden hoşlanırken iş arkadaşım her sabah soğuk su içiyor.",
    ua: "Я люблю́ гаря́чі напо́ї, тоді́ як мій коле́га щора́нку п'є холо́дну во́ду.",
    uaPron: "ya lyubLYU haRYAçi naPOyi, toDİ yak miy koLEha şçoRANku pye hoLODnu VOdu",
    correctIndex: 0,
    options: [
      {
        en: "I enjoy warm drinks, whereas my coworker drinks cold water every morning.",
        pron: "ay inCOY voorm dringks, veerEZ may KOUvöörkır dringks kould VOOtır EVri MORning",
        tag: "Contrast (whereas)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "I enjoy warm drinks, despite my coworker drinks cold water every morning.",
        pron: "ay inCOY voorm dringks, diSPAYT may KOUvöörkır dringks kould VOOtır EVri MORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'despite' tam cümle ('my coworker drinks...') almaz; iki kişinin zıt alışkanlıklarını kıyaslamak için 'whereas' kullanılır."
      },
      {
        en: "I enjoy warm drinks, due to my coworker drinks cold water every morning.",
        pron: "ay inCOY voorm dringks, duu tuu may KOUvöörkır dringks kould VOOtır EVri MORning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'due to' hem sebep edatıdır hem de tam cümle almaz; doğrudan karşılaştırma için 'whereas' gerekir."
      },
      {
        en: "I enjoy warm drinks, so my coworker drinks cold water every morning.",
        pron: "ay inCOY voorm dringks, sou may KOUvöörkır dringks kould VOOtır EVri MORning",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'so' sonuç bildirir; burada iki zıt tercih karşılaştırıldığı için 'whereas' (-iken / oysa) kullanılmalıdır."
      },
      {
        en: "I enjoy warm drinks, whereas my coworker drink cold water every morning.",
        pron: "ay inCOY voorm dringks, veerEZ may KOUvöörkır dringk kould VOOtır EVri MORning",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'my coworker' tekil özne ('he/she') olduğu için Geniş Zamanda fiile '-s' takısı eklenmelidir ('drinks')."
      }
    ],
    expTR: "İki kişi arasındaki zıt alışkanlıkları ('oysa / -iken') doğrudan kıyaslamak için virgülden sonra 'whereas + tam cümle' yapısı kullanılır.",
    expEN: "Use 'whereas + full clause' after a comma to directly contrast two people's opposite habits.",
    expUA: "Використовуйте 'whereas + повне речення' після коми для прямого зіставлення протилежних звичок двох людей."
  },
  {
    level: "B1",
    sentenceType: "PURPOSE",
    category: "Olumsuz Amaç Bildirme (in order not to + Yalın Fiil V1)",
    tr: "Sessiz odada kimseyi rahatsız etmemek amacıyla telefonunu kapattı.",
    ua: "Він ви́мкнув свій телефо́н, щоб ніко́го не турбува́ти в ти́хій кімна́ті.",
    uaPron: "vin VIMknuv sviy teleFON, şçob niKOho ne turbuVAtı v TIhiy kimNAti",
    correctIndex: 2,
    options: [
      {
        en: "He turned off his phone in order to not disturb anyone in the quiet room.",
        pron: "hii töörnd of hiz foun in ORdır tuu nat diSTÖÖRB ENivan in dı KVAYıt ruum",
        tag: "Söz Dizimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Olumsuz amaç yapısında 'not' kelimesi 'to' edatından sonra değil, önce gelir ('in order not to disturb')."
      },
      {
        en: "He turned off his phone so that not disturb anyone in the quiet room.",
        pron: "hii töörnd of hiz foun sou det nat diSTÖÖRB ENivan in dı KVAYıt ruum",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra mutlaka 'özne + modal' ('so that he wouldn't disturb') gelmelidir; doğrudan fiil için 'in order not to' kullanılır."
      },
      {
        en: "He turned off his phone in order not to disturb anyone in the quiet room.",
        pron: "hii töörnd of hiz foun in ORdır nat tuu diSTÖÖRB ENivan in dı KVAYıt ruum",
        tag: "Purpose (in order not to)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "He turned off his phone in order not to disturbing anyone in the quiet room.",
        pron: "hii töörnd of hiz foun in ORdır nat tuu diSTÖÖRbing ENivan in dı KVAYıt ruum",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order not to' kalıbından sonra fiil '-ing' almaz, her zaman yalın halde ('disturb') kalır."
      },
      {
        en: "He turned off his phone for not disturb anyone in the quiet room.",
        pron: "hii töörnd of hiz foun for nat diSTÖÖRB ENivan in dı KVAYıt ruum",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille olumsuz amaç belirtirken 'for not + V1' kullanılmaz; 'in order not to + V1' gerekir."
      }
    ],
    expTR: "Olumsuz amaç bildirirken 'not' kelimesi her zaman 'to' edatının önüne gelir: 'in order not to + yalın fiil (V1)' ('in order not to disturb').",
    expEN: "For negative purpose, always place 'not' before 'to': 'in order not to + base verb' ('in order not to disturb').",
    expUA: "Для заперечної мети завжди ставте 'not' перед 'to': 'in order not to + початкове дієслово' ('in order not to disturb')."
  },
// ==========================================================================
  // B1 Seviyesi — Paket 4 (Sorular: 16 - 20 / 50)
  // ==========================================================================
  {
    level: "B1",
    sentenceType: "CONTRAST",
    category: "Zıtlık Bildirme (Despite + İsim Grubu)",
    tr: "Şiddetli yağmura rağmen takım açık hava antrenmanını tamamladı.",
    ua: "По́при си́льний дощ, кома́нда заве́ршила тренува́ння просто не́ба.",
    uaPron: "POprı SILnıy doşç, koMANda zaVERşıla trenuVANnya PROSto NEba",
    correctIndex: 2,
    options: [
      {
        en: "Despite of the heavy rain, the team completed the outdoor training.",
        pron: "diSPAYT ov dı HEvi reyn, dı tiim kımPLİİtıd di AUTdoor TREYning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' edatından sonra 'of' kullanılmaz ('in spite of' ile karıştırılmamalıdır)."
      },
      {
        en: "Although the heavy rain, the team completed the outdoor training.",
        pron: "oolDOU dı HEvi reyn, dı tiim kımPLİİtıd di AUTdoor TREYning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Although' arkasından yalnızca isim grubu ('the heavy rain') alamaz, tam cümle (Özne + Fiil) gerektirir."
      },
      {
        en: "Despite the heavy rain, the team completed the outdoor training.",
        pron: "diSPAYT dı HEvi reyn, dı tiim kımPLİİtıd di AUTdoor TREYning",
        tag: "Contrast (Despite)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "Due to the heavy rain, the team completed the outdoor training.",
        pron: "duu tuu dı HEvi reyn, dı tiim kımPLİİtıd di AUTdoor TREYning",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Due to' sebep bildirir; şiddetli yağmura rağmen antrenmanın tamamlanması bir zıtlık olduğu için 'Despite' gerekir."
      },
      {
        en: "Despite the heavy rain, but the team completed the outdoor training.",
        pron: "diSPAYT dı HEvi reyn, bat dı tiim kımPLİİtıd di AUTdoor TREYning",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' ile başlayan zıtlık cümlelerinde ikinci cümlenin başına 'but' bağlacı getirilmez."
      }
    ],
    expTR: "Bir isim tamlaması ('the heavy rain') ile zıtlık kurarken 'of' kullanmadan doğrudan 'Despite + İsim Grubu' yapısı tercih edilir.",
    expEN: "Use 'Despite + Noun Phrase' ('Despite the heavy rain') without 'of' to express contrast.",
    expUA: "Щоб виразити контраст з іменниковою групою ('the heavy rain'), використовуйте 'Despite' без прийменника 'of'."
  },
  {
    level: "B1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (so that + Özne + could)",
    tr: "Öğrencilerin notları kolayca okuyabilmesi için öğretmen büyük harflerle yazdı.",
    ua: "Вчи́тель писа́в вели́кими лі́терами, щоб у́чні могли́ ле́гко прочита́ти нота́тки.",
    uaPron: "VÇItel pıSAV veLIkımı Lİteramı, şçob UÇni mohLI LEHko proçıTAtı noTATkı",
    correctIndex: 4,
    options: [
      {
        en: "The teacher wrote in large letters in order to the students could read the notes easily.",
        pron: "dı Tİİçır rout in laarc LEtırz in ORdır tuu dı STUUdınts kud riid dı nouts İİzıli",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' yalnızca yalın fiil (V1) alır; arkasından yeni bir özne + modal ('the students could read') gelirken 'so that' kullanılır."
      },
      {
        en: "The teacher wrote in large letters so that the students can read the notes easily.",
        pron: "dı Tİİçır rout in laarc LEtırz sou det dı STUUdınts ken riid dı nouts İİzıli",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle geçmiş zamanda ('wrote') olduğu için 'so that' yan cümlesinde 'can' yerine 'could' kullanılmalıdır."
      },
      {
        en: "The teacher wrote in large letters because of the students could read the notes easily.",
        pron: "dı Tİİçır rout in laarc LEtırz biKOZ ov dı STUUdınts kud riid dı nouts İİzıli",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' hem sebep edatıdır hem de tam cümle almaz; amaç bildiren tam cümle için 'so that' gerekir."
      },
      {
        en: "The teacher wrote in large letters so that reading the notes easily.",
        pron: "dı Tİİçır rout in laarc LEtırz sou det Rİİding dı nouts İİzıli",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra fiil '-ing' almaz; mutlaka 'özne + modal + V1' ('the students could read') yapısı gelmelidir."
      },
      {
        en: "The teacher wrote in large letters so that the students could read the notes easily.",
        pron: "dı Tİİçır rout in laarc LEtırz sou det dı STUUdınts kud riid dı nouts İİzıli",
        tag: "Purpose (so that)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      }
    ],
    expTR: "Amaç cümlesinin öznesi ana cümleden farklı olduğunda ('the teacher' / 'the students'), geçmiş zamanda 'so that + özne + could + V1' kalıbı kullanılır.",
    expEN: "When the purpose clause has a different subject ('the students'), use 'so that + subject + could + V1' in past contexts.",
    expUA: "Коли підмет мети інший ('the students'), у минулому часі використовуйте 'so that + підмет + could + V1'."
  },
  {
    level: "B1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (due to + İsim Grubu)",
    tr: "Müze güvenlik denetimi nedeniyle erken kapandı.",
    ua: "Музе́й зачини́вся ра́но че́рез переві́рку безпе́ки.",
    uaPron: "muZEY zaçıNIVsya RAno ÇErez pereVİRku bezPEkı",
    correctIndex: 0,
    options: [
      {
        en: "The museum closed early due to a safety inspection.",
        pron: "dı myuuZİİım klouzd ÖÖRli duu tuu ı SEYFti inSPEKşın",
        tag: "Cause (due to)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "The museum closed early because a safety inspection.",
        pron: "dı myuuZİİım klouzd ÖÖRli biKOZ ı SEYFti inSPEKşın",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because' bağlacından sonra tam cümle (Özne + Fiil) gelmelidir; yalnızca isim grubu ('a safety inspection') için 'due to' kullanılır."
      },
      {
        en: "The museum closed early despite a safety inspection.",
        pron: "dı myuuZİİım klouzd ÖÖRli diSPAYT ı SEYFti inSPEKşın",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'despite' (-e rağmen) zıtlık bildirir; burada erken kapanma nedeni verildiği için 'due to' gereklidir."
      },
      {
        en: "The museum closed early, so a safety inspection.",
        pron: "dı myuuZİİım klouzd ÖÖRli, sou ı SEYFti inSPEKşın",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so' sonuç bildirir ve tam cümle alır; isim grubuyla sebep belirtmek için 'due to' kullanılır."
      },
      {
        en: "The museum close early due to a safety inspection.",
        pron: "dı myuuZİİım klouz ÖÖRli duu tuu ı SEYFti inSPEKşın",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Olay geçmişte gerçekleştiği için ana fiil geçmiş zaman ('closed') olmalıdır."
      }
    ],
    expTR: "Sebebi tam bir cümle yerine bir isim grubuyla ('a safety inspection') ifade ederken 'because' değil 'due to' edatı kullanılır.",
    expEN: "Use the preposition 'due to' before a noun phrase ('a safety inspection') instead of 'because'.",
    expUA: "Перед іменниковою групою ('a safety inspection') для позначення причини вживайте прийменник 'due to', а не 'because'."
  },
  {
    level: "B1",
    sentenceType: "CONTRAST",
    category: "Karşılaştırma ve Zıtlık (while + Tam Cümle)",
    tr: "Kız kardeşim büyük bir şehirde yaşamaktan hoşlanırken ben küçük bir kasabayı tercih ediyorum.",
    ua: "Тоді́ як моя́ сестра́ лю́бить жи́ти у вели́кому мі́сті, я віддаю́ перева́гу мале́нькому місте́чку.",
    uaPron: "toDİ yak moYA sesTRA LYUbıt JItı u veLIkomu MİSti, ya viddaYU pereVAhu maLENkomu misTEÇku",
    correctIndex: 3,
    options: [
      {
        en: "Despite my sister enjoys living in a big city, I prefer a small town.",
        pron: "diSPAYT may SİStır inCOYZ Lİving in ı big Sİti, ay priFÖÖR ı smool taun",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' tam cümle ('my sister enjoys...') almaz; iki kişinin zıt tercihlerini kıyaslamak için 'While' kullanılır."
      },
      {
        en: "Due to my sister enjoys living in a big city, I prefer a small town.",
        pron: "duu tuu may SİStır inCOYZ Lİving in ı big Sİti, ay priFÖÖR ı smool taun",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Due to' hem sebep edatıdır hem de tam cümle almaz; doğrudan karşılaştırma için 'While' gerekir."
      },
      {
        en: "While my sister enjoys living in a big city, so I prefer a small town.",
        pron: "vayl may SİStır inCOYZ Lİving in ı big Sİti, sou ay priFÖÖR ı smool taun",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Cümle başında 'While' kullanıldığında ikinci cümlenin başına sonuç bağlacı 'so' getirilmez."
      },
      {
        en: "While my sister enjoys living in a big city, I prefer a small town.",
        pron: "vayl may SİStır inCOYZ Lİving in ı big Sİti, ay priFÖÖR ı smool taun",
        tag: "Contrast (while)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "While my sister enjoy living in a big city, I prefer a small town.",
        pron: "vayl may SİStır inCOY Lİving in ı big Sİti, ay priFÖÖR ı smool taun",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'my sister' tekil özne ('she') olduğu için Geniş Zamanda fiile '-s' takısı eklenmelidir ('enjoys')."
      }
    ],
    expTR: "İki özne arasındaki zıt yaşam tercihlerini ('-iken / oysa') doğrudan kıyaslamak için cümle başında veya ortasında 'While + tam cümle' yapısı kullanılır.",
    expEN: "Use 'While + full clause' to directly contrast two people's opposite lifestyle preferences.",
    expUA: "Використовуйте 'While + повне речення' для прямого зіставлення протилежних уподобань двох людей."
  },
  {
    level: "B1",
    sentenceType: "PURPOSE",
    category: "Olumsuz Amaç Bildirme (in order not to + Yalın Fiil V1)",
    tr: "Önemli dosyaları kaybetmemek amacıyla belgeleri bilgisayarına kaydetti.",
    ua: "Вона́ зберегла́ докуме́нти на своє́му комп'ю́тері, щоб не втра́тити важли́ві фа́йли.",
    uaPron: "voNA zberehLA dokuMENtı na svoYEmu kompYUteri, şçob ne VTRAtıtı vajLIvi FAYlı",
    correctIndex: 1,
    options: [
      {
        en: "She saved the documents on her computer in order to not lose the important files.",
        pron: "şii seyvd dı DAKyımınts on höör kımPYUUtır in ORdır tuu nat luuz di imPORtınt faylz",
        tag: "Söz Dizimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Olumsuz amaç yapısında 'not' kelimesi 'to' edatından sonra değil, önce gelir ('in order not to lose')."
      },
      {
        en: "She saved the documents on her computer in order not to lose the important files.",
        pron: "şii seyvd dı DAKyımınts on höör kımPYUUtır in ORdır nat tuu luuz di imPORtınt faylz",
        tag: "Purpose (in order not to)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "She saved the documents on her computer so that not lose the important files.",
        pron: "şii seyvd dı DAKyımınts on höör kımPYUUtır sou det nat luuz di imPORtınt faylz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra mutlaka 'özne + modal' ('so that she wouldn't lose') gelmelidir; doğrudan fiil için 'in order not to' kullanılır."
      },
      {
        en: "She saved the documents on her computer in order not to losing the important files.",
        pron: "şii seyvd dı DAKyımınts on höör kımPYUUtır in ORdır nat tuu LUUzing di imPORtınt faylz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order not to' kalıbından sonra fiil '-ing' almaz, her zaman yalın halde ('lose') kalır."
      },
      {
        en: "She saved the documents on her computer for not lose the important files.",
        pron: "şii seyvd dı DAKyımınts on höör kımPYUUtır for nat luuz di imPORtınt faylz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille olumsuz amaç belirtirken 'for not + V1' kullanılmaz; 'in order not to + V1' gerekir."
      }
    ],
    expTR: "Olumsuz amaç bildirirken 'not' kelimesi her zaman 'to' edatının önüne gelir: 'in order not to + yalın fiil (V1)' ('in order not to lose').",
    expEN: "For negative purpose, always place 'not' before 'to': 'in order not to + base verb' ('in order not to lose').",
    expUA: "Для заперечної мети завжди ставте 'not' перед 'to': 'in order not to + початкове дієслово' ('in order not to lose')."
  },
// ==========================================================================
  // B1 Seviyesi — Paket 5 (Sorular: 21 - 25 / 50)
  // ==========================================================================
  {
    level: "B1",
    sentenceType: "CONTRAST",
    category: "Zıtlık Bildirme (In spite of + V-ing)",
    tr: "Bacağındaki ağrıyı hissetmesine rağmen sporcu koşu pistinde yarışı bitirdi.",
    ua: "Незважа́ючи на біль у нозі́, спортсме́н заве́ршив забі́г на бігові́й дорі́жці.",
    uaPron: "nezvaJAyuçı na bil u noZİ, sportsMEN zaVERşıv zaBİH na bihoVİY doRİJtsi",
    correctIndex: 4,
    options: [
      {
        en: "In spite feeling pain in his leg, the athlete finished the race on the running track.",
        pron: "in spayt Fİİling peyn in hiz leg, di ETHliit Fİnişt dı reys on dı RAning trek",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'In spite' tek başına kullanılmaz; mutlaka 'of' edatıyla birlikte ('In spite of') yazılmalıdır."
      },
      {
        en: "Although feeling pain in his leg, the athlete finished the race on the running track.",
        pron: "oolDOU Fİİling peyn in hiz leg, di ETHliit Fİnişt dı reys on dı RAning trek",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özne olmadan doğrudan V-ing ('feeling') ile zıtlık kurarken 'Although' değil 'In spite of' kullanılır."
      },
      {
        en: "In spite of he felt pain in his leg, the athlete finished the race on the running track.",
        pron: "in spayt ov hii felt peyn in hiz leg, di ETHliit Fİnişt dı reys on dı RAning trek",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'In spite of' doğrudan özne + çekimli fiil ('he felt') almaz; arkasından V-ing ('feeling') veya isim grubu gelmelidir."
      },
      {
        en: "Because of feeling pain in his leg, the athlete finished the race on the running track.",
        pron: "biKOZ ov Fİİling peyn in hiz leg, di ETHliit Fİnişt dı reys on dı RAning trek",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Because of' sebep bildirir; ağrıya rağmen yarışı bitirmesi bir zıtlık olduğu için 'In spite of' gerekir."
      },
      {
        en: "In spite of feeling pain in his leg, the athlete finished the race on the running track.",
        pron: "in spayt ov Fİİling peyn in hiz leg, di ETHliit Fİnişt dı reys on dı RAning trek",
        tag: "Contrast (In spite of + V-ing)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      }
    ],
    expTR: "'In spite of' edatından sonra fiil gelirse mutlaka '-ing' (Gerund: 'feeling') biçiminde kullanılır; doğrudan özne + çekimli fiil almaz.",
    expEN: "When a verb follows 'In spite of', it must take the '-ing' form ('feeling'), never a finite clause.",
    expUA: "Якщо після 'In spite of' йде дієслово, воно обов'язково вживається у формі '-ing' ('feeling')."
  },
  {
    level: "B1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (so that + Özne + could)",
    tr: "Müdür ekibin yeni programı kontrol edebilmesi için raporu gönderdi.",
    ua: "Ме́неджер надісла́в звіт, щоб кома́нда могла́ переві́рити нови́й ро́зклад.",
    uaPron: "MEnejer nadisLAV zvit, şçob koMANda mohLA pereVİrıtı noVIY ROZklad",
    correctIndex: 0,
    options: [
      {
        en: "The manager sent the report so that the team could check the new schedule.",
        pron: "dı MEnıcır sent dı riPORT sou det dı tiim kud çek dı nuu SKEcuul",
        tag: "Purpose (so that)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "The manager sent the report in order to the team could check the new schedule.",
        pron: "dı MEnıcır sent dı riPORT in ORdır tuu dı tiim kud çek dı nuu SKEcuul",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' yalnızca yalın fiil (V1) alır; arkasından yeni bir özne + modal ('the team could check') gelirken 'so that' kullanılır."
      },
      {
        en: "The manager sent the report so that the team can check the new schedule.",
        pron: "dı MEnıcır sent dı riPORT sou det dı tiim ken çek dı nuu SKEcuul",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle geçmiş zamanda ('sent') olduğu için 'so that' yan cümlesinde 'can' yerine 'could' kullanılmalıdır."
      },
      {
        en: "The manager sent the report due to the team could check the new schedule.",
        pron: "dı MEnıcır sent dı riPORT duu tuu dı tiim kud çek dı nuu SKEcuul",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'due to' hem sebep edatıdır hem de tam cümle almaz; amaç bildiren tam cümle için 'so that' gerekir."
      },
      {
        en: "The manager sent the report so that checking the new schedule.",
        pron: "dı MEnıcır sent dı riPORT sou det ÇEking dı nuu SKEcuul",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra fiil '-ing' almaz; mutlaka 'özne + modal + V1' ('the team could check') yapısı gelmelidir."
      }
    ],
    expTR: "Amaç cümlesinin öznesi ana cümleden farklı olduğunda ('the manager' / 'the team'), geçmiş zamanda 'so that + özne + could + V1' kalıbı kullanılır.",
    expEN: "When the purpose clause has a different subject ('the team'), use 'so that + subject + could + V1' in past contexts.",
    expUA: "Коли підмет мети інший ('the team'), у минулому часі використовуйте 'so that + підмет + could + V1'."
  },
  {
    level: "B1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because of + İsim Grubu)",
    tr: "Otoyoldaki bir kaza yüzünden fabrikaya geç vardık.",
    ua: "Ми прибу́ли на фа́брику пі́зно че́рез ава́рію на шосе́.",
    uaPron: "mı prıBUlı na FAbrıku PİZno ÇErez aVAriyu na şoSE",
    correctIndex: 2,
    options: [
      {
        en: "We arrived at the factory late because an accident on the highway.",
        pron: "vii ıRAYVD et dı FEKtıri leyt biKOZ en EKsıdınt on dı HAYvey",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because' bağlacından sonra tam cümle (Özne + Fiil) gelmelidir; yalnızca isim grubu ('an accident on the highway') için 'because of' kullanılır."
      },
      {
        en: "We arrived at the factory late despite an accident on the highway.",
        pron: "vii ıRAYVD et dı FEKtıri leyt diSPAYT en EKsıdınt on dı HAYvey",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'despite' (-e rağmen) zıtlık bildirir; burada geç kalma nedeni verildiği için 'because of' gereklidir."
      },
      {
        en: "We arrived at the factory late because of an accident on the highway.",
        pron: "vii ıRAYVD et dı FEKtıri leyt biKOZ ov en EKsıdınt on dı HAYvey",
        tag: "Cause (because of)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "We arrived at the factory late, so an accident on the highway.",
        pron: "vii ıRAYVD et dı FEKtıri leyt, sou en EKsıdınt on dı HAYvey",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so' sonuç bildirir ve tam cümle alır; isim grubuyla sebep belirtmek için 'because of' kullanılır."
      },
      {
        en: "We arrive at the factory late because of an accident on the highway.",
        pron: "vii ıRAYV et dı FEKtıri leyt biKOZ ov en EKsıdınt on dı HAYvey",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Olay geçmişte gerçekleştiği için ana fiil geçmiş zaman ('arrived') olmalıdır."
      }
    ],
    expTR: "Sebep tam bir cümle yerine bir isim grubuyla ('an accident on the highway') verildiğinde 'because' değil 'because of' edatı kullanılır.",
    expEN: "Use the preposition 'because of' before a noun phrase ('an accident on the highway') instead of 'because'.",
    expUA: "Перед іменниковою групою ('an accident on the highway') для позначення причини вживайте прийменник 'because of', а не 'because'."
  },
  {
    level: "B1",
    sentenceType: "CONTRAST",
    category: "Karşılaştırma ve Zıtlık (whereas + Tam Cümle)",
    tr: "Ben nakit ödeme yapmayı tercih ederken arkadaşım her zaman kredi kartını kullanıyor.",
    ua: "Я віддаю́ перева́гу опла́ті готі́вкою, тоді́ як мій друг за́вжди кори́стується креди́тною ка́рткою.",
    uaPron: "ya viddaYU pereVAhu opLAti hoTİVkoyu, toDİ yak miy druh ZAVjdı korısTUyetsya kreDITnoyu KARTkoyu",
    correctIndex: 1,
    options: [
      {
        en: "I prefer paying with cash, despite my friend always uses his credit card.",
        pron: "ay priFÖÖR PEYing viθ keş, diSPAYT may frend OOLveyz YUUzız hiz KREdit kard",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'despite' tam cümle ('my friend always uses...') almaz; iki kişinin zıt alışkanlıklarını kıyaslamak için 'whereas' kullanılır."
      },
      {
        en: "I prefer paying with cash, whereas my friend always uses his credit card.",
        pron: "ay priFÖÖR PEYing viθ keş, veerEZ may frend OOLveyz YUUzız hiz KREdit kard",
        tag: "Contrast (whereas)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "I prefer paying with cash, due to my friend always uses his credit card.",
        pron: "ay priFÖÖR PEYing viθ keş, duu tuu may frend OOLveyz YUUzız hiz KREdit kard",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'due to' hem sebep edatıdır hem de tam cümle almaz; doğrudan karşılaştırma için 'whereas' gerekir."
      },
      {
        en: "I prefer paying with cash, so my friend always uses his credit card.",
        pron: "ay priFÖÖR PEYing viθ keş, sou may frend OOLveyz YUUzız hiz KREdit kard",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'so' sonuç bildirir; burada iki kişinin zıt tercihleri karşılaştırıldığı için 'whereas' (-iken / oysa) kullanılmalıdır."
      },
      {
        en: "I prefer paying with cash, whereas my friend always use his credit card.",
        pron: "ay priFÖÖR PEYing viθ keş, veerEZ may frend OOLveyz yuuz hiz KREdit kard",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'my friend' tekil özne ('he/she') olduğu için Geniş Zamanda fiile '-s' takısı eklenmelidir ('uses')."
      }
    ],
    expTR: "İki kişi arasındaki zıt alışkanlıkları ('oysa / -iken') doğrudan kıyaslamak için virgülden sonra 'whereas + tam cümle' yapısı kullanılır.",
    expEN: "Use 'whereas + full clause' after a comma to directly contrast two people's opposite habits.",
    expUA: "Використовуйте 'whereas + повне речення' після коми для прямого зіставлення протилежних звичок двох людей."
  },
  {
    level: "B1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (due to + İsim Grubu)",
    tr: "Çevrimiçi toplantı zayıf bir internet bağlantısı nedeniyle erken sona erdi.",
    ua: "Онла́йн-зу́стріч закінчи́лася ра́но че́рез слабке́ інтерне́т-з'є́днання.",
    uaPron: "onLAYN-ZUStriç zakinÇIlasya RAno ÇErez slabKE interNET-ZYEDnannya",
    correctIndex: 3,
    options: [
      {
        en: "The online meeting ended early because a weak internet connection.",
        pron: "di ONlayn Mİİting ENdıd ÖÖRli biKOZ ı viik İNtırnet kıNEKşın",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because' bağlacından sonra tam cümle (Özne + Fiil) gelmelidir; yalnızca isim grubu ('a weak internet connection') için 'due to' kullanılır."
      },
      {
        en: "The online meeting ended early despite a weak internet connection.",
        pron: "di ONlayn Mİİting ENdıd ÖÖRli diSPAYT ı viik İNtırnet kıNEKşın",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'despite' (-e rağmen) zıtlık bildirir; burada toplantının erken bitme nedeni verildiği için 'due to' gereklidir."
      },
      {
        en: "The online meeting ended early, so a weak internet connection.",
        pron: "di ONlayn Mİİting ENdıd ÖÖRli, sou ı viik İNtırnet kıNEKşın",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so' sonuç bildirir ve tam cümle alır; isim grubuyla sebep belirtmek için 'due to' kullanılır."
      },
      {
        en: "The online meeting ended early due to a weak internet connection.",
        pron: "di ONlayn Mİİting ENdıd ÖÖRli duu tuu ı viik İNtırnet kıNEKşın",
        tag: "Cause (due to)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "The online meeting end early due to a weak internet connection.",
        pron: "di ONlayn Mİİting end ÖÖRli duu tuu ı viik İNtırnet kıNEKşın",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Olay geçmişte gerçekleştiği için ana fiil geçmiş zaman ('ended') olmalıdır."
      }
    ],
    expTR: "Sebebi tam bir cümle yerine bir isim grubuyla ('a weak internet connection') ifade ederken 'because' değil 'due to' edatı kullanılır.",
    expEN: "Use the preposition 'due to' before a noun phrase ('a weak internet connection') instead of 'because'.",
    expUA: "Перед іменниковою групою ('a weak internet connection') для позначення причини вживайте прийменник 'due to', а не 'because'."
  },
// ==========================================================================
  // B1 Seviyesi — Paket 6 (Sorular: 26 - 30 / 50)
  // ==========================================================================
  {
    level: "B1",
    sentenceType: "CONTRAST",
    category: "Zıtlık Bildirme (Despite + İsim Grubu)",
    tr: "Düşük bütçeye rağmen küçük şirket etkileyici bir uygulama geliştirdi.",
    ua: "По́при низьки́й бюдже́т, мале́нька компа́нія розроби́ла вража́ючий дода́ток.",
    uaPron: "POprı nızKIY byudJET, maLENka komPAniya rozroBIla vraJAyuçıy doDAtok",
    correctIndex: 1,
    options: [
      {
        en: "Despite of the low budget, the small company developed an impressive application.",
        pron: "diSPAYT ov dı lou BAcıt, dı smool KAMpıni diVELıpt en imPREsiv eplıKEYşın",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' edatından sonra 'of' kullanılmaz ('in spite of' ile karıştırılmamalıdır)."
      },
      {
        en: "Despite the low budget, the small company developed an impressive application.",
        pron: "diSPAYT dı lou BAcıt, dı smool KAMpıni diVELıpt en imPREsiv eplıKEYşın",
        tag: "Contrast (Despite)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "Although the low budget, the small company developed an impressive application.",
        pron: "oolDOU dı lou BAcıt, dı smool KAMpıni diVELıpt en imPREsiv eplıKEYşın",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Although' arkasından yalnızca isim grubu ('the low budget') alamaz, tam cümle (Özne + Fiil) gerektirir."
      },
      {
        en: "Due to the low budget, the small company developed an impressive application.",
        pron: "duu tuu dı lou BAcıt, dı smool KAMpıni diVELıpt en imPREsiv eplıKEYşın",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Due to' sebep bildirir; düşük bütçeye rağmen başarılı bir uygulama geliştirilmesi bir zıtlık olduğu için 'Despite' gerekir."
      },
      {
        en: "Despite the low budget, but the small company developed an impressive application.",
        pron: "diSPAYT dı lou BAcıt, bat dı smool KAMpıni diVELıpt en imPREsiv eplıKEYşın",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' ile başlayan zıtlık cümlelerinde ikinci cümlenin başına 'but' bağlacı getirilmez."
      }
    ],
    expTR: "Bir isim grubu ('the low budget') ile zıtlık kurarken 'of' kullanmadan doğrudan 'Despite + İsim Grubu' yapısı tercih edilir.",
    expEN: "Use 'Despite + Noun Phrase' ('Despite the low budget') without 'of' to express contrast.",
    expUA: "Щоб виразити контраст з іменниковою групою ('the low budget'), використовуйте 'Despite' без прийменника 'of'."
  },
  {
    level: "B1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (so that + Özne + could)",
    tr: "Bütün yolcuların duyabilmesi için pilot anonsu tekrarladı.",
    ua: "Піло́т повтори́в оголо́шення, щоб усі́ пасажи́ри могли́ йо́го почу́ти.",
    uaPron: "piLOT povtoRIV ohoLOşennya, şçob uSİ pasaJIrı mohLI yoHO poÇUtı",
    correctIndex: 3,
    options: [
      {
        en: "The pilot repeated the announcement in order to all passengers could hear it.",
        pron: "dı PAYlıt riPİİtıd di ıNAUNsmınt in ORdır tuu ool PEsıncırz kud hiir it",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' yalnızca yalın fiil (V1) alır; arkasından yeni bir özne + modal ('all passengers could hear') gelirken 'so that' kullanılır."
      },
      {
        en: "The pilot repeated the announcement so that all passengers can hear it.",
        pron: "dı PAYlıt riPİİtıd di ıNAUNsmınt sou det ool PEsıncırz ken hiir it",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle geçmiş zamanda ('repeated') olduğu için 'so that' yan cümlesinde 'can' yerine 'could' kullanılmalıdır."
      },
      {
        en: "The pilot repeated the announcement because of all passengers could hear it.",
        pron: "dı PAYlıt riPİİtıd di ıNAUNsmınt biKOZ ov ool PEsıncırz kud hiir it",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' hem sebep edatıdır hem de tam cümle almaz; amaç bildiren tam cümle için 'so that' gerekir."
      },
      {
        en: "The pilot repeated the announcement so that all passengers could hear it.",
        pron: "dı PAYlıt riPİİtıd di ıNAUNsmınt sou det ool PEsıncırz kud hiir it",
        tag: "Purpose (so that)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "The pilot repeated the announcement so that hearing it.",
        pron: "dı PAYlıt riPİİtıd di ıNAUNsmınt sou det Hİİring it",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra fiil '-ing' almaz; mutlaka 'özne + modal + V1' ('all passengers could hear') yapısı gelmelidir."
      }
    ],
    expTR: "Amaç cümlesinin öznesi ana cümleden farklı olduğunda ('the pilot' / 'all passengers'), geçmiş zamanda 'so that + özne + could + V1' kalıbı kullanılır.",
    expEN: "When the purpose clause has a different subject ('all passengers'), use 'so that + subject + could + V1' in past contexts.",
    expUA: "Коли підмет мети інший ('all passengers'), у минулому часі використовуйте 'so that + підмет + could + V1'."
  },
  {
    level: "B1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (due to + İsim Grubu)",
    tr: "Okul otobüsü buzlu yollar nedeniyle yirmi dakika geç geldi.",
    ua: "Шкільни́й авто́бус прибу́в на два́дцять хвили́н пізні́ше че́рез ожеле́дицю на доро́гах.",
    uaPron: "şkilNIY avTObus prıBUV na DVADtsyat hvıLIN pizNİşe ÇErez ojeLEdıtsyu na doROhah",
    correctIndex: 0,
    options: [
      {
        en: "The school bus arrived twenty minutes late due to the icy roads.",
        pron: "dı skuul bas ıRAYVD TVENti Mİnıts leyt duu tuu di AYsi roudz",
        tag: "Cause (due to)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "The school bus arrived twenty minutes late because the icy roads.",
        pron: "dı skuul bas ıRAYVD TVENti Mİnıts leyt biKOZ di AYsi roudz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because' bağlacından sonra tam cümle (Özne + Fiil) gelmelidir; yalnızca isim grubu ('the icy roads') için 'due to' kullanılır."
      },
      {
        en: "The school bus arrived twenty minutes late despite the icy roads.",
        pron: "dı skuul bas ıRAYVD TVENti Mİnıts leyt diSPAYT di AYsi roudz",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'despite' (-e rağmen) zıtlık bildirir; burada gecikme nedeni verildiği için 'due to' gereklidir."
      },
      {
        en: "The school bus arrived twenty minutes late, so the icy roads.",
        pron: "dı skuul bas ıRAYVD TVENti Mİnıts leyt, sou di AYsi roudz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so' sonuç bildirir ve tam cümle alır; isim grubuyla sebep belirtmek için 'due to' kullanılır."
      },
      {
        en: "The school bus arrive twenty minutes late due to the icy roads.",
        pron: "dı skuul bas ıRAYV TVENti Mİnıts leyt duu tuu di AYsi roudz",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Olay geçmişte gerçekleştiği için ana fiil geçmiş zaman ('arrived') olmalıdır."
      }
    ],
    expTR: "Sebebi tam bir cümle yerine bir isim grubuyla ('the icy roads') ifade ederken 'because' değil 'due to' edatı kullanılır.",
    expEN: "Use the preposition 'due to' before a noun phrase ('the icy roads') instead of 'because'.",
    expUA: "Перед іменниковою групою ('the icy roads') для позначення причини вживайте прийменник 'due to', а не 'because'."
  },
  {
    level: "B1",
    sentenceType: "CONTRAST",
    category: "Karşılaştırma ve Zıtlık (while + Tam Cümle)",
    tr: "Ben sabahları kitap okumayı severken erkek kardeşim akşamları müzik dinliyor.",
    ua: "Тоді́ як я люблю́ чита́ти книжки́ вра́нці, мій брат слу́хає му́зику вве́чері.",
    uaPron: "toDİ yak ya lyubLYU çıTAtı knıjKI VRANtsi, miy brat SLUhaye MUzıku VVEçeri",
    correctIndex: 4,
    options: [
      {
        en: "Despite I like reading books in the morning, my brother listens to music in the evening.",
        pron: "diSPAYT ay layk Rİİding buks in dı MORning, may BRAdır Lİsınz tuu MYUUzik in di İİVning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' tam cümle ('I like reading...') almaz; iki kişinin zıt alışkanlıklarını kıyaslamak için 'While' kullanılır."
      },
      {
        en: "Due to I like reading books in the morning, my brother listens to music in the evening.",
        pron: "duu tuu ay layk Rİİding buks in dı MORning, may BRAdır Lİsınz tuu MYUUzik in di İİVning",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Due to' hem sebep edatıdır hem de tam cümle almaz; doğrudan karşılaştırma için 'While' gerekir."
      },
      {
        en: "While I like reading books in the morning, so my brother listens to music in the evening.",
        pron: "vayl ay layk Rİİding buks in dı MORning, sou may BRAdır Lİsınz tuu MYUUzik in di İİVning",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Cümle başında 'While' kullanıldığında ikinci cümlenin başına sonuç bağlacı 'so' getirilmez."
      },
      {
        en: "While I like reading books in the morning, my brother listen to music in the evening.",
        pron: "vayl ay layk Rİİding buks in dı MORning, may BRAdır Lİsın tuu MYUUzik in di İİVning",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'my brother' tekil özne ('he') olduğu için Geniş Zamanda fiile '-s' takısı eklenmelidir ('listens')."
      },
      {
        en: "While I like reading books in the morning, my brother listens to music in the evening.",
        pron: "vayl ay layk Rİİding buks in dı MORning, may BRAdır Lİsınz tuu MYUUzik in di İİVning",
        tag: "Contrast (while)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      }
    ],
    expTR: "İki kişi arasındaki zıt günlük alışkanlıkları ('-iken / oysa') doğrudan kıyaslamak için cümle başında 'While + tam cümle' yapısı kullanılır.",
    expEN: "Use 'While + full clause' at the beginning of a sentence to directly contrast two people's opposite habits.",
    expUA: "Використовуйте 'While + повне речення' на початку речення для прямого зіставлення протилежних звичок двох людей."
  },
  {
    level: "B1",
    sentenceType: "PURPOSE",
    category: "Olumsuz Amaç Bildirme (in order not to + Yalın Fiil V1)",
    tr: "Son treni kaçırmamak amacıyla konserden beş dakika erken ayrıldık.",
    ua: "Ми пішли́ з конце́рту на п'ять хвили́н рані́ше, щоб не запізни́тися на оста́нній по́тяг.",
    uaPron: "mı piŞLI z konTSERTu na pyat hvıLIN raNİşe, şçob ne zapizNItısya na oSTANniy POtyah",
    correctIndex: 2,
    options: [
      {
        en: "We left the concert five minutes early in order to not miss the last train.",
        pron: "vii left dı KANsırt fayv Mİnıts ÖÖRli in ORdır tuu nat mis dı lest treyn",
        tag: "Söz Dizimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Olumsuz amaç yapısında 'not' kelimesi 'to' edatından sonra değil, önce gelir ('in order not to miss')."
      },
      {
        en: "We left the concert five minutes early so that not miss the last train.",
        pron: "vii left dı KANsırt fayv Mİnıts ÖÖRli sou det nat mis dı lest treyn",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra mutlaka 'özne + modal' ('so that we wouldn't miss') gelmelidir; doğrudan fiil için 'in order not to' kullanılır."
      },
      {
        en: "We left the concert five minutes early in order not to miss the last train.",
        pron: "vii left dı KANsırt fayv Mİnıts ÖÖRli in ORdır nat tuu mis dı lest treyn",
        tag: "Purpose (in order not to)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "We left the concert five minutes early in order not to missing the last train.",
        pron: "vii left dı KANsırt fayv Mİnıts ÖÖRli in ORdır nat tuu Mİsing dı lest treyn",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order not to' kalıbından sonra fiil '-ing' almaz, her zaman yalın halde ('miss') kalır."
      },
      {
        en: "We left the concert five minutes early for not miss the last train.",
        pron: "vii left dı KANsırt fayv Mİnıts ÖÖRli for nat mis dı lest treyn",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille olumsuz amaç belirtirken 'for not + V1' kullanılmaz; 'in order not to + V1' gerekir."
      }
    ],
    expTR: "Olumsuz amaç bildirirken 'not' kelimesi her zaman 'to' edatının önüne gelir: 'in order not to + yalın fiil (V1)' ('in order not to miss').",
    expEN: "For negative purpose, always place 'not' before 'to': 'in order not to + base verb' ('in order not to miss').",
    expUA: "Для заперечної мети завжди ставте 'not' перед 'to': 'in order not to + початкове дієслово' ('in order not to miss')."
  },
// ==========================================================================
  // B1 Seviyesi — Paket 7 (Sorular: 31 - 35 / 50)
  // ==========================================================================
  {
    level: "B1",
    sentenceType: "CONTRAST",
    category: "Zıtlık Bildirme (In spite of + V-ing)",
    tr: "Sınav için çok çalışmasına rağmen öğrenci birkaç sorudan emin değildi.",
    ua: "Незважа́ючи на наполе́гливу підгото́вку до і́спиту, студе́нт не був упе́внений у кі́лькох пита́ннях.",
    uaPron: "nezvaJAyuçı na napoLEHlıvu pidhoTOVku do İSpıtu, stuDENT ne buv uPEVnenıy u KİLkoh pıTANnyah",
    correctIndex: 3,
    options: [
      {
        en: "In spite studying hard for the exam, the student was unsure about a few questions.",
        pron: "in spayt STAdiying hard for di igZEM, dı STUUdınt vaz anŞUUR ıBAUT ı fyuu KVESçınz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'In spite' tek başına kullanılmaz; mutlaka 'of' edatıyla birlikte ('In spite of') yazılmalıdır."
      },
      {
        en: "Although studying hard for the exam, the student was unsure about a few questions.",
        pron: "oolDOU STAdiying hard for di igZEM, dı STUUdınt vaz anŞUUR ıBAUT ı fyuu KVESçınz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özne olmadan doğrudan V-ing ('studying') ile zıtlık kurarken 'Although' değil 'In spite of' kullanılır."
      },
      {
        en: "In spite of he studied hard for the exam, the student was unsure about a few questions.",
        pron: "in spayt ov hii STAdid hard for di igZEM, dı STUUdınt vaz anŞUUR ıBAUT ı fyuu KVESçınz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'In spite of' doğrudan özne + çekimli fiil ('he studied') almaz; arkasından V-ing ('studying') veya isim grubu gelmelidir."
      },
      {
        en: "In spite of studying hard for the exam, the student was unsure about a few questions.",
        pron: "in spayt ov STAdiying hard for di igZEM, dı STUUdınt vaz anŞUUR ıBAUT ı fyuu KVESçınz",
        tag: "Contrast (In spite of + V-ing)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "Because of studying hard for the exam, the student was unsure about a few questions.",
        pron: "biKOZ ov STAdiying hard for di igZEM, dı STUUdınt vaz anŞUUR ıBAUT ı fyuu KVESçınz",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Because of' sebep bildirir; çok çalışmasına rağmen emin olamaması beklenmedik bir zıtlık olduğu için 'In spite of' gerekir."
      }
    ],
    expTR: "'In spite of' edatından sonra fiil gelirse mutlaka '-ing' (Gerund: 'studying') biçiminde kullanılır; doğrudan özne + çekimli fiil almaz.",
    expEN: "When a verb follows 'In spite of', it must take the '-ing' form ('studying'), never a finite clause.",
    expUA: "Якщо після 'In spite of' йде дієслово, воно обов'язково вживається у формі '-ing' ('studying')."
  },
  {
    level: "B1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (so that + Özne + could)",
    tr: "Mimar müşterinin yeni tasarımı görebilmesi için maketi masanın üzerine koydu.",
    ua: "Архіте́ктор поста́вив маке́т на стіл, щоб кліє́нт міг поба́чити нови́й диза́йн.",
    uaPron: "arhiTEKtor poSTAvıv maKET na stil, şçob kliYENT mih poBAçıtı noVIY dıZAYN",
    correctIndex: 0,
    options: [
      {
        en: "The architect placed the model on the table so that the client could see the new design.",
        pron: "di AARkıtekt pleyst dı MAdıl on dı TEYbıl sou det dı KLAYınt kud sii dı nuu diZAYN",
        tag: "Purpose (so that)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "The architect placed the model on the table in order to the client could see the new design.",
        pron: "di AARkıtekt pleyst dı MAdıl on dı TEYbıl in ORdır tuu dı KLAYınt kud sii dı nuu diZAYN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' yalnızca yalın fiil (V1) alır; arkasından yeni bir özne + modal ('the client could see') gelirken 'so that' kullanılır."
      },
      {
        en: "The architect placed the model on the table so that the client can see the new design.",
        pron: "di AARkıtekt pleyst dı MAdıl on dı TEYbıl sou det dı KLAYınt ken sii dı nuu diZAYN",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle geçmiş zamanda ('placed') olduğu için 'so that' yan cümlesinde 'can' yerine 'could' kullanılmalıdır."
      },
      {
        en: "The architect placed the model on the table due to the client could see the new design.",
        pron: "di AARkıtekt pleyst dı MAdıl on dı TEYbıl duu tuu dı KLAYınt kud sii dı nuu diZAYN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'due to' hem sebep edatıdır hem de tam cümle almaz; amaç bildiren tam cümle için 'so that' gerekir."
      },
      {
        en: "The architect placed the model on the table so that seeing the new design.",
        pron: "di AARkıtekt pleyst dı MAdıl on dı TEYbıl sou det Sİİing dı nuu diZAYN",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra fiil '-ing' almaz; mutlaka 'özne + modal + V1' ('the client could see') yapısı gelmelidir."
      }
    ],
    expTR: "Amaç cümlesinin öznesi ana cümleden farklı olduğunda ('the architect' / 'the client'), geçmiş zamanda 'so that + özne + could + V1' kalıbı kullanılır.",
    expEN: "When the purpose clause has a different subject ('the client'), use 'so that + subject + could + V1' in past contexts.",
    expUA: "Коли підмет мети інший ('the client'), у минулому часі використовуйте 'so that + підмет + could + V1'."
  },
  {
    level: "B1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because of + İsim Grubu)",
    tr: "Futbol maçı şiddetli rüzgâr yüzünden gelecek haftaya ertelendi.",
    ua: "Футбо́льний матч перенесли́ на насту́пний ти́ждень че́рез си́льний ві́тер.",
    uaPron: "futBOLnıy matç perenesLI na nasTUPnıy TIjden ÇErez SILnıy Vİter",
    correctIndex: 4,
    options: [
      {
        en: "The soccer match was postponed until next week because the strong wind.",
        pron: "dı SAkır meç vaz poustPOUND anTİL nekst viik biKOZ dı strong vind",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because' bağlacından sonra tam cümle (Özne + Fiil) gelmelidir; yalnızca isim grubu ('the strong wind') için 'because of' kullanılır."
      },
      {
        en: "The soccer match was postponed until next week despite the strong wind.",
        pron: "dı SAkır meç vaz poustPOUND anTİL nekst viik diSPAYT dı strong vind",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'despite' (-e rağmen) zıtlık bildirir; burada maçın ertelenme nedeni verildiği için 'because of' gereklidir."
      },
      {
        en: "The soccer match was postponed until next week, so the strong wind.",
        pron: "dı SAkır meç vaz poustPOUND anTİL nekst viik, sou dı strong vind",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so' sonuç bildirir ve tam cümle alır; isim grubuyla sebep belirtmek için 'because of' kullanılır."
      },
      {
        en: "The soccer match postponed until next week because of the strong wind.",
        pron: "dı SAkır meç poustPOUND anTİL nekst viik biKOZ ov dı strong vind",
        tag: "Edilgen Çatı Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Maç kendi kendini ertelemez; edilgen geçmiş zaman ('was postponed') kullanılmalıdır."
      },
      {
        en: "The soccer match was postponed until next week because of the strong wind.",
        pron: "dı SAkır meç vaz poustPOUND anTİL nekst viik biKOZ ov dı strong vind",
        tag: "Cause (because of)",
        tagClass: "kt-cause",
        whyNotTR: ""
      }
    ],
    expTR: "Sebebi tam bir cümle yerine bir isim grubuyla ('the strong wind') ifade ederken 'because' değil 'because of' edatı kullanılır.",
    expEN: "Use the preposition 'because of' before a noun phrase ('the strong wind') instead of 'because'.",
    expUA: "Перед іменниковою групою ('the strong wind') для позначення причини вживайте прийменник 'because of', а не 'because'."
  },
  {
    level: "B1",
    sentenceType: "CONTRAST",
    category: "Karşılaştırma ve Zıtlık (whereas + Tam Cümle)",
    tr: "Eski daire şehir merkezine yakınken, yeni ev sessiz bir parkın yanında yer alıyor.",
    ua: "Стара́ кварти́ра була́ бли́зько до це́нтру мі́ста, тоді́ як нови́й буди́нок розташо́ваний бі́ля ти́хого па́рку.",
    uaPron: "staRA kvarTIra buLA BLIZko do TSENtru MİSta, toDİ yak noVIY buDInok roztaŞOvanıy Bİlya TIhoho PARku",
    correctIndex: 1,
    options: [
      {
        en: "The old apartment was close to the city center, despite the new house is next to a quiet park.",
        pron: "di ould ıPARTmınt vaz klous tuu dı Sİti SENtır, diSPAYT dı nuu haus iz nekst tuu ı KVAYıt park",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'despite' tam cümle ('the new house is...') almaz; iki evin konumunu kıyaslamak için 'whereas' kullanılır."
      },
      {
        en: "The old apartment was close to the city center, whereas the new house is next to a quiet park.",
        pron: "di ould ıPARTmınt vaz klous tuu dı Sİti SENtır, veerEZ dı nuu haus iz nekst tuu ı KVAYıt park",
        tag: "Contrast (whereas)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "The old apartment was close to the city center, due to the new house is next to a quiet park.",
        pron: "di ould ıPARTmınt vaz klous tuu dı Sİti SENtır, duu tuu dı nuu haus iz nekst tuu ı KVAYıt park",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'due to' hem sebep edatıdır hem de tam cümle almaz; doğrudan karşılaştırma için 'whereas' gerekir."
      },
      {
        en: "The old apartment was close to the city center, so the new house is next to a quiet park.",
        pron: "di ould ıPARTmınt vaz klous tuu dı Sİti SENtır, sou dı nuu haus iz nekst tuu ı KVAYıt park",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'so' sonuç bildirir; burada iki yerin zıt özellikleri karşılaştırıldığı için 'whereas' (-iken / oysa) kullanılmalıdır."
      },
      {
        en: "The old apartment was close to the city center, whereas the new house are next to a quiet park.",
        pron: "di ould ıPARTmınt vaz klous tuu dı Sİti SENtır, veerEZ dı nuu haus aar nekst tuu ı KVAYıt park",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'the new house' tekil özne ('it') olduğu için 'are' yerine 'is' kullanılmalıdır."
      }
    ],
    expTR: "İki yer veya nesne arasındaki doğrudan zıtlığı ('oysa / -iken') vurgulamak için virgülden sonra 'whereas + tam cümle' yapısı kullanılır.",
    expEN: "Use 'whereas + full clause' after a comma to highlight a direct contrast between two places or things.",
    expUA: "Використовуйте 'whereas + повне речення' після коми, щоб підкреслити прямий контраст між двома місцями чи об'єктами."
  },
  {
    level: "B1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (due to + İsim Grubu)",
    tr: "Yerel kütüphane büyük bir elektrik kesintisi nedeniyle tüm akşam kapalı kaldı.",
    ua: "Місце́ва бібліоте́ка була́ зачи́нена вве́сь ве́чір че́рез вели́ке відклю́чення електроене́ргії.",
    uaPron: "misTSEva biblioTEka buLA zaÇInena vves VEçir ÇErez veLIke vidKLYUçennya elektroeNERhiyi",
    correctIndex: 2,
    options: [
      {
        en: "The local library remained closed all evening because a major power outage.",
        pron: "dı LOUkıl LAYbreri riMEYND klouzd ool İİVning biKOZ ı MEYcır PAUır AUtıc",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because' bağlacından sonra tam cümle (Özne + Fiil) gelmelidir; yalnızca isim grubu ('a major power outage') için 'due to' kullanılır."
      },
      {
        en: "The local library remained closed all evening despite a major power outage.",
        pron: "dı LOUkıl LAYbreri riMEYND klouzd ool İİVning diSPAYT ı MEYcır PAUır AUtıc",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'despite' (-e rağmen) zıtlık bildirir; burada kapalı kalma nedeni verildiği için 'due to' gereklidir."
      },
      {
        en: "The local library remained closed all evening due to a major power outage.",
        pron: "dı LOUkıl LAYbreri riMEYND klouzd ool İİVning duu tuu ı MEYcır PAUır AUtıc",
        tag: "Cause (due to)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "The local library remained closed all evening, so a major power outage.",
        pron: "dı LOUkıl LAYbreri riMEYND klouzd ool İİVning, sou ı MEYcır PAUır AUtıc",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so' sonuç bildirir ve tam cümle alır; isim grubuyla sebep belirtmek için 'due to' kullanılır."
      },
      {
        en: "The local library remain closed all evening due to a major power outage.",
        pron: "dı LOUkıl LAYbreri riMEYN klouzd ool İİVning duu tuu ı MEYcır PAUır AUtıc",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Olay geçmişte gerçekleştiği için ana fiil geçmiş zaman ('remained') olmalıdır."
      }
    ],
    expTR: "Sebebi tam bir cümle yerine bir isim grubuyla ('a major power outage') ifade ederken 'because' değil 'due to' edatı kullanılır.",
    expEN: "Use the preposition 'due to' before a noun phrase ('a major power outage') instead of 'because'.",
    expUA: "Перед іменниковою групою ('a major power outage') для позначення причини вживайте прийменник 'due to', а не 'because'."
  },
// ==========================================================================
  // B1 Seviyesi — Paket 8 (Sorular: 36 - 40 / 50)
  // ==========================================================================
  {
    level: "B1",
    sentenceType: "CONTRAST",
    category: "Zıtlık Bildirme (Despite + V-ing)",
    tr: "Yorgun hissetmesine rağmen hemşire gece vardiyasını tamamladı.",
    ua: "По́при те, що вона́ почува́лася вто́мленою, медсестра́ заве́ршила нічну́ змі́ну.",
    uaPron: "POprı te, şço voNA poçuVAlasya VTOMlenoyu, medsestRA zaVERşıla niçNU ZMİnu",
    correctIndex: 0,
    options: [
      {
        en: "Despite feeling tired, the nurse completed the night shift.",
        pron: "diSPAYT Fİİling TAYırd, dı nöörs kımPLİİtıd dı nayt şift",
        tag: "Contrast (Despite + V-ing)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "Despite of feeling tired, the nurse completed the night shift.",
        pron: "diSPAYT ov Fİİling TAYırd, dı nöörs kımPLİİtıd dı nayt şift",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' edatından sonra 'of' kullanılmaz ('in spite of' ile karıştırılmamalıdır)."
      },
      {
        en: "Despite she felt tired, the nurse completed the night shift.",
        pron: "diSPAYT şii felt TAYırd, dı nöörs kımPLİİtıd dı nayt şift",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' doğrudan özne + çekimli fiil ('she felt') almaz; arkasından V-ing ('feeling') veya isim grubu gelmelidir."
      },
      {
        en: "Although feeling tired, the nurse completed the night shift.",
        pron: "oolDOU Fİİling TAYırd, dı nöörs kımPLİİtıd dı nayt şift",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özne olmadan doğrudan V-ing ('feeling') ile zıtlık kurarken 'Although' değil 'Despite' kullanılır."
      },
      {
        en: "Due to feeling tired, the nurse completed the night shift.",
        pron: "duu tuu Fİİling TAYırd, dı nöörs kımPLİİtıd dı nayt şift",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Due to' sebep bildirir; yorgun hissetmesine rağmen vardiyayı tamamlaması beklenmedik bir zıtlık olduğu için 'Despite' gerekir."
      }
    ],
    expTR: "İki cümlenin öznesi aynı olduğunda, 'Despite' edatından sonra fiili '-ing' (Gerund: 'feeling') biçiminde kullanarak zıtlık kurabiliriz.",
    expEN: "When both clauses share the same subject, you can follow 'Despite' with a gerund ('Despite feeling tired') to show contrast.",
    expUA: "Коли обидві частини мають спільний підмет, після 'Despite' можна вжити герундій ('Despite feeling tired') для вираження контрасту."
  },
  {
    level: "B1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (so that + Özne + can)",
    tr: "Ziyaretçilerin yerel tarihi öğrenebilmesi için müze ücretsiz rehberler sunuyor.",
    ua: "Музе́й нада́є безкошто́вні путівники́, щоб відві́дувачі могли́ вивчи́ти місце́ву істо́рію.",
    uaPron: "muZEY nadaYE bezkoşTOVni putivnıKI, şçob vidVİduvaçi mohLI VIVçıtı misTSEvu isTOriyu",
    correctIndex: 2,
    options: [
      {
        en: "The museum offers free guides in order to visitors can learn local history.",
        pron: "dı myuuZİİım Ofırz frii gaydz in ORdır tuu Vİzıtırz ken löörn LOUkıl HİStıri",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' yalnızca yalın fiil (V1) alır; arkasından yeni bir özne + modal ('visitors can learn') gelirken 'so that' kullanılır."
      },
      {
        en: "The museum offers free guides so that visitors could learn local history.",
        pron: "dı myuuZİİım Ofırz frii gaydz sou det Vİzıtırz kud löörn LOUkıl HİStıri",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle Geniş Zamanda ('offers') olduğu için 'so that' yan cümlesinde 'could' yerine 'can' kullanılmalıdır."
      },
      {
        en: "The museum offers free guides so that visitors can learn local history.",
        pron: "dı myuuZİİım Ofırz frii gaydz sou det Vİzıtırz ken löörn LOUkıl HİStıri",
        tag: "Purpose (so that)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "The museum offers free guides so that learning local history.",
        pron: "dı myuuZİİım Ofırz frii gaydz sou det LÖÖRning LOUkıl HİStıri",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra fiil '-ing' almaz; mutlaka 'özne + modal + V1' ('visitors can learn') yapısı gelmelidir."
      },
      {
        en: "The museum offers free guides because of visitors can learn local history.",
        pron: "dı myuuZİİım Ofırz frii gaydz biKOZ ov Vİzıtırz ken löörn LOUkıl HİStıri",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' hem sebep edatıdır hem de tam cümle almaz; amaç bildiren tam cümle için 'so that' gerekir."
      }
    ],
    expTR: "Ana cümle Geniş Zamanda ('offers') olduğunda ve amaç farklı bir özneyi ('visitors') etkilediğinde 'so that + özne + can + V1' kalıbı kullanılır.",
    expEN: "When the main clause is in the present ('offers') and the purpose involves another subject ('visitors'), use 'so that + subject + can + V1'.",
    expUA: "Коли головне речення в теперішньому часі ('offers'), а мета стосується іншого підмета ('visitors'), вживайте 'so that + підмет + can + V1'."
  },
  {
    level: "B1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because of + İsim Grubu)",
    tr: "Açık hava pazarı beklenmedik fırtına yüzünden erken kapandı.",
    ua: "Ву́личний ри́нок зачини́вся ра́но че́рез несподі́вану бу́рю.",
    uaPron: "VUlıçnıy RInok zaçıNIVsya RAno ÇErez nespoDİvanu BUryu",
    correctIndex: 4,
    options: [
      {
        en: "The outdoor market closed early because the unexpected storm.",
        pron: "di AUTdoor MARkıt klouzd ÖÖRli biKOZ di anikSPEKtıd stoorm",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because' bağlacından sonra tam cümle (Özne + Fiil) gelmelidir; yalnızca isim grubu ('the unexpected storm') için 'because of' kullanılır."
      },
      {
        en: "The outdoor market closed early despite the unexpected storm.",
        pron: "di AUTdoor MARkıt klouzd ÖÖRli diSPAYT di anikSPEKtıd stoorm",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'despite' (-e rağmen) zıtlık bildirir; burada pazarın erken kapanma nedeni verildiği için 'because of' gereklidir."
      },
      {
        en: "The outdoor market closed early, so the unexpected storm.",
        pron: "di AUTdoor MARkıt klouzd ÖÖRli, sou di anikSPEKtıd stoorm",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so' sonuç bildirir ve tam cümle alır; isim grubuyla sebep belirtmek için 'because of' kullanılır."
      },
      {
        en: "The outdoor market close early because of the unexpected storm.",
        pron: "di AUTdoor MARkıt klouz ÖÖRli biKOZ ov di anikSPEKtıd stoorm",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Olay geçmişte gerçekleştiği için ana fiil geçmiş zaman ('closed') olmalıdır."
      },
      {
        en: "The outdoor market closed early because of the unexpected storm.",
        pron: "di AUTdoor MARkıt klouzd ÖÖRli biKOZ ov di anikSPEKtıd stoorm",
        tag: "Cause (because of)",
        tagClass: "kt-cause",
        whyNotTR: ""
      }
    ],
    expTR: "Sebebi tam bir cümle yerine bir isim grubuyla ('the unexpected storm') ifade ederken 'because' değil 'because of' edatı kullanılır.",
    expEN: "Use the preposition 'because of' before a noun phrase ('the unexpected storm') instead of 'because'.",
    expUA: "Перед іменниковою групою ('the unexpected storm') для позначення причини вживайте прийменник 'because of', а не 'because'."
  },
  {
    level: "B1",
    sentenceType: "CONTRAST",
    category: "Karşılaştırma ve Zıtlık (while + Tam Cümle)",
    tr: "Kuzey bölgesi bol yağmur alırken, güney kıyısı bütün yaz kurak kalıyor.",
    ua: "Тоді́ як півні́чний регіо́н отри́мує бага́то дощі́в, півде́нне узбере́жжя залиша́ється сухи́м усе́ лі́то.",
    uaPron: "toDİ yak pivNİÇnıy rehiON otRImuye baHAto doşÇİV, pivDENne uzbeREJjya zalıŞAyetsya suHIM uSE Lİto",
    correctIndex: 1,
    options: [
      {
        en: "Despite the northern region receives plenty of rain, the southern coast stays dry all summer.",
        pron: "diSPAYT dı NORdırn Rİİcın riSİİVZ PLENti ov reyn, dı SAdırn koust steyz dray ool SAmır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' tam cümle ('the northern region receives...') almaz; iki bölgeyi doğrudan kıyaslamak için 'While' kullanılır."
      },
      {
        en: "While the northern region receives plenty of rain, the southern coast stays dry all summer.",
        pron: "vayl dı NORdırn Rİİcın riSİİVZ PLENti ov reyn, dı SAdırn koust steyz dray ool SAmır",
        tag: "Contrast (while)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "Due to the northern region receives plenty of rain, the southern coast stays dry all summer.",
        pron: "duu tuu dı NORdırn Rİİcın riSİİVZ PLENti ov reyn, dı SAdırn koust steyz dray ool SAmır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Due to' hem sebep edatıdır hem de tam cümle almaz; doğrudan karşılaştırma için 'While' gerekir."
      },
      {
        en: "While the northern region receives plenty of rain, so the southern coast stays dry all summer.",
        pron: "vayl dı NORdırn Rİİcın riSİİVZ PLENti ov reyn, sou dı SAdırn koust steyz dray ool SAmır",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Cümle başında 'While' kullanıldığında ikinci cümlenin başına sonuç bağlacı 'so' getirilmez."
      },
      {
        en: "While the northern region receive plenty of rain, the southern coast stays dry all summer.",
        pron: "vayl dı NORdırn Rİİcın riSİİV PLENti ov reyn, dı SAdırn koust steyz dray ool SAmır",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'the northern region' tekil özne ('it') olduğu için Geniş Zamanda fiile '-s' takısı eklenmelidir ('receives')."
      }
    ],
    expTR: "İki bölge arasındaki zıt iklim koşullarını ('-iken / oysa') doğrudan kıyaslamak için cümle başında 'While + tam cümle' yapısı kullanılır.",
    expEN: "Use 'While + full clause' at the beginning of a sentence to directly contrast two regions' opposite weather conditions.",
    expUA: "Використовуйте 'While + повне речення' на початку речення для прямого зіставлення протилежних погодних умов двох регіонів."
  },
  {
    level: "B1",
    sentenceType: "PURPOSE",
    category: "Olumsuz Amaç Bildirme (in order not to + Yalın Fiil V1)",
    tr: "Sabah uçuşunu kaçırmamak amacıyla taksiyi erkenden çağırdık.",
    ua: "Ми ви́кликали таксі́ ра́но, щоб не пропусти́ти ра́нковий рейс.",
    uaPron: "mı VIklıkalı takSİ RAno, şçob ne propuSTItı ranKOvıy reys",
    correctIndex: 3,
    options: [
      {
        en: "We called a taxi early in order to not miss the morning flight.",
        pron: "vii koold ı TEKsi ÖÖRli in ORdır tuu nat mis dı MORning flayt",
        tag: "Söz Dizimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Olumsuz amaç yapısında 'not' kelimesi 'to' edatından sonra değil, önce gelir ('in order not to miss')."
      },
      {
        en: "We called a taxi early so that not miss the morning flight.",
        pron: "vii koold ı TEKsi ÖÖRli sou det nat mis dı MORning flayt",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra mutlaka 'özne + modal' ('so that we wouldn't miss') gelmelidir; doğrudan fiil için 'in order not to' kullanılır."
      },
      {
        en: "We called a taxi early in order not to missing the morning flight.",
        pron: "vii koold ı TEKsi ÖÖRli in ORdır nat tuu Mİsing dı MORning flayt",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order not to' kalıbından sonra fiil '-ing' almaz, her zaman yalın halde ('miss') kalır."
      },
      {
        en: "We called a taxi early in order not to miss the morning flight.",
        pron: "vii koold ı TEKsi ÖÖRli in ORdır nat tuu mis dı MORning flayt",
        tag: "Purpose (in order not to)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "We called a taxi early for not miss the morning flight.",
        pron: "vii koold ı TEKsi ÖÖRli for nat mis dı MORning flayt",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille olumsuz amaç belirtirken 'for not + V1' kullanılmaz; 'in order not to + V1' gerekir."
      }
    ],
    expTR: "Olumsuz amaç bildirirken 'not' kelimesi her zaman 'to' edatının önüne gelir: 'in order not to + yalın fiil (V1)' ('in order not to miss').",
    expEN: "For negative purpose, always place 'not' before 'to': 'in order not to + base verb' ('in order not to miss').",
    expUA: "Для заперечної мети завжди ставте 'not' перед 'to': 'in order not to + початкове дієслово' ('in order not to miss')."
  },
// ==========================================================================
  // B1 Seviyesi — Paket 9 (Sorular: 41 - 45 / 50)
  // ==========================================================================
  {
    level: "B1",
    sentenceType: "CONTRAST",
    category: "Zıtlık Bildirme (In spite of + V-ing)",
    tr: "Küçük bir harita taşımasına rağmen turist mahalledeki yanlış sokağa girdi.",
    ua: "Незважа́ючи на те, що тури́ст мав мале́ньку ка́рту, він зверну́в не на ту ву́лицю в райо́ні.",
    uaPron: "nezvaJAyuçı na te, şço tuRIST mav maLENku KARtu, vin zverNUV ne na tu VUlıtsyu v raYOni",
    correctIndex: 2,
    options: [
      {
        en: "In spite carrying a small map, the tourist turned onto the wrong street in the neighborhood.",
        pron: "in spayt KEriying ı smool mep, dı TUrist töörnd ANtuu dı rong striit in dı NEYbırhud",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'In spite' tek başına kullanılmaz; mutlaka 'of' edatıyla birlikte ('In spite of') yazılmalıdır."
      },
      {
        en: "Although carrying a small map, the tourist turned onto the wrong street in the neighborhood.",
        pron: "oolDOU KEriying ı smool mep, dı TUrist töörnd ANtuu dı rong striit in dı NEYbırhud",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Özne olmadan doğrudan V-ing ('carrying') ile zıtlık kurarken 'Although' değil 'In spite of' kullanılır."
      },
      {
        en: "In spite of carrying a small map, the tourist turned onto the wrong street in the neighborhood.",
        pron: "in spayt ov KEriying ı smool mep, dı TUrist töörnd ANtuu dı rong striit in dı NEYbırhud",
        tag: "Contrast (In spite of + V-ing)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "In spite of he carried a small map, the tourist turned onto the wrong street in the neighborhood.",
        pron: "in spayt ov hii KEridd ı smool mep, dı TUrist töörnd ANtuu dı rong striit in dı NEYbırhud",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'In spite of' doğrudan özne + çekimli fiil ('he carried') almaz; arkasından V-ing ('carrying') veya isim grubu gelmelidir."
      },
      {
        en: "Due to carrying a small map, the tourist turned onto the wrong street in the neighborhood.",
        pron: "duu tuu KEriying ı smool mep, dı TUrist töörnd ANtuu dı rong striit in dı NEYbırhud",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Due to' sebep bildirir; haritası olmasına rağmen yanlış sokağa girmesi beklenmedik bir zıtlık olduğu için 'In spite of' gerekir."
      }
    ],
    expTR: "'In spite of' edatından sonra fiil gelirse mutlaka '-ing' (Gerund: 'carrying') biçiminde kullanılır; doğrudan özne + çekimli fiil almaz.",
    expEN: "When a verb follows 'In spite of', it must take the '-ing' form ('carrying'), never a finite clause.",
    expUA: "Якщо після 'In spite of' йде дієслово, воно обов'язково вживається у формі '-ing' ('carrying')."
  },
  {
    level: "B1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (so that + Özne + could)",
    tr: "Müzisyen salondaki herkesin onu duyabilmesi için mikrofonu ayarladı.",
    ua: "Музика́нт налаштува́в мікрофо́н, щоб ко́жен у за́лі міг йо́го почу́ти.",
    uaPron: "muzıKANT nalaştuVAV mikroFON, şçob KOjen u ZAli mih yoHO poÇUtı",
    correctIndex: 4,
    options: [
      {
        en: "The musician adjusted the microphone in order to everyone in the hall could hear him.",
        pron: "dı myuuZİşın ıCAStıd dı MAYkrıfoun in ORdır tuu EVrivan in dı hool kud hiir him",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' yalnızca yalın fiil (V1) alır; arkasından yeni bir özne + modal ('everyone could hear') gelirken 'so that' kullanılır."
      },
      {
        en: "The musician adjusted the microphone so that everyone in the hall can hear him.",
        pron: "dı myuuZİşın ıCAStıd dı MAYkrıfoun sou det EVrivan in dı hool ken hiir him",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle geçmiş zamanda ('adjusted') olduğu için 'so that' yan cümlesinde 'can' yerine 'could' kullanılmalıdır."
      },
      {
        en: "The musician adjusted the microphone because of everyone in the hall could hear him.",
        pron: "dı myuuZİşın ıCAStıd dı MAYkrıfoun biKOZ ov EVrivan in dı hool kud hiir him",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' hem sebep edatıdır hem de tam cümle almaz; amaç bildiren tam cümle için 'so that' gerekir."
      },
      {
        en: "The musician adjusted the microphone so that hearing him in the hall.",
        pron: "dı myuuZİşın ıCAStıd dı MAYkrıfoun sou det Hİİring him in dı hool",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra fiil '-ing' almaz; mutlaka 'özne + modal + V1' ('everyone could hear') yapısı gelmelidir."
      },
      {
        en: "The musician adjusted the microphone so that everyone in the hall could hear him.",
        pron: "dı myuuZİşın ıCAStıd dı MAYkrıfoun sou det EVrivan in dı hool kud hiir him",
        tag: "Purpose (so that)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      }
    ],
    expTR: "Amaç cümlesinin öznesi ana cümleden farklı olduğunda ('the musician' / 'everyone'), geçmiş zamanda 'so that + özne + could + V1' kalıbı kullanılır.",
    expEN: "When the purpose clause has a different subject ('everyone'), use 'so that + subject + could + V1' in past contexts.",
    expUA: "Коли підмет мети інший ('everyone'), у минулому часі використовуйте 'so that + підмет + could + V1'."
  },
  {
    level: "B1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (due to + İsim Grubu)",
    tr: "Akşam feribotu limandaki yoğun sis nedeniyle bir saat ertelendi.",
    ua: "Вечі́рній поро́м затрима́ли на годи́ну че́рез густи́й тума́н у га́вані.",
    uaPron: "veÇİRniy poROM zatRImalı na hoDInu ÇErez huSTIY tuMAN u HAvani",
    correctIndex: 0,
    options: [
      {
        en: "The evening ferry was delayed for an hour due to thick fog at the harbor.",
        pron: "di İİVning FEri vaz diLEYD for en AUır duu tuu thik fag et dı HARbır",
        tag: "Cause (due to)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "The evening ferry was delayed for an hour because thick fog at the harbor.",
        pron: "di İİVning FEri vaz diLEYD for en AUır biKOZ thik fag et dı HARbır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because' bağlacından sonra tam cümle (Özne + Fiil) gelmelidir; yalnızca isim grubu ('thick fog at the harbor') için 'due to' kullanılır."
      },
      {
        en: "The evening ferry was delayed for an hour despite thick fog at the harbor.",
        pron: "di İİVning FEri vaz diLEYD for en AUır diSPAYT thik fag et dı HARbır",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'despite' (-e rağmen) zıtlık bildirir; burada gecikme nedeni verildiği için 'due to' gereklidir."
      },
      {
        en: "The evening ferry was delayed for an hour, so thick fog at the harbor.",
        pron: "di İİVning FEri vaz diLEYD for en AUır, sou thik fag et dı HARbır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so' sonuç bildirir ve tam cümle alır; isim grubuyla sebep belirtmek için 'due to' kullanılır."
      },
      {
        en: "The evening ferry delayed for an hour due to thick fog at the harbor.",
        pron: "di İİVning FEri diLEYD for en AUır duu tuu thik fag et dı HARbır",
        tag: "Edilgen Çatı Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Feribot kendi kendini ertelemez; edilgen geçmiş zaman ('was delayed') kullanılmalıdır."
      }
    ],
    expTR: "Sebebi tam bir cümle yerine bir isim grubuyla ('thick fog at the harbor') ifade ederken 'because' değil 'due to' edatı kullanılır.",
    expEN: "Use the preposition 'due to' before a noun phrase ('thick fog at the harbor') instead of 'because'.",
    expUA: "Перед іменниковою групою ('thick fog at the harbor') для позначення причини вживайте прийменник 'due to', а не 'because'."
  },
  {
    level: "B1",
    sentenceType: "CONTRAST",
    category: "Karşılaştırma ve Zıtlık (whereas + Tam Cümle)",
    tr: "Ben hafta sonları doğada yürüyüş yapmayı severken kuzenim evde resim yapmayı tercih ediyor.",
    ua: "Я люблю́ гуля́ти на приро́ді у вихідні́, тоді́ як мій кузе́н віддає́ перева́гу малюва́нню вдо́ма.",
    uaPron: "ya lyubLYU huLYAtı na prıROdi u vıhidNİ, toDİ yak miy kuZEN viddaYE pereVAhu malyuVANnyu VDOma",
    correctIndex: 3,
    options: [
      {
        en: "I love walking in nature on weekends, despite my cousin prefers painting at home.",
        pron: "ay lav VOOking in NEYçır on Vİİkendz, diSPAYT may KAzın priFÖÖRZ PEYNting et houm",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'despite' tam cümle ('my cousin prefers...') almaz; iki kişinin zıt tercihlerini kıyaslamak için 'whereas' kullanılır."
      },
      {
        en: "I love walking in nature on weekends, due to my cousin prefers painting at home.",
        pron: "ay lav VOOking in NEYçır on Vİİkendz, duu tuu may KAzın priFÖÖRZ PEYNting et houm",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'due to' hem sebep edatıdır hem de tam cümle almaz; doğrudan karşılaştırma için 'whereas' gerekir."
      },
      {
        en: "I love walking in nature on weekends, so my cousin prefers painting at home.",
        pron: "ay lav VOOking in NEYçır on Vİİkendz, sou may KAzın priFÖÖRZ PEYNting et houm",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'so' sonuç bildirir; burada iki kişinin zıt hafta sonu tercihleri karşılaştırıldığı için 'whereas' (-iken / oysa) kullanılmalıdır."
      },
      {
        en: "I love walking in nature on weekends, whereas my cousin prefers painting at home.",
        pron: "ay lav VOOking in NEYçır on Vİİkendz, veerEZ may KAzın priFÖÖRZ PEYNting et houm",
        tag: "Contrast (whereas)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "I love walking in nature on weekends, whereas my cousin prefer painting at home.",
        pron: "ay lav VOOking in NEYçır on Vİİkendz, veerEZ may KAzın priFÖÖR PEYNting et houm",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'my cousin' tekil özne ('he/she') olduğu için Geniş Zamanda fiile '-s' takısı eklenmelidir ('prefers')."
      }
    ],
    expTR: "İki kişi arasındaki zıt tercihleri ('oysa / -iken') doğrudan kıyaslamak için virgülden sonra 'whereas + tam cümle' yapısı kullanılır.",
    expEN: "Use 'whereas + full clause' after a comma to directly contrast two people's opposite preferences.",
    expUA: "Використовуйте 'whereas + повне речення' після коми для прямого зіставлення протилежних уподобань двох людей."
  },
  {
    level: "B1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (because of + İsim Grubu)",
    tr: "Yolcular tren istasyonundaki uzun bilet kuyruğu yüzünden beklemek zorunda kaldı.",
    ua: "Пасажи́рам довело́ся чека́ти че́рез до́вгу че́ргу за квитка́ми на залізни́чній ста́нції.",
    uaPron: "pasaJİram doveLOsya çeKAtı ÇErez DOVhu ÇERhu za kvıtKAmı na zalizNIÇniy STANtsiyi",
    correctIndex: 1,
    options: [
      {
        en: "Passengers had to wait because the long ticket line at the train station.",
        pron: "PEsıncırz hed tuu veyt biKOZ dı long Tİkıt layn et dı treyn STEYşın",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because' bağlacından sonra tam cümle (Özne + Fiil) gelmelidir; yalnızca isim grubu ('the long ticket line...') için 'because of' kullanılır."
      },
      {
        en: "Passengers had to wait because of the long ticket line at the train station.",
        pron: "PEsıncırz hed tuu veyt biKOZ ov dı long Tİkıt layn et dı treyn STEYşın",
        tag: "Cause (because of)",
        tagClass: "kt-cause",
        whyNotTR: ""
      },
      {
        en: "Passengers had to wait despite the long ticket line at the train station.",
        pron: "PEsıncırz hed tuu veyt diSPAYT dı long Tİkıt layn et dı treyn STEYşın",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'despite' (-e rağmen) zıtlık bildirir; burada bekleme nedeni verildiği için 'because of' gereklidir."
      },
      {
        en: "Passengers had to wait, so the long ticket line at the train station.",
        pron: "PEsıncırz hed tuu veyt, sou dı long Tİkıt layn et dı treyn STEYşın",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so' sonuç bildirir ve tam cümle alır; isim grubuyla sebep belirtmek için 'because of' kullanılır."
      },
      {
        en: "Passengers have to wait because of the long ticket line at the train station.",
        pron: "PEsıncırz hev tuu veyt biKOZ ov dı long Tİkıt layn et dı treyn STEYşın",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Olay geçmişte gerçekleştiği için 'have to' yerine geçmiş zaman ('had to') kullanılmalıdır."
      }
    ],
    expTR: "Sebebi tam bir cümle yerine bir isim grubuyla ('the long ticket line at the train station') ifade ederken 'because' değil 'because of' edatı kullanılır.",
    expEN: "Use the preposition 'because of' before a noun phrase ('the long ticket line at the train station') instead of 'because'.",
    expUA: "Перед іменниковою групою ('the long ticket line at the train station') для позначення причини вживайте прийменник 'because of', а не 'because'."
  },
// ==========================================================================
  // B1 Seviyesi — Paket 10 (Sorular: 46 - 50 / 50 — B1 TAMAMLANDI!)
  // ==========================================================================
  {
    level: "B1",
    sentenceType: "CONTRAST",
    category: "Zıtlık Bildirme (Despite + İsim Grubu)",
    tr: "Yoğun iş programına rağmen doktor akşam seminerine katıldı.",
    ua: "По́при щі́льний робо́чий гра́фік, лі́кар відві́дав вечі́рній семіна́р.",
    uaPron: "POprı ŞÇİLniy roBOçıy HRAfik, Lİkar vidVİdav veÇİRniy semiNAR",
    correctIndex: 1,
    options: [
      {
        en: "Despite of her busy work schedule, the doctor attended the evening seminar.",
        pron: "diSPAYT ov höör Bİzi vöörk SKEcuul, dı DAKtır ıTENdıd di İİVning SEMınar",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' edatından sonra 'of' kullanılmaz ('in spite of' ile karıştırılmamalıdır)."
      },
      {
        en: "Despite her busy work schedule, the doctor attended the evening seminar.",
        pron: "diSPAYT höör Bİzi vöörk SKEcuul, dı DAKtır ıTENdıd di İİVning SEMınar",
        tag: "Contrast (Despite)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "Although her busy work schedule, the doctor attended the evening seminar.",
        pron: "oolDOU höör Bİzi vöörk SKEcuul, dı DAKtır ıTENdıd di İİVning SEMınar",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Although' arkasından yalnızca isim grubu ('her busy work schedule') alamaz, tam cümle (Özne + Fiil) gerektirir."
      },
      {
        en: "Due to her busy work schedule, the doctor attended the evening seminar.",
        pron: "duu tuu höör Bİzi vöörk SKEcuul, dı DAKtır ıTENdıd di İİVning SEMınar",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Due to' sebep bildirir; yoğun programına rağmen seminere katılması beklenmedik bir zıtlık olduğu için 'Despite' gerekir."
      },
      {
        en: "Despite her busy work schedule, but the doctor attended the evening seminar.",
        pron: "diSPAYT höör Bİzi vöörk SKEcuul, bat dı DAKtır ıTENdıd di İİVning SEMınar",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' ile başlayan zıtlık cümlelerinde ikinci cümlenin başına 'but' bağlacı getirilmez."
      }
    ],
    expTR: "Bir isim grubu ('her busy work schedule') ile zıtlık kurarken 'of' kullanmadan doğrudan 'Despite + İsim Grubu' yapısı tercih edilir.",
    expEN: "Use 'Despite + Noun Phrase' ('Despite her busy work schedule') without 'of' to express contrast.",
    expUA: "Щоб виразити контраст з іменниковою групою ('her busy work schedule'), використовуйте 'Despite' без прийменника 'of'."
  },
  {
    level: "B1",
    sentenceType: "PURPOSE",
    category: "Amaç Bildirme (so that + Özne + could)",
    tr: "Öğrencilerin deneyleri güvenle yapabilmesi için fen öğretmeni talimatları açıkladı.",
    ua: "Вчи́тель природозна́вства поясни́в інстру́кції, щоб у́чні могли́ безпе́чно проводи́ти до́сліди.",
    uaPron: "VÇItel prırodoZNAVstva poyasNIV inSTRUKtsiyi, şçob UÇni mohLI bezPEÇno provoDItı DOSlidı",
    correctIndex: 3,
    options: [
      {
        en: "The science teacher explained the instructions in order to the students could do the experiments safely.",
        pron: "dı SAYıns Tİİçır iksPLEYND di inSTRAKşınz in ORdır tuu dı STUUdınts kud duu di iksPErımınts SEYFli",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order to' yalnızca yalın fiil (V1) alır; arkasından yeni bir özne + modal ('the students could do') gelirken 'so that' kullanılır."
      },
      {
        en: "The science teacher explained the instructions so that the students can do the experiments safely.",
        pron: "dı SAYıns Tİİçır iksPLEYND di inSTRAKşınz sou det dı STUUdınts ken duu di iksPErımınts SEYFli",
        tag: "Zaman Uyumu Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Ana cümle geçmiş zamanda ('explained') olduğu için 'so that' yan cümlesinde 'can' yerine 'could' kullanılmalıdır."
      },
      {
        en: "The science teacher explained the instructions because of the students could do the experiments safely.",
        pron: "dı SAYıns Tİİçır iksPLEYND di inSTRAKşınz biKOZ ov dı STUUdınts kud duu di iksPErımınts SEYFli",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because of' hem sebep edatıdır hem de tam cümle almaz; amaç bildiren tam cümle için 'so that' gerekir."
      },
      {
        en: "The science teacher explained the instructions so that the students could do the experiments safely.",
        pron: "dı SAYıns Tİİçır iksPLEYND di inSTRAKşınz sou det dı STUUdınts kud duu di iksPErımınts SEYFli",
        tag: "Purpose (so that)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "The science teacher explained the instructions so that doing the experiments safely.",
        pron: "dı SAYıns Tİİçır iksPLEYND di inSTRAKşınz sou det DUUing di iksPErımınts SEYFli",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra fiil '-ing' almaz; mutlaka 'özne + modal + V1' ('the students could do') yapısı gelmelidir."
      }
    ],
    expTR: "Amaç cümlesinin öznesi ana cümleden farklı olduğunda ('the science teacher' / 'the students'), geçmiş zamanda 'so that + özne + could + V1' kalıbı kullanılır.",
    expEN: "When the purpose clause has a different subject ('the students'), use 'so that + subject + could + V1' in past contexts.",
    expUA: "Коли підмет мети інший ('the students'), у минулому часі використовуйте 'so that + підмет + could + V1'."
  },
  {
    level: "B1",
    sentenceType: "CAUSE_EFFECT",
    category: "Sebep Bildirme (due to + İsim Grubu)",
    tr: "Şehir merkezindeki yoğun inşaat çalışmaları nedeniyle otobüs güzergâhı değiştirildi.",
    ua: "Авто́бусний маршру́т зміни́ли че́рез інтенси́вні будіве́льні робо́ти в це́нтрі мі́ста.",
    uaPron: "avTObusnıy marŞRUT zmiNIlı ÇErez intenSIVni budiVELni roBOtı v TSENtri MİSta",
    correctIndex: 4,
    options: [
      {
        en: "The bus route was changed because heavy construction work in the city center.",
        pron: "dı bas ruut vaz çeyncd biKOZ HEvi kınSTRAKşın vöörk in dı Sİti SENtır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'because' bağlacından sonra tam cümle (Özne + Fiil) gelmelidir; yalnızca isim grubu ('heavy construction work...') için 'due to' kullanılır."
      },
      {
        en: "The bus route was changed despite heavy construction work in the city center.",
        pron: "dı bas ruut vaz çeyncd diSPAYT HEvi kınSTRAKşın vöörk in dı Sİti SENtır",
        tag: "Anlam Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'despite' (-e rağmen) zıtlık bildirir; burada güzergâhın değiştirilme nedeni verildiği için 'due to' gereklidir."
      },
      {
        en: "The bus route was changed, so heavy construction work in the city center.",
        pron: "dı bas ruut vaz çeyncd, sou HEvi kınSTRAKşın vöörk in dı Sİti SENtır",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so' sonuç bildirir ve tam cümle alır; isim grubuyla sebep belirtmek için 'due to' kullanılır."
      },
      {
        en: "The bus route changed due to heavy construction work in the city center.",
        pron: "dı bas ruut çeyncd duu tuu HEvi kınSTRAKşın vöörk in dı Sİti SENtır",
        tag: "Edilgen Çatı Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Otobüs güzergâhı kendi kendini değiştirmez; edilgen geçmiş zaman ('was changed') kullanılmalıdır."
      },
      {
        en: "The bus route was changed due to heavy construction work in the city center.",
        pron: "dı bas ruut vaz çeyncd duu tuu HEvi kınSTRAKşın vöörk in dı Sİti SENtır",
        tag: "Cause (due to)",
        tagClass: "kt-cause",
        whyNotTR: ""
      }
    ],
    expTR: "Sebebi tam bir cümle yerine bir isim grubuyla ('heavy construction work in the city center') ifade ederken 'because' değil 'due to' edatı kullanılır.",
    expEN: "Use the preposition 'due to' before a noun phrase ('heavy construction work in the city center') instead of 'because'.",
    expUA: "Перед іменниковою групою ('heavy construction work in the city center') для позначення причини вживайте прийменник 'due to', а не 'because'."
  },
  {
    level: "B1",
    sentenceType: "CONTRAST",
    category: "Karşılaştırma ve Zıtlık (while + Tam Cümle)",
    tr: "Bazı müşteriler çevrimiçi alışveriş yapmayı tercih ederken, diğerleri yerel mağazaları ziyaret etmekten hoşlanıyor.",
    ua: "Тоді́ як де́які кліє́нти волі́ють купува́ти онла́йн, і́нші лю́блять відві́дувати місце́ві магази́ни.",
    uaPron: "toDİ yak DEyakı kliYENtı voLİyut kupuVAtı onLAYN, İNşi LYUBlyat vidVİduvatı misTSEvi mahaZInı",
    correctIndex: 0,
    options: [
      {
        en: "While some customers prefer shopping online, others enjoy visiting local stores.",
        pron: "vayl sam KAStımırz priFÖÖR ŞAping onLAYN, Adırz inCOY Vİzıting LOUkıl stoorz",
        tag: "Contrast (while)",
        tagClass: "kt-contrast",
        whyNotTR: ""
      },
      {
        en: "Despite some customers prefer shopping online, others enjoy visiting local stores.",
        pron: "diSPAYT sam KAStımırz priFÖÖR ŞAping onLAYN, Adırz inCOY Vİzıting LOUkıl stoorz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Despite' tam cümle ('some customers prefer...') almaz; iki grubun zıt tercihlerini kıyaslamak için 'While' kullanılır."
      },
      {
        en: "Due to some customers prefer shopping online, others enjoy visiting local stores.",
        pron: "duu tuu sam KAStımırz priFÖÖR ŞAping onLAYN, Adırz inCOY Vİzıting LOUkıl stoorz",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'Due to' hem sebep edatıdır hem de tam cümle almaz; doğrudan karşılaştırma için 'While' gerekir."
      },
      {
        en: "While some customers prefer shopping online, so others enjoy visiting local stores.",
        pron: "vayl sam KAStımırz priFÖÖR ŞAping onLAYN, sou Adırz inCOY Vİzıting LOUkıl stoorz",
        tag: "Çift Bağlaç Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Cümle başında 'While' kullanıldığında ikinci cümlenin başına sonuç bağlacı 'so' getirilmez."
      },
      {
        en: "While some customers prefers shopping online, others enjoy visiting local stores.",
        pron: "vayl sam KAStımırz priFÖÖRZ ŞAping onLAYN, Adırz inCOY Vİzıting LOUkıl stoorz",
        tag: "Fiil Çekimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "'some customers' çoğul özne olduğu için Geniş Zamanda fiile '-s' takısı eklenmez ('prefer')."
      }
    ],
    expTR: "İki farklı grubun zıt alışveriş alışkanlıklarını ('-iken / oysa') doğrudan kıyaslamak için cümle başında 'While + tam cümle' yapısı kullanılır.",
    expEN: "Use 'While + full clause' at the beginning of a sentence to directly contrast two groups' opposite shopping preferences.",
    expUA: "Використовуйте 'While + повне речення' на початку речення для прямого зіставлення протилежних уподобань двох груп."
  },
  {
    level: "B1",
    sentenceType: "PURPOSE",
    category: "Olumsuz Amaç Bildirme (in order not to + Yalın Fiil V1)",
    tr: "Karanlık yolda düşmemek amacıyla yürüyüşçü parlak bir el feneri kullandı.",
    ua: "Тури́ст викори́стовував яскра́вий ліхта́рик, щоб не впа́сти на те́мній сте́жці.",
    uaPron: "tuRIST vıkorısTOvuvav yasKRAvıy lihTArık, şçob ne VPAstı na TEMniy STEJtsi",
    correctIndex: 2,
    options: [
      {
        en: "The hiker used a bright flashlight in order to not fall on the dark path.",
        pron: "dı HAYkır yuuzd ı brayt FLEŞlayt in ORdır tuu nat fool on dı dark peth",
        tag: "Söz Dizimi Hatası",
        tagClass: "kt-trap",
        whyNotTR: "Olumsuz amaç yapısında 'not' kelimesi 'to' edatından sonra değil, önce gelir ('in order not to fall')."
      },
      {
        en: "The hiker used a bright flashlight so that not fall on the dark path.",
        pron: "dı HAYkır yuuzd ı brayt FLEŞlayt sou det nat fool on dı dark peth",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'so that' bağlacından sonra mutlaka 'özne + modal' ('so that he wouldn't fall') gelmelidir; doğrudan fiil için 'in order not to' kullanılır."
      },
      {
        en: "The hiker used a bright flashlight in order not to fall on the dark path.",
        pron: "dı HAYkır yuuzd ı brayt FLEŞlayt in ORdır nat tuu fool on dı dark peth",
        tag: "Purpose (in order not to)",
        tagClass: "kt-purpose",
        whyNotTR: ""
      },
      {
        en: "The hiker used a bright flashlight in order not to falling on the dark path.",
        pron: "dı HAYkır yuuzd ı brayt FLEŞlayt in ORdır nat tuu FOOling on dı dark peth",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "'in order not to' kalıbından sonra fiil '-ing' almaz, her zaman yalın halde ('fall') kalır."
      },
      {
        en: "The hiker used a bright flashlight for not fall on the dark path.",
        pron: "dı HAYkır yuuzd ı brayt FLEŞlayt for nat fool on dı dark peth",
        tag: "Hatalı Kalıp",
        tagClass: "kt-trap",
        whyNotTR: "Fiille olumsuz amaç belirtirken 'for not + V1' kullanılmaz; 'in order not to + V1' gerekir."
      }
    ],
    expTR: "Olumsuz amaç bildirirken 'not' kelimesi her zaman 'to' edatının önüne gelir: 'in order not to + yalın fiil (V1)' ('in order not to fall').",
    expEN: "For negative purpose, always place 'not' before 'to': 'in order not to + base verb' ('in order not to fall').",
    expUA: "Для заперечної мети завжди ставте 'not' перед 'to': 'in order not to + початкове дієслово' ('in order not to fall')."
  }
  ];
