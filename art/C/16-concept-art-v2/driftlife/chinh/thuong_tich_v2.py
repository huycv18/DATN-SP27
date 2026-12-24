"""Tờ thương tích bản 2: càng yếu thân càng rũ, màu càng xỉn, nhịp càng chậm. Vết nứt chỉ vài nét mảnh.
python -X utf8 thuong_tich_v2.py -> muc-thuong-tich-v2.png. Thân rũ làm bằng biến dạng ảnh, không sinh thêm."""
import numpy as np
from PIL import Image, ImageChops, ImageDraw
from scipy import ndimage

import trang_thai as T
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


def vet(im, cam, n, z, hat):
    """n vết nứt mảnh, mỗi vết một đường gấp khúc. z: px hình cho mỗi px game. cam: vùng không đặt vết."""
    than = (np.array(im.getchannel("A")) > 200) & ~cam
    sau = ndimage.distance_transform_edt(than)
    y, x = np.nonzero(sau > min(4 * z, sau.max() * .5))
    g = np.random.default_rng(hat)
    ds = [(x[i], y[i]) for i in [g.integers(len(x))]]
    while len(ds) < n:
        i = np.minimum.reduce([np.hypot(x - p, y - q) for p, q in ds]).argmax()
        ds.append((x[i], y[i]))
    S = 3
    lop = Image.new("RGBA", (im.width * S, im.height * S))
    d = ImageDraw.Draw(lop)
    for px, py in ds:
        a = g.uniform(0, np.pi)
        L = 9 * z
        huong = np.array([np.cos(a), np.sin(a)])
        ngang = np.array([-huong[1], huong[0]])
        q = [np.array([px, py]) + huong * L * t + ngang * L * .16 * s for t, s in ((-.5, 0), (-.18, 1), (.12, -.8), (.5, .2))]
        for lech, mau in ((.55, (246, 242, 252, 230)), (0, (30, 30, 66, 255))):
            d.line([tuple((p + lech * z) * S) for p in q], fill=mau, width=max(2, round(.65 * z * S)), joint="curve")
    lop = lop.resize(im.size, Image.LANCZOS)
    a_lop = ImageChops.multiply(lop.getchannel("A"), im.getchannel("A"))
    a_lop.paste(0, (0, 0), Image.fromarray(cam.astype(np.uint8) * 255))
    lop.putalpha(a_lop)
    return Image.alpha_composite(im, lop)


def hinh(ten, muc, z_toi_da=None, khung=None):
    """Hình ở mức muc. khung: ép vào hộp (w, h) để soi, không thì cỡ thật. Trả (hình, z)."""
    dang, hops = LOAI[ten]
    he_ru = .3 if ten == "Arc Eel" else 1  # thân chữ S rũ mạnh thì gãy khúc, chỉ lún là chính
    im, k, _ = T.cu(dang)
    z = min(khung[0] / (im.width * k), khung[1] / (im.height * k * 1.12)) if khung else 1
    nho = TT.co(im, k * z)
    mat = Image.new("RGBA", nho.size)
    d = ImageDraw.Draw(mat)
    t = nho.width / im.width
    for h in hops:
        d.rectangle([v * t for v in h], fill=(255, 255, 255, 255))
    ru_, lun, con, n = MUC3[muc]
    p, mat = ru(nho, ru_ * he_ru, lun), ru(mat, ru_ * he_ru, lun)
    if con < 1:
        p = xin(p, con, round(14 * (1 - con)))
    if n:
        cam = ndimage.binary_dilation(np.array(mat.getchannel("A")) > 128, iterations=max(1, round(3 * z)))
        truoc = np.array(p)
        p = vet(p, cam, n, z, list(LOAI).index(ten) + 3)
        assert np.array_equal(np.array(p)[cam], truoc[cam]), ("nứt đè mắt", ten)
    return p, z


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
            p, _ = hinh(ten, m, khung=(330, 160))
            to.alpha_composite(p, (round(X + R * (i + .5) - p.width / 2), round(y + 90 - p.height / 2)))
            s = nen.crop((i * 300, 0, i * 300 + R - 12, 114))
            q, _ = hinh(ten, m)
            q = T.V.co_vien(q, max(q.size)) if ten == "Sting Krill" else q
            s.alpha_composite(q, ((s.width - q.width) // 2, max(0, (s.height - q.height) // 2)))
            to.alpha_composite(s, (round(X + R * i + 6), y + 176))
        if m:
            d.line((40, y - 6, 1880, y - 6), fill="#CFCCC6", width=2)
    d.text((40, 1050), "Nhịp là tốc độ chạy animation, không phải tốc độ bơi (số cân bằng của GDD). Thân rũ, màu xỉn, vết nứt làm bằng code, chừa mắt và đốm cánh.", font=f(17), fill=MO)
    to.convert("RGB").save(C / "muc-thuong-tich-v2.png")
    print("muc-thuong-tich-v2.png")


if __name__ == "__main__":
    main()
