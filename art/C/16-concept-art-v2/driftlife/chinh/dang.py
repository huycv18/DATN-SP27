"""Bước 1 phần D: dáng bình thường của bốn loài, bản đang dùng cạnh bản mới.
python -X utf8 dang.py  ->  dang-bon-loai.png, <loai>.png (nền trong), in số tương phản."""
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

from cu import C, LOAI, TT, cu

# (ảnh sinh mới, hai điểm đo trên bản đang dùng, đúng hai điểm đó trên bản mới). Cỡ thân giữ nguyên theo hai điểm này
MOI = {
    "driftmoth": ("driftmoth-v2-1", ((6, 30), (378, 180)), ((20, 130), (1578, 700))),     # hai mút cánh trước
    "sting-krill": ("sting-krill-v1-1", ((65, 205), (350, 92)), ((310, 720), (1372, 430))),  # đầu tới quạt đuôi
    "skitter-ray": ("skitter-ray-v1-1", ((60, 18), (297, 174)), ((262, 88), (1130, 712))),   # hai mút cánh
}
TEN = {"driftmoth": ("Driftmoth", "Sải cánh 0,5 u", "Đầu to, hai mắt lớn, râu dày"),
       "sting-krill": ("Sting Krill", "Thân 0,4 u", "Một mắt to, càng lớn, râu dày"),
       "skitter-ray": ("Skitter Ray", "Sải cánh 0,9 u", "Mảng kem lớn, viền sáng, có bề dày"),
       "arc-eel": ("Arc Eel", "Thân 2 u", "Đạt, giữ nguyên")}


def sach(ten):
    """Bỏ nền của ảnh sinh: ngưỡng alpha, gọt rìa màu lạ, bỏ đốm rời."""
    a = np.array(Image.open(C / f"{ten}.png").convert("RGBA"))
    m = ndimage.binary_erosion(a[..., 3] > 200, iterations=3)
    lab, _ = ndimage.label(m)
    dem = np.bincount(lab.ravel())
    dem[0] = 0
    m = np.isin(lab, np.flatnonzero(dem > 1000))
    a[..., 3] = (ndimage.gaussian_filter(m.astype(float), .8) * 255).astype(np.uint8)
    return Image.fromarray(a)


def ghep_dau(than, dau_to):
    """Lượt 1 có râu chìa ra ngoài nhưng mắt nhỏ, lượt 2 mắt to nhưng râu lạc: lấy thân lượt 1, đặt đầu lượt 2 lên trên."""
    a = np.array(dau_to)
    yy, xx = np.mgrid[:a.shape[0], :a.shape[1]]
    r = np.hypot(xx - 722, yy - 545)
    kem = np.median(a[(r < 180) & (a[..., 0] > 200) & (a[..., 3] > 200)][:, :3], 0)
    a[(r < 193) & (yy < 440), :3] = kem  # xóa gốc râu của lượt 2
    c = a[..., :3].astype(int)
    ngoc = (c[..., 1] - c[..., 0] > 30) & (yy < 440)
    a[ngoc & (r >= 193), :3] = (30, 37, 68)  # viền đầu chỗ gốc râu cũ
    a[r > 203, 3] = 0
    out = than.copy()
    out.alpha_composite(Image.fromarray(a))
    return out


def mang(a, loai):
    """Pixel thuộc màu thân của loài."""
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    return {"driftmoth": (b - r > 40) & (g - r > 40), "sting-krill": (r - g > 30) & (b - g > 40),
            "skitter-ray": (b - r > 45) & (b > 110)}[loai]


def keo_mau(moi, goc, loai):
    """Kéo trung vị màu thân về đúng bản đang dùng (Skitter Ray: về #6B9AD4)."""
    a, b = np.array(moi).astype(int), np.array(goc).astype(int)
    ma = mang(a, loai) & (a[..., 3] > 200)
    dich = (107, 154, 212) if loai == "skitter-ray" else np.median(b[mang(b, loai) & (b[..., 3] > 200)][:, :3], 0)
    a[..., :3][ma] = a[..., :3][ma] + (dich - np.median(a[ma][:, :3], 0)).astype(int)
    print(loai, "màu thân #%02X%02X%02X" % tuple(np.median(a.clip(0, 255)[ma][:, :3], 0).astype(int)))
    return Image.fromarray(a.clip(0, 255).astype(np.uint8))


def dai(p, q):
    return float(np.hypot(p[0] - q[0], p[1] - q[1]))


def sang(rgb):
    c = rgb / 255
    c = np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
    return float(np.median(c @ [.2126, .7152, .0722]))


def tuong_phan(hinh, nen):
    """Tỉ lệ WCAG giữa độ sáng trung vị của hình và của nền ngay sau nó."""
    m = np.array(hinh.getchannel("A")) > 160
    x, y = (nen.width - hinh.width) // 2, (nen.height - hinh.height) // 2
    a = sang(np.array(hinh.convert("RGB"), float)[m])
    b = sang(np.array(nen.crop((x, y, x + hinh.width, y + hinh.height)).convert("RGB"), float)[m])
    return (max(a, b) + .05) / (min(a, b) + .05)


def so(v):
    return f"{v:.1f}".replace(".", ",")


def main():
    to = Image.new("RGBA", (1920, 1080), TT.NEN)
    d = ImageDraw.Draw(to)
    f, MUC, MO = TT.f, TT.MUC, TT.MO
    d.text((40, 14), "DÁNG CHÍNH BỐN LOÀI, BẢN CHỈNH CHO CỠ THẬT", font=f(34, True), fill=MUC)
    d.text((40, 60), "Trái: bản đang dùng. Phải: bản mới. Cỡ thân theo GDD không đổi. Cỡ thật: 1080p, 108 px mỗi u.", font=f(19), fill=MO)
    d.text((1880, 30), "Ảnh AI, concept, chưa duyệt", font=f(18, True), fill="#B4471A", anchor="ra")
    nen = TT.nen_nho().convert("RGBA")
    troi, xac = nen.crop((240, 30, 460, 190)), nen.crop((1290, 40, 1510, 200))
    for y, chu in ((440, "Tô đen, cùng cỡ"), (625, "Cỡ thật trên trời tối"), (815, "Cỡ thật trên xác tàu"), (990, "Tương phản thân với nền")):
        d.text((40, y), chu, font=f(17, True), fill=MUC)
    for i, loai in enumerate(LOAI):
        x0 = 40 + i * 460
        u, px, vien = LOAI[loai][4:]
        goc = cu(loai)
        if loai in MOI:
            anh, pc, pm = MOI[loai]
            im = keo_mau(sach(anh), goc, loai)
            if loai == "driftmoth":
                im = ghep_dau(keo_mau(sach("driftmoth-v1-1"), goc, loai), im)
            moi = im.crop(im.getbbox())
            k_cu = u * 108 / px
            cap = [(goc, k_cu, vien), (moi, k_cu * dai(*pc) / dai(*pm), (2, (216, 226, 245)) if loai == "skitter-ray" else vien)]
            moi.save(C / f"{loai}.png")
        else:
            cap = [(goc, 108 / px, vien)]
            goc.save(C / f"{loai}.png")
        ten, co_, sua = TEN[loai]
        d.text((x0 + 220, 98), f"{ten}, {co_.lower()}", font=f(22, True), fill=MUC, anchor="ma")
        d.text((x0 + 220, 128), sua, font=f(16), fill=MO, anchor="ma")
        o = 440 // len(cap)
        z = min(min((o - 16) / (im.width * k), 240 / (im.height * k)) for im, k, _ in cap)
        for j, (im, k, v) in enumerate(cap):
            cx = x0 + j * o + o // 2
            to_ = TT.co(im, k * z)
            to.alpha_composite(to_, (cx - to_.width // 2, 290 - to_.height // 2))
            d.text((cx, 414), ("đang dùng", "bản mới")[j] if len(cap) == 2 else "đang dùng và bản mới", font=f(15), fill=MO, anchor="ma")
            den = TT.co(im, k * min(z, 118 / max(i2.height * k2 for i2, k2, _ in cap)))
            s = Image.new("RGBA", den.size, (16, 16, 24, 255))
            s.putalpha(den.getchannel("A"))
            to.alpha_composite(s, (cx - s.width // 2, 540 - s.height // 2))
            that = TT.co(im, k)
            co_vien = TT.vien(that, *v)
            for y, n, ten_nen in ((648, troi, "trời"), (838, xac, "xác")):
                o_nen = n.resize((o - 8, 150)) if o > 220 else n.crop((4, 5, 216, 155))
                if o > 220:
                    o_nen = nen.crop((240 if y == 648 else 1180, 40, (240 if y == 648 else 1180) + o - 8, 190))
                t = tuong_phan(that, o_nen)
                print(loai, ("cũ", "mới")[j], ten_nen, "thân", so(t), "kèm viền", so(tuong_phan(co_vien, o_nen)))
                o_nen.alpha_composite(co_vien, ((o_nen.width - co_vien.width) // 2, (o_nen.height - co_vien.height) // 2))
                to.alpha_composite(o_nen, (x0 + j * o + 4, y))
                d.text((cx, 1012 if y == 648 else 1032), f"{ten_nen} {so(t)} : 1", font=f(16, j == len(cap) - 1), fill=MUC, anchor="ma")
        if i:
            d.line((x0 - 8, 100, x0 - 8, 1040), fill="#CFCCC6", width=2)
    d.text((40, 1055), "Vàng và đỏ chỉ dùng khi báo đòn nên dáng này không có. Viền sáng quanh hình ở hàng cỡ thật vẽ bằng code như trong game.", font=f(15), fill=MO)
    to.convert("RGB").save(C / "dang-bon-loai.png")


if __name__ == "__main__":
    main()
