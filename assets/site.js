/* Shared DATUM behaviour: campaign context for booking links, analytics events, cookie consent. */
(function () {
  var C = window.DATUM_CONFIG || {};
  window.dataLayer = window.dataLayer || [];

  // Traffic that should not count as conversions: automated browsers, link scanners and internal visits.
  // Visit any page once with ?internal=1 to mark this browser as internal (?internal=0 clears it).
  var BOT = navigator.webdriver || /bot|crawl|spider|slurp|preview|scan|headless|lighthouse|facebookexternalhit|linkedinbot|skypeuripreview|proofpoint|mimecast|barracuda/i.test(navigator.userAgent);
  try { var iq = new URLSearchParams(location.search).get('internal'); if (iq === '1') localStorage.setItem('datum_internal', '1'); if (iq === '0') localStorage.removeItem('datum_internal'); } catch (e) {}
  var INTERNAL = false; try { INTERNAL = localStorage.getItem('datum_internal') === '1'; } catch (e) {}
  // QA debug mode: ?datum_debug=1 (for this tab; ?datum_debug=0 ends it). Events are recorded in window.datumEvents and the console,
  // automated browsers are allowed through, and all traffic is marked internal so it can be filtered out of reports.
  var DEBUG = false;
  try { var dq = new URLSearchParams(location.search).get('datum_debug'); if (dq === '1') sessionStorage.setItem('datum_debug', '1'); if (dq === '0') sessionStorage.removeItem('datum_debug'); DEBUG = sessionStorage.getItem('datum_debug') === '1'; } catch (e) {}
  if (DEBUG) { BOT = false; INTERNAL = true; window.datumEvents = window.datumEvents || []; }

  // Keep campaign parameters for the whole visit so the booking form can pass them on
  var KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'segment', 'role', 'challenge', 'region'];
  var qs = new URLSearchParams(location.search), saved = {};
  try { saved = JSON.parse(sessionStorage.getItem('datum_ctx') || '{}'); } catch (e) {}
  KEYS.forEach(function (k) { if (qs.get(k)) saved[k] = qs.get(k).slice(0, 80); });
  if (!saved.landing) saved.landing = location.pathname;
  try { sessionStorage.setItem('datum_ctx', JSON.stringify(saved)); } catch (e) {}
  window.datumContext = saved;

  var ONCE = /^(page_context|campaign_landing|demo_start|demo_complete|assessment_start|assessment_complete|roi_used|roi_completed|video_start|video_complete|booking_start|meeting_booked|consultation_request_submitted)$/, SEEN = {};
  function track(name, params) {
    params = params || {};
    params.page = location.pathname;
    if (BOT) return;
    // Milestone events count once per page view
    if (ONCE.test(name)) { var dk = name + '|' + (params.video || ''); if (SEEN[dk]) return; SEEN[dk] = 1; }
    // Attribution on every event: campaign parameters, first landing page and chosen context (never personal data)
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'landing', 'segment', 'role', 'challenge', 'region'].forEach(function (k) { if (saved[k] && params[k] == null) params[k] = saved[k]; });
    if (INTERNAL) params.traffic_type = 'internal';
    window.dataLayer.push(Object.assign({ event: name }, params));
    if (DEBUG) { window.datumEvents.push(Object.assign({ event: name }, params)); try { console.info('[datum event]', name, params); } catch (e) {} }
    if (typeof window.gtag === 'function') window.gtag('event', name, params);
  }
  window.datumTrack = track;

  // Analytics load only after the visitor accepts (and never for bots). Without IDs configured, nothing loads and no banner shows.
  var HAS_AN = !!(C.ga4Id || C.clarityId), CKEY = 'datum_consent';
  function consent() { try { return localStorage.getItem(CKEY); } catch (e) { return null; } }
  function loadAnalytics() {
    if (BOT || window.__datumAn) return; window.__datumAn = 1;
    if (C.ga4Id) {
      var g = document.createElement('script'); g.async = true; g.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(C.ga4Id);
      document.head.appendChild(g);
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      var gc = { anonymize_ip: true }; if (INTERNAL) gc.traffic_type = 'internal';
      window.gtag('config', C.ga4Id, gc);
    }
    if (C.clarityId) {
      (function (c, l, a, r, i, t, y) { c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); }; t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i; y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y); })(window, document, 'clarity', 'script', C.clarityId);
      if (INTERNAL) window.clarity('set', 'internal', '1');
    }
  }
  function banner() {
    if (document.getElementById('ck')) return;
    var b = document.createElement('div'); b.id = 'ck'; b.className = 'ck'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Cookie preferences');
    b.innerHTML = '<p><b>Cookies on this site</b>We use analytics cookies to see which pages help contractors, so we can improve them. Nothing is tracked unless you accept. <a href="https://www.solulab.com/privacy-policy/" target="_blank" rel="noopener">Privacy policy</a></p>' +
      '<div class="ck-b"><button type="button" class="ck-no">Decline</button><button type="button" class="ck-yes">Accept analytics</button></div>';
    b.querySelector('.ck-yes').addEventListener('click', function () { try { localStorage.setItem(CKEY, 'yes'); } catch (e) {} b.remove(); loadAnalytics(); });
    b.querySelector('.ck-no').addEventListener('click', function () { try { localStorage.setItem(CKEY, 'no'); } catch (e) {} b.remove(); });
    document.body.appendChild(b);
  }
  function onReady(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }
  if (HAS_AN && !BOT) {
    if (consent() === 'yes') loadAnalytics();
    else if (consent() !== 'no') onReady(banner);
    // "Cookie settings" in the footer lets visitors change their mind
    onReady(function () {
      var leg = document.querySelector('.x-footer-bottom span'); if (!leg) return;
      var l = document.createElement('a'); l.href = '#'; l.textContent = 'Cookie settings';
      l.addEventListener('click', function (e) { e.preventDefault(); try { localStorage.removeItem(CKEY); } catch (x) {} banner(); });
      leg.appendChild(document.createTextNode(' · ')); leg.appendChild(l);
    });
  }

  // Booking links carry the campaign and context of the visit, plus the page they were clicked on
  function decorate(a) {
    try {
      var u = new URL(a.getAttribute('href'), location.href);
      if (u.origin !== location.origin || !/\/book-a-demo(\.html)?$/.test(u.pathname)) return;
      KEYS.concat(['landing']).forEach(function (k) { if (saved[k] && !u.searchParams.get(k)) u.searchParams.set(k, saved[k]); });
      if (!u.searchParams.get('from')) u.searchParams.set('from', (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '') || 'index');
      a.setAttribute('href', u.pathname + u.search + u.hash);
    } catch (e) {}
  }
  window.datumDecorate = decorate;
  onReady(function () { document.querySelectorAll('a[href*="book-a-demo"]').forEach(decorate); });

  // Contractor type, role and challenge picked on a page are remembered for the visit and passed to booking
  window.datumSetContext = function (k, v) {
    if (!v || saved[k] === v) return;
    saved[k] = String(v).slice(0, 80);
    try { sessionStorage.setItem('datum_ctx', JSON.stringify(saved)); } catch (e) {}
    document.querySelectorAll('a[href*="book-a-demo"]').forEach(function (a) {
      try { var u = new URL(a.getAttribute('href'), location.href); u.searchParams.set(k, saved[k]); a.setAttribute('href', u.pathname + u.search + u.hash); } catch (e) {}
    });
    track('context_select', { context: k, value: saved[k] });
  };

  // Tool usage events
  var path = location.pathname;
  onReady(function () {
    if (/interactive-demo(\.html)?$/.test(path)) {
      var views = {};
      document.addEventListener('click', function (e) {
        var v = e.target.closest('[data-screen],[data-view],[data-tour]'); if (!v || !e.target.closest('main')) return;
        track('demo_start');
        views[v.dataset.screen || v.dataset.view || v.dataset.tour] = 1;
        if (Object.keys(views).length >= 3) track('demo_complete', { views: Object.keys(views).join(',') });
      }, true);
    }
    if (/roi-calculator(\.html)?$/.test(path)) {
      var touched = {};
      document.addEventListener('input', function (e) {
        var i = e.target.closest('#roi-calc input,#roi-calc select'); if (!i) return; track('roi_used'); touched[i.id] = 1;
        if (Object.keys(touched).length >= 3) track('roi_completed', { inputs_changed: Object.keys(touched).length });
      }, true);
      window.addEventListener('beforeprint', function () { track('roi_report', { inputs_changed: Object.keys(touched).length }); track('roi_completed', { via: 'report' }); });
    }
    if (/readiness-assessment(\.html)?$/.test(path)) {
      var ans = 0;
      document.addEventListener('change', function (e) {
        var s = e.target.closest('#assessment select'); if (!s) return;
        track('assessment_start');
        ans = Array.prototype.filter.call(document.querySelectorAll('#assessment select'), function (x) { return x.value !== ''; }).length;
        if (ans === document.querySelectorAll('#assessment select').length) track('assessment_complete');
      }, true);
    }
  });

  // Tool results travel with the booking link, so the specialist can prepare (shown to the visitor, who can untick it)
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-ctx-from]'); if (!a) return;
    var t = function (id) { var el = document.getElementById(id); return el ? (el.textContent || '').trim() : ''; }, note = '';
    if (a.dataset.ctxFrom === 'roi') { var rc = document.getElementById('roi-calc'); note = rc && rc.dataset.ctx || ''; }
    if (a.dataset.ctxFrom === 'assessment') { var ra = document.getElementById('assessment'); note = ra && ra.dataset.ctx || ''; }
    if (!note) return;
    try { var u = new URL(a.getAttribute('href'), location.href); u.searchParams.set('ctx', note.slice(0, 280)); a.setAttribute('href', u.pathname + u.search); } catch (x) {}
  }, true);

  // Click tracking: every booking link, plus anything marked data-track
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a,button'); if (!a) return;
    if (a.matches('a[href*="book-a-demo"]')) track('cta_click', { cta: a.dataset.track || 'book_demo', label: (a.textContent || '').trim().slice(0, 60) });
    else if (a.matches('a[href^="mailto:"]')) track('email_click', { label: (a.textContent || '').trim().slice(0, 60) });
    else if (a.matches('a[href^="tel:"]')) track('phone_click');
    else if (a.dataset.track) track(a.dataset.track, { label: (a.textContent || '').trim().slice(0, 60) });
  });

  // Video start and completion
  document.addEventListener('play', function (e) {
    var v = e.target; if (v.tagName !== 'VIDEO' || v._tracked) return; v._tracked = 1;
    var name = (v.currentSrc || '').split('/').pop();
    track('video_start', { video: name });
    v.addEventListener('ended', function () { track('video_complete', { video: name }); }, { once: true });
    var hit = {};
    v.addEventListener('timeupdate', function () { if (!v.duration) return; var pc = v.currentTime / v.duration * 100; [25, 50, 75].forEach(function (m) { if (pc >= m && !hit[m]) { hit[m] = 1; track('video_progress', { video: name, percent: m }); } }); });
  }, true);

  // Page context: one event per page view carrying the visit's attribution (GA4 also records page_view on its own)
  track('page_context', { region: window.datumRegion || saved.region || '' });

  // Campaign landing: once per campaign per visit (reloads and internal clicks don't repeat it)
  try {
    if (qs.get('utm_source') || qs.get('utm_campaign')) {
      var ck = [qs.get('utm_source'), qs.get('utm_medium'), qs.get('utm_campaign'), qs.get('utm_content')].join('|');
      if (sessionStorage.getItem('datum_cl') !== ck) { sessionStorage.setItem('datum_cl', ck); track('campaign_landing', { landing_hash: location.hash.slice(0, 60) }); }
    }
  } catch (e) {}
})();
