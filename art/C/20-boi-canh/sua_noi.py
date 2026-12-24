"""Xóa mối nối của tranh ghép. python sua_noi.py cat <ra.png> | nhan <ảnh GPT sửa> <ra.png> | tong <ra.png>
cat, nhan: một cửa sổ 2272 x 1279 trùm chỗ trời bị cắt và cổng quét thừa, chỉ lấy ảnh sửa ở các vùng VUNG. tong: cân độ sáng hai bên các mối còn lại, chỉ trên mặt vỏ tối."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, gaussian_filter1d
D = Path(__file__).resolve().parent; T = D / "canh-ben/tranh.png"; HOP = (1400, 530, 3672, 1809); VUNG = [(2480, 560, 3672, 1010)]; CONG = [(1613, 1480), (2040, 1480), (2040, 1800), (1530, 1800), (1530, 1742), (1613, 1702)]      # chỗ cổng quét thừa
def nhan(goc, f):
    b = Image.open(f).convert("RGB").resize((HOP[2] - HOP[0], HOP[3] - HOP[1]), Image.LANCZOS); m = Image.new("L", goc.size); d = ImageDraw.Draw(m); [d.rectangle((a + 25, c + 25, e - (25 if e < 3672 else 0), g - 25), fill=255) for a, c, e, g in VUNG]; m = gaussian_filter(np.asarray(m).astype(float) / 255, 14); m2 = Image.new("L", goc.size); ImageDraw.Draw(m2).polygon(CONG, fill=255); m = np.maximum(m, gaussian_filter(np.asarray(m2).astype(float) / 255, 3))[..., None]; to = np.asarray(goc).astype(float); n = to.copy(); n[HOP[1]:HOP[3], HOP[0]:HOP[2]] = np.asarray(b); return Image.fromarray(np.uint8(to * (1 - m) + n * m + .5))
def tong(im, noi=(("ngang", 600, 0, 2560), ("doc", 1979, 0, 640)), xa=140, s=16):
    a = np.asarray(im).astype(float)
    for kieu, k, u, v in noi:
        q = (a if kieu == "ngang" else a.transpose(1, 0, 2))[:, u:v]; l = q.mean(2); toi = np.clip((112 - gaussian_filter(l, 3)) / 25, 0, 1); f = lambda s: (q[s] * toi[s][..., None]).sum(0) / np.maximum(toi[s].sum(0), .7)[:, None]; tr, d = f(slice(k - 9, k - 2)), f(slice(k + 2, k + 9)); ro = np.minimum(toi[k - 9:k - 2].sum(0), toi[k + 2:k + 9].sum(0)) / 7; h = gaussian_filter1d((d - tr) * ro[:, None], s, axis=0) / np.maximum(gaussian_filter1d(ro, s), .05)[:, None]; h = np.clip(h, -22, 22); y = np.arange(q.shape[0]) - k; w = np.clip(1 - np.abs(y) / xa, 0, 1) ** 1.5 * np.where(y < 0, .5, -.5); q += (w[:, None] * toi)[..., None] * h
    return Image.fromarray(np.uint8(np.clip(a, 0, 255) + .5))
def tam_vo(im, sx=2350, sy=1600, dx=1542, dy=-128):
    """Che mối dọc trên cùng (x = 1979) bằng một tấm vỏ có khe thoáng chép từ góc nam của tranh, nằm sau tháp ăng ten và ống nối."""
    import canh_ben as C; P = [(437, 106), (696, 291), (432, 486), (200, 272)]; day = 13; L = 4; a = np.asarray(im).astype(float); cao, rong = a.shape[:2]
    ve_ = lambda ds, **k: (lambda q: (ImageDraw.Draw(q).polygon([(x * L, y * L) for x, y in ds], **k), np.asarray(q.resize((760, 560), Image.LANCZOS)).astype(float) / 255)[1])(Image.new("L", (760 * L, 560 * L))); mat = ve_(P, fill=255)
    lop = a[sy:sy + 560, sx:sx + 760].copy(); q = a[60:330, 2290:2480].reshape(-1, 3); q = q[(q.mean(1) > 55) & (q.mean(1) < 120)].mean(0); lop *= q / lop[mat > .9].mean(0) * 1.02; trai, phai = ve_([P[3], P[2], (P[2][0], P[2][1] + day), (P[3][0], P[3][1] + day)], fill=255), ve_([P[2], P[1], (P[1][0], P[1][1] + day), (P[2][0], P[2][1] + day)], fill=255); o = np.zeros_like(lop); al = np.zeros((560, 760))
    for m, mau in ((trai, (64, 52, 112)), (phai, (46, 37, 88))): o = o * (1 - m[..., None]) + np.array(mau) * m[..., None]; al = np.maximum(al, m)
    o = o * (1 - mat[..., None]) + lop * mat[..., None]; al = np.maximum(al, mat); net = Image.new("L", (760 * L, 560 * L)); d = ImageDraw.Draw(net); x4 = lambda ds: [(x * L, y * L) for x, y in ds]; duoi = [(x, y + day) for x, y in (P[3], P[2], P[1])]
    d.line(x4(P + P[:2]), fill=255, width=9, joint="curve"); d.line(x4([P[3], *duoi, P[1]]), fill=255, width=10, joint="curve"); d.line(x4([P[2], duoi[1]]), fill=255, width=8); net = np.asarray(net.resize((760, 560), Image.LANCZOS)).astype(float) / 255; o = o * (1 - net[..., None]) + np.array((24, 18, 58)) * net[..., None]; al = np.maximum(al, net)
    ks = [C.do_ben()[1]]; w, h = 760, 432; truoc = np.asarray(C.ve(dx, 0, w, h, ks, set()))[..., 3] > 128; from scipy.ndimage import binary_dilation; truoc = gaussian_filter(binary_dilation(truoc, iterations=3).astype(float), .8); al, o = al[-dy:-dy + h], o[-dy:-dy + h]
    bong = np.roll(gaussian_filter(al, 7), (9, -3), (0, 1)) * .42 * (1 - truoc); al = al * (1 - truoc); v = a[:h, dx:dx + w]; v = v * (1 - bong[..., None]); a[:h, dx:dx + w] = v * (1 - al[..., None]) + o * al[..., None]; return Image.fromarray(np.uint8(np.clip(a, 0, 255) + .5))
def coc_bac(im):
    """Cọc neo phía bắc còn trơn: chép cọc phía nam, cùng hình cùng góc, cách đúng 11 u theo trục y của map."""
    import canh_ben as C; from khoi_ben import Cum; from scipy.ndimage import binary_dilation; k = Cum("neo", 118); k.hop(9.9, 12.1, 30.05, 30.95, 1.98, 2.35); [k.ong((x, 30.5, 2.35), (x, 30.5, 3.0), .31, 1.1) for x in (10.4, 11.6)]; x0, y0, w, h = 2480, 930, 360, 300
    m = np.asarray(C.ve(x0, y0, w, h, [k], set()))[..., 3] > 128; vien = binary_dilation(m, iterations=11) & ~binary_dilation(m, iterations=2); m = gaussian_filter(binary_dilation(m, iterations=2).astype(float), .8)[..., None]; dx, dy = round(-11 * 66.96), round(-11 * 47.35); a = np.asarray(im).astype(float); n = a.copy()
    o = n[y0 + dy:y0 + dy + h, x0 + dx:x0 + dx + w]; v = vien & ((o[..., 0] > o[..., 2] + 4) | (o.mean(2) > 115) & (np.arange(w) > 105) & (np.arange(h) < 140)[:, None]); v = binary_dilation(v, iterations=2) & vien; sach = ~binary_dilation(m[..., 0] > .02, iterations=2) & ~v & (o.mean(2) < 100); g_ = lambda q: gaussian_filter(q, 7); nen_ = np.dstack([g_(o[..., i] * sach) for i in range(3)]) / np.maximum(g_(sach.astype(float)), 1e-3)[..., None]; o[v] = nen_[v]; a = n.copy(); n[y0 + dy:y0 + dy + h, x0 + dx:x0 + dx + w] = a[y0 + dy:y0 + dy + h, x0 + dx:x0 + dx + w] * (1 - m) + a[y0:y0 + h, x0:x0 + w] * m; q = n[y0 + dy:y0 + dy + h, x0 + dx:x0 + dx + w]; x_ = np.zeros((h, w), bool); x_[94:140, 112:130] = True; x_ &= q.mean(2) > 88; q[x_] = nen_[x_]; return Image.fromarray(np.uint8(n + .5))
if __name__ == "__main__":
    g = Image.open(T).convert("RGB")
    if sys.argv[1] == "cat": g.crop(HOP).resize((1672, 941), Image.LANCZOS).save(sys.argv[2])
    elif sys.argv[1] == "nhan": nhan(g, sys.argv[2]).save(sys.argv[3])
    else: tam_vo(tong(coc_bac(g))).save(sys.argv[2])
