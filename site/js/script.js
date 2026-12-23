/* Global app config — ویرایش آسان بدون دست‌زدن به کد */
window.AppConfig = {
  defaultLang: "fr",
  SLIDES: [
    "/images/slider1.jpg",
    "/images/slider2.jpg",
    "/images/slider3.jpg",
    "/images/slider4.jpg"
  ],
  CALL: {
    date: "2025-06-12",
    pdf: "/files/call.pdf"
  }
};

/* i18n پایه + متن مفصل «هدف پروژه» */
window.i18n = Object.assign(window.i18n || {}, {
  fr:{
    "nav.home":"Accueil","nav.martyrs":"Martyrs","nav.prisoners":"Prisonnières","nav.calls":"Appel","nav.about":"À propos",
    "hero.title":"Femme, Vie, Liberté — Women & Freedom",
    "hero.lead":"Un récit de dignité humaine, en mémoire des martyrs et en soutien aux prisonnières.",
    "hero.cta.martyrs":"Voir les martyrs","hero.cta.prisoners":"Voir les prisonnières",
    "home.martyrs.title":"Martyrs","home.seeall":"Tout voir",
    "home.martyrs.note":"La tulipe indique le statut de martyr. Cliquez pour la biographie.",
    "home.prisoners.title":"Prisonnières",
    "home.prisoners.note":"Icône de cage : détention. Si « à risque d’exécution », le vote est possible.",
    "home.call.comments":"Commentaires sur l’appel",
    "stats.visits":"Visites (cet appareil)","stats.votes":"Votes contre l’exécution (cet appareil)","stats.counts":"Nombre de martyrs / prisonnières (données du site)",
    "footer.authorLabel":"Auteur","footer.dateLabel":"Conçu le","footer.rights":"Tous droits réservés",

    "about.title":"Pourquoi ce site existe",
    "about.p1":"Ce site est un espace de mémoire et d’action. Nous y racontons des vies, non pas pour les figer dans la douleur, mais pour les relier à notre responsabilité commune : défendre la dignité humaine.",
    "about.p2":"Ici, chaque nom est une histoire. Les martyrs nous rappellent le prix de la vérité ; les prisonnières nous rappellent l’urgence de la solidarité. Ensemble, ces récits forment une cartographie d’espérance.",
    "about.p3":"Rendre hommage, c’est d’abord écouter : écouter les voix étouffées, les familles en attente, les communautés qui transforment le deuil en énergie civique.",
    "about.p4":"Nous croyons que la narration responsable apaise, relie et mobilise. Les mots, les images et la mémoire publique peuvent devenir des ponts vers un avenir plus juste.",
    "about.p5":"Le rôle des femmes traverse toute notre histoire. Elles portent la vie, la culture et les luttes : discrètement dans les maisons, courageusement dans les rues, créativement dans l’art et la science.",
    "about.p6":"Dans la société, l’émancipation des femmes n’est pas un chapitre isolé : c’est l’index de la liberté collective. Quand une femme avance, le monde entier fait un pas.",
    "about.p7":"Ce projet relie la mémoire à l’action : biographies, appels à soutenir les détenues, outils d’information et une présentation multilingue pour que le message franchisse les frontières.",
    "about.p8":"Notre ligne éditoriale : exactitude, respect, sobriété visuelle, et priorité au témoignage humain sur le sensationnel.",

    "about.heroes.title":"Des Iraniennes qui ont marqué l’histoire",
    "about.heroes.li1":"Tâhére (Qorrat al-Ayn) — pionnière de la pensée réformatrice et de l’émancipation féminine au XIXᵉ siècle.",
    "about.heroes.li2":"Forough Farrokhzad — poétesse majeure, voix moderne et libre.",
    "about.heroes.li3":"Simin Behbahani — « la lionne de l’Iran », grande poétesse de la dignité.",
    "about.heroes.li4":"Parvin E’tesami — poétesse de la sagesse et de la justice sociale.",
    "about.heroes.li5":"Shirin Ebadi — avocate des droits humains, Prix Nobel de la paix.",
    "about.heroes.li6":"Nasrin Sotoudeh — avocate, symbole de courage civique.",
    "about.heroes.li7":"Rakhshan Bani-Etemad — cinéaste, regard social et humaniste.",
    "about.heroes.li8":"Maryam Mirzakhani — mathématicienne, première lauréate féminine de la Médaille Fields.",
    "about.heroes.li9":"Anousheh Ansari — entrepreneure et voyageuse de l’espace.",
    "about.heroes.li10":"Laleh Seddigh — pilote de course, brisant les stéréotypes.",
    "about.heroes.li11":"Sattareh Farmanfarmaian — pionnière du travail social en Iran.",
    "about.heroes.li12":"Googoosh — icône culturelle intergénérationnelle.",
    "about.closer":"Cette liste n’est qu’un début. L’histoire est un chœur : que chaque voix y trouve sa place."
  },

  fa:{
    "nav.home":"خانه","nav.martyrs":"شهدا","nav.prisoners":"زندانیان","nav.calls":"فراخوان","nav.about":"درباره",
    "hero.title":"زن، زندگی، آزادی — Women & Freedom",
    "hero.lead":"روایتی از کرامت انسانی، یاد شهدا، و حمایت از زندانیان.",
    "hero.cta.martyrs":"مشاهده شهدا","hero.cta.prisoners":"مشاهده زندانیان",
    "home.martyrs.title":"شهدا","home.seeall":"مشاهده همه",
    "home.martyrs.note":"لاله نشانهٔ شهید است. برای مطالعهٔ بیوگرافی روی تصویر کلیک کنید.",
    "home.prisoners.title":"زندانیان",
    "home.prisoners.note":"نشان قفس: حبس. در صورت «در شرف اعدام»، امکان رأی مخالفت فعال است.",
    "home.call.comments":"نظرات دربارهٔ فراخوان",
    "stats.visits":"ورود/بازدید (این دستگاه)","stats.votes":"رأی عدم اعدام (این دستگاه)","stats.counts":"تعداد شهدا / زندانیان (دادهٔ سایت)",
    "footer.authorLabel":"نویسنده","footer.dateLabel":"تاریخ طراحی","footer.rights":"کلیه حقوق محفوظ است",

    "about.title":"هدف از ایجاد این سایت",
    "about.p1":"این وب‌سایت خانه‌ای برای یاد و کنش است. ما در اینجا از انسان‌ها می‌گوییم؛ نه برای توقف در اندوه، بلکه برای پیوند دادن روایت‌ها به مسئولیت مشترک‌مان: پاسداری از کرامت انسان.",
    "about.p2":"اینجا هر نام، یک زندگی‌نامه است. شهدا یادآور بهای حقیقت‌اند؛ زندانیان یادآور فوریت همبستگی. در کنار هم، این روایت‌ها نقشه‌ای از امید می‌سازند.",
    "about.p3":"ادای احترام از شنیدن آغاز می‌شود: شنیدن صداهای خفه‌شده، انتظار خانواده‌ها و جامعه‌ای که سوگ را به انرژی مدنی بدل می‌کند.",
    "about.p4":"به روایت مسئولانه باور داریم؛ روایتی که التیام می‌دهد، پیوند می‌زند و به حرکت درمی‌آورد. واژه‌ها، تصویرها و حافظهٔ عمومی می‌توانند پلی باشند به آینده‌ای عادلانه‌تر.",
    "about.p5":"نقش زنان در تمام این مسیر جاری است؛ زنانی که زندگی، فرهنگ و مبارزه را پیش می‌برند: بی‌صدا در خانه‌ها، شجاعانه در خیابان‌ها، خلاقانه در هنر و علم.",
    "about.p6":"رهایی زنان فصلی جدا نیست؛ شاخص آزادی جمعی است. هرگاه زنی پیش می‌رود، جهان گامی به پیش می‌نهد.",
    "about.p7":"این پروژه، حافظه را به عمل گره می‌زند: بیوگرافی‌ها، فراخوانِ حمایت از زندانیان، ابزارهای اطلاع‌رسانی و ارائهٔ چندزبانه تا پیام از مرزها بگذرد.",
    "about.p8":"خط مشی ما: دقت، احترام، سادگیِ بصری و تقدمِ شهادت انسانی بر هیجان‌سازی.",

    "about.heroes.title":"زنانی از ایران که تاریخ ساخته‌اند",
    "about.heroes.li1":"طاهره (قرّه‌العین) — پیشگام اندیشهٔ اصلاحی و رهایی زنان در قرن نوزدهم.",
    "about.heroes.li2":"فروغ فرخزاد — شاعرِ صدای نو و آزاد.",
    "about.heroes.li3":"سیمین بهبهانی — «شیرزن ایران»، شاعر کرامت.",
    "about.heroes.li4":"پروین اعتصامی — شاعرِ حکمت و عدالت اجتماعی.",
    "about.heroes.li5":"شیرین عبادی — وکیل حقوق بشر، برندهٔ نوبل صلح.",
    "about.heroes.li6":"نسرین ستوده — وکیل، نماد شجاعت مدنی.",
    "about.heroes.li7":"رخشان بنی‌اعتماد — سینماگر با نگاه اجتماعی و انسان‌گرا.",
    "about.heroes.li8":"مریم میرزاخانی — ریاضی‌دان، نخستین زن برندهٔ مدال فیلدز.",
    "about.heroes.li9":"انوشه انصاری — کارآفرین و مسافر فضا.",
    "about.heroes.li10":"لاله صدیق — رانندهٔ مسابقه، درهم‌شکنندهٔ کلیشه‌ها.",
    "about.heroes.li11":"ستّاره فرمانفرماییان — پیشگام مددکاری اجتماعی در ایران.",
    "about.heroes.li12":"گوگوش — چهرهٔ فرهنگیِ میان‌نسلی.",
    "about.closer":"این فهرست آغازی بیش نیست. تاریخ، هم‌آواییِ صداهاست؛ هر صدا جای خود را می‌یابد."
  },

  en:{
    "nav.home":"Home","nav.martyrs":"Martyrs","nav.prisoners":"Prisoners","nav.calls":"Call","nav.about":"About",
    "hero.title":"Woman, Life, Freedom — Women & Freedom",
    "hero.lead":"A story of human dignity, remembrance, and support.",
    "hero.cta.martyrs":"View Martyrs","hero.cta.prisoners":"View Prisoners",
    "home.martyrs.title":"Martyrs","home.seeall":"See all",
    "home.martyrs.note":"Tulip marks martyr status. Click to read biography.",
    "home.prisoners.title":"Prisoners",
    "home.prisoners.note":"Cage icon denotes detention. If at risk of execution, voting is enabled.",
    "home.call.comments":"Comments on the call",
    "stats.visits":"Visits (this device)","stats.votes":"No-execution votes (this device)","stats.counts":"Martyrs / Prisoners count (site data)",
    "footer.authorLabel":"Author","footer.dateLabel":"Designed on","footer.rights":"All rights reserved",

    "about.title":"Why this project exists",
    "about.p1":"This website is a home for remembrance and action. We tell human stories not to stay in grief, but to connect memory to our shared duty: safeguarding human dignity.",
    "about.p2":"Here, every name is a life story. The martyrs remind us of the price of truth; the prisoners remind us of the urgency of solidarity. Together they map a landscape of hope.",
    "about.p3":"To honor is to listen: to voices once muted, to families waiting, to communities turning mourning into civic energy.",
    "about.p4":"We believe responsible storytelling can soothe, connect, and mobilize. Words, images, and public memory can become bridges to a fairer future.",
    "about.p5":"Women run through all of this—bearing life, culture, and struggle: quietly at home, bravely in the streets, creatively in art and science.",
    "about.p6":"Women’s emancipation is not a side chapter; it is the index of collective freedom. When a woman advances, the whole world moves.",
    "about.p7":"This project ties memory to action: biographies, calls to support detainees, clear information tools, and multilingual access so the message crosses borders.",
    "about.p8":"Our editorial line: accuracy, respect, visual restraint, and a human testimony-first approach.",

    "about.heroes.title":"Iranian women who shaped history",
    "about.heroes.li1":"Táhirih (Qurrat al-‘Ayn) — 19th-century reformist thinker and pioneer of women’s emancipation.",
    "about.heroes.li2":"Forugh Farrokhzad — seminal modern poet and free voice.",
    "about.heroes.li3":"Simin Behbahani — “The Lioness of Iran,” a poet of dignity.",
    "about.heroes.li4":"Parvin E’tesami — poet of wisdom and social justice.",
    "about.heroes.li5":"Shirin Ebadi — human-rights lawyer, Nobel Peace laureate.",
    "about.heroes.li6":"Nasrin Sotoudeh — lawyer, emblem of civic courage.",
    "about.heroes.li7":"Rakhshan Bani-Etemad — filmmaker with a humane, social gaze.",
    "about.heroes.li8":"Maryam Mirzakhani — mathematician, first woman to win the Fields Medal.",
    "about.heroes.li9":"Anousheh Ansari — entrepreneur and space traveler.",
    "about.heroes.li10":"Laleh Seddigh — racing driver breaking stereotypes.",
    "about.heroes.li11":"Sattareh Farmanfarmaian — pioneer of social work in Iran.",
    "about.heroes.li12":"Googoosh — an intergenerational cultural icon.",
    "about.closer":"This list is only a beginning. History is a chorus—may every voice find its note."
  },

  de:{
    "nav.home":"Start","nav.martyrs":"Märtyrer*innen","nav.prisoners":"Gefangene","nav.calls":"Aufruf","nav.about":"Über uns",
    "hero.title":"Frau, Leben, Freiheit — Women & Freedom",
    "hero.lead":"Eine Erzählung über Menschenwürde, Gedenken und Unterstützung.",
    "hero.cta.martyrs":"Märtyrer*innen ansehen","hero.cta.prisoners":"Gefangene ansehen",
    "home.martyrs.title":"Märtyrer*innen","home.seeall":"Alle anzeigen",
    "home.martyrs.note":"Die Tulpe kennzeichnet Märtyrerstatus. Für Biografie klicken.",
    "home.prisoners.title":"Gefangene",
    "home.prisoners.note":"Käfigsymbol: Haft. Bei Hinrichtungsgefahr ist Abstimmung möglich.",
    "home.call.comments":"Kommentare zum Aufruf",
    "stats.visits":"Besuche (dieses Gerät)","stats.votes":"Stimmen gegen Hinrichtung (dieses Gerät)","stats.counts":"Zahl der Märtyrer*innen / Gefangenen (Seitendaten)",
    "footer.authorLabel":"Autorin","footer.dateLabel":"Entwurfsdatum","footer.rights":"Alle Rechte vorbehalten",

    "about.title":"Zweck dieses Projekts",
    "about.p1":"Diese Website ist ein Ort des Gedenkens und des Handelns. Wir erzählen Lebensgeschichten nicht, um in Trauer zu verharren, sondern um Erinnerung mit gemeinsamer Verantwortung zu verbinden: den Schutz der Menschenwürde.",
    "about.p2":"Hier ist jeder Name eine Biografie. Märtyrer*innen erinnern an den Preis der Wahrheit; Gefangene an die Dringlichkeit der Solidarität. Zusammen zeichnen sie eine Landkarte der Hoffnung.",
    "about.p3":"Ehren heißt zuhören: den einst gedämpften Stimmen, den wartenden Familien, den Gemeinschaften, die Trauer in bürgerschaftliche Energie verwandeln.",
    "about.p4":"Wir glauben, dass verantwortungsvolles Erzählen beruhigen, verbinden und mobilisieren kann. Worte, Bilder und öffentliches Gedächtnis werden zu Brücken in eine gerechtere Zukunft.",
    "about.p5":"Frauen durchziehen all dies: Sie tragen Leben, Kultur und Kämpfe – leise im Haus, mutig auf der Straße, kreativ in Kunst und Wissenschaft.",
    "about.p6":"Die Emanzipation der Frauen ist kein Nebenkapitel; sie ist der Index der kollektiven Freiheit. Wenn eine Frau voranschreitet, bewegt sich die Welt.",
    "about.p7":"Dieses Projekt knüpft Erinnerung an Handlung: Biografien, Aufrufe zur Unterstützung von Inhaftierten, klare Informationswerkzeuge und Mehrsprachigkeit über Grenzen hinweg.",
    "about.p8":"Unsere Linie: Genauigkeit, Respekt, visuelle Zurückhaltung und Vorrang für menschliches Zeugnis.",

    "about.heroes.title":"Iranische Frauen, die Geschichte prägten",
    "about.heroes.li1":"Táhirih (Qurrat al-ʿAyn) — Reformdenkerin des 19. Jh., Pionierin weiblicher Emanzipation.",
    "about.heroes.li2":"Forugh Farrochzād — zentrale moderne Dichterin und freie Stimme.",
    "about.heroes.li3":"Simin Behbahani — „Die Löwin Irans“, Dichterin der Würde.",
    "about.heroes.li4":"Parvin E’tesami — Dichterin von Weisheit und sozialer Gerechtigkeit.",
    "about.heroes.li5":"Shirin Ebadi — Menschenrechtsanwältin, Friedensnobelpreisträgerin.",
    "about.heroes.li6":"Nasrin Sotoudeh — Anwältin, Symbol bürgerlichen Mutes.",
    "about.heroes.li7":"Rakhshan Bani-Etemad — Filmemacherin mit humanem, sozialem Blick.",
    "about.heroes.li8":"Maryam Mirzakhani — Mathematikerin, erste Frau mit Fields-Medaille.",
    "about.heroes.li9":"Anousheh Ansari — Unternehmerin und Raumfahrerin.",
    "about.heroes.li10":"Laleh Seddigh — Rennfahrerin, die Klischees bricht.",
    "about.heroes.li11":"Sattareh Farmanfarmaian — Pionierin der Sozialarbeit im Iran.",
    "about.heroes.li12":"Googoosh — generationenübergreifende Kulturikone.",
    "about.closer":"Diese Liste ist ein Anfang. Geschichte ist ein Chor – möge jede Stimme ihren Ton finden."
  }
});

/* ابزارهای عمومی + رندر */
(function(){
  const $=(s,r=document)=>r.querySelector(s);
  const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
  const cfg=window.AppConfig, i18n=window.i18n, People=(window.People||[]);
  const langLS="mj.lang";
  let lang=localStorage.getItem(langLS)||cfg.defaultLang;

  // ——— زبان
  function setLang(l){
    lang=l; localStorage.setItem(langLS,l);
    applyRTL(); renderTexts(); renderPeople();
  }
  function applyRTL(){
    const html=document.documentElement;
    if(lang==="fa"){ html.classList.add("rtl"); html.setAttribute("dir","rtl"); html.setAttribute("lang","fa"); }
    else{ html.classList.remove("rtl"); html.setAttribute("dir","ltr"); html.setAttribute("lang",lang); }
    $$(".langbar .chip").forEach(b=> b.classList.toggle("is-active", b.dataset.lang===lang));
  }
  function t(k){ const d=i18n[lang]||i18n[cfg.defaultLang]||{}; return d[k]||k; }
  function renderTexts(){
    $$("[data-i18n]").forEach(el=> el.textContent = t(el.getAttribute("data-i18n")));
    $$("[data-i18n-placeholder]").forEach(el=> el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder"))));
  }
  $$(".langbar .chip").forEach(ch=>{
    ch.addEventListener("click", ()=> setLang(ch.dataset.lang));
  });
  window.addEventListener("storage", e=>{
    if(e.key===langLS){ lang=localStorage.getItem(langLS)||cfg.defaultLang; applyRTL(); renderTexts(); renderPeople(); }
  });

  // ——— منوی موبایل
  const navToggle=$("#navToggle"), navMenu=$("#navMenu");
  navToggle?.addEventListener("click", ()=>{
    const open=navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", open?"true":"false");
  });

  // ——— اسلایدر
  const track=$("#sliderTrack"), dots=$("#sliderDots"), slider=$("#heroSlider");
  let idx=0, timer=null, slides=cfg.SLIDES.filter(Boolean);
  function buildSlider(){
    if(!track || !dots) return;
    track.innerHTML=""; dots.innerHTML="";
    slides.forEach((src,i)=>{
      const s=document.createElement("div"); s.className="slider__slide";
      s.innerHTML=`<img src="${src}" alt="slide ${i+1}">`;
      track.appendChild(s);
      const d=document.createElement("button");
      d.className="dot"; if(i===0) d.classList.add("is-active");
      d.setAttribute("aria-label","Go to slide "+(i+1));
      d.addEventListener("click",()=>goTo(i));
      dots.appendChild(d);
    });
    goTo(0,false);
  }
  function goTo(i,animate=true){
    idx=(i+slides.length)%slides.length;
    track.style.transitionDuration = animate?".35s":"0s";
    track.style.transform=`translateX(-${idx*100}%)`;
    $$(".dot",dots).forEach((d,k)=> d.classList.toggle("is-active", k===idx));
  }
  function next(){ goTo(idx+1); }
  function prev(){ goTo(idx-1); }
  $("#nextBtn")?.addEventListener("click", next);
  $("#prevBtn")?.addEventListener("click", prev);
  function autoPlayStart(){ stop(); timer=setInterval(next, 5000); }
  function stop(){ if(timer) clearInterval(timer); timer=null; }
  slider?.addEventListener("mouseenter", stop);
  slider?.addEventListener("mouseleave", autoPlayStart);
  // سوایپ موبایل
  let x0=null;
  slider?.addEventListener("touchstart", e=>{ x0=e.touches[0].clientX; stop(); }, {passive:true});
  slider?.addEventListener("touchmove", e=>{
    if(x0==null) return;
    const dx=e.touches[0].clientX - x0;
    if(Math.abs(dx)>50){ if(dx<0) next(); else prev(); x0=null; }
  }, {passive:true});
  slider?.addEventListener("touchend", ()=>{ x0=null; autoPlayStart(); });
  buildSlider(); autoPlayStart();

  // ——— آمار (LocalStorage)
  const LS_VISITS="stats:visits", LS_VOTES="stats:noexec";
  function incVisits(){ const n=(+localStorage.getItem(LS_VISITS)||0)+1; localStorage.setItem(LS_VISITS,n); return n; }
  function getVotes(){ return +localStorage.getItem(LS_VOTES)||0; }
  window.addNoExecVote=function(){ const n=getVotes()+1; localStorage.setItem(LS_VOTES,n); updateStats(); };
  function updateStats(){
    const vEl=$("#statVisits"), vtEl=$("#statVotes");
    if(vEl) vEl.textContent = +localStorage.getItem(LS_VISITS)||0;
    if(vtEl) vtEl.textContent  = getVotes();
    const martyrs = People.filter(p=>p.type==="martyr").length;
    const prisoners = People.filter(p=>p.type==="prisoner").length;
    const mEl=$("#statMartyrs"), pEl=$("#statPrisoners");
    if(mEl) mEl.textContent = martyrs;
    if(pEl) pEl.textContent = prisoners;
  }
  incVisits();

  // ——— گالری شهدا و زندانیان
  const bioMap={
    "mahsa-amini":"/biography-mahsa.html",
    "kian-pirfalak":"/biography-kian.html",
    "nika-shakarami":"/biography-nika.html",
    "sarina-esmailzadeh":"/biography-sarina.html",
    "hadis-najafi":"/biography-hadis.html",
    "asra-panahi":"/biography-asra.html",
    "sattar-beheshti":"/biography-sattar.html",
    "mohammad-hosseini":"/biography-mohammad.html",
    "mohammad-mehdi-karami":"/biography-karami.html",
    "majidreza-rahnavard":"/biography-majidreza.html",
    "milad-zahrevand":"/biography-milad.html",
    "ghazaleh-chalabi":"/biography-ghazaleh.html"
  };
  function nameOf(p){ return (p.name?.[lang] || p.name?.[cfg.defaultLang] || ""); }

  function renderPeople(){
    const mRoot=$("#martyrsGrid"), pRoot=$("#prisonersGrid");
    if(!mRoot || !pRoot) return;
    const martyrs = People.filter(p=>p.type==="martyr");
    const prisoners = People.filter(p=>p.type==="prisoner");
    mRoot.innerHTML=""; pRoot.innerHTML="";
    martyrs.forEach(p=>{
      const card=document.createElement("article"); card.className="pcard card";
      const photo = p.photo ? `/images/${p.photo}` : "";
      card.innerHTML = `
        <span class="plabel badge--m">
          <svg class="tulip" viewBox="0 0 24 24"><path fill="#ef4444" d="M12 22c4-2 6-5.5 6-10V7c-1.5 1-3 .8-4.5-.5C12 4 12 2 12 2s0 2-1.5 4.5C9 7.8 7.5 8 6 7v5c0 4.5 2 8 6 10z"/></svg>
          <span>${t("badge.martyr")||"Martyr"}</span>
        </span>
        <a class="pimg" href="${bioMap[p.id]||'#'}" aria-label="${nameOf(p)}">
          <img src="${photo}" alt="${nameOf(p)}" loading="lazy">
        </a>
        <div class="ptitle">${nameOf(p)}</div>
      `;
      mRoot.appendChild(card);
    });
    prisoners.forEach(p=>{
      const card=document.createElement("article"); card.className="pcard card";
      const photo = p.photo ? `/images/${p.photo}` : "";
      const risk = p.atRisk===true;
      card.innerHTML = `
        <span class="plabel badge--p">
          <svg class="cage" viewBox="0 0 24 24"><path fill="#3b82f6" d="M4 21h16v-2H4v2zm1-3h14V6a2 2 0 0 0-2-2h-2V2h-2v2h-2V2H9v2H7a2 2 0 0 0-2 2v12zM9 8h6v8H9V8z"/></svg>
          <span>${t("badge.prisoner")||"Detention"}</span>
        </span>
        <div class="pimg">
          <img src="${photo}" alt="${nameOf(p)}" loading="lazy">
        </div>
        <div class="ptitle">${nameOf(p)}</div>
        ${risk ? `<div style="margin-top:6px"><button class="btn btn--primary btn-vote" type="button">${t("cta.vote")||"Vote No-Execution"}</button></div>` : ``}
      `;
      const btn = card.querySelector(".btn-vote");
      if(btn) btn.addEventListener("click", ()=> { window.addNoExecVote(); btn.textContent=t("cta.voted")||"Thanks"; btn.disabled=true; });
      pRoot.appendChild(card);
    });
    updateStats();
  }

  // ——— فراخوان (PDF + Comments)
  (function initCall(){
    const d=cfg.CALL?.date||"", pdf=cfg.CALL?.pdf||"";
    const dateBtn=$("#callDateBtn"), embed=$("#callPdfEmbed"), open=$("#btnOpenPdf"), dl=$("#btnDownloadPdf");
    if(dateBtn) dateBtn.textContent = d;
    if(embed) embed.src = pdf;
    if(open){ open.href = pdf; }
    if(dl){ dl.href = pdf; }
    const cm = window.Comments.create("comments:call");
    cm.mount({
      listEl: $("#callComments"),
      formEl: $("#callForm"),
      nameEl: $("#callName"),
      cityEl: $("#callCity"),
      textEl: $("#callText"),
      msgEl: $("#callMsg"),
      clearEl: $("#callClear")
    });
  })();

  // ——— ترجمه‌های کمکی
  window.i18n.fa["badge.martyr"]="شهید";
  window.i18n.en["badge.martyr"]="Martyr";
  window.i18n.de["badge.martyr"]="Märtyrer*in";
  window.i18n.fr["badge.martyr"]="Martyr";

  window.i18n.fa["badge.prisoner"]="حبس";
  window.i18n.en["badge.prisoner"]="Detention";
  window.i18n.de["badge.prisoner"]="Haft";
  window.i18n.fr["badge.prisoner"]="Détention";

  window.i18n.fa["cta.vote"]="رأی عدم اعدام";
  window.i18n.en["cta.vote"]="Vote No-Execution";
  window.i18n.de["cta.vote"]="Gegen Hinrichtung stimmen";
  window.i18n.fr["cta.vote"]="Voter contre l’exécution";

  window.i18n.fa["cta.voted"]="ثبت شد";
  window.i18n.en["cta.voted"]="Recorded";
  window.i18n.de["cta.voted"]="Erfasst";
  window.i18n.fr["cta.voted"]="Enregistré";

  // ——— شروع
  applyRTL(); renderTexts(); renderPeople(); updateStats();
})();
