"""Oxygen Cache (ENV-27): dựng khối 3D nhỏ bằng code, chiếu đúng camera 45, 45, ra kit/oxygen-cache-con.png và kit/oxygen-cache-da-dung.png, rồi ghép tờ oxygen-cache.png.
python -X utf8 cache.py [kit to], bỏ trống là cả hai. Trục khối: a sang phải màn hình, b về phía người xem, h lên cao, đơn vị u."""
import json, sys
import numpy as np
from math import cos, sin, pi, radians as rad
from PIL import Image, ImageDraw
from scipy.ndimage import distance_transform_edt, gaussian_filter
import ghep as G
import xac
from ghep import D, V2, R, F, TROI, MUC, CAM, chu

U, S = 330, 2      # cùng px mỗi u với phao Recovery Corridor, vẽ to 2 lần rồi thu
NET = .0135      # viền mực, khớp cửa khí Ember Mooring (0,014 u). Phao Recovery Corridor mảnh hơn, 0,006 u
HAT = (.029, .0145)      # biên độ hạt mặt tối, mặt sáng, chỉnh cho khớp kit/corridor-phao.png
MUC_ = np.array((29, 32, 69), float)
# ba tông mỗi chất: sáng, vừa, tối. Trắng ngà và lam lấy từ hình CON-101
CHAT = {"than": ((229, 221, 212), (190, 183, 198), (138, 133, 168)), "de": ((176, 176, 194), (134, 136, 168), (96, 98, 138)), "van": ((132, 184, 200), (98, 146, 170), (66, 100, 134)),
        "mat": ((238, 234, 226), (238, 234, 226), (205, 200, 208)), "lo": ((40, 42, 74),) * 3}
OXY, OXY_SANG, DEN_TAT = (112, 184, 208), (196, 236, 248), (70, 74, 106)      # đèn cùng sắc lam CON-101 (đo được 112, 176, 192), tắt là lam xám tối

v3 = lambda *c: np.array(c, float)
RA, TOI, LEN = v3(1, 0, 0), v3(0, R, R), v3(0, -R, R)      # phải màn hình, về phía mắt, lên màn hình
def huong(a, b):
    """Trục đĩa nghiêng: a là góc trên màn hình, b là phần quay về phía mắt (1 là thấy tròn)."""
    return (RA * cos(rad(a)) + LEN * sin(rad(a))) * (1 - b * b) ** .5 + TOI * b
def tru(p, c, n, r, d, bo=.012):
    """Trụ tròn tâm c, trục n, bán kính r, nửa dài d, bo cạnh."""
    q = p - c; t = q @ n; x = np.linalg.norm(q - t[:, None] * n, axis=1) - r + bo; y = np.abs(t) - d + bo
    return np.minimum(np.maximum(x, y), 0) + np.hypot(np.maximum(x, 0), np.maximum(y, 0)) - bo
def vanh(p, c, n, r, o): q = p - c; t = q @ n; return np.hypot(np.linalg.norm(q - t[:, None] * n, axis=1) - r, t) - o
def thanh(p, a, b, r): q, d = p - a, b - a; t = np.clip(q @ d / (d @ d), 0, 1); return np.linalg.norm(q - t[:, None] * d, axis=1) - r

Z = v3(0, 0, 1); BK, G_DH, G_DEN = .355, rad(-27), rad(36)      # bán kính thân, góc đặt đồng hồ và dải đèn quanh thân
N_DH = v3(sin(G_DH), cos(G_DH), 0)
def van(p, c, n, chan):
    """Tay quay: vành, ba nan, moay ơ, trục dài chan về phía dưới."""
    e = np.cross(n, RA); e /= np.linalg.norm(e); f = np.cross(n, e); o = [vanh(p, c, n, .185, .036)]
    o += [thanh(p, c, c + (e * cos(g) + f * sin(g)) * .185, .023) for g in np.array((90, 210, 330)) * pi / 180]
    return np.min(o + [tru(p, c, n, .062, .04)], 0), thanh(p, c, c - n * chan, .038)
def khoi(p, dung, do_bong=False):
    """Các khối: (tên, chất, khoảng cách). do_bong: vành van coi như đĩa đặc, để bóng đổ là một mảng gọn."""
    o = [("de", "de", tru(p, v3(0, 0, .055), Z, .395, .055, .025)), ("than", "than", tru(p, v3(0, 0, .37), Z, BK, .33, .13)), ("co", "de", tru(p, v3(0, 0, .72), Z, .125, .055)),
         ("dh", "de", tru(p, N_DH * .305 + Z * .37, N_DH, .165, .062, .014)), ("mat", "mat", tru(p, N_DH * .32 + Z * .37, N_DH, .128, .051, .002))]
    if dung:      # van bật khỏi cổ, còn dính một tay bản lề, cổ bình hở lỗ
        n = huong(30, .42); c = v3(.205, -.13, .818); a, b = van(p, c, n, .13)
        o += [("van", "van", a), ("truc", "de", b), ("tay", "de", thanh(p, v3(.1, .02, .72), c - n * .12, .026)), ("lo", "lo", tru(p, v3(0, 0, .775), Z, .078, .004, .001))]
    else: a, b = van(p, v3(0, 0, .945), Z, .2); o += [("van", "van", a), ("truc", "de", b)]
    if do_bong: o = [q if q[0] != "van" else ("van", "van", tru(p, c if dung else v3(0, 0, .945), n if dung else Z, .22, .03)) for q in o]
    return o

def ve(dung, U=U):
    k = U * S; w, h = round(.92 * k), round(1.40 * k); nx, ny = w / 2, h - (.4 * R + .03) * k; X, Y = np.meshgrid((np.arange(w) + .5 - nx) / k, (ny - np.arange(h) - .5) / k); n = w * h
    p = X.ravel()[:, None] * RA + Y.ravel()[:, None] * LEN + TOI * 1.6; song = np.ones(n, bool)      # tia đi theo -TOI
    for _ in range(260):
        i = np.flatnonzero(song); d = np.min([q[2] for q in khoi(p[i], dung)], 0); p[i] -= np.outer(np.maximum(d, 2e-4), TOI); song[i] = (d > 4e-4) & (p[i] @ TOI > -1.6)
    c = khoi(p, dung); ds = np.array([q[2] for q in c]); lo = np.where(ds.min(0) < 3e-3, ds.argmin(0), -1); trong = lo < 0; ten = [q[0] for q in c]
    e = 1e-3; f = lambda q: np.min([o[2] for o in khoi(q, dung)], 0); N = np.stack([f(p + e * a) - f(p - e * a) for a in np.eye(3)], 1); N /= np.linalg.norm(N, axis=1)[:, None] + 1e-9
    # bóng cứng: nóc sáng nhất, bên trái sáng hơn bên phải như vỏ Cinder
    L = v3(-.60, .30, .74); sang = N @ (L / np.linalg.norm(L)); q = p + N * .012; t = np.full(n, .012); che = np.zeros(n, bool)
    for _ in range(26): d = np.min([o[2] for o in khoi(q + np.outer(t, L / np.linalg.norm(L)), dung, True) if o[0] != "truc"], 0); che |= d < 1e-3; t += np.maximum(d, .008)
    bac = np.where(sang > .56, 0, np.where(sang > .02, 1, 2)); bac = np.where(che & (bac < 2), bac + 1, bac); mau = np.zeros((n, 3))
    for i, o in enumerate(c): m = lo == i; mau[m] = np.array(CHAT[o[1]], float)[bac[m]]
    # chi tiết sơn trên thân: dải đèn, đường ghép đứt, vài vạch xước
    goc = np.arctan2(p[:, 0], p[:, 1]); than = lo == ten.index("than"); cung = goc * BK; z = p[:, 2]; muc = np.zeros(n)
    vach = lambda a, b, r: np.hypot(cung - G_DEN * BK, z - np.clip(z, a, b)) - r
    kh, den = vach(.19, .515, .062), vach(.19, .515, .043); mau[than & (kh < 0)] = np.array(CHAT["de"][2]) * .8
    sang_den = np.clip(-den / .043, 0, 1)[:, None]; m = than & (den < 0); mau[m] = (np.array(DEN_TAT) if dung else np.array(OXY) * (1 - np.clip(sang_den * 1.5, 0, 1)) + np.array(OXY_SANG) * np.clip(sang_den * 1.5, 0, 1))[m] if not dung else DEN_TAT
    aa = lambda d, r: np.clip((r - d) * k + .5, 0, 1); net = lambda d, r=NET / 2: aa(np.abs(d), r)
    muc = np.maximum(muc, than * np.maximum(net(kh), net(den, NET * .35)))
    ngoai = than & (kh > .02); dut = lambda s, chu_ky=.075, ho=.017: (np.mod(s, chu_ky) > ho)
    muc = np.maximum(muc, ngoai * (np.abs(goc) < 1.2) * net(z - .6, NET * .36) * dut(cung))
    for a0, z0 in ((-.53, .235), (-.505, .235), (.02, .52), (.045, .52), (.07, .52)): s = np.hypot(cung - a0 - (z - z0) * .5, np.maximum(np.abs(z - z0) - .018, 0)); muc = np.maximum(muc, than * aa(s, .0045))
    # mặt đồng hồ: cung lam là phần còn khí, kim, vạch chia. Không vàng, không đỏ
    mat = (lo == ten.index("mat")) & (p @ N_DH > .365); e1 = v3(cos(G_DH), -sin(G_DH), 0); a = p @ e1; b = z - .37; r = np.hypot(a, b); g = np.degrees(np.arctan2(a, b))      # 0 độ là đỉnh, dương sang phải
    vung = mat & (np.abs(r - .092) < .017) & (np.abs(g) < 125); mau[vung] = (178, 176, 196) if dung else OXY
    for t in (-125, -62, 0, 62, 125): muc = np.maximum(muc, mat * aa(np.hypot(a - np.clip(r, .075, .112) * sin(rad(t)), b - np.clip(r, .075, .112) * cos(rad(t))), .005))
    t = rad(-125 if dung else 105); l = np.clip(a * sin(t) + b * cos(t), -.02, .088); muc = np.maximum(muc, mat * np.maximum(aa(np.hypot(a - l * sin(t), b - l * cos(t)), .0095), aa(r, .021)))
    # nét mực ở ranh khối và chỗ gãy sâu
    I, Q, W_ = lo.reshape(h, w), (p @ TOI).reshape(h, w), trong.reshape(h, w); ranh = np.zeros((h, w), bool)
    for ax in (0, 1):
        s0, s1 = [slice(None)] * 2, [slice(None)] * 2; s0[ax], s1[ax] = slice(1, None), slice(None, -1); s0, s1 = tuple(s0), tuple(s1)
        x = (I[s0] != I[s1]) | (~W_[s0] & ~W_[s1] & (np.abs(Q[s0] - Q[s1]) > .03)); ranh[s0] |= x; ranh[s1] |= x
    trong_net = np.clip(NET * k / 2 + .5 - distance_transform_edt(~ranh), 0, 1); vien = np.clip(NET * 1.25 * k + .5 - distance_transform_edt(np.pad(~W_, 1))[1:-1, 1:-1], 0, 1) * ~W_
    muc = np.maximum(muc.reshape(h, w), np.maximum(trong_net * ~W_, vien)); tuong = (bac > 0) & ~np.isin(lo, [ten.index("mat")])
    # hạt giấy của Cinder ở cỡ mịn như hình phao, biên độ đo trên phao
    H = np.asarray(Image.fromarray(xac.hat(66, (w // S + 1, h // S + 1), (0, 0))).resize((w, h), Image.BICUBIC)); hat = 1 + np.where(tuong, *HAT).reshape(h, w) * H
    if not dung: hat = np.where((than & (den < 0)).reshape(h, w), 1, hat)
    o = mau.reshape(h, w, 3) * hat[..., None]; o = o * (1 - muc[..., None]) + MUC_ * muc[..., None]; al = ~W_
    if W_.any(): j = distance_transform_edt(W_, return_distances=False, return_indices=True); o = o[j[0], j[1]]      # màu tràn ra ngoài mép cho khỏi viền sáng
    im = Image.merge("RGBA", [*Image.fromarray(np.clip(o, 0, 255).astype("uint8")).resize((w // S, h // S), Image.LANCZOS).split(), Image.fromarray((al * 255).astype("uint8")).resize((w // S, h // S), Image.LANCZOS)])
    x0, y0, x1, y1 = im.getchannel("A").point(lambda v: 255 * (v > 8)).getbbox(); q = p[~trong]
    print("đã dùng" if dung else "còn khí", "cỡ ở 108 px mỗi u:", round((x1 - x0) / U * 108), "x", round((y1 - y0) / U * 108), "px, bán kính", round(float(np.hypot(q[:, 0], q[:, 1]).max()), 3), "u, cao", round(float(q[:, 2].max()), 3), "u")
    return im.crop((x0, y0, x1, y1)), [round(nx / S - x0), round(ny / S - y0)]

TEN = {"con": "oxygen-cache-con", "da-dung": "oxygen-cache-da-dung"}
def kit():
    f = D / "kit/kit.json"; j = json.loads(f.read_text("utf8"))
    for t, dung in (("con", False), ("da-dung", True)): im, neo = ve(dung); im.save(D / f"kit/{TEN[t]}.png"); j[TEN[t]] = {"U": U, "neo": neo, "lech_u": 0.0}
    f.write_text(json.dumps(j, ensure_ascii=False, indent=1), "utf8")

def dat(m, t, x, y, den=True, k=1):
    """Đặt Oxygen Cache lên cảnh. Còn khí thì có quầng lam sau dải đèn."""
    if t == "con" and den: G.quang(m, *m.p(x + .12, y - .12, .4), .95 * m.U * k, OXY, 120)
    m.cum(TEN[t], x, y, k=k)
def den_kit(im, mau=(24, 26, 48)): o = Image.new("RGBA", im.size, mau + (255,)); o.putalpha(im.getchannel("A").point(lambda v: 255 * (v > 127))); return o
def to():
    sys.dont_write_bytecode = True; sys.path.insert(0, str(V2 / "cinder-trong")); from vat_buong import buong
    to = Image.new("RGB", (1920, 1080), TROI); d = G.dau(to, "Oxygen Cache", "Chỗ nạp Oxy khẩn cấp, mỗi bình dùng một lần. Bán kính 0,4 u, cao 1 u.", nhan="Ảnh AI, concept, GDM duyệt 2026-12-24")
    # hai trạng thái cỡ lớn
    m = G.May(440, (0, 0), (0, 0), (900, 640)); G.troi(m, 3)
    for t, X in (("con", 225), ("da-dung", 675)):
        im, neo = ve(t != "con", 440); Y = 590
        if t == "con": G.quang(m, X + 75, Y - 280, 230, OXY, 90)
        m.dan(im, X - neo[0], Y - 125 - neo[1])
    to.paste(m.to.convert("RGB"), (40, 110)); d.rectangle((39, 109, 940, 750), outline="#4A4F7C")
    for X, a, b in ((265, "Còn khí", "Đèn sáng, van nằm trên cổ, kim ở mức đầy"), (715, "Đã dùng", "Đèn tắt, van bật nghiêng ra, lộ miệng ống")): chu(d, X, 760, a, 24, True, neo="ma"); chu(d, X, 794, b, 17, mau="#DCD9F2", neo="ma")
    # cỡ thật
    def canh(U, w, h, y): m = G.May(U, (0, 0), (w / 2, h), (w, h)); G.troi(m, U); q = lambda X: ((X - w / 2) / (U * R) / 2 + (h - y) / U, (h - y) / U - (X - w / 2) / (U * R) / 2); return m, q
    def hang(U, w, h, y, X):
        m, q = canh(U, w, h, y); dat(m, "con", *q(X[1])); dat(m, "da-dung", *q(X[2])); G.nhom_nguoi(m, [("viet", *q(X[0]))]); return m.to
    G.khung_o(to, hang(108, 540, 250, 180, (100, 260, 420)), 980, 143, "Cỡ thật 1920x1080: 108 px mỗi u, Việt 108 px"); G.khung_o(to, hang(72, 330, 250, 170, (70, 165, 260)), 1550, 143, "Cỡ thật 1280x720: 72 px mỗi u")
    # so với vật dễ nhầm, cùng 108 px mỗi u
    m, q = canh(108, 900, 300, 262); ch = lambda im, f: im.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS)
    c = G.sat(V2 / "icon-vat-pham/ic_con101_binh_oxy.png"); c = ch(c, 75 / c.width); b = G.sat(V2 / "icon-vat-pham/gp_recall_beacon.png"); b = ch(b, 2 * 108 / b.height); g = buong("linh", 108)[0]; o = {t: Image.open(D / f"kit/{TEN[t]}.png") for t in TEN}; o = {t: ch(i, 108 / U) for t, i in o.items()}
    day = ((c, 90, "Bình Oxy CON-101"), (o["con"], 250, "Còn khí"), (o["da-dung"], 390, "Đã dùng"), (b, 550, "Recall Beacon"), (g, 760, "Buồng ngủ đông còn chạy"))
    G.quang(m, 260, 190, 100, OXY, 110); [m.dan(i, X - i.width / 2, 262 - i.height) for i, X, _ in day]
    for _, X, t in day: chu(ImageDraw.Draw(m.to), X, 270, t, 15, mau="#DCD9F2", neo="ma")
    G.khung_o(to, m.to, 980, 443, "Đặt cạnh vật dễ nhầm, 108 px mỗi u (CON-101 phóng to để so màu)")
    s = Image.new("RGBA", (900, 260), G.GIAY)
    for i, X, _ in day: s.alpha_composite(den_kit(i), (round(X - i.width / 2), 242 - i.height))
    G.khung_o(to, s, 980, 793, "Tô đen, cùng thứ tự")
    # tô đen cỡ lớn của hai trạng thái
    s = Image.new("RGBA", (900, 200), G.GIAY)
    for t, X in (("con", 225), ("da-dung", 675)): i = ch(Image.open(D / f"kit/{TEN[t]}.png"), .46); s.alpha_composite(den_kit(i), (round(X - i.width / 2), 190 - i.height))
    G.khung_o(to, s, 40, 863, "Tô đen hai trạng thái: khác nhau ở van")
    to.save(D / "oxygen-cache.png")

if __name__ == "__main__":
    for k in sys.argv[1:] or ["kit", "to"]: globals()[k]()
