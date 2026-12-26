/* Woman · Life · Freedom — small progressive enhancements. Every page works without this file. */
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} }
  };
  const lang = document.body.dataset.lang;
  const fmt = (n) => new Intl.NumberFormat(lang === "fa" ? "fa-IR" : lang).format(n);

  const toast = (msg) => {
    const t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("on");
    clearTimeout(toast.h);
    toast.h = setTimeout(() => t.classList.remove("on"), 2200);
  };

  // drop photos that fail to load (the initials underneath stay visible)
  document.addEventListener("error", (e) => { const t = e.target; if (t.tagName === "IMG" && t.classList.contains("ph")) { const f = t.closest(".pfig"); (f || t).remove(); } if (t.tagName === "IMG" && t.classList.contains("pi")) { const pl = t.closest(".plate"); if (pl) pl.classList.remove("has-img"); t.remove(); } }, true);

  // theme
  $("#theme")?.addEventListener("click", () => {
    const root = document.documentElement;
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    store.set("wlf-theme", root.dataset.theme);
  });

  // mobile menu
  const menu = $("#menu");
  menu?.addEventListener("click", () => {
    const nav = $("#nav");
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", open);
  });

  // remember language choice
  $$(".langs a").forEach((a) => a.addEventListener("click", () => store.set("wlf-lang", a.hreflang)));

  // chip groups: one pressed at a time
  const pressGroup = (btn) => {
    $$("button.chip", btn.parentElement).forEach((b) => b.setAttribute("aria-pressed", b === btn));
  };

  // home: filter latest news by category
  const latest = $("#latest");
  $$("[data-f]").forEach((b) => b.addEventListener("click", () => {
    pressGroup(b);
    $$(".card", latest).forEach((c) => { c.hidden = b.dataset.f !== "*" && c.dataset.cat !== b.dataset.f; });
  }));

  // calendar page filter
  $$("[data-c]").forEach((b) => b.addEventListener("click", () => {
    pressGroup(b);
    $$(".calgrid > section").forEach((s) => { s.hidden = b.dataset.c !== "*" && s.dataset.kind !== b.dataset.c; });
  }));

  // text normalisation for Persian / Arabic / Latin search
  const norm = (s) => String(s || "")
    .normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[أإآ]/g, "ا").replace(/ؤ/g, "و").replace(/ة/g, "ه")
    .replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
    .replace(/[\u200c\u200d]/g, " ").replace(/[-‐–—_.,،؛:()«»"'’]/g, " ")
    .toLowerCase().replace(/\s+/g, " ").trim();
  const tight = (s) => s.replace(/ /g, "");
  const hit = (hay, q) => { const h = norm(hay); return h.includes(q) || tight(h).includes(tight(q)); };

  // memorial wall: filters + search
  const wall = $("#wall");
  if (wall) {
    const cards = $$(".pc", wall);
    const input = $("#mq");
    const count = $("#mcount");
    let filter = "*";
    const apply = () => {
      const q = norm(input.value);
      let n = 0;
      cards.forEach((c) => {
        const [k, v] = filter.split(":");
        const ok = (filter === "*" || c.dataset[k] === v) && (!q || hit(c.dataset.k + " " + c.textContent, q));
        c.hidden = !ok;
        if (ok) n++;
      });
      count.textContent = count.dataset.tpl.replace("{n}", fmt(n));
      $("#mnone").hidden = n > 0;
    };
    $$("[data-m]").forEach((b) => b.addEventListener("click", () => { pressGroup(b); filter = b.dataset.m; apply(); }));
    input.addEventListener("input", apply);
  }

  // search page
  const sform = $("#sform");
  if (sform) {
    const input = $("#sq");
    const out = $("#sres");
    const count = $("#scount");
    const types = Object.fromEntries($$("#stypes span", $("#stypes").content).map((s) => [s.dataset.k, s.textContent]));
    let data = null;
    const base = document.body.dataset.search.replace(/search\.json$/, "");
    const run = () => {
      const q = norm(input.value);
      out.replaceChildren();
      if (!q || !data) { count.textContent = ""; return; }
      const found = data.filter((d) => hit(`${d.t} ${d.s} ${d.x}`, q)).slice(0, 60);
      count.textContent = found.length ? count.dataset.tpl.replace("{n}", fmt(found.length)) : count.dataset.none;
      for (const d of found) {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = base + d.u;
        a.textContent = d.t;
        const small = document.createElement("small");
        small.textContent = `${types[d.k] || ""} · ${d.s}`;
        li.append(a, small);
        out.append(li);
      }
    };
    fetch(document.body.dataset.search).then((r) => r.json()).then((j) => { data = j; run(); }).catch(() => {});
    const q0 = new URLSearchParams(location.search).get("q");
    if (q0) input.value = q0;
    input.addEventListener("input", run);
    sform.addEventListener("submit", (e) => { e.preventDefault(); run(); });
  }

  // copy link
  $$("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(location.href); toast(b.dataset.ok); } catch {}
  }));

  // PWA: service worker (skipped where not allowed) + install offer on first visit
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register(document.body.dataset.root + "sw.js").catch(() => {});
  }
  let deferred = null;
  addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferred = e;
    if (store.get("wlf-install") !== "no") $("#inst").hidden = false;
  });
  $("#inst-ok")?.addEventListener("click", async () => { $("#inst").hidden = true; if (deferred) { deferred.prompt(); deferred = null; } });
  $("#inst-no")?.addEventListener("click", () => { $("#inst").hidden = true; store.set("wlf-install", "no"); });
}
/* live headlines, view counter, click-to-play videos */
{
  const $ = (s, r = document) => r.querySelector(s);
  const live = $(".live[data-feeds]");
  if (live && window.fetch) {
    const list = $(".livelist", live);
    let feeds = [];
    try { feeds = JSON.parse(live.dataset.feeds); } catch (e) {}
    const lang = live.dataset.lang;
    const fmt = (d) => { try { return new Intl.DateTimeFormat(lang === "fa" ? "fa-IR" : lang, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(d); } catch (e) { return d.toISOString().slice(0, 16); } };
    const clean = (s) => { try { return (new DOMParser().parseFromString(String(s || ""), "text/html").body.textContent || "").trim(); } catch (e) { return ""; } };
    const load = async () => {
      const res = await Promise.allSettled(feeds.map(async ([name, url]) => {
        const r = await fetch("https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent(url));
        const j = await r.json();
        if (j.status !== "ok") throw new Error("feed");
        return (j.items || []).slice(0, 8).map((it) => ({ name, title: clean(it.title), link: it.link, d: new Date(String(it.pubDate).replace(" ", "T") + "Z") }));
      }));
      const items = res.filter((r) => r.status === "fulfilled").flatMap((r) => r.value)
        .filter((x) => x.title && /^https?:\/\//.test(x.link || "") && !isNaN(x.d))
        .sort((a, b) => b.d - a.d).slice(0, 10);
      if (!items.length) { if (!list.dataset.ok) list.innerHTML = `<li class="muted">${live.dataset.failed}</li>`; return; }
      list.textContent = "";
      for (const x of items) {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = x.link.replace(/^http:\/\//, "https://"); a.rel = "noopener nofollow"; a.target = "_blank"; a.textContent = x.title;
        const m = document.createElement("span"); m.className = "lm"; m.textContent = `${x.name} · ${fmt(x.d)}`;
        if (Date.now() - x.d < 6 * 3600e3) li.className = "fresh";
        li.append(a, m); list.append(li);
      }
      list.dataset.ok = "1";
    };
    load().catch(() => {});
    setInterval(() => { if (!document.hidden) load().catch(() => {}); }, 10 * 60e3);
  }
  // visit counts (abacus: plain counters, no cookies, no identifiers). Not counted with Do Not Track / Global Privacy Control.
  const vb = $("[data-views]"), panel = $("[data-visits]");
  if (window.fetch && (vb || panel)) {
    const quiet = navigator.globalPrivacyControl === true || navigator.doNotTrack === "1";
    const L = document.documentElement.lang || "en", loc = L === "fa" ? "fa-IR" : L === "ar" ? "ar-u-nu-latn" : L;
    const nf = (n) => n.toLocaleString(loc);
    const ss = { get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} } };
    // null = not available (never shown as 0)
    const call = (op, key) => fetch(`https://abacus.jasoncameron.dev/${quiet ? "get" : op}/freedomwoman-neocities/${key}`)
      .then((r) => (r.status === 404 ? { value: 0 } : r.json())).then((j) => (typeof j.value === "number" ? j.value : null)).catch(() => null);
    const day = (back = 0) => new Date(Date.now() - back * 864e5).toISOString().slice(0, 10);
    const show = (k, n) => { const el = panel && $(`[data-v="${k}"]`, panel); if (el) el.textContent = n === null ? "—" : nf(n); };
    const footer = (n) => { if (vb && n !== null) { vb.textContent = nf(n); vb.closest(".views").hidden = false; } };
    const bars = (k, rows) => {
      const ul = panel && $(`[data-v="${k}"]`, panel);
      if (!ul) return;
      const ok = rows.filter((r) => r[1] !== null), top = Math.max(1, ...ok.map((r) => r[1]));
      ul.textContent = "";
      for (const [name, n] of ok) {
        const li = document.createElement("li"), a = document.createElement("span"), i = document.createElement("i"), b = document.createElement("b");
        a.textContent = name; b.textContent = nf(n); i.style.setProperty("--w", `${Math.round((n / top) * 100)}%`);
        li.append(a, i, b); ul.append(li);
      }
    };
    const fresh = ss.get("wlf-seen") !== "1", newDay = ss.get("wlf-day") !== day();
    ss.set("wlf-seen", "1"); ss.set("wlf-day", day());
    const refresh = (first) => Promise.all([call(first && fresh ? "hit" : "get", "views"), first && newDay ? call("hit", "day-" + day()) : panel ? call("get", "day-" + day()) : null])
      .then(([total, today]) => { footer(total); show("total", total); show("today", today); return today; });
    const langHit = newDay ? call("hit", "lang-" + L) : Promise.resolve();
    const started = refresh(true);
    if (panel) {
      const START = "2026-12-26", df = (iso) => new Intl.DateTimeFormat(loc, { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(iso + "T12:00:00Z"));
      call("get", "day-" + day(1)).then((y) => show("yesterday", day(1) < START ? null : y));
      if ($('[data-v="week"]', panel)) {
        const past = [6, 5, 4, 3, 2, 1].map((n) => day(n)).filter((d) => d >= START);
        Promise.all([Promise.all(past.map((d) => call("get", "day-" + d))), started]).then(([v, today]) => bars("week", [...past.map((d, i) => [df(d), v[i]]), [df(day()), today]]));
        const names = { fa: "فارسی", ar: "العربية", en: "English", fr: "Français", de: "Deutsch" };
        langHit.then(() => Promise.all(Object.keys(names).map((k) => call("get", "lang-" + k)))).then((v) => bars("langs", Object.keys(names).map((k, i) => [names[k], v[i]]).sort((a, b) => b[1] - a[1])));
      }
    }
    // people online: every open, visible page adds 1 to one shared counter each 30 s; the growth between two of our own beats is the number of people here
    const GAP = 3e4;
    let last = null, timer = 0;
    try { last = JSON.parse(ss.get("wlf-beat")); } catch (e) {}
    const plan = (ms) => { clearTimeout(timer); timer = setTimeout(beat, ms); };
    async function beat() {
      if (document.hidden) return;
      const v = await call("hit", "beat"), t = Date.now();
      if (v === null) { if (!last) show("online", null); return plan(GAP * 2); }
      const gap = last ? t - last.t : 0;
      let n = last ? last.n : null;
      if (gap > GAP * 0.6 && gap < GAP * 2) n = Math.max(quiet ? 0 : 1, Math.round(((v - last.v) * GAP) / gap));
      else if (gap >= GAP * 2) n = null;
      last = { t, v, n }; ss.set("wlf-beat", JSON.stringify(last));
      if (n !== null) show("online", n);
      if (panel && gap) refresh(false);
      plan(GAP);
    }
    const resume = () => { const age = last ? Date.now() - last.t : Infinity; if (last && last.n !== null && age < GAP * 2) show("online", last.n); plan(age < GAP ? GAP - age : 0); };
    document.addEventListener("visibilitychange", () => (document.hidden ? clearTimeout(timer) : resume()));
    if (!document.hidden) resume();
  }
  // videos: load the player only when the visitor asks for it (youtube-nocookie)
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest(".vplate[data-yt]");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const id = a.dataset.yt;
    if (!/^[\w-]{6,20}$/.test(id)) return;
    e.preventDefault();
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
    f.title = a.dataset.title || "video";
    f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true; f.referrerPolicy = "strict-origin-when-cross-origin"; f.className = "vframe";
    a.replaceWith(f);
  });
}
/* design refresh (Dec 2026): dates, urgency expiry, single-source marks, stale reviews, header tools, chip counts, case filters, calendar */
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const lang = document.body.dataset.lang || document.documentElement.lang || "en";
  const S = {
    fa: { share: "اشتراک‌گذاری", lite: "حالت کم‌حجم (بدون تصویر)", rss: "خوراک RSS", stale: "نیاز به بررسی دوباره", search: "جست‌وجوی نام (فارسی یا لاتین)", all: "همه", count: "{n} پرونده", none: "پرونده‌ای پیدا نشد.", copied: "پیوند کپی شد", prev: "ماه قبل", next: "ماه بعد", ss: ["تک‌منبعی"] },
    ar: { share: "مشاركة", lite: "وضع البيانات المنخفضة (بلا صور)", rss: "خلاصة RSS", stale: "تحتاج إلى مراجعة جديدة", search: "ابحث بالاسم", all: "الكل", count: "{n} ملف", none: "لا توجد نتائج.", copied: "تم نسخ الرابط", prev: "الشهر السابق", next: "الشهر التالي", ss: ["مصدر واحد"] },
    en: { share: "Share", lite: "Low-data mode (no images)", rss: "RSS feed", stale: "Review overdue", search: "Search by name", all: "All", count: "{n} cases", none: "No case found.", copied: "Link copied", prev: "Previous month", next: "Next month", ss: ["Single source"] },
    fr: { share: "Partager", lite: "Mode allégé (sans images)", rss: "Flux RSS", stale: "Vérification à renouveler", search: "Rechercher un nom", all: "Tous", count: "{n} dossiers", none: "Aucun dossier trouvé.", copied: "Lien copié", prev: "Mois précédent", next: "Mois suivant", ss: ["Source unique"] },
    de: { share: "Teilen", lite: "Datensparmodus (ohne Bilder)", rss: "RSS-Feed", stale: "Prüfung überfällig", search: "Nach Namen suchen", all: "Alle", count: "{n} Fälle", none: "Kein Fall gefunden.", copied: "Link kopiert", prev: "Voriger Monat", next: "Nächster Monat", ss: ["Einzelquelle"] }
  };
  const t = S[lang] || S.en;
  const loc = lang === "fa" ? "fa-IR" : lang === "ar" ? "ar-u-nu-latn" : lang;
  const DAY = 864e5, now = Date.now();
  const parse = (s) => { const d = new Date(String(s).slice(0, 10) + "T12:00:00Z"); return isNaN(d) ? null : d; };
  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
  const fmt = (o, d, l = loc) => { try { return new Intl.DateTimeFormat(l, o).format(d); } catch { return ""; } };

  // today's date in the top strip (Persian calendar + Gregorian for fa)
  const td = $("[data-today]");
  if (td) {
    const d = new Date();
    let s = fmt({ weekday: "long", day: "numeric", month: "long", year: "numeric" }, d);
    if (lang === "fa") { try { const o = {}; new Intl.DateTimeFormat("fa-IR", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).formatToParts(d).forEach((p) => { o[p.type] = p.value; }); s = `${o.weekday} ${o.day} ${o.month} ${o.year}`; } catch {} }
    if (lang === "fa") s += " · " + fmt({ day: "numeric", month: "long", year: "numeric" }, d, "fa-IR-u-ca-gregory");
    td.textContent = s;
  }

  // "urgent" expires after 7 days
  $$(".urg").forEach((u) => { const c = u.closest("article, li"); const tm = c && $("time[datetime]", c); const d = tm && parse(tm.getAttribute("datetime")); if (d && now - d > 7 * DAY) u.remove(); });

  // single-source items look different from confirmed ones
  const markSS = (root = document) => $$(".meta span", root).forEach((s) => { if (t.ss.includes(s.textContent.trim())) { s.classList.add("ss"); s.closest(".card")?.classList.add("is-ss"); } });
  markSS();

  // Persian pages: show the Gregorian date next to the Jalali one
  if (lang === "fa") $$("time[datetime]").forEach((tm) => {
    if ($(".g", tm) || tm.closest(".days, .ticker")) return;
    const d = parse(tm.getAttribute("datetime"));
    if (!d || !/[۰-۹]/.test(tm.textContent)) return;
    const g = document.createElement("span"); g.className = "g"; g.textContent = " (" + fmt({ day: "numeric", month: "long", year: "numeric" }, d, "fa-IR-u-ca-gregory") + ")";
    tm.append(g);
  });

  // reviews older than 45 days are highlighted
  $$(".crow small time[datetime], [data-reviewed]").forEach((el) => {
    const d = parse(el.getAttribute("datetime") || el.dataset.reviewed);
    if (d && now - d > 45 * DAY) { el.classList.add("stale"); el.dataset.stale = t.stale; }
  });

  // header tools: share, low-data mode, RSS
  const bar = $(".top .bar"), theme = $("#theme");
  if (bar && theme) {
    const ico = (p) => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
    const rssHref = $$(".foot a").find((a) => /feed\.xml$/.test(a.getAttribute("href")))?.getAttribute("href");
    const wrap = document.createElement("div"); wrap.className = "tools";
    wrap.innerHTML =
      (rssHref ? `<a class="ico" href="${rssHref}" title="${t.rss}" aria-label="${t.rss}">${ico('<path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1"/>')}</a>` : "") +
      `<button class="ico" type="button" id="share" title="${t.share}" aria-label="${t.share}">${ico('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>')}</button>` +
      `<button class="ico" type="button" id="lite" title="${t.lite}" aria-label="${t.lite}" aria-pressed="false">${ico('<path d="M2 2l20 20"/><path d="M10.4 10.4A2 2 0 0 0 13.6 13.6"/><path d="M21 15V5a2 2 0 0 0-2-2H9"/><path d="M3 7v12a2 2 0 0 0 2 2h12"/>')}</button>`;
    theme.before(wrap); wrap.append(theme);
    $("#share").addEventListener("click", async () => {
      try { if (navigator.share) { await navigator.share({ title: document.title, url: location.href }); return; } await navigator.clipboard.writeText(location.href); const to = $("#toast"); if (to) { to.textContent = t.copied; to.classList.add("on"); setTimeout(() => to.classList.remove("on"), 2200); } } catch {}
    });
    const lite = $("#lite");
    const setLite = (on) => { document.documentElement.classList.toggle("lite", on); lite.setAttribute("aria-pressed", on); store.set("wlf-lite", on ? "1" : "0"); };
    const auto = navigator.connection && (navigator.connection.saveData || /2g/.test(navigator.connection.effectiveType || ""));
    if (store.get("wlf-lite") === "1" || (store.get("wlf-lite") === null && auto)) setLite(true);
    lite.addEventListener("click", () => setLite(!document.documentElement.classList.contains("lite")));
    const hh = () => document.documentElement.style.setProperty("--hh", ($(".top")?.offsetHeight || 64) + "px");
    hh(); addEventListener("resize", hh);
  }

  // urgent zone list always mirrors the newest news cards
  const ul = $("#ulist"), latest = $("#latest");
  if (ul && latest) {
    const leadHref = $(".z-red .card.lead h3 a")?.getAttribute("href");
    const items = $$(".card", latest).filter((c) => $("h3 a", c)?.getAttribute("href") !== leadHref).slice(0, 4);
    if (items.length) {
      ul.replaceChildren(...items.map((c) => {
        const a = $("h3 a", c), li = document.createElement("li"), div = document.createElement("div");
        const link = document.createElement("a"); link.className = "t"; link.href = a.getAttribute("href"); link.textContent = a.textContent;
        div.append(link); const m = $(".meta", c); if (m) div.append(m.cloneNode(true));
        const cov = document.createElement("a"); cov.className = "cover"; cov.href = link.href; cov.tabIndex = -1; cov.setAttribute("aria-hidden", "true");
        const pl = $(".plate", c); if (pl) cov.append(pl.cloneNode(true));
        li.append(div, cov); return li;
      }));
    }
  }

  // chip navigation: sticky + number of items per category
  const counts = {};
  $$(".chips").forEach((g) => { if ($("a.chip, button.chip[data-f]", g)) g.classList.add("stick"); });
  $$("button.chip[data-f]").forEach((b) => {
    const n = b.dataset.f === "*" ? $$("#latest .card").length : $$(`#latest .card[data-cat="${b.dataset.f}"]`).length;
    const s = document.createElement("span"); s.className = "n"; s.textContent = n.toLocaleString(loc); b.append(s);
  });
  const catChips = $$(".chips a.chip").filter((a) => /(^|\/)(category\/)?[a-z-]+\.html$/.test(a.getAttribute("href")));
  if (catChips.length && document.body.dataset.search) {
    fetch(document.body.dataset.search).then((r) => r.json()).then((data) => {
      data.filter((d) => d.k === "news").forEach((d) => { counts[d.x] = (counts[d.x] || 0) + 1; });
      catChips.forEach((a) => { const n = counts[a.textContent.trim()] || 0; const s = document.createElement("span"); s.className = "n"; s.textContent = n.toLocaleString(loc); a.append(s); if (!n) a.classList.add("zero"); });
    }).catch(() => {});
  }

  // cases page: search + status filter
  const cgrid = $(".grid3:has(> .case)");
  if (cgrid) {
    const cases = $$(".case", cgrid);
    const norm = (s) => String(s || "").normalize("NFKD").replace(/[\u0300-\u036f\u064B-\u065F\u0670\u0640]/g, "").replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[\u200c\u200d]/g, " ").toLowerCase().replace(/\s+/g, " ").trim();
    const statuses = [...new Set(cases.map((c) => $(".badge", c)?.textContent.trim()).filter(Boolean))];
    const tools = document.createElement("div"); tools.className = "ctools";
    tools.innerHTML = `<label class="vh" for="cq">${t.search}</label><input id="cq" type="search" placeholder="${t.search}" autocomplete="off"><div class="chips" role="group"></div><span class="ccount" aria-live="polite"></span>`;
    const chips = $(".chips", tools);
    let st = "*";
    const apply = () => {
      const q = norm($("#cq", tools).value); let n = 0;
      cases.forEach((c) => { const ok = (st === "*" || $(".badge", c)?.textContent.trim() === st) && (!q || norm(c.textContent).includes(q)); c.hidden = !ok; if (ok) n++; });
      $(".ccount", tools).textContent = n ? t.count.replace("{n}", n.toLocaleString(loc)) : t.none;
    };
    ["*", ...statuses].forEach((s, i) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.setAttribute("aria-pressed", i === 0);
      b.textContent = s === "*" ? t.all : s;
      const n = document.createElement("span"); n.className = "n"; n.textContent = (s === "*" ? cases.length : cases.filter((c) => $(".badge", c)?.textContent.trim() === s).length).toLocaleString(loc); b.append(n);
      b.addEventListener("click", () => { $$("button", chips).forEach((x) => x.setAttribute("aria-pressed", x === b)); st = s; apply(); });
      chips.append(b);
    });
    cgrid.before(tools); $("#cq", tools).addEventListener("input", apply); apply();
  }

  // calendar: one row per day (names grouped), anchors for the month view
  $$("ul.alist").forEach((list) => {
    let prev = null;
    $$(":scope > li", list).forEach((li) => {
      const tm = $(":scope > time", li); if (!tm) return;
      const dt = tm.getAttribute("datetime");
      const rest = [...li.childNodes].filter((n) => n !== tm);
      if (prev && prev.dt === dt) { prev.who.append(...rest); li.remove(); prev.n++; prev.badge.textContent = "× " + prev.n.toLocaleString(loc); prev.badge.hidden = false; return; }
      const who = document.createElement("div"); who.className = "who"; who.append(...rest); li.append(who);
      if (!li.id && !document.getElementById("d-" + dt)) li.id = "d-" + dt;
      const badge = document.createElement("span"); badge.className = "n"; badge.hidden = true; tm.append(badge);
      prev = { dt, who, n: 1, badge };
    });
  });

  // month view (Jalali on Persian pages), with previous / next
  const events = {};
  $$("ul.alist > li > time[datetime], .tl time[datetime]").forEach((tm) => {
    const dt = tm.getAttribute("datetime").slice(0, 10);
    const label = tm.parentElement.querySelector(".who, span")?.textContent.trim() || "";
    (events[dt] = events[dt] || []).push(label);
  });
  const persian = lang === "fa";
  const cal = persian ? "fa-IR-u-ca-persian-nu-arabext" : loc;
  const parts = (d) => { const o = {}; try { new Intl.DateTimeFormat(persian ? "en-u-ca-persian" : "en", { year: "numeric", month: "numeric", day: "numeric", timeZone: "UTC" }).formatToParts(d).forEach((p) => { o[p.type] = +p.value; }); } catch {} return o; };
  const iso = (d) => d.toISOString().slice(0, 10);
  const startDow = persian || lang === "ar" ? 6 : 1;
  const rtl = document.documentElement.dir === "rtl" || lang === "fa" || lang === "ar";
  const buildMonth = (host, anchorBase) => {
    const _t = new Date(); let ref = new Date(Date.UTC(_t.getFullYear(), _t.getMonth(), _t.getDate(), 12));
    const render = () => {
      const p0 = parts(ref);
      let first = new Date(ref); while (parts(new Date(first - DAY)).month === p0.month) first = new Date(first - DAY);
      const days = []; let d = new Date(first); while (parts(d).month === p0.month) { days.push(new Date(d)); d = new Date(+d + DAY); }
      const title = fmt({ month: "long", year: "numeric", timeZone: "UTC" }, first, cal);
      const wk = []; for (let i = 0; i < 7; i++) { const x = new Date(Date.UTC(2024, 0, 7 + ((startDow + i) % 7), 12)); wk.push(fmt({ weekday: "narrow" }, x, cal)); }
      const pad = (first.getUTCDay() - startDow + 7) % 7;
      const _n = new Date(), todayIso = `${_n.getFullYear()}-${String(_n.getMonth() + 1).padStart(2, "0")}-${String(_n.getDate()).padStart(2, "0")}`;
      host.innerHTML = `<div class="mnav"><button type="button" class="ico" data-mv="-1" aria-label="${t.prev}">${rtl ? "›" : "‹"}</button><p class="mtitle">${title}</p><button type="button" class="ico" data-mv="1" aria-label="${t.next}">${rtl ? "‹" : "›"}</button></div><div class="wk">${wk.map((w) => `<span>${w}</span>`).join("")}</div><div class="days">${"<span></span>".repeat(pad)}${days.map((x) => { const k = iso(x), ev = events[k], n = fmt({ day: "numeric", timeZone: "UTC" }, x, cal), cls = (ev ? "mk" : "") + (k === todayIso ? " today" : ""); return ev ? `<a class="${cls}" href="${anchorBase}#d-${k}" title="${ev.join(" · ").replace(/"/g, "&quot;")}">${n}</a>` : `<span class="${cls}">${n}</span>`; }).join("")}</div>`;
      $$("[data-mv]", host).forEach((b) => b.addEventListener("click", () => { const p = parts(ref); let x = new Date(ref); const dir = +b.dataset.mv; while (parts(x).month === p.month) x = new Date(+x + dir * DAY); ref = x; render(); }));
    };
    render();
  };
  const homeGrid = $(".mgrid");
  if (homeGrid) buildMonth(homeGrid, (document.body.dataset.search || "").replace(/search\.json$/, "") + "calendar.html");
  const calgrid = $(".calgrid");
  if (calgrid && !homeGrid) { const box = document.createElement("section"); box.className = "mgrid mbox"; box.dataset.kind = "anniv"; calgrid.prepend(box); buildMonth(box, ""); }
}
/* menu: add the "figures" page next to the calendar on every page */
{
  const nav = document.getElementById("nav");
  const lang = document.body.dataset.lang;
  const L = { fa: "آمار", ar: "الإحصاءات", en: "Figures", fr: "Chiffres", de: "Zahlen" }[lang];
  const cal = nav && [...nav.querySelectorAll("a")].find((a) => /(^|\/)calendar\.html$/.test(a.getAttribute("href")));
  if (L && cal && ![...nav.querySelectorAll("a")].some((a) => /stats\.html$/.test(a.getAttribute("href")))) {
    const a = document.createElement("a"); a.href = cal.getAttribute("href").replace(/calendar\.html$/, "stats.html"); a.textContent = L; cal.after(a);
  }
}
