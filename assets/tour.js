/* DATUM interactive product tour: the DATUM workspace with connected views, optional personalisation and a guided tour.
   Everything runs in the browser; no data is sent anywhere. */
(function () {
  var root = document.getElementById('tw'); if (!root) return;
  var ctx = window.datumContext || {}, q = new URLSearchParams(location.search);
  var track = function (n, p) { if (window.datumTrack) window.datumTrack(n, p || {}); };
  var RATE = 3.6725;
  var S = {
    region: window.datumRegion === 'us' ? 'us' : 'gcc',
    segment: q.get('segment') || ctx.segment || '', role: q.get('role') || ctx.role || '', challenge: q.get('challenge') || ctx.challenge || '',
    view: 'command', steel: false, inspection: false, crew: false, open: {}, assigned: {}, checked: {}, ipc: 'qs', outcomeShown: false, ans: null
  };
  var T = function () {
    return S.region === 'us'
      ? { ipc: 'Pay application', ipcs: 'pay applications', ipcN: 'Pay app #8', ret: 'Retainage', vo: 'Change orders', boq: 'schedule of values', cur: 'USD', insp: 'Inspector sign-off', cert: 'approval' }
      : { ipc: 'Payment application', ipcs: 'IPCs', ipcN: 'IPC-08', ret: 'Retention', vo: 'Variations', boq: 'BOQ', cur: 'AED', insp: 'Consultant inspection', cert: 'certification' };
  };
  function money(aed, full) {
    var v = S.region === 'us' ? aed / RATE : aed, sym = S.region === 'us' ? '$' : 'AED ', a = Math.abs(v), sg = v < 0 ? '−' : '';
    if (full) return sg + sym + Math.round(a).toLocaleString('en-US');
    if (a >= 999500) return sg + sym + (+(a / 1e6).toFixed(a >= 1e7 ? 1 : 2)) + 'M';
    if (a >= 1e3) return sg + sym + Math.round(a / 1e3) + 'K';
    return sg + sym + Math.round(a);
  }
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var SEG = { 'general-contractors': 'General contractor', mep: 'MEP contractor', 'fit-out': 'Fit-out contractor', infrastructure: 'Infrastructure contractor', epc: 'EPC contractor', specialty: 'Specialty contractor' };
  var ROLE_VIEW = { ceo: 'command', director: 'command', cfo: 'cash', finance: 'cash', project: 'site', 'project-director': 'site', commercial: 'billing', qs: 'billing', procurement: 'procurement', site: 'site' };
  var CHAL_VIEW = { margin: 'cost', delays: 'site', cash: 'cash', procurement: 'procurement', subcontractors: 'cost', visibility: 'command' };
  var VIEWS = [['command', 'Command center'], ['cost', 'Cost control'], ['procurement', 'Procurement'], ['site', 'Site readiness'], ['billing', 'Billing'], ['cash', 'Cash flow'], ['ai', 'AI briefing']];

  // Workspace data (Meridian Build, five active projects)
  var DRIVERS = [
    { k: 'mat', name: 'Materials', v: 480000, lines: [['03 · Concrete, rebar, blockwork', 7120000, 7600000], ['PO-2214 Rebar B500B, 48 t above BOQ rate', 0, 186000], ['PO-2231 Ready-mix C40, revised supplier rate', 0, 164000], ['PO-2240 Blockwork, wastage above allowance', 0, 130000]] },
    { k: 'lab', name: 'Labour and overtime', v: 320000, lines: [['05 · Site labour', 2480000, 2800000], ['Overtime to recover the Level 6 slip', 0, 210000], ['Idle crew, late steel deliveries', 0, 110000]] },
    { k: 'sub', name: 'Subcontractors', v: 350000, lines: [['08 · Subcontract packages', 4150000, 4500000], ['Façade package, scope change awaiting pricing', 0, 230000], ['MEP first-fix re-measure', 0, 120000]] },
    { k: 'rew', name: 'Rework and other', v: 150000, lines: [['11 · Rework and other', 250000, 400000], ['Level 4 slab edge rework (NCR-031)', 0, 150000]] }
  ];
  var IPC = [['Blockwork, villas 1-12', 'm²', 4200, 100], ['Internal plaster', 'm²', 12400, 25], ['MEP first fix', 'lot', 1, 380000], ['Waterproofing, wet areas', 'm²', 3800, 50], ['External works, phase 1', 'lot', 1, 200000]];
  function cash() {
    var unsub = S.ipc === 'submitted' ? 0 : 1500000, cert = S.ipc === 'submitted' ? 2700000 : 1200000;
    var rows = [['Completed work not submitted', unsub, .10], ['Awaiting ' + T().cert, cert, .60], [T().vo + ' pending', 800000, .10], ['Overdue invoices', 900000, .50], [T().ret + ' eligible for release', 400000, 0]];
    var exp = rows.reduce(function (s, r) { return s + r[1] * r[2]; }, 0), total = rows.reduce(function (s, r) { return s + r[1]; }, 0);
    return { rows: rows, exp: exp, total: total, oblig: 2200000, gap: 2200000 - exp };
  }
  function blockers() { return (S.steel ? 0 : 1) + (S.inspection ? 0 : 1) + (S.crew ? 0 : 1); }

  // ---------- views ----------
  function kpi(label, val, sub, cls) { return '<div class="tw-kpi ' + (cls || '') + '"><small>' + label + '</small><b>' + val + '</b>' + (sub ? '<span>' + sub + '</span>' : '') + '</div>'; }
  function vCommand() {
    var b = blockers(), c = cash();
    return '<div class="tw-h"><h3>Construction command center</h3><p>Good morning. Here is what needs attention across your portfolio.</p></div>' +
      '<div class="tw-kpis">' + kpi('Forecast margin erosion', money(3200000), 'across 4 projects', 'bad') + kpi('Activities at risk', String(16 + (b ? 1 : 0)), 'next 14 days', 'warn') + kpi('Cash pipeline', money(8600000), 'across 5 projects') + '</div>' +
      '<div class="tw-grid2"><div class="tw-card"><h4>Margin erosion by project</h4>' +
      [['Industrial City Access Road', 1400000], ['Commercial Tower', 1300000, 'cost'], ['Two other projects', 500000]].map(function (r) {
        return '<div class="tw-row">' + (r[2] ? '<button type="button" class="tw-link" data-go="cost">' + r[0] + '</button>' : '<span>' + r[0] + '</span>') + '<b class="neg">−' + money(r[1]) + '</b></div>';
      }).join('') + '<div class="tw-row tot"><span>Total, 4 projects</span><b class="neg">−' + money(3200000) + '</b></div></div>' +
      '<div class="tw-card"><h4>Priority alerts</h4>' +
      '<button type="button" class="tw-alert bad" data-go="cost"><b>Margin erosion</b><span>Commercial Tower cost forecast +' + money(1300000) + '</span></button>' +
      '<button type="button" class="tw-alert ' + (b ? 'warn' : 'ok') + '" data-go="site"><b>' + (b ? 'Schedule risk' : 'Cleared') + '</b><span>Level 8 concrete pour: ' + (b ? b + ' of 4 prerequisites open' : 'all prerequisites ready') + '</span></button>' +
      '<button type="button" class="tw-alert ' + (S.ipc === 'submitted' ? 'ok' : 'info') + '" data-go="billing"><b>Billing opportunity</b><span>' + (S.ipc === 'submitted' ? T().ipcN + ' submitted for ' + T().cert : money(1500000) + ' completed work not yet billed') + '</span></button>' +
      '<p class="tw-small">30-day funding gap: <b>' + money(Math.max(0, c.gap)) + '</b></p></div></div>';
  }
  function vCost() {
    return '<div class="tw-h"><h3>Commercial Tower · cost forecast</h3><p>Commitments and actuals against budget, by cost code. Select a driver to see what is behind it.</p></div>' +
      '<div class="tw-kpis">' + kpi('Contract value', money(20000000), 'expected margin 15%') + kpi('Projected cost increase', '+' + money(1300000), 'commitments + actuals vs budget', 'bad') + kpi('Forecast margin', '8.5%', '−6.5 pts vs 15% · profit ' + money(1700000), 'bad') + '</div>' +
      '<div class="tw-card">' + DRIVERS.map(function (d) {
        var open = S.open[d.k];
        return '<div class="tw-drv"><button type="button" class="tw-drv-h" aria-expanded="' + !!open + '" data-drv="' + d.k + '"><span>' + d.name + '</span><i style="--w:' + Math.round(d.v / 480000 * 100) + '%"></i><b class="neg">+' + money(d.v, true) + '</b></button>' +
          (open ? '<div class="tw-drv-b">' + d.lines.map(function (l, i) { return '<div class="tw-row' + (i ? ' sub' : '') + '"><span>' + esc(l[0]) + '</span><b>' + (i ? '+' + money(l[2], true) : money(l[1], true) + ' → ' + money(l[2], true)) + '</b></div>'; }).join('') +
            '<div class="tw-act">' + (S.assigned[d.k] ? '<span class="tw-done">✓ Review assigned to the commercial manager, evidence attached</span>' : '<button type="button" class="tw-btn" data-assign="' + d.k + '">Assign review to commercial manager</button>') + '</div></div>' : '') + '</div>';
      }).join('') + '<div class="tw-row tot"><span>Total projected increase</span><b class="neg">+' + money(1300000, true) + '</b></div></div>' +
      '<p class="tw-small">The suggested action is a review, not a decision. A named approver decides.</p>';
  }
  function vProc() {
    var rows = [['PO-1188', 'Reinforcement steel, L8 slab · 12 t', 'Gulf Steel Trading', S.steel ? 'Confirmed: arriving tomorrow 07:00' : 'Late · not delivered', S.steel ? 'ok' : 'bad', true],
      ['PO-1191', 'Curing compound · 40 drums', 'BuildChem Supplies', 'Partial delivery', 'warn'], ['PO-1196', 'MEP sleeves, L9', 'Gulf MEP Traders', 'Supplier date moved', 'warn']];
    return '<div class="tw-h"><h3>Procurement exceptions</h3><p>18 open POs · 3 deliveries flagged. Each exception links to the site activity it affects.</p></div>' +
      '<div class="tw-card"><div class="tw-tbl">' + rows.map(function (r) {
        return '<div class="tw-tr"><span class="tw-mono">' + r[0] + '</span><span><b>' + r[1] + '</b><small>' + r[2] + (r[5] ? ' · needed for the Level 8 pour' : '') + '</small></span><span class="tw-pill ' + r[4] + '">' + r[3] + '</span>' +
          (r[5] && !S.steel ? '<button type="button" class="tw-btn" data-fix="steel">Expedite and confirm delivery</button>' : '<span></span>') + '</div>';
      }).join('') + '</div></div>' +
      (S.steel ? '<p class="tw-note ok">Steel confirmed. The Level 8 pour readiness has been updated. <button type="button" class="tw-link" data-go="site">Open site readiness →</button></p>' : '<p class="tw-small">AI exception summary: PO-1188 is the only late delivery on the critical path.</p>');
  }
  function vSite() {
    var b = blockers(), exp = b ? 42500 * 2 : 0;
    var pre = [['Formwork', 'Level 8 slab formwork signed off by site engineer', true], ['Reinforcement steel', '12 t outstanding · PO-1188', S.steel, 'steel', 'Confirm delivery'], [T().insp, 'Pre-pour inspection not yet booked', S.inspection, 'inspection', 'Escalate inspection'], ['Workforce', 'Concrete gang: 20 workers unconfirmed', S.crew, 'crew', 'Confirm crew']];
    return '<div class="tw-h"><h3>Level 8 slab pour · readiness</h3><p>Scheduled in 72 hours · 410 m³ C40. Resolve the open prerequisites before mobilising equipment.</p></div>' +
      '<div class="tw-grid2"><div class="tw-card"><h4>Prerequisites <em class="' + (b ? 'warn' : 'ok') + '">' + (b ? b + ' of 4 open' : 'all ready') + '</em></h4>' + pre.map(function (p) {
        return '<div class="tw-pre ' + (p[2] ? 'ok' : '') + '"><span class="tw-ic">' + (p[2] ? '✓' : '!') + '</span><span><b>' + p[0] + '</b><small>' + (p[2] && p[3] ? 'Resolved' : p[1]) + '</small></span>' +
          (!p[2] ? '<button type="button" class="tw-btn" data-fix="' + p[3] + '">' + p[4] + '</button>' : '') + '</div>';
      }).join('') + '</div>' +
      '<div class="tw-card"><h4>Cost exposure if unresolved</h4><p class="tw-big ' + (exp ? 'neg' : 'pos') + '">' + money(exp, true) + '</p>' +
      '<div class="tw-row"><span>Idle crew and equipment per day</span><b>' + money(42500, true) + '</b></div><div class="tw-row"><span>Delay if unresolved</span><b>' + (b ? '2 days' : '0 days') + '</b></div>' +
      '<p class="tw-small">AI site summary: "Daily report Sun 6 Dec: Level 8 formwork complete. No manpower confirmation logged for the Level 8 pour."</p></div></div>' +
      (!b ? '<p class="tw-note ok">All four prerequisites are ready. Exposure is zero and the pour is cleared to go ahead.</p>' : '');
  }
  function vBilling() {
    var t = T(), gross = IPC.reduce(function (s, l) { return s + l[2] * l[3]; }, 0), ret = gross * .05, all = IPC.every(function (l, i) { return S.checked[i]; });
    var steps = ['Draft', 'QS reviewed', 'Submitted for ' + t.cert, t.cert === 'approval' ? 'Approved' : 'Certified', 'Paid'], at = S.ipc === 'submitted' ? 2 : (all ? 1 : 0);
    return '<div class="tw-h"><h3>' + t.ipc + ' ' + t.ipcN + ' · Residential Villas</h3><p>Quantities extracted from the approved measurement sheet. The quantity surveyor checks every line before submission.</p></div>' +
      '<div class="tw-card"><div class="tw-tbl ipc">' + IPC.map(function (l, i) {
        return '<label class="tw-tr"><input type="checkbox" data-chk="' + i + '"' + (S.checked[i] ? ' checked' : '') + (S.ipc === 'submitted' ? ' disabled' : '') + '><span><b>' + l[0] + '</b><small>' + l[2].toLocaleString('en-US') + ' ' + l[1] + ' × ' + money(l[3], true) + '</small></span><b>' + money(l[2] * l[3], true) + '</b></label>';
      }).join('') + '</div>' +
      '<div class="tw-row tot"><span>Gross this application</span><b>' + money(gross, true) + '</b></div><div class="tw-row"><span>' + t.ret + ' 5%</span><b class="neg">−' + money(ret, true) + '</b></div><div class="tw-row tot"><span>Net payable this application</span><b>' + money(gross - ret, true) + '</b></div></div>' +
      '<ol class="tw-steps">' + steps.map(function (s, i) { return '<li class="' + (i < at ? 'done' : i === at ? 'now' : '') + '">' + s + '</li>'; }).join('') + '</ol>' +
      (S.ipc === 'submitted' ? '<p class="tw-note ok">' + t.ipcN + ' submitted. It is tracked as submitted, not yet ' + (t.cert === 'approval' ? 'approved' : 'certified') + ' and not yet paid. <button type="button" class="tw-link" data-go="cash">See the effect on cash flow →</button></p>'
        : '<div class="tw-act"><button type="button" class="tw-btn primary" data-submit="1"' + (all ? '' : ' disabled') + '>Submit for ' + t.cert + '</button><span class="tw-small">' + (all ? 'All lines checked.' : 'Tick each line to confirm the QS check (' + Object.keys(S.checked).filter(function (k) { return S.checked[k]; }).length + ' of 5).') + '</span></div>');
  }
  function vCash() {
    var c = cash();
    return '<div class="tw-h"><h3>Cash realisation · next 30 days</h3><p>Each stage of the pipeline is weighted by the share expected to be collected in 30 days.</p></div>' +
      '<div class="tw-kpis">' + kpi('Pipeline needing action', money(c.total), 'of ' + money(8600000) + ' total') + kpi('Expected collections', money(c.exp), 'next 30 days', 'ok') + kpi(c.gap > 0 ? 'Funding gap' : 'Surplus', money(Math.abs(c.gap)), 'vs ' + money(c.oblig) + ' obligations', c.gap > 0 ? 'bad' : 'ok') + '</div>' +
      '<div class="tw-card"><div class="tw-tbl cash"><div class="tw-tr head"><span>Stage</span><span>Value</span><span>Expected in 30 days</span><span>Expected cash</span></div>' + c.rows.map(function (r) {
        return '<div class="tw-tr"><span>' + r[0] + '</span><span>' + money(r[1], true) + '</span><span>' + Math.round(r[2] * 100) + '%</span><b>' + money(r[1] * r[2], true) + '</b></div>';
      }).join('') + '</div></div>' +
      (S.ipc === 'submitted' ? '<p class="tw-note ok">Submitting ' + T().ipcN + ' moved ' + money(1500000) + ' into ' + T().cert + ' and cut the 30-day funding gap from ' + money(800000) + ' to ' + money(Math.max(0, c.gap)) + '.</p>'
        : '<p class="tw-note">The biggest lever is ' + money(1500000) + ' of completed, unbilled work on the Residential Villas. <button type="button" class="tw-link" data-go="billing">Prepare ' + T().ipcN + ' →</button></p>');
  }
  var QA = [
    ['Which project is losing the most margin, and why?', 'Commercial Tower: forecast margin 8.5% against 15%. ' + '{1300000} of projected cost increase, mostly materials ({480000}) where three POs were committed above BOQ rates.', 'cost', 'Cost control · 4 cost codes'],
    ['What could delay work this week?', 'The Level 8 pour (72 hours away): steel from PO-1188 is late, the inspection is not booked and 20 workers are unconfirmed. Exposure {85000} if it slips two days.', 'site', 'Schedule · Level 8 pour'],
    ['Where is cash stuck?', '{1500000} of completed work on the Residential Villas has not been billed. Expected 30-day collections are {1400000} against {2200000} of obligations.', 'cash', 'Billing · cash forecast'],
    ['Which suppliers are late?', 'Gulf Steel Trading (PO-1188, 12 t rebar) is late and on the critical path. Two other POs have a partial delivery or a moved date.', 'procurement', 'Procurement · 3 exceptions']
  ];
  function vAI() {
    var b = blockers();
    var pr = [['Focus on the Commercial Tower cost forecast.', 'cost', 'Cost control · 4 cost codes', Object.keys(S.assigned).length > 0],
      ['Clear the open Level 8 pour prerequisites before mobilising equipment.', 'site', 'Schedule · Level 8 pour', !b],
      ['Review the Residential Villas ' + T().ipc.toLowerCase() + ' before the next billing cycle.', 'billing', 'Billing · ' + money(1500000) + ' unbilled', S.ipc === 'submitted']];
    var a = S.ans !== null ? QA[S.ans] : null;
    return '<div class="tw-h"><h3>AI briefing</h3><p>Prepared 07:15 from connected ERP data. Suggestions for review by the responsible team.</p></div>' +
      '<div class="tw-card"><ol class="tw-brief">' + pr.map(function (p, i) { return '<li class="' + (p[3] ? 'done' : '') + '"><b>' + (i + 1) + '</b><span>' + p[0] + (p[3] ? ' <em>Done</em>' : '') + '<button type="button" class="tw-src" data-go="' + p[1] + '">↗ ' + p[2] + '</button></span></li>'; }).join('') + '</ol></div>' +
      '<div class="tw-card"><h4>Ask about your portfolio</h4><div class="tw-qs">' + QA.map(function (x, i) { return '<button type="button" class="tw-q' + (S.ans === i ? ' on' : '') + '" data-q="' + i + '">' + x[0] + '</button>'; }).join('') + '</div>' +
      (a ? '<div class="tw-ans" aria-live="polite"><p>' + a[1].replace(/\{(\d+)\}/g, function (m, n) { return money(+n); }) + '</p><button type="button" class="tw-src" data-go="' + a[2] + '">↗ Source: ' + a[3] + '</button></div>' : '') + '</div>' +
      '<p class="tw-small">Every alert links to its source. Thresholds are set per customer. AI never makes commercial, safety or project decisions on its own.</p>';
  }
  var R = { command: vCommand, cost: vCost, procurement: vProc, site: vSite, billing: vBilling, cash: vCash, ai: vAI };

  // ---------- shell ----------
  function opts(list, val) { return list.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === val ? ' selected' : '') + '>' + o[1] + '</option>'; }).join(''); }
  function shell() {
    var rec = ROLE_VIEW[S.role] || CHAL_VIEW[S.challenge] || '';
    root.innerHTML =
      '<div class="tw-bar"><div class="tw-pers"><span class="tw-pers-l">Personalise <small>(optional)</small></span>' +
      '<label><span class="sr-only">Contractor type</span><select data-set="segment" aria-label="Contractor type">' + opts([['', 'Contractor type'], ['general-contractors', 'General contractor'], ['mep', 'MEP'], ['fit-out', 'Fit-out'], ['infrastructure', 'Infrastructure'], ['epc', 'EPC'], ['specialty', 'Specialty']], S.segment) + '</select></label>' +
      '<label><span class="sr-only">Your role</span><select data-set="role" aria-label="Your role">' + opts([['', 'Your role'], ['ceo', 'CEO / Director'], ['cfo', 'CFO / Finance'], ['project-director', 'Project director'], ['commercial', 'Commercial / QS'], ['procurement', 'Procurement'], ['site', 'Site / operations']], S.role) + '</select></label>' +
      '<label><span class="sr-only">Region</span><select data-set="region" aria-label="Region">' + opts([['gcc', 'GCC · AED'], ['us', 'USA · USD']], S.region) + '</select></label>' +
      '<label><span class="sr-only">Main challenge</span><select data-set="challenge" aria-label="Main challenge">' + opts([['', 'Main challenge'], ['margin', 'Margin erosion'], ['delays', 'Project delays'], ['cash', 'Cash flow']], S.challenge) + '</select></label></div>' +
      '<button type="button" class="tw-tour-btn" data-tour="start">▶ Start the 2-minute guided tour</button></div>' +
      '<div class="tw-app"><div class="tw-top"><span class="tw-co"><b>Meridian Build</b> · ' + (SEG[S.segment] || 'Contractor') + ' · 5 active projects</span><span class="tw-cur">' + T().cur + '</span></div>' +
      '<div class="tw-body"><nav class="tw-nav" aria-label="Workspace views">' + VIEWS.map(function (v) { return '<button type="button" data-view="' + v[0] + '"' + (S.view === v[0] ? ' aria-current="page"' : '') + '>' + v[1] + (rec === v[0] ? ' <em>for you</em>' : '') + '</button>'; }).join('') + '</nav>' +
      '<div class="tw-main" id="twMain" tabindex="-1">' + R[S.view]() + '</div></div>' +
      '<div class="tw-outcome" id="twOut" role="status" aria-live="polite" hidden></div></div>' +
      '';
  }
  function render(focus) { shell(); if (focus) { var m = document.getElementById('twMain'); m && m.focus({ preventScroll: true }); } if (tourOn) placeTour(); }
  function go(v, from) { if (!R[v]) return; S.view = v; track('demo_view', { view: v, via: from || 'nav' }); track('demo_start'); render(true); }
  function outcome(kind, text) {
    track('demo_outcome', { outcome: kind });
    var o = document.getElementById('twOut'); if (!o) return;
    o.innerHTML = '<p><b>' + text + '</b> See the same workflow on your own projects in a 30-minute session.</p><a class="btn" href="book-a-demo.html?ctx=' + encodeURIComponent('Product tour: ' + kind) + '" data-track="tour_outcome_cta">Book a Demo &rarr;</a><button type="button" class="tw-x" aria-label="Dismiss">×</button>';
    o.hidden = false; S.outcomeShown = kind;
    if (window.datumDecorate) window.datumDecorate(o.querySelector('a'));
  }
  function check(kind) {
    if (kind === 'site' && !blockers()) { render(); outcome('pour cleared', 'You cleared the Level 8 pour: exposure is now zero.'); return true; }
    if (kind === 'billing' && S.ipc === 'submitted') { render(); outcome('payment application submitted', T().ipcN + ' is submitted and the funding gap is down to ' + money(Math.max(0, cash().gap)) + '.'); return true; }
    return false;
  }
  root.addEventListener('click', function (e) {
    var t = e.target.closest('button, input'); if (!t || !root.contains(t)) return;
    var d = t.dataset;
    if (t.classList.contains('tw-x')) { document.getElementById('twOut').hidden = true; return; }
    if (d.view) return go(d.view, 'nav');
    if (d.go) return go(d.go, 'link');
    if (d.drv) { S.open[d.drv] = !S.open[d.drv]; track('demo_action', { action: 'cost_driver', driver: d.drv }); return render(); }
    if (d.assign) { S.assigned[d.assign] = 1; track('demo_action', { action: 'assign_review' }); return render(); }
    if (d.fix) { S[d.fix] = true; track('demo_action', { action: 'resolve_' + d.fix }); if (!check('site')) render(); return; }
    if (d.chk !== undefined && t.tagName === 'INPUT') { S.checked[d.chk] = t.checked; return render(); }
    if (d.submit) { S.ipc = 'submitted'; track('demo_action', { action: 'submit_payment_application' }); check('billing'); return; }
    if (d.q !== undefined) { S.ans = +d.q; track('demo_action', { action: 'ai_question', q: d.q }); return render(); }
    if (d.tour === 'start') return startTour();
  });
  root.addEventListener('change', function (e) {
    var s = e.target.closest('select[data-set]'); if (!s) return;
    S[s.dataset.set] = s.value;
    if (window.datumSetContext && s.value) window.datumSetContext(s.dataset.set, s.value);
    if (s.dataset.set === 'role' || s.dataset.set === 'challenge') { var v = ROLE_VIEW[S.role] || CHAL_VIEW[S.challenge]; if (v) S.view = v; }
    track('demo_personalise', { field: s.dataset.set, value: s.value });
    render();
  });

  // ---------- guided tour ----------
  var STEPS = [
    ['command', '.tw-kpis', 'One view of the portfolio', 'Three numbers frame the day: margin at risk, activities at risk and the cash pipeline, across five projects.'],
    ['cost', '.tw-drv', 'Find out why margin is slipping', 'Commercial Tower is forecasting 8.5% against 15%. Open a cost driver to see the POs and cost codes behind it.'],
    ['site', '.tw-pre', 'Prevent the delay before it happens', 'The Level 8 pour is 72 hours away with open prerequisites. Resolve them here and watch the exposure fall to zero.'],
    ['billing', '.tw-tbl', 'Turn completed work into cash', 'Quantities come from the approved measurement sheet. The QS ticks each line, then submits for ' + 'certification.'],
    ['cash', '.tw-tbl', 'See the 30-day funding gap', 'Each stage is weighted by what is likely to be collected. Submitting the payment application changes the gap.'],
    ['ai', '.tw-brief', 'Start the day with an AI briefing', 'Three priorities, each linked to its source. People review every suggestion; AI never decides on its own.']
  ];
  var tourOn = false, step = 0, pop = null;
  function startTour() { tourOn = true; step = 0; track('demo_tour_start'); S.view = STEPS[0][0]; render(true); }
  function endTour(done) {
    tourOn = false; if (pop) { pop.remove(); pop = null; } root.classList.remove('tw-touring');
    document.querySelectorAll('.tw-spot').forEach(function (x) { x.classList.remove('tw-spot'); });
    if (done) { track('demo_complete', { via: 'tour' }); outcome('guided tour completed', 'You have seen DATUM from portfolio view to cash.'); }
  }
  function placeTour() {
    var st = STEPS[step]; if (S.view !== st[0]) { S.view = st[0]; shell(); }
    root.classList.add('tw-touring');
    var target = root.querySelector(st[1]); document.querySelectorAll('.tw-spot').forEach(function (x) { x.classList.remove('tw-spot'); });
    if (target) target.classList.add('tw-spot');
    if (!pop) { pop = document.createElement('div'); pop.className = 'tw-pop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Guided tour'); document.body.appendChild(pop); }
    pop.innerHTML = '<p class="tw-pop-n">Step ' + (step + 1) + ' of ' + STEPS.length + '</p><h4>' + st[2] + '</h4><p>' + st[3] + '</p><div class="tw-pop-b"><button type="button" data-t="skip">Skip tour</button>' +
      (step ? '<button type="button" data-t="back">Back</button>' : '') + '<button type="button" class="primary" data-t="next">' + (step === STEPS.length - 1 ? 'Finish' : 'Next') + '</button></div>';
    var r = (target || root).getBoundingClientRect(), top = window.scrollY + r.bottom + 12, left = Math.max(12, Math.min(window.scrollX + r.left, window.scrollX + document.documentElement.clientWidth - 352));
    pop.style.top = top + 'px'; pop.style.left = left + 'px';
    (target || root).scrollIntoView({ block: 'center', behavior: 'smooth' });
    pop.querySelector('.primary').focus({ preventScroll: true });
    pop.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.t === 'skip') return endTour(false);
      if (b.dataset.t === 'back') step--; else if (step === STEPS.length - 1) return endTour(true); else step++;
      track('demo_tour_step', { step: step + 1 }); placeTour();
    };
  }
  document.addEventListener('keydown', function (e) { if (tourOn && e.key === 'Escape') endTour(false); });
  window.addEventListener('resize', function () { if (tourOn) placeTour(); });

  // First view: from the URL, role or challenge; otherwise the command center
  var start = q.get('view'); S.view = R[start] ? start : (ROLE_VIEW[S.role] || CHAL_VIEW[S.challenge] || 'command');
  render(false);
})();
