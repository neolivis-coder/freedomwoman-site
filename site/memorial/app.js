(function(){
  "use strict";
  var LANGS = ["fa","en","fr","de","it"];
  var store = {
    get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},
    set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  };
  var T, lang;
  var IMG = "https://freedomwoman.neocities.org/images/";
  var PH = window.PHOTOS||{}, BI = window.BIOS||{};
  function pimg(v){ return /^https?:/.test(v) ? v : IMG+v+".jpg"; }
  var state = {mov:"all", cat:null, q:""};
  var lit = {};
  try{ lit = JSON.parse(store.get("wlf_candles")||"{}") || {}; }catch(e){ lit = {}; }

  function pick(){
    var p = new URLSearchParams(location.search).get("lang");
    if (p && LANGS.indexOf(p)>-1) return p;
    var s = store.get("wlf_lang"); if (s && LANGS.indexOf(s)>-1) return s;
    var n = (navigator.language||"en").slice(0,2).toLowerCase();
    return LANGS.indexOf(n)>-1 ? n : "en";
  }
  function get(o,path){ return path.split(".").reduce(function(a,k){return a?a[k]:undefined},o); }
  function esc(s){ return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]}); }
  function num(n){ return new Intl.NumberFormat(T.locale).format(n); }
  function fmtDate(d){
    var parts = d.split("-");
    var dt = new Date(Date.UTC(+parts[0], +parts[1]-1, parts[2]?+parts[2]:1, 12));
    var opt = parts[2] ? {day:"numeric",month:"long",year:"numeric",timeZone:"UTC"} : {month:"long",year:"numeric",timeZone:"UTC"};
    try{ return new Intl.DateTimeFormat(T.locale,opt).format(dt); }catch(e){ return d; }
  }
  function norm(s){
    return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")
      .replace(/[\u064A]/g,"ی").replace(/[\u0643]/g,"ک").replace(/[\u200c\u200f\s\-]/g,"");
  }

  /* ---------- static text ---------- */
  function renderStatic(){
    document.documentElement.lang = lang;
    document.documentElement.dir = T.dir;
    document.title = T.title + " — " + (lang==="fa" ? "یادمان" : "Memorial · زن، زندگی، آزادی");
    document.querySelectorAll("[data-i]").forEach(function(el){
      var v = get(T, el.getAttribute("data-i")); if (v!=null) el.textContent = v;
    });
    document.querySelectorAll("[data-list]").forEach(function(el){
      el.innerHTML = (T[el.getAttribute("data-list")]||[]).map(function(p){return "<p>"+esc(p)+"</p>"}).join("");
    });
    document.getElementById("q").placeholder = T.search;
    document.getElementById("q").setAttribute("aria-label", T.search);
    document.getElementById("langSwitch").setAttribute("aria-label", T.lang);

    // language switch
    var ls = document.getElementById("langSwitch");
    ls.innerHTML = LANGS.map(function(l){
      var lab = l==="fa" ? "فا" : l;
      return '<button type="button" class="'+(l==="fa"?"fa":"")+'" data-l="'+l+'" aria-pressed="'+(l===lang)+'" title="'+esc(I18N[l].label)+'" lang="'+l+'">'+lab+'</button>';
    }).join("");

    // stats
    document.getElementById("stats").innerHTML = T.stats.map(function(s){
      return '<div class="stat"><b data-n="'+s.n+'">'+num(s.n)+'</b><p>'+esc(s.l)+'</p><a href="'+esc(s.u)+'" target="_blank" rel="noopener">'+esc(s.s)+'</a></div>';
    }).join("");
    countUp();

    // timeline
    document.getElementById("tl").innerHTML = T.timeline.map(function(e){
      return '<li><time datetime="'+e.d+'">'+esc(fmtDate(e.d))+'</time><p>'+esc(e.t)+'</p></li>';
    }).join("");

    // chips
    var mov = [["all",T.f.all],["2022",T.f.y2022],["2026",T.f.y2026]];
    document.getElementById("movChips").innerHTML = mov.map(function(m){
      return '<button type="button" data-mov="'+m[0]+'" aria-pressed="'+(state.mov===m[0])+'">'+esc(m[1])+'</button>';
    }).join("");
    var cats = ["women","children","executed","suspicious"];
    document.getElementById("catChips").innerHTML = cats.map(function(c){
      return '<button type="button" data-cat="'+c+'" aria-pressed="'+(state.cat===c)+'">'+esc(T.f[c])+'</button>';
    }).join("");

    // orgs
    document.getElementById("orgs").innerHTML = ORGS.map(function(o){
      return '<li><a href="'+esc(o.u)+'" target="_blank" rel="noopener">'+esc(o.n)+'</a></li>';
    }).join("");

    renderGrid();
    renderExtras();
    renderRibbon();
  }

  function renderExtras(){
    document.getElementById("prisonerList").innerHTML = (window.PRISONERS||[]).map(function(p){
      var nm = lang==="fa"?p.fa:p.en, alt = lang==="fa"?p.en:p.fa;
      return '<article class="pcard '+p.state+'"><div class="pimg"><img loading="lazy" src="'+IMG+p.photo+'.jpg" alt="'+esc(nm)+'"></div>'+
        '<div class="pbody"><span class="badge">'+esc(T.state[p.state])+'</span><h3>'+esc(nm)+'</h3><div class="alt" dir="auto">'+esc(alt)+'</div>'+
        '<p>'+esc(p.s[lang]||p.s.en)+'</p><div class="plinks">'+'<a href="person.html?id=pr-'+p.photo+'">'+esc(T.bio)+' →</a>'+
        '<a class="srcl" href="'+esc(p.src.u)+'" target="_blank" rel="noopener">'+esc(T.source)+' · '+esc(p.src.n)+'</a></div></div></article>';
    }).join("");
    document.getElementById("videoList").innerHTML = (window.VIDEOS||[]).map(function(v){
      var t = v.t[lang]||v.t.en;
      return '<figure class="video"><button type="button" class="vplay" data-v="'+v.id+'" aria-label="'+esc(T.play+": "+t)+'">'+
        '<img loading="lazy" src="https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg" alt=""><span class="pbtn" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span></button>'+
        '<figcaption><strong>'+esc(t)+'</strong><span>'+esc(v.ch)+' · <a href="https://www.youtube.com/watch?v='+v.id+'" target="_blank" rel="noopener">'+esc(T.watch)+' ↗</a></span></figcaption></figure>';
    }).join("");
    var gl=document.getElementById("galleryList"); if (gl) gl.innerHTML = (window.GALLERY||[]).map(function(g,i){
      return '<figure class="gi gi'+i+'"><img loading="lazy" src="'+IMG+g+'.jpg" alt="'+esc(T.galleryTitle)+' '+(i+1)+'"></figure>';
    }).join("");
    document.getElementById("faces").innerHTML = ["p01","p05","p04","p12","p18","p06"].filter(function(k){return PH[k]}).map(function(k){
      return '<img loading="lazy" src="'+pimg(PH[k])+'" alt="">';
    }).join("");
  }

  /* ---------- count-up ---------- */
  var counted = false;
  function countUp(){
    var els = document.querySelectorAll(".stat b");
    if (counted || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var io = new IntersectionObserver(function(entries){
      if (!entries.some(function(e){return e.isIntersecting})) return;
      counted = true; io.disconnect();
      var t0 = performance.now();
      (function step(t){
        var k = Math.min(1,(t-t0)/1600), e = 1-Math.pow(1-k,3);
        document.querySelectorAll(".stat b").forEach(function(b){ b.textContent = num(Math.round(+b.dataset.n*e)); });
        if (k<1) requestAnimationFrame(step);
      })(t0);
    },{threshold:.4});
    io.observe(document.getElementById("stats"));
  }

  /* ---------- memorial grid ---------- */
  function rows(){
    return PEOPLE.map(function(r){
      return {id:r[0],fa:r[1],en:r[2],age:r[3],city:r[4],date:r[5],mov:r[6],cat:r[7],g:r[8],tags:r[9],src:r[10]};
    });
  }
  var ALL = rows().sort(function(a,b){ return a.date<b.date?-1:a.date>b.date?1:0; });

  function match(p){
    if (state.mov!=="all" && String(p.mov)!==state.mov) return false;
    if (state.cat==="women" && p.g!=="f") return false;
    if (state.cat==="children" && !(p.age!=null && p.age<18)) return false;
    if (state.cat==="executed" && p.cat!=="executed") return false;
    if (state.cat==="suspicious" && p.cat!=="suspicious") return false;
    if (state.q){
      var c = CITIES[p.city]||{};
      var hay = norm(p.fa+" "+p.en+" "+(c.fa||"")+" "+(c.en||""));
      if (hay.indexOf(norm(state.q))<0) return false;
    }
    return true;
  }

  var FLAME = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c2.4 4 4.8 6.4 4.8 10.4a4.8 4.8 0 0 1-9.6 0C7.2 8.4 9.6 6 12 2z"/></svg>';

  function card(p,i){
    var c = CITIES[p.city]||{fa:p.city,en:p.city};
    var name = lang==="fa" ? p.fa : p.en, alt = lang==="fa" ? p.en : p.fa;
    var city = lang==="fa" ? c.fa : c.en;
    var age = p.age!=null ? T.age.replace("{n}",num(p.age)) : T.ageUnknown;
    var tags = p.tags.map(function(t){ return T.tags[t] ? "<span>"+esc(T.tags[t])+"</span>" : ""; }).join("");
    var src = SOURCES[p.src]||{name:"",url:"#"};
    var isLit = !!lit[p.id];
    var emb = '<div class="emb"><svg viewBox="0 0 64 64" aria-hidden="true"><path class="stem" d="M32 60V34"/><path class="petal" d="M18 14c4 6 8 8 14 8s10-2 14-8c2 14-4 24-14 24S16 28 18 14z"/></svg><span class="ini">'+esc(initials(name))+'</span></div>';
    var photo = PH[p.id] ? '<img loading="lazy" src="'+pimg(PH[p.id])+'" alt="'+esc(name)+'" onerror="this.outerHTML=this.parentNode.dataset.emb">' : emb;
    var bio = '<a class="bio" href="person.html?id='+p.id+'">'+esc(T.bio)+' →</a>';
    return '<article class="card '+p.cat+(isLit?" lit":"")+'" style="animation-delay:'+Math.min(i*20,400)+'ms" data-id="'+p.id+'">'+
      '<div class="ph" data-emb="'+esc(emb)+'">'+photo+'<div class="cat">'+esc(T.cat[p.cat])+'</div></div>'+
      '<div class="body">'+
      '<h3 lang="'+(lang==="fa"?"fa":"en")+'">'+esc(name)+'</h3>'+
      '<div class="alt" lang="'+(lang==="fa"?"en":"fa")+'" dir="auto">'+esc(alt)+'</div>'+
      '<div class="meta"><span>'+esc(age)+' · '+esc(city)+'</span><span class="date">'+esc(fmtDate(p.date))+'</span></div>'+
      (tags?'<div class="tags">'+tags+'</div>':'')+bio+
      '</div>'+
      '<footer><a href="'+esc(src.url)+'" target="_blank" rel="noopener" title="'+esc(src.name)+'">'+esc(T.source)+' · '+esc(src.name.split(' — ')[0])+'</a>'+
      '<button type="button" class="light" aria-pressed="'+isLit+'">'+FLAME+'<span>'+esc(isLit?T.candleLit:T.candle)+'</span></button></footer>'+
    '</article>';
  }
  function initials(n){
    n = String(n).replace(/\(.*?\)/g," ").replace(/^(سید|Seyed)\s+/,"").trim().split(/\s+/);
    var a = n[0]||"", b = n.length>1 ? n[n.length-1] : "";
    return lang==="fa" ? (a.charAt(0)+"."+b.charAt(0)) : (a.charAt(0)+b.charAt(0)).toUpperCase();
  }

  /* ---------- living ribbon of names ---------- */
  function renderRibbon(){
    var r1 = document.querySelector(".ribbon-track.r1"), r2 = document.querySelector(".ribbon-track.r2");
    if (!r1 || !r2) return;
    var lat = ALL.map(function(p){ return '<span>'+esc(p.en)+'</span>'; }).join("");
    var fa = ALL.slice().reverse().map(function(p){ return '<span dir="rtl">'+esc(p.fa)+'</span>'; }).join("");
    r1.innerHTML = lat + lat; r2.innerHTML = fa + fa;
  }

  function renderGrid(){
    var list = ALL.filter(match);
    var g = document.getElementById("grid");
    g.innerHTML = list.length ? list.map(card).join("") : '<p class="empty">'+esc(T.none)+'</p>';
    document.getElementById("count").textContent = T.shown.replace("{n}", num(list.length));
  }

  /* ---------- events ---------- */
  document.addEventListener("click",function(e){
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.v){ var f=b.parentNode; f.classList.add("on");
      b.outerHTML='<div class="vframe"><iframe src="https://www.youtube-nocookie.com/embed/'+b.dataset.v+'?autoplay=1&rel=0" title="video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>'; return; }
    if (b.dataset.l){ lang=b.dataset.l; T=I18N[lang]; store.set("wlf_lang",lang); renderStatic(); return; }
    if (b.dataset.mov){ state.mov=b.dataset.mov; document.querySelectorAll("#movChips button").forEach(function(x){x.setAttribute("aria-pressed",x===b)}); renderGrid(); return; }
    if (b.dataset.cat){ state.cat = state.cat===b.dataset.cat?null:b.dataset.cat;
      document.querySelectorAll("#catChips button").forEach(function(x){x.setAttribute("aria-pressed",x.dataset.cat===state.cat)}); renderGrid(); return; }
    if (b.classList.contains("light")){
      var c = b.closest(".card"), id = c.dataset.id;
      if (lit[id]) delete lit[id]; else lit[id]=1;
      store.set("wlf_candles",JSON.stringify(lit));
      var on = !!lit[id];
      c.classList.toggle("lit",on); b.setAttribute("aria-pressed",on);
      b.querySelector("span").textContent = on?T.candleLit:T.candle;
    }
  });
  var qt;
  document.getElementById("q").addEventListener("input",function(e){
    clearTimeout(qt); qt=setTimeout(function(){ state.q=e.target.value.trim(); renderGrid(); },120);
  });

  /* ---------- embers ---------- */
  function embers(){
    var cv = document.getElementById("embers"); if (!cv || !cv.getContext) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var ctx = cv.getContext("2d"), W, H, dpr = Math.min(window.devicePixelRatio||1,2), P=[];
    function size(){ W=cv.offsetWidth; H=cv.offsetHeight; cv.width=W*dpr; cv.height=H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); }
    function spawn(y){ return {x:Math.random()*W, y:y!=null?y:H+10, r:Math.random()*1.8+.4, vy:-(Math.random()*.5+.15), vx:(Math.random()-.5)*.25, a:Math.random()*.6+.25, w:Math.random()*6.28}; }
    size(); window.addEventListener("resize",size);
    var count = Math.round(Math.min(70, W/18));
    for (var i=0;i<count;i++) P.push(spawn(Math.random()*H));
    var visible = true;
    if ("IntersectionObserver" in window) new IntersectionObserver(function(e){visible=e[0].isIntersecting}).observe(cv);
    (function loop(){
      if (visible){
        ctx.clearRect(0,0,W,H);
        P.forEach(function(p,i){
          p.w+=.02; p.x+=p.vx+Math.sin(p.w)*.2; p.y+=p.vy;
          if (p.y<-10) P[i]=spawn();
          var g = ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*4);
          g.addColorStop(0,"rgba(255,214,140,"+p.a+")"); g.addColorStop(1,"rgba(232,120,40,0)");
          ctx.fillStyle=g; ctx.beginPath(); ctx.arc(p.x,p.y,p.r*4,0,6.283); ctx.fill();
        });
      }
      requestAnimationFrame(loop);
    })();
  }

  lang = pick(); T = I18N[lang];
  renderStatic();
  embers();
})();
