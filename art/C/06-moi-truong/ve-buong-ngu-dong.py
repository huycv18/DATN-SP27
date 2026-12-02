"""Vẽ buồng ngủ đông trạm Ember (trạng thái hỏng, SF2) ở 1920x1080, góc isometric.

Theo art/art-style-chung.md (mục 2 đến 5, mục 9) và C/02-style-frame/task-sf2-ember-hong.md (KH01).
Bố cục tường trước cắt thấp và tường sau cao lấy ý từ ảnh tham chiếu của artist, không chép chi tiết.
Chạy: python art/C/06-moi-truong/ve-buong-ngu-dong.py
"""
import math
import os
import random
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "buong-ngu-dong-hong.png")
W, H = 1920, 1080
SS = 2  # vẽ gấp đôi rồi thu về 1080p cho nét mượt
random.seed(7)

# Hệ chiếu: ô sàn là hình thoi rộng 1,41 lần cao (camera nghiêng 45 độ, art-style-chung mục 9)
B = 32.0             # px dọc cho 1 u sàn
A = 1.41 * B         # px ngang cho 1 u sàn
V = 38.0             # px cho 1 u độ cao
XR, YR = 16.0, 12.0  # kích thước phòng (u)
WALL_H = 3.0         # tường sau cao 3 u, tường trước cắt còn 0,9 u
OX = 960 - (XR - YR) / 2 * A
OY = 40 + WALL_H * V
POD_Y = 0.25         # buồng ngủ đông nằm dựa tường sau bên phải
PODS_X = [2.2, 4.9, 7.6, 10.3]
MO_X = 7.6           # buồng đang mở (của Noor), ánh cam

# Bảng màu: lớp 2 Ember hỏng (cau-truc-bang-mau.md) và đề xuất trong task-sf2 mục Bảng màu
NET = (0x0C, 0x0A, 0x22)
VOID = (0x1E, 0x1C, 0x3D)
SAN_A = (0x2B, 0x27, 0x52)
SAN_B = (0x24, 0x20, 0x45)
SAN_SEAM = (0x15, 0x12, 0x2B)
SAN_DUONG = (0x36, 0x31, 0x60)
TUONG = ((0x38, 0x31, 0x58), (0x27, 0x22, 0x44), (0x17, 0x14, 0x2F))  # (trên, +y, +x)
TUONG_TRAI = (0x1F, 0x1B, 0x3B)
KIM = ((0x4A, 0x42, 0x72), (0x30, 0x2B, 0x4F), (0x1C, 0x19, 0x34))
FROST = ((0x93, 0xA6, 0xCC), (0x66, 0x7A, 0xA2), (0x47, 0x58, 0x86))
GO = ((0x6B, 0x4D, 0x3A), (0x4A, 0x35, 0x28), (0x2E, 0x21, 0x1A))
RU = ((0x64, 0x30, 0x2F), (0x9A, 0x46, 0x36), (0xC8, 0x65, 0x4A))
CAM = (0xFF, 0xA8, 0x4A)
LANH = (0xC9, 0xC6, 0xFF)
XANH = (0x9C, 0xB8, 0xFF)
HOI = (0xEE, 0xF3, 0xFF)
MAN = (0x1B, 0x2A, 0x4F)
VIEN = (0x4A, 0x42, 0x72)

# Theme: "chuan" dùng bảng ở trên (tím chàm theo ref Lead). "cam" đổi sang nền vũ trụ tông cam.
THEME = sys.argv[1] if len(sys.argv) > 1 else "chuan"
if THEME == "cam":
    NET = (0x22, 0x0B, 0x05)
    VOID = (0x8C, 0x3C, 0x16)
    SAN_A = (0x5A, 0x2A, 0x18)
    SAN_B = (0x4A, 0x22, 0x14)
    SAN_SEAM = (0x26, 0x10, 0x09)
    SAN_DUONG = (0x7A, 0x3E, 0x20)
    TUONG = ((0x7A, 0x40, 0x26), (0x5E, 0x30, 0x1E), (0x3E, 0x1E, 0x12))
    TUONG_TRAI = (0x4A, 0x24, 0x16)
    KIM = ((0x8A, 0x5A, 0x3C), (0x6E, 0x44, 0x2C), (0x44, 0x2A, 0x1A))
    GO = ((0x9A, 0x6A, 0x44), (0x6E, 0x48, 0x2E), (0x3E, 0x26, 0x1A))
    VIEN = (0x9A, 0x5A, 0x3A)
    LANH = (0xFF, 0xD2, 0x9A)
    OUT = os.path.join(HERE, "buong-ngu-dong-hong-cam.png")


def hx(h):
    return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))


def mix(c1, c2, t):
    return tuple(int(a + (b - a) * t) for a, b in zip(c1, c2))


def P(x, y, z=0.0):
    """Toạ độ u (x, y, z) sang pixel đã nhân SS."""
    return ((OX + (x - y) * A) * SS, (OY + (x + y) * B - z * V) * SS)


def nen():
    ys, xs = np.mgrid[0:H * SS, 0:W * SS].astype(np.float32)
    dist = np.sqrt(((xs - W * SS / 2) / (W * SS)) ** 2 + ((ys - H * SS / 2) / (H * SS)) ** 2) * 1.6
    t = np.clip(dist, 0, 1)[..., None]
    arr = np.array(VOID, np.float32) * (1 - t) + np.array(NET, np.float32) * t
    return Image.fromarray(arr.astype(np.uint8), "RGB")


img = nen()
d = ImageDraw.Draw(img)
random.seed(11)
for _ in range(260):  # sao nền ngoài trạm
    px, py = random.uniform(0, W * SS), random.uniform(0, H * SS)
    r = random.choice([1, 1, 2]) * SS
    d.ellipse([px - r, py - r, px + r, py + r], fill=mix(NET, LANH, random.uniform(0.2, 0.9)))
random.seed(7)


def poly(pts, fill, lw=0, ol=NET):
    d.polygon(pts, fill=fill)
    if lw:
        d.line(pts + [pts[0]], fill=ol, width=lw * SS, joint="curve")


def box(x0, y0, z0, x1, y1, z1, mat, lw=2):
    """Hộp đặc, vẽ 3 mặt nhìn thấy: trên, +y (trái dưới), +x (phải dưới)."""
    top, sy, sx = mat
    poly([P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)], top, lw)
    poly([P(x0, y1, z1), P(x1, y1, z1), P(x1, y1, z0), P(x0, y1, z0)], sy, lw)
    poly([P(x1, y0, z1), P(x1, y1, z1), P(x1, y1, z0), P(x1, y0, z0)], sx, lw)


def ellipse_san(cx, cy, rx, ry, fill, n=32):
    pts = [P(cx + rx * math.cos(2 * math.pi * i / n), cy + ry * math.sin(2 * math.pi * i / n)) for i in range(n)]
    d.polygon(pts, fill=fill)


CABLES = [
    [(8.35, 2.4), (8.35, 4.6), (7.4, 5.2)],
    [(5.7, 6.3), (3.6, 7.0), (2.2, 8.6), (0.7, 9.4)],
    [(12.9, 4.9), (12.9, 6.8), (11.0, 6.8)],
]


def san():
    """Sàn lát tấm kim loại, lối đi lạnh, sương và cáp. Vẽ đầu tiên."""
    poly([P(0, YR), P(XR, YR), P(XR, YR, -0.4), P(0, YR, -0.4)], TUONG[2], 1)
    poly([P(XR, 0), P(XR, YR), P(XR, YR, -0.4), P(XR, 0, -0.4)], NET, 1)
    for i in range(int(XR)):
        for j in range(int(YR)):
            c = SAN_A if (i + j) % 2 else SAN_B
            if random.random() < 0.035:
                c = mix(c, RU[0], 0.3)  # gỉ loang
            poly([P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], c, 1, SAN_SEAM)
    poly([P(1, 2.6), P(XR - 0.3, 2.6), P(XR - 0.3, 3.2), P(1, 3.2)], SAN_DUONG, 1, SAN_SEAM)
    d.line([P(1, 2.62, 0.01), P(XR - 0.3, 2.62, 0.01)], fill=mix(SAN_DUONG, XANH, 0.5), width=2 * SS)
    for cx, cy, rx, ry in [(3.5, 3.5, 2.2, 0.5), (12.6, 3.4, 1.4, 0.4), (1.2, 5.2, 0.6, 2.6),
                           (6.8, 10.0, 2.0, 1.0), (13.4, 10.6, 1.2, 0.7)]:
        ellipse_san(cx, cy, rx, ry, mix(SAN_A, XANH, 0.1))  # sương mỏng sát sàn
    for pts in CABLES:
        px = [P(x, y, 0.02) for x, y in pts]
        d.line(px, fill=NET, width=6 * SS, joint="curve")
        d.line(px, fill=VIEN, width=2 * SS, joint="curve")


def bong(x0, y0, x1, y1, k=0.4):
    """Bóng đổ lên sàn, ánh sáng từ phía sau bên trái nên bóng dồn về phía trước."""
    poly([P(x0 + k, y0 + k), P(x1 + k, y0 + k), P(x1 + k, y1 + k), P(x0 + k, y1 + k)],
         mix(SAN_A, NET, 0.5))


def tuong():
    """Hai tường sau cao, mép trên, ống dẫn, cửa sổ, cửa khí, đèn và màn hình tường."""
    h3 = WALL_H
    poly([P(0, 0), P(0, YR), P(0, YR, h3), P(0, 0, h3)], TUONG_TRAI, 2)
    poly([P(0, 0), P(XR, 0), P(XR, 0, h3), P(0, 0, h3)], TUONG[1], 2)
    poly([P(0, 0, h3), P(0.3, 0, h3), P(0.3, YR, h3), P(0, YR, h3)], TUONG[0], 1)
    poly([P(0, 0, h3), P(XR, 0, h3), P(XR, 0.3, h3), P(0, 0.3, h3)], TUONG[0], 1)
    for k in range(1, 8):
        d.line([P(2 * k, 0, 0), P(2 * k, 0, h3)], fill=TUONG[2], width=2 * SS)
    for k in range(1, 6):
        d.line([P(0, 2 * k, 0), P(0, 2 * k, h3)], fill=TUONG[2], width=2 * SS)
    # ống dẫn chạy dọc hai tường
    poly([P(0, 0.12, 2.75), P(XR, 0.12, 2.75), P(XR, 0.12, 2.55), P(0, 0.12, 2.55)], KIM[1], 1)
    poly([P(0.12, 0, 2.75), P(0.12, YR, 2.75), P(0.12, YR, 2.55), P(0.12, 0, 2.55)], KIM[1], 1)
    # vết gỉ, không đặt sát Noor
    poly([P(9.0, 0, 1.9), P(10.2, 0, 1.9), P(10.4, 0, 1.5), P(9.2, 0, 1.3)], RU[0])
    poly([P(9.4, 0, 1.75), P(10.0, 0, 1.75), P(10.0, 0, 1.55), P(9.4, 0, 1.55)], RU[1])
    poly([P(0, 8.2, 1.2), P(0, 9.0, 1.2), P(0, 9.0, 0.9), P(0, 8.2, 0.9)], RU[0])
    # cửa sổ nhìn ra bãi vỡ
    x0, x1, z0, z1 = 12.6, 15.0, 1.0, 2.6
    poly([P(x0, 0, z0), P(x1, 0, z0), P(x1, 0, z1), P(x0, 0, z1)], VIEN, 2)
    ix0, ix1, iz0, iz1 = x0 + 0.12, x1 - 0.12, z0 + 0.12, z1 - 0.12
    poly([P(ix0, 0, iz0), P(ix1, 0, iz0), P(ix1, 0, iz1), P(ix0, 0, iz1)], NET)
    for _ in range(40):
        px, py = P(random.uniform(ix0 + 0.1, ix1 - 0.1), 0, random.uniform(iz0 + 0.1, iz1 - 0.1))
        r = random.choice([1, 1, 2]) * SS
        d.ellipse([px - r, py - r, px + r, py + r], fill=mix(NET, LANH, random.uniform(0.35, 1.0)))
    poly([P(13.4, 0, 1.35), P(13.9, 0, 1.75), P(14.6, 0, 1.85), P(14.9, 0, 1.5), P(14.4, 0, 1.2),
          P(13.7, 0, 1.2)], mix(NET, TUONG[1], 0.6), 1, VIEN)
    d.line([P(x0 + 1.2, 0, z0), P(x0 + 1.2, 0, z1)], fill=VIEN, width=2 * SS)
    # cửa khí bên trái, đèn trạng thái cam
    dy0, dy1, dh = 0.9, 2.7, 2.4
    poly([P(0, dy0, 0), P(0, dy1, 0), P(0, dy1, dh), P(0, dy0, dh)], KIM[2], 2)
    poly([P(0.02, dy0 + 0.12, 0), P(0.02, dy1 - 0.12, 0), P(0.02, dy1 - 0.12, dh - 0.25),
          P(0.02, dy0 + 0.12, dh - 0.25)], NET)
    poly([P(0.02, dy0 + 0.5, dh - 0.12), P(0.02, dy1 - 0.5, dh - 0.12), P(0.02, dy1 - 0.5, dh - 0.2),
          P(0.02, dy0 + 0.5, dh - 0.2)], CAM)
    # đèn tường cam
    box(0.0, 5.3, 2.05, 0.28, 5.75, 2.35, (KIM[0], KIM[1], CAM), 1)
    # màn hình tường, dải chữ lạnh
    box(0.05, 10.0, 0.9, 0.45, 11.6, 2.0, (KIM[0], KIM[1], MAN), 2)
    for z in (1.2, 1.4, 1.6, 1.8):
        d.line([P(0.45, 10.2, z), P(0.45, 10.2 + random.uniform(0.7, 1.2), z)], fill=XANH, width=2 * SS)


def tuong_thap():
    """Hai tường trước cắt thấp, vẽ sau cùng để không che đồ đạc phía sau."""
    box(XR - 0.3, 0, 0, XR, YR, 0.9, TUONG, 2)
    box(0, YR - 0.3, 0, XR, YR, 0.9, TUONG, 2)


def buong_ngu(x0, mo):
    """Buồng ngủ đông. mo=True là buồng đang mở, lòng buồng còn ánh cam."""
    y0 = POD_Y
    box(x0, y0, 0, x0 + 1.5, y0 + 2.2, 0.35, KIM, 2)
    if mo:
        poly([P(x0 + 0.15, y0 + 0.2, 0.35), P(x0 + 1.35, y0 + 0.2, 0.35), P(x0 + 1.35, y0 + 2.0, 0.35),
              P(x0 + 0.15, y0 + 2.0, 0.35)], mix(CAM, NET, 0.45), 1)
        poly([P(x0 + 0.4, y0 + 0.5, 0.35), P(x0 + 1.1, y0 + 0.5, 0.35), P(x0 + 1.1, y0 + 1.7, 0.35),
              P(x0 + 0.4, y0 + 1.7, 0.35)], CAM)
        # nắp mở dựng vào tường sau
        box(x0 + 0.1, y0, 0.35, x0 + 1.4, y0 + 0.14, 1.95, (KIM[0], FROST[2], KIM[2]), 2)
    else:
        box(x0 + 0.08, y0 + 0.12, 0.35, x0 + 1.42, y0 + 2.08, 0.95, FROST, 2)
        for _ in range(16):  # sương đóng trên kính
            px, py = P(random.uniform(x0 + 0.2, x0 + 1.3), random.uniform(y0 + 0.3, y0 + 1.9), 0.95)
            r = random.uniform(1.5, 4.0) * SS
            d.ellipse([px - r, py - r, px + r, py + r], fill=mix(FROST[0], HOI, 0.6))


def hoi_suc(x0, y0):
    """Khung hồi sức trống: đế, bốn cột, giường đỡ không có người."""
    box(x0, y0, 0, x0 + 1.6, y0 + 2.4, 0.2, KIM, 2)
    for px, py in [(0.05, 0.05), (1.35, 0.05)]:
        box(x0 + px, y0 + py, 0.2, x0 + px + 0.2, y0 + py + 0.2, 2.2, KIM, 1)
    box(x0 + 0.2, y0 + 0.3, 0.85, x0 + 1.4, y0 + 2.2, 0.98, KIM, 2)
    for px, py in [(0.05, 2.15), (1.35, 2.15)]:
        box(x0 + px, y0 + py, 0.2, x0 + px + 0.2, y0 + py + 0.2, 2.2, KIM, 1)


def dieu_khien(x0, y0):
    """Bàn điều khiển giữa phòng, màn hình đứng phía sau bàn."""
    box(x0, y0, 0, x0 + 2.2, y0 + 1.4, 0.8, KIM, 2)
    box(x0 + 0.3, y0 + 0.1, 0.8, x0 + 1.9, y0 + 0.22, 1.6, (KIM[0], MAN, KIM[2]), 1)
    for k in range(3):
        z = 1.2 + 0.13 * k
        d.line([P(x0 + 0.45, y0 + 0.22, z), P(x0 + 0.45 + random.uniform(0.6, 1.1), y0 + 0.22, z)],
               fill=XANH, width=2 * SS)
    box(x0 + 0.4, y0 + 0.7, 0.8, x0 + 0.9, y0 + 1.1, 0.92, GO, 1)


def thung(x0, y0, w, dd, h, z0=0.0):
    box(x0, y0, z0, x0 + w, y0 + dd, z0 + h, GO, 2)
    for k in (1, 2):
        z = z0 + h * k / 3
        d.line([P(x0, y0 + dd, z), P(x0 + w, y0 + dd, z)], fill=NET, width=SS)
        d.line([P(x0 + w, y0, z), P(x0 + w, y0 + dd, z)], fill=NET, width=SS)


def binh_oxy(cx, cy, h=1.9, r=0.4):
    """Bình oxy đứng, thân trụ ba dải sáng tối và van đỏ."""
    bx, by = P(cx, cy, 0)
    rw = r * A * 1.2 * SS
    rh = rw * 0.42
    top = by - h * V * SS
    d.ellipse([bx - rw, by - rh, bx + rw, by + rh], fill=FROST[2])
    d.rectangle([bx - rw, top, bx + rw, by], fill=FROST[1])
    d.rectangle([bx - rw, top, bx - rw * 0.4, by], fill=FROST[0])
    d.rectangle([bx + rw * 0.4, top, bx + rw, by], fill=FROST[2])
    d.line([(bx - rw, top), (bx - rw, by)], fill=NET, width=2 * SS)
    d.line([(bx + rw, top), (bx + rw, by)], fill=NET, width=2 * SS)
    d.ellipse([bx - rw, top - rh, bx + rw, top + rh], fill=FROST[0], outline=NET, width=2 * SS)
    d.rectangle([bx - rw * 0.3, top - rh * 1.8, bx + rw * 0.3, top - rh * 0.6], fill=RU[2])


def manh_vo(x0, y0, w, dd, h, mat):
    box(x0, y0, 0, x0 + w, y0 + dd, h, mat, 1)


OBJ = []  # (khoá sắp xếp, chân đế, hàm vẽ, tham số)


def add(fp, fn, *args):
    x0, y0, x1, y1 = fp
    OBJ.append((x1 + y1, fp, fn, args))


for x0 in PODS_X:
    add((x0, POD_Y, x0 + 1.5, POD_Y + 2.2), buong_ngu, x0, x0 == MO_X)
add((0.4, 4.0, 2.0, 6.4), hoi_suc, 0.4, 4.0)
add((0.4, 7.4, 2.0, 9.8), hoi_suc, 0.4, 7.4)
add((5.8, 5.0, 8.0, 6.4), dieu_khien, 5.8, 5.0)
add((12.6, 7.6, 13.8, 8.6), thung, 12.6, 7.6, 1.2, 1.0, 0.9)
add((12.8, 7.7, 13.7, 8.5), thung, 12.8, 7.7, 0.9, 0.8, 0.6, 0.9)
add((13.0, 4.2, 13.8, 5.0), binh_oxy, 13.4, 4.6)
add((14.2, 5.5, 15.0, 6.3), binh_oxy, 14.6, 5.9, 1.6)
for x, y, w, dd, h, mat in [(1.6, 9.6, 0.5, 0.4, 0.3, KIM), (9.6, 9.4, 0.6, 0.5, 0.2, (RU[0], RU[1], RU[0])),
                            (4.2, 10.4, 0.4, 0.4, 0.25, KIM), (11.0, 10.8, 0.7, 0.3, 0.15, KIM)]:
    add((x, y, x + w, y + dd), manh_vo, x, y, w, dd, h, mat)


def cong_sang(arr, xx, yy, cx, cy, rx, ry, mau, k):
    """Cộng một vùng sáng mờ dần từ tâm (px đã nhân SS)."""
    r2 = ((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2
    arr += np.exp(-1.6 * r2)[..., None] * (np.array(mau, np.float32) * k)


def anh_sang(arr):
    yy, xx = np.mgrid[0:H * SS, 0:W * SS].astype(np.float32)
    if THEME == "cam":  # tinh vân cam ở nền, không dùng tím chàm
        cong_sang(arr, xx, yy, 300 * SS, 200 * SS, 700 * SS, 450 * SS, (255, 122, 42), 0.35)
        cong_sang(arr, xx, yy, 1600 * SS, 900 * SS, 800 * SS, 500 * SS, (255, 122, 42), 0.3)
        cong_sang(arr, xx, yy, 1500 * SS, 150 * SS, 500 * SS, 300 * SS, (255, 180, 90), 0.2)
    cong_sang(arr, xx, yy, *P(8.35, 1.2, 0.4), 230 * SS, 130 * SS, CAM, 0.55)  # buồng mở
    cong_sang(arr, xx, yy, *P(0.3, 5.5, 2.2), 260 * SS, 160 * SS, CAM, 0.35)   # đèn tường
    cong_sang(arr, xx, yy, *P(0, 1.8, 2.0), 90 * SS, 60 * SS, CAM, 0.15)       # cửa khí
    cong_sang(arr, xx, yy, *P(7.0, 0.5, 1.3), 180 * SS, 100 * SS, XANH, 0.12)  # màn hình bàn
    cong_sang(arr, xx, yy, *P(13.8, 1.6, 0.4), 330 * SS, 200 * SS, LANH, 0.18)  # ánh cửa sổ
    r2 = ((xx - W * SS / 2) / (W * SS * 0.62)) ** 2 + ((yy - H * SS / 2) / (H * SS * 0.62)) ** 2
    arr *= (1 - 0.4 * np.clip(r2, 0, 1))[..., None]  # tối dần ra mép


def hoi(arr):
    """Hơi lạnh bốc lên từ buồng mở."""
    m = Image.new("L", (W * SS, H * SS), 0)
    md = ImageDraw.Draw(m)
    for _ in range(26):
        t = random.random()
        px, py = P(8.35 + random.uniform(-0.25, 0.25) + 0.3 * t, 1.2 + random.uniform(-0.3, 0.3) - 0.2 * t,
                   0.5 + 1.4 * t)
        r = random.uniform(14, 30) * SS * (0.6 + 0.6 * t)
        md.ellipse([px - r, py - r, px + r, py + r], fill=int(70 * (1 - t) + 20))
    m = m.filter(ImageFilter.GaussianBlur(14 * SS))
    mm = np.asarray(m, np.float32)[..., None] / 255.0
    arr += mm * (np.array(HOI, np.float32) - arr) * 0.6


def main():
    san()
    for _, fp, _, _ in OBJ:
        bong(*fp)
    tuong()
    for _, _, fn, args in sorted(OBJ, key=lambda o: o[0]):
        fn(*args)
    tuong_thap()
    arr = np.asarray(img).astype(np.float32)
    anh_sang(arr)
    hoi(arr)
    out = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8)).resize((W, H), Image.Resampling.LANCZOS)
    out.save(OUT)
    assert out.size == (W, H)
    print("da ghi", OUT, out.size)


if __name__ == "__main__":
    main()
