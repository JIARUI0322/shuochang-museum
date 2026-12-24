from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
import os,webbrowser
os.chdir(os.path.dirname(os.path.abspath(__file__)))
class Local(SimpleHTTPRequestHandler):
    extensions_map={**SimpleHTTPRequestHandler.extensions_map,'.mjs':'text/javascript','.wasm':'application/wasm'}
    def log_message(self,*args): pass
with ThreadingHTTPServer(('127.0.0.1',0),Local) as server:
    url='http://127.0.0.1:%d/'%server.server_port
    print(url,flush=True)
    webbrowser.open(url)
    server.serve_forever()
