"""ART-82 vong 3: gan thu mat moi cua Viet, Niamh vao than da chot. Chay: python -X utf8 -I ghep_mat_than.py"""
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
D = "../../nhan-vat/chinh/gen/"
moi = Image.open("gen/mat-khoi-1b-1.png").convert("RGB")

def gan(ten, goc_box, xoa, diem, giu, da):
    """xoa: vung dau cu (toa do anh cat 800 px). diem: (moi, cu 800 px). giu: vung dau moi (toa do anh moi)."""
    than = Image.open(D + ten).convert("RGB")
    k = (goc_box[2] - goc_box[0]) / 800
    z = np.array([complex(*p) for p, _ in diem]); w = np.array([complex(goc_box[0] + q[0] * k, goc_box[1] + q[1] * k) for _, q in diem])
    A = np.stack([z, np.ones_like(z)], 1)
    a, b = np.linalg.lstsq(A, w, rcond=None)[0]
    m = Image.new("L", than.size, 0)
    ImageDraw.Draw(m).polygon([(goc_box[0] + x * k, goc_box[1] + y * k) for x, y in xoa], fill=255)
    ra = Image.composite(Image.new("RGB", than.size, than.getpixel((10, 10))), than, m.filter(ImageFilter.GaussianBlur(1)))
    mm = Image.new("L", moi.size, 0)
    ImageDraw.Draw(mm).polygon(giu, fill=255)
    nen = np.abs(np.array(moi).astype(int) - np.array(moi)[5, 5].astype(int)).max(2) > 9
    mm = Image.fromarray((np.array(mm) * nen).astype(np.uint8))
    ia = 1 / a
    he = (ia.real, -ia.imag, (-b * ia).real, ia.imag, ia.real, (-b * ia).imag)  # anh dich -> anh moi
    lop = moi.transform(than.size, Image.AFFINE, he, Image.BICUBIC)
    l, t = np.array(lop).astype(float), np.array(than).astype(float)
    k_ = lambda q: (int(goc_box[0] + q[0] * k), int(goc_box[1] + q[1] * k))
    lay = lambda im, c: np.median(im[c[1] - 4:c[1] + 5, c[0] - 4:c[0] + 5].reshape(-1, 3), 0)
    cu, mo_ = lay(t, k_(da[0])), lay(l, k_(da[0]))
    sac = lambda v: v / v.sum(-1, keepdims=True).clip(1)
    md = ((np.abs(sac(l) - sac(mo_)).max(2) < .04) & (l[..., 0] > 140))[..., None]
    lop = Image.fromarray(np.where(md, np.minimum(l * (cu / mo_), 255), l).astype(np.uint8))
    ra.paste(lop, (0, 0), mm.transform(than.size, Image.AFFINE, he, Image.BICUBIC))
    return than, ra

viet = gan("viet-vac-v6.png", (360, 200, 620, 460),
           [(20, 240), (170, 95), (500, 95), (545, 240), (520, 345), (470, 375), (465, 470), (290, 480), (260, 390), (150, 420), (30, 390)],
           [((368, 310), (378, 237)), ((225, 415), (243, 330)), ((455, 303), (440, 215))],
           [(0, 150), (130, 100), (600, 100), (600, 560), (480, 530), (465, 640), (480, 730), (260, 730), (235, 590), (150, 570), (0, 480)], [(370, 280)])
niamh = gan("niamh-v10-1.png", (290, 120, 550, 380),
            [(230, 10), (650, 10), (680, 300), (650, 480), (520, 540), (330, 480), (220, 350)],
            [((843, 443), (282, 322)), ((1000, 442), (443, 322)), ((925, 570), (362, 462))],
            [(640, 100), (1180, 100), (1180, 640), (1070, 660), (990, 620), (930, 655), (860, 655), (850, 798), (650, 798), (640, 500)], [(362, 300)])

f = ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf", 28)
to = Image.new("RGB", (1920, 1080), (230, 230, 230))
d = ImageDraw.Draw(to)
cot = [("Việt cũ", viet[0]), ("Việt mặt mới", viet[1]), ("Niamh cũ", niamh[0]), ("Niamh mặt mới", niamh[1])]
for i, (t, g) in enumerate(cot):
    o = g.copy(); o.thumbnail((470, 705), Image.LANCZOS)
    to.paste(o, (480 * i + 5, 5))
    box = (360, 140, 620, 470) if i < 2 else (300, 120, 540, 424)
    c = g.crop(box).resize((250, 317), Image.LANCZOS)
    to.paste(c, (480 * i + 115, 715))
    d.text((480 * i + 240, 1070), t, font=f, fill=(40, 39, 61), anchor="ms")
d.text((1910, 1070), "Ảnh AI, concept", font=ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", 14), fill=(110, 112, 125), anchor="rs")
to.save("mat-khoi-2d-thu-than.png")
