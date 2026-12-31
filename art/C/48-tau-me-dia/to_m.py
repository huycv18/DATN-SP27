"""Sáu dáng tàu mẹ M1 tới M6 (GD-207, Lead 2026-12-31: "Tham khảo wweb tôi gửi rồi gen ấy", GDM chuyển). python -B -X utf8 to_m.py -> to-m.png, cùng khuôn to_t.py, thêm bóng đặc cỡ nhỏ"""
from PIL import Image, ImageDraw
from to_khuyet import nen
from to_trinh import D, F, lay, rong, ta
W, H, EM = 960, 720, 18      # bề ngang tàu = 18 trạm Ember
PA = [("M1", "Hai mảng giáp ôm lõi sáng", .9), ("M2", "Cánh cung ngang, tháp ở giữa", .93), ("M3", "Tàu săn lệch bên, mũi dài", .9),
      ("M4", "Vỏ giáp xếp lớp, đứng thẳng", .9), ("M5", "Hai càng gập, bụng chứa lớn", .9), ("M6", "Pháo đài bậc thang", .9)]
o = Image.new("RGB", (W * 2, H * 3)); o.paste(nen(W * 2, H * 3)); g = ImageDraw.Draw(o)
for k, (so, ten, c) in enumerate(PA):
    x, y = k % 2 * W, k // 2 * H; i = lay(Image.open(D / f"goc/{so.lower()}.webp")); b = i.getchannel("A").point(lambda a: 255 * (a > 128)).getbbox(); print(so, b, i.size); i = i.crop(b)
    w = min(W * c, 515 * i.width / i.height); i = rong(i, w); o.paste(i, (round(x + (W - w) / 2) + 10, y + 106 + (515 - i.height) // 2), i)
    g.text((x + 26, y + 12), so, "#FFB45C", F(74, 800)); g.text((x + 172, y + 38), ten, "#FFFFFF", F(38, 600)); e = rong(ta, w / EM); o.paste(e, (x + 34, y + 664 - e.height // 2), e); g.text((x + 48 + e.width, y + 664), "Ember, đúng tỉ lệ", "#FFE2B0", F(30, 600), anchor="lm")
    m = rong(i, min(130, 84 * i.width / i.height)); o.paste("#C9C2DC", (x + W - 30 - m.width, y + 664 - m.height // 2), m)
for y in (H, H * 2): g.line((0, y, W * 2, y), "#4A4D70", 3)
g.line((W, 0, W, H * 3), "#4A4D70", 3); o.save(D / "to-m.png")
