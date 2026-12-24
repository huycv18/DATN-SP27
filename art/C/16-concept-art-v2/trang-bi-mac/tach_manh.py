"""gen/manh-a-1.png -> mười PNG nền trong ở manh/, cộng ba lô, vòi và túi bậc 0 cắt từ đồ mới. voi-b0 là vòi rời của đồ cũ, còn giữ vì nhan-vat/voi.py đọc. Chạy: python tach_manh.py"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

from cho_gan import VUNG
from than import GOC, Y0, bon_goc

HERE = Path(__file__).resolve().parent
CAM = (242, 107, 29)
XAM_DAM = .86  # giáp gốc hơi sáng, chìm vào vải trắng ở cỡ 108 px
VOI_DAM = (.66, .67, .71)  # vòi bậc 0 tách khỏi ba lô và hông trắng (GDM), một màu cho mọi tờ

O = {  # tên -> khung cắt trên ảnh sinh
    "binh-b1-sau": (90, 36, 355, 454), "binh-b1-nghieng": (476, 36, 614, 454), "giap-nguc-b1": (697, 89, 1041, 423),
    "giap-vai-b1": (1097, 97, 1366, 353), "giap-dui-b1": (1423, 58, 1688, 425), "voi-b0": (95, 559, 242, 786),
    "voi-b1": (339, 536, 732, 818), "phut-b0": (836, 558, 916, 771), "phut-b1": (1056, 528, 1290, 844), "tui-b1": (1380, 458, 1722, 866),
}


def la_cam(a):
    r, g, b = (a[..., i].astype(float) for i in range(3))
    return (r - b > 90) & (r > g * 1.35) & (a[..., 3] > 0)


def doi_slot(im, mau):
    """Kéo mảng cam về đúng màu slot, giữ sáng tối. Dùng chung cho Việt và Niamh."""
    a = np.array(im)
    m = la_cam(a)
    if m.sum() < 50:
        return im
    s = a[..., :3][m].astype(float)
    tl = s.max(1) / np.median(s.max(1))
    a[..., :3][m] = np.clip(tl[:, None] * mau, 0, 255)
    return Image.fromarray(a)


# cắt từ đồ mới (ART-64): ba lô kèm đèn, vòi liền ba lô, túi đùi. Đa giác theo hệ tọa độ của than.py
BA_LO = [[(1652.5, 145.5), (1655.0, 143.5), (1656.5, 138.5), (1664.5, 129.5), (1675.5, 123.0), (1685.5, 120.5), (1694.5, 120.5), (1708.5, 123.5), (1716.5, 128.5), (1719.5, 136.5), (1729.0, 136.5), (1730.5, 143.0), (1735.5, 149.0), (1737.0, 155.5), (1735.0, 163.5), (1731.5, 168.5), (1731.5, 220.0), (1730.0, 228.5), (1724.5, 233.0), (1660.0, 233.0), (1653.5, 228.5), (1652.5, 220.0)]]
VOI_LIEN = [[(1683.5, 228.5), (1701.5, 228.5), (1705.0, 243.0), (1704.5, 246.5), (1700.0, 248.5), (1684.5, 248.5), (1680.0, 246.5), (1679.5, 243.0)]]
TUI = VUNG["viet"]["truoc"]["tui_cu"]


def khoanh(im, ds, x0):
    """Cắt mảnh bậc 0 theo đúng nét viền đã đo, đi lại nét mực ở mép để không dính vải trắng hay nền."""
    m = Image.new("L", (im.width * 4, im.height * 4))
    for da in ds:
        ImageDraw.Draw(m).polygon([((x - x0) * 4, (y - Y0) * 4) for x, y in da], fill=255)
    trong = Image.fromarray(ndimage.binary_erosion(np.asarray(m) > 0, iterations=7).astype("uint8") * 255)
    m, trong = (np.asarray(k.resize(im.size, Image.BOX), float) for k in (m, trong))
    a = np.array(im).astype(float)
    t = (trong / 255)[..., None]
    a[..., :3] = a[..., :3] * t + np.array((28, 33, 66)) * (1 - t)
    a[..., 3] = m
    return Image.fromarray(a.round().astype("uint8"))


def got_vien(im, sau=6):
    """Gọt vải trắng và nền dính ngoài nét viền: bóc dần từ mép, gặp nét mực thì dừng."""
    a = np.array(im)
    sang = a[..., :3].max(2) > 118
    giu = a[..., 3] > 100
    for _ in range(sau):
        giu &= ~(sang & ~ndimage.binary_erosion(giu))
    giu = ndimage.binary_opening(giu)
    n, k = ndimage.label(giu)
    giu = n == 1 + np.argmax(np.bincount(n.ravel())[1:])
    a[..., 3] = np.where(giu, 255, 0)
    mep = giu & ~ndimage.binary_erosion(giu)
    a[..., :3][mep] = (28, 33, 66)  # mép là nét mực, hết pha màu nền
    a[..., 3][mep] = 190
    return Image.fromarray(a)


def tui_xam(im):
    """Thân túi navy sang xám vải, giữ dây, khóa và nét mực navy."""
    a = np.array(im)
    day = Image.new("L", im.size)
    for x0, y0, x1, y1 in ((0, 0, 342, 37), (151, 37, 198, 84), (148, 84, 195, 136), (142, 134, 200, 182), (150, 180, 193, 238), (94, 241, 126, 360), (214, 241, 245, 360)):
        ImageDraw.Draw(day).rectangle((x0, y0, x1, y1), fill=255)
    p = a[..., :3].astype(float)
    navy = (p[..., 2] > p[..., 0] + 14) & (np.asarray(day) == 0)
    t = np.clip((p.mean(2) - 42) / (np.median(p.mean(2)[navy]) - 42), 0, 1.25)[..., None]
    a[..., :3] = np.where(navy[..., None], np.clip((28, 33, 66) + t * (np.array((172, 169, 168)) - (28, 33, 66)), 0, 235), p)
    return Image.fromarray(a)


def cat():
    goc = Image.open(HERE / "gen" / "manh-a-1.png").convert("RGBA")
    for ten, k in O.items():
        im = goc.crop(k)
        a = np.array(im).astype(float)
        a[..., 3] = np.clip((a[..., 3] - 60) * 255 / 180, 0, 255)  # bỏ quầng mờ quanh nét
        if ten.startswith("binh"):  # bỏ hai khúc thân trơn (giữa hai đai, dưới đai) cho vừa lưng, không bóp méo nắp
            a = np.delete(a, np.r_[255 - k[1]:315 - k[1], 371 - k[1]:397 - k[1]], axis=0)
        if ten.startswith("giap"):
            a[..., :3] *= XAM_DAM
        if ten == "voi-b0":
            a[..., :3] *= VOI_DAM
        im = doi_slot(Image.fromarray(a.round().astype("uint8")), CAM)
        if ten == "tui-b1":
            im = tui_xam(im)
        im.crop(im.getchannel("A").getbbox()).save(HERE / "manh" / f"{ten}.png")
    v = bon_goc("viet")
    for ten, g, ds in (("ba-lo-b0", "sau", BA_LO), ("voi-b0-lien", "sau", VOI_LIEN), ("tui-b0", "truoc", TUI)):
        im = khoanh(v[g], ds, GOC[g])
        im.crop(im.getchannel("A").getbbox()).save(HERE / "manh" / f"{ten}.png")


if __name__ == "__main__":
    cat()
