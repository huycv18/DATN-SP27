"""Logo THE NOVENT bản mới (LOGOP3.1.png của artist): dựng lại hình chữ sạch, thay lớp bụi bằng chấm in pop art.

Chạy: python -X utf8 -I dung_popart.py [LOGOP3.1.png để kiểm khớp hình]
b là bước lưới chấm tính theo px ảnh gốc: 16 là đợt đầu, 10 và 7 là chấm nhỏ hơn (người dùng yêu cầu 2026-12-23).
Ra: popart-<n>.svg (từng lớp màu là một path), popart-<n>.png (nền trong), popart-<n>-nen.png, to-popart.png
    popart-<n>-cham<b>.svg, .png và to-popart-cham-nho.png cho các cỡ chấm nhỏ
"""
import math
import sys
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
NEN, VANG, CAM, KEM, HONG, MUC = "#161E5A", "#FDB92C", "#F47B1A", "#FFF1C9", "#FC2977", "#0B1036"
S = 8  # số điểm vẽ trên 1 px ảnh gốc
X0, YT, W, H = 170, 380, 1340, 190  # vùng logo trong ảnh gốc 1672x941
Y0, Y1 = 400, 532  # đỉnh và chân chữ


def da_giac(m, diem, v=255):
    p = np.array([[(x - X0) * S * 16, (y - YT) * S * 16] for x, y in diem]).round().astype(np.int32)
    cv2.fillPoly(m, [p], v, cv2.LINE_8, 4)


def bo_goc(m, x0, y0, x1, y1, r, v):
    d = []
    for cx, cy, a in ((x1 - r, y0 + r, -90), (x1 - r, y1 - r, 0), (x0 + r, y1 - r, 90), (x0 + r, y0 + r, 180)):
        d += [(cx + r * math.cos(math.radians(a + t)), cy + r * math.sin(math.radians(a + t))) for t in range(0, 91, 3)]
    da_giac(m, d, v)


def hinh_chu():
    """Tọa độ đo từ mép chữ trong ảnh gốc."""
    m = np.zeros((H * S, W * S), np.uint8)
    bo_goc(m, 740, 400, 905, 532, 55, 255)  # O
    for d in (
        [(191, 400), (332, 400), (332, 441), (284, 441), (284, 532), (252, 532), (239, 518), (239, 441), (204, 441), (191, 428)],
        [(338, 400), (382, 400), (382, 447), (443, 447), (443, 400), (487, 400), (487, 532), (456, 532), (443, 516), (443, 482),
         (382, 482), (382, 532), (352, 532), (338, 515)],
        [(492, 400), (610, 400), (610, 438), (537, 438), (537, 448), (610, 448), (610, 481), (537, 481), (537, 494), (619, 494),
         (619, 532), (512, 532), (492, 512)],
        [(626, 400), (666, 400), (760, 494), (760, 532), (745, 532), (671, 460), (671, 532), (643, 532), (626, 515)],
        [(822, 400), (948, 400), (983, 493), (993, 493), (1025, 400), (1193, 400), (1193, 438), (1120, 438), (1120, 448), (1193, 448),
         (1193, 481), (1120, 481), (1120, 494), (1203, 494), (1203, 400), (1243, 400), (1355, 507), (1355, 532), (1323, 532),
         (1248, 460), (1248, 532), (1221, 532), (1204, 518), (1204, 532), (1093, 532), (1075, 513), (1075, 438), (1057, 438),
         (1023, 532), (952, 532), (917, 439), (822, 439)],
        [(1285, 400), (1473, 400), (1473, 441), (1425, 441), (1425, 532), (1393, 532), (1380, 517), (1380, 441), (1304, 441), (1285, 423)],
    ):
        da_giac(m, d)
    bo_goc(m, 785, 439, 859, 494, 18, 0)  # lòng chữ O
    return m


def cham(vung, buoc, r_dinh, r_day, bat_dau=0.0, lech=0):
    """Lưới chấm nghiêng 45 độ, chấm to dần từ đỉnh xuống chân chữ. r tính theo bước lưới, từ 0,71 là chấm dính kín."""
    m, d, j, y = np.zeros_like(vung), buoc / math.sqrt(2), 0, Y0 - buoc
    while y < Y1 + 2 * buoc:
        t = (y - Y0) / (Y1 - Y0)
        r = buoc * (r_dinh + (r_day - r_dinh) * min(1.0, max(0.0, (t - bat_dau) / (1 - bat_dau))))
        if t >= bat_dau:
            for x in np.arange(X0 + (d if j % 2 else 0), X0 + W, 2 * d):
                cv2.circle(m, (round((x - X0) * S * 16), round((y + lech - YT) * S * 16)), round(r * S * 16), 255, -1, cv2.LINE_8, 4)
        y += d
        j += 1
    return m & vung


def doi(m, k):
    return cv2.warpAffine(m, np.float32([[1, 0, k * S], [0, 1, k * S]]), (m.shape[1], m.shape[0]))


def no(m, k):
    return cv2.dilate(m, np.ones((2 * round(k * S) + 1,) * 2, np.uint8))


CHU = hinh_chu()


def lop_1(b=16):  # thay đúng lớp bụi: nền vàng, chấm cam
    return [(CHU, VANG), (cham(CHU, b, 0.12, 0.72, 0.10), CAM)]


def lop_2(b=16):  # chấm khoét thủng, chân chữ tan vào nền như lớp bụi cũ
    return [(CHU & ~cham(CHU, b * 14 / 16, 0.08, 0.48, 0.25), VANG)]


def lop_3(b=16):  # truyện tranh: viền mực, bóng khối lệch có chấm, vệt sáng kem
    khoi = CHU.copy()
    for i in range(1, 13):
        khoi |= doi(CHU, i)
    return [(no(khoi, 3), MUC), (khoi, HONG), (cham(khoi, b * 9 / 16, 0.28, 0.28, 0, 4), KEM), (no(CHU, 3), MUC),
            (CHU, VANG), (cham(CHU, b, 0.12, 0.72, 0.10), CAM), (CHU & ~doi(CHU, 3.5), KEM)]


BAN = [("1", "Chấm cam trên vàng", lop_1), ("2", "Chấm khoét thủng", lop_2), ("3", "Truyện tranh: viền, khối, chấm hồng", lop_3)]


def svg(lop):
    ra = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}">']
    for n, (m, mau) in enumerate(lop, 1):
        cs, _ = cv2.findContours(m, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
        d = "".join("M" + "L".join(f"{x / S:.2f} {y / S:.2f}" for x, y in cv2.approxPolyDP(c, 0.8, True)[:, 0]) + "Z" for c in cs if len(c) > 8)
        ra.append(f'<path id="lop-{n}" fill="{mau}" fill-rule="evenodd" d="{d}"/>')
    return "\n".join(ra + ["</svg>"])


def ve(lop, rong):
    """Ghép các lớp ở cỡ lớn rồi thu về bề rộng yêu cầu, nền trong."""
    cao = round(rong * H / W)
    tong = np.zeros((cao, rong, 4))
    for m, mau in lop:
        a = cv2.resize(m, (rong, cao), interpolation=cv2.INTER_AREA)[..., None] / 255.0
        rgb = np.array([int(mau[i:i + 2], 16) for i in (1, 3, 5)], float)
        tong[..., :3] = tong[..., :3] * (1 - a) + rgb * a  # màu nhân sẵn alpha
        tong[..., 3:] = tong[..., 3:] * (1 - a) + 255 * a
    al = np.maximum(tong[..., 3:], 1e-6) / 255
    tong[..., :3] /= al
    return Image.fromarray(tong.clip(0, 255).round().astype(np.uint8), "RGBA")


def tren_nen(anh, w, h, nen):
    o = Image.new("RGBA", (w, h), nen)
    o.alpha_composite(anh, ((w - anh.width) // 2, (h - anh.height) // 2))
    return o.convert("RGB")


def kiem_khop(goc):
    a = np.array(Image.open(goc).convert("RGB")).astype(int)[YT:YT + H, X0:X0 + W]
    m = cv2.morphologyEx((np.abs(a - [22, 30, 90]).sum(-1) > 60).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8)) > 0
    b = cv2.resize(CHU, (W, H), interpolation=cv2.INTER_AREA) > 127
    iou = (m & b).sum() / (m | b).sum()
    print(f"khớp hình chữ gốc: {iou:.3f}")
    assert iou > 0.96, "hình chữ dựng lại lệch ảnh gốc"


def main():
    if len(sys.argv) > 1:
        kiem_khop(sys.argv[1])
    to = Image.new("RGB", (1920, 1080), "#EDEDED")
    dr = ImageDraw.Draw(to)

    def chu(x, y, s, c):
        dr.text((x, y), s, font=ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf", c), fill=NEN)

    for i, (n, ten, ham) in enumerate(BAN):
        lop = ham()
        (HERE / f"popart-{n}.svg").write_text(svg(lop), "utf-8")
        ve(lop, 2 * W).save(HERE / f"popart-{n}.png")
        tren_nen(ve(lop, 2 * W), 3278, 1020, NEN).save(HERE / f"popart-{n}-nen.png")
        y = 20 + i * 353
        chu(40, y, f"{n}. {ten}", 26)
        to.paste(tren_nen(ve(lop, W), 1370, 290, NEN), (40, y + 42))
        chu(1440, y, "Cỡ nhỏ 420 và 200 px", 20)
        for w, h, yy, nen in ((420, 92, 42, NEN), (420, 92, 141, "#FFFFFF"), (200, 92, 240, NEN)):
            to.paste(tren_nen(ve(lop, w), 440, h, nen), (1440, y + yy))
    to.save(HERE / "to-popart.png")

    to = Image.new("RGB", (1920, 1080), "#EDEDED")
    dr = ImageDraw.Draw(to)
    for i, (n, ten, ham) in enumerate(BAN):
        y = 16 + i * 355
        chu(24, y, f"{n}. {ten}", 24)
        for k, b in enumerate((10, 7)):
            lop, x = ham(b), 24 + k * 944
            (HERE / f"popart-{n}-cham{b}.svg").write_text(svg(lop), "utf-8")
            anh = ve(lop, 2 * W)
            anh.save(HERE / f"popart-{n}-cham{b}.png")
            chu(x + 780, y + 4, "Chấm nhỏ" if b == 10 else "Rất nhỏ", 20)
            to.paste(tren_nen(ve(lop, 900), 928, 190, NEN), (x, y + 38))
            to.paste(tren_nen(ve(lop, 300), 380, 100, NEN), (x, y + 234))
            to.paste(tren_nen(anh.crop((900, 0, 1700, 380)).resize((542, 257)).crop((0, 78, 542, 178)), 542, 100, NEN), (x + 386, y + 234))
    to.save(HERE / "to-popart-cham-nho.png")


main()
