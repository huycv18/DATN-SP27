"""Tờ biểu cảm 1920x1080. Ingrid cắt từ ảnh 4 x 2 ô, kèm ba mặt bình thường để dán về turnaround.
Chạy: python -X utf8 ghep_bieu_cam.py ingrid | linh | daskel | maro  (ra bieu-cam-<tên>.png)
Ingrid còn ra gen/ingrid-mat-e.png, rồi chạy ghep_mat.py dan và ghep_xoay.py ingrid.
"""
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

from ghep_mat import thay
from ghep_xoay import CHU, HANG, LUC, NEN, NGOC, XAM, XUONG, dong, font, keo, tach
from sua_giap import MUC, ve

NHAN = "Ảnh AI, concept, GDM duyệt 2026-12-24"
# mã trong HANG, số cột, cỡ ô và bước trên tờ, mảng màu cần kéo (gốc, bán kính, đích, độ mềm), tên ô, huy hiệu ba vạch (ô, x, y, co ngang)
NGUOI = {"linh": ("linh", 3, (434, 434), 480, (((150, 135, 184), 18, (0x8A, 0x7F, 0xC9), 14), ((213, 205, 205), 14, (0xD0, 0xD1, 0xD6), 12)),
                  ("Bình thường", "Lịch sự", "Bối rối trước thương nhân", "Lo", "Cười ngượng"), ()),
         "daskel": ("daskel", 2, (660, 440), 730, (((157, 232, 69), 36, LUC, 20), ((240, 229, 219), 14, XUONG, 14)),
                    ("Bình thản", "Khinh miệt", "Cuồng tín", "Giận lạnh"), ((0, 331, 379, 1), (1, 371, 356, .78), (2, 333, 394, 1))),
         "maro": ("maro-cai-trang", 3, (434, 434), 480,
                  (((226, 222, 210), NGOC), ((236, 226, 214), XUONG), ((150, 199, 74), LUC)),
                  ("Cải trang: vồn vã", "Cải trang: hào phóng", "Cải trang: hỏi dồn", "Lộ mặt: phẳng lặng", "Lộ mặt: soi mói"), ())}

# ba ô Maro cải trang: hộp mặt và bàn tay trên ô 434 px, còn lại là áo mũ
DA = (((182, 90, 292, 253), (0, 227, 114, 388), (333, 203, 434, 298)), ((215, 70, 318, 243), (272, 320, 434, 409)), ((240, 112, 345, 294), (312, 256, 390, 408)))


def khung(ten, vai, mau):
    to = Image.new("RGB", (1920, 1080), NEN)
    d = ImageDraw.Draw(to)
    d.text((40, 60), ten, font=font(46), fill=mau)
    d.text((40, 126), vai, font=font(24), fill=CHU)
    d.text((40, 1036), NHAN, font=font(14, False), fill=XAM)
    return to, d


def o_tranh(to, d, c, x, y, t):
    to.paste(c, (x, y), c if c.mode == "RGBA" else None)
    d.rectangle((x, y, x + c.width - 1, y + c.height - 1), outline=(196, 198, 206))
    d.text((x + c.width // 2, y + c.height + 6), t, font=font(24), fill=CHU, anchor="ma")


def min_vai(im, goc):
    """Lọc chấm lấm tấm trên mảng vải và nhựa phẳng, giữ nét mực và đường chỉ."""
    a, m = np.asarray(im, float), np.asarray(im.filter(ImageFilter.MedianFilter(7)), float)
    vung = np.any([np.abs(m - g).max(2) < 30 for g in goc], 0) & (np.abs(a - m).max(2) < 75)
    return Image.fromarray(np.where(vung[..., None], m, a).astype("uint8"))


def keo_vung(im, bang, da=None):
    """Maro: kéo màu theo từng vùng khép kín bởi nét mực, vì da, áo, giáp quá gần nhau để tách theo từng điểm.
    Có da (các hộp mặt, tay): vùng có tâm trong hộp là da, phần còn lại kéo cả bộ áo mũ về #A3A8A0 bằng một hệ số."""
    a = np.asarray(im, float).copy()
    vung, _ = ndimage.label((a[..., :3].max(2) > 120) & (a[..., 3] > 200))
    he = np.ones(a.shape[:2] + (3,))
    if da:
        he *= np.array((0xA3, 0xA8, 0xA0)) / (217, 208, 197)
    for i, o in enumerate(ndimage.find_objects(vung), 1):
        m = vung[o] == i
        if da:
            y, x = np.argwhere(m).mean(0) + (o[0].start, o[1].start)
            x, y = x * 434 / im.width, y * 434 / im.height
            if any(x0 <= x <= x1 and y0 <= y <= y1 for x0, y0, x1, y1 in da):
                he[o][m] = np.array(NGOC) / bang[0][0]
        elif m.sum() > 60:
            v = a[o][m][:, :3]
            v = np.median(v[v.sum(1) >= np.median(v.sum(1))], 0)
            goc, dich = min(bang, key=lambda b: np.abs(v - b[0]).max())
            if np.abs(v - goc).max() < 32 and v[2] < v[0]:  # vùng bóng tím giữ nguyên
                he[o][m] = np.array(dich) / goc
    w = np.clip((a[..., :3].max(2) - 90) / 50, 0, 1)[..., None]  # nét mực và cổ navy giữ nguyên
    a[..., :3] = (a[..., :3] * (1 + w * (ndimage.gaussian_filter(he, (.7, .7, 0)) - 1))).clip(0, 255)
    return Image.fromarray(a.round().astype("uint8"), "RGBA")


def nguoi(ai):
    """Linh, Maro tách nền như Ingrid. Daskel giữ nền xám của ảnh sinh để thấy vầng sáng."""
    ma, cot, co, buoc, mau, o, huy = NGUOI[ai]
    g = Image.open(f"gen/bieu-cam-{ai}-a-1.png").convert("RGB")
    if ai == "daskel":
        g = keo(g.convert("RGBA"), mau).convert("RGB")
    w, h = g.width / cot, g.height / 2
    to, d = khung(HANG[ma][0], "Hai dạng" if ai == "maro" else HANG[ma][1], HANG[ma][3])
    for i, t in enumerate(o):
        x, y = i % cot * w, i // cot * h
        c = g.crop((round(x) + 5, round(y) + 5, round(x + w) - 5, round(y + h) - 5))
        if ai == "maro" and i == 0:  # ô vồn vã vẽ lại ở lượt 2, tay sát mép nên nới nền ra 15 px hai bên
            v = Image.open("gen/bieu-cam-maro-b-1.png").convert("RGB").crop((5, 5, 508, 508))
            nen = np.median(np.asarray(v)[:20].reshape(-1, 3), 0).round().astype("uint8")
            a = np.full((533, 533, 3), nen)
            a[30:, 15:518] = v
            vung, _ = ndimage.label(np.abs(a.astype(int) - nen).max(2) < 26)
            a[vung == vung[2, 2]] = nen  # nền sát mép ảnh sinh bị ố
            c = Image.fromarray(a)
        if ai != "daskel":
            c = min_vai(c, [v[0] for v in mau])
            c.paste(MUC, (0, c.height - 3, c.width, c.height))  # chặn mép dưới để nền không rò vào bóng áo chạm mép ô
        if ai == "maro":
            c = keo_vung(tach(c, 0), mau, DA[i] if i < 3 else None).crop((3, 0, c.width - 3, c.height - 3))
        elif ai == "linh":
            c = keo(tach(c, 9), mau).crop((3, 0, c.width - 3, c.height - 3))
        c = c.resize(co, Image.LANCZOS)
        for _, cx, cy, tl in (v for v in huy if v[0] == i):
            for v in (-1, 0, 1):
                cao = 22 if v == 0 else 14
                ve(c, [((cx + v * 14 * tl - r * tl, cy - cao - r + 4, cx + v * 14 * tl + r * tl, cy + cao + r - 4), m) for r, m in ((6, MUC), (4, LUC))], (cx - 30, cy - 30, cx + 30, cy + 30))
        o_tranh(to, d, c, 330 + i % cot * buoc, 60 + i // cot * 500, t)
    to.save(f"bieu-cam-{ai}.png")


def ingrid():
    g = Image.open("gen/bieu-cam-ingrid-a-1.png").convert("RGB").resize((1780, 890), Image.LANCZOS)
    o = [g.crop((5 + i % 4 * 445, 5 + i // 4 * 445, 445 + i % 4 * 445, 445 + i // 4 * 445)) for i in range(7)]

    # chân mày ô mệt đang xếch lên thành buồn: lấy chân mày phẳng của ô bình thường, thêm quầng mắt nhẹ
    m = Image.new("L", (440, 440))
    ImageDraw.Draw(m).polygon([(236, 212), (330, 204), (357, 212), (357, 244), (300, 246), (236, 244)], fill=255)
    q = Image.new("L", (440, 440))
    for v in ((248, 262, 292, 277), (328, 262, 352, 276)):
        ImageDraw.Draw(q).ellipse(v, fill=255)
    q = np.asarray(q.filter(ImageFilter.GaussianBlur(3)), float)[..., None] / 255
    o[4] = Image.fromarray((np.asarray(thay(o[4], o[0], m), float) * (1 - q * (.12, .15, .06))).round().astype("uint8"))

    ten, vai, _, mau = HANG["ingrid"][:4]
    to, d = khung(ten, vai, mau)
    for i, t in enumerate(("Bình thường", "Bực", "Tập trung", "Vui khi sửa được", "Mệt")):
        x, y = 330 + i % 3 * 480, 60 + i // 3 * 500
        # chừa 3 px mép để không dính khe xám giữa các ô
        c = dong(tach(o[i].crop((3, 3, 437, 437))), mau)
        o_tranh(to, d, c, x, y, t)
    to.save("bieu-cam-ingrid.png")

    s = Image.open("gen/ingrid-mat-d-1.png").convert("RGB")
    for k, i in enumerate((5, 0, 6)):  # trước, 3/4, nghiêng
        s.paste(o[i].resize((589, 589), Image.LANCZOS), (round(k * s.width / 3) + 1, 20))
    s.save("gen/ingrid-mat-e.png")


if __name__ == "__main__":
    ingrid() if sys.argv[1] == "ingrid" else nguoi(sys.argv[1])
