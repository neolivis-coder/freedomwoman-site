/* صفحهٔ زندگی‌نامه — Profile page (same design as the home page) */
(function(){
  "use strict";
  var LANGS = ["fa","en","fr","de","it"];
  var IMG = "https://freedomwoman.neocities.org/images/";
  var P = {
    fa:{back:"بازگشت به یادمان",facts:"آنچه ثبت شده",age:"سن",city:"شهر",date:"تاریخ",movement:"رویداد",status:"وضعیت",
        related:"از همین رویداد",prev:"قبلی",next:"بعدی",remember:"زنده‌یاد",notFound:"این صفحه پیدا نشد.",
        killed:"{name}{age} در {city} ({date}) جان باخت. جان‌باختن او را نهادهای حقوق بشری ثبت کرده‌اند.",
        executed:"{name}{age} در {city} ({date}) اعدام شد.",
        suspicious:"{name}{age} در {city} ({date}) در شرایطی مشکوک جان باخت.",
        ageFmt:"، {n} ساله،"},
    en:{back:"Back to the memorial",facts:"What was documented",age:"Age",city:"Place",date:"Date",movement:"Event",status:"Status",
        related:"Also remembered",prev:"Previous",next:"Next",remember:"In loving memory",notFound:"This page could not be found.",
        killed:"{name}{age} lost their life in {city} ({date}). Their death has been documented by human rights organisations.",
        executed:"{name}{age} was executed in {city} ({date}).",
        suspicious:"{name}{age} died in suspicious circumstances in {city} ({date}).",
        ageFmt:", aged {n},"},
    fr:{back:"Retour au mémorial",facts:"Ce qui a été documenté",age:"Âge",city:"Lieu",date:"Date",movement:"Événement",status:"Situation",
        related:"Dans nos mémoires aussi",prev:"Précédent",next:"Suivant",remember:"À la mémoire de",notFound:"Cette page est introuvable.",
        killed:"{name}{age} a perdu la vie à {city} ({date}). Sa mort a été documentée par des organisations de défense des droits humains.",
        executed:"{name}{age} a été exécuté à {city} ({date}).",
        suspicious:"{name}{age} est mort·e dans des circonstances suspectes à {city} ({date}).",
        ageFmt:", {n} ans,"},
    de:{back:"Zurück zur Gedenkseite",facts:"Was dokumentiert ist",age:"Alter",city:"Ort",date:"Datum",movement:"Ereignis",status:"Status",
        related:"Ebenfalls unvergessen",prev:"Zurück",next:"Weiter",remember:"In liebevoller Erinnerung",notFound:"Diese Seite wurde nicht gefunden.",
        killed:"{name}{age} verlor in {city} ({date}) das Leben. Der Tod wurde von Menschenrechtsorganisationen dokumentiert.",
        executed:"{name}{age} wurde in {city} ({date}) hingerichtet.",
        suspicious:"{name}{age} starb unter verdächtigen Umständen in {city} ({date}).",
        ageFmt:" ({n} Jahre)"},
    it:{back:"Torna al memoriale",facts:"Ciò che è stato documentato",age:"Età",city:"Luogo",date:"Data",movement:"Evento",status:"Situazione",
        related:"Ricordiamo anche",prev:"Precedente",next:"Successivo",remember:"In ricordo di",notFound:"Pagina non trovata.",
        killed:"{name}{age} ha perso la vita a {city} ({date}). La sua morte è stata documentata da organizzazioni per i diritti umani.",
        executed:"{name}{age} è stato giustiziato a {city} ({date}).",
        suspicious:"{name}{age} è morto/a in circostanze sospette a {city} ({date}).",
        ageFmt:", {n} anni,"}
  };
  var TULIP = '<svg viewBox="0 0 64 64" aria-hidden="true"><path class="stem" d="M32 60V34"/><path class="petal" d="M18 14c4 6 8 8 14 8s10-2 14-8c2 14-4 24-14 24S16 28 18 14z"/></svg>';
  var FLAME = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c2.4 4 4.8 6.4 4.8 10.4a4.8 4.8 0 0 1-9.6 0C7.2 8.4 9.6 6 12 2z"/></svg>';
  var store = {get:function(k){try{return localStorage.getItem(k)}catch(e){return null}}, set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
  var lit = {}; try{ lit = JSON.parse(store.get("wlf_candles")||"{}")||{}; }catch(e){}
  var lang, T, L;

  function pick(){
    var q = new URLSearchParams(location.search).get("lang"); if (q && LANGS.indexOf(q)>-1) return q;
    var s = store.get("wlf_lang"); if (s && LANGS.indexOf(s)>-1) return s;
    var n = (navigator.language||"en").slice(0,2).toLowerCase(); return LANGS.indexOf(n)>-1 ? n : "en";
  }
  function esc(s){ return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]}); }
  function num(n){ return new Intl.NumberFormat(T.locale).format(n); }
  function fmtDate(d){
    var p = d.split("-"), dt = new Date(Date.UTC(+p[0],+p[1]-1,p[2]?+p[2]:1,12));
    var o = p[2] ? {day:"numeric",month:"long",year:"numeric",timeZone:"UTC"} : {month:"long",year:"numeric",timeZone:"UTC"};
    try{ return new Intl.DateTimeFormat(T.locale,o).format(dt); }catch(e){ return d; }
  }
  function get(o,path){ return path.split(".").reduce(function(a,k){return a?a[k]:undefined},o); }
  function initials(n){
    n = String(n).replace(/\(.*?\)/g," ").replace(/^(سید|Seyed)\s+/,"").trim().split(/\s+/);
    var a = n[0]||"", b = n.length>1 ? n[n.length-1] : "";
    return lang==="fa" ? (a.charAt(0)+"."+b.charAt(0)) : (a.charAt(0)+b.charAt(0)).toUpperCase();
  }
  function people(){
    return (window.PEOPLE||[]).map(function(r){ return {id:r[0],fa:r[1],en:r[2],age:r[3],city:r[4],date:r[5],mov:r[6],cat:r[7],g:r[8],tags:r[9],src:r[10]}; })
      .sort(function(a,b){ return a.date<b.date?-1:a.date>b.date?1:0; });
  }
  function portrait(photo, name, cls){
    var emb = '<div class="emb">'+TULIP+'<span class="ini">'+esc(initials(name))+'</span></div>';
    return '<div class="'+cls+'" data-emb="'+esc(emb)+'">'+(photo ? '<img src="'+(/^https?:/.test(photo) ? photo : IMG+photo+'.jpg')+'" alt="'+esc(name)+'" onerror="this.outerHTML=this.parentNode.dataset.emb">' : emb)+'</div>';
  }

  function chrome(){
    document.documentElement.lang = lang; document.documentElement.dir = T.dir;
    document.querySelectorAll("[data-i]").forEach(function(el){ var v = get(T, el.getAttribute("data-i")); if (v!=null) el.textContent = v; });
    document.getElementById("langSwitch").innerHTML = LANGS.map(function(l){
      return '<button type="button" class="'+(l==="fa"?"fa":"")+'" data-l="'+l+'" aria-pressed="'+(l===lang)+'" title="'+esc(I18N[l].label)+'" lang="'+l+'">'+(l==="fa"?"فا":l)+'</button>';
    }).join("");
  }

  function render(){
    chrome();
    var BK = T.dir==="rtl" ? "→" : "←", FW = T.dir==="rtl" ? "←" : "→";
    var id = new URLSearchParams(location.search).get("id") || "";
    var main = document.getElementById("person");
    var ALL = people();

    /* --- political prisoners --- */
    if (id.indexOf("pr-")===0){
      var pr = (window.PRISONERS||[]).filter(function(x){ return "pr-"+x.photo===id; })[0];
      if (!pr) return notFound(main);
      var nm = lang==="fa"?pr.fa:pr.en, al = lang==="fa"?pr.en:pr.fa;
      document.title = nm + " — " + T.title;
      main.innerHTML =
        '<section class="p-hero"><div class="p-hero-in">'+portrait(pr.photo, nm, "p-portrait")+
        '<div class="p-head"><a class="p-back" href="index.html#prisoners">'+BK+' '+esc(L.back)+'</a>'+
        '<span class="p-kicker">'+esc(T.state[pr.state])+'</span><h1>'+esc(nm)+'</h1><p class="p-alt" dir="auto">'+esc(al)+'</p></div></div></section>'+
        '<section class="wrap narrow p-body"><p class="p-lead">'+esc(pr.s[lang]||pr.s.en)+'</p>'+
        '<p class="p-src">'+esc(T.source)+': <a href="'+esc(pr.src.u)+'" target="_blank" rel="noopener">'+esc(pr.src.n)+' ↗</a></p>'+
        '<p class="small muted">'+esc(T.lastCheck)+'</p></section>';
      return;
    }

    /* --- martyrs --- */
    var i = -1; ALL.forEach(function(x,k){ if (x.id===id) i=k; });
    if (i<0) return notFound(main);
    var p = ALL[i], c = (window.CITIES||{})[p.city] || {fa:p.city,en:p.city};
    var name = lang==="fa"?p.fa:p.en, alt = lang==="fa"?p.en:p.fa, city = lang==="fa"?c.fa:c.en;
    var src = (window.SOURCES||{})[p.src] || {name:"",url:"#"};
    var photo = (window.PHOTOS||{})[p.id];
    document.title = name + " — " + T.title;
    var lead = L[p.cat].replace("{name}", name).replace("{age}", p.age!=null ? L.ageFmt.replace("{n}", num(p.age)) : "")
      .replace("{city}", city).replace("{date}", fmtDate(p.date));
    var tags = p.tags.map(function(t){ return T.tags[t] ? '<li>'+esc(T.tags[t])+'</li>' : ""; }).join("");
    var isLit = !!lit[p.id];
    var prev = ALL[(i-1+ALL.length)%ALL.length], next = ALL[(i+1)%ALL.length];
    var rel = ALL.filter(function(x){ return x.id!==p.id && x.mov===p.mov && (x.city===p.city || x.date===p.date); }).slice(0,6);
    if (rel.length<3) rel = rel.concat(ALL.filter(function(x){ return x.id!==p.id && x.mov===p.mov && rel.indexOf(x)<0 && x.cat===p.cat; }).slice(0,6-rel.length));

    main.innerHTML =
      '<section class="p-hero"><div class="p-hero-in">'+portrait(photo, name, "p-portrait")+
      '<div class="p-head"><a class="p-back" href="index.html#memorial">'+BK+' '+esc(L.back)+'</a>'+
      '<span class="p-kicker">'+esc(L.remember)+' · '+esc(T.cat[p.cat])+'</span>'+
      '<h1>'+esc(name)+'</h1><p class="p-alt" dir="auto">'+esc(alt)+'</p>'+
      '<button type="button" class="light p-light'+(isLit?" on":"")+'" aria-pressed="'+isLit+'">'+FLAME+'<span>'+esc(isLit?T.candleLit:T.candle)+'</span></button>'+
      '</div></div></section>'+
      '<section class="wrap narrow p-body">'+
      '<p class="p-lead">'+esc(lead)+'</p>'+
      '<dl class="p-facts">'+
        '<div><dt>'+esc(L.age)+'</dt><dd>'+esc(p.age!=null?num(p.age):T.ageUnknown)+'</dd></div>'+
        '<div><dt>'+esc(L.city)+'</dt><dd>'+esc(city)+'</dd></div>'+
        '<div><dt>'+esc(L.date)+'</dt><dd>'+esc(fmtDate(p.date))+'</dd></div>'+
        '<div><dt>'+esc(L.movement)+'</dt><dd>'+esc(p.mov===2022?T.f.y2022:T.f.y2026)+'</dd></div>'+
      '</dl>'+
      (tags?'<h2 class="p-h2">'+esc(L.facts)+'</h2><ul class="p-tags">'+tags+'</ul>':'')+
      '<p class="p-src">'+esc(T.source)+': <a href="'+esc(src.url)+'" target="_blank" rel="noopener">'+esc(src.name)+' ↗</a></p>'+
      ((window.CREDITS||{})[p.id] ? '<p class="p-src small">📷 '+esc(window.CREDITS[p.id].t)+' — <a href="'+esc(window.CREDITS[p.id].u)+'" target="_blank" rel="noopener">'+esc(window.CREDITS[p.id].by)+', '+esc(window.CREDITS[p.id].lic)+' ↗</a></p>' : '')+
      '<nav class="p-nav"><a href="person.html?id='+prev.id+'">'+BK+' '+esc(L.prev)+' · '+esc(lang==="fa"?prev.fa:prev.en)+'</a>'+
      '<a href="person.html?id='+next.id+'">'+esc(lang==="fa"?next.fa:next.en)+' · '+esc(L.next)+' '+FW+'</a></nav>'+
      '</section>'+
      (rel.length?'<section class="band soft"><div class="wrap"><h2>'+esc(L.related)+'</h2><div class="p-rel">'+rel.map(function(x){
        var cc = (window.CITIES||{})[x.city]||{fa:x.city,en:x.city}, nn = lang==="fa"?x.fa:x.en;
        return '<a class="p-mini" href="person.html?id='+x.id+'">'+portrait((window.PHOTOS||{})[x.id], nn, "p-mini-ph")+
          '<span class="p-mini-t"><b>'+esc(nn)+'</b><small>'+esc(lang==="fa"?cc.fa:cc.en)+' · '+esc(fmtDate(x.date))+'</small></span></a>';
      }).join("")+'</div></div></section>':'');
  }
  function notFound(main){
    main.innerHTML = '<section class="wrap narrow p-body" style="text-align:center"><p class="p-lead">'+esc(L.notFound)+'</p><a class="btn" href="index.html#memorial">'+esc(L.back)+'</a></section>';
  }

  document.addEventListener("click", function(e){
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.l){ lang=b.dataset.l; T=I18N[lang]; L=P[lang]; store.set("wlf_lang",lang); render(); return; }
    if (b.classList.contains("p-light")){
      var id = new URLSearchParams(location.search).get("id");
      if (lit[id]) delete lit[id]; else lit[id]=1;
      store.set("wlf_candles", JSON.stringify(lit));
      var on = !!lit[id]; b.classList.toggle("on",on); b.setAttribute("aria-pressed",on);
      b.querySelector("span").textContent = on?T.candleLit:T.candle;
    }
  });

  lang = pick(); T = I18N[lang]; L = P[lang];
  render();
})();
