"""Cổng kiểm asset của phòng Art. Đặc tả: docs/knowledge/40-tech-art-va-ai.md mục 4.

Chạy: tools/.venv/Scripts/python -I tools/asset_gate.py <thu-muc|file> [--config gate.json] [--json bao-cao.json] [--fix-bleed <thu-muc-ra>] [-q]
Exit code 1 nếu có FAIL.
"""
import sys

sys.stdout.reconfigure(encoding="utf-8")

import argparse
import json
import os
import re
from itertools import combinations
from pathlib import Path
from types import SimpleNamespace

import numpy as np
from PIL import Image

# Mọi ngưỡng ở đây. Dòng có [NHẬN ĐỊNH] chưa có nguồn chính thức.
TH = {
    "max_edge": 2048,  # luật đã chốt: sprite rời và atlas tối đa 2048 (README tri thức mục 2)
    "name_re": r"(ui|gp|bg|vfx|ic|fx)(_[a-z0-9]+)+",  # quy ước phòng, mục 3
    "opaque_prefixes": ("bg_",),  # nền: RGB, không cần alpha
    "min_margin": 2,  # px từ mép ảnh tới bbox alpha > 0
    "pivot_tol": 2,  # px lệch tâm với tile
    "fake_band_frac": 0.10,  # bề rộng dải cạnh ảnh để dò caro giả  # [NHẬN ĐỊNH] hiệu chỉnh bằng bộ asset đầu tiên được duyệt
    "fake_checker_frac": 0.03,  # tỉ lệ chuyển ô xám/trắng trên diện tích dải  # [NHẬN ĐỊNH] hiệu chỉnh bằng bộ asset đầu tiên được duyệt
    "neutral_chroma": 12,  # max(RGB)-min(RGB) coi là xám  # [NHẬN ĐỊNH] hiệu chỉnh bằng bộ asset đầu tiên được duyệt
    "soft_edge_px": 4,  # bề rộng viền mềm trung bình tối đa  # [NHẬN ĐỊNH] hiệu chỉnh bằng bộ asset đầu tiên được duyệt
    "residue_alpha": 8,  # alpha dưới mức này mà khác 0 là rác
    "residue_frac": 0.001,  # tỉ lệ diện tích rác tối đa  # [NHẬN ĐỊNH] hiệu chỉnh bằng bộ asset đầu tiên được duyệt
    "halo_ring_px": 2,  # độ dày vành trong cạnh alpha
    "halo_dL": 15,  # vành sáng hơn lõi quá mức này (CIELAB L)  # [NHẬN ĐỊNH] hiệu chỉnh bằng bộ asset đầu tiên được duyệt
    "halo_white_frac": 0.05,  # tỉ lệ pixel RGB trên 240 ở alpha dưới 255  # [NHẬN ĐỊNH] hiệu chỉnh bằng bộ asset đầu tiên được duyệt
    "bleed_zone_px": 2,  # vùng alpha 0 sát hình cần có màu đúng
    "bleed_de": 5,  # delta E tối đa so màu lan từ hình
    "bleed_bad_frac": 0.10,  # tỉ lệ pixel sai màu trong vùng trước khi WARN  # [NHẬN ĐỊNH] hiệu chỉnh bằng bộ asset đầu tiên được duyệt
    "bleed_fix_px": 4,  # số pixel lan khi --fix-bleed (padding Unity mặc định 4)
    "palette_k": 7,  # k-means 6..8
    "palette_mean_de": 12,  # [NHẬN ĐỊNH] hiệu chỉnh bằng bộ asset đầu tiên được duyệt
    "palette_max_de": 25,  # [NHẬN ĐỊNH] hiệu chỉnh bằng bộ asset đầu tiên được duyệt
    "palette_min_share": 0.02,  # bỏ cụm nhỏ hơn 2% (viền khử răng cưa)
    "contrast_min": 3.0,  # WCAG: dưới mức này là FAIL cho mọi loại
    "contrast_text": 4.5,  # chữ thường FAIL dưới mức này; quân 3.0..4.5 là WARN
    "cvd_de": 10,  # delta E 2000 tối thiểu giữa hai màu quân sau mô phỏng  # [NHẬN ĐỊNH] hiệu chỉnh bằng bộ asset đầu tiên được duyệt
    "ssim_min": 0.8,  # [NHẬN ĐỊNH] hiệu chỉnh bằng bộ asset đầu tiên được duyệt
    "blur_min_var": 50,  # phương sai Laplacian tối thiểu  # [NHẬN ĐỊNH] hiệu chỉnh bằng bộ asset đầu tiên được duyệt
    "dup_bits": 4,  # khoảng cách Hamming dHash 64 bit tối đa coi là trùng  # [NHẬN ĐỊNH] hiệu chỉnh bằng bộ asset đầu tiên được duyệt
    "dup_color_de": 5,  # trùng hình nhưng khác màu là biến thể, không phải trùng
}

# Machado 2009, severity 1.0, trên RGB tuyến tính
CVD = {
    "protan": np.array([[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]]),
    "deutan": np.array([[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.011820, 0.042940, 0.968881]]),
    "tritan": np.array([[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.303900]]),
}
PNG_SIG = b"\x89PNG\r\n\x1a\n"
OFFS = [(dy, dx) for dy in (-1, 0, 1) for dx in (-1, 0, 1) if (dy, dx) != (0, 0)]

# ---------- toán ảnh ----------


def shift(a, dy, dx):
    """o[y, x] = a[y-dy, x-dx], ngoài biên là 0."""
    h, w = a.shape[:2]
    o = np.zeros_like(a)
    o[max(dy, 0):h + min(dy, 0), max(dx, 0):w + min(dx, 0)] = a[max(-dy, 0):h + min(-dy, 0), max(-dx, 0):w + min(-dx, 0)]
    return o


def dilate(m, n):
    for _ in range(n):
        m = m | np.logical_or.reduce([shift(m, dy, dx) for dy, dx in OFFS])
    return m


def erode(m, n):
    return ~dilate(~m, n)  # ngoài biên coi như nằm trong mask


def bleed(rgb, alpha, iters):
    """Lan màu ra ngoài mỗi vòng 1 px, lấy trung bình các láng giềng đã có màu."""
    out = rgb.astype(float)
    # Gốc là pixel đặc (alpha 255) để màu viền trắng ở alpha nửa trong suốt không lan ra; sprite mảnh không có thì hạ về 128
    filled = alpha == 255 if (alpha == 255).any() else alpha >= 128
    for _ in range(iters):
        w = filled.astype(float)
        s = sum(shift(out * w[..., None], dy, dx) for dy, dx in OFFS)
        n = sum(shift(w, dy, dx) for dy, dx in OFFS)
        new = ~filled & (n > 0)
        out[new] = s[new] / n[new][:, None]
        filled = filled | new
    return out


def to_linear(c):
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def to_lab(rgb):
    lin = to_linear(np.asarray(rgb, float) / 255)
    m = np.array([[0.4124564, 0.3575761, 0.1804375], [0.2126729, 0.7151522, 0.0721750], [0.0193339, 0.1191920, 0.9503041]])
    xyz = lin @ m.T / np.array([0.95047, 1.0, 1.08883])
    f = np.where(xyz > (6 / 29) ** 3, np.cbrt(xyz), xyz / (3 * (6 / 29) ** 2) + 4 / 29)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)


def de2000(p, q):
    """CIEDE2000, p và q là mảng Lab broadcast được (kích thước cuối 3)."""
    L1, a1, b1 = p[..., 0], p[..., 1], p[..., 2]
    L2, a2, b2 = q[..., 0], q[..., 1], q[..., 2]
    cm7 = ((np.hypot(a1, b1) + np.hypot(a2, b2)) / 2) ** 7
    g = 0.5 * (1 - np.sqrt(cm7 / (cm7 + 25 ** 7)))
    a1p, a2p = (1 + g) * a1, (1 + g) * a2
    c1, c2 = np.hypot(a1p, b1), np.hypot(a2p, b2)
    h1, h2 = np.degrees(np.arctan2(b1, a1p)) % 360, np.degrees(np.arctan2(b2, a2p)) % 360
    z = c1 * c2 == 0
    dh = h2 - h1
    dh = np.where(dh > 180, dh - 360, np.where(dh < -180, dh + 360, dh))
    dh = np.where(z, 0, dh)
    dH = 2 * np.sqrt(c1 * c2) * np.sin(np.radians(dh) / 2)
    Lm, cmp_ = (L1 + L2) / 2, (c1 + c2) / 2
    hs = h1 + h2
    hm = np.where(z, hs, np.where(np.abs(h1 - h2) <= 180, hs / 2, np.where(hs < 360, (hs + 360) / 2, (hs - 360) / 2)))
    T = 1 - 0.17 * np.cos(np.radians(hm - 30)) + 0.24 * np.cos(np.radians(2 * hm)) + 0.32 * np.cos(np.radians(3 * hm + 6)) - 0.20 * np.cos(np.radians(4 * hm - 63))
    rc = 2 * np.sqrt(cmp_ ** 7 / (cmp_ ** 7 + 25 ** 7))
    rt = -np.sin(np.radians(60 * np.exp(-(((hm - 275) / 25) ** 2)))) * rc
    sl = 1 + 0.015 * (Lm - 50) ** 2 / np.sqrt(20 + (Lm - 50) ** 2)
    x, y, w = (L2 - L1) / sl, (c2 - c1) / (1 + 0.045 * cmp_), dH / (1 + 0.015 * cmp_ * T)
    return np.sqrt(x ** 2 + y ** 2 + w ** 2 + rt * y * w)


def simulate_cvd(rgb, m):
    s = np.clip(to_linear(np.asarray(rgb, float) / 255) @ m.T, 0, 1)
    return np.where(s <= 0.0031308, 12.92 * s, 1.055 * s ** (1 / 2.4) - 0.055) * 255


def kmeans(x, k, iters=15):
    """Khởi tạo farthest-point để kết quả xác định, không cần seed ngẫu nhiên."""
    c = [x[0]]
    for _ in range(k - 1):
        c.append(x[np.min([((x - ci) ** 2).sum(1) for ci in c], axis=0).argmax()])
    c = np.array(c)
    for _ in range(iters):
        lab = ((x[:, None] - c[None]) ** 2).sum(2).argmin(1)
        for j in range(k):
            if (lab == j).any():
                c[j] = x[lab == j].mean(0)
    return c, np.bincount(lab, minlength=k)


def ssim(a, b):
    """SSIM theo khối không chồng lấn, đủ để so bản gốc với bản thu nhỏ rồi phóng lại."""
    n = min(8, *a.shape)
    H, W = a.shape[0] // n * n, a.shape[1] // n * n
    blk = lambda x: x[:H, :W].reshape(H // n, n, W // n, n).transpose(0, 2, 1, 3).reshape(H // n, W // n, -1)
    a, b = blk(a), blk(b)
    ma, mb = a.mean(2), b.mean(2)
    cov = ((a - ma[..., None]) * (b - mb[..., None])).mean(2)
    c1, c2 = (0.01 * 255) ** 2, (0.03 * 255) ** 2
    return float((((2 * ma * mb + c1) * (2 * cov + c2)) / ((ma ** 2 + mb ** 2 + c1) * (a.var(2) + b.var(2) + c2))).mean())


def hex2rgb(h):
    h = h.lstrip("#")
    return [int(h[i:i + 2], 16) for i in (0, 2, 4)]


def rel_lum(rgb):
    return float(to_linear(np.asarray(rgb, float) / 255) @ [0.2126, 0.7152, 0.0722])


def gray_over_mid(A):
    a = A.alpha / 255
    return (A.rgb @ [0.299, 0.587, 0.114]) * a + 128 * (1 - a)


def by_prefix(d, stem):
    ks = [k for k in d if stem.startswith(k)]
    return d[max(ks, key=len)] if ks else None


def starts(lst, stem):
    return any(stem.startswith(p) for p in lst)


# ---------- các kiểm theo từng file: trả (kết quả, số đo) ----------


def c_format_mode(A):
    bad = []
    if A.depth == 16:
        bad.append("16-bit")
    if A.ctype == 3:
        bad.append("palette mode")
    elif A.ctype in (0, 4):
        bad.append("ảnh xám")
    elif A.ctype == 2 and not A.opaque:
        bad.append("RGB không alpha (chỉ nền bg_ được RGB)")
    return ("FAIL" if bad else "PASS"), f"color_type={A.ctype} depth={A.depth}" + (": " + ", ".join(bad) if bad else "")


def c_size_multiple4(A):
    bad = [v for v in (A.w, A.h) if v % 4]
    if A.atlas:
        bad += [v for v in (A.w, A.h) if v & (v - 1)]
    note = "atlas lũy thừa 2" if A.atlas else "bội 4"
    return ("FAIL" if bad else "PASS"), f"{A.w}x{A.h}, yêu cầu {note}"


def c_size_max(A):
    cap = min(by_prefix(A.cfg.get("max_edge", {}), A.stem) or TH["max_edge"], TH["max_edge"])
    e = max(A.w, A.h)
    return ("FAIL" if e > cap else "PASS"), f"cạnh dài {e}, trần {cap}"


def c_alpha_exists(A):
    a = A.alpha
    if a.min() > 0:
        return "FAIL", f"alpha min={a.min()}, không có pixel trong suốt"
    touch = sum([a[0].min() == 0, a[-1].min() == 0, a[:, 0].min() == 0, a[:, -1].min() == 0])
    # Có alpha 0 nhưng không chạm đủ 4 cạnh là WARN: khung UI tràn cạnh là hợp lệ
    return ("PASS" if touch == 4 else "WARN"), f"alpha min=0, cạnh chạm alpha 0: {touch}/4"


def c_alpha_fake_checker(A):
    b = max(4, round(TH["fake_band_frac"] * min(A.w, A.h)))
    band = np.zeros((A.h, A.w), bool)
    band[:b] = band[-b:] = True
    band[:, :b] = band[:, -b:] = True
    g = A.rgb.astype(int)
    neutral = (g.max(2) - g.min(2) <= TH["neutral_chroma"]) & (A.alpha == 255)
    gr = g.mean(2)
    step = lambda d: (d >= 12) & (d <= 150)  # bước sáng giữa hai ô caro
    sw = neutral[:, 1:] & neutral[:, :-1] & band[:, 1:] & step(np.abs(np.diff(gr, axis=1)))
    sv = neutral[1:] & neutral[:-1] & band[1:] & step(np.abs(np.diff(gr, axis=0)))
    frac = (sw.sum() + sv.sum()) / band.sum()
    return ("FAIL" if frac > TH["fake_checker_frac"] else "PASS"), f"chuyển ô xám/trắng {frac:.1%} dải cạnh (tối đa {TH['fake_checker_frac']:.0%})"


def c_alpha_soft_edge(A):
    solid = A.alpha >= 128
    boundary = solid & ~erode(solid, 1)
    if not boundary.any():
        return "PASS", "không có viền"
    soft = ((A.alpha > 0) & (A.alpha < 255)).sum()
    width = soft / boundary.sum()
    return ("WARN" if width > TH["soft_edge_px"] else "PASS"), f"bề rộng viền mềm ~{width:.1f} px (tối đa {TH['soft_edge_px']})"


def c_alpha_residue(A):
    low = (A.alpha > 0) & (A.alpha < TH["residue_alpha"])
    nb = np.maximum.reduce([shift(A.alpha, dy, dx) for dy, dx in OFFS])
    lone = low & (nb < TH["residue_alpha"])  # đuôi khử răng cưa nằm cạnh pixel đặc nên không tính
    frac = lone.sum() / lone.size
    return ("FAIL" if frac > TH["residue_frac"] else "PASS"), f"alpha rác lẻ loi {lone.sum()} px = {frac:.2%} (tối đa {TH['residue_frac']:.1%})"


def c_halo_white(A):
    vis = A.alpha > 0
    core = erode(A.alpha == 255, TH["halo_ring_px"])
    ring = vis & ~core
    if not ring.any() or not core.any():
        return "PASS", "không có vành/lõi để so"
    # shortcut: so với lõi toàn ảnh thay vì lõi gần nhất; nâng cấp khi sprite có viền trắng hợp lệ báo nhầm
    dL = to_lab(A.rgb[ring])[:, 0].mean() - to_lab(A.rgb[core])[:, 0].mean()
    white = ((A.rgb[ring].min(1) > 240) & (A.alpha[ring] < 255)).mean()
    bad = dL > TH["halo_dL"] or white > TH["halo_white_frac"]
    return ("FAIL" if bad else "PASS"), f"vành sáng hơn lõi {dL:+.1f} L, pixel trắng ở alpha<255: {white:.1%}"


def c_bleed_present(A):
    z0 = A.alpha == 0
    seeds = A.alpha >= 128
    if not z0.any() or not seeds.any():
        return "PASS", "không có vùng alpha 0 hoặc không có hình"
    ref = bleed(A.rgb, A.alpha, TH["bleed_fix_px"])
    zone = z0 & dilate(A.alpha > 0, TH["bleed_zone_px"])
    if not zone.any():
        return "PASS", "không có alpha 0 sát hình"
    bad = (de2000(to_lab(A.rgb[zone]), to_lab(ref[zone])) >= TH["bleed_de"]).mean()
    return ("WARN" if bad > TH["bleed_bad_frac"] else "PASS"), f"{bad:.1%} pixel alpha 0 sát hình sai màu (delta E >= {TH['bleed_de']}); sửa bằng --fix-bleed"


def bbox(A):
    ys, xs = np.nonzero(A.alpha)
    return (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1) if len(xs) else None


def c_padding_margin(A):
    if A.atlas:
        return "SKIP", "atlas xếp sát mép theo padding của packer"
    bb = bbox(A)
    if bb is None:
        return "FAIL", "ảnh rỗng (alpha 0 toàn bộ)"
    m = min(bb[0], bb[1], A.w - bb[2], A.h - bb[3])
    return ("FAIL" if m < TH["min_margin"] else "PASS"), f"lề nhỏ nhất {m} px (tối thiểu {TH['min_margin']})"


def c_pivot_centered(A):
    if not starts(A.cfg.get("tile_prefixes", []), A.stem):
        return "SKIP", "cần config: tile_prefixes khớp tên file"
    bb = bbox(A)
    if bb is None:
        return "FAIL", "ảnh rỗng"
    dx, dy = (bb[0] + bb[2]) / 2 - A.w / 2, (bb[1] + bb[3]) / 2 - A.h / 2
    return ("FAIL" if max(abs(dx), abs(dy)) > TH["pivot_tol"] else "PASS"), f"lệch tâm dx={dx:+.1f} dy={dy:+.1f} px (tối đa {TH['pivot_tol']})"


def c_palette_sync(A):
    pal = A.cfg.get("palette")
    if not pal:
        return "SKIP", "cần config: palette"
    px = A.rgb[A.alpha > 200]
    if len(px) < TH["palette_k"]:
        return "SKIP", "quá ít pixel đặc"
    c, n = kmeans(to_lab(px[::max(1, len(px) // 4000)]), TH["palette_k"])
    keep = n / n.sum() >= TH["palette_min_share"]
    d = de2000(c[keep][:, None], to_lab(np.array([hex2rgb(h) for h in pal]))[None]).min(1)
    mean, mx = (d * n[keep]).sum() / n[keep].sum(), d.max()
    bad = mean >= TH["palette_mean_de"] or mx >= TH["palette_max_de"]
    return ("FAIL" if bad else "PASS"), f"delta E trung bình {mean:.1f} (dưới {TH['palette_mean_de']}), tối đa {mx:.1f} (dưới {TH['palette_max_de']})"


def c_tiny_legibility(A):
    D = A.cfg.get("display_px")
    if not D:
        return "SKIP", "cần config: display_px"
    if max(A.w, A.h) <= D:
        return "SKIP", f"ảnh không lớn hơn cỡ hiển thị {D} px"
    g = Image.fromarray(gray_over_mid(A).round().astype(np.uint8))
    s = D / max(A.w, A.h)
    up = g.resize((max(1, round(A.w * s)), max(1, round(A.h * s))), Image.LANCZOS).resize((A.w, A.h), Image.BICUBIC)
    v = ssim(np.asarray(g, float), np.asarray(up, float))
    # shortcut: chỉ đo SSIM thu rồi phóng lại; contrast ở cỡ nhỏ do contrast_wcag lo qua text_pairs
    return ("WARN" if v < TH["ssim_min"] else "PASS"), f"SSIM {v:.3f} ở {D} px (tối thiểu {TH['ssim_min']})"


def c_blur_sharp(A):
    g = gray_over_mid(A)
    if min(g.shape) < 3:
        return "SKIP", "ảnh quá nhỏ"
    lap = -4 * g[1:-1, 1:-1] + g[:-2, 1:-1] + g[2:, 1:-1] + g[1:-1, :-2] + g[1:-1, 2:]
    v = lap.var()
    return ("WARN" if v < TH["blur_min_var"] else "PASS"), f"phương sai Laplacian {v:.0f} (tối thiểu {TH['blur_min_var']})"


def c_garbage_text(A):
    return "SKIP", "không có OCR (pytesseract/easyocr) trên máy, soi mắt"


def c_dup_check(A):
    g = Image.fromarray(gray_over_mid(A).round().astype(np.uint8)).resize((9, 8), Image.LANCZOS)
    arr = np.asarray(g, int)
    bits = (arr[:, 1:] > arr[:, :-1]).ravel()
    solid = A.rgb[A.alpha > 200]
    lab = to_lab(solid.mean(0) if len(solid) else np.zeros(3))
    for name, b, l in A.dups:
        d = int((b != bits).sum())
        if d <= TH["dup_bits"] and de2000(lab, l) < TH["dup_color_de"]:
            A.dups.append((A.stem, bits, lab))
            return "WARN", f"gần trùng {name} (Hamming {d}/64)"
    A.dups.append((A.stem, bits, lab))
    return "PASS", "không trùng file nào đã xét"


def c_naming(A):
    ok = re.fullmatch(TH["name_re"], A.stem) is not None
    return ("PASS" if ok else "FAIL"), ("khớp quy ước" if ok else "sai quy ước loai_ten_trangthai (chữ thường, gạch dưới, tiền tố ui/gp/bg/vfx/ic/fx)")


def c_file_size(A):
    budget = by_prefix(A.cfg.get("budget_kb", {}), A.stem)
    if budget is None:
        return "SKIP", "cần config: budget_kb khớp tiền tố"
    kb = os.path.getsize(A.path) / 1024
    return ("FAIL" if kb > budget else "PASS"), f"{kb:.1f} KB, ngân sách {budget} KB"


# (tên, hàm, cần alpha)
CHECKS = [
    ("format_mode", c_format_mode, False), ("size_multiple4", c_size_multiple4, False), ("size_max", c_size_max, False),
    ("alpha_exists", c_alpha_exists, True), ("alpha_fake_checker", c_alpha_fake_checker, True),
    ("alpha_soft_edge", c_alpha_soft_edge, True), ("alpha_residue", c_alpha_residue, True),
    ("halo_white", c_halo_white, True), ("bleed_present", c_bleed_present, True),
    ("padding_margin", c_padding_margin, True), ("pivot_centered", c_pivot_centered, True),
    ("palette_sync", c_palette_sync, False), ("tiny_legibility", c_tiny_legibility, False),
    ("blur_sharp", c_blur_sharp, False), ("garbage_text", c_garbage_text, False),
    ("dup_check", c_dup_check, False), ("naming", c_naming, False), ("file_size", c_file_size, False),
]

# ---------- kiểm theo config (không gắn file) ----------


def context_rows(cfg):
    rows = []
    add = lambda c, r, m: rows.append({"file": "(config)", "check": c, "result": r, "measure": m})
    pairs = cfg.get("text_pairs")
    if not pairs:
        add("contrast_wcag", "SKIP", "cần config: text_pairs")
    for p in pairs or []:
        l1, l2 = sorted((rel_lum(hex2rgb(p["fg"])), rel_lum(hex2rgb(p["bg"]))), reverse=True)
        ratio, kind = (l1 + 0.05) / (l2 + 0.05), p.get("kind", "piece")
        need = TH["contrast_text"] if kind == "text" else TH["contrast_min"]
        st = "FAIL" if ratio < need else ("WARN" if kind == "piece" and ratio < TH["contrast_text"] else "PASS")
        add("contrast_wcag", st, f"{p.get('name', kind)}: {ratio:.2f}:1, loại {kind}, FAIL dưới {need}")
    pieces = cfg.get("piece_colors")
    if not pieces or len(pieces) < 2:
        add("cvd_distinct", "SKIP", "cần config: piece_colors (từ 2 màu)")
        return rows
    names = list(pieces)
    rgb = np.array([hex2rgb(pieces[n]) for n in names])
    bad, lowest = [], 999.0
    for sim, m in CVD.items():
        lab = to_lab(simulate_cvd(rgb, m))
        for i, j in combinations(range(len(names)), 2):
            d = float(de2000(lab[i], lab[j]))
            lowest = min(lowest, d)
            if d < TH["cvd_de"]:
                bad.append(f"{names[i]}~{names[j]} {sim} {d:.1f}")
    add("cvd_distinct", "FAIL" if bad else "PASS", (f"cặp dưới {TH['cvd_de']}: " + "; ".join(bad) + "; cần thêm hình/kí hiệu") if bad else f"delta E nhỏ nhất {lowest:.1f} (tối thiểu {TH['cvd_de']})")
    return rows


# ---------- chạy ----------


def load(p):
    a = np.asarray(Image.open(p).convert("RGBA"))
    return a[..., :3], a[..., 3]


def analyze(p, rel, cfg, dups):
    rows = []
    add = lambda c, r, m: rows.append({"file": rel, "check": c, "result": r, "measure": m})
    head = p.read_bytes()[:26]
    if head[:8] != PNG_SIG:
        add("format_mode", "FAIL", "không phải PNG")
        return rows
    try:
        rgb, alpha = load(p)
    except Exception as e:
        add("format_mode", "FAIL", f"không đọc được: {e}")
        return rows
    stem = p.stem
    A = SimpleNamespace(stem=stem, path=p, h=alpha.shape[0], w=alpha.shape[1], rgb=rgb, alpha=alpha, cfg=cfg, dups=dups,
                        depth=head[24], ctype=head[25], opaque=stem.startswith(TH["opaque_prefixes"]),
                        atlas=starts(cfg.get("atlas_prefixes", []), stem))
    for name, fn, needs_alpha in CHECKS:
        if needs_alpha and A.opaque:
            add(name, "SKIP", "asset nền không cần alpha")
            continue
        try:
            add(name, *fn(A))
        except Exception as e:
            add(name, "FAIL", f"lỗi khi kiểm: {type(e).__name__}: {e}")
    return rows


def discover(target):
    t = Path(target)
    if t.is_file():
        return t.parent, [t]
    return t, sorted(p for p in t.rglob("*") if p.is_file() and p.suffix.lower() == ".png")


def run(target, cfg):
    root, files = discover(target)
    rows, dups = [], []
    for p in files:
        rows += analyze(p, p.relative_to(root).as_posix(), cfg, dups)
    return rows + context_rows(cfg)


def fix_bleed(target, out_dir):
    root, files = discover(target)
    out_dir = Path(out_dir)
    n = 0
    for p in files:
        dst = out_dir / p.relative_to(root)
        if dst.resolve() == p.resolve():
            raise SystemExit(f"Từ chối ghi đè file gốc: {p}")
        rgb, alpha = load(p)
        z0 = alpha == 0
        if not z0.any():
            continue
        res = rgb.copy()
        res[z0] = np.rint(bleed(rgb, alpha, TH["bleed_fix_px"])[z0]).astype(np.uint8)
        dst.parent.mkdir(parents=True, exist_ok=True)
        Image.fromarray(np.dstack([res, alpha]), "RGBA").save(dst, optimize=True)
        n += 1
    return n


def summary(rows):
    return {k: sum(r["result"] == k for r in rows) for k in ("FAIL", "WARN", "SKIP", "PASS")}


def print_table(rows, quiet=False):
    shown = [r for r in rows if not (quiet and r["result"] in ("PASS", "SKIP"))]
    wf = max([len(r["file"]) for r in shown] + [4])
    print(f"{'file'.ljust(wf)}  {'kiểm'.ljust(18)}  {'kết quả'.ljust(7)}  số đo")
    for r in shown:
        print(f"{r['file'].ljust(wf)}  {r['check'].ljust(18)}  {r['result'].ljust(7)}  {r['measure']}")
    s = summary(rows)
    print(f"\nTỔNG: {s['FAIL']} FAIL, {s['WARN']} WARN ({s['SKIP']} SKIP, {s['PASS']} PASS)")


def main():
    ap = argparse.ArgumentParser(description="Cổng kiểm asset phòng Art")
    ap.add_argument("target", help="thư mục hoặc file PNG")
    ap.add_argument("--config", help="gate.json")
    ap.add_argument("--json", help="ghi báo cáo JSON")
    ap.add_argument("--fix-bleed", metavar="THU_MUC_RA", help="ghi bản đã lan màu vào alpha 0, không ghi đè file gốc")
    ap.add_argument("-q", "--quiet", action="store_true", help="ẩn dòng PASS và SKIP")
    args = ap.parse_args()
    cfg = json.loads(Path(args.config).read_text(encoding="utf-8")) if args.config else {}
    rows = run(args.target, cfg)
    print_table(rows, args.quiet)
    if args.json:
        Path(args.json).write_text(json.dumps({"summary": summary(rows), "rows": rows}, ensure_ascii=False, indent=2), encoding="utf-8")
    if args.fix_bleed:
        print(f"--fix-bleed: đã ghi {fix_bleed(args.target, args.fix_bleed)} file vào {args.fix_bleed}")
    sys.exit(1 if summary(rows)["FAIL"] else 0)


if __name__ == "__main__":
    main()
