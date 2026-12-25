"""Sticker sáu nhân vật: viền trắng, đường cắt mảnh. python -X utf8 -I dung.py  ->  co-canh/, nguoi/, sticker-a3.pdf, xem.png"""
import sys
from pathlib import Path

O = Path(__file__).resolve().parent
ROI = O.parents[1] / "16-concept-art-v2/boi-canh-roi"
sys.dont_write_bytecode = True
sys.path.insert(0, str(ROI / "psd/gon"))
import cv2
import numpy as np
from PIL import Image
from psd_tools import PSDImage

import nhanvat as nv
from keo import hop

CANH = [("viet", "4-kho-can-cau-theo-keo-v2"), ("niamh", "1-cong-vom-hanh-tinh-theo-keo-v2"), ("ingrid", "3-xuong-canh-tay-may-ingrid-to"),
        ("linh", "2-dai-dieu-khien-theo-keo"), ("maro", "6-thac-bac-them-theo-keo"), ("daskel", "5-be-da-phat-sang-theo-keo")]
VIEN, KHE = 3.5, 9  # mm: viền trắng, khe hẹp hơn mức này thì lấp trắng cho dễ cắt
W, H, LE = 420, 297, 9  # A3 ngang


def gon(im):
    return im.crop(im.getchannel("A").point(lambda v: 255 * (v > 8)).getbbox())


def sticker(im, px):
    """px: số điểm ảnh mỗi mm ở khổ in. Trả hình có viền trắng và mặt nạ miếng cắt."""
    le = round((VIEN + KHE) * px) + 4
    a = cv2.copyMakeBorder(np.array(im), le, le, le, le, cv2.BORDER_CONSTANT)
    e = lambda mm: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * round(mm * px) + 1,) * 2)
    m = cv2.dilate((a[..., 3] > 60).astype(np.uint8) * 255, e(VIEN))
    khe = KHE / 2
    while True:  # nới khe tới khi thành một miếng liền
        n = cv2.morphologyEx(m, cv2.MORPH_CLOSE, e(khe))
        vien, _ = cv2.findContours(n, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
        lon = [c for c in vien if cv2.contourArea(c) > (4 * px) ** 2]
        if len(lon) == 1:
            break
        khe += 1.5
        assert khe < KHE, len(lon)
    n[:] = 0
    cv2.drawContours(n, lon, -1, 255, -1)
    n = cv2.GaussianBlur(n, (0, 0), .6 * px)
    n = np.clip((n.astype(np.float32) - 128) * 3 + 128, 0, 255).astype(np.uint8)
    nen = Image.fromarray(np.dstack([np.full((*n.shape, 3), 255, np.uint8), n]), "RGBA")
    nen.alpha_composite(Image.fromarray(a, "RGBA"))
    return nen, n


nguon = PSDImage.open(ROI.parent / "psd/the-novent-nhan-vat.psd")
VAI = {v[0].lower(): v[0] for v in nv.VAI}


def nguoi(ten):
    phan = nv.cac_bo_phan(nguon, VAI[ten])
    x0, y0, x1, y1 = hop([l for p in phan for l in p])
    ds = [(p.name, list(p)) for p in phan]
    if VAI[ten] in nv.DAU:
        ds = nv.thay_dau(ds, VAI[ten])
    s = min(1, 1700 / (y1 - y0))
    im = Image.new("RGBA", (round((x1 - x0) * s) + 400, round((y1 - y0) * s) + 400))
    for _, lop in ds:
        for l in lop:
            if l.width:
                a, x, y = nv.thu_nho(l, s, (x0 + x1) / 2, y1)
                im.alpha_composite(a, (im.width // 2 + x, im.height - 200 + y))
    return gon(im)


def to(ten, hinh, cot):
    """Xếp sáu hình cùng một thước lên A3 ngang, to nhất có thể."""
    hang = [hinh[i:i + cot] for i in range(0, len(hinh), cot)]
    them = 2 * VIEN + 4
    # mm mỗi điểm ảnh, tính cho hình cùng thước
    k = min(min((W - 2 * LE - them * len(h)) / sum(i.width * t for _, i, t in h) for h in hang),
            (H - 2 * LE - them * len(hang)) / sum(max(i.height * t for _, i, t in h) for h in hang))
    (O / ten).mkdir(exist_ok=True)
    dpi = 200 / 25.4
    trang, cat = Image.new("RGB", (round(W * dpi), round(H * dpi)), "white"), None
    y = LE + (H - 2 * LE - sum(max(i.height * t for _, i, t in h) * k + them for h in hang)) / 2
    for h in hang:
        cao = max(i.height * t for _, i, t in h) * k + them
        du = (W - 2 * LE - sum(i.width * t * k + them for _, i, t in h)) / len(h)
        x = LE + du / 2
        for t_, i, t in h:
            st, m = sticker(i, 1 / (k * t))
            b = st.getbbox()
            st, m = st.crop(b), m[b[1]:b[3], b[0]:b[2]]
            st.save(O / ten / f"{t_}.png")
            w_, h_ = st.width * k * t, st.height * k * t
            st = st.resize((round(w_ * dpi), round(h_ * dpi)), Image.LANCZOS)
            m = cv2.resize(m, st.size, interpolation=cv2.INTER_AREA)
            c, _ = cv2.findContours((m > 127).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
            v = np.zeros_like(m)
            cv2.drawContours(v, c, -1, 255, 2, cv2.LINE_AA)
            goc = (round((x + (i.width * t * k + them - w_) / 2) * dpi), round((y + cao - h_ - 1) * dpi))
            trang.paste(st, goc, st)
            trang.paste((150, 150, 150), goc, Image.fromarray(v))
            print(f"{ten} {t_}: {w_:.0f} x {h_:.0f} mm, {25.4 / (k * t):.0f} dpi")
            x += i.width * t * k + them + du
        y += cao
    return trang


bo1 = [(t, gon(Image.open(ROI / f"{f}.png").convert("RGBA")), 1) for t, f in CANH]
bo2 = []
for t, _ in CANH:  # chỉ người: cao theo tỉ lệ u thật của từng vai
    i = nguoi(t)
    bo2.append((t, i, 1))
a, b = to("co-canh", bo1, 3), to("nguoi", bo2, 3)
a.save(O / "sticker-a3.pdf", save_all=True, append_images=[b], resolution=200, quality=95)
x = Image.new("RGB", (1500, 2 * 1061 + 20), (90, 90, 90))
x.paste(a.resize((1500, 1061)), (0, 0))
x.paste(b.resize((1500, 1061)), (0, 1081))
x.save(O / "xem.png")
