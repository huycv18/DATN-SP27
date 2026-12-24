"""ART-68: đo tranh GPT lệch bản khối bao nhiêu, rồi đưa tranh về đúng khung 1920 x 1080. python -B -X utf8 khop_khung.py <tranh.png> <hình dẫn.png> <ra.png>
So nét ở từng ô lưới, lấy ô khớp rõ, dò phép dời và co giãn chung. In độ lệch còn lại theo px và theo u (95 px mỗi u)."""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
W, H = 1920, 1080


def net(im):
    g = np.asarray(im.convert("L"), float); g = nd.gaussian_filter(g, 1.2); n = np.hypot(nd.sobel(g, 0), nd.sobel(g, 1)); return np.clip(n / np.percentile(n, 97), 0, 1.5)


def lech(a, b, o=160, t=26):
    """Độ dời của b so với a tại từng ô, kèm độ tin."""
    ra = []
    for y in range(t, H - o - t, 80):
        for x in range(t, W - o - t, 80):
            p = a[y:y + o, x:x + o]
            if p.mean() < .05: continue
            q = b[y - t:y + o + t, x - t:x + o + t]; P = p - p.mean(); f = np.fft.rfft2(P, q.shape); c = np.fft.irfft2(np.conj(f) * np.fft.rfft2(q - q.mean()), q.shape)[:2 * t + 1, :2 * t + 1]
            i, j = np.unravel_index(c.argmax(), c.shape); s = q[i:i + o, j:j + o]; r = float((P * (s - s.mean())).sum() / (np.sqrt((P ** 2).sum() * ((s - s.mean()) ** 2).sum()) + 1e-9)); ra.append((x + o / 2, y + o / 2, j - t, i - t, r))
    return np.array(ra)


def khop(tranh, dan):
    im = Image.open(tranh).convert("RGB").resize((W, H), Image.LANCZOS); a = net(Image.open(dan)); goc = im; M = np.array([[1, 0, 0], [0, 1, 0]], float)
    for lan in range(3):
        d = lech(a, net(im)); d = d[d[:, 4] > .35]; X = np.c_[d[:, :2], np.ones(len(d))]; Y = d[:, :2] + d[:, 2:4]; w = np.ones(len(d))
        for _ in range(8): T = np.linalg.lstsq(X * w[:, None], Y * w[:, None], rcond=None)[0].T; e = np.hypot(*(X @ T.T - Y).T); w = 1 / (1 + (e / 1.5) ** 2)
        M = np.vstack([M, [0, 0, 1]]); M = (M @ np.vstack([T, [0, 0, 1]]))[:2]; im = goc.transform((W, H), Image.AFFINE, M.ravel(), Image.BICUBIC)
    d = lech(a, net(im)); d = d[d[:, 4] > .35]; e = np.hypot(d[:, 2], d[:, 3]); return im, M, e


if __name__ == "__main__":
    im, M, e = khop(*sys.argv[1:3]); im.save(sys.argv[3]); print("phép đưa về khung", M.round(4).tolist(), f"| {len(e)} ô khớp, lệch giữa {np.median(e):.1f} px, 90% ô dưới {np.percentile(e, 90):.1f} px = {np.percentile(e, 90) / 94.7:.2f} u")
