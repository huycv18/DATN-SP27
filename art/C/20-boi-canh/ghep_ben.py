"""Ghép người, SLV-101, phao từ hình đã duyệt lên tranh GPT của khung bến, đo độ lệch so với khối và độ nổi. python -B -X utf8 ghep_ben.py <tranh.png> <tên ra>"""
import sys
from chung import *
from scipy.ndimage import sobel
C = Cam(-1.4, 33.8); NGUOI = (2.2, 34.4); PHE = [(6, 35), (9, 34)]
def lech(a, b, o=192, r=40):
    """Mỗi ô: tranh b lệch khối a bao nhiêu px, dò bằng tương quan pha trên nét. Trả bảng (x, y, dx, dy, độ chắc)."""
    e = lambda i: np.hypot(*(sobel(gaussian_filter(np.asarray(i.convert("L")).astype(float), 1.6), k) for k in (0, 1))); a, b = e(a), e(b); w = np.outer(np.hanning(o * 2), np.hanning(o * 2)); ra = []
    for y in range(0, H - o * 2 + 1, o):
        for x in range(0, W - o * 2 + 1, o):
            p, q = (np.minimum(m[y:y + 2 * o, x:x + 2 * o], np.percentile(m, 97)) for m in (a, b)); p, q = (p - p.mean()) * w, (q - q.mean()) * w; f = np.fft.fft2(q) * np.conj(np.fft.fft2(p)); c = np.fft.fftshift(np.real(np.fft.ifft2(f))) / np.sqrt((p ** 2).sum() * (q ** 2).sum()); v = c[o - r:o + r + 1, o - r:o + r + 1]; j, i = np.unravel_index(v.argmax(), v.shape); ra.append((x + o, y + o, i - r, j - r, v.max()))
    return np.array(ra)
if __name__ == "__main__":
    t = Image.open(sys.argv[1]).convert("RGBA").resize((W, H), Image.LANCZOS); l = lech(Image.open(D / "ben-chot-dan.png"), t); k = l[l[:, 4] > .25]; d = np.hypot(k[:, 2], k[:, 3]); print(f"lệch so với khối: {len(k)}/{len(l)} ô dò được, giữa {np.median(d):.0f} px, 90% dưới {np.percentile(d, 90):.0f} px, dịch chung ({np.median(k[:, 2]):.0f}; {np.median(k[:, 3]):.0f})")
    for x, y, i, j, c in k[d > 14]: print(f"   ô quanh ({x:.0f}; {y:.0f}) lệch ({i:.0f}; {j:.0f}), chắc {c:.2f}")
    lop = Image.new("RGBA", (W, H))
    for z in range(20, 60, 4):
        for x in (-6, 0):
            if x == 0 and 32 < z < 40: continue
            im, neo = tep("ENV-16_a"); X, Y = C.p(x, z); dan(lop, im, X - im.width / 2, Y + neo - im.height)
    for x, z in PHE: im, neo = tep("SLV-101"); X, Y = C.p(x, z); dan(lop, im, X - im.width / 2, Y + neo - im.height)
    nguoi_dat(t, C, *NGUOI, -2); t.alpha_composite(lop); t.convert("RGB").save(D / f"{sys.argv[2]}.png"); t.convert("L").resize((480, 270), Image.LANCZOS).save(D / f"{sys.argv[2]}-xam-480.png"); g = np.asarray(t.convert("L")).astype(float); a, b = map(round, C.p(*NGUOI)); s = [(round(X), round(Y)) for X, Y in (C.p(*p) for p in PHE)]
    o = lambda x0, y0, x1, y1: f"{g[y0:y1, x0:x1].mean():.0f} (p90 {np.percentile(g[y0:y1, x0:x1], 90):.0f})"; print("sáng: người", o(a - 22, b - 90, a + 22, b), "| SLV", *[o(x - 28, max(0, y - 30), x + 28, y + 16) for x, y in s], "| trạm", o(10, 460, 340, 900), "| cẩu", o(1540, 110, 1670, 380), "| sàn", o(500, 330, 720, 480), "| thang", o(700, 480, 940, 740), "| nền", o(20, 60, 300, 400))
