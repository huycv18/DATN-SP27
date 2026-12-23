"""Ảnh gen thô trong goc/ -> 12 PNG nền trong. Chạy: python -I xu_ly.py
Chọn bản dùng ở bảng BAN. Ảnh b23 có hai món cạnh nhau, tách ở cột trống giữa."""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
from asset_gate import bleed  # noqa: E402

sys.stdout.reconfigure(encoding="utf8")
HERE = Path(__file__).resolve().parent
CANH, DAI = 1024, 940  # canvas vuông, cạnh dài nhất của món
TEN = ["khai-thac", "lao-tu", "dui-xung", "sung-luoi"]
BAN = {f"{t}-b1": "v1" for t in TEN} | {f"{t}-b23": "v1" for t in TEN} | {"khai-thac-b1": "v2", "dui-xung-b1": "v2"}


def sach(im):
    """Bỏ alpha rác và đốm rời nhỏ."""
    a = np.array(im.convert("RGBA"))
    al = a[..., 3]
    al[al < 16] = 0
    nhan, n = ndimage.label(al > 0, structure=np.ones((3, 3)))
    if n:
        co = ndimage.sum_labels(np.ones_like(al, dtype=np.int64), nhan, range(1, n + 1))
        al[np.isin(nhan, 1 + np.flatnonzero(co < co.max() * 0.004))] = 0
    return Image.fromarray(a)


def tach_doi(im):
    """Tách hai món: gom mảng liền, mảng nào tâm ở nửa trái thuộc món trái."""
    a = np.array(im)
    nhan, n = ndimage.label(a[..., 3] > 0, structure=np.ones((3, 3)))
    co = ndimage.sum_labels(np.ones(nhan.shape), nhan, range(1, n + 1))
    lon = np.argsort(co)[::-1][:2] + 1
    assert n >= 2 and co[lon[1] - 1] > co[lon[0] - 1] * 0.25, "Hai món dính nhau hoặc thiếu một món"
    tam = [c[1] for c in ndimage.center_of_mass(a[..., 3] > 0, nhan, range(1, n + 1))]
    moc = sorted(tam[i - 1] for i in lon)
    giua = sum(moc) / 2
    ra = []
    for chon in ([i for i in range(1, n + 1) if tam[i - 1] < giua], [i for i in range(1, n + 1) if tam[i - 1] >= giua]):
        b = a.copy()
        b[..., 3][~np.isin(nhan, chon)] = 0
        ra.append(Image.fromarray(b))
    return ra


# Ký hiệu vòng tròn bậc 3 như ảnh mốc: (x, y, bán kính) trên canvas 1024. Dùi xung đã có sẵn từ lượt gen.
VONG = {"gp_khai_thac_b3": (652, 462, 30), "gp_lao_tu_b3": (603, 442, 25), "gp_sung_luoi_b3": (794, 364, 26)}


def vong(r, nghieng=17, ep=0.72, k=4):
    """Hai vòng kem viền mực, ép dẹt và nghiêng theo mặt nắp, vẽ to 4 lần rồi thu lại cho mịn."""
    R = r * k
    o = Image.new("RGBA", (R * 2 + 8 * k,) * 2)
    d = ImageDraw.Draw(o)
    c = o.width / 2
    for ban_kinh, day in ((R, 0.20), (R * 0.46, 0.17)):
        for them, mau in ((1.6 * k, "#24304F"), (0, "#F3EFE6")):
            d.ellipse((c - ban_kinh - them, c - ban_kinh - them, c + ban_kinh + them, c + ban_kinh + them),
                      outline=mau, width=round(R * day + them * 2))
    o = o.resize((o.width, round(o.height * ep)), Image.LANCZOS).rotate(nghieng, Image.BICUBIC, expand=True)
    return o.resize((o.width // k, o.height // k), Image.LANCZOS)


def luu(im, ten):
    im = im.crop(im.getbbox(alpha_only=True))
    k = DAI / max(im.size)
    im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    nen = Image.new("RGBA", (CANH, CANH))
    nen.paste(im, ((CANH - im.width) // 2, (CANH - im.height) // 2))
    if ten in VONG:
        x, y, r = VONG[ten]
        v = vong(r)
        nen.alpha_composite(v, (x - v.width // 2, y - v.height // 2))
    a = np.array(nen)
    al = a[..., 3]
    al[al < 16] = 0  # quầng rác sau khi thu phóng
    al[al >= 240] = 255  # ảnh gen để ruột món bán trong suốt 250-254
    # lan màu vào pixel trong suốt bằng đúng hàm của cổng kiểm, để mip và filter trong engine không lộ viền lạ
    a[..., :3][al == 0] = np.rint(bleed(a[..., :3], al, 4)[al == 0])
    Image.fromarray(a).save(HERE / f"{ten}.png", optimize=True)


for khoa, ban in BAN.items():
    nguon = HERE / "goc" / f"{khoa}-{ban}-1.png"
    if not nguon.exists():
        print("chưa có", nguon.name)
        continue
    im = Image.open(nguon)
    assert im.mode == "RGBA" and im.getextrema()[3][0] == 0, f"{nguon.name}: nền không trong"
    ten, bac = khoa.rsplit("-", 1)
    goc = "gp_" + ten.replace("-", "_")
    if bac == "b1":
        luu(sach(im), f"{goc}_b1")
    else:
        trai, phai = tach_doi(sach(im))
        luu(trai, f"{goc}_b2")
        luu(phai, f"{goc}_b3")
    print("xong", khoa)
