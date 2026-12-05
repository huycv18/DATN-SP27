# Greybox mặt bằng UI-10 chiếu isometric theo góc máy task SF2 (camera 45,45,0, 108 px/u, tâm cửa Khoang neo).
# Chạy: python ve-layout.py  -> sf2-layout.png. Màu chỉ để GPT phân vùng, không phải bảng màu.
from PIL import Image, ImageDraw
P, W, H = 5.93, 2.87, 1080
def s(x, z, h=0.0):
    return (960 + 76.4 * (x - z - 1.5), 540 - 54 * (x + z + 1.5) - 108 * h)
img = Image.new("RGB", (1920, 1080), (14, 12, 34))
d = ImageDraw.Draw(img)
def quad(x0, x1, z0, z1, h, fill):
    d.polygon([s(x0, z0, h), s(x0, z1, h), s(x1, z1, h), s(x1, z0, h)], fill=fill, outline=(8, 6, 20))
def box(x0, x1, z0, z1, h, top, west, south):
    # mặt nam (z = z0) quay xuống phải, mặt tây (x = x0) quay xuống trái
    d.polygon([s(x0, z0), s(x1, z0), s(x1, z0, h), s(x0, z0, h)], fill=south, outline=(8, 6, 20))
    d.polygon([s(x0, z0), s(x0, z1), s(x0, z1, h), s(x0, z0, h)], fill=west, outline=(8, 6, 20))
    quad(x0, x1, z0, z1, h, top)
# Thứ tự vẽ: xa (bắc, đông) trước, gần sau
FLOOR = {"broken": (58, 52, 92), "locked": (30, 27, 52), "ok": (70, 66, 108), "hall": (82, 78, 120)}
rooms = [  # (cột, phía, loại)
    (1, "N", "locked"), (2, "N", "locked"), (3, "N", "broken"), (4, "N", "broken"),
    (1, "S", "ok"), (2, "S", "broken"), (3, "S", "ok"), (4, "S", "broken"), (5, "S", "ok"),
]
for c, side, k in rooms:
    if side == "N":
        quad((c-2)*P - W, (c-2)*P + W, 1.5, 7.5, 0, FLOOR[k])
# vỏ bắc ngoài cao, có cửa sổ (ô sáng lạnh) trên mặt nam
box(-14, 30, 7.5, 8.0, 2.4, (60, 55, 95), (44, 40, 75), (36, 32, 64))
for wx in (-6.5, -1.0, 4.5):
    d.polygon([s(wx, 7.5, 1.0), s(wx + 2.0, 7.5, 1.0), s(wx + 2.0, 7.5, 1.9), s(wx, 7.5, 1.9)], fill=(160, 156, 220))
# hành lang + sàn đầu tây
quad(-11.8, 30, -1.5, 1.5, 0, FLOOR["hall"])
for c, side, k in rooms:
    if side == "S":
        quad((c-2)*P - W, (c-2)*P + W, -7.5, -1.5, 0, FLOOR[k])
# tường thấp 0,8 u dọc hai mép hành lang, chừa khe cửa 2 u giữa mỗi khoang
wall = ((96, 90, 140), (74, 68, 112), (62, 56, 98))
for c in range(1, 6):
    cx = (c-2)*P
    for z0 in (1.5, -1.6):
        box(cx - W, cx - 1, z0, z0 + 0.1, 0.8, *wall)
        box(cx + 1, cx + W, z0, z0 + 0.1, 0.8, *wall)
    for xw in (cx - W - 0.1, cx + W):
        box(xw, xw + 0.1, 1.5, 7.5, 0.8, *wall)
        box(xw, xw + 0.1, -7.5, -1.5, 0.8, *wall)
# vỏ nam (mép cắt, thấp) và khoảng không phía dưới
box(-14, 30, -7.8, -7.5, 0.5, (90, 60, 60), (70, 45, 48), (60, 38, 42))
# Động cơ chính chặn đầu tây
box(-11.8, -8.8, -1.5, 1.5, 2.5, (40, 36, 62), (30, 27, 50), (24, 22, 42))
# đánh dấu: chỗ Noor (cam), tời neo (khối), 4 buồng ngủ đông, cổng cáp
nx, ny = s(0, -1.5)
d.ellipse([nx - 22, ny - 10, nx + 22, ny + 10], outline=(255, 244, 214), width=3)
d.rectangle([nx - 9, ny - 108, nx + 9, ny], fill=(242, 107, 29))
box(-1.2, 1.2, -5.5, -3.1, 1.6, (110, 70, 60), (90, 55, 50), (80, 48, 44))  # tời neo
for i in range(4):
    x0 = P - 2.4 + i * 1.3
    box(x0, x0 + 1.0, -6.8, -4.6, 0.9, (120, 130, 160), (90, 98, 128), (80, 86, 116))
d.ellipse([*[v - 8 for v in s(P - 2.4 + 0.5, -5.7, 0.9)], *[v + 8 for v in s(P - 2.4 + 0.5, -5.7, 0.9)]], fill=(255, 168, 74))
img.save(__file__.replace("ve-layout.py", "sf2-layout.png"))
print("ok")
