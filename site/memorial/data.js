/* =========================================================
   داده‌های یادمان — Memorial data
   هر نفر:  [id, نام فارسی, Latin name, سن (null=نامشخص), کلید شهر,
            تاریخ YYYY-MM-DD, جنبش (2022|2026), دسته, جنسیت (f|m), [برچسب‌ها], کلید منبع]
   دسته:  killed = کشته در اعتراضات | executed = اعدام | suspicious = مرگ مشکوک
   برای افزودن نام جدید، فقط یک سطر مثل بقیه اضافه کنید.
   ========================================================= */

window.CITIES = {
  tehran:{fa:"تهران",en:"Tehran"}, saqqez:{fa:"سقز",en:"Saqqez"}, karaj:{fa:"کرج",en:"Karaj"},
  kermanshah:{fa:"کرمانشاه",en:"Kermanshah"}, amol:{fa:"آمل",en:"Amol"}, nowshahr:{fa:"نوشهر",en:"Nowshahr"},
  fuladshahr:{fa:"فولادشهر",en:"Fuladshahr"}, chalus:{fa:"چالوس",en:"Chalus"}, ardabil:{fa:"اردبیل",en:"Ardabil"},
  piranshahr:{fa:"پیرانشهر",en:"Piranshahr"}, izeh:{fa:"ایذه",en:"Izeh"}, zahedan:{fa:"زاهدان",en:"Zahedan"},
  marivan:{fa:"مریوان",en:"Marivan"}, tabriz:{fa:"تبریز",en:"Tabriz"}, mahabad:{fa:"مهاباد",en:"Mahabad"},
  sanandaj:{fa:"سنندج",en:"Sanandaj"}, urmia:{fa:"ارومیه",en:"Urmia"}, dehdasht:{fa:"دهدشت",en:"Dehdasht"},
  kerman:{fa:"کرمان",en:"Kerman"}, mashhad:{fa:"مشهد",en:"Mashhad"}, gorgan:{fa:"گرگان",en:"Gorgan"},
  isfahan:{fa:"اصفهان",en:"Isfahan"}, arak:{fa:"اراک",en:"Arak"}, shiraz:{fa:"شیراز",en:"Shiraz"},
  parehsar:{fa:"پره‌سر",en:"Pareh-Sar"}, rasht:{fa:"رشت",en:"Rasht"}, islamshahr:{fa:"اسلامشهر",en:"Islamshahr"},
  shahroud:{fa:"شاهرود",en:"Shahroud"}, lahijan:{fa:"لاهیجان",en:"Lahijan"}, yazd:{fa:"یزد",en:"Yazd"},
  anzali:{fa:"بندر انزلی",en:"Bandar Anzali"}, khoshkebijar:{fa:"خشکبیجار",en:"Khoshkebijar"},
  neyriz:{fa:"نی‌ریز",en:"Neyriz"}, qom:{fa:"قم",en:"Qom"}, ghezel:{fa:"زندان قزلحصار، کرج",en:"Ghezel Hesar prison, Karaj"},
  malard:{fa:"ملارد",en:"Malard"}, alborz:{fa:"استان البرز",en:"Alborz province"}
};

window.SOURCES = {
  ihr22:   {name:"Iran Human Rights (IHRNGO) — 2022 report", url:"https://iranhr.net/en/print/5/6200/"},
  wiki22:  {name:"Deaths during the Mahsa Amini protests (compiled list)", url:"https://en.wikipedia.org/wiki/Deaths_during_the_Mahsa_Amini_protests"},
  aa23:    {name:"Anadolu Agency — executions of protesters", url:"https://aa.com.tr/en/middle-east/iran-carries-out-2-more-executions-amid-months-long-protests/2781823"},
  ihr23:   {name:"IHRNGO — Karami & Hosseini", url:"https://iranhr.net/en/print/5/5685/"},
  hg121:   {name:"Hengaw — 15 Jan 2026", url:"https://hengaw.net/en/news/2026/01/article-121"},
  hg150:   {name:"Hengaw — 19 Jan 2026", url:"https://hengaw.net/en/news/2026/01/article-150"},
  hg187:   {name:"Hengaw — 23 Jan 2026", url:"https://hengaw.net/en/news/2026/01/article-187"},
  hg123:   {name:"Hengaw — 16 Jan 2026", url:"https://hengaw.net/en/news/2026/01/article-123-1"},
  hg129:   {name:"Hengaw — 16 Jan 2026", url:"https://hengaw.net/en/news/2026/01/article-129"},
  gilak:   {name:"Hengaw via Hands Off Cain — 19 Jan 2026", url:"https://english.nessunotocchicaino.it/notizia/iran-eight-gilaks-among-newly-identified-protest-victims-60488981"},
  yazd:    {name:"Hengaw via Hands Off Cain — 22 Jan 2026", url:"https://english.nessunotocchicaino.it/notizia/iran-identities-of-4-killed-in-shahrekord-kerman-yazd-and-lordegan-60489826"},
  kmmk3:   {name:"KMMK — 2026", url:"https://www.kmmk.info/en/22919/identities-of-three-victims-of-the-january-2026-protests-confirmed/"},
  kmmk6:   {name:"KMMK — 2026", url:"https://www.kmmk.info/en/22922/identities-of-six-more-victims-of-the-january-2026-protests-confirmed/"},
  kmmk25:  {name:"KMMK — 2026", url:"https://www.kmmk.info/en/22861/iran-at-least-25-killed-in-december-2025-and-january-2026-protests-in-several-provinces/"},
  ihrx26:  {name:"IHRNGO — executions of January 2026 protesters", url:"https://iranhr.net/en/articles/8748/"},
  amn26:   {name:"Amnesty International — July 2026", url:"https://www.amnesty.org/en/latest/news/2026/07/iran-end-escalating-campaign-of-arbitrary-executions-and-death-sentences-against-protesters/"},
  ii0728:  {name:"Iran International — 28 Jul 2026", url:"https://www.iranintl.com/en/202607286577"},
  ii1013:  {name:"Iran International — 13 Oct 2026", url:"https://www.iranintl.com/en/202610132611"}
};

window.PEOPLE = [
/* ---------- جنبش زن، زندگی، آزادی — ۲۰۲۲ ---------- */
["p01","مهسا (ژینا) امینی","Mahsa (Jina) Amini",22,"tehran","2022-09-16",2022,"killed","f",["custody","beaten"],"wiki22"],
["p02","زکریا خیال","Zakaria Khial",16,"piranshahr","2022-09-20",2022,"killed","m",["shot","beaten"],"wiki22"],
["p03","مینو مجیدی","Minoo Majidi",62,"kermanshah","2022-09-20",2022,"killed","f",["shot","mother"],"wiki22"],
["p04","نیکا شاکرمی","Nika Shakarami",16,"tehran","2022-09-20",2022,"killed","f",["beaten","forced_story"],"wiki22"],
["p05","حدیث نجفی","Hadis Najafi",22,"karaj","2022-09-21",2022,"killed","f",["shot"],"wiki22"],
["p06","غزاله چلاوی","Ghazaleh Chalavi",33,"amol","2022-09-21",2022,"killed","f",["shot"],"wiki22"],
["p07","حنانه کیا","Hannaneh Kia",23,"nowshahr","2022-09-21",2022,"killed","f",["shot"],"wiki22"],
["p08","مهسا موگویی","Mahsa Mogouei",18,"fuladshahr","2022-09-21",2022,"killed","f",["shot"],"wiki22"],
["p09","ستاره تاجیک","Setareh Tajik",17,"tehran","2022-09-22",2022,"killed","f",["beaten","family_pressured"],"wiki22"],
["p10","شیرین علیزاده","Shirin Alizadeh",35,"chalus","2022-09-22",2022,"killed","f",["shot_head"],"wiki22"],
["p11","پدرام آذرنوش","Pedram Azarnoush",16,"dehdasht","2022-09-22",2022,"killed","m",["shot"],"wiki22"],
["p12","سارینا اسماعیل‌زاده","Sarina Esmailzadeh",16,"karaj","2022-09-23",2022,"killed","f",["beaten","forced_story"],"wiki22"],
["p13","سیاوش محمودی","Siavash Mahmoudi",16,"tehran","2022-09-25",2022,"killed","m",["shot_head"],"wiki22"],
["p14","جواد پوشه","Javad Pousheh",11,"zahedan","2022-09-30",2022,"killed","m",["shot_head","zahedan"],"wiki22"],
["p15","جابر شیروزهی","Jaber Shirouzehi",12,"zahedan","2022-09-30",2022,"killed","m",["shot_head","zahedan"],"wiki22"],
["p16","علی براهویی","Ali Barahouie",14,"zahedan","2022-09-30",2022,"killed","m",["shot","zahedan"],"wiki22"],
["p17","نیما شفق‌دوست","Nima Shafaghdoust",16,"urmia","2022-10-05",2022,"killed","m",["shot","family_pressured"],"wiki22"],
["p18","اسرا پناهی","Asra Panahi",15,"ardabil","2022-10-12",2022,"killed","f",["beaten","student"],"wiki22"],
["p19","آرنیکا قائم‌مقامی","Arnika Ghaem Maghami",17,"tehran","2022-10-22",2022,"suspicious","f",["forced_story"],"ihr22"],
["p20","سارینا ساعدی","Sarina Saedi",16,"sanandaj","2022-10-26",2022,"killed","f",["beaten"],"wiki22"],
["p21","فرشته احمدی","Fereshteh Ahmadi",32,"mahabad","2022-10-27",2022,"killed","f",["shot","mother"],"wiki22"],
["p22","مؤمن زندکریمی","Momen Zand Karimi",18,"sanandaj","2022-11-02",2022,"killed","m",["shot"],"wiki22"],
["p23","نیما نوری","Nima Nouri",17,"karaj","2022-11-04",2022,"killed","m",["shot"],"wiki22"],
["p24","نسرین قادری","Nasrin Ghaderi",35,"marivan","2022-11-05",2022,"killed","f",["student","body_withheld"],"wiki22"],
["p25","کیان پیرفلک","Kian Pirfalak",9,"izeh","2022-11-16",2022,"killed","m",[],"wiki22"],
["p26","آیلار حقی","Aylar Haghi",23,"tabriz","2022-11-16",2022,"killed","f",["shot_head","student"],"wiki22"],
["p27","یلدا آقافضلی","Yalda Aghafazli",19,"tehran","2022-11",2022,"suspicious","f",["after_detention"],"ihr22"],
["p28","مریم آروین","Maryam Arvin",29,"kerman","2023-02-08",2022,"suspicious","f",["lawyer","after_detention"],"ihr22"],
["p29","محسن شکاری","Mohsen Shekari",23,"tehran","2022-12-08",2022,"executed","m",["unfair_trial"],"aa23"],
["p30","مجیدرضا رهنورد","Majidreza Rahnavard",23,"mashhad","2022-12-12",2022,"executed","m",["public","unfair_trial"],"aa23"],
["p31","محمدمهدی کرمی","Mohammad Mehdi Karami",22,"karaj","2023-01-07",2022,"executed","m",["athlete","unfair_trial"],"ihr23"],
["p32","سید محمد حسینی","Seyed Mohammad Hosseini",39,"karaj","2023-01-07",2022,"executed","m",["unfair_trial"],"ihr23"],

/* ---------- اعتراضات دی ۱۴۰۴ (دسامبر ۲۰۲۵ – ژانویه ۲۰۲۶) ---------- */
["q01","امیرمحمد کهکن","Amir Mohammad Kohkan",null,"neyriz","2026-01-03",2026,"killed","m",["shot"],"kmmk25"],
["q02","سونیا صالحی‌راد","Sonia Salehirad",34,"shiraz","2026-01-08",2026,"killed","f",["shot_head"],"hg150"],
["q03","نسترن زارع‌منش","Nastaran Zaremanesh",null,"tehran","2026-01-08",2026,"killed","f",["shot_heart","mother"],"hg150"],
["q04","مونا حسینی","Mona Hosseini",57,"isfahan","2026-01-08",2026,"killed","f",["shot","doctor"],"hg150"],
["q05","فائزه مستعان","Faezeh Mostaan",20,"karaj","2026-01-08",2026,"killed","f",["shot_chest"],"hg187"],
["q06","سونا یکتا","Sona Yekta",22,"parehsar","2026-01-08",2026,"killed","f",["shot"],"hg187"],
["q07","ستایش سوسن‌آبادی","Setayesh Sousanabadi",30,"rasht","2026-01-08",2026,"killed","f",["shot","family_pressured"],"hg187"],
["q08","مهانا دکشکانی","Mohana Dokoshkani",18,"kermanshah","2026-01-08",2026,"killed","f",["shot"],"hg187"],
["q09","نهایت رحیمی دشتی","Nahayat Rahimi Dashti",37,"gorgan","2026-01-08",2026,"killed","f",["shot_neck"],"hg187"],
["q10","سیران صالحی","Seiran Salehi",null,"tehran","2026-01-08",2026,"killed","m",["shot","student"],"kmmk3"],
["q11","آرش حسنی","Arash Hassani",34,"anzali","2026-01-08",2026,"killed","m",["shot"],"gilak"],
["q12","مهسا دزفولیان","Mahsa Dezfoulian",39,"tehran","2026-01-08",2026,"killed","f",["shot","doctor"],"kmmk6"],
["q13","نسیم پورآقایی","Nasim Pouraqaei",null,"tehran","2026-01-09",2026,"killed","f",["shot_neck","mother"],"hg121"],
["q14","نازلی جان‌پرور","Nazli Janparvar",27,"tehran","2026-01-09",2026,"killed","f",["shot"],"hg121"],
["q15","مائده مرادی‌کیا","Maedeh Moradikya",22,"tehran","2026-01-09",2026,"killed","f",["shot_head"],"hg150"],
["q16","آرزو عابدی","Arezu Abedi",50,"isfahan","2026-01-09",2026,"killed","f",["shot_head","athlete","mother"],"hg150"],
["q17","غزل آقایی لیندی","Ghazal Aghaei Lindi",28,"tehran","2026-01-09",2026,"killed","f",["shot"],"hg150"],
["q18","فرزانه توکلی","Farzaneh Tavakoli",null,"arak","2026-01-09",2026,"killed","f",["shot","mother"],"hg150"],
["q19","هاجر اسحاقی","Hajar Eshaqi",42,"isfahan","2026-01-09",2026,"killed","f",["shot_chest"],"hg187"],
["q20","جمیله شفیعی","Jamileh Shafiei",66,"arak","2026-01-09",2026,"killed","f",["shot"],"hg187"],
["q21","شکوفه عبدی","Shokoufeh Abdi",null,"arak","2026-01-09",2026,"killed","f",["shot"],"hg187"],
["q22","زهرا آزادپور","Zahra Azadpour",27,"karaj","2026-01-09",2026,"killed","f",["shot","athlete"],"hg187"],
["q23","فاطمه عبداللهی","Fatemeh Abdollahi",42,"tehran","2026-01-09",2026,"killed","f",["shot_heart"],"hg187"],
["q24","ماهان قدمی","Mahan Qadami",23,"islamshahr","2026-01-09",2026,"killed","m",["shot","artist"],"hg123"],
["q25","آرین قاسمی‌نژاد","Arian Ghasemi-Nejad",14,"islamshahr","2026-01-09",2026,"killed","m",["shot"],"kmmk3"],
["q26","دانیال کارشناس","Danial Karshenas",31,"yazd","2026-01-09",2026,"killed","m",["shot","body_withheld"],"yazd"],
["q27","اسحاق قنبرنیا","Eshaq Qanbarnia",null,"khoshkebijar","2026-01-09",2026,"killed","m",["shot_heart","parent"],"gilak"],
["q28","آرنیکا دباغ","Arnika Dabbagh",15,"gorgan","2026-01-10",2026,"killed","f",["shot"],"hg121"],
["q29","صهبا رشتیان","Sahba Rashtian",23,"isfahan","2026-01-10",2026,"killed","f",["shot"],"hg121"],
["q30","میثم یعقوبی","Meysam Yaghoubi",42,"lahijan","2026-01-10",2026,"killed","m",["shot_heart"],"hg129"],
["q31","سعید گلسرخی","Saeed Golsorkhi",31,"shahroud","2026-01-11",2026,"killed","m",["shot_head","athlete"],"hg129"],

/* ---------- اعدام معترضان ۲۰۲۶ ---------- */
["x01","صالح محمدی","Saleh Mohammadi",18,"qom","2026-03-19",2026,"executed","m",["athlete","public","forced_confession"],"ihrx26"],
["x02","سعید داوودی","Saeed Davoudi",21,"qom","2026-03-19",2026,"executed","m",["public","unfair_trial"],"ihrx26"],
["x03","مهدی قاسمی","Mehdi Ghasemi",null,"qom","2026-03-19",2026,"executed","m",["public"],"ihrx26"],
["x04","امیرحسین حاتمی","Amirhossein Hatami",18,"ghezel","2026-04-02",2026,"executed","m",["forced_confession","no_lawyer"],"ihrx26"],
["x05","محمدامین بیگلری","Mohammadamin Biglari",19,"ghezel","2026-04-05",2026,"executed","m",["forced_confession","no_lawyer"],"ihrx26"],
["x06","شاهین واحدپرست کلور","Shahin Vahedparast Kalour",30,"ghezel","2026-04-05",2026,"executed","m",["forced_confession","no_lawyer"],"ihrx26"],
["x07","علی فهیم","Ali Fahim",23,"ghezel","2026-04-06",2026,"executed","m",["forced_confession","no_lawyer"],"ihrx26"],
["x08","امیرعلی میرجعفری","Amirali Mirjafari",null,"ghezel","2026-04-21",2026,"executed","m",["unfair_trial"],"ihrx26"],
["x09","عرفان کیانی","Erfan Kiani",null,"isfahan","2026-04-25",2026,"executed","m",["unfair_trial"],"ihrx26"],
["x10","ساسان آزادوار","Sasan Azadvar",21,"isfahan","2026-04-30",2026,"executed","m",["athlete","unfair_trial"],"ihrx26"],
["x11","ابراهیم دولت‌آبادی‌نژاد","Ebrahim Dolatabadinejad",null,"mashhad","2026-05-04",2026,"executed","m",["parent","unfair_trial"],"ihrx26"],
["x12","مهدی رسولی","Mehdi Rasouli",null,"mashhad","2026-05-04",2026,"executed","m",["unfair_trial"],"ihrx26"],
["x13","محمدرضا میری","Mohammadreza Miri",null,"mashhad","2026-05-04",2026,"executed","m",["unfair_trial"],"ihrx26"],
["x14","محمد عباسی","Mohammad Abbasi",55,"malard","2026-05-13",2026,"executed","m",["no_lawyer","forced_confession"],"ihrx26"],
["x15","اشکان ملکی","Ashkan Maleki",null,"alborz","2026-06-01",2026,"executed","m",["secret"],"amn26"],
["x16","مهرداد محمدی‌نیا","Mehrdad Mohammadinia",null,"alborz","2026-06-01",2026,"executed","m",["secret"],"amn26"],
["x17","گل‌محمد محمدی","Golmohammad Mohammadi",null,"isfahan","2026-07-19",2026,"executed","m",[],"ii0728"],
["x18","عرفان اسفندیاری","Erfan Esfandiari",null,"isfahan","2026-07-19",2026,"executed","m",[],"ii0728"],
["x19","امیرحسین صفری","Amirhossein Safari",null,"isfahan","2026-07-28",2026,"executed","m",["public"],"amn26"],
["x20","ابوالفضل سپاهی","Abolfazl Sepahi",null,"isfahan","2026-07-28",2026,"executed","m",["public"],"amn26"],
["x21","مجید نیک‌اندیش","Majid Nikandish",null,"mashhad","2026-09-30",2026,"executed","m",["forced_confession","no_lawyer"],"ii1013"],
["x22","علی همتی سیستانیان","Ali Hemmati Sistanian",null,"mashhad","2026-09-30",2026,"executed","m",["forced_confession","no_lawyer"],"ii1013"]
];

/* ---------- عکس‌ها و زندگی‌نامه‌های موجود در سایت ---------- */
window.PEOPLE.push(
["p33","میلاد زهره‌وند","Milad Zohrevand",21,"hamedan","2023-11-23",2022,"executed","m",["unfair_trial"],"wiki22"]
);
window.CITIES.hamedan = {fa:"همدان",en:"Hamedan"};
window.PHOTOS = {p01:"mahsa",p25:"kian",p04:"nika",p18:"asra",p06:"ghazaleh",p05:"hadis",p31:"karami",
  p30:"majidreza",p12:"sarina",p32:"mohammad",p33:"milad"};
window.BIOS = {p01:"mahsa",p25:"kian",p04:"nika",p18:"asra",p06:"ghazaleh",p05:"hadis",p31:"karami",
  p30:"majidreza",p12:"sarina",p32:"mohammad",p33:"milad"};

/* ---------- زندانیان سیاسی و صداهای آزادی ---------- */
window.PRISONERS = [
 {fa:"نرگس محمدی",en:"Narges Mohammadi",photo:"narges",bio:"narges",state:"detained",
  s:{fa:"برندهٔ جایزهٔ صلح نوبل ۲۰۲۳. روز ۱۲ دسامبر ۲۰۲۵ پس از سخنرانی در مراسم یادبودی در مشهد بازداشت شد؛ به گزارش حامیانش از آن زمان امکان تماس نداشته است.",
     en:"2023 Nobel Peace Prize laureate. Arrested on 12 December 2025 after speaking at a memorial in Mashhad; her supporters reported no contact with her since.",
     fr:"Prix Nobel de la paix 2023. Arrêtée le 12 décembre 2025 après une prise de parole lors d’une commémoration à Mashhad ; ses soutiens ont signalé n’avoir eu aucun contact avec elle depuis.",
     de:"Friedensnobelpreisträgerin 2023. Am 12. Dezember 2025 nach einer Rede bei einer Gedenkfeier in Maschhad festgenommen; laut ihren Unterstützern seither ohne Kontakt.",
     it:"Premio Nobel per la Pace 2023. Arrestata il 12 dicembre 2025 dopo aver parlato a una commemorazione a Mashhad; i suoi sostenitori riferiscono di non avere più contatti con lei."},
  src:{n:"AFP via Iraqi News",u:"https://www.iraqinews.com/arab-world-news/no-contact-with-iran-nobel-winner-since-arrest-supporters/"}},
 {fa:"وریشه مرادی",en:"Varisheh Moradi",photo:"warisheh",bio:null,state:"detained",
  s:{fa:"فعال کرد حقوق زنان. نوامبر ۲۰۲۴ به اتهام «بغی» به اعدام محکوم شد؛ طبق گزارش‌ها این حکم در دسامبر ۲۰۲۵ نقض شد.",
     en:"Kurdish women’s rights activist. Sentenced to death for “baghi” (armed rebellion) in November 2024; the sentence was reportedly overturned in December 2025.",
     fr:"Militante kurde des droits des femmes. Condamnée à mort pour « baghi » (rébellion armée) en novembre 2024 ; la peine aurait été annulée en décembre 2025.",
     de:"Kurdische Frauenrechtsaktivistin. Im November 2024 wegen „Baghi“ (bewaffnete Rebellion) zum Tode verurteilt; das Urteil wurde Berichten zufolge im Dezember 2025 aufgehoben.",
     it:"Attivista curda per i diritti delle donne. Condannata a morte per «baghi» (ribellione armata) nel novembre 2024; la condanna sarebbe stata annullata nel dicembre 2025."},
  src:{n:"Wikipedia",u:"https://en.wikipedia.org/wiki/Verisheh_Moradi"}},
 {fa:"شریفه محمدی",en:"Sharifeh Mohammadi",photo:"sharifeh",bio:"sharifeh",state:"detained",
  s:{fa:"فعال کارگری. ژوئن ۲۰۲۴ به اعدام محکوم شد؛ اکتبر ۲۰۲۵ حکم به ۳۰ سال زندان تبدیل شد. در زندان لاکان رشت است.",
     en:"Labour activist. Sentenced to death in June 2024; commuted to 30 years’ imprisonment in October 2025. Held in Lakan prison, Rasht.",
     fr:"Militante syndicale. Condamnée à mort en juin 2024 ; peine commuée en 30 ans de prison en octobre 2025. Détenue à la prison de Lakan, Racht.",
     de:"Gewerkschaftsaktivistin. Im Juni 2024 zum Tode verurteilt; im Oktober 2025 in 30 Jahre Haft umgewandelt. Inhaftiert im Lakan-Gefängnis, Rascht.",
     it:"Attivista sindacale. Condannata a morte nel giugno 2024; pena commutata in 30 anni di carcere nell’ottobre 2025. Detenuta nel carcere di Lakan, Rasht."},
  src:{n:"Amnesty International NL",u:"https://www.amnesty.nl/content/uploads/2026/02/AMN_26_03_petitie-Sarifeh.pdf"}},
 {fa:"بهروز احسانی",en:"Behrouz Ehsani",photo:"behrouz",bio:"behrouz",state:"executed",
  s:{fa:"زندانی سیاسی؛ دسامبر ۲۰۲۲ در ۶۴ سالگی بازداشت شد. قوه قضاییه ۲۷ ژوئیهٔ ۲۰۲۵ اعدام او را اعلام کرد.",
     en:"Political prisoner, arrested in December 2022 aged 64. The judiciary announced his execution on 27 July 2025.",
     fr:"Prisonnier politique, arrêté en décembre 2022 à 64 ans. Le pouvoir judiciaire a annoncé son exécution le 27 juillet 2025.",
     de:"Politischer Gefangener, im Dezember 2022 im Alter von 64 Jahren festgenommen. Die Justiz gab am 27. Juli 2025 seine Hinrichtung bekannt.",
     it:"Prigioniero politico, arrestato nel dicembre 2022 a 64 anni. La magistratura ha annunciato la sua esecuzione il 27 luglio 2025."},
  src:{n:"HRANA",u:"https://en-hrana.org/?p=53987"}},
 {fa:"ستار بهشتی",en:"Sattar Beheshti",photo:"sattar",bio:"sattar",state:"died",
  s:{fa:"کارگر و وبلاگ‌نویس، ۳۵ ساله. ۳۰ اکتبر ۲۰۱۲ پلیس فتا بازداشتش کرد و ۶ نوامبر به خانواده‌اش گفته شد در بازداشت جان باخته است؛ گزارش‌ها از نشانه‌های شکنجه خبر دادند.",
     en:"Worker and blogger, 35. Arrested by Iran’s cyber police on 30 October 2012; on 6 November his family was told he had died in custody. Reports pointed to signs of torture.",
     fr:"Ouvrier et blogueur, 35 ans. Arrêté par la cyberpolice le 30 octobre 2012 ; le 6 novembre, sa famille a appris sa mort en détention. Des témoignages ont fait état de traces de torture.",
     de:"Arbeiter und Blogger, 35. Am 30. Oktober 2012 von der Cyberpolizei festgenommen; am 6. November wurde seiner Familie mitgeteilt, er sei in Haft gestorben. Berichte nannten Anzeichen von Folter.",
     it:"Operaio e blogger, 35 anni. Arrestato dalla polizia informatica il 30 ottobre 2012; il 6 novembre la famiglia fu informata della sua morte in custodia. Le testimonianze parlarono di segni di tortura."},
  src:{n:"Human Rights Watch",u:"https://www.hrw.org/news/2012/11/09/iran-investigate-detained-blogger-s-death"}}
];

/* ---------- ویدیوها (YouTube) ---------- */
window.VIDEOS = [
 {id:"Gbe2Kxg-KjQ", ch:"BBC News",
  t:{fa:"تأیید کشته شدن هزاران نفر در اعتراضات اخیر ایران",en:"Many thousands confirmed killed in recent Iran protests",fr:"Des milliers de morts confirmés lors des récentes manifestations",de:"Tausende Tote bei den jüngsten Protesten bestätigt",it:"Confermate migliaia di vittime nelle recenti proteste"}},
 {id:"X_ygi_i4PWc", ch:"FRANCE 24",
  t:{fa:"عفو بین‌الملل: سرکوب اعتراضات جنایت علیه بشریت است",en:"Amnesty: Iran’s protest crackdown amounts to crimes against humanity",fr:"Amnesty : la répression des manifestations constitue des crimes contre l’humanité",de:"Amnesty: Niederschlagung der Proteste ist ein Verbrechen gegen die Menschlichkeit",it:"Amnesty: la repressione delle proteste è un crimine contro l’umanità"}},
 {id:"MGvu6bjvxB4", ch:"Amnesty International",
  t:{fa:"کودکانی که در اعتراضات ۱۴۰۱ کشته شدند",en:"Children killed by security forces in the 2022 protests",fr:"Les enfants tués par les forces de sécurité en 2022",de:"Kinder, die 2022 von Sicherheitskräften getötet wurden",it:"I bambini uccisi dalle forze di sicurezza nel 2022"}},
 {id:"XEh73Il_rJw", ch:"CBC News",
  t:{fa:"عفو بین‌الملل نام مقام‌های مسئول سرکوب ۱۴۰۱ را منتشر کرد",en:"Amnesty names officials behind the 2022 crackdown",fr:"Amnesty nomme les responsables de la répression de 2022",de:"Amnesty nennt die Verantwortlichen der Niederschlagung von 2022",it:"Amnesty nomina i responsabili della repressione del 2022"}}
];

/* ---------- آثار هنری جنبش (تصاویر خود سایت) ---------- */
window.GALLERY = ["slider","slider1","slider2","slider3"];

/* ---------- عکس‌های با مجوز آزاد (ویکی‌مدیا کامنز) ---------- */
window.PHOTOS.p29 = "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/MohsenShekari_3.jpg/960px-MohsenShekari_3.jpg";
window.CREDITS = {
  p29:{t:"Grave of Mohsen Shekari", by:"Ghalbe", lic:"CC BY-SA 4.0", u:"https://commons.wikimedia.org/wiki/File:MohsenShekari_3.jpg"}
};
