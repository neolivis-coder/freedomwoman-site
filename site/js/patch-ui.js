/* patch-ui.js — تزریق خودکار لوگو/فاویکن و فوترِ جدید، بدون دستکاری فایل‌های قبلی */
(function(){
  function qs(s,c){ return (c||document).querySelector(s); }
  function qsa(s,c){ return Array.prototype.slice.call((c||document).querySelectorAll(s)); }

  document.addEventListener('DOMContentLoaded', function(){
    try{
      // 1) فاویکن: اگر نبود، اضافه کن
      var head = document.head || qs('head');
      if (head && !qs('link[rel="icon"]', head)) {
        var l = document.createElement('link');
        l.rel = 'icon'; l.type = 'image/jpeg';
        l.href = 'images/favicon.jpg?v='+(window.APP_VER||'v');
        head.appendChild(l);
      }
      if (head && !qs('link[rel="apple-touch-icon"]', head)) {
        var a = document.createElement('link');
        a.rel = 'apple-touch-icon';
        a.href = 'images/favicon.jpg?v='+(window.APP_VER||'v');
        head.appendChild(a);
      }

      // 2) لوگو: اگر داخل .brand نبود، اضافه کن
      var brand = qs('.brand');
      if (brand && !qs('img.brand-logo', brand)) {
        var img = document.createElement('img');
        img.className = 'brand-logo';
        img.alt = 'لوگو';
        img.src = 'images/logo.jpg?v='+(window.APP_VER||'v');
        brand.insertBefore(img, brand.firstChild);
      }

      // 3) فوترِ سفارشی: متن زنان ایران + امضای ربابه/2025
      var inner = qs('footer .footer-inner');
      if (inner) {
        // اگر از قبل بلاک‌های جدید نبود، بساز
        if (!qs('.footer-text', inner)) {
          var html = ''
            + '<div class="footer-text" data-i18n="footer_women_text">'
            + 'این وب‌سایت ادای احترامی است به شجاعت و کنشگری زنان ایران؛ زنانی که با ایستادگی و سازمان‌یابی، روایت آزادی و برابری را پیش می‌برند. صدای آنان نیروی تغییر است.'
            + '</div>'
            + '<div class="footer-meta">'
            + '  <span class="visits">'
            + '    <span data-i18n="footer_visit_this">بازدید از این صفحه (این دستگاه):</span> <strong id="visitThis">0</strong> • '
            + '    <span data-i18n="footer_visit_total">مجموع بازدیدها (این دستگاه):</span> <strong id="visitTotal">0</strong>'
            + '  </span>'
            + '  <span class="copy" data-i18n="footer_byline">نویسنده: ربابه — ساخته‌شده در ۲۰۲۵</span>'
            + '</div>';
          inner.insertAdjacentHTML('beforeend', html);
        } else {
          // اگر هست، فقط کلیدهای i18n را ست کن تا با تغییر زبان همخوان شود
          var ft = qs('.footer-text', inner);
          ft.setAttribute('data-i18n', 'footer_women_text');
          var by = qs('.footer-meta .copy', inner);
          if (by) by.setAttribute('data-i18n', 'footer_byline');
        }
      }

      // 4) بعد از بارگذاری ترجمه‌ها، کلیدهای جدید را اعمال کن
      setTimeout(applyI18N, 60);

    } catch(e){ console.error('patch-ui error:', e); }
  });

  function applyI18N(){
    var lang = localStorage.getItem('lang') || 'fr';
    var dict = (window.TRANSLATIONS && window.TRANSLATIONS[lang]) || {};
    qsa('[data-i18n]').forEach(function(el){
      var k = el.getAttribute('data-i18n');
      var t = dict[k];
      if (!t) return;
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.setAttribute('placeholder', t);
      } else {
        el.textContent = t;
      }
    });
  }
})();
