# Local test server. Usage: python range-server.py PORT
# - HTTP Range support (Safari/WebKit need 206 responses for video)
# - emulates the "redirects" in vercel.json (incoming query string is merged into the destination, as Vercel does)
# - serves 404.html with status 404 for missing files, as Vercel does
# - gzip-compresses text files, as Vercel does
import http.server, json, os, re, sys, gzip, io
from urllib.parse import urlsplit, parse_qsl, urlencode
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
def load_redirects():
    try: return json.load(open('vercel.json', encoding='utf-8')).get('redirects', [])
    except Exception: return []
class H(http.server.SimpleHTTPRequestHandler):
    def redirect(self):
        u = urlsplit(self.path)
        for r in load_redirects():
            pat = '^' + re.sub(r':([a-z]+)', r'(?P<\1>[^/]+)', r['source']) + '/?$'
            m = re.match(pat, u.path)
            if not m: continue
            dst = r['destination']
            for k, v in m.groupdict().items(): dst = dst.replace(':' + k, v)
            d = urlsplit(dst); q = parse_qsl(d.query) + [(k, v) for k, v in parse_qsl(u.query) if k not in dict(parse_qsl(d.query))]
            loc = d.path + ('?' + urlencode(q) if q else '') + (('#' + d.fragment) if d.fragment else '')
            self.send_response(308 if r.get('permanent') else 307); self.send_header('Location', loc); self.send_header('Content-Length', '0'); self.end_headers()
            return True
        return False
    def send_head(self):
        if self.redirect(): return None
        path = self.translate_path(self.path)
        if not os.path.exists(path) and os.path.isfile('404.html'):
            f = open('404.html', 'rb'); self.send_response(404); self.send_header('Content-Type', 'text/html; charset=utf-8')
            self.send_header('Content-Length', str(os.path.getsize('404.html'))); self.end_headers(); self._left = None; return f
        r = self.headers.get('Range')
        # gzip text like Vercel does (keeps local Lighthouse numbers comparable with production)
        if not r and os.path.isfile(path) and re.search(r'\.(html|css|js|svg|json|xml|txt|vtt|webmanifest)$', path) and 'gzip' in (self.headers.get('Accept-Encoding') or ''):
            body = gzip.compress(open(path, 'rb').read(), 6)
            self.send_response(200); self.send_header('Content-Type', self.guess_type(path)); self.send_header('Content-Encoding', 'gzip')
            self.send_header('Content-Length', str(len(body))); self.send_header('Vary', 'Accept-Encoding'); self.end_headers(); self._left = None
            return io.BytesIO(body)
        if not r or not os.path.isfile(path): return super().send_head()
        m = re.match(r'bytes=(\d*)-(\d*)', r); size = os.path.getsize(path)
        a = int(m.group(1)) if m.group(1) else size - int(m.group(2)); b = int(m.group(2)) if m.group(1) and m.group(2) else size - 1
        b = min(b, size - 1); f = open(path, 'rb'); f.seek(a)
        self.send_response(206); self.send_header('Content-Type', self.guess_type(path)); self.send_header('Accept-Ranges', 'bytes')
        self.send_header('Content-Range', f'bytes {a}-{b}/{size}'); self.send_header('Content-Length', str(b - a + 1)); self.end_headers()
        self._left = b - a + 1; return f
    def copyfile(self, src, dst):
        n = getattr(self, '_left', None)
        if n is None: return super().copyfile(src, dst)
        while n > 0:
            c = src.read(min(65536, n))
            if not c: break
            try: dst.write(c)
            except (BrokenPipeError, ConnectionResetError): break
            n -= len(c)
    def log_message(self, *a): pass
class S(http.server.ThreadingHTTPServer):
    request_queue_size = 256   # default 5 refuses Chrome's parallel connections under load
    daemon_threads = True
S(('127.0.0.1', int(sys.argv[1])), H).serve_forever()
