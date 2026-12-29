# Phác Sổ tay điện thoại 962x325 (ux/dien-thoai.md mục 3e). Chạy ở projects/game-moi: python -X utf8 -I ux/ve-so-tay.py
import os
from PIL import Image, ImageDraw, ImageFont
NEN=(18,20,58); KHUNG=(220,216,228); GIAY=(243,240,233); MUC=(30,33,70); CAM=(242,110,35); NUT=(52,60,112); SANG=(234,241,255); NET=(12,15,44); KE=(140,142,170); S=2
im=Image.new('RGB',(962*S,325*S),NEN); d=ImageDraw.Draw(im)
def p(*a): return [v*S for v in a]
def hop(x0,y0,x1,y1,mau,vien=NET,r=10,day=2): d.rounded_rectangle(p(x0,y0,x1,y1),r*S,fill=mau,outline=vien,width=day*S)
def chu(x,y,t,c=14,mau=MUC,dam=600,neo='lm'):
    f=ImageFont.truetype('greybox-web/phong/montserrat.woff',c*S); f.set_variation_by_axes([dam]); d.text(p(x,y),t,font=f,fill=mau,anchor=neo)
hop(32,20,930,314,KHUNG,CAM,18,4)
hop(36,5,926,41,GIAY,CAM); chu(50,23,'Sổ tay',18,dam=800)
hop(44,46,304,242,GIAY,CAM)
for i,(t,chon,xong) in enumerate((('Mục tiêu hiện tại',0,0),('Hình vẽ của Tikko',1,0),('Tỉnh dậy',0,1),('Hãm trôi và neo',0,1))):
    y=46+49*i
    if i: 
        for x in range(56,296,8): d.line(p(x,y,x+5,y),fill=KE,width=S)
    if chon: d.polygon(p(52,y+17,62,y+24,52,y+31),fill=CAM,outline=NET)
    chu(68,y+25,t,dam=800 if chon else 600)
    if xong: d.ellipse(p(274,y+15,292,y+33),fill=(36,135,80)); d.line(p(279,y+24,282,y+27,288,y+21),fill=SANG,width=2*S)
hop(312,46,918,242,GIAY)
chu(328,64,'Hình vẽ của Tikko',16,dam=800)
chu(328,86,'Linh đọc được: trong xác Cinder có Scrapmaw ôm cái lõi.')
h=Image.open('greybox-web/anh/ui/tranh/ve-tikko.webp').convert('RGBA'); hh=138*S; hw=round(h.width*hh/h.height); h=h.resize((hw,hh),Image.LANCZOS); im.paste(h,(615*S-hw//2,99*S),h)
d=ImageDraw.Draw(im)
for i,t in enumerate(('Mục tiêu','Driftlife','Công thức','Cách chơi')):
    x=44+128*i; hop(x,248,x+120,302,GIAY if i==0 else NUT,CAM if i==0 else SANG,12,3 if i==0 else 2); chu(x+60,275,t,14,MUC if i==0 else SANG,700,'mm')
hop(798,248,918,302,NUT,SANG,12); chu(858,275,'Đóng',14,SANG,700,'mm')
os.makedirs('ux/wireframe-png/so-tay',exist_ok=True)
im.save('ux/wireframe-png/so-tay/962.png',optimize=True)
