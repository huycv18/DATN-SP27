"""Đo ảnh GPT lệch hình dẫn bao nhiêu px. python -B -X utf8 do_lech.py <hình dẫn> <ảnh GPT>"""
import sys, numpy as np
from PIL import Image
from scipy.ndimage import sobel, gaussian_filter
a, b = (Image.open(f).convert("L").resize((1672, 941), Image.LANCZOS) for f in sys.argv[1:3]); H, W = 941, 1672; o, r = 128, 48
e = lambda i: np.hypot(*(sobel(gaussian_filter(np.asarray(i).astype(float), 1.6), k) for k in (0, 1))); a, b = e(a), e(b); w = np.outer(np.hanning(o * 2), np.hanning(o * 2)); ra = []
for y in range(0, H - o * 2 + 1, o):
    for x in range(0, W - o * 2 + 1, o):
        p, q = (np.minimum(m[y:y + 2 * o, x:x + 2 * o], np.percentile(m, 97)) for m in (a, b)); p, q = (p - p.mean()) * w, (q - q.mean()) * w; c = np.fft.fftshift(np.real(np.fft.ifft2(np.fft.fft2(q) * np.conj(np.fft.fft2(p))))) / np.sqrt((p ** 2).sum() * (q ** 2).sum() + 1); v = c[o - r:o + r + 1, o - r:o + r + 1]; j, i = np.unravel_index(v.argmax(), v.shape); ra.append((x + o, y + o, i - r, j - r, v.max()))
k = np.array(ra); k = k[k[:, 4] > .3]; d = np.hypot(k[:, 2], k[:, 3]); print(f"{len(k)}/{len(ra)} ô dò được, lệch giữa {np.median(d):.0f} px, 90% dưới {np.percentile(d, 90):.0f} px, dịch chung ({np.median(k[:, 2]):.0f}; {np.median(k[:, 3]):.0f}), tối đa {d.max():.0f}")
