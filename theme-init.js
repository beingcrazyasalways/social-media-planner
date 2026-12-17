/* The Builder's Atlas — theme init (external so CSP script-src needs no unsafe-inline).
   Sets data-theme before paint: stored choice -> prefers-color-scheme -> dark. */
(function () {
  /* Early language resolution (before paint): ?lang= -> stored 'atlas-lang' -> Japanese browser -> English. */
  try {
    var q = new URLSearchParams(location.search).get('lang');
    var lang = null;
    if (q === 'ja' || q === 'en') { lang = q; try { localStorage.setItem('atlas-lang', q); } catch (e) {} }
    if (!lang) { var s = null; try { s = localStorage.getItem('atlas-lang'); } catch (e) {} if (s === 'ja' || s === 'en') lang = s; }
    if (!lang && (navigator.language || '').toLowerCase().indexOf('ja') === 0) lang = 'ja';
    if (!lang) lang = 'en';
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('data-lang', lang);
  } catch (e) {
    document.documentElement.setAttribute('lang', 'en');
    document.documentElement.setAttribute('data-lang', 'en');
  }
  try {
    var t = localStorage.getItem('atlas-theme');
    if (t !== 'light' && t !== 'dark') {
      t = (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) ? 'light' : 'dark';
    }
    document.documentElement.setAttribute('data-theme', t);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
  function bindThemeToggle() {
    var b = document.getElementById('themeToggle');
    if (!b) return;
    function sync() {
      b.setAttribute('aria-pressed', document.documentElement.getAttribute('data-theme') === 'light' ? 'true' : 'false');
      if (window.AtlasI18n) b.setAttribute('aria-label', window.AtlasI18n.t('common.themeAria'));
    }
    if (window.AtlasI18n) window.AtlasI18n.onChange(sync);
    b.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('atlas-theme', next); } catch (e) {}
      sync();
    });
    sync();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindThemeToggle);
  else bindThemeToggle();
})();

/* Atlas workshop visit registration.
   All Atlas demos share the beingcrazyasalways.github.io origin, so this
   records the visit in the hub's localStorage ('atlas-workshops': JSON array
   of slugs, 'atlas-domains': JSON array, 'atlas-badges': JSON array) exactly
   as the hub's seeWork() writes them. Direct/shared-link visits therefore
   count on the hub HUD and VISITED stamps, not only hub Live-Demo clicks.
   Fully defensive: any storage failure is ignored. */
(function () {
  try {
    var slug = 'social-media-planner', domain = 'social';
    function jread(key) {
      try { var v = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(v) ? v : []; }
      catch (e) { return []; }
    }
    function jwrite(key, arr) { try { localStorage.setItem(key, JSON.stringify(arr)); } catch (e) {} }
    var workshops = jread('atlas-workshops');
    if (workshops.indexOf(slug) < 0) { workshops.push(slug); jwrite('atlas-workshops', workshops); }
    var domains = jread('atlas-domains');
    if (domains.indexOf(domain) < 0) { domains.push(domain); jwrite('atlas-domains', domains); }
    var badges = jread('atlas-badges'), changed = false;
    if (badges.indexOf('Workshop Visitor') < 0) { badges.push('Workshop Visitor'); changed = true; }
    if (domains.length >= 4 && badges.indexOf('All Domains') < 0) { badges.push('All Domains'); changed = true; }
    if (changed) jwrite('atlas-badges', badges);
  } catch (e) { /* storage unavailable: demo unaffected */ }
})();
