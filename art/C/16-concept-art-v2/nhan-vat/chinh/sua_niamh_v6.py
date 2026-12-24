"""ART-54 vong 6: thu mu + dau 0,87 quanh co, lay mau hong / than tu v10, dam net; ghep hai to.
Chay: OPENBLAS_NUM_THREADS=1 python -X utf8 -I -c "exec(open('sua_niamh_v6.py',encoding='utf-8').read())"
"""
import sys
import numpy as np
from scipy import ndimage
from PIL import Image, ImageDraw
sys.dont_write_bytecode = True
sys.path[:0] = ["../../../05-nhan-vat/style-citizen-sleeper"]
from ghep_to import CHU, NEN, font
s = open("ghep_niamh_v3.py", encoding="utf-8").read()
exec(s[s.index("def tach(tep):"):s.index('GOC = ("Trước"')])

def vung(a):
    r, g, b = (a[..., i] for i in range(3))
    tong = r + g + b
    return (r - g > 60) & (b - g > 20), (abs(r - g) < 22) & (abs(b - g) < 30) & (tong > 140) & (tong < 330)

v10 = np.array(Image.open("gen/niamh-v10-1.png").convert("RGB")).astype(int)
a = np.array(Image.open("gen/niamh-ngoai-v6c-1.png").convert("RGB")).astype(int)
for m, mv in zip(vung(a), vung(v10)):
    lech = np.median(v10[mv], 0) - np.median(a[m], 0)
    print("lech mau", lech)
    a[m] += lech.astype(int)
a = a.clip(0, 255)
toi = a.sum(2) < 420  # net va mang toi: keo dam them
a[toi] = (a[toi] * .85).astype(int)
im = Image.fromarray(a.astype(np.uint8))

# thu mu + dau: cat phan tren vong co, thu quanh diem giua co
nen = tuple(int(v) for v in a[5, 5])
hop, neo, k = (325, 85, 580, 293), (457, 293), .87
dau = im.crop(hop)
d0 = np.array(dau).astype(int)
mat_na = ndimage.binary_fill_holes(np.abs(d0 - np.array(nen)).max(2) > 8)
im.paste(nen, hop, Image.fromarray((mat_na * 255).astype(np.uint8)))
co_lai = (round(dau.width * k), round(dau.height * k))
im.paste(dau.resize(co_lai, Image.LANCZOS),
         (round(neo[0] - (neo[0] - hop[0]) * k), round(neo[1] - (neo[1] - hop[1]) * k)),
         Image.fromarray((mat_na * 255).astype(np.uint8)).resize(co_lai, Image.LANCZOS))
# dau day duoi: lap ong kep va moc tron de day khong cut
duoi = im.crop((120, 1125, 200, 1195)).resize((320, 280), Image.LANCZOS)
d4 = ImageDraw.Draw(duoi)
def g(x, y):
    return ((x - 120) * 4, (y - 1125) * 4)
d4.line([g(151, 1139), g(155, 1155)], fill=(45, 30, 45), width=58)
d4.line([g(151.4, 1140), g(154.6, 1154)], fill=(150, 145, 150), width=42)
d4.ellipse((*g(146, 1153), *g(168, 1181)), outline=(45, 30, 45), width=34)
d4.ellipse((*g(147.5, 1154.5), *g(166.5, 1179.5)), outline=(160, 155, 160), width=20)
im.paste(duoi.resize((80, 70), Image.LANCZOS), (120, 1125))
im.save("gen/niamh-ngoai-v6.png")

to = Image.new("RGB", (1920, 1080), NEN)
d = ImageDraw.Draw(to)
d.text((40, 30), "NIAMH, dáng chính", font=font(34), fill=(214, 48, 155))
for tep, x, ten, hop_mat in (("gen/niamh-v10-1.png", 620, "Trong trạm (v10)", (310, 120, 510, 320)),
                             ("gen/niamh-ngoai-v6.png", 1300, "Ngoài trạm (v6)", (357, 105, 557, 305))):
    o = tach(tep)
    o = o.resize((round(o.width * 660 / o.height), 660), Image.LANCZOS)
    to.paste(o, (x - o.width // 2, 40), o)
    to.paste(Image.open(tep).convert("RGB").crop(hop_mat).resize((320, 320), Image.LANCZOS), (x - 160, 718))
    d.rectangle((x - 160, 718, x + 159, 1037), outline=(196, 198, 206))
    d.text((x, 1044), ten, font=font(20), fill=CHU, anchor="ma")
d.text((1900, 1055), "Ảnh AI, concept", font=font(14, False), fill=(110, 112, 125), anchor="ra")
to.save("so-niamh-dang-chinh-v2.png")

# hai nguoi: chieu dai than duoi thang tren anh nguon, Viet ~1329 px, Niamh ~1340 px, ti le 0,94
g = open("ghep_ngoai.py", encoding="utf-8").read()
exec(g[g.index("def tach(p):"):g.index("(viet, nen)")].replace("def tach(p)", "def tach_ngoai(p)"), globals())
(viet, _), (niamh, _) = tach_ngoai("gen/viet-ngoai-v3.png"), tach_ngoai("gen/niamh-ngoai-v6.png")
def gon(o):
    # bo cac hat nen le loi (nen hinh Viet bi lom dom sau khi chinh mau) truoc khi do khung
    m = np.array(o.getchannel("A")) > 0
    lo, n = ndimage.label(m)
    co_ = ndimage.sum(m, lo, range(1, n + 1))
    giu = np.isin(lo, [i + 1 for i, c in enumerate(co_) if c > 1500])
    o.putalpha(Image.fromarray((giu * 255).astype(np.uint8)))
    return o.crop(o.getchannel("A").getbbox())
viet, niamh = gon(viet), gon(niamh)
print("khung nguon", viet.height, niamh.height)
sv = 940 / viet.height
sn = .94 * 1329 * sv / 1340
def co(o, t):
    return o.resize((round(o.width * t), round(o.height * t)), Image.LANCZOS)
a_, b_ = co(viet, sv), co(niamh, sn)
print("cao khung", a_.height, b_.height)
s2 = Image.open("gen/viet-ngoai-v3.png").convert("RGB").getpixel((5, 5))
to = Image.new("RGBA", (1920, 1080), s2 + (255,))
dai = 380
kho = (1920 - dai - a_.width - b_.width) // 3
day = (1080 + a_.height) // 2
to.alpha_composite(a_, (kho, day - a_.height))
to.alpha_composite(b_, (2 * kho + a_.width, day - b_.height))
toi_ = Image.new("RGBA", (dai, 1080), (22, 24, 40, 255))
a_, b_ = co(viet, sv * 108 / 940), co(niamh, sn * 108 / 940)
x = (dai - a_.width - b_.width - 40) // 2
toi_.alpha_composite(a_, (x, 486))
toi_.alpha_composite(b_, (x + a_.width + 40, 486 + a_.height - b_.height))
to.alpha_composite(toi_, (1920 - dai, 0))
to.convert("RGB").save("do-ngoai-hai-nguoi-v5.png")
