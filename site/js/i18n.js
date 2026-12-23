/* /js/i18n.js — سوئیچر 4زبانه (پیش‌فرض: FR) + رویداد lang:change */
(function(){
  const STORAGE_KEY = "mj.lang";
  const $  = (s,r=document)=>r.querySelector(s);
  const $$ = (s,r=document)=>Array.from(r.querySelectorAll(s));

  function get(obj, path){
    if(!obj || !path) return undefined;
    return path.split(".").reduce((o,k)=> (o && o[k]!=null) ? o[k] : undefined, obj);
  }

  const I18N = {
    fr:{dir:"ltr",
      nav:{home:"Accueil", martyrs:"Martyres", prisoners:"Prisonniers", calls:"Appel", about:"À propos"},
      hero:{title:"Femmes & Liberté — Un récit de dignité et de solidarité",
            lead:"Hommage aux martyrs, soutien aux prisonniers, participation civique.",
            cta:{martyrs:"Voir les martyrs", prisoners:"Voir les prisonniers"}},
      martyrs:{title:"Martyres", all:"Tout voir", note:"La tulipe indique un·e martyr·e. Cliquez pour la biographie."},
      prisoners:{title:"Prisonniers", all:"Tout voir", note:"La cage/colombe indique l’emprisonnement. En risque d’exécution, un encart d’appel est actif."},
      call:{pdfTitle:"Appel — Date :", open:"Ouvrir le PDF", download:"Télécharger"},
      comments:{title:"Vos commentaires", clear:"Effacer (cet appareil)", submit:"Envoyer",
        name:"Nom (optionnel)", city:"Ville (optionnel)", text:"Votre message…"},
      about:{title:"But du projet",
        p1:"Ce site consigne des récits centrés sur l’humain et invite à la solidarité.",
        p2:"Nous visons un accès clair, respectueux et sûr aux informations documentées.",
        p3:"Honorer les martyrs affine notre compréhension; soutenir les prisonniers défend la vie et la dignité.",
        p4:"Dialogue, critique équitable et participation civique mènent à une société plus juste.",
        p5:"Signalez toute erreur; aucun récit n’est jamais complet.",
        p6:"Ensemble, transformons l’espérance en action régulière et efficace."
      },
      footer:{authorLabel:"Auteur", dateLabel:"Date", rights:"Ce site est dédié à honorer toutes les femmes du monde.", authorName:"Rababé"},
      bio:{
        narges:{
          name:"Narges Mohammadi",
          p1:"Narges Mohammadi est une défenseuse iranienne des droits humains, lauréate du prix Nobel de la paix.",
          p2:"Elle milite depuis des années contre la peine de mort et pour les droits des prisonniers.",
          p3:"Malgré de multiples arrestations et condamnations, elle poursuit son plaidoyer par ses écrits et témoignages."
        },
        sepideh:{
          name:"Sepideh Gholian",
          p1:"Sepideh Gholian est une militante sociale et du travail en Iran.",
          p2:"Elle a été arrêtée à plusieurs reprises pour ses activités pacifiques et a témoigné des conditions de détention.",
          p3:"Son engagement porte sur la justice sociale, la dignité au travail et la liberté d’expression."
        },
        atena:{
          name:"Atena Daemi",
          p1:"Atena Daemi est une militante des droits humains, engagée pour les droits des enfants et des prisonniers.",
          p2:"Elle a été détenue à plusieurs reprises pour ses activités non violentes.",
          p3:"Ses expériences ont contribué à sensibiliser le public à la situation des prisonniers."
        }
      }
    },

    fa:{dir:"rtl",
      nav:{home:"خانه", martyrs:"شهدا", prisoners:"زندانیان", calls:"فراخوان", about:"درباره"},
      hero:{title:"زنان و آزادی — روایتی از کرامت و همبستگی",
            lead:"یاد شهدا، حمایت از زندانیان، و دعوت به مشارکت مدنی.",
            cta:{martyrs:"مشاهده شهدا", prisoners:"مشاهده زندانیان"}},
      martyrs:{title:"شهدا", all:"مشاهده همه", note:"لاله نشانهٔ شهید است. برای مطالعهٔ بیوگرافی کلیک کنید."},
      prisoners:{title:"زندانیان", all:"مشاهده همه", note:"نشان قفس/کبوتر یعنی حبس. در «شُرف اعدام» کادر فراخوان فعال است."},
      call:{pdfTitle:"فراخوان — تاریخ:", open:"نمایش PDF", download:"دانلود"},
      comments:{title:"نظرات شما", clear:"پاک‌کردن (این دستگاه)", submit:"ارسال نظر",
        name:"نام (اختیاری)", city:"شهر (اختیاری)", text:"نظر شما…"},
      about:{title:"هدف از ایجاد این سایت",
        p1:"این سایت روایت‌های انسانی را ثبت و به همبستگی دعوت می‌کند.",
        p2:"هدف، دسترسی شفاف و امن به اطلاعات مستند است.",
        p3:"یاد شهدا فهم جمعی را صیقل می‌دهد؛ حمایت از زندانیان پاسداشت شأن انسان است.",
        p4:"گفت‌وگو و مشارکت مدنی راه جامعهٔ عادلانه‌تر است.",
        p5:"اگر خطایی دیدید گزارش کنید؛ هیچ روایتی کامل نیست.",
        p6:"با هم امید را به کنش پیوسته تبدیل می‌کنیم."
      },
      footer:{authorLabel:"نویسنده", dateLabel:"سال", rights:"این سایت برای ادای احترام به تمام زنان دنیا است.", authorName:"ربابه"},
      bio:{
        narges:{
          name:"نرگس محمدی",
          p1:"نرگس محمدی فعال حقوق بشر و برندهٔ جایزهٔ صلح نوبل است.",
          p2:"او سال‌ها برای لغو مجازات اعدام و حقوق زندانیان تلاش کرده است.",
          p3:"با وجود بازداشت‌ها و محکومیت‌ها، از طریق نوشته‌ها و روایت‌ها به کنشگری ادامه داده است."
        },
        sepideh:{
          name:"سپیده قلیان",
          p1:"سپیده قلیان فعال اجتماعی و کارگری است.",
          p2:"به‌خاطر فعالیت‌های مسالمت‌آمیز چندین‌بار بازداشت شده و از وضعیت زندان روایت کرده است.",
          p3:"محور کنش او عدالت اجتماعی، کرامت کارگر و آزادی بیان است."
        },
        atena:{
          name:"آتنا دائمی",
          p1:"آتنا دائمی فعال حقوق بشر با تمرکز بر حقوق کودکان و زندانیان است.",
          p2:"به‌خاطر فعالیت‌های مدنی چندین‌بار بازداشت و محکوم شده است.",
          p3:"تجربه‌های او منبع آگاهی‌بخشی دربارهٔ وضعیت زندانیان بوده است."
        }
      }
    },

    en:{dir:"ltr",
      nav:{home:"Home", martyrs:"Martyrs", prisoners:"Prisoners", calls:"Call", about:"About"},
      hero:{title:"Women & Freedom — A story of dignity and solidarity",
            lead:"Honoring martyrs, supporting prisoners, inviting civic participation.",
            cta:{martyrs:"See Martyrs", prisoners:"See Prisoners"}},
      martyrs:{title:"Martyrs", all:"View all", note:"Tulip indicates a martyr. Click to read the biography."},
      prisoners:{title:"Prisoners", all:"View all", note:"Cage/dove indicates imprisonment. If at risk, a call box is active."},
      call:{pdfTitle:"Call — Date:", open:"Open PDF", download:"Download"},
      comments:{title:"Your Comments", clear:"Clear (this device)", submit:"Submit",
        name:"Name (optional)", city:"City (optional)", text:"Your message…"},
      about:{title:"Project Purpose",
        p1:"This site records human-centered narratives and invites solidarity.",
        p2:"We aim for clear, respectful and safe access to documented information.",
        p3:"Honoring martyrs refines our collective understanding; supporting prisoners defends life and dignity.",
        p4:"Dialogue, fair critique and civic participation pave the way to a fairer society.",
        p5:"Report any inaccuracies; no narrative is ever complete.",
        p6:"Together we can turn hope into consistent, effective action."
      },
      footer:{authorLabel:"Author", dateLabel:"Year", rights:"This site is dedicated to honoring all women of the world.", authorName:"Rababeh"},
      bio:{
        narges:{
          name:"Narges Mohammadi",
          p1:"Narges Mohammadi is an Iranian human-rights defender and Nobel Peace Prize laureate.",
          p2:"She advocates for the abolition of the death penalty and the rights of prisoners.",
          p3:"Despite multiple arrests, she continues her advocacy through writing and testimony."
        },
        sepideh:{
          name:"Sepideh Gholian",
          p1:"Sepideh Gholian is a social and labor activist in Iran.",
          p2:"She has been detained several times for peaceful activism and has documented prison conditions.",
          p3:"Her work focuses on social justice, labor dignity, and freedom of expression."
        },
        atena:{
          name:"Atena Daemi",
          p1:"Atena Daemi is a human-rights activist focused on the rights of children and prisoners.",
          p2:"She has faced detention for non-violent civic activities.",
          p3:"Her lived experiences have raised public awareness about prisoners’ conditions."
        }
      }
    },

    de:{dir:"ltr",
      nav:{home:"Start", martyrs:"Gefallene", prisoners:"Gefangene", calls:"Aufruf", about:"Über uns"},
      hero:{title:"Frauen & Freiheit — Eine Geschichte von Würde und Solidarität",
            lead:"Ehrung der Gefallenen, Unterstützung der Gefangenen, bürgerschaftliche Teilhabe.",
            cta:{martyrs:"Gefallene ansehen", prisoners:"Gefangene ansehen"}},
      martyrs:{title:"Gefallene", all:"Alle anzeigen", note:"Die Tulpe kennzeichnet eine/n Gefallene/n. Klicken für Biografie."},
      prisoners:{title:"Gefangene", all:"Alle anzeigen", note:"Käfig/Taube zeigt Inhaftierung. Bei Hinrichtungsgefahr ist ein Aufruf-Kasten aktiv."},
      call:{pdfTitle:"Aufruf — Datum:", open:"PDF öffnen", download:"Herunterladen"},
      comments:{title:"Ihre Kommentare", clear:"Löschen (dieses Gerät)", submit:"Senden",
        name:"Name (optional)", city:"Stadt (optional)", text:"Ihre Nachricht…"},
      about:{title:"Ziel des Projekts",
        p1:"Diese Seite sammelt menschenzentrierte Erzählungen und lädt zur Solidarität ein.",
        p2:"Wir wollen klaren, respektvollen und sicheren Zugang zu belegten Informationen.",
        p3:"Die Gefallenen zu ehren schärft unser Verständnis; Gefangene zu unterstützen schützt Leben und Würde.",
        p4:"Dialog, faire Kritik und Bürgerengagement ebnen den Weg zu mehr Gerechtigkeit.",
        p5:"Melden Sie Fehler; keine Erzählung ist vollständig.",
        p6:"Gemeinsam machen wir aus Hoffnung stetiges, wirksames Handeln."
      },
      footer:{authorLabel:"Autor", dateLabel:"Jahr", rights:"Diese Seite ehrt alle Frauen der Welt.", authorName:"Rababeh"},
      bio:{
        narges:{
          name:"Narges Mohammadi",
          p1:"Narges Mohammadi ist eine iranische Menschenrechtsverteidigerin und Friedensnobelpreisträgerin.",
          p2:"Sie setzt sich gegen die Todesstrafe und für die Rechte von Gefangenen ein.",
          p3:"Trotz mehrerer Festnahmen setzt sie ihre Arbeit durch Berichte und Zeugnisse fort."
        },
        sepideh:{
          name:"Sepideh Gholian",
          p1:"Sepideh Gholian ist eine soziale und arbeitsrechtliche Aktivistin in Iran.",
          p2:"Sie wurde mehrfach wegen friedlicher Aktivitäten festgenommen und berichtete über Haftbedingungen.",
          p3:"Ihr Fokus liegt auf sozialer Gerechtigkeit, Würde der Arbeit und Meinungsfreiheit."
        },
        atena:{
          name:"Atena Daemi",
          p1:"Atena Daemi ist eine Menschenrechtsaktivistin mit Schwerpunkt auf Kinder- und Gefangenenrechten.",
          p2:"Wegen gewaltfreier Aktivitäten war sie wiederholt in Haft.",
          p3:"Ihre Erfahrungen schärfen das öffentliche Bewusstsein für die Lage der Gefangenen."
        }
      }
    }
  };

  function getPack(lang){
    const base = I18N[lang] || I18N.fr;
    const extra = (window.I18N_EXTRA && window.I18N_EXTRA[lang]) ? window.I18N_EXTRA[lang] : null;
    return extra ? Object.assign({}, base, extra) : base;
  }

  function applyI18n(lang){
    const pack = getPack(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir  = pack.dir || "ltr";

    const applyAttr = (dataAttr, setter)=> {
      $$(`[data-${dataAttr}]`).forEach(el=>{
        const key = el.getAttribute(`data-${dataAttr}`);
        const val = get(pack, key);
        if(typeof val === "string") setter(el, val);
      });
    };
    applyAttr("i18n", (el,v)=> el.textContent = v);
    applyAttr("i18n-placeholder", (el,v)=> el.setAttribute("placeholder", v));
    applyAttr("i18n-title", (el,v)=> el.setAttribute("title", v));
    applyAttr("i18n-aria", (el,v)=> el.setAttribute("aria-label", v));

    // دکمه‌های زبان
    $$(".langbar .chip").forEach(b=>{
      b.setAttribute("aria-pressed", b.getAttribute("data-lang")===lang ? "true" : "false");
    });

    // سال ثابت
    const yearSpan = document.getElementById("designYear");
    if(yearSpan) yearSpan.textContent = "2025";

    localStorage.setItem(STORAGE_KEY, lang);

    // اعلان برای رندر کارت‌ها/نام‌ها
    window.dispatchEvent(new CustomEvent("lang:change",{detail:{lang}}));
  }

  function init(){
    // کلیک زبان
    $$(".langbar .chip").forEach(btn=>{
      btn.addEventListener("click", ()=> applyI18n(btn.getAttribute("data-lang")));
    });
    // زبان اولیه
    applyI18n(localStorage.getItem(STORAGE_KEY) || "fr");
  }

  window.setSiteLanguage = applyI18n;
  window.I18N_CORE = I18N;

  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
