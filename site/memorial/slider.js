/* اسلایدر متحرک و رسپانسیو — Animated responsive slider */
(function(){
  "use strict";
  var IMG = "https://freedomwoman.neocities.org/images/";
  var L = {
    fa:{title:"چهره‌ها و هنرِ جنبش",prev:"اسلاید قبلی",next:"اسلاید بعدی",pause:"توقف",play:"پخش",of:"از",art:"هنر جنبش",bio:"زندگی‌نامه",
        artCap:"اثری از هنرمندان جنبش «زن، زندگی، آزادی»"},
    en:{title:"Faces & art of the movement",prev:"Previous slide",next:"Next slide",pause:"Pause",play:"Play",of:"of",art:"Art of the movement",bio:"Biography",
        artCap:"A work by artists of the “Woman, Life, Freedom” movement"},
    fr:{title:"Visages et art du mouvement",prev:"Diapositive précédente",next:"Diapositive suivante",pause:"Pause",play:"Lecture",of:"sur",art:"L’art du mouvement",bio:"Biographie",
        artCap:"Une œuvre d’artistes du mouvement « Femme, Vie, Liberté »"},
    de:{title:"Gesichter & Kunst der Bewegung",prev:"Vorherige Folie",next:"Nächste Folie",pause:"Pause",play:"Abspielen",of:"von",art:"Kunst der Bewegung",bio:"Biografie",
        artCap:"Ein Werk von Künstlerinnen und Künstlern der Bewegung „Frau, Leben, Freiheit“"},
    it:{title:"Volti e arte del movimento",prev:"Diapositiva precedente",next:"Diapositiva successiva",pause:"Pausa",play:"Riproduci",of:"di",art:"L’arte del movimento",bio:"Biografia",
        artCap:"Un’opera di artisti del movimento «Donna, Vita, Libertà»"}
  };
  var ORDER = ["p01","p25","p04","p18","p05","p06","p12","p31","p30","p32","p33"];
  var DELAY = 6500;
  var root, track, dots, counter, btnPlay, idx = 0, timer = null, playing = true, slides = [];
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) playing = false;

  function esc(s){ return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]}); }
  function lang(){ var l = document.documentElement.lang; return L[l] ? l : "en"; }

  function build(){
    var lg = lang(), t = L[lg], T = (window.I18N||{})[lg] || {};
    var byId = {}; (window.PEOPLE||[]).forEach(function(r){ byId[r[0]] = r; });
    var PH = window.PHOTOS||{}, BI = window.BIOS||{}, C = window.CITIES||{};
    var list = [];
    var art = (window.GALLERY||[]).slice();
    ORDER.forEach(function(id, i){
      if (art.length && i % 3 === 0) list.push({type:"art", img:art.shift()});
      var r = byId[id]; if (!r || !PH[id]) return;
      var c = C[r[4]] || {fa:r[4],en:r[4]};
      list.push({type:"person", img:PH[id], id:id, name: lg==="fa"?r[1]:r[2], alt: lg==="fa"?r[2]:r[1],
        cat: (T.cat||{})[r[7]] || "", age: r[3], city: lg==="fa"?c.fa:c.en, date:r[5], bio:BI[id]});
    });
    art.forEach(function(a){ list.push({type:"art", img:a}); });
    slides = list;

    document.querySelector(".sl-title").textContent = t.title;
    root.setAttribute("aria-label", t.title);
    root.querySelector(".sl-prev").setAttribute("aria-label", t.prev);
    root.querySelector(".sl-next").setAttribute("aria-label", t.next);

    var fmt = function(d){ try{ var p=d.split("-"); return new Intl.DateTimeFormat(T.locale||"en",{year:"numeric",month:"long",day:p[2]?"numeric":undefined,timeZone:"UTC"}).format(new Date(Date.UTC(+p[0],+p[1]-1,p[2]?+p[2]:1,12))); }catch(e){ return d; } };
    var num = function(n){ try{ return new Intl.NumberFormat(T.locale||"en").format(n); }catch(e){ return n; } };

    track.innerHTML = list.map(function(s, i){
      var bg = 'style="background-image:url(\'' + IMG + s.img + '.jpg\')"';
      var label = (i+1) + " " + t.of + " " + list.length;
      if (s.type === "art"){
        return '<div class="sl-slide art" role="group" aria-roledescription="slide" aria-label="'+esc(label)+'">'+
          '<div class="sl-bg" '+bg+'></div>'+
          '<img class="sl-art" src="'+IMG+s.img+'.jpg" alt="'+esc(t.artCap)+'"'+(i>1?' loading="lazy"':'')+'>'+
          '<div class="sl-cap art-cap"><span class="sl-kicker">'+esc(t.art)+'</span></div></div>';
      }
      var meta = [s.age!=null && T.age ? T.age.replace("{n}", num(s.age)) : null, s.city, fmt(s.date)].filter(Boolean).map(esc).join(" · ");
      return '<div class="sl-slide person" role="group" aria-roledescription="slide" aria-label="'+esc(label+": "+s.name)+'">'+
        '<div class="sl-bg" '+bg+'></div>'+
        '<figure class="sl-photo"><img src="'+IMG+s.img+'.jpg" alt="'+esc(s.name)+'"'+(i>1?' loading="lazy"':'')+'></figure>'+
        '<div class="sl-cap"><span class="sl-kicker">'+esc(s.cat)+'</span>'+
        '<h3>'+esc(s.name)+'</h3><p class="sl-alt" dir="auto">'+esc(s.alt)+'</p>'+
        '<p class="sl-meta">'+meta+'</p>'+
        (s.bio?'<a class="sl-bio" href="biography-'+s.bio+'.html">'+esc(t.bio)+' →</a>':'')+
        '</div></div>';
    }).join("");

    dots.innerHTML = list.map(function(s,i){
      return '<button type="button" class="sl-dot" data-go="'+i+'" aria-label="'+esc((i+1)+" "+t.of+" "+list.length)+'"></button>';
    }).join("");
    if (idx >= list.length) idx = 0;
    go(idx, true);
    setPlayLabel();
  }

  function go(i, instant){
    var n = slides.length; if (!n) return;
    idx = (i + n) % n;
    var rtl = document.documentElement.dir === "rtl";
    track.style.transition = instant || reduced ? "none" : "";
    track.style.transform = "translate3d(" + (rtl ? idx*100 : -idx*100) + "%,0,0)";
    [].forEach.call(track.children, function(el,k){
      el.classList.toggle("is-active", k===idx);
      el.setAttribute("aria-hidden", k===idx ? "false" : "true");
      el.querySelectorAll("a").forEach(function(a){ a.tabIndex = k===idx ? 0 : -1; });
    });
    [].forEach.call(dots.children, function(d,k){ d.setAttribute("aria-current", k===idx ? "true" : "false"); });
    counter.textContent = (idx+1) + " / " + n;
    restart();
  }
  function restart(){
    clearTimeout(timer);
    root.style.setProperty("--sl-delay", DELAY+"ms");
    root.classList.remove("ticking"); void root.offsetWidth;
    if (playing && !document.hidden){ root.classList.add("ticking"); timer = setTimeout(function(){ go(idx+1); }, DELAY); }
  }
  function setPlayLabel(){
    var t = L[lang()];
    btnPlay.setAttribute("aria-label", playing ? t.pause : t.play);
    btnPlay.classList.toggle("paused", !playing);
  }

  function init(){
    root = document.getElementById("slider"); if (!root) return;
    track = root.querySelector(".sl-track"); dots = root.querySelector(".sl-dots");
    counter = document.querySelector(".sl-count"); btnPlay = root.querySelector(".sl-play");

    root.addEventListener("click", function(e){
      var b = e.target.closest("button"); if (!b || !root.contains(b)) return;
      var rtl = document.documentElement.dir === "rtl";
      if (b.classList.contains("sl-prev")) go(idx-1);
      else if (b.classList.contains("sl-next")) go(idx+1);
      else if (b.dataset.go) go(+b.dataset.go);
      else if (b === btnPlay){ playing = !playing; setPlayLabel(); restart(); }
    });
    root.addEventListener("keydown", function(e){
      var rtl = document.documentElement.dir === "rtl";
      if (e.key === "ArrowRight"){ go(rtl ? idx-1 : idx+1); e.preventDefault(); }
      if (e.key === "ArrowLeft"){ go(rtl ? idx+1 : idx-1); e.preventDefault(); }
    });
    // pause while hovering or focused
    var hold = function(){ clearTimeout(timer); root.classList.remove("ticking"); };
    root.addEventListener("mouseenter", hold);
    root.addEventListener("mouseleave", restart);
    root.addEventListener("focusin", hold);
    root.addEventListener("focusout", function(e){ if (!root.contains(e.relatedTarget)) restart(); });
    document.addEventListener("visibilitychange", restart);

    // swipe
    var x0 = null, y0 = 0, dx = 0, w = 1;
    var vp = root.querySelector(".sl-viewport");
    vp.addEventListener("pointerdown", function(e){
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (e.target.closest("a,button")) return;
      x0 = e.clientX; y0 = e.clientY; dx = 0; w = vp.offsetWidth || 1; hold();
      track.style.transition = "none";
    });
    vp.addEventListener("pointermove", function(e){
      if (x0 === null) return;
      dx = e.clientX - x0;
      if (Math.abs(e.clientY - y0) > Math.abs(dx) && Math.abs(dx) < 10) return;
      var rtl = document.documentElement.dir === "rtl";
      var base = rtl ? idx*100 : -idx*100;
      track.style.transform = "translate3d(" + (base + dx/w*100) + "%,0,0)";
    });
    var end = function(){
      if (x0 === null) return;
      var rtl = document.documentElement.dir === "rtl";
      track.style.transition = "";
      if (Math.abs(dx) > w*0.12){ var fwd = dx < 0; if (rtl) fwd = !fwd; go(fwd ? idx+1 : idx-1); }
      else go(idx);
      x0 = null;
    };
    vp.addEventListener("pointerup", end);
    vp.addEventListener("pointercancel", end);
    vp.addEventListener("pointerleave", end);

    // rebuild when the page language changes
    new MutationObserver(function(){ build(); }).observe(document.documentElement, {attributes:true, attributeFilter:["lang"]});
    build();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
