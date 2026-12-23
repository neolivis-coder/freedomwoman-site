/* دربارهٔ طراح — About the designer */
(function(){
  "use strict";
  var D = {
    fa:{kicker:"دربارهٔ طراح", title:"ربابه", credit:"طراحی: ربابه",
      text:[
        "این یادمان را ربابه طراحی کرده است؛ زنی که خشونت سرکوب را با تن و جان خود چشیده و زخم روزهای خیابان هنوز با اوست.",
        "او از دل همان درد، راهی برای ایستادن ساخت: اینکه صدای زنانی باشد که نامشان نباید فراموش شود. ربابه این صفحه را برای زنان شجاع سرزمینش ایران ساخته، و برای همهٔ زنانی که در هر گوشهٔ جهان برای کرامت و آزادی ایستاده‌اند.",
        "برای او هر نام در این یادمان چراغی روشن است؛ و هر بازدید شما، شمعی کنار آن."
      ], sign:"زن، زندگی، آزادی"},
    en:{kicker:"About the designer", title:"Robabeh", credit:"Designed by Robabeh",
      text:[
        "This memorial was designed by Robabeh — a woman who has felt the violence of repression in her own body, and who still carries the wounds of those days in the streets.",
        "Out of that pain she found a way to stand: to be a voice for women whose names must never be forgotten. Robabeh made this page for the brave women of her homeland, Iran — and for every woman, anywhere in the world, who stands up for dignity and freedom.",
        "To her, every name in this memorial is a light that stays on — and every visit is a candle beside it."
      ], sign:"Woman, Life, Freedom"},
    fr:{kicker:"À propos de la créatrice", title:"Robabeh", credit:"Conception : Robabeh",
      text:[
        "Ce mémorial a été conçu par Robabeh — une femme qui a subi dans sa chair la violence de la répression, et qui porte encore les blessures de ces journées dans la rue.",
        "De cette douleur, elle a fait une manière de se tenir debout : être la voix de femmes dont les noms ne doivent jamais être oubliés. Robabeh a créé cette page pour les femmes courageuses de sa terre, l’Iran — et pour toutes celles qui, partout dans le monde, se lèvent pour la dignité et la liberté.",
        "Pour elle, chaque nom de ce mémorial est une lumière qui ne s’éteint pas — et chaque visite, une bougie à ses côtés."
      ], sign:"Femme, Vie, Liberté"},
    de:{kicker:"Über die Gestalterin", title:"Robabeh", credit:"Gestaltung: Robabeh",
      text:[
        "Diese Gedenkseite wurde von Robabeh gestaltet — einer Frau, die die Gewalt der Unterdrückung am eigenen Leib erfahren hat und die Wunden jener Tage auf der Strasse noch immer trägt.",
        "Aus diesem Schmerz hat sie einen Weg gefunden, aufrecht zu stehen: eine Stimme zu sein für Frauen, deren Namen nie vergessen werden dürfen. Robabeh hat diese Seite für die mutigen Frauen ihrer Heimat Iran geschaffen — und für alle Frauen auf der Welt, die für Würde und Freiheit einstehen.",
        "Für sie ist jeder Name auf dieser Seite ein Licht, das nicht erlischt — und jeder Besuch eine Kerze daneben."
      ], sign:"Frau, Leben, Freiheit"},
    it:{kicker:"La creatrice", title:"Robabeh", credit:"Design: Robabeh",
      text:[
        "Questo memoriale è stato ideato da Robabeh — una donna che ha subito sulla propria pelle la violenza della repressione e che porta ancora le ferite di quei giorni in strada.",
        "Da quel dolore ha trovato un modo per restare in piedi: essere la voce di donne i cui nomi non devono mai essere dimenticati. Robabeh ha creato questa pagina per le donne coraggiose della sua terra, l’Iran — e per tutte le donne che, ovunque nel mondo, si battono per la dignità e la libertà.",
        "Per lei ogni nome di questo memoriale è una luce che resta accesa — e ogni visita, una candela accanto."
      ], sign:"Donna, Vita, Libertà"}
  };
  var TULIP = '<svg viewBox="0 0 64 64" aria-hidden="true"><path class="stem" d="M32 60V34"/><path class="petal" d="M18 14c4 6 8 8 14 8s10-2 14-8c2 14-4 24-14 24S16 28 18 14z"/></svg>';
  function esc(s){ return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]}); }
  function render(){
    var l = document.documentElement.lang, t = D[l] || D.en;
    var sec = document.getElementById("designer");
    if (sec) sec.innerHTML =
      '<div class="wrap narrow ds">'+
        '<div class="ds-mark" aria-hidden="true">'+TULIP+'</div>'+
        '<p class="ds-kicker">'+esc(t.kicker)+'</p>'+
        '<h2 class="ds-name">'+esc(t.title)+'</h2>'+
        '<div class="ds-text">'+t.text.map(function(p){ return '<p>'+esc(p)+'</p>'; }).join("")+'</div>'+
        '<p class="ds-sign">'+esc(t.sign)+'</p>'+
      '</div>';
    document.querySelectorAll(".ds-credit").forEach(function(el){ el.textContent = t.credit; });
  }
  function init(){
    render();
    new MutationObserver(render).observe(document.documentElement, {attributes:true, attributeFilter:["lang"]});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
