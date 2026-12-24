"""ART-54 vong 7: ban A = v4 thu cum dau 80% + den gan vao ba lo, chi bang code.
Chay: python -X utf8 -I -c "exec(open('ghep_niamh_v7.py',encoding='utf-8').read())"
"""
import numpy as np
from scipy import ndimage
from PIL import Image, ImageDraw, ImageFilter

im = Image.open("gen/niamh-ngoai-v4.png").convert("RGB")
goc = im.copy()
nen = goc.getpixel((10, 10))

def khong_nen(a):
    return np.abs(np.array(a).astype(int) - np.array(nen)).max(2) > 8

def mat_na(da_giac):
    m = Image.new("L", im.size, 0)
    ImageDraw.Draw(m).polygon(da_giac, fill=255)
    return np.array(m) > 0

def anh(m):
    return Image.fromarray((m * 255).astype(np.uint8))

# 1. vet ghep o nap ba lo phai: keo than ba lo trang len sat mep nap
a = np.array(im)
a[350:366, 611:662] = a[367:368, 611:662]
im = Image.fromarray(a)

# 2. cum mu, dau, den vuong, vong co
m_dau = mat_na([(345, 55), (600, 55), (600, 240), (560, 262), (528, 270), (525, 292), (497, 300),
                (465, 303), (430, 299), (404, 285), (399, 264), (370, 240), (345, 200)]) & khong_nen(goc)
m_dau = ndimage.binary_fill_holes(m_dau)
xoa = ndimage.binary_dilation(m_dau, iterations=6) & ~mat_na([(372, 294), (560, 294), (600, 300), (600, 400), (372, 400)])
xoa &= ~mat_na([(603, 190), (645, 190), (645, 300), (590, 300), (590, 278), (603, 278)])  # chua ang-ten va nap
im.paste(nen, mask=anh(xoa))
VIEN = (40, 24, 45)

def cong(p0, p1, p2, n=30):
    return [tuple((1-t)**2*np.array(p0) + 2*(1-t)*t*np.array(p1) + t**2*np.array(p2)) for t in np.linspace(0, 1, n)]

def ve4(hinh, hop, chi_nen=False):
    """Ve khu rang cua: phong hop len 4 lan, goi hinh(d, p), thu lai."""
    w, h = hop[2] - hop[0], hop[3] - hop[1]
    o = im.crop(hop).resize((w * 4, h * 4), Image.LANCZOS)
    hinh(ImageDraw.Draw(o), lambda ds: [((x - hop[0]) * 4, (y - hop[1]) * 4) for x, y in ds])
    o = o.resize((w, h), Image.LANCZOS)
    im.paste(o, hop[:2], anh(~khong_nen(im.crop(hop))) if chi_nen else None)

# vai: tam vai hong noi cong len chan vong co
mau_vai = goc.getpixel((404, 303))
def vai(d, p):
    tren = cong((380, 298), (402, 283), (428, 279)) + cong((428, 279), (466, 268), (506, 275)) + cong((506, 275), (535, 278), (556, 294))
    d.polygon(p(tren + [(548, 304), (390, 304)]), fill=mau_vai)
    d.line(p(tren), fill=VIEN, width=13, joint="curve")
ve4(vai, (370, 262, 566, 308))
# tra lai dau quai deo va tam vai tu goc, duoi muc vong co cu
m_q = mat_na([(372, 318), (384, 297), (398, 289), (420, 290), (404, 318)]) | mat_na([(518, 290), (545, 288), (558, 298), (558, 318), (528, 318)])
im.paste(goc, mask=anh(m_q & khong_nen(goc)))

# 3. den: xoa den cu tren vai, ve goc nap ba lo ben trai ho ra sau vai, gan den len
m_cu = mat_na([(316, 262), (385, 262), (385, 292), (345, 322), (316, 345)])
m_cu &= ~mat_na([(350, 318), (356, 308), (384, 293), (420, 283), (420, 400), (346, 400)])
im.paste(nen, mask=anh(ndimage.binary_dilation(m_cu, iterations=2) & ~mat_na([(348, 320), (355, 307), (384, 292), (420, 283), (420, 400), (344, 400)])))
def nap(d, p):
    vien = cong((385, 281), (324, 278), (321, 322)) + cong((321, 322), (320, 346), (336, 348))
    d.polygon(p(vien + [(385, 348)]), fill=goc.getpixel((622, 318)))
    d.line(p(vien + [(385, 348)]), fill=VIEN, width=13, joint="curve")
    d.ellipse(p([(322, 292), (364, 334)]), fill=(196, 190, 190), outline=VIEN, width=13)
    d.ellipse(p([(329, 299), (357, 327)]), fill=(250, 214, 150), outline=(90, 70, 80), width=10)
    d.ellipse(p([(334, 303), (349, 318)]), fill=(255, 240, 205))
ve4(nap, (312, 272, 392, 354), chi_nen=True)

# 4. dat cum dau 80%, neo chan co, to dam net
k, neo = .8, (465, 299)
hop = (340, 50, 605, 310)
dau = goc.crop(hop)
md = anh(ndimage.binary_dilation(m_dau, iterations=1)[hop[1]:hop[3], hop[0]:hop[2]]).filter(ImageFilter.GaussianBlur(1.1))
co = (round(dau.width * k), round(dau.height * k))
dau, md = dau.resize(co, Image.LANCZOS), md.resize(co, Image.LANCZOS)
day_net = dau.filter(ImageFilter.MinFilter(3))
toi = np.array(day_net.convert("L")) < 95
dau = Image.composite(Image.blend(dau, day_net, .6), dau, anh(toi))
im.paste(dau, (round(neo[0] - (neo[0] - hop[0]) * k), round(neo[1] - (neo[1] - hop[1]) * k)), md)
im.save("gen/niamh-ngoai-v7a.png")

# ban B: lay vung dau (toc) va vung hong tu anh sinh, phan con lai cua ban A
gen = Image.open("gen/niamh-ngoai-v7gen2-1.png").convert("RGB")
vung = mat_na([(312, 60), (600, 60), (600, 250), (562, 312), (375, 312), (372, 350), (312, 350)])
vung |= mat_na([(330, 525), (660, 525), (660, 930), (330, 930)])
g_ = np.array(gen).astype(int)
a_ = np.array(im).astype(int)
g_ = np.clip(g_ + (a_[10, 10] - g_[10, 10]), 0, 255)  # khop tong nen
gen = Image.fromarray(g_.astype(np.uint8))
# chi ghep o diem co hinh, nen giu nguyen cua ban A de khong lo khung chu nhat
co_hinh = ndimage.binary_dilation((np.abs(g_ - a_[10, 10]).max(2) > 8) | khong_nen(im), iterations=5)
m = anh(vung & co_hinh).filter(ImageFilter.GaussianBlur(2))
Image.composite(gen, im, m).save("gen/niamh-ngoai-v7b.png")
