"""ART-69: tờ bản khối bảy món (đồ nội bộ), 1920x1080. Chạy: python -B -X utf8 to_khoi.py khoi-cong-dung-v1.png"""
import sys

from PIL import Image, ImageDraw

import khoi_b
from to_b7 import CHO, TEN
from to_ba_huong import H, KEM, MO, MUC, NEN, bong40, f

U = 640
VIEC = {"tether": "Giữ sống con vật: hai ngàm khum, luồng plasma ở giữa", "stasis": "Tỏa trường làm con vật khựng lại: ba vành to dần",
        "rifle": "Bắn plasma xa: ống plasma lộ suốt nòng", "drill": "Khoan quặng: mũi xoắn to, hai tay nắm",
        "thermal": "Cắt băng bằng nhiệt: lưỡi nung, tấm chắn nhiệt", "cutter": "Cắt xác tàu: hai hàm, hai pít tông đẩy đuôi hàm",
        "kich": "Mồi nguồn máy chết: hộp pin, hai kẹp"}
CHO = {"tether": (190, 330), "stasis": (590, 330), "rifle": (1110, 330), "kich": (1680, 330), "drill": (270, 800), "thermal": (860, 800), "cutter": (1460, 800)}

t = Image.new("RGB", (1920, 1080), NEN)
d = ImageDraw.Draw(t)
d.text((28, 12), "Bản khối bảy món: hình dáng nói ra công dụng", font=f(28, 700), fill=MUC)
d.text((1892, 22), "Đồ nội bộ. Xám là khối, xanh là plasma, cam là chỗ nóng, chưa phải màu", font=f(15), fill=MO, anchor="ra")
for y, ds in ((64, ("tether", "stasis", "rifle", "kich")), (572, ("drill", "thermal", "cutter"))):
    d.rounded_rectangle((20, y, 1900, y + 500), 14, fill=KEM)
    for m in ds:
        cx, cy = CHO[m]
        r, _ = khoi_b.ve(m, U)
        t.paste(r, (cx - r.width // 2, cy - 30 - r.height // 2), r)
        x = cx - (150 if m in ("tether", "kich") else 190)
        b = bong40(r)
        t.paste(b, (x, y + 440 - b.height // 2), b)
        d.text((x + 52, y + 430), TEN[m], font=f(18, 700), fill=MUC, anchor="lm")
        dong, *con = VIEC[m].split(": ")
        d.text((x + 52, y + 453), dong, font=f(14, 600), fill=MUC, anchor="lm")
        d.text((x + 52, y + 474), con[0][0].upper() + con[0][1:], font=f(13), fill=MO, anchor="lm")
t.save(H / sys.argv[1])
