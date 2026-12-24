"""ART-67: máy tách người thành bộ phận, dùng chung cho PC và NPC. Mỗi dáng chỉ khai báo đường viền từng bộ phận (viet_ngoai.py, viet_tram.py, viet_lao.py), lõi tách là vat-pham/do_vat.py.
Thêm vào khai báo của do_vat:
    chi: đường chỉ khâu nối tiếp vào chỗ khuất     ho: vùng mép khớp nối tranh gốc không có nét, nét ở đó để lớp ẩn     khong_net: không có nét viền     khuat=(r, g, b): màu chỗ khuất, khi màu lan từ chỗ thấy được bị lem bóng
    tranh=True: chỗ thấy được lấy đúng từng điểm của tranh gốc (mặt, tóc, đế giày). tranh=[đa giác]: lấy cả nét nằm ngoài viền trong vùng đó (sợi tóc). gioi: chỉ lấy theo tranh trong đa giác này
    mat={tên: đa giác}: nét mặt tách thành lớp riêng trên nền da sạch     in_vai=True: hình in trên vải, lấy độ phủ theo tranh"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
D = Path(__file__).resolve().parent; ART = D.parents[2]; sys.dont_write_bytecode = True
sys.path[:0] = [str(D.parent / "vat-pham"), str(ART / "tools/file-ve"), str(ART / "C/17-demo-web")]
import do_vat as dv                                                                                      # noqa: E402
import file_ve as F                                                                                      # noqa: E402
K = 1.65      # mọi hình vẽ lớn hơn tranh gốc 1,65 lần
KHONG_BONG = ("Túi", "Dây túi", "Bắp tay trái", "Bắp tay phải", "Cầu vai trái", "Cầu vai phải", "Cổ mũ")
_hut, DAY, NHOE = dv.hut_net, .9, .6      # nét tranh gốc phóng lên hơi mềm, nét vẽ lại làm mềm theo


def _net(P, toi, khuat, tron=0, *them):
    """tron=.5: đường viền đã đo sẵn, giữ nguyên, không kéo vào nét (vành mũ mỏng hơn tầm dò)."""
    if tron == .5: return np.asarray(P), np.full(len(P), 3.2)
    P, day = _hut(P, toi, khuat, tron, *them); return P, day * DAY


dv.hut_net = _net


def sang_kinh(g, P):
    """Vệt sáng trên kính: tách thành lớp trắng riêng, trả (lớp, hình đã bỏ vệt)."""
    a = np.asarray(g).astype(float); m = dv.ve(g.size, P); c = a[..., :3]; k = m * np.clip((c.min(2) - 150) / 80, 0, 1); biet = (m < .5) & (a[..., 3] > 250); duoi = dv.lap(c, biet & nd.binary_dilation(m > 0, iterations=12) & (c.min(2) > 60) & (c[..., 2] > c[..., 0]), (6, 6, 0))
    al = np.clip(((c - duoi) / np.maximum(255 - duoi, 1)).mean(2), 0, 1) * (nd.gaussian_filter(k, .8) > .3); b = a.copy(); b[..., :3] = np.where((al > .02)[..., None], duoi, c); return dv.lop((255, 255, 255), al), Image.fromarray(b.round().clip(0, 255).astype("uint8"))


def tach(p, goc, bo, kinh=None, sau=None):
    """p: hình nền trong cỡ tranh gốc, goc: góc trên trái của nó trên tờ. Trả (hình đã phóng, {nhóm: [bộ phận]}, lớp vệt sáng kính, danh sách phẳng)."""
    x, y = goc; g = p.convert("RGBa").resize((round(p.width * K), round(p.height * K)), Image.LANCZOS).convert("RGBA"); d = lambda P: [((a - x) * K, (b - y) * K) for a, b in P]

    def doi(q):
        if "chi" in q: q["chi"] = [d(c) for c in q["chi"]] if isinstance(q["chi"][0][0], (list, tuple)) else d(q["chi"])
        for k in ("P", "lo", "ho", "gioi"):
            if k in q: q[k] = d(q[k])
        if "to" in q: q["to"] = [(d(a), *b) for a, *b in q["to"]]
        if "mat" in q: q["mat"] = {k: d(v) for k, v in q["mat"].items()}
        if isinstance(q.get("tranh"), list): q["tranh"] = d(q["tranh"])
        for c in q.get("con", ()): doi(c)
    for v in bo.values(): [doi(q) for q in v]
    kinh, s = sang_kinh(g, d(kinh)) if kinh else (None, g); ds = dv.tach_vat(s, [q for v in bo.values() for q in v]); che = np.zeros(g.size[::-1], bool)
    for q in ds:
        if "khuat" in q: w = nd.gaussian_filter(q["thay"].astype(float), 6)[..., None]; w = np.clip(w * 2 - .6, 0, 1); q["mau"] = q["mau"] * w + (np.array(q["khuat"], float) + np.random.default_rng(3).normal(0, 2.5, w.shape)) * (1 - w)
        vien = dv.ve(g.size, q["vien"], np.maximum(np.median(q["day"][q["day"] > 1]) if (q["day"] > 1).any() else 4, q["day"])); gan = dv.gan(che, 13) & q["vung"] & (q["ten"] != "Vỏ mũ"); nv = dv.ve(g.size, q["vien"], np.maximum(q["day"], .1)); q["sat"] = gan.copy(); gan |= dv.gan(nv > .02, 3)      # vụn sát nét của chính nó cũng bỏ
        if "ho" in q: q["net"] = np.where((dv.ve(g.size, q["ho"]) > .5) & (nv > .02), 0, q["net"])
        q["net"], q["chi_tiet"] = np.maximum(sot(q["net"] * (cu := nv < .02), gan), np.where(cu, 0, q["net"])), sot(q["chi_tiet"], gan)
        if "chi" in q: q["chi_tiet"] = np.maximum(q["chi_tiet"], np.max([duong_chi(g.size, c) for c in (q["chi"] if isinstance(q["chi"][0][0], (list, tuple)) else [q["chi"]])], 0) * dv.gan(che, 4) * (q["net"] < .1))
        if q.get("khong_net"): q["net"] = q["net"] * 0      # dấu in trên vải, không có nét viền
        else: q["khop"] = np.clip(vien - q["net"], 0, 1) * (vien > .3) * (q["net"] < .5)      # mép khớp nối: tranh gốc không có nét ở đây, để lớp ẩn
        k = nd.gaussian_filter((dv.gan(q.get("khop", 0 * nv) > .3, 2) & q["thay"]).astype(float), 1)[..., None]; q["mau"] = q["mau"] * (1 - k) + np.asarray(s)[..., :3] * k; q["net"], q["phu"] = nd.gaussian_filter(q["net"], NHOE), nd.gaussian_filter(q["phu"], NHOE)
        che |= q["vung"]
    for q in ds:
        if q["ten"].startswith(("Dải nách", "Dây gối")):
            for u in ds: u["bong_a"] = u["bong_a"] * (1 - q["phu"])      # các dải này tô màu chàm sẵn, thêm bóng nữa thành đen
    for q in ds:      # bóng đổ: chỉ giữ mảng liền, bỏ vụn dính quanh nét
        b = q["bong_a"]; m = nd.binary_opening(b > .1, iterations=2); l, n = nd.label(m); m = np.bincount(l.ravel(), minlength=n + 1)[l] * m > 260; q["bong_a"] = b * nd.gaussian_filter(m.astype(float), 1) * (q["ten"] not in KHONG_BONG)
        if q["ten"] == "Đai": q["bong_a"][:int(q["vien"][:, 1].mean())] = 0      # bóng đai chỉ đổ xuống hông
    if sau: sau(ds, g.size, (x, y))
    khop_mau(np.asarray(s).astype(float), ds); return g, bo, kinh, ds


def khop_mau(g, ds):
    """Chỗ thấy được trong lòng bộ phận lấy đúng màu tranh gốc. Bộ phận có `tranh` thì cả nét cũng lấy từ tranh, không đi lại bằng đường cong."""
    a = g[..., 3:] / 255; G = np.dstack([g[..., :3] * a, g[..., 3]]); co = a.shape[1::-1]; r = np.zeros_like(G); tren, che = [], np.zeros(a.shape[:2], bool); kin = a[..., 0] > .98
    bd = np.zeros_like(che)
    for q in ds: tren.append((che, bd)); che = che | (q["phu"] > .02) | (q["net"] > .02); bd = bd | (q["bong_a"] > .01)      # bd: chỗ có bóng của vật nằm trên
    for q, (che, bd) in zip(ds[::-1], tren[::-1]):
        muc = np.r_[q["muc"], 255.]; thay = q["thay"] & kin & ~bd
        r[..., :3] *= 1 - q["bong_a"][..., None] * (1 - q["bong_rgb"] / 255)
        if q.get("in_vai"):
            v = dv.gan(dv.ve(co, q["P"]) - (dv.ve(co, q["lo"]) if "lo" in q else 0) > .3, 3); nen = r[..., :3]; kem = np.percentile(g[v][:, :3], 92, 0); kd = kem - nen; t = np.clip((((g[..., :3] - nen) * kd).sum(2) / np.maximum((kd ** 2).sum(2), 400) - .1) / .85, 0, 1) * v
            q["phu"], q["mau"], q["net"], q["chi_tiet"] = t, np.broadcast_to(kem, q["mau"].shape).copy(), t * 0, t * 0
        elif "tranh" in q:
            z = ~dv.gan(che, 1) & (dv.ve(co, q["gioi"]) > .5 if "gioi" in q else True); vien = dv.gan((dv.ve(co, q["vien"], np.maximum(q["day"], 1)) > .02) | (q["net"] > .05), 2); ngoai = vien if q["tranh"] is True else vien | (dv.ve(co, q["tranh"]) > .5); trong_suot = z & ngoai & (nd.maximum_filter(r[..., 3], 3) < 3); ngoai = ngoai if "mat" in q or q["ten"] in ("Tóc", "Búi tóc") else np.where(trong_suot, ngoai, q["net"] > .05); k = q["phu"][..., None]      # giáp nền trong: dáng lấy đúng theo tranh, cả sợi tóc
            nen = r * (1 - k) + np.dstack([q["mau"], np.full(a.shape[:2], 255.)]) * k; kd = muc - nen; t = np.clip((((G - nen) * kd).sum(2) / np.maximum((kd ** 2).sum(2), 400) - .05) / .95, 0, 1); trong = q["phu"] > .5
            t3 = np.clip((((g[..., :3] - q["mau"]) * (q["muc"] - q["mau"])).sum(2) / np.maximum(((q["muc"] - q["mau"]) ** 2).sum(2), 400) - .05) / .95, 0, 1)
            w = nd.gaussian_filter((z & (ngoai | trong)).astype(float), .6) * (dv.gan(z, 0)); q["net"] = np.where(ngoai, q["net"] * (1 - w) + t * w, 0); q["chi_tiet"] = np.where(trong & ~ngoai & z, t, q["chi_tiet"] * ~ngoai)
            n = t3 * a[..., 0]; q["net"] = np.where(trong_suot, n, q["net"]); q["phu"] = np.where(trong_suot, np.where(a[..., 0] > .995, 1, (a[..., 0] - n) / np.maximum(1 - n, .01)), q["phu"]).clip(0, 1)
            if "lo" not in q: k = q["phu"] > .5; q["phu"] = np.where(nd.binary_fill_holes(k) & ~k, 1, q["phu"])      # lớp Màu phẳng phải kín, không thì đổ xô bị sót
        if "tranh" in q or not q.get("to"):
            T = 1 - (1 - q["net"]) * (1 - q["chi_tiet"]); sang = g[..., :3] @ (.3, .59, .11); v = (z & ~bd & (q["phu"] > .3) & (kin | trong_suot) & (T < .8)) if "tranh" in q else thay & (q["phu"] > .98) & (T < .3) & (~q["sat"] | ~dv.gan(che, 5) & (sang > .6 * (q["mau"] @ (.3, .59, .11)))); q["mau"] = np.where(v[..., None], np.clip((g[..., :3] - q["muc"] * T[..., None]) / np.maximum(1 - T, .2)[..., None], 0, 255), q["mau"]) if not q.get("in_vai") else q["mau"]
        if "mat" in q: net_mat(q, che, co)
        k = q["phu"][..., None]; r = r * (1 - k) + np.dstack([q["mau"], np.full(a.shape[:2], 255.)]) * k
        for e in (q["chi_tiet"], q["net"]): r = r * (1 - e[..., None]) + muc * e[..., None]


def net_mat(q, che, co):
    """Mắt, mày, mũi, miệng, tai: gỡ khỏi da thành lớp màu riêng, da bên dưới vẽ bù sạch. Gộp lại vẫn đúng tranh gốc."""
    vien = q["net"] > .05; vung = {k: (dv.ve(co, dv.cong(P)) > .5) & ~vien & ~dv.gan(che, 1) & (q["phu"] > .98) for k, P in q["mat"].items()}; ca = np.any(list(vung.values()), 0); yy, xx = np.nonzero(q["phu"] > 0); o = np.s_[yy.min():yy.max() + 1, xx.min():xx.max() + 1]
    e = q["chi_tiet"][..., None]; dich = q["mau"] * (1 - e) + q["muc"] * e; T = 1 - (1 - q["net"]) * (1 - q["chi_tiet"]); biet = (q["phu"] > .98) & ~dv.gan(ca, 1) & ~dv.gan(T > .1, 2) & ~dv.gan(che, 2)
    da = q["mau"].copy(); da[o] = dv.lap(q["mau"][o], biet[o], (7, 7, 0)); da = np.where(ca[..., None], da, q["mau"]); lech = np.where(dich > da, (dich - da) / np.maximum(255 - da, 1), (da - dich) / np.maximum(da, 1)).max(2); al = np.clip(lech * 2.2, 0, 1) * (lech > .025)
    mau = np.clip((dich - (1 - al[..., None]) * da) / np.maximum(al, .02)[..., None], 0, 255); q["rieng"] = {k: (mau, al * v) for k, v in vung.items()}; q["mau"] = da; q["chi_tiet"] = np.where(ca, 0, q["chi_tiet"])


def sot(m, gan):
    """Bỏ vụn nét của vật nằm trên còn dính lại sát mép bị che."""
    l, n = nd.label(m > .12, np.ones((3, 3))); b = np.bincount(l.ravel(), gan.ravel(), n + 1) / np.maximum(np.bincount(l.ravel(), minlength=n + 1), 1) > .45; b[0] = False; return np.where(dv.gan(b[l], 1), 0, m)


def duong_chi(co, P):
    """Đường chỉ khâu nét đứt nối tiếp vào chỗ khuất."""
    P = np.array(P); s = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; m = np.zeros(co[::-1], "f4")
    for a in np.arange(0, s[-1] - 8, 13 * K):
        t = np.linspace(a, min(a + 8.5 * K, s[-1]), 12); v = np.stack([np.interp(t, s, P[:, 0]), np.interp(t, s, P[:, 1])], 1); m = np.maximum(m, dv.ve(co, np.r_[v, v[::-1]], 1.5 * K))
    return m * .5


def bong_sang(q):
    """Lớp Bóng (Multiply) và Sáng (Screen) để đổ sang màu nào cũng sạch: kênh màu phẳng gần 0 hay gần 255 chỉ toàn hạt nhiễu, nên lấy theo các kênh còn lại."""
    F, mau = dv.phang(q), np.round(q["mau"]); lum = (.3, .59, .11); xam = (mau @ lum / max(F @ lum, 1))[..., None]; w = np.clip((F - 20) / 90, 0, 1); bong = np.round(np.clip(w * mau / np.maximum(F, 1) + (1 - w) * xam, 0, 1) * 255); d = np.round(F * bong / 255)
    t = np.clip((mau - d) / np.maximum(255 - d, 1), 0, 1); w = np.clip((255 - d) / 70, 0, 1); it = np.where(w < .99, 1, t).min(2, keepdims=True); it = np.where((w < .99).all(2, keepdims=True), 0, it); return bong, np.round(255 * (w * t + (1 - w) * it))


def nhom(q):
    """Nhóm lớp của một bộ phận cho file_ve.ghi, thêm lớp ẩn Nét khớp ở mép khớp nối để bật lên khi dời hẳn bộ phận ra."""
    n = dv.nhom(q, 0); k = q.get("khop"); tim = {c["ten"]: c for c in q.get("con", ())}; n["con"] = [nhom(tim[c["ten"]]) if c["ten"] in tim else c for c in n["con"]]; them = []
    bong, sang = bong_sang(q)
    for c in n["con"]:
        if c["ten"] in ("Bóng", "Sáng") and "anh" in c and "mat" not in q: x, y = c["x"], c["y"]; o = np.s_[y:y + c["anh"].height, x:x + c["anh"].width]; c["anh"] = Image.fromarray(np.dstack([(bong if c["ten"] == "Bóng" else sang)[o], np.asarray(c["anh"])[..., 3]]).astype("uint8"))
    if k is not None and (k > .5).sum() > 60: them.append(dict(ten="Nét khớp", hien=False, anh=dv.lop(q["muc"], k)))
    them += [dict(ten=t, anh=dv.lop(m, v)) for t, (m, v) in q.get("rieng", {}).items()]
    for c in them: b = c["anh"].getbbox(alpha_only=True); c.update(anh=c["anh"].crop(b), x=b[0], y=b[1])
    n["con"][len(tim):len(tim)] = them; return n
