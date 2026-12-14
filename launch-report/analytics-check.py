# Analytics verification: walks a visitor journey in debug mode (?datum_debug=1), records every event the site emits,
# checks attribution, duplicates, bot exclusion and consent gating, and writes analytics-verification.md.
# No data leaves the machine: GA4/Clarity requests are intercepted and aborted; form submission is mocked.
import sys, os, json, datetime
sys.stdout.reconfigure(encoding='utf-8')
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
B = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8731/'
UTM = 'utm_source=linkedin&utm_medium=paid_social&utm_campaign=qa_analytics&utm_content=check'
checks = []
def ok(name, cond, note=''): checks.append((name, bool(cond), note)); print(('PASS ' if cond else 'FAIL ') + name + ((' :: ' + note) if note else ''))
events = []
with sync_playwright() as p:
    br = p.chromium.launch()
    ctx = br.new_context(viewport={'width': 1280, 'height': 860}, timezone_id='Asia/Dubai')
    outbound = []
    ctx.route('**/*', lambda r: (outbound.append(r.request.url), r.abort()) if any(h in r.request.url for h in ['googletagmanager.com', 'google-analytics.com', 'clarity.ms', 'api.web3forms.com']) else r.continue_())
    pg = ctx.new_page()
    def grab():
        try: return pg.evaluate('window.datumEvents || []')
        except Exception: return []
    def visit(url, actions=None, wait=500):
        pg.goto(B + url); pg.wait_for_timeout(wait)
        if actions: actions()
        pg.wait_for_timeout(200)
        ev = grab(); events.extend(ev); return ev
    # 1. campaign landing on a segment URL
    e1 = visit('solutions.html?segment=mep&region=gcc&datum_debug=1&' + UTM)
    ok('page_context + campaign_landing on campaign URL', any(e['event'] == 'page_context' for e in e1) and any(e['event'] == 'campaign_landing' for e in e1))
    def sol():
        pg.click('[data-pick="segment"][data-val="epc"]'); pg.click('[data-pick="role"][data-val="fin"]'); pg.click('[data-pick="challenge"][data-val="cash"]')
    e2 = visit('solutions.html', sol)
    names = [e['event'] for e in e2]
    ok('contractor, role and challenge selection tracked', all(n in names for n in ['contractor_select', 'role_select', 'challenge_select']), ', '.join(n for n in names if n.endswith('select')))
    e2b = visit('solutions.html'); ok('campaign_landing not repeated on internal navigation', not any(e['event'] == 'campaign_landing' for e in e2b))
    # 2. video
    def vid():
        pg.evaluate("(()=>{const v=document.querySelector('video');v.muted=true;v.play();})()"); pg.wait_for_timeout(1500)
        pg.evaluate("(()=>{const v=document.querySelector('video');v.currentTime=v.duration*0.8;})()"); pg.wait_for_timeout(1500)
    e3 = visit('index.html', vid, 1500)
    vn = [e['event'] for e in e3]
    ok('video start and progress tracked', 'video_start' in vn and 'video_progress' in vn, ', '.join(sorted(set(n for n in vn if n.startswith('video')))))
    # 3. product tour
    def tour():
        pg.click('[data-view="site"]'); [pg.click('[data-fix="%s"]' % f) for f in ['steel', 'inspection', 'crew']]
    e4 = visit('interactive-demo.html', tour)
    tn = [e['event'] for e in e4]
    ok('demo usage tracked (start, view, action, outcome)', all(n in tn for n in ['demo_start', 'demo_view', 'demo_action', 'demo_outcome']), ', '.join(sorted(set(tn))))
    ok('demo_start counted once', tn.count('demo_start') == 1, str(tn.count('demo_start')))
    # 4. ROI
    def roi():
        for i, v in [('revenue', '150000000'), ('implementation', '250000'), ('annual_cost', '80000')]: pg.fill('#' + i, v)
        pg.click('[data-scen="ambitious"]')
        with pg.expect_download(): pg.click('#roi-csv')
    e5 = visit('roi-calculator.html', roi)
    rn = [e['event'] for e in e5]
    ok('ROI usage, completion and report tracked', all(n in rn for n in ['roi_used', 'roi_completed', 'roi_report']), ', '.join(sorted(set(rn))))
    # 5. assessment
    def ra():
        if pg.locator('[data-go="restart"]').count(): pg.click('[data-go="restart"]')
        for i in range(10): pg.click('.ra-opt[data-v="%d"]' % (i % 4)); pg.wait_for_timeout(280)
    e6 = visit('readiness-assessment.html', ra)
    an = [e['event'] for e in e6]
    ok('assessment start and completion tracked', 'assessment_start' in an and 'assessment_complete' in an and an.count('assessment_complete') == 1, ', '.join(sorted(set(an))))
    # 6. use case + brochure
    def uc():
        pg.click('[data-uc-open="progress-billing"]'); pg.wait_for_timeout(300)
        pg.evaluate("document.querySelectorAll('a[data-track=brochure_download]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()))")
        pg.click('footer a[data-track="brochure_download"]')
    e7 = visit('construction-erp-use-cases.html', uc)
    un = [e['event'] for e in e7]
    ok('use case view and brochure download tracked', 'use_case_view' in un and 'brochure_download' in un, ', '.join(sorted(set(un))))
    # 7. booking: start, consultation request (mocked Web3Forms)
    ctx.unroute('**/*')
    ctx.route('**/*', lambda r: r.fulfill(status=200, content_type='application/json', body='{"success":true}') if 'api.web3forms.com' in r.request.url else ((outbound.append(r.request.url), r.abort()) if any(h in r.request.url for h in ['googletagmanager.com', 'google-analytics.com', 'clarity.ms']) else r.continue_()))
    def book():
        pg.evaluate("try{localStorage.removeItem('datum_booked')}catch(e){}")
        pg.fill('#name', 'QA Analytics Test'); pg.fill('#company', 'QA Test Co'); pg.fill('#email', 'qa-test@example.com')
        pg.click('#f button[type=submit]'); pg.wait_for_timeout(1200)
    e8 = visit('book-a-demo.html', book)
    bn = [e['event'] for e in e8]
    ok('booking view, start and consultation request tracked', all(n in bn for n in ['booking_view', 'booking_start', 'consultation_request_submitted']), ', '.join(sorted(set(bn))))
    ok('no meeting_booked without a real calendar booking', 'meeting_booked' not in bn)
    # attribution on every event
    missing = [e['event'] for e in events if e.get('utm_campaign') != 'qa_analytics']
    ok('campaign attribution on every event (%d events)' % len(events), not missing, ', '.join(sorted(set(missing))))
    ok('chosen contractor type carried on later events', all(e.get('segment') for e in events if events.index(e) > 3), '')
    pii = [e['event'] for e in events if any(isinstance(v, str) and ('@' in v or 'QA Analytics Test' in v) for v in e.values())]
    ok('no personal data (name, email) in any event', not pii, ', '.join(pii))
    ok('internal traffic flag on debug events', all(e.get('traffic_type') == 'internal' for e in events))
    ok('no request to GA4/Clarity/form endpoints without IDs and consent', not [u for u in outbound if 'web3forms' not in u], '; '.join(outbound[:3]))
    # bot exclusion: automated browser without debug
    bot = br.new_context().new_page(); bot.goto(B + 'index.html?' + UTM); bot.wait_for_timeout(400)
    ok('automated browser without debug: no events recorded', bot.evaluate("(window.dataLayer||[]).filter(x=>x&&x.event).length") == 0)
    # consent gating with a test GA4 ID
    cctx = br.new_context(); req = []
    cctx.route('**/assets/config.js*', lambda r: r.fulfill(status=200, content_type='application/javascript', body="window.DATUM_CONFIG={bookingCalendarUrl:'',web3formsKey:'',ga4Id:'G-TEST000000',clarityId:'',salesEmail:'scaling@solulab.com'};"))
    cctx.route('**/*', lambda r: (req.append(r.request.url), r.abort()) if 'googletagmanager.com' in r.request.url else r.fallback())
    c = cctx.new_page(); c.goto(B + 'index.html?datum_debug=1'); c.wait_for_timeout(500)
    ok('consent banner shown when GA4 is configured', c.locator('#ck').is_visible())
    ok('GA4 not loaded before consent', not req)
    c.click('#ck .ck-no'); c.reload(); c.wait_for_timeout(400); ok('decline is remembered, GA4 still not loaded', not req and c.locator('#ck').count() == 0)
    c.evaluate("localStorage.removeItem('datum_consent')"); c.reload(); c.wait_for_timeout(300); c.click('#ck .ck-yes'); c.wait_for_timeout(400)
    ok('GA4 requested only after accepting', any('gtag/js?id=G-TEST000000' in u for u in req), req[0] if req else '')
    br.close()
counts = {}
for e in events: counts[e['event']] = counts.get(e['event'], 0) + 1
L = ['# Analytics verification report', '', 'Generated %s by `launch-report/analytics-check.py` against `%s` (Chromium, Playwright). GA4 and Clarity IDs are **not configured yet**, so this verifies what the site emits into `dataLayer` and when it would load analytics. It does not verify receipt in GA4, Clarity or a CRM.' % (datetime.date.today(), B), '',
     '**Result: %d of %d checks passed.**' % (sum(1 for c in checks if c[1]), len(checks)), '', '## Checks', '', '| Check | Result | Detail |', '|---|---|---|']
L += ['| %s | %s | %s |' % (n, 'PASS' if c else '**FAIL**', d.replace('|', '/')) for n, c, d in checks]
L += ['', '## Events recorded on the test journey', '', 'Journey: campaign landing on a contractor URL, solutions selection, homepage video, product tour outcome, ROI calculation and CSV report, full readiness assessment, use case and brochure download, booking form (submission mocked).', '', '| Event | Count |', '|---|---|']
L += ['| `%s` | %d |' % (k, v) for k, v in sorted(counts.items())]
L += ['', '## Event dictionary', '', '| Event | When | Key parameters |', '|---|---|---|',
      '| page_context | every page view (once) | page, attribution |', '| campaign_landing | first page of a visit with UTMs (once per campaign) | landing_hash |',
      '| contractor_select / role_select / challenge_select | selector on Solutions | value |', '| context_select | any remembered context change (segment, role, challenge, region) | context, value |', '| region_select | footer region switch | value |',
      '| video_start / video_progress / video_complete | homepage intro, product walkthrough | video, percent |',
      '| demo_start / demo_view / demo_action / demo_outcome / demo_tour_* / demo_personalise / demo_complete | interactive product tour | view, action, outcome |',
      '| roi_used / roi_completed / roi_mode / roi_currency / roi_report | ROI calculator | scenario, mode, currency, format |',
      '| assessment_start / assessment_answer / assessment_complete / assessment_report / assessment_restart | readiness assessment | q, v, score |',
      '| use_case_view / use_case_expand / use_case_share / use_case_filter | use case library | use_case, filter |', '| brochure_download | any brochure link | label |',
      '| cta_click | any Book a Demo link | cta, label |', '| booking_view / booking_start / booking_abandon / booking_error / booking_duplicate | booking page | from |',
      '| consultation_request_submitted | request sent (no calendar booking) | from, region |', '| meeting_booked | only when the calendar confirms an appointment | from, region |',
      '', 'Every event carries `page` plus, when present, `utm_source/medium/campaign/content/term`, `landing`, `segment`, `role`, `challenge` and `region`. No names, emails or phone numbers are sent. Milestones (`page_context`, `campaign_landing`, `demo_start`, `demo_complete`, `assessment_start/complete`, `roi_used/completed`, `video_start/complete`, `booking_start`, `meeting_booked`, `consultation_request_submitted`) count once per page view.',
      '', '## Privacy and bot safeguards', '', '- GA4 and Clarity load only after the visitor accepts the consent banner; the banner only appears once an ID is configured. Decline is remembered.',
      '- Automated browsers (`navigator.webdriver`), known crawlers and link scanners (Proofpoint, Mimecast, Barracuda, LinkedIn and Facebook preview bots) send no events.',
      '- Internal visits: open any page once with `?internal=1` to tag that browser as internal (`traffic_type=internal`); `?internal=0` clears it.',
      '- QA: `?datum_debug=1` records events in `window.datumEvents` and the console for that tab and tags them internal.',
      '', '## To finish (external)', '', '1. Set `ga4Id` (and optionally `clarityId`) in `assets/config.js`.', '2. In GA4: mark `consultation_request_submitted` and `meeting_booked` as key events; register custom dimensions for segment, role, challenge, region, landing; add an internal-traffic data filter on `traffic_type=internal`.',
      '3. Connect the calendar tool and CRM so `meeting_booked` and CRM records carry the same UTMs (the booking form already sends them with each request).', '4. Re-run this script and a GA4 DebugView session on the deployed site.']
open(os.path.join(HERE, 'analytics-verification.md'), 'w', encoding='utf-8').write('\n'.join(L) + '\n')
print('%d/%d' % (sum(1 for c in checks if c[1]), len(checks)))
