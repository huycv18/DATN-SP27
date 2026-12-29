# Phác cỡ hình hàng và dấu sao ở giờ giao thương (GD-180). Chạy ở projects/game-moi: python -X utf8 -I ux/ve-kien-hang.py <thư mục ảnh nền>
# Ảnh nền là hai ảnh chụp bản web ở giờ giao thương: c962, c1920 (.jpg). Hình hàng mới lấy ở art/C/36-kien-hang/xuat.
import sys, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter
S=sys.argv[1]; OUT='ux/wireframe-png/kien-hang/'; FONT='greybox-web/phong/montserrat.woff'; HANG='../../art/C/36-kien-hang/xuat/'
NAVY=(27,32,80,255); NET=(12,15,44,255); SANG=(234,241,255,255); CAM=(242,160,61,255); SS=3
class V:
    def __init__(s,w,h): s.im=Image.new('RGBA',(w*SS,h*SS)); s.d=ImageDraw.Draw(s.im)
    def p(s,*a): return [v*SS for v in a]
    def box(s,x,y,w,h,r=8):
        s.d.rounded_rectangle(s.p(x-1,y-1,x+w+1,y+h+1),(r+1)*SS,fill=NET)
        s.d.rounded_rectangle(s.p(x,y,x+w,y+h),r*SS,fill=NAVY,outline=SANG,width=round(1.5*SS))
    def chu(s,x,y,t,c,mau=SANG,neo='lm'):
        f=ImageFont.truetype(FONT,round(c*SS)); f.set_variation_by_axes([750]); s.d.text(s.p(x,y),t,font=f,fill=mau,anchor=neo)
    def hang(s,ma,x,y,c):
        n=round(c*SS); s.im.alpha_composite(Image.open(f'{HANG}CGO-{ma}.webp').convert('RGBA').resize((n,n),Image.LANCZOS),(round((x-c/2)*SS),round((y-c/2)*SS))); s.d=ImageDraw.Draw(s.im)
    def voi(s,x,y,c):   # đồng hồ bấm giờ nhỏ: tàu vội (điện thoại, không thêm chữ)
        r=c/2; s.d.ellipse(s.p(x-r,y-r,x+r,y+r),fill=CAM,outline=NET,width=SS); s.d.rectangle(s.p(x-2,y-r-3,x+2,y-r),fill=CAM,outline=NET)
        s.d.line(s.p(x,y-r+3,x,y)+s.p(x+r-3,y),fill=NET,width=round(1.6*SS))
    def sao(s,x,y,n,c):   # chỉ sao đặc, đếm là ra; x là mép trái
        for i in range(n):
            cx=x+c/2+i*(c+1); pts=[]
            for k in range(10):
                r=c/2*(1 if k%2==0 else 0.48); a=math.radians(-90+36*k); pts+=[((cx+r*math.cos(a))*SS,(y+r*math.sin(a))*SS)]
            s.d.polygon(pts,fill=CAM,outline=NET,width=SS)

for W,H in ((962,325),(1920,1080)):
    ph=W==962
    nen=Image.open(f'{S}/c{W}.jpg').convert('RGBA').resize((W,H),Image.LANCZOS)
    nen.convert('RGB').quantize(256,dither=Image.Dither.FLOYDSTEINBERG).save(f'{OUT}{W}-truoc.png',optimize=True)
    if not ph:   # xóa "★★★" cũ ở nhãn quầy, chép nền dọc theo vạch sàn
        m=Image.new('L',(60,28),0); ImageDraw.Draw(m).rectangle((4,4,56,24),fill=255)
        nen.paste(nen.crop((968,548,1028,576)),(920,575),m.filter(ImageFilter.GaussianBlur(2)))
    v=V(W,H)
    ic,co,w,h=(44,14,178,70) if ph else (72,22,300,160)
    the=[(201,13),(650,50),(686,183)] if ph else [(315,108),(1523,148),(1523,690)]
    for d,((x,y),(ma,ten,n,giay),tau) in enumerate(zip(the,((151,'Driftmoth',2,41),(101,'Phế liệu',0,33),(103,'Quặng',0,18)),('Loose Bolt','Tàu vội','Tàu vội'))):
        v.box(x,y,w,h)
        if ph:
            if tau=='Tàu vội': v.voi(x+w-14,y+14,16)
        else:
            v.chu(x+16,y+18,f'Dock {d+1}: {tau}',20,(170,182,214,255)); y+=28
        v.hang(ma,x+6+ic/2,y+6+ic/2 if not ph else y+4+ic/2,ic)
        tx=x+ic+14
        v.chu(tx,y+(16 if ph else 30),ten,co)
        if n: v.sao(tx,y+(36 if ph else 66),n,16 if ph else 26)
        by=y+h-(13 if ph else 24+28); bw=w-(70 if ph else 118)
        v.d.rectangle(v.p(x+10,by-4,x+10+bw,by+4),outline=SANG,width=SS); v.d.rectangle(v.p(x+12,by-2,x+10+bw*giay/45,by+2),fill=SANG)
        v.chu(x+w-8,by,f'{giay} giây',12 if ph else 20,neo='rm')
    # menu: hình và số còn
    ds=((101,'Phế liệu','2/3'),(102,'Cáp','3/3'),(103,'Quặng','2/3'),(104,'Băng','2/3'))
    if ph:
        x,y,w_,d,c=152,180,132,34,30
    else:
        x,y,w_,d,c=60,764,224,68,64
    v.box(x,y,w_,d*4+8)
    for i,(ma,ten,so) in enumerate(ds):
        cy=y+4+d*i+d/2; v.hang(ma,x+6+c/2,cy,c)
        if ph: v.chu(x+c+12,cy,ten,13)
        else: v.chu(x+c+14,cy-13,ten,20)
        v.chu(x+w_-8,cy if ph else cy+14,so,13 if ph else 24,neo='rm')
    # quầy và trên tay: hình to, sao đặt ngay dưới
    c,s_=(28,9) if ph else (56,16)
    vi=[(151,392,180,3),(104,414,196,0),(151,456,168,1)] if ph else [(151,714,585,3),(104,775,632,0),(151,885,560,1)]
    for ma,x,y,n in vi:
        r=c/2+3; v.d.ellipse(v.p(x-r,y-r,x+r,y+r),fill=NAVY,outline=NET,width=SS)   # đĩa nền như game đang vẽ
        v.hang(ma,x,y,c)
    for ma,x,y,n in vi:   # sao vẽ sau mọi đĩa, không ô nào che được
        if n:
            w_=n*(s_+1)-1; v.d.rounded_rectangle(v.p(x-w_/2-3,y+c/2-1,x+w_/2+3,y+c/2+s_+2),4*SS,fill=NAVY,outline=NET,width=SS)
            v.sao(x-w_/2,y+c/2+1,n,s_)
    nen.alpha_composite(v.im.resize(nen.size,Image.LANCZOS))
    nen.convert('RGB').quantize(256,dither=Image.Dither.FLOYDSTEINBERG).save(f'{OUT}{W}-sau.png',optimize=True)
