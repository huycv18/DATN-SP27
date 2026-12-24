"""ART-53 nhóm A: vỏ hai trạm nhìn từ ngoài cho Demo web, tách từ Concept Art v2. Chỉ đọc concept, không sinh ảnh, không phóng to.
python -B -X utf8 nhom_a.py      -> greybox-web/anh/tam-concept/A/*.webp, khai-bao-A.json, DANH-SACH-A.md và to-kiem-A.png"""
import json, sys
from math import cos, sin, pi, ceil
from pathlib import Path
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter
from scipy.ndimage import binary_closing, binary_dilation, binary_fill_holes, binary_opening, label
D = Path(__file__).resolve().parent; V2 = D.parent / "16-concept-art-v2"; MN = V2 / "map-ngoai"
RA = D.parents[2] / "projects/game-moi/greybox-web/anh/tam-concept/A"
sys.path.insert(0, str(MN))
import ghep, vo_ember_v2 as VO
R = .5 ** .5; KIT = ghep.KIT; BANG, DONG = {}, []
kit = lambda ten: Image.open(MN / f"kit/{ten}.png").convert("RGBA")
def chieu(U, x, z, h=0): return np.array((U * R * (x - z), -U * (.5 * (x + z) + h * R)))      # u -> px, camera 45, 45
def khoi(x, z, w, d, h0, h1, do=0):
    """Tám đỉnh của một hộp."""
    a = do * pi / 180; return [(x + p * cos(a) - q * sin(a), z + p * sin(a) + q * cos(a), h) for p in (-w / 2, w / 2) for q in (-d / 2, d / 2) for h in (h0, h1)]
def bao(p):
    """Bao lồi."""
    p = sorted(map(tuple, p)); n = []
    for q in (p, p[::-1]):
        k = []
        for c in q:
            while len(k) > 1 and (k[-1][0] - k[-2][0]) * (c[1] - k[-2][1]) <= (k[-1][1] - k[-2][1]) * (c[0] - k[-2][0]): k.pop()
            k.append(c)
        n += k[:-1]
    return n
def mat_na(im, U, neo, *hinh, no=3):
    """Mặt nạ của các khối (danh sách điểm u tính từ điểm neo), nới no px."""
    l = Image.new("L", im.size)
    for p in hinh: ImageDraw.Draw(l).polygon(bao([tuple(chieu(U, *q) + neo) for q in p]), fill=255)
    return binary_dilation(np.asarray(l) > 0, iterations=no)
def giu(im, m):
    """Giữ phần trong mặt nạ, bỏ mẩu rời."""
    a = np.asarray(im.getchannel("A")) * m; l, _ = label(a > 0); d = np.bincount(l.ravel()); d[0] = 0; o = im.copy(); o.putalpha(Image.fromarray((a * (l == d.argmax())).astype("uint8"))); return o

def xuat(ten, im, U, neo, tam, base, khoa, nguon, state=None, ra=108, vi_tri=None, q=88):
    """im ở U px mỗi u, neo là px của điểm gốc, tam (x, z, h) là tâm chân đế so với điểm gốc. Ghi ở ra px mỗi u, không bao giờ cao hơn bản gốc."""
    f = min(1, ra / U); X, Y = np.array(neo) + chieu(U, *tam)
    x0, y0, x1, y1 = im.getbbox(); nua = max(X - x0, x1 - X); w = 4 * ceil((nua * f + 4) / 2)      # tâm chân đế ở giữa bề ngang, chừa mép 4 px
    tren, duoi = 4, 4; h = 4 * ceil(((y1 - y0) * f + 8) / 4); k = 1 / f
    o = im.convert("RGBa").transform((w, h), Image.AFFINE, (k, 0, X - w / 2 * k, 0, k, y0 - tren * k), Image.BICUBIC) if f == 1 else thu(im, f, X, y0, w, h)
    o = o.convert("RGBA"); o.save(RA / f"{ten}.webp", quality=q, alpha_quality=100, method=6)
    neo_y = (Y - y0) * f + tren; d = {"type": "sprite", "file": f"tam-concept/A/{ten}.webp", "pxPerU": round(U * f, 2), "anchorUp": round(h - neo_y, 1), "base": base}
    if state: d["state"] = state
    d["nguon"] = nguon; BANG[ten] = d; DONG.append((ten, khoa, vi_tri, o.size, round(U * f), (RA / f"{ten}.webp").stat().st_size)); return o
def thu(im, f, X, y0, w, h):
    """Thu nhỏ bằng Lanczos trên nền nhân sẵn alpha, đặt điểm X vào giữa."""
    b = im.convert("RGBa"); g = w / 2 / f; x = X - g; box = (x, y0 - 4 / f, x + w / f, y0 - 4 / f + h / f); p = 40
    t = Image.new("RGBa", (b.width + 2 * p + 2 * int(g), b.height + 2 * p + 2 * int(g))); t.paste(b, (p + int(g), p + int(g))); c = p + int(g)
    return t.resize((w, h), Image.LANCZOS, box=tuple(v + c for v in box))

def bo_vet(im):
    """Bỏ dải bóng lục lam mà AI thêm dưới chân đèn: vệt ngả lam lục, dính mép ngoài."""
    a = np.asarray(im).copy(); r, g, b = (a[..., i].astype(int) for i in range(3)); al = a[..., 3] > 0
    y, x = np.indices(al.shape); d = .577 * x + .816 * y      # hướng xuống phải, vuông góc với mép đế
    v = al & (g > r + 4) & (r + g + b > 150) & (d > d[al].max() - 34); l, _ = label(v, np.ones((3, 3))); ria = binary_dilation(~al, iterations=2)
    v = np.isin(l, np.setdiff1d(np.unique(l[ria]), 0)); al = binary_opening(al & ~v, iterations=2); l, _ = label(al); d = np.bincount(l.ravel()); d[0] = 0; a[..., 3] *= l == d.argmax(); return Image.fromarray(a)

def bong_vang(im):
    """Mặt nạ của bóng đèn vàng, kể cả nét mực bên trong."""
    a = np.asarray(im).astype(int); v = binary_closing(np.pad((a[..., 0] - a[..., 2] > 60) & (a[..., 3] > 0), 20), iterations=9)[20:-20, 20:-20]; l, _ = label(v); d = np.bincount(l.ravel()); d[0] = 0; return binary_dilation(binary_fill_holes(l == d.argmax()), iterations=4)

def cat_tru(im, y, n):
    """ART-58: trụ cửa khí cao 2,5 u trên màn, bỏ n hàng thân thẳng kể từ hàng y cho còn 1,5 u. Đỉnh giữ chỗ ở mặt phẳng bay cho khớp khối va chạm, chân và ngưỡng nhích lên (GDM chốt), nên điểm neo không đổi."""
    a = np.asarray(im.convert("RGBa")).astype(float); o = np.concatenate([a[:y], a[y + n:]]); k = np.linspace(0, 1, 12)[:, None, None]; o[y - 6:y + 6] = a[y - 6:y + 6] * (1 - k) + a[y - 6 + n:y + 6 + n] * k; return Image.fromarray(o.round().astype("uint8"), "RGBa").convert("RGBA")

def noi_nguong(im):
    """Trụ nam cũ che đầu nam của tấm ngưỡng nên tranh không vẽ khúc đó. Nối thêm bằng chính tấm ngưỡng dời dọc trục Z, dừng ở mép chéo thật của nó, để lọt hẳn sau trụ thấp."""
    d = Image.new("RGBA", im.size); d.paste(im, (99, 70)); y, x = np.indices((im.height, im.width)); return Image.alpha_composite(giu(d, (x > 530) & (y < 738 - .707 * (x - 538))), im)

def ember():
    o = Image.open(V2 / "tram/01-ember-v2.png").convert("RGB"); a = np.asarray(o).astype(int)
    n = np.abs(a - np.median(a[:40, :40], (0, 1))).max(2) < 26; l, _ = label(n); d = np.bincount(l.ravel()); d[0] = 0
    nen = [k for k in np.flatnonzero(d > 500) if np.abs(np.median(a[l == k], 0) - np.median(a[:40, :40], (0, 1))).max() <= 5]      # tấm pin cũng xanh chàm nhưng sáng hơn nền 12 đến 20 đơn vị
    m = binary_dilation(~np.isin(l, nen), iterations=2); l, _ = label(~m); d = np.bincount(l.ravel()); m |= np.isin(l, np.flatnonzero(d < 100))      # nét mực ngoài cùng màu với nền, nới 2 px để giữ
    o = o.convert("RGBA"); o.putalpha(Image.fromarray((m * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(.6)))
    vo = ghep.diu(o, k=.72)
    # khối va chạm StationHull: x -40 tới -6, z 14 tới 47, tâm (-23, 30,5). Tâm trạm trên tranh (-25,4, 33,4)
    xuat("ENV-12_a", vo, VO.U, (VO.OX, VO.OY), (2.4, -2.9, 0), {"w": 34, "d": 33}, "station-hull", "tram/01-ember-v2.png")
    U, neo = KIT["ember-cua-khi"]["U"], KIT["ember-cua-khi"]["neo"]; c = ghep.diu(kit("ember-cua-khi"))
    chan = lambda w, d, v, h0, h1: [(x, z, h) for x, z in ghep.vat(ghep.hop(.4, -2.35, w, d), v) for h in (h0, h1)]      # trụ nam, góc vát như khung.py
    nam = mat_na(c, U, neo, chan(.8, .7, .15, -2, .35), chan(.6, .5, .1, .35, .75), no=12)
    xuat("ENV-13_bac", cat_tru(noi_nguong(giu(c, ~nam)), 150, U), U, neo, (.4, 2.35, 0), {"w": .8, "d": .7}, "EMBER-005", "map-ngoai/kit/ember-cua-khi.png")
    xuat("ENV-13_nam", cat_tru(giu(c, nam), 540, U), U, neo, (.4, -2.35, 0), {"w": .8, "d": .7}, "EMBER-006", "map-ngoai/kit/ember-cua-khi.png")
    for k, v in (("a", 1), ("b", 2)): i = KIT[f"ember-coc-neo-v{v}"]; xuat(f"ENV-15_{k}", ghep.diu(kit(f"ember-coc-neo-v{v}")), i["U"] / .7, i["neo"], (0, 0, 0), {"w": 2.1, "d": 1}, f"EMBER-00{v}", f"map-ngoai/kit/ember-coc-neo-v{v}.png", ra=154)      # ART-58: thu còn 0,7. Code phóng hình theo khối va chạm, nên hình tự nhỏ khi dữ liệu đổi sang 2,1 x 1
    # sàn bến: bản sprite có cả cầu nối, và bản texture nhìn từ trên xuống cho kiểu floor mà code đang nhận
    i = KIT["ember-san"]; U, neo = i["U"], np.array(i["neo"]); s = kit("ember-san")
    xuat("ENV-14_a", s, U, neo, (4, 0, -2), {"w": 16, "d": 10}, None, "map-ngoai/kit/ember-san.png", vi_tri="tâm (4, 36), cao -2, lớp L2")
    K = 48; g, px, pz = (chieu(U, *p) for p in ((-4, 5, -2), (1 / K, 0, 0), (0, -1 / K, 0))); g = g + neo
    t = s.convert("RGBa").transform((16 * K, 10 * K), Image.AFFINE, (px[0], pz[0], g[0], px[1], pz[1], g[1]), Image.BICUBIC).convert("RGBA")
    t.save(RA / "ENV-14_floor_a.webp", quality=88, alpha_quality=100, method=6)
    BANG["ENV-14_floor_a"] = {"type": "floor", "file": "tam-concept/A/ENV-14_floor_a.webp", "pxPerU": K, "nguon": "map-ngoai/kit/ember-san.png"}
    DONG.append(("ENV-14_floor_a", "LM-AIRLOCK", None, t.size, K, (RA / "ENV-14_floor_a.webp").stat().st_size))

def cinder():
    toi = lambda i, k=.66: ghep.diu(i, k=k); i = KIT["cinder-than"]; U, neo = i["U"], i["neo"]; t = toi(kit("cinder-than")); ng = "map-ngoai/kit/cinder-than.png"
    v1 = mat_na(t, U, neo, khoi(-18, 14.5, 4, 5, 0, 2.4), no=2); de = ghep.vat(ghep.hop(0, 12.75, 32, 8.5), 1.2); v2 = mat_na(t, U, neo, [(x, z, h) for x, z in de for h in (0, 2.4 * .62)] + [(.86 * x, 12.75 + .86 * (z - 12.75), 2.4) for x, z in de], no=2);      # góc vát, nóc thu 0,86 như khung.py
    v3 = mat_na(t, U, neo, khoi(18, 15, 4, 4, 0, 2.4), no=12) & ~v2
    for k, m, tam, b in ((1, v1, (-18, 14.5, 0), (4, 5)), (2, ~v1 & ~v3, (0, 12.75, 0), (32, 8.5)), (3, v3 & ~v1, (18, 15, 0), (4, 4))): xuat(f"ENV-18_v{k}", giu(t, m), U, neo, tam, {"w": b[0], "d": b[1]}, f"CINDER-00{k}", ng)
    for k in (5, 6): i = KIT[f"cinder-v{k}"]; xuat(f"ENV-18_v{k}", toi(kit(f"cinder-v{k}")), i["U"], i["neo"], (0, 0, 0), {"w": 6, "d": 3}, f"CINDER-00{k}", f"map-ngoai/kit/cinder-v{k}.png")
    i = KIT["cinder-v4-cua"]; U, neo = i["U"], i["neo"]; g = kit("cinder-v4-cua"); t = toi(g); ng = "map-ngoai/kit/cinder-v4-cua.png"
    xuat("ENV-18_v4", t, U, neo, (0, 4.5, 0), {"w": 14, "d": 9}, "CINDER-004", ng)
    # cửa sáng: hai trụ, lòng cửa có đèn, cánh cửa kẹt. Sáng nằm gọn trong lòng cửa, quầng hắt ra ngoài để code vẽ
    P = lambda ds: [tuple(chieu(U, x, 0, h) + neo) for x, h in ds]; long = Image.new("L", g.size); ImageDraw.Draw(long).polygon(LONG_CUA, fill=255)
    c = Image.composite(g, t, long.filter(ImageFilter.GaussianBlur(.7))); l = Image.new("L", g.size); d = ImageDraw.Draw(l)
    for j in range(24): h0, h1 = .45 + j * 1.25 / 24, .45 + (j + 1) * 1.25 / 24; d.polygon(P(((-1.75, h0), (-1.75, h1), (2 - .7071 * h1, h1), (2 - .7071 * h0, h0))), fill=round(232 * ((j + 1) / 24) ** 1.3))
    l = ImageChops.multiply(l.filter(ImageFilter.GaussianBlur(2)), long); c = Image.composite(Image.new("RGB", g.size, (255, 214, 142)), c.convert("RGB"), l).convert("RGBA"); c.putalpha(t.getchannel("A"))
    l = Image.new("L", g.size); ImageDraw.Draw(l).polygon(VIEN_CUA, fill=255); m = binary_dilation(np.asarray(l) > 0, iterations=1)
    xuat("ENV-19_a", giu(c, m), U, neo, (0, 0, 0), {"w": 4, "d": .6}, "LM-CINDER", ng)
    # đèn vách và thanh đèn hiệu, cỡ như tờ đã duyệt: phóng 1,1 và 2 lần khối gốc
    sang = " ".join(f"({x}, {z}, {h})" for x, z, h in ghep.DEN_SANG); tat = " ".join(f"({x}, {z}, {h})" for x, z, h in ghep.DEN_TAT)
    for st, vt in (("sang", "x, z, cao: " + sang), ("tat", "x, z, cao: " + tat)):
        i = KIT[f"cinder-den-{st}"]; im = bo_vet(kit(f"cinder-den-{st}")); k = toi(im)
        if st == "sang": k = Image.composite(im, k, Image.fromarray((bong_vang(im) * 255).astype("uint8")))      # đế cùng tông hai trạng thái, nháy không giật
        xuat(f"ENV-20_vach_{'on' if st == 'sang' else 'off'}", k, i["U"] / 1.1, i["neo"], (0, 0, 0), {"w": .77, "d": .5}, None, f"map-ngoai/kit/cinder-den-{st}.png", "on" if st == "sang" else None, 216, vt)
    i = KIT["cinder-den-hieu"]; h = kit("cinder-den-hieu")
    bong = bong_vang(h)
    lech = LECH; mv = np.roll(np.asarray(h), (-lech[1], -lech[0]), (0, 1)); tat = np.asarray(h).copy(); tat[bong, :3] = mv[bong, :3]; tat = toi(Image.fromarray(tat), .8)      # bóng giữa lúc tắt lấy từ bóng bên phải trong chính tranh này
    on = Image.composite(h, tat, Image.fromarray((bong * 255).astype("uint8"))); on.putalpha(h.getchannel("A"))
    for st, im in (("on", on), ("off", tat)): xuat(f"ENV-20_hieu_{st}", im, i["U"] / 2, i["neo"], (0, 0, 0), {"w": 3, "d": 1}, None, "map-ngoai/kit/cinder-den-hieu.png", "on" if st == "on" else None, 108, "(100, 68), cao 2,4")
# nét bao ngoài của hai trụ và lòng cửa, dò tay trên kit/cinder-v4-cua.png
VIEN_CUA = [(613, 555), (678, 510), (707, 513), (705, 518), (713, 528), (710, 535), (707, 546), (738, 528), (785, 497), (819, 473), (819, 445), (825, 435), (830, 431), (841, 434), (874, 453), (874, 532), (852, 546), (841, 540), (666, 667), (665, 678), (642, 694), (613, 675)]
LONG_CUA = [(666, 581), (705, 554), (707, 547), (738, 528), (785, 498), (820, 474), (833, 466), (833, 531), (666, 639)]
LECH = (115, -82)      # từ bóng giữa sang bóng phải, px trên kit

def to_kiem():
    """Ghép lại đúng cách spriteBox của game đặt hình (anh.mjs), từ file đã xuất và khai-bao, để soi luôn điểm neo."""
    class Man(ghep.May):
        def dat(s, ten, x, z, h=0, xl=None):
            b = BANG[ten]; im = Image.open(RA / f"{ten}.webp").convert("RGBA"); k = s.U / b["pxPerU"]; X, Y = s.p(x, z, h); im = im.resize((round(im.width * k), round(im.height * k)), Image.BILINEAR); im = xl(im, s.U) if xl else im
            s.dan(im, X - im.width / 2, Y + b["anchorUp"] * k - im.height)
        def vien(s, x, z, w, d, h, do=0): ImageDraw.Draw(s.to).line([tuple(s.p(*p)) for p in (lambda q: [q[0], q[4], q[6], q[2], q[0]])(khoi(x, z, w, d, 0, h, do))], fill="#FF00FF", width=1)
    KHOI = {"ENV-12_a": (-23, 30.5, 34, 33, 2.4), "ENV-13_bac": (.4, 38.35, .8, .7, .75), "ENV-13_nam": (.4, 33.65, .8, .7, .75), "ENV-15_a": (11, 41.5, 3, 1.4, 1.2), "ENV-15_b": (11, 30.5, 3, 1.4, 1.2),
            "ENV-18_v1": (82, 70.5, 4, 5, 2.4), "ENV-18_v2": (100, 68.75, 32, 8.5, 2.4), "ENV-18_v3": (118, 71, 4, 4, 2.4), "ENV-18_v4": (100, 60.5, 14, 9, 1.6), "ENV-18_v5": (91.5, 64.2, 6, 3, 1.6, 25), "ENV-18_v6": (108.5, 64.2, 6, 3, 1.6, -25)}
    viet = ghep.nguoi("viet")
    def canh(m, cinder, nguoi=(), on=True, vien=False):
        ghep.troi(m); ten = ("ENV-18_v3", "ENV-18_v2", "ENV-18_v1", "ENV-18_v6", "ENV-18_v4", "ENV-18_v5") if cinder else ("ENV-12_a", "ENV-15_a", "ENV-13_bac", "ENV-15_b", "ENV-13_nam")
        if not cinder: m.dat("ENV-14_a", 4, 36, -2, ghep.sau_l2)      # game tự hạ sáng, làm nhòe lớp L2, ở đây làm giống vậy
        for t in ten:
            m.dat(t, *KHOI[t][:2])
            if t == "ENV-18_v4": m.dat("ENV-19_a", 100, 56)
        if cinder:
            for q, st in ((ghep.DEN_SANG, "on" if on else "off"), (ghep.DEN_TAT, "off")):
                for p in q: m.dat(f"ENV-20_vach_{st}", *p)
            m.dat(f"ENV-20_hieu_{'on' if on else 'off'}", 100, 68, 2.4)
        for x, z in nguoi: ghep.hinh(m, viet, x, z, cao=1, h=.05, chan=True)
        if vien: [m.vien(*KHOI[t]) for t in ten]
        return m.to.convert("RGB")
    M = ghep.May; to = Image.new("RGB", (1920, 1080), ghep.TROI); d = ImageDraw.Draw(to); chu = ghep.chu
    chu(d, 24, 12, "ART-53 nhóm A: vỏ hai trạm cho Demo web", 28, True); chu(d, 24, 43, "Ảnh AI, concept, dùng tạm cho Demo web. Việt cao 1 u. Hai hàng trên: cỡ hiện tại và cỡ của camera xa.", 16, mau="#DCD9F2")
    o = lambda U, goc, tam, co, *a, **k: canh(Man(U, goc, tam, co), *a, **k)
    E, C = False, True; O = [("Cửa khí và sàn bến", (0, 36), (.45, .74), E, [(1.4, 36.4)]), ("Cửa Cinder", (100, 56), (.42, .66), C, [(100.9, 54.2)]), ("Vỏ Ember, gốc 33 px mỗi u", (-8, 22), (.52, .8), E, [(-5.8, 22.2)]), ("Vỏ Cinder, đèn hiệu sáng, gốc 33 px mỗi u", (100, 68), (.45, .85), C, [])]
    for U, y, h, ten in ((108, 104, 360, "108 px mỗi u"), (83, 504, 270, "83 px mỗi u, camera xa")):
        for i, (t, g, tam, c, ng) in enumerate(O): ghep.khung_o(to, o(U, g, (tam[0] * 464, tam[1] * h), (464, h), c, ng), 16 + 474 * i, y, t if U == 108 else ten)
    for i, (im, t) in enumerate(((o(108, (100, 68), (150, 225), (290, 250), C, on=False), "Đèn hiệu lúc tắt"), (o(108, (11, 41.5), (145, 165), (290, 250), E), "Cọc neo"), (o(8, (100, 65), (145, 130), (290, 250), C, vien=True), "Cinder, viền va chạm"), (o(5, (-16, 32), (145, 135), (290, 250), E, vien=True), "Ember, viền va chạm"))): ghep.khung_o(to, im, 16 + 300 * i, 814, t)
    x, y = 1216, 790
    for ten in ("ENV-13_nam", "ENV-15_b", "ENV-19_a", "ENV-20_vach_on", "ENV-20_vach_off", "ENV-20_hieu_on", "ENV-20_hieu_off"):      # nền sáng để soi mép
        im = Image.open(RA / f"{ten}.webp").convert("RGBA"); im = im.crop(im.getbbox()); k = min(108 / BANG[ten]["pxPerU"], 124 / im.height); im = im.resize((round(im.width * k), round(im.height * k)), Image.BICUBIC)
        if x + im.width + 16 > 1908: x, y = 1216, y + 142
        d.rectangle((x, y, x + im.width + 15, y + 134), fill="#DEDDE2"); to.paste(im, (x + 8, y + 5), im); x += im.width + 22
    san = Image.open(RA / "ENV-14_floor_a.webp").convert("RGBA"); san = san.resize((198, 124), Image.LANCZOS); d.rectangle((x, y, x + 213, y + 134), fill="#DEDDE2"); to.paste(san, (x + 8, y + 5), san)
    to.save(D / "to-kiem-A.png")

def lo_kin(ten):
    """Các vùng trong suốt nằm kín trong hình: (số điểm, hộp bao)."""
    from scipy.ndimage import find_objects
    al = np.asarray(Image.open(RA / f"{ten}.webp").convert("RGBA"))[..., 3]; l, _ = label(np.pad(al < 128, 1, constant_values=True)); d = np.bincount(l.ravel()); o = find_objects(l)
    return [(int(d[k]), o[k - 1][1].start - 1, o[k - 1][0].start - 1, o[k - 1][1].stop - 1, o[k - 1][0].stop - 1) for k in range(1, len(d)) if k != l[0, 0]]

if __name__ == "__main__":
    RA.mkdir(parents=True, exist_ok=True); ember(); cinder()
    tong = sum(d[5] for d in DONG); print(*DONG, sep="\n"); print("tổng", tong)
    assert tong < 1e6 and all(BANG[d[0]]["pxPerU"] <= 216 for d in DONG)
    json.dump({"images": BANG, "use": {d[1]: [d[0]] for d in DONG if d[1]}, "chua_co_khoa": {d[0]: d[2] for d in DONG if not d[1]}}, open(RA / "khai-bao-A.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
    with open(RA / "DANH-SACH-A.md", "w", encoding="utf8") as f:
        f.write("# Nhóm A, vỏ hai trạm (ART-53)\n\nArt Lead gộp vào `../../DANH-SACH.md`. Nguồn tính từ `art/C/16-concept-art-v2/`.\n\n| Mã | File | Khóa trong game | Cỡ file | px mỗi u | KB | Nguồn | Ghi chú |\n|---|---|---|---|---|---|---|---|\n")
        for t, k, v, c, u, b in DONG: f.write(f"| {t.split('_')[0]} | `{t}.webp` | {f'`{k}`' if k else 'chưa có, ' + v} | {c[0]} x {c[1]} | {u} | {b / 1024:.0f} | `{BANG[t]['nguon']}` | tạm, từ concept AI |\n")
    lo = {t: lo_kin(t) for t in BANG}; print("vùng trong suốt nằm kín:", {t: v for t, v in lo.items() if v})
    assert len(lo.pop("ENV-12_a")) == 4 and not any(lo.values()), "tách nền ăn vào trong hình"      # vỏ Ember có đúng bốn khe thật: ba khe giữa các khoang, một lòng vòng cửa khí
    to_kiem()
