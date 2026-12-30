# Wireframe thẻ cảng gọn trên điện thoại (GD-190). Sơ đồ, px màn thật, vẽ 2x. Chạy ở projects/game-moi: python -X utf8 -I ux/ve-cang-gon.py
from PIL import Image, ImageDraw, ImageFont
NEN=(24,26,52); SAN=(70,70,104); NAVY=(27,32,80); SANG=(234,241,255); NET=(12,15,44); CAM=(242,110,35); DO=(226,72,60); XAM=(150,152,180); S=2
OUT='ux/wireframe-png/cang-gon/'
def f(c,d=600):
    x=ImageFont.truetype('greybox-web/phong/montserrat.woff',c*S); x.set_variation_by_axes([d]); return x
def ve(W,H,tau,nguoi,quay,may,hud,the_at):
    im=Image.new('RGB',(W*S,H*S),NEN); d=ImageDraw.Draw(im)
    p=lambda *a:[v*S for v in a]
    def chu(x,y,t,c=14,m=SANG,dam=600,neo='lm'): d.text(p(x,y),t,font=f(c,dam),fill=m,anchor=neo)
    def hop(x,y,w,h,mau=NAVY,vien=SANG,r=8,day=1.5): d.rounded_rectangle(p(x,y,x+w,y+h),r*S,fill=mau,outline=vien,width=round(day*S))
    cx=W*.52; cy=H*.56; d.polygon(p(cx,H*.08,W*.86,cy,cx,H*.99,W*.2,cy),fill=SAN,outline=SANG)
    for i,(x,y) in enumerate(tau):   # tàu đậu
        d.rounded_rectangle(p(x-30,y-13,x+30,y+13),13*S,fill=XAM,outline=NET,width=2*S); chu(x,y,f'Tàu {i+1}',10,NET,800,'mm')
    for (x,y),t in ((quay,'Quầy'),(may,'Máy')): hop(x-20,y-16,40,32,(120,96,80),NET,4); chu(x,y,t,11,SANG,700,'mm')
    x,y=nguoi; d.ellipse(p(x-10,y-14,x+10,y+14),fill=(255,214,120),outline=NET,width=2*S); chu(x,y+22,'người chơi',11,SANG,600,'mm')
    for (bx,by,bw,bh,t) in hud: hop(bx,by,bw,bh,(40,44,92),XAM,8,1); chu(bx+bw/2,by+bh/2,t,12,XAM,600,'mm')
    def mon(n,x,y,c):
        a=Image.open(OUT+f'mon-{n}.png').convert('RGB'); k=c*S/max(a.size); a=a.resize((round(a.width*k),round(a.height*k)),Image.LANCZOS)
        im.paste(a,(round(x*S+(c*S-a.width)/2),round(y*S+(c*S-a.height)/2)))
    def svc(k,x,y,r):
        d.ellipse(p(x-r,y-r,x+r,y+r),fill=NET,outline=CAM,width=2*S); u=r*.55
        if k=='dien': d.polygon(p(x+u*.3,y-u,x-u*.6,y+u*.15,x,y+u*.15,x-u*.3,y+u,x+u*.6,y-u*.15,x,y-u*.15),fill=CAM)
        if k=='va': d.rectangle(p(x-u*.8,y-u*.8,x+u*.8,y+u*.8),outline=CAM,width=2*S); d.line(p(x+u*.3,y-u*.8,x-u*.2,y,x+u*.2,y,x-u*.3,y+u*.8),fill=CAM,width=2*S)
        if k=='doan': d.line(p(x-u,y,x-u*.4,y,x-u*.1,y-u,x+u*.3,y+u,x+u*.6,y,x+u,y),fill=CAM,width=2*S)
    def vach(x,y,w,ti,h=5):
        d.rectangle(p(x,y,x+w,y+h),fill=NET,outline=SANG,width=S); d.rectangle(p(x+1,y+1,x+1+(w-2)*ti,y+h-1),fill=DO if ti<=.25 else CAM if ti<=.5 else SANG)
    def voi(x,y): d.ellipse(p(x-8,y-8,x+8,y+8),fill=CAM,outline=NET,width=S); d.line(p(x,y-4,x,y,x+3,y+2),fill=NET,width=2*S)
    # nhãn nhỏ 52x50, đuôi chỉ vào tàu
    for i,(m,k,ti,v) in enumerate((('va','dien',.8,False),('cap','doan',.2,True))):
        x,y=tau[i]; bx=x-26; by=y+24; do=ti<=.25   # nhãn ngay dưới tàu, đuôi chỉ lên: không đụng HUD ở mép trên
        d.polygon(p(x-8,by+1,x+8,by+1,x,y+13),fill=NAVY,outline=DO if do else SANG)
        hop(bx,by,52,50,NAVY,DO if do else SANG,12,2.5 if do else 1.5); mon(m,bx+9,by+4,34); vach(bx+6,by+40,40,ti)
        svc(k,bx+52,by+2,11)
        if v: voi(bx,by+2)
        if do:
            d.ellipse(p(bx-9,by+30,bx+7,by+46),fill=DO,outline=SANG,width=S); chu(bx-1,by+38,'!',12,SANG,800,'mm')
            for dx in (-6,58): d.arc(p(bx+dx-5,by+16,bx+dx+5,by+34),90 if dx<0 else 270,270 if dx<0 else 90,fill=DO,width=2*S)
    # thẻ đủ của tàu gần người chơi
    x,y=tau[2]; bx,by=the_at; w,h=196,92
    d.polygon(p(x-14,by+2,x+4,by+2,x,y+14),fill=NAVY,outline=SANG)
    hop(bx,by,w,h,NAVY,SANG,10,2); mon('binh',bx+8,by+8,40); chu(bx+56,by+18,'Bình đẩy',15,SANG,700); vach(bx+56,by+34,w-68,.65,7); voi(bx+w-2,by+2)
    d.line(p(bx+8,by+54,bx+w-8,by+54),fill=XAM,width=S)
    svc('va',bx+22,by+73,11); chu(bx+40,by+64,'Vá vỏ',14,SANG,700); chu(bx+40,by+81,'2 điểm hở',14,XAM); chu(bx+w-10,by+64,'+20 Tally',15,CAM,800,'rm')
    assert bx>=0 and by>=0 and bx+w<=W and by+h<=H
    im.save(OUT+f'{W}.png',optimize=True)
ve(750,260,((348,36),(488,36),(512,142)),(452,150),(302,144),(280,190),
   ((60,8,92,28,'Còn 4:59'),(60,46,128,62,'Đang chế'),(60,118,100,100,'Cần'),(198,150,62,104,'Menu 1/1'),(560,14,70,28,'Tally 0'),(650,8,44,44,'II')),(548,158))
ve(667,375,((300,70),(470,70),(490,226)),(428,242),(270,208),(250,262),
   ((56,8,100,34,'Còn 5:00'),(56,50,134,120,'Đang chế'),(56,228,104,104,'Cần'),(168,268,80,100,'Menu 1/1'),(500,14,68,34,'Tally 0'),(590,8,46,46,'II')),(440,268))
