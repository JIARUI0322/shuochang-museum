from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,webbrowser,re
os.chdir(os.path.dirname(os.path.abspath(__file__)))
class Handler(SimpleHTTPRequestHandler):
 def list_directory(self):self.send_error(403)
 def send_head(self):
  self.remaining=None
  path=self.translate_path(self.path)
  match=re.fullmatch(r"bytes=(\d+)-(\d*)",self.headers.get("Range",""))
  if not match or not os.path.isfile(path):return super().send_head()
  size=os.path.getsize(path)
  a=int(match[1]);b=min(int(match[2] or size-1),size-1)
  if a>b:self.send_error(416);return None
  f=open(path,"rb");f.seek(a);self.remaining=b-a+1
  self.send_response(206)
  self.send_header("Content-Type",self.guess_type(path))
  self.send_header("Content-Range",f"bytes {a}-{b}/{size}")
  self.send_header("Content-Length",str(self.remaining))
  self.send_header("Accept-Ranges","bytes")
  self.end_headers()
  return f
 def copyfile(self,f,w):
  try:
   if self.remaining is None:return super().copyfile(f,w)
   while self.remaining:
    block=f.read(min(self.remaining,262144))
    if not block:break
    w.write(block);self.remaining-=len(block)
  except (ConnectionError,OSError):pass
with ThreadingHTTPServer(("127.0.0.1",0),Handler) as server:
 url="http://127.0.0.1:%s/index.html"%server.server_port
 print(url);webbrowser.open(url)
 try:server.serve_forever()
 except KeyboardInterrupt:pass
