// Simple local comments module (per-page, per-key) — LocalStorage based
// Anti-spam minimal: length check + cooldown 10s
(function(global){
  function now(){ return Date.now(); }
  function read(key){
    try{ return JSON.parse(localStorage.getItem(key) || "[]"); }catch(e){ return []; }
  }
  function write(key, arr){
    try{ localStorage.setItem(key, JSON.stringify(arr)); }catch(e){}
  }

  function sanitize(s){
    // basic sanitization: strip control chars
    return String(s||"").replace(/[\u0000-\u001F\u007F]/g, "").trim();
  }

  function create(key){
    const state = { key, cooldownKey: key+":cd", coolMs: 10000 };

    function getCooldown(){
      const t = Number(localStorage.getItem(state.cooldownKey) || 0);
      const left = t - now();
      return left>0 ? left : 0;
    }
    function setCooldown(){ localStorage.setItem(state.cooldownKey, String(now() + state.coolMs)); }

    function renderList(listEl){
      const items = read(state.key);
      listEl.innerHTML = "";
      if(!items.length){
        const p = document.createElement("p");
        p.className = "muted small";
        p.textContent = "هنوز نظری ثبت نشده است.";
        listEl.appendChild(p);
        return;
      }
      items.forEach(it=>{
        const div = document.createElement("div");
        div.className = "comment";
        const meta = document.createElement("div");
        meta.className = "comment__meta";
        const who = it.name ? it.name : "ناشناس";
        const where = it.city ? (" • " + it.city) : "";
        const when = new Date(it.ts).toLocaleString();
        meta.textContent = `${who}${where} — ${when}`;
        const body = document.createElement("div");
        body.className = "comment__body";
        body.textContent = it.text;
        div.appendChild(meta); div.appendChild(body);
        listEl.appendChild(div);
      });
    }

    function mount({ listEl, formEl, nameEl, cityEl, textEl, msgEl, clearEl }){
      if(!listEl || !formEl || !textEl) return;
      renderList(listEl);

      formEl.addEventListener("submit", (e)=>{
        e.preventDefault();
        const left = getCooldown();
        if(left>0){
          if(msgEl) msgEl.textContent = `لطفاً ${Math.ceil(left/1000)} ثانیه صبر کنید.`;
          return;
        }
        const name = sanitize(nameEl?.value);
        const city = sanitize(cityEl?.value);
        const text = sanitize(textEl.value);
        if(text.length < 5){
          if(msgEl) msgEl.textContent = "متن نظر خیلی کوتاه است.";
          return;
        }
        const items = read(state.key);
        items.unshift({ name, city, text, ts: now() });
        write(state.key, items);
        setCooldown();
        textEl.value = "";
        if(msgEl) msgEl.textContent = "نظر شما ثبت شد.";
        renderList(listEl);
      });

      clearEl?.addEventListener("click", ()=>{
        write(state.key, []);
        if(msgEl) msgEl.textContent = "همهٔ نظرات این صفحه (روی این دستگاه) پاک شد.";
        renderList(listEl);
      });
    }

    return { mount };
  }

  global.Comments = { create };
})(window);
