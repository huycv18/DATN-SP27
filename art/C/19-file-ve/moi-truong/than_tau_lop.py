"""ART-66: file vẽ nhiều lớp của một thân xác tàu, VL-xac-tau-a. Hình học lấy từ code game (than_ops.mjs), nên khớp Demo từng nét.
python -B -X utf8 than_tau_lop.py          dựng VL-xac-tau-a.psd, .pcraft và ảnh soi
python -B -X utf8 than_tau_lop.py xuat [file .pcraft]   xuất nhóm Ô lát ra xuat/<tên file Demo>.webp, bỏ trống là bản ở đây"""
import json, subprocess, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import distance_transform_edt, map_coordinates
D = Path(__file__).resolve().parent; GOC = D.parents[3]; ANH = GOC / "projects/game-moi/greybox-web/anh"
sys.path[:0] = [str(GOC / "art/tools/file-ve"), str(GOC / "art/C/17-demo-web")]
import file_ve as FV, xuat as X
TEN, MA = "moi-truong/VL-xac-tau-a", "XAC-LE-026"; K, SS = 2, 3      # K: vẽ gấp đôi 108 px mỗi u. SS: vẽ to thêm 3 lần rồi thu cho mép mịn
LAT = ("VL-xac_top_a", "VL-xac_top_b", "VL-xac_side_a", "VL-xac_side_b"); DAN = ("VL-dan_tam-va", "VL-dan_luoi-thong-gio", "VL-dan_vet-nut", "VL-dan_thung", "VL-dan_vach-son")
webp = lambda t: Image.open(ANH / f"{t}.webp"); MUC_LAT = X.MUC * .72; u8 = lambda a: np.uint8(np.clip(np.round(a), 0, 255))

# ---------------------------------------------------------------- ô lát: tách màu phẳng, hạt giấy, dấu
def phong(n):
    """Phóng hạt giấy gấp đôi bằng phổ, giữ liền mạch hai chiều. Thu lại một nửa thì ra đúng hạt cũ."""
    h, w = n.shape; f = np.fft.fftshift(np.fft.fft2(n)); g = np.zeros((2 * h, 2 * w), complex); g[h // 2:h // 2 + h, w // 2:w // 2 + w] = f; py, px = np.fft.fftfreq(2 * h)[:, None], np.fft.fftfreq(2 * w)[None]
    return np.fft.ifft2(np.fft.ifftshift(g) * np.exp(-1j * np.pi * (py + px)) / np.maximum(np.cos(np.pi * py) * np.cos(np.pi * px), .3)).real * 4      # bù phần mờ do phép thu trung bình 2 x 2
def lat(t):
    """Trả (màu phẳng, hạt gấp đôi, độ đậm của dấu gấp đôi)."""
    a = np.asarray(webp(t[:-1] + "a").convert("RGB")).astype(float); m = np.round(a.mean((0, 1))); n = phong((a / a.mean((0, 1))).mean(2) - 1); giu = X.nhieu, X.HE_SO, X.TONG
    X.nhieu, X.HE_SO, X.TONG = lambda w, h, *_: np.zeros((h, w)), 2, {"den": np.zeros(3), "trang": np.full(3, 255.)}
    d = [np.asarray(X.vat_lieu(k, "top" if "top" in t else "side", t[-1])).astype(float) for k in ("trang", "den")]; X.nhieu, X.HE_SO, X.TONG = giu; d = 1 - (d[0] - d[1]).mean(2) / (255 if "top" in t else 255 * np.mean((.95, .92, 1)))
    return m, n, np.clip(d, 0, 1) if t[-1] == "b" else np.zeros(n.shape)
def mieng(t):
    """Miếng dán vẽ lại ở cỡ to: (nét, màu phẳng), mỗi thứ một ảnh RGBA 432 px mỗi u, mỗi mảng đúng một màu."""
    giu = X.HE_SO; X.HE_SO = 8
    if not _dan: _dan.update({f"VL-dan_{k}": v for k, v in X.dan_noc().items()})
    X.HE_SO = giu; a = np.asarray(_dan[t]).astype(int); c = a[..., :3]; dac = a[..., 3] > 127; q, so = np.unique(c[a[..., 3] == 255], axis=0, return_counts=True); bang = [m for m in q[np.argsort(-so)] if so.sum()][:0]
    for m in q[np.argsort(-so)]:      # các màu gốc của miếng, bỏ màu pha ở mép
        if len(bang) < 4 and all(np.abs(m - b).max() > 14 for b in bang) and (c == m).all(2).sum() > 400: bang.append(m)
    bang = np.array(bang); gan = np.abs(c[:, :, None] - bang).sum(3).argmin(2); muc = int(np.abs(bang - u8(MUC_LAT)).sum(1).argmin()); co_net = np.abs(bang[muc] - u8(MUC_LAT)).max() < 6; net = dac & (gan == muc) & co_net; to = dac & ~net
    j = distance_transform_edt(~to, return_distances=False, return_indices=True) if to.any() else None; phang = bang[gan][j[0], j[1]] if to.any() else np.zeros_like(c); ra = lambda rgb, al: Image.fromarray(np.dstack([u8(rgb), np.uint8(al) * 255])).resize((a.shape[1] // 2, a.shape[0] // 2), Image.BOX)
    return ra(np.broadcast_to(u8(MUC_LAT), c.shape), net), ra(phang, dac if to.any() else to)
_dan = {}

# ---------------------------------------------------------------- vẽ mảng và nét
class Khung:
    """Khổ vẽ của thân. Điểm vào là px màn cơ sở (108 px mỗi u), ra là px của file."""
    def __init__(s, q):
        p = np.array([c for l in q["lang"] for e in l["canh"] for k in ("san", "mep", "noc") for c in e[k]]); le = 24; s.x0, s.y0 = p.min(0) - le / K; x1, y1 = p.max(0) + le / K; s.co = (int(np.ceil((x1 - s.x0) * K / 2)) * 2, int(np.ceil((y1 - s.y0) * K / 2)) * 2)
    def q(s, p, k=1): return [((x - s.x0) * K * k, (y - s.y0) * K * k) for x, y in p]
    def mang(s, ds, no=0):
        """Độ phủ của hợp các đa giác, no px ra ngoài để chui dưới nét, không hở mép."""
        l = Image.new("L", (s.co[0] * SS, s.co[1] * SS)); d = ImageDraw.Draw(l)
        for p in ds: p = s.q(p, SS); d.polygon(p, fill=255); no and d.line(p + p[:2], fill=255, width=round(2 * no * SS), joint="curve")
        return np.asarray(l.reduce(SS))
    def net(s, ds):
        """ds: (điểm a, điểm b, dày px cơ sở, đứt hay không)."""
        l = Image.new("L", (s.co[0] * SS, s.co[1] * SS)); d = ImageDraw.Draw(l)
        for a, b, day, dut in ds:
            a, b = np.array(s.q((a, b), SS)); L = np.hypot(*(b - a)); r = day * K * SS / 2
            if L < 1e-6: continue
            u = (b - a) / L; v = np.array((-u[1], u[0])) * r
            for t in np.arange(0, L, 54 * K * SS) if dut else [0]: e = min(L, t + .42 * 108 * K * SS) if dut else L; d.polygon([tuple(a + u * z + w) for z, w in ((t, v), (e, v), (e, -v), (t, -v))], fill=255)
            if not dut: [d.ellipse((*(c - r), *(c + r)), fill=255) for c in (a, b)]
        return np.asarray(l.reduce(SS))
    def luoi(s, m):
        """Tọa độ texture (108 px mỗi u) của từng px theo ma trận canvas m."""
        A = np.array([[m["a"], m["c"]], [m["b"], m["d"]]]); I = np.linalg.inv(A); X_, Y = np.meshgrid((np.arange(s.co[0]) + .5) / K + s.x0 - m["e"], (np.arange(s.co[1]) + .5) / K + s.y0 - m["f"]); return I[0, 0] * X_ + I[0, 1] * Y, I[1, 0] * X_ + I[1, 1] * Y
hat = lambda n, uv: map_coordinates(n, [uv[1] * 2 - .5, uv[0] * 2 - .5], order=1, mode="grid-wrap")      # n là hạt gấp đôi
def lop(ten, mau, al, **k): al = np.asarray(al); return dict(ten=ten, anh=Image.fromarray(np.dstack([np.broadcast_to(u8(mau), (*al.shape, 3)), al])), **k)
def hat_lop(phang, n):
    """Hạt giấy thành hai lớp kẹp: tối nhân (Multiply), sáng cộng (Screen), tính trên màu đang có bên dưới."""
    p = np.asarray(phang, float) / 255; n = n[..., None]; day = np.full(n.shape[:2], 255, "uint8"); return [lop("Sáng: hạt giấy", 255 * np.clip(p * n / np.maximum(1 - p, .02), 0, 1), day, hoa_tron="Screen", kep=True), lop("Bóng: hạt giấy", 255 * np.clip(1 + n, 0, 1), day, hoa_tron="Multiply", kep=True)]


def nhom_o(x, y):
    """Nhóm Ô lát: mỗi file texture một nhóm mang đúng tên file, vẽ gấp đôi. Trả (cây, chỗ của từng ô)."""
    con, cho = [], {}; X0 = x; font = ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", 26); cao = 0
    def dat(t, w, h, lop_):
        nonlocal x, y, cao
        if x + w > X0 + 1800: x, y, cao = X0, y + cao + 60, 0
        cho[t] = (x, y, w, h); con.append(dict(ten=t, con=[dict(l, x=x, y=y) for l in lop_])); x += w + 40; cao = max(cao, h)
    for t in LAT:
        m, n, d = lat(t); h, w = n.shape; day = np.full((h, w), 255, "uint8"); dat(t, w, h, ([lop("Chi tiết: vạch xước, đinh", MUC_LAT, u8(d * 255))] if d.any() else []) + hat_lop(np.broadcast_to(m, (h, w, 3)), n) + [lop("Màu phẳng", m, day)])
    for t in DAN:
        net, phang = (v.resize(tuple(2 * c for c in webp(t).size), Image.BOX) for v in mieng(t)); c = [dict(ten="Nét", anh=net)] * bool(net.getchannel("A").getbbox()) + [dict(ten="Màu phẳng", anh=phang)] * bool(phang.getchannel("A").getbbox()); dat(t, net.width, net.height, c)
    b = Image.new("RGBA", (1840, max(v[1] + v[3] for v in cho.values()) + 60)); d = ImageDraw.Draw(b); y0 = min(v[1] for v in cho.values()) - 40
    for t, (a, e, _, _) in cho.items(): d.text((a - X0, e - y0 - 38), t, font=font, fill=(60, 60, 90, 255))
    return dict(ten="Ô lát (sửa texture ở đây rồi xuất)", con=[dict(ten="Tên ô", anh=b, x=X0, y=y0, khoa=True)] + con), cho

# ---------------------------------------------------------------- thân tàu
def than(q):
    k = Khung(q); F = q["F"]; N, go, mep, bg = F["net"], F["go_vat"], F["dau_gay"]["mep"], F["dau_gay"]["boong"]; MUC = N["rgb"]; V = N["vien"] * 108; noc_m, noc_n, _ = lat("VL-xac_top_a"); ben_m, ben_n, _ = lat("VL-xac_side_a"); boong, th = q["lang"][0], q["lang"][-1]
    # texture vách: cùng ma trận game đã dùng, lấy theo thứ tự các mảng có ảnh mặt bên
    ops = iter([o for o in q["ops"] if o.get("anh") == "side"])
    for l in q["lang"]:
        for e in sorted(l["canh"], key=lambda e: -e["xa"]):
            if e["truoc"]: o = next(ops); e["m"], e["toi"] = o["m"], o["toi"]
    tg = lambda e, a, b: [e[a][0], e[a][1], e[b][1], e[b][0]]; mix = lambda a, b, t: [a[i] + (b[i] - a[i]) * t for i in (0, 1)]; T = lambda e, t: [mix(e["mep"][i], e["noc"][i], t) for i in (0, 1)]
    def vach(ds, ten=""):
        """Lớp của một cụm vách: màu phẳng một màu, bóng mảng mỗi mặt một độ tối, hạt giấy theo texture mặt bên."""
        ds = sorted(ds, key=lambda e: -e["xa"]); al = k.mang([tg(e, "mep", "day") for e in ds], 2); H, W = al.shape; toi, n = np.full((H, W), 255.), np.zeros((H, W))
        for e in ds: m = k.mang([tg(e, "mep", "day")], 3) > 127; toi[m] = 255 * (1 - e["toi"]); n[m] = hat(ben_n, k.luoi(e["m"]))[m]
        b = np.repeat(toi[..., None], 3, 2); s = hat_lop(np.broadcast_to(ben_m, (H, W, 3)) * b / 255, n); return s + [lop("Bóng: mảng", b, np.full((H, W), 255, "uint8"), hoa_tron="Multiply", kep=True), lop("Màu phẳng", ben_m, al)]
    def net_vach(ds): return [s for e in ds for s in [(*e["day"], V, 0)] + [(e["day"][0], e["mep"][0], V, 0)] * e["dau"] + [(e["day"][1], e["mep"][1], V, 0)] * e["cuoi"]]
    net = lambda ds, ten="Nét": lop(ten, MUC, k.net(ds)); truoc = [e for e in th["canh"] if e["truoc"]]; lanh = [e for e in truoc if not e["gay"]]; ra = []; khuat = None
    # miếng dán, trên cùng
    for d in q["dan"]:
        a, u, v = (np.array(d[c]) for c in ("goc", "u", "v")); con = []
        for ten, im in zip(("Nét", "Màu phẳng"), mieng(d["ten"])):
            if not im.getchannel("A").getbbox(): continue
            U_, W_ = (u - a) * K / im.width, (v - a) * K / im.height; o = (a - (k.x0, k.y0)) * K; I = np.linalg.inv(np.array([[U_[0], W_[0]], [U_[1], W_[1]]])); g = [I[0, 0] / SS, I[0, 1] / SS, -(I @ o)[0], I[1, 0] / SS, I[1, 1] / SS, -(I @ o)[1]]
            con.append(dict(ten=ten, anh=im.transform((k.co[0] * SS, k.co[1] * SS), Image.AFFINE, g, Image.BILINEAR).reduce(SS)))
        ra.append(dict(ten={"VL-dan_vach-son": "Miếng dán: vạch sơn", "VL-dan_vet-nut": "Miếng dán: vết nứt", "VL-dan_tam-va": "Miếng dán: tấm vá", "VL-dan_thung": "Miếng dán: lỗ thủng", "VL-dan_luoi-thong-gio": "Miếng dán: lưới thông gió"}[d["ten"]], con=con))
    # nóc
    al = k.mang(th["vong"]); n = hat(noc_n, k.luoi(th["m"])); G = N["ghep"] * 108 * .62; dem = lambda e: V * (1 if e["gay"] or not e["truoc"] else .8)
    ra.append(dict(ten="Nóc", con=[net([(*e["noc"], dem(e), not e["gay"] and e["truoc"]) for e in th["canh"]], "Nét: viền nóc"), net([(*g["noc"], G, 1) for g in q["ghep"]], "Chi tiết: đường ghép tấm"), *hat_lop(np.broadcast_to(noc_m, (*al.shape, 3)), n), lop("Màu phẳng", noc_m, al)]))
    # mép gãy hai lớp vỏ kẹp lõi, mỗi đầu một nhóm
    for ben, ten in ((0, "Đầu gãy gần"), (1, "Đầu gãy xa")):
        ds = [e for e in th["canh"] if e["gay"] and e["dauNao"] == ben]; t0, t1 = mep["vach_ngan"]
        if not ds: continue
        vo, loi = k.mang([tg(e, "mep", "noc") for e in ds], 1), k.mang([[*T(e, t0), *T(e, t1)[::-1]] for e in ds]); mau = np.where(loi[..., None] > 127, mep["loi_rgb"], mep["vo_rgb"]); tr = [e for e in ds if e["truoc"]]
        ra.append(dict(ten=ten, con=[net([(*T(e, t), V, 0) for e in ds for t in (t0, t1, 0)] + [(e["mep"][0], e["noc"][0], V, 0) for e in ds if e["dau"]] + [(e["mep"][0], e["noc"][0], V * .8, 1) for e in th["canh"] if not e["gay"] and e["dau"] and any(np.hypot(*np.subtract(g["noc"][1], e["noc"][0])) < .5 for g in ds)], "Nét: mép gãy"), lop("Màu phẳng: vỏ và lõi", mau, vo)] + ([dict(ten="Vách gãy", con=[net(net_vach(tr))] + vach(tr))] if tr and not ben else [])))
        if tr and ben: khuat = dict(ten="Đầu gãy xa: vách bị gờ che", con=[net(net_vach(tr))] + vach(tr))
    # gờ vát
    ds = [e for e in th["canh"] if not e["gay"]]; al = k.mang([tg(e, "mep", "noc") for e in ds], 2); b = np.full((*al.shape, 3), 255.)
    for e in ds: b[k.mang([tg(e, "mep", "noc")], 3) > 127] = 255 * (np.array(go["trai"]) + (np.array(go["phai"]) - go["trai"]) * e["phai"])
    vs = go["vet_sang"]; p = noc_m / 255 * b / 255; sang = k.mang([[*T(e, vs["tu"]), *T(e, vs["den"])[::-1]] for e in ds])
    ra.append(dict(ten="Gờ vát", con=[net([(*e["mep"], dem(e), e["truoc"]) for e in ds] + [(e["mep"][0], e["noc"][0], V * .8, 1) for e in ds if e["dau"]]), lop("Sáng: vệt mép", 255 * np.clip(p * (vs["nhan"] - 1) / (1 - p), 0, 1), sang, hoa_tron="Screen", kep=True), lop("Bóng: mảng", b, np.full(al.shape, 255, "uint8"), hoa_tron="Multiply", kep=True), lop("Màu phẳng", noc_m, al)]))
    # vách, đường ghép chạy từ nóc xuống
    for ten, loc in (("Vách trái", lambda e: e["phai"] < .5), ("Vách phải", lambda e: e["phai"] >= .5)):
        ds = [e for e in lanh if loc(e)]
        if ds: ra.append(dict(ten=ten, con=[net(net_vach(ds))] + vach(ds)))
    if khuat: ra.append(khuat)
    gh = [s for g in q["ghep"] for a, b_, c in g["xuong"] for s in ((a, b_, G, 1), (b_, c, G, 1))]
    if gh: ra.insert(next(i for i, r in enumerate(ra) if r["ten"] == "Nóc") + 1, dict(ten="Đường ghép trên vách", con=[net(gh)]))
    # lòng thân: phần khuất, chỉ thấy khi tắt hoặc dời nóc, vách
    LO = np.array(mep["loi_rgb"], float); al = k.mang([tg(e, "mep", "day") for e in truoc] + [tg(e, "mep", "noc") for e in th["canh"]] + th["vong"]); sau = [e for e in th["canh"] if not e["truoc"]]; mau = np.broadcast_to(LO * .72, (*al.shape, 3)).copy(); mau[k.mang([tg(e, "mep", "san") for e in sau], 1) > 127] = LO
    ra.append(dict(ten="Lòng thân (phần khuất)", con=[net([(*e["san"], V * .8, 0) for e in th["canh"]] + [(*e["mep"], V * .8, 0) for e in sau] + [(e["san"][0], e["mep"][0], V * .8, 0) for e in sau if e["dau"]]) | {"kep": True}, lop("Màu phẳng", mau, al)]))
    # boong thấp dưới chỗ gãy
    ds = boong["canh"]; tr = [e for e in ds if e["truoc"]]; al = k.mang([tg(e, "mep", "noc") for e in ds] + boong["vong"], 0); trong = k.mang(boong["vong"]); mau = np.where(trong[..., None] > 127, bg["rgb"], bg["mep_rgb"])
    ra.append(dict(ten="Boong thấp", con=[net([s for e in ds for s in ((*e["mep"], V, 0), (*e["noc"], V, 0))] + [(e["mep"][0], e["noc"][0], V, 0) for e in ds if e["dau"]], "Nét: mặt boong"), lop("Màu phẳng: mặt boong", mau, al), dict(ten="Vách boong", con=[net(net_vach(tr))] + vach(tr))]))
    return k, gon(ra)
def goc_game(q, k):
    """Hình phẳng như game vẽ: làm đúng thứ tự các lệnh của than.mjs với texture đang dùng."""
    o = np.zeros((k.co[1], k.co[0], 3)); A = np.zeros(o.shape[:2]); F = q["F"]; tex = {t: np.asarray(webp(f"VL-xac_{t}_a").convert("RGB")).astype(float) for t in ("top", "side")}
    def phu(mau, al):
        nonlocal o, A
        a = al / 255.; m = A + a * (1 - A); o = np.where(m[..., None] > 0, (np.broadcast_to(mau, o.shape) * a[..., None] + o * (A * (1 - a))[..., None]) / np.maximum(m, 1e-6)[..., None], 0); A = m
    for p in q["ops"]:
        if p.get("net"): phu(F["net"]["rgb"], k.net([(*s, p["day"], p["dut"]) for s in p["net"]])); continue
        if p.get("mau"): phu([int(p["mau"][i:i + 2], 16) for i in (1, 3, 5)], k.mang(p["to"])); continue
        u, v = k.luoi(p["m"]); t = tex[p["anh"]]; phu(np.dstack([map_coordinates(t[..., i], [v - .5, u - .5], order=1, mode="grid-wrap") for i in range(3)]) * (1 - max(p["toi"], 0)), k.mang(p["to"]))
    for d in q["dan"]:
        a, u, v = (np.array(d[c]) for c in ("goc", "u", "v")); im = webp(d["ten"]).convert("RGBA"); U_, W_ = (u - a) * K / im.width, (v - a) * K / im.height; z = (a - (k.x0, k.y0)) * K; I = np.linalg.inv(np.array([[U_[0], W_[0]], [U_[1], W_[1]]])); g = np.asarray(im.transform(k.co, Image.AFFINE, [I[0, 0], I[0, 1], -(I @ z)[0], I[1, 0], I[1, 1], -(I @ z)[1]], Image.BILINEAR)).astype(float); phu(g[..., :3], g[..., 3])
    return Image.fromarray(np.dstack([u8(o), u8(A * 255)]))

def gon(cay):
    """Cắt lớp kẹp vừa khung của lớp nền bên dưới, cho file nhẹ và PhotoCraft mở ít bộ nhớ."""
    nen_ = None
    for m in reversed(cay):
        if "con" in m: gon(m["con"]); continue
        if not m.get("kep"): nen_ = m; continue
        b = nen_["anh"].getchannel("A").getbbox(); a = np.asarray(m["anh"]).copy(); o = np.zeros(a.shape[:2], bool); o[b[1]:b[3], b[0]:b[2]] = True; a[~o] = 0; m["anh"] = Image.fromarray(a)
    return cay
def lay(): return json.loads(subprocess.run(["node", "than_ops.mjs", MA], cwd=D, capture_output=True, check=True, env={**__import__("os").environ, "NEN": json.dumps([float(v) for v in np.asarray(webp("VL-xac_top_a").convert("RGB")).mean((0, 1)).round()])}).stdout)
def ghi_chu(q, k, cao):
    """Lớp ghi chú, để tắt: mã, cỡ, chân va chạm, điểm neo, màu, cách dùng file."""
    im = Image.new("RGBA", (k.co[0], cao)); d = ImageDraw.Draw(im); f = lambda n: ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", n); chan = [e["san"][0] for e in q["lang"][0]["canh"]]; p = k.q(chan); d.line(p + p[:1], fill=(255, 0, 160, 255), width=5); (x, y), = k.q([q["tam"]]); [d.line((x - a, y - b, x + a, y + b), fill=(255, 0, 160, 255), width=5) for a, b in ((30, 0), (0, 30))]
    m = {t: lat(f"VL-xac_{t}_a")[0].astype(int) for t in ("top", "side")}; F = q["F"]; ma = lambda c: "#%02X%02X%02X" % tuple(int(v) for v in c); t = [f"VL-xac-tau-a, thân {q['ma']} trong map bản web", f"Dài {q['w']} u, rộng {q['d']} u, cao {q['h']} u. File vẽ 216 px mỗi u, gấp đôi Demo", "Đường hồng: chân va chạm. Dấu cộng: tâm chân", "Không có bóng dưới đất: vật lơ lửng, game tự đổ bóng", f"Nét {ma(F['net']['rgb'])}, dày {F['net']['vien']} u. Nóc và gờ {ma(m['top'])}, vách {ma(m['side'])}", f"Vỏ gãy {ma(F['dau_gay']['mep']['vo_rgb'])}, lõi {ma(F['dau_gay']['mep']['loi_rgb'])}, mặt boong {ma(F['dau_gay']['boong']['rgb'])}", "Game dựng thân từ Ô lát. Sửa Ô lát rồi chạy: than_tau_lop.py xuat", "Vẽ chạm mép ô lát thì mép đối diện phải nối khớp"]
    [d.text((k.co[0] - 1330, 30 + 48 * i), v, font=f(34 if i else 44), fill=(255, 0, 160, 255)) for i, v in enumerate(t)]; return dict(ten="Ghi chú", anh=im, hien=False)
def tai_lieu():
    q = lay(); k, than_ = than(q); o_lat, cho = nhom_o(k.co[0] + 60, 80); w, h = k.co[0] + 60 + 1860, max(k.co[1], max(y + b for _, y, _, b in cho.values()) + 60); goc = goc_game(q, k)
    return k, (w, h), goc, cho, [ghi_chu(q, k, h), dict(ten="Thân xác tàu", con=than_), o_lat, dict(ten="Hình gốc trong Demo", anh=goc, khoa=True, hien=False)]
def xuat(file=None):
    """Xuất Ô lát từ .pcraft đang có, hoặc từ file Lead đã sửa trong file-craft/PhotoCraft, thành đúng tên, đúng cỡ file Demo, ra xuat/."""
    cho = json.loads((D / "o-lat.json").read_text("utf8")); im = FV.gop(file or FV.RA / f"{TEN}.pcraft"); (D / "xuat").mkdir(exist_ok=True)
    for t, (x, y, w, h) in cho.items():
        a = im.crop((x, y, x + w, y + h)).reduce(2); cu = webp(t).convert("RGBA"); assert a.size == cu.size, (t, a.size, cu.size); a = a.convert("RGB") if t in LAT else a; a.save(D / f"xuat/{t}.webp", lossless=True, method=6, exact=True); l = FV.lech(a, cu); v = np.asarray(a.convert("L")).astype(float)
        mach = max(np.abs(v[:, 0] - v[:, -1]).mean() / max(np.abs(np.diff(v, axis=1)).mean(), .1), np.abs(v[0] - v[-1]).mean() / max(np.abs(np.diff(v, axis=0)).mean(), .1)) if t in LAT else 0; print(f"{t}.webp {a.size}: so với Demo lệch trung bình {l.mean():.2f}, lớn nhất {l.max():.0f}" + (f", mạch lát {mach:.2f}" + (" LỘ MẠCH, xem lại mép" if mach > 1.5 else "") if t in LAT else ""))
def soi(k, goc):
    """Ảnh soi: bốn thao tác đều do PhotoCraft làm trên file thật."""
    f = FV.RA / f"{TEN}.pcraft"; g = "Thân xác tàu/"; cat_ = lambda im: im.crop((0, 0, *k.co)); o = Image.new("RGB", (1920, 1840), (18, 18, 54)); d = ImageDraw.Draw(o); font = ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf", 26); (x, y), = k.q([lay()["tam"]]); noc = (int(x), int(y - 2.4 * .7071 * 216)); l = [(e["mep"][0], e["day"][1]) for e in lay()["lang"][-1]["canh"] if e["truoc"] and not e["gay"] and e["phai"] < .5][1]; vt = tuple(int(v) for v in np.mean(k.q(l), 0))
    for i, (ten, im) in enumerate((("Gộp mọi lớp", cat_(FV.gop(f))), ("Ẩn nóc, gờ và miếng dán: thấy lòng thân, không thủng", cat_(FV.thu(f, *[("tat", g + t) for t in ("Nóc", "Gờ vát", "Miếng dán: vạch sơn", "Miếng dán: vết nứt")]))), ("Đổ xô đổi màu nóc và vách trái", cat_(FV.thu(f, ("mau", g + "Nóc/Màu phẳng", noc, "#8a6f5c"), ("mau", g + "Vách trái/Màu phẳng", vt, "#6a7f8c")))), ("Dời đầu gãy gần lên trên, dời vết nứt sang trái", cat_(FV.thu(f, ("doi", g + "Đầu gãy gần", 0, -150), ("doi", g + "Miếng dán: vết nứt", -260, -160)))))):
        im = im.resize((940, round(k.co[1] * 940 / k.co[0])), Image.LANCZOS); X_, Y = 10 + i % 2 * 960, 50 + i // 2 * 910; o.paste(im, (X_, Y), im); d.text((X_ + 8, Y - 40), ten, font=font, fill=(243, 239, 230))
    o.save(D / "VL-xac-tau-a-soi.png")
    ds = [m["name"] for t in json.loads(FV.cli("info", f))["layers"] if t["name"] == "Thân xác tàu" for m in t["children"]]; o = Image.new("RGB", (1920, 40 + 470 * -(-(len(ds) + 1) // 4)), (222, 220, 228)); d = ImageDraw.Draw(o); font = ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf", 20)
    for i, t in enumerate(ds + ["Ô lát"]):
        im = cat_(FV.thu(f, *[("tat", g + v) for v in ds if v != t])) if t in ds else FV.thu(f).crop((k.co[0], 0, k.co[0] + 1920, k.co[1])); im.thumbnail((460, 410), Image.LANCZOS); X_, Y = 14 + i % 4 * 478, 40 + i // 4 * 470; o.paste(im, (X_, Y + 26), im); d.text((X_, Y - 8), t, font=font, fill=(30, 35, 69))
    o.save(D / "VL-xac-tau-a-bo-phan.png")
if __name__ == "__main__":
    if sys.argv[1:2] == ["xuat"]: xuat(*sys.argv[2:3]); sys.exit()
    if sys.argv[1:] == ["soi"]: soi(Khung(lay()), None); sys.exit()
    k, co, goc, cho, cay = tai_lieu(); print("khổ", co, "thân", k.co); FV.ghi(TEN, co, cay); (D / "o-lat.json").write_text(json.dumps(cho), "utf8")
    for duoi in (".psd", ".pcraft"): l = FV.lech(FV.gop(FV.RA / f"{TEN}{duoi}").crop((0, 0, *k.co)), goc); print(f"  thân, {duoi}: lệch lớn nhất {l.max():.0f} mức, trung bình {l.mean():.3f}, {(l > 6).mean() * 100:.2f}% điểm lệch quá 6")
    xuat(); soi(k, goc)
