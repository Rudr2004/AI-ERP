# Sets the production base URL everywhere it is needed, so the site can move between domains or sub-paths.
# Usage: python -I launch-report/set-base-url.py [BASE_URL]      default: https://datum.solulab.com/construction/
# Updates: canonical + Open Graph + Twitter tags on every page, sitemap.xml, robots.txt, the 404 page's <base>,
#          assets/config.js siteBase. Rebuild the brochure with the same base: launch-report/brochure/build-brochure.py BASE
import sys, os, re, glob, datetime, html as H
sys.stdout.reconfigure(encoding='utf-8')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = sys.argv[1] if len(sys.argv) > 1 else 'https://datum.solulab.com/construction/'
if not BASE.endswith('/'): BASE += '/'
PATH = re.sub(r'^https?://[^/]+', '', BASE) or '/'
today = datetime.date.today().isoformat()
OG_IMG = BASE + 'assets/og-image.jpg'
PRIO = {'index.html': '1.0', 'book-a-demo.html': '0.9', 'capabilities.html': '0.9', 'solutions.html': '0.9', 'interactive-demo.html': '0.8', 'product-demo.html': '0.8'}
pages = sorted(os.path.basename(f) for f in glob.glob(os.path.join(ROOT, '*.html')) if not f.endswith('404.html'))
titles = {}
for name in pages:
    f = os.path.join(ROOT, name); s = open(f, encoding='utf-8').read()
    title = H.unescape(re.search(r'<title>(.*?)</title>', s, re.S).group(1).strip())
    m = re.search(r'<meta name="description" content="([^"]*)">', s); desc = H.unescape(m.group(1)) if m else ''
    titles.setdefault(title, []).append(name)
    url = BASE if name == 'index.html' else BASE + name
    e = lambda v: H.escape(v, quote=True)
    block = ('<!--seo--><link rel="canonical" href="%s"><meta property="og:type" content="website"><meta property="og:site_name" content="DATUM by SoluLab">'
             '<meta property="og:title" content="%s"><meta property="og:description" content="%s"><meta property="og:url" content="%s"><meta property="og:image" content="%s">'
             '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><!--/seo-->') % (e(url), e(title), e(desc), e(url), e(OG_IMG))
    s = re.sub(r'<!--seo-->.*?<!--/seo-->', '', s, flags=re.S)
    s = re.sub(r'<link rel="canonical"[^>]*>|<meta property="og:[^>]*>|<meta name="twitter:[^>]*>', '', s)
    s = s.replace('</title>', '</title>' + block, 1)
    if name == 'book-a-demo.html' and 'name="robots"' not in s: pass  # booking page stays indexable
    open(f, 'w', encoding='utf-8').write(s)
dups = {t: n for t, n in titles.items() if len(n) > 1}
sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
for name in pages:
    sm.append('  <url><loc>%s</loc><lastmod>%s</lastmod><priority>%s</priority></url>' % (BASE if name == 'index.html' else BASE + name, today, PRIO.get(name, '0.7')))
sm.append('  <url><loc>%sconstruction-erp-brochure.pdf</loc><lastmod>%s</lastmod><priority>0.5</priority></url>' % (BASE, today))
sm.append('</urlset>')
open(os.path.join(ROOT, 'sitemap.xml'), 'w', encoding='utf-8').write('\n'.join(sm) + '\n')
open(os.path.join(ROOT, 'robots.txt'), 'w', encoding='utf-8').write('User-agent: *\nAllow: /\nDisallow: %s404.html\n\nSitemap: %ssitemap.xml\n' % (PATH, BASE))
nf = os.path.join(ROOT, '404.html'); s = open(nf, encoding='utf-8').read()
tag = '<script>/*base*/document.write(\'<base href="\'+(location.pathname.indexOf(%r)===0?%r:\'/\')+\'">\')</script>' % (PATH, PATH)
s = re.sub(r'<base href="[^"]*">|<script>/\*base\*/.*?</script>', lambda m: tag, s, count=1); open(nf, 'w', encoding='utf-8').write(s)
cf = os.path.join(ROOT, 'assets', 'config.js'); s = open(cf, encoding='utf-8').read()
if 'siteBase' in s: s = re.sub(r"siteBase:\s*'[^']*'", "siteBase: '%s'" % BASE, s)
else: s = s.replace('window.DATUM_CONFIG = {', "window.DATUM_CONFIG = {\n  // Production base URL (set by launch-report/set-base-url.py)\n  siteBase: '%s'," % BASE, 1)
open(cf, 'w', encoding='utf-8').write(s)
print('base', BASE, '| pages', len(pages), '| duplicate titles', dups or 'none')
