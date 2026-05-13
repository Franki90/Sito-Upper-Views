(() => {
  const body = document.body;
  const consentKey = 'upperviews-cookie-consent';
  const navToggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('[data-nav]');
  const navOverlay = document.querySelector('[data-nav-overlay]');
  const banner = document.querySelector('[data-cookie-banner]');
  const acceptCookies = document.querySelector('[data-cookie-accept]');
  const rejectCookies = document.querySelector('[data-cookie-reject]');
  const statusBox = document.querySelector('[data-form-status]');
  const thankYouPanel = document.querySelector('[data-thank-you-panel]');

  let currentConsent = null;
  let formStartedTracked = false;

  const loadOptionalTrackers = () => {
    const analyticsSrc = document.documentElement.dataset.analyticsSrc;

    if (!analyticsSrc || document.querySelector('[data-analytics-loaded]')) {
      return;
    }

    const script = document.createElement('script');
    script.src = analyticsSrc;
    script.async = true;
    script.dataset.analyticsLoaded = 'true';
    document.head.appendChild(script);
  };

  const getStoredConsent = () => {
    try {
      return window.localStorage.getItem(consentKey);
    } catch (error) {
      return null;
    }
  };

  const storeConsent = (value) => {
    try {
      window.localStorage.setItem(consentKey, value);
    } catch (error) {
      return;
    }
  };

  const hasTrackingConsent = () => currentConsent === 'accepted';

  const trackEvent = (eventName, payload = {}) => {
    if (!hasTrackingConsent()) {
      return;
    }

    const detail = {
      event: eventName,
      payload,
      page: window.location.pathname,
      timestamp: new Date().toISOString()
    };

    window.upperViewsEvents = window.upperViewsEvents || [];
    window.upperViewsEvents.push(detail);

    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: eventName,
        page_path: window.location.pathname,
        ...payload
      });
    }

    if (typeof window.upperViewsTrack === 'function') {
      try {
        window.upperViewsTrack(detail);
      } catch (error) {
        return;
      }
    }

    document.dispatchEvent(new CustomEvent('upperviews:track', { detail }));
  };

  const applyConsent = (value) => {
    currentConsent = value;
    storeConsent(value);

    if (banner) {
      banner.classList.remove('is-visible');
    }

    if (value === 'accepted') {
      loadOptionalTrackers();
      trackEvent('cookie_consent_accepted');
    }
  };

  if (navToggle && nav && navOverlay) {
    const setMenuState = (open) => {
      body.classList.toggle('nav-open', open);
      navToggle.setAttribute('aria-expanded', String(open));
      navOverlay.hidden = !open;
    };

    setMenuState(false);

    navToggle.addEventListener('click', () => {
      setMenuState(!body.classList.contains('nav-open'));
    });

    navOverlay.addEventListener('click', () => {
      setMenuState(false);
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        setMenuState(false);
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        setMenuState(false);
      }
    });
  }

  currentConsent = getStoredConsent();

  if (banner) {
    if (!currentConsent) {
      banner.classList.add('is-visible');
    } else if (currentConsent === 'accepted') {
      loadOptionalTrackers();
    }
  }

  if (acceptCookies) {
    acceptCookies.addEventListener('click', () => {
      applyConsent('accepted');
    });
  }

  if (rejectCookies) {
    rejectCookies.addEventListener('click', () => {
      applyConsent('rejected');
    });
  }

  if (statusBox) {
    const params = new URLSearchParams(window.location.search);
    const status = params.get('status');

    const messages = {
      sent: {
        className: 'is-success',
        text: 'Richiesta inviata correttamente. Upper Views ti ricontattera a breve.'
      },
      invalid: {
        className: 'is-error',
        text: 'Controlla i campi obbligatori e riprova.'
      },
      error: {
        className: 'is-error',
        text: 'Invio non riuscito. Riprova tra poco oppure scrivici a info@upperviews.ch.'
      },
      spam: {
        className: 'is-error',
        text: 'Invio bloccato dal controllo antispam.'
      },
      config: {
        className: 'is-error',
        text: 'Configurazione email non disponibile. Contattaci direttamente su info@upperviews.ch.'
      }
    };

    if (status && messages[status]) {
      statusBox.textContent = messages[status].text;
      statusBox.classList.add('visible', messages[status].className);

      if (status === 'sent') {
        body.classList.add('lead-sent');

        if (thankYouPanel) {
          thankYouPanel.hidden = false;
          thankYouPanel.classList.add('visible');
        }

        trackEvent('form_submit_success', { form_name: 'contact' });
      } else {
        trackEvent('form_submit_result', { form_name: 'contact', status });
      }

      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }

  const ctaNodes = document.querySelectorAll('a.cta-button, a.price-card-cta, a.mobile-sticky-cta, button.cta-button');

  ctaNodes.forEach((node) => {
    node.addEventListener('click', () => {
      trackEvent('cta_click', {
        label: node.textContent.trim(),
        href: node.getAttribute('href') || '',
        context: window.location.pathname
      });
    });
  });

  const contactForm = document.querySelector('form.contact-form');

  if (contactForm) {
    contactForm.addEventListener('focusin', () => {
      if (formStartedTracked) {
        return;
      }

      formStartedTracked = true;
      trackEvent('form_start', { form_name: 'contact' });
    });

    contactForm.addEventListener('submit', () => {
      trackEvent('form_submit_attempt', { form_name: 'contact' });
    });
  }

  const query = new URLSearchParams(window.location.search);
  const selectedPlan = query.get('piano');

  if (selectedPlan) {
    const serviceSelect = document.getElementById('service');
    const goalsField = document.getElementById('goals');

        const serviceByPlan = {
      KID: 'Abbonamento KID',
      TEENAGER: 'Abbonamento TEENAGER',
      INFLUENCER: 'Abbonamento INFLUENCER',
      'INFLUENCER-PRO': 'Abbonamento INFLUENCER PRO',
      'BOOST-PROMO': 'BOOST PROMO',
      'BOOST-YOUTUBE': 'BOOST YOUTUBE'
    };

    if (serviceSelect && serviceByPlan[selectedPlan]) {
      serviceSelect.value = serviceByPlan[selectedPlan];
    }

    if (goalsField && !goalsField.value) {
      goalsField.value = `Sono interessato al pacchetto ${selectedPlan}. Vorrei verificare disponibilità slot, proposta su misura e prossimi step operativi.`;
    }

    trackEvent('pricing_plan_prefill', { plan: selectedPlan });
  }

  document.querySelectorAll('[data-year]').forEach((yearNode) => {
    yearNode.textContent = String(new Date().getFullYear());
  });

  const initWhatsAppFab = () => {
    if (document.querySelector('.wa-fab')) {
      return;
    }

    const fab = document.createElement('a');
    fab.className = 'wa-fab';
    fab.href = 'https://wa.me/41798827922?text=Ciao%20Upper%20Views%2C%20vorrei%20maggiori%20info';
    fab.target = '_blank';
    fab.rel = 'noopener noreferrer';
    fab.setAttribute('aria-label', 'Scrivici su WhatsApp');
    fab.style.left = '';
    fab.style.top = '';
    fab.innerHTML = "<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M12 3a9 9 0 0 0-7.8 13.5l-1 3.6 3.7-1A9 9 0 1 0 12 3Z'/><path class='wa-dot' d='M15.5 14.2c-.2-.1-1.3-.6-1.6-.7s-.4-.1-.6.1l-.4.5c-.2.2-.3.2-.6.1s-1.1-.4-2-1.3c-.7-.7-1.3-1.6-1.5-1.8s0-.4.1-.5l.3-.3c.1-.1.2-.3.3-.4s.1-.2.2-.3.1-.2 0-.4l-.7-1.8c-.2-.5-.4-.4-.5-.4h-.4a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.9 2c0 .3.1.7.2 1 .3 1 .9 1.8 1 1.9s1.8 2.8 4.3 3.9a9.1 9.1 0 0 0 1.7.6 4 4 0 0 0 1.8.1c.6-.1 1.3-.6 1.5-1.1s.2-1 .1-1.1-.2-.1-.4-.2Z'/></svg>";

    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let fabStartX = 0;
    let fabStartY = 0;
    let moved = false;

    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

    const onPointerMove = (event) => {
      if (!isDragging) return;
      const x = event.clientX || (event.touches && event.touches[0]?.clientX) || 0;
      const y = event.clientY || (event.touches && event.touches[0]?.clientY) || 0;
      const dx = x - dragStartX;
      const dy = y - dragStartY;
      const nextX = fabStartX + dx;
      const nextY = fabStartY + dy;
      const maxX = window.innerWidth - fab.offsetWidth - 8;
      const maxY = window.innerHeight - fab.offsetHeight - 8;
      fab.style.left = `${clamp(nextX, 8, maxX)}px`;
      fab.style.top = `${clamp(nextY, 8, maxY)}px`;
      moved = moved || Math.abs(dx) + Math.abs(dy) > 6;
    };

    const stopDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      fab.classList.remove('dragging');
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', stopDrag);
    };

    fab.addEventListener('pointerdown', (event) => {
      dragStartX = event.clientX;
      dragStartY = event.clientY;
      const rect = fab.getBoundingClientRect();
      fabStartX = rect.left;
      fabStartY = rect.top;
      fab.style.left = `${fabStartX}px`;
      fab.style.top = `${fabStartY}px`;
      fab.style.right = 'auto';
      fab.style.bottom = 'auto';
      isDragging = true;
      moved = false;
      fab.classList.add('dragging');
      fab.setPointerCapture(event.pointerId);
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', stopDrag);
    });

    fab.addEventListener('click', (event) => {
      if (moved) {
        event.preventDefault();
        moved = false;
      }
    });

    document.body.appendChild(fab);
  };

  initWhatsAppFab();
})();
