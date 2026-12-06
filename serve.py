"""Local server for the sbwebdesign.ch mirror.
Mimics the live .htaccess: clean URLs (/about -> about.html), /project?p=... -> project.html,
unknown paths -> 404.html with status 404.  Usage: python3 serve.py [port]"""
import http.server, os, sys
ROOT = os.path.dirname(os.path.abspath(__file__))
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def send_head(self):
        path = self.path.split("?")[0].split("#")[0]
        fs = os.path.join(ROOT, path.lstrip("/"))
        if path != "/" and not os.path.isfile(fs) and os.path.isfile(fs.rstrip("/") + ".html"):
            self.path = path.rstrip("/") + ".html"
        elif path != "/" and not os.path.exists(fs):
            self.path = "/404.html"
            f = open(os.path.join(ROOT, "404.html"), "rb")
            self.send_response(404); self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(os.fstat(f.fileno()).st_size)); self.end_headers()
            return f
        return super().send_head()
H.extensions_map.update({".js": "text/javascript", ".avif": "image/avif", ".woff2": "font/woff2"})
port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
print(f"Serving on http://localhost:{port}")
http.server.ThreadingHTTPServer(("", port), H).serve_forever()
