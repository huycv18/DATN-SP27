"""ART-68: sàn C1 lấy tấm sàn, vết xước, tấm bật từ sàn C2 cho hai phòng liền kiểu. Chỉ đổi chỗ sàn trống, giữ ánh sáng của C1. Đọc C1-kin-truoc.png, ghi C1-kin.png. python -B -X utf8 san_c1.py"""
import shutil, numpy as np, cinder as K, tach_c1 as T, tach_cinder as TC
from PIL import Image, ImageDraw
from scipy import ndimage as nd
D = K.D; f, g = D / "C1-kin.png", D / "C1-kin-truoc.png"; g.exists() or shutil.copy2(f, g)
a = np.asarray(Image.open(g).convert("RGB"), np.float32).copy(); k = K.Kho("C2"); c = np.asarray(Image.open(D / "C2-kin.png").convert("RGB"), np.float32); H, W = a.shape[:2]; mem = lambda v, s: np.dstack([nd.gaussian_filter(v[..., i], s) for i in range(3)])
def mat(can, co, x0, x1, y0, y1): m = Image.new("L", co); ImageDraw.Draw(m).polygon([can(x, y) for x, y in ((x0, y0), (x1, y0), (x1, y1), (x0, y1))], fill=255); return np.asarray(m) > 0
san = mat(T.can, (W, H), .7, 7.2, 1.4, 10.8); giua = np.median(a[mat(T.can, (W, H), 1.5, 6, 6.8, 8)], 0); L = a.mean(2); do = san & (np.abs(L - nd.median_filter(L, 41)) > 26); do = nd.binary_dilation(nd.binary_opening(do, iterations=1), iterations=5); trong = san & ~do
# (ô nguồn ở C2: x0, x1, y0, y1) -> góc x, y ở C1
for (x0, x1, y0, y1), (x, y) in (((13.95, 18.75, 8.7, 10.8), (1.3, 6.6)), ((27.8, 32.4, 8.55, 10.5), (1.6, 8.7)), ((8.6, 13.0, 1.75, 2.85), (1.4, 3.9)), ((22.4, 25.3, 6.8, 7.9), (2.0, 2.2))):
    p, q = np.array(k.can(x0, y0)), np.array(T.can(x, y)); dx, dy = np.round(q - p).astype(int); m = mat(T.can, (W, H), x, x + x1 - x0, y, y + y1 - y0); ys, xs = np.nonzero(m); z = np.s_[ys.min() - 60:ys.max() + 60, xs.min() - 60:xs.max() + 60]; n = c[z[0].start - dy:z[0].stop - dy, z[1].start - dx:z[1].stop - dx]
    w = np.clip(nd.distance_transform_edt(m[z]) / 14, 0, 1) * nd.gaussian_filter(trong[z].astype(np.float32), 1.5); moi = mem(a[z], 34) + (n - mem(n, 34)) * .92; a[z] = a[z] * (1 - w[..., None]) + moi * w[..., None]
Image.fromarray(np.uint8(np.clip(a, 0, 255))).save(f); x, y = T.can(4, 6); Image.fromarray(np.uint8(np.clip(a, 0, 255))).crop((int(x) - 760, int(y) - 460, int(x) + 760, int(y) + 460)).save("C:/Users/AHy/AppData/Local/Temp/claude/s/932826934893/scratchpad/a68/c1.png")
