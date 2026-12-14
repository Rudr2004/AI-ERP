/* ROI calculator: simple and advanced modes, four currencies, annual net benefit, separate working capital release,
   phased payback and a three-year case, with a printable report and a CSV download. Everything stays in the browser. */
(function () {
  var box = document.getElementById('roi-calc'); if (!box) return;
  var $ = function (id) { return document.getElementById(id); };
  var PEG = { USD: 1, AED: 3.6725, SAR: 3.75, QAR: 3.64 };
  // Illustrative starting points, not benchmarks
  var SCEN = {
    conservative: { overrun: 0.4, materials: 0.3, adminPct: 0.15, working: 2, r1: 30, r2: 70, r3: 90, label: 'Conservative: 0.4% overrun reduction, 0.3% material savings, 2% working capital, slower ramp-up.' },
    expected: { overrun: 0.75, materials: 0.7, adminPct: 0.3, working: 3.7, r1: 40, r2: 80, r3: 100, label: 'Expected: 0.75% overrun reduction, 0.7% material savings, 3.7% working capital.' },
    ambitious: { overrun: 1.2, materials: 1.0, adminPct: 0.45, working: 5, r1: 50, r2: 90, r3: 100, label: 'Ambitious: 1.2% overrun reduction, 1.0% material savings, 5% working capital, faster ramp-up.' }
  };
  var MONEY = ['revenue', 'admin', 'implementation', 'annual_cost'];
  var PCTS = ['overrun', 'materials', 'working', 'r1', 'r2', 'r3'];
  var state = { mode: 'simple', scen: 'expected', cur: window.datumRegion === 'us' ? 'USD' : 'AED' };
  var q = new URLSearchParams(location.search);
  if (PEG[(q.get('currency') || '').toUpperCase()]) state.cur = q.get('currency').toUpperCase();
  if (q.get('mode') === 'advanced') state.mode = 'advanced';
  var last = null;

  function val(id) { var n = parseFloat($(id).value); return isFinite(n) && n > 0 ? n : 0; }
  function fmt(n, cur) {
    cur = cur || state.cur; var a = Math.abs(n), s = n < 0 ? '−' : '';
    if (a >= 1e9) return s + cur + ' ' + (+(a / 1e9).toFixed(2)) + 'B';
    return s + cur + ' ' + Math.round(a).toLocaleString('en-US');
  }
  function short(n) { var a = Math.abs(n), s = n < 0 ? '−' : ''; return s + state.cur + ' ' + (a >= 999500 ? (+(a / 1e6).toFixed(2)) + 'M' : a >= 1e3 ? Math.round(a / 1e3) + 'K' : Math.round(a)); }
  function applyScenario() {
    var s = SCEN[state.scen], rev = val('revenue');
    ['overrun', 'materials', 'working', 'r1', 'r2', 'r3'].forEach(function (k) { $(k).value = s[k]; });
    $('admin').value = Math.round(rev * s.adminPct / 100 / 1000) * 1000; delete $('admin').dataset.usd;
    $('scen-hint').textContent = s.label + ' Illustrative assumptions; switch to advanced to change them.';
  }
  function setCurrency(c) {
    var r = PEG[c] / PEG[state.cur];
    MONEY.forEach(function (id) { var el = $(id), v = parseFloat(el.value); if (!isFinite(v)) return; if (el.dataset.usd === undefined) el.dataset.usd = v / PEG[state.cur]; el.value = Math.round(parseFloat(el.dataset.usd) * PEG[c]); });
    state.cur = c; box.querySelectorAll('[data-cur-sym]').forEach(function (e) { e.textContent = c; });
  }
  function calc() {
    var rev = val('revenue'), over = Math.min(val('overrun'), 100), mat = Math.min(val('materials'), 100), admin = val('admin'), wcp = Math.min(val('working'), 100);
    var impl = val('implementation'), rec = val('annual_cost');
    var real = ['r1', 'r2', 'r3'].map(function (k) { return Math.min(val(k), 100) / 100; });
    var gross = rev * (over + mat) / 100 + admin, wc = rev * wcp / 100;
    var years = real.map(function (r, i) { var b = gross * r, net = b - rec - (i === 0 ? impl : 0); return { real: r, benefit: b, rec: rec, impl: i === 0 ? impl : 0, net: net }; });
    var cum = 0; years.forEach(function (y) { cum += y.net; y.cum = cum; });
    var net3 = cum, cost3 = impl + rec * 3, roi3 = cost3 > 0 ? net3 / cost3 * 100 : null, steady = gross - rec;
    // payback: monthly phasing, implementation paid up front
    var c = -impl, pay = null;
    if (impl === 0) pay = 0;
    else for (var m = 1; m <= 120; m++) { var yr = Math.min(Math.ceil(m / 12), 3) - 1; c += (gross * real[yr] - rec) / 12; if (c >= 0) { pay = m; break; } }
    // warnings for unusual inputs
    var warn = [];
    if (!rev) warn.push('Enter your annual project revenue to see an estimate.');
    if (over + mat > 5) warn.push('Overrun and material savings above 5% of revenue are unusually high. Check them with your finance team.');
    if (wcp > 15) warn.push('A working capital release above 15% of revenue is unusually high.');
    if (real[0] > real[1] || real[1] > real[2]) warn.push('Realisation normally rises year by year; check the year 1 to 3 percentages.');
    if (rev && steady <= 0) warn.push('With these inputs the annual benefit does not cover the recurring cost, so the investment does not pay back.');
    $('roi-warn').hidden = !warn.length; $('roi-warn').textContent = warn.join(' ');

    $('roi-net').textContent = rev ? fmt(steady) : '–';
    $('roi-net-sub').textContent = rev ? 'Gross benefit ' + fmt(gross) + ' a year, less ' + fmt(rec) + ' recurring cost' : '';
    $('roi-gross').textContent = fmt(gross);
    var payTxt = !rev ? '–' : pay === 0 ? 'Immediate' : pay === null ? 'Not within 10 years' : pay + (pay === 1 ? ' month' : ' months');
    $('roi-payback').textContent = payTxt;
    $('roi-3y').textContent = rev ? short(net3) : '–';
    $('roi-roi').textContent = rev && roi3 !== null ? Math.round(roi3) + '%' : '–';
    $('roi-working').textContent = rev ? fmt(wc) : '–';
    var row = function (label, k, cls) { return '<tr class="' + (cls || '') + '"><th scope="row">' + label + '</th>' + years.map(function (y) { var v = y[k]; return '<td' + (v < 0 ? ' class="neg"' : '') + '>' + (k === 'real' ? Math.round(v * 100) + '%' : (k === 'rec' || k === 'impl') && v ? '−' + short(v) : short(v)) + '</td>'; }).join('') + '</tr>'; };
    $('roi-rows').innerHTML = row('Realisation', 'real') + row('Benefit', 'benefit') + row('Recurring cost', 'rec') + row('Implementation', 'impl') + row('Net benefit', 'net', 'tot') + row('Cumulative', 'cum');
    last = { rev: rev, over: over, mat: mat, admin: admin, wcp: wcp, impl: impl, rec: rec, real: real, gross: gross, wc: wc, steady: steady, years: years, net3: net3, roi3: roi3, payTxt: payTxt, warn: warn };
    box.dataset.ctx = rev ? ('ROI estimate (' + state.cur + ', ' + state.mode + ' mode' + (state.mode === 'simple' ? ', ' + state.scen + ' scenario' : '') + '): annual net benefit ' + fmt(steady) + ', 3-year net ' + fmt(net3) + ', payback ' + payTxt + ', working capital release ' + fmt(wc) + ' (separate). Revenue ' + fmt(rev) + ', implementation ' + fmt(impl) + ', recurring ' + fmt(rec) + '/yr.') : '';
  }
  function setMode(m) {
    state.mode = m;
    box.querySelectorAll('[data-mode]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.mode === m)); });
    box.querySelector('.roi-adv').hidden = m !== 'advanced'; box.querySelector('.roi-simple').hidden = m === 'advanced';
    if (m === 'simple') applyScenario();
    calc();
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-mode]'); if (b) { setMode(b.dataset.mode); if (window.datumTrack) window.datumTrack('roi_mode', { mode: b.dataset.mode }); return; }
    var s = e.target.closest('[data-scen]'); if (s) { state.scen = s.dataset.scen; box.querySelectorAll('[data-scen]').forEach(function (x) { x.setAttribute('aria-checked', String(x === s)); }); applyScenario(); calc(); if (window.datumTrack) window.datumTrack('roi_used', { scenario: state.scen }); }
  });
  box.querySelector('.roi-scen').addEventListener('keydown', function (e) {
    if (!/Arrow(Left|Right|Up|Down)/.test(e.key)) return; e.preventDefault();
    var bs = Array.prototype.slice.call(this.querySelectorAll('[data-scen]')), i = bs.indexOf(document.activeElement); i = (i + (/Right|Down/.test(e.key) ? 1 : bs.length - 1)) % bs.length; bs[i].focus(); bs[i].click();
  });
  box.addEventListener('input', function (e) {
    if (e.target.id === 'roi-currency') return;
    if (MONEY.indexOf(e.target.id) > -1) delete e.target.dataset.usd;
    if (e.target.id === 'revenue' && state.mode === 'simple') applyScenario();
    calc();
  });
  $('roi-currency').addEventListener('change', function () { setCurrency(this.value); calc(); if (window.datumTrack) window.datumTrack('roi_currency', { currency: this.value }); });

  // report
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
  function report() {
    var L = last, d = new Date().toISOString().slice(0, 10), y = L.years;
    var rows = [['Annual project revenue', fmt(L.rev)], ['Cost overrun reduction', L.over + '% of revenue'], ['Material cost improvement', L.mat + '% of revenue'], ['Admin, billing and financing savings', fmt(L.admin) + ' a year'], ['Working capital release', L.wcp + '% of revenue (one-time)'], ['Realisation, years 1-3', L.real.map(function (r) { return Math.round(r * 100) + '%'; }).join(' / ')], ['One-time implementation investment', fmt(L.impl)], ['Recurring cost', fmt(L.rec) + ' a year']];
    var book = new URL('book-a-demo.html', location.href); book.searchParams.set('ctx', box.dataset.ctx.slice(0, 280));
    $('roi-report').innerHTML = '<div class="rp-head"><img src="assets/datum-logo.svg" alt="DATUM" width="40" height="40"><div><b>DATUM by SoluLab</b><br><small>Construction ERP business case</small></div><small>' + d + ' &middot; ' + state.cur + '</small></div>' +
      '<h1>Estimated business case</h1><p>' + (state.mode === 'simple' ? 'Simple mode, ' + state.scen + ' scenario.' : 'Advanced mode with your own assumptions.') + '</p>' +
      '<div class="rp-kpi"><div>Annual net benefit<b>' + fmt(L.steady) + '</b></div><div>Payback<b>' + esc(L.payTxt) + '</b></div><div>3-year net benefit<b>' + fmt(L.net3) + '</b></div><div>Working capital (one-time)<b>' + fmt(L.wc) + '</b></div></div>' +
      '<h2>Three-year case</h2><table><thead><tr><th></th><th>Year 1</th><th>Year 2</th><th>Year 3</th></tr></thead><tbody>' +
      [['Realisation', 'real'], ['Benefit', 'benefit'], ['Recurring cost', 'rec'], ['Implementation', 'impl'], ['Net benefit', 'net'], ['Cumulative', 'cum']].map(function (r) { return '<tr><td>' + r[0] + '</td>' + y.map(function (v) { return '<td>' + (r[1] === 'real' ? Math.round(v.real * 100) + '%' : fmt((r[1] === 'rec' || r[1] === 'impl') ? -v[r[1]] : v[r[1]])) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>' +
      '<h2>Assumptions</h2><table><tbody>' + rows.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + esc(r[1]) + '</td></tr>'; }).join('') + '</tbody></table>' +
      (L.warn.length ? '<p><b>Notes:</b> ' + esc(L.warn.join(' ')) + '</p>' : '') +
      '<p class="rp-foot">Working capital release is a one-time cash-flow benefit and is not added to the profit figures. Scenario values are illustrative assumptions, not industry benchmarks or customer results. Currencies use fixed pegs (1 USD = 3.6725 AED = 3.75 SAR = 3.64 QAR). Review this estimate with your finance team. To test it against your projects, <a href="' + esc(book.href) + '">book a 30-minute session</a> (' + esc(book.origin + book.pathname) + ').</p>';
  }
  $('roi-print').addEventListener('click', function () { report(); document.body.classList.add('roi-printing'); window.print(); });
  window.addEventListener('afterprint', function () { document.body.classList.remove('roi-printing'); });
  window.addEventListener('beforeprint', function () { if (!document.body.classList.contains('roi-printing')) { report(); document.body.classList.add('roi-printing'); } });
  $('roi-csv').addEventListener('click', function () {
    var L = last, y = L.years, lines = [['DATUM construction ERP business case', new Date().toISOString().slice(0, 10), state.cur], [], ['Assumption', 'Value'], ['Annual project revenue', L.rev], ['Cost overrun reduction %', L.over], ['Material cost improvement %', L.mat], ['Admin, billing and financing savings per year', L.admin], ['Working capital release % (one-time)', L.wcp], ['Implementation investment', L.impl], ['Recurring cost per year', L.rec], [],
      ['', 'Year 1', 'Year 2', 'Year 3']].concat([['Realisation %', 'real'], ['Benefit', 'benefit'], ['Recurring cost', 'rec'], ['Implementation', 'impl'], ['Net benefit', 'net'], ['Cumulative', 'cum']].map(function (r) { return [r[0]].concat(y.map(function (v) { return r[1] === 'real' ? Math.round(v.real * 100) : Math.round((r[1] === 'rec' || r[1] === 'impl') ? -v[r[1]] : v[r[1]]); })); }),
      [[], ['Annual net benefit at full realisation', Math.round(L.steady)], ['3-year net benefit', Math.round(L.net3)], ['3-year ROI %', L.roi3 === null ? '' : Math.round(L.roi3)], ['Payback', L.payTxt], ['Working capital release (one-time, not in benefit)', Math.round(L.wc)], [], ['Scenario values are illustrative assumptions, not benchmarks.']]);
    var csv = lines.map(function (r) { return r.map(function (c) { c = String(c === undefined ? '' : c); return /[",\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(','); }).join('\r\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv' })); a.download = 'datum-roi-estimate.csv'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    if (window.datumTrack) window.datumTrack('roi_report', { format: 'csv' });
  });

  // start: currency from region, then mode
  $('roi-currency').value = state.cur;
  if (state.cur !== 'AED') { state.cur = 'AED'; setCurrency($('roi-currency').value); } else box.querySelectorAll('[data-cur-sym]').forEach(function (e) { e.textContent = 'AED'; });
  setMode(state.mode);
})();
