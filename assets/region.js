/* USA / GCC view. ?region=us or ?region=gcc (also usa, uae, ksa, qatar), remembered for the visit.
   US view: amounts in prose shown in USD (1 USD = 3.6725 AED) and US construction terms.
   Excluded: calculators and tools that format their own numbers, client case studies, transcripts and anything marked data-l10n="off". */
(function () {
  var RATE = 3.6725;
  var q = new URLSearchParams(location.search), ctx = window.datumContext || {};
  function norm(v) { v = (v || '').toLowerCase(); if (/^(us|usa|united-states|na|north-america)$/.test(v)) return 'us'; if (/^(gcc|uae|ksa|saudi|qatar|me|middle-east|mena)$/.test(v)) return 'gcc'; return ''; }
  var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var region = norm(q.get('region')) || norm(ctx.region) || (/^America\//.test(tz) ? 'us' : 'gcc');
  window.datumRegion = region;
  document.documentElement.setAttribute('data-region', region);

  var SKIP = 'script,style,noscript,textarea,input,select,option,code,pre,svg,video,[data-l10n="off"],[data-calc],[data-out],#roi-calc,#assessment,.tool,#tw,.vid-tx,.bk-form,form,.hp-live';
  var TERMS = [
    [/\bIPC-08\b/g, 'Pay app #8'], [/\bIPCs\b/g, 'pay applications'], [/\bIPC\b/g, 'pay application'],
    [/\bRA bills\b/g, 'progress bills'], [/\bRA bill\b/g, 'progress bill'],
    [/\bVariations\b/g, 'Change orders'], [/\bvariations\b/g, 'change orders'], [/\bVariation\b/g, 'Change order'], [/\bvariation\b/g, 'change order'],
    [/\bRetention\b/g, 'Retainage'], [/\bretention\b/g, 'retainage'],
    [/\bBOQs\b/g, 'schedules of values'], [/\bBOQ\b/g, 'schedule of values'],
    [/\bTenders\b/g, 'Bids'], [/\btenders\b/g, 'bids'], [/\bTender\b/g, 'Bid'], [/\btender\b/g, 'bid'],
    [/\bNOCs\b/g, 'permits'], [/\bNOC\b/g, 'permit'],
    [/\bLabour\b/g, 'Labor'], [/\blabour\b/g, 'labor'], [/\bprogramme\b/g, 'schedule'], [/\bProgramme\b/g, 'Schedule'],
    [/\bVAT\b/g, 'sales tax'], [/\butilisation\b/g, 'utilization'], [/\bprioritise\b/g, 'prioritize']
  ];
  function usd(numStr, unit) {
    var n = parseFloat(numStr.replace(/,/g, '')); if (!isFinite(n)) return null;
    var aed = n * (unit === 'M' || unit === 'million' ? 1e6 : unit === 'K' || unit === 'k' ? 1e3 : 1), v = aed / RATE;
    if (v >= 999500) return '$' + (+(v / 1e6).toFixed(v >= 1e7 ? 1 : 2)) + 'M';
    if (!unit && v < 1e5) return '$' + Math.round(v).toLocaleString('en-US');
    if (v >= 1e3) return '$' + Math.round(v / 1e3) + 'K';
    return '$' + Math.round(v);
  }
  var MONEY = /AED\s?(\d[\d,]*(?:\.\d+)?)\s?(M|K|k|million)?\b/g;
  function cap(s, orig, at, full) { return (at === 0 || /[.!?:]\s+$/.test(full.slice(0, at))) && /^[a-z]/.test(s) && /^[A-Z]/.test(orig) ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function localise(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { var p = n.parentElement; return !p || p.closest(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } }), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (t) {
      var s = t.nodeValue, o = s; if (!/\S/.test(s)) return;
      s = s.replace(MONEY, function (m, num, unit) { return usd(num, unit) || m; });
      TERMS.forEach(function (r) { s = s.replace(r[0], function (m, at, full) { return cap(r[1], m, at, full); }); });
      if (s !== o) t.nodeValue = s;
    });
    // attributes people read: alt text and titles
    root.querySelectorAll('[alt],[title],[aria-label]').forEach(function (el) {
      if (el.closest(SKIP)) return;
      ['alt', 'title', 'aria-label'].forEach(function (a) { var v = el.getAttribute(a); if (!v) return; var nv = v.replace(MONEY, function (m, num, unit) { return usd(num, unit) || m; }); TERMS.forEach(function (r) { nv = nv.replace(r[0], r[1]); }); if (nv !== v) el.setAttribute(a, nv); });
    });
  }
  function onReady(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }
  onReady(function () {
    var main = document.querySelector('main');
    if (region === 'us' && main && !main.hasAttribute('data-l10n')) localise(main);
    // Live calculators with their own currency switch start in USD in the US view
    if (region === 'us') document.querySelectorAll('select[data-currency]').forEach(function (sel) { if (sel.value !== 'USD' && sel.querySelector('option[value="USD"]')) { sel.value = 'USD'; sel.dispatchEvent(new Event('change', { bubbles: true })); } });
    // Region switch and notice in the footer
    var fb = document.querySelector('.x-footer-bottom'), alt = !fb && document.querySelector('footer .wrap');
    if (fb || alt) {
      var box = document.createElement('div'); box.className = 'rg-switch';
      var here = new URL(location.href);
      function link(r, label) { var u = new URL(here); u.searchParams.set('region', r); return '<a href="' + u.pathname + u.search + u.hash + '" data-region="' + r + '"' + (region === r ? ' aria-current="true"' : '') + '>' + label + '</a>'; }
      box.innerHTML = '<span>Region:</span> ' + link('gcc', 'GCC &middot; AED') + ' ' + link('us', 'USA &middot; USD') +
        (region === 'us' ? '<p class="rg-note">US view: amounts converted from AED at 3.6725 AED per USD and shown with US terms (pay application, change order, retainage). US-specific reports such as AIA-style pay application forms, WIP schedules and certified payroll are not yet confirmed for this release; we will confirm them in your demo.</p>' : '');
      if (fb) fb.parentNode.insertBefore(box, fb); else { box.className = 'wrap rg-switch rg-alt'; alt.parentNode.appendChild(box); }
      box.addEventListener('click', function (e) { var a = e.target.closest('[data-region]'); if (!a) return; if (window.datumSetContext) window.datumSetContext('region', a.dataset.region); if (window.datumTrack) window.datumTrack('region_select', { value: a.dataset.region }); });
    }
  });
})();
