"""Tờ phác tám cảnh phim mở đầu, bản 2 (GD-207). Câu kể và giây lấy từ phim-ban-2.md. python -B -X utf8 to_phim_2.py -> to-phim-2.webp"""
import pathlib
from PIL import Image, ImageDraw, ImageFont
D = pathlib.Path(__file__).resolve().parent; P = D.parents[2] / "projects/game-moi/greybox-web/phong/montserrat.woff"
def F(c, d=500): f = ImageFont.truetype(str(P), c); f.set_variation_by_axes([d]); return f
W, H, B = 1200, 600, 130
C = [("Ngủ trước giờ bay", "5,5", "Trái Đất đã cạn. Bạn ngủ, chờ một quê nhà mới."), ("Tàu mẹ rời Trái Đất", "5,0", "(câu trên còn trên màn)"), ("Báo động, phóng trạm con", "5,5", "Rồi tàu mẹ gặp nạn."), ("Tàu mẹ vỡ, nhìn từ xa", "7,0", "(im lặng, không câu kể)"),
     ("Ember xoay giữa bãi vỡ", "5,5", "Trạm Ember của bạn thoát được, nhưng mất lái."), ("Vòi hãm lần lượt hỏng", "6,0", "(không câu kể)"), ("Trôi rất lâu", "4,0", "(không câu kể, tối dần tới đen)"), ("Tỉnh dậy", "4,5", "Vòi hãm hỏng. Ra ngoài tìm đồ sửa, trạm mới hết xoay.")]
o = Image.new("RGB", (W * 2 + 10, (H + B) * 4), "#0D0826"); g = ImageDraw.Draw(o)
for k, (ten, giay, cau) in enumerate(C):
    x, y = k % 2 * (W + 10), k // 2 * (H + B); o.paste(Image.open(D / f"goc/b2-{k + 1}.webp").resize((W, H), Image.LANCZOS), (x, y))
    g.text((x + 22, y + H + 8), str(k + 1), "#FFB45C", F(76, 800)); g.text((x + 92, y + H + 16), ten, "#FFFFFF", F(34, 700)); g.text((x + W - 24, y + H + 20), giay + " giây", "#A9A3C8", F(28, 600), anchor="ra"); g.text((x + 92, y + H + 66), cau, "#FFE2B0" if cau[0] != "(" else "#8F89B0", F(32, 500))
o.save(D / "to-phim-2.webp", quality=90, method=6)
