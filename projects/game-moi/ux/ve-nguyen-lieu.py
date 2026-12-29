# Phác màn Chuẩn bị bán và ô Fabricator cho món hai nguyên liệu (GD-183). Chạy ở projects/game-moi: python -X utf8 -I ux/ve-nguyen-lieu.py
# Hình món là hình kiện cũ đứng tạm, chờ Art vẽ bảy món mới. Số kho và giá là số mẫu.
import os, math
from PIL import Image, ImageDraw, ImageFont
NHAY=set()   # nguyên liệu đang nháy một nhịp: chung của hai món, suất món kia vừa tụt
NEN=(18,20,58); KHUNG=(220,216,228); GIAY=(243,240,233); MUC=(30,33,70); CAM=(242,110,35); NUT=(52,60,112); SANG=(234,241,255); NET=(12,15,44); DO=(179,38,30); MO=(165,166,185); NAVY=(27,32,80); S=2
OUT='ux/wireframe-png/nguyen-lieu/'; os.makedirs(OUT,exist_ok=True)
ANH={'vo':'RES-101','cap':'RES-102','quang':'RES-103','mach':'RES-104','bang':'RES-105','moth':'LIV-111','ray':'LIV-112','krill':'LIV-113','eel':'LIV-114'}
# tên, hình kiện tạm, giá, {nguyên liệu: số mỗi suất}
MON={'va':('Bộ vá vỏ',101,35,{'vo':4}),'cap':('Cáp kéo tàu',102,65,{'cap':3,'quang':1}),'loc':('Lõi lọc khí',151,80,{'moth':1,'quang':1}),
     'chan':('Tấm chắn nhiệt',152,120,{'ray':1,'vo':2}),'day':('Bình đẩy',104,75,{'bang':2,'vo':2}),'te':('Thuốc tê',153,100,{'krill':1,'bang':1}),'pin':('Pin khởi động',154,275,{'eel':1,'mach':1})}
KHO={'vo':14,'cap':9,'quang':5,'mach':1,'bang':7,'moth':3,'ray':1,'krill':4,'eel':0}
MENU={'day':2,'te':2,'cap':2}
TON={'cap':1}   # thành phẩm còn trong kho, dùng trước
SAO={'moth':2,'ray':1,'krill':3,'eel':1}   # mẫu Driftlife: mỗi mức sao là một thẻ và một ô riêng
CAN={}
for m,n in MENU.items():
    for k,v in MON[m][3].items(): CAN[k]=CAN.get(k,0)+v*max(0,n-TON.get(m,0))
THIEU=any(CAN[k]>KHO[k] for k in CAN)
assert CAN['bang']==6 and not THIEU   # hai món chung băng cộng dồn, nút + chặn trước khi vượt kho

class Ve:
    def __init__(s,im,k): s.im=im; s.k=k; s.d=ImageDraw.Draw(im)
    def p(s,*a): return [round(v*s.k) for v in a]
    def hop(s,x,y,w,h,mau,vien=NET,r=10,day=2): s.d.rounded_rectangle(s.p(x,y,x+w,y+h),r*s.k,fill=mau,outline=vien,width=round(day*s.k))
    def chu(s,x,y,t,c,mau=MUC,dam=650,neo='lm'):
        f=ImageFont.truetype('greybox-web/phong/montserrat.woff',round(c*s.k)); f.set_variation_by_axes([dam]); s.d.text(s.p(x,y),t,font=f,fill=mau,anchor=neo)
    def anh(s,duong,x,y,c,mo=False):
        h=Image.open(duong).convert('RGBA'); n=round(c*s.k); h.thumbnail((n,n),Image.LANCZOS)
        if mo: h.putalpha(h.getchannel('A').point(lambda a:a*45//100))
        s.im.paste(h,(round(x*s.k)+(n-h.width)//2,round(y*s.k)+(n-h.height)//2),h); s.d=ImageDraw.Draw(s.im)
    def mon(s,m,x,y,c,mo=False): s.anh(f'../../art/C/36-kien-hang/xuat/CGO-{MON[m][1]}.webp',x,y,c,mo)
    def nl(s,k,x,y,c,mo=False): s.anh(f'greybox-web/anh/tam-concept/B/{ANH[k]}.webp',x,y,c,mo)
    def sao(s,x,y,n,r):
        for i in range(n):
            cx=x+(i-(n-1)/2)*r*2.1
            s.d.polygon([tuple(s.p(cx+(r*1.3 if k%2==0 else r*.6)*math.cos(math.radians(-90+36*k)),y+(r*1.3 if k%2==0 else r*.6)*math.sin(math.radians(-90+36*k)))) for k in range(10)],fill=CAM,outline=NET)
    def chip(s,k,x,y,c,so,co,thieu,rong,het=False):   # hình nguyên liệu và số; thiếu: viền đỏ, số đỏ, dấu !
        s.hop(x,y,rong,c+6,(252,232,230) if thieu else (206,206,216) if het else (255,255,255),DO if thieu else MUC if het else MO,8,2.5 if thieu or het else 1)
        if k in NHAY: s.d.rounded_rectangle(s.p(x-5,y-5,x+rong+5,y+c+11),12*s.k,outline=(255,184,28),width=round(5*s.k))
        s.nl(k,x+3,y+3,c)
        if k in SAO: s.sao(x+3+c/2,y+c+4,SAO[k],max(3,c*.14))
        s.chu(x+c+6,y+3+c/2,so,co,DO if thieu else MUC,800 if thieu else 650)
        if thieu:
            s.d.ellipse(s.p(x+rong-9,y+c-3,x+rong+7,y+c+13),fill=DO); s.chu(x+rong-1,y+c+5,'!',12,SANG,900,'mm')
    def nut(s,x,y,w,h,t,c,bat=True,chinh=False):
        s.hop(x,y,w,h,(CAM if chinh else NUT) if bat else MO,SANG,9); s.chu(x+w/2,y+h/2,t,c,SANG,800,'mm')

def du(m): return MENU.get(m,0)<TON.get(m,0) or all(KHO[k]-CAN.get(k,0)>=v for k,v in MON[m][3].items())   # còn đủ cho thêm một suất

def so_ton(v,m,x,y,r):   # số thành phẩm tồn ở góc hình; máy tính chữ 20 px
    v.d.ellipse(v.p(x-r,y-r,x+r,y+r),fill=NUT,outline=SANG); v.chu(x,y,str(TON[m]),12 if r<12 else 20,SANG,800,'mm')
DUNG=sum(min(n,TON.get(m,0)) for m,n in MENU.items())

def the(v,m,x,y,w,h,ic,cn,co,nutco):
    n=MENU.get(m,0); con=du(m)
    v.hop(x,y,w,h,GIAY,CAM if n else MO,9,3 if n else 1.5)
    dt_=co<20
    v.mon(m,x+5,y+(3 if dt_ else (h-ic)/2),ic,mo=not con and not n)
    if dt_: v.chu(x+5+ic/2,y+h-10,str(MON[m][2]),14,MUC,800,'mm')
    if TON.get(m): so_ton(v,m,x+ic+1 if dt_ else x+ic-12,y+11 if dt_ else y+24,9 if dt_ else 16)
    tx=x+ic+11; v.chu(tx,y+h*.25,MON[m][0],co,MUC,800)
    cx=tx
    for k,so in MON[m][3].items():
        rong=cn+32 if co<20 else cn+50
        het_=not con and KHO[k]-CAN.get(k,0)<so; v.chip(k,cx,y+h*.25+co*.8,cn,f'×{so}',co,het_ and not n,rong,het_ and n>0); cx+=rong+6
    bx=x+w-nutco-6; by=y+(h-nutco)/2
    if n:
        v.nut(bx,by,nutco,nutco,'+',co+4,con); v.chu(bx-nutco*.4,y+h/2,str(n),co+4,MUC,800,'mm'); v.nut(bx-nutco*1.8,by,nutco,nutco,'−',co+4)
    else: v.nut(bx,by,nutco,nutco,'+',co+4,con)

# ---- điện thoại 962x325 (vẽ 2x), khuôn của Kho (dien-thoai.md 3c)
def dt(menu):
    MENU.clear(); MENU.update(menu); CAN.clear()
    for m,n in MENU.items():
        for k,v in MON[m][3].items(): CAN[k]=CAN.get(k,0)+v*max(0,n-TON.get(m,0))
    im=Image.new('RGB',(962*S,325*S),NEN); v=Ve(im,S)
    v.hop(32,20,898,300,KHUNG,CAM,16,4); v.hop(36,4,890,38,GIAY,CAM); v.chu(50,23,'Chuẩn bị bán',18,dam=800); v.chu(910,23,'Phiên dài 300 giây',14,neo='rm'); v.chu(560,23,f'Menu {len(MENU)}/4 loại',14,MUC,800,'mm')
    for i,m in enumerate(('day','te','cap','va','loc','chan')):
        the(v,m,44+(i%2)*309,48+(i//2)*65,303,61,42,22,14,40)
    v.nut(544,252,116,54,'Quay lại',14)
    v.hop(670,48,256,262,GIAY,CAM)
    v.chu(684,66,'Sẽ nạp',16,dam=800)
    for i,(k,so) in enumerate(CAN.items()):
        v.chip(k,684+(i%2)*118,82+(i//2)*44,30,f'{so}/{KHO[k]}',16,so>KHO[k],108)
    v.chu(798,234,f'Dùng {DUNG} có sẵn',14,MUC,650,'mm')
    v.nut(678,250,240,54,'Mở bán',16,not THIEU,True)
    return im
cuoi=dict(MENU)
dt(cuoi).save(OUT+'962-chuan-bi.png',optimize=True)
# trước và ngay sau khi bấm + ở Thuốc tê: băng dùng chung nên suất Bình đẩy tụt, hình băng nháy ở cả hai món và ở Sẽ nạp
truoc=dt({**cuoi,'te':1}); NHAY.add('bang'); sau=dt(cuoi); NHAY.clear()
doi=Image.new('RGB',(962*S,325*S*2+16),(255,255,255)); doi.paste(truoc,(0,0)); doi.paste(sau,(0,325*S+16)); doi.save(OUT+'962-tut-suat.png',optimize=True)

# ---- máy tính 1920x1080: giữ ba cột đang chạy, thêm hình nguyên liệu
im=Image.new('RGB',(1920,1080),NEN); v=Ve(im,1)
v.chu(96,80,'Chuẩn bị bán',44,SANG,800); v.chu(560,84,'Phiên dài 300 giây',22,SANG); v.nut(1664,52,160,60,'Quay lại',22)
for x,w,t in ((96,620,'Làm được'),(740,620,'Menu 3/4 loại'),(1384,440,'Sẽ nạp')):
    v.hop(x,140,w,800,GIAY if x==1384 else KHUNG,CAM,16,3); v.chu(x+24,174,t,28,dam=800)
for i,m in enumerate(MON):
    y=204+i*102; con=du(m)
    v.hop(108,y,596,94,GIAY,CAM if MENU.get(m) else MO,10,3 if MENU.get(m) else 1.5); v.mon(m,118,y+11,72,mo=not con and not MENU.get(m))
    if TON.get(m): so_ton(v,m,184,y+22,16)
    v.chu(204,y+26,MON[m][0],24,dam=800); v.chu(688,y+26,f'{MON[m][2]} Tally',22,neo='rm')
    cx=204
    for k,so in MON[m][3].items():
        h_=not con and KHO[k]-CAN.get(k,0)<so; v.chip(k,cx,y+46,34,f'×{so}',22,h_ and not MENU.get(m),96,h_ and bool(MENU.get(m))); cx+=108
for i,(m,n) in enumerate(MENU.items()):
    y=204+i*150; the(v,m,752,y,596,138,104,44,24,56)
v.hop(752,654,596,138,KHUNG,MO); v.chu(1050,723,'Ô trống',22,MO,neo='mm')
for i,(k,so) in enumerate(CAN.items()):
    y=204+i*84; v.chip(k,1408,y,60,f'{so}/{KHO[k]}',32,so>KHO[k],392)
v.chu(1408,204+len(CAN)*84+24,f'Dùng {DUNG} có sẵn',24)
v.nut(760,968,400,80,'Mở bán',30,not THIEU,True)
im.save(OUT+'1920-chuan-bi.png',optimize=True)

# ---- ô Fabricator lúc bán: món đang chế, gồm gì, và hàng chờ. Đồ đã nạp nên không có trạng thái thiếu
for W,(x,y,w,h,k) in ((962,(14,45,136,152,1)),(1920,(290,806,330,256,1))):
    im=Image.open(f'ux/wireframe-png/kien-hang/{W}-sau.png').convert('RGB'); v=Ve(im,1); b=1 if W==962 else 2
    nhiet=im.crop((18,70,118,104) if b==1 else (300,920,590,982))   # hai dòng nhiệt, chất thải đang có, giữ nguyên
    v.hop(x,y,w,h,NAVY,SANG,8,1.5); v.chu(x+8,y+9*b+2,'Đang chế',13*b if b==1 else 22,SANG,800)
    r=y+19*b+4; ic=40 if b==1 else 72
    v.mon('te',x+6,r,ic); v.chu(x+ic+13,r+ic/2,'=',16*b,SANG,800,'mm')
    for i,kk in enumerate(MON['te'][3]):
        ni=28 if b==1 else 56; ex=x+(ic+22 if b==1 else ic+28)+i*(ni+(6 if b==1 else 8))
        v.hop(ex-2,r+(ic-ni)/2-2,ni+4,ni+4,GIAY,MO,6,1); v.nl(kk,ex,r+(ic-ni)/2,ni)
    v.d.rectangle(v.p(x+8,r+ic+6,x+w-8,r+ic+12),outline=SANG); v.d.rectangle(v.p(x+10,r+ic+8,x+w*.55,r+ic+10),fill=SANG)
    q=r+ic+18; im.paste(nhiet,(x+(8 if b==1 else 10),q)); v.d=ImageDraw.Draw(im)
    qc=28 if b==1 else 46
    for i,m in enumerate(('day','day','cap')): v.mon(m,x+10+i*(qc+8),q+nhiet.height+(4 if b==1 else 8),qc)
    im.save(OUT+f'{W}-fabricator.png',optimize=True)
