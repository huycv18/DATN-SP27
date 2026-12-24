"""Tờ thao tác co-op 1920x1080 (ART-49) và PNG nền trong từng dáng ở dang/. Chạy: python -X utf8 ghep_op.py"""
import importlib.util
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

from ghep_bay import font
from ve_co_op import GOC, VONG, buong_troi, cong, day_keo, huong, ong

sys.path[:0] = [str(GOC / "driftlife/trang-thai"), str(GOC / "map-ngoai")]
from dung import luong  # noqa: E402  luồng Tether của tờ sinh vật, dùng nguyên
from nguoi_xien import keo_nhan  # noqa: E402

NEN, CHU, MO, KE = (24, 28, 72), (240, 238, 232), (168, 172, 200), (72, 78, 128)
TEN = ("keo", "chia", "ngat")
DAY, TAM, ONG = 3, 1.5, 1.45  # u: dây kéo, tầm chia Oxy, chiều dài ống (luôn dưới tầm)
# px ảnh nguồn ứng với 1 u, đo ở dáng đưa tay (Việt 733 px là 1,0 u, Niamh 740 px là 0,94 u)
PXU = {"viet": 733, "niamh": 740 / .94}
# điểm nối của ba dáng (nắm tay, hộp ngực, hông ba lô), mặt kính dáng Ngạt, gốc và góc khí đẩy của dáng kéo
NGUON = {"viet": dict(noi=((76, 506), (1004, 414), (1351, 300)), kinh=(1549, 217, 64, 69), khi=(196, 306, 62)),
         "niamh": dict(noi=((134, 482), (1062, 386), (1384, 332)), kinh=(1588, 236, 70, 76), khi=(272, 352, 62))}


def khi_day():
    """Luồng khí đẩy của dáng bay chính thức (vanh-dai/dung.py)."""
    q = importlib.util.spec_from_file_location("vanh_dai", GOC / "vanh-dai/dung.py")
    m = importlib.util.module_from_spec(q)
    q.loader.exec_module(m)
    return m.khi_day()


# mặt kính trên gen/lao-ngoai-v2-1.png: tâm, bán trục, góc nghiêng
KINH_LAO = {"viet": (491, 244, 80, 90, -14), "niamh": (1477, 238, 80, 90, -14)}


def mat_lao(im, ai):
    """Dáng lao tới: thay phần trong kính bằng lượt đã sửa cho nhìn theo hướng bay, lưu hình rời chưa có dây và khí đẩy."""
    x0, y0 = 20 + 890 * (ai == "niamh"), 118  # chỗ đặt trên khung-lao-ngoai.png
    moi = Image.open("gen/lao-ngoai-v2-1.png").convert("RGB")
    cx, cy, rx, ry, goc = KINH_LAO[ai]
    m = Image.new("L", moi.size)
    ImageDraw.Draw(m).ellipse((cx - rx, cy - ry, cx + rx, cy + ry), fill=255)
    o = (x0, y0, x0 + im.width, y0 + im.height)
    m = np.asarray(m.rotate(goc, center=(cx, cy)).filter(ImageFilter.GaussianBlur(1.5)).crop(o), float)[..., None] / 255
    a, b = np.asarray(im, float).copy(), np.asarray(moi.crop(o), float).copy()
    vien = (m[..., 0] > .02) & (m[..., 0] < .6)
    print(ai, "lệch ở viền kính", np.abs(a[..., :3] - b)[vien].mean().round(1))
    a[..., :3] = a[..., :3] * (1 - m) + b * m
    im = Image.fromarray(a.round().astype("uint8"))
    im.crop(im.getchannel("A").point(lambda v: 255 * (v > 20)).getbbox()).save(f"dang/{ai}-lao-ngoai-v2.png")
    return im


def them_khi(im, khi, x, y, goc, pxu):
    """Đặt khí đẩy sau thân, miệng vòi ở (x, y), nghiêng `goc` độ sang trái. Cỡ theo dáng bay: dài 0,32 u."""
    k = khi.resize((round(khi.width * .32 * pxu / khi.height), round(.32 * pxu)), Image.LANCZOS)
    t = Image.new("RGBA", (im.width * 2, im.height * 2))
    t.alpha_composite(k, (im.width - k.width // 2, im.height))
    t = t.rotate(-goc, Image.BICUBIC, center=(im.width, im.height))
    ra = Image.new("RGBA", im.size)
    ra.paste(t, (round(x) - im.width, round(y) - im.height))
    return Image.alpha_composite(ra, im)


def suong(a, kinh):
    """Sương lạnh bám cả nửa dưới và viền mặt kính. AI chỉ vẽ một dải trắng ngang cằm, nhìn thành bộ râu."""
    cx, cy, rx, ry = kinh
    y, x = np.mgrid[:a.shape[0], :a.shape[1]]
    r = np.hypot((x - cx) / rx, (y - cy) / ry)
    muot = lambda v: (t := np.clip(v, 0, 1)) * t * (3 - 2 * t)
    w = np.maximum(.5 * muot(((y - cy) / ry + .2) / .75), .6 * muot((r - .62) / .38) * muot(((y - cy) / ry + .75) / .5))
    w = (w * np.clip((.97 - r) / .03, 0, 1))[..., None]
    a[..., :3] = a[..., :3] * (1 - w) + np.array((190, 208, 232)) * w


def tach(ai, khi):
    """{tên dáng: (ảnh RGBA, điểm nối trong ảnh, px mỗi u)}, trái sang phải trong ảnh nguồn."""
    g = NGUON[ai]
    a = np.asarray(Image.open(f"gen/op-{ai}-v2a-1.png").convert("RGBA"), float).copy()
    keo_nhan(a, ai)
    suong(a, g["kinh"])
    nhan, n = ndimage.label(a[..., 3] > 128)
    hop = ndimage.find_objects(nhan)
    to = np.argsort(ndimage.sum_labels(np.ones_like(nhan), nhan, range(1, n + 1)))[::-1][:3] + 1
    ra = {}
    for ten, i, (nx, ny) in zip(TEN, sorted(to, key=lambda i: hop[i - 1][1].start), g["noi"]):
        b = a.copy()
        b[..., 3] *= ndimage.binary_dilation(nhan == i, iterations=2)
        y, x = hop[i - 1]
        o = (x.start - (130 if ten == "keo" else 3), y.start - 3)  # dáng kéo chừa chỗ cho khí đẩy
        im = Image.fromarray(b.round().astype("uint8")).crop((*o, x.stop + 3, y.stop + 3))
        if ten == "keo":
            im = mat_lao(im, ai)
        im.save(f"dang/{ai}-op-{ten}.png")
        if ten == "keo":
            kx, ky, goc = g["khi"]
            im = them_khi(im, khi, kx - o[0], ky - o[1], goc, PXU[ai])
        ra[ten] = im, np.array((nx - o[0], ny - o[1]), float), PXU[ai]
    return ra


def dat(to, dang, U, noi=None, tam=None):
    """Đặt một dáng ở U px mỗi u, theo điểm nối hoặc theo tâm. Trả vị trí điểm nối và tâm."""
    im, n, pxu = dang
    t = U / pxu
    v = im.resize((round(im.width * t), round(im.height * t)), Image.LANCZOS)
    o = np.array(noi) - n * t if noi is not None else np.array(tam) - np.array(v.size) / 2
    o = o.round().astype(int)
    to.alpha_composite(v, tuple(o))
    return o + n * t, o + np.array(v.size) / 2


def keo_buong(to, goc, U, nguoi):
    """Buồng ở góc trái dưới (goc là góc trên trái ảnh buồng), mỗi người một dây 3 u."""
    h, f = buong_troi(U)
    to.alpha_composite(h, tuple(goc))
    for dang, vong, g in nguoi:
        p = np.array(VONG[vong]) * f + goc
        q = p + huong(g, DAY, U)
        day_keo(to, p, q, U)
        dat(to, dang, U, noi=q)


def chia(to, cho, nhan, x, y, U, cach=TAM):
    """Người cho bên trái có tâm thân ở (x, y), người Ngạt bên phải cách `cach` u, ống dài ONG u. Trả hai hoành độ tâm thân."""
    x2 = x + cach * U
    # đo trên ảnh: hộp ngực người cho lệch phải tâm thân 0,10 u, hông ba lô người Ngạt lệch trái 0,18 u
    p, _ = dat(to, cho, U, noi=(x + .10 * U, y))
    q, _ = dat(to, nhan, U, noi=(x2 - .18 * U, y - .02 * U))
    dai = ong(to, cong(p, q, ONG * U), U)
    assert dai <= TAM, dai
    return x, x2


def vach(d, x0, x1, y, chu):
    d.line((x0, y, x1, y), fill=CHU, width=2)
    for x in (x0, x1):
        d.line((x, y - 7, x, y + 7), fill=CHU, width=2)
    d.text((x1 + 12, y), chu, font=font(18), fill=CHU, anchor="lm")


def main():
    khi = khi_day()
    v, n = tach("viet", khi), tach("niamh", khi)
    to = Image.new("RGBA", (1920, 1080), (*NEN, 255))
    troi = Image.open("../vanh-dai/canh-v1-1.png").convert("RGB").crop((0, 330, 690, 592))
    for x in range(0, 1920, 690):
        for y in (625, 795, 878):
            to.paste(troi.crop((0, 0, 690, 170)), (x, y))
    d = ImageDraw.Draw(to)
    d.text((32, 20), "Thao tác co-op", font=font(36), fill=CHU)
    d.text((1888, 32), "Ảnh AI, concept, chưa duyệt", font=font(16, False), fill=MO, anchor="ra")

    U = 136
    keo_buong(to, (20, 362), U, [(v["keo"], "giua", 45)])
    d.text((384, 280), "3 u", font=font(18), fill=CHU)
    keo_buong(to, (560, 362), U, [(v["keo"], "tren", 56), (n["keo"], "duoi", 30)])
    chu = lambda x, y, a, b="": (d.text((x, y), a, font=font(24), fill=CHU), d.text((x, y + 32), b, font=font(17, False), fill=MO))
    chu(32, 92, "Kéo buồng, một người", "Dây bện xám, móc thép, dài 3 u")
    chu(900, 556, "Kéo buồng, hai người", "Mỗi người một dây 3 u vào cùng một buồng")

    d.line((1350, 80, 1350, 618), fill=KE, width=2)
    chu(1374, 72, "Ngạt", "Còn tỉnh, còn bơi được, còn cứu được")
    dat(to, n["ngat"], 225, tam=(1500, 236))
    dat(to, v["ngat"], 225, tam=(1735, 236))
    d.line((1374, 342, 1890, 342), fill=KE, width=2)
    chu(1374, 350, "Chia Oxy", "Ống mềm nối hai bộ đồ, vệt sáng chạy về người nhận (đề xuất)")
    a, b = chia(to, v["chia"], n["ngat"], 1475, 500, 185)
    vach(d, a, b, 611, "1,5 u")

    T = 108
    d.text((32, 654), "Cỡ thật trong game: 108 px mỗi u", font=font(20), fill=CHU)
    keo_buong(to, (20, 838), T, [(v["keo"], "giua", 45)])
    keo_buong(to, (430, 838), T, [(v["keo"], "tren", 56), (n["keo"], "duoi", 30)])
    nho = lambda x, y, s: d.text((x, y), s, font=font(16, False), fill=CHU, anchor="ma")
    dat(to, n["ngat"], T, tam=(1090, 745))
    dat(to, v["ngat"], T, tam=(1090, 900))
    nho(1090, 970, "Ngạt")
    a, b = chia(to, v["chia"], n["ngat"], 1240, 735, T)
    vach(d, a, b, 800, "1,5 u")
    chia(to, v["chia"], n["ngat"], 1265, 910, T, 1.05)
    nho(1322, 980, "Đứng gần: ống chùng")
    for y, ten in ((720, "Ống chia Oxy (đề xuất)"), (830, "Dây kéo buồng"), (940, "Luồng Plasma Tether")):
        p, q = np.array((1610., y)), np.array((1610. + TAM * T, y))
        if y == 720:
            ong(to, cong(p, q - (12, 0), ONG * T), T)
        elif y == 830:
            day_keo(to, p, q, T)
        else:
            luong(to, p, q, .5)
        nho(1610 + TAM * T / 2, y + 26, ten)
    d.text((32, 1054), "Ai cũng làm được mọi thao tác", font=font(17), fill=CHU)
    d.text((1888, 1057), "Buồng, dây, ống, khí đẩy và luồng Tether ghép bằng code. Khí đẩy chỉ có khi đang kéo.", font=font(14, False), fill=MO, anchor="ra")
    to.convert("RGB").save("thao-tac-co-op.png")


if __name__ == "__main__":
    main()
