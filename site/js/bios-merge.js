/* js/bios-merge.js — Merge long bios into PERSONS safely (no breaking changes) */
(function(){
  function mergeBios(){
    if (!window.PERSONS || !Array.isArray(window.PERSONS) || !window.PERSONS.length) return;
    if (!window.BIOS) return;
    var map = Object.create(null);
    window.PERSONS.forEach(function(p){ if (p && p.id) map[p.id] = p; });
    Object.keys(window.BIOS).forEach(function(id){
      var p = map[id], b = window.BIOS[id];
      if (!p || !b) return;
      p.bio = p.bio || {};
      ['fa','en','fr','de'].forEach(function(lang){
        if (b[lang]) p.bio[lang] = b[lang];
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mergeBios);
  } else {
    mergeBios();
  }
})();
