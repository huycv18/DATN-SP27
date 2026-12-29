"""Ảnh đích Scrapmaw 3D trong ánh phòng C6 (GD-163): khối của khoi.py, hoa văn, bóng hai nấc, ánh lõi hắt, khe tối, nét mực, đặt lên ảnh chụp game.
python -B -X utf8 anh_phong.py <ảnh nền 1920x1080> <x, y chân trụ trên nền> <px mỗi u> <phóng> <độ cúi> <độ xoay đầu> <đích>"""
import sys, json, pathlib
import numpy as np
from PIL import Image
from scipy import ndimage as nd
import khoi as K
D = pathlib.Path(__file__).resolve().parent; G = D.parents[2]; M = json.loads((D / "bang-mau.json").read_text("utf8")); TY = dict(da=2., vo=2.5, loi=1.3, rang=1.); rgb = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float)
HV = {t: np.array(Image.open(D / f"hv-{t}.webp").convert("RGB"), float) for t in TY}
for a, b in dict(DA="da", VO="vo", HONG="loi", RANG="rang", DOM="dom", KIM="khungTru", HO="hoPhach", CAP="cap").items(): setattr(K, a, rgb(M[b]["giua"]))
K.HONG_TOI = rgb(M["hong"]["toi"]); K.DA_TOI = rgb(M["da"]["ke"]) * 1.25
# Số để chép sang shader. Màu nhân theo kênh đỏ, lục, lam.
SANG = dict(huong=(-.5, .62, -.6), mat=(1.34, 1.2, 1.12), khuat=(.74, .62, .74), vet=(1.2, 1.17, 1.12), loi1=(46, 24, 2), loi2=(64, 40, 8), khe=.62)
lay = lambda t, x, y: HV[t][(y / TY[t] * 512).astype(int) % 512, (x / TY[t] * 512).astype(int) % 512]
ong0, tru0 = K.May.ong, K.May.tru
def ong(s, m, mau, to=None, **k):
    t = {tuple(K.DA): "da", tuple(K.HONG): "loi", tuple(K.VO): "vo"}.get(tuple(mau))
    def moi(c, u, g, dai, r, p, n):
        A, U = np.meshgrid(g, u); c2 = c.copy(); to and to(c2, u, g, dai, r, p, n); d = np.abs(c2 - mau).sum(2) > 1; vo = np.abs(c2 - K.VO).sum(2) < 1
        if t: c[:] = lay(t, A * max(s.rTo, .1), U * dai)
        c[d] = c2[d]; c[vo] = lay("vo", (A * r[:, None])[vo], (U * dai)[vo])
    return ong0(s, m, mau, moi, **k)
def tru(s, r, y0, y1, mau, to=None, **k): tru0(s, r, y0, y1, mau, **k); s.c[-2:] = [np.full(c.shape, -1, "f2") for c in s.c[-2:]]
K.May.ong, K.May.tru = ong, tru; K_MIENG = set(); mieng0 = K.mieng
def mieng(m, *a): i = len(m.p); mieng0(m, *a); K_MIENG.update(range(i, len(m.p)))
K.mieng = mieng

def ve(cui, xoay, px, w, h, len_, neo=True):
    b = np.radians(cui); S, C = np.sin(b), np.cos(b); goc = dict(K.NEO)
    for k, (x, _, z) in goc.items(): y = 1.35; K.NEO[k] = (x / PH, ((z + y) * .7071 / PH - z / PH * S) / C, z / PH)      # neo giữ đúng chỗ trên màn dù đổi độ cúi và phóng thân
    K_MIENG.clear(); m = K.dung(xoay=xoay, xt=99); K.NEO.update(goc); W, H = int(w * px), int(h * px)
    Z, P, N, A, Q = K.quet(m, lambda p: (W / 2 + p[:, 0] * px, H - len_ * px - (p[:, 1] * C + p[:, 2] * S) * px, p[:, 2] * C - p[:, 1] * S), W, H); del m; co = Q >= 0; la = (co & (A[:, 0] < 0)).reshape(H, W); P, N, A, HM = P[co], N[co], A[co], np.isin(Q[co], list(K_MIENG)); Z = Z.reshape(H, W)
    S_ = {k: np.float32(v) for k, v in SANG.items()}; P, N, A = (v.astype("f4") for v in (P, N, A)); L = np.array(SANG["huong"], "f4"); L = L / np.linalg.norm(L); d = N @ L; gan = np.zeros((H, W))
    for R in (.12, .3): e = Z - nd.minimum_filter(Z, int(R * px) | 1); gan = np.maximum(gan, np.clip((e - .12) / .25, 0, 1) * np.clip((2.2 - e) / .6, 0, 1) * (1 if R < .2 else .6))
    gan = nd.gaussian_filter(gan, .03 * px).ravel()[co]; gan = np.where((A[:, 0] > 140) & (A[:, 1] > .72 * A[:, 0]) & HM, gan * .2, gan);      # răng không bị khe tối phủ, để mũi luôn sáng
    mat = d > .1 + .5 * gan; v = A * np.where(mat[:, None], S_["mat"], S_["khuat"]); v = np.where((d > .9)[:, None], v * S_["vet"], v)
    yy = np.clip(P[:, 1], .7, 2.3); h_ = np.stack([-P[:, 0], yy - P[:, 1], -P[:, 2]], 1); xa = np.linalg.norm(h_, axis=1) + 1e-6; am = np.clip((N * h_).sum(1) / xa + .15, 0, 1) * np.clip(1 - (xa - .75) / 1.3, 0, 1)
    am[HM] = 0
    v = v + (am > .1)[:, None] * S_["loi1"] + (am > .34)[:, None] * S_["loi2"]; v = v * (1 - SANG["khe"] * gan)[:, None]
    a = np.zeros((H * W, 4), "f4"); a[co, :3] = np.clip(v, 0, 255); a[co, 3] = 255; a = a.reshape(H, W, 4); a[la] = 0; e = np.zeros((H, W), bool)
    for ax in (0, 1): t = np.abs(np.diff(Z, axis=ax)) > .1; e[(slice(None, -1), slice(None)) if ax == 0 else (slice(None), slice(None, -1))] |= t
    e = nd.binary_dilation(e, iterations=max(1, round(px * .008))); a[e & ~la] = (22, 20, 40, 255); return a, la

PH, K.TAM_THO = 1., False
if __name__ == "__main__":
    nen, x, y, pu, PH, cui, xoay, dich = sys.argv[1], *map(float, sys.argv[2:8]), sys.argv[8]; q = 1.5; px = pu * PH * q; w, h, len_ = 1900 / pu / PH, 1070 / pu / PH, (1080 - y) / pu / PH
    a, la = ve(cui, xoay, px, w, h, len_); H, W = la.shape; s = Image.open(G / "projects/game-moi/greybox-web/anh/tam-concept/D/CORE_phong_p1.webp").convert("RGBA"); k = px / 162; s = s.resize((round(s.width * k), round(s.height * k * (1 if cui > 40 else 1.12))), Image.LANCZOS)
    t = Image.new("RGBA", (W, H)); t.paste(s, (W // 2 - s.width // 2, int(H - len_ * px + 111.7 * k - s.height))); t = np.array(t, "f4"); t[..., :3] = np.clip(t[..., :3] * (1.25, 1.12, 1.0), 0, 255); a[la] = t[la]
    r = Image.fromarray(a.astype("uint8"), "RGBA").resize((round(W / q), round(H / q)), Image.LANCZOS); n = Image.open(nen).convert("RGBA"); TAM = {k: Image.open(G / f"projects/game-moi/greybox-web/anh/tam-concept/D/BS-1_{k}_tam.webp") for k in K.NEO}; KB = json.loads((G / "projects/game-moi/greybox-web/anh/bang-anh.json").read_text("utf8"))["images"]
    def dat(k): X, _, Z = K.NEO[k]; i = TAM[k]; up = KB[f"BS-1_{k}_tam"]["anchorUp"] * pu / 108; z = .5; X, Z = X - z * .7071 * np.sign(X), Z - z * .7071 * np.sign(Z); i = i.resize((round(i.width * pu / 108), round(i.height * pu / 108)), Image.LANCZOS); n.alpha_composite(i, (round(x + X * pu - i.width / 2), max(0, round(y - Z * .7071 * pu + up - i.height))))
    dat("NEO-N"); dat("NEO-E"); n.alpha_composite(r, (max(0, round(x - r.width / 2)), 1080 - r.height)) if x >= r.width / 2 else n.alpha_composite(r.crop((round(r.width / 2 - x), 0, r.width, r.height)), (0, 1080 - r.height)); dat("NEO-S"); n.convert("RGB").save(dich)
