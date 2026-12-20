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
  }
  ];
