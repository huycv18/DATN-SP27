"""Ghép tờ C2, 1920x1080, cần Pillow, numpy, scipy. python -X utf8 ghep_c2.py -> c2-hanh-lang.png
Dựng cả phòng ở 108 px mỗi u (cỡ thật trong game) rồi thu nhỏ, ô bên phải là vùng cắt 1:1 của cùng hình đó."""
import sys
import numpy as np
from scipy.ndimage import gaussian_filter
from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter
import khung_c6_v2 as k
from khung_c2 import NOI, NUA, U2, C, ch, dat
from ghep_c6_v2 import HO, MO, NAVY, TRANG, dau, font, nhan
from ghep_c1_v2 import LAM, vat
sys.path.insert(0, str(C.parent / "driftlife/trang-thai"))
from dung import cat, tach

U, TROI, LE = 108, (37, 39, 78), 60
CO = (round(44 * .7071 * U + 1.6 * U + 2 * LE), round((22 + 1 + 2.4 * .7071) * U + 2 * LE))
GOC = (LE + 1.2 * U + 4 * .7071 * U, CO[1] - LE - .5 * U + 4 * U)                  # điểm (0, 0, 0) của trạm trên hình lớn


def P(x, y, z=0): return GOC[0] + (x - y) * .7071 * U, GOC[1] - (x + y) * .5 * U - z * .7071 * U


def phong_to(im, f):
    """Phóng ảnh sinh lên f lần cỡ 1920x1080. Bỏ hạt giấy cũ, giữ nét mực, vì phóng to thì hạt cũ thành vệt giun."""
    a = np.asarray(im).astype(float); mo = np.stack([gaussian_filter(a[..., i], 2.5) for i in range(3)], 2); h = a - mo
    return Image.fromarray((mo + np.sign(h) * np.clip(np.abs(h) - 11, 0, None) * 1.25).clip(0, 255).astype("uint8")).resize((round(1920 * f), round(1080 * f)), Image.LANCZOS)


def them_hat(im):
    hat = gaussian_filter(np.random.default_rng(2).normal(0, 1, (im.height, im.width)), .7) * 7; return Image.fromarray((np.asarray(im) + hat[..., None]).clip(0, 255).astype("uint8"))


def nua(ten):
    """Một nửa phòng phóng lên 108 px mỗi u, đặt đúng chỗ trên hình lớn."""
    dat(ten); im = Image.open(C / f"gen/c2-{ten}-a-1.png").convert("RGB"); f = U / U2
    im = phong_to(im, f)
    if ten == "dong":                                                             # cửa D2 vẽ lại ở lượt 4, nét hơn 3 lần
        t = im.width / 1672; o = [round(v * t) for v in (930, 105, 1380, 405)]; d2 = Image.open(C / "gen/c2-d2-a-1.png").convert("RGB").resize((o[2] - o[0], o[3] - o[1]), Image.LANCZOS)
        he = np.asarray(im.crop(o)).mean((0, 1)) / np.asarray(d2).mean((0, 1)); d2 = Image.fromarray((np.asarray(d2) * he).clip(0, 255).astype("uint8"))
        m = Image.new("L", d2.size); ImageDraw.Draw(m).rectangle((40, 40, d2.width - 41, d2.height - 41), fill=255); im.paste(d2, o[:2], m.filter(ImageFilter.GaussianBlur(14)))
    im = them_hat(im)
    to = Image.new("RGB", CO, TROI); to.paste(im, (round(GOC[0] - k.OX * f), round(GOC[1] - k.OY * f))); return to


def mat_na(*hinh, mo=0):
    m = Image.new("L", CO); d = ImageDraw.Draw(m)
    for h in hinh: d.polygon([P(*q) for q in h], fill=255)
    return m.filter(ImageFilter.GaussianBlur(mo)) if mo else m


def trong_c2():
    """Phòng trống, nền trong: hai nửa ghép ở đường nối sàn x = 24."""
    t, d = nua("tay"), nua("dong"); san = np.asarray(mat_na([(22.6, .6), (25.4, .6), (25.4, 11), (22.6, 11)])) > 0
    he = [np.asarray(d)[san][:, i].mean() / np.asarray(t)[san][:, i].mean() for i in range(3)]; print("bù màu nửa tây", [round(h, 3) for h in he])
    t = Image.merge("RGB", [c.point(lambda v, h=h: round(v * h)) for c, h in zip(t.split(), he)]); n = NOI
    phai = mat_na([(n, 12.5, 9), (n, 12.5, 2.4), (n, 12, 2.4), (n, 12, 0), (n, 0, 0), (n, 0, .55), (n, -.5, .55), (n, -.5, 0), (n, -.5, -9), (60, -.5, -9), (60, 12.5, 9)], mo=14)
    to = Image.composite(d, t, phai).convert("RGBA")
    m = mat_na([(7.5, -.5), (40.5, -.5), (40.5, -.5, 2.4), (40.5, 12.5, 2.4), (7.5, 12.5, 2.4), (7.5, 12.5)], [(6.4, 4), (8, 4), (8, 8), (6.4, 8)],
               *[[(7.35, y), (8.1, y), (8.1, y, 1.5), (8.1, y + .4, 1.5), (7.35, y + .4, 1.5), (7.35, y + .4)] for y in (3.6, 8)])
    to.putalpha(m.filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(1.2))); return to


def bong(to, x, y, r, dam=130):
    u, v = P(x, y); l = Image.new("L", CO); ImageDraw.Draw(l).ellipse((u - r * U, v - r * U * .7071, u + r * U, v + r * U * .7071), fill=dam)
    to.paste((18, 16, 40), mask=l.filter(ImageFilter.GaussianBlur(5)))


def dat_vat(to, im, x, y, z=0, chan=True):
    u, v = P(x, y, z); to.paste(im, (round(u - im.width / 2), round(v - (im.height if chan else im.height / 2))), im)


def co(im, dai=None, cao=None):
    f = (cao * U / im.height) if cao else dai * U / max(im.size); return im.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS)


def bo_hop(im):
    """Mảnh trôi bên trái bị vẽ thêm một hộp giống trụ nguồn của D1. Lấp bằng màu tường quanh đó, thêm hạt giấy, để không nhầm."""
    a = np.asarray(im).astype(float); m = Image.new("L", im.size); ImageDraw.Draw(m).polygon([(474, 368), (512, 346), (576, 386), (576, 474), (540, 500), (474, 464)], fill=255); m = np.asarray(m) > 0
    tuong = Image.new("L", im.size); ImageDraw.Draw(tuong).polygon([(450, 262), (566, 334), (566, 560), (450, 482)], fill=255); w = (np.asarray(tuong) > 0) & ~m
    n = gaussian_filter(w.astype(float), 22) + 1e-6
    for i in range(3): a[..., i][m] = (gaussian_filter(a[..., i] * w, 22) / n)[m] + np.random.default_rng(1).normal(0, 5, m.sum())
    o = Image.fromarray(a.clip(0, 255).astype("uint8")); o.putalpha(im.getchannel("A")); return o


VIET, B3, HOM = (37.5, 5.3), (34, 4), (37, 9.5)
H01 = ((19.5, 10, 1), (19, 2, -1))                                                # x, y, phía có vệt bụi (ngược chiều trôi)
PHE = ((15.4, 6.6), (27.6, 3.2))
MOTH = ((28.2, 7.2, .9, "a", 0), (29.5, 8.2, 1.3, "b", 0), (30.1, 6.4, 1, "c", 0), (31.2, 7.5, .8, "a", 1), (29.2, 5.4, 1.2, "c", 1), (38.1, 3.1, 1.1, "a", 1))


def sang(im, k):
    a = im.getchannel("A"); o = ImageEnhance.Brightness(im.convert("RGB")).enhance(k).convert("RGBA"); o.putalpha(a); return o


def vat_the(to, nguoi=True):
    """Đồ vật ghép theo tọa độ khung 05. Xa trước, gần sau. nguoi=False: bỏ Việt và B3, dùng cho tờ bảy khu."""
    viec = []; r = np.random.default_rng(5)
    manh = bo_hop(tach(C / "gen/c2-manh-troi-a-1.png")); g = manh.width // 2; manh = [cat(manh, (0, 0, g, manh.height)), cat(manh, (g, 0, manh.width, manh.height))]; manh = [sang(i, 1.14) for i in manh]      # sáng hơn sàn một bậc để đọc được
    def troi(im, x, y, phia):
        bong(to, x, y, .85); lop = Image.new("RGBA", CO); d = ImageDraw.Draw(lop)
        for t in r.random(110):                                                   # vệt bụi phía sau, thưa dần
            a, b = P(x + phia * (.9 + 2.9 * t), y + r.normal(0, .42 * (1 - .4 * t)), .55 + r.normal(0, .3)); q = r.uniform(1.5, 6) * (1.15 - t)
            d.ellipse((a - q, b - q * .8, a + q, b + q * .8), fill=(214, 206, 226, round(210 * (1 - t) ** .8)))
        to.paste(lop, mask=lop.getchannel("A")); dat_vat(to, co(im, dai=2), x, y, .55, False)
    for im, (x, y, p) in zip(manh, H01): viec.append((x + y, lambda im=im, x=x, y=y, p=p: troi(im, x, y, p)))
    phe = Image.open(C.parent / "icon-vat-pham/ic_slv101_manh_vo_troi.png").convert("RGBA"); phe = phe.crop(phe.getchannel("A").getbbox())
    for i, (x, y) in enumerate(PHE): viec.append((x + y, lambda x=x, y=y, i=i: (bong(to, x, y, .26, 110), dat_vat(to, co(phe.transpose(0) if i else phe, dai=.7), x, y, .5, False))))
    m = tach(C.parent / "driftlife/trang-thai/gen/driftmoth-a-1.png", True, 25); f = .5 / 410 * U
    m = {n: (lambda i: i.resize((round(i.width * f), round(i.height * f)), Image.LANCZOS))(cat(m, o)) for n, o in {"a": (0, 100, 440, 380), "b": (470, 100, 770, 370), "c": (30, 570, 400, 840)}.items()}
    for x, y, z, n, lat in MOTH: viec.append((x + y, lambda x=x, y=y, z=z, n=n, lat=lat: (bong(to, x, y, .15, 90), dat_vat(to, m[n].transpose(0) if lat else m[n], x, y, z, False))))
    hom = co(vat("ic_slv111_hom_seed", rong=600), dai=1.1); viec.append((sum(HOM), lambda: (bong(to, HOM[0], HOM[1], .6, 150), dat_vat(to, hom, HOM[0] - .2, HOM[1] - .2))))
    # B3 chỉ bật khi D2 đã mở (map.md 2.10.1), tờ này D2 đóng nên mắt đèn tắt
    b = vat("gp_recall_beacon", cao=round(1.5 * U)); a = b.getchannel("A"); b = ImageEnhance.Brightness(ImageEnhance.Color(b.convert("RGB")).enhance(.3)).enhance(.72).convert("RGBA"); b.putalpha(a)
    if nguoi: viec.append((sum(B3), lambda: (bong(to, *B3, .55, 160), dat_vat(to, b, B3[0] - .22, B3[1] - .22))))
    v = tach(C.parent / "map-ngoai/gen/nguoi-xien-v1-1.png", khe=60); v = co(cat(v, (0, 0, v.width // 2, v.height)), cao=1)
    if nguoi: viec.append((sum(VIET), lambda: (bong(to, *VIET, .28, 150), dat_vat(to, v, *VIET, .25))))
    for _, w in sorted(viec, key=lambda t: -t[0]): w()


def to_c2():
    p = trong_c2(); canh = Image.new("RGB", CO, TROI); canh.paste(p, mask=p.getchannel("A")); vat_the(canh)
    S, X0, Y0 = 42, 28, -8; f = S / U; nho = canh.resize((round(CO[0] * f), round(CO[1] * f)), Image.LANCZOS); to = Image.new("RGB", (1920, 1080), TROI); to.paste(nho, (X0, Y0)); d = ImageDraw.Draw(to)
    q = lambda x, y, z=0: tuple(a * f + b for a, b in zip(P(x, y, z), (X0, Y0)))
    # ô cỡ thật: cắt 1:1, từ chân B3 tới nửa nam cửa D2
    w, h = 712, 570; x, y = 1180, 1048 - h; u, v = P(34, 4); o = (round(u - 1.05 * U), round(v + .75 * U - h)); to.paste(canh.crop((*o, o[0] + w, o[1] + h)), (x, y))
    d.rectangle((x - 2, y - 2, x + w + 1, y + h + 1), outline=TRANG, width=2); d.rounded_rectangle((x + 200, y + h - 46, x + 552, y + h - 10), 6, fill=NAVY); d.text((x + 212, y + h - 43), "Cỡ thật trong game, 108 px mỗi u", font=font(20), fill=TRANG)
    e = [c * f + g for c, g in zip((*o, o[0] + w, o[1] + h), (X0, Y0) * 2)]; d.rectangle(e, outline=(200, 196, 224), width=1)
    dau(d, "C2. Hành lang trục", "32 x 12 u, từ C1 vào. Lần đầu tới đã thấy cả hai cửa đóng", "Ảnh AI, concept, GDM duyệt 2026-12-24")
    nhan(d, 32, 500, "Lối sang C3", "Khung cửa nguyên, rộng 3 u", [q(11.5, 11.75, 1.1)])
    nhan(d, 32, 930, "Lối từ C1", "Hai trụ thấp, rộng 4 u", [q(8, 6)])
    nhan(d, 60, 360, "Mảnh trôi H01", "Rộng 2 u, trôi dọc hai bên tường, kéo vệt bụi", [q(18.9, 10, .8)])
    nhan(d, 300, 120, "Cửa D1", "Khóa nguồn, rộng 6 u, sáng màu, cắm nguồn ở trụ bên phải", [q(29, 11.9, 1), q(34.1, 11.4, 1)], HO)
    nhan(d, 1480, 80, "Cửa D2", "Khoang máy, rộng 6 u, thép sẫm, có vết lồi", [q(39.6, 7.6, 1.6)], (175, 150, 225))
    nhan(d, 1480, 170, "Hòm SLV-111", "(37, 9,5), dài 1,1 u", [q(37, 9.5, .7)])
    nhan(d, 1480, 260, "Recall Beacon B3", "(34, 4), tắt cho tới khi D2 mở", [q(34, 4, .8)], LAM)
    nhan(d, 660, 960, "Đàn Driftmoth", "Sáu con, sải cánh 0,5 u", [q(28.2, 7.2, .9)])
    nhan(d, 880, 800, "Phế liệu SLV-101", "Hai mảnh, dài 0,7 u", [q(27.6, 3.2, .7)])
    to.save(C / "c2-hanh-lang.png")


def do():
    """Đo lại trên ảnh sinh: hoành độ px (ảnh 1672) của mép ngoài chân khung cửa, đổi ngược ra u trên mặt tường. Lệch tối đa 0,3 u."""
    for ten, viec in (("tay", (("C3 trái", 350, 9.6, 11.75), ("C3 phải", 495, 13.4, 11.75))), ("dong", (("D1 trái", 455, 26.7, 11.85), ("D1 phải", 704, 33.3, 11.85), ("trụ nguồn trái", 711, 33.6, 11.98), ("D2 bắc", 1023, 39.6, 9.4), ("D2 nam", 1286, 39.6, 2.6)))):
        dat(ten)
        for t, px, x, y in viec:
            lech = (px * 1920 / 1672 - ch(x, y)[0]) / (.7071 * U2); print(f"{t}: lệch {lech:+.2f} u"); assert abs(lech) <= .3, t


if __name__ == "__main__": do(); to_c2()
