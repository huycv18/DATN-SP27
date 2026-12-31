"""Phóng tranh 2 lần, giữ nét mực gọn: Lanczos rồi kéo điểm ảnh về phía nét (warp sharp). net(im) -> im"""
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as mo, map_coordinates, sobel
def net(im, manh=1.6):
    a = np.asarray(im.resize((im.width * 2, im.height * 2), Image.LANCZOS)).astype(np.float32); s = np.cbrt(a.mean(2) + 1)      # căn bậc ba: tranh rất tối, để nét ở vùng tối cũng được tính
    e = np.hypot(sobel(mo(s, .8), 0), sobel(mo(s, .8), 1)); e = mo(np.minimum(e / np.percentile(e, 97), 1), 1.2); gy, gx = np.gradient(e); n = np.percentile(np.hypot(gx, gy), 98); y, x = np.mgrid[:a.shape[0], :a.shape[1]].astype(np.float32)
    dx, dy = (np.clip(g / n, -1, 1) * -manh for g in (gx, gy)); b = np.dstack([map_coordinates(a[..., k], [y + dy, x + dx], order=1, mode="nearest") for k in range(3)]); b += .5 * np.minimum(e, 1)[..., None] * (b - np.dstack([mo(b[..., k], 1.5) for k in range(3)]))      # chỉ gắt ở nét, nền trời không nổi hạt
    return Image.fromarray(np.clip(b, 0, 255).astype("u1"))
