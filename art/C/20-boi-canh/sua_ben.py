"""ART-68, vòng sửa sau khi GDM duyệt: cửa khí thật, vạch và ray sàn, tháp ăng ten khác nhau, tay đỡ cọc neo. Dựng hình dẫn chỉ ở chỗ đổi, phần còn lại là tranh đã duyệt.
python -B -X utf8 sua_ben.py      -> canh-ben/sua-dan.png và mặt nạ canh-ben/sua-mat.png"""
import canh_ben as C, khoi_ben_chot as T
from khoi_ben import *
from canh_ben import RONG, CAO, gian
from scipy.ndimage import binary_dilation, gaussian_filter
LAM, CAM_, HP, TRANG = (150, 190, 255), (206, 112, 58), (255, 176, 84), (226, 220, 232)
def cua_khi():
    """Hai trụ cửa khí tám cạnh có vòng LED, đèn báo, bảng bấm, và ngưỡng cửa phẳng có đèn viền, mũi tên ra vòng đáp. Chân trụ đúng khung va chạm 0,76 u."""
    k = Cum("Cửa khí", 214); L = Cum("Đèn cửa khí", 0)
    for y in (33.65, 38.35):
        k.hop(.02, .78, y - .38, y + .38, 2.0, 2.18, .7); k.ong((.4, y, 2.18), (.4, y, 2.95), .34, 1.05, 8); k.ong((.4, y, 2.95), (.4, y, 3.12), .4, .8, 8); a = len(k.m); k.ong((.4, y, 2.5), (.4, y, 2.6), .45, 1, 16); L.m += [(p, LAM) for p, _ in k.m[a:]]; del k.m[a:]; k.hop(-.02, .1, y - .2, y + .2, 2.62, 2.9, .45); a = len(k.m); k.hop(-.05, -.02, y - .15, y + .15, 2.67, 2.85); k.ong((.4, y, 3.12), (.4, y, 3.3), .1, 1, 8); L.m += [(p, LAM if i < 3 else HP) for i, (p, _) in enumerate(k.m[a:])]; del k.m[a:]
    k.hop(.05, .75, 34.03, 37.97, 1.94, 2.0, .62); f = lambda ds, m: L.m.append((np.array([(x, y, h - 2.) for x, y, h in ds]), m))
    for x in (.09, .66): f([(x, 34.08, 2.012), (x + .05, 34.08, 2.012), (x + .05, 37.92, 2.012), (x, 37.92, 2.012)], LAM)
    for y in (34.9, 36, 37.1): [f([(x, y + e * .26, 2.012), (x + .12, y + e * .26, 2.012), (x + .27, y, 2.012), (x + .15, y, 2.012)], TRANG) for x in (.2,) for e in (-1, 1)]
    return k, L
def san_ve():
    """Vạch, ray, nắp hố, lưới thoát, LED nối vòng đáp với cẩu và cổng quét. Phẳng, không va chạm."""
    k = Cum("Vạch sàn", 0); h = -1.985; o = lambda x0, x1, y0, y1, m: k.m.append((np.array([(x0, y0, h), (x1, y0, h), (x1, y1, h), (x0, y1, h)]), m)); RAY, TOI, VACH, SONG = (150, 144, 166), (58, 54, 80), (196, 108, 62), (112, 106, 130)
    for x in (2.1, 2.7): o(x - .09, x + .09, 32.62, 34.12, TOI); o(x - .035, x + .035, 32.62, 34.12, RAY)      # ray từ vòng đáp vào cổng quét
    o(4.75, 5.67, 34.98, 35.05, LAM); o(5.6, 5.67, 32.62, 35.05, LAM); o(2.37, 2.43, 32.62, 34.05, LAM)      # LED từ vòng đáp tới chân cẩu và cổng quét
    o(4.98, 6.2, 36.42, 36.5, LAM); o(8.7, 11.6, 36.42, 36.5, LAM); [o(x, x + .5, y, y + .1, VACH) for x in np.arange(5.4, 11.4, 1.0) for y in (35.9, 36.9) if not 6.3 < x < 8.5]      # lối tàu vào từ mép đông, đứt quãng ở nền sau SLV-101
    for sx_, sy_ in ((-1, -1), (1, -1), (1, 1), (-1, 1)): x, y = 3 + sx_ * 2.5, 36 + sy_ * 2.5; o(min(x, x - sx_ * .9), max(x, x - sx_ * .9), y - .06, y + .06, VACH); o(x - .06, x + .06, min(y, y - sy_ * .9), max(y, y - sy_ * .9), VACH)
    for x, y, a, b in ((6.7, 38.0, 1.3, .8), (10.2, 33.4, 1.2, 1.0), (-2.7, 36.9, 1.2, 1.0)): o(x, x + a, y, y + b, TOI); o(x + .07, x + a - .07, y + .07, y + b - .07, SONG); o(x + a / 2 - .015, x + a / 2 + .015, y + .07, y + b - .07, TOI)      # nắp hố kỹ thuật
    for x, y, a, b in ((-3.0, 34.4, 1.7, .5), (4.3, 38.15, 1.7, .4)): o(x, x + a, y, y + b, TOI); [o(e, e + .05, y + .05, y + b - .05, SONG) for e in np.arange(x + .08, x + a - .06, .14)]      # lưới thoát
    for x in np.arange(.4, 11.6, .5): o(x, x + .25, 38.72, 38.8, VACH)
    return k
def thap():
    """Năm tháp ăng ten cao thấp khác nhau, mỗi tháp một kiểu đầu, đèn báo hổ phách."""
    a = Cum("Giàn ăng ten", 165); L = Cum("Đèn tháp", 0); X = {1: (3.2, 47.5, 1.2), 2: (8.6, 50, .9), 3: (13.6, 47, -1.3), 4: (1.8, 53.5, -2.3), 5: (18.5, 45.5, 1.3)}
    for i, (x, z, b) in X.items():
        gian(a, x, z, -7, b, .62); a.hop(x - .9, x + .9, z - .9, z + .9, b, b + .16, .8); t = b + .16
        if i == 1: a.ong((x, z, t), (x, z, t + .5), .1, .8); T.dia(a, (x, z, t + .75), (-.5, -.6, .7), .9, (206, 200, 216)); a.hop(x + .3, x + .8, z + .3, z + .8, t, t + .4, .9)
        if i == 2: a.ong((x, z, t), (x, z, 2.0), .07, .9); [a.ong((x, z, h), (x, z, h + .06), .3 - .06 * j, 1.1, 14) for j, h in enumerate((1.25, 1.5, 1.75))]; a.hop(x - .75, x - .2, z - .7, z - .2, t, t + .45, .85)
        if i == 3: a.hop(x - .25, x + .25, z - .25, z + .25, t, t + .5, .85); a.hop(x - .95, x + .95, z - .1, z + .1, t + .5, t + .95, 1.15)
        if i == 4: a.ong((x, z, t), (x, z, t + .35), .45, .8, 12); a.ong((x, z, t + .35), (x, z, t + .75), .55, 1.1, 14); a.ong((x, z, t + .75), (x, z, t + .98), .34, 1.15, 14)
        if i == 5: [(a.hop(x + e, x + e + .12, z - .75, z + .55, t + .1, t + .95, 1.1), a.hop(x + e, x + e + .12, z - .1, z + .05, t, t + .1, .8)) for e in (-.7, -.1, .5)]
        n = len(a.m); a.ong((x - .78, z - .78, t), (x - .78, z - .78, t + .14), .07, 1, 8); L.m += [(p, HP) for p, _ in a.m[n:]]; del a.m[n:]
    for p, q, r in (((3.2, 47.5, .2), (8.6, 50, .2), .16), ((8.6, 50, .2), (13.6, 47, -1.7), .16), ((9.5, 41, -.4), (8.6, 49.4, -.4), .2), ((13.6, 47, -1.8), (18.5, 45.5, -.6), .14)): a.ong(p, q, r, .95, 6)
    return a, L
def tay_do():
    """Giàn đỡ hai cọc neo, nối mép bến lên bệ cọc ở mặt bay."""
    k = Cum("Tay đỡ cọc neo", 190)
    for y, e in ((30.98, -1), (41.02, 1)):
        for x in (10.15, 11.75): k.ong((x, y, -.3), (x, y + e * .35, 2.0), .09, 1, 6); k.ong((x, y, .05), (x, y + e * .9, 1.96), .06, .9, 6)
        k.ong((10.15, y, .2), (11.75, y + e * .35, 1.9), .05, .85, 6); k.ong((11.75, y, .2), (10.15, y + e * .35, 1.9), .05, .85, 6); k.hop(10.0, 11.9, min(y, y + e * .16), max(y, y + e * .16), -.35, -.15, .8)
    return k
def lop_them(nen, moi, ho, s2=2):
    """Vẽ `moi` với đúng phần bị `nen` che, trả RGBA cả khổ. ho: các khối vẽ sát mặt sàn, cho nổi lên một chút."""
    ra = Image.new("RGBA", (RONG, CAO))
    for y in range(0, CAO, 578):
        h = min(578, CAO - y); C.K.OX, C.K.OY = 0, y; t = To(RONG, h); [t.mat(P, tuple(min(255, max(0, int(v))) for v in m), False) for k in nen for P, m in k.m]; z = t.z.copy(); [t.mat(P, tuple(min(255, max(0, int(v))) for v in m), k not in ho, .015 if k in ho else 0) for k in moi for P, m in k.m]; m = (t.z != z).astype(np.float32); C.K.OX = C.K.OY = 0; f = lambda a: a.reshape(h, S, RONG, S, -1).mean((1, 3)); al = f(m); ra.paste(Image.fromarray(np.uint8(np.dstack([f(t.a * m[..., None]) / np.maximum(al, 1e-6), al * 255]))), (0, y))
    return ra
if __name__ == "__main__":
    mau = lambda k, t: setattr(k, "m", [(p, tuple(v * a for v, a in zip(m, t))) for p, m in k.m]) or k
    ks, noi = C.cac_khoi(); cu_t = next(k for k in ks if k.ten == "Giàn ăng ten"); cu_c = next(k for k in ks if k.ten == "Cửa khí"); neo = Cum("Cọc", 118); [(neo.hop(9.9, 12.1, y - .45, y + .45, 2, 2.35), [neo.ong((x, y, 2.35), (x, y, 2.95), .3, 1.1) for x in (10.4, 11.6)]) for y in (41.5, 30.5)]; con = [k for k in ks if k not in (cu_t, cu_c)]
    c, cl = cua_khi(); a, al_ = thap(); a = mau(a, (.72, .70, .95)); s = san_ve(); d = tay_do(); tranh = Image.open(D / "canh-ben/canh-kin.png").convert("RGBA")
    cu = lambda k: np.asarray(lop_them([v for v in ks if v is not k], [k], []))[..., 3] > 60; m_thap = cu(cu_t); m_cua = binary_dilation(np.asarray(lop_them([v for v in con], [Cum("x", 1)] and [k for k in (lambda q: (q.hop(.0, .8, 34.0, 38.0, 1.9, 2.0), [q.hop(-.06, .86, y - .44, y + .44, 1.95, 3.15) for y in (33.65, 38.35)], q)[-1:])(Cum("cũ", 100))], []))[..., 3] > 60, iterations=7)
    them_a, them_c, them_s, them_d = (lop_them(n, m, h) for n, m, h in ((con, [a, al_], []), (con + [neo], [c, cl], [cl]), (con + [c, neo], [s], [s]), (con + [neo, c], [d], [])))
    khoi = Image.new("RGBA", (RONG, CAO)); [khoi.paste(C.ve(0, y, RONG, min(578, CAO - y), con, noi), (0, y)) for y in range(0, CAO, 578)]; nen_ = C.troi(); nen_.alpha_composite(khoi)
    M = binary_dilation(m_thap | (np.asarray(them_a)[..., 3] > 60), iterations=9); truoc = np.asarray(lop_them([], [k for k in con if k.ten[:2] in ("A ", "B ", "C ", "D ", "E ", "F ", "G ", "H ") or k.ten in ("Sàn bến", "Trạm", "Khoang", "Nền trạm")], []))[..., 3] > 60; M &= ~binary_dilation(truoc, iterations=2); hong = M | m_cua; goc = np.asarray(tranh).copy(); goc[hong] = np.asarray(nen_)[hong]; ra = Image.fromarray(goc); [ra.alpha_composite(l) for l in (them_s, them_a, them_d, them_c)]
    vung = hong | binary_dilation((np.asarray(them_s)[..., 3] > 60) | (np.asarray(them_d)[..., 3] > 60) | (np.asarray(them_c)[..., 3] > 60), iterations=10); ra.convert("RGB").save(D / "canh-ben/sua-dan.png"); Image.fromarray(np.uint8(vung * 255)).save(D / "canh-ben/sua-mat.png"); print("vùng sửa", f"{vung.mean():.1%} tranh")
