# Wireframe thẻ cảng gọn trên điện thoại (GD-190). Sơ đồ, px màn thật, vẽ 2x. Chạy ở projects/game-moi: python -X utf8 -I ux/ve-cang-gon.py
# Chỗ nút theo ui/cham.mjs, riêng màn cao dưới 300 thì nút việc và Từ chối hạ xuống. Script tự kiểm không khối nào đè nhau.
from PIL import Image, ImageDraw, ImageFont
NEN=(24,26,52); SAN=(70,70,104); NAVY=(27,32,80); SANG=(234,241,255); NET=(12,15,44); CAM=(242,110,35); DO=(226,72,60); XAM=(150,152,180); MUC=(30,33,70); GIAY=(243,240,233); S=2
OUT='ux/wireframe-png/cang-gon/'
def f(c,d=600):
    x=ImageFont.truetype('greybox-web/phong/montserrat.woff',c*S); x.set_variation_by_axes([d]); return x
def ve(W,H,tai,tau,nguoi,quay,may,hud,the_at,hint):
    im=Image.new('RGB',(W*S,H*S),NEN); d=ImageDraw.Draw(im); khoi={}
    mr=max(32,tai); mb=16
    p=lambda *a:[v*S for v in a]
    def chu(x,y,t,c=14,m=SANG,dam=600,neo='lm'): d.text(p(x,y),t,font=f(c,dam),fill=m,anchor=neo)
    def hop(x,y,w,h,mau=NAVY,vien=SANG,r=12,day=1.5,ten=None):
        d.rounded_rectangle(p(x,y,x+w,y+h),r*S,fill=mau,outline=vien,width=round(day*S))
        if ten: khoi[ten]=(x,y,x+w,y+h)
    cx=W*.52; cy=H*.56; d.polygon(p(cx,H*.08,W*.86,cy,cx,H*.99,W*.2,cy),fill=SAN,outline=SANG)
    if tai:   # tai thỏ và phần lề an toàn hai bên
        for x0 in (0,W-tai):
            for k in range(0,H+tai,10): d.line(p(x0,k,x0+tai,k-tai),fill=(58,44,70),width=S)
        hop(2,H/2-60,30,120,(0,0,0),(0,0,0),15)
    for i,(x,y) in enumerate(tau):
        hop(x-30,y-13,60,26,XAM,NET,13,2,f'tàu {i+1}'); chu(x,y,f'Tàu {i+1}',10,NET,800,'mm')
    for (x,y),t in ((quay,'Quầy'),(may,'Máy')): hop(x-20,y-16,40,32,(120,96,80),NET,4,ten=t); chu(x,y,t,11,SANG,700,'mm')
    x,y=nguoi; d.ellipse(p(x-10,y-14,x+10,y+14),fill=(255,214,120),outline=NET,width=2*S); khoi['người chơi']=(x-10,y-14,x+10,y+14)
    for (bx,by,bw,bh,t) in hud: hop(bx,by,bw,bh,(40,44,92),XAM,8,1,t); chu(bx+bw/2,by+bh/2,t,12,XAM,600,'mm')
    # nút bên phải, cỡ thật
    thap=H<300; vb=mb+(68 if thap else 143); tb=vb+60
    for t,y0,mau,m in (('Nạp',H-vb-52,CAM,MUC),('Từ chối',H-tb-52,NAVY,SANG)):
        x0=W-mr-4-128; hop(x0,y0,128,52,mau,SANG,22,2,t); chu(x0+64,y0+26,t,16,m,800,'mm')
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
    def duoi(x0,y0,x1,y1,tx,ty,vien):   # đuôi kiểu bong bóng Tikko: tam giác nối liền thân
        d.polygon(p(x0,y0,x1,y1,tx,ty),fill=NAVY,outline=vien,width=S); d.line(p(x0,y0,x1,y1),fill=NAVY,width=3*S)
    for i,(m,k,ti,v) in enumerate((('va','dien',.8,False),('cap','doan',.2,True))):
        x,y=tau[i]; bx=x-26; by=y+24; do=ti<=.25; vien=DO if do else SANG
        hop(bx,by,52,50,NAVY,vien,12,2.5 if do else 1.5,f'nhãn {i+1}'); duoi(x-7,by+1,x+7,by+1,x,y+13,vien); mon(m,bx+9,by+4,34); vach(bx+6,by+40,40,ti)
        svc(k,bx+52,by+2,11)
        if v: voi(bx,by+2)
        if do:
            d.ellipse(p(bx-9,by+30,bx+7,by+46),fill=DO,outline=SANG,width=S); chu(bx-1,by+38,'!',12,SANG,800,'mm')
            for dx in (-6,58): d.arc(p(bx+dx-5,by+16,bx+dx+5,by+34),90 if dx<0 else 270,270 if dx<0 else 90,fill=DO,width=2*S)
    # thẻ đủ của tàu trong tầm, 200 x 64
    x,y=tau[2]; bx,by=the_at; w,h=200,64
    hop(bx,by,w,h,NAVY,SANG,12,2,'thẻ đủ')
    if by>y: duoi(bx+w-34,by+1,bx+w-18,by+1,x-8,y+13,SANG)
    else: duoi(bx+w-18,by+h-1,bx+w-4,by+h-1,x-12,y-10,SANG)
    mon('binh',bx+6,by+5,32); svc('va',bx+22,by+50,10); voi(bx,by+2)
    chu(bx+44,by+14,'Bình đẩy',14,SANG,700); chu(bx+w-8,by+14,'+20 Tally',14,CAM,800,'rm'); vach(bx+44,by+27,w-52,.65,7); chu(bx+44,by+49,'Vá vỏ, 2 điểm hở',14,SANG)
    # hàng Menu còn lại sát đáy, sau cần trái
    mx=hud_can=max(b[0]+b[2] for b in hud if b[4]=='Cần')+8
    hop(mx,H-34,216,28,NAVY,XAM,10,1,'hàng Menu')
    for i,m in enumerate(('va','cap','binh')): mon(m,mx+6+i*70,H-32,24); chu(mx+34+i*70,H-20,'1/1',14,SANG,700)
    hx,hy,hw,hh,dong=hint; hop(hx,hy,hw,hh,NAVY,SANG,6,1,'hướng dẫn')
    for i,t in enumerate(dong): chu(hx+hw/2,hy+hh/2+(i-(len(dong)-1)/2)*16,t,13,SANG,600,'mm')
    # tự kiểm: không khối nào đè nhau (hai khung HUD vẽ sẵn cũng tính), nhãn, thẻ và nút nằm trong lề an toàn
    ten=list(khoi)
    for i,a in enumerate(ten):
        A=khoi[a]
        assert A[0]>=tai and A[2]<=W-tai and A[1]>=0 and A[3]<=H,(W,'ra ngoài vùng an toàn',a,A)
        for b in ten[i+1:]:
            if a.startswith('tàu') and b in ('Nạp','Từ chối'): continue   # tàu là vật trong cảnh, nút nằm trên cảnh là được
            B=khoi[b]; assert not (A[0]<B[2] and B[0]<A[2] and A[1]<B[3] and B[1]<A[3]),(W,a,b,A,B)
    im.save(OUT+f'{W}.png',optimize=True)
ve(750,260,47,((348,30),(488,30),(512,138)),(466,132),(302,142),(280,186),
   ((60,8,92,28,'Còn 4:59'),(60,44,128,62,'Đang chế'),(60,116,100,100,'Cần'),(560,14,70,28,'Tally 0'),(656,8,44,44,'II')),
   (342,158),(392,226,311,28,['Giữ nút Nạp, thả khi thanh vào vùng sáng']))
ve(667,375,0,((300,70),(470,70),(490,226)),(428,240),(236,206),(208,250),
   ((56,8,100,34,'Còn 5:00'),(56,50,134,120,'Đang chế'),(56,228,104,104,'Cần'),(500,14,68,34,'Tally 0'),(590,8,46,46,'II')),
   (300,264),(392,337,243,34,['Giữ nút Nạp, thả khi thanh','vào vùng sáng']))
print('không đè nhau ở 750 và 667')
