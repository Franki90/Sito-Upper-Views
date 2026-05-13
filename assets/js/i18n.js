(() => {
  const key = 'upperviews-lang';
  const langs = ['it', 'en', 'es', 'de', 'fr'];
  const page = (() => {
    const p = location.pathname.split('/').pop();
    return p || 'index.html';
  })();

  const t = {
    it: {
      common: {
        skip: 'Vai ai contenuti',
        kicker: 'Digital Agency',
        navAria: 'Navigazione principale',
        toggleAria: 'Apri il menu',
        brandAria: 'Upper Views Home',
        nav: ['Home', 'Chi Siamo', 'Servizi', 'Abbonamenti', 'Contatti'],
        lang: 'Seleziona lingua',
        cookieAria: 'Preferenze cookie',
        cookieText: "Usiamo solo cookie tecnici essenziali finché non esprimi il consenso. Gli eventuali tracker statistici restano bloccati finché non clicchi Accetta. Leggi la nostra <a href='privacy.html'>Privacy &amp; Cookie Policy</a>.",
        reject: 'Rifiuta',
        accept: 'Accetta'
      },
      page: {
        index: {
          subtitle: 'Upper Views: Il Nuovo Standard del Digital Marketing in Ticino. Trasformiamo la tua presenza online con strategia, carisma e risultati concreti. Entra e scopri come scalare la vetta.',
          cta: 'Inizia il Progetto'
        },
        about: { h1: 'Francesco e Stefano | I Volti di Upper Views' },
        services: { h1: 'Servizi e Abbonamenti pensati per farti emergere davvero' },
        pricing: {
          h1: 'Abbonamenti Upper Views',
          sticky: 'Prenota una Call Strategica',
          cardCtas: ['Richiedi KID', 'Richiedi TEENAGER', 'Richiedi INFLUENCER', 'Blocca uno Slot PRO', 'Attiva BOOST PROMO', 'Attiva BOOST YOUTUBE']
        },
        contact: {
          back: '← Torna alla Home',
          left: 'Pronto a Decollare? Raccontaci il tuo Progetto',
          form: 'Invia Richiesta e Inizia la Crescita',
          labels: ['Nome', 'Cognome', 'email/email aziendale', 'Telefono', 'Servizio', 'Obiettivi', 'Budget'],
          servicePlaceholder: 'Seleziona un servizio',
          goalsPlaceholder: 'Raccontaci contesto, obiettivo, tempistiche e risultato che vuoi ottenere.',
          budgetPlaceholder: 'Seleziona una fascia',
          submit: 'Invia Richiesta e Inizia la Crescita'
        },
        privacy: {
          h1: 'Privacy & Cookie Policy',
          cards: ['Titolare del trattamento', 'Dati raccolti', 'Finalità e base giuridica', 'Cookie', 'Conservazione dei dati', 'Diritti dell’interessato']
        }
      }
    },
    en: {
      common: {
        skip: 'Skip to content',
        kicker: 'Digital Agency',
        navAria: 'Main navigation',
        toggleAria: 'Open menu',
        brandAria: 'Upper Views Home',
        nav: ['Home', 'About Us', 'Services', 'Plans', 'Contact'],
        lang: 'Choose language',
        cookieAria: 'Cookie preferences',
        cookieText: "We only use essential technical cookies until you give consent. Any optional analytics trackers stay blocked until you click Accept. Read our <a href='privacy.html'>Privacy &amp; Cookie Policy</a>.",
        reject: 'Reject',
        accept: 'Accept'
      },
      page: {
        index: {
          subtitle: 'Upper Views: The New Standard for Digital Marketing in Ticino. We transform your online presence with strategy, charisma and concrete results.',
          cta: 'Start Your Project'
        },
        about: { h1: 'Francesco and Stefano | The Faces of Upper Views' },
        services: { h1: 'Services and Plans built to make you stand out' },
        pricing: {
          h1: 'Upper Views Plans',
          sticky: 'Book a Strategic Call',
          cardCtas: ['Request KID', 'Request TEENAGER', 'Request INFLUENCER', 'Secure a PRO Slot', 'Activate BOOST PROMO', 'Activate BOOST YOUTUBE']
        },
        contact: {
          back: '← Back to Home',
          left: 'Ready to Take Off? Tell Us About Your Project',
          form: 'Send Your Request and Start Growing',
          labels: ['Name', 'Last Name', 'Email / Business Email', 'Phone', 'Service', 'Goals', 'Budget'],
          servicePlaceholder: 'Select a service',
          goalsPlaceholder: 'Tell us context, objective, timeline and the result you want to achieve.',
          budgetPlaceholder: 'Select a range',
          submit: 'Send Request and Start Growing'
        },
        privacy: {
          h1: 'Privacy & Cookie Policy',
          cards: ['Data Controller', 'Collected Data', 'Purpose and Legal Basis', 'Cookies', 'Data Retention', 'Data Subject Rights']
        }
      }
    },
    es: {
      common: {
        skip: 'Ir al contenido',
        kicker: 'Agencia Digital',
        navAria: 'Navegación principal',
        toggleAria: 'Abrir menú',
        brandAria: 'Inicio Upper Views',
        nav: ['Inicio', 'Quiénes Somos', 'Servicios', 'Planes', 'Contactos'],
        lang: 'Seleccionar idioma',
        cookieAria: 'Preferencias de cookies',
        cookieText: "Usamos solo cookies técnicas esenciales hasta que des tu consentimiento. Los posibles rastreadores analíticos permanecen bloqueados hasta que hagas clic en Aceptar. Lee nuestra <a href='privacy.html'>Política de Privacidad y Cookies</a>.",
        reject: 'Rechazar',
        accept: 'Aceptar'
      },
      page: {
        index: {
          subtitle: 'Upper Views: el nuevo estándar del Marketing Digital en Ticino. Transformamos tu presencia online con estrategia, carisma y resultados concretos.',
          cta: 'Inicia el Proyecto'
        },
        about: { h1: 'Francesco y Stefano | Las Caras de Upper Views' },
        services: { h1: 'Servicios y Planes pensados para hacerte destacar' },
        pricing: {
          h1: 'Planes Upper Views',
          sticky: 'Reserva una Llamada Estratégica',
          cardCtas: ['Solicitar KID', 'Solicitar TEENAGER', 'Solicitar INFLUENCER', 'Bloquear Slot PRO', 'Activar BOOST PROMO', 'Activar BOOST YOUTUBE']
        },
        contact: {
          back: '← Volver al Inicio',
          left: '¿Listo para despegar? Cuéntanos tu proyecto',
          form: 'Envía tu solicitud e inicia el crecimiento',
          labels: ['Nombre', 'Apellido', 'Email / Email empresarial', 'Teléfono', 'Servicio', 'Objetivos', 'Presupuesto'],
          servicePlaceholder: 'Selecciona un servicio',
          goalsPlaceholder: 'Cuéntanos contexto, objetivo, tiempos y resultado que quieres lograr.',
          budgetPlaceholder: 'Selecciona un rango',
          submit: 'Enviar solicitud e iniciar crecimiento'
        },
        privacy: {
          h1: 'Política de Privacidad y Cookies',
          cards: ['Responsable del tratamiento', 'Datos recogidos', 'Finalidad y base legal', 'Cookies', 'Conservación de datos', 'Derechos del interesado']
        }
      }
    },
    de: {
      common: {
        skip: 'Zum Inhalt springen',
        kicker: 'Digitale Agentur',
        navAria: 'Hauptnavigation',
        toggleAria: 'Menü öffnen',
        brandAria: 'Upper Views Startseite',
        nav: ['Start', 'Über Uns', 'Leistungen', 'Pakete', 'Kontakt'],
        lang: 'Sprache wählen',
        cookieAria: 'Cookie-Einstellungen',
        cookieText: "Wir verwenden nur technisch notwendige Cookies, bis du zustimmst. Optionale Analyse-Tracker bleiben blockiert, bis du auf Akzeptieren klickst. Lies unsere <a href='privacy.html'>Datenschutz- &amp; Cookie-Richtlinie</a>.",
        reject: 'Ablehnen',
        accept: 'Akzeptieren'
      },
      page: {
        index: {
          subtitle: 'Upper Views: Der neue Standard für Digital Marketing im Ticino. Wir transformieren deine Online-Präsenz mit Strategie, Charisma und konkreten Ergebnissen.',
          cta: 'Projekt starten'
        },
        about: { h1: 'Francesco und Stefano | Die Gesichter von Upper Views' },
        services: { h1: 'Leistungen und Pakete, damit du herausstichst' },
        pricing: {
          h1: 'Upper Views Pakete',
          sticky: 'Strategischen Call buchen',
          cardCtas: ['KID anfragen', 'TEENAGER anfragen', 'INFLUENCER anfragen', 'PRO-Slot sichern', 'BOOST PROMO aktivieren', 'BOOST YOUTUBE aktivieren']
        },
        contact: {
          back: '← Zur Startseite',
          left: 'Bereit zum Abheben? Erzähl uns von deinem Projekt',
          form: 'Anfrage senden und Wachstum starten',
          labels: ['Name', 'Nachname', 'E-Mail / Geschäfts-E-Mail', 'Telefon', 'Leistung', 'Ziele', 'Budget'],
          servicePlaceholder: 'Leistung auswählen',
          goalsPlaceholder: 'Beschreibe Kontext, Ziel, Zeitrahmen und gewünschtes Ergebnis.',
          budgetPlaceholder: 'Bereich auswählen',
          submit: 'Anfrage senden und Wachstum starten'
        },
        privacy: {
          h1: 'Datenschutz- & Cookie-Richtlinie',
          cards: ['Verantwortlicher', 'Erhobene Daten', 'Zweck und Rechtsgrundlage', 'Cookies', 'Speicherdauer', 'Rechte der betroffenen Person']
        }
      }
    },
    fr: {
      common: {
        skip: 'Aller au contenu',
        kicker: 'Agence Digitale',
        navAria: 'Navigation principale',
        toggleAria: 'Ouvrir le menu',
        brandAria: 'Accueil Upper Views',
        nav: ['Accueil', 'À Propos', 'Services', 'Offres', 'Contacts'],
        lang: 'Choisir la langue',
        cookieAria: 'Préférences cookies',
        cookieText: "Nous utilisons uniquement des cookies techniques essentiels jusqu\'à votre consentement. Les éventuels traceurs statistiques restent bloqués jusqu\'à ce que vous cliquiez sur Accepter. Consultez notre <a href='privacy.html'>Politique de confidentialité et cookies</a>.",
        reject: 'Refuser',
        accept: 'Accepter'
      },
      page: {
        index: {
          subtitle: 'Upper Views: le nouveau standard du Marketing Digital au Ticino. Nous transformons votre présence en ligne avec stratégie, charisme et résultats concrets.',
          cta: 'Démarrer le Projet'
        },
        about: { h1: 'Francesco et Stefano | Les Visages de Upper Views' },
        services: { h1: 'Services et offres pensés pour vous faire émerger' },
        pricing: {
          h1: 'Offres Upper Views',
          sticky: 'Réserver un Call Stratégique',
          cardCtas: ['Demander KID', 'Demander TEENAGER', 'Demander INFLUENCER', 'Bloquer Slot PRO', 'Activer BOOST PROMO', 'Activer BOOST YOUTUBE']
        },
        contact: {
          back: '← Retour à l\'Accueil',
          left: 'Prêt à Décoller? Racontez-nous votre projet',
          form: 'Envoyez votre demande et lancez la croissance',
          labels: ['Nom', 'Nom de famille', 'Email / Email professionnel', 'Téléphone', 'Service', 'Objectifs', 'Budget'],
          servicePlaceholder: 'Sélectionnez un service',
          goalsPlaceholder: 'Décrivez contexte, objectif, délais et résultat attendu.',
          budgetPlaceholder: 'Sélectionnez une tranche',
          submit: 'Envoyer la demande et lancer la croissance'
        },
        privacy: {
          h1: 'Politique de confidentialité et cookies',
          cards: ['Responsable du traitement', 'Données collectées', 'Finalités et base juridique', 'Cookies', 'Conservation des données', 'Droits de la personne concernée']
        }
      }
    }
  };

  const q = (s) => document.querySelector(s);
  const qa = (s) => document.querySelectorAll(s);

  const set = (s, v) => {
    const n = q(s);
    if (n && typeof v === 'string') {
      n.textContent = v;
    }
  };

  const setHtml = (s, v) => {
    const n = q(s);
    if (n && typeof v === 'string') {
      n.innerHTML = v;
    }
  };

  const setAttr = (s, a, v) => {
    const n = q(s);
    if (n && typeof v === 'string') {
      n.setAttribute(a, v);
    }
  };

  const setList = (s, arr) => {
    if (!Array.isArray(arr)) {
      return;
    }
    const n = qa(s);
    arr.forEach((v, i) => {
      if (n[i] && typeof v === 'string') {
        n[i].textContent = v;
      }
    });
  };

  const createSwitch = () => {
    const w = document.createElement('div');
    w.className = 'lang-switch';
    const l = document.createElement('label');
    l.className = 'visually-hidden lang-switch-label';
    l.setAttribute('for', 'site-lang-switch');
    const s = document.createElement('select');
    s.id = 'site-lang-switch';
    s.className = 'lang-select';
    s.dataset.langSelect = 'true';
    [['it', 'Italiano'], ['en', 'English'], ['es', 'Español'], ['de', 'Deutsch'], ['fr', 'Français']].forEach(([v, c]) => {
      const o = document.createElement('option');
      o.value = v;
      o.textContent = c;
      s.appendChild(o);
    });
    w.appendChild(l);
    w.appendChild(s);
    return w;
  };

  const mount = () => {
    const h = q('.header-inner');
    if (h) {
      if (!q('.header-inner .lang-switch')) {
        h.appendChild(createSwitch());
      }
      return;
    }
    const tbar = q('.contact-topbar');
    if (!tbar) {
      return;
    }
    let actions = q('.contact-top-actions');
    const back = q('.contact-back');
    if (!actions) {
      actions = document.createElement('div');
      actions.className = 'contact-top-actions';
      tbar.appendChild(actions);
    }
    if (back && back.parentElement !== actions) {
      actions.appendChild(back);
    }
    if (!q('.contact-top-actions .lang-switch')) {
      actions.prepend(createSwitch());
    }
  };

  const apply = (lang) => {
    const pack = t[lang] || t.it;
    const c = pack.common;

    document.documentElement.lang = lang;

    set('.skip-link', c.skip);
    set('.brand-kicker', c.kicker);
    setAttr('.brand', 'aria-label', c.brandAria);
    setAttr('[data-nav]', 'aria-label', c.navAria);
    setAttr('[data-nav-toggle]', 'aria-label', c.toggleAria);
    setAttr('[data-cookie-banner]', 'aria-label', c.cookieAria);

    set(".site-nav a[href='index.html']", c.nav[0]);
    set(".site-nav a[href='chi-siamo.html']", c.nav[1]);
    set(".site-nav a[href='servizi.html']", c.nav[2]);
    set(".site-nav a[href='prezzi.html']", c.nav[3]);
    set(".site-nav a[href='contatti.html']", c.nav[4]);

    set(".footer-links a[href='index.html']", c.nav[0]);
    set(".footer-links a[href='chi-siamo.html']", c.nav[1]);
    set(".footer-links a[href='servizi.html']", c.nav[2]);
    set(".footer-links a[href='prezzi.html']", c.nav[3]);
    set(".footer-links a[href='contatti.html']", c.nav[4]);
    set(".footer-links a[href='privacy.html']", c.nav.privacy);

    setHtml('.cookie-banner p', c.cookieText);
    set('[data-cookie-reject]', c.reject);
    set('[data-cookie-accept]', c.accept);

    qa('.lang-switch-label').forEach((n) => {
      n.textContent = c.lang;
    });
    qa('[data-lang-select]').forEach((n) => {
      n.value = lang;
      n.setAttribute('aria-label', c.lang);
    });

    if (c.titles && c.titles[page]) {
      document.title = c.titles[page];
    }
    const d = q("meta[name='description']");
    if (d && c.descriptions && c.descriptions[page]) {
      d.setAttribute('content', c.descriptions[page]);
    }

    if (page === 'index.html') {
      const p = pack.page.index;
      set('.hero-subtitle', p.subtitle);
      set('.hero-actions .cta-button', p.cta);
    }

    if (page === 'chi-siamo.html') {
      set('.page-intro h1', pack.page.about.h1);
    }

    if (page === 'servizi.html') {
      set('.page-intro h1', pack.page.services.h1);
    }

    if (page === 'prezzi.html') {
      const p = pack.page.pricing;
      set('.page-intro h1', p.h1);
      set('.mobile-sticky-cta', p.sticky);
      setList('.price-card-cta', p.cardCtas);
    }

    if (page === 'contatti.html') {
      const p = pack.page.contact;
      set('.contact-back', p.back);
      set('#contact-title', p.left);
      set('#contact-form-title', p.form);
      setList('.field label:not(.checkbox-line)', p.labels);
      setAttr('#goals', 'placeholder', p.goalsPlaceholder);
      const s = q('#service');
      const b = q('#budget');
      if (s && s.options[0]) {
        s.options[0].textContent = p.servicePlaceholder;
      }
      if (b && b.options[0]) {
        b.options[0].textContent = p.budgetPlaceholder;
      }
      set('.contact-submit', p.submit);
    }

    if (page === 'privacy.html') {
      const p = pack.page.privacy;
      set('.page-intro h1', p.h1);
      setList('.policy-card h2', p.cards);
    }
  };

  const loadLang = () => {
    try {
      const v = localStorage.getItem(key);
      return langs.includes(v) ? v : 'it';
    } catch {
      return 'it';
    }
  };

  const saveLang = (v) => {
    try {
      localStorage.setItem(key, v);
    } catch {
      return;
    }
  };

  mount();
  const start = loadLang();
  apply(start);

  qa('[data-lang-select]').forEach((sel) => {
    sel.addEventListener('change', (e) => {
      const v = e.target.value;
      if (!langs.includes(v)) {
        return;
      }
      saveLang(v);
      apply(v);
    });
  });
})();

