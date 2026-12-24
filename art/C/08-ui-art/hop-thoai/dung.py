"""Man tro chuyen voi Ingrid o Xuong, UI-53 (ART-86). python -X utf8 -I dung.py  -> thoai-v1.png, thoai-trang-thai.png
Chang 2: dung.py <nen.png> [dau-mieng-he.png]  -> nen-xuong-iso.png, thoai-v2.png (cau VO_ING_06)"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

O = Path(__file__).resolve().parent
sys.path.insert(0, str(O.parent / "menu-chinh"))
sys.dont_write_bytecode = True
from dung import CAM, DEM, NGA, VIEN, font, sang, tuong_phan  # noqa: E402

C = O.parents[1] / "16-concept-art-v2"
W, H = 1920, 1080
MUC_CHU, XANH = (28, 33, 66), (52, 86, 140)
CAU = {"VO_ING_07": ("Bo mạch này cháy quá nửa. Thôi, đưa hết đây.", "Xong", "buc"),
       "VO_ING_01": ("Đừng cảm ơn. Đưa tôi cái cờ lê.", "Tiếp", "thuong"),
       "VO_ING_06": ("Xưởng hỏng. Mang mảnh vỏ, quặng, cáp và bo mạch về đây.", "Xong", "thuong")}


def ingrid(mat, mieng=None):
    """Than mat moi (hinh trai), mat Buc lay tu dau bieu cam co lon. Tra ve RGBA cung he toa do voi anh than."""
    a = np.array(Image.open(C / "nguoi/chinh/than-mat-moi-ingrid.png").convert("RGB"))[:, :800].astype(float)
    if mat == "buc":
        dau = Image.open(C / "nguoi/chinh/gen/v5/ra-bc-ingrid-1.png").convert("RGB").crop((512, 0, 1024, 512))
        # hai trong kinh: dau bieu cam -> than (phep dong dang tren so phuc)
        p, q = (complex(222.7, 214.4), complex(334.1, 192)), (complex(357.5, 246.25), complex(400, 240))
        k = (q[1] - q[0]) / (p[1] - p[0])
        t = q[0] - k * p[0]
        ik, it = 1 / k, -t / k
        d = dau.transform((a.shape[1], a.shape[0]), Image.AFFINE, (ik.real, -ik.imag, it.real, ik.imag, ik.real, it.imag), Image.BICUBIC)
        d = np.array(d).astype(float)
        m = Image.new("L", (a.shape[1], a.shape[0]))
        ImageDraw.Draw(m).polygon([(358, 270), (371, 263), (388, 265), (408, 258), (416, 270), (417, 295), (412, 315), (397, 330), (376, 326), (362, 308), (356, 288)], fill=255)
        m = np.array(m.filter(ImageFilter.GaussianBlur(2.2)), float)[..., None] / 255
        vanh = (m[..., 0] > .05) & (m[..., 0] < .6) & (a[..., 0] > 170) & (d[..., 0] > 170)  # chi so tren da
        d += np.median(a[vanh] - d[vanh], axis=0)
        a = a * (1 - m) + d.clip(0, 255) * m
    if mieng:  # anh sinh tu gen/ref-dau.png, chi lay vung mieng
        d = np.array(Image.open(mieng).convert("RGB").resize((250, 250), Image.LANCZOS)).astype(float)
        m = Image.new("L", (250, 250))
        ImageDraw.Draw(m).ellipse((142, 150, 180, 174), fill=255)
        m = np.array(m.filter(ImageFilter.GaussianBlur(2)), float)[..., None] / 255
        a[150:400, 240:490] = a[150:400, 240:490] * (1 - m) + d * m
    nen = a[5, 5]
    lech = np.abs(a - nen).max(2)
    lo, n = ndimage.label(lech < 7)
    vien = set(np.r_[lo[0], lo[-1], lo[:, 0], lo[:, -1]])
    idx = np.arange(1, n + 1)
    co, tb = ndimage.sum(np.ones_like(lech), lo, idx), ndimage.mean(lech, lo, idx)
    bo = [i for i, c, v in zip(idx, co, tb) if i in vien or (c > 120 and v < 2.5)]  # ke ca khe ho kin giua tay va than
    mn = ~np.isin(lo, bo)
    ho, _ = ndimage.label(lech < 14)  # khe nen giua tay trai va tap de, hoi sang hon goc anh
    khe = ndimage.binary_dilation(ho == ho[525, 548], iterations=3) & (lech < 150)
    a[khe] = (36, 38, 72)  # to thanh bong toi, de thung se lo mep hop thoai
    lo, n = ndimage.label(mn)
    mn = lo == 1 + np.argmax(ndimage.sum(mn, lo, range(1, n + 1)))
    mn &= ~(mn & ~ndimage.binary_erosion(mn, iterations=3) & (lech < 75))  # bo vien sang cua nen cu
    al = Image.fromarray(ndimage.binary_erosion(mn).astype(np.uint8) * 255).filter(ImageFilter.GaussianBlur(.7))
    im = Image.fromarray(a.clip(0, 255).astype(np.uint8)).convert("RGBA")
    im.putalpha(al)
    return im


def vat_xuong():
    """Cum do xuong tu boi canh roi, bo mat troi va thanh pho nen nhat."""
    a = np.array(Image.open(C / "boi-canh-roi/3-xuong-canh-tay-may-trong.png").convert("RGBA")).astype(int)
    r, g, b, al = a.transpose(2, 0, 1)
    nhat = (al < 128) | ((r > 195) & (b > 180)) | ((r > 225) & (g > 170) & (b > 140))
    lo, _ = ndimage.label(nhat)
    bo = np.isin(lo, np.unique(lo[al < 128]))
    mn = ndimage.binary_opening(~bo, iterations=1)
    lo, n = ndimage.label(mn)
    mn = lo == 1 + np.argmax(ndimage.sum(mn, lo, range(1, n + 1)))
    a[..., 3] = mn * 255
    im = Image.fromarray(a.astype(np.uint8))
    return im.crop(im.getbbox())


def nen_tam():
    to = Image.new("RGB", (W, H), (30, 31, 70))
    d = ImageDraw.Draw(to)
    for x in range(0, W, 240):
        d.rounded_rectangle((x + 8, 40, x + 232, 700), 12, fill=(40, 40, 84), outline=(18, 19, 50), width=4)
        d.line((x + 34, 96, x + 206, 96), fill=(26, 27, 64), width=6)
    d.rectangle((0, 730, W, H), fill=(52, 50, 92))
    d.line((0, 730, W, 730), fill=VIEN, width=8)
    for x in range(-200, W + 400, 200):
        d.line((x, 734, x - 260, H), fill=(38, 37, 76), width=4)
    # vach nut
    for ds in ([(250, 40), (290, 150), (262, 220), (330, 330), (312, 420)], [(290, 150), (360, 196), (380, 260)], [(1620, 40), (1580, 130), (1640, 215), (1610, 300)], [(1640, 215), (1712, 262)]):
        d.line(ds, fill=VIEN, width=7, joint="curve")
    # tu bung: canh cua treo lech
    d.rounded_rectangle((1590, 350, 1800, 730), 10, fill=(62, 62, 110), outline=VIEN, width=5)
    d.rectangle((1606, 366, 1784, 714), fill=(16, 17, 46))
    for y in (470, 590):
        d.rectangle((1606, y, 1784, y + 12), fill=(74, 72, 118))
    d.polygon([(1784, 372), (1892, 420), (1868, 760), (1772, 714)], fill=(70, 70, 120), outline=VIEN, width=5)
    for x, y, g in ((1650, 444, 0), (1700, 690, 1), (1540, 800, 0), (330, 772, 1)):  # manh vung
        d.polygon([(x, y), (x + 44, y - 18 - 10 * g), (x + 62, y + 6), (x + 18, y + 16)], fill=(92, 88, 130), outline=VIEN)
    for x0, x1, y in ((60, 420, 150), (1380, 1560, 250)):  # day dien thong xuong
        d.arc((x0, -y, x1, y), 0, 180, fill=VIEN, width=10)
    v = vat_xuong()
    v = v.resize((round(v.width * 720 / v.height), 720), Image.LANCZOS)
    al = v.getchannel("A")
    v = Image.blend(v.convert("RGB"), Image.new("RGB", v.size, (26, 28, 70)), .34)
    to.paste(v, (1060 - v.width // 2, 76), al)
    for x, y in ((150, 250), (1500, 180), (1830, 330)):  # den cam yeu
        to = sang(to, x, y + 20, 150, 130, (150, 72, 20), .5)
        d = ImageDraw.Draw(to)
        d.rounded_rectangle((x - 30, y - 12, x + 30, y + 12), 6, fill=(232, 130, 52), outline=VIEN, width=4)
    return to


def man(nen, ma, mieng=None):
    cau, nut, mat = CAU[ma]
    to = nen.copy()
    yy = np.arange(H)[:, None, None]
    k = np.clip((yy - H * .65) / (H * .35), 0, 1) * .8
    a = np.asarray(to).astype(float)
    to = Image.fromarray((a * (1 - k) + np.array(VIEN) * k).astype(np.uint8))
    d = ImageDraw.Draw(to)
    d.rounded_rectangle((446, 800, 1868, 1042), 22, fill=VIEN)  # bong
    d.rounded_rectangle((440, 790, 1862, 1032), 22, fill=NGA, outline=VIEN, width=5)
    for y in (806, 1016):  # duong may
        for x in range(470, 1830, 26):
            d.line((x, y, x + 13, y), fill=(178, 170, 156), width=2)
    for i in range(4):  # vach cuu ho o mep phai
        d.polygon([(1784 + i * 18, 794), (1794 + i * 18, 794), (1774 + i * 18, 822), (1764 + i * 18, 822)], fill=CAM)
    for x, y in ((462, 826), (462, 996)):  # oc
        d.ellipse((x - 6, y - 6, x + 6, y + 6), fill=(196, 190, 178), outline=MUC_CHU, width=2)
    im = ingrid(mat, mieng)
    x, y = 265 - 375, 420 - 95  # tam dau ve x 265, dinh co le ve y 420, giu nguyen co anh goc
    to.paste(im, (x, y), im)
    d = ImageDraw.Draw(to)
    d.rounded_rectangle((630, 762, 950, 814), 12, fill=XANH, outline=VIEN, width=4)
    d.text((790, 788), "Ingrid", font=font(30, "SemiBold"), fill=NGA, anchor="mm")
    f = font(32)
    assert d.textlength(cau, font=f) <= 1150, cau
    d.text((630, 878), cau, font=f, fill=MUC_CHU, anchor="lm")
    d.rounded_rectangle((1380, 966, 1434, 998), 7, fill=MUC_CHU)
    d.text((1407, 982), "Esc", font=font(20, "Bold"), fill=NGA, anchor="mm")
    d.text((1448, 982), "Bỏ qua", font=font(22), fill=MUC_CHU, anchor="lm")
    d.rounded_rectangle((1620, 952, 1832, 1012), 12, fill=CAM, outline=VIEN, width=4)
    d.text((1726, 982), nut, font=font(28, "SemiBold"), fill=DEM, anchor="mm")
    return to


if __name__ == "__main__":
    tp = [float(max(tuong_phan(*c), 1 / tuong_phan(*c))) for c in ((MUC_CHU, NGA), (NGA, XANH), (DEM, CAM))]
    print("tuong phan cau, the ten, nut:", [round(v, 1) for v in tp])
    assert min(tp) >= 4.5
    if len(sys.argv) > 1:
        nen = Image.open(sys.argv[1]).convert("RGB")
        k = max(W / nen.width, H / nen.height)
        nen = nen.resize((round(nen.width * k), round(nen.height * k)), Image.LANCZOS)
        nen = nen.crop(((nen.width - W) // 2, (nen.height - H) // 2, (nen.width + W) // 2, (nen.height + H) // 2))
        nen.save(O / "nen-xuong-iso.png")
        man(nen, "VO_ING_06", sys.argv[2] if len(sys.argv) > 2 else None).save(O / "thoai-v2.png")
    else:
        nen = nen_tam()
        man(nen, "VO_ING_07").save(O / "thoai-v1-sua.png")
        to = Image.new("RGB", (W, 590), (58, 60, 82))
        d = ImageDraw.Draw(to)
        for i, (ma, ten) in enumerate((("VO_ING_01", "Nút Tiếp, mặt Bình thường"), ("VO_ING_06", "Câu dài, nút Xong"))):
            x = 12 + i * 954
            d.text((x, 30), f"{ma}: {ten}", font=font(24, "SemiBold"), fill=NGA, anchor="lm")
            to.paste(man(nen, ma).resize((942, 530), Image.LANCZOS), (x, 56))
        to.save(O / "thoai-trang-thai-sua.png")
