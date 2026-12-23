"""Ghép Việt và Niamh (hình đã chốt) vào SF2, SF3 cùng một chỗ đứng. python -X utf8 ghep.py sf2|sf3 nen.png ra.png"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
from canh import man, HERE
sys.path.insert(0, str(HERE.parent / "tram"))
from chung import F
loai, nen, ra = sys.argv[1:4]
im = Image.open(nen).convert("RGB").resize((1920,1080), Image.LANCZOS)
# chỉ chỉnh màu theo ánh sáng cảnh, không vẽ lại: (độ sáng, nhân màu R G B)
sang, mau = {"sf2": (.80, (.90,.93,1.08)), "sf3": (1.0, (1.03,.99,.95))}[loai]
for ten, s, t, cao in (("viet", -.9, 3.0, 140), ("niamh", .45, 3.2, 112)):
    a = Image.open(HERE/"khung"/f"{ten}.png"); a = a.resize((round(a.width*cao/a.height), cao), Image.LANCZOS)
    rgb = ImageEnhance.Brightness(a.convert("RGB")).enhance(sang)
    rgb = Image.fromarray(np.clip(np.asarray(rgb, float)*mau, 0, 255).astype("uint8"))
    x, y = man(s, t)
    bong = Image.new("L", im.size, 0); ImageDraw.Draw(bong).ellipse((x-cao*.24, y-cao*.07, x+cao*.34, y+cao*.07), fill=120 if loai == "sf2" else 90)
    im.paste((20,22,48), (0,0), bong.filter(ImageFilter.GaussianBlur(3)))
    goc = (round(x-a.width/2), round(y-a.height+3))
    # tách đầu khỏi sàn: viền ấm quanh tóc và vai, đậm ở phía đèn (trên trái), tắt dần xuống ngực
    cot = np.nonzero(np.asarray(a.getchannel("A"))[:round(cao*.09)] > 128)[1]; dx, dy = goc[0]+cot.mean(), goc[1]+cao*.07
    toi = Image.new("L", im.size, 0); ImageDraw.Draw(toi).ellipse((dx-22, dy-20, dx+22, dy+20), fill=130)
    im.paste((20,22,48), (0,0), toi.filter(ImageFilter.GaussianBlur(8)))  # sàn sau đầu tối nhẹ
    le = 4; al = Image.new("L", (a.width+2*le, a.height+2*le), 0); al.paste(a.getchannel("A"), (le, le))
    ria = np.clip(np.asarray(al.filter(ImageFilter.MaxFilter(7)), float) - np.asarray(al, float), 0, 255)
    yy, xx = np.mgrid[0:al.height, 0:al.width]
    he = np.clip((.42 - yy/al.height)/.18, 0, 1) * (1 - .35*xx/al.width) * .5
    vien = Image.fromarray((ria*he).astype("uint8")).filter(ImageFilter.GaussianBlur(.6))
    im.paste((255,214,150), (goc[0]-le, goc[1]-le), vien)
    # đầu sáng thêm một nấc để mặt đọc được
    dau = np.clip((.16 - np.mgrid[0:a.height, 0:a.width][0]/a.height)/.04, 0, 1)[..., None]
    rgb = Image.fromarray(np.clip(np.asarray(rgb, float)*(1+.28*dau), 0, 255).astype("uint8"))
    im.paste(rgb, goc, a.getchannel("A"))
d = ImageDraw.Draw(im)
d.rounded_rectangle((1540, 1028, 1908, 1070), 8, fill=(24,26,54))
d.text((1724, 1049), "Ảnh AI, concept, duyệt 2026-12-24", (250,247,240), F(21), anchor="mm")
im.save(ra)
