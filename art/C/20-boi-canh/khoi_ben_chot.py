"""ART-68: bản khối đã duyệt (phương án 2), cẩu to 1,5 lần, trạm thấy vỏ và cửa. Ra hình dẫn sạch cho GPT vẽ nét. python -B -X utf8 khoi_ben_chot.py
Góc máy: tâm khung (-1,4; 33,8), nằm giữa khung lúc đứng ở cửa (-5,2; 35,8) và lúc vừa ra cửa (2,6; 34,6)."""
import khoi_ben as K
from khoi_ben import *
CX, CZ = K.CX, K.CZ = -1.4, 33.8; LAM, ONG, MANG = (143, 180, 255), (196, 190, 204), (120, 114, 136)
NGUOI, HANH = (2.2, 34.4), -6
def cum_b():
    a = Cum("B Cẩu dỡ hàng", 210); a.be(4.0, 8.62, 31.05, 32.6); a.ban(4.05, 5.05, 31.35, 32.35); a.thung(4.08, 31.45, .64, .92, .75)
    x, y = 6.1, 31.83; a.hop(x - .97, x + .97, 31.08, 32.58, .16, .75, .9); a.ong((x, y, .75), (x, y, 1.05), .72, .8, 12); a.ong((x, y, 1.05), (x, y, 3.3), .5, 1., 10); a.hop(x - .7, x + .7, y - .62, y + .62, 3.3, 4.05, 1.1); a.hop(x + .7, x + 1.35, y - .45, y + .45, 3.35, 3.95, .7); a.ong((x, y, 4.05), (x, y, 4.65), .16, .9); n = len(a.nen)
    a.ong((x - .3, y, 3.75), (4.55, 32.4, 4.1), .26, 1.1); a.ong((4.55, 32.4, 4.1), (3.2, 33.0, 3.1), .19, 1.1); a.ong((x, y, 4.6), (4.55, 32.4, 4.35), .035, .6); a.ong((3.2, 33.0, 3.1), (3.2, 33.0, 1.9), .035, .5); a.hop(2.95, 3.45, 32.75, 33.25, 1.65, 1.9, 1.2, .3); a.nen = a.nen[:n]
    a.tu(7.5, 31.9, 1.05, .6, 1.5); a.binh(7.75, 31.62, 1.0, .2); a.binh(8.2, 31.62, 1.0, .2); a.day(7.1, 8.58, 31.1, (.45, .55, .5), .28); a.song(7.1, 8.6, 32.5, 1.65, ((7.75, 31.62, 1.1), (8.2, 31.62, 1.1))); return a
def tam(k, cx, cy, r0, r1, a, b, m=1.):
    """Khối tám cạnh, r0 và r1 là khoảng cách từ tâm tới cạnh ở đáy và đỉnh."""
    g = (np.arange(8) + .5) * np.pi / 4; q = 1 / np.cos(np.pi / 8); k.khoi([(cx + r * q * np.cos(t), cy + r * q * np.sin(t), h - 2) for r, h in ((r0, a), (r1, b)) for t in g], [list(range(8)), list(range(8, 16))] + [[i, (i + 1) % 8, 8 + (i + 1) % 8, 8 + i] for i in range(8)], m); xa = HANH - (cx + max(r0, r1)); assert b - 2 <= 1.4 * (HANH - (cx + r1)) + 1e-6 and a - 2 <= 1.4 * xa + 1e-6, (cx, cy, "che hành lang")
def dia(k, c, n, r, mau, day=.03):
    """Đĩa phẳng gắn trên mặt có pháp tuyến n: ô cửa, vành cửa."""
    n = np.array(n, float); n /= np.linalg.norm(n); u = np.cross(n, (0, 0, 1)); u /= np.linalg.norm(u); v = np.cross(u, n); c = np.array(c, float) - (0, 0, 2) + n * day; k.m.append((np.array([c + r * (u * np.cos(t) + v * np.sin(t)) for t in np.linspace(0, 2 * np.pi, 25)[:-1]]), mau))
AM, VIEN, CAM_ = (255, 208, 140), (92, 86, 112), (206, 112, 58)
def tram():
    ds = []
    for cx, cy, cua in ((-10.1, 38.4, True), (-9.95, 28.7, False)):
        k = Cum("Trạm", 236); r = 3.05; tam(k, cx, cy, r, r, -1.4, 2.55); tam(k, cx, cy, r, 1.95, 2.55, 4.5, 1.02); i = len(k.m); tam(k, cx, cy, r + .05, r + .05, 2.2, 2.45); k.m[i:] = [(p, CAM_) for p, _ in k.m[i:]]
        s = 1.1 / 1.95; nx = np.array((0, -1, s)); [dia(k, (cx + d, cy - 2.5, 3.52), nx, .3 + e, m, .02 + .01 * j) for d in (-.55, .55) for j, (e, m) in enumerate(((.09, VIEN), (0, AM)))]      # ô cửa trên vai
        g = np.array((-R, -R)); [dia(k, (cx + g[0] * 2.5 + t * R, cy + g[1] * 2.5 - t * R, 3.52), (*g, s), .3 + e, m, .02 + .01 * j) for t in (-.55, .55) for j, (e, m) in enumerate(((.09, VIEN), (0, AM)))]
        if cua: k.hop(cx - .95, cx + .95, cy - r - .28, cy - r, -1.2, 2.05, .8); [dia(k, (cx, cy - r - .28, .55), (0, -1, 0), q, m, .02 + .01 * j) for j, (q, m) in enumerate(((.86, CAM_), (.76, AM), (.64, (170, 164, 184)), (.1, VIEN)))]; k.hop(cx - 1.1, cx + 1.1, cy - r - 1.3, cy - r - .28, -1.35, -1.2, .7)
        for j in range(3): k.khoi([(cx + .15 + a, cy - 1.1 + j * .75 + b, h - 2) for a, b, h in ((0, 0, 4.62), (1.1, 0, 4.62), (1.1, .62, 4.9), (0, .62, 4.9), (0, 0, 4.55), (1.1, 0, 4.55), (1.1, .62, 4.55), (0, .62, 4.55))], [[0, 1, 2, 3], [0, 3, 7, 4], [0, 1, 5, 4]], .42)      # tấm pin
        if cua: k.ong((cx - .6, cy - 1.0, 4.5), (cx - .6, cy - 1.0, 5.3), .1, .7); dia(k, (cx - .6, cy - 1.0, 5.55), (-.5, -.5, .7), .62, (214, 206, 216)); k.ong((cx - .5, cy + 1.4, 4.5), (cx - .5, cy + 1.4, 6.2), .045, .8)
        ds.append(k)
    return ds
def canh():
    c, n = pa2(); c["B"] = cum_b(); n = [v if v[0] != "vòng" else (v[0], v[1], v[2], [(4.35, 34.55, .02), (5.3, 32.6, .02)] if "LED" in v[2] else [(3.7, 34.1, .03), (4.6, 32.6, .03)]) for v in n]; n = [v for v in n if v[1] != "trạm"] + [("D", "trạm", "máng kín", [(-3.6, 34.6, -.3), (-8.2, 37.1, -.1)]), ("D", "trạm", "ống", [(-3.9, 35.7, .1), (-7.6, 37.8, .2)])]; K.kiem("bến chốt", c, n); assert max(max(k.bac) for m, k in c.items() if m != "B") < max(c["B"].bac) == 4.65; return c, n
MAU_NOI = lambda t: LAM if "LED" in t else MANG if "máng cáp" in t else ONG
def ve(sach=True):
    """sach: hình dẫn cho GPT. Trả ảnh lớp khối trong suốt."""
    c, n = canh(); f, o, vong, _, cu = phu(); noi = []
    for _, _, loai, pq in n:
        if loai != "băng chuyền": k = noi_(loai, *pq); k.m = [(p, tuple(int(v * a / 200) for v, a in zip(MAU_NOI(loai), (max(m) * .5 + 80,) * 3))) for p, m in k.m]; noi.append(k)
    vong.m = [(p, LAM) for p, _ in vong.m]; t = To()
    for k in (f, o, vong, *c.values(), cu, *tram(), *noi):
        for P, m in k.m: t.mat(P, tuple(min(255, max(0, int(v))) for v in m), k is not o, .02 if k in (o, vong) or k in noi else 0)
    m = (t.z > -1e8).astype(np.float32); g = lambda a: a.reshape(H, S, W, S, -1).mean((1, 3)); al = g(m); return Image.fromarray(np.uint8(np.dstack([g(t.a * m[..., None]) / np.maximum(al, 1e-6), al * 255])))
if __name__ == "__main__": ve().save(D / "ben-chot-khoi.png")
