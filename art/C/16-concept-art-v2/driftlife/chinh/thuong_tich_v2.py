"""Tờ thương tích bản 2: càng yếu thân càng rũ, màu càng xỉn, nhịp càng chậm. Vết nứt chỉ vài nét mảnh.
python -X utf8 thuong_tich_v2.py -> muc-thuong-tich-v2.png. Thân rũ làm bằng biến dạng ảnh, không sinh thêm."""
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter
from scipy import ndimage
from scipy.spatial import cKDTree

import trang_thai as T
from khung_b2 import muot
from trang_thai_v2 import xin

C, TT, f, MUC, MO, NEN = T.C, T.TT, T.f, T.MUC, T.MO, T.NEN

LOAI = {  # tên: (dáng đã duyệt, hộp chừa lại theo px ảnh nguồn: mắt, đốm cánh)
    "Driftmoth": ("driftmoth-thuong", [(874, 172, 1109, 405), (119, 369, 289, 544)]),
    "Skitter Ray": ("skitter-ray-thuong", [(190, 890, 405, 980)]),
    "Sting Krill": ("sting-krill-thuong", [(315, 448, 490, 525)]),
    "Arc Eel": ("arc-eel-thuong", [(135, 320, 290, 420)]),
}
# mức: (độ rũ, độ lún, phần màu còn lại, số vết nứt)
MUC3 = ((0, 1, 1, 0), (.15, .92, .72, 2), (.32, .82, .42, 3))


def ru(im, ru_, lun):
    """Hai đầu thân sụp xuống (càng xa giữa càng sụp), cả thân lún. Nội suy trên ảnh nhân alpha để mép không viền đen."""
    if not ru_:
        return im
    a = np.array(im).astype(float)
    a[..., :3] *= a[..., 3:] / 255
    H, W = a.shape[:2]
    cao = round(H * (1 + ru_))
    yy, xx = np.mgrid[:cao, :W].astype(float)
    nguon = yy - ru_ * H * ((xx - W / 2) / (W / 2)) ** 2
    ra = np.stack([ndimage.map_coordinates(a[..., i], [nguon, xx], order=1) for i in range(4)], -1)
    ra[..., :3] = ra[..., :3] * 255 / np.maximum(ra[..., 3:], 1)
    out = Image.fromarray(ra.clip(0, 255).astype(np.uint8))
    return out.resize((W, round(cao * lun)), Image.LANCZOS)


# đường giữa thân Arc Eel trên v2/arc-eel-thuong.png, từ mõm tới chót đuôi. Điểm số 3 là cổ
XUONG = [(20, 395), (120, 395), (230, 372), (350, 345), (480, 328), (610, 335), (715, 385), (750, 475), (725, 575), (640, 665),
         (500, 715), (330, 765), (200, 830), (140, 920), (170, 1040), (280, 1120), (450, 1165), (620, 1195)]
MAO = [(97, 330), (150, 215), (200, 130), (260, 75), (350, 35), (470, 0), (515, 20), (470, 80), (520, 75), (600, 75), (595, 95),
       (560, 130), (640, 135), (660, 160), (610, 185), (590, 200), (500, 195), (400, 202), (300, 225), (200, 265)]
VAY = [(236, 482), (260, 468), (300, 462), (352, 466), (392, 478), (418, 500), (438, 542), (400, 556), (350, 558),
       (318, 550), (278, 516), (248, 498)]
GOC_VAY = (260, 482)  # chỗ vây gắn vào hàm
# mức: (độ dựng còn lại của mào, góc gục đầu, độ cong còn lại của thân)
EEL = (None, (.55, 20, .84), (.24, 40, .66))


def lay(a, y, x):
    """Lấy mẫu ảnh RGBA tại tọa độ lẻ, nội suy trên ảnh nhân alpha."""
    b = a.astype(float)
    b[..., :3] *= b[..., 3:] / 255
    ra = np.stack([ndimage.map_coordinates(b[..., i], [y, x], order=1) for i in range(4)], -1)
    ra[..., :3] = ra[..., :3] * 255 / np.maximum(ra[..., 3:], 1)
    return ra.clip(0, 255).astype(np.uint8)


def cup_mao(im, f):
    """Mào cụp: ép phần mào về đúng chân mào gốc, còn f chiều cao. Đầu giữ nguyên pixel nên không phải vá."""
    m = Image.new("L", im.size)
    ImageDraw.Draw(m).polygon(MAO, fill=255)
    a = np.array(im)
    yy, xx = np.mgrid[0:im.height, 0:im.width].astype(float)
    day = np.interp(xx, [34, 65, 97, 200, 300, 400, 500, 590, 660], [327, 321, 312, 265, 225, 202, 195, 200, 168])  # chân mào
    mao = a.copy()
    mao[np.array(m) == 0, 3] = 0
    bo = m.filter(ImageFilter.MaxFilter(21))
    ImageDraw.Draw(bo).polygon([(20, 350), (30, 200), (150, 185), (210, 250), (97, 340)], fill=255)  # mỏm trán nhô trước mào
    than = a.copy()
    than[(np.array(bo) > 0) & (yy < day), 3] = 0  # nới để không sót nét viền cũ
    than = Image.fromarray(than)
    ImageDraw.Draw(than).line([(33, 328), (65, 322), (97, 313), (150, 290), (200, 266)], fill=(24, 26, 62, 255), width=8, joint="curve")
    mao = Image.fromarray(lay(mao, day - (day - yy) / f, xx))
    vien = Image.new("RGBA", im.size, (24, 26, 62, 0))
    vien.putalpha(mao.getchannel("A").filter(ImageFilter.MaxFilter(9)))  # viền mới, viền cũ bị ép mỏng mất
    than.alpha_composite(vien)
    than.alpha_composite(mao)
    return than


def xuong_moi(goc_dau, cong):
    """Giữ nguyên chiều dài từng đốt, chỉ đổi hướng: đầu quay quanh cổ, thân nới cong về phía rủ xuống."""
    p = np.array(XUONG, float)
    v = np.diff(p, axis=0)
    dai = np.hypot(*v.T)
    goc = np.degrees(np.arctan2(v[:, 1], v[:, 0]))
    moi = 90 + (goc - 90) * cong
    moi[:3] = goc[:3] + goc_dau  # ba đốt đầu: mõm chúc xuống
    w = dai[:, None] * np.stack([np.cos(np.radians(moi)), np.sin(np.radians(moi))], 1)
    q = np.zeros_like(p)
    q[3] = p[3]
    for i in range(3, len(v)):
        q[i + 1] = q[i] + w[i]
    for i in (2, 1, 0):
        q[i] = q[i + 1] - w[i]
    return q


def uon(lop, q, vay=None):
    """Uốn các ảnh cùng cỡ từ đường XUONG sang đường q: mỗi điểm giữ khoảng cách tới đường giữa, nên bề dày không đổi."""
    def duong(diem):
        c = np.array(muot(diem, n=60))
        t = np.gradient(c, axis=0)
        t /= np.maximum(np.linalg.norm(t, axis=1)[:, None], 1e-9)
        return c, t, np.stack([-t[:, 1], t[:, 0]], 1)
    cs, ts, ns = duong(XUONG)
    cd, td, nd = duong(q)
    # đoạn đầu (mào, vây) rộng hơn thân
    u = np.linspace(0, len(XUONG) - 1, len(cs))
    xa = np.interp(u, [0, 4, 5, len(XUONG) - 1], [250, 250, 165, 165])
    lo = cd.min(0) - 260
    W, H = (cd.max(0) + 260 - lo).astype(int)
    yy, xx = np.mgrid[0:H, 0:W].astype(float)
    pt = np.stack([xx + lo[0], yy + lo[1]], -1)
    kc, i = cKDTree(cd).query(pt)
    lech = pt - cd[i]
    ngang, doc = (lech * nd[i]).sum(-1), (lech * td[i]).sum(-1)
    src = cs[i] + ns[i] * ngang[..., None] + ts[i] * doc[..., None]
    ra = []
    for im in lop:
        a = lay(np.array(im), src[..., 1], src[..., 0])
        a[kc > xa[i], 3] = 0
        ra.append(Image.fromarray(a))
    if vay is not None:  # dán vây theo đúng góc của khúc thân nó gắn vào
        i0 = int(((cs - GOC_VAY) ** 2).sum(1).argmin())
        r = np.subtract(GOC_VAY, cs[i0])
        dich = cd[i0] + nd[i0] * (r @ ns[i0]) + td[i0] * (r @ ts[i0]) - lo
        xoay = np.degrees(np.arctan2(td[i0][1], td[i0][0]) - np.arctan2(ts[i0][1], ts[i0][0]))
        v = vay.rotate(-xoay, Image.BICUBIC, center=GOC_VAY)
        phu = Image.new("RGBA", (W, H))
        phu.paste(v, tuple(np.round(dich - GOC_VAY).astype(int).tolist()), v)
        ra[0] = Image.alpha_composite(ra[0], phu)
    hop = ra[0].getchannel("A").point(lambda v: 255 if v > 20 else 0).getbbox()
    ra = [x.crop(hop) for x in ra]
    lab, n = ndimage.label(np.array(ra[0].getchannel("A")) > 128)  # bỏ mảnh vụn rời do uốn
    if n > 1:
        dem = np.bincount(lab.ravel())[1:]
        assert np.sort(dem)[-2] < dem.max() * .02, ("uốn làm đứt thân", np.sort(dem)[::-1][:3])
        a = np.array(ra[0])
        a[ndimage.binary_dilation((lab > 0) & (lab != dem.argmax() + 1), iterations=3), 3] = 0
        ra[0] = Image.fromarray(a)
    return ra


def vet(im, cam, n, z, hat):
    """n vết nứt mảnh thuôn hai đầu, chạy song song mép thân nên cong theo khối. z: px hình cho mỗi px game."""
    than = (np.array(im.getchannel("A")) > 200) & ~cam
    sau = ndimage.distance_transform_edt(than)
    y, x = np.nonzero(sau > min(5 * z, sau.max() * .5))
    g = np.random.default_rng(hat)
    ds = [(x[i], y[i]) for i in [g.integers(len(x))]]
    while len(ds) < n:
        i = np.minimum.reduce([np.hypot(x - p, y - q) for p, q in ds]).argmax()
        ds.append((x[i], y[i]))
    gy, gx = np.gradient(ndimage.gaussian_filter(ndimage.distance_transform_edt(np.array(im.getchannel("A")) > 128), max(2, 2 * z)))

    def di(p, huong, dai):
        """Đi dọc đường đồng mức từ p, dừng khi ra khỏi thân."""
        ra, p, quay = [], np.array(p, float), 0.0
        for _ in range(max(2, int(dai))):
            j, i = (int(round(p[1])), int(round(p[0])))
            t = np.array([-gy[j, i], gx[j, i]])
            t = t / np.linalg.norm(t) if np.linalg.norm(t) > 1e-6 else huong
            t = t if t @ huong >= 0 else -t
            quay += np.arccos(np.clip(t @ huong, -1, 1))
            if quay > .9:  # quẹo gắt thì dừng, không để vết cuộn thành vòng
                break
            huong = t
            p = p + huong
            if not (0 <= p[1] < im.height - 1 and 0 <= p[0] < im.width - 1) or not than[int(round(p[1])), int(round(p[0]))]:
                break
            ra.append(p.copy())
        return ra

    S = 3
    lop = Image.new("RGBA", (im.width * S, im.height * S))
    d = ImageDraw.Draw(lop)

    def thoi(q, rong, hat_):
        q = np.array(q)
        if len(q) < 4:
            return
        t = np.gradient(q, axis=0)
        t /= np.maximum(np.linalg.norm(t, axis=1)[:, None], 1e-9)
        nn = np.stack([-t[:, 1], t[:, 0]], 1)
        s_ = np.linspace(0, 1, len(q))
        q = q + nn * (np.sin(s_ * 11 + hat_) * np.sin(s_ * np.pi) * .22 * z)[:, None]  # răng nhẹ cho ra vết nứt
        nua = (rong / 2 * np.sin(s_ * np.pi) ** .8)[:, None]
        for lech, mau in ((.3 * z, (246, 242, 252, 120)), (0, (30, 30, 66, 240))):
            c = q + nn * lech
            d.polygon([tuple(v * S) for v in np.vstack([c + nn * nua, (c - nn * nua)[::-1]])], fill=mau)

    rong = max(.38 * z, .9)
    for k, (px, py) in enumerate(ds):
        j, i = int(py), int(px)
        h0 = np.array([-gy[j, i], gx[j, i]])
        h0 = h0 / (np.linalg.norm(h0) or 1)
        q = di((px, py), -h0, 6 * z)[::-1] + [np.array((px, py), float)] + di((px, py), h0, 6 * z)
        thoi(q, rong, k)
        if len(q) > 8:  # một nhánh cụt
            m = len(q) // 2
            h = q[m + 2] - q[m - 2]
            h = h / (np.linalg.norm(h) or 1)
            goc = .8 if k % 2 else -.8
            h = np.array([h[0] * np.cos(goc) - h[1] * np.sin(goc), h[0] * np.sin(goc) + h[1] * np.cos(goc)])
            nhanh = [q[m] + h * t_ for t_ in np.linspace(0, 3.5 * z, 12)]
            thoi(nhanh, rong * .7, k + 2)
    lop = lop.resize(im.size, Image.LANCZOS)
    a_lop = ImageChops.multiply(lop.getchannel("A"), im.getchannel("A"))
    a_lop.paste(0, (0, 0), Image.fromarray(cam.astype(np.uint8) * 255))
    lop.putalpha(a_lop)
    return Image.alpha_composite(im, lop)


def dang_muc(ten, muc):
    """Dáng ở cỡ nguồn và mặt nạ vùng chừa (mắt, đốm cánh)."""
    dang, hops = LOAI[ten]
    im, k, _ = T.cu(dang)
    mat = Image.new("RGBA", im.size)
    d = ImageDraw.Draw(mat)
    for h in hops:
        d.rectangle(h, fill=(255, 255, 255, 255))
    ru_, lun = MUC3[muc][:2]
    if ten == "Arc Eel":
        if muc:
            f_mao, goc, cong = EEL[muc]
            than = cup_mao(im, f_mao)
            m = Image.new("L", im.size)
            ImageDraw.Draw(m).polygon(VAY, fill=255)
            vay = im.copy()
            vay.putalpha(ImageChops.multiply(im.getchannel("A"), m))
            a = np.array(than)
            yy, xx = np.mgrid[0:im.height, 0:im.width]
            a[(np.array(m.filter(ImageFilter.MaxFilter(9))) > 0) & (yy > np.interp(xx, [236, 300, 380, 440], [500, 492, 470, 470])), 3] = 0
            im, mat = uon((Image.fromarray(a), mat), xuong_moi(-goc, cong), vay)
    else:
        im, mat = ru(im, ru_, lun), ru(mat, ru_, lun)
    return im, mat, k


def hinh(ten, muc, khung=None):
    """Hình ở mức muc. khung: ép vào hộp (w, h) để soi, không thì cỡ thật."""
    im, mat, k = dang_muc(ten, muc)
    goc = T.cu(LOAI[ten][0])[0]
    z = min(khung[0] / (goc.width * k), khung[1] / (goc.height * k * 1.12)) if khung else 1
    if khung and im.height * k * z > khung[1]:
        z = khung[1] / (im.height * k)
    p, mat = TT.co(im, k * z), TT.co(mat, k * z)
    con, n = MUC3[muc][2:]
    if con < 1:
        p = xin(p, con, round(14 * (1 - con)))
    if n:
        cam = ndimage.binary_dilation(np.array(mat.getchannel("A")) > 128, iterations=max(1, round(3 * z)))
        truoc = np.array(p)
        p = vet(p, cam, n, z, list(LOAI).index(ten) + 3)
        assert np.array_equal(np.array(p)[cam], truoc[cam]), ("nứt đè mắt", ten)
    return p


def main():
    to = Image.new("RGBA", (1920, 1080), NEN)
    d = ImageDraw.Draw(to)
    d.text((40, 18), "BA MỨC THƯƠNG TÍCH: YẾU DẦN THÌ CHẬM DẦN", font=f(34, True), fill=MUC)
    d.text((40, 68), "Càng yếu thân càng rũ, màu càng xỉn, chuyển động càng chậm. Mức đổi lúc HP xuống dưới 70% và dưới 30%.", font=f(20), fill=MO)
    d.text((1880, 26), "Ảnh AI, concept, chưa duyệt", font=f(18, True), fill="#B4471A", anchor="ra")
    X, R, Cao, Y = 236, 411, 306, 122
    nen = T.nen_hai()[1]
    chu = (("Lành", "Từ 70% HP trở lên", "Bắt lúc này: 3 sao", "Nhịp 100%"),
           ("Rạn", "Từ 30% đến dưới 70%", "Bắt lúc này: 2 sao", "Nhịp 80%"),
           ("Nặng", "Dưới 30% HP", "Bắt lúc này: 1 sao", "Nhịp 55%"))
    for i, ten in enumerate(LOAI):
        d.text((X + R * (i + .5), 104), ten, font=f(22, True), fill=MUC, anchor="ma")
    for m, (a, b, c, nhip) in enumerate(chu):
        y = Y + 14 + Cao * m
        d.text((40, y + 26), a, font=f(26, True), fill=MUC)
        d.text((40, y + 64), b, font=f(17), fill=MUC)
        d.text((40, y + 88), c, font=f(17), fill=MUC)
        d.text((40, y + 120), nhip, font=f(24, True), fill=MUC)
        d.text((40, y + 152), "đề xuất, chưa thử", font=f(14), fill=MO)
        d.text((40, y + 222), "Cỡ thật, 108 px mỗi u", font=f(17), fill=MO)
        for i, ten in enumerate(LOAI):
            p = hinh(ten, m, khung=(330, 162))
            cx = X + R * (i + .5)
            if ten == "Arc Eel":  # tô đen đặt cạnh để so dáng ba mức
                cx -= 55
                bong = T.DL.den(p)
                to.alpha_composite(bong, (round(cx + 150 - bong.width / 2), round(y + 90 - bong.height / 2)))
                d.text((cx + 150 + bong.width / 2 + 8, y + 150), "tô đen", font=f(13), fill=MO)
            to.alpha_composite(p, (round(cx - p.width / 2), round(y + 90 - p.height / 2)))
            s = nen.crop((i * 300, 0, i * 300 + R - 12, 114))
            q = hinh(ten, m)
            q = T.V.co_vien(q, max(q.size)) if ten == "Sting Krill" else q
            s.alpha_composite(q, ((s.width - q.width) // 2, max(0, (s.height - q.height) // 2)))
            to.alpha_composite(s, (round(X + R * i + 6), y + 176))
        if m:
            d.line((40, y - 6, 1880, y - 6), fill="#CFCCC6", width=2)
    d.text((40, 1050), "Nhịp là tốc độ chạy animation, không phải tốc độ bơi (số cân bằng của GDD). Dáng rũ, màu xỉn, vết nứt làm bằng code, chừa mắt và đốm cánh.", font=f(17), fill=MO)
    to.convert("RGB").save(C / "muc-thuong-tich-v2.png")
    print("muc-thuong-tich-v2.png")


if __name__ == "__main__":
    main()
