# Prints the failing accessibility items from the Lighthouse HTML reports (selector + snippet).
# Usage: python -I a11y-details.py [name-filter]
import json, glob, os, re, sys
sys.stdout.reconfigure(encoding='utf-8')
HERE = os.path.dirname(os.path.abspath(__file__))
flt = sys.argv[1] if len(sys.argv) > 1 else ''
seen = set()
for f in sorted(glob.glob(os.path.join(HERE, '*.report.html'))):
    if flt not in f: continue
    h = open(f, encoding='utf-8').read()
    m = re.search(r'window\.__LIGHTHOUSE_JSON__ = (\{.*?\});</script>', h, re.S)
    if not m: continue
    d = json.loads(m.group(1)); a = d['audits']
    for ref in d['categories']['accessibility']['auditRefs']:
        au = a[ref['id']]
        if au.get('scoreDisplayMode') != 'binary' or au.get('score') in (None, 1): continue
        for it in (au.get('details') or {}).get('items', []):
            n = it.get('node', {})
            key = (ref['id'], n.get('selector'))
            if key in seen: continue
            seen.add(key)
            print(os.path.basename(f)[:-12], ref['id'], '|', n.get('selector'), '|', (n.get('snippet') or '')[:140], '|', (n.get('explanation') or '').split('\n')[-1][:160])
