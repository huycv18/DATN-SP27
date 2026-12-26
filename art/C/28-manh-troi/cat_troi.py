"""ART-81: ba tờ GPT -> 16 mảnh vỡ trôi tầng giữa ở xuat/. Chạy: python -B -X utf8 cat_troi.py [hệ sáng, mặc định SANG]"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as nd

H = Path(__file__).resolve().parent
sys.path.insert(0, str(H.parent / "20-vu-khi/bac-2"))
from icon_b2 import tach_nen  # noqa: E402

RA = H / "xuat"
NEN = (0, 200, 60)
SANG, NHAT = .9, .85  # hạ sáng và nhạt màu để nằm sau người, dưới vật nhặt
# tờ -> (số cột, {tên theo thứ tự trái sang phải, trên xuống dưới: cạnh dài px ở 108 px mỗi u})
TO = {"gpt-1": (3, {"vo-soc": 384, "dam": 318, "ong": 290, "nap": 256, "cua-so": 276, "pin": 330}),
      "gpt-2": (3, {"suon": 400, "cap": 236, "quat": 222, "thung": 246, "lan-can": 340, "san": 306}),
      "gpt-3b": (2, {"da-1": 372, "da-2": 196, "bang-1": 300, "bang-2": 214})}


def chinh(im, sang):
    """Khử ám nền, nhạt màu, ghìm chỗ sáng để không có điểm gần trắng."""
    a = np.asarray(im).astype(float)
    # nền xanh ám vào mép: tranh không có màu lục nên lục không được vượt hai kênh kia
    r, g, b = (a[..., i] for i in range(3))
    a[..., 1] = np.minimum(g, np.where(b > r, (r + b) / 2, r))
    xam = a[..., :3] @ (.3, .59, .11)
    a[..., 3][a[..., 3] > 235] = 255
    a[..., 3][a[..., 3] < 10] = 0
    a[..., :3] = (xam[..., None] * (1 - NHAT) + a[..., :3] * NHAT) * sang
    m = a[..., :3].max(2, keepdims=True)
    a[..., :3] *= np.where(m > 165, 165 + (m - 165) * .35, m) / np.maximum(m, 1)
    return Image.fromarray(a.clip(0, 255).round().astype("uint8"))


def cat(sang=SANG):
    RA.mkdir(exist_ok=True)
    ra = {}
    for to, (cot, mon) in TO.items():
        im = tach_nen(Image.open(H / f"{to}.png"), NEN)
        a = np.array(im)
        l, _ = nd.label(a[..., 3] > 0, np.ones((3, 3)))
        dt = np.bincount(l.ravel())
        dt[0] = 0
        lon = [i for i in np.argsort(-dt) if dt[i] > 4000]
        assert len(lon) == len(mon), (to, "số mảnh trên tờ", len(lon), "cần", len(mon))
        hang = len(mon) // cot
        tam = {i: nd.center_of_mass(l == i) for i in lon}
        o = {(int(y * hang / im.height), int(x * cot / im.width)): i for i, (y, x) in tam.items()}
        assert len(o) == len(mon), (to, "hai mảnh chung một ô", tam)
        for k, (ten, dai) in enumerate(mon.items()):
            b = a.copy()
            b[..., 3] *= l == o[k // cot, k % cot]
            m = Image.fromarray(b)
            hop = m.getbbox(alpha_only=True)
            assert min(hop[:2]) > 2 and hop[2] < im.width - 2 and hop[3] < im.height - 2, (ten, "chạm mép tờ")
            m = m.crop(hop)
            s = dai / max(m.size)
            m = m.resize((round(m.width * s), round(m.height * s)), Image.LANCZOS)
            ra[ten] = chinh(m, sang * (.86 if "bang" in ten else 1))
            ra[ten] = ra[ten].crop(ra[ten].getbbox(alpha_only=True))
            ra[ten].save(RA / f"troi-{ten}.webp", quality=88, alpha_quality=100, method=6)
    return ra


def kiem():
    """Cổng: đủ 16, cỡ, ruột đục hẳn, mép không lem xanh, không điểm sáng chói hay xanh ngọc."""
    fs = sorted(RA.glob("troi-*.webp"))
    assert len(fs) == 16, len(fs)
    tong = mo = 0
    hong = []
    for f in fs:
        a = np.asarray(Image.open(f).convert("RGBA")).astype(int)
        r, g, b, al = (a[..., i] for i in range(4))
        nhoe = nd.binary_erosion((al > 12) & (al < 243), np.ones((3, 3))).sum()  # mép mịn chỉ dày 1 tới 2 điểm, dày hơn là có chỗ trong mờ
        xanh = int(((g > np.maximum(r, b) + 12) & (al > 40)).sum())
        ngoc = int(((np.minimum(g, b) > r + 30) & (al > 40)).sum())
        tong += f.stat().st_size
        mo += a.size
        print(f"{f.stem:14} {a.shape[1]:>3}x{a.shape[0]:<3} trong mờ {nhoe}, lem xanh {xanh}, xanh ngọc {ngoc}, sáng nhất {int(np.percentile(a[..., :3][al > 200].max(1), 99))}")
        hong += [f.stem] * (not (150 <= max(a.shape[:2]) <= 400 and nhoe == 0 and xanh < 20 and ngoc < 20))
    print(f"tổng {tong / 1024:.0f} KB, mở ra {mo / 1048576:.1f} MB")
    assert not hong, hong
    assert tong < 400 * 1024 and mo < 8 * 1048576


if __name__ == "__main__":
    cat(*map(float, sys.argv[1:]))
    kiem()
