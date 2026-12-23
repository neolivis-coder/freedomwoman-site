/* شمع‌های جهانی، شمارنده و اشتراک‌گذاری — Global candles, counters, sharing
   Counts are stored by the free Abacus counter service (JSONP, no account). */
(function(){
  "use strict";
  var API = "https://abacus.jasoncameron.dev", NS = "freedomwoman-neocities";
  var SITE = "https://freedomwoman.neocities.org/";
  var S = {
    fa:{world:"شمع روشن در سراسر جهان",visits:"بازدید",forThis:"شمع برای این نام",lit:"شمع شما روشن شد",
        share:"این یادمان را به اشتراک بگذارید",copy:"کپی لینک",copied:"لینک کپی شد",more:"اشتراک…",
        msg:"نام‌هایشان را فراموش نمی‌کنیم. برای جان‌باختگان «زن، زندگی، آزادی» شمعی روشن کنید:"},
    en:{world:"candles lit around the world",visits:"visits",forThis:"candles lit for this name",lit:"Your candle is lit",
        share:"Share this memorial",copy:"Copy link",copied:"Link copied",more:"Share…",
        msg:"We will not forget their names. Light a candle for those who gave their lives for “Woman, Life, Freedom”:"},
    fr:{world:"bougies allumées dans le monde",visits:"visites",forThis:"bougies allumées pour ce nom",lit:"Votre bougie est allumée",
        share:"Partager ce mémorial",copy:"Copier le lien",copied:"Lien copié",more:"Partager…",
        msg:"Nous n’oublierons pas leurs noms. Allumez une bougie pour celles et ceux tombés pour « Femme, Vie, Liberté » :"},
    de:{world:"Kerzen weltweit angezündet",visits:"Besuche",forThis:"Kerzen für diesen Namen",lit:"Ihre Kerze brennt",
        share:"Diese Gedenkseite teilen",copy:"Link kopieren",copied:"Link kopiert",more:"Teilen…",
        msg:"Wir vergessen ihre Namen nicht. Zünden Sie eine Kerze an für alle, die für „Frau, Leben, Freiheit“ ihr Leben gaben:"},
    it:{world:"candele accese nel mondo",visits:"visite",forThis:"candele accese per questo nome",lit:"La tua candela è accesa",
        share:"Condividi questo memoriale",copy:"Copia link",copied:"Link copiato",more:"Condividi…",
        msg:"Non dimenticheremo i loro nomi. Accendi una candela per chi ha dato la vita per «Donna, Vita, Libertà»:"}
  };
  var store = {get:function(k){try{return localStorage.getItem(k)}catch(e){return null}}, set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
  var ses = {get:function(k){try{return sessionStorage.getItem(k)}catch(e){return null}}, set:function(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}};
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var counts = {total:null, visits:null, person:{}};

  function L(){ var l=document.documentElement.lang; return S[l] ? l : "en"; }
  function t(){ return S[L()]; }
  function loc(){ return ((window.I18N||{})[L()]||{}).locale || "en"; }
  function fmt(n){ try{ return new Intl.NumberFormat(loc()).format(n); }catch(e){ return String(n); } }
  function esc(s){ return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]}); }

  /* JSONP — the only cross-site channel Neocities' free plan allows */
  function call(kind, key){
    return new Promise(function(res){
      var cb = "abc_" + Math.random().toString(36).slice(2), s = document.createElement("script"), done = false;
      function fin(v){ if (done) return; done = true; try{ delete window[cb]; }catch(e){ window[cb]=undefined; } s.remove(); res(v); }
      window[cb] = function(d){ fin(d && typeof d.value === "number" ? d.value : null); };
      s.onerror = function(){ fin(kind==="get" ? 0 : null); };
      s.src = API + "/" + kind + "/" + NS + "/" + key + "?callback=" + cb;
      document.head.appendChild(s);
      setTimeout(function(){ fin(null); }, 8000);
    });
  }

  /* ---------- hero badges & footer ---------- */
  function badges(){
    var html = '<span class="lv-b"><i class="lv-flame"></i><b data-lv="total">'+(counts.total==null?"…":fmt(counts.total))+'</b> '+esc(t().world)+'</span>'+
               '<span class="lv-b"><i class="lv-eye"></i><b data-lv="visits">'+(counts.visits==null?"…":fmt(counts.visits))+'</b> '+esc(t().visits)+'</span>';
    var hero = document.querySelector(".hero-inner");
    if (hero){
      var el = document.getElementById("lv-hero");
      if (!el){ el = document.createElement("div"); el.id = "lv-hero"; el.className = "lv-badges"; hero.insertBefore(el, hero.querySelector(".btn")); }
      el.innerHTML = html;
    }
    var foot = document.querySelector(".foot");
    if (foot){
      var f = document.getElementById("lv-foot");
      if (!f){ f = document.createElement("p"); f.id = "lv-foot"; f.className = "lv-badges small"; foot.insertBefore(f, foot.querySelector(".ds-credit")); }
      f.innerHTML = html;
    }
  }
  function setCount(which, v, animate){
    if (v == null) return;
    var from = counts[which] || 0; counts[which] = v;
    document.querySelectorAll('[data-lv="'+which+'"]').forEach(function(b){
      if (!animate || reduced){ b.textContent = fmt(v); return; }
      var t0 = performance.now();
      (function step(n){ var k=Math.min(1,(n-t0)/900), e=1-Math.pow(1-k,3); b.textContent = fmt(Math.round(from+(v-from)*e)); if(k<1) requestAnimationFrame(step); })(t0);
      b.parentNode.classList.remove("pulse"); void b.offsetWidth; b.parentNode.classList.add("pulse");
    });
  }

  /* ---------- light a candle: flame rises, becomes a bird of freedom ---------- */
  var DOVE = '<svg viewBox="0 0 64 40" aria-hidden="true"><path d="M2 22c8-2 14 0 19 5 2-9 9-17 20-20-4 5-6 10-6 14 5 0 10 2 13 5-6-1-11 1-14 5-5 6-14 8-23 4l7-2C12 32 7 28 2 22z"/><path d="M41 7c4-3 9-5 15-5-3 2-5 5-6 8"/></svg>';
  function celebrate(btn){
    if (reduced || !btn) return;
    var r = btn.getBoundingClientRect(), x = r.left + r.width/2, y = r.top + r.height/2;
    var wrap = document.createElement("div"); wrap.className = "lv-fx"; wrap.style.left = x+"px"; wrap.style.top = y+"px";
    var sparks = ""; for (var i=0;i<14;i++){ var a = Math.random()*Math.PI*2, d = 30+Math.random()*60;
      sparks += '<i class="lv-spark" style="--dx:'+Math.round(Math.cos(a)*d)+'px;--dy:'+Math.round(Math.sin(a)*d-30)+'px;--dl:'+Math.round(Math.random()*200)+'ms"></i>'; }
    var drift = (Math.random()*160-80)|0;
    wrap.innerHTML = '<i class="lv-rise"></i><span class="lv-dove" style="--drift:'+drift+'px">'+DOVE+'</span>'+sparks;
    document.body.appendChild(wrap);
    setTimeout(function(){ wrap.remove(); }, 4200);
  }
  function toast(msg){
    var el = document.getElementById("lv-toast");
    if (!el){ el = document.createElement("div"); el.id = "lv-toast"; el.setAttribute("role","status"); document.body.appendChild(el); }
    el.textContent = msg; el.classList.remove("show"); void el.offsetWidth; el.classList.add("show");
  }
  function onLight(e){
    var b = e.target.closest(".light"); if (!b) return;
    var card = b.closest(".card"), id = card ? card.dataset.id : new URLSearchParams(location.search).get("id");
    if (!id) return;
    var lit = {}; try{ lit = JSON.parse(store.get("wlf_candles")||"{}")||{}; }catch(x){}
    if (lit[id]){ e.stopPropagation(); celebrate(b); return; }        // a candle, once lit, stays lit
    var sent = {}; try{ sent = JSON.parse(store.get("wlf_sent")||"{}")||{}; }catch(x){}
    celebrate(b);
    toast("🕯 " + t().lit);
    if (!sent[id]){
      sent[id] = 1; store.set("wlf_sent", JSON.stringify(sent));
      call("hit","candles").then(function(v){ setCount("total", v, true); });
      call("hit","c-"+id).then(function(v){ if (v!=null){ counts.person[id]=v; personCount(); } });
    }
  }
  document.addEventListener("click", onLight, true);   // capture: runs before the page's own toggle

  /* ---------- profile page: candles for this name ---------- */
  function personCount(){
    var id = new URLSearchParams(location.search).get("id"); if (!id) return;
    var head = document.querySelector(".p-head"); if (!head) return;
    var el = document.getElementById("lv-person");
    if (!el){ el = document.createElement("p"); el.id = "lv-person"; el.className = "lv-person"; head.appendChild(el); }
    var v = counts.person[id];
    el.innerHTML = '<i class="lv-flame"></i> <b>'+(v==null?"…":fmt(v))+'</b> '+esc(t().forThis);
  }

  /* ---------- sharing ---------- */
  function shareBar(){
    var host = document.querySelector(".p-body") || document.getElementById("designer");
    if (!host) return;
    var el = document.getElementById("lv-share");
    if (!el){ el = document.createElement("div"); el.id = "lv-share"; el.className = "lv-share"; host.appendChild(el); }
    var url = location.href.replace(/[?&]v=\d+/,"").replace(/#.*$/,"");
    var title = document.title, msg = t().msg, u = encodeURIComponent(url), m = encodeURIComponent(msg+" "+url);
    var links = [
      ["WhatsApp","https://wa.me/?text="+m],
      ["Telegram","https://t.me/share/url?url="+u+"&text="+encodeURIComponent(msg)],
      ["X","https://twitter.com/intent/tweet?text="+encodeURIComponent(msg)+"&url="+u+"&hashtags=WomanLifeFreedom,MahsaAmini"],
      ["Facebook","https://www.facebook.com/sharer/sharer.php?u="+u],
      ["Email","mailto:?subject="+encodeURIComponent(title)+"&body="+m]
    ];
    el.innerHTML = '<p class="lv-share-t">'+esc(t().share)+'</p><div class="lv-share-row">'+
      (navigator.share ? '<button type="button" class="lv-sh lv-native">'+esc(t().more)+'</button>' : '')+
      links.map(function(l){ return '<a class="lv-sh" href="'+esc(l[1])+'" target="_blank" rel="noopener">'+esc(l[0])+'</a>'; }).join("")+
      '<button type="button" class="lv-sh lv-copy">'+esc(t().copy)+'</button></div>';
    el.querySelector(".lv-copy").onclick = function(){
      var done = function(){ toast("✓ " + t().copied); };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function(){ prompt("", url); });
      else { prompt("", url); }
    };
    var n = el.querySelector(".lv-native");
    if (n) n.onclick = function(){ navigator.share({title:title, text:msg, url:url}).catch(function(){}); };
  }

  /* ---------- boot ---------- */
  function paint(){ badges(); personCount(); shareBar(); }
  function boot(){
    paint();
    var firstVisit = !ses.get("wlf_v");
    call(firstVisit ? "hit" : "get", "visits").then(function(v){ if (firstVisit && v!=null) ses.set("wlf_v","1"); setCount("visits", v, true); });
    call("get","candles").then(function(v){ setCount("total", v, true); });
    var id = new URLSearchParams(location.search).get("id");
    if (id && document.getElementById("person")) call("get","c-"+id).then(function(v){ counts.person[id]=v||0; personCount(); });
    new MutationObserver(paint).observe(document.documentElement, {attributes:true, attributeFilter:["lang"]});
    var p = document.getElementById("person");
    if (p) new MutationObserver(function(){ if (!document.getElementById("lv-share") || !document.getElementById("lv-person")) paint(); }).observe(p, {childList:true});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
