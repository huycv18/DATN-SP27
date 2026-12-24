"""Thân tàu của bản web (ART-52 phần B): hộp va chạm trong map-dang-a.json của bản web -> hình học thân tàu theo công thức của map-ngoai/xac.py.
python -B -X utf8 than_tau.py ghi hinh-than-tau.json và to-kiem-than-tau.png. Tờ kiểm chỉ đọc JSON và texture VL-*.webp, dùng toàn phép canvas làm được (đa giác, pattern affine, nét), nên là bản mẫu cho code ghép lúc nạp."""
import json, sys
from math import cos, sin, hypot, radians as rad
import numpy as np
from to_kiem import ANH, D, G, R, TROI, NHAN, chu, dat, hinh, viet, may, Image, ImageDraw
import xac
WEB = D.parents[2] / "projects/game-moi/ban-giao/greybox-web/map-dang-a.json"; MN = D.parent / "16-concept-art-v2/map-ngoai"
TONG = {"cum_moc": ("moc", 1), "song_tau": ("keel", 1), "bo_lon": ("bo", 1), "bo_dac": ("bo", .92)}      # nhóm trong map -> texture, hệ số sáng. Nhóm khác là xác thường
MUC = (25, 28, 63)
def vat(): return json.loads(WEB.read_text("utf8"))["Solids"]
def dung():      # lát của The Keel rộng 2 u xếp khít nhưng tọa độ làm tròn 0,001, nới 0,01 u để liền một thân
    """Mỗi lăng trụ: ngoai (chân), trong (nóc sau gờ vát), h nóc, hb mép ngoài gờ, day đáy, gay cờ cạnh gãy, do góc thân, tong, nhan, ghep vạch ghép tấm."""
    nhom = {}
    for v in vat():
        if v["Shape"] == "Box" and v["Group"] not in ("ember", "cinder"): nhom.setdefault(v["Group"], []).append(dict(x=v["Center"][0], y=v["Center"][1], w=v["Size"][0] + (.01 if v["Group"] == "song_tau" else 0), d=v["Size"][1], do=v["RotationDeg"], h=v["Height"], **({"lon": 3.2} if v["Group"] == "song_tau" else {})))
    ra = []; tr = lambda q: [[round(float(a), 3) for a in c] for c in q]
    for g, ds in nhom.items():
        tong, k = TONG.get(g, ("xac", 1))
        for t in xac.dung(ds):
            p, n, ha = t["p"], len(t["p"]), t.get("ha", 0.); boong = t["loai"] == "boong"; gay = t.get("g") or [0] * n; r, _ = xac.thut(p, [.2 if boong else .62 if f else t["vat"] for f in gay]); c, s, m0, b0, m1, b1 = xac.ghep_tam(t)
            ra.append(dict(loai=t["loai"], tong=tong, nhan=round(k * (1 if tong == "bo" else t["sang"]) * (.94 if t["loai"] == "moc" else 1), 3), h=round(t["h"], 3), hb=round(t["h"] - ha, 3), day=round(t.get("day", 0), 3), do=round(t.get("do", 0), 2), ngoai=tr(p), trong=tr([(a + e, b + f) for (a, b), (e, f) in zip(p, r)]), gay=[int(f) for f in gay], **({"lon": 1} if "lon" in t else {}), **({"ghep": [round(float(z), 3) for z in (m0, b0, m1, b1)]} if b0 or b1 else {})))
    return ra

# ---------------------------------------------------------------- vẽ mẫu
CT = json.loads((ANH / "cong-thuc-than.json").read_text("utf8")); _tex = {}
def tex(ten, nhan):
    k = (ten, round(nhan, 3))
    if k not in _tex: _tex[k] = np.clip(np.asarray(Image.open(ANH / f"VL-{ten}.webp").convert("RGB")) * nhan, 0, 255).astype("uint8")
    return _tex[k]
class Ve:
    """Vẽ to 2 lần rồi thu, cho mép mịn như canvas."""
    def __init__(s, m): s.m, s.im = m, Image.new("RGBA", (m.co[0] * 2, m.co[1] * 2)); s.d = ImageDraw.Draw(s.im)
    def P(s, x, y, h): a, b = s.m.p(x, y, h); return a * 2, b * 2
    def mat(s, q, t, goc, u, v):
        """Đa giác q (px) tô texture: goc là px của điểm texture (0, 0), u và v là véc tơ px của 1 u."""
        x0, y0 = (max(0, int(min(c[i] for c in q)) - 1) for i in (0, 1)); x1, y1 = (min(s.im.size[i], int(max(c[i] for c in q)) + 2) for i in (0, 1))
        if x1 <= x0 or y1 <= y0 or abs(u[0] * v[1] - u[1] * v[0]) < 1e-6: return
        A = np.linalg.inv(np.array([[u[0], v[0]], [u[1], v[1]]])) * 108; X, Y = np.meshgrid(np.arange(x0, x1) + .5 - goc[0], np.arange(y0, y1) + .5 - goc[1]); i, j = (np.floor(A[n, 0] * X + A[n, 1] * Y).astype(int) % t.shape[1 - n] for n in (0, 1)); k = Image.new("L", (x1 - x0, y1 - y0)); ImageDraw.Draw(k).polygon([(a - x0, b - y0) for a, b in q], fill=255); s.im.paste(Image.fromarray(t[j, i]).convert("RGBA"), (x0, y0), k)
    def net(s, a, b, day, lien=True, dut=CT["net"]["dut"]):
        L = hypot(*(p - q for p, q in zip(a, b)))
        for t in ([0] if lien else np.arange(0, L, sum(dut))): e = min(L, t + (L if lien else dut[0])); q = [s.P(*(np.array(a) + (np.array(b) - a) * z / max(L, 1e-6))) for z in (t, e)]; s.d.line(q, fill=MUC + (255,), width=max(1, round(day * s.m.U * 2)))
def ve_than(m, ds, k=1.0):
    V = Ve(m); N = CT["net"]; go = CT["go_vat"]; dg = CT["dau_gay"]["mep"]; nen = {t: np.asarray(tex(f"{t}_top_a", 1)).reshape(-1, 3).mean(0) for t in ("xac", "moc", "bo", "keel")}; mau = lambda c: tuple(np.clip(c, 0, 255).astype(int)) + (255,)
    for t in ds:
        p, q, n = t["ngoai"], t["trong"], len(t["ngoai"]); h, hb, day, sg = t["h"], t["hb"], t["day"], t["nhan"]; c, s = cos(rad(t["do"])), sin(rad(t["do"])); boong = t["loai"] == "boong"; net, vat_ = [], []; dai = t["loai"] == "moc" or boong; kv = "a"
        # thứ tự che nhau: vách từ xa tới gần, rồi gờ vát, rồi nóc. Nét của mặt nào vẽ ngay sau mặt đó
        for i in sorted(range(n), key=lambda i: -sum(p[i]) - sum(p[(i + 1) % n])):
            (ax, ay), (bx, by), (cx, cy), (ex, ey) = p[i], p[(i + 1) % n], q[i], q[(i + 1) % n]; L = hypot(bx - ax, by - ay)
            if L < 1e-6: continue
            nx, ny = (by - ay) / L, -(bx - ax) / L; truoc = nx + ny < 0; ph = min(1, max(0, (nx - ny + 1) / 2)); g = t["gay"][i]; T = lambda f: (ax + (cx - ax) * f, ay + (cy - ay) * f, hb + (h - hb) * f); B = lambda f: (bx + (ex - bx) * f, by + (ey - by) * f, hb + (h - hb) * f)
            if truoc and hb > day:      # vách: texture mặt bên, sáng dần từ 0,82 bên trái xuống 0,56 bên phải như code đang nhân
                o = V.P(ax, ay, hb); u = V.P(bx, by, hb); x = V.P(ax, ay, hb - 1); V.mat([o, u, V.P(bx, by, day), V.P(ax, ay, day)], tex(f"{t['tong']}_side_{kv}", sg * (.82 - .26 * ph) * (.8 if boong else 1)), o, ((u[0] - o[0]) / L, (u[1] - o[1]) / L), (x[0] - o[0], x[1] - o[1])); [V.net(a, b, N["vien"] * (1 if l else .8), l) for a, b, l in (((ax, ay, day), (bx, by, day), 1), ((ax, ay, day), (ax, ay, hb), 1), ((bx, by, day), (bx, by, hb), 1))]; net.append(((ax, ay, hb), (bx, by, hb), g or dai))
            if h > hb:      # gờ vát, hoặc mép gãy hai lớp vỏ kẹp lõi
                bo = "_bo" * (t["tong"] == "bo"); bang = [(0, dg["vach_ngan"][0], dg["vo_rgb" + bo]), (dg["vach_ngan"][0], dg["vach_ngan"][1], dg["loi_rgb" + bo]), (dg["vach_ngan"][1], 1, dg["vo_rgb" + bo])] if g else [(0, 1, nen[t["tong"]] * [a + (b - a) * ph for a, b in zip(go["trai"], go["phai"])])]
                if not g: bang.append((go["vet_sang"]["tu"], go["vet_sang"]["den"], np.array(bang[0][2]) * go["vet_sang"]["nhan"]))
                vat_ += [([V.P(*T(a)), V.P(*B(a)), V.P(*B(b)), V.P(*T(b))], mau(np.array(f) * sg)) for a, b, f in bang]
                net += [(T(1), B(1), g or dai or not truoc)] + ([(T(f), B(f), 1) for f in dg["vach_ngan"]] if g else []) + [(T(0), T(1), g or dai)]
            if t["loai"] == "than" and not truoc: net.append(((ax, ay, hb), (bx, by, hb), 1))
        o = V.P(0, 0, h); u = V.P(c, s, h); v = V.P(-s, c, h); noc = [V.P(x, y, h) for x, y in q]; [V.d.polygon(a, fill=f) for a, f in vat_]; V.d.polygon(noc, fill=mau(np.array(CT["dau_gay"]["boong"]["rgb"]) * sg * (.62 if t["tong"] == "bo" else 1))) if boong else V.mat(noc, tex(f"{t['tong']}_top_{kv}", sg), o, (u[0] - o[0], u[1] - o[1]), (v[0] - o[0], v[1] - o[1]))
        if "ghep" in t and t["loai"] == "than":      # đường ghép tấm: cắt ngang trục dài, chạy trên nóc rồi xuống vách quay về camera
            for truc, (dau, buoc) in enumerate((t["ghep"][:2], t["ghep"][2:])):
                if not buoc: continue
                tr = (c, s) if truc == 0 else (-s, c)
                for j in range(1, 60):
                    z = dau + j * buoc; cat = []
                    for ds_, H in ((q, h), (p, hb)):
                        e = [(a, b) for a, b in zip(ds_, ds_[1:] + ds_[:1]) if ((a[0] * tr[0] + a[1] * tr[1]) - z) * ((b[0] * tr[0] + b[1] * tr[1]) - z) < 0]; cat.append([tuple(np.array(a) + (np.array(b) - a) * ((z - np.dot(a, tr)) / (np.dot(b, tr) - np.dot(a, tr)))) for a, b in e])
                    if len(cat[0]) < 2 or len(cat[1]) < 2: break
                    a, b = sorted(cat[0][:2], key=lambda w: w[0] + w[1])[0], sorted(cat[0], key=lambda w: w[0] + w[1])[-1]; f = min(cat[1], key=lambda w: w[0] + w[1]); lien = "lon" in t; dy = N["ghep"] * (1.6 if lien else 1) * .62; V.net((*a, h), (*b, h), dy, lien); V.net((*a, h), (*f, hb), dy, lien); V.net((*f, hb), (*f, day), dy, lien)
        for a, b, lien in net: V.net(a, b, N["vien"] * (1 if lien else .8), lien)
    m.to.alpha_composite(V.im.resize(m.co, Image.BOX))
def sau(t): return sum(a + b for a, b in t["trong"]) / len(t["trong"])
def canh(m, HH, ng=()):
    """Một góc map bản web: thân tàu, đá, người thử. Thân xếp từ xa tới gần theo từng nhóm lăng trụ chồng nhau."""
    W, H = m.co; le = 14 * m.U; trong = lambda x, y: (lambda X, Y: -le < X < W + le and -le < Y < H + le)(*m.p(x, y)); viec = []
    for t in HH:
        if any(trong(*c) for c in t["ngoai"]): viec.append((sau(t) - (0 if t["loai"] != "boong" else -.6), 0, t))
    for v in vat():
        if v["Shape"] != "Box" and v["Group"] not in ("ember",) and trong(*v["Center"]): viec.append((sum(v["Center"]), 1, v))
    for x, y in ng: viec.append((x + y, 2, (x, y)))
    bo = [w for w in viec if w[1] == 0 and w[2]["tong"] == "bo"]; ve_than(m, [w[2] for w in sorted(bo, key=lambda w: -w[0] - (0 if w[2]["loai"] == "boong" else 0))])      # bờ nằm dưới cùng
    for _, loai, t in sorted((w for w in viec if w not in bo), key=lambda w: (-round(w[0] / 3), w[2]["h"] if w[1] == 0 else 9, -w[0])):      # shortcut: hai khối lồng nhau thì vẽ khối thấp trước, chỉ đúng khi tâm gần trùng. Code game cần xếp theo khung bao
        if loai == 0: ve_than(m, [t])
        elif loai == 1:
            r = t["Radius"]; h = sum(map(ord, t["ObstacleID"])); im, neo = hinh(f"ENV-07_{'abcdef'[h % 6]}", m.U, r / 3); X, Y = m.p(*t["Center"])
            if t["Group"] == "bo_dac": a = im.getchannel("A"); im = Image.fromarray((np.asarray(im.convert("RGB")) * .9).astype("uint8")).convert("RGBA"); im.putalpha(a)      # đá bờ tối hơn đá trong vùng chơi
            m.dan(im, X - im.width / 2, Y + neo - im.height)
        else: viet(m, *t)
O = (("khu-gan", "Khu Gần", (33, 129), (80, 1440), (33.6, 127.4)), ("khu-xa", "Khu Xa", (395.6, 64.2), (850, 1450), (394.6, 62.8)), ("khu-giua", "Khu Giữa", (100.6, 55.2), (2870, 200), (101.3, 53.6)))
def to(HH):
    to = Image.new("RGB", (1920, 1080), TROI); G.dau(to, "Thân tàu ghép thử, đặt cạnh tờ concept", "Hàng trên: ô Cỡ thật trong game của tờ concept. Hàng dưới: cùng chỗ trên map bản web, ghép từ texture và công thức. Bản web có thêm khối chèn và đá chắn nên bố cục không trùng hết.", nhan=NHAN)
    for i, (t, ten, goc, (X, Y), v) in enumerate(O):
        a = Image.open(MN / f"{t}.png").convert("RGB").crop((X, Y, X + 940, Y + 660)).resize((610, 428), Image.LANCZOS); m = may(108, 940, 660, (470, 330), goc); canh(m, HH, [v]); x = 24 + i * 634; G.khung_o(to, a, x, 122, f"Concept: {ten}"); G.khung_o(to, m.to.resize((610, 428), Image.LANCZOS), x, 594, f"Bản web ghép thử: {ten}"); m.to.convert("RGB").save(D / f"khung-thu/{t}.png") if (D / "khung-thu").exists() else None
    to.save(D / "to-kiem-than-tau.png")
O2 = (("The Keel, toàn thân, 8 px mỗi u", (195, 14), None, 8), ("Cụm mốc trước cửa Cinder", (78.5, 21.5), (75.4, 19.6), 83), ("Bờ đặc và đá bờ", (47, -72), (47.5, -73.2), 83), ("The Keel, mép tây", (164, 14), (163, 13.6), 83))
def to2(HH):
    to = Image.new("RGB", (1920, 1080), TROI); G.dau(to, "Thân tàu ghép thử ở camera xa, 83 px mỗi u", "Dữ liệu map bản web, ghép từ texture và công thức. Vòng cam là người thử, đặt để so độ nổi.", nhan=NHAN)
    for i, (t, goc, v, U) in enumerate(O2): m = may(U, 915, 438, (457, 230), goc); canh(m, HH, [v] if v else []); G.khung_o(to, m.to, 30 + i % 2 * 945, 122 + i // 2 * 480, t)
    to.save(D / "to-kiem-than-tau-xa.png")
if __name__ == "__main__":
    H = dung(); (D / "hinh-than-tau.json").write_text(json.dumps(H, ensure_ascii=False, separators=(",", ":")), "utf8"); print(len(H), "lăng trụ", (D / "hinh-than-tau.json").stat().st_size // 1024, "KB"); to(H); to2(H)
