"""Tờ thao tác co-op 1920x1080 (ART-49) và PNG nền trong từng dáng ở dang/. Chạy: python -X utf8 ghep_op.py"""
import sys

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

from ghep_bay import CAM, DA, HONG, cam, da_sang, font, hong, keo, mat_xam, nap
from voi import gan
from ve_co_op import GOC, VONG, buong_troi, cong, day_keo, huong, ong

sys.path.insert(0, str(GOC / "driftlife/trang-thai"))
from dung import luong  # noqa: E402  luồng Tether của tờ sinh vật, dùng nguyên

NEN, CHU, MO, KE = (24, 28, 72), (240, 238, 232), (168, 172, 200), (72, 78, 128)
TEN = ("keo", "chia", "ngat")
DAY, TAM, ONG = 3, 1.5, 1.45  # u: dây kéo, tầm chia Oxy, chiều dài ống (luôn dưới tầm)
# px ảnh nguồn của mỗi người ứng với 1 u, đo ở dáng lơ lửng đã duyệt (Việt 480 px là 1,0 u, Niamh 494 px là 0,80 u)
PXU = {"viet": 480, "niamh": 494 / .8}
# mỗi dáng: tỉ lệ mũ so với dáng cùng kiểu đã duyệt, điểm nối (nắm tay, hộp ngực, hông ba lô), ô mặt; nap: mảng nắp ba lô AI để trắng
NGUON = {
    "viet": dict(ti=(.658, .7625, .72), noi=((112, 434), (1246, 352), (1664, 300)),
                 kinh=(1913, 221, 62, 68), mat=[(470, 165, 610, 300), (1125, 105, 1240, 215), (1850, 150, 1980, 250)], trong=[],
                 nap=[[(413, 89), (447, 77), (472, 69), (495, 65), (512, 66), (532, 75), (547, 86), (558, 101), (526, 112), (490, 127), (459, 140), (451, 122), (437, 104), (425, 95)],
                      [(1075, 47), (1105, 36), (1122, 30), (1140, 29), (1160, 34), (1177, 44), (1190, 54), (1197, 64), (1167, 75), (1142, 86), (1114, 97), (1109, 84), (1097, 65), (1085, 54)],
                      [(1772, 85), (1795, 76), (1820, 67), (1842, 63), (1862, 65), (1880, 71), (1897, 87), (1908, 104), (1882, 113), (1852, 125), (1821, 140), (1815, 122), (1802, 105), (1787, 91)]]),
    "niamh": dict(ti=(.71, .71, .71), noi=((222, 400), (1206, 286), (1692, 268)),
                  kinh=(1900, 177, 62, 65), mat=[(545, 115, 665, 240), (1100, 75, 1212, 185), (1845, 120, 1955, 235)], nap=[],
                  trong=[(602, 187, 620, 198), (634, 179, 645, 189), (1148, 133, 1167, 146), (1180, 122, 1192, 135), (1884, 170, 1902, 184), (1918, 165, 1932, 178)]),
}


def suong(a, kinh):
    """Sương lạnh bám cả nửa dưới và viền mặt kính. AI chỉ vẽ một dải trắng ngang cằm, nhìn thành bộ râu."""
    cx, cy, rx, ry = kinh
    y, x = np.mgrid[:a.shape[0], :a.shape[1]]
    r = np.hypot((x - cx) / rx, (y - cy) / ry)
    muot = lambda v: (t := np.clip(v, 0, 1)) * t * (3 - 2 * t)
    w = np.maximum(.66 * muot(((y - cy) / ry + .2) / .75), .6 * muot((r - .62) / .38) * muot(((y - cy) / ry + .75) / .5))
    w = (w * np.clip((.97 - r) / .03, 0, 1))[..., None]
    a[..., :3] = a[..., :3] * (1 - w) + np.array((190, 208, 232)) * w


def tach(ai):
    """{tên dáng: (ảnh RGBA, điểm nối trong ảnh, px mỗi u)}, trái sang phải trong ảnh nguồn."""
    g = NGUON[ai]
    a = np.asarray(Image.open(f"gen/op-{ai}-a-1.png").convert("RGBA"), float).copy()
    mau, loc = (CAM, cam) if ai == "viet" else (HONG, hong)
    nap(a, g["nap"], mau)
    mat_xam(a, g["trong"])
    a[..., :3] = keo(a[..., :3], loc(a[..., :3]) & (a[..., 3] > 200), mau)
    da_sang(a, g["mat"], DA[ai])
    suong(a, g["kinh"])
    nhan, n = ndimage.label(a[..., 3] > 60)
    hop = ndimage.find_objects(nhan)
    to = np.argsort(ndimage.sum_labels(np.ones_like(nhan), nhan, range(1, n + 1)))[::-1][:3] + 1
    ra = {}
    for ten, i, ti, (nx, ny) in zip(TEN, sorted(to, key=lambda i: hop[i - 1][1].start), g["ti"], g["noi"]):
        b = a.copy()
        b[..., 3] *= ndimage.binary_dilation(nhan == i)
        y, x = hop[i - 1]
        o = (x.start - 2, y.start - 2)
        im = Image.fromarray(b.round().astype("uint8")).crop((*o, x.stop + 2, y.stop + 2))
        dang = f"{ai}-op-{ten}"
        gan(im, dang, PXU[ai] / ti).save(f"dang/{dang}.png")
        im = gan(im, dang, PXU[ai] / ti, lua=ten == "keo")  # đang đẩy để kéo
        ra[ten] = im, np.array((nx - o[0], ny - o[1]), float), PXU[ai] / ti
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
    # đo trên ảnh: hộp ngực người cho lệch phải tâm thân 0,127 u, hông ba lô người Ngạt lệch trái 0,124 u
    p, _ = dat(to, cho, U, noi=(x + .127 * U, y))
    q, _ = dat(to, nhan, U, noi=(x2 - .124 * U, y - .02 * U))
    dai = ong(to, cong(p, q, ONG * U), U)
    assert dai <= TAM, dai
    return x, x2


def vach(d, x0, x1, y, chu):
    d.line((x0, y, x1, y), fill=CHU, width=2)
    for x in (x0, x1):
        d.line((x, y - 7, x, y + 7), fill=CHU, width=2)
    d.text((x1 + 12, y), chu, font=font(18), fill=CHU, anchor="lm")


def main():
    v, n = tach("viet"), tach("niamh")
    to = Image.new("RGBA", (1920, 1080), (*NEN, 255))
    troi = Image.open("../vanh-dai/canh-v1-1.png").convert("RGB").crop((0, 330, 690, 592))
    for x in range(0, 1920, 690):
        for y in (625, 795, 878):
            to.paste(troi.crop((0, 0, 690, 170)), (x, y))
    d = ImageDraw.Draw(to)
    d.text((32, 20), "Thao tác co-op", font=font(36), fill=CHU)
    d.text((1888, 32), "Ảnh AI, concept, GDM duyệt 2026-12-24", font=font(16, False), fill=MO, anchor="ra")

    U = 136
    keo_buong(to, (20, 362), U, [(v["keo"], "giua", 45)])
    d.text((384, 280), "3 u", font=font(18), fill=CHU)
    keo_buong(to, (560, 362), U, [(v["keo"], "tren", 56), (n["keo"], "duoi", 30)])
    chu = lambda x, y, a, b="": (d.text((x, y), a, font=font(24), fill=CHU), d.text((x, y + 32), b, font=font(17, False), fill=MO))
    chu(32, 92, "Kéo buồng, một người", "Dây bện xám, móc thép, dài 3 u")
    chu(900, 556, "Kéo buồng, hai người", "Mỗi người một dây 3 u vào cùng một buồng")

    d.line((1350, 80, 1350, 618), fill=KE, width=2)
    chu(1374, 72, "Ngạt", "Còn tỉnh, còn bơi được, còn cứu được")
    dat(to, n["ngat"], 225, tam=(1455, 232))
    dat(to, v["ngat"], 225, tam=(1640, 232))
    im = Image.open("dang/niamh-bay-5.png")
    dat(to, (im, np.zeros(2), PXU["niamh"]), 160, tam=(1822, 222))
    d.text((1822, 300), "Ngất, để so", font=font(17, False), fill=MO, anchor="ma")
    d.line((1374, 342, 1890, 342), fill=KE, width=2)
    chu(1374, 350, "Chia Oxy", "Ống mềm nối hai bộ đồ, vệt sáng chạy về người nhận (đề xuất)")
    a, b = chia(to, v["chia"], n["ngat"], 1475, 506, 185)
    vach(d, a, b, 604, "1,5 u")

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
    d.text((1888, 1057), "Buồng, dây, ống, vòi đẩy bậc 0, lửa đẩy và luồng Tether ghép bằng code. Lửa chỉ có khi đang kéo.", font=font(14, False), fill=MO, anchor="ra")
    to.convert("RGB").save("thao-tac-co-op.png")


if __name__ == "__main__":
    main()
