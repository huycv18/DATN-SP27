"""Bốn hình tàu mẹ theo ảnh mẫu Lead gửi (GD-207, Lead 2026-12-31: "như này này"). python -B -X utf8 to_t.py -> to-t.png, xem ngang trên điện thoại"""
from PIL import Image, ImageDraw
from to_khuyet import nen
from to_trinh import D, F, lay, rong, ta
W, H, EM = 960, 720, 18      # bề ngang tàu = 18 trạm Ember
PA = [("T1", "Thân rộng, cánh phiến xòe", .93), ("T2", "Tàu dài, sáu khúc nối nhau", .95), ("T3", "Lưỡi liềm, hai tay ôm trước", .8), ("T4", "9A vành mỏng, khoác vỏ mới", .8)]
o = Image.new("RGB", (W * 2, H * 2)); o.paste(nen(W * 2, H * 2)); g = ImageDraw.Draw(o)
for k, (so, ten, c) in enumerate(PA):
    x, y = k % 2 * W, k // 2 * H; i = lay(Image.open(D / f"goc/{so.lower()}.png")); i = i.crop(i.getchannel("A").point(lambda a: 255 * (a > 128)).getbbox()); w = min(W * c, 515 * i.width / i.height); i = rong(i, w); o.paste(i, (round(x + (W - w) / 2) + 10, y + 106 + (515 - i.height) // 2), i)
    g.text((x + 26, y + 12), so, "#FFB45C", F(74, 800)); g.text((x + 150, y + 38), ten, "#FFFFFF", F(38, 600)); e = rong(ta, w / EM); o.paste(e, (x + 34, y + 664 - e.height // 2), e); g.text((x + 48 + e.width, y + 664), "Ember, đúng tỉ lệ", "#FFE2B0", F(30, 600), anchor="lm")
g.line((W, 0, W, H * 2), "#4A4D70", 3); g.line((0, H, W * 2, H), "#4A4D70", 3); o.save(D / "to-t.png")
