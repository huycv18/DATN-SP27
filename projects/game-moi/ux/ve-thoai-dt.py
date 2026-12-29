# Phác khung thoại điện thoại (GD-185). Số tính bằng px thật. Chạy ở projects/game-moi: python -X utf8 -I ux/ve-thoai-dt.py
import os
from PIL import Image, ImageDraw, ImageFont
MUC=(30,33,70); CAM=(242,110,35); GIAY=(243,240,233); NAVY=(27,32,80); SANG=(234,241,255); NET=(12,15,44); S=2
OUT='ux/wireframe-png/thoai-dt/'; os.makedirs(OUT,exist_ok=True)
CAU='Cái lõi đó động cơ nhà Ember thèm lắm, nhưng chốt cửa ở đâu thì Tikko phải chỉ ra.'
assert len(CAU)>=80,len(CAU)
ART='greybox-web/anh/tam-concept/chan-dung/'
def f(c,dam=600):
    x=ImageFont.truetype('greybox-web/phong/montserrat.woff',c*S); x.set_variation_by_axes([dam]); return x
def ve(W,H,le,ten,anh,phai):
    nen=Image.open('ux/wireframe-png/kien-hang/1920-sau.png').convert('RGB')
    k=max(W*S/nen.width,H*S/nen.height); nen=nen.resize((round(nen.width*k),round(nen.height*k)),Image.LANCZOS)
    im=nen.crop((0,0,W*S,H*S)); im=Image.blend(im,Image.new('RGB',im.size,(18,20,58)),.3); d=ImageDraw.Draw(im)
    p=lambda *a:[v*S for v in a]
    y0=H-8-116; d.rounded_rectangle(p(le,y0,W-le,H-8),14*S,fill=GIAY,outline=CAM,width=3*S)
    tx0,tx1=(le+20,W-le-160) if phai else (le+160,W-le-20)
    font=f(17,500); dong=['']
    for tu in CAU.split():
        t=(dong[-1]+' '+tu).strip()
        if d.textlength(t,font=font)>(tx1-tx0)*S: dong.append(tu)
        else: dong[-1]=t
    assert len(dong)<=2,(W,dong)
    for i,t in enumerate(dong): d.text(p(tx0,y0+46+24*i),t,font=font,fill=MUC,anchor='lm')
    rong=d.textlength(ten,font=f(15,700))/S+36
    nx=tx1-rong if phai else tx0
    d.rounded_rectangle(p(nx,y0-14,nx+rong,y0+14),9*S,fill=NAVY,outline=SANG,width=S); d.text(p(nx+rong/2,y0),ten,font=f(15,700),fill=SANG,anchor='mm')
    mx=tx1-8; d.polygon(p(mx-7,H-28,mx+7,H-28,mx,H-19),fill=CAM)
    a=Image.open(ART+anh+'.webp').convert('RGBA'); a=a.crop(a.getbbox())
    a=a.resize((148*S,round(a.height*148*S/a.width)),Image.LANCZOS).crop((0,0,148*S,min(190*S,round(a.height*148*S/a.width))))
    im.paste(a,((W-le-148 if phai else le)*S,H*S-a.height),a); d=ImageDraw.Draw(im)
    bx=W-le-88; d.rounded_rectangle(p(bx,8,bx+88,52),12*S,fill=NAVY,outline=SANG,width=S); d.text(p(bx+44,30),'Bỏ qua',font=f(14,700),fill=SANG,anchor='mm')
    im.save(OUT+f'{W}-{"phai" if phai else "trai"}.png',optimize=True)
for W,H,le in ((962,325,32),(812,375,44),(667,375,32)):
    ve(W,H,le,'Ingrid','ingrid_binh_thuong',False); ve(W,H,le,'Việt','viet_binh_thuong',True)
