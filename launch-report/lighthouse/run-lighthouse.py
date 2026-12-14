# Runs Lighthouse (mobile + desktop) for every page against the local server and writes summary.json.
# Usage: python -I run-lighthouse.py [BASE]   needs: Lighthouse at D:/lhtool, Playwright Chromium
import subprocess, json, os, sys, glob
sys.stdout.reconfigure(encoding='utf-8')
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8731/'
LH = 'D:/lhtool/node_modules/.bin/lighthouse.cmd'
env = dict(os.environ, TEMP='D:\\pwtmp', TMP='D:\\pwtmp', CHROME_PATH=glob.glob('C:/Users/abc/AppData/Local/ms-playwright/chromium-*/chrome-win64/chrome.exe')[0])
pages = sorted(os.path.basename(f) for f in glob.glob(os.path.join(ROOT, '*.html')) if not f.endswith('404.html'))
only = sys.argv[2:] or None
out = {}
if os.path.exists(os.path.join(HERE, 'summary.json')): out = json.load(open(os.path.join(HERE, 'summary.json'), encoding='utf-8'))
for pg in pages:
    if only and pg not in only: continue
    for ff in ['mobile', 'desktop']:
        name = pg[:-5] + '-' + ff
        args = [LH, BASE + pg, '--quiet', '--chrome-flags=--headless=new --no-sandbox', '--output=json', '--output=html', '--output-path=' + os.path.join(HERE, name), '--only-categories=performance,accessibility,best-practices,seo']
        if ff == 'desktop': args.append('--preset=desktop')
        r = subprocess.run(args, env=env, capture_output=True, text=True, timeout=240)
        try:
            d = json.load(open(os.path.join(HERE, name + '.report.json'), encoding='utf-8')); a = d['audits']
            out[name] = {'page': pg, 'form': ff, 'scores': {k: round(v['score'] * 100) if v['score'] is not None else None for k, v in d['categories'].items()},
                         'lcp': a['largest-contentful-paint']['numericValue'], 'cls': a['cumulative-layout-shift']['numericValue'], 'tbt': a['total-blocking-time']['numericValue'],
                         'fcp': a['first-contentful-paint']['numericValue'], 'benchmark': d['environment'].get('benchmarkIndex'),
                         'failed_a11y': [k for k in [x['id'] for x in d['categories']['accessibility']['auditRefs']] if a[k].get('score') is not None and a[k]['score'] < 1 and a[k].get('scoreDisplayMode') == 'binary']}
            os.remove(os.path.join(HERE, name + '.report.json'))
            print(name, out[name]['scores'], 'LCP %.1fs CLS %.3f TBT %dms' % (out[name]['lcp'] / 1000, out[name]['cls'], out[name]['tbt']), flush=True)
        except Exception as e:
            print(name, 'FAILED', e, r.stderr[-300:], flush=True)
        json.dump(out, open(os.path.join(HERE, 'summary.json'), 'w', encoding='utf-8'), indent=1)
