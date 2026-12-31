# ghep-anh.py <thư mục> <ra.png> [cột] : ghép mọi ảnh ngang thành tờ
from PIL import Image
import glob,sys,os
d,ra=sys.argv[1:3]; cot=int(sys.argv[3]) if len(sys.argv)>3 else 2; w=1800//cot
a=[]
for p in sorted(glob.glob(d+'/*.png')+glob.glob(d+'/*.jpg')+glob.glob(d+'/*.webp')):
    i=Image.open(p).convert('RGB'); a.append((os.path.basename(p),i.resize((w,i.height*w//i.width))))
hs=[]; 
for k in range(0,len(a),cot): hs.append(max(i.height for _,i in a[k:k+cot])+6)
t=Image.new('RGB',(w*cot+6*(cot-1),sum(hs))); y=0
for r,k in enumerate(range(0,len(a),cot)):
    for c,(n,i) in enumerate(a[k:k+cot]): t.paste(i,(c*(w+6),y))
    y+=hs[r]
t.save(ra); print(t.size,len(a))
