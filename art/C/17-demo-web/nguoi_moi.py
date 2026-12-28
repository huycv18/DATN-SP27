"""GD-144: hình 2D của Jonas và Mei cho màn Home, màn chọn nhân vật và khung thoại, tách từ tranh của Thơ. Không vẽ lại mặt, dáng, màu.
python -B -X utf8 nguoi_moi.py jonas|mei -> greybox-web/anh/{ui/tranh/dung-*,tam-concept/nen/nen-home-*,tam-concept/chan-dung/*_binh_thuong}.webp"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
D = Path(__file__).resolve().parent; TRANH = D.parent / "16-concept-art-v2/nhan-vat/chinh"; RA = D.parents[2] / "projects/game-moi/greybox-web/anh"
MUC, KINH = np.array((31, 27, 66.)), (199, 203, 216)
# kinh: vùng kính mũ trên dáng đồ ngoài, kính cùng màu nền tờ thì tô màu kính ở tranh bay thay vì khoét thủng.
# dung: (file, x trái phải của dáng đồ ngoài, cao so với Việt 620 px). bay: (file, cao cả lửa px). mat: (x, y giữa hai mắt trên dáng đồ trạm, lần phóng, chỗ đặt trên hình 512)
NGUOI = {"jonas": dict(dung=("jonas-hai-bo-v6", 900, 1672, .94), bay=("bay-jonas-v2", 640), mat=("jonas-hai-bo-v6", 424, 95, 1.75, 292, 176)),
         "mei": dict(dung=("mei-hai-bo-v11", 900, 1672, .82), bay=("bay-mei-v4", 560), mat=("mei-hai-bo-v11", 474, 98, 1.9, 290, 190), kinh=(235, 50, 360, 165))}


def tach(im, kinh=None):
    """Bỏ nền xám loang từ mép và nền kẹt trong lỗ kín, trả mép về màu mực để không viền sáng trên nền tối."""
    c = np.asarray(im.convert("RGB"), float); nen = np.median(c[:10].reshape(-1, 3), 0); lech = np.abs(c - nen).max(2)
    l, _ = nd.label(lech < 16); n = np.bincount(l.ravel()); n[0] = 0
    vien = np.unique(np.r_[l[0], l[-1], l[:, 0], l[:, -1]]); ngoai = np.isin(l, vien[vien > 0])
    for i in np.flatnonzero(n > 40):
        if i not in vien and lech[l == i].mean() < 7:
            y, x = nd.center_of_mass(l == i)
            if kinh and kinh[0] < x < kinh[2] and kinh[1] < y < kinh[3]: c[l == i] = KINH
            else: ngoai |= l == i
    a = np.where(ngoai, 0., 1.); mep = nd.binary_dilation(ngoai, iterations=2) & ~ngoai
    k = np.clip(((nen - c) @ (nen - MUC)) / ((nen - MUC) @ (nen - MUC)) * 1.05, 0, 1); a[mep] = k[mep]; r = c.copy(); r[mep] = MUC
    l, _ = nd.label(a > 0); n = np.bincount(l.ravel()); n[0] = 0; a[l != n.argmax()] = 0
    return Image.fromarray(np.dstack([r, a * 255]).round().astype("uint8"), "RGBA")


def luu(im, f, q=90):
    im.save(RA / f, quality=q, method=6); print(f, im.size, (RA / f).stat().st_size // 1024, "KB")


def lam(ai):
    k = NGUOI[ai]; f, x0, x1, cao = k["dung"]; a = tach(Image.open(TRANH / f"{f}.png").crop((x0, 0, x1, 941)), k.get("kinh")); a = a.crop(a.getbbox()); h = round(620 * cao)
    a = a.convert("RGBa").resize((round(a.width * h / a.height), h), Image.LANCZOS).convert("RGBA"); o = Image.new("RGBA", (a.width, 620)); o.paste(a, (0, 620 - h)); luu(o, f"ui/tranh/dung-{ai}.webp")
    a = tach(Image.open(TRANH / f"{k['bay'][0]}.png")); a = a.crop(a.getbbox()); luu(a.convert("RGBa").resize((round(a.width * k["bay"][1] / a.height), k["bay"][1]), Image.LANCZOS).convert("RGBA"), f"tam-concept/nen/nen-home-{ai}.webp")
    f, x, y, p, X, Y = k["mat"]; w = 512 / p; hop = tuple(round(v) for v in (x - X / p, y - Y / p, x - X / p + w, y - Y / p + w)); g = Image.open(TRANH / f"{f}.png").convert("RGB")
    n = Image.new("RGB", (836, 941 + 200), tuple(int(v) for v in np.median(np.asarray(g)[:10].reshape(-1, 3), 0))); n.paste(g.crop((0, 0, 836, 941)), (0, 200)); a = tach(n).crop((hop[0], hop[1] + 200, hop[2], hop[3] + 200))
    luu(a.convert("RGBa").resize((512, 512), Image.LANCZOS).convert("RGBA"), f"tam-concept/chan-dung/{ai}_binh_thuong.webp", 80)


if __name__ == "__main__":
    for ai in sys.argv[1:]: lam(ai)
