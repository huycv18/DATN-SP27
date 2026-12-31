"""Kéo đầu nhọn của tàu mẹ vào trong cho bằng bản P3-2 gốc (GDM 2026-12-31). Dùng: thu(ảnh, [(đầu nhọn x, y), (hướng ra ngoài dx, dy), số px kéo vào], ...). Tự kiểm: python -B -X utf8 thu_mui.py"""
import numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates, median_filter
def thu(i, *dau):
    B = 100; a = np.asarray(i.convert("RGB")).astype(float); m = lambda c: np.repeat(median_filter(c, (41, 1, 1)), B, 1); a = np.concatenate([m(np.median(a[:, :9], 1, keepdims=True)), a, m(np.median(a[:, -9:], 1, keepdims=True))], 1)      # bù hai mép bằng màu nền đã lọc hết sao, để không kéo thành vệt
    y, x = np.mgrid[:a.shape[0], :a.shape[1]].astype(float)
    for (tx, ty), (dx, dy), s in dau:
        tx += B; n = np.hypot(dx, dy); dx, dy = dx / n * s, dy / n * s; w = np.clip(1 - ((x - tx + dx) ** 2 + (y - ty + dy) ** 2) / (6 * s) ** 2, 0, 1) ** 2      # bán kính 6 lần quãng kéo thì nét không gãy
        a = np.stack([map_coordinates(a[..., k], (y + dy * w, x + dx * w), order=3, mode="nearest") for k in range(3)], 2)
    return Image.fromarray(a[:, B:-B].clip(0, 255).round().astype("u1"))
if __name__ == "__main__":
    t = np.zeros((300, 300, 3), "u1"); t[145:155, 50:280] = 255; b = np.asarray(thu(Image.fromarray(t), ((279, 150), (1, 0), 25)))[150, :, 0]; x = np.flatnonzero(b > 128)
    assert abs(x.max() - 254) <= 1 and x.min() == 50, (x.min(), x.max()); print("đạt")
