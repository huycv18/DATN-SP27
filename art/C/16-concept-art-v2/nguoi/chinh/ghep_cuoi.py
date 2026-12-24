"""Bốn tờ cuối bộ phản diện: hai tờ Daskel, hai tờ Maro. python -X utf8 -I ghep_cuoi.py"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

sys.dont_write_bytecode = True
O = Path(__file__).resolve().parent
sys.path.insert(0, str(O))
import khung_wardens as kw  # noqa: E402

g = kw.nap()
gx, v2 = g["gx"], g["v2"]
MAU = (70, 150, 40)


def tach_sat(im):
    """Trắng xương chỉ lệch nền vài nấc nên kw.tach đục lỗ: ngưỡng chặt, chỉ bỏ vùng nền chạm mép hoặc rất lớn."""
    a = np.array(im.convert("RGBA"))
    mem = ndimage.median_filter(a[..., :3], size=(5, 5, 1)).astype(int)
    lech = mem - np.median(mem[:8], axis=(0, 1)).astype(int)
    nhan, n = ndimage.label((np.abs(lech).max(-1) <= 5) & (lech.max(-1) - lech.min(-1) <= 4))
    co = np.bincount(nhan.ravel())
    mep = set(np.unique(np.r_[nhan[0], nhan[-1], nhan[:, 0], nhan[:, -1]]))
    a[..., 3][np.isin(nhan, [i for i in range(1, n + 1) if i in mep or co[i] > 3000])] = 0
    hinh, _ = ndimage.label(a[..., 3] > 0)
    a[..., 3][np.bincount(hinh.ravel())[hinh] < 200] = 0
    im = Image.fromarray(a)
    return im.crop(im.getbbox(alpha_only=True))


def cat_hinh(f, so):
    """Cắt tờ thành `so` hình ở các khe trống rộng nhất."""
    goc = Image.open(O / "gen" / f"{f}.png").convert("RGB")
    a = np.array(goc).astype(int)
    co = (np.abs(a - np.median(a[:8], axis=(0, 1))).max(-1) > 14).sum(0) > 2
    nhan, n = ndimage.label(~co)
    khe = [(s[0].start, s[0].stop) for s in ndimage.find_objects(nhan) if s[0].start > 0 and s[0].stop < len(co)]
    khe = sorted(sorted(khe, key=lambda k: k[0] - k[1])[:so - 1])
    assert len(khe) == so - 1, (f, len(khe))
    cot = [0] + [(x0 + x1) // 2 for x0, x1 in khe] + [goc.width]
    return [tach_sat(goc.crop((x0, 0, x1, goc.height))) for x0, x1 in zip(cot, cot[1:])]


def khung(ten, chu):
    to = Image.new("RGB", (1920, 1080), gx.NEN)
    d = v2.ImageDraw.Draw(to)
    d.text((40, 28), ten, font=gx.font(46), fill=MAU)
    for i, t in enumerate(chu):
        d.text((40, 92 + 34 * i), t, font=gx.font(24), fill=gx.CHU)
    d.text((1890, 1056), "Ảnh AI, concept, chưa duyệt", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
    return to, d


def thu(h, k):
    return h.resize((round(h.width * k), round(h.height * k)), Image.LANCZOS)


def xoay(ten, f, chu, tam, dinh, ra):
    CAO, Y0 = 560, 180
    hinh = cat_hinh(f, 4)
    k = CAO / max(h.height for h in hinh)
    to, d = khung(ten, chu)
    for t, y in ((dinh, Y0), ("Đường chân", Y0 + CAO)):
        d.line((150, y, 1890, y), fill=(196, 198, 206))
        d.text((40, y - 11), t, font=gx.font(15, False), fill=gx.XAM)
    d.text((40, 800), "Tô đen", font=gx.font(24), fill=gx.CHU)
    for h, x, t in zip(hinh, tam, ("Trước", "3/4", "Nghiêng", "Sau")):
        c = thu(h, k)
        to.paste(c, (x - c.width // 2, Y0 + CAO - c.height), c)
        d.text((x, Y0 + CAO + 8), t, font=gx.font(24), fill=MAU, anchor="ma")
        n = thu(c.getchannel("A"), .38)
        to.paste(gx.CHU, (x - n.width // 2, 810 + round(CAO * .38) - n.height), n)
    to.save(O / ra)


def main():
    xoay("DASKEL", "daskel-goc-v4-2", ("First Warden", "Cao 2,00 u"), (420, 845, 1245, 1665), "Đỉnh vòng", "turnaround-daskel-v4.png")
    xoay("MARO", "maro-goc-lm-v3-1", ("Lộ mặt, gián điệp", "Cao 2,00 u"), (330, 735, 1095, 1455), "Đỉnh đầu", "turnaround-maro-lo-mat-v3.png")

    hinh = cat_hinh("daskel-cam-v4-1", 5)
    print("Daskel, cao nguồn", [h.height for h in hinh])
    ten = ("Bình thản", "Khinh miệt nhẹ", "Cuồng tín, mặt nạ nứt", "Thương hại giả", "Giận lạnh")
    k = min(1860 / (sum(h.width for h in hinh) + 40), 760 / max(h.height for h in hinh))
    to, d = khung("DASKEL", ("Biểu cảm",))
    d.text((1890, 40), "Mặt nạ không đổi hình: cảm xúc ở độ nghiêng đầu, vai, bàn tay", font=gx.font(20), fill=gx.CHU, anchor="ra")
    nho = [thu(h, k) for h in hinh]
    khe = (1920 - sum(c.width for c in nho)) / 6
    x = khe
    for c, t in zip(nho, ten):
        to.paste(c, (round(x), 930 - c.height), c)
        d.text((round(x + c.width / 2), 945), t, font=gx.font(24), fill=MAU, anchor="ma")
        x += c.width + khe
    to.save(O / "bieu-cam-daskel-v4.png")

    tren = Image.open(O / "gen/maro-cam-v3-1.png")
    duoi = Image.open(O / "gen/bieu-cam-v4-duoi.png")
    hinh = [kw.tach(tren.crop((a, 0, b, tren.height))) for a, b in zip((0, 535, 1108, 1657), (535, 1108, 1657, 2172))]
    k = 420 / max(h.height for h in hinh)
    hinh = [thu(h, k) for h in hinh] + [tach_sat(duoi.crop((a, 450, b, 887))) for a, b in zip((0, 445, 907, 1363), (445, 907, 1363, 1774))]
    to, d = khung("MARO", ("Biểu cảm",))
    ten = ("Vồn vã", "Hào phóng", "Dò hỏi", "Thoáng lạnh khi bị quay lưng", "Phẳng lặng", "Soi mói", "Khinh", "Ra lệnh")
    for i, (h, t) in enumerate(zip(hinh, ten)):
        hang, c = divmod(i, 4)
        x, y = 255 + 470 * c, (132, 585)[hang]
        to.paste(h, (x - h.width // 2, y + 420 - h.height), h)
        d.text((x, y + 428), t, font=gx.font(24), fill=MAU, anchor="ma")
    d.text((1890, 40), "Hàng trên: cải trang. Hàng dưới: lộ mặt", font=gx.font(20), fill=gx.CHU, anchor="ra")
    to.save(O / "bieu-cam-maro-v4.png")
    print("xong")


if __name__ == "__main__":
    main()
