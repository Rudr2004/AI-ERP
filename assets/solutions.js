/* Solutions selector: contractor type, role and challenge. Shows only the selected contractor panel,
   remembers the choice for the visit, and keeps a shareable URL (solutions.html?segment=mep&role=qs&challenge=cash). */
(function () {
  var pick = document.getElementById('sol-pick'); if (!pick) return;
  document.body.classList.add('sol-js');
  var q = new URLSearchParams(location.search), ctx = window.datumContext || {};
  var SEG_ALIAS = { gc: 'general-contractors', general: 'general-contractors', 'general-contractor': 'general-contractors', fitout: 'fit-out', infra: 'infrastructure', specialist: 'specialty', subcontractor: 'specialty' };
  var ROLE_ALIAS = { ceo: 'dir', director: 'dir', leadership: 'dir', executive: 'dir', pm: 'pm', project: 'pm', 'project-manager': 'pm', 'project-director': 'pm', qs: 'qs', commercial: 'qs', procurement: 'proc', proc: 'proc', cfo: 'fin', finance: 'fin', fin: 'fin', site: 'site', 'site-engineer': 'site', operations: 'site', dir: 'dir' };
  var CHAL_ALIAS = { margin: 'margin', margins: 'margin', 'margin-erosion': 'margin', delay: 'delays', delays: 'delays', schedule: 'delays', cash: 'cash', 'cash-flow': 'cash', cashflow: 'cash', billing: 'cash' };
  var segs = Array.prototype.map.call(document.querySelectorAll('.sol-seg'), function (s) { return s.id; });
  var S = { segment: '', role: '', challenge: '' };
  function norm(k, v) {
    v = (v || '').toLowerCase().trim(); if (!v) return '';
    if (k === 'segment') { v = SEG_ALIAS[v] || v; return segs.indexOf(v) > -1 ? v : ''; }
    if (k === 'role') return ROLE_ALIAS[v] || '';
    return CHAL_ALIAS[v] || '';
  }
  var hash = location.hash.slice(1);
  S.segment = norm('segment', q.get('segment')) || (segs.indexOf(hash) > -1 ? hash : '') || norm('segment', ctx.segment) || segs[0];
  S.role = norm('role', q.get('role')) || norm('role', ctx.role);
  S.challenge = norm('challenge', q.get('challenge')) || norm('challenge', ctx.challenge);
  var ROLE_CTX = { dir: 'director', pm: 'project-manager', qs: 'commercial', proc: 'procurement', fin: 'finance', site: 'site' };

  function apply(changed) {
    document.querySelectorAll('.sol-seg').forEach(function (s) { s.classList.toggle('on', s.id === S.segment); });
    pick.querySelectorAll('[data-pick]').forEach(function (b) { b.setAttribute('aria-pressed', String(S[b.dataset.pick] === b.dataset.val)); });
    if (S.role) { var tb = document.querySelector('#roles .x-tabs button[data-tab="' + S.role + '"]'); if (tb && !tb.classList.contains('on')) tb.click(); }
    document.querySelectorAll('[data-chal]').forEach(function (c) { c.classList.toggle('on', c.dataset.chal === S.challenge); c.classList.toggle('dim', !!S.challenge && c.dataset.chal !== S.challenge); });
    // shareable URL, keeping campaign parameters
    var u = new URL(location.href);
    ['segment', 'role', 'challenge'].forEach(function (k) {
      var v = k === 'role' ? (S.role && ROLE_CTX[S.role]) : S[k];
      if (v) u.searchParams.set(k, v); else u.searchParams.delete(k);
    });
    if (changed) { u.hash = ''; history.replaceState(null, '', u.pathname + u.search); }
    var share = pick.querySelector('.sol-share'); if (share) { share.hidden = !changed && !q.get('segment'); share.querySelector('a').href = u.pathname + u.search; }
  }
  pick.addEventListener('click', function (e) {
    var b = e.target.closest('[data-pick]'); if (!b) return;
    var k = b.dataset.pick, v = b.dataset.val;
    if (k !== 'segment' && S[k] === v) S[k] = ''; else S[k] = v;   // role and challenge can be unset
    if (S[k] && window.datumSetContext) window.datumSetContext(k, k === 'role' ? ROLE_CTX[v] : v);
    if (window.datumTrack) window.datumTrack({ segment: 'contractor_select', role: 'role_select', challenge: 'challenge_select' }[k], { value: S[k] || 'none' });
    apply(true);
    var target = k === 'segment' ? document.getElementById(S.segment) : k === 'role' ? document.getElementById('roles') : document.getElementById('challenges');
    if (target && S[k] && k === 'segment' && window.innerWidth < 860) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  var link = document.getElementById('sol-link');
  if (link) link.addEventListener('click', function (e) {
    e.preventDefault(); var full = location.origin + link.getAttribute('href');
    var done = function () { link.textContent = 'link copied'; setTimeout(function () { link.textContent = 'copy link'; }, 2000); };
    if (navigator.clipboard) navigator.clipboard.writeText(full).then(done, function () { prompt('Copy this link', full); }); else prompt('Copy this link', full);
  });
  // Nav dropdown links (solutions.html#mep) keep working on the same page
  window.addEventListener('hashchange', function () { var h = location.hash.slice(1); if (segs.indexOf(h) > -1) { S.segment = h; apply(false); document.getElementById(h).scrollIntoView({ block: 'start' }); } });
  if (S.segment && window.datumSetContext && (q.get('segment') || segs.indexOf(hash) > -1)) window.datumSetContext('segment', S.segment);
  apply(false);
  if (segs.indexOf(hash) > -1) setTimeout(function () { var el = document.getElementById(hash); el && el.scrollIntoView({ block: 'start' }); }, 50);
})();
