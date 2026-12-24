"""Bản 2: lúc thường lấy màu của tờ 1, lúc tấn công lấy dáng và màu của tờ 2. Chỉ ghép bằng code.
python -X utf8 dang_v2.py  ->  dang-bon-loai-v2.png, v2/*.png"""
import importlib.util
from pathlib import Path

import numpy as np
from PIL import Image, ImageColor, ImageDraw
from scipy import ndimage

C = Path(__file__).resolve().parent
G = C.parent
spec = importlib.util.spec_from_file_location("dl", G / "dung.py")
DL = importlib.util.module_from_spec(spec)
spec.loader.exec_module(DL)  # hàm màu và dựng hình của tờ 1, tờ 2
f, MUC, MO, NEN = DL.f, DL.MUC, DL.MO, DL.NEN


def mat(im, got=0):
    """Tách nền: giữ mép mềm sẵn có của ảnh, bỏ quầng mờ và đốm rời. got > 0: gọt thêm tua sáng đặc ngoài nét mực."""
    a = np.array(im.convert("RGBA"))
    al = np.clip((a[..., 3].astype(float) - 60) * 255 / 175, 0, 255)
    m = al > 128
    sang = a[..., :3] @ [.299, .587, .114] > 95
    for _ in range(got):
        m[m & ~ndimage.binary_erosion(m) & sang] = False
    lab, _ = ndimage.label(m)
    dem = np.bincount(lab.ravel())
    dem[0] = 0
    m = np.isin(lab, np.flatnonzero(dem > 1500))
    if got:
        al = ndimage.gaussian_filter(ndimage.binary_opening(m).astype(float), .9) * 255
    else:
        al = al * ndimage.binary_dilation(m, iterations=3)
    a[..., 3] = al.astype(np.uint8)
    out = Image.fromarray(a)
    return out.crop(out.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox())


XANH_TIM = "#B066FF"  # phóng điện, hơn #8070FF khi thử ở thu_mau.py
VANG_O_DEN = ((180, 382, 258, 420), (370, 420, 408, 460), (384, 474, 414, 512), (366, 527, 402, 568),
              (738, 408, 815, 436), (940, 447, 985, 478), (1004, 450, 1048, 478), (1069, 446, 1110, 474))  # đèn nhỏ của Sting Krill


def hsv(im):
    return np.array(im.convert("RGB").convert("HSV"), np.float32)


def doi_mau(im, tu, dich, khung, chua=(), nang=1.0):
    """Đổi vùng vàng hoặc đỏ trong khung sang màu dich, giữ khối sáng tối. chua: các ô giữ nguyên."""
    a = hsv(im)
    h, s, v = a[..., 0], a[..., 1], a[..., 2]
    w = np.clip((s - 55) / 35, 0, 1) * (((h >= 10) & (h <= 62)) if tu == "vang" else ((h >= 205) | (h <= 20)))
    trong = np.zeros(w.shape)
    trong[khung[1]:khung[3], khung[0]:khung[2]] = 1
    for x0, y0, x1, y1 in chua:
        trong[y0:y1, x0:x1] = 0
    w = w * trong
    d = np.array(Image.new("RGB", (1, 1), dich).convert("HSV"), np.float32)[0, 0]
    loi = (w > .9) & (np.array(im.getchannel("A")) > 200)
    moi = np.stack([np.full(h.shape, d[0]), s * d[1] / np.median(s[loi]), v * nang * min(1, d[2] / np.percentile(v[loi], 99))], -1).clip(0, 255)
    rgb = np.array(im.convert("RGB"), np.float32)
    rgb_moi = np.array(Image.fromarray(moi.astype(np.uint8), "HSV").convert("RGB"), np.float32)
    out = Image.fromarray((rgb + (rgb_moi - rgb) * w[..., None]).astype(np.uint8)).convert("RGBA")
    out.putalpha(im.getchannel("A"))
    return out


def mat_do(goc, im, x, y, rx=30, ry=20):
    """Mắt đỏ viền sáng cho dáng tấn công. Tìm mắt trên ảnh gốc (trắng vàng), tô lên ảnh đã đổi màu."""
    a = np.array(im.convert("RGBA"))
    yy, xx = np.mgrid[:a.shape[0], :a.shape[1]]
    trong = ((xx - x) / rx) ** 2 + ((yy - y) / ry) ** 2 <= 1
    c = np.array(goc.convert("RGB"), int)
    m = trong & (c[..., 2] > 105) & (c[..., 0] > 190) & (c[..., 1] > 165)
    m = ndimage.binary_closing(m, iterations=2) & trong
    assert m.sum() > 150, (x, y, int(m.sum()))
    a[..., :3][m] = (255, 244, 232)
    long_ = ndimage.binary_erosion(m, iterations=3)
    a[..., :3][long_] = (222, 16, 40)
    cy, cx = ndimage.center_of_mass(m)
    a[..., :3][((xx - cx + rx * .25) ** 2 + (yy - cy + 2) ** 2 <= 9) & long_] = (255, 244, 232)
    return Image.fromarray(a)


def phong_dien(than, mau, manh):
    """Vòng vùng đòn và tia điện lõi trắng quanh dáng cuộn vòng. manh: lúc đang phóng. Hình ra cùng tâm với than."""
    k = 3
    w, h = than.width, than.height
    rx, ry = w * .92, w * .92 * .58
    W, H = int(rx * 2 + w * .06), int(max(ry * 2, h) + w * .04)
    nen, tren = (Image.new("RGBA", (W * k, H * k)) for _ in range(2))
    cx, cy = W * k / 2, H * k / 2
    t = w * k / 100
    rgb = ImageColor.getrgb(mau)
    ImageDraw.Draw(nen).ellipse((cx - rx * k, cy - ry * k, cx + rx * k, cy + ry * k), fill=(*rgb, 90 if manh else 40), outline=(*rgb, 255), width=round(2.4 * t))
    d = ImageDraw.Draw(tren)
    r = np.random.default_rng(7)
    for g in np.radians([-152, 180, 152, -28, 0, 28] if manh else [-158, 158, -22, 22]):
        huong = np.array([np.cos(g), np.sin(g)])
        dau = np.array([cx, cy]) + huong * (w * .5 * k, h * .4 * k)  # tia chỉ toả hai bên, không che mặt
        cuoi = np.array([cx, cy]) + huong * (rx * k, ry * k) * (.97 if manh else .74)
        v = cuoi - dau
        n = np.array([-v[1], v[0]]) / np.linalg.norm(v)
        diem = [tuple(dau + v * i / 4 + n * (0 if i in (0, 4) else (-1) ** i * r.uniform(3, 7) * t)) for i in range(5)]
        for day, m in ((6.4, (30, 35, 69, 210)), (4.6, (*rgb, 255)), (1.7, (255, 255, 255, 255))):
            d.line(diem, fill=m, width=round(day * t * (1 if manh else .72)), joint="curve")
    nen.alpha_composite(than.resize((w * k, h * k), Image.LANCZOS), ((W * k - w * k) // 2, (H * k - h * k) // 2))
    nen.alpha_composite(tren)
    return nen.resize((W, H), Image.LANCZOS)


def mo(ten):
    return Image.open(G / f"{ten}.png").convert("RGBA")


def dang(xanh_tim=XANH_TIM):
    """Trả {tên file: (hình cỡ nguồn, cạnh dài cỡ thật)}."""
    goc = DL.sang(DL.sach("sting-krill"))
    krill = DL.mau_nghi(goc)
    d = {"driftmoth-thuong": (mat(DL.sach("driftmoth")), DL.CON["driftmoth"][2]),
         "skitter-ray-thuong": (mat(DL.ray_sang()), DL.CON["skitter-ray"][2]),
         "sting-krill-thuong": (mat(krill), DL.CON["sting-krill"][2]),
         "arc-eel-thuong": (mat(mo("arc-eel-bac"), got=8), DL.CON["arc-eel"][2])}

    goc_eel = mo("eel-bao-don-v1-1")
    g = hsv(goc_eel)
    m = (g[..., 1] > 170) & (g[..., 2] > 170) & ((g[..., 0] < 12) | (g[..., 0] > 245))
    do = "#%02X%02X%02X" % tuple(np.median(np.array(goc_eel.convert("RGB"))[m], 0).astype(int))  # đỏ của vòng đã duyệt
    tam = doi_mau(doi_mau(goc_eel, "vang", do, (0, 0, 1536, 500)), "do", xanh_tim, (0, 500, 545, 1024), nang=1.2)
    for xy in ((129, 262), (647, 227), (173, 685)):
        tam = mat_do(goc_eel, tam, *xy)
    co_, lao, vong, hoi = (mat(tam.crop(b)) for b in ((0, 0, 530, 500), (530, 0, 1536, 500), (0, 500, 545, 1024), (545, 500, 1536, 1024)))
    hoi = DL.mau_nghi(DL.bac(hoi), do=(148, 45, 245))
    k = 2 * DL.PX / lao.width  # dáng duỗi thẳng bằng thân dài 2 u theo GDD
    for ten, im in (("arc-eel-bao-lao-can", co_), ("arc-eel-lao-can", lao), ("arc-eel-bao-phong-dien", vong), ("arc-eel-hoi", hoi)):
        d[ten] = (im, max(im.size) * k)
    for ten, manh in (("arc-eel-bao-phong-dien-vung", False), ("arc-eel-phong-dien", True)):
        im = phong_dien(vong, xanh_tim, manh)
        d[ten] = (im, max(im.size) * k)

    goc_krill = doi_mau(mo("krill-bao-don-v1-1"), "vang", do, (0, 0, 1440, 724), VANG_O_DEN)
    gap, chich, nghi = (mat(o) for o in DL.cot_alpha(mat(goc_krill), 3))
    gap, chich, nghi = (DL.khop_mau(o, goc) for o in (gap, chich, nghi))
    nghi = DL.mau_nghi(nghi)
    k = d["sting-krill-thuong"][1] / max(chich.size)
    for ten, im in (("sting-krill-bao-lao-chich", gap), ("sting-krill-lao-chich", chich), ("sting-krill-hoi", nghi)):
        d[ten] = (im, max(im.size) * k)
    return d


def lat(o, w, h):
    """Nối ô nền cho đủ dài bằng cách lật gương."""
    out = Image.new("RGBA", (w, h))
    for i, x in enumerate(range(0, w, o.width)):
        out.paste(o if i % 2 == 0 else o.transpose(Image.FLIP_LEFT_RIGHT), (x, 0))
    return out


def co_vien(im, canh):
    """Thu về cỡ thật kèm viền sáng 1 px như tờ 1. Vẽ viền ở cỡ gấp 4 rồi thu lại cho mép mịn."""
    to4 = DL.co(im, round(canh) * 4)
    khung = Image.new("RGBA", (to4.width // 4 * 4 + 16, to4.height // 4 * 4 + 16))
    khung.alpha_composite(to4, (8, 8))
    yy, xx = np.mgrid[-4:5, -4:5]
    a = ndimage.grey_dilation(np.array(khung.getchannel("A")), footprint=xx ** 2 + yy ** 2 <= 17)
    out = Image.new("RGBA", khung.size, (243, 230, 255, 0))
    out.putalpha(Image.fromarray(a))
    out.alpha_composite(khung)
    return out.resize((out.width // 4, out.height // 4), Image.LANCZOS)


def main():
    h = dang()
    for ten, (im, _) in h.items():
        im.save(C / "v2" / f"{ten}.png")
    to = Image.new("RGBA", (1920, 1080), NEN)
    d = ImageDraw.Draw(to)
    d.text((40, 12), "BỐN CON QUÁI, BẢN 2: LÚC THƯỜNG VÀ LÚC TẤN CÔNG", font=f(34, True), fill=MUC)
    d.text((40, 58), "Mắt đỏ và màu đòn chỉ bật khi con vật sắp đánh hoặc đang đánh. Đòn lao đỏ, phóng điện tím.", font=f(18), fill=MO)
    d.text((1880, 24), "Ảnh AI, concept, duyệt 2026-12-24", font=f(18, True), fill="#B4471A", anchor="ra")
    dan, vua, den = DL.dan, DL.vua, DL.den

    def muc(y, chu, mau=MUC):
        d.line((40, y - 4, 1880, y - 4), fill="#C4C2BC", width=2)
        d.text((40, y + 2), chu, font=f(20, True), fill=mau)

    def o(ten, cx, cy, w, cao, chu, phu="", mau=MUC):
        dan(to, vua(h[ten][0], w, cao), cx, cy)
        d.text((cx, cy + cao / 2 + 4), chu, font=f(18, True), fill=mau, anchor="ma")
        d.text((cx, cy + cao / 2 + 28), phu, font=f(15), fill=MO, anchor="ma")

    muc(96, "Lúc bình thường")
    for i, (ten, chu, phu) in enumerate((("driftmoth", "Driftmoth", "Hiền, không có đòn"), ("skitter-ray", "Skitter Ray", "Chạy trốn, không có đòn"),
                                         ("sting-krill", "Sting Krill", "Không đèn vàng, không càng đỏ"), ("arc-eel", "Arc Eel", "Mắt lam băng, vạch bạc"))):
        o(f"{ten}-thuong", 270 + i * 460, 197, 330, 144, chu, phu)
    DO, TIM = "#B4281E", "#4B3BC4"
    muc(326, "Arc Eel tấn công")
    for ten, cx, w, chu, phu, mau in (("arc-eel-bao-lao-can", 180, 220, "Báo trước Lao cắn", "Co lò xo, đỏ, 0,7 giây", DO),
                                      ("arc-eel-lao-can", 560, 470, "Lao cắn", "Duỗi thẳng, há miệng", DO),
                                      ("arc-eel-bao-phong-dien-vung", 985, 250, "Báo trước Phóng điện", "Cuộn vòng, 1,0 giây", TIM),
                                      ("arc-eel-phong-dien", 1280, 250, "Phóng điện", "Vòng và tia cùng màu", TIM),
                                      ("arc-eel-hoi", 1660, 390, "Hồi sau đòn", "Màu về thường, đèn tắt", MUC)):
        o(ten, cx, 418, w, 119, chu, phu, mau)
    muc(531, "Sting Krill tấn công")
    for ten, cx, chu, phu, mau in (("sting-krill-bao-lao-chich", 250, "Báo trước Lao chích", "Gập chữ C, càng đỏ, 0,7 giây", DO),
                                   ("sting-krill-lao-chich", 700, "Lao chích", "Duỗi thẳng, lao tới", DO),
                                   ("sting-krill-hoi", 1630, "Hồi sau đòn", "Đèn tắt", MUC)):
        o(ten, cx, 606, 330, 98, chu, phu, mau)

    muc(708, "Tô đen")
    thu_tu = ["driftmoth-thuong", "skitter-ray-thuong", "sting-krill-thuong", "arc-eel-thuong", "arc-eel-bao-lao-can", "arc-eel-lao-can",
              "arc-eel-bao-phong-dien", "arc-eel-hoi", "sting-krill-bao-lao-chich", "sting-krill-lao-chich", "sting-krill-hoi"]
    for i, ten in enumerate(thu_tu):
        dan(to, vua(den(h[ten][0]), 140, 62), 190 + i * 162, 760)

    nen = DL.Image.open(DL.ART / "C/15-style-citizen-sleeper/map/07-xac-lon-1920.png").convert("RGBA").crop((40, 640, 1880, 876))
    for y, khung, chu in ((824, (240, 66, 460, 181), "Cỡ thật 1080p, trời tối"), (964, (1250, 70, 1550, 185), "Cỡ thật 1080p, xác tàu")):
        dai = lat(nen.crop(khung), 1840, 115)
        x = 30
        for ten in thu_tu[:6] + ["arc-eel-bao-phong-dien-vung", "arc-eel-phong-dien"] + thu_tu[7:]:
            im, canh = h[ten]
            nho = co_vien(im, canh) if "krill" in ten else DL.co(im, round(canh))
            if ten == "arc-eel-bao-lao-can":
                ImageDraw.Draw(dai).line((x + 14, 8, x + 14, 107), fill="#E8E6E1", width=3)
                x += 56
            dai.alpha_composite(nho, (x, (115 - nho.height) // 2))
            x += nho.width + (10 if "krill" in ten or "moth" in ten else 18)
        assert x < 1840, x
        to.alpha_composite(dai, (40, y))
        d.text((40, y - 22), chu + ": bên trái vạch là đang hiền, bên phải là sắp đánh và hồi", font=f(16, True), fill=MUC)
    to.convert("RGB").save(C / "dang-bon-loai-v2.png")
    for ten, (im, canh) in h.items():
        s = canh / max(im.size)
        print(ten, im.size, "cỡ thật", round(im.width * s), "x", round(im.height * s))


if __name__ == "__main__":
    main()
