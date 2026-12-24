"""ART-56: tranh nền không chữ cho màn trạm Ember và World Map, kèm đa giác vùng bấm. Không sinh ảnh, chỉ gọi lại script của tram/ và map-ngoai/.
python -X utf8 tranh.py [tram|map] -> greybox-web/anh/ui/tranh/, to-kiem-tranh-tram.png, to-kiem-tranh-map.png. Hai phần chạy ở hai tiến trình vì trùng tên module (dung, ghep)."""
import heapq, json, subprocess, sys
from pathlib import Path
import numpy as np
from scipy.ndimage import distance_transform_edt, gaussian_filter, label
from PIL import Image, ImageDraw, ImageFont
sys.dont_write_bytecode = True
C = Path(__file__).resolve().parent; V2 = C.parent / "16-concept-art-v2"; GOC = C.parents[2]; RA = GOC / "projects/game-moi/greybox-web/anh/ui/tranh"
font = lambda n: ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf", n); MAU = ("#5BA8FF", "#FF8A5B", "#6BE08F", "#E27BD8", "#FFD85B", "#5BE6E6", "#FF9DB4", "#B08CFF")


def ghi(ten, o): (RA / ten).write_text(json.dumps(o, ensure_ascii=False, separators=(",", ":")) + "\n", "utf8")


def to_mau(im, ds, nhan):
    """Tô màu từng đa giác đè lên tranh. ds: tên -> (các vòng, điểm đặt tên)."""
    lop = Image.new("RGBA", im.size); d = ImageDraw.Draw(lop)
    for i, (vong, _) in enumerate(ds.values()):
        m = Image.new("L", im.size); q = ImageDraw.Draw(m); [q.polygon([tuple(p) for p in v], fill=0 if j else 255) for j, v in enumerate(vong)]; lop.paste(MAU[i % 8] + "70", mask=m); [d.line([tuple(p) for p in [*v, v[0]]], fill=MAU[i % 8], width=3) for v in vong]
    to = Image.alpha_composite(im.convert("RGBA"), lop).convert("RGB"); d = ImageDraw.Draw(to)
    for t, (_, c) in ds.items(): d.text(tuple(c), t, font=font(nhan), fill="white", anchor="mm", stroke_width=3, stroke_fill="#121236")
    return to


def tram():
    sys.path.insert(0, str(C.parent / "17-demo-web")); import tach_ember as te
    vien = dict(te.VIEN)      # tranh trạm giữ hành lang sang Cảng nên hai khoang này cắt theo hành lang, khác bản tranh rời
    vien["KH06"] = [(902, 599), (947, 564), (925, 551), (920, 545), (920, 518), (1032, 518)] + vien["KH06"][vien["KH06"].index((1036, 514)):]; a = vien["KH07"]; vien["KH07"] = a[:a.index((1147, 617)) + 1] + [(1137.5, 608), (1137.5, 556.5), (1123.5, 544), (1077.5, 514), (1068, 524)] + a[a.index((1059, 524)):]
    no = {(1290, 338): (1287, 338), (1294, 321): (1287, 315), (1319, 321): (1326, 315), (1319, 338): (1326, 338), (1395, 338): (1392, 338), (1399, 321): (1392, 315), (1424, 321): (1431, 315), (1428, 338): (1431, 338), (1580, 442): (1580, 435), (1634, 442): (1641, 435), (1634, 478): (1641, 485), (1578, 478): (1585, 485), (1578, 509): (1585, 502), (1634, 509): (1641, 502), (1634, 547): (1641, 554), (1571, 548): (1570, 554),
          (1424, 617): (1431, 620), (1424, 664): (1431, 671), (1396, 664): (1389, 671), (1396, 617): (1389, 622), (1320, 617): (1327, 622), (1320, 664): (1327, 671), (1294, 664): (1287, 671), (1294, 617): (1287, 620)}; assert set(no) <= set(vien["KH07"]); vien["KH07"] = [no.get(q, q) for q in vien["KH07"]]      # nới quanh các càng dock ra nền trời, vì càng lúc hỏng to hơn lúc đã sửa
    doi = {(1095, 362): (1094, 360), (1079, 376): (1076, 372.5), (1060, 392): (1057.5, 386.5), (1060, 415): (1057.5, 415)}; vien["KH03"] = [doi.get(q, q) for q in vien["KH03"]]      # nhường mép cho vách Cảng
    vong = {t: [[round(x * te.K, 1), round(y * te.K, 1)] for x, y in q] for t, q in sorted(vien.items())}; mat = {t: np.asarray(te.che((1920, 1080), q)) / 255. for t, q in vong.items()}
    sua = te.g5.anh(); hong = te.dung_not("KH01", te.ca(te.g4.anh()), {}, "broken")[0][0]      # KH01 không có giường
    kin = np.maximum(mat["KH02"], mat["KH03"]); kin[135:264, 1036:1136] = 1; hong.paste(sua, mask=Image.fromarray((kin * 255).astype("uint8")))      # hai khoang chạy từ đầu game, vách KH02 kín, kể cả mép trên vách cũ thò ra ngoài khoang
    a, b = (np.asarray(i).astype(float) for i in (hong, sua)); m = (a.min(2) > 150) & (a.max(2) - a.min(2) < 48) & (a[..., 0] > a[..., 2] + 4); he = np.array((243, 239, 230)) / np.median(a[m & (a.min(2) > 205)], 0)      # cân trắng như can_mau của hai tờ đã duyệt, dùng chung một hệ số để đắp không lệch màu
    def can(a): w = gaussian_filter(((a.min(2) > 150) & (a.max(2) - a.min(2) < 48) & (a[..., 0] > a[..., 2] + 4)).astype(float), 1)[..., None]; return (a * (1 - w) + a * he * w).clip(0, 255)
    a, b = can(a), can(b); net = Image.new("L", (1920, 1080), 255); d = ImageDraw.Draw(net); [d.line([tuple(p) for p in [*q, q[0]]], fill=0, width=3) for q in vong.values()]; w = np.clip((distance_transform_edt(np.asarray(net)) - 1) / 4, 0, 1) * (sum(mat.values()) > .5)      # mép đa giác trùng khít tranh hỏng, ngoài khoang giữ nguyên tranh hỏng
    ngoai = np.abs(b - a).mean(2) * (sum(mat.values()) < .5); print("khác nhau ngoài khoang:", (ngoai > 12).sum(), "px"); Image.fromarray((ngoai * 4).clip(0, 255).astype("uint8")).save(sys.argv[2]) if len(sys.argv) > 2 else None
    b = a + (b - a) * w[..., None]; hong, sua = (Image.fromarray(i.round().astype("uint8")) for i in (a, b)); te.g5.do(sua)
    for t, v in mat.items():
        de = {u: int(n) for u in mat if u != t and (n := (np.minimum(v, mat[u]) > .5).sum()) > 60}; assert not de, (t, "đè", de)
        r = (v > .02) & (v < .98); e = np.abs(b - a).mean(2)[r].max(); assert e < 1, (t, "lộ mép", e)
    tam = {t: [round(float(np.average(g, weights=v))) for g in np.mgrid[:1080, :1920][::-1]] for t, v in mat.items()}
    for n, i in (("tram-hong", hong), ("tram-da-sua", sua)): i.save(RA / f"{n}.webp", quality=92, method=6)
    ghi("khoang.json", {"anh": {"hong": "tram-hong.webp", "da_sua": "tram-da-sua.webp"}, "co": [1920, 1080], "khoang": {t: {"ten": te.TEN[t], "tam": tam[t], "vong": q} for t, q in vong.items()}})
    h, s = (Image.open(RA / f"{n}.webp").convert("RGB") for n in ("tram-hong", "tram-da-sua")); dap = h.copy(); [dap.paste(s, mask=te.che(h.size, vong[t])) for t in ("KH04", "KH05", "KH06")]      # đắp như code sẽ làm, từ file đã nén
    to = Image.new("RGB", (1920, 2220), "#121236"); d = ImageDraw.Draw(to); to.paste(to_mau(h, {t: ([q], tam[t]) for t, q in vong.items()}, 26), (0, 40)); to.paste(dap, (0, 1140)); d.text((20, 6), "Đa giác tám khoang trên tram-hong.webp", font=font(22), fill="white"); d.text((20, 1106), "Đắp KH04, KH05, KH06 đã sửa lên tranh hỏng, không vẽ viền", font=font(22), fill="white"); to.save(C / "to-kiem-tranh-tram.png")


O, X0, X1, Y0, Y1 = .5, 0, 480, -123, 218; W, H = round((X1 - X0) / O), round((Y1 - Y0) / O)      # lưới tính vùng, u


def vong_cua(m, sai):
    """Các vòng biên của mặt nạ, tọa độ ô, bỏ bớt đỉnh lệch dưới `sai` ô."""
    p = np.pad(m, 1); di = {}
    for y, x in np.argwhere(p):
        for (a, b), (c, e), k in (((x, y), (x + 1, y), p[y - 1, x]), ((x + 1, y), (x + 1, y + 1), p[y, x + 1]), ((x + 1, y + 1), (x, y + 1), p[y + 1, x]), ((x, y + 1), (x, y), p[y, x - 1])):
            if not k: di.setdefault((a, b), []).append((c, e))
    ra = []
    while di:
        a = q = next(iter(di)); v = [a]
        while True:
            b = di[q].pop(); di[q] or di.pop(q); q = b
            if q == a: break
            v.append(q)
        ra.append(np.array(v, float) - 1)
    def bot(v):      # Douglas-Peucker
        if len(v) < 3: return v
        a, b = v[0], v[-1]; n = b - a; L = np.hypot(*n); d = np.abs((v - a) @ np.array((-n[1], n[0]))) / L if L else np.hypot(*(v - a).T); i = int(d.argmax()); return np.vstack([bot(v[:i + 1])[:-1], bot(v[i:])]) if d[i] > sai else np.array([a, b])
    ra = [np.vstack([bot(v[:(k := int(np.hypot(*(v - v[0]).T).argmax())) + 1])[:-1], bot(np.vstack([v[k:], v[:1]]))[:-1]]) for v in ra if len(v) > 8]; dt = lambda v: abs(np.dot(v[:, 0], np.roll(v[:, 1], 1)) - np.dot(v[:, 1], np.roll(v[:, 0], 1))) / 2
    return sorted((v for v in ra if len(v) > 2 and dt(v) > 120), key=dt, reverse=True)


def chia(dang):
    """Tám vùng và mười ngách trên lưới. Dữ liệu map chỉ có điểm tên và diện tích vùng, không có ranh: lan từ các vật đã gắn tên vùng, chỉ đi trong vùng bay, không qua ranh khu. Hẻm chia cho vùng gần nhất."""
    J = dang.J; X, Y = np.meshgrid(X0 + (np.arange(W) + .5) * O, Y0 + (np.arange(H) + .5) * O); choi = dang.Vien(J["vien"]["ngoai"], J["vien"]["lo"]).cach_nhanh(X, Y) < 0; ten = [v["ten"] for v in J["vung"]]
    def da(p): m = Image.new("1", (W, H)); ImageDraw.Draw(m).polygon([((a - X0) / O, (b - Y0) / O) for a, b in p], fill=1); return np.asarray(m)
    def ngach(g, no=2.5):
        if "long" in g: return da(g["long"][0]) & choi
        m = np.zeros_like(choi)
        for p in g["phong"]: c, s = np.cos(np.radians(p["goc"])), np.sin(np.radians(p["goc"])); u, v = X - p["x"], Y - p["y"]; m |= ((u * c + v * s) / (p["ban_kinh_dai"] + no)) ** 2 + ((v * c - u * s) / (p["ban_kinh_ngan"] + no)) ** 2 < 1
        q = [(k["x"], k["y"]) for k in (*g["mieng"], g["phong"][0])]
        for (a, b), (c, d) in zip(q, q[1:]): L = np.hypot(c - a, d - b); t = ((X - a) * (c - a) + (Y - b) * (d - b)) / L; m |= (t > 0) & (t < L + 1) & (np.abs((X - a) * (d - b) - (Y - b) * (c - a)) / L < g["mieng"][0]["rong"] / 2 + no)
        return m & choi
    ng = {g["so"]: ngach(g) for g in J["ngach"]}; con = choi & ~np.logical_or.reduce(list(ng.values())); l, n = label(con); s = np.bincount(l.ravel()); s[0] = 0
    for k in range(1, n + 1):      # mẩu vụn ở góc phòng thì về ngách sát nó
        if k != s.argmax(): v = l == k; so = min(ng, key=lambda t: distance_transform_edt(~ng[t])[v].min()); ng[so] |= v; con &= ~v
    gan = np.logical_or.reduce([da(p) for p in J["ranh_khu"]["vien_khu"]["Gan"]]); gan_ = [v["khu"] == "Gan" for v in J["vung"]]
    q, D, G = [], np.full((H, W), np.inf), np.full((H, W), -1); xa, (I, K_) = distance_transform_edt(~con, return_indices=True)
    for x, y, t in [(v["x"], v["y"], v["vung"]) for v in J["vat"] if v.get("vung") in ten] + [(*v["nhan"], v["ten"]) for v in J["vung"]]:
        i, j, k = int((y - Y0) / O), int((x - X0) / O), ten.index(t)
        if 0 <= i < H and 0 <= j < W and xa[i, j] < 12 and gan[I[i, j], K_[i, j]] == gan_[k]: i, j = I[i, j], K_[i, j]; D[i, j] = 0; G[i, j] = k; q.append((0, i, j))
    heapq.heapify(q)
    while q:
        d, i, j = heapq.heappop(q)
        if d > D[i, j]: continue
        for a, b, c in ((0, 1, 1), (0, -1, 1), (1, 0, 1), (-1, 0, 1), (1, 1, 1.414), (1, -1, 1.414), (-1, 1, 1.414), (-1, -1, 1.414)):
            u, v = i + a, j + b
            if 0 <= u < H and 0 <= v < W and con[u, v] and gan[u, v] == gan[i, j] and d + c < D[u, v]: D[u, v] = d + c; G[u, v] = G[i, j]; heapq.heappush(q, (d + c, u, v))
    mem = np.stack([gaussian_filter((G == k).astype(np.float32), 7) for k in range(8)]); mem[:, gan] *= np.array(gan_)[:, None]; mem[:, ~gan] *= ~np.array(gan_)[:, None]; G = np.where(con, mem.argmax(0), -1)      # ranh cong mềm
    for v, k in zip(J["vung"], range(8)):
        l, n = label(G == k); s = np.bincount(l.ravel())[1:]; assert s.max() / s.sum() > .97, (v["ten"], "vỡ mảnh", s); print(f"  {v['ten']}: {s.sum() * O * O:.0f} u2, dữ liệu map ghi {v['dien_tich']}, chưa kể hẻm")
    return [G == k for k in range(8)], ng


def map_():
    sys.path.insert(0, str(V2 / "map-ngoai")); import bai, dang
    U, co = 4.4, (2928, 1820); m = bai.Khu(U, ((X0 + X1) / 2, (Y0 + Y1) / 2), (co[0] / 2, co[1] / 2), co); [dang.J.__setitem__(k, []) for k in ("oxygen_cache", "beacon", "hazard")]      # đồ đổi mỗi chuyến thì không vẽ sẵn, giao diện tự đặt
    goc = np.array([m.p(x, y) for x in (X0, X1) for y in (Y0, Y1)]); assert goc.min() >= 0 and (goc <= co).all(); bai.canh(m, None, dut=False, gon=True); im = m.to.convert("RGB"); im.save(RA / "map-khong-chu.webp", quality=90, method=6)
    vung, ng = chia(dang); px = lambda v: [[round(c, 1) for c in m.p(X0 + x * O, Y0 + y * O)] for x, y in v]; vong = lambda g: [px(v) for v in vong_cua(g, 1.2)]; o, ox, oy = (np.array(m.p(*q)) for q in ((0, 0), (1, 0), (0, 1))); a, b = ox - o, oy - o
    dv = [{"ten": v["ten"], "ten_en": dang.TEN[v["ten"]][0], "tam": [round(c) for c in m.p(*v["nhan"])], "vong": vong(g)} for v, g in zip(dang.J["vung"], vung)]
    dn = [{"ma": f"NG-{g['so']}", "ten": g["ten"], "ten_en": dang.TEN[g["ten"]][0], "tam": [round(c) for c in m.p(*(lambda p: (p["x"], p["y"]))(g.get("phong", [{"x": 230, "y": 32}])[0]))], "vong": vong(ng[g["so"]])} for g in dang.NGACH]
    ghi("map-vung.json", {"anh": "map-khong-chu.webp", "co": co, "man": [58, 112, co[0] / 2, co[1] / 2], "u_sang_px": {"a": round(a[0], 5), "b": round(a[1], 5), "c": round(b[0], 5), "d": round(b[1], 5), "e": round(o[0], 3), "f": round(o[1], 3), "cong_thuc": "px = a*x + c*z + e, py = b*x + d*z + f, x và z là tọa độ map của game"}, "vung": dv, "ngach": dn})
    phu = np.zeros((co[1], co[0]))      # tự kiểm: mọi đa giác nằm trong ảnh và gần như không đè nhau
    for v in dv + dn: l = Image.new("L", co); d = ImageDraw.Draw(l); [d.polygon([tuple(p) for p in q], fill=0 if i else 1) for i, q in enumerate(v["vong"])]; phu += np.asarray(l); assert v["vong"] and np.min(v["vong"][0]) >= 0
    print(f"đè nhau {(phu > 1).sum() / (phu > 0).sum():.2%}"); assert (phu > 1).sum() < .02 * (phu > 0).sum()
    to_mau(im, {v["ten_en"]: (v["vong"], v["tam"]) for v in dv} | {v["ma"][3:]: (v["vong"], v["tam"]) for v in dn}, 34).save(C / "to-kiem-tranh-map.png")


if __name__ == "__main__":
    RA.mkdir(parents=True, exist_ok=True)
    if sys.argv[1:]: {"tram": tram, "map": map_}[sys.argv[1]]()
    else:
        for k in ("tram", "map"): subprocess.run([sys.executable, "-X", "utf8", __file__, k], check=True)
        n = sum(f.stat().st_size for f in RA.iterdir()); print(f"{n / 1e6:.2f} MB"); assert n < 1.2e6
