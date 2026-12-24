"""Man menu chinh UI-01 (ART-85). python -X utf8 -I dung.py          -> nen tam bang code, menu-v1.png + menu-trang-thai.png
                                 python -X utf8 -I dung.py gen/x.png -> thay nen sinh, nen-khoang.png + menu-v2.png"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont
from scipy import ndimage

O = Path(__file__).resolve().parent
TRAM = O.parents[1] / "16-concept-art-v2/tram/02-buong-v1-1.png"
W, H = 1920, 1080
DEM, VIEN, NGA, CAM = (12, 16, 48), (7, 9, 30), (243, 239, 230), (251, 165, 38)
MUC = ["Chơi tiếp", "Thế giới mới", "Tham gia", "Cài đặt", "Thoát"]
NEN_CHU = []  # mau nen sang nhat duoi tung dong chu, de kiem tuong phan


def font(co, kieu="Medium"):
    f = ImageFont.truetype(str(Path.home() / "AppData/Local/Microsoft/Windows/Fonts/SpaceGrotesk-VariableFont_wght.ttf"), co)  # OFL, du dau tieng Viet
    f.set_variation_by_axes([{"Light": 300, "Medium": 500, "SemiBold": 600, "Bold": 700}[kieu]])
    return f


def sang(to, x, y, rx, ry, mau, luc):
    """Quang sang cong don."""
    m = Image.new("L", to.size)
    ImageDraw.Draw(m).ellipse((x - rx, y - ry, x + rx, y + ry), fill=int(255 * luc))
    m = m.filter(ImageFilter.GaussianBlur(min(rx, ry) * .55))
    lop = Image.composite(Image.new("RGB", to.size, mau), Image.new("RGB", to.size), m)
    return ImageChops.screen(to, lop)


def buong(i, cao, xoay, toi):
    """Cat buong thu i tren to bon trang thai."""
    a = np.asarray(Image.open(TRAM).convert("RGB")).astype(int)
    c = a.shape[1] / 4
    o = a[:, round(i * c):round((i + 1) * c)]
    mn = np.abs(o - a[5, 5]).max(2) > 22
    lo, n = ndimage.label(mn)
    mn = ndimage.binary_fill_holes(lo == 1 + np.argmax(ndimage.sum(mn, lo, range(1, n + 1))))
    im = Image.fromarray(o.astype(np.uint8)).convert("RGBA")
    im.putalpha(Image.fromarray(mn.astype(np.uint8) * 255))
    im = im.crop(im.getbbox()).rotate(xoay, Image.BICUBIC, expand=True)
    im = im.crop(im.getbbox())
    im = im.resize((round(im.width * cao / im.height), cao), Image.LANCZOS)
    r, g, b, al = im.split()
    mau = Image.blend(Image.merge("RGB", (r, g, b)), Image.new("RGB", im.size, DEM), toi)
    mau.putalpha(al)
    return mau


def nen_tam():
    to = Image.new("RGB", (W, H), DEM)
    d = ImageDraw.Draw(to)
    rng = np.random.default_rng(7)
    # vo tau: cac tam tren va duoi, toi dan ra mep
    for y0, y1, dy in ((40, 292, 1), (778, 1040, -1)):
        y = y0
        while y < y1:
            h = int(rng.integers(34, 66))
            x = -20
            while x < W:
                w = int(rng.integers(80, 260))
                t = (y - y0) / (y1 - y0) if dy > 0 else 1 - (y - y0) / (y1 - y0)
                mau = tuple(int(v) for v in np.array((9, 11, 34)) + np.array((24, 26, 46)) * max(t, 0))
                d.rounded_rectangle((x + 3, y + 3, x + w - 3, y + h - 3), 7, fill=mau, outline=VIEN, width=3)
                if rng.random() < .3:
                    d.line((x + 16, y + h // 2, x + w - 16, y + h // 2), fill=VIEN, width=5)
                x += w
            y += h
    # long khoang: vach, san, xa tran
    d.rectangle((0, 300, W, 770), fill=(33, 34, 76))
    for x in range(40, W, 190):
        d.rounded_rectangle((x, 336, x + 172, 650), 10, fill=(38, 39, 84), outline=(21, 22, 56), width=3)
        d.line((x + 22, 372, x + 150, 372), fill=(27, 28, 66), width=4)
    for y, h in ((300, 20), (320, 8), (706, 10), (744, 26)):
        d.rectangle((0, y, W, y + h), fill=(58, 57, 108), outline=VIEN, width=3)
    d.rectangle((0, 716, W, 744), fill=(27, 28, 64))
    for x in range(0, W, 120):
        d.line((x, 718, x - 46, 742), fill=(44, 44, 90), width=3)
    for x in (880, 1190, 1455):  # ong treo
        d.line((x, 326, x, 368, x + 46, 392, x + 46, 420), fill=VIEN, width=13, joint="curve")
        d.line((x, 326, x, 368, x + 46, 392, x + 46, 420), fill=(70, 66, 112), width=7, joint="curve")
    # o cua tron nhin ra xac tau
    cx, cy = 1822, 500
    d.ellipse((cx - 128, cy - 128, cx + 128, cy + 128), fill=(72, 70, 120), outline=VIEN, width=4)
    d.ellipse((cx - 102, cy - 102, cx + 102, cy + 102), fill=(9, 12, 40), outline=VIEN, width=4)
    for _ in range(55):
        a, r = rng.random() * 6.28, rng.random() ** .5 * 96
        d.point((cx + r * np.cos(a), cy + r * np.sin(a)), fill=(196, 204, 240))
    d.polygon([(cx - 80, cy + 20), (cx - 20, cy - 26), (cx + 16, cy - 8), (cx - 2, cy + 6), (cx + 26, cy + 18), (cx - 34, cy + 46)], fill=(70, 68, 112), outline=VIEN)
    d.polygon([(cx + 30, cy - 34), (cx + 72, cy - 48), (cx + 60, cy - 14), (cx + 40, cy - 8)], fill=(58, 56, 98), outline=VIEN)
    for g in range(0, 360, 45):
        x, y = cx + 115 * np.cos(np.radians(g)), cy + 115 * np.sin(np.radians(g))
        d.ellipse((x - 5, y - 5, x + 5, y + 5), fill=(33, 34, 76))
    # ban may
    d.rounded_rectangle((1190, 606, 1470, 712), 10, fill=(62, 60, 104), outline=VIEN, width=4)
    d.rectangle((1178, 592, 1482, 614), fill=(104, 98, 140), outline=VIEN, width=4)
    for x in (1214, 1262, 1310):
        d.rounded_rectangle((x, 636, x + 34, 656), 4, fill=(40, 40, 78), outline=VIEN, width=2)
    d.rectangle((1388, 640, 1446, 650), fill=(232, 122, 52))
    # quang sang quanh buong va man hinh
    to = sang(to, 1000, 520, 260, 300, (32, 140, 132), .55)
    to = sang(to, 1000, 718, 210, 40, (60, 200, 180), .5)
    to = sang(to, 1315, 478, 200, 150, (40, 96, 190), .45)
    # man hinh nhip tho, khong chu
    d = ImageDraw.Draw(to)
    d.rectangle((1308, 326, 1322, 404), fill=(70, 66, 112), outline=VIEN, width=3)
    d.rounded_rectangle((1218, 398, 1412, 540), 14, fill=(92, 88, 136), outline=VIEN, width=5)
    d.rounded_rectangle((1232, 412, 1398, 526), 6, fill=(16, 52, 108))
    d.line([(1240, 470), (1270, 470), (1282, 448), (1296, 494), (1308, 470), (1338, 470), (1350, 452), (1362, 486), (1374, 470), (1390, 470)], fill=(128, 214, 255), width=4, joint="curve")
    for i, h in enumerate((14, 24, 18, 30, 22, 12)):
        d.rectangle((1244 + i * 16, 516 - h, 1254 + i * 16, 516), fill=(78, 160, 236))
    # buong co nguoi (xanh ngoc), dung nghieng, va hai buong tat
    b = buong(1, 410, -14, .06)
    bx, by = 1000 - b.width // 2, 320
    to.paste(b, (bx, by), b)
    nguoi = Image.new("L", to.size)
    dn = ImageDraw.Draw(nguoi)
    dn.ellipse((993, 420, 1047, 478), fill=150)
    dn.polygon([(968, 500), (998, 478), (1036, 486), (1050, 516), (1014, 616), (984, 660), (958, 650), (966, 570)], fill=130)
    to.paste((14, 74, 92), (0, 0), nguoi.filter(ImageFilter.GaussianBlur(5)))
    to = sang(to, 1000, 510, 90, 170, (70, 214, 190), .3)
    for x, cao, xoay in ((1545, 278, -9), (1636, 250, -9)):
        b = buong(3, cao, xoay, .56)
        to.paste(b, (x - b.width // 2, 718 - cao), b)
    d = ImageDraw.Draw(to)
    d.rounded_rectangle((900, 710, 1110, 732), 8, fill=(84, 80, 126), outline=VIEN, width=4)
    # toi dan ra mep, phan sau cum chu khuat toi
    yy, xx = np.mgrid[0:H, 0:W].astype(float)
    k = np.clip((xx - 430) / 420, 0, 1) * .84 + .16
    k *= np.clip(1 - np.maximum(np.abs(yy - 535) - 210, 0) / 300, 0, 1)
    k *= np.clip(1 - np.maximum(xx - 1760, 0) / 420, 0, 1)
    a = np.asarray(to).astype(float)
    a = np.array(VIEN) * .7 + (a - np.array(VIEN) * .7) * k[..., None]
    return Image.fromarray(a.clip(0, 255).astype(np.uint8))


def phim(d, x, y, phim_, chu):
    """The phim kieu HUD, canh phai tai x, tra ve mep trai."""
    f, fk = font(20), font(20, "Bold")
    x -= d.textlength(chu, font=f)
    d.text((x, y), chu, font=f, fill=NGA, anchor="lm")
    for k in reversed(phim_):
        w = max(34, d.textlength(k, font=fk) + 20)
        x -= w + (10 if k == phim_[-1] else 6)
        d.rounded_rectangle((x, y - 16, x + w, y + 16), 7, fill=NGA)
        if k in "▲▼":
            s = -1 if k == "▲" else 1
            d.polygon([(x + 10, y - 5 * s), (x + 24, y - 5 * s), (x + 17, y + 6 * s)], fill=DEM)
        else:
            d.text((x + w / 2, y), k, font=fk, fill=DEM, anchor="mm")
    return x


def menu(nen, chon=0, co_the_gioi=True, hoi_thoat=False):
    to = nen.copy()
    logo = Image.open(O.parent / "logo/lead/the-novent-logo.png").convert("RGBA")
    logo = logo.resize((620, round(logo.height * 620 / logo.width)), Image.LANCZOS)
    to.paste(logo, (150, 338), logo)
    d = ImageDraw.Draw(to, "RGBA")
    d.rectangle((150, 430, 769, 431), fill=NGA + (153,))
    ds = MUC if co_the_gioi else MUC[1:]
    y = 476
    for i, m in enumerate(ds):
        dang = i == chon
        x = 150 + 12 * dang
        NEN_CHU.append(np.asarray(nen)[y - 20:y + 20, x:x + 300].reshape(-1, 3))
        d.text((x, y), m, font=font(34, "SemiBold" if dang else "Medium"), fill=CAM if dang else NGA, anchor="lm")
        if dang:
            d.polygon([(130, y - 11), (148, y), (130, y + 11)], fill=CAM)
        if m == "Chơi tiếp":
            d.text((x, y + 36), "Ember, ngày 3", font=font(22), fill=(176, 176, 204), anchor="lm")
            y += 30
        y += 58
    d.text((40, H - 40), "Bản dựng 0.1.0", font=font(18), fill=(150, 150, 184), anchor="lm")
    x = phim(d, W - 40, H - 40, ["Enter"], "để vào")
    phim(d, x - 34, H - 40, ["▲", "▼"], "để chọn")
    if hoi_thoat:
        d.rectangle((0, 0, W, H), fill=VIEN + (185,))
        d.rounded_rectangle((680, 420, 1240, 660), 18, fill=(30, 32, 72), outline=(110, 108, 160), width=3)
        d.text((960, 490), "Thoát game?", font=font(36, "SemiBold"), fill=NGA, anchor="mm")
        d.rounded_rectangle((720, 560, 940, 620), 10, outline=(150, 150, 184), width=2)
        d.text((830, 590), "Thoát", font=font(28), fill=NGA, anchor="mm")
        d.rounded_rectangle((980, 560, 1200, 620), 10, fill=CAM)  # mac dinh la lua chon an toan
        d.text((1090, 590), "Ở lại", font=font(28, "SemiBold"), fill=DEM, anchor="mm")
    return to


def trang_thai(nen):
    to = Image.new("RGB", (W, H), (58, 60, 82))
    d = ImageDraw.Draw(to)
    for i, (ten, im) in enumerate((("Lần đầu mở game: ẩn Chơi tiếp", menu(nen, 0, False)), ("Hộp hỏi thoát, chọn sẵn Ở lại", menu(nen, 4, hoi_thoat=True)))):
        x = 12 + i * 954
        d.text((x, 30), ten, font=font(24, "SemiBold"), fill=NGA, anchor="lm")
        to.paste(im.resize((942, 530), Image.LANCZOS), (x, 56))
    for i, m in enumerate(MUC):
        x = 12 + i * 382
        d.text((x, 626), f"Đang chọn: {m}", font=font(22, "SemiBold"), fill=NGA, anchor="lm")
        to.paste(menu(nen, i).crop((112, 446, 480, 866)), (x, 650))
    return to


def tuong_phan(a, b):
    def L(c):
        c = np.asarray(c, float) / 255
        c = np.where(c <= .03928, c / 12.92, ((c + .055) / 1.055) ** 2.4)
        return c @ [.2126, .7152, .0722]
    return (L(a) + .05) / (L(b) + .05)


if __name__ == "__main__":
    if len(sys.argv) > 1:
        nen = Image.open(sys.argv[1]).convert("RGB")
        k = max(W / nen.width, H / nen.height)
        nen = nen.resize((round(nen.width * k), round(nen.height * k)), Image.LANCZOS)
        nen = nen.crop(((nen.width - W) // 2, (nen.height - H) // 2, (nen.width + W) // 2, (nen.height + H) // 2))
        nen.save(O / "nen-khoang.png")
        k = np.clip((760 - np.arange(W)) / 320, 0, 1)[None, :, None] * .72  # lot toi sau cum chu ben trai
        nen = Image.fromarray((np.asarray(nen) * (1 - k) + np.array(VIEN) * k).astype(np.uint8))
        menu(nen).save(O / "menu-v2.png")
    else:
        nen = nen_tam()
        menu(nen).save(O / "menu-v1.png")
    trang_thai(nen).save(O / "menu-trang-thai.png")
    xau = max(np.concatenate(NEN_CHU), key=lambda c: c @ [.2126, .7152, .0722])
    tp = tuong_phan(NGA, xau), tuong_phan(CAM, xau), tuong_phan((176, 176, 204), xau)
    print("tuong phan chu thuong, chu chon, dong phu tren nen sang nhat:", [round(float(v), 1) for v in tp])
    assert min(tp) >= 4.5
