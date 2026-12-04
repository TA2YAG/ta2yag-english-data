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
{
      level: "A1",
      sentenceType: "NOMINAL",
      category: "Fiziksel Durum (BE)",
      tr: "Ben şu an çok açım. (Durum)",
      ua: "Я за&#769;раз ду&#769;же голо&#769;дний.",
      uaPron: "ya ZAraz DUje hoLODnıy",
      correctIndex: 1,
      expTR: "'Aç-ım' (hungry) bir sıfat ve durum bildirdiği için eylem yoktur; İngilizcede 'am' zorunludur.",
      expEN: "'Hungry' is an adjective describing a physical state, so 'am' is required.",
      expUA: "'Hungry' — це прикметник (стан), тому в англійській мові обов'язково вживається 'am'.",
      options: [
        { en: "I very hungry now.", pron: "ay VEri HANGri nau", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "İngilizcede sıfat yüklemi yardımcı fiilsiz ('am') kurulamaz." },
        { en: "I am very hungry now.", pron: "ay em VEri HANGri nau", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "I have very hungry now.", pron: "ay hev VEri HANGri nau", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Açlık durumu 'have' ile değil 'am/is/are' ile ifade edilir." },
        { en: "I do very hungry now.", pron: "ay duu VEri HANGri nau", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'hungry' fiil değil sıfattır; 'do' almaz." },
        { en: "I eat very fast now.", pron: "ay İİT VEri fest nau", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu cümle 'Şu an çok hızlı yiyorum' (eylem) anlamına gelir." }
      ]
    },
    {
      level: "A1",
      sentenceType: "VERBAL",
      category: "İstek & Eylem (DO/Verb)",
      tr: "Ben sıcak bir kahve istiyorum. (Eylem)",
      ua: "Я хо&#769;чу гаря&#769;чої ка&#769;ви.",
      uaPron: "ya HOçu haRYAçoyi KAvı",
      correctIndex: 0,
      expTR: "'İstemek' (want) bir fiildir. Türkçedeki '-yorum' ekine aldanıp önüne 'am' getirilmez; doğrudan 'I want' denir.",
      expEN: "'Want' is a main verb, not an adjective. Never put 'am' before 'want'.",
      expUA: "'Want' — це дієслово (хотіти), тому 'am' перед ним не ставиться.",
      options: [
        { en: "I want a hot coffee.", pron: "ay VANT ı hat KOfi", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "I am want a hot coffee.", pron: "ay em VANT ı hat KOfi", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'am' yardımcı fiili ile 'want' fiili yan yana kullanılamaz." },
        { en: "I am a hot coffee.", pron: "ay em ı hat KOfi", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu cümle 'Ben sıcak bir kahveyim' anlamına gelir." },
        { en: "I am wants a hot coffee.", pron: "ay em VANTS ı hat KOfi", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Hem 'am' hem de '-s' takısı birlikte hatalı kullanılmıştır." },
        { en: "Do I want a hot coffee.", pron: "duu ay VANT ı hat KOfi", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Düz olumlu cümlenin başına 'Do' getirilmez." }
      ]
    },
    {
      level: "A1",
      sentenceType: "NOMINAL",
      category: "Hava & Ortam Durumu (BE)",
      tr: "Bugün dışarısı çok soğuk.",
      ua: "Сього&#769;дні надво&#769;рі ду&#769;же хо&#769;лодно.",
      uaPron: "syoHODni nadVOri DUje HOlodno",
      correctIndex: 2,
      expTR: "Hava ve ortam durumu bildirilirken özne 'It' olur ve 'cold' sıfat olduğu için 'is' zorunludur.",
      expEN: "Describing weather/temperature requires the dummy subject 'It' + 'is' + adjective.",
      expUA: "Для опису погоди в англійській мові обов'язково вживається конструкція 'It is'.",
      options: [
        { en: "Outside very cold today.", pron: "autSAYD VEri kould tuDEY", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "İngilizcede özne ('It') ve yardımcı fiil ('is') atlanamaz." },
        { en: "It does very cold outside today.", pron: "it daz VEri kould autSAYD tuDEY", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'cold' sıfat olduğu için 'does' değil 'is' alır." },
        { en: "It is very cold outside today.", pron: "it iz VEri kould autSAYD tuDEY", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "It was very cold outside today.", pron: "it vaz VEri kould autSAYD tuDEY", tag: "İsim/Geçmiş", tagClass: "kt-nominal", whyNotTR: "'was' geçmiş zaman ('soğuktu') bildirir." },
        { en: "It snows outside today.", pron: "it SNOUZ autSAYD tuDEY", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu cümle 'Bugün dışarıda kar yağıyor' (eylem) anlamına gelir." }
      ]
    },
    {
      level: "A1",
      sentenceType: "VERBAL",
      category: "Sahiplik Sorusu (DO/Verb)",
      tr: "Senin bir araban var mı?",
      ua: "У те&#769;бе є маши&#769;на?",
      uaPron: "u TEbe ye maŞIna",
      correctIndex: 3,
      expTR: "'Have' (sahip olmak) bir fiildir. Soru sorarken 'Are you have' değil 'Do you have' kullanılır.",
      expEN: "'Have' is a main verb here. Form questions with 'Do you have', never 'Are you have'.",
      expUA: "'Have' — це дієслово, тому запитання утворюється через 'Do you have', а не 'Are you have'.",
      options: [
        { en: "Are you have a car?", pron: "aar yuu HEV ı kaar", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Are' ile 'have' fiili yan yana gelemez; 'Do you have' gerekir." },
        { en: "Are you a car?", pron: "aar yuu ı kaar", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu cümle 'Sen bir araba mısın?' anlamına gelir." },
        { en: "Does you have a car?", pron: "daz yuu HEV ı kaar", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'you' öznesi 'Does' değil 'Do' alır." },
        { en: "Do you have a car?", pron: "duu yuu HEV ı kaar", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "Is you have a car?", pron: "iz yuu HEV ı kaar", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'you' öznesi için 'Is' kullanılmaz." }
      ]
    },
    {
      level: "A2",
      sentenceType: "NOMINAL",
      category: "Sıfat vs. Fiil Ayrımı (BE)",
      tr: "Neden yine geç kaldın? (Geç olma durumu)",
      ua: "Чому&#769; ти зно&#769;ву спізни&#769;вся?",
      uaPron: "çoMU tı ZNOvu spizNIVsya",
      correctIndex: 4,
      expTR: "Türkçede 'geç kalmak' fiil gibi görünse de İngilizcede 'late' bir sıfattır; bu yüzden soru 'Why are you late?' şeklinde 'are' ile kurulur.",
      expEN: "'Late' is an adjective in English, so questions use 'are' ('Why are you late?').",
      expUA: "'Late' в англійській мові є прикметником, тому запитання будується через 'are'.",
      options: [
        { en: "Why do you late again?", pron: "vay duu yuu LEYT ıGEN", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'late' fiil değil sıfattır; 'do' ile değil 'are' ile sorulur." },
        { en: "Why you are late again?", pron: "vay yuu aar LEYT ıGEN", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Soru cümlesinde 'are' özneden ('you') önce gelmelidir." },
        { en: "Why did you late again?", pron: "vay did yuu LEYT ıGEN", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Geçmişte bile 'did you late' denmez ('were you late' denir)." },
        { en: "Why do you arrive late?", pron: "vay duu yuu ıRAYV LEYT", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Neden geç varırsın?' (genel alışkanlık fiili) anlamındadır." },
        { en: "Why are you late again?", pron: "vay aar yuu LEYT ıGEN", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" }
      ]
    },
    {
      level: "A2",
      sentenceType: "VERBAL",
      category: "Sıfat vs. Fiil Ayrımı (DO)",
      tr: "O her sabah işe geç gelir. (Eylem)",
      ua: "Він щора&#769;нку прихо&#769;дить на робо&#769;ту пі&#769;зно.",
      uaPron: "vin şçoRANku prıHOdıt na roBOtu PİZno",
      correctIndex: 1,
      expTR: "Cümlede 'gelmek / varmak' (arrives) fiili olduğu için 'is' kullanılmaz; doğrudan 'he arrives late' denir.",
      expEN: "Because 'arrives' is an action verb, do not use 'is'.",
      expUA: "Оскільки 'arrives' є дієсловом дії, допоміжне 'is' не вживається.",
      options: [
        { en: "He is arrive at work late every morning.", pron: "hii iz ıRAYV et vörk LEYT EVri MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'is' ile yalın 'arrive' fiili yan yana gelemez." },
        { en: "He arrives at work late every morning.", pron: "hii ıRAYVZ et vörk LEYT EVri MORning", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "He is late for work every morning.", pron: "hii iz LEYT for vörk EVri MORning", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu cümle 'Her sabah işe geçtir' (durum) anlamındadır; 'gelir' fiilini içermez." },
        { en: "He is arrives at work late every morning.", pron: "hii iz ıRAYVZ et vörk LEYT EVri MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Hem 'is' hem '-s' takısı birlikte hatalıdır." },
        { en: "He does arrive at work late every morning.", pron: "hii daz ıRAYV et vörk LEYT EVri MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Düz olumlu cümlede vurgu dışında 'does' kullanılmaz." }
      ]
    },
    {
      level: "A2",
      sentenceType: "NOMINAL",
      category: "Medeni Durum & Sıfat (BE)",
      tr: "Ablan evli mi? (Durum)",
      ua: "Твоя&#769; сестра&#769; замі&#769;жня?",
      uaPron: "tvoYA sesTRA zaMİJnya",
      correctIndex: 0,
      expTR: "'Evli' (married) bir durum sıfatıdır; soru sorarken 'Does your sister married' değil 'Is your sister married' kullanılır.",
      expEN: "'Married' is used as an adjective describing marital status, so form the question with 'Is'.",
      expUA: "'Married' позначає стан (заміжня/одружений), тому запитання ставиться через 'Is'.",
      options: [
        { en: "Is your sister married?", pron: "iz yor SİStır MErid", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "Does your sister married?", pron: "daz yor SİStır MErid", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Sıfat/durum sorularında 'Does' değil 'Is' kullanılır." },
        { en: "Does your sister marry?", pron: "daz yor SİStır MEri", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Ablan evlenir mi?' (eylem) anlamına gelir." },
        { en: "Are your sister married?", pron: "aar yor SİStır MErid", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Your sister' tekil olduğu için 'Are' değil 'Is' alır." },
        { en: "Has your sister married?", pron: "hez yor SİStır MErid", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Medeni durum sorarken 'Is your sister married?' kalıbı kullanılır." }
      ]
    },
    {
      level: "A2",
      sentenceType: "VERBAL",
      category: "Zihinsel Fiiller (DO)",
      tr: "Onun adını hatırlamıyorum.",
      ua: "Я не пам'ята&#769;ю його&#769; і&#769;мені.",
      uaPron: "ya ne pamyaTAyu yoHO İmeni",
      correctIndex: 2,
      expTR: "'Hatırlamak' (remember) bir fiildir. Olumsuz yaparken 'I am not remember' değil 'I don't remember' kullanılır.",
      expEN: "'Remember' is a verb. Negate it in Simple Present with 'don't', never 'am not'.",
      expUA: "'Remember' — це дієслово, тому заперечення утворюється через 'don't', а не 'am not'.",
      options: [
        { en: "I am not remember his name.", pron: "ay em nat riMEMbır hiz neym", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Fiil cümlesi 'am not' ile olumsuz yapılmaz; 'don't' gerekir." },
        { en: "I not remember his name.", pron: "ay nat riMEMbır hiz neym", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yardımcı fiil ('don't') olmadan fiilin önüne tek başına 'not' konmaz." },
        { en: "I don't remember his name.", pron: "ay dount riMEMbır hiz neym", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "I doesn't remember his name.", pron: "ay DAzınt riMEMbır hiz neym", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'I' öznesi 'doesn't' değil 'don't' alır." },
        { en: "I am not sure about his name.", pron: "ay em nat şuur ıBAUT hiz neym", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu cümle 'Adından emin değilim' (sıfat/durum) anlamına gelir." }
      ]
    },
    {
      level: "B1",
      sentenceType: "NOMINAL",
      category: "Edatlı Sıfat Yapısı (BE)",
      tr: "Seninle gurur duyuyoruz.",
      ua: "Ми пиша&#769;ємося тобо&#769;ю.",
      uaPron: "mı pıŞAyemosya toBOyu",
      correctIndex: 3,
      expTR: "Türkçede 'gurur duyuyoruz' fiil gibi görünse de İngilizcede 'proud' bir sıfattır; 'We are proud of you' şeklinde 'are' ile kurulur.",
      expEN: "'Proud' is an adjective in English, so 'are' is required ('We are proud of you').",
      expUA: "'Proud' в англійській мові — прикметник, тому обов'язково вживається дієслово-зв'язка 'are'.",
      options: [
        { en: "We proud of you.", pron: "vii PRAUD ov yuu", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'proud' fiil değildir; özneye 'are' ile bağlanmalıdır." },
        { en: "We do proud of you.", pron: "vii duu PRAUD ov yuu", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Sıfat cümlesinde 'do' kullanılmaz." },
        { en: "We prouds of you.", pron: "vii PRAUDZ ov yuu", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Sıfatlara fiil gibi '-s' takısı getirilmez." },
        { en: "We are proud of you.", pron: "vii aar PRAUD ov yuu", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "We support you.", pron: "vii sıPORT yuu", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Seni destekliyoruz' (fiil/eylem) anlamına gelir." }
      ]
    },
    {
      level: "B1",
      sentenceType: "VERBAL",
      category: "Sıfat Sanılan Fiiller (DO)",
      tr: "Bu tamamen hava durumuna bağlıdır.",
      ua: "Це по&#769;вністю зале&#769;жить від пого&#769;ди.",
      uaPron: "tse POVnistyu zaLEjıt vid poHOdı",
      correctIndex: 1,
      expTR: "Türkçede '-dır' ekiyle isim cümlesi gibi bitse de 'depend' (bağlı olmak) İngilizcede bir fiildir; 'It is depend' değil 'It depends' denir.",
      expEN: "'Depend' is a main verb, not an adjective. Use 'It depends on', never 'It is depend'.",
      expUA: "'Depend' (залежати) — це дієслово, тому вживається 'It depends', а не 'It is depend'.",
      options: [
        { en: "It is depend completely on the weather.", pron: "it iz dıPEND kompLİİTli on dı VEdır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'depend' sıfat değil fiildir; önüne 'is' getirilmez." },
        { en: "It depends completely on the weather.", pron: "it dıPENDZ kompLİİTli on dı VEdır", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "It depend completely on the weather.", pron: "it dıPEND kompLİİTli on dı VEdır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'It' öznesi geniş zamanda fiile '-s' takısı ('depends') getirir." },
        { en: "It is dependent completely on the weather.", pron: "it iz dıPENdınt kompLİİTli on dı VEdır", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu yapı sıfat ('dependent') kullanımıdır; günlük konuşmada doğrudan 'It depends' fiili esastır." },
        { en: "It does depends completely on the weather.", pron: "it daz dıPENDZ kompLİİTli on dı VEdır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Olumlu cümlede 'does' ve '-s' birlikte kullanılmaz." }
      ]
    },
    {
      level: "B1",
      sentenceType: "NOMINAL",
      category: "Gelecek Zaman Köprüsü (will be vs. will)",
      tr: "Yarın ofiste olacağım, bu yüzden seni arayacağım.",
      ua: "За&#769;втра я бу&#769;ду в о&#769;фісі, тому&#769; зателефону&#769;ю тобі&#769;.",
      uaPron: "ZAVtra ya BUdu v Ofisi, toMU zatelefoNUyu toBİ",
      correctIndex: 0,
      expTR: "İlk kısım 'ofiste olacağım' (yer/durum olduğu için 'will be at the office'), ikinci kısım ise 'arayacağım' (eylem olduğu için 'will call' — 'will be call' değil!).",
      expEN: "Future state/location requires 'will be' ('will be at the office'), while future action uses 'will' + base verb ('will call').",
      expUA: "Майбутній стан/місце потребує 'will be', а майбутня дія — 'will' + дієслово без 'be'.",
      options: [
        { en: "Tomorrow I will be at the office, so I will call you.", pron: "tuMOrou ay vil bii et dı Ofis, sou ay vil KOOL yuu", tag: "İsim + Fiil (Gelecek)", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "Tomorrow I will at the office, so I will be call you.", pron: "tuMOrou ay vil et dı Ofis, sou ay vil bii KOOL yuu", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "İlk kısımda 'be' unutulmuş ('will at' olmaz), ikinci kısımdaki 'call' fiiline ise hatalı olarak 'be' eklenmiştir." },
        { en: "Tomorrow I am at the office, so I will be call you.", pron: "tuMOrou ay em et dı Ofis, sou ay vil bii KOOL yuu", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'will be call' yapısı İngilizcede hatalıdır; 'will call' gerekir." },
        { en: "Tomorrow I will be at the office, so I am call you.", pron: "tuMOrou ay vil bii et dı Ofis, sou ay em KOOL yuu", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'am call' yapısı yanlıştır." },
        { en: "Yesterday I was at the office, so I called you.", pron: "YEStırdey ay vaz et dı Ofis, sou ay KOOLD yuu", tag: "İsim + Fiil (Geçmiş)", tagClass: "kt-nominal", whyNotTR: "Bu cümle geçmiş zaman ('Dün ofisteydim, aradım') anlamındadır." }
      ]
    },
    {
      level: "B1",
      sentenceType: "VERBAL",
      category: "Geçmiş Zaman Soru Ayrımı (DO)",
      tr: "Dün onu istasyonda gördün mü?",
      ua: "Ти ба&#769;чив його&#769; вчо&#769;ра на ста&#769;нції?",
      uaPron: "tı BAçıv yoHO VÇOra na STANtsiyi",
      correctIndex: 4,
      expTR: "'Görmek' (see) bir fiildir. Geçmiş zamanda soru sorarken 'Were you see' değil 'Did you see' kullanılır.",
      expEN: "'See' is an action verb. Form past questions with 'Did you see', never 'Were you see'.",
      expUA: "'See' — це дієслово дії, тому запитання у минулому часі утворюється через 'Did', а не 'Were'.",
      options: [
        { en: "Were you see him at the station yesterday?", pron: "vöör yuu Sİİ him et dı STEYşın YEStırdey", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Fiil cümlesinde geçmiş soru 'Were you + yalın fiil' ile sorulmaz; 'Did you see' gerekir." },
        { en: "Did you saw him at the station yesterday?", pron: "did yuu SOO him et dı STEYşın YEStırdey", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Did' kullanıldığında fiil 2. hâle ('saw') geçmez, yalın ('see') kalır." },
        { en: "Were you at the station yesterday?", pron: "vöör yuu et dı STEYşın YEStırdey", tag: "İsim/Geçmiş", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Dün istasyonda mıydın?' (yer/durum) anlamına gelir." },
        { en: "Do you see him at the station yesterday?", pron: "duu yuu Sİİ him et dı STEYşın YEStırdey", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'yesterday' (dün) olduğu için 'Do' değil 'Did' kullanılır." },
        { en: "Did you see him at the station yesterday?", pron: "did yuu Sİİ him et dı STEYşın YEStırdey", tag: "Fiil/Geçmiş", tagClass: "kt-verbal", whyNotTR: "" }
      ]
    },
{
      level: "A1",
      sentenceType: "NOMINAL",
      category: "Durum & Meşguliyet (BE)",
      tr: "Şu an çok meşgulüm. (Durum)",
      ua: "Я за&#769;раз ду&#769;же за&#769;йнятий.",
      uaPron: "ya ZAraz DUje ZAYnyatıy",
      correctIndex: 2,
      expTR: "'Meşgul' (busy) bir sıfat/durum olduğu için cümlede eylem yoktur; İngilizcede 'am' zorunludur.",
      expEN: "'Busy' is an adjective describing a state, so 'am' is required.",
      expUA: "'Busy' — це прикметник (стан), тому в англійській мові обов'язково вживається 'am'.",
      options: [
        { en: "I very busy right now.", pron: "ay VEri Bİzi rayt nau", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yardımcı fiil ('am') eksik bırakılmıştır." },
        { en: "I do very busy right now.", pron: "ay duu VEri Bİzi rayt nau", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'busy' fiil değil sıfattır; 'do' almaz." },
        { en: "I am very busy right now.", pron: "ay em VEri Bİzi rayt nau", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "I work very hard right now.", pron: "ay VÖRK VEri haard rayt nau", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Şu an çok sıkı çalışıyorum' (eylem) anlamına gelir." },
        { en: "I was very busy yesterday.", pron: "ay vaz VEri Bİzi YEStırdey", tag: "İsim/Geçmiş", tagClass: "kt-nominal", whyNotTR: "Bu seçenek geçmiş zaman ('Dün çok meşguldüm') anlamındadır." }
      ]
    },
    {
      level: "A1",
      sentenceType: "VERBAL",
      category: "Genel Eylem & İşlev (DO/Verb)",
      tr: "Bu telefon düzgün çalışmıyor. (Eylem / İşlev)",
      ua: "Цей телефо&#769;н не працю&#769;є нале&#769;жним чи&#769;ном.",
      uaPron: "tsey teleFON ne praTSYUye naLEjnım ÇInom",
      correctIndex: 1,
      expTR: "'Çalışmak / işlemek' (work) bir fiildir; olumsuz yaparken 'isn't work' değil 'doesn't work' kullanılır.",
      expEN: "'Work' is an action/function verb. Negate it for 'this phone' with 'doesn't work', never 'isn't work'.",
      expUA: "'Work' — це дієслово, тому заперечення утворюється через 'doesn't work', а не 'isn't work'.",
      options: [
        { en: "This phone isn't work properly.", pron: "dis foun İzınt VÖRK PRApırli", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'isn't + yalın fiil' İngilizcede hatalıdır; 'doesn't work' gerekir." },
        { en: "This phone doesn't work properly.", pron: "dis foun DAzınt VÖRK PRApırli", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "This phone don't work properly.", pron: "dis foun dount VÖRK PRApırli", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'This phone' tekil olduğu için 'don't' değil 'doesn't' alır." },
        { en: "This phone is broken.", pron: "dis foun iz BROUkın", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Bu telefon bozuktur' (durum) anlamına gelir." },
        { en: "This phone not works properly.", pron: "dis foun nat VÖRKS PRApırli", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yardımcı fiil ('doesn't') olmadan fiilin önüne tek başına 'not' konmaz." }
      ]
    },
    {
      level: "A1",
      sentenceType: "NOMINAL",
      category: "Fiziksel İhtiyaç & Sıfat (BE)",
      tr: "Çocuklar susadı mı? (Susuz olma durumu)",
      ua: "Ді&#769;ти хо&#769;чуть пи&#769;ти?",
      uaPron: "Dİtı HOçut PItı",
      correctIndex: 0,
      expTR: "'Susamış' (thirsty) İngilizcede bir sıfattır; bu yüzden soru 'Do the children thirsty' değil 'Are the children thirsty' şeklinde 'Are' ile kurulur.",
      expEN: "'Thirsty' is an adjective in English, so questions use 'Are' ('Are the children thirsty?').",
      expUA: "'Thirsty' в англійській мові є прикметником, тому запитання ставиться через 'Are'.",
      options: [
        { en: "Are the children thirsty?", pron: "aar dı ÇİLdrın TÖRSti", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "Do the children thirsty?", pron: "duu dı ÇİLdrın TÖRSti", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'thirsty' fiil değil sıfattır; 'Do' ile değil 'Are' ile sorulur." },
        { en: "Do the children drink water?", pron: "duu dı ÇİLdrın DRİNK VOtır", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Çocuklar su içer mi?' (genel eylem) anlamına gelir." },
        { en: "Is the children thirsty?", pron: "iz dı ÇİLdrın TÖRSti", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'children' çoğul olduğu için 'Is' değil 'Are' alır." },
        { en: "Have the children thirsty?", pron: "hev dı ÇİLdrın TÖRSti", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Susama durumu 'have' ile değil 'are' ile sorulur." }
      ]
    },
    {
      level: "A1",
      sentenceType: "VERBAL",
      category: "Günlük Eylem (DO/Verb)",
      tr: "Her sabah iki bardak su içerim.",
      ua: "Щора&#769;нку я п'ю дві скля&#769;нки води&#769;.",
      uaPron: "şçoRANku ya pyu dvi SKLYANkı voDI",
      correctIndex: 4,
      expTR: "'İçmek' (drink) bir eylemdir. Genel alışkanlık bildirirken önüne 'am' getirilmez; doğrudan 'I drink' kullanılır.",
      expEN: "'Drink' is an action verb. Use 'I drink' directly without 'am' for daily habits.",
      expUA: "'Drink' — це дієслово дії, тому вживається напряму без 'am'.",
      options: [
        { en: "I am drink two glasses of water every morning.", pron: "ay em DRİNK tuu GLAsız ov VOtır EVri MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'am' yardımcı fiili ile yalın 'drink' fiili yan yana kullanılamaz." },
        { en: "I am drinks two glasses of water every morning.", pron: "ay em DRİNKS tuu GLAsız ov VOtır EVri MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Hem 'am' hem de '-s' takısı birlikte hatalıdır." },
        { en: "I do drink not two glasses of water every morning.", pron: "ay duu DRİNK nat tuu GLAsız ov VOtır EVri MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Olumlu cümleye 'not' eklenmiştir." },
        { en: "I am thirsty every morning.", pron: "ay em TÖRSti EVri MORning", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Her sabah susarım/susamış olurum' (durum) anlamındadır." },
        { en: "I drink two glasses of water every morning.", pron: "ay DRİNK tuu GLAsız ov VOtır EVri MORning", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" }
      ]
    },
    {
      level: "A2",
      sentenceType: "NOMINAL",
      category: "Duygu Durumu & Sıfat (BE)",
      tr: "Annem benim için endişeleniyor / endişelidir.",
      ua: "Моя&#769; ма&#769;ма хвилю&#769;ється за ме&#769;не.",
      uaPron: "moYA MAma hvıLYUyettsya za MEne",
      correctIndex: 1,
      expTR: "'Worried' (endişeli) sıfat olarak kullanıldığında önüne mutlaka 'is' alır ('My mother is worried about me').",
      expEN: "'Worried' functions as an adjective here, so 'is' is required.",
      expUA: "'Worried' виступає тут як прикметник (схвильована), тому потрібне дієслово-зв'язка 'is'.",
      options: [
        { en: "My mother worried about me.", pron: "may MAdır VÖrid ıBAUT mii", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Şimdiki durum bildirilirken 'is' yardımcı fiili atlanamaz." },
        { en: "My mother is worried about me.", pron: "may MAdır iz VÖrid ıBAUT mii", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "My mother does worried about me.", pron: "may MAdır daz VÖrid ıBAUT mii", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'worried' sıfat olduğu için 'does' değil 'is' alır." },
        { en: "My mother calls me every day.", pron: "may MAdır KOOLZ mii EVri dey", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Annem beni her gün arar' (eylem) anlamına gelir." },
        { en: "My mother are worried about me.", pron: "may MAdır aar VÖrid ıBAUT mii", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'My mother' tekil olduğu için 'are' değil 'is' alır." }
      ]
    },
    {
      level: "A2",
      sentenceType: "VERBAL",
      category: "Olumsuz Fiil Tuzağı (DO)",
      tr: "Bu konuda sana katılmıyorum.",
      ua: "Я не зго&#769;ден з тобо&#769;ю в цьо&#769;му пита&#769;нні.",
      uaPron: "ya ne ZHOden z toBOyu v TSYOmu pıTANni",
      correctIndex: 3,
      expTR: "'Agree' (katılmak) bir fiildir; olumsuz yaparken 'I am not agree' değil 'I don't agree' kullanılır.",
      expEN: "'Agree' is a main verb. Negate it with 'don't agree', never 'am not agree'.",
      expUA: "'Agree' — це дієслово, тому заперечення утворюється через 'don't agree', а не 'am not agree'.",
      options: [
        { en: "I am not agree with you on this issue.", pron: "ay em nat ıGRİİ vit yuu on dis İŞuu", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'agree' sıfat değil fiildir; 'am not' ile olumsuz yapılmaz." },
        { en: "I not agree with you on this issue.", pron: "ay nat ıGRİİ vit yuu on dis İŞuu", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yardımcı fiil ('don't') olmadan fiilin önüne tek başına 'not' konmaz." },
        { en: "I am against you on this issue.", pron: "ay em ıGENST yuu on dis İŞuu", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Bu konuda sana karşıyım' (edat/durum) anlamına gelir." },
        { en: "I don't agree with you on this issue.", pron: "ay dount ıGRİİ vit yuu on dis İŞuu", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "I doesn't agree with you on this issue.", pron: "ay DAzınt ıGRİİ vit yuu on dis İŞuu", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'I' öznesi 'doesn't' değil 'don't' alır." }
      ]
    },
    {
      level: "A2",
      sentenceType: "NOMINAL",
      category: "Canlılık & Durum vs. Yaşam Eylemi (BE)",
      tr: "Büyükbabası hâlâ hayattadır / yaşıyor. (Durum)",
      ua: "Його&#769; діду&#769;сь ще живи&#769;й.",
      uaPron: "yoHO diDUS şçe jıVIY",
      correctIndex: 0,
      expTR: "'Alive' (hayatta / canlı) bir sıfattır; 'yaşamak' fiili ('live') ile karıştırılmamalı ve 'is still alive' şeklinde kurulmalıdır.",
      expEN: "'Alive' is an adjective describing a state of being, so 'is' is required ('is still alive').",
      expUA: "'Alive' (живий) — це прикметник, тому обов'язково вживається дієслово-зв'язка 'is'.",
      options: [
        { en: "His grandfather is still alive.", pron: "hiz GRENDfadır iz stil ıLAYV", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "His grandfather still alive.", pron: "hiz GRENDfadır stil ıLAYV", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'alive' sıfat olduğu için özneye 'is' ile bağlanmalıdır." },
        { en: "His grandfather does still alive.", pron: "hiz GRENDfadır daz stil ıLAYV", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'alive' fiil değil sıfattır; 'does' almaz." },
        { en: "His grandfather lives in Ankara.", pron: "hiz GRENDfadır LİVZ in ANkara", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Büyükbabası Ankara'da yaşar' (fiil/eylem) anlamına gelir." },
        { en: "His grandfather is still live.", pron: "hiz GRENDfadır iz stil LİV", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'live' fiilinin önüne 'is' gelmez; sıfat olan 'alive' kullanılmalıdır." }
      ]
    },
    {
      level: "A2",
      sentenceType: "VERBAL",
      category: "Aitlik Fiili (DO/Verb)",
      tr: "Bu çanta bana aittir. (Fiil)",
      ua: "Ця су&#769;мка нале&#769;жить мені&#769;.",
      uaPron: "tsya SUMka naLEjıt meNİ",
      correctIndex: 2,
      expTR: "Türkçede '-tir' ekiyle isim cümlesi gibi bitse de 'belong' (ait olmak) İngilizcede bir fiildir; 'This bag is belong' değil 'This bag belongs to me' denir.",
      expEN: "'Belong' is a main verb, not an adjective. Use 'belongs to', never 'is belong to'.",
      expUA: "'Belong' (належати) — це дієслово, тому вживається 'belongs to', а не 'is belong to'.",
      options: [
        { en: "This bag is belong to me.", pron: "dis beg iz bıLONG tuu mii", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'belong' fiilinin önüne 'is' getirilmez." },
        { en: "This bag belong to me.", pron: "dis beg bıLONG tuu mii", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'This bag' tekil olduğu için fiile '-s' takısı ('belongs') gelmelidir." },
        { en: "This bag belongs to me.", pron: "dis beg bıLONGZ tuu mii", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "This bag is mine.", pron: "dis beg iz MAYN", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Bu çanta benimdir' (iyelik zamiri/durum) yapısıdır." },
        { en: "This bag does belongs to me.", pron: "dis beg daz bıLONGZ tuu mii", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Olumlu düz cümlede 'does' ve '-s' birlikte kullanılmaz." }
      ]
    },
    {
      level: "B1",
      sentenceType: "NOMINAL",
      category: "Müsaitlik & Sıfat (BE)",
      tr: "Müdür şu an görüşme için müsait değil.",
      ua: "Дире&#769;ктор за&#769;раз недосту&#769;пний для зу&#769;стрічі.",
      uaPron: "dıREKtor ZAraz nedosTUPnıy dlya ZUStriçi",
      correctIndex: 4,
      expTR: "'Available' (müsait / ulaşılabilir) bir sıfattır; olumsuz yaparken 'doesn't available' değil 'isn't available' kullanılır.",
      expEN: "'Available' is an adjective, so negate the sentence with 'isn't', never 'doesn't'.",
      expUA: "'Available' — це прикметник, тому заперечення утворюється через 'isn't', а не 'doesn't'.",
      options: [
        { en: "The manager doesn't available for a meeting right now.", pron: "dı MEnıcır DAzınt ıVEYlıbıl for ı Mİİting rayt nau", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'available' fiil değil sıfattır; 'doesn't' değil 'isn't' alır." },
        { en: "The manager not available for a meeting right now.", pron: "dı MEnıcır nat ıVEYlıbıl for ı Mİİting rayt nau", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yardımcı fiil ('isn't') olmadan 'not' tek başına kullanılamaz." },
        { en: "The manager aren't available for a meeting right now.", pron: "dı MEnıcır aarnt ıVEYlıbıl for ı Mİİting rayt nau", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'The manager' tekil olduğu için 'aren't' değil 'isn't' alır." },
        { en: "The manager can't meet you right now.", pron: "dı MEnıcır kent MİİT yuu rayt nau", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Müdür şu an seninle görüşemez' (fiil/eylem) anlamındadır." },
        { en: "The manager isn't available for a meeting right now.", pron: "dı MEnıcır İzınt ıVEYlıbıl for ı Mİİting rayt nau", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" }
      ]
    },
    {
      level: "B1",
      sentenceType: "VERBAL",
      category: "Oluşum & Zamanlama Fiili (DO)",
      tr: "Yolculuk yaklaşık iki saat sürer.",
      ua: "По&#769;їздка трива&#769;є при&#769;близно дві годи&#769;ни.",
      uaPron: "POyizdka trıVAye prıBLIZno dvi hoDInı",
      correctIndex: 1,
      expTR: "Süre bildiren 'take' (sürmek / zaman almak) bir fiildir; 'The journey is take' değil 'The journey takes' kullanılır.",
      expEN: "'Take' (duration) is a main verb. Use 'takes' without 'is'.",
      expUA: "'Take' (тривати) — це дієслово, тому вживається 'takes' без 'is'.",
      options: [
        { en: "The journey is take about two hours.", pron: "dı CÖRni iz TEYK ıBAUT tuu AUırz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'is' ile yalın 'take' fiili yan yana gelemez." },
        { en: "The journey takes about two hours.", pron: "dı CÖRni TEYKS ıBAUT tuu AUırz", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "The journey take about two hours.", pron: "dı CÖRni TEYK ıBAUT tuu AUırz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'The journey' tekil olduğu için fiile '-s' takısı ('takes') gelmelidir." },
        { en: "The journey is two hours long.", pron: "dı CÖRni iz tuu AUırz long", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Yolculuk iki saat uzunluğundadır' (durum) yapısıdır." },
        { en: "The journey does takes about two hours.", pron: "dı CÖRni daz TEYKS ıBAUT tuu AUırz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Olumlu düz cümlede 'does' ve '-s' birlikte kullanılmaz." }
      ]
    },
    {
      level: "B1",
      sentenceType: "NOMINAL",
      category: "Çift Yapılı Cümle (BE + DO)",
      tr: "Hava karanlıktı ama biz yürümeye devam ettik.",
      ua: "Було&#769; те&#769;мно, але&#769; ми продо&#769;вжували йти.",
      uaPron: "buLO TEMno, aLE mı proDOVjuvalı ytı",
      correctIndex: 0,
      expTR: "İlk bölüm 'karanlıktı' (durum olduğu için 'It was dark'), ikinci bölüm ise 'devam ettik' (eylem olduğu için 'we continued' — 'we were continue' değil!).",
      expEN: "First clause describes a past state ('It was dark'); second clause describes a past action ('we continued').",
      expUA: "Перша частина описує стан у минулому ('It was dark'), друга — дію у минулому ('we continued').",
      options: [
        { en: "It was dark, but we continued walking.", pron: "it vaz DAARK, bat vii kınTİNyud VOOking", tag: "İsim + Fiil (Geçmiş)", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "It did dark, but we were continue walking.", pron: "it did DAARK, bat vii vöör kınTİNyu VOOking", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'dark' sıfat olduğu için 'was' alır; 'continue' fiili ise 'were' almaz." },
        { en: "It was dark, but we were continue walking.", pron: "it vaz DAARK, bat vii vöör kınTİNyu VOOking", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'were continue' yapısı hatalıdır; geçmiş eylem için doğrudan 'continued' gerekir." },
        { en: "It is dark, but we continued walking.", pron: "it iz DAARK, bat vii kınTİNyud VOOking", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Cümlenin tamamı geçmiş zamandır; ilk kısımda 'is' değil 'was' gerekir." },
        { en: "It was dark, but we didn't continue walking.", pron: "it vaz DAARK, bat vii Dİdınt kınTİNyu VOOking", tag: "Anlam Hatası", tagClass: "kt-trap", whyNotTR: "Bu seçenek 'devam etmedik' (olumsuz) anlamındadır." }
      ]
    },
    {
      level: "B1",
      sentenceType: "VERBAL",
      category: "Maliyet & Değer Fiili (DO)",
      tr: "Bu biletler ne kadara mal oluyor / tutuyor?",
      ua: "Скі&#769;льки ко&#769;штують ці квитки&#769;?",
      uaPron: "SKİLkı KOŞtuyut tsi kvıtKI",
      correctIndex: 3,
      expTR: "'Cost' (mal olmak / tutmak) bir fiildir; soru sorarken 'How much are these tickets cost' değil 'How much do these tickets cost' kullanılır.",
      expEN: "'Cost' is a main verb here. Form questions with 'do', never 'are'.",
      expUA: "'Cost' (коштувати) — це дієслово, тому запитання утворюється через 'do', а не 'are'.",
      options: [
        { en: "How much are these tickets cost?", pron: "hau maç aar diiz Tİkıts kost", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'cost' fiil olduğu için soruda 'are' değil 'do' kullanılır." },
        { en: "How much does these tickets cost?", pron: "hau maç daz diiz Tİkıts kost", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'these tickets' çoğul olduğu için 'does' değil 'do' alır." },
        { en: "How much are these tickets?", pron: "hau maç aar diiz Tİkıts", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Bu biletler ne kadar?' (fiilsiz fiyat sorma) yapısıdır." },
        { en: "How much do these tickets cost?", pron: "hau maç duu diiz Tİkıts kost", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "How much these tickets cost?", pron: "hau maç diiz Tİkıts kost", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Soru cümlesinde 'do' yardımcı fiili eksik bırakılmıştır." }
      ]
    },
{
      level: "A1",
      sentenceType: "NOMINAL",
      category: "Durum & Yalnızlık (BE)",
      tr: "Annem evde yalnızdır. (Durum)",
      ua: "Моя&#769; ма&#769;ма вдо&#769;ма сама&#769;.",
      uaPron: "moYA MAma VDOma saMA",
      correctIndex: 1,
      expTR: "'Yalnız' (alone) bir sıfat/durum olduğu için cümlede eylem yoktur; İngilizcede 'is' zorunludur.",
      expEN: "'Alone' is a predicative adjective describing a state, so 'is' is required.",
      expUA: "'Alone' (сама/одна) позначає стан, тому в англійській мові обов'язково вживається 'is'.",
      options: [
        { en: "My mother alone at home.", pron: "may MAdır ıLOUN et houm", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yardımcı fiil ('is') eksik bırakılmıştır." },
        { en: "My mother is alone at home.", pron: "may MAdır iz ıLOUN et houm", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "My mother lives alone at home.", pron: "may MAdır LİVZ ıLOUN et houm", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Annem evde yalnız yaşar' (eylem/alışkanlık) anlamına gelir." },
        { en: "My mother does alone at home.", pron: "may MAdır daz ıLOUN et houm", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'alone' fiil değil sıfattır; 'does' almaz." },
        { en: "My mother are alone at home.", pron: "may MAdır aar ıLOUN et houm", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'My mother' tekil olduğu için 'are' değil 'is' alır." }
      ]
    },
    {
      level: "A1",
      sentenceType: "VERBAL",
      category: "Hava Olayı & Eylem (DO/Verb)",
      tr: "Bu şehirde sık sık yağmur yağar. (Eylem)",
      ua: "У цьо&#769;му мі&#769;сті ча&#769;сто йде дощ.",
      uaPron: "u TSYOmu MİSti ÇASto yde doşç",
      correctIndex: 0,
      expTR: "'Rain' burada yağmur yağmak fiilidir; önüne 'is' gelmez, doğrudan 'It often rains' şeklinde kullanılır.",
      expEN: "'Rain' is used as an action verb here. Use 'It often rains', never 'It is often rain'.",
      expUA: "'Rain' тут вживається як дієслово (дощити), тому 'is' перед ним не ставиться.",
      options: [
        { en: "It often rains in this city.", pron: "it Ofın REYNZ in dis Sİti", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "It is often rain in this city.", pron: "it iz Ofın REYN in dis Sİti", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'is' ile yalın 'rain' fiili yan yana kullanılamaz." },
        { en: "It is often rainy in this city.", pron: "it iz Ofın REYni in dis Sİti", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Bu şehirde hava sık sık yağmurludur' (sıfat/durum) yapısıdır." },
        { en: "It often rain in this city.", pron: "it Ofın REYN in dis Sİti", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'It' öznesi geniş zamanda fiile '-s' takısı ('rains') getirir." },
        { en: "Does it often rains in this city.", pron: "daz it Ofın REYNZ in dis Sİti", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Düz olumlu cümlenin başına 'Does' getirilmez." }
      ]
    },
    {
      level: "A1",
      sentenceType: "NOMINAL",
      category: "Doğruluk & Durum (BE)",
      tr: "Bu hikâye doğru mu? (Durum / Gerçeklik)",
      ua: "Ця істо&#769;рія правди&#769;ва?",
      uaPron: "tsya isTOriya pravDIva",
      correctIndex: 3,
      expTR: "'Doğru / gerçek' (true) bir sıfattır; soru sorarken 'Does this story true' değil 'Is this story true' kullanılır.",
      expEN: "'True' is an adjective, so form the question with 'Is', never 'Does'.",
      expUA: "'True' (правдива) — це прикметник, тому запитання ставиться через 'Is'.",
      options: [
        { en: "Does this story true?", pron: "daz dis STOri truu", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'true' fiil değil sıfattır; 'Does' ile değil 'Is' ile sorulur." },
        { en: "Are this story true?", pron: "aar dis STOri truu", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'this story' tekil olduğu için 'Are' değil 'Is' alır." },
        { en: "Do you tell the truth?", pron: "duu yuu TEL dı truut", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Gerçeği mi söylüyorsun?' (eylem) anlamına gelir." },
        { en: "Is this story true?", pron: "iz dis STOri truu", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "Was this story true?", pron: "vaz dis STOri truu", tag: "İsim/Geçmiş", tagClass: "kt-nominal", whyNotTR: "'Was' geçmiş zaman ('doğru muydu?') bildirir." }
      ]
    },
    {
      level: "A1",
      sentenceType: "VERBAL",
      category: "Günlük Eylem & Ulaşım (DO/Verb)",
      tr: "Onlar işe otobüsle giderler.",
      ua: "Вони&#769; ї&#769;здять на робо&#769;ту авто&#769;бусом.",
      uaPron: "voNI YİZdyat na roBOtu avTObusom",
      correctIndex: 4,
      expTR: "'Gitmek' (go) bir eylemdir; 'They are go' değil doğrudan 'They go to work by bus' kullanılır.",
      expEN: "'Go' is an action verb. Use 'They go' directly without 'are'.",
      expUA: "'Go' — це дієслово дії, тому вживається напряму без 'are'.",
      options: [
        { en: "They are go to work by bus.", pron: "dey aar GOU tuu vörk bay bas", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' yardımcı fiili ile yalın 'go' fiili yan yana gelemez." },
        { en: "They are on the bus now.", pron: "dey aar on dı bas nau", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Onlar şu an otobüsteler' (yer/durum) anlamına gelir." },
        { en: "They are goes to work by bus.", pron: "dey aar GOUZ tuu vörk bay bas", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Hem 'are' hem de '-es' takısı birlikte hatalıdır." },
        { en: "Do they go to work by bus.", pron: "duu dey GOU tuu vörk bay bas", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Düz olumlu cümlenin başına 'Do' getirilmez." },
        { en: "They go to work by bus.", pron: "dey GOU tuu vörk bay bas", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" }
      ]
    },
    {
      level: "A2",
      sentenceType: "NOMINAL",
      category: "Duygu Durumu & Sıfat (BE)",
      tr: "Yüksek seslerden korkmuyorum.",
      ua: "Я не бою&#769;ся гучни&#769;х зву&#769;ків.",
      uaPron: "ya ne boYUsya huçNIH ZVUkiv",
      correctIndex: 2,
      expTR: "'Scared' (korkmuş) sıfat olarak kullanıldığında olumsuz cümle 'I don't scared' değil 'I am not scared' şeklinde kurulur.",
      expEN: "'Scared' is an adjective here, so negate it with 'am not', never 'don't'.",
      expUA: "'Scared' (наляканий) — це прикметник, тому заперечення утворюється через 'am not'.",
      options: [
        { en: "I don't scared of loud noises.", pron: "ay dount SKERD ov laud NOYzız", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'scared' fiil değil sıfattır; 'don't' değil 'am not' alır." },
        { en: "I not scared of loud noises.", pron: "ay nat SKERD ov laud NOYzız", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yardımcı fiil ('am not') olmadan 'not' tek başına kullanılamaz." },
        { en: "I am not scared of loud noises.", pron: "ay em nat SKERD ov laud NOYzız", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "Loud noises don't scare me.", pron: "laud NOYzız dount SKER mii", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Yüksek sesler beni korkutmaz' (etken fiil) yapısıdır." },
        { en: "I wasn't scared of loud noises.", pron: "ay VAzınt SKERD ov laud NOYzız", tag: "İsim/Geçmiş", tagClass: "kt-nominal", whyNotTR: "'wasn't' geçmiş zaman ('korkmuyordum') bildirir." }
      ]
    },
    {
      level: "A2",
      sentenceType: "VERBAL",
      category: "Özlem & Kayıp Fiili (DO)",
      tr: "Ailemi çok özlüyorum.",
      ua: "Я ду&#769;же суму&#769;ю за своє&#769;ю сім'є&#769;ю.",
      uaPron: "ya DUje suMUyu za svoYEyu simYEyu",
      correctIndex: 1,
      expTR: "'Miss' (özlemek) bir fiildir; Türkçedeki '-yorum' ekine aldanıp önüne 'am' getirilmez, doğrudan 'I miss my family' denir.",
      expEN: "'Miss' is a main verb. Use 'I miss my family' directly without 'am'.",
      expUA: "'Miss' (сумувати) — це дієслово, тому вживається напряму без 'am'.",
      options: [
        { en: "I am miss my family very much.", pron: "ay em MİS may FEMıli VEri maç", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'am' yardımcı fiili ile yalın 'miss' fiili yan yana gelemez." },
        { en: "I miss my family very much.", pron: "ay MİS may FEMıli VEri maç", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "I am away from my family.", pron: "ay em ıVEY from may FEMıli", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Ailemden uzaktayım' (yer/durum) anlamına gelir." },
        { en: "I am misses my family very much.", pron: "ay em Mİsız may FEMıli VEri maç", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Hem 'am' hem '-es' takısı birlikte hatalıdır." },
        { en: "I missed my family very much.", pron: "ay MİST may FEMıli VEri maç", tag: "Fiil/Geçmiş", tagClass: "kt-verbal", whyNotTR: "'missed' geçmiş zaman ('özledim') bildirir." }
      ]
    },
    {
      level: "A2",
      sentenceType: "NOMINAL",
      category: "Özür & Üzüntü Durumu (BE)",
      tr: "Gecikme için çok üzgünüm / özür dilerim.",
      ua: "Мені&#769; ду&#769;же шко&#769;да за затри&#769;мку.",
      uaPron: "meNİ DUje ŞKOda za zaTRIMku",
      correctIndex: 0,
      expTR: "Türkçede 'özür dilerim' fiil gibi görünse de İngilizcede 'sorry' bir sıfattır; 'I am very sorry' şeklinde 'am' ile kurulur.",
      expEN: "'Sorry' is an adjective in English, so 'am' is required ('I am very sorry').",
      expUA: "'Sorry' в англійській мові є прикметником, тому обов'язково вживається 'am'.",
      options: [
        { en: "I am very sorry for the delay.", pron: "ay em VEri SOri for dı dıLEY", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "I very sorry for the delay.", pron: "ay VEri SOri for dı dıLEY", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'sorry' sıfat olduğu için özneye 'am' ile bağlanmalıdır." },
        { en: "I do very sorry for the delay.", pron: "ay duu VEri SOri for dı dıLEY", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'sorry' fiil değil sıfattır; 'do' almaz." },
        { en: "I apologize for the delay.", pron: "ay ıPAlıcayz for dı dıLEY", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'apologize' (özür dilemek) fiilinin kullanıldığı resmi eylem yapısıdır." },
        { en: "I was very sorry for the delay.", pron: "ay vaz VEri SOri for dı dıLEY", tag: "İsim/Geçmiş", tagClass: "kt-nominal", whyNotTR: "'was' geçmiş zaman ('üzgündüm') bildirir." }
      ]
    },
    {
      level: "A2",
      sentenceType: "VERBAL",
      category: "Pişmanlık Fiili (DO/Verb)",
      tr: "Bu kararından pişman olacak mısın? (Gelecek Eylem)",
      ua: "Ти пошкоду&#769;єш про це рі&#769;шення?",
      uaPron: "tı poşkoDUyeş pro tse Rİşennya",
      correctIndex: 4,
      expTR: "'Regret' (pişman olmak) bir fiildir; gelecek zamanda soru sorarken 'Will you be regret' değil 'Will you regret' kullanılır.",
      expEN: "'Regret' is an action/mental verb. Form future questions with 'Will you regret', never 'Will you be regret'.",
      expUA: "'Regret' (шкодувати) — це дієслово, тому в майбутньому часі запитання утворюється без 'be'.",
      options: [
        { en: "Will you be regret this decision?", pron: "vil yuu bii riGRET dis dıSİjın", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Fiil cümlesinde 'will be + yalın fiil' kullanılmaz; 'Will you regret' gerekir." },
        { en: "Are you regret this decision?", pron: "aar yuu riGRET dis dıSİjın", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Hem geniş zaman hem 'Are' hatalı kullanılmıştır." },
        { en: "Will you be sorry later?", pron: "vil yuu bii SOri LEYtır", tag: "İsim/Gelecek", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Sonra üzgün/pişman olacak mısın?' (sıfat/durum) yapısıdır." },
        { en: "Do you regretted this decision?", pron: "duu yuu riGREtıd dis dıSİjın", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Do' ile geçmiş zaman fiili ('regretted') birlikte kullanılmaz." },
        { en: "Will you regret this decision?", pron: "vil yuu riGRET dis dıSİjın", tag: "Fiil/Gelecek", tagClass: "kt-verbal", whyNotTR: "" }
      ]
    },
    {
      level: "B1",
      sentenceType: "NOMINAL",
      category: "Sorumluluk & Sıfat (BE)",
      tr: "Bu projeden kim sorumludur?",
      ua: "Хто відповіда&#769;льний за цей проє&#769;кт?",
      uaPron: "hto vidpoviDALnıy za tsey proYEKT",
      correctIndex: 1,
      expTR: "'Responsible' (sorumlu) bir sıfattır; soru sorarken 'Who does responsible' değil 'Who is responsible' kullanılır.",
      expEN: "'Responsible' is an adjective, so form the question with 'is', never 'does'.",
      expUA: "'Responsible' (відповідальний) — це прикметник, тому запитання будується через 'is'.",
      options: [
        { en: "Who does responsible for this project?", pron: "huu daz riSPONsıbıl for dis PRAdjekt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'responsible' fiil değil sıfattır; 'does' değil 'is' alır." },
        { en: "Who is responsible for this project?", pron: "huu iz riSPONsıbıl for dis PRAdjekt", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "Who manages this project?", pron: "huu MEnıcız dis PRAdjekt", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Bu projeyi kim yönetiyor?' (fiil/eylem) anlamına gelir." },
        { en: "Who responsible for this project?", pron: "huu riSPONsıbıl for dis PRAdjekt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yardımcı fiil ('is') eksik bırakılmıştır." },
        { en: "Who are responsible for this project?", pron: "huu aar riSPONsıbıl for dis PRAdjekt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Who' özne sorusunda tekil kabul edilip 'is' alır." }
      ]
    },
    {
      level: "B1",
      sentenceType: "VERBAL",
      category: "Tercih & Eylem Fiili (DO)",
      tr: "O çay yerine kahve içmeyi tercih eder.",
      ua: "Вона&#769; віддає&#769; перева&#769;гу ка&#769;ві замі&#769;сть ча&#769;ю.",
      uaPron: "voNA viddaYE pereVAhu KAvi ZAmist ÇAyu",
      correctIndex: 3,
      expTR: "'Prefer' (tercih etmek) bir fiildir; 'She is prefer' değil 'She prefers' kullanılır.",
      expEN: "'Prefer' is a main verb. Use 'She prefers' directly without 'is'.",
      expUA: "'Prefer' (віддавати перевагу) — це дієслово, тому вживається 'She prefers' без 'is'.",
      options: [
        { en: "She is prefer drinking coffee instead of tea.", pron: "şii iz prıFÖR DRİNking KOfi inSTED ov tii", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'is' ile yalın 'prefer' fiili yan yana gelemez." },
        { en: "She prefer drinking coffee instead of tea.", pron: "şii prıFÖR DRİNking KOfi inSTED ov tii", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'She' tekil olduğu için geniş zamanda fiile '-s' takısı ('prefers') gelmelidir." },
        { en: "She is a coffee lover.", pron: "şii iz ı KOfi LAvır", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'O bir kahve severdir' (isim/kimlik) yapısıdır." },
        { en: "She prefers drinking coffee instead of tea.", pron: "şii prıFÖRZ DRİNking KOfi inSTED ov tii", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "She does prefers drinking coffee instead of tea.", pron: "şii daz prıFÖRZ DRİNking KOfi inSTED ov tii", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Olumlu düz cümlede 'does' ve '-s' birlikte kullanılmaz." }
      ]
    },
    {
      level: "B1",
      sentenceType: "NOMINAL",
      category: "Gelecek Zaman Olumsuz (won't be vs. won't)",
      tr: "Yarın yağmur yağmayacak ve hava soğuk olmayacak.",
      ua: "За&#769;втра не бу&#769;де дощу&#769; і не бу&#769;де хо&#769;лодно.",
      uaPron: "ZAVtra ne BUde doşÇU i ne BUde HOlodno",
      correctIndex: 0,
      expTR: "İlk bölüm 'yağmur yağmayacak' (eylem olduğu için 'It won't rain' — 'won't be rain' değil!), ikinci bölüm ise 'soğuk olmayacak' (sıfat/durum olduğu için 'it won't be cold' — 'be' zorunlu!).",
      expEN: "Future action negates with 'won't + verb' ('won't rain'), while future state negates with 'won't be + adjective' ('won't be cold').",
      expUA: "Майбутня дія заперечується через 'won't + дієслово' ('won't rain'), а майбутній стан — через 'won't be + прикметник' ('won't be cold').",
      options: [
        { en: "Tomorrow it won't rain and it won't be cold.", pron: "tuMOrou it vount REYN end it vount bii KOULD", tag: "Fiil + İsim (Gelecek)", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "Tomorrow it won't be rain and it won't cold.", pron: "tuMOrou it vount bii REYN end it vount KOULD", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'rain' fiiline gereksiz 'be' eklenmiş, 'cold' sıfatında ise zorunlu olan 'be' unutulmuştur." },
        { en: "Tomorrow it isn't rain and it isn't cold.", pron: "tuMOrou it İzınt REYN end it İzınt KOULD", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Gelecek zaman için 'won't' gerekir ve 'isn't rain' yanlıştır." },
        { en: "Tomorrow it won't rain and it won't cold.", pron: "tuMOrou it vount REYN end it vount KOULD", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "İkinci kısımda 'cold' sıfat olduğu için 'won't be cold' şeklinde 'be' kullanılmalıdır." },
        { en: "Yesterday it didn't rain and it wasn't cold.", pron: "YEStırdey it Dİdınt REYN end it VAzınt KOULD", tag: "Fiil + İsim (Geçmiş)", tagClass: "kt-nominal", whyNotTR: "Bu seçenek geçmiş zaman ('Dün yağmur yağmadı ve soğuk değildi') anlamındadır." }
      ]
    },
    {
      level: "B1",
      sentenceType: "VERBAL",
      category: "Fark Etmek & Zihinsel Eylem (DO)",
      tr: "Hatasını çok geç fark etti. (Geçmiş Eylem)",
      ua: "Він зана&#769;дто пі&#769;зно усвідо&#769;мив свою&#769; по&#769;милку.",
      uaPron: "vin zaNADto PİZno usviDOmıv svoYU POmılku",
      correctIndex: 2,
      expTR: "'Realize' (fark etmek) bir fiildir; geçmiş zamanda 'He was realize' değil 'He realized' kullanılır.",
      expEN: "'Realize' is an action/mental verb. Use the past tense 'He realized', never 'He was realize'.",
      expUA: "'Realize' (усвідомити) — це дієслово, тому в минулому часі вживається 'He realized' без 'was'.",
      options: [
        { en: "He was realize his mistake too late.", pron: "hii vaz Rİılayz hiz misTEYK tuu leyt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'was' ile yalın 'realize' fiili yan yana gelemez." },
        { en: "He did realized his mistake too late.", pron: "hii did Rİılayzd hiz misTEYK tuu leyt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Olumlu düz cümlede 'did' ve 2. hâl ('realized') birlikte kullanılmaz." },
        { en: "He realized his mistake too late.", pron: "hii Rİılayzd hiz misTEYK tuu leyt", tag: "Fiil/Geçmiş", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "He was aware of his mistake too late.", pron: "hii vaz ıVER ov hiz misTEYK tuu leyt", tag: "İsim/Geçmiş", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Hatasının çok geç farkındaydı' (sıfat/durum) yapısıdır." },
        { en: "He realizes his mistake too late.", pron: "hii Rİılayzız hiz misTEYK tuu leyt", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'realizes' geniş zaman ('fark eder') bildirir; geçmiş zaman için 'realized' gerekir." }
      ]
    },
{
      level: "A1",
      sentenceType: "NOMINAL",
      category: "Durum & Açıklık (BE)",
      tr: "Kütüphane pazar günleri kapalıdır. (Durum)",
      ua: "Бібліоте&#769;ка зачи&#769;нена в неді&#769;лю.",
      uaPron: "biblioTEka zaÇInena v neDİlyu",
      correctIndex: 2,
      expTR: "'Kapalı' (closed) bir durum/sıfat bildirdiği için cümlede eylem yoktur; İngilizcede 'is' zorunludur.",
      expEN: "'Closed' functions as an adjective describing a state here, so 'is' is required.",
      expUA: "'Closed' (зачинена) позначає стан, тому в англійській мові обов'язково вживається 'is'.",
      options: [
        { en: "The library closed on Sundays.", pron: "dı LAYbreri klouzd on SANdeyz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Genel bir durum bildirilirken yardımcı fiil ('is') atlanamaz." },
        { en: "The library does closed on Sundays.", pron: "dı LAYbreri daz klouzd on SANdeyz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'closed' sıfat/durum olduğu için 'does' değil 'is' alır." },
        { en: "The library is closed on Sundays.", pron: "dı LAYbreri iz klouzd on SANdeyz", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "The library opens at nine.", pron: "dı LAYbreri OUpınz et nayn", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Kütüphane saat dokuzda açılır' (fiil/eylem) anlamına gelir." },
        { en: "The library are closed on Sundays.", pron: "dı LAYbreri aar klouzd on SANdeyz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'The library' tekil olduğu için 'are' değil 'is' alır." }
      ]
    },
    {
      level: "A1",
      sentenceType: "VERBAL",
      category: "Günlük Eylem (DO/Verb)",
      tr: "O her sabah dükkânı saat sekizde açar. (Eylem)",
      ua: "Він відчиня&#769;є магази&#769;н щора&#769;нку о восьмій.",
      uaPron: "vin vidçıNYAye mahaZIN şçoRANku o VOSmiy",
      correctIndex: 0,
      expTR: "'Açmak' (opens) bir eylemdir; 'He is open the shop' denmez, doğrudan 'He opens the shop' kullanılır.",
      expEN: "'Open' is an action verb here. Use 'He opens' directly without 'is'.",
      expUA: "'Open' (відчиняти) — це дієслово дії, тому вживається напряму без 'is'.",
      options: [
        { en: "He opens the shop at eight every morning.", pron: "hii OUpınz dı şap et eyt EVri MORning", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "He is open the shop at eight every morning.", pron: "hii iz OUpın dı şap et eyt EVri MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'is' ile yalın 'open' fiili yan yana kullanılamaz." },
        { en: "The shop is open at eight every morning.", pron: "dı şap iz OUpın et eyt EVri MORning", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Dükkân her sabah sekizde açıktır' (durum) yapısıdır." },
        { en: "He is opens the shop at eight every morning.", pron: "hii iz OUpınz dı şap et eyt EVri MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Hem 'is' hem de '-s' takısı birlikte hatalıdır." },
        { en: "Does he opens the shop at eight every morning.", pron: "daz hii OUpınz dı şap et eyt EVri MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Düz olumlu cümlenin başına 'Does' getirilmez." }
      ]
    },
    {
      level: "A1",
      sentenceType: "NOMINAL",
      category: "Haklılık & Doğruluk Durumu (BE)",
      tr: "Sen tamamen haklısın. (Durum)",
      ua: "Ти по&#769;вністю пра&#769;вий.",
      uaPron: "tı POVnistyu PRAvıy",
      correctIndex: 3,
      expTR: "'Haklı' (right) bir sıfattır; İngilizcede 'You right' veya 'You have right' denmez, 'You are right' kullanılır.",
      expEN: "'Right' is an adjective here, so 'are' is required ('You are completely right').",
      expUA: "'Right' (правий) — це прикметник, тому в англійській мові обов'язкове 'are'.",
      options: [
        { en: "You completely right.", pron: "yuu kompLİİTli rayt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yardımcı fiil ('are') eksik bırakılmıştır." },
        { en: "You have completely right.", pron: "yuu hev kompLİİTli rayt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "İngilizcede haklı olmak 'have' ile değil 'am/is/are' ile ifade edilir." },
        { en: "You do completely right.", pron: "yuu duu kompLİİTli rayt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'right' fiil değil sıfattır; 'do' almaz." },
        { en: "You are completely right.", pron: "yuu aar kompLİİTli rayt", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "You tell the truth.", pron: "yuu TEL dı truut", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Doğruyu söylüyorsun' (fiil/eylem) anlamına gelir." }
      ]
    },
    {
      level: "A1",
      sentenceType: "VERBAL",
      category: "Okuma & Öğrenme Eylemi (DO/Verb)",
      tr: "O her akşam kitap okur.",
      ua: "Вона&#769; чита&#769;є кни&#769;гу щове&#769;чора.",
      uaPron: "voNA çıTAye KNIhu şçoVEçora",
      correctIndex: 4,
      expTR: "'Okumak' (reads) bir eylemdir; 'She is read' değil doğrudan 'She reads a book' kullanılır.",
      expEN: "'Read' is an action verb. Use 'She reads' directly without 'is'.",
      expUA: "'Read' (читати) — це дієслово дії, тому вживається напряму без 'is'.",
      options: [
        { en: "She is read a book every evening.", pron: "şii iz RİİD ı buk EVri İİVning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'is' ile yalın 'read' fiili yan yana gelemez." },
        { en: "She read a book every evening.", pron: "şii RİİD ı buk EVri İİVning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'She' tekil olduğu için geniş zamanda fiile '-s' takısı ('reads') gelmelidir." },
        { en: "She is a good reader.", pron: "şii iz ı gud Rİİdır", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'O iyi bir okuyucudur' (isim/kimlik) yapısıdır." },
        { en: "She is reads a book every evening.", pron: "şii iz RİİDZ ı buk EVri İİVning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Hem 'is' hem '-s' takısı birlikte hatalıdır." },
        { en: "She reads a book every evening.", pron: "şii RİİDZ ı buk EVri İİVning", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" }
      ]
    },
    {
      level: "A2",
      sentenceType: "NOMINAL",
      category: "Emin Olma Durumu (BE)",
      tr: "Bu adresten emin misin?",
      ua: "Ти впе&#769;внений у цьо&#769;му адре&#769;сі?",
      uaPron: "tı VPEVnenıy u TSYOmu adREsi",
      correctIndex: 1,
      expTR: "'Emin' (sure) bir sıfattır; soru sorarken 'Do you sure' değil 'Are you sure' kullanılır.",
      expEN: "'Sure' is an adjective, so form the question with 'Are', never 'Do'.",
      expUA: "'Sure' (впевнений) — це прикметник, тому запитання ставиться через 'Are'.",
      options: [
        { en: "Do you sure about this address?", pron: "duu yuu şuur ıBAUT dis ıDRES", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'sure' fiil değil sıfattır; 'Do' ile değil 'Are' ile sorulur." },
        { en: "Are you sure about this address?", pron: "aar yuu şuur ıBAUT dis ıDRES", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "Do you know this address?", pron: "duu yuu NOU dis ıDRES", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Bu adresi biliyor musun?' (eylem) anlamına gelir." },
        { en: "Is you sure about this address?", pron: "iz yuu şuur ıBAUT dis ıDRES", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'you' öznesi 'Is' değil 'Are' alır." },
        { en: "You sure about this address?", pron: "yuu şuur ıBAUT dis ıDRES", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Resmi soru cümlesinde 'Are' yardımcı fiili başta yer almalıdır." }
      ]
    },
    {
      level: "A2",
      sentenceType: "VERBAL",
      category: "Başarı Fiili vs. Sıfat (DO)",
      tr: "O her zaman sınavlarında başarılı olur. (Fiil)",
      ua: "Він за&#769;вжди успі&#769;шно склада&#769;є і&#769;спити.",
      uaPron: "vin ZAVJdı usPİŞno sklaDAye İSpıtı",
      correctIndex: 0,
      expTR: "'Succeed' (başarmak / başarılı olmak) İngilizcede bir fiildir; 'He is succeed' değil 'He always succeeds' denir.",
      expEN: "'Succeed' is a main verb, not an adjective. Use 'succeeds' directly without 'is'.",
      expUA: "'Succeed' (досягати успіху) — це дієслово, тому вживається 'succeeds' без 'is'.",
      options: [
        { en: "He always succeeds in his exams.", pron: "hii OOLveyz sıkSİİDZ in hiz igZEMZ", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "He is always succeed in his exams.", pron: "hii iz OOLveyz sıkSİİD in hiz igZEMZ", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'succeed' sıfat değil fiildir; önüne 'is' getirilmez." },
        { en: "He is always successful in his exams.", pron: "hii iz OOLveyz sıkSESfıl in hiz igZEMZ", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek sıfat ('successful' — başarılıdır) kullanımıdır; fiil olan 'succeed' değildir." },
        { en: "He always succeed in his exams.", pron: "hii OOLveyz sıkSİİD in hiz igZEMZ", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'He' tekil olduğu için geniş zamanda fiile '-s' takısı ('succeeds') gelmelidir." },
        { en: "He does always succeeds in his exams.", pron: "hii daz OOLveyz sıkSİİDZ in hiz igZEMZ", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Olumlu düz cümlede 'does' ve '-s' birlikte kullanılmaz." }
      ]
    },
    {
      level: "A2",
      sentenceType: "NOMINAL",
      category: "Üşüme & Sıcaklama Durumu (BE)",
      tr: "Pencereyi kapatabilir misin? Çok üşüyorum.",
      ua: "Мо&#769;жеш зачини&#769;ти вікно&#769;? Мені&#769; ду&#769;же хо&#769;лодно.",
      uaPron: "MOjeş zaçıNItı vikNO? meNİ DUje HOlodno",
      correctIndex: 2,
      expTR: "Türkçede 'üşüyorum' fiil gibi görünse de İngilizcede üşümek 'I am cold' (soğuğum/üşümüş durumdayım) şeklinde 'am' ile kurulur.",
      expEN: "Feeling cold is expressed as a state with 'to be' ('I am very cold'), never as an action verb.",
      expUA: "Відчуття холоду в англійській мові передається через стан 'I am very cold'.",
      options: [
        { en: "Can you close the window? I cold very much.", pron: "ken yuu klouz dı VİNdou? ay kould VEri maç", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'cold' sıfat olduğu için özneye 'am' ile bağlanmalıdır." },
        { en: "Can you close the window? I have very cold.", pron: "ken yuu klouz dı VİNdou? ay hev VEri kould", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Üşüme durumu 'have' ile değil 'am' ile ifade edilir." },
        { en: "Can you close the window? I am very cold.", pron: "ken yuu klouz dı VİNdou? ay em VEri kould", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "Can you close the window? I am shivering.", pron: "ken yuu klouz dı VİNdou? ay em Şİvıring", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Titriyorum' (şimdiki zaman eylemi) anlamına gelir." },
        { en: "Can you close the window? I do very cold.", pron: "ken yuu klouz dı VİNdou? ay duu VEri kould", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'cold' fiil değil sıfattır; 'do' almaz." }
      ]
    },
    {
      level: "A2",
      sentenceType: "VERBAL",
      category: "Endişelenme Fiili (DO/Verb)",
      tr: "Gelecek hakkında bu kadar çok endişelenme. (Emir/Eylem)",
      ua: "Не хвилю&#769;йся так си&#769;льно про майбу&#769;тнє.",
      uaPron: "ne hvıLYUYsya tak SILno pro mayBUTnye",
      correctIndex: 4,
      expTR: "'Worry' (endişelenmek) burada fiildir; olumsuz emir yaparken 'Don't be worry' değil 'Don't worry' kullanılır.",
      expEN: "'Worry' is an action/mental verb here. Use 'Don't worry', never 'Don't be worry'.",
      expUA: "'Worry' (хвилюватися) — це дієслово, тому наказовий спосіб утворюється через 'Don't worry' без 'be'.",
      options: [
        { en: "Don't be worry so much about the future.", pron: "dount bii VÖri sou maç ıBAUT dı FYUUçır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Don't be + yalın fiil (worry)' en yaygın kalıp hatalarından biridir; 'be' kaldırılmalıdır." },
        { en: "Not worry so much about the future.", pron: "nat VÖri sou maç ıBAUT dı FYUUçır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Olumsuz emir cümlesi 'Don't' yardımcı fiiliyle başlamalıdır." },
        { en: "Don't be anxious about the future.", pron: "dount bii ENKşıs ıBAUT dı FYUUçır", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek sıfat ('anxious' — endişeli olma) kullanımıdır." },
        { en: "Aren't worry so much about the future.", pron: "aarnt VÖri sou maç ıBAUT dı FYUUçır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Emir cümlesi 'Aren't' ile kurulmaz; 'Don't' gerekir." },
        { en: "Don't worry so much about the future.", pron: "dount VÖri sou maç ıBAUT dı FYUUçır", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" }
      ]
    },
    {
      level: "B1",
      sentenceType: "NOMINAL",
      category: "Geçmiş Alışkanlık & Durum (used to be vs. used to)",
      tr: "Bu bina eskiden bir okuldu ama şimdi bir müze.",
      ua: "Ця будівля&#769; рані&#769;ше була&#769; шко&#769;лою, а тепе&#769;р це музе&#769;й.",
      uaPron: "tsya buDİVlya raNİşe buLA ŞKOloyu, a tePER tse muZEY",
      correctIndex: 1,
      expTR: "'Okuldu' bir isim/kimlik yüklemi olduğu için 'used to' kalıbından sonra mutlaka 'be' gelmelidir ('used to be a school').",
      expEN: "Because 'a school' is a noun predicate, 'used to' must be followed by 'be' ('used to be a school').",
      expUA: "Оскільки 'a school' є іменним присудком, після 'used to' обов'язково ставиться 'be'.",
      options: [
        { en: "This building used to a school, but now it is a museum.", pron: "dis BİLding yuust tuu ı skuul, bat nau it iz ı myuuZİım", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'used to' tek başına isim alamaz; 'used to be a school' şeklinde 'be' zorunludur." },
        { en: "This building used to be a school, but now it is a museum.", pron: "dis BİLding yuust tuu bii ı skuul, bat nau it iz ı myuuZİım", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "Students used to study here, but now they visit a museum.", pron: "STYUUdınts yuust tuu STAdi hiır, bat nau dey Vİzıt ı myuuZİım", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Öğrenciler burada ders çalışırdı...' (fiil/eylem) anlamına gelir." },
        { en: "This building was use to be a school, but now it is a museum.", pron: "dis BİLding vaz yuuz tuu bii ı skuul, bat nau it iz ı myuuZİım", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Olumlu geçmiş alışkanlık/durum kalıbında başa 'was' getirilmez." },
        { en: "This building used to be a school, but now it a museum.", pron: "dis BİLding yuust tuu bii ı skuul, bat nau it ı myuuZİım", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "İkinci kısımda 'it is a museum' şeklinde 'is' unutulmuştur." }
      ]
    },
    {
      level: "B1",
      sentenceType: "VERBAL",
      category: "Geçmiş Alışkanlık Eylemi (used to + Verb)",
      tr: "Gençken her hafta sonu buz hokeyi oynardım.",
      ua: "Коли&#769; я був молоди&#769;м, я грав у хоке&#769;й щовихідни&#769;х.",
      uaPron: "koLI ya buv moloDIM, ya hrav u hoKEY şçovıhidNIH",
      correctIndex: 0,
      expTR: "'Oynamak' (play) bir fiil/eylem olduğu için 'used to' kalıbından sonra 'be' gelmez; doğrudan yalın fiil ('used to play') kullanılır.",
      expEN: "Because 'play' is an action verb, use 'used to play' directly without 'be'.",
      expUA: "Оскільки 'play' є дієсловом дії, після 'used to' вживається безпосередньо інфінітив без 'be'.",
      options: [
        { en: "When I was young, I used to play ice hockey every weekend.", pron: "ven ay vaz yang, ay yuust tuu PLEY ays HAki EVri VİİKend", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "When I was young, I used to be play ice hockey every weekend.", pron: "ven ay vaz yang, ay yuust tuu bii PLEY ays HAki EVri VİİKend", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'play' fiil olduğu için araya 'be' girmez; 'used to play' gerekir." },
        { en: "When I young, I used to play ice hockey every weekend.", pron: "ven ay yang, ay yuust tuu PLEY ays HAki EVri VİİKend", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "İlk kısımda 'When I was young' şeklinde 'was' unutulmuştur." },
        { en: "When I was young, I was an ice hockey player.", pron: "ven ay vaz yang, ay vaz en ays HAki PLEYır", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Gençken bir buz hokeyi oyuncusuydum' (isim/kimlik) yapısıdır." },
        { en: "When I was young, I used to played ice hockey every weekend.", pron: "ven ay vaz yang, ay yuust tuu PLEYD ays HAki EVri VİİKend", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'used to' kalıbından sonra fiil 2. hâle ('played') geçmez, yalın kalır." }
      ]
    },
    {
      level: "B1",
      sentenceType: "NOMINAL",
      category: "Memnuniyet & Sıfat (BE)",
      tr: "Yeni işinden memnun musun?",
      ua: "Ти задово&#769;лений своє&#769;ю ново&#769;ю робо&#769;тою?",
      uaPron: "tı zadoVOlenıy svoYEyu noVOyu roBOtoyu",
      correctIndex: 3,
      expTR: "'Satisfied' (memnun) sıfat olarak kullanıldığında soru 'Do you satisfied' değil 'Are you satisfied' şeklinde kurulur.",
      expEN: "'Satisfied' acts as an adjective here, so form the question with 'Are', never 'Do'.",
      expUA: "'Satisfied' (задоволений) вживається як прикметник, тому запитання ставиться через 'Are'.",
      options: [
        { en: "Do you satisfied with your new job?", pron: "duu yuu SAtısfayd vit yor nyuu cab", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'satisfied' sıfat olarak kullanıldığında 'Do' değil 'Are' alır." },
        { en: "Do you like your new job?", pron: "duu yuu LAYK yor nyuu cab", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Yeni işini seviyor musun?' (fiil/eylem) yapısıdır." },
        { en: "Is you satisfied with your new job?", pron: "iz yuu SAtısfayd vit yor nyuu cab", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'you' öznesi 'Is' değil 'Are' alır." },
        { en: "Are you satisfied with your new job?", pron: "aar yuu SAtısfayd vit yor nyuu cab", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "Have you satisfied with your new job?", pron: "hev yuu SAtısfayd vit yor nyuu cab", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Durum bildiren sıfatlarda 'Are you satisfied' kalıbı kullanılır." }
      ]
    },
    {
      level: "B1",
      sentenceType: "VERBAL",
      category: "Uyum & Yakışma Fiili (DO)",
      tr: "Bu ceket sana çok yakışıyor. (Fiil)",
      ua: "Цей піджа&#769;к тобі&#769; ду&#769;же ли&#769;чить.",
      uaPron: "tsey pidJAK toBİ DUje LIçıt",
      correctIndex: 2,
      expTR: "'Suit' (yakışmak) bir fiildir; 'This jacket is suit you' değil 'This jacket suits you' kullanılır.",
      expEN: "'Suit' is a main verb here. Use 'suits' directly without 'is'.",
      expUA: "'Suit' (личити/пасувати) — це дієслово, тому вживається 'suits' без 'is'.",
      options: [
        { en: "This jacket is suit you very well.", pron: "dis CEkıt iz SUUT yuu VEri vel", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'is' ile yalın 'suit' fiili yan yana gelemez." },
        { en: "This jacket suit you very well.", pron: "dis CEkıt SUUT yuu VEri vel", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'This jacket' tekil olduğu için geniş zamanda fiile '-s' takısı ('suits') gelmelidir." },
        { en: "This jacket suits you very well.", pron: "dis CEkıt SUUTS yuu VEri vel", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "This jacket is very stylish.", pron: "dis CEkıt iz VEri STAYlış", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Bu ceket çok şıktır' (sıfat/durum) yapısıdır." },
        { en: "This jacket does suits you very well.", pron: "dis CEkıt daz SUUTS yuu VEri vel", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Olumlu düz cümlede 'does' ve '-s' birlikte kullanılmaz." }
      ]
    },
{
      level: "A1",
      sentenceType: "NOMINAL",
      category: "Hazırlık & Durum (BE)",
      tr: "Yolculuk için hazır mısın? (Durum)",
      ua: "Ти гото&#769;вий до по&#769;дорожі?",
      uaPron: "tı hoTOvıy do POdoroji",
      correctIndex: 1,
      expTR: "'Hazır' (ready) bir sıfat/durum olduğu için cümlede eylem yoktur; soru 'Do you ready' değil 'Are you ready' şeklinde kurulur.",
      expEN: "'Ready' is an adjective describing a state, so form the question with 'Are', never 'Do'.",
      expUA: "'Ready' (готовий) — це прикметник, тому запитання ставиться через 'Are'.",
      options: [
        { en: "Do you ready for the trip?", pron: "duu yuu REdi for dı trip", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'ready' fiil değil sıfattır; 'Do' ile değil 'Are' ile sorulur." },
        { en: "Are you ready for the trip?", pron: "aar yuu REdi for dı trip", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "Do you prepare your bag?", pron: "duu yuu prıPER yor beg", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Çantanı hazırlıyor musun?' (eylem) anlamına gelir." },
        { en: "Is you ready for the trip?", pron: "iz yuu REdi for dı trip", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'you' öznesi 'Is' değil 'Are' alır." },
        { en: "You ready for the trip?", pron: "yuu REdi for dı trip", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Soru cümlesinde 'Are' yardımcı fiili başta yer almalıdır." }
      ]
    },
    {
      level: "A1",
      sentenceType: "VERBAL",
      category: "Sabah Rutini & Eylem (DO/Verb)",
      tr: "Ben her sabah saat yedide uyanırım. (Eylem)",
      ua: "Я прокида&#769;юся о сьо&#769;мій щора&#769;нку.",
      uaPron: "ya prokıDAyusya o SYOmiy şçoRANku",
      correctIndex: 0,
      expTR: "'Uyanmak' (wake up) bir eylemdir; 'I am wake up' değil doğrudan 'I wake up at seven' kullanılır.",
      expEN: "'Wake up' is an action verb. Use 'I wake up' directly without 'am'.",
      expUA: "'Wake up' (прокидатися) — це дієслово дії, тому вживається напряму без 'am'.",
      options: [
        { en: "I wake up at seven every morning.", pron: "ay VEYK ap et SEvın EVri MORning", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "I am wake up at seven every morning.", pron: "ay em VEYK ap et SEvın EVri MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'am' yardımcı fiili ile yalın 'wake up' fiili yan yana gelemez." },
        { en: "I am awake at seven every morning.", pron: "ay em ıVEYK et SEvın EVri MORning", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Her sabah saat yedide uyanığımdır' (sıfat/durum) yapısıdır." },
        { en: "I am wakes up at seven every morning.", pron: "ay em VEYKS ap et SEvın EVri MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Hem 'am' hem de '-s' takısı birlikte hatalıdır." },
        { en: "Do I wake up at seven every morning.", pron: "duu ay VEYK ap et SEvın EVri MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Düz olumlu cümlenin başına 'Do' getirilmez." }
      ]
    },
    {
      level: "A1",
      sentenceType: "NOMINAL",
      category: "Duygu Durumu & Sıfat (BE)",
      tr: "Babam bana kızgın değil. (Durum)",
      ua: "Мі&#769;й та&#769;то не серди&#769;тий на ме&#769;не.",
      uaPron: "miy TAto ne serDItıy na MEne",
      correctIndex: 3,
      expTR: "'Kızgın' (angry) bir sıfattır; olumsuz yaparken 'doesn't angry' değil 'isn't angry' kullanılır.",
      expEN: "'Angry' is an adjective, so negate the sentence with 'isn't', never 'doesn't'.",
      expUA: "'Angry' (сердитий) — це прикметник, тому заперечення утворюється через 'isn't'.",
      options: [
        { en: "My father doesn't angry with me.", pron: "may FAdır DAzınt ENGri vit mii", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'angry' fiil değil sıfattır; 'doesn't' değil 'isn't' alır." },
        { en: "My father not angry with me.", pron: "may FAdır nat ENGri vit mii", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yardımcı fiil ('isn't') olmadan 'not' tek başına kullanılamaz." },
        { en: "My father doesn't shout at me.", pron: "may FAdır DAzınt ŞAUT et mii", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Babam bana bağırmaz' (eylem) anlamına gelir." },
        { en: "My father isn't angry with me.", pron: "may FAdır İzınt ENGri vit mii", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "My father aren't angry with me.", pron: "may FAdır aarnt ENGri vit mii", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'My father' tekil olduğu için 'aren't' değil 'isn't' alır." }
      ]
    },
    {
      level: "A1",
      sentenceType: "VERBAL",
      category: "Dil & Konuşma Eylemi (DO/Verb)",
      tr: "Onlar evde Türkçe konuşurlar.",
      ua: "Вони&#769; розмовля&#769;ють туре&#769;цькою вдо&#769;ма.",
      uaPron: "voNI rozmovLYAyut tuRETSkoyu VDOma",
      correctIndex: 2,
      expTR: "'Konuşmak' (speak) bir eylemdir; 'They are speak' değil doğrudan 'They speak Turkish at home' kullanılır.",
      expEN: "'Speak' is an action verb. Use 'They speak' directly without 'are'.",
      expUA: "'Speak' (розмовляти) — це дієслово дії, тому вживається напряму без 'are'.",
      options: [
        { en: "They are speak Turkish at home.", pron: "dey aar SPİİK TÖRkiş et houm", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' yardımcı fiili ile yalın 'speak' fiili yan yana gelemez." },
        { en: "They are Turkish speakers.", pron: "dey aar TÖRkiş SPİİkırz", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Onlar Türkçe konuşan kişilerdir' (isim/kimlik) yapısıdır." },
        { en: "They speak Turkish at home.", pron: "dey SPİİK TÖRkiş et houm", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "They are speaks Turkish at home.", pron: "dey aar SPİİKS TÖRkiş et houm", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Hem 'are' hem de '-s' takısı birlikte hatalıdır." },
        { en: "Do they speak Turkish at home.", pron: "duu dey SPİİK TÖRkiş et houm", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Düz olumlu cümlenin başına 'Do' getirilmez." }
      ]
    },
    {
      level: "A2",
      sentenceType: "NOMINAL",
      category: "İlgi & Sıfat Yapısı (BE)",
      tr: "Kardeşim amatör telsizcilikle ilgileniyor.",
      ua: "Мі&#769;й брат ціка&#769;виться ама&#769;торським ра&#769;діо.",
      uaPron: "miy brat tsiKAvıttsya aMAtorskım RAdio",
      correctIndex: 4,
      expTR: "Türkçede '-yor' ekiyle fiil gibi görünse de 'interested in' bir sıfat kalıbıdır; 'My brother is interested in' şeklinde 'is' alır.",
      expEN: "'Interested in' functions as an adjective phrase here, so 'is' is required.",
      expUA: "'Interested in' (зацікавлений) — це прикметниковий зворот, тому обов'язково вживається 'is'.",
      options: [
        { en: "My brother interested in amateur radio.", pron: "may BRAdır İNtrıstıd in Emıtör REYdiou", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yardımcı fiil ('is') eksik bırakılmıştır." },
        { en: "My brother does interested in amateur radio.", pron: "may BRAdır daz İNtrıstıd in Emıtör REYdiou", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'interested' sıfat olduğu için 'does' değil 'is' alır." },
        { en: "Amateur radio interests my brother.", pron: "Emıtör REYdiou İNtrısts may BRAdır", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Amatör telsizcilik kardeşimin ilgisini çeker' (etken fiil) yapısıdır." },
        { en: "My brother are interested in amateur radio.", pron: "may BRAdır aar İNtrıstıd in Emıtör REYdiou", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'My brother' tekil olduğu için 'are' değil 'is' alır." },
        { en: "My brother is interested in amateur radio.", pron: "may BRAdır iz İNtrıstıd in Emıtör REYdiou", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" }
      ]
    },
    {
      level: "A2",
      sentenceType: "VERBAL",
      category: "Şikâyet Etme Fiili (DO/Verb)",
      tr: "O her zaman hava durumundan şikâyet eder. (Fiil)",
      ua: "Він за&#769;вжди ска&#769;ржиться на пого&#769;ду.",
      uaPron: "vin ZAVJdı SKARjıttsya na poHOdu",
      correctIndex: 1,
      expTR: "'Complain' (şikâyet etmek) bir fiildir; 'He is always complain' değil 'He always complains' kullanılır.",
      expEN: "'Complain' is an action verb. Use 'He always complains' without 'is'.",
      expUA: "'Complain' (скаржитися) — це дієслово, тому вживається 'complains' без 'is'.",
      options: [
        { en: "He is always complain about the weather.", pron: "hii iz OOLveyz kompLEYN ıBAUT dı VEdır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'is' ile yalın 'complain' fiili yan yana gelemez." },
        { en: "He always complains about the weather.", pron: "hii OOLveyz kompLEYNZ ıBAUT dı VEdır", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "He is always unhappy with the weather.", pron: "hii iz OOLveyz anHEpi vit dı VEdır", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'O her zaman havadan mutsuzdur' (sıfat/durum) yapısıdır." },
        { en: "He always complain about the weather.", pron: "hii OOLveyz kompLEYN ıBAUT dı VEdır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'He' tekil olduğu için geniş zamanda fiile '-s' takısı ('complains') gelmelidir." },
        { en: "He does always complains about the weather.", pron: "hii daz OOLveyz kompLEYNZ ıBAUT dı VEdır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Olumlu düz cümlede 'does' ve '-s' birlikte kullanılmaz." }
      ]
    },
    {
      level: "A2",
      sentenceType: "NOMINAL",
      category: "Korku & Endişe Durumu (BE)",
      tr: "Dün gece karanlıktan korkmadık. (Geçmiş Durum)",
      ua: "Мину&#769;лої но&#769;чі ми не боя&#769;лися те&#769;мряви.",
      uaPron: "mıNUloyi NOçi mı ne boYAlısya TEMryavı",
      correctIndex: 0,
      expTR: "'Afraid' (korkmuş) bir sıfattır; geçmiş zamanda olumsuz yaparken 'didn't afraid' değil 'weren't afraid' kullanılır.",
      expEN: "'Afraid' is an adjective, so negate it in the past with 'weren't', never 'didn't'.",
      expUA: "'Afraid' — це прикметник, тому в минулому часі заперечення утворюється через 'weren't'.",
      options: [
        { en: "We weren't afraid of the dark last night.", pron: "vii vörnt ıFREYD ov dı daark lest nayt", tag: "İsim/Geçmiş", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "We didn't afraid of the dark last night.", pron: "vii Dİdınt ıFREYD ov dı daark lest nayt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'afraid' fiil değil sıfattır; 'didn't' değil 'weren't' alır." },
        { en: "We wasn't afraid of the dark last night.", pron: "vii VAzınt ıFREYD ov dı daark lest nayt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'We' çoğul öznesi 'wasn't' değil 'weren't' alır." },
        { en: "We didn't panic in the dark last night.", pron: "vii Dİdınt PEnik in dı daark lest nayt", tag: "Fiil/Geçmiş", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Dün gece karanlıkta panik yapmadık' (fiil/eylem) yapısıdır." },
        { en: "We aren't afraid of the dark last night.", pron: "vii aarnt ıFREYD ov dı daark lest nayt", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'last night' (dün gece) geçmiş zaman olduğu için 'aren't' değil 'weren't' gerekir." }
      ]
    },
    {
      level: "A2",
      sentenceType: "VERBAL",
      category: "Borçlu Olma Fiili (DO/Verb)",
      tr: "Sana ne kadar borçluyum? (Fiil)",
      ua: "Скі&#769;льки я тобі&#769; ви&#769;нен?",
      uaPron: "SKİLkı ya toBİ VInen",
      correctIndex: 3,
      expTR: "Türkçede 'borçluyum' isim/sıfat cümlesi gibi görünse de İngilizcede 'owe' (borçlu olmak) bir fiildir; soru 'How much am I owe' değil 'How much do I owe you?' şeklinde kurulur.",
      expEN: "'Owe' is a main verb in English. Form questions with 'do', never 'am'.",
      expUA: "'Owe' (бути винним) в англійській мові є дієсловом, тому запитання ставиться через 'do'.",
      options: [
        { en: "How much am I owe you?", pron: "hau maç em ay OU yuu", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'owe' sıfat değil fiildir; soruda 'am' değil 'do' kullanılır." },
        { en: "How much I owe you?", pron: "hau maç ay OU yuu", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Soru cümlesinde 'do' yardımcı fiili eksik bırakılmıştır." },
        { en: "How much is my debt?", pron: "hau maç iz may DET", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Borcum ne kadardır?' (isim cümlesi) yapısıdır." },
        { en: "How much do I owe you?", pron: "hau maç duu ay OU yuu", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "How much does I owe you?", pron: "hau maç daz ay OU yuu", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'I' öznesi 'does' değil 'do' alır." }
      ]
    },
    {
      level: "B1",
      sentenceType: "NOMINAL",
      category: "Zorunluluk & Durum (have to be vs. have to)",
      tr: "Yarın sabah saat sekizde havalimanında olmak zorundayım.",
      ua: "За&#769;втра о во&#769;сьмій ра&#769;нку я ма&#769;ю бу&#769;ти в аеропорту&#769;.",
      uaPron: "ZAVtra o VOSmiy RANku ya MAyu BUtı v aeroporTU",
      correctIndex: 2,
      expTR: "'Havalimanında olmak' bir yer/durum bildirdiği için 'have to' kalıbından sonra mutlaka 'be' gelmelidir ('I have to be at the airport').",
      expEN: "Because 'at the airport' indicates location/state, 'have to' must be followed by 'be' ('have to be at the airport').",
      expUA: "Оскільки 'at the airport' позначає місце перебування, після 'have to' обов'язково ставиться 'be'.",
      options: [
        { en: "I have to at the airport at eight tomorrow morning.", pron: "ay hev tuu et dı ERport et eyt tuMOrou MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'have to' tek başına yer edatı alamaz; 'have to be' şeklinde 'be' zorunludur." },
        { en: "I am have to be at the airport at eight tomorrow morning.", pron: "ay em hev tuu bii et dı ERport et eyt tuMOrou MORning", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'have to' kalıbının önüne 'am' getirilmez." },
        { en: "I have to be at the airport at eight tomorrow morning.", pron: "ay hev tuu bii et dı ERport et eyt tuMOrou MORning", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "I have to go to the airport at eight tomorrow morning.", pron: "ay hev tuu GOU tuu dı ERport et eyt tuMOrou MORning", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Havalimanına gitmek zorundayım' (hareket/eylem) yapısıdır." },
        { en: "I had to be at the airport at eight tomorrow morning.", pron: "ay hed tuu bii et dı ERport et eyt tuMOrou MORning", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'tomorrow' (yarın) gelecek zaman olduğu için geçmiş zaman ('had to') kullanılamaz." }
      ]
    },
    {
      level: "B1",
      sentenceType: "VERBAL",
      category: "Zorunluluk & Eylem (have to + Verb)",
      tr: "Bu raporu bu akşam bitirmek zorundayız. (Eylem)",
      ua: "Ми ма&#769;ємо закінчи&#769;ти цей звіт сього&#769;дні вве&#769;чері.",
      uaPron: "mı MAyemo zaKİNçıtı tsey zvit syoHODni VVEçeri",
      correctIndex: 1,
      expTR: "'Bitirmek' (finish) bir fiil/eylem olduğu için 'have to' kalıbından sonra 'be' gelmez; doğrudan yalın fiil ('have to finish') kullanılır.",
      expEN: "Because 'finish' is an action verb, use 'have to finish' directly without 'be'.",
      expUA: "Оскільки 'finish' є дієсловом дії, після 'have to' вживається безпосередньо інфінітив без 'be'.",
      options: [
        { en: "We have to be finish this report tonight.", pron: "vii hev tuu bii Fİniş dis riPORT tuNAYT", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'finish' etken bir fiildir; araya 'be' girmez ('have to finish' gerekir)." },
        { en: "We have to finish this report tonight.", pron: "vii hev tuu Fİniş dis riPORT tuNAYT", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "We are have to finish this report tonight.", pron: "vii aar hev tuu Fİniş dis riPORT tuNAYT", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'have to' önüne 'are' yardımcı fiili konmaz." },
        { en: "This report has to be ready tonight.", pron: "dis riPORT hez tuu bii REdi tuNAYT", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Bu rapor bu akşam hazır olmak zorunda' (durum) yapısıdır." },
        { en: "We have to finished this report tonight.", pron: "vii hev tuu Fİnişt dis riPORT tuNAYT", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'have to' kalıbından sonra fiil 2. hâle ('finished') geçmez, yalın kalır." }
      ]
    },
    {
      level: "B1",
      sentenceType: "NOMINAL",
      category: "Çift Yapılı Cümle (BE + DO)",
      tr: "Sınav çok zordu ama biz pes etmedik.",
      ua: "І&#769;спит був ду&#769;же складни&#769;й, але&#769; ми не зда&#769;лися.",
      uaPron: "İSpıt buv DUje skladNIY, aLE mı ne zDAlısya",
      correctIndex: 0,
      expTR: "İlk bölüm 'zordu' (sıfat/durum olduğu için 'was very difficult'), ikinci bölüm ise 'pes etmedik' (geçmiş eylem olduğu için 'didn't give up' — 'weren't give up' değil!).",
      expEN: "First clause describes a past state ('was very difficult'); second clause describes a past action ('didn't give up').",
      expUA: "Перша частина описує стан у минулому ('was very difficult'), друга — дію у минулому ('didn't give up').",
      options: [
        { en: "The exam was very difficult, but we didn't give up.", pron: "dı igZEM vaz VEri Dİfıkılt, bat vii Dİdınt GİV ap", tag: "İsim + Fiil (Geçmiş)", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "The exam did very difficult, but we weren't give up.", pron: "dı igZEM did VEri Dİfıkılt, bat vii vörnt GİV ap", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'difficult' sıfat olduğu için 'was' alır; 'give up' fiili ise 'weren't' değil 'didn't' alır." },
        { en: "The exam was very difficult, but we weren't give up.", pron: "dı igZEM vaz VEri Dİfıkılt, bat vii vörnt GİV ap", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'weren't give up' yapısı hatalıdır; geçmiş eylem için 'didn't give up' gerekir." },
        { en: "The exam was very difficult, but we didn't gave up.", pron: "dı igZEM vaz VEri Dİfıkılt, bat vii Dİdınt GEYV ap", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'didn't' kullanıldığında fiil 2. hâle ('gave') geçmez, yalın ('give') kalır." },
        { en: "The exam is very difficult, but we don't give up.", pron: "dı igZEM iz VEri Dİfıkılt, bat vii dount GİV ap", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Cümle geçmiş zaman ('zordu ve pes etmedik') anlamındadır." }
      ]
    },
    {
      level: "B1",
      sentenceType: "VERBAL",
      category: "Gelişme & İlerleme Fiili (DO)",
      tr: "Düzenli pratik yaparsan İngilizcen hızla gelişir.",
      ua: "Твоя&#769; англі&#769;йська шви&#769;дко покра&#769;щиться, якщо&#769; ти бу&#769;деш регуля&#769;рно практикува&#769;тися.",
      uaPron: "tvoYA anhLİYska ŞVIDko poKRAşçıttsya, yakŞÇO tı BUdeş rehuLYARno praktıkuVAtısya",
      correctIndex: 4,
      expTR: "'Improve' (gelişmek) burada fiildir; 'Your English is improve' değil 'Your English improves' kullanılır.",
      expEN: "'Improve' is used as an intransitive action/process verb here. Use 'improves' without 'is'.",
      expUA: "'Improve' (покращуватися) — це дієслово, тому вживається 'improves' без 'is'.",
      options: [
        { en: "Your English is improve quickly if you practice regularly.", pron: "yor İNGliş iz imPRUUV KVİKli if yuu PREKtıs REgyulırli", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'is' ile yalın 'improve' fiili yan yana gelemez." },
        { en: "Your English improve quickly if you practice regularly.", pron: "yor İNGliş imPRUUV KVİKli if yuu PREKtıs REgyulırli", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Your English' tekil olduğu için geniş zamanda fiile '-s' takısı ('improves') gelmelidir." },
        { en: "Your English is better now.", pron: "yor İNGliş iz BEtır nau", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'İngilizcen şu an daha iyidir' (sıfat/durum) yapısıdır." },
        { en: "Your English improves quickly if you are practice regularly.", pron: "yor İNGliş imPRUUVZ KVİKli if yuu aar PREKtıs REgyulırli", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "İkinci kısımda 'if you are practice' değil 'if you practice' gerekir." },
        { en: "Your English improves quickly if you practice regularly.", pron: "yor İNGliş imPRUUVZ KVİKli if yuu PREKtıs REgyulırli", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" }
      ]
    },
{
      level: "A1",
      sentenceType: "NOMINAL",
      category: "Duygu & Heyecan Durumu (BE)",
      tr: "Yarınki gezi için çok heyecanlıyız. (Durum)",
      ua: "Ми ду&#769;же схвильо&#769;вані че&#769;рез за&#769;втрашню по&#769;їздку.",
      uaPron: "mı DUje shvıLYOvanı ÇErez ZAVtraşnyu POyizdku",
      correctIndex: 2,
      expTR: "'Heyecanlı' (excited) bir sıfat/durum olduğu için cümlede eylem yoktur; İngilizcede 'are' zorunludur.",
      expEN: "'Excited' is an adjective describing a feeling/state, so 'are' is required.",
      expUA: "'Excited' (схвильований) — це прикметник, тому в англійській мові обов'язково вживається 'are'.",
      options: [
        { en: "We very excited about tomorrow's trip.", pron: "vii VEri ikSAYtıd ıBAUT tuMOrouz trip", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yardımcı fiil ('are') eksik bırakılmıştır." },
        { en: "We do very excited about tomorrow's trip.", pron: "vii duu VEri ikSAYtıd ıBAUT tuMOrouz trip", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'excited' fiil değil sıfattır; 'do' almaz." },
        { en: "We are very excited about tomorrow's trip.", pron: "vii aar VEri ikSAYtıd ıBAUT tuMOrouz trip", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "We travel to another city tomorrow.", pron: "vii TREvıl tuu ıNAdır Sİti tuMOrou", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Yarın başka bir şehre seyahat ediyoruz' (eylem) anlamına gelir." },
        { en: "We is very excited about tomorrow's trip.", pron: "vii iz VEri ikSAYtıd ıBAUT tuMOrouz trip", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'We' çoğul öznesi 'is' değil 'are' alır." }
      ]
    },
    {
      level: "A1",
      sentenceType: "VERBAL",
      category: "Spor & Günlük Eylem (DO/Verb)",
      tr: "Onlar her hafta sonu parkta koşarlar. (Eylem)",
      ua: "Вони&#769; бі&#769;гають у па&#769;рку щовихідни&#769;х.",
      uaPron: "voNI Bİhayut u PARku şçovıhidNIH",
      correctIndex: 1,
      expTR: "'Koşmak' (run) bir eylemdir; 'They are run' değil doğrudan 'They run in the park' kullanılır.",
      expEN: "'Run' is an action verb. Use 'They run' directly without 'are'.",
      expUA: "'Run' (бігати) — це дієслово дії, тому вживається напряму без 'are'.",
      options: [
        { en: "They are run in the park every weekend.", pron: "dey aar RAN in dı paark EVri VİİKend", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' yardımcı fiili ile yalın 'run' fiili yan yana gelemez." },
        { en: "They run in the park every weekend.", pron: "dey RAN in dı paark EVri VİİKend", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "They are fast runners.", pron: "dey aar fest RAnırz", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Onlar hızlı koşuculardır' (isim/kimlik) yapısıdır." },
        { en: "They are runs in the park every weekend.", pron: "dey aar RANZ in dı paark EVri VİİKend", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Hem 'are' hem de '-s' takısı birlikte hatalıdır." },
        { en: "Do they run in the park every weekend.", pron: "duu dey RAN in dı paark EVri VİİKend", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Düz olumlu cümlenin başına 'Do' getirilmez." }
      ]
    },
    {
      level: "A1",
      sentenceType: "NOMINAL",
      category: "Kişilik & Sıfat (BE)",
      tr: "Yeni komşumuz çok utangaç değil. (Durum)",
      ua: "Наш нови&#769;й сусі&#769;д не ду&#769;же сором'язли&#769;вий.",
      uaPron: "naş noVIY suSİD ne DUje soromyazLIvıy",
      correctIndex: 0,
      expTR: "'Utangaç' (shy) bir sıfattır; olumsuz yaparken 'doesn't shy' değil 'isn't shy' kullanılır.",
      expEN: "'Shy' is an adjective, so negate the sentence with 'isn't', never 'doesn't'.",
      expUA: "'Shy' (сором'язливий) — це прикметник, тому заперечення утворюється через 'isn't'.",
      options: [
        { en: "Our new neighbor isn't very shy.", pron: "aur nyuu NEYbır İzınt VEri şay", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "Our new neighbor doesn't very shy.", pron: "aur nyuu NEYbır DAzınt VEri şay", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'shy' fiil değil sıfattır; 'doesn't' değil 'isn't' alır." },
        { en: "Our new neighbor not very shy.", pron: "aur nyuu NEYbır nat VEri şay", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yardımcı fiil ('isn't') olmadan 'not' tek başına kullanılamaz." },
        { en: "Our new neighbor talks to everyone.", pron: "aur nyuu NEYbır TOOKS tuu EVrivan", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Yeni komşumuz herkesle konuşur' (fiil/eylem) anlamına gelir." },
        { en: "Our new neighbor aren't very shy.", pron: "aur nyuu NEYbır aarnt VEri şay", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'Our new neighbor' tekil olduğu için 'aren't' değil 'isn't' alır." }
      ]
    },
    {
      level: "A1",
      sentenceType: "VERBAL",
      category: "Unutma & Zihinsel Eylem (DO/Verb)",
      tr: "Anahtarlarını sık sık unutur musun? (Soru)",
      ua: "Ти ча&#769;сто забува&#769;єш свої&#769; ключі&#769;?",
      uaPron: "tı ÇASto zabuVAyeş svoYİ klyuÇİ",
      correctIndex: 4,
      expTR: "'Unutmak' (forget) bir fiildir; soru sorarken 'Are you often forget' değil 'Do you often forget' kullanılır.",
      expEN: "'Forget' is an action/mental verb. Form questions with 'Do', never 'Are'.",
      expUA: "'Forget' (забувати) — це дієслово, тому запитання ставиться через 'Do', а не 'Are'.",
      options: [
        { en: "Are you often forget your keys?", pron: "aar yuu Ofın forGET yor kiiz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'forget' fiil olduğu için soruda 'Are' değil 'Do' kullanılır." },
        { en: "Are you forgetful?", pron: "aar yuu forGETfıl", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Unutkan mısın?' (sıfat/durum) yapısıdır." },
        { en: "Does you often forget your keys?", pron: "daz yuu Ofın forGET yor kiiz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'you' öznesi 'Does' değil 'Do' alır." },
        { en: "You often forget your keys?", pron: "yuu Ofın forGET yor kiiz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Dilbilgisi kurallarına uygun soru cümlesi 'Do' yardımcı fiiliyle başlamalıdır." },
        { en: "Do you often forget your keys?", pron: "duu yuu Ofın forGET yor kiiz", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" }
      ]
    },
    {
      level: "A2",
      sentenceType: "NOMINAL",
      category: "Şaşkınlık & Duygu Durumu (BE)",
      tr: "Bu habere hiç şaşırmadım. (Geçmiş Durum)",
      ua: "Я зо&#769;всім не здивува&#769;вся цій новині&#769;.",
      uaPron: "ya ZOVsim ne zdıvuVAVsya tsiy novıNİ",
      correctIndex: 3,
      expTR: "'Surprised' (şaşırmış) sıfat olarak kullanıldığında geçmiş zaman olumsuzu 'didn't surprised' değil 'wasn't surprised' şeklinde kurulur.",
      expEN: "'Surprised' acts as an adjective here, so negate it in the past with 'wasn't', never 'didn't'.",
      expUA: "'Surprised' (здивований) вживається як прикметник, тому в минулому часі заперечення утворюється через 'wasn't'.",
      options: [
        { en: "I didn't surprised at this news at all.", pron: "ay Dİdınt sırPRAYZD et dis nyuuz et ool", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'surprised' sıfat olarak kullanıldığında 'didn't' değil 'wasn't' alır." },
        { en: "I weren't surprised at this news at all.", pron: "ay vörnt sırPRAYZD et dis nyuuz et ool", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'I' öznesi 'weren't' değil 'wasn't' alır." },
        { en: "This news didn't surprise me at all.", pron: "dis nyuuz Dİdınt sırPRAYZ mii et ool", tag: "Fiil/Geçmiş", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Bu haber beni hiç şaşırtmadı' (etken fiil) yapısıdır." },
        { en: "I wasn't surprised at this news at all.", pron: "ay VAzınt sırPRAYZD et dis nyuuz et ool", tag: "İsim/Geçmiş", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "I am not surprised at this news at all.", pron: "ay em nat sırPRAYZD et dis nyuuz et ool", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'am not' geniş zaman ('şaşırmıyorum') bildirir; geçmiş zaman için 'wasn't' gerekir." }
      ]
    },
    {
      level: "A2",
      sentenceType: "VERBAL",
      category: "Karar Verme Fiili (DO/Verb)",
      tr: "Henüz ne yapacağımıza karar vermedik.",
      ua: "Ми ще не вирі&#769;шили, що роби&#769;ти.",
      uaPron: "mı şçe ne VIrişılı, şço roBItı",
      correctIndex: 1,
      expTR: "'Decide' (karar vermek) bir fiildir; olumsuz yaparken 'weren't decide' değil 'didn't decide' kullanılır.",
      expEN: "'Decide' is an action/mental verb. Negate it in the past with 'didn't decide', never 'weren't decide'.",
      expUA: "'Decide' (вирішувати) — це дієслово, тому в минулому часі заперечення утворюється через 'didn't'.",
      options: [
        { en: "We weren't decide what to do yet.", pron: "vii vörnt dıSAYD vat tuu duu yet", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'weren't + yalın fiil (decide)' İngilizcede hatalıdır; 'didn't decide' gerekir." },
        { en: "We didn't decide what to do yet.", pron: "vii Dİdınt dıSAYD vat tuu duu yet", tag: "Fiil/Geçmiş", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "We didn't decided what to do yet.", pron: "vii Dİdınt dıSAYdıd vat tuu duu yet", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'didn't' kullanıldığında fiil 2. hâle ('decided') geçmez, yalın ('decide') kalır." },
        { en: "We aren't sure what to do yet.", pron: "vii aarnt şuur vat tuu duu yet", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Henüz ne yapacağımızdan emin değiliz' (sıfat/durum) yapısıdır." },
        { en: "We not decided what to do yet.", pron: "vii nat dıSAYdıd vat tuu duu yet", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yardımcı fiil ('didn't') olmadan fiilin önüne tek başına 'not' konmaz." }
      ]
    },
    {
      level: "A2",
      sentenceType: "NOMINAL",
      category: "Sağlık & Fiziksel Durum (BE)",
      tr: "O düzenli spor yaptığı için çok zindedir / fit durumdadır.",
      ua: "Він у чу&#769;довій фо&#769;рмі, бо регуля&#769;рно трену&#769;ється.",
      uaPron: "vin u çuDOviy FORmi, bo rehuLYARno treNUyettsya",
      correctIndex: 0,
      expTR: "'Fit' (zinde / formda) bir sıfattır; 'He is very fit' şeklinde 'is' ile kurulur.",
      expEN: "'Fit' is an adjective describing physical condition, so 'is' is required ('He is very fit').",
      expUA: "'Fit' (у гарній формі) — це прикметник, тому обов'язково вживається 'is'.",
      options: [
        { en: "He is very fit because he exercises regularly.", pron: "hii iz VEri fit bıKOZ hii EKsırsayzız REgyulırli", tag: "İsim + Fiil", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "He very fit because he is exercise regularly.", pron: "hii VEri fit bıKOZ hii iz EKsırsayz REgyulırli", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "İlk kısımda 'is' unutulmuş, ikinci kısımdaki 'exercise' fiiline ise hatalı olarak 'is' eklenmiştir." },
        { en: "He does very fit because he exercises regularly.", pron: "hii daz VEri fit bıKOZ hii EKsırsayzız REgyulırli", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'fit' fiil değil sıfattır; 'does' değil 'is' alır." },
        { en: "He lifts weights four days a week.", pron: "hii LİFTS veyts for deyz ı viik", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Haftada dört gün ağırlık kaldırır' (fiil/eylem) yapısıdır." },
        { en: "He are very fit because he exercises regularly.", pron: "hii aar VEri fit bıKOZ hii EKsırsayzız REgyulırli", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'He' tekil olduğu için 'are' değil 'is' alır." }
      ]
    },
    {
      level: "A2",
      sentenceType: "VERBAL",
      category: "Söz Verme Fiili (DO/Verb)",
      tr: "Sana yardım edeceğime söz veriyorum. (Fiil)",
      ua: "Я обіця&#769;ю, що допоможу&#769; тобі&#769;.",
      uaPron: "ya obiTSYAyu, şço dopoMOju toBİ",
      correctIndex: 2,
      expTR: "'Promise' (söz vermek) bir fiildir; Türkçedeki '-yorum' ekine aldanıp 'I am promise' denmez, doğrudan 'I promise' kullanılır.",
      expEN: "'Promise' is a main verb. Use 'I promise' directly without 'am'.",
      expUA: "'Promise' (обіцяти) — це дієслово, тому вживається напряму без 'am'.",
      options: [
        { en: "I am promise that I will help you.", pron: "ay em PRAmıs det ay vil help yuu", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'am' yardımcı fiili ile yalın 'promise' fiili yan yana gelemez." },
        { en: "I am promises that I will help you.", pron: "ay em PRAmısız det ay vil help yuu", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Hem 'am' hem de '-es' takısı birlikte hatalıdır." },
        { en: "I promise that I will help you.", pron: "ay PRAmıs det ay vil help yuu", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "My promise is clear to you.", pron: "may PRAmıs iz kliır tuu yuu", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Sözüm senin için açıktır' (isim/durum) yapısıdır." },
        { en: "I promise that I am help you.", pron: "ay PRAmıs det ay em help yuu", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "İkinci kısımda 'am help' değil 'will help' gerekir." }
      ]
    },
    {
      level: "B1",
      sentenceType: "NOMINAL",
      category: "Şart Cümlesi: Durum + Eylem (If + BE)",
      tr: "Eğer çok yorgunsan biraz dinlenmelisin.",
      ua: "Якщо&#769; ти ду&#769;же вто&#769;млений, тобі&#769; слід тро&#769;хи відпочи&#769;ти.",
      uaPron: "yakŞÇO tı DUje VTOMlenıy, toBİ slid TROhı vidpoÇItı",
      correctIndex: 3,
      expTR: "'Yorgun' (tired) bir sıfattır; şart cümlesinde 'If you tired' değil 'If you are tired' şeklinde 'are' zorunludur.",
      expEN: "'Tired' is an adjective, so the conditional clause requires 'are' ('If you are very tired').",
      expUA: "'Tired' (втомлений) — це прикметник, тому в умовному реченні обов'язкове 'are'.",
      options: [
        { en: "If you very tired, you should rest a little.", pron: "if yuu VEri TAYırd, yuu şud rest ı Lİtıl", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Şart cümlesinde 'are' yardımcı fiili atlanamaz ('If you are very tired' gerekir)." },
        { en: "If you do very tired, you should rest a little.", pron: "if yuu duu VEri TAYırd, yuu şud rest ı Lİtıl", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'tired' fiil değil sıfattır; 'do' almaz." },
        { en: "If you work too hard, you get tired.", pron: "if yuu VÖRK tuu haard, yuu get TAYırd", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Çok sıkı çalışırsan yorulursun' (eylem) anlamına gelir." },
        { en: "If you are very tired, you should rest a little.", pron: "if yuu aar VEri TAYırd, yuu şud rest ı Lİtıl", tag: "İsim + Tavsiye", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "If you is very tired, you should rest a little.", pron: "if yuu iz VEri TAYırd, yuu şud rest ı Lİtıl", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'you' öznesi 'is' değil 'are' alır." }
      ]
    },
    {
      level: "B1",
      sentenceType: "VERBAL",
      category: "Şart Cümlesi: Eylem + Eylem (If + DO)",
      tr: "Eğer düzenli çalışırsan hedefini başarırsın.",
      ua: "Якщо&#769; ти працювати&#769;меш регуля&#769;рно, ти дося&#769;гнеш своє&#769;ї мети&#769;.",
      uaPron: "yakŞÇO tı pratsyuVAtımeş rehuLYARno, tı doSYAHneş svoYEyi meTI",
      correctIndex: 1,
      expTR: "'Çalışmak' (work) bir fiil olduğu için şart cümlesinde 'If you are work' denmez; doğrudan 'If you work regularly' kullanılır.",
      expEN: "'Work' is an action verb, so use 'If you work' directly without 'are'.",
      expUA: "'Work' (працювати) — це дієслово дії, тому в умовному реченні вживається 'If you work' без 'are'.",
      options: [
        { en: "If you are work regularly, you will achieve your goal.", pron: "if yuu aar VÖRK REgyulırli, yuu vil ıÇİİV yor goul", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'are' yardımcı fiili ile yalın 'work' fiili yan yana gelemez." },
        { en: "If you work regularly, you will achieve your goal.", pron: "if yuu VÖRK REgyulırli, yuu vil ıÇİİV yor goul", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "If you work regularly, you will be achieve your goal.", pron: "if yuu VÖRK REgyulırli, yuu vil bii ıÇİİV yor goul", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "İkinci kısımda 'will be achieve' değil 'will achieve' gerekir." },
        { en: "If you are disciplined, success is possible.", pron: "if yuu aar Dİsıplınd, sıkSES iz PAsıbıl", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Disiplinliysen başarı mümkündür' (sıfat/durum) yapısıdır." },
        { en: "If you will work regularly, you achieve your goal.", pron: "if yuu vil VÖRK REgyulırli, yuu ıÇİİV yor goul", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'If' (şart) yan cümlesinde 'will' kullanılmaz; geniş zaman ('If you work') kullanılır." }
      ]
    },
    {
      level: "B1",
      sentenceType: "NOMINAL",
      category: "Hayal Kırıklığı & Sıfat (BE)",
      tr: "Sonuçlardan hayal kırıklığına uğramadık. (Geçmiş Durum)",
      ua: "Ми не бу&#769;ли розчаро&#769;вані результа&#769;тами.",
      uaPron: "mı ne BUlı rozçaROvanı rezulTAtamı",
      correctIndex: 4,
      expTR: "'Disappointed' (hayal kırıklığına uğramış) sıfat olarak kullanıldığında geçmiş zamanda olumsuz 'didn't disappointed' değil 'weren't disappointed' şeklinde kurulur.",
      expEN: "'Disappointed' acts as an adjective here, so negate it in the past with 'weren't', never 'didn't'.",
      expUA: "'Disappointed' (розчарований) вживається як прикметник, тому в минулому часі заперечення утворюється через 'weren't'.",
      options: [
        { en: "We didn't disappointed with the results.", pron: "vii Dİdınt dısıPOYNtıd vit dı riZALTS", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'disappointed' sıfat olarak kullanıldığında 'didn't' değil 'weren't' alır." },
        { en: "We wasn't disappointed with the results.", pron: "vii VAzınt dısıPOYNtıd vit dı riZALTS", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'We' çoğul öznesi 'wasn't' değil 'weren't' alır." },
        { en: "The results didn't disappoint us.", pron: "dı riZALTS Dİdınt dısıPOYNT as", tag: "Fiil/Geçmiş", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Sonuçlar bizi hayal kırıklığına uğratmadı' (etken fiil) yapısıdır." },
        { en: "We aren't disappointed with the results.", pron: "vii aarnt dısıPOYNtıd vit dı riZALTS", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'aren't' geniş zaman bildirir; geçmiş zaman için 'weren't' gerekir." },
        { en: "We weren't disappointed with the results.", pron: "vii vörnt dısıPOYNtıd vit dı riZALTS", tag: "İsim/Geçmiş", tagClass: "kt-nominal", whyNotTR: "" }
      ]
    },
    {
      level: "B1",
      sentenceType: "VERBAL",
      category: "Hak Etmek & Değer Fiili (DO)",
      tr: "Bunca çabadan sonra o bu başarıyı hak ediyor.",
      ua: "Пі&#769;сля сті&#769;лькох зуси&#769;ль він заслуго&#769;вує на цей у&#769;спіх.",
      uaPron: "PİSlya stİLkoh zuSIL vin zasluHOvuye na tsey USpih",
      correctIndex: 0,
      expTR: "'Deserve' (hak etmek) bir fiildir; Türkçedeki '-yor' ekine aldanıp 'He is deserve' denmez, doğrudan 'He deserves' kullanılır.",
      expEN: "'Deserve' is a main verb. Use 'He deserves' directly without 'is'.",
      expUA: "'Deserve' (заслуговувати) — це дієслово, тому вживається 'He deserves' без 'is'.",
      options: [
        { en: "He deserves this success after so much effort.", pron: "hii dıZÖRVZ dis sıkSES EFtır sou maç Efırt", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "He is deserve this success after so much effort.", pron: "hii iz dıZÖRV dis sıkSES EFtır sou maç Efırt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'is' ile yalın 'deserve' fiili yan yana gelemez." },
        { en: "He deserve this success after so much effort.", pron: "hii dıZÖRV dis sıkSES EFtır sou maç Efırt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'He' tekil olduğu için geniş zamanda fiile '-s' takısı ('deserves') gelmelidir." },
        { en: "He is worthy of this success.", pron: "hii iz VÖRdi ov dis sıkSES", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'O bu başarıya layıktır' (sıfat/durum) yapısıdır." },
        { en: "He does deserves this success after so much effort.", pron: "hii daz dıZÖRVZ dis sıkSES EFtır sou maç Efırt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Olumlu düz cümlede 'does' ve '-s' birlikte kullanılmaz." }
      ]
    },
{
      level: "A1",
      sentenceType: "NOMINAL",
      category: "Kişilik & Durum (BE)",
      tr: "Kedim çok tembeldir. (Durum)",
      ua: "Мі&#769;й кіт ду&#769;же ліни&#769;вий.",
      uaPron: "miy kit DUje liNIvıy",
      correctIndex: 1,
      expTR: "'Tembel' (lazy) bir sıfat/durum olduğu için cümlede eylem yoktur; İngilizcede 'is' zorunludur.",
      expEN: "'Lazy' is an adjective describing a trait/state, so 'is' is required.",
      expUA: "'Lazy' (лінивий) — це прикметник, тому в англійській мові обов'язково вживається 'is'.",
      options: [
        { en: "My cat very lazy.", pron: "may ket VEri LEYzi", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yardımcı fiil ('is') eksik bırakılmıştır." },
        { en: "My cat is very lazy.", pron: "may ket iz VEri LEYzi", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "My cat sleeps all day.", pron: "may ket SLİİPS ool dey", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Kedim bütün gün uyur' (fiil/eylem) anlamına gelir." },
        { en: "My cat does very lazy.", pron: "may ket daz VEri LEYzi", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'lazy' fiil değil sıfattır; 'does' almaz." },
        { en: "My cat are very lazy.", pron: "may ket aar VEri LEYzi", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'My cat' tekil olduğu için 'are' değil 'is' alır." }
      ]
    },
    {
      level: "A1",
      sentenceType: "VERBAL",
      category: "Günlük Eylem (DO/Verb)",
      tr: "Kedim bütün gün uyur. (Eylem)",
      ua: "Мі&#769;й кіт спить ці&#769;лий день.",
      uaPron: "miy kit spıt TSİlıy den",
      correctIndex: 0,
      expTR: "'Uyumak' (sleeps) bir eylemdir; 'My cat is sleep' değil doğrudan 'My cat sleeps all day' kullanılır.",
      expEN: "'Sleep' is an action verb. Use 'My cat sleeps' directly without 'is'.",
      expUA: "'Sleep' (спати) — це дієслово дії, тому вживається напряму без 'is'.",
      options: [
        { en: "My cat sleeps all day.", pron: "may ket SLİİPS ool dey", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "My cat is sleep all day.", pron: "may ket iz SLİİP ool dey", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'is' yardımcı fiili ile yalın 'sleep' fiili yan yana gelemez." },
        { en: "My cat is sleepy all day.", pron: "may ket iz SLİİpi ool dey", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Kedim bütün gün uykuludur' (sıfat/durum) yapısıdır." },
        { en: "My cat sleep all day.", pron: "may ket SLİİP ool dey", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'My cat' tekil olduğu için geniş zamanda fiile '-s' takısı ('sleeps') gelmelidir." },
        { en: "Does my cat sleeps all day.", pron: "daz may ket SLİİPS ool dey", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Düz olumlu cümlenin başına 'Does' getirilmez." }
      ]
    },
    {
      level: "A1",
      sentenceType: "NOMINAL",
      category: "Yer & Bulunma Olumsuzu (BE)",
      tr: "Onlar bugün evde değiller. (Yer / Durum)",
      ua: "Їх сього&#769;дні нема&#769;є вдо&#769;ма.",
      uaPron: "yih syoHODni neMAye VDOma",
      correctIndex: 2,
      expTR: "'Evde' (at home) bir yer bildirdiği için eylem yoktur; olumsuz cümle 'don't at home' değil 'aren't at home' şeklinde kurulur.",
      expEN: "'At home' indicates location/state, so negate the sentence with 'aren't', never 'don't'.",
      expUA: "'At home' позначає місце перебування, тому заперечення утворюється через 'aren't'.",
      options: [
        { en: "They don't at home today.", pron: "dey dount et houm tuDEY", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yer bildiren cümlede 'don't' değil 'aren't' kullanılır." },
        { en: "They not at home today.", pron: "dey nat et houm tuDEY", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yardımcı fiil ('aren't') olmadan 'not' tek başına kullanılamaz." },
        { en: "They aren't at home today.", pron: "dey aarnt et houm tuDEY", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "They don't stay at home today.", pron: "dey dount STEY et houm tuDEY", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Bugün evde kalmıyorlar' (fiil/eylem) yapısıdır." },
        { en: "They isn't at home today.", pron: "dey İzınt et houm tuDEY", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'They' çoğul öznesi 'isn't' değil 'aren't' alır." }
      ]
    },
    {
      level: "A1",
      sentenceType: "VERBAL",
      category: "Olumsuz Eylem (DO/Verb)",
      tr: "Biz hafta sonları televizyon izlemeyiz. (Olumsuz Eylem)",
      ua: "Ми не ди&#769;вимося телеві&#769;зор у вихідні&#769;.",
      uaPron: "mı ne DIvımosya teleVİzor u vıhidNİ",
      correctIndex: 3,
      expTR: "'İzlemek' (watch) bir fiildir; olumsuz yaparken 'aren't watch' değil 'don't watch' kullanılır.",
      expEN: "'Watch' is an action verb. Negate it with 'don't watch', never 'aren't watch'.",
      expUA: "'Watch' (дивитися) — це дієслово, тому заперечення утворюється через 'don't watch'.",
      options: [
        { en: "We aren't watch TV on weekends.", pron: "vii aarnt VAÇ tii-vii on VİİKendz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'aren't + yalın fiil (watch)' İngilizcede hatalıdır; 'don't watch' gerekir." },
        { en: "We not watch TV on weekends.", pron: "vii nat VAÇ tii-vii on VİİKendz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yardımcı fiil ('don't') olmadan fiilin önüne tek başına 'not' konmaz." },
        { en: "We doesn't watch TV on weekends.", pron: "vii DAzınt VAÇ tii-vii on VİİKendz", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'We' çoğul öznesi 'doesn't' değil 'don't' alır." },
        { en: "We don't watch TV on weekends.", pron: "vii dount VAÇ tii-vii on VİİKendz", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "We aren't at home on weekends.", pron: "vii aarnt et houm on VİİKendz", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Hafta sonları evde değiliz' (yer/durum) yapısıdır." }
      ]
    },
    {
      level: "A2",
      sentenceType: "NOMINAL",
      category: "Korku & Durum Sorusu (BE)",
      tr: "Karanlıktan korkuyor musun? (Durum Sorusu)",
      ua: "Ти бої&#769;шся те&#769;мряви?",
      uaPron: "tı boYİŞsya TEMryavı",
      correctIndex: 0,
      expTR: "'Afraid' (korkmuş) bir sıfattır; soru sorarken 'Do you afraid' değil 'Are you afraid' kullanılır.",
      expEN: "'Afraid' is an adjective, so form the question with 'Are', never 'Do'.",
      expUA: "'Afraid' (наляканий) — це прикметник, тому запитання ставиться через 'Are'.",
      options: [
        { en: "Are you afraid of the dark?", pron: "aar yuu ıFREYD ov dı daark", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "Do you afraid of the dark?", pron: "duu yuu ıFREYD ov dı daark", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'afraid' fiil değil sıfattır; 'Do' ile değil 'Are' ile sorulur." },
        { en: "Is you afraid of the dark?", pron: "iz yuu ıFREYD ov dı daark", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'you' öznesi 'Is' değil 'Are' alır." },
        { en: "Do you walk in the dark?", pron: "duu yuu VOOK in dı daark", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Karanlıkta yürür müsün?' (fiil/eylem) yapısıdır." },
        { en: "Have you afraid of the dark?", pron: "hev yuu ıFREYD ov dı daark", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Korku durumu 'have' ile değil 'are' ile sorulur." }
      ]
    },
    {
      level: "A2",
      sentenceType: "VERBAL",
      category: "Anlam & Fiil Sorusu (DO/Verb)",
      tr: "Bu kelime ne anlama geliyor? (Fiil Sorusu)",
      ua: "Що означа&#769;є це сло&#769;во?",
      uaPron: "şço oznaÇAye tse SLOvo",
      correctIndex: 1,
      expTR: "'Mean' (anlamına gelmek) bir fiildir; soru sorarken 'What is this word mean' değil 'What does this word mean' kullanılır.",
      expEN: "'Mean' is a main verb. Form questions with 'does', never 'is'.",
      expUA: "'Mean' (означати) — це дієслово, тому запитання утворюється через 'does', а не 'is'.",
      options: [
        { en: "What is this word mean?", pron: "vat iz dis vörd MİİN", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'mean' fiil olduğu için soruda 'is' değil 'does' kullanılır." },
        { en: "What does this word mean?", pron: "vat daz dis vörd MİİN", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "What do this word mean?", pron: "vat duu dis vörd MİİN", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'this word' tekil olduğu için 'do' değil 'does' alır." },
        { en: "What is the meaning of this word?", pron: "vat iz dı Mİİning ov dis vörd", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Bu kelimenin anlamı nedir?' (isim cümlesi) yapısıdır." },
        { en: "What this word means?", pron: "vat dis vörd MİİNZ", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Soru cümlesinde 'does' yardımcı fiili eksik bırakılmıştır." }
      ]
    },
    {
      level: "A2",
      sentenceType: "NOMINAL",
      category: "Hava Durumu Geçmiş Olumsuz (BE)",
      tr: "Dün hava güneşli değildi. (Geçmiş Durum)",
      ua: "Учо&#769;ра не було&#769; со&#769;нячно.",
      uaPron: "uÇOra ne buLO SOnyaçno",
      correctIndex: 4,
      expTR: "'Sunny' (güneşli) bir sıfattır; geçmiş zamanda olumsuz yaparken 'didn't sunny' değil 'wasn't sunny' kullanılır.",
      expEN: "'Sunny' is an adjective, so negate it in the past with 'wasn't', never 'didn't'.",
      expUA: "'Sunny' (сонячний) — це прикметник, тому в минулому часі заперечення утворюється через 'wasn't'.",
      options: [
        { en: "It didn't sunny yesterday.", pron: "it Dİdınt SAni YEStırdey", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'sunny' fiil değil sıfattır; 'didn't' değil 'wasn't' alır." },
        { en: "It weren't sunny yesterday.", pron: "it vörnt SAni YEStırdey", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'It' tekil öznesi 'weren't' değil 'wasn't' alır." },
        { en: "The sun didn't shine yesterday.", pron: "dı san Dİdınt ŞAYN YEStırdey", tag: "Fiil/Geçmiş", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Dün güneş parlamadı' (fiil/eylem) yapısıdır." },
        { en: "It isn't sunny yesterday.", pron: "it İzınt SAni YEStırdey", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "'yesterday' (dün) geçmiş zaman olduğu için 'isn't' değil 'wasn't' gerekir." },
        { en: "It wasn't sunny yesterday.", pron: "it VAzınt SAni YEStırdey", tag: "İsim/Geçmiş", tagClass: "kt-nominal", whyNotTR: "" }
      ]
    },
    {
      level: "A2",
      sentenceType: "VERBAL",
      category: "İletişim & Geçmiş Eylem (DO/Verb)",
      tr: "O bana dün hiç mesaj göndermedi. (Geçmiş Eylem)",
      ua: "Він учо&#769;ра не надісла&#769;в мені&#769; жо&#769;дного повідо&#769;млення.",
      uaPron: "vin uÇOra ne nadisLAV meNİ JODnoho poviDOMlennya",
      correctIndex: 1,
      expTR: "'Send' (göndermek) bir fiildir; geçmiş zamanda olumsuz yaparken 'wasn't send' değil 'didn't send' kullanılır.",
      expEN: "'Send' is an action verb. Negate it in the past with 'didn't send', never 'wasn't send'.",
      expUA: "'Send' (надсилати) — це дієслово дії, тому в минулому часі заперечення утворюється через 'didn't'.",
      options: [
        { en: "He wasn't send me any messages yesterday.", pron: "hii VAzınt SEND mii Eni MEsıcız YEStırdey", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'wasn't + yalın fiil (send)' İngilizcede hatalıdır; 'didn't send' gerekir." },
        { en: "He didn't send me any messages yesterday.", pron: "hii Dİdınt SEND mii Eni MEsıcız YEStırdey", tag: "Fiil/Geçmiş", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "He didn't sent me any messages yesterday.", pron: "hii Dİdınt SENT mii Eni MEsıcız YEStırdey", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'didn't' kullanıldığında fiil 2. hâle ('sent') geçmez, yalın ('send') kalır." },
        { en: "There were no messages from him yesterday.", pron: "der vöör nou MEsıcız from him YEStırdey", tag: "İsim/Geçmiş", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Dün ondan hiç mesaj yoktu' (varoluş/isim) yapısıdır." },
        { en: "He not sent me any messages yesterday.", pron: "hii nat SENT mii Eni MEsıcız YEStırdey", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Yardımcı fiil ('didn't') olmadan fiilin önüne tek başına 'not' konmaz." }
      ]
    },
    {
      level: "B1",
      sentenceType: "NOMINAL",
      category: "Zorunluluk & Sıfat (must be + Adj)",
      tr: "Bu ilacı kullanırken dikkatli olmalısın. (Durum)",
      ua: "Ти пови&#769;нен бу&#769;ти обере&#769;жним, коли&#769; прийма&#769;єш ці лі&#769;ки.",
      uaPron: "tı poVInen BUtı obeREjnım, koLI prıyMAyeş tsi Lİkı",
      correctIndex: 2,
      expTR: "'Dikkatli' (careful) bir sıfat olduğu için 'must' modal fiilinden sonra mutlaka 'be' gelmelidir ('You must be careful').",
      expEN: "'Careful' is an adjective, so 'must' requires 'be' before it ('You must be careful').",
      expUA: "'Careful' (обережний) — це прикметник, тому після 'must' обов'язково ставиться 'be'.",
      options: [
        { en: "You must careful when using this medicine.", pron: "yuu mast KERfıl ven YUUzing dis MEdısın", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'must' tek başına sıfat alamaz; 'must be careful' şeklinde 'be' zorunludur." },
        { en: "You are must be careful when using this medicine.", pron: "yuu aar mast bii KERfıl ven YUUzing dis MEdısın", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'must' yardımcı fiilinin önüne 'are' getirilmez." },
        { en: "You must be careful when using this medicine.", pron: "yuu mast bii KERfıl ven YUUzing dis MEdısın", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "You must read the instructions carefully.", pron: "yuu mast RİİD dı inSTRAKşınz KERfıli", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "Bu seçenek 'Talimatları dikkatlice okumalısın' (fiil/eylem) yapısıdır." },
        { en: "You must do careful when using this medicine.", pron: "yuu mast duu KERfıl ven YUUzing dis MEdısın", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'careful' sıfattır; 'do' ile değil 'be' ile kullanılır." }
      ]
    },
    {
      level: "B1",
      sentenceType: "VERBAL",
      category: "Uyum Sağlama Fiili (DO/Verb)",
      tr: "O yeni bir ortama çabuk uyum sağlar. (Fiil)",
      ua: "Вона&#769; шви&#769;дко адапту&#769;ється до ново&#769;го середо&#769;вища.",
      uaPron: "voNA ŞVIDko adapTUyettsya do noVOho sereDOvışça",
      correctIndex: 0,
      expTR: "'Adapt' (uyum sağlamak) bir fiildir; 'She is adapt' değil 'She adapts quickly' kullanılır.",
      expEN: "'Adapt' is a main verb. Use 'She adapts' directly without 'is'.",
      expUA: "'Adapt' (адаптуватися) — це дієслово, тому вживається 'She adapts' без 'is'.",
      options: [
        { en: "She adapts quickly to a new environment.", pron: "şii ıDEPTS KVİKli tuu ı nyuu inVAYrınmınt", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" },
        { en: "She is adapt quickly to a new environment.", pron: "şii iz ıDEPT KVİKli tuu ı nyuu inVAYrınmınt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'is' yardımcı fiili ile yalın 'adapt' fiili yan yana gelemez." },
        { en: "She adapt quickly to a new environment.", pron: "şii ıDEPT KVİKli tuu ı nyuu inVAYrınmınt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'She' tekil olduğu için geniş zamanda fiile '-s' takısı ('adapts') gelmelidir." },
        { en: "She is very adaptable to new environments.", pron: "şii iz VEri ıDEPtıbıl tuu nyuu inVAYrınmınts", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek sıfat ('adaptable' — uyumludur) kullanımıdır." },
        { en: "She does adapts quickly to a new environment.", pron: "şii daz ıDEPTS KVİKli tuu ı nyuu inVAYrınmınt", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Olumlu düz cümlede 'does' ve '-s' birlikte kullanılmaz." }
      ]
    },
    {
      level: "B1",
      sentenceType: "NOMINAL",
      category: "Çift Yapılı Cümle (BE + DO)",
      tr: "Film sıkıcıydı ama biz sonuna kadar izledik.",
      ua: "Фі&#769;льм був нудни&#769;м, але&#769; ми додиви&#769;лися його&#769; до кінця&#769;.",
      uaPron: "film buv nudNIM, aLE mı dodıVIlısya yoHO do kinTSYA",
      correctIndex: 3,
      expTR: "İlk bölüm 'sıkıcıydı' (sıfat/durum olduğu için 'was boring'), ikinci bölüm ise 'izledik' (geçmiş eylem olduğu için 'watched' — 'were watch' değil!).",
      expEN: "First clause describes a past state ('was boring'); second clause describes a past action ('watched').",
      expUA: "Перша частина описує стан у минулому ('was boring'), друга — дію у минулому ('watched').",
      options: [
        { en: "The movie did boring, but we were watch it until the end.", pron: "dı MUUvi did BOring, bat vii vöör VAÇ it anTİL dı end", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'boring' sıfat olduğu için 'was' alır; 'watch' fiili ise 'were' almaz." },
        { en: "The movie was boring, but we were watch it until the end.", pron: "dı MUUvi vaz BOring, bat vii vöör VAÇ it anTİL dı end", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'were watch' yapısı hatalıdır; geçmiş eylem için doğrudan 'watched' gerekir." },
        { en: "The movie was boring, but we didn't watch it until the end.", pron: "dı MUUvi vaz BOring, bat vii Dİdınt VAÇ it anTİL dı end", tag: "Anlam Hatası", tagClass: "kt-trap", whyNotTR: "Bu seçenek 'sonuna kadar izlemedik' (olumsuz) anlamındadır." },
        { en: "The movie was boring, but we watched it until the end.", pron: "dı MUUvi vaz BOring, bat vii VAÇT it anTİL dı end", tag: "İsim + Fiil (Geçmiş)", tagClass: "kt-nominal", whyNotTR: "" },
        { en: "The movie is boring, but we watch it until the end.", pron: "dı MUUvi iz BOring, bat vii VAÇ it anTİL dı end", tag: "Zaman Hatası", tagClass: "kt-trap", whyNotTR: "Cümle geçmiş zaman ('sıkıcıydı ve izledik') anlamındadır." }
      ]
    },
    {
      level: "B1",
      sentenceType: "VERBAL",
      category: "Güvenme Fiili (DO/Verb)",
      tr: "Sana bu konuda tamamen güveniyorum. (Fiil)",
      ua: "Я по&#769;вністю довіря&#769;ю тобі&#769; в цьо&#769;му пита&#769;нні.",
      uaPron: "ya POVnistyu doviRYAyu toBİ v TSYOmu pıTANni",
      correctIndex: 4,
      expTR: "'Trust' (güvenmek) bir fiildir; Türkçedeki '-yorum' ekine aldanıp 'I am completely trust' denmez, doğrudan 'I completely trust' kullanılır.",
      expEN: "'Trust' is a main verb. Use 'I completely trust' directly without 'am'.",
      expUA: "'Trust' (довіряти) — це дієслово, тому вживається напряму без 'am'.",
      options: [
        { en: "I am completely trust you on this matter.", pron: "ay em kompLİİTli TRAST yuu on dis MEtır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "'am' yardımcı fiili ile yalın 'trust' fiili yan yana gelemez." },
        { en: "I am completely trusts you on this matter.", pron: "ay em kompLİİTli TRASTS yuu on dis MEtır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Hem 'am' hem de '-s' takısı birlikte hatalıdır." },
        { en: "I have complete trust in you.", pron: "ay hev kompLİİT TRAST in yuu", tag: "İsim/Durum", tagClass: "kt-nominal", whyNotTR: "Bu seçenek 'Sana tam güvenim var' (isim tamlaması) yapısıdır." },
        { en: "I do completely trust not you on this matter.", pron: "ay duu kompLİİTli TRAST nat yuu on dis MEtır", tag: "Hatalı Kalıp", tagClass: "kt-trap", whyNotTR: "Olumlu cümleye 'not' eklenmiştir." },
        { en: "I completely trust you on this matter.", pron: "ay kompLİİTli TRAST yuu on dis MEtır", tag: "Fiil/Eylem", tagClass: "kt-verbal", whyNotTR: "" }
      ]
    },

  ];
