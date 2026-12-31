"""Tàu mẹ dáng cá đuối (GD-207, Lead 2026-12-31: "tôi muốn nó như con cá đuối..."). python -B -X utf8 to_d.py -> to-d.png"""
from PIL import Image, ImageDraw
from khoi_duoi import ve
from to_trinh import D, F, rong, ta
W, H, EM = 1080, 850, 18      # bề ngang tàu = 18 trạm Ember
PA = [("D1", "Cánh xòe rộng", "Vỡ: hai cánh gãy lìa khỏi sống lưng, trôi về hai phía"), ("D2", "Cánh vuốt ra sau", "Vỡ: nứt dọc sống lưng, tàu tách đôi như chữ V"),
      ("D3", "Thân gọn, đuôi rất dài", "Vỡ: đuôi đứt thành từng khúc, thân lật nghiêng"), ("D4", "Lưng có rãnh sáng lộ lõi", "Vỡ: lõi nổ dọc rãnh, hai nửa bật ra")]
o = Image.new("RGB", (W * 2 + 6, H * 2 + 6), "#4A4D70")
for k, (so, ten, vo) in enumerate(PA):
    i = Image.open(D / f"goc/c{so.lower()}.webp").resize((W, 720), Image.LANCZOS); q = Image.new("RGB", (W, H), "#0B0626"); q.paste(i, (0, 0)); g = ImageDraw.Draw(q); g.rectangle((0, 720, W, H), "#0B0626")
    b = ve(so.lower())[1].point(lambda a: 255 - a); b = b.crop(b.getbbox()); be = b.width * W / 1536; e = rong(ta, be / EM); b = b.resize((130, round(130 * b.height / b.width)), Image.LANCZOS); print(so, "rộng", round(be), "Ember", e.width)
    x = W - 40 - 130; q.paste("#C9C2DC", (x, 785 - b.height // 2), b); q.paste(e, (x - 40 - e.width, 804 - e.height // 2), e); g.text((x - 54 - e.width, 804), "Ember, đúng tỉ lệ", "#FFE2B0", F(24, 600), anchor="rm")
    g.text((30, 736), so, "#FFB45C", F(40, 800)); g.text((110, 742), ten + ".", "#FFFFFF", F(28, 700)); g.text((110, 790), vo, "#CFC9E6", F(24, 500)); o.paste(q, (k % 2 * (W + 6), k // 2 * (H + 6)))
o.save(D / "to-d.png")
