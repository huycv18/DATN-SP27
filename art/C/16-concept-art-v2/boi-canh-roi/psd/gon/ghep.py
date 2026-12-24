"""Ghép: giữ điểm ảnh gốc bên trong, lấy hình vẽ bù ở chỗ hỏng và mép. Ra sau-canh-sua.psd, <cảnh>-gon.png, soi-gon.png.
Chạy gon/lay.py trước, rồi: python -X utf8 -I gon/ghep.py"""
import gc
import pickle
import sys
from pathlib import Path

G = Path(__file__).resolve().parent
O = G.parent
sys.path.insert(0, str(O))

import cv2  # noqa: E402
import numpy as np  # noqa: E402
from PIL import Image  # noqa: E402
from scipy import ndimage as nd  # noqa: E402

import lop  # noqa: E402  (hai_lop, nho, fv)

TEN = list(lop.VAT)
GOC_KHUNG = [(151, 135), (1623, 123), (3063, 143), (125, 1539), (1610, 1516), (3083, 1503)]
# chỗ lấy trọn hình vẽ bù (x0, y0, x1, y1), ngoài các mép và vùng lệch bóng dáng
HOP = {2: [(300, 270, 1060, 800)], 5: [(690, 820, 780, 960), (20, 840, 340, 1228), (20, 1030, 1281, 1228), (1080, 860, 1281, 1228)]}


def doc(f, co=None):
    a = Image.open(f).convert("RGB")
    if co and a.size != co:
        a = a.resize(co, Image.LANCZOS)
    return np.asarray(a).astype("float32")


def bong(rgb):
    b = np.median(np.concatenate([rgb[:6].reshape(-1, 3), rgb[-6:].reshape(-1, 3)]), 0)
    d = np.abs(rgb - b).max(2)
    l, _ = nd.label(d < 11)
    mep = np.unique(np.r_[l[0], l[-1], l[:, 0], l[:, -1]])
    so = np.bincount(l.ravel())
    phang = np.bincount(l.ravel(), (d < 5).ravel()) / np.maximum(so, 1)
    nen = np.isin(l, np.union1d(mep, np.flatnonzero((so > 120) & (phang > .85)))) & (l > 0)
    return lop.nho(~nen, 60), b, d


def can(gen, base, m):
    """Chỉnh hình sinh cho trùng vị trí hình gốc (affine, đo trên phần còn nguyên)."""
    a, b = [cv2.GaussianBlur((v @ np.float32((.3, .59, .11))), (0, 0), 1) for v in (base, gen)]
    W = np.eye(2, 3, dtype="float32")
    _, W = cv2.findTransformECC(a, b, W, cv2.MOTION_AFFINE, (3, 100, 1e-5), m.astype("uint8"), 5)
    h, w = a.shape
    return cv2.warpAffine(gen, W, (w, h), flags=cv2.INTER_CUBIC | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE).clip(0, 255), W


def cat(l):
    """Cắt lớp theo khung có hình cho nhẹ bộ nhớ."""
    k = l["anh"].getchannel("A").getbbox() or (0, 0, 1, 1)
    return dict(ten=l["ten"], anh=l["anh"].crop(k), x=k[0], y=k[1])


def canh(n):
    base = doc(G / f"vao-{n}.png")
    h, w = base.shape[:2]
    # chỉ giữ mặt nạ (đã cắt khung) của từng vật cũ
    vat = []
    for nh, t, ls in pickle.load(open(G / f"goc-{n}.pkl", "rb")):
        m = np.zeros((h, w), bool)
        for _, anh in ls:
            m |= np.asarray(anh.getchannel("A")) > 128
        vat.append((nh, t, np.packbits(m)))
    gc.collect()
    hb = bong(base)[0]
    gen = doc(G / f"g{n}-1.png", (w, h))
    gen, W = can(gen, base, nd.binary_erosion(hb, iterations=8))
    hg = bong(gen)[0]
    lech = nd.binary_opening(hg ^ hb, iterations=2)
    sua = nd.binary_dilation(lech, iterations=7) | (hg & ~nd.binary_erosion(hg, iterations=7)) | (hg ^ hb)
    for x0, y0, x1, y1 in HOP.get(n, []):
        sua[y0:y1, x0:x1] = True
    tron = nd.gaussian_filter(sua.astype("float32"), 1.5)[..., None]
    ra = gen * tron + base * (1 - tron)
    hinh, b, d = bong(ra)
    hinh &= nd.binary_dilation(hg, iterations=2)
    vien = nd.binary_dilation(~hinh, iterations=2)
    al = (np.where(vien, np.clip(d / np.maximum(nd.maximum_filter(d, 5), 60), 0, 1), 1.) * hinh).astype("float32")
    sach = np.where(vien[..., None], np.clip(b + (ra - b) / np.maximum(al, .05)[..., None], 0, 255), ra)
    nguyen = ((tron[..., 0] < .02) & hinh).sum() / max(hinh.sum(), 1)
    del gen, ra, base, d, vien, tron
    # chia điểm ảnh về vật cũ, chỗ vẽ thêm theo vật gần nhất
    nhan = np.zeros((h, w), "uint8")
    for i, (_, _, goi) in enumerate(vat, 1):
        nhan[np.unpackbits(goi, count=h * w).reshape(h, w).astype(bool)] = i
    yy, xx = nd.distance_transform_edt(nhan == 0, return_distances=False, return_indices=True)
    nhan = np.where(hinh, nhan[yy, xx], 0)
    del yy, xx
    nhom, gop = {}, Image.new("RGBA", (w, h))
    for i, (nh, t, _) in enumerate(vat, 1):
        m = lop.nho(nhan == i, 20)
        if not m.any():
            continue
        # tách nét, màu trên khung nhỏ quanh vật cho nhanh
        yx = np.nonzero(m)
        y0, x0 = max(yx[0].min() - 16, 0), max(yx[1].min() - 16, 0)
        s = np.s_[y0:yx[0].max() + 17, x0:yx[1].max() + 17]
        con = lop.hai_lop(sach[s].astype(float), m[s], np.where(m[s], al[s], 0))  # [Nét, Màu]
        con = [cat(l) for l in con]
        for l in con:
            l["x"] += int(x0)
            l["y"] += int(y0)
        for l in reversed(con):
            gop.alpha_composite(l["anh"], (l["x"], l["y"]))
        nhom.setdefault(nh, []).insert(0, dict(ten=t, con=con))
    print(f"{TEN[n - 1]}: {sum(map(len, nhom.values()))} vật, giữ nguyên gốc {nguyen:.0%}, "
          f"chỉnh vị trí {abs(W[0, 2]):.1f},{abs(W[1, 2]):.1f} px", flush=True)
    return nhom, gop, tuple(int(v) for v in b)


def main():
    W, H = 4500, 2880
    tat_ca, phang = [], Image.new("RGBA", (W, H))
    to = Image.new("RGB", (2400, 4800), (255, 255, 255))
    for n, (ten, (x, y)) in enumerate(zip(TEN, GOC_KHUNG), 1):
        gc.collect()
        nhom, gop, nen = canh(n)
        gop.save(O.parent / f"{ten}-gon.png")

        def dat(ds):
            return [dict(m, con=dat(m["con"])) if "con" in m else dict(m, x=x + m["x"], y=y + m["y"]) for m in ds]

        con = [dict(ten=k, con=dat(nhom[k])) for k in ("Hiệu ứng", "1 Nền trước", "2 Giữa", "3 Nền sau cùng") if k in nhom]
        con.append(dict(ten="Nền ngà", anh=Image.new("RGBA", gop.size, nen + (255,)), x=x, y=y, hien=False))
        tat_ca.append(dict(ten=ten, con=con))
        phang.alpha_composite(gop, (x, y))
        with Image.open(O / "ban-nguoi-dung-sua.png") as s:
            o = [s.crop((x, y, x + gop.width, y + gop.height)).convert("RGB")]
        for mau in (nen, (24, 22, 36)):
            a = Image.new("RGBA", gop.size, mau + (255,))
            a.alpha_composite(gop)
            o.append(a.convert("RGB"))
        for i, a in enumerate(o):
            a.thumbnail((800, 800))
            to.paste(a, (i * 800, (n - 1) * 800))
    to.save(O / "soi-gon.png")
    lop.fv.psd(O / "sau-canh-sua.psd", (W, H), tat_ca, phang)
    print("đã ghi sau-canh-sua.psd")


if __name__ == "__main__":
    main()
