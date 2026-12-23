"""Ảnh gen thô trong goc/ -> 7 PNG nền trong 1024x1024. Chạy: python -I xu_ly.py
Dùng lại sach() và tach_doi() của bộ 12-23. File đó chạy thẳng khi import nên chỉ nạp phần hàm."""
import ast
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
from asset_gate import bleed  # noqa: E402

sys.stdout.reconfigure(encoding="utf8")
HERE = Path(__file__).resolve().parent
CU = HERE.parents[1] / "15-style-citizen-sleeper" / "vu-khi"
cay = ast.parse((CU / "xu_ly.py").read_text("utf8"))
cay.body = [n for n in cay.body if isinstance(n, ast.FunctionDef) and n.name in ("sach", "tach_doi")]
exec(compile(cay, "xu_ly_cu", "exec"))

# file gốc -> tên món (hai tên: tách trái, phải)
BAN = {
    HERE / "goc" / "tether-v1-1.png": ["plasma_tether"],
    HERE / "goc" / "stasis-rifle-v1-1.png": ["stasis_gun", "plasma_rifle"],
    CU / "goc" / "khai-thac-b1-v2-1.png": ["mining_drill"],
    HERE / "goc" / "thermal-salvage-v1-1.png": ["thermal_cutter", "salvage_cutter"],
    HERE / "goc" / "kich-nguon-v1-1.png": ["bo_kich_nguon"],
}


def luu(im, ten):
    im = im.crop(im.getbbox(alpha_only=True))
    k = 940 / max(im.size)
    im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    nen = Image.new("RGBA", (1024, 1024))
    nen.paste(im, ((1024 - im.width) // 2, (1024 - im.height) // 2))
    a = np.array(nen)
    al = a[..., 3]
    al[al < 16] = 0
    al[al >= 240] = 255
    a[..., :3][al == 0] = np.rint(bleed(a[..., :3], al, 4)[al == 0])
    Image.fromarray(a).save(HERE / f"gp_{ten}.png", optimize=True)


def doi_do_sang_nau(im):
    """Plasma Rifle: đỏ rượu -> nâu da #9C6B4E (2026-12-24), giữ sáng tối. Đỏ dành cho Bộ kích nguồn."""
    a = np.array(im.convert("RGBA"))
    hsv = np.array(Image.fromarray(a[..., :3]).convert("HSV")).astype(float)
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    do = ((h >= 224) | (h <= 11)) & (s > 60) & (a[..., 3] > 0)  # thang 0-255: hue 315 tới 15 độ
    assert do.sum() > 1000, "không thấy mảng đỏ để đổi"
    dich = np.array(Image.new("RGB", (1, 1), "#9C6B4E").convert("HSV"))[0, 0].astype(float)
    hsv[..., 0][do] = dich[0]
    hsv[..., 1][do] = np.clip(s[do] * dich[1] / np.median(s[do]), 0, 255)
    hsv[..., 2][do] = np.clip(v[do] * dich[2] / np.median(v[do]), 0, 255)
    moi = np.array(Image.fromarray(hsv.round().astype(np.uint8), "HSV").convert("RGB"))
    a[..., :3][do] = moi[do]
    return Image.fromarray(a)


for nguon, ten in BAN.items():
    if not nguon.exists():
        print("chưa có", nguon.name)
        continue
    im = Image.open(nguon)
    assert im.mode == "RGBA" and im.getextrema()[3][0] == 0, f"{nguon.name}: nền không trong"
    for t, b in zip(ten, tach_doi(sach(im)) if len(ten) == 2 else [sach(im)], strict=True):
        luu(doi_do_sang_nau(b) if t == "plasma_rifle" else b, t)
    print("xong", *ten)
