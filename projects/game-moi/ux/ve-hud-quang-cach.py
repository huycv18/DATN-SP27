# Phác quãng cách tới trạm cạnh Oxy (GD-179). Chạy ở projects/game-moi: python -X utf8 -I ux/ve-hud-quang-cach.py <thư mục ảnh nền>
# Ảnh nền là hai ảnh chụp bản web ngoài Cinder: o962, o1920 (.jpg).
import sys
from PIL import Image, ImageDraw, ImageFont
S=sys.argv[1]; OUT='ux/wireframe-png/quang-cach/'; FONT='greybox-web/phong/montserrat.woff'
NAVY=(27,32,80,255); NET=(12,15,44,255); SANG=(234,241,255,255); CAM=(242,160,61,255); SS=3
class V:
    def __init__(s,w,h,k): s.k=k*SS; s.im=Image.new('RGBA',(w*SS,h*SS)); s.d=ImageDraw.Draw(s.im)
    def p(s,*a): return [v*s.k for v in a]
    def box(s,x,y,w,h,r=10):
        s.d.rounded_rectangle(s.p(x-1,y-1,x+w+1,y+h+1),(r+1)*s.k,fill=NET)
        s.d.rounded_rectangle(s.p(x,y,x+w,y+h),r*s.k,fill=NAVY,outline=SANG,width=round(1.5*s.k))
    def f(s,c): f=ImageFont.truetype(FONT,round(c*s.k)); f.set_variation_by_axes([800]); return f
    def chu(s,x,y,t,c,mau=SANG): s.d.text(s.p(x,y),t,font=s.f(c),fill=mau,anchor='lm')
    def rong(s,t,c): return s.d.textlength(t,font=s.f(c))/s.k
    def l(s,pts,mau,w): s.d.line([tuple(s.p(*q)) for q in pts],fill=mau,width=round(w*s.k),joint='curve')
    def cua(s,x,y,c):   # hình cửa khí: vòm, cửa, chấm đèn
        r=c/2
        s.d.arc(s.p(x-r,y-r,x+r,y+r),180,360,fill=SANG,width=round(c/8*s.k)); s.l([(x-r+c/16,y),(x-r+c/16,y+r)],SANG,c/8); s.l([(x+r-c/16,y),(x+r-c/16,y+r)],SANG,c/8)
        s.l([(x-r,y+r),(x+r,y+r)],SANG,c/8); s.d.ellipse(s.p(x-c/9,y-c/9,x+c/9,y+c/9),fill=CAM)

def so_m(v,x,y,met,c,h):
    t=f'{met} m'; v.cua(x+h/2,y,h); v.chu(x+h+6,y,t,c); return h+6+v.rong(t,c)

for W,H,k in ((962,325,1),(1920,1080,1.6)):
    ph=W==962
    nen=Image.open(f'{S}/o{W}.jpg').convert('RGBA').resize((W,H),Image.LANCZOS)
    for ten,met,dau in (('thuong',45,''),('hao-1',140,'›'),('hao-2',210,'››')):
        v=V(W,H,k)
        if ph:   # tấm 104 x 40 ngay phải thanh Oxy, cao bằng thanh
            v.box(242,5,104,40)
            rg=22+v.rong(f'{met} m',16)+(5+v.rong(dau,20) if dau else 0); x=242+(104-rg)/2
            wm=so_m(v,x,25,met,16,16)
            if dau: v.chu(x+wm+5,23,dau,20,CAM)
        else:    # trong bảng Oxy góc dưới trái, trên dòng kg (đơn vị 1,6), số gần bằng số Oxy
            x,y=131,554; wm=so_m(v,x,y,met,28,22)
            if dau: v.chu(x+wm+8,y-2,dau,32,CAM)
        a=nen.copy(); a.alpha_composite(v.im.resize(a.size,Image.LANCZOS))
        a.convert('RGB').quantize(256,dither=Image.Dither.FLOYDSTEINBERG).save(f'{OUT}{W}-{ten}.png',optimize=True)
