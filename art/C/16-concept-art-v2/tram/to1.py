"""Tờ 1: dáng vỏ. A, B tô đen từ khung code. C và Cinder tách bóng từ chính ảnh lên màu. python -X utf8 to1.py ember.png cinder.png"""
import sys
from chung import *
DEN, XANH = (24,24,34), (38,42,79)
def mat_na(im, nguong):  # nền là phần loang được từ mép
    a = im.filter(ImageFilter.MedianFilter(3)).copy()
    w, h = a.size
    for p in [(0,0),(w-1,0),(0,h-1),(w-1,h-1),(w//2,0),(w//2,h-1),(0,h//2),(w-1,h//2)]:
        if a.getpixel(p) != (255,0,255): ImageDraw.floodfill(a, p, (255,0,255), thresh=nguong)
    b = np.asarray(a)
    return Image.fromarray((~((b[...,0]==255)&(b[...,1]==0)&(b[...,2]==255))*255).astype("uint8"))
def vua(mask, o):  # đặt bóng đen vừa ô o = (x, y, rộng, cao)
    m = mask.crop(mask.getbbox()); k = min(o[2]/m.width, o[3]/m.height)
    m = m.resize((round(m.width*k), round(m.height*k)), Image.LANCZOS)
    im.paste(Image.new("RGB", m.size, DEN), (o[0]+(o[2]-m.width)//2, o[1]+(o[3]-m.height)//2), m)
ember, cinder = [Image.open(p).convert("RGB") for p in sys.argv[1:3]]
me, mc = mat_na(ember, 30), mat_na(cinder, 30)
im, d = to_moi("Dáng vỏ Ember và Cinder", "Cùng bộ module Seed Station, khác cách ghép. Ember còn sống quanh trung tâm, Cinder là xác nằm dài theo hành lang trục")
ngoai = lambda t: mat_na(Image.open(f"khung/{t}.png").convert("RGB"), 6)
for i, (m, ten, mo) in enumerate(((ngoai("ember-A-den"), "A. Cụm hoa", "vòm tròn, pin xòe bốn phía"), (ngoai("ember-B-den"), "B. Cột sóng", "khối cao, cột ăng-ten, pin dài"),
        (me, "C. Đuôi đẩy (đã chọn)", "ba loa động cơ, càng cảng, khớp tờ 3"), (mc, "Cinder", "xác nằm dài, module sập, pin gãy"))):
    x = 32 + i*470 + (16 if i == 3 else 0)
    vua(m, (x+10, 106, 430, 236))
    d.text((x+225, 352), ten, CAM if i == 2 else NAVY, F(21,True), anchor="ma"); d.text((x+225, 382), mo, NHAT, F(15), anchor="ma")
    if i == 2: d.rounded_rectangle((x, 98, x+450, 408), 14, outline=CAM, width=3)
d.line((1438, 110, 1438, 400), fill=(196,188,214), width=2)
def mau(src, mask, o):
    l, t, r, b = mask.getbbox(); c = src.crop((max(0,l-20), max(0,t-20), min(src.width,r+20), min(src.height,b+20)))
    k = min(o[2]/c.width, o[3]/c.height); c = c.resize((round(c.width*k), round(c.height*k)), Image.LANCZOS)
    n = Image.new("RGB", (o[2], o[3]), src.getpixel((4,4))); n.paste(c, ((o[2]-c.width)//2, (o[3]-c.height)//2)); im.paste(n, (o[0], o[1]))
d.rectangle((0,424,1179,1080), fill=ember.getpixel((4,4))); d.rectangle((1186,424,1920,1080), fill=cinder.getpixel((4,4)))
mau(ember, me, (0, 470, 1180, 566)); mau(cinder, mc, (1186, 470, 734, 566))
for x, t in ((24, "Ember, dáng C"), (1210, "Cinder")):
    d.text((x, 436), t, NEN, F(24,True))
d.text((24, 1048), "Nhận diện Ember: vòm trung tâm, ba cánh pin, chảo ăng-ten, vòng cửa khí, dải cam", (178,176,206), F(16))
d.text((1210, 1048), "Cùng module, cùng pin, cùng chảo. Không còn dải cam, đèn chỉ nháy yếu", (178,176,206), F(16))
im.save("01-dang-vo-v1.png")
