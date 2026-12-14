# HTTP-level redirect and route test against the local server (vercel.json emulation) or a deployed URL.
# Usage: python -I redirect-check.py [BASE]   -> writes redirect-test-results.md
import json, os, sys, glob, urllib.request, urllib.error, urllib.parse, datetime
sys.stdout.reconfigure(encoding='utf-8')
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
BASE = (sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8731/').rstrip('/') + '/'
class NoRedir(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k): return None
op = urllib.request.build_opener(NoRedir)
def get(path):
    try:
        r = op.open(BASE + path.lstrip('/'), timeout=20); return r.status, r.headers.get('Location')
    except urllib.error.HTTPError as e: return e.code, e.headers.get('Location')
rows, ok = [], 0
UTM = 'utm_source=linkedin&utm_medium=paid_social&utm_campaign=datum_test'
# 1. legacy routes: every page and key asset still serves 200 at the old path
legacy = sorted(os.path.basename(f) for f in glob.glob(os.path.join(ROOT, '*.html')) if not f.endswith('404.html'))
legacy += ['', 'construction-erp-brochure.pdf', 'sitemap.xml', 'robots.txt', 'assets/og-image.jpg', 'styles.css', 'script.js']
for p in legacy:
    s, loc = get(p + ('?' + UTM if p.endswith('.html') else ''))
    good = s == 200; ok += good
    rows.append(('Legacy route', '/' + p, '200', str(s), 'PASS' if good else 'FAIL'))
# 2. short campaign paths: 307 to the right page, incoming UTMs merged into the destination
vj = json.load(open(os.path.join(ROOT, 'vercel.json'), encoding='utf-8'))
for r in vj.get('redirects', []):
    src = r['source'].replace(':slug', 'margin-forecasting')
    dest = r['destination'].replace(':slug', 'margin-forecasting')
    s, loc = get(src + '?' + UTM)
    want_code = 308 if r.get('permanent') else 307
    q = urllib.parse.parse_qs(urllib.parse.urlparse(loc or '').query)
    dq = urllib.parse.parse_qs(urllib.parse.urlparse(dest).query)
    good = s == want_code and (loc or '').split('?')[0].endswith(dest.split('?')[0]) and q.get('utm_campaign') == ['datum_test'] and all(q.get(k) == v for k, v in dq.items())
    ok += good
    rows.append(('Short path', src + '?utm_…', '%d → %s + UTMs' % (want_code, dest), '%s → %s' % (s, loc), 'PASS' if good else 'FAIL'))
# 3. unknown path returns the branded 404 with status 404
for p in ['does-not-exist', 'old-page.html']:
    s, loc = get(p); good = s == 404; ok += good
    rows.append(('Not found', '/' + p, '404 (branded page)', str(s), 'PASS' if good else 'FAIL'))
md = ['# Redirect and route test results', '',
      'Run %s by `launch-report/redirect-check.py` against `%s`. The local server emulates the `vercel.json` redirects (status code and query merge as Vercel documents). Rerun this script against the preview and production URLs after deploying.' % (datetime.date.today(), BASE), '',
      'No legacy routes were renamed or removed in this release. Every existing `.html` URL still serves the page, so old ads, emails and the current brochure keep working. Old-domain → new-domain redirects are not enabled yet (see outstanding-dependencies.md §2).', '',
      '**Result: %d of %d checks passed.**' % (ok, len(rows)), '',
      '| Type | Request | Expected | Actual | Result |', '|---|---|---|---|---|']
md += ['| %s | `%s` | %s | %s | %s |' % r for r in rows]
open(os.path.join(HERE, 'redirect-test-results.md'), 'w', encoding='utf-8').write('\n'.join(md) + '\n')
print(ok, '/', len(rows)); [print(r) for r in rows if r[-1] == 'FAIL']
