"""Cai dat ban 3, khung net phan (ART-87). python -X utf8 -I dung_v3.py        -> cai-dat-v3-khung-phan.png (nen tam)
                                           python -X utf8 -I dung_v3.py gen/x.png -> nen-lien-lac-iso.png, cai-dat-v4.png, cai-dat-cac-the-v4.png"""
import importlib.util
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

sys.dont_write_bytecode = True
O = Path(__file__).resolve().parent
_q = importlib.util.spec_from_file_location("cai_dat", O / "dung.py")  # trung ten voi menu-chinh/dung.py
cd = importlib.util.module_from_spec(_q)
_q.loader.exec_module(cd)
CAM, DEM, KHUNG, MO, NGA, TAT, THE, H, W = cd.CAM, cd.DEM, cd.KHUNG, cd.MO, cd.NGA, cd.TAT, cd.THE, cd.H, cd.W
font, hang_phim, tam_giac, tuong_phan = cd.font, cd.hang_phim, cd.tam_giac, cd.tuong_phan

TAM = O.parents[1] / "16-concept-art-v2/tram/05-cat-mai-da-sua.png"
PHONG = 1.35  # phong to do dac trong nen
rng = np.random.default_rng(1)


def nhieu(shape, co):
    """Nhieu muot 0..1, hat co kich thuoc co = (cao, rong) pixel."""
    cy, cx = co
    a = rng.random((int(shape[0] / cy) + 3, int(shape[1] / cx) + 3))
    return ndimage.zoom(a, (cy, cx), order=1)[:shape[0], :shape[1]]


def quet(p0, p1, day=(4, 9), dac=.9, bui=1.0, toe=16):
    """Mot vet phan tu p0 den p1: mat na 0..1 ca man."""
    p0, p1 = np.array(p0, float), np.array(p1, float)
    dai = np.linalg.norm(p1 - p0)
    u = (p1 - p0) / dai
    v = np.array([-u[1], u[0]])
    le = day[1] + 40
    x0, y0 = np.maximum(np.minimum(p0, p1) - le, 0).astype(int)
    x1, y1 = np.minimum(np.maximum(p0, p1) + le, (W, H)).astype(int)
    yy, xx = np.mgrid[y0:y1, x0:x1].astype(float)
    t = (xx - p0[0]) * u[0] + (yy - p0[1]) * u[1]
    n = (xx - p0[0]) * v[0] + (yy - p0[1]) * v[1]
    ti = np.clip(t + 40, 0, dai + 79).astype(int)
    day_t = nhieu((1, int(dai) + 80), (1, 70))[0][ti]
    nua = (day[0] + (day[1] - day[0]) * day_t) / 2
    lech = (nhieu((1, int(dai) + 80), (1, 160))[0][ti] - .5) * 4       # tay ve khong thang tuyet doi
    n = n + lech + (nhieu(n.shape, (3, 3)) - .5) * 3.2                  # mep san
    than = np.clip(nua - np.abs(n) + .8, 0, 1)
    than *= (t > -nhieu(n.shape, (2, 24)) * toe) & (t < dai + nhieu(n.shape, (2, 24)) * toe)  # dau toe, vuot goc
    # soi long co: vach keo dai theo net, hat: dut tung cham tren mat bang
    soi = nhieu((int(day[1]) + 24, int(dai) + 80), (2, 34))
    soi = soi[np.clip(n + soi.shape[0] / 2, 0, soi.shape[0] - 1).astype(int), ti]
    hat = nhieu(n.shape, (2, 2)) * .65 + nhieu(n.shape, (1, 1)) * .35
    dut = nhieu((1, int(dai) + 80), (1, 45))[0][ti]                     # quang nhat quang dam
    m = than * np.clip((hat + soi * .6 + dut * .4 - .72) * 3.2, 0, 1) * dac
    # bui roi quanh net, thien xuong duoi
    cham = (nhieu(n.shape, (2, 2)) > .79) & (rng.random(n.shape) > .45)
    gan = np.exp(-np.maximum(np.abs(n) - nua, 0) / np.where(yy > p0[1] + u[1] * t, 11, 6)) * ((t > -toe) & (t < dai + toe))
    m = np.maximum(m, cham * gan * .7 * bui)
    ra = np.zeros((H, W))
    ra[y0:y1, x0:x1] = m
    return ra


def son(to, m, mau, a=1.0):
    return Image.composite(Image.new("RGB", to.size, mau), to, Image.fromarray((np.clip(m * a, 0, 1) * 255).astype(np.uint8)))


def bang(nen):
    """Long khung nhu bang da lau: xanh dem 85%, vet phan mo, mep tan bui."""
    x0, y0, x1, y1 = KHUNG
    yy, xx = np.mgrid[0:H, 0:W].astype(float)
    ria = np.minimum.reduce([xx - x0, x1 - xx, yy - y0, y1 - yy])
    ria += (nhieu((H, W), (22, 22)) - .5) * 26 + (nhieu((H, W), (2, 2)) - .5) * 20
    to = son(nen, np.clip((ria + 6) / 14, 0, 1), DEM, .85)
    lau = np.clip(nhieu((H, W), (60, 420)) + nhieu((H, W), (9, 130)) * .6 - .85, 0, 1)
    lau *= (.5 + nhieu((H, W), (2, 3))) * np.clip(ria / 60, 0, 1)
    return son(to, lau, (150, 154, 196), .13)


def man(nen, the, chon=0):
    global rng
    rng = np.random.default_rng(87)  # dung lai ra y het
    x0, y0, x1, y1 = KHUNG
    nen = bang(nen)
    f = font(56, "Bold")
    rong = ImageDraw.Draw(nen).textlength("CÀI ĐẶT", font=f)
    khung = np.maximum.reduce([
        quet((x0 - 14, y0 + 2), (960 - rong / 2 - 40, y0 - 2)), quet((960 + rong / 2 + 40, y0 + 1), (x1 + 18, y0 - 3)),
        quet((x1 - 1, y0 - 16), (x1 + 3, y1 + 13)), quet((x1 + 12, y1 - 1), (x0 - 18, y1 + 3)), quet((x0 + 2, y1 + 17), (x0 - 2, y0 - 15))])
    to = son(nen, khung, NGA)
    chu = Image.new("L", (W, H))
    ImageDraw.Draw(chu).text((960, y0), "CÀI ĐẶT", font=f, fill=255, anchor="mm")
    hat = nhieu((H, W), (2, 2))
    to = son(to, np.asarray(chu) / 255 * np.where(hat < .28, .72, 1), NGA)
    phan = np.zeros((H, W))  # tam giac phan dac
    tg = Image.new("L", (W, H))
    dt = ImageDraw.Draw(tg)
    d = ImageDraw.Draw(to)
    for i, t in enumerate(THE):
        x, dang = 440 + i * 260, t == the
        d.text((x, 240), t, font=font(32, "Bold" if dang else "Medium"), fill=CAM if dang else MO, anchor="mm")
        if dang:
            r = d.textlength(t, font=font(32, "Bold")) / 2
            to = son(to, quet((x - r - 6, 274), (x + r + 8, 271), (5, 9), 1, .7, 12), CAM)
            d = ImageDraw.Draw(to)
    nen_dong = []
    for i, (ten, gt, trai, phai, muc) in enumerate(THE[the]):
        y, dang = 370 + i * 90, i == chon
        mau, fc = (CAM if dang else MO), font(30, "SemiBold" if dang else "Medium")
        if dang:
            vet = np.maximum(quet((402, y - 11), (1516, y - 15), (38, 50), .85, .25, 40), quet((414, y + 14), (1506, y + 12), (36, 48), .8, .25, 40))
            to = son(to, vet, (78, 82, 142), .5)
            d = ImageDraw.Draw(to)
            tam_giac(dt, 430, y, 1, 255, 12)
        nen_dong.append((y, dang))
        d.text((462, y), ten, font=fc, fill=mau, anchor="lm")
        d.text((1270, y - (9 if muc is not None else 0)), gt, font=fc, fill=mau, anchor="mm")
        if trai is not None:
            tam_giac(dt, 1100, y, -1, 255 if trai else 96, 14)
        tam_giac(dt, 1440, y, 1, 255 if phai else 96, 14)
        if muc is not None:
            to = son(to, quet((1170, y + 21), (1370, y + 21), (5, 7), .8, 0, 6), TAT)
            to = son(to, quet((1170, y + 21), (1170 + 2 * muc, y + 21), (5, 8), 1, .3, 6), mau)
            d = ImageDraw.Draw(to)
    tg = ndimage.map_coordinates(np.asarray(tg, float) / 255, np.mgrid[0:H, 0:W] + (np.stack([nhieu((H, W), (3, 3)), nhieu((H, W), (3, 3))]) - .5) * 2.4, order=1)
    phan = tg * np.where(nhieu((H, W), (2, 2)) < .18, .55, 1)
    for y, dang in nen_dong:
        lop = np.zeros_like(phan)
        lop[y - 24:y + 24] = phan[y - 24:y + 24]
        to = son(to, lop, CAM if dang else MO)
    d = ImageDraw.Draw(to)
    d.text((330, 876), "Quay lại", font=font(30, "SemiBold"), fill=NGA, anchor="lm")
    d.text((1590, 876), "Mặc định", font=font(30, "SemiBold"), fill=NGA, anchor="rm")
    r = 1420 - hang_phim(ImageDraw.Draw(Image.new("RGB", (W, H))), 1420)
    to = son(to, np.clip(quet((960 - r / 2 - 36, 1011), (960 + r / 2 + 36, 1009), (50, 60), 1, .3, 26) * 1.6, 0, 1), DEM, .82)  # lot sau goi y phim
    hang_phim(ImageDraw.Draw(to), 960 + r / 2)
    return to


def mo_nen(duong):
    nen = Image.open(duong).convert("RGB")
    k = max(W / nen.width, H / nen.height)
    nen = nen.resize((round(nen.width * k), round(nen.height * k)), Image.LANCZOS)
    return nen.crop(((nen.width - W) // 2, (nen.height - H) // 2, (nen.width + W) // 2, (nen.height + H) // 2))


def toi(nen, k):
    return Image.blend(nen, Image.new("RGB", nen.size, (7, 9, 30)), k)


if __name__ == "__main__":
    if len(sys.argv) > 1:
        goc = mo_nen(sys.argv[1])
        goc.save(O / "nen-lien-lac-iso.png")
        rong, cao = round(W / PHONG), round(H / PHONG)
        goc = goc.crop(((W - rong) // 2, (H - cao) // 2, (W + rong) // 2, (H + cao) // 2)).resize((W, H), Image.LANCZOS)
        nen = toi(goc, .55)
        man(nen, "Hình ảnh").save(O / "cai-dat-v4.png")
        to = Image.new("RGB", (1920, 1704), (58, 60, 82))
        d = ImageDraw.Draw(to)
        for i, t in enumerate(THE):
            x, y = 12 + i % 2 * 954, i // 2 * 568
            d.text((x, y + 20), f"Thẻ {t}", font=font(24, "SemiBold"), fill=NGA, anchor="lm")
            to.paste(man(nen, t).resize((942, 530), Image.LANCZOS), (x, y + 38))
        to.save(O / "cai-dat-cac-the-v4.png")
    else:
        a = Image.open(TAM).convert("RGB")
        s = a.width / 750
        nen = a.crop(tuple(round(v * s) for v in (395, 190, 548, 276))).resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(7))
        nen = toi(nen, .5)
        man(nen, "Hình ảnh").save(O / "cai-dat-v3-khung-phan.png")
    rng = np.random.default_rng(87)
    sn = max(np.asarray(bang(nen))[180:920, 300:1620].reshape(-1, 3), key=lambda c: int(c.sum()))
    tp = [round(float(tuong_phan(c, sn)), 1) for c in (MO, CAM, NGA)]
    print("tuong phan chu mo, cam, nga tren cho sang nhat trong bang:", tp)
    assert min(tp) >= 4.5
