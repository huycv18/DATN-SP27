"""Ghep 2 nhan vat vao canh tim: bong do ca than tren mat dat, doi mau theo canh, vien chàm.

Khong con cay them va nguon sang them. Huong bong la gia dinh co dinh (KX, KY).
"""
import sys, os
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi

D, OUT = sys.argv[1], sys.argv[2]
SPR = os.path.join(D, "sprites")
scene_img = Image.open(os.path.join(D, "src1.png")).convert("RGB")
W, H = scene_img.size
BG = np.array([178.0, 171.0, 199.0])
PAD = 8
SHADOW_COL = np.array([70, 40, 130.0])
KX, KY = 0.30, 0.40                   # do lech bong theo chieu cao (ngang, doc)
AMB = (120, 88, 196)
CHARS = [
    dict(name="sp_r1_4.png", H=112, feet=(955, 603), rim=(255, 210, 235), fog=0.06),
    dict(name="sp_r0_1.png", H=125, feet=(520, 792), rim=(255, 214, 170), fog=0.0),
]


def shift(a, dy, dx):
    """out[y, x] = a[y - dy, x - dx], mep ngoai la 0."""
    out = np.zeros_like(a)
    h, w = a.shape[:2]
    out[max(dy, 0):h - max(-dy, 0), max(dx, 0):w - max(-dx, 0)] = \
        a[max(-dy, 0):h - max(dy, 0), max(-dx, 0):w - max(dx, 0)]
    return out


def prep(name, H_target):
    im = np.asarray(Image.open(os.path.join(SPR, name)).convert("RGBA")).astype(float)
    rgb, a = im[..., :3], im[..., 3] > 0
    h = a.shape[0]
    ratio = rgb / BG
    mean, spread = ratio.mean(2), ratio.max(2) - ratio.min(2)
    dist = np.abs(rgb - BG).sum(2)
    yy = np.arange(h)[:, None] * np.ones((1, a.shape[1]))
    # bong xam con sot giua hai chan o 45% duoi sprite, chi xoa mau xam tim
    a = a & ~(a & (mean > 0.55) & (mean < 0.93) & (spread < 0.10) & (dist >= 30) & (yy > 0.55 * h))
    a = ndi.binary_opening(a, iterations=1)
    lab, n = ndi.label(a)
    sizes = ndi.sum(a, lab, range(1, n + 1))
    a = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s >= 150])
    # khong fill_holes: khe giua hai chan la nen/bong that, phai trong suot
    rows, cols = np.where(a.any(1))[0], np.where(a.any(0))[0]
    rgb, a = rgb[rows[0]:rows[-1] + 1, cols[0]:cols[-1] + 1], a[rows[0]:rows[-1] + 1, cols[0]:cols[-1] + 1]
    idx = ndi.distance_transform_edt(~a, return_distances=False, return_indices=True)
    rgb = rgb[idx[0], idx[1]]
    img = Image.fromarray(np.dstack([rgb, a * 255]).astype(np.uint8), "RGBA")
    img = img.resize((round(img.width * H_target / img.height), H_target), Image.LANCZOS)
    return np.pad(np.asarray(img), ((PAD, PAD), (PAD, PAD), (0, 0)))


def grade(arr, amb, rimcol, fog):
    arr = arr.astype(float)
    rgb, a = arr[..., :3], arr[..., 3] / 255.0
    L = (0.3 * rgb[..., 0] + 0.59 * rgb[..., 1] + 0.11 * rgb[..., 2]) / 255.0
    k = (0.30 * (1 - L) ** 1.2)[..., None]
    rgb = rgb * (1 - k) + np.array([58, 36, 104.0]) * k      # bong ngả về tím chàm
    rgb = rgb * 0.94 + np.array(amb) * 0.06                   # anh sang moi truong
    if fog:
        rgb = rgb * (1 - fog) + np.array([84, 62, 130.0]) * fog
    rim = ndi.gaussian_filter(a * (1 - shift(a, 3, 3)), 0.6)[..., None] * 0.6   # mep sang tren-trai
    rgb = rgb * (1 - rim) + np.array(rimcol) * rim
    bounce = ndi.gaussian_filter(a * (1 - shift(a, -3, 0)), 0.6)[..., None] * 0.35  # phan xa tu dat
    rgb = rgb * (1 - bounce) + np.array([205, 70, 230.0]) * bounce
    out = np.dstack([np.clip(rgb, 0, 255), arr[..., 3]]).astype(np.uint8)
    return out, a


def outline(a, w=3):
    """Vien toi chàm, phia bong (duoi-phai) day hon 1 px."""
    out = np.zeros_like(a)
    for dy in range(-w - 1, w + 2):
        for dx in range(-w - 1, w + 2):
            r = w + 1 if dy + dx > 0 else w
            if dy * dy + dx * dx <= r * r:
                out = np.maximum(out, shift(a, dy, dx))
    col = np.zeros(a.shape + (4,), dtype=np.uint8)
    col[..., :3] = (24, 14, 52)
    col[..., 3] = (out > 0.5) * 255
    return col


def place(base, src, left, top):
    """Dat lop RGBA (alpha 0-255) len canvas RGB float tai (left, top), cat theo mep canvas."""
    h, w = src.shape[:2]
    y0, x0 = max(0, top), max(0, left)
    y1, x1 = min(H, top + h), min(W, left + w)
    part = src[y0 - top:y1 - top, x0 - left:x1 - left].astype(float)
    a = part[..., 3:4] / 255.0
    base[y0:y1, x0:x1] = part[..., :3] * a + base[y0:y1, x0:x1] * (1 - a)


def cast_shadow(alpha_pad, left, feet_y):
    """Hinh chieu cua ca than len mat dat: diem cao hz doi sang (KX*hz, KY*hz)."""
    h = alpha_pad.shape[0]
    base_row = h - PAD - 1
    ys, xs = np.nonzero(alpha_pad > 0.5)
    hz = np.clip(base_row - ys, 0, None)
    tx = np.round(left + xs + KX * hz).astype(int)
    ty = np.round(feet_y + KY * hz).astype(int)
    m = np.zeros((H, W))
    ok = (tx >= 0) & (tx < W) & (ty >= 0) & (ty < H)
    m[ty[ok], tx[ok]] = 1
    return np.clip(ndi.gaussian_filter(m, 1.0) * 1.6, 0, 1)


def contact_ao(fx, fy, width):
    """Tiep xuc dat: ellipse toi nho ngay duoi chan."""
    m = Image.new("L", (W, H), 0)
    ImageDraw.Draw(m).ellipse([fx - width * 0.42, fy - 3, fx + width * 0.42, fy + 5], fill=255)
    return ndi.gaussian_filter(np.asarray(m).astype(float) / 255.0, 2.0)


def sole_contact(alpha_pad, left, top):
    """Bong tiep xuc theo tung cot anh: moi chan co de giay rieng, bong nam ngay duoi diem thap nhat cua cot do."""
    h, w = alpha_pad.shape
    solid = alpha_pad > 127
    base = h - PAD - 1
    m = np.zeros((H, W))
    for x in range(w):
        rows = np.nonzero(solid[:, x])[0]
        if rows.size == 0 or rows.max() < base - 0.18 * (h - 2 * PAD):   # chi lay cot co de giay, bo tay lung
            continue
        yl = top + rows.max()
        xx = left + x
        if 0 <= xx < W:
            for d in range(-1, 5):               # tu 1 px tren mep den 4 px duoi mep
                if 0 <= yl + d < H:
                    m[yl + d, xx] = 1
    m = ndi.grey_dilation(m, size=(3, 5))
    return ndi.gaussian_filter(m, 0.6)


def sharpen_shape(img, iters=3, dt=0.2, mix=0.35):
    """Shock filter nhe: keo cac canh cong ve phia gon hon, khong lam nhon hay vuong. Tron lai voi anh goc."""
    out = np.empty_like(img)
    for ch in range(3):
        I = img[..., ch].copy()
        for _ in range(iters):
            lap = ndi.laplace(I)
            gm = np.hypot(ndi.sobel(I, 1), ndi.sobel(I, 0)) / 8.0
            I = I - dt * np.sign(lap) * gm
        out[..., ch] = I
    return img * (1 - mix) + out * mix


def crystal_glow(rgb):
    """Phat quang cyan quanh tinh the xanh tren de da. Chon vung bang nguong mau tren anh goc."""
    R, G, B = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    cy = (B > 140) & (G > 120) & (B - R > 40) & (B >= G - 5) & (G - R > 25)
    box = np.zeros_like(cy)
    box[690:800, 1180:1320] = True
    m = ndi.binary_closing(ndi.binary_dilation(cy & box, iterations=2), iterations=3)
    core = ndi.gaussian_filter(m.astype(float), 7)
    halo = ndi.gaussian_filter(m.astype(float), 28)
    g = np.clip(0.9 * core + 0.75 * halo, 0, 1)[..., None]
    cyan = np.array([120, 235, 255.0])
    return 255 - (255 - rgb) * (1 - g * cyan / 255.0)    # screen blend: chi sang len, khong ro vung khac

def ramp(L, dark, mid, light):
    t = np.clip(L * 1.4, 0, 1)[..., None]
    return np.where(t < 0.5, dark + (mid - dark) * (t * 2), mid + (light - mid) * ((t - 0.5) * 2))


def foliage_green(rgb):
    """Cay va co deu xanh la nhung khac sac: tan cay xanh ngoc dam, co xanh vang tuoi.
    Co cao (vung noi cao) dam va xanh hon, co thap sang hon. Tim chi la anh xung quanh."""
    R, G, B = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    mx, mn = rgb.max(2), rgb.min(2)
    sat = (mx - mn) / np.maximum(mx, 1)
    veg = (B - G >= 170) & (R - G >= 60) & (sat >= 0.72) & (mx > 60)
    yy, xx = np.mgrid[0:rgb.shape[0], 0:rgb.shape[1]]
    for x0, y0, x1, y1 in [(0, 0, 200, 170), (1500, 0, 1920, 380),
                           (445, 0, 535, 75), (255, 425, 325, 525), (1695, 485, 1845, 635),
                           (1495, 15, 1565, 105), (1000, 125, 1130, 210)]:
        veg &= ~((xx >= x0) & (xx < x1) & (yy >= y0) & (yy < y1))
    L = (0.3 * R + 0.59 * G + 0.11 * B) / 255.0
    tree = veg & (R / np.maximum(B, 1) > 0.7)                  # tan cay: do do/tim-hong nhieu hon
    grass = veg & ~tree
    tree_green = ramp(L, np.array([24, 118, 96.0]), np.array([70, 200, 136.0]), np.array([178, 250, 206.0]))
    grass_green = ramp(L, np.array([60, 120, 40.0]), np.array([135, 218, 70.0]), np.array([212, 252, 126.0]))
    # co cao / co thap: nen mo bien doi cham, vung noi dam va xanh hon, vung thap sang va vang hon
    rng = np.random.default_rng(3)
    n = ndi.gaussian_filter(rng.random(rgb.shape[:2]), 28)
    n = (n - n.min()) / (n.max() - n.min())
    tall = np.clip(1.0 - n * 1.6 + 0.8, 0, 1)[..., None]        # gan 1 o vung cao, 0 o vung thap
    tall_tint = np.array([0.82, 0.92, 0.9])
    low_tint = np.array([1.05, 1.02, 0.95])
    grass_green = grass_green * (tall * tall_tint + (1 - tall) * low_tint)
    green = np.where(tree[..., None], tree_green, grass_green)
    purple_light = np.stack([L * 150, L * 70, L * 230], -1)    # anh tim xung quanh
    out = green * 0.92 + purple_light * 0.08
    w = np.clip(ndi.gaussian_filter(veg.astype(float), 4.0) * 1.8, 0, 1)[..., None]
    return np.clip(rgb * (1 - w) + out * w, 0, 255)


canvas = np.asarray(scene_img).astype(float)
canvas = sharpen_shape(canvas)
canvas = crystal_glow(canvas)
canvas = foliage_green(canvas)
canvas = canvas * 0.86 + np.array([150, 70, 240.0]) * 0.14   # phu tim chung: ca canh thuoc mot tong tim

for c in sorted(CHARS, key=lambda c: c["feet"][1]):
    arr = prep(c["name"], c["H"])
    graded, a = grade(arr, AMB, c["rim"], c["fog"])
    h, w = graded.shape[:2]
    fx, fy = c["feet"]
    left, top = fx - w // 2, fy - (h - PAD)
    width = w - 2 * PAD
    base_row = h - PAD - 1
    s = cast_shadow(arr[..., 3].astype(float) / 255.0, left, fy)
    ao = contact_ao(fx, fy, width)
    sole = sole_contact(arr[..., 3].astype(float), left, top)
    dark = np.maximum(s * 0.8, ao * 0.8)
    canvas *= 1 - dark[..., None] * (1 - SHADOW_COL / 255.0)
    canvas *= 1 - 0.75 * sole[..., None]                 # tiep xuc: toi ro duoi moi de giay
    ol = outline(a)
    # khong ve vien duoi mep thap nhat cua moi cot (ke ca cot lan can 4 px): de giay tiep xuc mat dat
    solid = a > 0.5
    low = np.where(solid.any(0), h - 1 - np.argmax(solid[::-1], axis=0), -1)
    low = ndi.grey_dilation(low, size=9)
    low = np.where(low < 0, h, low)
    ol[..., 3][np.arange(h)[:, None] > low[None, :]] = 0
    place(canvas, ol, left, top)
    place(canvas, graded, left, top)

Image.fromarray(np.clip(canvas, 0, 255).astype(np.uint8), "RGB").save(OUT)
print("saved", OUT)
