"""Tờ nộp GDM: bộ phận rời, hình ráp lại từ JSON cạnh tranh gốc, và vài dáng thử. python -B -X utf8 to_kiem.py DL-G01 ra.png"""
import sys, json
import numpy as np
from PIL import Image, ImageDraw, ImageFont
import cat as K
F = lambda n, b=1: ImageFont.truetype("C:/Windows/Fonts/" + ("segoeuib" if b else "segoeui") + ".ttf", n)
DANG = {"DL-G01": [
    ("Cánh lên", dict(canhTruocT=(20, .9), canhTruocP=(-16, .95), canhSauT=8, canhSauP=-8, rauT=-6, rauP=-6)),
    ("Cánh ngang, khép nửa", dict(canhTruocT=(-6, .62), canhTruocP=(8, .62), rauT=4, rauP=4)),
    ("Cánh xuống", dict(canhTruocT=(-30, .85), canhTruocP=(30, .85), canhSauT=-14, canhSauP=14, rauT=10, rauP=10)),
    ("Hoảng, lao", dict(than=-14, canhTruocT=(-26, .5), canhTruocP=(-6, .75), canhSauT=-20, canhSauP=20, rauT=25, rauP=25)),
    ("Trúng đòn", dict(than=16, canhTruocT=(25, .55), canhTruocP=(-20, 1), canhSauT=18, canhSauP=-10, rauT=-30, rauP=-26)),
    ("Tê liệt, khép cánh", dict(canhTruocT=(-34, .42), canhTruocP=(34, .42), canhSauT=(10, .6), canhSauP=(-10, .6), rauT=30, rauP=-30))],
    "DL-G02": [("Vây lên", dict(vayTDai=[6, 10, 14, 12, 8], vayPDai=[-4, -8, -12, -14, -10, -6], duoiDai=[-4, -6, -6, -4, 0, 4, 6, 6])), ("Vây xuống", dict(vayTDai=[-6, -10, -14, -12, -8], vayPDai=[4, 8, 12, 14, 12, 8], duoiDai=[4, 6, 8, 8, 6, 4, 0, -4])),
               ("Rẽ, đuôi trễ", dict(than=-18, duoiDai=[8, 12, 14, 16, 18, 18, 14, 10], vayTDai=[4, 6, 6, 4, 2])), ("Đuôi lượn chữ S", dict(duoiDai=[-10, -14, -8, 10, 24, 26, 8, -20])),
               ("Trúng đòn", dict(than=14, vayTDai=[-8, -14, -18, -16, -10], vayPDai=[6, 10, 16, 18, 14, 10], duoiDai=[-8, -14, -18, -20, -18, -12, -6, 0])), ("Tê liệt, đuôi rũ", dict(duoiDai=[8, 14, 20, 24, 26, 24, 20, 12], vayTDai=[-4, -8, -10, -10, -8], vayPDai=[3, 6, 9, 10, 8, 6]))],
    "DL-G04": [("Búng, cong thân", dict(dot2=14, dot3=18, duoi=24, quat=26, chan1=14, chan2=16, chan3=18, canhTruoc=-20, canhSau=-14)), ("Búng, duỗi ngược", dict(dot2=-10, dot3=-12, duoi=-16, quat=-20, chan1=-14, chan2=-14, chan3=-14, canhTruoc=10, canhSau=8)), ("Báo đòn, giương càng", dict(than=-16, dau=-6, cangXa=20, cangGan=26, dot2=16, dot3=20, duoi=26, quat=24, canhTruoc=-30, canhSau=-32, rauT=-14, rauP=-14)),
               ("Chích, lao", dict(cangXa=-8, cangGan=-10, canhTruoc=16, canhSau=14, rauT=12, rauP=10, dot2=-4, dot3=-5)), ("Trúng đòn", dict(than=14, dau=12, dot2=-14, dot3=-16, duoi=-20, rauT=-16, rauP=-12, cangGan=-18)), ("Tê liệt", dict(dot2=8, dot3=12, duoi=16, quat=14, canhTruoc=16, canhSau=18, chan1=-20, chan2=-18, chan3=-16, cangXa=-16, cangGan=-14, rauT=14, rauP=14))],
    "DL-G05": [("Bơi, sóng một", dict(thanDai=[-14, -8, 10, 24, 20, -4, -26, -26, -4, 22])), ("Bơi, sóng hai", dict(thanDai=[14, 10, -8, -24, -22, 2, 24, 28, 8, -20])), ("Cuộn lấy đà", dict(thanDai=[4, 24, 40, 42, 44, 46, 48, 52, 56, 60], ham=-20, dau=-6)),
               ("Phóng, há hàm", dict(ham=-26, vayNguc=20, thanDai=[2, 2, -2, -3, 2, 3, 2, -3, -3, 3])), ("Trúng đòn", dict(thanDai=[30, 28, -10, -34, -30, 10, 30, 30, -10, -20])), ("Tê liệt, trôi", dict(thanDai=[10, 14, 8, -8, -16, -12, 4, 14, 16, 10]))],
    # (độ, co ngang, dời x, dời y). Dời tính bằng px của bảng, 28 px là 0,4 u.
    "BS-1-p1": [("Nhìn trái", dict(dau=(-6, -.94, 16, 4), khucGiua=(-3, 1.03))), ("Nhìn phải, thò ra", dict(dau=(12, 1.02, 28, 8), khucPhai=(3, 1.03), cut=10)), ("Ngửa gầm, há miệng", dict(dau=(-24, 1.04, -8, -30), rangNgoai=(0, 1.1), rangTrong=(0, 1.12), khucGiua=(-5, 1.05), khucPhai=(5, 1.05), cut=-22)),
                ("Lấy đà, cúi rụt, ngậm", dict(dau=(20, .96, -14, 34), rangNgoai=(8, .84), rangTrong=(-10, .7), khucDuoi=(3, 1.03), khucGiua=(5, .96), khucPhai=(-5, .96), cut=24)), ("Thở vào", dict(khucGiua=(-3, 1.05, -5, -3), khucPhai=(3, 1.05, 5, -2), khucSau=(0, 1.04, 0, -7), dau=(-3, 1, 0, -8), rangTrong=(0, 1.06))),
                ("Neo trúng, ngoảnh, giật", dict(dau=(-14, -.9, -6, -12), cut=(-28, 1.1), khucPhai=(6, 1.04, 6, 0), rangNgoai=(0, 1.08)))],
    "BS-1-p2": [("Bơi, sóng lên", dict(dot1=10, duoi1=14, duoi2=16, duoi3=18, c1Goc=-14, c2Goc=16, c3Goc=-12, c1Khuyu=-14, c2Khuyu=18)), ("Bơi, sóng xuống", dict(dot1=-12, duoi1=-18, duoi2=-22, duoi3=-24, c1Goc=20, c2Goc=-14, c3Goc=18, c3Khuyu=-16)),
                ("Lấy đà lao", dict(than=14, dau=-10, dot1=18, duoi1=24, duoi2=26, duoi3=30, c1Goc=38, c1Khuyu=44, c2Goc=30, c2Khuyu=34, c3Goc=34, c3Khuyu=30)),
                ("Lao, thân duỗi", dict(than=22, dau=-6, dot1=-16, duoi1=-26, duoi2=-28, duoi3=-20, c1Goc=42, c1Khuyu=30, c2Goc=38, c2Khuyu=26, c3Goc=36, c3Khuyu=34)),
                ("Mở vỏ", dict(voT=(-6, -.75), voP=(6, -.8), dau=-8, c1Goc=-28, c2Goc=18, c3Goc=30)), ("Khựng, càng thõng", dict(than=-10, voT=(-10, -.85), voP=(10, -.9), dau=14, dot1=16, c1Goc=30, c1Khuyu=20, c2Khuyu=-14, c3Khuyu=-10, duoi1=20, duoi2=24, duoi3=26))]}
HIEN = {"Mở vỏ": ("khoang", "loi", "nut1"), "Khựng, càng thõng": ("khoang", "loi", "nut1", "nut2", "nut3")}


GAME = 1080 / (2 * 5.7)  # camera 5,7 trên màn 1080p


def tren(im, co, nen="#3b3f63"):
    o = Image.new("RGB", co, nen); q = im.copy(); q.thumbnail((co[0] - 10, co[1] - 10), Image.LANCZOS); o.paste(q, ((co[0] - q.width) // 2, (co[1] - q.height) // 2), q); return o


def main(ma, ra):
    k = K.CON[ma]; du, to, bo, co = K.xuat(ma); du = json.loads((K.RA / f"{ma}.json").read_text("utf8")); to = Image.open(K.RA / f"{ma}.webp").convert("RGBA")
    o = Image.new("RGB", (1880, 1330), "#1E2142"); d = ImageDraw.Draw(o); d.text((30, 18), f"{ma}: bộ phận có khớp (GD-149)", font=F(34), fill="#F3EFE6")
    n = len(bo); cot = min(n, 10 if n <= 20 else 12); w = (1820 - 10 * (cot - 1)) // cot; ch = 250 if n <= 10 else 110
    for i, (b, a) in enumerate(bo):
        im = Image.fromarray(a.round().astype("uint8"), "RGBA"); im = im.crop(im.getbbox()); o.paste(tren(im, (w, ch)), (30 + i % cot * (w + 10), 75 + i // cot * (ch + 40))); d.text((34 + i % cot * (w + 10), 78 + ch + i // cot * (ch + 40)), b["ten"], font=F(20, 0), fill="#F3EFE6")
    cu = Image.open(K.RA.parent / k["cu"]).convert("RGBA"); le = 300 if ma == "DL-G05" else 60; goc = K.rap(du, to, le=le); W, H = du["khung"]["w"], du["khung"]["h"]; VW, VH = goc.size
    # Đo khớp với tranh gốc ở cỡ tấm trong game, không tính lớp viền sáng.
    tranh = Image.open(K.C / k["tranh"]).convert("RGBA"); tl = W / cu.width; dat = k["dat"]; q = tranh.resize((round(dat[2] * tl * 4), round(dat[2] * tl * 4 * tranh.height / tranh.width)), Image.LANCZOS); chuan = Image.new("RGBA", (VW, VH)); chuan.alpha_composite(q, (round((dat[0] * tl + le) * 4), round((dat[1] * tl + le) * 4)))
    mau = Image.new("RGBA", (VW, VH)); mau.alpha_composite(cu.resize((W * 4, H * 4), Image.BICUBIC), (le * 4, le * 4)); co = (VW * cu.width // (W * 4), VH * cu.width // (W * 4))
    nho = lambda im: np.asarray(im.convert("RGBa").resize(co, Image.BOX), float); tran = nho(K.rap(du, to, le=le, vien=False)); lech = np.abs(tran - nho(chuan)).max(2); vung = (tran[..., 3] > 20) | (nho(chuan)[..., 3] > 20); dat = (lech[vung] <= 24).mean() * 100
    e = 60; hb = [min(a, b) for a, b in zip(mau.getbbox()[:2], goc.getbbox()[:2])] + [max(a, b) for a, b in zip(mau.getbbox()[2:], goc.getbbox()[2:])]; hop = (max(0, hb[0] - e), max(0, hb[1] - e), min(VW, hb[2] + e), min(VH, hb[3] + e))
    for i, (t, im) in enumerate((("Tranh gốc đã duyệt", tranh), (f"Ráp lại từ JSON, {dat:.1f}% điểm khớp tranh gốc" if ma != "DL-G05" else "Ráp lại từ JSON, dựng lại dáng nghỉ từ thân duỗi thẳng", goc.crop(hop)), ("Tấm đang có trong game, phóng to", mau.crop(hop)))): o.paste(tren(im, (600, 400)), (30 + i * 610, 385)); d.text((34 + i * 610, 790), t, font=F(20, 0), fill="#F3EFE6")
    ds = [(t, K.rap(du, to, g, HIEN.get(t, ()), le=le, nghi=False)) for t, g in DANG[ma]]
    for i, (t, im) in enumerate(ds): o.paste(tren(im.crop(im.getbbox()), (295, 270)), (30 + i * 305, 850)); d.text((34 + i * 305, 1125), t, font=F(20, 0), fill="#F3EFE6")
    x = 30; tl = GAME / du["pxPerU"] / 4
    for im in [goc] + [q for _, q in ds]: im = im.crop(im.getbbox()); im = im.resize((max(1, round(im.width * tl)), max(1, round(im.height * tl))), Image.LANCZOS); w = max(150, im.width + 10); o.paste(tren(im, (w, 130)), (x, 1170)); x += w + 8
    d.text((30, 1303), "Hàng dưới: cỡ thật trong game, camera 5,7" if goc.height * tl <= 130 else "Hàng dưới: thu nhỏ, trong game con này to hơn", font=F(20, 0), fill="#F3EFE6"); o.save(ra); print(f"khớp {dat:.2f}%")


def day(ra):
    """Tờ của bộ dây: đốt lặp nối liền, rồi đâm càng và quật xúc tu dài 10 u trên phòng, kèm Scrapmaw pha 1."""
    du, to, bo, co = K.xuat("BS-1-day"); B = {b["ten"]: b for b in du["boPhan"]}; p1, tp, *_ = K.xuat("BS-1-p1"); U = 108
    lay = lambda t: to.crop((B[t]["o"][0], B[t]["o"][1], B[t]["o"][0] + B[t]["o"][2], B[t]["o"][1] + B[t]["o"][3]))
    o = Image.new("RGBA", (1880, 1330), "#1E2142"); d = ImageDraw.Draw(o); d.text((30, 18), "BS-1-day: đốt lặp, móng, đầu đứt (GD-149)", font=F(34), fill="#F3EFE6")
    for i, t in enumerate(B): im = lay(t); o.paste(tren(im, (440, 150), "#3b3f63"), (30 + i * 460, 75)); d.text((34 + i * 460, 228), t, font=F(20, 0), fill="#F3EFE6")
    def chuoi(nen, goc, cong, dot, ngon, n, tl):
        """Xếp n đốt từ gốc, mỗi đốt xoay thêm cong độ, rồi gắn ngọn. Trả lại điểm cuối."""
        x, y = goc; a = cong[0]; w, h = B[dot]["buoc"], B[dot]["o"][3]; xep = []
        for i in range(n): xep.append((dot, x, y, a, (0, h / 2))); r = np.radians(a); x += w * tl * np.cos(r); y += w * tl * np.sin(r); a += cong[1] + cong[2] * i
        q = B[ngon]; xep.append((ngon, x - 6 * tl * np.cos(np.radians(a)), y - 6 * tl * np.sin(np.radians(a)), a, (q["xoay"][0] - q["dat"][0], q["xoay"][1] - q["dat"][1])))
        for t, x, y, a, (gx, gy) in xep:
            r = np.radians(a); m = np.array([[np.cos(r), np.sin(r)], [-np.sin(r), np.cos(r)]]) / tl; e = np.array([gx, gy]) - m @ np.array([x, y]); nen.alpha_composite(lay(t).convert("RGBa").transform(nen.size, Image.AFFINE, (*m[0], e[0], *m[1], e[1]), Image.BICUBIC).convert("RGBA"))
    for j, (ten, viec) in enumerate((("Đâm càng, vươn 10 u, rộng 0,74 u", [((330, 235), (0, 0, 0), "dotCang", "mong", 9)]), ("Quật xúc tu: dựng lấy đà và lúc uốn đang quật", [((330, 235), (-68, -7, 0), "dotXT", "dauDut", 3), ((330, 260), (28, -5, 0), "dotXT", "dauDut", 9)]))):
        TL = .8; n = Image.new("RGBA", (1820, 490), "#3b3f63"); than = K.rap(p1, tp, dict(dau=8)); q = U / p1["pxPerU"] / 4; than = than.resize((round(than.width * q * TL), round(than.height * q * TL)), Image.LANCZOS)
        for g, c, dt, ng, so in viec: chuoi(n, g, c, dt, ng, so, TL)
        n.alpha_composite(than, (30, 10)); o.paste(n, (30, 265 + j * 525)); d.text((34, 758 + j * 525), ten, font=F(20, 0), fill="#F3EFE6")
    o.convert("RGB").save(ra)


def co_that(ma, ra):
    """Bốn dáng đầu đặt cạnh nhau đúng cỡ trong game, camera 5,7 trên màn 1080p."""
    du, to, *_ = K.xuat(ma); tl = GAME / du["pxPerU"] / 4; ds = [("Nghỉ", {})] + DANG[ma][:4]; hinh = [(t, K.rap(du, to, g, HIEN.get(t, ()), le=60)) for t, g in ds]; hinh = [(t, i.resize((round(i.width * tl), round(i.height * tl)), Image.LANCZOS)) for t, i in hinh]
    w = max(i.getbbox()[2] - i.getbbox()[0] for _, i in hinh) + 24; h = max(i.height for _, i in hinh); o = Image.new("RGB", (w * len(hinh), h + 40), "#3b3f63"); d = ImageDraw.Draw(o)
    for j, (t, i) in enumerate(hinh): b = i.getbbox(); o.paste(i.crop((b[0], 0, b[2], h)), (j * w + (w - b[2] + b[0]) // 2, 0), i.crop((b[0], 0, b[2], h))); d.text((j * w + 16, h + 4), t, font=F(24, 0), fill="#F3EFE6")
    o.save(ra); print(o.size)


if len(sys.argv) > 3: co_that(*sys.argv[1:3])
elif sys.argv[1] == "BS-1-day": day(sys.argv[2])
else: main(*sys.argv[1:3])
