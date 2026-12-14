/* Use case library: shareable links (?uc=margin-forecasting or ?uc=04), filter by URL (?filter=procurement), result count. */
(function () {
  var list = document.getElementById('uc-list'); if (!list) return;
  var q = new URLSearchParams(location.search);
  var track = function (n, p) { if (window.datumTrack) window.datumTrack(n, p || {}); };
  var cards = Array.prototype.slice.call(list.querySelectorAll('.uc-card'));
  var count = document.querySelector('.uc-count');
  function updateCount() { if (count) count.textContent = 'Showing ' + cards.filter(function (c) { return !c.hidden && c.style.display !== 'none'; }).length + ' of ' + cards.length + ' use cases'; }
  function find(v) {
    v = (v || '').toLowerCase().replace(/^uc-/, '');
    return cards.filter(function (c) { return c.dataset.uc === v || c.dataset.n === v || c.dataset.n === ('0' + v).slice(-2); })[0];
  }
  function open(card, how) {
    if (!card) return;
    var all = document.querySelector('[data-filters="#uc-list"] [data-filter="all"]');
    if (card.hidden || card.style.display === 'none') { all && all.click(); }
    var d = card.querySelector('details'); if (d) d.open = true;
    cards.forEach(function (c) { c.classList.remove('uc-hit'); }); card.classList.add('uc-hit');
    card.scrollIntoView({ behavior: how === 'load' ? 'auto' : 'smooth', block: 'start' });
    var t = card.querySelector('h3'); if (t) document.title = t.textContent + ' | Construction ERP use case | DATUM';
    track('use_case_view', { use_case: card.dataset.uc, via: how });
  }
  // Featured cards open the matching workflow without a reload
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-uc-open]');
    if (a) { e.preventDefault(); var c = find(a.dataset.ucOpen); history.replaceState(null, '', a.getAttribute('href')); open(c, 'featured'); return; }
    var s = e.target.closest('[data-share]');
    if (s) {
      e.preventDefault(); var url = location.origin + location.pathname + '?uc=' + s.dataset.share;
      var done = function () { s.textContent = 'Link copied'; setTimeout(function () { s.textContent = 'Copy link to this use case'; }, 2000); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, function () { window.prompt('Copy this link', url); }); else window.prompt('Copy this link', url);
      track('use_case_share', { use_case: s.dataset.share });
    }
    var f = e.target.closest('[data-filter]'); if (f) { setTimeout(updateCount, 0); track('use_case_filter', { filter: f.dataset.filter }); }
  });
  list.addEventListener('toggle', function (e) { var c = e.target.closest('.uc-card'); if (c && e.target.open) track('use_case_expand', { use_case: c.dataset.uc }); }, true);
  var f = q.get('filter'); if (f) { var b = document.querySelector('[data-filters="#uc-list"] [data-filter="' + f.replace(/[^a-z-]/g, '') + '"]'); b && b.click(); }
  updateCount();
  var target = find(q.get('uc') || location.hash.slice(1));
  if (target) { if (document.readyState === 'complete') open(target, 'load'); else window.addEventListener('load', function () { open(target, 'load'); }); }
})();
