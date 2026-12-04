const NV_QUESTION_BANK = [
    {
      level: "A1",
      sentenceType: "NOMINAL",
      category: "Yer Bloğu (BE)",
      tr: "Biz okuldayız. (Yer / Durum)",
      ua: "Ми в шко&#769;лі.",
      uaPron: "mı v ŞKOli",
      correctIndex: 1,
      expTR: "Cümlede 'gitmek' gibi bir hareket yoktur; nerede olduğumuz (okulda-yız) bildiriliyor. Bu yüzden İngilizcede 'are' zorunludur.",
      expEN: "There is no action here, only location/state. Therefore, 'are' is required: 'We are at school.'",
      expUA: "У реченні немає дії, лише місце перебування. Тому в англійській обов'язково вживається 'are'.",
      options: [
        { en: "We go to school.", pron: "vii GOU tuu skuul", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "'We go to school' 'Okula gideriz' (eylem) demektir; oysa burada 'okuldayız' (durum) soruluyor." },
        { en: "We are at school.", pron: "vii aar et SKUUL", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "We are go to school.", pron: "vii aar GOU tuu skuul", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' yardımcı fiili ile 'go' fiili yalın hâlde yan yana gelemez." },
        { en: "We do at school.", pron: "vii duu et SKUUL", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'do' eylem cümlelerinde kullanılır; içinde fiil olmayan yer bildiren cümlede kullanılmaz." },
        { en: "We went to school.", pron: "vii vent tuu SKUUL", tag: "Fiil/Geçmiş", tagClass: "kt-verbal", whyNotTR: "'We went to school' 'Okula gittik' (geçmiş eylem) anlamındadır." }
      ]
    },
    {
      level: "A1",
      sentenceType: "VERBAL",
      category: "Genel Eylem (DO/Verb)",
      tr: "Biz okula gideriz. (Genel Eylem)",
      ua: "Ми хо&#769;димо до шко&#769;ли.",
      uaPron: "mı HOdımo do ŞKOlɪ",
      correctIndex: 0,
      expTR: "Cümlede 'gitmek' eylemi olduğu için 'am/is/are' kesinlikle kullanılmaz. Doğrudan fiil (go) gelir.",
      expEN: "Since 'go' is an action verb, 'am/is/are' must not be used. Use the base verb 'go' directly.",
      expUA: "Оскільки є дія (ходити/йти), допоміжні дієслова 'am/is/are' не вживаються.",
      options: [
        { en: "We go to school.", pron: "vii GOU tuu skuul", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "We are at school.", pron: "vii aar et SKUUL", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "'We are at school' 'Okuldayız' (yer/durum) demektir; gitme eylemi bildirmez." },
        { en: "We are go to school.", pron: "vii aar GOU tuu skuul", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Fiil cümlesinde özne ile yalın fiil arasına 'are' girmez." },
        { en: "We are goes to school.", pron: "vii aar GOUZ tuu skuul", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Hem 'are' kullanılmış hem de 'we' öznesine '-es' takısı eklenmiştir." },
        { en: "Are we go to school.", pron: "aar vii GOU tuu skuul", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Fiil cümlesinde soru bile olsa 'Are' kullanılmaz ('Do we go' gerekir)." }
      ]
    },
    {
      level: "A1",
      sentenceType: "NOMINAL",
      category: "Edat Bloğu (about)",
      tr: "Toplantı sağlık hakkındadır.",
      ua: "Зу&#769;стріч про здоро&#769;в'я.",
      uaPron: "ZUStriç pro zdoROVya",
      correctIndex: 2,
      expTR: "'Sağlık hakkında-dır' ifadesinde eylem yoktur. Türkçedeki '-dır' eki yerine İngilizcede 'is' kullanılır.",
      expEN: "No action is performed; 'is' links the subject to the prepositional phrase 'about health'.",
      expUA: "Дія відсутня; 'is' виконує роль зв'язки (є) перед блоком 'about health'.",
      options: [
        { en: "The meeting talks about health.", pron: "dı Mİİting tooks ıBAUT helt", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Burada 'konuşur' (talks) fiili değil, 'hakkındadır' durumu soruluyor." },
        { en: "The meeting does about health.", pron: "dı Mİİting daz ıBAUT helt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'does' fiil cümlelerinde kullanılır; tek başına '-dır' eki yerine geçmez." },
        { en: "The meeting is about health.", pron: "dı Mİİting iz ıBAUT helt", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "The meeting are about health.", pron: "dı Mİİting aar ıBAUT helt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'The meeting' tekil olduğu için 'are' değil 'is' alır." },
        { en: "The meeting was about health.", pron: "dı Mİİting vaz ıBAUT helt", tag: "İsim/Geçmiş", tagClass: "kt-nominal", whyNotTR: "'was' geçmiş zaman ('hakkındaydı') bildirir." }
      ]
    },
    {
      level: "A1",
      sentenceType: "VERBAL",
      category: "Sıfat vs. Fiil Tuzağı",
      tr: "Sana katılıyorum / Seninle aynı fikirdeyim.",
      ua: "Я зго&#769;ден з тобо&#769;ю.",
      uaPron: "ya ZHOden z toBOyu",
      correctIndex: 3,
      expTR: "Türkçede 'aynı fikirde-yim' isim cümlesi gibi görünse de İngilizcede 'agree' bir fiildir (katılmak); önüne 'am' almaz.",
      expEN: "'Agree' is a main verb in English, not an adjective. Never say 'I am agree'.",
      expUA: "В англійській мові 'agree' — це дієслово (погоджуватися), тому 'am' перед ним не ставиться.",
      options: [
        { en: "I am agree with you.", pron: "ay em ıGRİİ vit yuu", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'agree' sıfat değil fiildir; önüne 'am' getirilmesi en yaygın Türk-İngilizce hatasıdır." },
        { en: "I am agrees with you.", pron: "ay em ıGRİİZ vit yuu", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Hem 'am' hem '-s' takısı birlikte hatalı kullanılmıştır." },
        { en: "I do agree not with you.", pron: "ay duu ıGRİİ nat vit yuu", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Olumlu anlamlı bir cümleye 'not' eklenmiştir." },
        { en: "I agree with you.", pron: "ay ıGRİİ vit yuu", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "I was agree with you.", pron: "ay vaz ıGRİİ vit yuu", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geçmişte bile 'was agree' denmez ('I agreed' denir)." }
      ]
    },
    {
      level: "A2",
      sentenceType: "VERBAL",
      category: "Olumsuz Cümle Ayrımı",
      tr: "O cevabı bilmiyor.",
      ua: "Вона&#769; не зна&#769;є ві&#769;дповіді.",
      uaPron: "voNA ne ZNAye VİDpovidi",
      correctIndex: 4,
      expTR: "'Bilmek' (know) bir fiildir. Olumsuz yaparken 'is not' değil, 3. tekil şahıs olduğu için 'does not (doesn't)' kullanılır.",
      expEN: "'Know' is an action/state verb, not a noun or adjective. Negate it with 'does not' for 'she'.",
      expUA: "Дієслово 'know' заперечується за допомогою 'does not', а не 'is not'.",
      options: [
        { en: "She is not know the answer.", pron: "şii iz nat NOU dı ENsır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Fiil cümlesi 'is not' ile olumsuz yapılmaz; 'does not' gerekir." },
        { en: "She not knows the answer.", pron: "şii nat NOUZ dı ENsır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "İngilizcede yardımcı fiil (does) olmadan fiilin önüne tek başına 'not' konmaz." },
        { en: "She is not ready for the answer.", pron: "şii iz nat REdi for dı ENsır", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu cümle 'Cevaba hazır değil' anlamına gelir." },
        { en: "She do not know the answer.", pron: "şii duu nat NOU dı ENsır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'She' öznesi için 'do not' değil 'does not' kullanılır." },
        { en: "She does not know the answer.", pron: "şii daz nat NOU dı ENsır", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" }
      ]
    },
    {
      level: "A2",
      sentenceType: "NOMINAL",
      category: "Zaman Bloğu (until)",
      tr: "O saat 11'e kadar iştedir.",
      ua: "Він на робо&#769;ті до одина&#769;дцятої.",
      uaPron: "vin na roBOti do odıNADtsyatoyi",
      correctIndex: 0,
      expTR: "'Saat 11'e kadar işte-dir' cümlesinde çalışmak eylemi değil, işte bulunma durumu vardır. Bu yüzden 'is at work' kullanılır.",
      expEN: "'At work' is a prepositional place phrase (state), so 'is' is required.",
      expUA: "'At work' — це прийменниковий зворот місця (стан), тому потрібне дієслово-зв'язка 'is'.",
      options: [
        { en: "He is at work until 11.", pron: "hii iz et VÖRK anTİL iLEvın", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "He works until 11.", pron: "hii VÖRKS anTİL iLEvın", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "'He works until 11' '11'e kadar çalışır' (eylem) demektir; 'iştedir' (yer) anlamı için 'is at work' gerekir." },
        { en: "He is work until 11.", pron: "hii iz VÖRK anTİL iLEvın", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'at' edatı unutulduğu için 'is' ile 'work' fiili yan yana kalmış ve hatalı olmuştur." },
        { en: "He does at work until 11.", pron: "hii daz et VÖRK anTİL iLEvın", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yer bildiren 'at work' bloğunun önüne 'does' gelmez." },
        { en: "He was at work until 11.", pron: "hii vaz et VÖRK anTİL iLEvın", tag: "İsim/Geçmiş", tagClass: "kt-nominal", whyNotTR: "'was' geçmiş zaman ('işteydi') bildirir." }
      ]
    },
    {
      level: "A2",
      sentenceType: "VERBAL",
      category: "Soru Cümlesi Ayrımı",
      tr: "Burada mı çalışıyorsun?",
      ua: "Ти тут працю&#769;єш?",
      uaPron: "tı tut praTSYUyeş",
      correctIndex: 1,
      expTR: "'Çalışmak' (work) genel bir eylem olduğu için soru 'Are you work?' diye sorulmaz; 'Do you work' kullanılır.",
      expEN: "'Work' is a verb. Questions in Simple Present use 'Do' with 'you', not 'Are'.",
      expUA: "'Work' — це дієслово, тому запитання у теперішньому часі утворюється за допомогою 'Do', а не 'Are'.",
      options: [
        { en: "Are you work here?", pron: "aar yuu VÖRK hiır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Fiil cümlesinde soru 'Are you + yalın fiil' ile kurulmaz; 'Do you work' olmalıdır." },
        { en: "Do you work here?", pron: "duu yuu VÖRK hiır", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "Are you at work here?", pron: "aar yuu et VÖRK hiır", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu cümle 'Burada işte misin?' anlamına gelir." },
        { en: "Does you work here?", pron: "daz yuu VÖRK hiır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'you' öznesi 'Does' değil 'Do' alır." },
        { en: "Is you work here?", pron: "iz yuu VÖRK hiır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'you' öznesi için 'Is' kullanılmaz." }
      ]
    },
    {
      level: "B1",
      sentenceType: "NOMINAL",
      category: "Geçmiş Zaman Köprüsü",
      tr: "Dün çok yorgunduk ama erken kalktık.",
      ua: "Учо&#769;ра ми бу&#769;ли ду&#769;же вто&#769;млені, але&#769; вста&#769;ли ра&#769;но.",
      uaPron: "uÇOra mı BUlı DUje VTOMleni, aLE VSTAli RAno",
      correctIndex: 2,
      expTR: "İlk bölüm 'yorgun-duk' (sıfat/durum olduğu için 'were'), ikinci bölüm ise 'kalk-tık' (fiil/eylem olduğu için 'woke up' — 'were wake up' değil!).",
      expEN: "First clause describes a past state ('were tired'), second clause describes a past action ('woke up').",
      expUA: "Перша частина описує стан у минулому ('were tired'), друга — дію у минулому ('woke up').",
      options: [
        { en: "Yesterday we had very tired, but we were wake up early.", pron: "YEStırdey vii hed VEri TAYırd, bat vii vöör VEYK ap ÖRLi", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'tired' sıfatı ile 'had' ve fiil olan 'wake up' ile 'were' hatalı kullanılmıştır." },
        { en: "Yesterday we were very tired, but we were wake up early.", pron: "YEStırdey vii vöör VEri TAYırd, bat vii vöör VEYK ap ÖRLi", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "İkinci bölümdeki 'kalktık' bir eylemdir; 'were wake up' yerine doğrudan fiilin 2. hâli 'woke up' gerekir." },
        { en: "Yesterday we were very tired, but we woke up early.", pron: "YEStırdey vii vöör VEri TAYırd, bat vii VOUK ap ÖRLi", tag: "İsim + Fiil", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "Yesterday we did very tired, but we woke up early.", pron: "YEStırdey vii did VEri TAYırd, bat vii VOUK ap ÖRLi", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'yorgunduk' bir durum cümlesidir; 'did' değil 'were' alır." },
        { en: "Yesterday we are very tired, but we wake up early.", pron: "YEStırdey vii aar VEri TAYırd, bat vii VEYK ap ÖRLi", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'Yesterday' (Dün) zaman zarfı olduğu için geniş zaman kullanılamaz." }
      ]
    },
{
      level: "A1",
      sentenceType: "NOMINAL",
      category: "Kimlik & Meslek (BE)",
      tr: "Ben bir şoförüm. (Kimlik / Meslek)",
      ua: "Я воді&#769;й.",
      uaPron: "ya voDİY",
      correctIndex: 0,
      expTR: "'Şoför-üm' bir meslek/kimlik bildirdiği için eylem yoktur; İngilizcede 'am' zorunludur.",
      expEN: "Stating a profession/identity requires 'am' + noun ('a driver').",
      expUA: "Для позначення професії в англійській мові обов'язково вживається 'am'.",
      options: [
        { en: "I am a driver.", pron: "ay em ı DRAYvır", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "I drive a car.", pron: "ay DRAYV ı kaar", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "'I drive a car' 'Araba sürerim' (eylem) demektir; meslek/kimlik bildirmez." },
        { en: "I am drive a car.", pron: "ay em DRAYV ı kaar", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'am' yardımcı fiili ile yalın 'drive' fiili yan yana gelemez." },
        { en: "I do a driver.", pron: "ay duu ı DRAYvır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'do' meslek veya isim cümlelerinde yardımcı fiil olarak kullanılmaz." },
        { en: "I was a driver.", pron: "ay vaz ı DRAYvır", tag: "İsim/Geçmiş", tagClass: "kt-nominal", whyNotTR: "'was' geçmiş zaman ('şofördüm') bildirir." }
      ]
    },
    {
      level: "A1",
      sentenceType: "VERBAL",
      category: "Kimlik & Meslek (DO/Verb)",
      tr: "Ben her gün araba sürerim. (Eylem)",
      ua: "Я воджу&#769; маши&#769;ну щодня&#769;.",
      uaPron: "ya voDJU maŞInu şçoDNYA",
      correctIndex: 2,
      expTR: "'Sürmek' (drive) bir eylemdir. Genel alışkanlık bildirirken 'am/is/are' kesinlikle kullanılmaz.",
      expEN: "'Drive' is an action verb. Use it directly without 'am' for habitual actions.",
      expUA: "'Drive' — це дієслово дії, тому 'am' перед ним не вживається.",
      options: [
        { en: "I am drive a car every day.", pron: "ay em DRAYV ı kaar EVri dey", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Fiil cümlesinde özne ile yalın fiil arasına 'am' girmez." },
        { en: "I am a driver every day.", pron: "ay em ı DRAYvır EVri dey", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu cümle 'Her gün şoförüm' anlamına gelir; araba sürme eylemini vermez." },
        { en: "I drive a car every day.", pron: "ay DRAYV ı kaar EVri dey", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "I am drives a car every day.", pron: "ay em DRAYVZ ı kaar EVri dey", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Hem 'am' hem de '-s' takısı birlikte hatalı kullanılmıştır." },
        { en: "Do I drive a car every day.", pron: "duu ay DRAYV ı kaar EVri dey", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Olumlu düz cümlenin başına 'Do' getirilmez." }
      ]
    },
    {
      level: "A1",
      sentenceType: "NOMINAL",
      category: "Yaş & Fiziksel Durum (BE)",
      tr: "Kardeşim yirmi yaşında.",
      ua: "Моє&#769;му бра&#769;тові два&#769;дцять ро&#769;ків.",
      uaPron: "moYEmu BRAtovi DVADtsyat ROkiv",
      correctIndex: 1,
      expTR: "İngilizcede yaş söylemek bir durum cümlesidir ve 'have' (sahip olmak) ile değil 'am/is/are' ile kurulur.",
      expEN: "Age is expressed with the verb 'to be' ('is') in English, never with 'has'.",
      expUA: "Вік в англійській мові передається через дієслово 'to be' ('is'), а не 'has'.",
      options: [
        { en: "My brother has twenty years old.", pron: "may BRAdır hez TVENti yiırz ould", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "İngilizcede yaş için 'has' kullanılmaz; 'is' kullanılır." },
        { en: "My brother is twenty years old.", pron: "may BRAdır iz TVENti yiırz ould", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "My brother twenty years old.", pron: "may BRAdır TVENti yiırz ould", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Türkçe ve Ukraynaca gibi yardımcı fiilsiz bırakılamaz; 'is' zorunludur." },
        { en: "My brother does twenty years old.", pron: "may BRAdır daz TVENti yiırz ould", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'does' fiil cümlelerinde kullanılır; yaş bildiren isim/sıfat cümlesinde kullanılmaz." },
        { en: "My brother are twenty years old.", pron: "may BRAdır aar TVENti yiırz ould", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'My brother' tekil olduğu için 'are' değil 'is' alır." }
      ]
    },
    {
      level: "A1",
      sentenceType: "NOMINAL",
      category: "Duygu & Sıfat (BE)",
      tr: "O köpeklerden korkuyor / korkaktır.",
      ua: "Вона&#769; бої&#769;ться соба&#769;к.",
      uaPron: "voNA boYİTtsya soBAK",
      correctIndex: 3,
      expTR: "Türkçede '-yor' ekiyle fiil gibi görünse de İngilizcede 'afraid' bir sıfattır; önüne mutlaka 'is' alır.",
      expEN: "'Afraid' is an adjective in English, so it requires 'is' ('She is afraid of dogs').",
      expUA: "'Afraid' — це прикметник в англійській мові, тому перед ним обов'язково ставиться 'is'.",
      options: [
        { en: "She afraid of dogs.", pron: "şii ıFREYD ov dogz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'afraid' tek başına fiil değildir; özneye 'is' ile bağlanmalıdır." },
        { en: "She does afraid of dogs.", pron: "şii daz ıFREYD ov dogz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'afraid' sıfat olduğu için 'does' ile değil 'is' ile kullanılır." },
        { en: "She afraids of dogs.", pron: "şii ıFREYDZ ov dogz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Sıfatlara fiil gibi '-s' takısı eklenmez." },
        { en: "She is afraid of dogs.", pron: "şii iz ıFREYD ov dogz", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "She was afraid of dogs.", pron: "şii vaz ıFREYD ov dogz", tag: "İsim/Geçmiş", tagClass: "kt-nominal", whyNotTR: "'was' geçmiş zaman ('korkuyordu') bildirir." }
      ]
    },
    {
      level: "A2",
      sentenceType: "VERBAL",
      category: "Sıfat Sanılan Fiiller (DO)",
      tr: "Seni çok iyi anlıyorum.",
      ua: "Я ду&#769;же до&#769;бре тебе&#769; розумі&#769;ю.",
      uaPron: "ya DUje DOBre teBE rozuMİyu",
      correctIndex: 4,
      expTR: "'Understand' (anlamak) bir fiildir; başına 'am' almaz ve geniş zamanda '-ing' takısı almadan doğrudan kullanılır.",
      expEN: "'Understand' is a verb, not an adjective. Use 'I understand' without 'am'.",
      expUA: "'Understand' — це дієслово, тому вживається напряму без 'am'.",
      options: [
        { en: "I am understand you very well.", pron: "ay em andırSTEND yuu VEri vel", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'understand' fiilinin önüne 'am' getirilmez." },
        { en: "I am understands you very well.", pron: "ay em andırSTENDZ yuu VEri vel", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Hem 'am' hem '-s' takısı birlikte hatalıdır." },
        { en: "I do understand not you very well.", pron: "ay duu andırSTEND nat yuu VEri vel", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Olumlu cümleye 'not' eklenmiştir." },
        { en: "I was understand you very well.", pron: "ay vaz andırSTEND yuu VEri vel", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geçmişte bile 'was understand' denmez ('understood' denir)." },
        { en: "I understand you very well.", pron: "ay andırSTEND yuu VEri vel", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" }
      ]
    },
    {
      level: "A2",
      sentenceType: "VERBAL",
      category: "Soru Cümlesi Tuzağı (DO)",
      tr: "O Ankara'da mı yaşıyor?",
      ua: "Він живе&#769; в Анкарі&#769;?",
      uaPron: "vin jıVE v ankaRİ",
      correctIndex: 0,
      expTR: "'Yaşamak' (live) bir fiildir. Tekil özne ('he') ile soru sorarken 'Is he live' değil 'Does he live' kullanılır.",
      expEN: "'Live' is a verb. Form questions for 'he' using 'Does he live', never 'Is he live'.",
      expUA: "'Live' — це дієслово, тому запитання для 'he' утворюється за допомогою 'Does', а не 'Is'.",
      options: [
        { en: "Does he live in Ankara?", pron: "daz hii LİV in ANkara", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "Is he live in Ankara?", pron: "iz hii LİV in ANkara", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Fiil cümlesinde soru 'Is he + yalın fiil' ile sorulmaz; 'Does he live' gerekir." },
        { en: "Does he lives in Ankara?", pron: "daz hii LİVZ in ANkara", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Soruda 'Does' kullanıldığında fiildeki '-s' takısı düşer ('live' olur)." },
        { en: "Is he in Ankara?", pron: "iz hii in ANkara", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu cümle 'O Ankara'da mı?' (yer) demektir; 'yaşıyor mu?' eylemini vermez." },
        { en: "Do he live in Ankara?", pron: "duu hii LİV in ANkara", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'he' öznesi 'Do' değil 'Does' alır." }
      ]
    },
    {
      level: "A2",
      sentenceType: "NOMINAL",
      category: "Edat Bloğu (during)",
      tr: "Yaz tatili boyunca onlar köydeydi.",
      ua: "Про&#769;тягом лі&#769;тніх кані&#769;кул вони&#769; були&#769; в селі&#769;.",
      uaPron: "PROtyahom LİTnih kaNİkul voNI buLI v seLİ",
      correctIndex: 2,
      expTR: "'Köyde-ydi' geçmişte bulunulan yeri bildirir (eylem yoktur). Bu yüzden 'were in the village' kullanılır.",
      expEN: "Being in a place in the past without an action requires 'were' ('were in the village').",
      expUA: "Перебування в певному місці в минулому без дії передається через 'were'.",
      options: [
        { en: "They did in the village during the summer holiday.", pron: "dey did in dı Vİlıc DYUring dı SAmır HOlıdey", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yer bildiren cümlede 'did' yardımcı fiili tek başına kullanılamaz." },
        { en: "They went to the village during the summer holiday.", pron: "dey vent tuu dı Vİlıc DYUring dı SAmır HOlıdey", tag: "Fiil/Geçmiş", tagClass: "kt-verbal", whyNotTR: "'went' 'gittiler' (hareket) demektir; 'köydeydiler' (durum) için 'were' gerekir." },
        { en: "They were in the village during the summer holiday.", pron: "dey vöör in dı Vİlıc DYUring dı SAmır HOlıdey", tag: "İsim/Geçmiş", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "They are in the village during the summer holiday.", pron: "dey aar in dı Vİlıc DYUring dı SAmır HOlıdey", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'are' geniş zaman ('köydeler') bildirir." },
        { en: "They was in the village during the summer holiday.", pron: "dey vaz in dı Vİlıc DYUring dı SAmır HOlıdey", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'They' çoğul öznesi 'was' değil 'were' alır." }
      ]
    },
    {
      level: "A2",
      sentenceType: "VERBAL",
      category: "Olumsuz Geçmiş Zaman (DO)",
      tr: "Dün toplantıya katılmadık.",
      ua: "Учо&#769;ра ми не бра&#769;ли у&#769;часті в зу&#769;стрічі.",
      uaPron: "uÇOra mı ne BRAlı Uçasti v ZUStriçi",
      correctIndex: 1,
      expTR: "'Katılmak' (attend) bir fiildir. Geçmiş zamanda olumsuz yaparken 'weren't' değil 'didn't' kullanılır.",
      expEN: "'Attend' is an action verb. Negate it in the past with 'didn't', never 'weren't'.",
      expUA: "'Attend' — це дієслово дії, тому в минулому часі заперечення утворюється через 'didn't'.",
      options: [
        { en: "We weren't attend the meeting yesterday.", pron: "vii vörnt ıTEND dı Mİİting YEStırdey", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Fiil cümlesi 'weren't + yalın fiil' ile olumsuz yapılmaz; 'didn't attend' gerekir." },
        { en: "We didn't attend the meeting yesterday.", pron: "vii Dİdınt ıTEND dı Mİİting YEStırdey", tag: "Fiil/Geçmiş", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "We didn't attended the meeting yesterday.", pron: "vii Dİdınt ıTENdıd dı Mİİting YEStırdey", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'didn't' kullanıldığında fiil 2. hâle geçmez, yalın ('attend') kalır." },
        { en: "We weren't at the meeting yesterday.", pron: "vii vörnt et dı Mİİting YEStırdey", tag: "İsim/Geçmiş", tagClass: "kt-nominal", whyNotTR: "Bu cümle 'Dün toplantıda değildik' (yer/durum) anlamına gelir." },
        { en: "We not attended the meeting yesterday.", pron: "vii nat ıTENdıd dı Mİİting YEStırdey", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yardımcı fiil ('didn't') olmadan fiilin önüne tek başına 'not' konmaz." }
      ]
    },
    {
      level: "B1",
      sentenceType: "VERBAL",
      category: "Soyut Fiiller (believe / need)",
      tr: "Sana inanıyorum ve yardıma ihtiyacım var.",
      ua: "Я ві&#769;рю тобі&#769; і мені&#769; потрі&#769;бна допомо&#769;га.",
      uaPron: "ya Vİryu toBİ i meNİ poTRİBna dopoMOha",
      correctIndex: 3,
      expTR: "Hem 'believe' (inanmak) hem de 'need' (ihtiyaç duymak) İngilizcede fiildir; ikisinin de önüne 'am' gelmez.",
      expEN: "Both 'believe' and 'need' are verbs in English; neither takes 'am' before it.",
      expUA: "І 'believe' (вірити), і 'need' (потребувати) в англійській мові є дієсловами, тому 'am' не вживається.",
      options: [
        { en: "I am believe you and I am need help.", pron: "ay em bıLİİV yuu end ay em NİİD help", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'believe' ve 'need' sıfat değil fiildir; önlerine 'am' koymak yanlıştır." },
        { en: "I believe you and I am need help.", pron: "ay bıLİİV yuu end ay em NİİD help", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Türkçedeki 'ihtiyacım var' isim gibi görünse de 'need' fiildir ('I am need' denmez)." },
        { en: "I am believe you and I need help.", pron: "ay em bıLİİV yuu end ay NİİD help", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'believe' fiilinin önüne 'am' getirilmez." },
        { en: "I believe you and I need help.", pron: "ay bıLİİV yuu end ay NİİD help", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "I believed you and I needed help.", pron: "ay bıLİİVD yuu end ay Nİİdıd help", tag: "Fiil/Geçmiş", tagClass: "kt-verbal", whyNotTR: "Bu seçenek geçmiş zaman ('inandım ve ihtiyacım oldu') bildirir." }
      ]
    },
    {
      level: "B1",
      sentenceType: "NOMINAL",
      category: "İsim & Sıfat Bloğu (BE)",
      tr: "Bu karar ekibimiz için çok önemlidir.",
      ua: "Це рі&#769;шення ду&#769;же важли&#769;ве для на&#769;шої кома&#769;нди.",
      uaPron: "tse Rİşennya DUje vajLIve dlya NAşoyi koMANdı",
      correctIndex: 4,
      expTR: "'Önemli-dir' (important) bir sıfat yüklemidir; cümlede eylem olmadığı için 'is' yardımcı fiili zorunludur.",
      expEN: "'Important' is an adjective describing the subject; 'is' must link them.",
      expUA: "'Important' — це прикметник, тому для зв'язку з підметом обов'язкове дієслово 'is'.",
      options: [
        { en: "This decision very important for our team.", pron: "dis dıSİjın VEri imPORtınt for aur TİİM", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yardımcı fiil ('is') eksik bırakılmıştır." },
        { en: "This decision does very important for our team.", pron: "dis dıSİjın daz VEri imPORtınt for aur TİİM", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'important' sıfat olduğu için 'does' değil 'is' alır." },
        { en: "This decision are very important for our team.", pron: "dis dıSİjın aar VEri imPORtınt for aur TİİM", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'This decision' tekil olduğu için 'are' değil 'is' alır." },
        { en: "This decision was very important for our team.", pron: "dis dıSİjın vaz VEri imPORtınt for aur TİİM", tag: "İsim/Geçmiş", tagClass: "kt-nominal", whyNotTR: "'was' geçmiş zaman ('önemliydi') bildirir." },
        { en: "This decision is very important for our team.", pron: "dis dıSİjın iz VEri imPORtınt for aur TİİM", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" }
      ]
    },
    {
      level: "B1",
      sentenceType: "NOMINAL",
      category: "Çift Yapılı Cümle (BE + DO)",
      tr: "O genelde sakindir ama hata görünce hemen tepki verir.",
      ua: "Він зазвича&#769;й спокі&#769;йний, але&#769; одра&#769;зу реагу&#769;є, коли&#769; ба&#769;чить по&#769;милку.",
      uaPron: "vin zazvıÇAY spoKİYnıy, aLE odRAzu reaHUye, koLI BAçıt POmılku",
      correctIndex: 0,
      expTR: "İlk kısım 'sakin-dir' (sıfat olduğu için 'is usually calm'), ikinci kısım ise 'tepki verir' (fiil olduğu için 'reacts' — 'is react' değil!).",
      expEN: "First part uses 'is' + adjective ('is calm'); second part uses the action verb 'reacts' directly.",
      expUA: "Перша частина містить прикметник ('is calm'), друга — дієслово дії ('reacts').",
      options: [
        { en: "He is usually calm, but he reacts immediately when he sees a mistake.", pron: "hii iz YUUjuıli kaam, bat hii riEKTS iMİİdiıtli ven hii SİİZ ı misTEYK", tag: "İsim + Fiil", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "He usually calm, but he is react immediately when he sees a mistake.", pron: "hii YUUjuıli kaam, bat hii iz riEKT iMİİdiıtli ven hii SİİZ ı misTEYK", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "İlk kısımda 'is' unutulmuş, ikinci kısımdaki 'react' fiiline ise hatalı olarak 'is' eklenmiştir." },
        { en: "He is usually calm, but he is react immediately when he is see a mistake.", pron: "hii iz YUUjuıli kaam, bat hii iz riEKT iMİİdiıtli ven hii iz Sİİ ı misTEYK", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'react' ve 'see' fiillerinin önüne 'is' gelmez." },
        { en: "He does usually calm, but he reacts immediately when he sees a mistake.", pron: "hii daz YUUjuıli kaam, bat hii riEKTS iMİİdiıtli ven hii SİİZ ı misTEYK", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'calm' (sakin) bir sıfattır; 'does' değil 'is' alır." },
        { en: "He was usually calm, but he reacted immediately when he saw a mistake.", pron: "hii vaz YUUjuıli kaam, bat hii riEKtıd iMİİdiıtli ven hii SOO ı misTEYK", tag: "İsim + Fiil (Geçmiş)", tagClass: "kt-nominal", whyNotTR: "Bu cümle geçmiş zaman ('sakindi ve tepki verdi') anlamındadır." }
      ]
    },
    {
      level: "B1",
      sentenceType: "VERBAL",
      category: "Olumsuz + Soru Ayrımı (DO)",
      tr: "Neden bana gerçeği söylemiyorsun?",
      ua: "Чому&#769; ти не ка&#769;жеш мені&#769; пра&#769;вду?",
      uaPron: "çoMU tı ne KAjeş meNİ PRAVdu",
      correctIndex: 2,
      expTR: "'Söylemek' (tell) genel bir eylemdir. Olumsuz soru sorarken 'Why aren't you tell' değil 'Why don't you tell' kullanılır.",
      expEN: "'Tell' is a verb. Negative questions in Simple Present use 'don't', not 'aren't'.",
      expUA: "'Tell' — це дієслово, тому заперечне запитання утворюється через 'don't', а не 'aren't'.",
      options: [
        { en: "Why aren't you tell me the truth?", pron: "vay aarnt yuu TEL mii dı truut", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'aren't you + yalın fiil' İngilizcede hatalıdır; 'don't you tell' gerekir." },
        { en: "Why you don't tell me the truth?", pron: "vay yuu dount TEL mii dı truut", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Soru cümlesinde yardımcı fiil ('don't') özneden ('you') önce gelmelidir." },
        { en: "Why don't you tell me the truth?", pron: "vay dount yuu TEL mii dı truut", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "Why doesn't you tell me the truth?", pron: "vay DAzınt yuu TEL mii dı truut", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'you' öznesi 'doesn't' değil 'don't' alır." },
        { en: "Why aren't you honest with me?", pron: "vay aarnt yuu Onıst vit mii", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu cümle 'Neden bana karşı dürüst değilsin?' (sıfat/durum) anlamına gelir." }
      ]
    },
  ];
