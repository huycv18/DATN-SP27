"""Đặt món vào vùng ngoài trời và đo độ kín. Vị trí ghi như trong file vùng của Tech Lead: chỗ món hiện khi camera đứng ở tâm file, lớp sâu trôi quanh tâm đó.
python -B -X utf8 dat_vung.py do <VG1>   đo 200 điểm camera trong vùng
python -B -X utf8 dat_vung.py khung <VG1> <ra>   dựng ba khung 5,7
Bảng đặt ở dat-vung.json: {vùng: {"kc":..., "vung":..., "khung":[[x,z],...], "mon":[[tên, lớp, x, z, bề ngang u, lật]]}}"""
import sys, json, re
from chung import *
sys.path.insert(0, str(GOC / "art/tools/file-ve")); import file_ve as FV
TROI = {"L2": .85, "L3": .65, "L4": .4}; BANGD = D / "dat-vung.json"; KHO2 = D / "vung/khung-vung"
def vung(ma):
    """Ranh vùng (mặt nạ 18 px mỗi u), tâm file, điểm khai thác. Đọc một lần từ file của Tech Lead rồi nhớ."""
    f = KHO2 / f"{ma}.npz"
    if not f.exists():
        from scipy.ndimage import binary_fill_holes; p = GOC / f"file-craft/PhotoCraft/canh/{ma}.pcraft"; t = json.loads(FV.cli("info", p)); hd = t["layers"][0]; con = {c["name"].split(" (")[0].split(" ở ")[0].split(" cho ")[0]: c for c in hd["children"]}; moc_ = next(c for c in hd["children"] if c["name"].startswith("Mốc")); x0, z0, px = map(float, re.search(r"(-?[\d,.]+);(-?[\d,.]+) \((\d+)", moc_["name"]).groups()); b = moc_["bounds"]; tat = [("layer.setProps", {"layer": g["id"], "visible": False}) for g in t["layers"][1:]] + [("layer.setProps", {"layer": c["id"], "visible": False}) for c in hd["children"] if not c["name"].startswith("Ranh vùng ở mặt chơi")]; a = np.asarray(FV.gop(p, *tat))[..., 3] > 60; m = binary_fill_holes(a); sl = [(c["name"], c["bounds"][0] + 8, c["bounds"][1] + 11) for g in hd["children"] if g["name"].startswith("Điểm khai") for c in g["children"]]; KHO2.mkdir(parents=True, exist_ok=True); np.savez_compressed(f, m=m, moc=[x0, z0, px, b[0] + 12, b[1] + 12], ten=[s[0] for s in sl], pt=np.array([s[1:] for s in sl], float))
    z = np.load(f); x0, z0, px, mx, my = z["moc"]; tx, ty = z["m"].shape[1] / 2, z["m"].shape[0] / 2; man = lambda x, y: ((x - y) * R, -(x + y) / 2); goc = np.array(man(x0, z0)); den = lambda X, Y: ((X - mx) / px + goc[0], (Y - my) / px + goc[1])      # px trong file -> tọa độ màn tính bằng u
    return z["m"], den, np.array(den(tx, ty)), [(str(t), *den(*q)) for t, q in zip(z["ten"], z["pt"])], px
man = lambda x, z: np.array(((x - z) * R, -(x + z) / 2)); nguoc = lambda u, v: ((u / R - 2 * v) / 2, (-2 * v - u / R) / 2)
def tai(t, be, lat, px):
    f = D / "vung/cat" / f"{t}.png"; im = Image.open(f).convert("RGBA"); im = im.transpose(Image.FLIP_LEFT_RIGHT) if lat else im; g = be * px / im.width; return im.resize((max(1, round(im.width * g)), max(1, round(im.height * g))), Image.LANCZOS)
def do(ma, n=200, px=12):
    m, den, tam, _, pf = vung(ma); b = json.loads(BANGD.read_text("utf8"))[ma]; g = np.random.default_rng(3); ys, xs = np.where(m); ds = [(l, man(x, z), np.asarray(tai(t, be, lat, px).getchannel("A")) > 128) for t, l, x, z, be, lat in b["mon"] if "xac" not in t]; w, h = round(20.27 * px), round(11.4 * px); ra = []
    for i in g.choice(len(ys), n, replace=False):
        c = np.array(den(xs[i], ys[i])); p = np.zeros((h, w), bool); l2 = 0
        for l, q, a in ds:
            u = (q - tam) - TROI[l] * (c - tam); X, Y = round(u[0] * px + w / 2 - a.shape[1] / 2), round(u[1] * px + h / 2 - a.shape[0] / 2); x0, y0, x1, y1 = max(0, X), max(0, Y), min(w, X + a.shape[1]), min(h, Y + a.shape[0])
            if x1 > x0 and y1 > y0: s = a[y0 - Y:y1 - Y, x0 - X:x1 - X]; p[y0:y1, x0:x1] |= s; l2 += l == "L2" and s.any()
        ra.append((p.mean(), l2, *nguoc(*c)))
    r = np.array(ra); q = np.percentile(r[:, 0], (5, 25, 50)); print(f"{ma}: phần khung có hình lớn: giữa {q[2]:.0%}, một phần tư thấp nhất dưới {q[1]:.0%}, 5% thấp nhất dưới {q[0]:.0%} | khung trống dưới 25%: {(r[:, 0] < .25).mean():.0%} | số cụm L2 mỗi khung trung bình {r[:, 1].mean():.1f}, nhiều nhất {r[:, 1].max():.0f}"); x = r[r[:, 0].argsort()[:6]]; print("   chỗ thưa nhất:", [(round(v[2]), round(v[3]), f"{v[0]:.0%}") for v in x]); return r
def khung(ma, cx, cz, nx, nz, ten):
    b = json.loads(BANGD.read_text("utf8"))[ma]; _, _, tam, sl, _ = vung(ma); c = Cam(cx, cz); cm = man(cx, cz); kc = float(np.hypot(cx, cz - 36)); to, suong = nen(max(60, kc), b["vung"], 5); toi = float(np.interp(kc, (60, 250, 435), (1, .86, .68))); sang = np.zeros((H, W, 3)); mau = tuple(b.get("bui", (190, 194, 236)))
    for lop, (s, sm, nh) in (("L4", (.5, .6, 2.6)), ("L3", (.74, .30, 1.)), ("L2", (.92, .10, .35))):
        for t, l, x, z, be, lat in b["mon"]:
            if l != lop: continue
            u = (man(x, z) - tam) - TROI[l] * (cm - tam); im = tai(t, be, lat, U); X, Y = W / 2 + u[0] * U, H / 2 + u[1] * U
            if X + im.width / 2 > 0 and X - im.width / 2 < W and Y + im.height / 2 > 0 and Y - im.height / 2 < H: dan(to, mo(nhuom(im, (s * toi,) * 3, suong, sm), nh), X - im.width / 2, Y - im.height / 2)
        if lop != "L4": bui(to, max(60, kc), 0, 41 + len(lop) * 3 + int(lop[1]), mau)
    to.alpha_composite(nhuom(vat_can(c, ten), (toi,) * 3)); bui(to, max(60, kc), 1, 53, mau); ng = Image.new("RGBA", (W, H))
    for t, u, v in sl:
        if t.startswith("SLV") and t in BANG: x, z = nguoc(u, v); i, neo = tep(t); X, Y = c.p(x, z); dan(ng, i, X - i.width / 2, Y + neo - i.height)
    l = [(x, z) for z in range(int(cz) // 4 * 4 - 40, int(cz) + 44, 4) for x in (-6, 0) if not (x == 0 and 32 < z < 40)] if cx < 24 else []
    for x, z in l: i, neo = tep("ENV-16_a"); X, Y = c.p(x, z); dan(ng, i, X - i.width / 2, Y + neo - i.height); quang(sang, X, Y - 10, 90, LANH, .25)
    a, b_ = nguoi_dat(ng, c, nx, nz); quang(sang, a, b_ - 40, 330, (190, 205, 255), .08 if kc < 200 else .2, .8); o = xong(to, sang, max(60, kc), ng); bui(o, max(60, kc), 2, 61, mau, (a, b_ - 40, 190)); return o
def vat_the():
    """Thân tàu và đá thật ở mặt bay: hộp (x, z, nửa rộng, nửa sâu, góc) và tròn."""
    d = json.loads(MAP.read_text("utf8")); return [(s["Center"][0], s["Center"][1], (s["Radius"], s["Radius"]) if s["Shape"] == "Circle" else (s["Size"][0] / 2, s["Size"][1] / 2), np.radians(s.get("RotationDeg", 0)), s["Shape"] == "Circle") for s in d["Solids"] + d["Example"]["Solids"] if "Center" in s and "Shape" in s]
def che_boi(v, x, z):
    """Khoảng cách từ điểm tới vật gần nhất (u), âm là nằm trong."""
    t = 1e9
    for a, b, (w, h), g, tron_ in v:
        dx, dz = x - a, z - b
        if tron_: t = min(t, np.hypot(dx, dz) - w); continue
        u, k = dx * np.cos(g) + dz * np.sin(g), -dx * np.sin(g) + dz * np.cos(g); qx, qz = abs(u) - w, abs(k) - h; t = min(t, np.hypot(max(qx, 0), max(qz, 0)) + min(max(qx, qz), 0))
    return t
def xep_cum(ma, cum, so_cum, cach, hat=7, chua=(), ho_vat=4.):
    """Chỉ xếp lại cụm L2: cách nhau, không nằm dưới thân tàu hay đá, giữ nguyên các tấm nền."""
    m, den, tam, sl, pf = vung(ma); g = np.random.default_rng(hat); ys, xs = np.where(m); V = vat_the(); dat = []; f2 = TROI["L2"]; dem = 0
    for k in g.permutation(len(ys))[:6000]:
        if len(dat) >= so_cum: break
        q = np.array(den(xs[k], ys[k])); p = tam + f2 * (q - tam); x, z = nguoc(*q)
        if any(np.hypot(*(p - o)) < cach for o, *_ in dat) or any(np.hypot(*(q - np.array(man(*v[:2])))) < v[2] for v in chua) or any(np.hypot(*(q - np.array(s[1:]))) < 2.5 for s in sl) or che_boi(V, x, z) < ho_vat: continue
        lap = {t for t, l, x_, z_, *_ in json.loads(BANGD.read_text("utf8"))[ma]["mon"] if l == "L3" and (lambda r: abs(r[0]) < 17 and abs(r[1]) < 11)(np.array(man(x_, z_)) - tam - TROI["L3"] * (q - tam))}; chon = [c for c in cum[dem % len(cum):] + cum[:dem % len(cum)] if c[0] not in lap]      # không đặt cụm đè lên tấm nền cùng hình
        if not chon: continue
        t, be, ld = chon[0]; dem += 1; dat.append((p, t, be, int(ld and g.random() < .5), round(float(x)), round(float(z))))
    B_ = json.loads(BANGD.read_text("utf8")); B_[ma]["mon"] = [v for v in B_[ma]["mon"] if v[1] != "L2"] + [[t, "L2", *[round(float(v), 1) for v in nguoc(*p)], be, lat] for p, t, be, lat, *_ in dat]; ghi_bang(B_); print(ma, "cụm ở:", [(t[4:], x, z) for _, t, _, _, x, z in dat])
def ghi_bang(B_): BANGD.write_text(json.dumps(B_, ensure_ascii=False).replace("]], ", "]],\n ").replace("], [", "],\n  ["), "utf8")
def xep(ma, vg, kc_khung, nen_, cum, so_nen=12, so_cum=14, cach=22., hat=7, chua=(), px=4, dich=.62, ho=None):
    """Tự đặt: tấm nền L3 chọn tham lam sao cho khung nào cũng có hình lớn, không chồng nhau. Cụm L2 rải cách nhau ít nhất `cach` u.
    nen_: [(tên, (bề ngang nhỏ, lớn), lật được)], cum: [(tên, bề ngang, lật được)], chua: [(x, z, bán kính)] chỗ không đặt cụm (đo theo mặt chơi)."""
    m, den, tam, sl, pf = vung(ma); g = np.random.default_rng(hat); ys, xs = np.where(m); i = g.choice(len(ys), 260, replace=False); cam = np.array([den(xs[k], ys[k]) for k in i]); w, h = round(20.27 * px), round(11.4 * px); f = TROI["L3"]; b = np.abs((cam - tam)).max(0) * f + (10, 6); GW, GH = round((b[0] * 2 + 60) * px), round((b[1] * 2 + 60) * px); da = np.zeros((GH, GW), bool); O = np.array((GW, GH)) / 2; mon = []; goc_ = [(round(O[0] + f * (c - tam)[0] * px - w / 2), round(O[1] + f * (c - tam)[1] * px - h / 2)) for c in cam]
    def diem(a): s = np.cumsum(np.cumsum(np.pad(a, ((1, 0), (1, 0))), 0), 1); return np.array([(s[y + h, x + w] - s[y, x + w] - s[y + h, x] + s[y, x]) / (w * h) for x, y in goc_])
    co = {}; nay = diem(da)
    for _ in range(so_nen):
        tot = (0, None)
        for _ in range(60):
            t, (b0, b1), ld = nen_[g.integers(len(nen_))]; be = float(g.choice(np.linspace(b0, b1, 3))); lat = int(ld and g.random() < .5); a = co.setdefault((t, be, lat), np.asarray(tai(t, be, lat, px).getchannel("A")) > 128); thua = goc_[int(g.choice(np.argsort(nay)[:60]))] if g.random() < .7 else goc_[g.integers(len(goc_))]; X, Y = int(thua[0] + g.uniform(-.4, 1.4) * w - a.shape[1] / 2), int(thua[1] + g.uniform(-.4, 1.4) * h - a.shape[0] / 2)
            if X < 0 or Y < 0 or X + a.shape[1] > GW or Y + a.shape[0] > GH or (da[Y:Y + a.shape[0], X:X + a.shape[1]] & a).sum() > .03 * a.sum(): continue
            if ho and np.hypot(*(np.array((X + a.shape[1] / 2, Y + a.shape[0] / 2)) - O - f * (np.array(man(*ho[:2])) - tam) * px)) < ho[2] * px: continue      # lòng hố để trống
            d2 = da.copy(); d2[Y:Y + a.shape[0], X:X + a.shape[1]] |= a; lai = np.minimum(diem(d2), dich).mean() - np.minimum(nay, dich).mean()
            if lai > tot[0]: tot = (lai, (t, be, lat, X, Y, a, d2))
        if tot[1] is None: break
        t, be, lat, X, Y, a, da = tot[1]; nay = diem(da); u = np.array((X + a.shape[1] / 2, Y + a.shape[0] / 2)); q = tam + (u - O) / px; mon.append([t, "L3", *[round(float(v), 1) for v in nguoc(*q)], be, lat])
    f2 = TROI["L2"]; dat = []; mat = [np.array(man(x, z)) for x, z, _ in chua]; dem = 0
    for c in cam[g.permutation(len(cam))]:
        if len(dat) >= so_cum: break
        q = c + (g.uniform(-4, 4), g.uniform(-2.5, 2.5)); p = tam + f2 * (q - tam)
        if any(np.hypot(*(q - r)) < v[2] for r, v in zip(mat, chua)) or any(np.hypot(*(p - o)) < cach for o, *_ in dat) or any(np.hypot(*(q - np.array(s[1:]))) < 3 for s in sl): continue
        t, be, ld = cum[dem % len(cum)]; dem += 1; dat.append((p, t, be, int(ld and g.random() < .5)))
    mon += [[t, "L2", *[round(float(v), 1) for v in nguoc(*p)], be, lat] for p, t, be, lat in dat]; B_ = json.loads(BANGD.read_text("utf8")) if BANGD.exists() else {}; B_[ma] = dict(vung=vg, khung=kc_khung, mon=mon); BANGD.write_text(json.dumps(B_, ensure_ascii=False).replace("]], ", "]],\n ").replace("], [", "],\n  ["), "utf8"); print(ma, sum(v[1] == "L3" for v in mon), "tấm nền,", len(dat), "cụm")

def lop_xa(ma, ten="xa-cradle", be=40., chong=.80, lech=(0, 0)):
    """Phủ kín vùng bằng lớp xa L4 (xếp gạch, chồng mép), thay lớp L4 cũ cùng tên. Trả số tấm."""
    m, den, tam, _, _ = vung(ma); ys, xs = np.where(m); a, b = np.array(den(xs.min(), ys.min())) - tam, np.array(den(xs.max(), ys.max())) - tam; f = TROI["L4"]; a, b = f * a - (10.2, 5.8), f * b + (10.2, 5.8); im = Image.open(D / f"vung/cat/{ten}.png"); cao = be * im.height / im.width; dx, dy = be * chong, cao * chong; nx, ny = int(np.ceil((b[0] - a[0]) / dx)), int(np.ceil((b[1] - a[1]) / dy)); mon = []
    for j in range(ny):
        for i in range(nx + (j % 2)):
            u = np.array(((a[0] + b[0]) / 2 + (i - (nx - 1 + j % 2) / 2) * dx + lech[0], (a[1] + b[1]) / 2 + (j - (ny - 1) / 2) * dy + lech[1])); x, z = nguoc(*(tam + u)); mon.append([ten, "L4", round(float(x), 1), round(float(z), 1), be, (i + j) % 2])
    B_ = json.loads(BANGD.read_text("utf8")); B_[ma]["mon"] = mon + [v for v in B_[ma]["mon"] if v[1] != "L4" or v[0] != ten]; ghi_bang(B_); return len(mon)
def xep_cum_rieng(ma, cum, cach, hat=7, chua=(), ho=1.6, ho_quang=1.6, bo=()):
    """Mỗi cụm trong danh sách đặt đúng một lần. Tránh vật cản và quặng theo cả hình của cụm, không chỉ tâm. bo: các cụm L2 cũ giữ lại (tên)."""
    m, den, tam, sl, _ = vung(ma); g = np.random.default_rng(hat); ys, xs = np.where(m); V = vat_the(); f2 = TROI["L2"]; dat = []; thu = g.permutation(len(ys)); B_ = json.loads(BANGD.read_text("utf8")); S_ = [np.array(s[1:]) for s in sl]
    for t, be, lat in cum:
        im = np.asarray(tai(t, be, lat, 6).getchannel("A")) > 128; yy, xx = np.where(im[::6, ::6]); P = np.stack([(xx * 6 - im.shape[1] / 2) / 6, (yy * 6 - im.shape[0] / 2) / 6], 1)
        for k in thu[:9000]:
            q = np.array(den(xs[k], ys[k]))
            if any(np.hypot(*(q - o)) < cach for o, *_ in dat) or any(np.hypot(*(q - np.array(man(*v[:2])))) < v[2] for v in chua): continue
            if any(np.min(np.hypot(*(P + q - s).T)) < ho_quang for s in S_): continue
            if any(che_boi(V, *nguoc(*(p + q))) < ho or che_boi(V, *nguoc(*(p + q + (0, 1.4)))) < ho * .5 for p in P): continue
            dat.append((q, t, be, lat)); break
        else: print("không tìm được chỗ cho", t, lat)
    B_[ma]["mon"] = [v for v in B_[ma]["mon"] if v[1] != "L2"] + [[t, "L2", *[round(float(v), 1) for v in nguoc(*(tam + f2 * (q - tam)))], be, lat] for q, t, be, lat in dat]; ghi_bang(B_); r = [(t[4:], lat, *[round(float(v)) for v in nguoc(*q)]) for q, t, be, lat in dat]; print(ma, "cụm ở:", r); return r
def troi(ma, n=120, px=8):
    """Phần trăm khung là trời, sau khi có đủ mọi lớp sâu (chưa tính vật ở mặt bay)."""
    m, den, tam, _, _ = vung(ma); b = json.loads(BANGD.read_text("utf8"))[ma]; g = np.random.default_rng(3); ys, xs = np.where(m); co = {}; w, h = round(20.27 * px), round(11.4 * px); ra = []
    ds = [(l, man(x, z), co.setdefault((t, be, lat), np.asarray(tai(t, be, lat, px).getchannel("A")) / 255.)) for t, l, x, z, be, lat in b["mon"]]
    for i in g.choice(len(ys), n, replace=False):
        c = np.array(den(xs[i], ys[i])); p = np.ones((h, w))
        for l, q, a in ds:
            u = (q - tam) - TROI[l] * (c - tam); X, Y = round(u[0] * px + w / 2 - a.shape[1] / 2), round(u[1] * px + h / 2 - a.shape[0] / 2); x0, y0, x1, y1 = max(0, X), max(0, Y), min(w, X + a.shape[1]), min(h, Y + a.shape[0])
            if x1 > x0 and y1 > y0: p[y0:y1, x0:x1] *= 1 - a[y0 - Y:y1 - Y, x0 - X:x1 - X]
        ra.append(((p > .5).mean(), *nguoc(*c)))
    r = np.array(ra); x = r[(-r[:, 0]).argsort()[:4]]; print(f"{ma}: trời chiếm mức giữa {np.median(r[:, 0]):.0%} khung, 95% số khung dưới {np.percentile(r[:, 0], 95):.0%}, nhiều nhất {r[:, 0].max():.0%} ở {[(round(v[1]), round(v[2])) for v in x[:2]]}"); return r
if __name__ == "__main__":
    if sys.argv[1] == "do": do(sys.argv[2])
    else:
        for i, (cx, cz, nx, nz) in enumerate(json.loads(BANGD.read_text("utf8"))[sys.argv[2]]["khung"], 1): t = f"{sys.argv[2].lower()}-k{i}"; im = khung(sys.argv[2], cx, cz, nx, nz, t).convert("RGB"); im.save(Path(sys.argv[3]) / f"{t}.png"); im.convert("L").resize((480, 270), Image.LANCZOS).save(Path(sys.argv[3]) / f"{t}-xam-480.png"); print(t)
