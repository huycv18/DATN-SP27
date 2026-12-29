"""GD-167: hình Scrapmaw phase 2 đủ nét cho cỡ phóng 1,67. Lấy bản GPT tô lại nét, nắn từng điểm về đúng hình cũ nên dáng, điểm xoay và đa giác cắt trong cat.py dùng lại được.
python -B -X utf8 net_pha2.py <thư mục có <tên>-net.png và bo.json> <thư mục ra> [tên]... -> BS-1_<tên>.png, to gấp K lần hình cũ. In độ lệch trước và sau khi nắn."""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
C = Path(__file__).resolve().parents[1]; A = C.parents[1] / "projects/game-moi/greybox-web/anh/tam-concept/D"; CU = Path(__file__).resolve().parent / "pha2-cu"
K = 108 * 1.67 / 99      # 108 px mỗi u ở cỡ mới
HINH = sys.argv[3:] or ("p2", "p2_attack", "p2_open", "p2_stagger", "dead")

def tach(p):
    """Khử nền xanh lá, trả ảnh nhân sẵn alpha."""
    c = np.asarray(Image.open(p).convert("RGB"), "f4"); nen = np.median(np.concatenate([c[:12].reshape(-1, 3), c[-12:].reshape(-1, 3)]), 0); k = np.clip((c[..., 1] - np.maximum(c[..., 0], c[..., 2])) / (nen[1] - max(nen[0], nen[2])), 0, 1); k = np.where(np.abs(c - nen).max(2) < 14, 1, k); a = np.clip((1 - k) * 1.15 - .08, 0, 1)
    l, n = nd.label(a > .5); s = np.bincount(l.ravel()); nho = np.isin(l, np.nonzero(s < 60)[0]) & (l > 0); a[nho] = 0; return np.dstack([np.clip(c - (1 - a)[..., None] * nen, 0, 255 * a[..., None]), a * 255])
xam = lambda v: v[..., :3].mean(2) + (255 - v[..., 3]) * .62      # nền xám sáng, viền mực tối: mép và nét đều có tương phản
def lay(v, y, x): return np.dstack([nd.map_coordinates(v[..., i], [y, x], order=1, cval=0) for i in range(4)])

def nan(moi, cu, bo):
    """Dòng dịch chuyển mượt đưa hình mới về hình cũ, tính ở cỡ hình cũ, thô tới mịn."""
    h, w = cu.shape[:2]; Y, X = np.mgrid[:h, :w].astype("f4"); y0, x0 = (Y + .5) * bo["k"] + bo["y"] - .5, (X + .5) * bo["k"] + bo["x"] - .5; g = np.dstack([nd.gaussian_filter(moi[..., i], bo["k"] * .45) for i in range(4)]); u = np.zeros((2, h, w), "f4"); dich = xam(cu); do = lambda: np.abs(nd.gaussian_filter(xam(lay(g, y0 + u[0] * bo["k"], x0 + u[1] * bo["k"])) - dich, 1)).mean(); truoc = do()
    for mo, tron, lan in ((6, 40, 25), (3, 22, 30), (1.5, 12, 40), (1, 8, 40)):
        T = nd.gaussian_filter(dich, mo)
        for _ in range(lan):
            I = nd.gaussian_filter(xam(lay(g, y0 + u[0] * bo["k"], x0 + u[1] * bo["k"])), mo); gy, gx = np.gradient(I); e = T - I; S = lambda v: nd.gaussian_filter(v, tron); a, b, c, p, q = S(gy * gy) + 2, S(gx * gy), S(gx * gx) + 2, S(gy * e), S(gx * e); d = a * c - b * b; u += .8 * np.clip(np.stack([(c * p - b * q) / d, (a * q - b * p) / d]), -1, 1)
    return u, truoc, do()

def mau_cu(o, cu, H, W, r=2.6):
    """Trả lại sắc độ lớn của hình cũ (mảng sáng tối, độ bóng của móng), giữ nét mới."""
    c = np.dstack([nd.zoom(cu[..., i], (H / cu.shape[0], W / cu.shape[1]), order=1) for i in range(4)]); m = np.minimum(o[..., 3], c[..., 3]) / 255; r *= K; w = nd.gaussian_filter(m, r) + 1e-3
    a = o[..., 3:] / 255; lech = np.dstack([nd.gaussian_filter((c[..., i] - o[..., i]) * m, r) / w for i in range(3)]); o = o.copy(); o[..., :3] = np.clip(o[..., :3] + lech * a, 0, 255 * a); return o

if __name__ == "__main__":
    V, ra = Path(sys.argv[1]), Path(sys.argv[2]); ra.mkdir(parents=True, exist_ok=True); bo = json.loads((V / "bo.json").read_text())
    for t in HINH:
        if not (V / f"{t}-net.png").exists(): print(t, "chưa có"); continue
        cu = np.asarray(Image.open(CU / f"BS-1_{t}.webp").convert("RGBA").convert("RGBa"), "f4"); moi = tach(V / f"{t}-net.png"); u, a, b = nan(moi, cu, bo[t]); h, w = cu.shape[:2]; H, W = round(h * K), round(w * K); Y, X = np.mgrid[:H, :W].astype("f4"); yc, xc = (Y + .5) / K - .5, (X + .5) / K - .5; du = [nd.map_coordinates(v, [yc, xc], order=1, mode="nearest") for v in u]; k = bo[t]["k"]
        o = lay(moi, (yc + .5 + du[0]) * k + bo[t]["y"] - .5, (xc + .5 + du[1]) * k + bo[t]["x"] - .5); o = mau_cu(o, cu, H, W); al = np.maximum(o[..., 3:], 1e-3); im = Image.fromarray(np.dstack([np.clip(o[..., :3] / al * 255, 0, 255), o[..., 3]]).round().astype("uint8")); im.save(ra / f"BS-1_{t}.png")
        n = np.asarray(im.resize((w, h), Image.BOX))[..., 3] > 128; c = cu[..., 3] > 128; d = np.hypot(*u)[c]; print(t, (W, H), "lệch xám", round(float(a), 2), "->", round(float(b), 2), "| dáng chồng", round(float((n & c).sum() / (n | c).sum()), 4), "| nắn giữa, nhiều nhất", round(float(np.median(d)), 2), round(float(d.max()), 2), "px hình cũ")
