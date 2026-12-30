"""Tờ trình Cradle đã chọn hướng (GD-207, Lead 2026-12-30): vành mỏng nghiêng, cầu nối vào tháp. python -B -X utf8 to_9.py -> to-9.png"""
import textwrap
import numpy as np
from PIL import Image, ImageDraw
from khung_thap import PX
from to_khuyet import nen
from to_trinh import D, F, MUC, NHAT, lay, rong, ta
EM = 2 * PX / 18; o = Image.new("RGB", (1940, 1830), "#ECEAF0"); g = ImageDraw.Draw(o); g.text((20, 14), "Tàu mẹ Cradle: vành mỏng nghiêng, cầu nối vào tháp giữa", MUC, F(38, 700))
PA = [("9A. Nghiêng nhẹ, sáu cầu", "9a", "Vành nghiêng 15 độ. Đoạn hở quay về phía người xem nên thấy khuyết ngay, thấy đủ cả sáu cầu.", "ĐỀ XUẤT"), ("9B. Nghiêng mạnh, năm cầu", "9b", "Vành nghiêng 27 độ, động hơn. Đoạn hở nằm bên trái, từ xa khó thấy khuyết hơn.", "")]
for k, (ten, f, ta1, dx) in enumerate(PA):
    x, y = 20 + k * 960, 76; g.text((x, y), ten, MUC, F(30, 700)); g.text((x + 940, y + 4), dx, "#B3261E", F(24, 700), anchor="ra"); i = lay(Image.open(D / f"goc/{f}.png")); s = 940 / i.width; b = nen(940, 627); q = rong(i, 940); b.paste(q, (0, 0), q); h = ImageDraw.Draw(b); e = rong(ta, EM * s); b.paste(e, (24, 578), e); h.text((24 + e.width + 12, 578 + e.height / 2), "Ember, đúng tỉ lệ", "#FFE2B0", F(20, 600), anchor="lm"); o.paste(b, (x, y + 44))
    v = i.crop(i.getchannel("A").point(lambda a: 255 * (a > 128)).getbbox()); m = v.getchannel("A").copy(); m.thumbnail((250, 170), Image.LANCZOS); z = Image.new("RGB", (280, 190), "#FFFFFF"); z.paste(MUC, ((280 - m.width) // 2, (190 - m.height) // 2), m); o.paste(z, (x, 760)); c = v.copy(); c.thumbnail((92, 92), Image.LANCZOS); z = nen(190, 190); z.paste(c, ((190 - c.width) // 2, (190 - c.height) // 2), c); o.paste(z, (x + 290, 760)); t = 764
    for p in textwrap.wrap(ta1, 36): g.text((x + 496, t), p, MUC, F(21)); t += 29
    g.text((x, 954), "Bóng đặc", NHAT, F(19)); g.text((x + 290, 954), "Nhìn từ xa", NHAT, F(19))
Y = 1000; g.text((20, Y), "Lúc đang gãy (phác, trên 9A)", MUC, F(30, 700)); o.paste(Image.open(D / "goc/9-gay.png").convert("RGB").resize((1140, 760), Image.LANCZOS), (20, Y + 46)); t = Y + 52
for so, c in (("1", "Tháp nổ trước, nửa trên gãy lìa, từng tầng văng ra."), ("2", "Lửa chạy theo từng cây cầu ra vành. Cầu gãy lần lượt."), ("3", "Vành đứt thành sáu cung cong, mỗi cung còn sọc cam và dãy cửa."), ("4", "Trạm thoát được kéo vệt sáng. Khoang bên trái bị lửa phụt ra khi trạm chưa kịp đi.")):
    g.ellipse((1180, t, 1216, t + 36), "#F26B1E"); g.text((1198, t + 18), so, MUC, F(22, 700), anchor="mm")
    for p in textwrap.wrap(c, 52): g.text((1230, t + 5), p, MUC, F(21)); t += 29
    t += 20
g.text((1180, 1372), "Mảnh xác đang có trong game khớp với chỗ gãy", MUC, F(24, 700)); A = D.parents[2] / "projects/game-moi/greybox-web/anh/canh/mon"
for k, (f, c) in enumerate((("vg4-nen-tuong", "Khúc vành"), ("vg1-nen-man", "Mặt ngoài vành"), ("vg1-cum-gian-pin-trai", "Khúc cầu"), ("vg2-vo-rach", "Tầng tháp"))):      # mỗi tên có một file, đuôi là mã nội dung
    i = Image.open(next(p for p in A.glob(f + "-*.webp") if len(p.stem) == len(f) + 13)).convert("RGBA"); i.thumbnail((340, 150), Image.LANCZOS); x, y = 1180 + k % 2 * 375, 1412 + k // 2 * 198; b = Image.new("RGB", (365, 164), "#3A3458"); b.paste(i, ((365 - i.width) // 2, (164 - i.height) // 2), i); o.paste(b, (x, y)); g.text((x, y + 167), c, NHAT, F(19))
o.save(D / "to-9.png")
