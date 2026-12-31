"""lap.py <gói cũ> <gói mới> x : file nào đổi, mới, xóa. Dòng BAN là file có khóa, email hay đường dẫn máy: dừng ngay. Hai dòng cuối là danh sách files và remove cho publish_files."""
import sys,os,hashlib,json,re,subprocess
a,b,out=sys.argv[1:]
def m(r):
    d={}
    for p,_,fs in os.walk(r):
        for f in fs:
            q=os.path.join(p,f);d[os.path.relpath(q,r).replace('\\','/')]=hashlib.sha256(open(q,'rb').read()).hexdigest()
    return d
MAU=rb'sk_[a-f0-9]{20,}|C:/Users|C:\\\\Users|'+re.escape(subprocess.check_output(['git','config','user.email']).strip())
A,B=m(a),m(b)
ch=[k for k in sorted(B) if A.get(k)!=B[k]];x=sorted(set(A)-set(B))
print(len(B),'file; doi',sum(k in A for k in ch),'moi',[k for k in ch if k not in A],'xoa',len(x))
for k in B:
    if re.search(MAU,open(os.path.join(b,k),'rb').read()): print('BAN',k)
print('MB',sum(os.path.getsize(os.path.join(b,k)) for k in ch)/1e6)
print(json.dumps([{"as":k,"path":b+'/'+k} for k in ch],separators=(',',':')));print(json.dumps(x))
