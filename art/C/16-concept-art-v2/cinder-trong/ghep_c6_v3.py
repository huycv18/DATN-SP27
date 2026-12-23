"""C6 bản 3: sửa bản 2 bằng code. Mỗi Cáp chập đủ hai đầu với tia trắng lam, kho SLV-112 theo hình vật phẩm đã duyệt.
python -X utf8 ghep_c6_v3.py -> c6-khoang-may-v3.png, c6-bo-cuc-tran-v2.png, in khoảng hở quanh kho."""
import sys
import numpy as np
from math import cos, hypot, pi, sin
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import distance_transform_edt
import khung_c6_v2 as k
import ghep_c6_v2 as v2
from ghep_c6_v2 import BANG, DO, HO, LOI, QUET, VANH, dau, nhan, va_de
from ghep_c1_v2 import LAM, quang, vat
from va_anh import va

C, KHO, TIA = k.C, (14.9, 3.9), (((2, 10), (6, 10)), ((10, 2), (14, 2)))              # trục trong phòng, tọa độ trạm thì cộng 40 vào X
LOI_CAP, U = .62, 60                                                         # lõi đồng cao 0,62 u, như map-ngoai/bai.py
ch = lambda x, y, z=0: (1920 / 2 - 2 * .7071 * U + (x - y) * .7071 * U, 1012 - (x + y) * .5 * U - z * .7071 * U)


def xoa(to):
    """Bỏ hai đoạn cáp đen và kho cũ của ảnh sinh."""
    goc = to.copy()
    va(to, [(600, 508), (612, 494), (640, 474), (656, 463), (674, 520), (668, 560), (650, 624), (598, 622), (594, 590), (616, 566)], (-70, 118))
    va(to, [(598, 452), (636, 446), (658, 470), (642, 482), (612, 502), (600, 490)], (222, -149))
    va(to, [(1262, 588), (1276, 562), (1326, 562), (1328, 590), (1306, 612), (1304, 636), (1322, 682), (1300, 696), (1284, 706), (1252, 640)], (-66, -78))
    kho = [(1360, 482), (1372, 470), (1460, 414), (1475, 414), (1538, 455), (1538, 528), (1418, 612), (1362, 580)]
    va(to, [(1360, 478), (1428, 436), (1450, 440), (1545, 505), (1545, 526), (1418, 611), (1362, 580)], (-170, 14), mo=40, tru=[kho])
    va(to, [(1396, 470), (1420, 426), (1470, 408), (1476, 412), (1476, 486)], (-62, -44), tru=[kho])
    va(to, [(1470, 482), (1470, 408), (1550, 450), (1550, 534)], (-132, -93), tru=[kho])
    m = Image.new("L", (to.width * 4, to.height * 4)); ImageDraw.Draw(m).polygon([(4 * x, 4 * y) for x, y in ((1557, 508.6), (1405, 617), (1405, 660), (1600, 660), (1600, 508.6))], fill=255); to.paste(goc, mask=m.resize(to.size, Image.LANCZOS))      # tường nam thấp giữ nguyên bản vẽ


def bong(to, x, y, r): u, v = ch(x, y); quang(to, u, v, r * U, r * .7071 * U, (18, 16, 40), 140, 3)


def hinh_kho(): h = vat("ic_slv112_kho_gia_co", rong=round(1.7 * U)); u, v = ch(*KHO); return h, (round(u - h.width / 2), round(v - h.height * .56))


def hinh_cap(x, y):
    h = Image.open(C.parent / "map-ngoai/kit/cap.png"); f = U / 330; u, v = ch(x, y); return h.resize((round(h.width * f), round(h.height * f)), Image.LANCZOS), (round(u - 115 * f), round(v - 232 * f))


def tia(to, a, b, mat):
    """Tia gãy khúc trong dải 0,5 u và tia lửa ở hai đầu, cùng kiểu tờ ba-hazard.png."""
    r = np.random.default_rng(mat); K = 4; x0, y0, x1, y1 = *a, *b; L = hypot(x1 - x0, y1 - y0); n = max(5, round(L * 2.2)); e = [0, *r.uniform(-.17, .17, n - 1), 0]
    P = lambda x, y: [K * v for v in ch(x, y, LOI_CAP)]; p = [tuple(P(x0 + (x1 - x0) * i / n - (y1 - y0) / L * q, y0 + (y1 - y0) * i / n + (x1 - x0) / L * q)) for i, q in enumerate(e)]
    for c in (a, b): quang(to, *ch(*c, LOI_CAP), .4 * U, .4 * U, (150, 200, 255), 130, 10)
    co = tuple(K * v for v in to.size); g = Image.new("L", co); ImageDraw.Draw(g).line(p, fill=150, width=round(.34 * U * K), joint="curve"); to.paste((120, 176, 255), mask=g.resize(to.size, Image.LANCZOS).filter(ImageFilter.GaussianBlur(.09 * U)))
    lop = Image.new("RGBA", co, (150, 200, 255, 0)); d = ImageDraw.Draw(lop); W = U * K; d.line(p, fill=(150, 200, 255, 255), width=round(.12 * W), joint="curve"); d.line(p, fill=(255, 255, 255, 255), width=round(.055 * W), joint="curve")
    for i in range(2, n - 1, 3): d.line((*p[i], p[i][0] + r.uniform(-.2, .2) * W, p[i][1] - r.uniform(.1, .3) * W), fill=(205, 228, 255, 255), width=round(.04 * W))
    for c in (a, b):
        X, Y = P(*c)
        for t in np.linspace(0, 2 * pi, 8)[:-1]: t += r.uniform(-.3, .3); i, j = r.uniform(.12, .17) * W, r.uniform(.26, .42) * W; d.line((X + i * cos(t), Y + i * sin(t), X + j * cos(t), Y + j * sin(t)), fill=(236, 244, 255, 255), width=round(.035 * W))
    lop = lop.resize(to.size, Image.LANCZOS); to.paste(lop, mask=lop)


def nen_phong():
    """Phòng C6 bản 3 ở 60 px mỗi u, chưa có vòng tầm, người, nhãn."""
    to = Image.open(C / "gen/c6-v2-a-1.png").convert("RGB").resize((1920, 1080), Image.LANCZOS); va_de(to); xoa(to)
    bong(to, KHO[0] + .05, KHO[1] - .05, .85); h, o = hinh_kho(); to.paste(h, o, h)
    for a, b in TIA:
        for c in (b, a): bong(to, *c, .42); h, o = hinh_cap(*c); to.paste(h, o, h)
        tia(to, a, b, int(sum(a)))
    return to


def do_de():
    """Khoảng hở giữa kho và đầu cáp (54, 2), neo đông, xúc tu đông: đo trên hình và trên mặt sàn. Đè là dừng."""
    def lop(h, o): m = Image.new("L", (1920, 1080)); m.paste(h.getchannel("A"), o); return np.asarray(m) > 128
    def ve(p): m = Image.new("L", (1920, 1080)); ImageDraw.Draw(m).polygon([(1060 + x / 3, 210 + y / 3) for x, y in p], fill=255); return np.asarray(m) > 128      # viền đo trên ảnh, phóng 3 lần từ (1060, 210)
    xa = distance_transform_edt(~lop(*hinh_kho())); (x, y), (X, Y) = TIA[1][1], KHO; san = lambda x, y, r: hypot(max(0, abs(x - X) - .85), max(0, abs(y - Y) - .65)) - r
    for ten, m, h in (("đầu cáp (54, 2)", lop(*hinh_cap(x, y)), san(x, y, .4)),
                      ("neo đông", ve([(568, 90), (595, 70), (640, 95), (790, 200), (830, 258), (825, 482), (795, 502), (630, 397), (568, 330)]), san(16, 6, .9)),
                      ("xúc tu đông", ve([(20, 630), (290, 460), (680, 255), (712, 290), (700, 330), (400, 540), (95, 770)]), 6 - .42 - (Y + .65))):
        g = xa[m].min() / U; print(f"kho và {ten}: hở {g:.2f} u trên hình, {h:.2f} u trên mặt sàn"); assert g > 0 and h > 0, ten


def phong():
    to = nen_phong(); lop = Image.new("L", (3840, 2160)); p = [tuple(2 * q for q in ch(LOI[0] + QUET * cos(i * pi / 60), LOI[1] + QUET * sin(i * pi / 60))) for i in range(121)]; d = ImageDraw.Draw(lop)
    for i in range(0, 120, 2): d.line(p[i:i + 2], fill=230, width=5)
    to.paste(DO, mask=lop.resize(to.size, Image.LANCZOS))
    from ghep_c1_v2 import viet_c3
    from ghep_c57 import viet
    v = viet(); v = v.resize((round(v.width * U / v.height), U), Image.LANCZOS); bong(to, 3.6, 2.2, .28); u, w = ch(3.6, 2.2, .25); to.paste(v, (round(u - v.width / 2), round(w - U)), v); d = ImageDraw.Draw(to)
    dau(d, "C6. Khoang máy, bản 3", "Phòng 16 x 12 u. Scrapmaw pha 1 quấn lõi ở tâm phòng, ba xúc tu căng tới ba tường", "Ảnh AI, concept, GDM duyệt 2026-12-24")
    nhan(d, 40, 170, "Ba điểm neo", "Tường bắc, đông, nam", [ch(*VANH["bắc"])], BANG)
    nhan(d, 40, 290, "Cáp chập tây bắc", "Từ (42, 10) đến (46, 10), tia dài 4 u", [ch(4, 10, .8)], BANG)
    nhan(d, 1440, 900, "Cáp chập đông nam", "Từ (50, 2) đến (54, 2), tia dài 4 u", [ch(11.6, 2, .6)], BANG)
    nhan(d, 40, 800, "Cửa D2 từ hành lang", "Đang mở, rộng 6 u", [ch(0, 6)])
    nhan(d, 40, 940, "Việt cao 1 u", "Đứng ngoài vòng quét", [(u, w - U / 2)])
    nhan(d, 1560, 120, "Cửa sang C7", "Đóng kín, mở khi hạ boss", [ch(15.7, 10, 1.5)])
    nhan(d, 1640, 330, "Kho SLV-112", "(54,9, 3,9), dài 1,7 u", [ch(15.2, 3.6, .7)])
    nhan(d, 1500, 780, "Neo nam", "Trùm mép tường, thấy đủ vành", [ch(*VANH["nam"])], BANG)
    nhan(d, 1580, 660, "Vòng quét xúc tu 4 u", "Người chơi đứng ngoài vòng này", [ch(8 + 4 * cos(-1.05), 6 + 4 * sin(-1.05))], DO)
    nhan(d, 40, 680, "Lõi năng lượng của phòng", "Hổ phách, trong vòng quấn", [ch(7.6, 5.6, .9)], HO)
    to.save(C / "c6-khoang-may-v3.png")


if __name__ == "__main__": do_de(); phong(); v2.bo_cuc(TIA, KHO, (8.5, 11.5))
