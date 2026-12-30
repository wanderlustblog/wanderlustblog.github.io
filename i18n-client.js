/* ── WANDERLUST BLOG I18N (12 LANGUAGES, INSTANT UI, PARALLEL FAST CACHE) ── */
(function () {
  if (window.__wlI18nLoaded) return;
  window.__wlI18nLoaded = true;

  const LANGS = {
    en: { name: 'English', native: 'English', dir: 'ltr' },
    af: { name: 'Afrikaans', native: 'Afrikaans', dir: 'ltr' },
    ar: { name: 'Arabic', native: 'العربية', dir: 'rtl' },
    bn: { name: 'Bengali', native: 'বাংলা', dir: 'ltr' },
    fr: { name: 'French', native: 'Français', dir: 'ltr' },
    de: { name: 'German', native: 'Deutsch', dir: 'ltr' },
    pt: { name: 'Portuguese', native: 'Português', dir: 'ltr' },
    ro: { name: 'Romanian', native: 'Română', dir: 'ltr' },
    ru: { name: 'Russian', native: 'Русский', dir: 'ltr' },
    es: { name: 'Spanish', native: 'Español', dir: 'ltr' },
    tr: { name: 'Turkish', native: 'Türkçe', dir: 'ltr' },
    ms: { name: 'Malay', native: 'Bahasa Melayu', dir: 'ltr' }
  };

  // Instant 0ms UI dictionary for nav, footer, and common labels
  const UI_DICT = {
    es: { Home: 'Inicio', Blog: 'Blog', 'Visa Guide': 'Guía de Visas', About: 'Acerca de', Contact: 'Contacto', Navigate: 'Navegar', Categories: 'Categorías', 'Follow Along': 'Síguenos', Europe: 'Europa', Asia: 'Asia', Africa: 'África', Americas: 'Américas', Oceania: 'Oceanía', Sitemap: 'Mapa del sitio', Subscribe: 'Suscribirse', 'Read More': 'Leer más' },
    fr: { Home: 'Accueil', Blog: 'Blog', 'Visa Guide': 'Guide des Visas', About: 'À propos', Contact: 'Contact', Navigate: 'Naviguer', Categories: 'Catégories', 'Follow Along': 'Suivez-nous', Europe: 'Europe', Asia: 'Asie', Africa: 'Afrique', Americas: 'Amériques', Oceania: 'Océanie', Sitemap: 'Plan du site', Subscribe: "S'abonner", 'Read More': 'Lire la suite' },
    de: { Home: 'Startseite', Blog: 'Blog', 'Visa Guide': 'Visum-Ratgeber', About: 'Über uns', Contact: 'Kontakt', Navigate: 'Navigation', Categories: 'Kategorien', 'Follow Along': 'Folgen', Europe: 'Europa', Asia: 'Asien', Africa: 'Afrika', Americas: 'Amerika', Oceania: 'Ozeanien', Sitemap: 'Sitemap', Subscribe: 'Abonnieren', 'Read More': 'Mehr lesen' },
    pt: { Home: 'Início', Blog: 'Blog', 'Visa Guide': 'Guia de Vistos', About: 'Sobre', Contact: 'Contato', Navigate: 'Navegar', Categories: 'Categorias', 'Follow Along': 'Siga-nos', Europe: 'Europa', Asia: 'Ásia', Africa: 'África', Americas: 'Américas', Oceania: 'Oceania', Sitemap: 'Mapa do site', Subscribe: 'Inscrever-se', 'Read More': 'Ler mais' },
    ar: { Home: 'الرئيسية', Blog: 'المدونة', 'Visa Guide': 'دليل التأشيرات', About: 'من نحن', Contact: 'اتصل بنا', Navigate: 'التنقل', Categories: 'الفئات', 'Follow Along': 'تابعنا', Europe: 'أوروبا', Asia: 'آسيا', Africa: 'أفريقيا', Americas: 'الأمريكتان', Oceania: 'أوقيانوسيا', Sitemap: 'خريطة الموقع', Subscribe: 'اشترك', 'Read More': 'اقرأ المزيد' },
    ru: { Home: 'Главная', Blog: 'Блог', 'Visa Guide': 'Визовый гид', About: 'О нас', Contact: 'Контакты', Navigate: 'Навигация', Categories: 'Категории', 'Follow Along': 'Подписывайтесь', Europe: 'Европа', Asia: 'Азия', Africa: 'Африка', Americas: 'Америка', Oceania: 'Океания', Sitemap: 'Карта сайта', Subscribe: 'Подписаться', 'Read More': 'Читать далее' },
    bn: { Home: 'হোম', Blog: 'ব্লগ', 'Visa Guide': 'ভিসা গাইড', About: 'আমাদের সম্পর্কে', Contact: 'যোগাযোগ', Navigate: 'নেভিগেট', Categories: 'বিভাগ', 'Follow Along': 'অনুসরণ করুন', Europe: 'ইউরোপ', Asia: 'এশিয়া', Africa: 'আফ্রিকা', Americas: 'আমেরিকা', Oceania: 'ওশেনিয়া', Sitemap: 'সাইটম্যাপ', Subscribe: 'সাবস্ক্রাইব', 'Read More': 'আরও পড়ুন' },
    tr: { Home: 'Ana Sayfa', Blog: 'Blog', 'Visa Guide': 'Vize Rehberi', About: 'Hakkımızda', Contact: 'İletişim', Navigate: 'Gezinme', Categories: 'Kategoriler', 'Follow Along': 'Takip Et', Europe: 'Avrupa', Asia: 'Asya', Africa: 'Afrika', Americas: 'Amerika', Oceania: 'Okyanusya', Sitemap: 'Site Haritası', Subscribe: 'Abone Ol', 'Read More': 'Devamını Oku' },
    af: { Home: 'Tuis', Blog: 'Blog', 'Visa Guide': 'Visumgids', About: 'Oor Ons', Contact: 'Kontak', Navigate: 'Navigeer', Categories: 'Kategorieë', 'Follow Along': 'Volg Ons', Europe: 'Europa', Asia: 'Asië', Africa: 'Afrika', Americas: 'Amerikas', Oceania: 'Oseanië', Sitemap: 'Werfkaart', Subscribe: 'Teken In', 'Read More': 'Lees Meer' },
    ro: { Home: 'Acasă', Blog: 'Blog', 'Visa Guide': 'Ghid Vize', About: 'Despre', Contact: 'Contact', Navigate: 'Navigare', Categories: 'Categorii', 'Follow Along': 'Urmărește-ne', Europe: 'Europa', Asia: 'Asia', Africa: 'Africa', Americas: 'Americi', Oceania: 'Oceania', Sitemap: 'Hartă site', Subscribe: 'Abonează-te', 'Read More': 'Citește mai mult' },
    ms: { Home: 'Utama', Blog: 'Blog', 'Visa Guide': 'Panduan Visa', About: 'Tentang Kami', Contact: 'Hubungi', Navigate: 'Navigasi', Categories: 'Kategori', 'Follow Along': 'Ikuti Kami', Europe: 'Eropah', Asia: 'Asia', Africa: 'Afrika', Americas: 'Amerika', Oceania: 'Oseania', Sitemap: 'Peta Laman', Subscribe: 'Langgan', 'Read More': 'Baca Lagi' }
  };

  const LANG_CODES = Object.keys(LANGS);
  const NON_EN = LANG_CODES.filter(c => c !== 'en');
  const PREFIX_RE = new RegExp('^/(' + NON_EN.join('|') + ')(?=/|$)');

  const pathParts = window.location.pathname.split('/').filter(Boolean);
  const currentLang = (pathParts.length > 0 && LANGS[pathParts[0]]) ? pathParts[0] : 'en';
  const basePath = window.location.pathname.replace(PREFIX_RE, '') || '/';

  // Auto-detect browser language on English root if user hasn't manually chosen
  try {
    const manual = localStorage.getItem('wl_lang_manual');
    if (!manual && currentLang === 'en') {
      const navLang = (navigator.language || navigator.userLanguage || 'en').slice(0, 2).toLowerCase();
      if (NON_EN.includes(navLang)) {
        const target = '/' + navLang + (basePath === '/' ? '/' : basePath) + window.location.search + window.location.hash;
        window.location.replace(target);
        return;
      }
    }
  } catch (_) {}

  document.documentElement.lang = currentLang;
  document.documentElement.dir = LANGS[currentLang].dir;

  function toLangUrl(href, lang) {
    if (!href || /^(mailto:|tel:|javascript:|#|https?:)/i.test(href)) return href;
    const u = new URL(href, window.location.href);
    if (u.origin !== window.location.origin) return href;
    const clean = u.pathname.replace(PREFIX_RE, '') || '/';
    if (/\.(svg|png|jpe?g|webp|gif|mp4|webm|xml|txt|css|js|json|ico)$/i.test(clean)) {
      return clean + u.search + u.hash;
    }
    const prefixed = lang === 'en' ? clean : ('/' + lang + (clean === '/' ? '/' : clean));
    return prefixed + u.search + u.hash;
  }

  function rewriteInternalLinks() {
    if (currentLang === 'en') return;
    document.querySelectorAll('a[href]').forEach(a => {
      const raw = a.getAttribute('href');
      if (!raw || /^(mailto:|tel:|javascript:|#|https?:)/i.test(raw)) return;
      a.setAttribute('href', toLangUrl(raw, currentLang));
    });
  }

  function addLanguageSwitcher() {
    const nav = document.querySelector('nav');
    const navList = document.querySelector('nav ul');
    const style = document.createElement('style');
    style.textContent = `
      nav .nav-logo { margin-right: auto; }
      .wl-lang-wrap { position: relative; display: inline-flex; align-items: center; margin-left: 10px; flex-shrink: 0; }
      .wl-lang-btn {
        display: inline-flex; align-items: center; gap: 6px;
        background: #faf7f2; color: #0f0b07; border: 1px solid rgba(193,89,60,0.3);
        border-radius: 999px; padding: 5px 12px; font-family: 'Outfit', sans-serif;
        font-size: 12.5px; font-weight: 600; cursor: pointer; white-space: nowrap;
      }
      .wl-lang-btn:hover { border-color: #c1593c; color: #c1593c; }
      .wl-lang-menu {
        position: absolute; top: calc(100% + 6px); right: 0; left: auto; min-width: 170px;
        background: #ffffff; border: 1px solid #e5ddd2; border-radius: 10px;
        box-shadow: 0 12px 28px rgba(15,11,7,0.14); padding: 6px;
        display: none; z-index: 1200; max-height: 320px; overflow-y: auto;
      }
      .wl-lang-menu.open { display: block; }
      .wl-lang-opt {
        display: flex; justify-content: space-between; align-items: center;
        padding: 7px 10px; border-radius: 6px; font-size: 12.5px;
        color: #0f0b07; text-decoration: none; font-family: 'Outfit', sans-serif;
      }
      .wl-lang-opt:hover { background: #faf7f2; color: #c1593c; }
      .wl-lang-opt.active { background: #c1593c; color: #ffffff; font-weight: 600; }
      @media (max-width: 900px) {
        .wl-lang-wrap { margin: 0 8px 0 0; }
        .wl-lang-btn { padding: 4px 10px; font-size: 12px; }
        .wl-lang-menu { right: 0; left: auto; }
      }
    `;
    document.head.appendChild(style);

    const wrap = document.createElement('div');
    wrap.className = 'wl-lang-wrap';
    wrap.innerHTML = `
      <button type="button" class="wl-lang-btn" aria-haspopup="true" aria-expanded="false">
        <span>${LANGS[currentLang].native}</span>
        <span style="font-size:10px;opacity:0.75">▼</span>
      </button>
      <div class="wl-lang-menu" role="menu">
        ${LANG_CODES.map(code => `
          <a href="${toLangUrl(basePath, code)}" data-lang="${code}" class="wl-lang-opt ${code === currentLang ? 'active' : ''}" role="menuitem">
            <span>${LANGS[code].native}</span>
            <span style="font-size:11px;opacity:0.7">${code.toUpperCase()}</span>
          </a>
        `).join('')}
      </div>
    `;

    const btn = wrap.querySelector('.wl-lang-btn');
    const menu = wrap.querySelector('.wl-lang-menu');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', () => {
      menu.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
    wrap.querySelectorAll('.wl-lang-opt').forEach(opt => {
      opt.addEventListener('click', () => {
        try { localStorage.setItem('wl_lang_manual', opt.dataset.lang); } catch (_) {}
      });
    });

    if (nav) {
      const toggleBtn = nav.querySelector('.nav-toggle, .menu-btn, #navToggle, #menuBtn');
      if (toggleBtn) {
        nav.insertBefore(wrap, toggleBtn);
      } else if (navList && navList.parentNode === nav) {
        nav.appendChild(wrap);
      } else {
        nav.appendChild(wrap);
      }
    } else {
      wrap.style.cssText = 'position:fixed;top:14px;right:14px;z-index:1200;';
      document.body.appendChild(wrap);
    }
  }

  // Parallel batched translation with instant UI dictionary + localStorage cache
  async function translatePage() {
    if (currentLang === 'en') return;

    const cacheKey = 'wl_tr_' + currentLang + '_v1';
    let cache = Object.assign({}, UI_DICT[currentLang] || {});
    try {
      const stored = JSON.parse(localStorage.getItem(cacheKey) || '{}');
      cache = Object.assign(stored, cache);
    } catch (_) {}

    const nodes = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const p = node.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        if (/^(SCRIPT|STYLE|NOSCRIPT|CODE|PRE|TEXTAREA|SVG)$/i.test(p.tagName)) return NodeFilter.FILTER_REJECT;
        if (p.closest('.wl-lang-wrap')) return NodeFilter.FILTER_REJECT;
        const t = node.nodeValue.trim();
        if (!t || t.length < 2 || /^[\d\s\W]+$/.test(t)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let n;
    while ((n = walker.nextNode())) nodes.push(n);

    const unique = [];
    const seen = new Set();
    nodes.forEach(node => {
      const t = node.nodeValue.trim();
      if (!cache[t] && !seen.has(t)) {
        seen.add(t);
        unique.push(t);
      }
    });

    function applyCache() {
      nodes.forEach(node => {
        const raw = node.nodeValue;
        const t = raw.trim();
        if (cache[t]) {
          node.nodeValue = raw.replace(t, cache[t]);
        }
      });
    }

    applyCache();
    if (!unique.length) return;

    const BATCH = 30;
    const batches = [];
    for (let i = 0; i < unique.length; i += BATCH) {
      batches.push(unique.slice(i, i + BATCH));
    }

    const CONCURRENCY = 4;
    let idx = 0;
    async function worker() {
      while (idx < batches.length) {
        const slice = batches[idx++];
        const joined = slice.join('\n|||WL_SEP|||\n');
        try {
          const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=' +
            encodeURIComponent(currentLang) + '&dt=t&q=' + encodeURIComponent(joined);
          const res = await fetch(url);
          if (!res.ok) continue;
          const data = await res.json();
          const translated = (data[0] || []).map(x => x[0]).join('');
          const partsOut = translated.split(/\s*\|\|\|\s*WL_SEP\s*\|\|\|\s*/i);
          if (partsOut.length === slice.length) {
            slice.forEach((src, j) => {
              if (partsOut[j]) cache[src] = partsOut[j].trim();
            });
          }
        } catch (_) {}
      }
    }

    await Promise.all(Array.from({ length: Math.min(CONCURRENCY, batches.length) }, worker));
    applyCache();
    try { localStorage.setItem(cacheKey, JSON.stringify(cache)); } catch (_) {}
  }

  function attachFormCollector() {
    document.addEventListener('submit', function (e) {
      const form = e.target;
      if (!form || form.tagName !== 'FORM') return;
      try {
        const fd = new FormData(form);
        const fields = {};
        let name = '';
        let email = '';
        let topic = form.id === 'nlForm' ? 'Newsletter' : 'Contact / Enquiry';
        let message = '';
        fd.forEach((val, key) => {
          const v = String(val || '').trim();
          if (!v || key.startsWith('_')) return;
          fields[key] = v;
          if (!name && /name/i.test(key)) name = v;
          if (!email && /email/i.test(key)) email = v;
          if (/subject|topic|reason/i.test(key)) topic = v;
          if (/message|comment|detail|note/i.test(key)) message = v;
        });
        if (!email && form.querySelector('input[type="email"]')) {
          email = form.querySelector('input[type="email"]').value.trim();
        }
        const entry = {
          date: new Date().toLocaleString(),
          lang: currentLang,
          page: window.location.pathname,
          type: form.id === 'nlForm' ? 'Newsletter' : 'Contact Form',
          name: name || (email ? email.split('@')[0] : 'Visitor'),
          email: email || '-',
          topic: topic,
          message: message || Object.entries(fields).map(([k, v]) => `${k}: ${v}`).join(' | ')
        };
        const list = JSON.parse(localStorage.getItem('wl_admin_enquiries') || '[]');
        list.unshift(entry);
        localStorage.setItem('wl_admin_enquiries', JSON.stringify(list.slice(0, 200)));

        // Fast non-blocking submit + open ONE thank-you.html in a new tab, keep current page open
        if (form.id !== 'nlForm' && form.id !== 'contactForm') {
          e.preventDefault();
          e.stopImmediatePropagation();
          if (!form.checkValidity()) { form.reportValidity(); return; }

          const now = Date.now();
          if (form._wlSubmitting && (now - form._wlSubmitting) < 2000) return;
          form._wlSubmitting = now;

          const btn = form.querySelector('button[type="submit"]');
          const origBtnText = btn ? btn.textContent : '';
          try { sessionStorage.setItem('wl_name', name || ''); } catch (_) {}

          const tyUrl = toLangUrl('/thank-you.html', currentLang);
          window.open(tyUrl, '_blank', 'noopener');

          const payload = Object.assign({}, fields, {
            page: window.location.href,
            _subject: 'New Enquiry (' + currentLang.toUpperCase() + ') — WanderLust Blog',
            _captcha: 'false',
            _template: 'table'
          });
          try {
            fetch('https://formsubmit.co/ajax/wander.lustblog@outlook.com', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
              body: JSON.stringify(payload),
              keepalive: true
            }).catch(() => {});
          } catch (_) {}

          form.reset();
          if (btn) {
            btn.disabled = false;
            btn.textContent = '✓ Sent!';
            setTimeout(() => { btn.textContent = origBtnText || 'Send Message'; }, 3500);
          }
        }
      } catch (_) {}
    }, true);
  }

  function injectUniversalContactForm() {
    if (/thank-you\.html/i.test(window.location.pathname)) return;
    const existingForm = document.querySelector('form:not(#nlForm)');
    const footer = document.querySelector('footer');

    const style = document.createElement('style');
    style.textContent = `
      .wl-qc-wrap {
        max-width: 920px; margin: 3.5rem auto 2.5rem; padding: 2.2rem 2rem;
        background: #ffffff; border: 1px solid rgba(193,89,60,0.22);
        border-radius: 16px; box-shadow: 0 12px 34px rgba(15,11,7,0.06);
        font-family: 'Outfit', system-ui, sans-serif;
      }
      .wl-qc-head { text-align: center; margin-bottom: 1.5rem; }
      .wl-qc-eyebrow {
        font-size: 0.72rem; letter-spacing: 3px; text-transform: uppercase;
        color: #c1593c; font-weight: 700; margin-bottom: 0.4rem;
      }
      .wl-qc-head h2 {
        font-family: 'Cormorant Garamond', Georgia, serif;
        font-size: clamp(1.7rem, 3vw, 2.3rem); color: #0f0b07; margin-bottom: 0.4rem;
      }
      .wl-qc-head p { font-size: 0.94rem; color: #7a6d5e; }
      .wl-qc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem; }
      .wl-qc-field { display: flex; flex-direction: column; gap: 5px; }
      .wl-qc-field label { font-size: 0.8rem; font-weight: 600; color: #4b3f35; }
      .wl-qc-field input, .wl-qc-field textarea, .wl-qc-field select {
        width: 100%; padding: 0.75rem 0.95rem; border: 1px solid #d6cbbd;
        border-radius: 8px; font-family: inherit; font-size: 0.92rem;
        background: #faf7f2; color: #0f0b07; outline: none; transition: border-color 0.2s, background 0.2s;
      }
      .wl-qc-field input:focus, .wl-qc-field textarea:focus, .wl-qc-field select:focus {
        border-color: #c1593c; background: #ffffff;
      }
      .wl-qc-actions { display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; margin-top: 1rem; }
      .wl-qc-btn {
        background: #c1593c; color: #ffffff; border: none; border-radius: 8px;
        padding: 0.85rem 2rem; font-size: 0.95rem; font-weight: 700;
        cursor: pointer; font-family: inherit; transition: background 0.2s, transform 0.15s;
      }
      .wl-qc-btn:hover { background: #a84530; transform: translateY(-1px); }
      .wl-qc-btn:disabled { opacity: 0.65; cursor: not-allowed; }
      .wl-qc-fab {
        position: fixed; right: 18px; bottom: 18px; z-index: 950;
        background: #c1593c; color: #ffffff; border: 2px solid #ffffff;
        border-radius: 999px; padding: 10px 18px; font-family: 'Outfit', sans-serif;
        font-size: 13.5px; font-weight: 700; cursor: pointer;
        box-shadow: 0 8px 24px rgba(193,89,60,0.35);
      }
      .wl-qc-fab:hover { background: #a84530; }
      @media (max-width: 700px) {
        .wl-qc-wrap { margin: 2rem 1rem; padding: 1.5rem 1.2rem; }
        .wl-qc-grid { grid-template-columns: 1fr; }
      }
    `;
    document.head.appendChild(style);

    let targetEl = existingForm;
    if (!existingForm && footer && footer.parentNode) {
      const sec = document.createElement('section');
      sec.id = 'wl-quick-contact';
      sec.className = 'wl-qc-wrap';
      sec.innerHTML = `
        <div class="wl-qc-head">
          <div class="wl-qc-eyebrow">Quick Enquiry</div>
          <h2>Have a Question or Story Idea?</h2>
          <p>Send us a quick message from any page — we reply within 48 hours.</p>
        </div>
        <form id="wlQuickForm">
          <div class="wl-qc-grid">
            <div class="wl-qc-field">
              <label for="wlq-name">Your Name *</label>
              <input id="wlq-name" name="name" type="text" placeholder="e.g. Aarav Sharma" required>
            </div>
            <div class="wl-qc-field">
              <label for="wlq-email">Email Address *</label>
              <input id="wlq-email" name="email" type="email" placeholder="you@example.com" required>
            </div>
          </div>
          <div class="wl-qc-field" style="margin-bottom:1rem">
            <label for="wlq-topic">Topic</label>
            <select id="wlq-topic" name="topic">
              <option value="Travel Question">Travel Question / Itinerary Help</option>
              <option value="Visa Guide Question">Visa &amp; Entry Question</option>
              <option value="Collaboration / Partnership">Collaboration / Partnership</option>
              <option value="General Feedback">General Feedback</option>
            </select>
          </div>
          <div class="wl-qc-field">
            <label for="wlq-msg">Message *</label>
            <textarea id="wlq-msg" name="message" rows="3" placeholder="Tell us your destination, travel month, or question..." required></textarea>
          </div>
          <div class="wl-qc-actions">
            <button type="submit" class="wl-qc-btn" id="wlq-btn">Send Message →</button>
          </div>
        </form>
      `;
      footer.parentNode.insertBefore(sec, footer);
      targetEl = sec;
    }

    if (targetEl) {
      const fab = document.createElement('button');
      fab.type = 'button';
      fab.className = 'wl-qc-fab';
      fab.textContent = '✉ Quick Contact';
      fab.addEventListener('click', () => {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const inp = targetEl.querySelector('input:not([type="hidden"])');
        if (inp) setTimeout(() => inp.focus(), 400);
      });
      document.body.appendChild(fab);
    }
  }

  function renderCustomFooter() {
    const oldFooter = document.querySelector('footer');
    if (!oldFooter || document.getElementById('wl-custom-footer')) return;
    const oldBot = document.querySelector('.fbot');
    if (oldBot) oldBot.remove();

    const style = document.createElement('style');
    style.textContent = `
      @keyframes wlBgDrift {
        0%, 100% { transform: scale(1.03) translate(0, 0); }
        50% { transform: scale(1.08) translate(-1%, -1%); }
      }
      @keyframes wlLogoFloat {
        0%, 100% { transform: translateY(0) rotate(0deg); }
        50% { transform: translateY(-3px) rotate(3deg); }
      }
      @keyframes wlGradientFlow {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      #wl-custom-footer {
        position: relative;
        overflow: hidden;
        background: linear-gradient(125deg, #160e0a 0%, #4b1d12 48%, #7b2e1b 78%, #160e0a 100%);
        background-size: 220% 220%;
        animation: wlGradientFlow 13s ease infinite;
        color: #faf7f2;
        font-family: 'Outfit', system-ui, -apple-system, sans-serif;
        border-top: 2px solid rgba(212, 168, 83, 0.35);
        width: 100%;
        display: block;
        padding: 0;
        margin: 0;
      }
      .wl-f-bg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
        opacity: 0.14;
        mix-blend-mode: soft-light;
        filter: blur(1px);
        animation: wlBgDrift 18s ease-in-out infinite;
        pointer-events: none;
      }
      .wl-f-inner {
        position: relative;
        z-index: 2;
        max-width: 1280px;
        margin: 0 auto;
        padding: 46px 28px 26px;
      }
      .wl-f-top {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 22px;
        padding-bottom: 28px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.15);
      }
      .wl-f-brand { display: flex; align-items: center; gap: 14px; }
      .wl-f-logobox {
        width: 50px;
        height: 50px;
        border-radius: 14px;
        background: #faf7f2;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 10px 24px rgba(0, 0, 0, 0.35);
        animation: wlLogoFloat 4.5s ease-in-out infinite;
        flex-shrink: 0;
      }
      .wl-f-word {
        font-family: 'Cormorant Garamond', Georgia, serif;
        font-size: 32px;
        font-weight: 700;
        letter-spacing: 0.02em;
        line-height: 1;
        color: #ffffff;
      }
      .wl-f-word em { color: #f6d38b; font-style: italic; }
      .wl-f-tag { font-size: 13px; color: rgba(250, 247, 242, 0.8); max-width: 340px; margin-top: 8px; line-height: 1.55; }
      .wl-f-mail { color: #faf7f2; font-size: 14px; font-weight: 600; text-decoration: none; }
      .wl-f-mail:hover { color: #f6d38b; text-decoration: underline; }
      .wl-f-lang-wrap { position: relative; }
      .wl-f-lang-lbl { font-size: 11px; color: #f6d38b; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 6px; }
      .wl-f-lang-btn {
        background: #faf7f2;
        color: #0f0b07;
        border: none;
        border-radius: 999px;
        padding: 8px 16px;
        font-size: 13px;
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        gap: 10px;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
        cursor: pointer;
        font-family: inherit;
      }
      .wl-f-lang-menu {
        position: absolute;
        bottom: calc(100% + 8px);
        right: 0;
        min-width: 175px;
        background: #ffffff;
        border-radius: 12px;
        padding: 6px;
        box-shadow: 0 14px 32px rgba(0, 0, 0, 0.3);
        display: none;
        z-index: 1200;
        max-height: 280px;
        overflow-y: auto;
      }
      .wl-f-lang-menu.open { display: block; }
      .wl-f-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 28px;
        padding: 28px 0;
      }
      .wl-f-ctitle {
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: #f6d38b;
        margin-bottom: 12px;
      }
      .wl-f-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 8px; }
      .wl-f-link {
        position: relative;
        display: inline-block;
        color: rgba(250, 247, 242, 0.9);
        text-decoration: none;
        font-size: 13.5px;
        font-weight: 500;
        padding: 2px 0;
        transition: color 0.2s ease, transform 0.2s ease;
      }
      .wl-f-link:hover { color: #f6d38b; transform: translateX(3px); }
      .wl-f-socials { display: flex; flex-wrap: wrap; gap: 10px; padding-top: 4px; }
      .wl-f-sbtn {
        width: 38px;
        height: 38px;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.95);
        border: 1px solid rgba(255, 255, 255, 0.25);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 6px 14px rgba(0, 0, 0, 0.25);
        transition: transform 0.2s ease, box-shadow 0.2s ease;
        text-decoration: none;
      }
      .wl-f-sbtn:hover { transform: translateY(-3px) scale(1.08); box-shadow: 0 10px 20px rgba(246, 211, 139, 0.35); }
      .wl-f-bot {
        padding-top: 18px;
        border-top: 1px solid rgba(255, 255, 255, 0.15);
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        font-size: 12.5px;
        color: rgba(250, 247, 242, 0.75);
      }
      @media (max-width: 820px) {
        .wl-f-grid { grid-template-columns: repeat(2, 1fr); gap: 22px; }
        .wl-f-inner { padding: 36px 20px 22px; }
      }
      @media (max-width: 480px) {
        .wl-f-lang-menu { left: 0; right: auto; }
      }
    `;
    document.head.appendChild(style);

    const newFooter = document.createElement('footer');
    newFooter.id = 'wl-custom-footer';
    newFooter.innerHTML = `
      <img class="wl-f-bg" src="/images/footer-bg.jpg" alt="" loading="lazy" decoding="async"/>
      <div class="wl-f-inner">
        <div class="wl-f-top">
          <div>
            <div class="wl-f-brand">
              <div class="wl-f-logobox">
                <svg width="32" height="32" viewBox="0 0 38 38" fill="none" aria-hidden="true">
                  <circle cx="19" cy="19" r="18" fill="#c1593c"/>
                  <path d="M8 24 Q12 13 19 21 Q26 29 30 15" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>
                  <circle cx="19" cy="10" r="3.2" fill="#d4a853"/>
                </svg>
              </div>
              <div class="wl-f-word">WANDER<em>LUST</em></div>
            </div>
            <p class="wl-f-tag">Authentic travel stories, visa guides, and honest itineraries from 120+ countries since 2021.</p>
          </div>
          <div><a class="wl-f-mail" href="mailto:wander.lustblog@outlook.com">wander.lustblog@outlook.com</a></div>
          <div class="wl-f-lang-wrap">
            <div class="wl-f-lang-lbl">Language</div>
            <button type="button" class="wl-f-lang-btn" aria-haspopup="true" aria-expanded="false">
              <span style="color:#c1593c">✦</span>
              <span>${LANGS[currentLang].native}</span>
              <span style="font-size:10px;opacity:0.75">▼</span>
            </button>
            <div class="wl-f-lang-menu" role="menu">
              ${LANG_CODES.map(code => `
                <a href="${toLangUrl(basePath, code)}" data-lang="${code}" class="wl-lang-opt ${code === currentLang ? 'active' : ''}" role="menuitem">
                  <span>${LANGS[code].native}</span>
                  <span style="font-size:11px;opacity:0.7">${code.toUpperCase()}</span>
                </a>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="wl-f-grid">
          <div>
            <div class="wl-f-ctitle">Navigate</div>
            <ul class="wl-f-list">
              <li><a class="wl-f-link" href="${toLangUrl('/index.html', currentLang)}">Home</a></li>
              <li><a class="wl-f-link" href="${toLangUrl('/blog.html', currentLang)}">Blog</a></li>
              <li><a class="wl-f-link" href="${toLangUrl('/visa.html', currentLang)}">Visa Guide</a></li>
              <li><a class="wl-f-link" href="${toLangUrl('/about.html', currentLang)}">About</a></li>
              <li><a class="wl-f-link" href="${toLangUrl('/contact.html', currentLang)}">Contact</a></li>
              <li><a class="wl-f-link" href="/sidemap.html">Sitemap</a></li>
            </ul>
          </div>
          <div>
            <div class="wl-f-ctitle">Destinations</div>
            <ul class="wl-f-list">
              <li><a class="wl-f-link" href="${toLangUrl('/blog.html', currentLang)}">Europe</a></li>
              <li><a class="wl-f-link" href="${toLangUrl('/blog.html', currentLang)}">Asia</a></li>
              <li><a class="wl-f-link" href="${toLangUrl('/blog.html', currentLang)}">India</a></li>
              <li><a class="wl-f-link" href="${toLangUrl('/blog.html', currentLang)}">Africa</a></li>
              <li><a class="wl-f-link" href="${toLangUrl('/blog.html', currentLang)}">Americas</a></li>
              <li><a class="wl-f-link" href="${toLangUrl('/blog.html', currentLang)}">Oceania</a></li>
            </ul>
          </div>
          <div>
            <div class="wl-f-ctitle">Visa &amp; Guides</div>
            <ul class="wl-f-list">
              <li><a class="wl-f-link" href="${toLangUrl('/visa.html', currentLang)}">All Visa Guides</a></li>
              <li><a class="wl-f-link" href="${toLangUrl('/blog.html', currentLang)}">2027 Travel Guides</a></li>
              <li><a class="wl-f-link" href="${toLangUrl('/blog/art-of-slow-travel.html', currentLang)}">Slow Travel</a></li>
              <li><a class="wl-f-link" href="${toLangUrl('/blog.html', currentLang)}">Travel Tips</a></li>
            </ul>
          </div>
          <div>
            <div class="wl-f-ctitle">Follow Along</div>
            <div class="wl-f-socials">
              <a class="wl-f-sbtn" href="https://www.instagram.com/wanderluststories.co/" target="_blank" rel="noopener" title="Instagram" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24"><defs><linearGradient id="wlIg" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stop-color="#feda75"/><stop offset="45%" stop-color="#fa7e1e"/><stop offset="70%" stop-color="#d62976"/><stop offset="100%" stop-color="#4f5bd5"/></linearGradient></defs><rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#wlIg)"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="#fff" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.3" fill="#fff"/></svg>
              </a>
              <a class="wl-f-sbtn" href="https://www.youtube.com/@wanderlust_travelblog" target="_blank" rel="noopener" title="YouTube" aria-label="YouTube">
                <svg width="22" height="22" viewBox="0 0 24 24"><path d="M22.5 7.1a2.9 2.9 0 0 0-2-2C18.7 4.6 12 4.6 12 4.6s-6.7 0-8.5.5a2.9 2.9 0 0 0-2 2A30 30 0 0 0 1 12a30 30 0 0 0 .5 4.9 2.9 2.9 0 0 0 2 2c1.8.5 8.5.5 8.5.5s6.7 0 8.5-.5a2.9 2.9 0 0 0 2-2A30 30 0 0 0 23 12a30 30 0 0 0-.5-4.9z" fill="#FF0000"/><polygon points="9.8,15.2 15.6,12 9.8,8.8" fill="#fff"/></svg>
              </a>
              <a class="wl-f-sbtn" href="https://x.com/wanderlust_trl" target="_blank" rel="noopener" title="Twitter / X" aria-label="Twitter / X">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#0f0b07"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a class="wl-f-sbtn" href="https://www.facebook.com/profile.php?id=61593307527985" target="_blank" rel="noopener" title="Facebook" aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" fill="#1877F2"/><path d="M15.1 12.6l.4-2.6h-2.5V8.3c0-.7.3-1.4 1.5-1.4h1.1V4.7s-1-.2-2-.2c-2 0-3.3 1.2-3.3 3.4V10H8v2.6h2.3V19h2.7v-6.4h2.1z" fill="#fff"/></svg>
              </a>
              <a class="wl-f-sbtn" href="https://www.pinterest.com/wanderlustblogtravel/" target="_blank" rel="noopener" title="Pinterest" aria-label="Pinterest">
                <svg width="20" height="20" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" fill="#E60023"/><path d="M12.2 6.2c-3.1 0-4.9 2.1-4.9 4.4 0 1.1.6 2.4 1.6 2.8.2.1.3 0 .3-.2l.3-1.1c0-.1 0-.2-.1-.3-.4-.4-.6-1-.6-1.6 0-1.6 1.2-3 3.2-3 1.7 0 2.9 1.1 2.9 2.7 0 1.9-1 3.3-2.2 3.3-.7 0-1.2-.6-1-1.3.2-.8.6-1.7.6-2.3 0-.5-.3-1-.9-1-.7 0-1.3.7-1.3 1.7 0 .6.2 1 .2 1l-.9 3.6c-.2.9 0 2 .1 2.2 0 .1.1.1.2 0 .1-.1 1-1.3 1.3-2.3l.4-1.6c.4.7 1.3 1.2 2.3 1.2 2.5 0 4.3-2.3 4.3-5.2.1-2.6-2.1-4.9-5-4.9z" fill="#fff"/></svg>
              </a>
              <a class="wl-f-sbtn" href="https://www.linkedin.com/company/wandertravellust" target="_blank" rel="noopener" title="LinkedIn" aria-label="LinkedIn">
                <svg width="20" height="20" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2"/><path d="M7.5 10v7M7.5 7v.5M11 17v-4.2c0-1.5 1-2.3 2.2-2.3s2 .8 2 2.3V17M11 10v7" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>
              </a>
              <a class="wl-f-sbtn" href="https://bsky.app/profile/wander-lustblog.bsky.social" target="_blank" rel="noopener" title="Bluesky" aria-label="Bluesky">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="#0085FF"><path d="M12 10.8c-1.1-2.1-4.1-6-6.9-7.9C2.5 1.1 1.5 1.6 1.5 3.6c0 1.4.8 4.4 1.3 5.7 1.1 2.9 4 3.8 6.8 3.4-4 .6-7.6 2-3.4 7.1 4.6 4.7 5.8-1 5.8-1s1.2 5.7 5.8 1c4.2-5.1.6-6.5-3.4-7.1 2.8.4 5.7-.5 6.8-3.4.5-1.3 1.3-4.3 1.3-5.7 0-2-1-2.5-3.6-.7-2.8 1.9-5.8 5.8-6.9 7.9z"/></svg>
              </a>
            </div>
          </div>
        </div>

        <div class="wl-f-bot">
          <span>© 2026 WanderLust Blog. All rights reserved.</span>
          <span>Real journeys. Real people. 12 Languages.</span>
        </div>
      </div>
    `;
    oldFooter.parentNode.replaceChild(newFooter, oldFooter);

    const fBtn = newFooter.querySelector('.wl-f-lang-btn');
    const fMenu = newFooter.querySelector('.wl-f-lang-menu');
    fBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = fMenu.classList.toggle('open');
      fBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', () => {
      fMenu.classList.remove('open');
      fBtn.setAttribute('aria-expanded', 'false');
    });
    newFooter.querySelectorAll('.wl-lang-opt').forEach(opt => {
      opt.addEventListener('click', () => {
        try { localStorage.setItem('wl_lang_manual', opt.dataset.lang); } catch (_) {}
      });
    });
  }

  function init() {
    rewriteInternalLinks();
    addLanguageSwitcher();
    renderCustomFooter();
    injectUniversalContactForm();
    attachFormCollector();
    translatePage();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
