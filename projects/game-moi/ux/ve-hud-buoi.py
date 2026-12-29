# Phác hai mặt đồng hồ buổi (GD-178), chờ Lead chọn. Chạy ở projects/game-moi: python -X utf8 -I ux/ve-hud-buoi.py <thư mục ảnh nền>
# Ảnh nền là bốn ảnh chụp bản web: s962, f962, s1920, f1920 (.jpg).
import sys, math
from PIL import Image, ImageDraw, ImageFont
S=sys.argv[1]; OUT='ux/wireframe-png/hud-buoi/'; FONT='greybox-web/phong/montserrat.woff'
NAVY=(27,32,80,255); NET=(12,15,44,255); SANG=(234,241,255,255); KEM=(245,240,230,255); MUC=(29,32,69,255)
THEP=(150,160,190,255); DINH=(225,230,245,255); DO=(214,74,52,255)
NEN=[(255,196,150,255),(255,176,60,255),(92,104,190,255)]   # cung Sáng, Chiều, Tối đang sáng
TAT=[(74,62,82,255),(82,62,46,255),(38,44,92,255)]          # cung đang tắt
TEN=['Sáng','Chiều','Tối']; SS=4
hinh=Image.open('greybox-web/anh/ui/buoi-h.webp').convert('RGBA')   # hình của Art, ô 72 px
class V:
    def __init__(s,w,h,k): s.k=k*SS; s.im=Image.new('RGBA',(w*SS,h*SS)); s.d=ImageDraw.Draw(s.im)
    def p(s,*a): return [v*s.k for v in a]
    def box(s,x,y,w,h,fill=NAVY,vien=SANG,r=8,net=1.5):
        s.d.rounded_rectangle(s.p(x-1,y-1,x+w+1,y+h+1),(r+1)*s.k,fill=NET)
        s.d.rounded_rectangle(s.p(x,y,x+w,y+h),r*s.k,fill=fill,outline=vien,width=round(net*s.k))
    def tron(s,x,y,r,fill,vien=None,net=1): s.d.ellipse(s.p(x-r,y-r,x+r,y+r),fill=fill,outline=vien,width=round(net*s.k))
    def cung(s,x,y,r,a0,a1,fill): s.d.pieslice(s.p(x-r,y-r,x+r,y+r),a0,a1,fill=fill)
    def l(s,a,b,mau,w): s.d.line(s.p(*a,*b),fill=mau,width=round(w*s.k))
    def chu(s,x,y,t,c,mau=SANG):
        f=ImageFont.truetype(FONT,round(c*s.k)); f.set_variation_by_axes([800])
        s.d.text(s.p(x,y),t,font=f,fill=mau,anchor='mm')
    def hinh(s,i,x,y,c,mau):
        n=round(c*s.k); a=hinh.crop((i*72,0,i*72+72,72)).resize((n,n),Image.LANCZOS).getchannel('A')
        s.im.paste(Image.new('RGBA',(n,n),mau),(round(x*s.k-n/2),round(y*s.k-n/2)),a); s.d=ImageDraw.Draw(s.im)

def xy(x,y,r,a): return (x+r*math.cos(math.radians(a)),y+r*math.sin(math.radians(a)))
def kim(v,x,y,a,dai,dinh_=True):
    v.d.polygon([tuple(v.p(*q)) for q in (xy(x,y,dai,a),xy(x,y,4.5,a+100),xy(x,y,7,a+180),xy(x,y,4.5,a-100))],fill=DO,outline=NET,width=round(v.k*0.8))
    v.tron(x,y,3.5,DINH,NET,1)
def vanh(v,x,y,R):
    v.tron(x,y,R+1,NET); v.tron(x,y,R,THEP); v.tron(x,y,R-4,NET)
    for a in (-90,30,150): q=xy(x,y,R-2,a); v.tron(*q,1.4,DINH,NET,0.5)

def a_dong_ho(v,x,y,nay,ngay,quet=None):
    """Phương án A: mặt tròn chia ba múi đều, kim chỉ múi đang ở, biển số ngày đóng đinh dưới vành. (x,y) là tâm, đường kính 56."""
    R=28; goc=[(150,270),(270,390),(30,150)]
    vanh(v,x,y,R)
    for i,(a0,a1) in enumerate(goc):
        v.cung(x,y,R-5,a0,a1,NEN[i] if i==nay else TAT[i])
    for a in (150,270,30): v.l((x,y),xy(x,y,R-5,a),NET,1.6)
    for i,(a0,a1) in enumerate(goc):
        q=xy(x,y,14 if i==nay else 14.5,(a0+a1)/2)
        v.hinh(i,*q,17 if i==nay else 14,MUC if i==nay else (176,184,214,255))
    if nay is not None:
        a0,a1=goc[nay]; v.d.arc(v.p(x-R+4,y-R+4,x+R-4,y+R-4),a0+3,a1-3,fill=KEM,width=round(2.2*v.k))
        kim(v,x,y,(a0+a1)/2-42,19)   # kim nằm mép múi để không đè hình
    v.box(x-27,y+R-4,54,17,r=4,net=1); v.chu(x,y+R+4.5,f'Ngày {ngay}',13)

def b_ap_ke(v,x,y,nay,ngay,quet=None):
    """Phương án B: đồng hồ áp suất, thang 240 độ từ trái sang phải, số ngày nằm trong cửa sổ ở đáy mặt."""
    R=28; goc=[(150,230),(230,310),(310,390)]
    vanh(v,x,y,R); v.tron(x,y,R-4,KEM)
    for i,(a0,a1) in enumerate(goc):
        if i==nay: v.cung(x,y,R-4.5,a0,a1,NEN[i])
        v.d.arc(v.p(x-R+5,y-R+5,x+R-5,y+R-5),a0+2,a1-2,fill=NEN[i] if i!=2 else (92,104,190,255),width=round(3*v.k))
    for a in (150,230,310,390): v.l(xy(x,y,R-10,a),xy(x,y,R-4,a),MUC,1.4)
    for i,(a0,a1) in enumerate(goc):
        q=xy(x,y,15.5,(a0+a1)/2); v.hinh(i,*q,17 if i==nay else 13,MUC if i==nay else (150,148,170,255))
    a0,a1=goc[nay]; kim(v,x,y+2,a1-14 if nay<2 else a0+14,21)
    v.box(x-13,y+9,26,16,fill=MUC,vien=THEP,r=4,net=1); v.chu(x,y+17,str(ngay),13)

def nen(ten,w,h): return Image.open(f'{S}/{ten}.jpg').convert('RGBA').resize((w,h),Image.LANCZOS)
def va(im,b,d): im.paste(im.crop((b[0]+d[0],b[1]+d[1],b[2]+d[0],b[3]+d[1])),b)
def doi(im,b,d,lay):   # dời một mảng HUD sang chỗ mới để nhường góc cho đồng hồ, vá chỗ cũ bằng nền
    c=im.crop(b); va(im,b,lay); im.paste(c,(b[0]+d[0],b[1]+d[1]))
def luu(nen_,v,ten):
    a=nen_.copy(); a.alpha_composite(v.im.resize(a.size,Image.LANCZOS))
    a.convert('RGB').quantize(256,dither=Image.Dither.FLOYDSTEINBERG).save(OUT+ten+'.png',optimize=True)

for W,H,k in ((962,325,1),(1920,1080,1.6)):
    ph=W==962
    st=nen('s962' if ph else 's1920',W,H); fl=nen('f962' if ph else 'f1920',W,H)
    if ph:
        va(st,(0,0,200,34),(0,70))
        doi(st,(208,31,288,46),(0,0),(0,0))
        va(fl,(690,0,962,16),(-300,0))
        doi(fl,(28,2,240,50),(46,0),(0,64))   # cột Oxy dời phải 46
        v=V(W,H,k); v.box(754,8,48,48); [v.box(x,22,3,20,fill=SANG,vien=SANG,r=1,net=1) for x in (770,783)]; fl.alpha_composite(v.im.resize(fl.size,Image.LANCZOS))
        cx,cy=40,34
    else:
        ImageDraw.Draw(st).rectangle((24,24,470,104),fill=(24,28,66,255)); va(st,(1040,0,1920,34),(0,1040))
        doi(fl,(92,50,440,110),(108,0),(0,130))   # dòng mục tiêu dời phải
        cx,cy=46,40
    for ma,ve in (('A',a_dong_ho),('B',b_ap_ke)):
        def moi(): 
            v=V(W,H,k)
            if not ph: v.chu(172,45,'Station Ember',22,SANG)
            return v
        v=moi(); ve(v,cx,cy,1,1); luu(st,v,f'{ma}-{W}-tram')
        v=V(W,H,k); ve(v,cx,cy,0,2); luu(fl,v,f'{ma}-{W}-bay')
        v=moi(); ve(v,cx,cy,2,1)
        cw,chh=W/k,H/k; v.box(cw/2-85,chh/2-28,170,56,r=12,net=2); v.chu(cw/2,chh/2,'Buổi tối',26)
        luu(st,v,f'{ma}-{W}-doi-buoi')

# Tờ so hai phương án: ba buổi, phóng 4 lần và cỡ thật
w,h=330,300; v=V(w,h,1); v.d.rectangle(v.p(0,0,w,h),fill=(58,50,78,255))
for r,(ma,ten,ve) in enumerate((('A','A. Ba múi',a_dong_ho),('B','B. Áp kế',b_ap_ke))):
    y=18+r*140; v.chu(52,y,ten,14)
    for i in range(3): ve(v,70+i*95,y+52,i,i+1); v.chu(70+i*95,y+112,TEN[i],13)
to=v.im.resize((w*4,h*4),Image.LANCZOS).convert('RGB'); that=v.im.resize((w,h),Image.LANCZOS).convert('RGB')
tam=Image.new('RGB',(w*4,h*4+h+20),(58,50,78)); tam.paste(to,(0,0)); tam.paste(that,(20,h*4+10))
c=ImageFont.truetype(FONT,24); c.set_variation_by_axes([600]); ImageDraw.Draw(tam).text((370,h*4+150),'Cỡ thật trên điện thoại',font=c,fill=SANG[:3])
tam.quantize(256).save(OUT+'so-hai-phuong-an.png',optimize=True)
