// app.js — R9 (robust data loader + retries + better mobile menu + contrast fixes)
(function(){
  /* ===== i18n ===== */
  const T={
    fr:{site_title:"Mémoire & Justice — Accueil",brand:"Mémoire & Justice",
      nav_home:"Accueil",nav_martyrs:"Martyrs",nav_prisoners:"Prisonniers",nav_opinions:"Avis",nav_about:"À propos",
      slider_1_t:"Mémoire & Justice",slider_1_d:"Hommage aux martyrs et soutien aux prisonniers.",
      slider_2_t:"Femmes, Vie, Liberté",slider_2_d:"La voix des femmes iraniennes est force de changement.",
      slider_3_t:"Solidarité",slider_3_d:"Vos avis et signatures comptent.",
      home_martyrs_t:"Martyrs",home_prisoners_t:"Prisonniers à risque",see_all:"Tout voir",
      opinions_t:"Vos avis",opinions_note:"Les messages sont stockés localement (sur cet appareil).",opinions_privacy:"Sans serveur ni base de données.",
      about_t:"À propos du projet",about_d:"Site indépendant, multilingue et statique pour documenter les martyrs et soutenir les prisonniers politiques.",
      form_name_ph:"Votre nom",form_message_ph:"Votre message",form_send_btn:"Envoyer",
      back:"← Retour",back_list:"Liste des martyrs",back_list_prisoners:"Liste des prisonniers",
      timeline:"Chronologie",support_title:"Votre soutien",search_ph:"Recherche…",
      sign_title:"Signer contre l'exécution",sign_note:"Votre signature est enregistrée localement.",sign_btn:"✋ Je signe contre l'exécution",sign_count_label:"Signatures (cet appareil) :",
      pledge_title:"Vœu & engagement",pledge_intro:"Choisissez des actions et enregistrez. Les données restent locales.",
      pledge_opt_share:"Partager l'histoire du prisonnier",pledge_opt_contact:"Contacter ONG/représentants",pledge_opt_donate:"Donner aux ONG",pledge_opt_vow:"Vœu personnel",
      pledge_note_ph:"Votre note/plan (facultatif)",pledge_save_btn:"Enregistrer",pledge_status_saved:"Enregistré.",
      footer_women_text:"Ce site rend hommage à la force et à la créativité des femmes iraniennes ; leur résilience fait avancer liberté et égalité.",
      footer_byline:"Auteure : Rababeh — Design 2025",
      footer_visit_this:"Visites de cette page (cet appareil) :",footer_visit_total:"Total des visites (cet appareil) :",
      page_detail_title:"Détail — Mémoire & Justice"
    },
    fa:{site_title:"یاد و داد — خانه",brand:"یاد و داد",
      nav_home:"خانه",nav_martyrs:"شهدا",nav_prisoners:"زندانیان",nav_opinions:"نظرات",nav_about:"درباره",
      slider_1_t:"یاد و داد",slider_1_d:"ادای احترام به شهدا و حمایت از زندانیان.",
      slider_2_t:"زن، زندگی، آزادی",slider_2_d:"صدای زنان ایران نیروی تغییر است.",
      slider_3_t:"همبستگی",slider_3_d:"نظر و امضای شما اثرگذار است.",
      home_martyrs_t:"شهدا",home_prisoners_t:"زندانیان سیاسی در خطر",see_all:"مشاهده همه",
      opinions_t:"نظرات شما",opinions_note:"پیام‌ها فقط روی همین دستگاه ذخیره می‌شوند.",opinions_privacy:"کاملاً ایستا؛ بدون سرور.",
      about_t:"دربارهٔ پروژه",about_d:"پروژه‌ای مستقل، چندزبانه و ایستا برای مستندسازی زندگی شهدا و حمایت از زندانیان سیاسی.",
      form_name_ph:"نام شما",form_message_ph:"پیام شما",form_send_btn:"ارسال",
      back:"← بازگشت",back_list:"فهرست شهدا",back_list_prisoners:"فهرست زندانیان",
      timeline:"خط زمان",support_title:"حمایت شما",search_ph:"جستجو…",
      sign_title:"امضا علیه اعدام",sign_note:"امضای شما به‌صورت محلی ذخیره می‌شود.",sign_btn:"✋ من مخالف اعدام هستم",sign_count_label:"تعداد امضاها (این دستگاه):",
      pledge_title:"نذر و تعهد حمایت",pledge_intro:"یک یا چند مورد را انتخاب و ذخیره کنید. اطلاعات فقط روی دستگاه شما می‌ماند.",
      pledge_opt_share:"انتشار داستان زندانی",pledge_opt_contact:"تماس با نهادها/نمایندگان",pledge_opt_donate:"کمک مالی به NGOها",pledge_opt_vow:"نذر شخصی",
      pledge_note_ph:"یادداشت/برنامه (اختیاری)",pledge_save_btn:"ذخیره",pledge_status_saved:"ذخیره شد.",
      footer_women_text:"این وب‌سایت ادای احترام به شجاعت و کنشگری زنان ایرانی است؛ با ایستادگی و سازمان‌یابی، آزادی و برابری را پیش می‌برند.",
      footer_byline:"نویسنده: ربابه — طراحی ۲۰۲۵",
      footer_visit_this:"بازدید از این صفحه (این دستگاه):",footer_visit_total:"مجموع بازدیدها (این دستگاه):",
      page_detail_title:"جزئیات — یاد و داد"
    },
    en:{site_title:"Memory & Justice — Home",brand:"Memory & Justice",
      nav_home:"Home",nav_martyrs:"Martyrs",nav_prisoners:"Prisoners",nav_opinions:"Opinions",nav_about:"About",
      slider_1_t:"Memory & Justice",slider_1_d:"Honoring martyrs and supporting prisoners.",
      slider_2_t:"Women, Life, Freedom",slider_2_d:"The voice of Iranian women drives change.",
      slider_3_t:"Solidarity",slider_3_d:"Your opinions and signatures matter.",
      home_martyrs_t:"Martyrs",home_prisoners_t:"Prisoners at risk",see_all:"See all",
      opinions_t:"Your opinions",opinions_note:"Messages are stored locally on this device.",opinions_privacy:"Serverless. Static.",
      about_t:"About this project",about_d:"Independent, multilingual, static site to document martyrs and support political prisoners.",
      form_name_ph:"Your name",form_message_ph:"Your message",form_send_btn:"Send",
      back:"← Back",back_list:"Martyrs list",back_list_prisoners:"Prisoners list",
      timeline:"Timeline",support_title:"Your support",search_ph:"Search…",
      sign_title:"Sign against execution",sign_note:"Your signature is saved locally.",sign_btn:"✋ I sign against execution",sign_count_label:"Signatures (this device):",
      pledge_title:"Pledge & support",pledge_intro:"Pick actions and save. Data stays local.",
      pledge_opt_share:"Share the prisoner’s story",pledge_opt_contact:"Contact NGOs/representatives",pledge_opt_donate:"Donate to rights NGOs",pledge_opt_vow:"Personal vow",
      pledge_note_ph:"Your note/plan (optional)",pledge_save_btn:"Save",pledge_status_saved:"Saved.",
      footer_women_text:"This site honors the courage and activism of Iranian women; their resilience advances freedom and equality.",
      footer_byline:"Author: Rababeh — Design 2025",
      footer_visit_this:"Visits to this page (this device):",footer_visit_total:"Total visits (this device):",
      page_detail_title:"Detail — Memory & Justice"
    },
    de:{site_title:"Erinnerung & Gerechtigkeit — Start",brand:"Erinnerung & Gerechtigkeit",
      nav_home:"Start",nav_martyrs:"Gefallene",nav_prisoners:"Gefangene",nav_opinions:"Meinungen",nav_about:"Über uns",
      slider_1_t:"Erinnerung & Gerechtigkeit",slider_1_d:"Im Gedenken an Gefallene, Unterstützung für Gefangene.",
      slider_2_t:"Frau, Leben, Freiheit",slider_2_d:"Die Stimme iranischer Frauen bewegt Wandel.",
      slider_3_t:"Solidarität",slider_3_d:"Ihre Stimmen und Unterschriften zählen.",
      home_martyrs_t:"Gefallene",home_prisoners_t:"Gefangene in Gefahr",see_all:"Alle ansehen",
      opinions_t:"Ihre Meinungen",opinions_note:"Nachrichten werden lokal gespeichert.",opinions_privacy:"Serverlos. Statisch.",
      about_t:"Über dieses Projekt",about_d:"Unabhängige, mehrsprachige, statische Website zur Dokumentation von Gefallenen und Unterstützung politischer Gefangener.",
      form_name_ph:"Ihr Name",form_message_ph:"Ihre Nachricht",form_send_btn:"Senden",
      back:"← Zurück",back_list:"Liste der Gefallenen",back_list_prisoners:"Liste der Gefangenen",
      timeline:"Zeitstrahl",support_title:"Ihre Unterstützung",search_ph:"Suche…",
      sign_title:"Unterschrift gegen Hinrichtung",sign_note:"Ihre Unterschrift wird lokal gespeichert.",sign_btn:"✋ Ich unterschreibe",sign_count_label:"Unterschriften (dieses Gerät):",
      pledge_title:"Gelübde & Engagement",pledge_intro:"Aktionen wählen und speichern. Daten bleiben lokal.",
      pledge_opt_share:"Geschichte teilen",pledge_opt_contact:"NGOs/Vertreter kontaktieren",pledge_opt_donate:"Spende an NGOs",pledge_opt_vow:"Persönliches Gelübde",
      pledge_note_ph:"Notiz/Plan (optional)",pledge_save_btn:"Speichern",pledge_status_saved:"Gespeichert.",
      footer_women_text:"Diese Website würdigt den Mut iranischer Frauen; ihre Widerstandskraft fördert Freiheit und Gleichheit.",
      footer_byline:"Autorin: Rababeh — Design 2025",
      footer_visit_this:"Aufrufe dieser Seite (dieses Gerät):",footer_visit_total:"Aufrufe gesamt (dieses Gerät):",
      page_detail_title:"Detail — Erinnerung & Gerechtigkeit"
    }
  };

  const AL=['fr','fa','en','de'];
  const $=(s,c)=> (c||document).querySelector(s);
  const $$=(s,c)=> Array.from((c||document).querySelectorAll(s));
  const LS=window.localStorage;

  /* ===== Lang ===== */
  function getLang(){ try{ return LS.getItem('lang')||'fr'; }catch(e){ return 'fr'; } }
  function setLang(l){ if(!AL.includes(l)) return; try{ LS.setItem('lang',l); }catch(e){} applyLang(l); }
  function applyLang(l){
    const dict=T[l]||T.fr;
    document.documentElement.lang=l;
    document.documentElement.dir=(l==='fa'?'rtl':'ltr');
    $$('[data-i18n]').forEach(el=>{
      const k=el.getAttribute('data-i18n'); if(!k) return;
      const t=dict[k]; if(t==null) return;
      if(el.tagName==='INPUT'||el.tagName==='TEXTAREA') el.setAttribute('placeholder',t);
      else el.textContent=t;
    });
    const sel=$("#lang"); if(sel && sel.value!==l) sel.value=l;
    if(dict.site_title && /index\.html$/.test(location.pathname)) document.title=dict.site_title;
    if(dict.page_detail_title && /(?:biography|prisoner)-/.test(location.pathname)) document.title=dict.page_detail_title;
  }
  const L=()=>getLang();

  /* ===== Theme ===== */
  function initTheme(){
    try{
      const saved = LS.getItem('theme') || 'dark';
      if(saved==='light') document.body.classList.add('light');
      $("#themeBtn")?.addEventListener('click', ()=>{
        document.body.classList.toggle('light');
        try{ LS.setItem('theme', document.body.classList.contains('light')?'light':'dark'); }catch(e){}
      });
    }catch(e){}
  }

  /* ===== Nav (mobile improve) ===== */
  function initNav(){
    const btn=$("#menuToggle"), nav=$("#mainNav"); if(!btn||!nav) return;
    const open=()=>{nav.classList.add('open');btn.setAttribute('aria-expanded','true');document.body.classList.add('nav-open');};
    const close=()=>{nav.classList.remove('open');btn.setAttribute('aria-expanded','false');document.body.classList.remove('nav-open');};
    btn.addEventListener('click',()=> nav.classList.contains('open')?close():open());
    document.addEventListener('click',e=>{
      if(!nav.classList.contains('open')) return;
      if(e.target===btn||btn.contains(e.target)||nav.contains(e.target)) return;
      close();
    });
    $$('#mainNav a').forEach(a=> a.addEventListener('click', ()=> close()));
  }

  /* ===== Visits ===== */
  function initVisits(){
    try{
      const totalKey='vis_total', thisKey='vis_'+location.pathname;
      let total=parseInt(LS.getItem(totalKey)||'0',10)+1;
      let ths=parseInt(LS.getItem(thisKey)||'0',10)+1;
      LS.setItem(totalKey,String(total)); LS.setItem(thisKey,String(ths));
      $("#visitTotal")?.textContent=total; $("#visitThis")?.textContent=ths;
    }catch(e){}
  }

  /* ===== Slider ===== */
  function initSlider(){
    const s=$("#heroSlider"); if(!s) return;
    const slides=$$(".slide",s); if(!slides.length) return;
    let i=0; const show=n=> slides.forEach((el,k)=> el.classList.toggle('active',k===n));
    $(".prev",s)?.addEventListener('click',()=>{ i=(i-1+slides.length)%slides.length; show(i); });
    $(".next",s)?.addEventListener('click',()=>{ i=(i+1)%slides.length; show(i); });
    setInterval(()=>{ i=(i+1)%slides.length; show(i); }, 6000);
  }

  /* ===== Diagnostics ===== */
  function errorBar(msg){
    const bar=$("#jsErrorBar"); if(bar){ bar.textContent=msg; bar.hidden=false; }
    console.error(msg);
  }

  /* ===== Data Loading (robust) ===== */
  function persons(){ return (window.PERSONS && Array.isArray(window.PERSONS)) ? window.PERSONS : []; }

  // تلاش برای لود data.js به‌صورت داینامیک از مسیرهای محتمل
  let dynamicTried = false;
  function tryLoadDataDynamically(){
    if(dynamicTried) return;
    dynamicTried = true;
    const paths = [
      'js/data.js', '/js/data.js', './js/data.js'
    ];
    const ts = Date.now();
    paths.forEach((p,i)=>{
      const s=document.createElement('script');
      s.src = p + '?v=' + ts + '&try=' + (i+1);
      s.async = true;
      s.onerror = ()=> errorBar('⚠️ نتوانستم فایل '+p+' را لود کنم.');
      document.head.appendChild(s);
    });
  }

  /* ===== Cards/List/Detail ===== */
  function card(p){
    const l=L(), nm=p.name?.[l]||p.name?.fr||p.name?.fa||p.id;
    const sum=p.summary?.[l]||''; const img=p.image||'images/fallback.jpg';
    const href = p.type==='martyr' ? `biography-${p.id}.html` : `prisoner-${p.id}.html`;
    const extra = p.type==='prisoner'
      ? `<div class="muted" style="margin-top:6px"><small>✋ <span data-i18n="sign_count_label">Signatures (cet appareil) :</span> <strong>${parseInt(localStorage.getItem('sign_'+p.id)||'0',10)}</strong></small></div>` : '';
    return `<article class="card">
      <span class="badge">${p.type==='martyr'?'★':'⚠'}</span>
      <a href="${href}"><img class="thumb" src="${img}" alt="${nm}" onerror="this.src='images/fallback.jpg'"/></a>
      <div class="body"><h3><a href="${href}">${nm}</a></h3><p class="muted">${sum}</p>${extra}</div>
    </article>`;
  }

  function showEmpty(el, msg){ if(el){ el.textContent = msg; el.style.display='block'; } }

  function buildHome(){
    const all = persons();
    const martBox=$('#martyrs-grid'), prisBox=$('#prisoners-grid');
    const martEmpty=$('#emptyMartyrs'), prisEmpty=$('#emptyPrisoners');

    if(martBox){
      const mart=all.filter(p=>p.type==='martyr');
      if(mart.length===0) showEmpty(martEmpty, '⚠️ دادهٔ شهدا یافت نشد. js/data.js باید قبل از js/app.js لود شود.');
      const limit=parseInt(martBox.dataset.limit||'11',10);
      martBox.innerHTML=mart.slice(0,limit).map(card).join('');
    }
    if(prisBox){
      const pris=all.filter(p=>p.type==='prisoner');
      if(pris.length===0) showEmpty(prisEmpty, '⚠️ دادهٔ زندانیان یافت نشد. مسیر تصاویر و data.js را بررسی کنید.');
      const limit=parseInt(prisBox.dataset.limit||'3',10);
      prisBox.innerHTML=pris.slice(0,limit).map(card).join('');
    }
  }

  function buildList(which){
    const box = which==='martyrs'?$('#martyrs-list'):$('#prisoners-list'); if(!box) return;
    const empty=$('#emptyList');
    const q = which==='martyrs'?$('#searchMartyrs'):$('#searchPrisoners');
    const all=(persons()||[]).filter(p=> p.type===(which==='martyrs'?'martyr':'prisoner'));
    if(all.length===0) showEmpty(empty,'⚠️ لیست خالی است. data.js را بررسی کنید.');
    function render(keyword){
      const l=L(); const kw=(keyword||'').toLowerCase();
      const list=all.filter(p=>{
        if(!kw) return true;
        const hay=(p.name?.[l]||'')+' '+(p.summary?.[l]||'')+' '+(p.city||'')+' '+(p.tags||[]).join(' ');
        return hay.toLowerCase().includes(kw);
      });
      box.innerHTML = list.map(card).join('') || `<p class="muted">—</p>`;
    }
    q?.addEventListener('input', e=> render(e.target.value)); render('');
  }

  function idFromPath(){ const m=location.pathname.match(/(?:biography|prisoner)-([^.]+)\.html$/i); return m?m[1]:null; }

  function buildDetail(){
    const id=idFromPath(); if(!id) return;
    const p=(persons()||[]).find(x=> x.id===id);
    if(!p){ errorBar('Not found in data.js: '+id); return; }
    const l=L(); const nm=p.name?.[l]||p.name?.fr||p.name?.fa||p.id;
    const sum=p.summary?.[l]||''; const img=p.image||'images/fallback.jpg';
    const dates=[p.birth||'',p.death||''].filter(Boolean).join(' — ');

    const imgEl=$("#bioImage"); if(imgEl){ imgEl.src=img; imgEl.onerror=()=>{imgEl.src='images/fallback.jpg'}; }
    $("#bioName")?.textContent = nm;
    $("#bioDates")?.textContent = dates;
    $("#bioSummary")?.textContent = sum;
    $("#bioTags")?.innerHTML = (p.tags||[]).map(t=> `<span class="tag">#${t}</span>`).join('');

    const bio = (p.bio && (p.bio[l]||p.bio.fr||p.bio.fa)) || '';
    $("#bioContent").innerHTML = String(bio).split(/\n\s*\n/).map(par=> `<p>${par}</p>`).join('') || '<p class="muted">—</p>';

    const tl=[]; if(p.birth) tl.push({t:p.birth}); if(p.death) tl.push({t:p.death});
    $("#timelineList").innerHTML = tl.map(x=> `<li><strong>${x.t}</strong></li>`).join('') || '<li class="muted">—</li>';

    if(p.type==='prisoner'){
      $("#supportBlock")?.removeAttribute('hidden');
      const signBtn=$("#signBtn"), signCount=$("#signCount");
      if(signBtn && signCount){
        const k='sign_'+id; const c=()=> parseInt(localStorage.getItem(k)||'0',10);
        const s=v=> { try{ localStorage.setItem(k,String(v)); }catch(e){} };
        signCount.textContent=c();
        signBtn.addEventListener('click', ()=>{ s(c()+1); signCount.textContent=c(); signBtn.blur(); });
      }
      const pf=$("#pledgeForm"), saved=$("#pledgeSaved");
      if(pf){
        const k='pledge_'+id;
        const read=()=>{ try{return JSON.parse(localStorage.getItem(k)||'{}')}catch(e){return{}} };
        const write=v=>{ try{localStorage.setItem(k,JSON.stringify(v))}catch(e){} };
        const init=read();
        ['share','contact','donate','vow'].forEach(n=>{ if(init[n]) pf.querySelector(`input[name="${n}"]`).checked=true; });
        if(init.note) pf.querySelector('textarea[name="note"]').value=init.note;
        pf.addEventListener('submit', e=>{
          e.preventDefault();
          write({share:pf.share.checked,contact:pf.contact.checked,donate:pf.donate.checked,vow:pf.vow.checked,note:pf.querySelector('textarea[name="note"]').value.trim()});
          if(saved){ saved.style.display='block'; setTimeout(()=> saved.style.display='none',1500); }
        });
      }
    }

    // comments
    const cf=$("#commentForm"), cl=$("#commentList");
    if(cf && cl){
      const key='cm_'+id, nameSel=$("#cName"), textSel=$("#cText");
      const read=()=>{ try{return JSON.parse(localStorage.getItem(key)||'[]')}catch(e){return[]} };
      const write=v=>{ try{localStorage.setItem(key,JSON.stringify(v.slice(-100)))}catch(e){} };
      const render=()=>{ cl.innerHTML=read().map(it=> `<li><strong>${it.name||'—'}</strong><br>${it.text}</li>`).join(''); };
      cf.addEventListener('submit', e=>{
        e.preventDefault();
        const name=nameSel.value.trim(), text=textSel.value.trim(); if(!name||!text) return;
        const arr=read(); arr.push({name,text,ts:Date.now()}); write(arr);
        nameSel.value=''; textSel.value=''; render();
      });
      render();
    }
  }

  function initOpinions(){
    const f=$("#opinionForm"), list=$("#opinionList"); if(!f||!list) return;
    const key='opinions_global';
    const read=()=>{ try{return JSON.parse(localStorage.getItem(key)||'[]')}catch(e){return[]} };
    const write=v=>{ try{localStorage.setItem(key,JSON.stringify(v.slice(-200)))}catch(e){} };
    const render=()=>{ list.innerHTML=read().map(it=> `<li><strong>${it.name||'—'}</strong><br>${it.text}</li>`).join(''); };
    f.addEventListener('submit', e=>{
      e.preventDefault();
      const name=$("#opinionName").value.trim(), text=$("#opinionText").value.trim(); if(!name||!text) return;
      const arr=read(); arr.push({name,text,ts:Date.now()}); write(arr);
      $("#opinionName").value=''; $("#opinionText").value=''; render();
    });
    render();
  }

  function fixImages(){ $$("img").forEach(img=> img.addEventListener('error', ()=> img.src='images/fallback.jpg')); }

  /* ===== Init with retries (and dynamic data load) ===== */
  function ready(fn){
    if(document.readyState==="loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  function startApp(){
    if(!localStorage.getItem('lang')) try{ localStorage.setItem('lang','fr'); }catch(e){}
    applyLang(getLang());
    $("#lang")?.addEventListener('change', e=> setLang(e.target.value));

    initTheme(); initNav(); initVisits(); initSlider(); fixImages();

    const path=location.pathname;
    const needDetail = /(?:biography|prisoner)-[^.]+\.html$/i.test(path);
    const needListM = path.endsWith('/martyrs.html');
    const needListP = path.endsWith('/prisoners.html');

    const MAX_RETRY=30; // 30 * 150ms = 4.5s
    let tries=0;

    function tick(){
      const arr=persons();
      if(arr.length>0){
        // Build content now
        buildHome(); initOpinions();
        if(needListM) buildList('martyrs');
        if(needListP) buildList('prisoners');
        if(needDetail) buildDetail();
        return;
      }
      tries++;
      // اگر هنوز دیتا نیامده، تلاش کن data.js را خودت لود کنی (یکبار)
      if(tries===5) tryLoadDataDynamically();
      if(tries<=MAX_RETRY){
        setTimeout(tick,150);
      }else{
        errorBar('⚠️ window.PERSONS خالی است یا data.js لود نشده. مسیر و نام فایل را بررسی کن: js/data.js . همچنین مطمئن شو داخل فایل این‌طور شروع شود: window.PERSONS = [ ... ];');
        // نمایش کارت دمو برای اطمینان از رندر
        if($('#martyrs-grid')){
          $('#martyrs-grid').innerHTML = `<article class="card">
            <span class="badge">★</span>
            <img class="thumb" src="images/fallback.jpg" alt="demo"/>
            <div class="body"><h3>DEMO — Martyr</h3><p class="muted">UI سالم است؛ داده‌ها نرسیده‌اند.</p></div>
          </article>`;
        }
        if($('#prisoners-grid')){
          $('#prisoners-grid').innerHTML = `<article class="card">
            <span class="badge">⚠</span>
            <img class="thumb" src="images/fallback.jpg" alt="demo"/>
            <div class="body"><h3>DEMO — Prisoner</h3><p class="muted">js/data.js را بررسی کن.</p></div>
          </article>`;
        }
      }
    }
    tick();
  }

  ready(startApp);
})();
