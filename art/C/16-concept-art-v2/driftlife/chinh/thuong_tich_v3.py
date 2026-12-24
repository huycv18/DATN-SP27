"""Mức thương tích bản 3: rách cánh, gãy càng, vỡ mai, vết dao. Dùng lại trang của bản 2, bỏ vết nứt."""
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage

import thuong_tich_v2 as V
T = V.T
cu_goc, hinh_goc = T.cu, V.hinh
TOI, MEP = (28, 30, 66), (236, 240, 250)

# tọa độ trên ảnh đã duyệt. Đa giác bị xé khỏi thân: (Rạn, thêm ở Nặng)
RACH = {
    "Driftmoth": (
        [[(990, 520), (1100, 690), (1230, 540), (1250, 460), (1140, 500)], [(210, 630), (30, 560), (100, 720)]],
        [[(860, 470), (830, 720), (980, 700)], [(1210, 190), (1420, 90), (1360, 330), (1260, 300), (1300, 250)],
         [(130, 300), (80, 230), (260, 260)], [(1180, 180), (1250, 230), (1290, 310), (1220, 300), (1170, 360), (1180, 270)],
         [(1300, 330), (1240, 350), (1310, 390), (1210, 400), (1260, 460), (1420, 420)]]),
    "Skitter Ray": (
        [[(200, 590), (290, 760), (370, 570)], [(830, 900), (840, 690), (970, 830)]],
        [[(40, 660), (150, 700), (70, 780)], [(950, 800), (960, 680), (1020, 690), (1070, 620), (1080, 750)],
         [(600, 990), (640, 740), (730, 940)], [(420, 480), (470, 660), (540, 440)]]),
    "Sting Krill": (
        [[(130, 660), (330, 640), (300, 720), (420, 740), (350, 790), (430, 860), (130, 860)]],
        [[(0, 440), (150, 440), (100, 540), (190, 580), (110, 620), (200, 700), (0, 730)],
         [(760, 760), (810, 640), (850, 690), (920, 630), (950, 760)]]),
}
MAI = [[(690, 500), (790, 590), (850, 520), (960, 600), (880, 640), (900, 700), (790, 650), (720, 660)]]  # mảng mai vỡ, Krill nặng
# vết dao trên Arc Eel: (tâm, góc độ, dài), (Rạn, thêm ở Nặng)
CAT = ([((745, 420), 25, 230), ((330, 770), 65, 190)],
       [((560, 330), 115, 260), ((690, 630), 40, 300), ((170, 890), -20, 220), ((480, 715), 110, 250), ((215, 1060), 50, 200)])


def rang(poly, hat):
    """Chia cạnh và làm lệch cho ra mép rách."""
    g, ra = np.random.default_rng(hat), []
    for a, b in zip(poly, poly[1:] + poly[:1]):
        a, b = np.array(a, float), np.array(b, float)
        v = b - a
        n = np.array([-v[1], v[0]]) / (np.linalg.norm(v) or 1)
        ra.append(tuple(a))
        for i, t in enumerate((.25, .5, .75)):
            ra.append(tuple(a + v * t + n * (g.uniform(8, 20) * (-1) ** i)))
    return ra


def xe(im, polys):
    cu = np.array(im.getchannel("A"))
    bo = Image.new("L", im.size)
    for i, p in enumerate(polys):
        ImageDraw.Draw(bo).polygon(rang(p, i + 1), fill=255)
    bo = np.array(bo) > 0
    a = np.array(im)
    gan = ndimage.distance_transform_edt(~bo)
    trong = (cu > 128) & ~bo
    a[trong & (gan <= 20), :3] = MEP
    a[trong & (gan <= 10), :3] = TOI
    a[bo, 3] = 0
    lab, n = ndimage.label(a[..., 3] > 128)  # mảnh đứt rời thì bỏ hẳn
    if n > 1:
        dem = np.bincount(lab.ravel())[1:]
        a[ndimage.binary_dilation((lab > 0) & (lab != dem.argmax() + 1), iterations=3), 3] = 0
    return Image.fromarray(a)


def vo_mai(im):
    lop = im.copy()
    d = ImageDraw.Draw(lop)
    for i, p in enumerate(MAI):
        q = rang(p, 9 + i)
        d.polygon(q, fill=(96, 44, 104, 255))
        d.line(q + q[:1], fill=TOI + (255,), width=14, joint="curve")
        d.line([(720, 540), (800, 610), (870, 590)], fill=MEP + (255,), width=12, joint="curve")  # mảnh mai còn bám
    lop.putalpha(im.getchannel("A"))
    return lop


def chem(im, ds):
    """Vết dao: hình thoi thuôn dài, lòng tối, một mép sáng, chạm mép thân thì khuyết."""
    W, H = im.size
    a = np.array(im)
    sau = ndimage.distance_transform_edt(a[..., 3] > 128)
    yy, xx = np.mgrid[0:H, 0:W].astype(float)
    for (cx, cy), goc, dai in ds:
        c, s = np.cos(np.radians(goc)), np.sin(np.radians(goc))
        u, v = (xx - cx) * c + (yy - cy) * s, -(xx - cx) * s + (yy - cy) * c
        rong = 17 * np.clip(1 - (2 * u / dai) ** 2, 0, None)
        trong = a[..., 3] > 128
        a[trong & (rong > 0) & (v > -rong - 8) & (v <= rong), :3] = MEP
        a[trong & (rong > 0) & (np.abs(v) < rong * .75), :3] = (20, 12, 40)
        a[(rong > 6) & (np.abs(v) < rong * 1.3) & (sau < 26), 3] = 0
    return Image.fromarray(a)


MUC = [0]


def cu(ten):
    im, k, x = cu_goc(ten)
    muc = MUC[0]
    for loai, (dang, hops) in V.LOAI.items():
        if dang != ten or not muc:
            continue
        truoc = np.array(im)
        if loai == "Arc Eel":
            im = chem(im, sum(CAT[:muc], []))
        else:
            im = xe(im, sum(RACH[loai][:muc], []))
            if loai == "Sting Krill" and muc == 2:
                im = vo_mai(im)
        for x0, y0, x1, y1 in hops:
            assert np.array_equal(np.array(im)[y0:y1, x0:x1], truoc[y0:y1, x0:x1]), ("thương tích đè mắt", loai)
    return im, k, x


def hinh(ten, muc, khung=None):
    MUC[0] = muc
    ra = hinh_goc(ten, muc, khung)
    MUC[0] = 0
    return ra


V.MUC3 = tuple(m[:3] + (0,) for m in V.MUC3)
T.cu, V.hinh = cu, hinh

if __name__ == "__main__":
    luu_goc, chu_goc = Image.Image.save, ImageDraw.ImageDraw.text

    def chu(self, xy, s, *a, **k):
        s = s.replace("vết nứt", "vết rách, càng gãy, vết cắt").replace("Dáng rũ, màu xỉn", "Rũ, xỉn")
        return chu_goc(self, xy, s, *a, **k)

    ImageDraw.ImageDraw.text = chu
    Image.Image.save = lambda self, fp, *a, **k: luu_goc(self, str(fp).replace("-v2.png", "-v3.png"), *a, **k)
    V.main()
    # tô đen để tự soi rách và gãy
    o = Image.new("RGBA", (1600, 1100), (232, 230, 225, 255))
    for i, ten in enumerate(V.LOAI):
        for m in range(3):
            p = T.DL.den(V.hinh(ten, m, khung=(380, 340)))
            o.alpha_composite(p, (i * 400 + 10, m * 360 + 10))
    luu_goc(o, "soi-den.png")
