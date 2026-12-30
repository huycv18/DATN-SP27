"""Dán lớp mới vào bản sao ba file cảnh .pcraft (GD-212). Chạy sau tach_neo.py: python -X utf8 sua_canh.py <thư mục có bản sao gốc> -> <thư mục>/ra/*.pcraft. Bản gốc lưu ở file-craft/PhotoCraft/*.truoc-gd212.pcraft.
Cảnh bến lúc xuất bị nhân 0,9 (NGOAI trong sinh.mjs) nên hình dán vào phải sáng bù. Chọn một nhóm rồi dán thì hình nằm trong nhóm, nên giữ nhóm và xóa hình cũ bên trong."""
import sys,json,subprocess,os
from PIL import Image
P=sys.argv[1]; CLI=os.environ['LOCALAPPDATA']+'/Programs/ArtCraft/PhotoCraft/photocraft-cli.exe'; X='art/C/49-bo-neo/xuat/'; J=json.load(open(X+'lop.json',encoding='utf8')); GOC={'KH04-da-sua':(1680,392.8),'KH04-hong':(1680,392.8),'BEN-EMBER':(4833.23,3777)}
p=subprocess.Popen([CLI,'serve','--automation-read-root',P,'--automation-write-root',P],stdin=subprocess.PIPE,stdout=subprocess.PIPE,text=True,encoding='utf8');k=0
def goi(m,q={}):
    global k;k+=1;p.stdin.write(json.dumps({'id':k,'method':m,'params':q})+'\n');p.stdin.flush();r=json.loads(p.stdout.readline())
    if not r['ok']:raise SystemExit((m,q,r['error']))
    return r.get('result')
lenh=lambda c,q={}:goi('engine.execute',{'command':c,'params':q})
def tim(ds,t):
    for l in ds:
        if l['id']==t:return l
        r=tim(l.get('children') or [],t)
        if r:return r
def cha(ds,t,c=None):
    for l in ds:
        if l['id']==t:return c
        r=cha(l.get('children') or [],t,l)
        if r:return r
for ma,v in J.items():
    goi('doc.open',{'path':ma+'.pcraft'}); cay=goi('doc.inspect')['layers']; con={}
    for g in cay: [con.setdefault(c['name'],[]).append((c['id'],g['name'])) for c in g.get('children') or []]
    dem={}; ten=lambda n: n.split('|',3)[3]
    lam={}
    for n,m in v['thay'].items(): lam.setdefault(ten(n),(m,n))
    bo={ten(n) for n in v['bo']}-set(lam)
    for t,(m,n) in lam.items():
        i,sec=con[t][0]; assert len(con[t])==1,(t,con[t]); anh=Image.open(X+m['file']).convert('RGBA'); anh=Image.merge('RGBA',[*(c.point(lambda v: min(255,round(v/.9))) for c in anh.split()[:3]),anh.getchannel('A')]) if ma=='BEN-EMBER' and 'Đèn' not in t else anh; anh.save(P+'/tam.png'); goi('doc.open',{'path':'tam.png'});lenh('select.all');lenh('edit.copy');lenh('file.close'); cu=tim(goi('doc.inspect')['layers'],i);lenh('layer.select',{'layer':i});lenh('edit.pasteSpecial.pasteInPlace')
        d=goi('doc.inspect');a=d['activeLayer'];b=tim(d['layers'],a)['bounds'];x,y=round(GOC[ma][0]-m['anchor'][0]),round(GOC[ma][1]-m['anchor'][1]);lenh('layer.translate',{'layer':a,'dx':x-b[0],'dy':y-b[1]}); pr=cha(d['layers'],a); lenh('layer.setProps',{'layer':a,'name':m['ten'],'blend':cu['blend'] if 'Đèn' in t else 'Normal'})
        nhom=pr['id']==i; assert nhom or pr['name']==sec,(pr['name'],sec)
        if nhom:
            for c in cu['children']: lenh('layer.delete',{'layer':c['id']})
            lenh('layer.setProps',{'layer':i,'name':m['ten']})
        else: lenh('layer.delete',{'layer':i})
        g=tim(goi('doc.inspect')['layers'],a); print(ma,t,'->',m['ten'],'| nhóm' if nhom else '|',g['bounds'],g.get('blend'))
    for t in bo: i,_=con[t][0]; lenh('layer.delete',{'layer':i}); print(ma,'bỏ',t)
    goi('doc.save',{'path':'ra/'+ma+'.pcraft'}); lenh('file.close')
p.kill()
