"""Bộ vẽ của Demo web (ART-52): dựng khối 3D bằng hàm khoảng cách, chiếu đúng camera 45, 45 của game, tô ba tông bóng cứng, nét mực và hạt giấy.
Không đọc ảnh nào. Trục khối: a sang phải màn hình, b về phía người xem, h lên cao, đơn vị u. w2(x, z) đổi trục map sang (a, b)."""
import numpy as np
from math import cos, sin, pi, radians as rad
from PIL import Image
from scipy.ndimage import distance_transform_edt, gaussian_filter
R = .5 ** .5; v3 = lambda *c: np.array(c, float); RA, TOI, LEN, Z = v3(1, 0, 0), v3(0, R, R), v3(0, -R, R), v3(0, 0, 1)      # phải màn, về phía mắt, lên màn
MUC = np.array((29, 32, 69), float); SANG = v3(-.60, .30, .74); SANG /= np.linalg.norm(SANG)      # một nguồn sáng từ trên trái, như bộ concept
def w2(x, z, h=0.): return v3(R * (x - z), -R * (x + z), h)

# ---------------------------------------------------------------- khối cơ bản. p: (n, 3)
def bo2(x, y, r): return np.minimum(np.maximum(x, y), 0) + np.hypot(np.maximum(x, 0), np.maximum(y, 0)) - r
def tru(p, c, n, r, d, bo=.012): q = p - c; t = q @ n; return bo2(np.linalg.norm(q - t[:, None] * n, axis=1) - r + bo, np.abs(t) - d + bo, bo)
def vanh(p, c, n, r, o): q = p - c; t = q @ n; return np.hypot(np.linalg.norm(q - t[:, None] * n, axis=1) - r, t) - o
def thanh(p, a, b, r): q, d = p - a, b - a; t = np.clip(q @ d / (d @ d), 0, 1); return np.linalg.norm(q - t[:, None] * d, axis=1) - r
def cau(p, c, r): return np.linalg.norm(p - c, axis=1) - r
def he(n, len_=None):
    """Hệ trục vuông góc có trục thứ ba là n."""
    n = n / np.linalg.norm(n); e = np.cross(Z if len_ is None else len_, n); e = RA if np.linalg.norm(e) < 1e-6 else e / np.linalg.norm(e); return np.stack([e, np.cross(n, e), n])
def xoay(do, n=Z): c, s = cos(rad(do)), sin(rad(do)); K = np.array([[0, -n[2], n[1]], [n[2], 0, -n[0]], [-n[1], n[0], 0]]); return np.eye(3) + s * K + (1 - c) * K @ K
def hop(p, c, nua, T=np.eye(3), bo=.01): q = np.abs((p - c) @ T.T) - np.array(nua) + bo; return np.linalg.norm(np.maximum(q, 0), axis=1) + np.minimum(q.max(1), 0) - bo
def da_giac(x, y, P):
    """Khoảng cách có dấu tới đa giác phẳng."""
    P = np.array(P, float); d = np.full(len(x), 1e9); s = np.ones(len(x))
    for (ax, ay), (bx, by) in zip(P, np.roll(P, -1, 0)):
        ex, ey = bx - ax, by - ay; wx, wy = x - ax, y - ay; t = np.clip((wx * ex + wy * ey) / (ex * ex + ey * ey), 0, 1); d = np.minimum(d, (wx - ex * t) ** 2 + (wy - ey * t) ** 2); c = (y >= ay, y < by, ex * wy > ey * wx); s = np.where((c[0] & c[1] & c[2]) | (~c[0] & ~c[1] & ~c[2]), -s, s)
    return s * np.sqrt(d)
def lang(p, P, h0, h1, c=v3(0, 0, 0), T=np.eye(3), bo=.008): q = (p - c) @ T.T; return bo2(da_giac(q[:, 0], q[:, 1], P) + bo, np.abs(q[:, 2] - (h0 + h1) / 2) - (h1 - h0) / 2 + bo, bo)
def loe(p, a, b, r0, r1, day=0, bo=.01):
    """Ống tròn thẳng hoặc loe từ a tới b. day lớn hơn 0 thì rỗng, thành dày day."""
    d = b - a; L = np.linalg.norm(d); n = d / L; q = p - a; t = q @ n; m = np.linalg.norm(q - t[:, None] * n, axis=1); r = r0 + (r1 - r0) * np.clip(t / L, 0, 1); k = cos(np.arctan2(abs(r1 - r0), L)); o = bo2((m - r) * k + bo, np.abs(t - L / 2) - L / 2 + bo, bo)
    return np.maximum(o, (r - day - m) * k) if day else o
def deu(n, r, xo=0): return [(r * cos(rad(xo + 360 * i / n)), r * sin(rad(xo + 360 * i / n))) for i in range(n)]
def muot(a, b, k): h = np.clip(.5 + .5 * (a - b) / k, 0, 1); return a * h + b * (1 - h) + k * h * (1 - h)      # phép giao có bo góc

_giay = {}
def giay(w, h, mam=7):
    """Hạt giấy tự sinh: nhiễu mịn có hướng, độ lệch chuẩn bằng 1, lát liền mạch theo cỡ 512 px."""
    if mam not in _giay:
        n = np.random.default_rng(mam).normal(size=(512, 512)); a = gaussian_filter(n, 1.1, mode="wrap"); b = gaussian_filter(n, 3.2, mode="wrap"); a = a / a.std() - .7 * b / b.std(); a = a + .8 * (a - np.roll(a, (2, 2), (0, 1))); _giay[mam] = (a - a.mean()) / a.std()
    t = _giay[mam]; return np.tile(t, (h // 512 + 1, w // 512 + 1))[:h, :w]

class Hinh:
    """Kết quả dò tia: điểm p, pháp tuyến N, khối nào lo, bậc tông bac, mặt nạ. son() của từng món sửa mau và muc."""
def ve(canh, chat, khung, U, son=None, S=2, net=.0135, hat=(.029, .0145), nguong=(.56, .02), tu_bong=True, sau=None, buoc=420, dam=1.0):
    """canh(p) trả danh sách (tên, chất, khoảng cách). khung: (a trái, a phải, dưới, trên) trên màn, u. Trả ảnh RGBA và px từ mép dưới lên tâm chân đế."""
    k = U * S; a0, a1, y0, y1 = khung; w, h = round((a1 - a0) * k), round((y1 - y0) * k); X, Y = np.meshgrid(a0 + (np.arange(w) + .5) / k, y1 - (np.arange(h) + .5) / k); n = w * h; D = sau or max(a1 - a0, y1 - y0); f = lambda q: np.concatenate([np.min([o[2] for o in canh(q[i:i + 60000])], 0) for i in range(0, max(1, len(q)), 60000)])      # chia lô cho vừa bộ nhớ đệm
    # dò thô: mỗi ô 8 px một tia, dừng khi còn cách vật dưới nửa đường chéo ô, 64 điểm trong ô đi tiếp từ đó
    B = 8; hb, wb = -(-h // B), -(-w // B); Xb, Yb = np.meshgrid(a0 + (np.arange(wb) + .5) * B / k, y1 - (np.arange(hb) + .5) * B / k); o = Xb.ravel()[:, None] * RA + Yb.ravel()[:, None] * LEN + TOI * D; tb = np.zeros(len(o)); song, du = np.arange(len(o)), B * .75 / k
    for _ in range(buoc):
        if not len(song): break
        d = f(o[song] - np.outer(tb[song], TOI)) - du; tb[song] += np.maximum(d, 0); song = song[(d > du * .1) & (tb[song] < 2 * D)]
    di = np.repeat(np.repeat(tb.reshape(hb, wb), B, 0), B, 1)[:h, :w].ravel().copy(); song = np.flatnonzero(di < 2 * D); p = X.ravel()[:, None] * RA + Y.ravel()[:, None] * LEN + np.outer(D - di, TOI); trung = np.zeros(n, bool)
    for _ in range(buoc):      # tia đi theo -TOI, chỉ dò tiếp những tia còn sống
        if not len(song): break
        d = f(p[song]); t = d < .4 / k; b = np.maximum(d, .25 / k) * ~t; p[song] -= np.outer(b, TOI); di[song] += b; trung[song[t]] = True; song = song[~t & (di[song] < 2 * D)]
    g = np.flatnonzero(trung); q = p[g]; o = canh(q); ten = [x[0] for x in o]; H = Hinh(); H.p, H.ten, H.k, H.net_ = q, ten, k, net; H.lo = np.array([x[2] for x in o]).argmin(0)
    e = 1.5e-3; N = np.stack([f(q + e * a) - f(q - e * a) for a in np.eye(3)], 1); H.N = N / (np.linalg.norm(N, axis=1)[:, None] + 1e-9); sang = H.N @ SANG; che = np.zeros(len(q), bool)
    if tu_bong:
        s = q + H.N * .012; t = np.full(len(q), .012); i = np.flatnonzero(sang > nguong[1])      # mặt đã tối thì khỏi dò bóng
        for _ in range(48):
            if not len(i): break
            d = f(s[i] + np.outer(t[i], SANG)); x = d < 1e-3; che[i[x]] = True; t[i] += np.maximum(d, .006); i = i[~x & (d < .3 * D) & (t[i] < 2 * D)]
    H.sang = sang; H.bac = np.where(sang > nguong[0], 0, np.where(sang > nguong[1], 1, 2)); H.bac = np.where(che & (H.bac < 2), H.bac + 1, H.bac); H.mau = np.zeros((len(q), 3)); H.muc = np.zeros(len(q)); H.tron = np.zeros(len(q), bool)
    for i, x in enumerate(o): m = H.lo == i; H.mau[m] = np.array(chat[x[1]], float)[H.bac[m]]
    H.aa = lambda d, r: np.clip((r - d) * k + .5, 0, 1); H.la = lambda *t: np.isin(H.lo, [i for i, x in enumerate(ten) if x in t]); H.ve = lambda m, d, r=net / 2: H.muc.__setitem__(slice(None), np.maximum(H.muc, m * H.aa(d, r * dam)))      # dam: nhân nét chi tiết, cho vật nhỏ còn đọc được khi camera xa
    if son: son(H)
    day = lambda v, x=0.: (lambda z: (z.__setitem__(g, v), z)[1])(np.full((n,) + np.shape(v)[1:], x, float))
    I, Q, V, W = day(H.lo, -1).reshape(h, w), day(q @ TOI).reshape(h, w), day(H.N @ TOI).reshape(h, w), ~trung.reshape(h, w); ranh = np.zeros((h, w), bool)      # nét mực ở ranh khối và chỗ gãy sâu. Viền ngoài do game vẽ nên không có ở đây
    for ax in (0, 1):
        s0, s1 = [slice(None)] * 2, [slice(None)] * 2; s0[ax], s1[ax] = slice(1, None), slice(None, -1); s0, s1 = tuple(s0), tuple(s1); x = ~W[s0] & ~W[s1] & ((I[s0] != I[s1]) | ((np.abs(Q[s0] - Q[s1]) > max(.03, 6 / k)) & (np.where(Q[s0] < Q[s1], V[s0], V[s1]) > .3))); ranh[s0] |= x; ranh[s1] |= x
    muc = np.maximum(day(H.muc).reshape(h, w), np.clip(net * k / 2 + .5 - distance_transform_edt(~ranh), 0, 1) * ~W)[..., None] if ranh.any() else day(H.muc).reshape(h, w)[..., None]
    G = np.asarray(Image.fromarray(giay(w // S + 1, h // S + 1).astype(np.float32)).resize(((w // S + 1) * S, (h // S + 1) * S), Image.BICUBIC))[:h, :w]; bd = day(np.where(H.tron, 0, np.where(H.bac > 0, hat[0], hat[1]))).reshape(h, w); o = day(H.mau).reshape(h, w, 3) * (1 + bd * G)[..., None]; o = o * (1 - muc) + MUC * muc
    if W.any(): j = distance_transform_edt(W, return_distances=False, return_indices=True); o = o[j[0], j[1]]      # màu tràn ra ngoài mép cho khỏi viền sáng
    c = lambda v: Image.fromarray(np.clip(v, 0, 255).astype("uint8")).resize((w // S, h // S), Image.LANCZOS); al = c((~W) * 255.); im = Image.merge("RGBA", [*c(o).split(), al.point(lambda v: 0 if v < 6 else v)])
    return can(im, -a0 * U, -y0 * U)
def can(im, x0, len_, le=4):
    """Cắt sát hình, chừa mép le px, tâm chân đế ở giữa bề ngang, hai cạnh chia hết cho 4. len_: px từ mép dưới lên tâm."""
    a, b, c, d = im.getchannel("A").getbbox(); nua = int(np.ceil(max(x0 - a, c - x0) + le)); nua += nua % 2; duoi = int(np.ceil(len_ - (im.height - d) + le)); tren = b; H = im.height - tren + le - (im.height - d) + le; H += -H % 4; o = Image.new("RGBA", (2 * nua, H), (0, 0, 0, 0)); a_ = np.asarray(im)
    X, Y = round(nua - x0), H - le - (d - 0); o.paste(im, (X, Y)); r = np.asarray(o).copy(); m = r[..., 3] == 0; j = distance_transform_edt(m, return_distances=False, return_indices=True); r[..., :3] = r[j[0], j[1], :3]; return Image.fromarray(r), duoi
