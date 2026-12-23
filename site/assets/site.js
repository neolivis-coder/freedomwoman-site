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
    addEventListener("claude:export", (e) => e.detail?.setRows?.("#wall", cards.filter((c) => !c.hidden).map((c) => ({ name: c.querySelector("h3").textContent, details: c.querySelector(".meta").textContent }))));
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
  if ("serviceWorker" in navigator && location.protocol === "https:" && !location.hostname.endsWith("claude.ai") && !location.hostname.includes("claudeusercontent")) {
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
  // view counter (abacus: a counter only, no cookies); counted once per browser session
  const vb = $("[data-views]");
  if (vb && window.fetch) {
    let seen = false;
    try { seen = sessionStorage.getItem("wlf-seen") === "1"; sessionStorage.setItem("wlf-seen", "1"); } catch (e) {}
    const base = "https://abacus.jasoncameron.dev/";
    fetch(base + (seen ? "get" : "hit") + "/freedomwoman-neocities/views").then((r) => r.json()).then((j) => {
      if (typeof j.value === "number") { vb.textContent = j.value.toLocaleString(document.documentElement.lang === "fa" ? "fa-IR" : document.documentElement.lang); vb.closest(".views").hidden = false; }
    }).catch(() => {});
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
