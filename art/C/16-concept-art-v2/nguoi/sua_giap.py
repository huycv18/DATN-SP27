"""Sửa bằng code trên ảnh xoay của Daskel và Maro: huy hiệu ba vạch, gáy Daskel navy, băng eo góc sau và mũi thấp của Maro.
Chạy: python -X utf8 sua_giap.py  (ra gen/daskel-xoay-d.png, gen/maro-lo-mat-b.png, gen/maro-cai-trang-d.png)
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

from ghep_mat import thay

MUC, K = (26, 28, 68), 8


def ve(im, hinh, box):
    """Vẽ nét mịn: phóng 8 lần rồi thu về, chỉ trong box."""
    x0, y0, x1, y1 = box
    lon = im.crop(box).resize(((x1 - x0) * K, (y1 - y0) * K), Image.NEAREST)
    d = ImageDraw.Draw(lon)
    for q, mau in hinh:
        d.rectangle([round((v - o) * K) for v, o in zip(q, (x0, y0, x0, y0))], fill=mau)
    im.paste(lon.resize((x1 - x0, y1 - y0), Image.BOX), (x0, y0))


def huy_hieu(im, cx, cy, xoa, luc, tl=1, vach=(-1, 0, 1)):
    """Xóa hình thoi bằng màu vải quanh đó, vẽ ba vạch đứng, vạch giữa dài hơn. tl: bề ngang co theo góc quay."""
    x0, y0, x1, y1 = xoa[0] - 5, xoa[1] - 7, xoa[2] + 5, xoa[3] + 7  # phủ cả nét viền
    m = Image.new("L", im.size)
    ImageDraw.Draw(m).polygon([((x0 + x1) / 2, y0), (x1, (y0 + y1) / 2), ((x0 + x1) / 2, y1), (x0, (y0 + y1) / 2)], fill=255)
    a, w = np.asarray(im, float), np.asarray(m.filter(ImageFilter.GaussianBlur(1)), float)[..., None] / 255
    vai = ((np.asarray(m) == 0) & (a.min(2) > 195)).astype(float)[..., None]  # vải sạch quanh huy hiệu
    lo = lambda v: ndimage.gaussian_filter(v, (9, 9, 0))
    nen = lo(a * vai) / np.maximum(lo(vai), 1e-6) + np.random.default_rng(1).normal(0, 1.2, a.shape[:2])[..., None]
    im.paste(Image.fromarray((a * (1 - w) + nen * w).round().clip(0, 255).astype("uint8")))
    ve(im, [h for v in vach for w, mau in ((4, MUC), (2.6, luc)) for h in [((cx + v * 11 * tl - w * tl, cy - (17 if v == 0 else 11) - (w - 2.6), cx + v * 11 * tl + w * tl, cy + (17 if v == 0 else 11) + (w - 2.6)), mau)]],
       (int(cx - 24), int(cy - 24), int(cx + 24), int(cy + 24)))


def gay(im, tam, co):
    """Gáy Daskel: lòng đầu thành navy như cổ, chừa mép mặt nạ trắng, dưới mở thông xuống cổ."""
    a = np.asarray(im, float).copy()
    vung, _ = ndimage.label(a.min(2) > 120)
    dau = ndimage.binary_fill_holes(vung == vung[tam[1], tam[0]])
    sau = ndimage.gaussian_filter(ndimage.distance_transform_edt(dau), 1.2)
    buoc = lambda v: np.clip(sau - v + .5, 0, 1)[..., None]  # mép mịn theo khoảng cách tới viền đầu
    navy = np.median(a[co[1]:co[1] + 8, co[0] - 4:co[0] + 5].reshape(-1, 3), 0)
    toi = ndimage.gaussian_filter((ndimage.binary_dilation(dau & (a[..., 0] < 215), iterations=2)).astype(float), 1)[..., None]
    day = np.nonzero(dau.any(1))[0].max()
    y, x = np.mgrid[:a.shape[0], :a.shape[1]]
    toi = toi * np.clip((day - 22 - y) / 25, 0, 1)[..., None]
    a = a * (1 - buoc(5)) + np.array(MUC) * buoc(5)
    a = a * (1 - buoc(7)) + navy * (1 - .18 * toi) * buoc(7)
    # mở cằm: xóa nét ngang giữa gáy và cổ, chuyển dần sang màu cổ sẵn có
    w = np.clip(13.5 - np.abs(x - co[0]), 0, 1) * np.clip((y - day + 20) / 3, 0, 1) * np.clip((day + 14 - y) / 9, 0, 1)
    a = a * (1 - w[..., None]) + navy * w[..., None]
    return Image.fromarray(a.round().clip(0, 255).astype("uint8"))


def mui(im, cot, goc, da):
    """Ghép vùng mũi mới từ gen/maro-mui-1.png (hai ô 200 px)."""
    s = Image.open("gen/maro-mui-1.png").convert("RGB")
    s = s.resize((400, round(s.height * 400 / s.width)), Image.LANCZOS).crop((cot * 200, 0, cot * 200 + 200, 200))
    box = (*goc, goc[0] + 200, goc[1] + 200)
    m = Image.new("L", (200, 200))
    ImageDraw.Draw(m).polygon(da, fill=255)
    im.paste(thay(im.crop(box), s, m), box)


if __name__ == "__main__":
    LD, LM = (149, 215, 74), (147, 238, 28)
    d = Image.open("gen/daskel-xoay-c-1.png").convert("RGB")
    huy_hieu(d, 223.5, 278, (206, 254, 242, 302), LD)
    huy_hieu(d, 697.5, 277, (683, 254, 713, 301), LD, .78)
    d = gay(d, (1545, 110), (1545, 185))
    d.save("gen/daskel-xoay-d.png")

    m = Image.open("gen/maro-lo-mat-a-1.png").convert("RGB")
    huy_hieu(m, 223, 264, (206, 240, 240, 289), LM)
    huy_hieu(m, 682, 263, (667, 240, 697, 288), LM, .78)
    a = np.asarray(m).copy()  # góc nghiêng: bỏ mép hình thoi cũ, chừa nét viền ngực
    for h in a[238:288, 1131:1147]:
        phai = np.nonzero(h.max(1) < 110)[0].max()
        h[:max(phai - 2, 0)][(h[:max(phai - 2, 0)].min(1) < 195)] = (244, 232, 216)
        h[h[:, 1] > h[:, 0].astype(int) + 25] = MUC
    m = Image.fromarray(a)
    m.paste(m.crop((1496, 336, 1586, 350)), (1496, 322))  # băng eo thứ ba ở góc sau
    mui(m, 1, (1010, 30), [(112, 40), (150, 40), (150, 104), (126, 104), (120, 80), (112, 74)])
    m.save("gen/maro-lo-mat-b.png")

    # mũ trùm xếp nếp thấy được từ trước và sau, cổ trong navy, mũi thấp: bốn đầu ở gen/maro-mu-1.png
    c = Image.open("gen/maro-cai-trang-c-1.png").convert("RGB")
    s = Image.open("gen/maro-mu-1.png").convert("RGB").resize((800, 400), Image.LANCZOS)
    nen = np.median(np.asarray(c)[:30].reshape(-1, 3), 0)
    for i, x in enumerate((25, 440, 890, 1335)):
        o = (i % 2 * 400, i // 2 * 200)
        co = [(268, 160), (268, 197), (166, 197), (166, 160)] if i < 3 else []  # góc sau không thấy cổ trong, giữ cổ áo cũ
        k = Image.new("L", (400, 200))
        ImageDraw.Draw(k).polygon([(0, 0), (400, 0), (400, 160), *co, (0, 160)], fill=255)
        a = np.asarray(s.crop((*o, o[0] + 400, o[1] + 200))).copy()
        vung, _ = ndimage.label(np.abs(a.astype(int) - np.median(a[3:8].reshape(-1, 3), 0)).max(2) < 14)
        a[:145][vung[:145] == vung[4, 4]] = nen  # nền về đúng màu nền cũ, chừa cổ áo vì bóng cổ áo gần màu nền
        c.paste(thay(c.crop((x, 30, x + 400, 230)), Image.fromarray(a), k), (x, 30))
    c.save("gen/maro-cai-trang-d.png")
