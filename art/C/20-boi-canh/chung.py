"""ART-68: phần dùng chung của ba tranh khung ngoài trời: camera, nền theo khoảng cách, bụi, ánh sáng, lớp vật cản thật của map, người, vật nhặt.
Màu và mật độ lấy từ ban-giao/art/boi-canh-tung-noi.md mục 4.1. Một tiến trình Python, không chạy song song vì máy thiếu bộ nhớ."""
import json, subprocess, sys
import mon_ben as B, mon_sau as Q      # nạp để có đủ MON
from mon_sau import *
from PIL import ImageDraw, ImageFilter, ImageFont
D = Path(__file__).resolve().parent; GOC = D.parents[2]; ANH = GOC / "projects/game-moi/greybox-web/anh"; KHO = D / "mon"; MAP = GOC / "projects/game-moi/ban-giao/greybox-web/map-dang-a.json"
U, W, H, MUC_ = 1080 / 11.4, 1920, 1080, (18, 20, 52); AM, HO_PHACH, LANH = (255, 190, 116), (240, 168, 78), (196, 214, 255); BANG = json.loads((ANH / "bang-anh.json").read_text("utf8"))["images"]
hx6 = lambda t: np.array([int(t[i:i + 2], 16) for i in (1, 3, 5)], float); u8_ = lambda a: np.uint8(np.clip(a, 0, 255)); noi = lambda a, b, t: a + (b - a) * t
MOC = (60, 250, 435); MOOD = {"tren": ("#3A4A9C", "#232A63", "#0B1030"), "duoi": ("#27336F", "#171B47", "#05071B"), "sao": (1, .35, .08), "van": (.8, .45, .3), "mau_van": ((122, 92, 190), (84, 62, 128), (30, 74, 92)), "bui": ((.08, .05, 0), (.16, .10, .05), (.28, .14, .08)), "mep": (0, .15, .35)}
VUNG = {"VG1": ("#C9793F", .10), "VG3": ("#8C5A72", .15), "VG8": ("#4B3F7A", .20), "VG5": ("#2A2F7A", .15), "VG6": ("#5B4A4A", .20)}
def mood(k, kc):
    """Giá trị nội suy theo khoảng cách tới cửa khí."""
    v = [hx6(x) if isinstance(x, str) else np.array(x, float) for x in MOOD[k]]; i = 0 if kc < MOC[1] else 1; return noi(v[i], v[i + 1], min(1, max(0, (kc - MOC[i]) / (MOC[i + 1] - MOC[i]))))

class Cam:
    def __init__(s, x, z): s.x, s.z = x, z
    def p(s, x, z, h=0., k=1.): return W / 2 + k * U * R * ((x - z) - (s.x - s.z)), H / 2 - k * U * .5 * ((x + z) - (s.x + s.z)) - U * R * h      # k: parallax của lớp
def mo(im, r): return im.filter(ImageFilter.GaussianBlur(r))
def nhuom(im, nhan, mau=(0, 0, 0), t=0.):
    """Nhân sáng rồi pha về màu nền, giữ độ trong."""
    a = im.getchannel("A"); o = Image.fromarray(u8_(np.asarray(im.convert("RGB")) * np.array(nhan) * (1 - t) + np.array(mau) * t)).convert("RGBA"); o.putalpha(a); return o
def dan(to, im, x, y):
    x, y = round(x), round(y)
    if x > -im.width and y > -im.height and x < W and y < H: to.alpha_composite(im, (max(0, x), max(0, y)), (max(0, -x), max(0, -y)))
def quang(l, x, y, r, mau, dam, bet=1.):
    """Quầng sáng cộng vào lớp ánh sáng l."""
    x0, x1, y0, y1 = max(0, int(x - r)), min(W, int(x + r) + 1), max(0, int(y - r * bet)), min(H, int(y + r * bet) + 1)
    if x1 <= x0 or y1 <= y0: return
    Y, X = np.mgrid[y0:y1, x0:x1]; d = np.hypot(X - x, (Y - y) / bet) / r; l[y0:y1, x0:x1] += (np.clip(1 - d, 0, 1) ** 2.2 * dam)[..., None] * np.array(mau) / 255
def ve_to(f, le=2): im = Image.new("RGBA", (W * le, H * le)); f(ImageDraw.Draw(im), le); return im.resize((W, H), Image.BOX)      # vẽ gấp đôi rồi thu cho mép mịn
def mon_(t, k=1.):
    """Hình một món ở cỡ tranh, dựng lần đầu thì ghi vào mon/."""
    t = next(m for m in MON if m.startswith("DEC-" + t)); f, n = KHO / f"{t}.png", KHO / "neo.json"; so = json.loads(n.read_text()) if n.exists() else {}
    if not f.exists() or t not in so: im, neo = B.lam_hinh(t); im.save(f); so[t] = [MON[t][1]["U"], neo]; n.write_text(json.dumps(so))
    u, neo = so[t]; im = Image.open(f).convert("RGBA"); g = U * k / u; return im.resize((max(1, round(im.width * g)), max(1, round(im.height * g))), Image.LANCZOS), neo * g
def tep(t, k=1.): i = BANG[t]; g = U / i["pxPerU"] * k; im = Image.open(ANH / i["file"]).convert("RGBA"); return im.resize((round(im.width * g), round(im.height * g)), Image.LANCZOS), i["anchorUp"] * g
def viet():
    """Việt nhìn xiên, tách bằng ghep.py của tờ concept. Chạy tiến trình riêng vì hai bên cùng có module tên dung."""
    f = KHO / "viet.png"
    if not f.exists(): subprocess.run([sys.executable, "-B", "-X", "utf8", "-c", f"import ghep; ghep.nguoi('viet').save(r'{f}')"], cwd=D.parent / "16-concept-art-v2/map-ngoai", check=True)
    v = Image.open(f).convert("RGBA"); return nhuom(v.resize((round(v.width * U / v.height), round(U)), Image.LANCZOS), (1.08, 1.06, 1.05))
def vat_can(c, ten):
    """Lớp vật cản thật của map bản web trong khung này (thân tàu, đá), vẽ bằng 17-demo-web/than_tau.py ở tiến trình riêng."""
    f = KHO / f"L1-{ten}.png"
    if not f.exists():
        ma = f"""
import json, sys; sys.path.insert(0, r'{D.parent / "17-demo-web"}'); import than_tau as T; from PIL import Image
d = json.loads(T.WEB.read_text('utf8')); S = [s | {{'RotationDeg': s.get('RotationDeg', 0)}} for s in d['Solids'] + d['Example']['Solids']]; T.vat = lambda: S
m = T.G.May({U}, ({c.x}, {c.z}), ({W / 2}, {H / 2}), ({W}, {H})); m.to = Image.new('RGBA', ({W}, {H})); T.canh(m, T.dung()); m.to.save(r'{f}')"""
        subprocess.run([sys.executable, "-B", "-X", "utf8", "-c", ma], cwd=D.parent / "17-demo-web", check=True)
    return Image.open(f).convert("RGBA")

def on(mam, sx, sy, w=W, h=H):
    """Mảng nhiễu mịn, chuẩn hóa về trung bình 0, lệch chuẩn 1."""
    k = 4; n = gaussian_filter(np.random.default_rng(mam).normal(size=(h // k + 1, w // k + 1)), (sy / k, sx / k), mode="wrap"); n = np.asarray(Image.fromarray(((n - n.mean()) / n.std()).astype(np.float32)).resize((w, h), Image.BICUBIC)); return n
def nen(kc, vung, mam=1):
    """Trời: chuyển màu trên xuống dưới, tinh vân mảng phẳng nhiều bậc, sao. Trả (ảnh, màu sương để pha lớp sâu)."""
    mp, t = VUNG[vung]; mp = hx6(mp); a_, b_ = (noi(mood(k, kc), mp * .55, t) for k in ("tren", "duoi")); y = np.linspace(0, 1, H)[:, None, None]; o = np.broadcast_to(a_ + (b_ - a_) * y, (H, W, 3)).copy(); n = .75 * on(mam, 190, 62) + .45 * on(mam + 1, 70, 26); dam = float(mood("van", kc)); mv = mood("mau_van", kc)
    for ng, d in ((-.1, .20), (.55, .24), (1.15, .28)): k = np.clip((n - ng) * 9, 0, 1)[..., None] * d * dam; o = o * (1 - k) + mv * k      # ba bậc phẳng, mép gọn
    k = np.clip((-n - .75) * 9, 0, 1)[..., None] * .22 * dam; o *= 1 - k
    im = Image.fromarray(u8_(o)).convert("RGBA"); g = np.random.default_rng(mam + 9); s = float(mood("sao", kc))
    def f(d, le):
        for _ in range(int(330 * s)): x, y_, r = g.uniform(0, W), g.uniform(0, H), g.choice([.8, 1, 1.2, 1.6, 2.3], p=[.3, .3, .2, .14, .06]); m = noi(np.array((170, 176, 230)), np.array((255, 250, 240)), g.random()); d.ellipse(((x - r) * le, (y_ - r) * le, (x + r) * le, (y_ + r) * le), fill=(*[int(v) for v in m], 255))
        for _ in range(int(9 * s)): x, y_, r = g.uniform(0, W), g.uniform(0, H), g.uniform(7, 13); d.polygon([((x + a * r) * le, (y_ + b * r) * le) for a, b in ((0, -1), (.12, -.12), (1, 0), (.12, .12), (0, 1), (-.12, .12), (-1, 0), (-.12, -.12))], fill=(236, 232, 255, 255))
    im.alpha_composite(ve_to(f)); return im, (a_ + b_) / 2
def bui(to, kc, tang, mam, mau, tranh=None):
    """Một tầng bụi DEC-035: màn mỏng và hạt rải đều, không có đầu đuôi. tang: 0 sau vật, 1 ngang người, 2 trước người. tranh: (x, y, r) chỗ mờ hẳn quanh người."""
    d = float(mood("bui", kc)[tang])
    if d <= 0: return
    n = on(mam, 150, 58) * .7 + on(mam + 1, 46, 20) * .4; al = np.clip(.5 + .42 * n, 0, 1.25) * d * .62; g = np.random.default_rng(mam + 2); so = int((500, 330, 120)[tang] * d / .1); hat_ = Image.new("L", (W * 2, H * 2)); q = ImageDraw.Draw(hat_)
    for _ in range(so): x, y, r = g.uniform(0, W * 2), g.uniform(0, H * 2), g.choice([1.4, 2, 2.8, 4 + 3 * tang], p=[.4, .33, .2, .07]); q.ellipse((x - r, y - r * .8, x + r, y + r * .8), fill=int(g.uniform(80, 215)))
    if tang == 2: hat_ = mo(hat_, 5)
    al = np.maximum(al, np.asarray(hat_.resize((W, H), Image.BOX)) / 255. * (.5 + d * 1.2))
    if tranh: x, y, r = tranh; Y, X = np.mgrid[:H, :W]; al *= np.clip((np.hypot(X - x, Y - y) - r * .7) / (r * .6), 0, 1)
    to.alpha_composite(Image.fromarray(np.dstack([np.broadcast_to(u8_(np.array(mau)), (H, W, 3)), u8_(al * 255)])))
def sau(im, suong, lop):
    """Đưa hình về lớp sâu: trần sáng, sương pha về màu nền, nhòe. Số ở mục 8."""
    sg, sm, nh = {"L2": (.78, .15, .6), "L3": (.62, .35, 1.2), "L4": (.42, .65, 3.)}[lop]; return mo(nhuom(im, (sg, sg, sg * 1.06), suong, sm), nh)
def nguoi_dat(to, c, x, z, bong=None):
    """Việt cùng vòng chân. bong: độ cao mặt sàn bên dưới để in bóng."""
    if bong is not None: bx, by = c.p(x, z, bong); l = Image.new("RGBA", (W, H)); ImageDraw.Draw(l).ellipse((bx - 34, by - 21, bx + 34, by + 21), fill=(14, 14, 42, 190)); to.alpha_composite(mo(l, 3))
    a, b = c.p(x, z); to.alpha_composite(ve_to(lambda d, le: d.ellipse(((a - .4 * U) * le, (b - .4 * U * R) * le, (a + .4 * U) * le, (b + .4 * U * R) * le), outline=(242, 107, 29, 255), width=3 * le))); v = viet(); dan(to, v, a - v.width / 2, b - v.height * .96 - 5); return a, b
def xong(to, sang, kc, nguoi=None):
    """Cộng ánh sáng, tối mép màn theo khoảng cách. nguoi: lớp người và vật nhặt, dán sau cùng để giữ nguyên độ sáng ở mọi khu."""
    a = np.asarray(to.convert("RGB")).astype(float); a = a * (1 + .9 * sang) + 46 * sang; yy, xx = np.mgrid[:H, :W]; m = float(mood("mep", kc)); a *= (1 - m * np.clip((np.hypot((xx - W / 2) / (W * .62), (yy - H / 2) / (H * .66)) - .52) / .5, 0, 1.6))[..., None]; o = Image.fromarray(u8_(a)).convert("RGBA")
    if nguoi: o.alpha_composite(nguoi)
    return o
def luu(im, ten): im = im.convert("RGB"); im.save(D / f"{ten}-khung.png"); im.convert("L").resize((480, 270), Image.LANCZOS).save(D / f"{ten}-xam-480.png"); return im
