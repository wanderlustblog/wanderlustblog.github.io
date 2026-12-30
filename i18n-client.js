/* ── WANDERLUST BLOG I18N (12 LANGUAGES, INSTANT UI, PARALLEL FAST CACHE) ── */
(function () {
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
    const navList = document.querySelector('nav ul');
    const style = document.createElement('style');
    style.textContent = `
      .wl-lang-wrap { position: relative; display: inline-flex; align-items: center; margin-left: 6px; }
      .wl-lang-btn {
        display: inline-flex; align-items: center; gap: 6px;
        background: #faf7f2; color: #0f0b07; border: 1px solid rgba(193,89,60,0.3);
        border-radius: 999px; padding: 5px 12px; font-family: 'Outfit', sans-serif;
        font-size: 12.5px; font-weight: 600; cursor: pointer; white-space: nowrap;
      }
      .wl-lang-btn:hover { border-color: #c1593c; color: #c1593c; }
      .wl-lang-menu {
        position: absolute; top: calc(100% + 6px); right: 0; min-width: 170px;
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
        .wl-lang-wrap { margin: 8px 0 0 0; }
        .wl-lang-menu { left: 0; right: auto; }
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

    if (navList) {
      const li = document.createElement('li');
      li.appendChild(wrap);
      navList.appendChild(li);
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
      } catch (_) {}
    }, true);
  }

  function init() {
    rewriteInternalLinks();
    addLanguageSwitcher();
    attachFormCollector();
    translatePage();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
