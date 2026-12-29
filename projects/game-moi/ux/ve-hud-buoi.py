import math,sys
from PIL import Image,ImageDraw,ImageFont,ImageFilter
S=sys.argv[1]; OUT='ux/wireframe-png/hud-buoi/'; FONT='greybox-web/phong/montserrat.woff'
NAVY=(27,32,80,235); NET=(12,15,44,255); SANG=(234,241,255,255); CAM=(242,160,61,255); KEM=(245,240,230,255); MO=(160,170,205,255); XANH=(140,230,160,255); DO=(255,130,120,255)
SS=3
class V:
    def __init__(s,w,h,k):
        s.k=k*SS; s.im=Image.new('RGBA',(w*SS,h*SS)); s.d=ImageDraw.Draw(s.im)
    def p(s,*a): return [v*s.k for v in a]
    def box(s,x,y,w,h,fill=NAVY,vien=SANG,r=8,net=2):
        s.d.rounded_rectangle(s.p(x-1,y-1,x+w+1,y+h+1),(r+1)*s.k,fill=NET)
        s.d.rounded_rectangle(s.p(x,y,x+w,y+h),r*s.k,fill=fill,outline=vien,width=round(net*s.k))
    def f(s,c,dam):
        f=ImageFont.truetype(FONT,round(c*s.k))
        try: f.set_variation_by_axes([800 if dam else 600])
        except Exception: pass
        return f
    def chu(s,x,y,t,c=14,mau=SANG,dam=False,neo='mm'): s.d.text(s.p(x,y),t,font=s.f(c,dam),fill=mau,anchor=neo,stroke_width=round(0.3*s.k) if dam else 0,stroke_fill=mau)
    def rong(s,t,c,dam=False): return s.d.textlength(t,font=s.f(c,dam))/s.k
    def l(s,pts,mau,w=2): s.d.line([tuple(s.p(*q)) for q in pts],fill=mau,width=round(w*s.k),joint='curve')
    def hinh(s,ten,x,y,c,mau):
        r=c/2; L=s.l
        if ten=='sang':   # nửa mặt trời mọc trên vạch chân trời
            s.d.pieslice(s.p(x-r*.6,y-r*.35,x+r*.6,y+r*.85),180,360,fill=mau); L([(x-r,y+r*.45),(x+r,y+r*.45)],mau,c/9)
            for a in (210,270,330): L([(x+math.cos(math.radians(a))*r*.75,y+r*.25+math.sin(math.radians(a))*r*.75),(x+math.cos(math.radians(a))*r*1.1,y+r*.25+math.sin(math.radians(a))*r*1.1)],mau,c/10)
        elif ten=='chieu': # mặt trời tròn đủ tia
            s.d.ellipse(s.p(x-r*.45,y-r*.45,x+r*.45,y+r*.45),fill=mau)
            for a in range(0,360,45): L([(x+math.cos(math.radians(a))*r*.65,y+math.sin(math.radians(a))*r*.65),(x+math.cos(math.radians(a))*r,y+math.sin(math.radians(a))*r)],mau,c/10)
        elif ten=='toi':   # trăng lưỡi liềm
            m=Image.new('L',s.im.size); md=ImageDraw.Draw(m)
            md.ellipse(s.p(x-r*.85,y-r*.85,x+r*.85,y+r*.85),fill=255); md.ellipse(s.p(x-r*.35,y-r*1.1,x+r*1.25,y+r*.5),fill=0)
            s.im.paste(Image.new('RGBA',s.im.size,mau),(0,0),m); s.d=ImageDraw.Draw(s.im)
        elif ten=='chuyen': # cửa và mũi tên đi ra
            L([(x,y-r*.8),(x-r*.8,y-r*.8),(x-r*.8,y+r*.8),(x,y+r*.8)],mau,c/8); L([(x-r*.3,y),(x+r*.9,y)],mau,c/8); L([(x+r*.45,y-r*.45),(x+r*.9,y),(x+r*.45,y+r*.45)],mau,c/8)
        elif ten=='ban':    # quầy có mái hiên
            s.d.polygon([tuple(s.p(*q)) for q in [(x-r*.75,y-r*.8),(x+r*.75,y-r*.8),(x+r,y-r*.15),(x-r,y-r*.15)]],fill=mau)
            L([(x-r*.7,y-r*.15),(x-r*.7,y+r*.8)],mau,c/8); L([(x+r*.7,y-r*.15),(x+r*.7,y+r*.8)],mau,c/8); L([(x-r*.7,y+r*.35),(x+r*.7,y+r*.35)],mau,c/8)
        elif ten=='ve': L([(x-r*.8,y),(x-r*.2,y+r*.6),(x+r*.85,y-r*.6)],mau,c/5)
        elif ten=='hong': L([(x-r*.6,y-r*.6),(x+r*.6,y+r*.6)],mau,c/5); L([(x+r*.6,y-r*.6),(x-r*.6,y+r*.6)],mau,c/5)
        elif ten=='bo':
            for dx in (-r*.5,r*.25): L([(x+dx-r*.25,y-r*.6),(x+dx+r*.3,y),(x+dx-r*.25,y+r*.6)],mau,c/7)
        elif ten=='neo':    # cờ lê: sửa neo
            L([(x-r*.7,y+r*.7),(x+r*.2,y-r*.2)],mau,c/4.5); s.d.arc(s.p(x-r*.1,y-r,x+r,y+r*.1),10,260,fill=mau,width=round(c/6*s.k))
CHU_LY_DO={'ve':'Đã về','hong':'Thất bại','bo':'Bỏ qua','neo':'Sửa neo','dban':'Đã bán'}
def dai(v,x,y,ngay,o,dong,dem=False):
    """o: 3 cặp (trạng thái, việc). trạng thái 'nay' | 'toi' | lý do đã dùng; việc: 'chuyen' | 'ban' | 'neo'"""
    ten=['Sáng','Chiều','Tối']; hinh=['sang','chieu','toi']
    W=[100 if t=='nay' else 68 for t,_ in o]; tong=46+sum(W)+4*3+6
    v.box(x,y,tong,52,r=10,net=1.5)
    v.chu(x+24,y+15,'Ngày',13,MO); v.chu(x+24,y+35,str(ngay),22,SANG,True)
    cx=x+48
    for i,((tt,viec),w) in enumerate(zip(o,W)):
        if tt=='nay':
            v.box(cx,y+2,w,48,fill=KEM,vien=CAM,net=3)
            v.hinh(hinh[i],cx+20,y+17,22,NAVY[:3]+(255,)); v.chu(cx+62,y+17,ten[i],17,NET,True)
            if viec=='chuyen': chu_viec='Ra ngoài'
            elif viec=='neo': chu_viec='Sửa neo'
            else: chu_viec='Bán, đi đêm' if dem else 'Bán hàng'
            if dem and viec=='ban': v.chu(cx+w/2,y+37,chu_viec,13,NET,True)
            else:
                rg=v.rong(chu_viec,13,True)+19; bx=cx+(w-rg)/2
                v.hinh(viec,bx+7,y+37,14,NET); v.chu(bx+19,y+37,chu_viec,13,NET,True,'lm')
        elif tt=='toi':
            v.box(cx,y+5,w,42,fill=(38,44,100,255),vien=(110,122,170,255),net=1.5)
            if dem and viec=='ban':
                v.hinh(hinh[i],cx+14,y+18,16,MO); v.hinh('ban',cx+34,y+18,15,SANG); v.hinh('chuyen',cx+54,y+18,14,SANG)
            else: v.hinh(hinh[i],cx+22,y+18,17,MO); v.hinh(viec,cx+46,y+18,16,SANG)
            v.chu(cx+w/2,y+36,ten[i],13,MO)
        else:
            v.box(cx,y+5,w,42,fill=(16,20,52,255),vien=(70,80,120,255),net=1.5)
            mau={'dban':XANH,'ve':XANH,'neo':XANH,'hong':DO,'bo':MO}[tt]
            v.hinh(hinh[i],cx+22,y+18,16,(120,130,170,255)); v.hinh('ve' if tt=='dban' else tt,cx+46,y+18,17,mau)
            v.chu(cx+w/2,y+36,CHU_LY_DO[tt],13,mau)
        cx+=w+4
    if dong:
        rg=v.rong(dong,14,True)+20
        v.box(x,y+56,rg,24,r=6,net=1); v.chu(x+10,y+68,dong,14,SANG,True,'lm')
    return tong
def chip(v,x,y,ngay,h):
    v.box(x,y,64,40,r=10); v.hinh(h,x+13,y+20,20,CAM); v.chu(x+43,y+12,'Ngày',13,MO); v.chu(x+43,y+29,str(ngay),17,SANG,True)

def nen(ten,w,h): return Image.open(f'{S}/{ten}.jpg').convert('RGBA').resize((w,h),Image.LANCZOS)
def va(im,b,d): # vá chỗ có chữ cũ bằng mảng nền lân cận
    dx,dy=d; im.paste(im.crop((b[0]+dx,b[1]+dy,b[2]+dx,b[3]+dy)),b)
def luu(base,v,ten):
    base=base.copy(); base.alpha_composite(v.im.resize(base.size,Image.LANCZOS)); base.convert('RGB').save(OUT+ten+'.png')

O={'sang':[('nay','chuyen'),('toi','chuyen'),('toi','ban')],
   'chieu':[('ve','chuyen'),('nay','chuyen'),('toi','ban')],
   'toi':[('ve','chuyen'),('hong','chuyen'),('nay','ban')],
   'ngay1':[('ve','chuyen'),('neo','neo'),('nay','ban')]}
DONG={'sang':'Còn 2 chuyến trước khi tối','chieu':'Còn 1 chuyến trước khi tối','toi':'Tối: mở cảng bán hàng','ngay1':'Tối: Tikko ghé cảng'}
for W,H,k in ((962,325,1),(1920,1080,1.6)):
    ph=W==962
    st=nen('s962' if ph else 's1920',W,H); fl=nen('f962' if ph else 'f1920',W,H)
    if ph:
        va(st,(0,0,200,34),(0,70)); 
        v=V(W,H,k); v.box(673,36,271,47,fill=NAVY[:3]+(255,)); v.chu(808,59,'Kiếm đồ cho tối nay',15,SANG,True); st.alpha_composite(v.im.resize(st.size,Image.LANCZOS))
        va(fl,(696,0,962,10),(-300,0)); v=V(W,H,k); v.box(754,8,48,48,r=10); v.l([(771,22),(771,42)],SANG,5); v.l([(785,22),(785,42)],SANG,5); fl.alpha_composite(v.im.resize(fl.size,Image.LANCZOS))
    else:
        va(st,(1040,0,1920,34),(0,1040)); v=V(W,H,k); v.box(842,73,322,169,fill=NAVY[:3]+(255,)); v.chu(858,98,'Kiếm đồ cho tối nay',16,SANG,True,'lm'); [v.chu(858,y,t,14,MO,False,'lm') for y,t in ((128,'Phế liệu   0/6'),(154,'Dây cáp đứt   0/4'))]; st.alpha_composite(v.im.resize(st.size,Image.LANCZOS))
    nhan,y_moi=((208,31,288,46),92) if ph else ((474,136,732,179),170)
    the=st.crop(nhan); va(st,nhan,(0,190) if ph else (-300,0)); st.paste(the,(nhan[0],y_moi))
    X,Y=(44,6) if ph else (40,30)
    tienx=lambda: None
    for ten in O:
        base=st.copy()
        if not ph:
            d=ImageDraw.Draw(base); d.rectangle((24,24,660,104),fill=(24,28,66,255))
        v=V(W,H,k)
        if ph: dai(v,X,Y,1 if ten=='ngay1' else 2,O[ten],DONG[ten])
        else:
            v.chu(40/k,60/k,'Station Ember',22.5,SANG,True,'lm')
            dai(v,262,17,1 if ten=='ngay1' else 2,O[ten],DONG[ten])
        luu(base,v,f'{W}-tram-{ten}')
    v=V(W,H,k)
    if ph: chip(v,686,12,2,'sang')
    else: chip(v,877,26,2,'sang')
    luu(fl,v,f'{W}-bay')
    base=st.copy(); base.alpha_composite(Image.new('RGBA',base.size,(6,8,30,150)))
    v=V(W,H,k); cw,chh=W/k,H/k
    tong=46+68+100+68+12+6; dai(v,(cw-tong)/2,chh/2-52,2,O['chieu'],None)
    v.l([((cw-tong)/2+80,chh/2+8),((cw-tong)/2+170,chh/2+8)],CAM,3); v.l([((cw-tong)/2+160,chh/2+2),((cw-tong)/2+170,chh/2+8),((cw-tong)/2+160,chh/2+14)],CAM,3)
    t='Đã sang chiều. Còn 1 chuyến trước khi tối'; rg=v.rong(t,18,True)+32
    v.box((cw-rg)/2,chh/2+24,rg,36); v.chu(cw/2,chh/2+42,t,18,SANG,True)
    luu(base,v,f'{W}-doi-buoi')
    # bảng trạng thái
    hang=[('Ngày 1, chưa đủ đồ sửa',1,[('nay','chuyen'),('toi','chuyen'),('toi','ban')],'Còn 2 chuyến trước khi tối',False),
      ('Neo chưa sửa, đủ đồ',1,[('ve','chuyen'),('nay','neo'),('toi','ban')],'Chiều nay: sửa Khoang neo',False),
      ('Đi đêm đã mở, buổi sáng',9,[('nay','chuyen'),('toi','chuyen'),('toi','ban')],'Còn 2 chuyến trước khi tối',True),
      ('Đi đêm đã mở, buổi tối',9,[('ve','chuyen'),('ve','chuyen'),('nay','ban')],'Tối: bán hàng hoặc đi đêm',True),
      ('Bỏ qua chiều',3,[('ve','chuyen'),('bo','chuyen'),('nay','ban')],'Tối: mở cảng bán hàng',False),
      ('Hết ngày, đã bán',4,[('hong','chuyen'),('ve','chuyen'),('dban','ban')],'Hết ngày. Về Buồng ngủ đông',False)]
    bw,bh=(720,len(hang)*96+10)
    v=V(int(bw*k),int(bh*k),k)
    for i,(nhan,ng,o,dong,dem) in enumerate(hang):
        y=10+i*96; v.chu(10,y+26,nhan,14,SANG,False,'lm'); dai(v,220,y,ng,o,dong,dem)
    luu(Image.new('RGBA',(int(bw*k),int(bh*k)),(40,44,70,255)),v,f'{W}-bang-trang-thai')
