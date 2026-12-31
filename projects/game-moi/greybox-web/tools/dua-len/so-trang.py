"""so-trang.py <thư mục choi> <địa chỉ> : tải lại trang công khai, so từng file."""
import os,sys,time,hashlib,urllib.request,urllib.parse
from concurrent.futures import ThreadPoolExecutor
W,U=sys.argv[1:]
def g(p):
    for i in range(3):
        try: return urllib.request.urlopen(U+urllib.parse.quote(p),timeout=30).read()
        except Exception as e: r=e
    return repr(r).encode()
t=time.time()
while time.time()-t<240:
    if g('manifest.webmanifest')==open(W+'/manifest.webmanifest','rb').read(): break
    time.sleep(8)
print('san sang sau',int(time.time()-t),'s')
fs=[os.path.relpath(os.path.join(r,f),W).replace('\\','/') for r,_,x in os.walk(W) for f in x]
with ThreadPoolExecutor(12) as ex: bad=[p for p,ok in ex.map(lambda p:(p,g(p)==open(W+'/'+p,'rb').read()),fs) if not ok]
print(len(fs),'file, lech',bad[:10])
print('wiki',len(g('../index.html')))
