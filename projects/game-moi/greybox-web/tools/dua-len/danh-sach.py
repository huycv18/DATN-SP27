"""danh-sach.py <kết quả list_files đã lưu> <thư mục gói> : còn file nào trên link chưa khớp. Đạt khi "dang 0" và XOA, SUA, DANG rỗng."""
import json,sys,os,hashlib
ls,G=sys.argv[1:]
s=open(ls,encoding='utf8').read(); d=json.JSONDecoder().raw_decode(s[s.index('{'):])[0]
cu={f['path']:f.get('sha256') for f in d['files']}; moi={}
for r,_,fs in os.walk(G):
    for f in fs:
        q=os.path.join(r,f).replace('\\','/'); a=q[len(G)+1:]
        if a!='.gom': moi[a]=hashlib.sha256(open(q,'rb').read()).hexdigest()
dang=sorted(a for a in moi if cu.get(a)!=moi[a]); xoa=sorted(a for a in cu if a not in moi)
print(len(cu),len(moi),'dang',len(dang),'da co truoc',sum(a in cu for a in dang),'%.1f MB'%(sum(os.path.getsize(G+'/'+a) for a in dang)/1e6)); print('XOA',json.dumps(xoa)); print('SUA',json.dumps([a for a in dang if a in cu])); print('DANG',json.dumps([{"as":a,"path":G+'/'+a} for a in dang]))
