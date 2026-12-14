# Campaign URL master list: writes launch-report/campaign-urls.md and tests every URL against the local server.
# Usage: python -I campaign-urls.py [BASE_FOR_DOC] [LOCAL_SERVER]
import sys, os, json, datetime
sys.stdout.reconfigure(encoding='utf-8')
HERE = os.path.dirname(os.path.abspath(__file__))
DOC_BASE = sys.argv[1] if len(sys.argv) > 1 else 'https://datum.solulab.com/construction/'
LOCAL = sys.argv[2] if len(sys.argv) > 2 else 'http://127.0.0.1:8731/'
SEG = [('general-contractors', 'General contractors'), ('mep', 'MEP contractors'), ('fit-out', 'Fit-out contractors'), ('infrastructure', 'Infrastructure contractors'), ('epc', 'EPC contractors'), ('specialty', 'Specialty contractors')]
ROLE = [('director', 'dir', 'Directors / CEO'), ('project-manager', 'pm', 'Project managers'), ('commercial', 'qs', 'Commercial / QS'), ('procurement', 'proc', 'Procurement'), ('finance', 'fin', 'Finance / CFO'), ('site', 'site', 'Site engineers')]
CHAL = [('margin', 'Margin erosion'), ('delays', 'Site delays'), ('cash', 'Slow cash')]
UC = [('margin-forecasting', 'Margin forecasting'), ('material-planning', 'Procurement and material control'), ('delivery-tracking', 'Site delay prevention'), ('variation-tracking', 'Variation tracking'), ('progress-billing', 'Progress billing and collections'), ('invoice-reconciliation', 'AI invoice reconciliation')]
ROWS = []  # (group, name, path, short_path, check)
for r in ['gcc', 'us']:
    ROWS.append(('Region', 'Homepage, %s view' % r.upper(), 'index.html?region=' + r, '/' + r, ('region', r)))
for s, n in SEG:
    for r in ['gcc', 'us']:
        ROWS.append(('Contractor type', '%s (%s)' % (n, r.upper()), 'solutions.html?segment=%s&region=%s' % (s, r), '/solutions/' + s + '?region=' + r, ('segment', s)))
for v, pane, n in ROLE:
    ROWS.append(('Role', n, 'solutions.html?role=' + v, '/roles/' + {'finance': 'cfo', 'project-manager': 'project-director', 'director': 'ceo'}.get(v, v), ('role', pane)))
for c, n in CHAL:
    ROWS.append(('Challenge', n, 'solutions.html?challenge=' + c, '/challenge/' + c, ('challenge', c)))
for s, n in UC:
    ROWS.append(('Use case', n, 'construction-erp-use-cases.html?uc=' + s, '/use-cases/' + s, ('uc', s)))
ROWS += [('Tool', 'Interactive product tour', 'interactive-demo.html', '/tour', ('tour', 'command')),
         ('Tool', 'Product tour, CFO view', 'interactive-demo.html?role=cfo', '', ('tour', 'cash')),
         ('Tool', 'Product tour, US / procurement', 'interactive-demo.html?region=us&role=procurement', '', ('tour', 'procurement')),
         ('Tool', 'ROI calculator', 'roi-calculator.html', '/roi', ('page', 'roi')),
         ('Tool', 'Readiness assessment', 'readiness-assessment.html', '/assessment', ('page', 'assessment')),
         ('Tool', 'Product walkthrough video', 'product-demo.html', '/walkthrough', ('page', 'video')),
         ('Content', 'Brochure (PDF)', 'construction-erp-brochure.pdf', '/brochure', ('pdf', '')),
         ('Conversion', 'Book a Demo', 'book-a-demo.html', '/demo', ('page', 'book')),
         ('Conversion', 'Book a Demo, MEP / GCC prefilled', 'book-a-demo.html?segment=mep&region=gcc', '', ('book', 'mep'))]

def utm(path, row):
    camp = 'datum_construction_' + (row[4][1] if row[4][0] in ('segment', 'challenge', 'uc') else row[0].lower().replace(' ', '_'))
    return path + ('&' if '?' in path else '?') + 'utm_source=linkedin&utm_medium=paid_social&utm_campaign=' + camp + '&utm_content=qa'

def test():
    from playwright.sync_api import sync_playwright
    out = []
    with sync_playwright() as p:
        br = p.chromium.launch(); ctx = br.new_context(viewport={'width': 1280, 'height': 860}, timezone_id='Asia/Dubai')
        for row in ROWS:
            g, n, path, short, (kind, val) = row
            pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
            url = LOCAL + utm(path, row); ok = False; note = ''
            try:
                if kind == 'pdf':
                    r = pg.request.get(url); ok = r.status == 200 and r.headers.get('content-type', '').startswith('application/pdf'); note = 'HTTP %d %s' % (r.status, r.headers.get('content-type'))
                else:
                    resp = pg.goto(url); pg.wait_for_timeout(350); st = resp.status
                    if kind == 'region': ok = pg.evaluate('window.datumRegion') == val
                    elif kind == 'segment': ok = pg.locator('#' + val).is_visible() and pg.evaluate("[...document.querySelectorAll('.sol-seg')].filter(s=>s.offsetParent).length") == 1
                    elif kind == 'role': ok = pg.locator('#roles .x-pane.on').get_attribute('data-pane') == val
                    elif kind == 'challenge': ok = pg.locator('[data-chal="%s"].on' % val).count() == 1
                    elif kind == 'uc': ok = pg.locator('#uc-%s.uc-hit' % val).count() == 1
                    elif kind == 'tour': ok = pg.locator('.tw-nav [aria-current]').get_attribute('data-view') == val
                    elif kind == 'book': ok = pg.locator('#segment').input_value() == val and pg.locator('#region').input_value() == 'gcc'
                    else: ok = st == 200
                    links = pg.locator('a[href*="book-a-demo"]'); hrefs = [links.nth(i).get_attribute('href') for i in range(min(links.count(), 40))]
                    utm_ok = all('utm_source=linkedin' in h for h in hrefs) if kind != 'book' else True
                    vis = pg.eval_on_selector_all('a[href*="book-a-demo"]', 'e=>e.filter(a=>a.offsetParent).map(a=>a.getAttribute("href"))')
                    seg_ok = all(('segment=' + val) in h for h in vis) if kind == 'segment' else True
                    ok = ok and st == 200 and utm_ok and seg_ok and not errs
                    note = 'HTTP %d; %d booking links carry UTMs%s%s' % (st, len(hrefs), '; segment on all visible booking links' if kind == 'segment' and seg_ok else '', '; JS errors: ' + '; '.join(errs) if errs else '')
                    if not utm_ok: note += '; UTM MISSING on booking link'
            except Exception as e:
                note = 'error: %s' % e
            out.append((row, ok, note)); pg.close()
            print(('PASS ' if ok else 'FAIL ') + n)
        # short paths through the local emulation of vercel.json redirects
        red = []
        for row in ROWS:
            if not row[3]: continue
            r = ctx.request.get(LOCAL.rstrip('/') + row[3] + ('&' if '?' in row[3] else '?') + 'utm_source=test', max_redirects=0)
            loc = r.headers.get('location', '')
            good = r.status == 307 and loc.split('?')[0].endswith(row[2].split('?')[0]) and 'utm_source=test' in loc and all(kv in loc for kv in row[2].split('?')[1].split('&')) if '?' in row[2] else r.status == 307 and 'utm_source=test' in loc
            red.append((row[3], r.status, loc, good)); print(('PASS ' if good else 'FAIL ') + 'redirect ' + row[3])
        br.close()
    return out, red

if __name__ == '__main__':
    res, red = test()
    L = ['# Campaign URL master list', '', 'Generated %s by `launch-report/campaign-urls.py`. Base URL in this document: `%s` (pass another base as the first argument to regenerate).' % (datetime.date.today(), DOC_BASE), '',
         '## How to build a campaign link', '', '1. Pick the landing URL below.', '2. Add UTMs: `utm_source` (linkedin, google, email, whatsapp, event), `utm_medium` (paid_social, cpc, email, referral), `utm_campaign` (`datum_construction_<audience>_<region>_<yyyymm>`), optionally `utm_content` for the creative.',
         '3. The site keeps the UTMs, contractor type, role, challenge and region for the whole visit and passes them to the booking form with the page the visitor booked from.', '',
         'Query links are the primary format: they work on any domain or sub-path. Short paths are redirects in `vercel.json`: they were tested against a local emulation of those rules, not on Vercel. On a sub-path such as `/construction/`, the parent project must forward them (see `outstanding-dependencies.md`).', '',
         'Result: **%d of %d landing URLs passed** and **%d of %d short-path redirects passed** in local Playwright tests (Chromium, Dubai timezone, UTMs added to every URL).' % (sum(1 for _, o, _ in res if o), len(res), sum(1 for r in red if r[3]), len(red)), '']
    grp = None
    for row, ok, note in res:
        if row[0] != grp:
            grp = row[0]; L += ['', '## ' + grp, '', '| Audience / purpose | Landing URL | Short path | Expected on landing | Test |', '|---|---|---|---|---|']
        exp = {'region': 'region view %s', 'segment': 'only the %s panel shown; booking links carry segment', 'role': 'role workspace tab "%s" open', 'challenge': 'challenge "%s" highlighted', 'uc': 'use case %s opened and highlighted', 'tour': 'tour opens on the %s view', 'book': 'form prefilled: %s, GCC', 'page': 'page loads (%s)', 'pdf': 'PDF download%s'}[row[4][0]] % row[4][1]
        L.append('| %s | `%s%s` | %s | %s | %s |' % (row[1], DOC_BASE, row[2], ('`' + row[3] + '`') if row[3] else '', exp, ('PASS' if ok else '**FAIL**') + ' (' + note + ')'))
    L += ['', '## Short-path redirect test (local emulation of vercel.json)', '', '| Short path + test UTM | Status | Location | Result |', '|---|---|---|---|']
    for s, st, loc, g in red: L.append('| `%s%sutm_source=test` | %d | `%s` | %s |' % (s, '&' if '?' in s else '?', st, loc, 'PASS' if g else '**FAIL**'))
    L += ['', '## All 20 use case links', '', 'Every library card has its own link: `%sconstruction-erp-use-cases.html?uc=<slug>` (or `?uc=01` to `?uc=20`). Slugs: tender-estimation, project-budgeting, commitment-tracking, margin-forecasting, variation-tracking, purchase-requisition, quote-comparison, delivery-tracking, material-planning, multi-site-inventory, invoice-reconciliation, daily-site-reporting, labour-allocation, equipment-utilization, subcontractor-certification, document-control, progress-billing, retention-receivables, cash-flow-forecasting, portfolio-dashboards.' % DOC_BASE]
    open(os.path.join(HERE, 'campaign-urls.md'), 'w', encoding='utf-8').write('\n'.join(L) + '\n')
    print('landing %d/%d, redirects %d/%d' % (sum(1 for _, o, _ in res if o), len(res), sum(1 for r in red if r[3]), len(red)))
