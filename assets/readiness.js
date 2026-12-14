/* Readiness assessment: one question at a time, progress bar, answer cards, visual score, three recommendations,
   printable report. No form and no lead gate; answers stay in this browser tab. */
(function () {
  var root = document.getElementById('assessment'); if (!root) return;
  var track = function (n, p) { if (window.datumTrack) window.datumTrack(n, p || {}); };
  var LEVELS = [['Not in place', 'We don’t do this today, or only when someone asks.'], ['Mostly manual', 'Spreadsheets, email and WhatsApp, rebuilt by hand each time.'], ['Partially connected', 'Some of it is in a system, with gaps between teams or projects.'], ['Connected and measured', 'One system, used by every project and reviewed on a fixed cycle.']];
  var Q = [
    ['Cost control', 'Can you see budget, committed cost and actual cost together, by cost code?', 'Committed cost from POs and subcontracts is where overruns hide first.',
      ['Connect budget, commitments and actuals by cost code', 'Post every PO, subcontract and timesheet as a commitment on approval, so a cost code shows its true position weeks before invoices arrive.', 'capabilities.html#cost', 'commitment-tracking']],
    ['Cost control', 'Are cost forecasts at completion updated on a fixed cycle?', 'A monthly forecast is what turns a cost report into an early warning.',
      ['Forecast margin at completion every month', 'Combine actuals, commitments and cost-to-complete into a forecast your PMs sign off monthly, split by cost driver.', 'capabilities.html#dashboards', 'margin-forecasting']],
    ['Procurement', 'Are purchase requests and approvals traceable from request to PO?', 'Untraceable approvals are where maverick buying and duplicate orders start.',
      ['Route purchase requests through role-based approvals', 'Requests become RFQs and POs inside one workflow with approval limits, so every order has an owner and an audit trail.', 'capabilities.html#procurement', 'purchase-requisition']],
    ['Procurement', 'Can site teams see the expected delivery status of their materials?', 'Site usually learns a delivery is late when the truck does not arrive.',
      ['Tie deliveries to the activities they serve', 'Link each PO line to the look-ahead activity it supports and flag late suppliers before the pour or inspection slot is lost.', 'capabilities.html#procurement', 'delivery-tracking']],
    ['Procurement', 'Are inventory levels visible across all project locations?', 'Without shared stock, one site buys what another site already has.',
      ['Give every site shared, costed inventory', 'Track stock, transfers and GRNs per location so teams check group stock before buying and every transfer is costed to the right project.', 'capabilities.html#inventory', 'multi-site-inventory']],
    ['Site', 'Are daily site progress reports standardised across projects?', 'Standard reports are the raw material for progress, billing and delay analysis.',
      ['Standardise daily reporting with the mobile site app', 'One report format for manpower, plant, quantities, photos and delays, available offline and summarised for the PM.', 'capabilities.html#site', 'daily-site-reporting']],
    ['Site', 'Can you track subcontractor progress and commitments in one place?', 'Subcontract packages are often the largest and least visible cost.',
      ['Certify subcontractors against measured progress', 'Track scopes, progress, retention and backcharges per package, and certify payments against joint measurement.', 'capabilities.html#labour', 'subcontractor-certification']],
    ['Commercial', 'Are variations controlled from site instruction to approval?', 'Unpriced instructions are margin you have already spent but may never recover.',
      ['Price every instruction as a variation', 'Log instructions with drawings and photos, price them from BOQ rates and track each one through approval into the next IPC.', 'capabilities.html#commercial', 'variation-tracking']],
    ['Commercial', 'Can you track progress claims, retention and collections together?', 'Measured but unbilled work and overdue certifications tie up working capital.',
      ['Turn measured work into certified cash faster', 'Build IPCs from measured quantities and approved variations, and track certification, retention and collections in one view.', 'capabilities.html#billing', 'progress-billing']],
    ['Leadership', 'Do leaders get timely dashboards across all projects?', 'Leaders need exceptions, not reports, and they need them weekly.',
      ['Give leadership one portfolio view', 'Cross-project dashboards and a daily briefing built from connected data, with every figure linked to its source record.', 'capabilities.html#dashboards', 'portfolio-dashboards']]
  ];
  var ADV = [['Add predictive alerts', 'Your foundations are connected. The next step is AI-assisted alerts on schedule and cost risk, with thresholds set per project.', 'capabilities.html#dashboards', 'portfolio-dashboards'],
    ['Automate invoice matching', 'Use AI-assisted 3-way matching so finance reviews only mismatches, duplicates and new vendors.', 'capabilities.html#billing', 'invoice-reconciliation'],
    ['Connect your finance core and scheduling', 'Integrate with your ERP finance and scheduling tools so one set of numbers feeds every report.', 'integrations.html', 'cash-flow-forecasting']];
  var KEY = 'datum_assess';
  var ans = []; try { ans = JSON.parse(sessionStorage.getItem(KEY) || '[]'); } catch (e) {}
  ans = Q.map(function (_, i) { return typeof ans[i] === 'number' ? ans[i] : null; });
  var step = ans.indexOf(null); if (step < 0) step = Q.length;   // resume where the visitor left off
  var started = false;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(ans)); } catch (e) {} }
  function answered() { return ans.filter(function (a) { return a !== null; }).length; }
  function result() {
    var done = ans.filter(function (a) { return a !== null; }), score = done.length ? Math.round(done.reduce(function (a, b) { return a + b; }, 0) / (done.length * 3) * 100) : 0;
    var band = score < 35 ? ['Early stage', 'Most workflows still run on spreadsheets and messages. A focused first phase on cost, procurement and billing visibility will pay back fastest.'] : score < 70 ? ['Developing', 'You have systems in place, with gaps between teams. Connecting them, and forecasting on a fixed cycle, is the next step.'] : ['Advanced', 'Your core workflows are connected and measured. The value now is in prediction, automation and integration.'];
    var gaps = ans.map(function (a, i) { return { i: i, a: a }; }).filter(function (o) { return o.a !== null && o.a < 3; }).sort(function (x, y) { return x.a - y.a || x.i - y.i; }).slice(0, 3);
    var recs = gaps.map(function (g) { return { area: Q[g.i][0], level: LEVELS[g.a][0], r: Q[g.i][3], q: Q[g.i][1] }; });
    for (var k = 0; recs.length < 3 && k < ADV.length; k++) recs.push({ area: 'Next level', level: '', r: ADV[k], q: '' });
    var areas = {}; Q.forEach(function (q, i) { if (ans[i] === null) return; var a = areas[q[0]] || (areas[q[0]] = { s: 0, n: 0 }); a.s += ans[i]; a.n++; });
    return { score: score, band: band, recs: recs, areas: areas, n: done.length };
  }
  function ring(score) {
    var r = 52, c = 2 * Math.PI * r, off = c * (1 - score / 100), col = score < 35 ? '#C52242' : score < 70 ? '#D9822B' : '#17804A';
    return '<svg class="ra-ring" viewBox="0 0 120 120" role="img" aria-label="Score ' + score + ' out of 100"><circle cx="60" cy="60" r="' + r + '" fill="none" stroke="#E6EAF2" stroke-width="12"/><circle cx="60" cy="60" r="' + r + '" fill="none" stroke="' + col + '" stroke-width="12" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 60 60)"/><text x="60" y="66" text-anchor="middle" font-size="26" font-weight="800" fill="#14233C">' + score + '</text></svg>';
  }
  function render(focus) {
    var n = answered(), pct = Math.round(n / Q.length * 100);
    var bar = '<div class="ra-prog"><div class="ra-prog-t"><span>' + (step < Q.length ? 'Question ' + (step + 1) + ' of ' + Q.length : 'Your result') + '</span><span>' + n + ' of ' + Q.length + ' answered</span></div><div class="ra-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + Q.length + '" aria-valuenow="' + n + '" aria-label="Questions answered"><i style="width:' + pct + '%"></i></div></div>';
    var html;
    if (step < Q.length) {
      var q = Q[step];
      html = bar + '<div class="ra-q"><p class="ra-area">' + q[0] + '</p><h2 id="ra-qh" tabindex="-1">' + esc(q[1]) + '</h2><p class="ra-why">' + esc(q[2]) + '</p>' +
        '<div class="ra-opts" role="radiogroup" aria-labelledby="ra-qh">' + LEVELS.map(function (l, v) {
          return '<button type="button" role="radio" class="ra-opt" data-v="' + v + '" aria-checked="' + (ans[step] === v) + '" tabindex="' + (ans[step] === v || (ans[step] === null && v === 0) ? 0 : -1) + '"><b>' + l[0] + '</b><span>' + l[1] + '</span></button>';
        }).join('') + '</div>' +
        '<div class="ra-nav"><button type="button" class="ra-back" data-go="back"' + (step === 0 ? ' disabled' : '') + '>&larr; Back</button>' +
        (n === Q.length ? '<button type="button" class="ra-skip" data-go="result">See my result</button>' : '<button type="button" class="ra-skip" data-go="next">' + (ans[step] === null ? 'Skip' : 'Next') + ' &rarr;</button>') + '</div></div>';
    } else {
      var R = result();
      html = bar + '<div class="ra-res"><div class="ra-res-top">' + ring(R.score) + '<div><p class="ra-area">Your readiness</p><h2 id="assessment-label" tabindex="-1">' + R.band[0] + ' &middot; <span id="assessment-score">' + R.score + '/100</span></h2><p>' + R.band[1] + '</p>' + (R.n < Q.length ? '<p class="ra-note">Based on ' + R.n + ' of ' + Q.length + ' answers. <button type="button" class="tw-link" data-go="first-unanswered">Answer the rest</button></p>' : '') + '</div></div>' +
        '<div class="ra-areas">' + Object.keys(R.areas).map(function (k) { var a = R.areas[k], p = Math.round(a.s / (a.n * 3) * 100); return '<div><span>' + k + '</span><i><b style="width:' + p + '%"></b></i><em>' + p + '</em></div>'; }).join('') + '</div>' +
        '<h3 class="ra-h3">Your three priorities</h3><ol class="ra-recs">' + R.recs.map(function (x) {
          return '<li><p class="ra-area">' + x.area + (x.level ? ' &middot; today: ' + x.level.toLowerCase() : '') + '</p><b>' + x.r[0] + '</b><p>' + x.r[1] + '</p><p class="ra-links"><a href="' + x.r[2] + '">See the module &rarr;</a> <a href="construction-erp-use-cases.html?uc=' + x.r[3] + '">See the workflow &rarr;</a></p></li>';
        }).join('') + '</ol>' +
        '<div class="ra-act"><button type="button" class="btn blue" id="assessment-print">Print or save as PDF</button><button type="button" class="btn ghost" data-go="restart">Start again</button></div>' +
        '<p class="smallprint">A directional self-assessment, not an audited rating or benchmark. Your answers stay in this browser tab and are not sent anywhere.</p></div>';
      root.dataset.ctx = 'Readiness assessment: ' + R.score + '/100 (' + R.band[0] + '), ' + R.n + ' of ' + Q.length + ' answered. Priorities: ' + R.recs.map(function (x) { return x.r[0]; }).join('; ') + '.';
    }
    root.innerHTML = html;
    document.getElementById('ra-cta').hidden = step < Q.length;
    if (focus) { var f = root.querySelector('#ra-qh,#assessment-label'); f && f.focus({ preventScroll: true }); if (root.getBoundingClientRect().top < 0) root.scrollIntoView({ block: 'start' }); }
  }
  function go(to) {
    if (to === 'back') step = Math.max(0, step - 1);
    else if (to === 'next') step = Math.min(Q.length, step + 1);
    else if (to === 'result') step = Q.length;
    else if (to === 'restart') { ans = ans.map(function () { return null; }); save(); step = 0; delete root.dataset.ctx; track('assessment_restart'); }
    else if (to === 'first-unanswered') { step = ans.indexOf(null); if (step < 0) step = Q.length; }
    if (step === Q.length) track('assessment_complete', { answered: answered(), score: result().score });
    render(true);
  }
  root.addEventListener('click', function (e) {
    var o = e.target.closest('.ra-opt');
    if (o) {
      if (!started) { started = true; track('assessment_start'); }
      ans[step] = +o.dataset.v; save(); track('assessment_answer', { q: step + 1, v: ans[step] });
      render(false);
      setTimeout(function () { step = Math.min(Q.length, step + 1); if (step === Q.length) track('assessment_complete', { answered: answered(), score: result().score }); render(true); }, 220);
      return;
    }
    var g = e.target.closest('[data-go]'); if (g) return go(g.dataset.go);
    if (e.target.closest('#assessment-print')) { document.body.classList.add('ra-printing'); track('assessment_report'); window.print(); }
  });
  root.addEventListener('keydown', function (e) {
    var o = e.target.closest('.ra-opt'); if (!o || !/Arrow(Up|Down|Left|Right)/.test(e.key)) return;
    e.preventDefault(); var bs = Array.prototype.slice.call(root.querySelectorAll('.ra-opt')), i = bs.indexOf(o); i = (i + (/Down|Right/.test(e.key) ? 1 : bs.length - 1)) % bs.length;
    bs.forEach(function (b, k) { b.tabIndex = k === i ? 0 : -1; }); bs[i].focus();
  });
  window.addEventListener('afterprint', function () { document.body.classList.remove('ra-printing'); });
  render(false);
})();
