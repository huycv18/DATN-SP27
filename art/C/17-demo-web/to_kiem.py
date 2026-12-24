"""Ba tờ kiểm của D1: python -B -X utf8 to_kiem.py. Đọc hình đã xuất ở greybox-web/anh/, đặt như code game đặt (neo ở chân, phóng theo bán kính, viền ngoài 2 px).
Người thử là hình tạm của tờ concept, chỉ để so cỡ."""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
D = Path(__file__).resolve().parent; sys.path.insert(0, str(D.parent / "16-concept-art-v2/map-ngoai"))
import ghep as G
from ghep import R, chu
ANH = D.parents[2] / "projects/game-moi/greybox-web/anh"; BANG = json.loads((ANH / "khai-bao-D1.json").read_text("utf8"))["images"]; MUC, TROI = (24, 24, 28, 255), (18, 18, 54)
G.TROI = TROI; NHAN = "Vẽ bằng code, chưa duyệt"; _nho = {}
def hinh(ten, U, k=1.0, vien=True):
    """Hình đã thu về U px mỗi u, kèm neo."""
    i = BANG[ten]; f = U / i["pxPerU"] * k; im = Image.open(ANH / i["file"]).convert("RGBA"); im = im.resize((max(1, round(im.width * f)), max(1, round(im.height * f))), Image.LANCZOS); neo = i["anchorUp"] * f
    if vien: o = Image.new("RGBA", (im.width + 8, im.height + 8)); o.paste(im, (4, 4)); a = o.getchannel("A").filter(ImageFilter.MaxFilter(5)); v = Image.new("RGBA", o.size, MUC); v.putalpha(a); v.alpha_composite(o); return v, neo + 4
    return im, neo
def may(U, w, h, tam=None, goc=(0, 0)): m = G.May(U, goc, tam or (w / 2, h / 2), (w, h)); m.to = Image.new("RGBA", (w, h), (*TROI, 255)); G.troi(m, int(U)); return m
def dat(m, ten, x, y, k=1.0, vien=True): im, neo = hinh(ten, m.U, k, vien); X, Y = m.p(x, y); m.dan(im, X - im.width / 2, Y + neo - im.height)
def viet(m, x, y): G.nhom_nguoi(m, [("viet", x, y)])
def lat(m, goc, u, v, lu, lv, ten, nhan=1.0):
    """Lát texture lên một mặt: goc là điểm trên màn, u và v là véc tơ màn của 1 u."""
    t = Image.open(ANH / f"{ten}.webp").convert("RGB"); t = Image.fromarray((np.asarray(t) * nhan).astype("uint8")); P = 108; n = (int(lu * P / t.width) + 2, int(lv * P / t.height) + 2); b = Image.new("RGB", (t.width * n[0], t.height * n[1])); [b.paste(t, (i * t.width, j * t.height)) for i in range(n[0]) for j in range(n[1])]
    A = np.linalg.inv(np.array([[u[0], v[0]], [u[1], v[1]]])) * P; c = -A @ np.array(goc); im = b.transform(m.co, Image.AFFINE, (A[0, 0], A[0, 1], c[0], A[1, 0], A[1, 1], c[1]), Image.BICUBIC); q = [goc, (goc[0] + u[0] * lu, goc[1] + u[1] * lu), (goc[0] + u[0] * lu + v[0] * lv, goc[1] + u[1] * lu + v[1] * lv), (goc[0] + v[0] * lv, goc[1] + v[1] * lv)]
    k = Image.new("L", m.co); ImageDraw.Draw(k).polygon(q, fill=255); m.to.paste(im, (0, 0), k); return q
def hop(m, x, y, w, d, h, tong="xac"):
    """Khối thân tàu như code đang ghép: nóc, vách trái 0,82, vách phải 0,56."""
    U = m.U; a = (U * R, -U / 2); b = (U * R, U / 2); xuong = (0, U * R); T = m.p(x - w / 2, y + d / 2, h); q = [lat(m, T, a, b, w, d, f"VL-{tong}_top_a"), lat(m, T, b, xuong, d, h, f"VL-{tong}_side_a", .82), lat(m, m.p(x - w / 2, y - d / 2, h), a, xuong, w, h, f"VL-{tong}_side_b", .56)]
    e = ImageDraw.Draw(m.to); [e.line(p + p[:2], fill=MUC, width=2, joint="curve") for p in q]
    for s in np.arange(3.6, w - 1.5, 3.6):      # đường ghép tấm nét đứt theo công thức
        p, r_, z = m.p(x - w / 2 + s, y + d / 2, h), m.p(x - w / 2 + s, y - d / 2, h), m.p(x - w / 2 + s, y - d / 2, 0)
        for (A, B, L) in ((p, r_, d), (r_, z, h)): [e.line((A[0] + (B[0] - A[0]) * t / L, A[1] + (B[1] - A[1]) * t / L, A[0] + (B[0] - A[0]) * min(t + .42, L) / L, A[1] + (B[1] - A[1]) * min(t + .42, L) / L), fill=(29, 32, 58), width=max(1, round(.03 * U))) for t in np.arange(0, L, .5)]
def day(to, U, x, y, w, h, chan, ds, ten):
    """Một hàng món đứng cạnh nhau, chân cùng vạch. ds: (tên, x px, nhãn, hệ số)."""
    m = may(U, w, h, (0, chan)); q = lambda X: (X / (2 * U * R), -X / (2 * U * R))
    for t, X, _, k in ds: viet(m, *q(X)) if t == "viet" else dat(m, t, *q(X), k)
    d = ImageDraw.Draw(m.to); [chu(d, X, h - 24, n, 14, mau="#DCD9F2", neo="ma", nen=TROI) for _, X, n, _ in ds if n]; G.khung_o(to, m.to, x, y, ten)

MON_ = [("viet", 60, "Việt, 1 u", 1), ("ENV-16_a", 165, "Phao", 1), ("ENV-26_a", 290, "Beacon", 1), ("ENV-26_on_a", 450, "Beacon on", 1), ("ENV-27_a", 585, "Cache", 1), ("ENV-27_used_a", 700, "Cache used", 1), ("ENV-29_a", 810, "Cáp chập", 1), ("ENV-31_x_a", 950, "Ống xì +x", 1), ("ENV-31_nz_a", 1150, "Ống xì -z", 1), ("ENV-28_a", 1390, "Mảnh trôi", 1), ("ENV-07_a", 1590, "Đá 0,44 u", .44 / 3), ("ENV-07_d", 1735, "Đá 0,9 u", .9 / 3)]
def canh(U, w, h):
    """Mảng ghép thử: vài thân tàu, đá, một ngách, hazard, Beacon, Cache."""
    m = may(U, w, h, (w * .5, h * .66)); v = [(9, 1.5, lambda: hop(m, 5.6, 1.9, 7, 2.6, 1.6)), (3, 1, lambda: hop(m, -3.4, 5.2, 4, 3, 1.6, "moc")), (0, 0, lambda: hop(m, 5.4, -4.6, 2.6, 4.4, 2.4, "bo"))]
    lop = [(7.5, v[0][2]), (1.8, v[1][2]), (.8, v[2][2])] + [(x + y, (lambda t=t, x=x, y=y, k=k: dat(m, t, x, y, k))) for t, x, y, k in (("ENV-07_b", -1.9, 1.9, 0.40), ("ENV-07_c", 2.2, -3.6, 0.36), ("ENV-07_e", -4.1, 1.6, 0.22), ("ENV-07_f", 1.2, -1.4, 0.18), ("ENV-26_on_a", .9, 1.3, 1), ("ENV-27_a", 2.9, -.9, 1), ("ENV-28_a", -2.9, -.4, 1), ("ngach-01", -.6, 3.4, 1), ("ENV-16_a", .4, -2.4, 1), ("ENV-16_a", -4.6, .2, 1), ("ENV-29_a", 3.4, -2.3, 1))] + [(.3, lambda: viet(m, .3, 0))]
    for t, x, y, k in (("ENV-09_a", -5.6, 2.6, 1), ("ENV-11_a", -.9, -1.9, 1), ("ENV-09_da_a", 4.9, -1.2, 1)):      # lớp sâu: ngả về màu trời như code làm
        im, neo = hinh(t, m.U * .8, k, False); a = im.getchannel("A"); im = Image.blend(im.convert("RGB"), Image.new("RGB", im.size, TROI), .62).convert("RGBA"); im.putalpha(a); X, Y = m.p(x, y); m.dan(im, X - im.width / 2, Y + neo - im.height)
    for _, f in sorted(lop, key=lambda q: -q[0]): f()
    return m.to
def to_1():
    to = Image.new("RGB", (1920, 1080), TROI); G.dau(to, "Hình D1 cho Demo web, tờ 1: vật trên map", "Nền là màu trời của game. Viền ngoài 2 px do code vẽ. Việt là người thử, cao 1 u.", nhan=NHAN)
    day(to, 108, 40, 122, 1840, 300, 215, MON_, "1920x1080, 108 px mỗi u"); day(to, 83, 40, 468, 1040, 200, 142, [(t, x * .72 - 4, "", k) for t, x, _, k in MON_[:10]], "Camera xa đang thử, 83 px mỗi u"); day(to, 72, 1100, 468, 780, 200, 142, [(t, x * .69 - 8, "", k) for t, x, _, k in MON_[:8]], "1280x720, 72 px mỗi u")
    G.khung_o(to, canh(83, 1120, 350), 40, 714, "Ghép thử ở camera xa, 83 px mỗi u. Thân tàu dùng vật liệu lát phần B"); G.khung_o(to, canh(72, 700, 350).crop((0, 0, 700, 350)), 1180, 714, "Ghép thử 1280x720, 72 px mỗi u"); to.save(D / "to-kiem-d1.png")
def to_2():
    to = Image.new("RGB", (1920, 1080), TROI); G.dau(to, "Hình D1 cho Demo web, tờ 2: dấu hiệu mười ngách", "Mỗi ngách một món. Ánh sáng, quầng đèn và tia chập do code vẽ.", nhan=NHAN)
    n = lambda i: f"ngach-{i:02d}"; T = ["", "Túi Phao", "Hốc Cánh Gãy", "Khoang Kẹt", "Bụng Tàu", "Boong Dưới", "Tháp Nghiêng", "Mắt Đá", "Hang Sáng", "Đuôi Móc", "Khe Rạn"]; o = lambda i, X: (n(i), X, f"{i:02d} {T[i]}", 1)
    day(to, 108, 40, 122, 1840, 330, 250, [("viet", 60, "Việt, 1 u", 1), o(1, 175), o(3, 500), o(4, 1010), o(10, 1550)], "1920x1080, 108 px mỗi u")
    m = may(108, 1840, 555, (0, 455)); d = ImageDraw.Draw(m.to); q = lambda X, Y, U=108: ((X / R + 2 * (455 - Y)) / (2 * U), (2 * (455 - Y) - X / R) / (2 * U))
    for i, X, Y in ((2, 330, 170), (9, 140, 455), (7, 420, 430), (8, 710, 430), (5, 1060, 470), (6, 1560, 470)): dat(m, n(i), *q(X, Y)); chu(d, X, 215 if i == 2 else 525, f"{i:02d} {T[i]}", 14, mau="#DCD9F2", neo="ma", nen=TROI)
    for i, X in ((1, 760), (9, 890), (7, 1060), (8, 1240)): im, neo = hinh(n(i), 72); m.dan(im, X - im.width / 2, 150 + neo - im.height)
    chu(d, 1000, 215, "72 px mỗi u, 1280x720", 14, mau="#DCD9F2", neo="ma", nen=TROI); G.khung_o(to, m.to, 40, 490, "1920x1080, 108 px mỗi u"); to.save(D / "to-kiem-d1-ngach.png")
def to_3():
    to = Image.new("RGB", (1920, 1080), TROI); G.dau(to, "Hình D1 cho Demo web, tờ 3: đá to, Shatterline, mảnh nền, vật liệu thân tàu", "Hai cụm Shatterline đặt nối đuôi theo trục y, cách nhau 12 u.", nhan=NHAN)
    m = may(40, 900, 560, (440, 300), (0, 0)); [dat(m, t, 0, y, vien=False) for t, y in (("ENV-33_a", 18), ("ENV-33_b", 6), ("ENV-33_a", -6), ("ENV-33_b", -18))]; viet(m, -8, 2); G.khung_o(to, m.to, 40, 122, "Shatterline nối đuôi, 40 px mỗi u")
    m = may(83, 900, 330, (380, 215)); dat(m, "ENV-07_b", -2, 2.6, 4.69 / 3); dat(m, "ENV-07_d", 3.6, -2.4, 1.6 / 3); viet(m, 1.2, -1.6); dat(m, "ENV-07_e", 6.2, -3.8, 2.3 / 3); G.khung_o(to, m.to, 40, 722, "Đá to 4,69 u, 1,6 u và 2,3 u ở 83 px mỗi u")
    day(to, 40, 980, 122, 900, 190, 125, [(f"ENV-07_{t}", 80 + 148 * i, "", .55) for i, t in enumerate("abcdef")], "Sáu dáng đá"); m = may(40, 900, 170, (0, 95)); q = lambda X: (X / (2 * 40 * R), -X / (2 * 40 * R)); [dat(m, t, *q(X), k=.55 if "da" in t else 1, vien=False) for t, X in (("ENV-09_a", 65), ("ENV-09_b", 185), ("ENV-09_c", 300), ("ENV-11_a", 415), ("ENV-11_b", 545), ("ENV-09_da_a", 665), ("ENV-09_da_b", 700 + 70), ("ENV-09_da_c", 840))]; G.khung_o(to, m.to, 980, 358, "Mảnh nền L2, L3, trước khi code làm mờ")
    m = may(48, 900, 270, (440, 165)); [hop(m, x, y, 4.4, 2.8, h, t) for x, y, h, t in ((4.4, -4.4, 2, "bo"), (0, 0, 2, "xac"), (-4.4, 4.4, 2, "moc"))]; d = ImageDraw.Draw(m.to); [chu(d, X, 240, t, 14, mau="#DCD9F2", neo="ma", nen=TROI) for X, t in ((140, "Cụm mốc, The Keel"), (440, "Xác thường"), (740, "Bờ đặc"))]; G.khung_o(to, m.to, 980, 574, "Vật liệu lát phần B trên khối của code")
    m = may(108, 900, 165); m.to = Image.new("RGBA", m.co, (118, 110, 137, 255)); [m.dan(Image.open(ANH / f"VL-dan_{t}.webp").convert("RGBA").resize((round(w * 60), round(h * 60)), Image.LANCZOS), X, 82 - h * 30) for t, X, w, h in (("tam-va", 40, 2, 1.6), ("luoi-thong-gio", 220, 1.6, 1.2), ("vet-nut", 370, 2.4, 1.2), ("thung", 560, 2, 1.85), ("vach-son", 710, 3, .5))]; G.khung_o(to, m.to, 980, 890, "Miếng dán nóc, nhìn thẳng từ trên, 60 px mỗi u"); to.save(D / "to-kiem-d1-to.png")
def to_4():
    to = Image.new("RGB", (1920, 1080), TROI); G.dau(to, "Hình D1 cho Demo web, tờ 4: soi độ đọc được khi camera xa", "Khung 6,5 đang thử, 1 u còn 83 px. Vật nhỏ đã tăng nét, thân tàu giữ nguyên.", nhan=NHAN); n = lambda i: f"ngach-{i:02d}"
    a = [("viet", 45, "Việt", 1), ("ENV-16_a", 125, "Phao", 1), ("ENV-29_a", 215, "Cáp chập", 1), (n(1), 310, "01", 1), (n(9), 455, "09", 1), (n(7), 670, "07", 1), (n(8), 895, "08", 1), (n(5), 1190, "05", 1), (n(3), 1580, "03", 1)]
    day(to, 83, 40, 122, 1840, 262, 178, a, "1920x1080 camera xa, 83 px mỗi u"); day(to, 83, 40, 422, 1840, 352, 296, [(n(2), 250, "02", 1), (n(4), 700, "04", 1), (n(10), 1150, "10", 1), (n(6), 1600, "06", 1)], "1920x1080 camera xa, 83 px mỗi u")
    day(to, 55, 40, 812, 1840, 226, 160, [(t, X * .8, k_, k) for t, X, k_, k in a], "1280x720 camera xa, 55 px mỗi u, cỡ nhỏ nhất có thể gặp"); to.save(D / "to-kiem-d1-camera-xa.png")
if __name__ == "__main__": to_1(); to_2(); to_3(); to_4()
