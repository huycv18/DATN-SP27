"""ART-68: cắt sáu khung camera 5,7 từ tranh cảnh kín, ghép người, SLV-101, phao, tiền cảnh tối, rồi kiểm góc trống và độ nổi. python -B -X utf8 khung_ben.py <tranh>"""
import sys
from chung import *
from scipy.ndimage import uniform_filter
from canh_ben import KHUNG, tren, RONG, CAO
import khoi_ben as K
KHUNG_ = {"cua": ((0, 36), "Đứng ở cửa khí"), "vua-ra": ((2.6, 34.6), "Vừa ra cửa"), "goc-dong": ((11, 32.6), "Góc đông"), "goc-nam": ((-3, 32), "Góc nam"), "goc-bac": ((11, 39.2), "Góc bắc"), "goc-tay": ((-3, 40), "Góc tây")}      # chỗ người đứng
PHE = [(6, 35), (8.5, 37), (9, 34), (20, 33), (22.5, 31.5), (22.5, 34.5)]
# Tiền cảnh L0: dầm giàn tối cao 3 u trên mặt bay, chạy theo trục map nên cắt đúng hai góc dưới màn, trôi nhanh hơn (1,25). Không đặt trên lòng bến và lối bay: (trục, chỗ cắt, từ, tới)
L0 = [("z", -13.2, 0, 70), ("x", 23.2, -30, 60), ("x", 49, 3, 60)]
def tien_canh(c, tranh):
    """Bóng tối của tiền cảnh trong khung camera c, mờ đi quanh người (luật 4.2)."""
    def f(d, le):
        for truc, m, a0, a1 in L0:
            P = lambda t, e, h=3.: np.array(c.p(*((m + e, t) if truc == "z" else (t, m - e)), h, 1.25)) * le; net = lambda p, q, w, mau: d.line([tuple(p), tuple(q)], fill=(*mau, 255), width=round(w * le))
            for t in np.arange(a0, a1, 1.5): net(P(t, 0), P(t + 1.5, -1.1), 11, (20, 21, 50)); net(P(t, 0), P(t, -1.1), 13, (22, 23, 54))
            for e, w in ((0, 34), (-1.1, 30)): net(P(a0, e), P(a1, e), w, (15, 16, 40)); net(P(a0, e) - (0, w * le * .32), P(a1, e) - (0, w * le * .32), 4, (50, 52, 98)); [net(P(t, e), P(t + .28, e), w * 1.3, (24, 25, 58)) for t in np.arange(a0 + .6, a1, 3)]
            q = [P(t, .5 + .16 * np.sin(t * 2.1), 3 - .35 * abs(np.sin(t * np.pi / 6))) for t in np.arange(a0, a1, .25)]; d.line([tuple(v) for v in q], fill=(18, 19, 46, 255), width=9 * le, joint="curve")
    l = mo(ve_to(f), 2.2); a = np.asarray(l).astype(float); Y, X = np.mgrid[:H, :W]; a[..., 3] *= np.clip((np.hypot(X - tranh[0], Y - tranh[1]) - 130) / 110, .0, 1); return Image.fromarray(np.uint8(a))
def nen_sang(im, moc=122, ti=.74):
    """Nén vùng sáng của cảnh để người và vật nhặt luôn sáng nhất, đèn và màn hình (màu đậm) giữ nguyên."""
    a = np.asarray(im.convert("RGB")).astype(float); l = a @ (.299, .587, .114); den_ = np.clip((a.max(2) - a.min(2) - 70) / 50, 0, 1) * (l > 120); den_ = np.maximum(den_, np.clip((a[..., 2] - a[..., 0] - 14) / 14, 0, 1) * (l > 165)); m = np.where(l > moc, moc + (l - moc) * ti, l); k = (m / np.maximum(l, 1)) * (1 - den_) + den_; return Image.fromarray(np.uint8(np.clip(a * k[..., None], 0, 255) + .5))
def noi_bat(xam, x, y, r=9):
    """Ở ảnh xám 480 px: phần sáng nhất của vật (p90) trừ phần sáng của vành quanh nó (p75), và phần trăm điểm cả khung sáng hơn vật."""
    x, y = x / 4, y / 4; Y, X = np.mgrid[:270, :480]; d = np.hypot(X - x, (Y - y)); v, n = xam[d < r * .55], xam[(d > r * 1.2) & (d < r * 2.6)]; return (np.percentile(v, 90) - np.percentile(n, 75), (xam > np.percentile(v, 90)).mean()) if len(v) > 20 else (np.nan, np.nan)
def trong_trai(a):
    """Mảng phẳng lớn nhất: phần khung nằm trong ô 3 x 3 u không có nét nào."""
    n = 284; e = np.hypot(*np.gradient(gaussian_filter(a, 1.2))) > 1.6; m = uniform_filter(e.astype(float), n, mode="nearest"); return (m < .012).mean(), m.min()
if __name__ == "__main__":
    K.W, K.H, K.CX, K.CZ = RONG, CAO, 4.02, 35.98; to = nen_sang(Image.open(sys.argv[1])); to.save(D / "canh-ben/BEN-EMBER-ca-canh.png"); to = to.convert("RGBA"); assert to.size == (RONG, CAO)
    for t, ((x, z), ten) in KHUNG_.items():
        cx, cz = KHUNG[t]; c = Cam(cx, cz); u, v = tren(cx, cz); u, v = min(max(u, 0), RONG - W), min(max(v, 0), CAO - H); im = to.crop((u, v, u + W, v + H)); lop = Image.new("RGBA", (W, H)); vat = [("ENV-16_a", x_, z_) for z_ in range(-20, 100, 4) for x_ in (-6, 0) if not (x_ == 0 and 32 < z_ < 40)] + [("SLV-101", *p) for p in PHE]
        for ma, a, b in sorted(vat, key=lambda q: -q[1] - q[2]): i, neo = tep(ma); X, Y = c.p(a, b); dan(lop, i, X - i.width / 2, Y + neo - i.height)
        im.alpha_composite(lop); a, b = nguoi_dat(im, c, x, z, -2); im.alpha_composite(tien_canh(c, (a, b - 45))); g = np.asarray(im.convert("L")).astype(float); p, thap = trong_trai(g); im.convert("RGB").save(D / f"canh-ben/{t}.png"); xam = im.convert("L").resize((480, 270), Image.LANCZOS); xam.save(D / f"canh-ben/{t}-xam-480.png"); xam = np.asarray(xam).astype(float); v = [noi_bat(xam, a, b - 48, 11)] + [noi_bat(xam, X, Y - 8) for X, Y in (c.p(*q) for q in PHE) if 60 < X < W - 60 and 60 < Y < H - 60]
        print(f"{ten}: mảng trống {p:.1%} | người sáng hơn vành quanh {v[0][0]:.0f} bậc, {v[0][1]:.1%} khung sáng hơn người | SLV-101 hơn vành " + ", ".join(f"{q[0]:.0f}" for q in v[1:]))
