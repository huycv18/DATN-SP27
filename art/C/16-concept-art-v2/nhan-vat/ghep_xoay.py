"""Ghép tờ turnaround 1920x1080: sửa mẩu thừa, đồng màu, cắt 4 góc, căn đỉnh, eo, đường chân bằng nhau, đặt nhãn.
Chạy: python -X utf8 ghep_xoay.py viet|niamh
"""
import io
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "05-nhan-vat" / "style-citizen-sleeper"))
from dong_mau import CAM, TRANG, cam, keo, nguoi, vai_trang  # noqa: E402
from ghep_to import CHU, NEN, cat_nen, font  # noqa: E402
from sua_mau import hsv  # noqa: E402

HONG = np.array([0xD6, 0x30, 0x9B], float)
from hang_xoay import HANG  # noqa: E402  bảng ảnh nguồn, khung cắt, y của eo và vùng xóa

CAO, HANG_Y, COT = 455, (62, 566), (430, 850, 1270, 1690)
XAM = (110, 112, 125)


def hong(a):
    h, s, v = hsv(a)
    return (h > 300) & (h < 340) & (s > .55) & (v > .55)


def ve_nen(im, vung):
    """Xóa đa giác bằng nền thật của ảnh, giữ hạt giấy."""
    a = np.asarray(im).copy()
    for ds in vung:
        m = Image.new("L", im.size)
        ImageDraw.Draw(m).polygon(ds, fill=255)
        ys, xs = np.nonzero(np.asarray(m))
        a[ys, xs] = a[4 + (ys - ys.min()) % 40, 4 + (xs - xs.min()) % 600]
    return Image.fromarray(a)


def dong(im, ai, chua):
    a = np.asarray(im, float)
    n = nguoi(im)
    vai = vai_trang(a) & n
    for x0, y0, x1, y1 in chua:
        vai[y0:y1, x0:x1] = False
    a = keo(a, vai, TRANG)
    nhan = (cam(a) if ai == "viet" else hong(a)) & n
    a = keo(a, nhan, CAM if ai == "viet" else HONG)
    s = np.median(a[nhan], 0)
    assert np.abs(s - (CAM if ai == "viet" else HONG)).max() < 8, s
    return Image.fromarray(a.round().astype("uint8"))


def can(im, eo, eo_dich):
    """Kéo dọc hai khúc trên eo và dưới eo để mọi góc cùng cao CAO và eo ở cùng một hàng."""
    s = CAO / im.height
    w = round(im.width * s)
    ra = Image.new("RGBA", (w, CAO))
    ra.paste(im.resize((w, eo_dich), Image.LANCZOS, (0, 0, im.width, eo)), (0, 0))
    ra.paste(im.resize((w, CAO - eo_dich), Image.LANCZOS, (0, eo, im.width, im.height)), (0, eo_dich))
    lech = abs(eo * s - eo_dich)
    assert lech < 9, f"eo lệch {lech:.1f} px, kéo nhiều quá, phải vẽ lại"
    return ra, lech


def ghi_cao(to, ai):
    """Hai tờ vẽ cao bằng nhau cho dễ soi, nên ghi chiều cao thật trong game."""
    d = ImageDraw.Draw(to)
    d.text((40, 262), {"viet": "Việt 1,0 u", "niamh": "Niamh 0,80 u"}[ai], font=font(24), fill=HANG[ai][1])
    d.text((40, 296), "Chiều cao trong game.\nHai tờ vẽ cao bằng nhau.", font=font(14, False), fill=XAM)


def main(ai):
    ten, mau, hang = HANG[ai]
    to = Image.new("RGB", (1920, 1080), NEN)
    d = ImageDraw.Draw(to)
    d.text((40, 88), ten, font=font(46), fill=mau)
    for (nhan, f, khung, eo, vung, chua, moc), y in zip(hang, HANG_Y):
        im = dong(ve_nen(Image.open(f).convert("RGB"), vung), ai, chua)
        hinh = []
        for (x0, x1), e in zip(khung, eo):
            b = io.BytesIO()
            im.crop((x0, 0, x1, im.height)).save(b, "PNG")
            c = cat_nen(b)
            goc = np.asarray(im.crop((x0, 0, x1, im.height)), int)
            tren = np.flatnonzero((np.abs(goc - np.median(goc[:30], (0, 1))).max(2) > 95).sum(1) > 2)[0]
            hinh.append((c, e - tren))
        dich = round(np.median([e * CAO / c.height for c, e in hinh]))
        for k in [0, dich, CAO] + [round(m * CAO) for m in moc]:
            d.line((215, y + k, 1890, y + k), fill=(196, 198, 206), width=1)
        d.text((40, y + 96), nhan, font=font(24), fill=CHU)
        for t, k in (("Đỉnh đầu", 0), ("Eo", dich), ("Đường chân", CAO)):
            d.text((205 - d.textlength(t, font=font(15, False)), y + k - 11), t, font=font(15, False), fill=XAM)
        for (c, e), x in zip(hinh, COT):
            r, lech = can(c, e, dich)
            print(nhan, r.size, f"eo lệch gốc {lech:.1f} px")
            to.paste(r, (x - r.width // 2, y), r)
    for t, x in zip(("Trước", "3/4", "Nghiêng", "Sau"), COT):
        d.text((x - d.textlength(t, font=font(24)) / 2, 1032), t, font=font(24), fill=mau)
    d.text((40, 1036), "Ảnh AI, concept, duyệt 2026-12-24", font=font(14, False), fill=XAM)
    ghi_cao(to, ai)
    to.save(f"ref/turnaround-{ai}-chua-voi.png")  # rồi chạy voi.py để ra tờ có vòi


if __name__ == "__main__":
    main(sys.argv[1])
