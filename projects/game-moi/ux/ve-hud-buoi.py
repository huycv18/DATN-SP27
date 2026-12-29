# Vẽ đồng hồ buổi ba múi trong trạm (GD-178, Lead chọn A). Chạy ở projects/game-moi: python -X utf8 -I ux/ve-hud-buoi.py <thư mục ảnh nền>
# Ảnh nền là hai ảnh chụp bản web trong trạm: s962, s1920 (.jpg).
import sys
from PIL import Image, ImageDraw, ImageFont
S=sys.argv[1]; OUT='ux/wireframe-png/hud-buoi/'; FONT='greybox-web/phong/montserrat.woff'
NAVY=(27,32,80,255); NET=(12,15,44,255); SANG=(234,241,255,255); KEM=(245,240,230,255); MUC=(29,32,69,255)
THEP=(150,160,190,255); DINH=(225,230,245,255); DO=(214,74,52,255)
NEN=[(255,196,150,255),(255,176,60,255),(92,104,190,255)]   # cung Sáng, Chiều, Tối đang sáng
TAT=[(74,62,82,255),(82,62,46,255),(38,44,92,255)]          # cung đang tắt
TEN=['Sáng','Chiều','Tối']; SS=4
art=Image.open('greybox-web/anh/ui/dong-ho-buoi.webp').convert('RGBA')   # hình của Art, ô 76 px nét gấp 3, thứ tự theo dong-ho-buoi.json
class V:
    def __init__(s,w,h,k): s.k=k*SS; s.im=Image.new('RGBA',(w*SS,h*SS)); s.d=ImageDraw.Draw(s.im)
    def p(s,*a): return [v*s.k for v in a]
    def box(s,x,y,w,h,fill=NAVY,vien=SANG,r=8,net=1.5):
        s.d.rounded_rectangle(s.p(x-1,y-1,x+w+1,y+h+1),(r+1)*s.k,fill=NET)
        s.d.rounded_rectangle(s.p(x,y,x+w,y+h),r*s.k,fill=fill,outline=vien,width=round(net*s.k))
    def chu(s,x,y,t,c,mau=SANG):
        f=ImageFont.truetype(FONT,round(c*s.k)); f.set_variation_by_axes([800])
        s.d.text(s.p(x,y),t,font=f,fill=mau,anchor='mm')
    def o(s,i,x,y,goc=0):   # một lớp đồng hồ, tâm x,y, kim xoay theo chiều kim đồng hồ
        n=round(76*s.k); a=art.crop((i*228,0,i*228+228,228)).resize((n,n),Image.LANCZOS).rotate(-goc,Image.BICUBIC)
        s.im.alpha_composite(a,(round(x*s.k-n/2),round(y*s.k-n/2))); s.d=ImageDraw.Draw(s.im)

def dong_ho(v,x,y,nay,ngay):
    v.o(0,x,y); v.o(1+nay,x,y); v.o(4,x,y,(-60,60,180)[nay]); v.o(5,x,y+34); v.chu(x,y+34,f'Ngày {ngay}',13)

def nen(ten,w,h): return Image.open(f'{S}/{ten}.jpg').convert('RGBA').resize((w,h),Image.LANCZOS)
def va(im,b,d): im.paste(im.crop((b[0]+d[0],b[1]+d[1],b[2]+d[0],b[3]+d[1])),b)
def luu(nen_,v,ten):
    a=nen_.copy(); a.alpha_composite(v.im.resize(a.size,Image.LANCZOS))
    a.convert('RGB').quantize(256,dither=Image.Dither.FLOYDSTEINBERG).save(OUT+ten+'.png',optimize=True)

for W,H,k in ((962,325,1),(1920,1080,1.6)):
    ph=W==962
    st=nen('s962' if ph else 's1920',W,H)
    if ph: va(st,(0,0,200,34),(0,70)); cx,cy=40,34
    else: ImageDraw.Draw(st).rectangle((24,24,660,104),fill=(24,28,66,255)); va(st,(1040,0,1920,34),(0,1040)); cx,cy=46,40
    def moi():
        v=V(W,H,k)
        if not ph: v.chu(172,45,'Station Ember',22,SANG)
        return v
    v=moi(); dong_ho(v,cx,cy,1,1); luu(st,v,f'{W}-tram')
    v=moi(); dong_ho(v,cx,cy,2,1)
    cw,chh=W/k,H/k; v.box(cw/2-85,chh/2-28,170,56,r=12,net=2); v.chu(cw/2,chh/2,'Buổi tối',26)
    luu(st,v,f'{W}-doi-buoi')

# Ba buổi, phóng 4 lần
w,h=330,140; v=V(w,h,1); v.d.rectangle(v.p(0,0,w,h),fill=(58,50,78,255))
for i in range(3): dong_ho(v,70+i*95,52,i,i+1); v.chu(70+i*95,122,TEN[i],13)
v.im.resize((w*4,h*4),Image.LANCZOS).convert('RGB').quantize(256).save(OUT+'ba-buoi.png',optimize=True)
