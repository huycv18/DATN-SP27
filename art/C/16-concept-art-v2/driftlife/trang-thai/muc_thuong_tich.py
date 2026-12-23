"""Tờ ba mức thương tích của bốn loài, 1920x1080. python -X utf8 muc_thuong_tich.py -> muc-thuong-tich.png
Lớp phủ chung: một dấu nứt toả tia, đóng lên thân ở cỡ tính theo px trong game. Mức 2 đóng ít dấu, mức 3 đóng nhiều dấu và thân xỉn đi."""
import numpy as np
from PIL import Image, ImageChops, ImageDraw
from scipy.ndimage import distance_transform_edt
import dung
from dung import MO, MUC, NEN, PX, T, co, f, nen_nho, vien

loai = {}
dung.to_loai = lambda tep, ten, phu, cot, U, nen, ghi, den=1: loai.update({ten: (cot[0][5][0], U)})
for n in ("driftmoth", "skitter_ray", "sting_krill", "arc_eel"): getattr(dung, n)()
# bán kính dấu nứt (px trong game), số dấu ở mức 2 và 3
DAU = {"DRIFTMOTH": (10, 2, 4), "SKITTER RAY": (18, 2, 6), "STING KRILL": (9, 2, 4), "ARC EEL": (17, 3, 9)}


def cho_nut(im, r, n):
    """n điểm nằm trong thân, xa nhau nhất có thể: điểm đầu ở chỗ dày nhất, điểm sau xa mọi điểm trước."""
    a = np.asarray(im.getchannel("A")) > 128; sau = distance_transform_edt(np.pad(a, 1))[1:-1, 1:-1]; y, x = np.nonzero(sau > min(r * .42, sau.max() * .55)); ds = [np.unravel_index(sau.argmax(), a.shape)[::-1]]
    while len(ds) < n: i = np.minimum.reduce([np.hypot(x - p, y - q) for p, q in ds]).argmax(); ds.append((x[i], y[i]))
    return ds


def nut(im, diem, r, k, dam):
    """Đóng dấu nứt lên thân. k: px ảnh trên một px trong game. Nhánh dày ở tâm, nhọn ở đầu. Lõi chàm, mép sáng một bên nên đọc được trên cả thân tối lẫn thân sáng."""
    S = 3; lop = Image.new("RGBA", (im.width * S, im.height * S)); d = ImageDraw.Draw(lop); net = []
    for j, (x, y) in enumerate(diem):
        g = np.random.default_rng(31 + j); a0 = g.uniform(0, 6.28); R = r * k * (1.2 if j == 0 else .95)
        for i in range(5):
            a = a0 + i * 2 * np.pi / 5 + g.uniform(-.3, .3); p = np.array([x, y], float); q = [p.copy()]; L = R * g.uniform(.6, 1.25)
            for s, dai in enumerate((.3, .22, .28, .2)): b = a + (-1) ** (s + i) * g.uniform(.25, .75); p = p + L * dai * np.array([np.cos(b), np.sin(b) * .85]); q.append(p.copy())
            net.append((q, 1)); c = a + (-1) ** i * .95
            if i % 2 == 0: net.append(([q[2], q[2] + L * .22 * np.array([np.cos(c), np.sin(c)]), q[2] + L * .42 * np.array([np.cos(c + .4), np.sin(c + .4)])], .6))
    for lech, mau in ((1, (246, 242, 252, 255)), (0, (24, 26, 62, 255))):
        for q, w in net:
            q = np.array(q) + lech * k * .8; t = np.gradient(q, axis=0); n = np.stack([-t[:, 1], t[:, 0]], 1) / np.linalg.norm(t, axis=1)[:, None]; b = np.linspace(1.35, .3, len(q))[:, None] * dam * w * k * .85
            d.polygon([tuple(v * S) for v in np.vstack([q + n * b, (q - n * b)[::-1]])], fill=mau)
    lop = lop.resize(im.size, Image.LANCZOS); lop.putalpha(ImageChops.multiply(lop.getchannel("A"), im.getchannel("A"))); return Image.alpha_composite(im, lop)


def xin(im):
    """Mức 3: thân xỉn, nhạt màu một phần để phân biệt cả khi không thấy rõ vết nứt."""
    a = np.asarray(im).astype(float); L = a[..., :3].mean(2, keepdims=True); a[..., :3] = (a[..., :3] * .68 + L * .32) * .86; return Image.fromarray(a.clip(0, 255).astype("uint8"), "RGBA")


def hinh(ten, im, muc, k):
    r, n2, n3 = DAU[ten]
    if muc == 0: return im
    return nut(xin(im) if muc == 2 else im, cho_nut(im, r * k, (n2, n3)[muc - 1]), r, k, 1)


to = Image.new("RGBA", (1920, 1080), NEN); d = ImageDraw.Draw(to); d.text((40, 18), "BA MỨC THƯƠNG TÍCH", font=f(38, True), fill=MUC)
d.text((40, 70), "Người chơi nhìn vết nứt để đoán số sao trước khi bắt. Mức đổi đúng lúc HP xuống dưới 70% và dưới 30%.", font=f(20), fill=MO); d.text((1880, 32), "Ảnh AI, concept, GDM duyệt 2026-12-24", font=f(18, True), fill="#B4471A", anchor="ra")
X, R, C, Y = 236, 411, 306, 122; nen = nen_nho().convert("RGBA")
for i, ten in enumerate(DAU): d.text((X + R * (i + .5), 104), ten.title(), font=f(22, True), fill=MUC, anchor="ma")
for m, (a, b, c, e) in enumerate((("Lành", "Từ 70% HP trở lên", "Bắt lúc này: 3 sao", "Không có vết nứt"), ("Rạn", "Từ 30% đến dưới 70%", "Bắt lúc này: 2 sao", "Vài dấu nứt, màu giữ nguyên"), ("Nứt vỡ", "Dưới 30% HP", "Bắt lúc này: 1 sao", "Nứt khắp thân, thân xỉn"))):
    y = Y + 14 + C * m; d.text((40, y + 34), a, font=f(26, True), fill=MUC); d.text((40, y + 72), b, font=f(17), fill=MUC); d.text((40, y + 96), c, font=f(17), fill=MUC); d.text((40, y + 124), e, font=f(14), fill=MO); d.text((40, y + 222), "Cỡ thật, 108 px mỗi u", font=f(17), fill=MO)
    for i, (ten, ((_, im, _, _, o), U)) in enumerate(loai.items()):
        cx = X + R * (i + .5); g = co(im, o["k"] * PX); k = min(330 / g.width, 158 / g.height); p = hinh(ten, co(im, o["k"] * PX * k), m, k); to.alpha_composite(p, (round(cx - p.width / 2), round(y + 92 - p.height / 2)))
        s = nen.crop((round(i * 460 + 10), 58, round(i * 460 + 10) + R - 12, 58 + 114)); q = vien(hinh(ten, g, m, 1), *o.get("vien", (1, (216, 226, 245)))); s.alpha_composite(q, ((s.width - q.width) // 2, (s.height - q.height) // 2)); to.alpha_composite(s, (round(X + R * i + 6), y + 176))
    if m: d.line((40, y - 6, 1880, y - 6), fill="#CFCCC6", width=2)
d.text((40, 1050), "Một dấu nứt dùng chung cho cả bốn loài, vẽ bằng code: lõi chàm, mép sáng. Không máu, không dùng vàng và đỏ vì hai màu đó dành cho báo đòn.", font=f(17), fill=MO); to.convert("RGB").save(T / "muc-thuong-tich.png")
