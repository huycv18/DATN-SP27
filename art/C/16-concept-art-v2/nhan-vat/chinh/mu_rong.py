"""ART-54 vong 8b: mu rong them, dau giu nguyen. Keo gian theo ban kinh quanh tam mu:
trong long kinh thi phong, tu vanh tro ra chi doi ra DR nen vanh va vien giu do day.
Chay: OPENBLAS_NUM_THREADS=1 python -X utf8 -I -c "exec(open('mu_rong.py',encoding='utf-8').read())"
"""
import numpy as np
from scipy import ndimage
from PIL import Image, ImageDraw

def mo(p):
    return np.array(Image.open(p).convert("RGB")).astype(float)

def noi_mu(a, cx, cy, r1, dr, trong, co_dau=True, trai=0):
    """a: anh. (cx,cy): tam vanh. r1: ban kinh long kinh. trong: cac hinh tao bao mu. Tra anh moi."""
    nen = a[10, 10].copy()
    H, W = a.shape[:2]
    yy, xx = np.mgrid[0:H, 0:W].astype(float)
    r = np.hypot(xx - cx, yy - cy) + 1e-6
    m = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(m)
    for loai, toa in trong:
        getattr(d, loai)(toa, fill=255)
    mu = (np.array(m) > 0) & (np.abs(a - nen).max(2) > 9)
    mu = ndimage.binary_fill_holes(mu)
    nguon, dau = a.copy(), np.zeros((H, W), bool)
    if co_dau:
        R, G, B = a[..., 0], a[..., 1], a[..., 2]
        am = (((R - B > 6) & (R < 215)) | ((R - G > 18) & (R >= 215))) & (r < r1 + 2) & ~((R - G > 60) & (B - G > 20))
        lo, n = ndimage.label(ndimage.binary_opening(am))
        co = ndimage.sum(lo > 0, lo, range(1, n + 1))
        dau = np.isin(lo, 1 + np.where(co > .08 * co.max())[0])
        dau = ndimage.binary_fill_holes(ndimage.binary_closing(dau, iterations=3))
        dau = ndimage.binary_dilation(dau, iterations=2) & (r < r1 + 3)
        # xoa dau cu khoi long kinh truoc khi phong: lap bang mau kinh gan nhat roi lam mo
        # to lai ca long kinh bang mot mat mau khop tu kinh sach, giu vet sang cung
        hong = ndimage.binary_dilation((R - G > 60) & (B - G > 20), iterations=2)
        quanh = ndimage.binary_dilation(dau, iterations=4)
        sang = (R > 208) & (B >= R - 6) & ~quanh
        kem = (R > 212) & (R - B > 6) & (G > 205) & ~quanh  # vo mu, den
        bo = (r < r1 - 1.5) & ~hong & ~sang & ~kem & (xx >= trai)
        kinh = (r < r1 - 4) & ~quanh & ~hong & (B >= R - 4) & (R > 85) & (R < 205)
        X = np.stack([np.ones_like(xx), xx - cx, yy - cy], -1)
        lap = np.stack([X @ np.linalg.lstsq(X[kinh], a[..., c][kinh], rcond=None)[0] for c in range(3)], -1)
        lap = lap.clip(*np.percentile(a[kinh], (12, 88), axis=0))  # khong ngoai suy ra mau den
        nguon[bo] = lap[bo]
    s = 1 + dr / r1
    rs = np.where(r < s * r1, r / s, r - dr)
    toa = [cy + (yy - cy) * rs / r, cx + (xx - cx) * rs / r]
    moi = np.stack([ndimage.map_coordinates(nguon[..., c], toa, order=3, mode="nearest") for c in range(3)], -1).clip(0, 255)
    w = ndimage.map_coordinates(mu.astype(float), toa, order=1).clip(0, 1)[..., None]
    ra = moi * w + a * (1 - w)
    w = ndimage.gaussian_filter(dau.astype(float), .7)[..., None]
    return a * w + ra * (1 - w)

def doi_co(a, da_giac, rong, xuong):
    """Vong co noi nhe va ha xuong, ve truoc khi dat mu."""
    im = Image.fromarray(a.astype(np.uint8))
    m = Image.new("L", im.size, 0)
    ImageDraw.Draw(m).polygon(da_giac, fill=255)
    hop = m.getbbox()
    khuc, mk = im.crop(hop), m.crop(hop)
    co = (round(khuc.width * rong), khuc.height)
    im.paste(khuc.resize(co, Image.LANCZOS), (hop[0] - (co[0] - khuc.width) // 2, hop[1] + xuong), mk.resize(co, Image.LANCZOS))
    return np.array(im).astype(float)

# dang bay: A
a = mo("gen/niamh-ngoai-a-chot.png")
mu = [("ellipse", (377, 128, 533, 284)), ("ellipse", (395, 140, 537, 282)),
      ("rectangle", (374, 196, 404, 236)), ("rectangle", (520, 192, 551, 232))]
co = doi_co(a, [(416, 266), (509, 266), (512, 283), (496, 294), (476, 300), (455, 301), (434, 298), (418, 290), (412, 283)], 1.08, 6)
# ghep: than + vong co moi, roi mu lay tu anh chua doi co
moi = noi_mu(a, 466, 211, 60, 10, mu)
doi = np.abs(moi - a).max(2) > 2
co = np.where(doi[..., None], moi, co)
Image.fromarray(co.astype(np.uint8)).save("gen/niamh-ngoai-a-chot-2.png")

# bon goc: tam mu tinh sau khi dau mu da thu .82 quanh day vong co
a = mo("gen/niamh-ngoai-xoay-v3.png")
ra = a.copy()
GOC = ((185, 196, 0, True), (549, 196, -9, True), (932, 193, -9, True), (1308, 191, 0, False))
for cx, yb, lech, co_dau in GOC:
    cy = yb - (yb - 111) * .82
    tam = cx + 3 * (lech < 0)
    mu = [("ellipse", (cx - 59, cy - 57, cx + 59, cy + 57)), ("rectangle", (cx - 66, cy - 11, cx + 66, cy + 23))]
    moi = noi_mu(a, tam, cy, 47, 7, mu, co_dau, cx - 24 if cx == 932 else 0)
    nen = a[10, 10]
    y0 = int(yb - 24)
    base = doi_co(ra, [(cx - 29, y0 + 5), (cx + 29, y0 + 5), (cx + 30, yb - 6), (cx + 15, yb + 1), (cx - 15, yb + 1), (cx - 30, yb - 6)], 1.07, 4)
    hop = (slice(20, 230), slice(cx - 105, cx + 105))
    doi = np.abs(moi[hop] - a[hop]).max(2) > 2
    ra[hop] = np.where(doi[..., None], moi[hop], base[hop])
Image.fromarray(ra.astype(np.uint8)).save("gen/niamh-ngoai-xoay-v3-2.png")

s = open("ghep_bon_v3.py", encoding="utf-8").read()
s = s[s.index("to = Image.new(\"RGB\""):]
s = s.replace("gen/niamh-ngoai-xoay-v3.png", "gen/niamh-ngoai-xoay-v3-2.png").replace("turnaround-niamh-ngoai-v3.png", "turnaround-niamh-ngoai-v3-2.png")
s = s.replace("gen/niamh-ngoai-a-chot.png", "gen/niamh-ngoai-a-chot-2.png").replace("do-ngoai-hai-nguoi-chot.png", "do-ngoai-hai-nguoi-chot-2.png")
dau = open("ghep_bon_v3.py", encoding="utf-8").read().split("K = .82")[0]
exec(dau.split('"""', 2)[2] + s, {})
