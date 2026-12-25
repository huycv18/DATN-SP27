"""Sticker sáu nhân vật: viền trắng, đường cắt mảnh. python -X utf8 -I dung.py  ->  co-canh/, sticker-a3.pdf, xem.png"""
from pathlib import Path

O = Path(__file__).resolve().parent
ROI = O.parents[1] / "16-concept-art-v2/boi-canh-roi"
import cv2
import numpy as np
from PIL import Image

CANH = [("viet", "4-kho-can-cau-theo-keo-v2"), ("niamh", "1-cong-vom-hanh-tinh-theo-keo-v2"), ("ingrid", "3-xuong-canh-tay-may-ingrid-to"),
        ("linh", "2-dai-dieu-khien-theo-keo"), ("maro", "6-thac-bac-them-theo-keo"), ("daskel", "5-be-da-phat-sang-theo-keo")]
VIEN, KHE = 3.5, 9  # mm: viền trắng, khe hẹp hơn mức này thì lấp trắng cho dễ cắt
W, H, LE, DPI = 420, 297, 9, 200  # A3 ngang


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


def to(ten, hinh, cot, nen=None, vien=True, gom=False):
    """Xếp sáu hình cùng một thước lên A3 ngang, to nhất có thể. vien=False: chỉ dán hình, không viền, không đường cắt. gom: dồn các hình sát nhau vào giữa tờ."""
    hang = [hinh[i:i + cot] for i in range(0, len(hinh), cot)]
    them = 2 * VIEN + 4
    # mm mỗi điểm ảnh, tính cho hình cùng thước
    k = min(min((W - 2 * LE - them * len(h)) / sum(i.width * t for _, i, t in h) for h in hang),
            (H - 2 * LE - them * len(hang)) / sum(max(i.height * t for _, i, t in h) for h in hang))
    (O / ten).mkdir(exist_ok=True)
    dpi = DPI / 25.4
    trang = Image.new("RGB", (round(W * dpi), round(H * dpi)), "white")
    if nen:
        trang.paste(nen.resize(trang.size, Image.BICUBIC))
    ho = (H - 2 * LE - sum(max(i.height * t for _, i, t in h) * k + them for h in hang)) / len(hang)  # chia đều khoảng trống dọc
    y = LE + ho * (len(hang) if gom else 1) / 2
    for h in hang:
        cao = max(i.height * t for _, i, t in h) * k + them
        du = (W - 2 * LE - sum(i.width * t * k + them for _, i, t in h)) / len(h)
        x = LE + du * (len(h) if gom else 1) / 2
        for t_, i, t in h:
            st = i
            if vien:
                st, m = sticker(i, 1 / (k * t))
                b = st.getbbox()
                st, m = st.crop(b), m[b[1]:b[3], b[0]:b[2]]
                st.save(O / ten / f"{t_}.png")
            w_, h_ = st.width * k * t, st.height * k * t
            st = st.resize((round(w_ * dpi), round(h_ * dpi)), Image.LANCZOS)
            goc = (round((x + (i.width * t * k + them - w_) / 2) * dpi), round((y + cao - h_ - 1) * dpi))
            trang.paste(st, goc, st)
            if vien:
                m = cv2.resize(m, st.size, interpolation=cv2.INTER_AREA)
                c, _ = cv2.findContours((m > 127).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
                v = np.zeros_like(m)
                cv2.drawContours(v, c, -1, 255, 2, cv2.LINE_AA)
                trang.paste((150, 150, 150), goc, Image.fromarray(v))
            print(f"{ten} {t_}: {w_:.0f} x {h_:.0f} mm, {25.4 / (k * t):.0f} dpi")
            x += i.width * t * k + them + du * (not gom)
        y += cao + ho * (not gom)
    return trang


if __name__ == "__main__":
    bo1 = [(t, gon(Image.open(ROI / f"{f}.png").convert("RGBA")), 1) for t, f in CANH]
    a = to("co-canh", bo1, 3)
    a.save(O / "sticker-a3.pdf", resolution=200, quality=95)
    a.resize((1500, 1061)).save(O / "xem.png")
