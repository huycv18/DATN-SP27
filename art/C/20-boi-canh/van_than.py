"""Hai ô vân tạm cho thân tàu ở mặt bay, ghép từ tranh đã có (gpt/bo-vo/noc.png, canh-chot, vg1-nen-man). python -B -X utf8 van_than.py
Mặt trên 12 x 12 u, mặt bên 12 x 2,5 u, 108 px một u, lặp được. Chỉ dùng chi tiết phẳng vì thân tàu xoay đủ hướng."""
import numpy as np
from keo_thang import *
from scipy.ndimage import gaussian_filter, label
from pathlib import Path
D = Path(__file__).resolve().parent; P = 108; g = np.random.default_rng(4)
def can(a, dich, tuong=1.0):
    """Đưa trung bình màu về mức dich, nhân tương phản."""
    l = a @ (.299, .587, .114); t = np.clip(l / np.median(l), .05, 1.5) ** tuong; sac = np.clip((a / np.maximum(l, 6)[..., None]) / (np.median(a.reshape(-1, 3), 0) / np.median(l)), .85, 1.15); v = np.clip((.62 - t) / .4, 0, 1)[..., None]; return np.clip((dich * sac * np.clip(t, 0, 1.22)[..., None]) * (1 - v) + (30 + 20 * t[..., None] * np.array((1., .95, 1.5))) * v * np.array((.85, .8, 1.35)), 0, 255)      # nét tối ngả chàm như tranh
def top_():
    DICH = np.array((121, 112, 140.)); t = np.asarray(top(Image.open(D / "gpt/bo-vo/noc.png").convert("RGB"), 94.7, (960, 1500), 20, 20, P)).astype(float); k = P / 60; o = lambda x, y, w=1, h=1: t[round(y * k):round(y * k) + h * 2 * P, round(x * k):round(x * k) + w * 2 * P]
    TRON = [(337, 126), (578, 126), (697, 126), (218, 482), (458, 482), (697, 482), (578, 722), (337, 842), (458, 842), (697, 962), (697, 1080)]; DAC = [(218, 126), (337, 482), (458, 722), (578, 962), (578, 1080)]; ONG = [218, 337, 578, 337, 218, 578]; ra = np.zeros((12 * P, 12 * P, 3)); con = {(i, j) for i in range(6) for j in range(6)}
    for r, doi in ((1, 0), (4, 3)):      # hai hàng có ống chạy ngang hết ô, tự nối khi lặp
        for i in range(6): x = ONG[(i + doi) % 6]; ra[r * 2 * P:(r + 2) * 2 * P, i * 2 * P:(i + 1) * 2 * P] = o(x, 243, 1, 2); con -= {(i, r), (i, r + 1)}
    ds = sorted(con); dac = g.permutation(len(ds))[:5]; n = 0
    for q, (i, j) in enumerate(ds):
        x, y = DAC[list(dac).index(q)] if q in dac else TRON[n % len(TRON)]; n += q not in dac; m = o(x, y).copy()
        if q in dac and list(dac).index(q) not in (1, 4):      # hai phần ba số tấm vá hạ sáng cho khỏi thành bàn cờ
            l = m @ (.299, .587, .114); nen = np.percentile(l, 35); ha = np.where(l > nen, (nen + (l - nen) * .3) / np.maximum(l, 1), 1); m *= ha[..., None]
        ra[j * 2 * P:(j + 1) * 2 * P, i * 2 * P:(i + 1) * 2 * P] = m
    giua = np.median(ra @ (.299, .587, .114))
    for i in range(6):
        for j in range(6): v = ra[j * 2 * P:(j + 1) * 2 * P, i * 2 * P:(i + 1) * 2 * P]; v *= (giua / np.median(v @ (.299, .587, .114))) ** .65      # kéo các ô về gần một độ sáng
    ra = can(ra, DICH, .95)
    # hai tấm giáp lớn có khe thoáng và mép rách, lấy từ mặt vỏ trong tranh bến
    v = np.asarray(top(Image.open(D / "canh-ben/canh-chot.png").convert("RGB"), 94.7368, (2760, 2300), 13, 15, P)).astype(float); z = P / 40; ds = [((92, 345, 274, 514), (.7, .1)), ((299, 334, 481, 498), (6.8, 6.05))]
    for (x0, y0, x1, y1), (a, b) in ds:
        m = can(v[round(y0 * z):round(y1 * z), round(x0 * z):round(x1 * z)], DICH + 6, 1.35); h, w = m.shape[:2]; X, Y = round(a * P), round(b * P); h = min(h, 12 * P - Y); w = min(w, 12 * P - X); bong = np.zeros(ra.shape[:2]); bong[Y:Y + h, X:X + w] = 1; bong = np.roll(gaussian_filter(bong, 9), (10, 8), (0, 1))[..., None]; ra = ra * (1 - .42 * bong); ra[Y:Y + h, X:X + w] = m[:h, :w]; [ra.__setitem__(s, (34, 30, 58)) for s in (np.s_[Y:Y + 4, X:X + w], np.s_[Y + h - 4:Y + h, X:X + w], np.s_[Y:Y + h, X:X + 4], np.s_[Y:Y + h, X + w - 4:X + w])]
    for y, x0, x1 in ((3.0, 6.6, 11.6), (9.0, .4, 5.4)):      # vạch cam cũ, đứt đoạn
        for x in np.arange(x0, x1, .8): s = np.s_[round(y * P):round((y + .09) * P), round(x * P):round((x + .5) * P)]; ra[s] = ra[s] * .45 + np.array((186, 108, 66)) * .55
    X, Y = np.meshgrid(np.arange(12 * P), np.arange(12 * P)); xuoc = np.ones((12 * P, 12 * P))
    for _ in range(26): x, y, l, d = g.uniform(60, 1236), g.uniform(60, 1236), g.uniform(30, 130), g.uniform(-.5, .5); u = np.arange(-l, l); a, b = (x + u) % (12 * P), (y + u * d) % (12 * P); xuoc[b.astype(int), a.astype(int)] = 1.16 if g.random() < .5 else .84
    return np.clip(ra * gaussian_filter(xuoc, .6, mode="wrap")[..., None], 0, 255)
def ben_():
    """Mặt bên: gờ vát, hai hàng cửa sổ tối, vạch cam. Tìm chu kỳ khớp cửa sổ rồi hòa mép để lặp."""
    m = Image.open(D / "vung/cat/vg1-nen-man.png").convert("RGBA"); bg = Image.new("RGB", m.size, (90, 82, 120)); bg.paste(m, (0, 0), m); return bg
def ben_o(goc, U, h=2.5):
    c = np.asarray(ben(ben_(), U, goc, 9.6, h, P, .906)).astype(float); f = round(.13 * P); s0 = min(range(0, round(.5 * P)), key=lambda x: c[:, x:x + f].std(1).mean() + 40 * (c[round(.55 * P):round(.95 * P), x:x + f, 2] < 100).mean()); c = c[:, s0:]; w0 = round(.5 * P); tot = min(range(round(7.5 * P), round(8.7 * P)), key=lambda L: np.abs(c[:, :w0] - c[:, L:L + w0]).mean()); o = c[:, :tot].copy(); w = np.linspace(0, 1, f)[None, :, None]; o[:, :f] = c[:, tot:tot + f] * (1 - w) + c[:, :f] * w; am = (o[..., 0] > 205) & (o[..., 2] < 175) & (np.arange(o.shape[0])[:, None] > 1.45 * P); l, _ = label(am); y, x = np.where(l == np.bincount(l.ravel())[1:].argmax() + 1); y0, y1, x0, x1 = y.min() - 8, min(o.shape[0], y.max() + 9), max(0, x.min() - 8), min(tot, x.max() + 9); d = 47 if x0 > 60 else -47; o[y0:y1, x0:x1] = o[y0:y1, x0 - d:x1 - d];      # ô sáng thì thay bằng ô tối bên cạnh: lặp nhiều lần sẽ lộ
    q = np.asarray(Image.fromarray(np.uint8(np.clip(o, 0, 255))).resize((8 * P, o.shape[0]), Image.LANCZOS)).astype(float); y = np.arange(q.shape[0] - 168) % 52; q[168:] = q[104 + np.minimum(y, 51 - y)]; q[-14:] *= .8      # bỏ hàng cửa sổ dưới: thân cao dưới 2,5 u sẽ cắt ngang nó
    return np.clip(q * np.array((.86, .86, .95)), 0, 255), tot / P
if __name__ == "__main__":
    a = top_(); Image.fromarray(np.uint8(a)).save(D / "be-mat/than-top-tam.png"); b, L = ben_o((590, 850), 95.6); Image.fromarray(np.uint8(b)).save(D / "be-mat/than-side-tam.png"); print("chu kỳ mặt bên", L, a.shape, b.shape, "trung bình", a.mean((0, 1)).round(), b.mean((0, 1)).round())
    o = Image.new("RGB", (1300, 1000)); i = Image.fromarray(np.uint8(a)).resize((650, 650), Image.LANCZOS); [o.paste(i, (650 * x, 0)) for x in (0, 1)]; j = Image.fromarray(np.uint8(b)).resize((650, 203), Image.LANCZOS); [o.paste(j, (650 * x, 660)) for x in (0, 1)]; o.save("C:/Users/AHy/AppData/Local/Temp/claude/s/932826934893/scratchpad/a68/x.png")
