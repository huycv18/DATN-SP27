"""Tờ dáng bay 1920x1080 và PNG nền trong từng dáng ở dang/. Chạy: python -X utf8 ghep_bay.py [khong-lua]
Lửa đẩy là lớp rời (dang/lua.png), không có vòi. Hàng dưới là cỡ thật: Việt 108 px, Niamh 86 px ở dáng lơ lửng, các dáng khác cùng tỉ lệ.
"""
import sys
from importlib.util import find_spec
from types import ModuleType

import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

if not find_spec("cv2"):  # chỉ cat_nen() cần cv2, tờ này không gọi tới
    sys.modules["cv2"] = ModuleType("cv2")
from ghep_xoay import CAM, HONG, XAM, cam, hong, keo
from ghep_to import CHU, NEN, font

TEN = ("Lơ lửng", "Lơ lửng, quay lưng", "Bay tới", "Trúng đòn", "Ngất")
LUA = "khong-lua" not in sys.argv
# nguồn; các mảng nắp ba lô AI để trắng, tô lại màu nhấn; điểm lửa ra ở dáng bay tới (theo ảnh nguồn), góc xoay, chiều dài lửa
NGUON = {
    "viet": ("gen/bay-viet-a-1.png", [
        [(171, 41), (185, 50), (195, 62), (199, 71), (262, 49), (255, 40), (245, 31), (232, 27), (222, 26), (205, 29), (185, 36)],
        [(1205, 68), (1220, 82), (1230, 97), (1233, 104), (1295, 84), (1291, 75), (1282, 64), (1270, 56), (1255, 54), (1242, 56), (1217, 64)],
        [(301, 517), (314, 526), (322, 540), (327, 557), (389, 540), (387, 532), (380, 521), (367, 512), (352, 509), (342, 507), (327, 510)],
        [(905, 508), (917, 517), (930, 530), (936, 538), (942, 530), (955, 520), (970, 514), (985, 513), (1000, 515), (1015, 507), (1007, 497),
         (997, 489), (985, 483), (974, 481), (962, 483), (935, 495)]], (1112, 178), 52, 200),
    "niamh": ("gen/bay-niamh-a-1.png", [], (1122, 180), 52, 165),
}


def nap(a, vung, mau):
    """Nhân màu nhấn lên vải trắng trong đa giác, chừa nét mực."""
    m = Image.new("L", (a.shape[1], a.shape[0]))
    for ds in vung:
        ImageDraw.Draw(m).polygon(ds, fill=255)
    w = np.asarray(m.filter(ImageFilter.GaussianBlur(.6)), float) / 255 * np.clip((a[..., :3].max(2) - 80) / 90, 0, 1)
    a[..., :3] = a[..., :3] * (1 - w[..., None]) + a[..., :3] * mau / (245, 236, 224) * w[..., None]


def ve_thoi(a, tam, r):
    """Dáng ngất: thân nghiêng 45 độ nên hình thoi nhìn ra ô vuông, dễ nhầm slot □. Lấp bằng vải bên cạnh, vẽ lại hình thoi đứng hơn."""
    x, y = tam
    o = a[y - r - 3:y + r + 4, x - r - 3:x + r + 4, :3]
    cu = ndimage.binary_dilation(o[..., 1] > 95, iterations=3)
    gan = ndimage.distance_transform_edt(cu, return_distances=False, return_indices=True)
    vai = ndimage.gaussian_filter(o[gan[0], gan[1]], (2, 2, 0))
    o[cu] = vai[cu]
    k = 4
    o = Image.new("L", (60 * k, 60 * k))
    c = [(30 * k + dx * k, 30 * k + dy * k) for dx, dy in ((0, -15), (11, 0), (0, 15), (-11, 0))]
    ImageDraw.Draw(o).line(c + c[:2], fill=255, width=3 * k + 1, joint="curve")
    w = np.asarray(o.rotate(12, Image.BICUBIC).resize((60, 60), Image.BOX), float)[..., None] / 255
    v = a[y - 30:y + 30, x - 30:x + 30, :3]
    v[:] = v * (1 - w) + np.array((250, 240, 236)) * w
    return a


MUC = np.array((38, 38, 72), float)


def phu(a, ve, mau, mo=.5):
    """Vẽ một mảng hay nét lên ảnh: ve(d, k) vẽ trên khung phóng k lần, mau là màu hoặc mảng màu cùng cỡ ảnh."""
    k = 4
    m = Image.new("L", (a.shape[1] * k, a.shape[0] * k))
    ve(ImageDraw.Draw(m), k)
    w = np.asarray(m.resize((a.shape[1], a.shape[0]), Image.BOX).filter(ImageFilter.GaussianBlur(mo)), float)[..., None] / 255
    a[..., :3] = a[..., :3] * (1 - w) + mau * w


def lung(a):
    """Niamh quay lưng: hông là vải dày phẳng như góc Sau đã duyệt, một đường may thẳng nhạt, đai navy đủ bề ngang eo."""
    def dg(ds):
        return lambda d, k: d.polygon([(x * k, y * k) for x, y in ds], fill=255)
    hat = a[..., :3] - ndimage.gaussian_filter(a[..., :3], (2, 2, 0))
    hat = np.clip(hat, -6, 6) * .6
    hong_ = [(628, 270), (620, 283), (615, 300), (614, 315), (617, 327), (624, 335), (634, 343.5), (646, 348), (655, 348.5), (665, 345), (671, 340.5), (679, 333),
             (683, 341), (690, 347.5), (700, 351.5), (710, 352), (721, 348.5), (734, 341.5), (740, 334), (746, 320), (749.5, 305), (748.5, 291), (742, 271), (738, 261), (731, 268), (720, 274), (700, 279), (660, 281), (648, 278.5), (638, 272), (632, 262)]
    phu(a, dg(hong_), np.array((237, 226, 213)) + hat)
    phu(a, dg([(744, 280), (748.5, 291), (749.5, 305), (746, 320), (740, 334), (734, 341.5), (726, 346), (735, 332), (740, 315), (741, 300)]), np.array((190, 180, 190)) + hat, .8)
    phu(a, lambda d, k: [d.line((684 * k, y * k, 683.5 * k, (y + 3) * k), fill=150, width=k) for y in range(302, 331, 6)], np.array((150, 145, 160)), .3)
    t = np.linspace(0, 1, 40)
    duoi = [(625.5 + 118.5 * u, 268 + 4 * 27 * u * (1 - u)) for u in t]
    tren = [(738, 259), (731, 267), (720, 273), (700, 277.5), (681, 279.5), (660, 279.5), (648, 277), (638, 271), (632, 260)]
    phu(a, dg(duoi + tren), np.array((74, 78, 116)) + hat)
    phu(a, lambda d, k: d.line([(x * k, y * k) for x, y in duoi], fill=255, width=round(1.8 * k)), MUC)
    phu(a, lambda d, k: d.line([(x * k, y * k) for x, y in tren], fill=255, width=round(1.8 * k)), MUC)


def may_ngang(a):
    """Niamh lơ lửng: xóa hai lông mày chau, vẽ lại ngang theo trục mắt."""
    for x0, y0, x1, y1 in ((265, 112, 284, 121), (287, 103, 298, 113)):
        o = a[y0:y1, x0:x1, :3]
        da = (o[..., 0] > 200) & (o[..., 0] - o[..., 2] > 50)
        toi = ndimage.binary_dilation(~da, iterations=1)
        toc = ndimage.gaussian_filter(o, (1, 1, 0))[..., 0] < 125  # tóc và viền mũ ở mép ô thì giữ
        nhan, n = ndimage.label(toc)
        for i in range(1, n + 1):
            v = nhan == i
            if v[:, -1].any() or v[0].any() or v[:, 0].any():
                toi &= ~ndimage.binary_dilation(v, iterations=1)
        gan = ndimage.distance_transform_edt(~da, return_distances=False, return_indices=True)
        o[toi] = ndimage.gaussian_filter(o[gan[0], gan[1]], (1, 1, 0))[toi]
    for ds in ([(266.5, 119.6), (272, 116.2), (278, 114.0), (282.5, 113.0), (282.8, 114.8), (278, 115.9), (272, 118.0)],
               [(288.6, 111.2), (292, 108.6), (296.4, 107.0), (296.6, 108.3), (292.6, 110.1), (289.2, 112.2)]):
        phu(a, lambda d, k: d.polygon([(x * k, y * k) for x, y in ds], fill=255), np.array((66, 48, 52)), .35)


def mat_xam(a, o_mat):
    """Tròng mắt xanh về xám đen như tờ biểu cảm."""
    for x0, y0, x1, y1 in o_mat:
        o = a[y0:y1, x0:x1, :3]
        w = np.clip((o[..., 2] - o[..., 0] + 4) / 16, 0, 1)[..., None]
        o[:] = o * (1 - w) + (o.mean(2, keepdims=True) * .85 + (4, 2, 6)) * w


# màu da đo trên turnaround đã duyệt, ô mặt trong ảnh nguồn
DA = {"viet": (250, 185, 139), "niamh": (252, 208, 191)}
MAT = {"viet": [(215, 80, 300, 170), (1240, 130, 1335, 220), (335, 590, 435, 695), (960, 535, 1060, 635)],
       "niamh": [(225, 75, 320, 165), (1220, 90, 1315, 185), (305, 610, 405, 705), (885, 590, 1000, 690)]}


def da_sang(a, o_mat, dich):
    """Kéo da mặt về màu đã duyệt, giữ bóng và nét."""
    for x0, y0, x1, y1 in o_mat:
        o = a[y0:y1, x0:x1, :3]
        r, g, b = np.moveaxis(o, 2, 0)
        m = (r > 135) & (r - g > 22) & (r - g < 95) & (r - b > 38) & (g - b < 62) & (g - b > 4)
        nhan, n = ndimage.label(m)
        m = np.isin(nhan, 1 + np.flatnonzero(ndimage.sum_labels(m, nhan, range(1, n + 1)) > 60))
        goc = np.median(o[m & (r > 200)], 0)
        w = ndimage.gaussian_filter(ndimage.binary_closing(m).astype(float), .7)[..., None]
        o[:] = np.clip(o * (1 + w * (np.array(dich) / goc - 1)), 0, 255)


def tach(ai):
    """Năm dáng, trái sang phải, hàng trên rồi hàng dưới: (ảnh RGBA, góc trên trái trong ảnh nguồn)."""
    f, vung, *_ = NGUON[ai]
    a = np.asarray(Image.open(f).convert("RGBA"), float).copy()
    mau, loc = (CAM, cam) if ai == "viet" else (HONG, hong)
    nap(a, vung, mau)
    if ai == "niamh":
        a = ve_thoi(a, (1016, 681), 13)
        lung(a)
        may_ngang(a)
        mat_xam(a, [(265, 115, 283, 129), (287, 108, 299, 120), (1259, 133, 1281, 149), (1282, 127, 1298, 142)])
    a[..., :3] = keo(a[..., :3], loc(a[..., :3]) & (a[..., 3] > 200), mau)
    da_sang(a, MAT[ai], DA[ai])
    nhan, n = ndimage.label(a[..., 3] > 60)
    to = np.argsort(ndimage.sum_labels(np.ones_like(nhan), nhan, range(1, n + 1)))[::-1][:5] + 1
    hop = ndimage.find_objects(nhan)
    to = sorted(to, key=lambda i: (hop[i - 1][0].start > 400, hop[i - 1][1].start))
    ra = []
    for i in to:
        b = a.copy()
        b[..., 3] *= ndimage.binary_dilation(ndimage.binary_fill_holes(nhan == i) & (nhan >= 0) & ((nhan == i) | (a[..., 3] > 60)), iterations=1)
        y, x = hop[i - 1]
        ra.append((Image.fromarray(b.round().astype("uint8")).crop((x.start - 2, y.start - 2, x.stop + 2, y.stop + 2)), (x.start - 2, y.start - 2)))
    return ra


def lua(dai, goc):
    p = Image.open("../trang-bi-mac/manh/phut-b1.png")
    return p.resize((round(p.width * dai / p.height * .62), dai), Image.LANCZOS).rotate(-goc, Image.BICUBIC, expand=True)


def gan_lua(im, o, ai):
    """Đặt lửa sau người. Trả ảnh rộng thêm và độ lệch."""
    _, _, (px, py), goc, dai = NGUON[ai]
    l, r = lua(dai, goc), np.radians(goc)
    cx, cy = px - o[0] - np.sin(r) * dai / 2, py - o[1] + np.cos(r) * dai / 2
    x, y = round(cx - l.width / 2), round(cy - l.height / 2)
    trai, tren = max(0, -x), max(0, -y)
    t = Image.new("RGBA", (im.width + trai, max(im.height + tren, y + tren + l.height)))
    t.alpha_composite(l, (x + trai, y + tren))
    t.alpha_composite(im, (trai, tren))
    return t


def main():
    to = Image.new("RGB", (1920, 1080), NEN)
    d = ImageDraw.Draw(to)
    canh = Image.open("../vanh-dai/canh-v1-1.png").convert("RGB")
    troi = canh.crop((0, 330, 820, 592))
    for x in range(30, 1890, 690):
        to.paste(troi.crop((0, 0, min(690, 1890 - x), 170)), (x, 880))
    for r, (ai, ten, mau, px) in enumerate((("viet", "VIỆT", CAM, 108), ("niamh", "NIAMH", HONG, 86))):
        d.text((30, 14 + r * 430), ten, font=font(36), fill=tuple(int(v) for v in mau))
        hinh = tach(ai)
        assert len(hinh) == 5, len(hinh)
        s = px / hinh[0][0].height
        for k, (im, _) in enumerate(hinh):
            im.save(f"dang/{ai}-bay-{k + 1}.png")
        ds = [gan_lua(im, o, ai) if k == 2 and LUA else im for k, (im, o) in enumerate(hinh)]
        t = min(1650 / sum(im.width for im in ds), 376 / max(im.height for im in ds))
        x = 150
        for k, im in enumerate(ds):
            v = im.resize((round(im.width * t), round(im.height * t)), Image.LANCZOS)
            to.paste(v, (x, 30 + r * 430 + (380 - v.height) // 2), v)
            d.text((x + v.width / 2 - d.textlength(TEN[k], font=font(22)) / 2, 412 + r * 430), TEN[k], font=font(22), fill=CHU)
            x += v.width + (1740 - t * sum(i.width for i in ds)) / 4
            x = round(x)
            v = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
            to.paste(v, (130 + k * 170 + r * 910 - v.width // 2, 965 - v.height // 2), v)
    d.text((30, 1056), "Ảnh AI, concept, GDM duyệt 2026-12-24", font=font(14, False), fill=XAM)
    t = "Hàng dưới: cỡ thật trong game, Việt 108 px, Niamh 86 px. Lửa đẩy là lớp rời, chưa có vòi phụt."
    d.text((1890 - d.textlength(t, font=font(14, False)), 1056), t, font=font(14, False), fill=XAM)
    lua(120, 0).save("dang/lua.png")
    to.save("dang-bay-hai-nguoi.png")


if __name__ == "__main__":
    main()
