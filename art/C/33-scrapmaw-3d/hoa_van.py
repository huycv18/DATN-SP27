"""Hoa văn lặp kín cho Scrapmaw 3D (GD-163). python -X utf8 hoa_van.py <tờ 2x2 da, vỏ, lợi, răng> <thư mục ra>
Bỏ loang sáng tối, nối mép bằng đường cắt ít lệch nhất, kéo màu trung bình về nấc giua của bang-mau.json. Ra hv-*.webp 512 px."""
import sys, json, pathlib
import numpy as np
from PIL import Image, ImageFilter
D = pathlib.Path(__file__).resolve().parent; MAU = json.loads((D / "bang-mau.json").read_text("utf8")); N, OV = 512, 90
rgb = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float)

def noi(a):
    """a rộng N + OV theo trục ngang -> N, mép trái khớp mép phải."""
    t, p = a[:, :OV], a[:, N:]; e = ((t - p) ** 2).sum(2); c = e.copy()
    for y in range(1, len(c)): q = np.pad(c[y - 1], 1, constant_values=1e12); c[y] += np.minimum(np.minimum(q[:-2], q[1:-1]), q[2:])
    x = int(c[-1].argmin()); m = np.zeros(e.shape)
    for y in range(len(c) - 1, -1, -1):
        m[y, x + 1:] = 1
        if y: lo = max(0, x - 1); x = lo + int(c[y - 1, lo:x + 2].argmin())
    m = np.array(Image.fromarray((m * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(1.2)), float)[..., None] / 255; r = a[:, :N].copy(); r[:, :OV] = p * (1 - m) + t * m; return r

if __name__ == "__main__":
    to, ra = Image.open(sys.argv[1]).convert("RGB"), pathlib.Path(sys.argv[2]); ra.mkdir(parents=True, exist_ok=True); W, H = to.width // 2, to.height // 2
    for i, (ten, khoa) in enumerate((("da", "da"), ("vo", "vo"), ("loi", "loi"), ("rang", "rang"))):
        o = to.crop(((i % 2) * W + 6, (i // 2) * H + 6, (i % 2 + 1) * W - 6, (i // 2 + 1) * H - 6)); k = min(o.size); a = np.array(o.crop((0, 0, k, k)).resize((N + OV,) * 2, Image.LANCZOS), float)
        nen = np.array(Image.fromarray(a.astype("uint8")).filter(ImageFilter.GaussianBlur(70)), float); a = a - nen + np.median(a, (0, 1)); a = noi(a); a = noi(a.transpose(1, 0, 2)).transpose(1, 0, 2)
        a = np.clip(a * (rgb(MAU[khoa]["giua"]) / np.median(a, (0, 1))), 0, 255); mep = [np.abs(a[:, 0] - a[:, -1]).mean(), np.abs(a[0] - a[-1]).mean()]; trong = np.abs(np.diff(a, axis=1)).mean()
        assert max(mep) < 6 * trong + 4, (ten, mep, trong); Image.fromarray(a.astype("uint8")).save(ra / f"hv-{ten}.webp", quality=88, method=6); print(ten, "lệch mép", [round(float(v), 1) for v in mep], "lệch trong", round(float(trong), 1), (ra / f"hv-{ten}.webp").stat().st_size // 1024, "KB")
