# Cross-browser QA suite: every page on Chrome (Chromium), Edge, Firefox and WebKit, desktop and mobile.
# Usage: python -I launch-report/qa-suite.py [BASE]      writes launch-report/qa-results.json and screenshots/
# External calls (form endpoint, analytics) are intercepted; nothing is sent.
import sys, os, json, re, time, datetime
sys.stdout.reconfigure(encoding='utf-8')
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
B = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8731/'
SHOTS = os.path.join(HERE, 'screenshots'); os.makedirs(SHOTS, exist_ok=True)
PAGES = ['index.html', 'capabilities.html', 'product-demo.html', 'interactive-demo.html', 'integrations.html', 'security.html', 'solutions.html',
         'construction-erp-case-studies.html', 'construction-erp-use-cases.html', 'roi-calculator.html', 'readiness-assessment.html', 'pricing.html', 'faq.html', 'book-a-demo.html']
BROWSERS = [('Chrome', 'chromium', None), ('Edge', 'chromium', 'msedge'), ('Firefox', 'firefox', None), ('WebKit', 'webkit', None)]
VIEWS = [('desktop', {'viewport': {'width': 1366, 'height': 900}}), ('mobile', {'viewport': {'width': 390, 'height': 844}, 'is_mobile': True, 'has_touch': True})]
R = []   # (browser, view, area, check, ok, detail)
def rec(b, v, area, check, ok, detail=''):
    R.append((b, v, area, check, bool(ok), str(detail)[:300]))
    if not ok: print('FAIL', b, v, area, check, str(detail)[:200], flush=True)
def block(route):
    u = route.request.url
    if 'api.web3forms.com' in u: return route.fulfill(status=200, content_type='application/json', body='{"success":true}')
    if any(h in u for h in ['googletagmanager.com', 'google-analytics.com', 'clarity.ms']): return route.abort()
    return route.continue_()

def page_checks(bname, vname, pg, path, shoot_full):
    errs = []
    pg.on('pageerror', lambda e: errs.append('pageerror: ' + str(e)))
    pg.on('console', lambda m: m.type == 'error' and not re.search(r'Failed to load resource|net::ERR_FAILED|ERR_ABORTED|NS_BINDING_ABORTED', m.text) and errs.append('console: ' + m.text))
    resp = pg.goto(B + path, wait_until='load'); pg.wait_for_timeout(350)
    rec(bname, vname, path, 'loads (HTTP 200)', resp and resp.status == 200, resp and resp.status)
    rec(bname, vname, path, 'title present and branded', 'DATUM' in pg.title(), pg.title())
    rec(bname, vname, path, 'exactly one h1', pg.locator('h1').count() == 1, pg.locator('h1').count())
    # scroll through so lazy images load, then check images
    pg.evaluate("""async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,60));}scrollTo(0,0);}""")
    pg.wait_for_timeout(500)
    broken = pg.evaluate("""[...document.images].filter(i=>i.offsetParent&&i.complete&&!i.naturalWidth&&!i.closest('noscript')).map(i=>i.getAttribute('src'))""")
    rec(bname, vname, path, 'no broken images', not broken, broken)
    hs = pg.evaluate('document.documentElement.scrollWidth - innerWidth')
    rec(bname, vname, path, 'no horizontal scroll', hs <= 1, '%dpx' % hs)
    alts = pg.evaluate("""[...document.images].filter(i=>!i.hasAttribute('alt')).length""")
    rec(bname, vname, path, 'every image has alt', alts == 0, alts)
    if vname == 'mobile':
        burger = pg.locator('.nav-burger')
        if burger.count() and burger.is_visible():
            burger.click(); pg.wait_for_timeout(250)
            rec(bname, vname, path, 'mobile menu opens', pg.locator('.navlinks').is_visible())
            burger.click(); pg.wait_for_timeout(150)
    else:
        dd = pg.locator('.navlinks .dd').first
        if dd.count():
            dd.hover(); pg.wait_for_timeout(300)
            rec(bname, vname, path, 'desktop dropdown opens on hover', dd.locator('.dd-menu').is_visible())
            pg.mouse.move(5, 600)
    if shoot_full:
        pg.screenshot(path=os.path.join(SHOTS, '%s-%s.jpg' % (path[:-5], vname)), full_page=True, type='jpeg', quality=70)
    elif vname == 'mobile' or bname != 'Chrome':
        pg.screenshot(path=os.path.join(SHOTS, 'browsers', '%s-%s-%s.jpg' % (bname.lower(), path[:-5], vname)), type='jpeg', quality=65)
    rec(bname, vname, path, 'no JavaScript errors', not errs, '; '.join(errs[:3]))

def interactions(bname, vname, ctx):
    pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    A = 'interactions'
    try:
        pg.goto(B + 'capabilities.html'); pg.wait_for_timeout(300)
        pg.click('#tab-procurement'); pg.wait_for_timeout(150); rec(bname, vname, A, 'capabilities module tab switches', pg.locator('#procurement').is_visible())
        pg.goto(B + 'interactive-demo.html'); pg.wait_for_timeout(400)
        pg.click('[data-view="site"]'); [pg.click('[data-fix="%s"]' % f) for f in ['steel', 'inspection', 'crew']]; pg.wait_for_timeout(200)
        rec(bname, vname, A, 'product tour: clear pour -> outcome CTA', pg.locator('#twOut').is_visible())
        pg.click('[data-tour="start"]'); pg.wait_for_timeout(300); rec(bname, vname, A, 'product tour: guided tour opens', pg.locator('.tw-pop').is_visible())
        pg.keyboard.press('Escape')
        pg.goto(B + 'solutions.html?segment=mep&role=qs'); pg.wait_for_timeout(400)
        rec(bname, vname, A, 'solutions URL selects MEP + QS', pg.locator('#mep').is_visible() and pg.locator('#roles .x-pane.on').get_attribute('data-pane') == 'qs')
        pg.click('[data-pick="segment"][data-val="epc"]'); pg.wait_for_timeout(150); rec(bname, vname, A, 'solutions selector switches panel', pg.locator('#epc').is_visible() and not pg.locator('#mep').is_visible())
        pg.goto(B + 'construction-erp-use-cases.html?uc=variation-tracking'); pg.wait_for_timeout(700)
        rec(bname, vname, A, 'use case link opens the card', pg.locator('#uc-variation-tracking.uc-hit details[open]').count() == 1)
        pg.click('[data-filter="finance"]'); pg.wait_for_timeout(100); rec(bname, vname, A, 'use case filter', pg.locator('.uc-count').inner_text().startswith('Showing 5'))
        pg.goto(B + 'roi-calculator.html'); pg.wait_for_timeout(400); pg.fill('#revenue', '50000000'); pg.wait_for_timeout(100)
        rec(bname, vname, A, 'ROI recalculates', pg.locator('#roi-net').inner_text() not in ('', '–'), pg.locator('#roi-net').inner_text())
        pg.select_option('#roi-currency', 'SAR'); pg.wait_for_timeout(100); rec(bname, vname, A, 'ROI currency switch', pg.locator('#roi-net').inner_text().startswith('SAR'))
        pg.goto(B + 'readiness-assessment.html'); pg.wait_for_timeout(300)
        if pg.locator('[data-go="restart"]').count(): pg.click('[data-go="restart"]')
        for i in range(10): pg.click('.ra-opt[data-v="%d"]' % (i % 4)); pg.wait_for_timeout(300)
        rec(bname, vname, A, 'assessment completes with score + 3 priorities', pg.locator('.ra-recs li').count() == 3 and '/100' in pg.locator('#assessment-score').inner_text())
        pg.goto(B + 'book-a-demo.html?segment=mep&region=gcc&utm_source=qa'); pg.wait_for_timeout(400)
        pg.click('#go'); pg.wait_for_timeout(200)
        rec(bname, vname, A, 'booking: empty submit shows 3 errors', pg.locator('.bk-f.bad, .bk-f.err, [aria-invalid="true"]').count() >= 3, pg.locator('[aria-invalid="true"]').count())
        rec(bname, vname, A, 'booking: prefilled from campaign URL', pg.locator('#segment').input_value() == 'mep')
        pg.evaluate("try{localStorage.removeItem('datum_booked')}catch(e){}")
        pg.fill('#name', 'QA Browser Test'); pg.fill('#company', 'QA Test Co'); pg.fill('#email', 'qa-browser@example.com'); pg.click('#go'); pg.wait_for_timeout(1500)
        done = pg.locator('body').inner_text()
        rec(bname, vname, A, 'booking: mocked request accepted, no false "booked" claim', ('request' in done.lower()) and 'meeting is booked' not in done.lower())
        r = pg.request.get(B + 'construction-erp-brochure.pdf'); rec(bname, vname, A, 'brochure PDF downloads', r.status == 200 and r.headers.get('content-type', '').startswith('application/pdf'))
        pg.goto(B + 'index.html'); pg.wait_for_timeout(300)
        res = pg.evaluate("""async()=>{const v=document.querySelector('video');v.muted=true;try{await v.play()}catch(e){return 'error '+e.name}await new Promise(r=>setTimeout(r,3000));const t=v.currentTime;v.pause();return t}""")
        rec(bname, vname, A, 'homepage video plays', isinstance(res, (int, float)) and res > 1, res)
        pg.goto(B + 'product-demo.html'); pg.wait_for_timeout(300)
        res = pg.evaluate("""async()=>{const v=document.querySelector('video');v.muted=true;const tr=v.querySelector('track');if(tr)tr.track.mode='hidden';try{await v.play()}catch(e){return 'error '+e.name}await new Promise(r=>setTimeout(r,3000));const t=v.currentTime;v.pause();return [t, tr&&tr.track.cues?tr.track.cues.length:0]}""")
        rec(bname, vname, A, 'walkthrough video plays with captions', isinstance(res, list) and res[0] > 1 and res[1] > 50, res)
        r = pg.goto(B + 'no-such-page.html'); rec(bname, vname, A, '404 page served with status 404', r.status == 404 and 'find that page' in pg.locator('h1').inner_text())
        rec(bname, vname, A, 'no JavaScript errors in interactions', not errs, '; '.join(errs[:3]))
    except Exception as e:
        rec(bname, vname, A, 'interaction run completed', False, repr(e)[:250])
    pg.close()

def links_check(ctx):
    pg = ctx.new_page(); seen = {}; anchors = []
    for path in PAGES + ['404.html']:
        pg.goto(B + path); pg.wait_for_timeout(200)
        for h in pg.eval_on_selector_all('a[href]', 'e=>e.map(a=>a.getAttribute("href"))'):
            if h.startswith(('mailto:', 'tel:', 'javascript:')) or h == '#': continue
            if h.startswith('http') and '127.0.0.1' not in h: seen.setdefault(h, path); continue
            full = re.sub(r'#.*$', '', h); frag = h.split('#')[1] if '#' in h else ''
            if full: seen.setdefault(full, path)
            if frag: anchors.append((full or path, frag, path))
    bad = []
    for h, src in seen.items():
        if h.startswith('http'): continue
        r = pg.request.get(B + h.lstrip('/'), max_redirects=3)
        if r.status >= 400: bad.append('%s (from %s): %d' % (h, src, r.status))
    rec('Chrome', 'desktop', 'links', 'all internal links resolve (%d unique)' % len([h for h in seen if not h.startswith('http')]), not bad, '; '.join(bad[:5]))
    missing = []
    for target, frag, src in set(anchors):
        tp = target.split('?')[0] or src
        pg.goto(B + tp.lstrip('/')); pg.wait_for_timeout(120)
        if not pg.evaluate('f=>!!document.getElementById(f)', frag): missing.append('%s#%s (from %s)' % (tp, frag, src))
    rec('Chrome', 'desktop', 'links', 'all in-page anchors exist (%d)' % len(set(anchors)), not missing, '; '.join(missing[:5]))
    ext = sorted(h for h in seen if h.startswith('http'))
    pg.close(); return ext

t0 = time.time(); ext = []
os.makedirs(os.path.join(SHOTS, 'browsers'), exist_ok=True)
with sync_playwright() as p:
    for bname, eng, channel in BROWSERS:
        try: br = getattr(p, eng).launch(channel=channel) if channel else getattr(p, eng).launch()
        except Exception as e: rec(bname, '-', 'launch', 'browser launches', False, e); continue
        for vname, opts in VIEWS:
            o = dict(opts)
            if eng == 'firefox': o.pop('is_mobile', None)
            ctx = br.new_context(**o, timezone_id='Asia/Dubai', accept_downloads=True); ctx.route('**/*', block)
            for path in PAGES:
                pg = ctx.new_page()
                try: page_checks(bname, vname, pg, path, shoot_full=(bname == 'Chrome'))
                except Exception as e: rec(bname, vname, path, 'page check completed', False, repr(e)[:250])
                pg.close()
            interactions(bname, vname, ctx)
            if bname == 'Chrome' and vname == 'desktop': ext = links_check(ctx)
            ctx.close(); print(bname, vname, 'done', int(time.time() - t0), 's', flush=True)
        br.close()
json.dump({'generated': datetime.datetime.now().isoformat(timespec='seconds'), 'base': B, 'results': R, 'external_links': ext}, open(os.path.join(HERE, 'qa-results.json'), 'w', encoding='utf-8'), indent=0)
print('total %d, failed %d' % (len(R), sum(1 for r in R if not r[4])))
