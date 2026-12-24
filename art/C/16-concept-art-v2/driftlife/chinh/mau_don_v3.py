"""Đổi màu đòn theo bên main: vàng cho đòn hẹp, đỏ cho đòn vùng. Chỉ tô lại, không sinh ảnh, giữ tờ v2."""
import colorsys
import numpy as np
from PIL import Image, ImageDraw

import trang_thai_v2 as B
T = B.T
VANG, DO = (229, 166, 46), (224, 72, 60)  # #E5A62E, #E0483C trong luat-style-sinh-vat.md
CHU_VANG, CHU_DO = "#8A5A00", "#B4281E"


def doi(im, tu, den, moc):
    """Đổi các pixel đậm màu trong dải sắc `tu` (0..255) sang màu `den`; `moc` là độ sáng của màu gốc."""
    a = np.array(im.convert("RGBA"))
    hsv = np.array(Image.fromarray(a[..., :3]).convert("HSV")).astype(float)
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    chon = (((h - tu[0]) % 256) <= (tu[1] - tu[0]) % 256) & (s > 60)
    hd, sd, vd = colorsys.rgb_to_hsv(*(c / 255 for c in den))
    moi = np.stack([np.full_like(h, hd * 255), s * .2 + sd * 255 * .8, np.clip(v * vd * 255 / moc, 0, 255)], -1)
    hsv[chon] = moi[chon]
    a[..., :3] = np.array(Image.fromarray(hsv.clip(0, 255).astype(np.uint8), "HSV").convert("RGB"))
    return Image.fromarray(a)


def mui(im, k):
    """Như T.bao_huong, dấu hướng vàng viền sẫm (bỏ lớp trắng giữa để vàng đọc được)."""
    u = 1 / k
    than = T.TT.vien(im, max(1, round(1.6 * u)), (255, 255, 255))
    them = round(24 * u)
    out = Image.new("RGBA", (than.width + them, than.height))
    out.alpha_composite(than, (them, 0))
    d = ImageDraw.Draw(out)
    cy = out.height * .62
    for x in (3 * u, 13 * u):
        for day, mau in ((6.4, (24, 24, 60)), (3.6, VANG)):
            diem = [(x + 8 * u, cy - 9 * u), (x, cy), (x + 8 * u, cy + 9 * u)]
            d.line(diem, fill=(*mau, 255), width=round(day * u), joint="curve")
            for px, py in (diem[0], diem[2]):
                r = day * u / 2
                d.ellipse((px - r, py - r, px + r, py + r), fill=(*mau, 255))
    return out


B.luu = lambda *a: None  # không ghi đè dáng rời của bản 2
B.TIM_DIEN = "#E0483C"
lo_xo_goc, goc_to = B.lo_xo, B.goc_to
B.lo_xo = lambda than, *a: lo_xo_goc(doi(than, (160, 245), DO, 200), *a)


def to_v3(tep, tieu_de, phu, hang, ghi):
    def o(c):
        if tep.startswith("trang-thai-sting-krill") and c[0] in ("1", "2"):
            than, k = c[4][:2]
            eff = c[4][2] if len(c[4]) > 2 else {}
            if c[0] == "1":
                than, k = T.cu("sting-krill-bao-lao-chich")[:2]
                than = doi(than, (240, 14), VANG, 240)
                anh = (mui(than, k), k, {"den": than})
            else:
                anh = (doi(than, (240, 14), VANG, 240), k, eff)
            return (*c[:3], CHU_VANG, anh, *c[5:])
        if tep.startswith("trang-thai-arc-eel") and c[0] in ("3", "4"):
            return (*c[:3], CHU_DO, *c[4:])
        if tep.startswith("trang-thai-arc-eel") and c[0] in ("1", "2"):  # thẳng 5 u, đòn hẹp: vàng
            anh = (doi(c[4][0], (240, 14), VANG, 240), *c[4][1:])
            return (*c[:3], CHU_VANG, anh, *c[5:])
        return c

    goc_to(tep.replace("-v2.png", "-v3.png"), tieu_de, phu, [[o(c) for c in h] for h in hang], ghi)


B.goc_to = to_v3
for loai in ("sting-krill", "arc-eel"):
    B.main(loai)
    p = f"trang-thai-{loai}-v3.png"
    im = Image.open(p).convert("RGB")
    d = ImageDraw.Draw(im)
    d.rectangle((1400, 20, 1920, 56), fill=im.getpixel((10, 10)))
    d.text((1880, 26), "Ảnh AI, concept, duyệt 2026-12-24, màu đòn theo GDD", font=T.TT.f(19, True), fill=(180, 70, 20), anchor="ra")
    im.save(p)
