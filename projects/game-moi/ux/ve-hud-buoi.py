# Vẽ lại ảnh phác thẻ buổi (GD-178). Chạy ở projects/game-moi: python -X utf8 -I ux/ve-hud-buoi.py <thư mục ảnh nền>
# Ảnh nền là bốn ảnh chụp bản web: s962, f962, s1920, f1920 (.jpg).
import sys
from PIL import Image, ImageDraw, ImageFont
S=sys.argv[1]; OUT='ux/wireframe-png/hud-buoi/'; FONT='greybox-web/phong/montserrat.woff'
NAVY=(27,32,80,255); NET=(12,15,44,255); SANG=(234,241,255,255); CAM=(242,160,61,255); KEM=(245,240,230,255); MUC=(29,32,69,255)
SS=3
hinh=Image.open('greybox-web/anh/ui/buoi-h.webp').convert('RGBA')   # hình của Art, ô 72 px: sáng, chiều, tối
TEN=['Sáng','Chiều','Tối']
class V:
    def __init__(s,w,h,k): s.k=k*SS; s.im=Image.new('RGBA',(w*SS,h*SS)); s.d=ImageDraw.Draw(s.im)
    def p(s,*a): return [v*s.k for v in a]
    def box(s,x,y,w,h,fill=NAVY,vien=SANG,r=10,net=1.5):
        s.d.rounded_rectangle(s.p(x-1,y-1,x+w+1,y+h+1),(r+1)*s.k,fill=NET)
        s.d.rounded_rectangle(s.p(x,y,x+w,y+h),r*s.k,fill=fill,outline=vien,width=round(net*s.k))
    def f(s,c):
        f=ImageFont.truetype(FONT,round(c*s.k)); f.set_variation_by_axes([700]); return f
    def chu(s,x,y,t,c,mau=SANG,neo='mm'): s.d.text(s.p(x,y),t,font=s.f(c),fill=mau,anchor=neo,stroke_width=round(0.3*s.k),stroke_fill=mau)
    def rong(s,t,c): return s.d.textlength(t,font=s.f(c))/s.k
    def hinh(s,i,x,y,c,mau,mo=1.0):
        c_=round(c*s.k); a=hinh.crop((i*72,0,i*72+72,72)).resize((c_,c_),Image.LANCZOS).getchannel('A').point(lambda v:int(v*mo))
        s.im.paste(Image.new('RGBA',(c_,c_),mau),(round(x*s.k-c_/2),round(y*s.k-c_/2)),a); s.d=ImageDraw.Draw(s.im)

def the(v,x,y,ngay,nay,sang=None):
    """Thẻ buổi: 'Ngày n' + ba hình. nay: buổi đang ở. sang: lúc đổi buổi, vẽ mũi ô sáng đang trượt từ buổi trước."""
    wn=v.rong(TEN[nay],16)+46
    tong=62+wn+34*2+4*2+6
    v.box(x,y,tong,44)
    v.chu(x+33,y+22,f'Ngày {ngay}',14)
    cx=x+62
    for i in range(3):
        if i==nay:
            v.box(cx,y+5,wn,34,fill=KEM,vien=CAM,r=8,net=2.5)
            v.hinh(i,cx+19,y+22,24,MUC); v.chu(cx+34,y+22,TEN[i],16,MUC,'lm'); cx+=wn+4
        else:
            if i>nay: v.d.ellipse(v.p(cx+2,y+7,cx+32,y+37),outline=(150,162,200,255),width=round(1*v.k))
            v.hinh(i,cx+17,y+22,22,SANG,0.9 if i>nay else 0.38); cx+=34+4
    return tong
def o_bay(v,x,y,ngay,nay):
    v.box(x,y,64,40); v.hinh(nay,x+13,y+20,22,CAM); v.chu(x+43,y+12,'Ngày',13); v.chu(x+43,y+29,str(ngay),17)

def nen(ten,w,h): return Image.open(f'{S}/{ten}.jpg').convert('RGBA').resize((w,h),Image.LANCZOS)
def va(im,b,d): im.paste(im.crop((b[0]+d[0],b[1]+d[1],b[2]+d[0],b[3]+d[1])),b)   # vá chỗ cũ bằng mảng nền lân cận
def luu(nen_,v,ten):
    a=nen_.copy(); a.alpha_composite(v.im.resize(a.size,Image.LANCZOS))
    a.convert('RGB').quantize(256,dither=Image.Dither.FLOYDSTEINBERG).save(OUT+ten+'.png',optimize=True)

for W,H,k in ((962,325,1),(1920,1080,1.6)):
    ph=W==962
    st=nen('s962' if ph else 's1920',W,H); fl=nen('f962' if ph else 'f1920',W,H)
    if ph:
        va(st,(0,0,200,34),(0,70))
        nhan=(208,31,288,46); c=st.crop(nhan); va(st,nhan,(0,190)); st.paste(c,(208,60))   # thẻ phòng trượt xuống dưới thẻ buổi
        va(fl,(696,0,962,10),(-300,0))
        v=V(W,H,k); v.box(754,8,48,48); [v.box(x,22,3,20,fill=SANG,vien=SANG,r=1,net=1) for x in (770,783)]; fl.alpha_composite(v.im.resize(fl.size,Image.LANCZOS))
    else:
        ImageDraw.Draw(st).rectangle((24,24,660,104),fill=(24,28,66,255)); va(st,(1040,0,1920,34),(0,1040))
    def dau(v):
        if ph: return (12,6)
        v.chu(40/k,60/k,'Station Ember',22.5,SANG,'lm'); return (262,17)
    # ngày và buổi khớp ảnh nền: trạm là ngày 1, buổi chiều
    v=V(W,H,k); x,y=dau(v); the(v,x,y,1,1); luu(st,v,f'{W}-tram')
    v=V(W,H,k)
    if ph: o_bay(v,686,12,2,0)
    else: the(v,1518/k-12-(62+v.rong('Sáng',16)+46+82),26,2,0)
    luu(fl,v,f'{W}-bay')
    v=V(W,H,k); x,y=dau(v); the(v,x,y,1,2)
    cw,chh=W/k,H/k; v.box(cw/2-85,chh/2-28,170,56,r=12,net=2); v.chu(cw/2,chh/2,'Buổi tối',26)
    luu(st,v,f'{W}-doi-buoi')
