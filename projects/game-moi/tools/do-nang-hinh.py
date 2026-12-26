# Đo hình game: file trùng, dung lượng và bộ nhớ khi mở theo lớp, thử thu nhỏ hình đèn. Chạy ở gốc repo: python -X utf8 projects/game-moi/tools/do-nang-hinh.py
import json,os,sys,hashlib,collections
from PIL import Image,ImageChops
R="projects/game-moi/greybox-web/anh/"
T=json.load(open(R+"bang-anh.json",encoding="utf-8"))
rows=[]
def di(o):
    if isinstance(o,dict):
        if isinstance(o.get("file"),str): rows.append(o)
        for v in o.values(): di(v)
    elif isinstance(o,list):
        for v in o: di(v)
di(T)
def L(r):
    q=r.get("room"); return (q.get("lop") if isinstance(q,dict) else None) or r.get("lop") or "khac"
lop=collections.defaultdict(set)
for r in rows: lop[L(r)].add(r["file"])
print("vi du:",json.dumps(next(r for r in rows if L(r)=="sang"),ensure_ascii=False)[:420])
h=collections.defaultdict(list)
for d,_,fs in os.walk(R):
    for f in fs:
        if f.endswith(".webp"):
            p=os.path.join(d,f); h[hashlib.md5(open(p,"rb").read()).hexdigest()].append(p)
print("file trung:",sum(len(v)-1 for v in h.values()),"file",round(sum(os.path.getsize(v[0])*(len(v)-1) for v in h.values())/1e6,2),"MB")
for l,fs in lop.items():
    a=b=c=n=0
    for f in fs:
        p=R+f
        if not os.path.exists(p): continue
        im=Image.open(p); w,hh=im.size; n+=1; a+=w*hh*4; c+=os.path.getsize(p)
        bb=im.convert("RGBA").getchannel("A").point(lambda v:255 if v>2 else 0).getbbox() or (0,0,1,1)
        b+=(bb[2]-bb[0])*(bb[3]-bb[1])*4
    print(f"{l:6} {n:4} file {c/1e6:6.2f} MB, mo ra {a/1e6:6.0f} MB, cat mep trong con {b/1e6:6.0f} MB")
sg=sorted((f for f in lop["sang"] if os.path.exists(R+f)),key=lambda f:-Image.open(R+f).size[0]*Image.open(R+f).size[1])
for f in sg[:6]+sg[40:44]+sg[120:124]:
    im=Image.open(R+f).convert("RGBA"); bg=Image.new("RGBA",im.size,(0,0,0,255)); a=Image.alpha_composite(bg,im).convert("RGB"); out=[]
    for k in(2,4):
        s=im.resize((max(1,im.width//k),max(1,im.height//k)),Image.LANCZOS).resize(im.size,Image.BILINEAR)
        d=ImageChops.difference(a,Image.alpha_composite(bg,s).convert("RGB")).convert("L"); hi=d.histogram()
        out.append(f"1/{k} max {d.getextrema()[1]}, >12: {sum(hi[13:])/sum(hi)*100:.2f}%")
    print(im.size,f,out)
