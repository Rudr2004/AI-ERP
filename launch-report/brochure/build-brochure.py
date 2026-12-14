# Builds construction-erp-brochure.pdf (site root) from brochure.html with Playwright/Chromium.
# Usage: python -I build-brochure.py [BASE_URL]   default base: https://datum.solulab.com/construction/
import sys, os, re
sys.stdout.reconfigure(encoding='utf-8')
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
BASE = sys.argv[1] if len(sys.argv) > 1 else 'https://datum.solulab.com/construction/'
if not BASE.endswith('/'): BASE += '/'
UTM = 'utm_source=brochure&amp;utm_medium=pdf&amp;utm_campaign=datum_construction_brochure'
src = open(os.path.join(HERE, 'brochure.html'), encoding='utf-8').read()
out_html = os.path.join(HERE, '_rendered.html')
open(out_html, 'w', encoding='utf-8').write(src.replace('{{BASE_SHORT}}', re.sub(r'^https?://', '', BASE).rstrip('/')).replace('{{BASE}}', BASE).replace('{{UTM}}', UTM))
pdf = os.path.join(ROOT, 'construction-erp-brochure.pdf')
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_page()
    pg.goto('file:///' + out_html.replace('\\', '/')); pg.wait_for_load_state('networkidle'); pg.wait_for_timeout(500)
    broken = pg.evaluate("[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src)")
    pg.pdf(path=pdf, prefer_css_page_size=True, print_background=True)
    br.close()
os.remove(out_html)
data = open(pdf, 'rb').read()
pages = len(re.findall(rb'/Type\s*/Page[^s]', data)); links = sorted(set(re.findall(rb'/URI\s*\((.*?)\)', data)))
print('pdf', pdf, len(data) // 1024, 'KB, pages', pages, ', links', len(links), ', broken images', broken)
for l in links: print('  ', l.decode('latin-1'))
