"""Tờ 06 phòng Cảng, 2560x1600, phòng và mọi ô nhỏ ở cỡ thật 108 px mỗi u. python -X utf8 ghep_06.py -> 06-cang.png, in số đo lệch với khung khối."""
import sys
from pathlib import Path
import numpy as np
from scipy.ndimage import gaussian_filter
from PIL import Image, ImageChops, ImageDraw, ImageFilter
C = Path(__file__).resolve().parent; sys.path.insert(0, str(C.parent / "cinder-trong"))
import khung_cang as kc                                                              # noqa: E402
from ember_hinh import DOCK, MAY                                                      # noqa: E402
from ghep_c2 import tach, them_hat                                                    # noqa: E402
from ghep_c6_v2 import MO, NAVY, TRANG, font                                          # noqa: E402

U, TROI, K = 108, (33, 32, 72), 1920 / 1672
P = lambda s, t, z=0: (kc.OX + s * U, kc.OY - (t + z) * .7071 * U)
DAT = {"Fabricator": (-1, -1.05, 1, 1.05, 1.5), "Máy nén": (-.8, -.5, .8, .3, 1.45), "Van làm mát": (-.6, -.5, .6, .5, 2.2), "Quầy": (-.45, -1.7, .45, 1.7, .8)}
CAM, DO, LAM = (255, 150, 70), (240, 96, 90), (120, 224, 226)


def to_lon(ten): return them_hat(Image.open(C / f"gen/{ten}-1.png").convert("RGB").resize((1920, 1080), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2, 60, 2)))


def do():
    """Đo lệch vật giữa khung khối và ảnh sinh, ngưỡng 0,3 u."""
    net = []
    for t in ("khung/cang.png", "gen/06-cang-a-1.png"): a = np.asarray(Image.open(C / t).convert("L").resize((1920, 1080), Image.LANCZOS)).astype(float); g = np.hypot(np.gradient(gaussian_filter(a, 1.2), axis=0), np.gradient(gaussian_filter(a, 1.2), axis=1)); net.append(np.minimum(g, 25))
    muc = {n: [P(MAY[n][0] + x, MAY[n][1] + y, h) for x in (a, c) for y in (b, d) for h in (0, z)] for n, (a, b, c, d, z) in DAT.items()}
    muc |= {"Dock 1": [P(18.1, 4), P(20.3, 4, 1.8)], "Dock 2": [P(24.7, -1.3), P(27, 1.3, 1.4)], "Dock 3": [P(17.6, -6.3), P(20.8, -3.9, 1)], "cửa hành lang": [P(10.7, -1.3), P(11.4, 1.3, 1.4)]}
    for n, q in muc.items():
        q = np.array(q); x0, y0 = np.floor(q.min(0) - 6).astype(int); x1, y1 = np.ceil(q.max(0) + 6).astype(int); w = net[0][y0:y1, x0:x1]; R = 36
        l = max((np.corrcoef(w.ravel(), net[1][y0 + j:y1 + j, x0 + i:x1 + i].ravel())[0, 1], i, j) for i in range(-R, R + 1, 2) for j in range(-R, R + 1, 2) if 0 <= y0 + j and y1 + j <= 1080 and 0 <= x0 + i and x1 + i <= 1920)
        e = np.hypot(l[1], l[2]) / U; print(f"{n}: lệch {e:.2f} u, độ khớp {l[0]:.2f}"); assert e <= .3, n


KHOI = (((1368, 576, 1410, 630), (-95, 29)), ((1403, 533, 1460, 604), (-168, 9)))      # hai cụm khói ô quá nhiệt: khung trên ảnh sinh 1672 px, đoạn dời px ở cỡ 1920


def sau_o():
    """Ảnh sáu ô, khói quá nhiệt dời sang vai trái máy. Luật GDM 2026-12-24: tay quay của Van làm mát đứng sau máy phải luôn thấy trọn. Trả thêm mặt nạ khói."""
    o = to_lon("06-o-a"); goc = o.copy(); khoi = Image.new("L", o.size); cum = []
    for h, d in KHOI:
        b = tuple(round(v * K) for v in h); m = goc.crop(b).convert("L").point(lambda v: 255 * (v > 70)); ImageDraw.Draw(m).rectangle((0, 44, 12, 99), fill=0) if h[0] > 1400 else None; m = m.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(.8)); cum.append((goc.crop(b), m, (b[0] + d[0], b[1] + d[1]))); o.paste(goc.crop((b[0] - 330, b[1], b[2] - 330, b[3])), b)
    for c, m, g in cum: o.paste(c, g, m); khoi.paste(255, g, m)
    return o, khoi


def do_khoi():
    """Đặt Fabricator quá nhiệt vào phòng, kiểm khói không che tay quay. Trả ảnh phòng để soi."""
    o, khoi = sau_o(); u, v = P(*MAY["Fabricator"][:2]); dx, dy = round(u - 1600), round(v - 930); a, t = MAY["Van làm mát"][:2]; x, y = P(a, t - .3, 1.45); ph = to_lon("06-cang-a")
    m = Image.new("L", ph.size); m.paste(khoi, (dx, dy)); k = np.asarray(m) > 60; Y, X = np.mgrid[:1080, :1920]; xa = np.hypot((X - x) / (.62 * U), (Y - y) / (.82 * .7071 * U))      # 1 là đúng mép vòng tay quay
    print(f"khói cách tay quay: điểm gần nhất ở {xa[k].min():.2f} lần bán kính vòng"); assert xa[k].min() > 1.05
    than = Image.new("L", o.size); ImageDraw.Draw(than).polygon([(p[0] * K, p[1] * K) for p in ((1297, 668), (1320, 643), (1467, 643), (1490, 668), (1490, 882), (1297, 882))], fill=255); than = ImageChops.lighter(than, khoi); ph.paste(o, (dx, dy), than); return ph


def nguoi(i, cao):
    """Việt (0), Niamh (1) mặc đồ trong trạm, nhìn xiên 45 độ."""
    v = tach(C / "gen/nguoi-tram-a-1.png", khe=60); n = v.width // 2; v = v.crop((i * n, 0, (i + 1) * n, v.height)); v = v.crop(v.getchannel("A").point(lambda q: 255 * (q > 128)).getbbox()); f = cao / v.height; return v.resize((round(v.width * f), cao), Image.LANCZOS)


def dang(ten):
    """Bóng đen một máy theo khung khối."""
    q = kc.Ve(nen=(255, 0, 255)); {"Van làm mát": kc.van, "Fabricator": kc.fab, "Máy nén": kc.nen}[ten](q, *MAY[ten][:2]); a = np.any(np.asarray(q.im) != (255, 0, 255), 2); return Image.fromarray((a * 255).astype("uint8")).resize((1920, 1080), Image.LANCZOS)


def nhan(d, x, y, ten, phu, diem=(), mau=TRANG):
    f1, f2 = font(24), font(20, False); w = max(d.textlength(ten, font=f1), d.textlength(phu, font=f2)) + 26
    for X, Y in diem:
        a = (x + w if X > x + w else x if X < x else X, y + 36 if not x <= X <= x + w else (y if Y < y else y + 72)); d.line((*a, X, Y), fill=mau, width=3); d.ellipse((X - 6, Y - 6, X + 6, Y + 6), fill=mau, outline=NAVY, width=2)
    d.rounded_rectangle((x, y, x + w, y + 72), 9, fill=NAVY, outline=mau, width=2); d.text((x + 13, y + 5), ten, font=f1, fill=TRANG); d.text((x + 13, y + 38), phu, font=f2, fill=MO)


def ghep():
    to = Image.new("RGB", (2560, 1600), TROI); X0, Y0 = 0, 104; ph = to_lon("06-cang-a")
    for i, (s, t) in enumerate(((21.6, -1.6), (20.7, -2.35))):
        n = nguoi(i, (108, 86)[i]); u, v = map(round, P(s, t)); m = Image.new("L", ph.size); ImageDraw.Draw(m).ellipse((u - 34, v - 17, u + 34, v + 11), fill=120); ph.paste((40, 34, 76), mask=m.filter(ImageFilter.GaussianBlur(4))); ph.paste(n, (u - n.width // 2, v + 6 - n.height), n)
    m = Image.new("L", ph.size); ImageDraw.Draw(m).rectangle((10, 0, 1900, 1050), fill=255); to.paste(ph, (X0, Y0), m.filter(ImageFilter.GaussianBlur(8))); d = ImageDraw.Draw(to); q = lambda *p: tuple(a + b for a, b in zip(P(*p), (X0, Y0)))
    d.text((40, 20), "KH07. Phòng Cảng sau khi sửa", font=font(40), fill=TRANG); d.text((680, 36), "13,7 x 8 u. Ba dock chữ U quay về phía máy. Mọi hình ở cỡ thật, 108 px mỗi u, trừ cụm tô đen thu nhỏ", font=font(22, False), fill=MO); d.text((2520, 34), "Ảnh AI, concept, GDM duyệt 2026-12-24", font=font(22, False), fill=MO, anchor="ra")
    s, t = MAY["Van làm mát"][:2]; nhan(d, 40, 140, "Van làm mát", "Ống đứng, tay quay tròn", [q(s - .55, t, 1.5)])
    s, t = MAY["Fabricator"][:2]; nhan(d, 20, 1022, "Fabricator", "Khối vuông to, phễu, cửa lò", [q(s - .9, t - 1, .4)])
    s, t = MAY["Máy nén"][:2]; nhan(d, 296, 1022, "Máy nén", "Bình tròn nằm ngang", [q(s, t - .5, .3)])
    s, t = MAY["Quầy"][:2]; nhan(d, 512, 1022, "Quầy ba chỗ", "Mỗi chỗ một món thành phẩm", [q(s + .2, t - 1.5, .4)])
    for n, (s, t) in DOCK.items():
        u, v = q(s - (1.2 if n == 2 else 0), t + (-1.1 if n == 1 else 1.1 if n == 3 else 0)); d.ellipse((u - 24, v - 24, u + 24, v + 24), fill=NAVY, outline=TRANG, width=3); d.text((u, v - 1), str(n), font=font(28), fill=TRANG, anchor="mm")
    nhan(d, 1420, 980, "Việt 108 px, Niamh 86 px", "Đồ trong trạm, nhìn xiên 45 độ", [q(21.6, -1.75, .3)], CAM)
    # ô nhỏ: cắt 1:1 từ ảnh sáu ô
    o, _ = sau_o()
    def khung(x, y, w, h, t): d.rectangle((x, y, x + w, y + h), outline=(120, 116, 168), width=2); d.text((x + 16, y + 10), t, font=font(24), fill=TRANG)
    x, y, w = 1960, 104, 560; khung(x, y, w, 1058, "Fabricator đổi màu theo nhiệt")
    def dan(o4, x, y):
        """Dán ô nhỏ, mép mờ 6 px để không lộ khung nền."""
        c = o.crop(o4); m = Image.new("L", c.size); ImageDraw.Draw(m).rectangle((6, 6, c.width - 7, c.height - 7), fill=255); to.paste(c, (x, y), m.filter(ImageFilter.GaussianBlur(3)))
    for i, (a, b, mau) in enumerate((("Nguội", "Thân trắng", TRANG), ("Nóng", "Thân hổ phách, cửa lò sáng", CAM), ("Quá nhiệt", "Thân đỏ, máy dừng", DO))):
        v = 336 + 298 * i + 120 * (i == 2); dan((640 * i + 154, 608 if i == 2 else 726, 640 * i + 520, 1024), x + 12, y + v - (416 if i == 2 else 298)); d = ImageDraw.Draw(to); d.text((x + 372, y + v - 180), a, font=font(26), fill=mau); xuong(d, x + 372, y + v - 144, b, 182)
    x, y = 40, 1180; khung(x, y, 1500, 400, "Kẹp dock, nhìn từ trong phòng ra")
    for i, (a, b, mau) in enumerate((("Mở", "Hai móng giạt ra, đèn xanh ngọc", LAM), ("Đóng", "Hai móng ôm cổ nối của tàu", LAM), ("Kẹt", "Một càng thụt, ổ khóa đỏ", DO))):
        dan((640 * i + 85, 50, 640 * i + 555, 352), x + 15 + 496 * i, y + 42); d = ImageDraw.Draw(to); u = x + 250 + 496 * i; d.text((u, y + 340), a, font=font(24), fill=mau, anchor="ma"); d.text((u, y + 370), b, font=font(20, False), fill=MO, anchor="ma")
    x = 1580; khung(x, y, 940, 400, "Tô đen: ba máy tách rời và lúc đứng trong phòng"); d.rectangle((x + 2, y + 48, x + 938, y + 398), fill=(206, 200, 222)); g = Image.new("L", ph.size)
    for n, dx in (("Van làm mát", 18), ("Máy nén", 210), ("Fabricator", 400)):
        m = dang(n); g = ImageChops.lighter(g, m); b = m.getbbox(); c = m.crop(b); to.paste(NAVY, (x + dx, y + 350 - c.height), c); d.text((x + dx + min(c.width, 217) / 2, y + 358), n, font=font(20, False), fill=NAVY, anchor="ma")
    b = g.getbbox(); c = g.crop(b); f = 280 / c.height; c = c.resize((round(c.width * f), round(c.height * f)), Image.LANCZOS); to.paste(NAVY, (x + 720, y + 350 - c.height), c); d.text((x + 720 + c.width / 2, y + 358), "Cả ba, thu nhỏ", font=font(20, False), fill=NAVY, anchor="ma")
    to.save(C / "06-cang.png")


def xuong(d, x, y, s, w):
    """Chữ nhỏ tự xuống dòng."""
    dong = ""
    for t in s.split():
        if d.textlength(dong + " " + t, font=font(20, False)) > w: d.text((x, y), dong, font=font(20, False), fill=MO); y += 27; dong = t
        else: dong = (dong + " " + t).strip()
    d.text((x, y), dong, font=font(20, False), fill=MO)


if __name__ == "__main__": do(); do_khoi(); ghep()
