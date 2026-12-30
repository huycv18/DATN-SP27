"""Bảng phim mở đầu để trình Lead (GD-207). Lead 2026-12-30: trạm nằm trong tàu mẹ, tàu mẹ phóng nhiều trạm con rồi nổ. python -B -X utf8 bang.py -> to-bang.png"""
import pathlib
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from lop import vat
D = pathlib.Path(__file__).resolve().parent; P = D.parents[2] / "projects/game-moi/greybox-web/phong/montserrat.woff"
def F(c, d=500): f = ImageFont.truetype(str(P), c); f.set_variation_by_axes([d]); return f
C = [("s1", "Trái Đất đã cạn, tàu mẹ bay đi", "4,5", "Trái Đất đã cạn. Cả đoàn ngủ, bay tới nhà mới."), ("s2", "Bàn tay trên kính buồng ngủ, đèn tắt dần", "4", ""), ("s3", "Trong lòng tàu mẹ: hàng chục trạm con, có Ember", "4", ""), ("s4", "Người ngủ sau kính mờ", "3,5", ""), ("s5a", "Tàu mẹ phóng các trạm con ra", "4", ""), ("s5b", "Rồi nổ, nhiều trạm vỡ, Ember bị hất văng", "5", ""), ("s6", "Im lặng, tàu mẹ xa dần", "4,5", ""), ("s7", "Dây neo đứt, tóe điện", "3,5", "Neo đứt. Trạm trôi mãi, không tàu nào cập được."), ("s8", "Giữa xác các trạm khác, tàu buôn móc trượt", "4,5", ""), ("s9", "Cửa khí mở ra bãi vỡ", "3,5", "Muốn neo lại thì ra ngoài nhặt đồ về sửa."), ("s10", "Ngón tay cử động, mắt mở", "3,5", "")]
def canh(k):
    if k[:2] == "s5": x, y = ((970, 0) if k == "s5a" else (970, 490)); return Image.open(D / "canh5-khung.png").convert("RGB").crop((x, y, x + 960, y + 480)).resize((1774, 887), Image.LANCZOS)
    i = Image.open(D / f"goc/{k}.png").convert("RGB")
    if k == "s7":      # trạm ở xa phải là Ember
        s = i.crop((880, 90, 1240, 340)).filter(ImageFilter.GaussianBlur(6)); m = Image.new("L", (560, 330)); ImageDraw.Draw(m).ellipse((40, 30, 520, 300), fill=255); m = m.filter(ImageFilter.GaussianBlur(24)); i.paste(s.resize((560, 330)), (1230, -30), m); e = max(vat(Image.open(D / "goc/l5-vat.png"))[:3], key=lambda v: v.width); e = e.resize((330, round(330 * e.height / e.width)), Image.LANCZOS).filter(ImageFilter.GaussianBlur(3)); i.paste(e, (1330, 40), e)
    return i
if __name__ == "__main__":
    W = 920; o = Image.new("RGB", (2 * W + 60, 90 + 6 * 540), "#ECEAF0"); d = ImageDraw.Draw(o); d.text((20, 20), "Phim mở đầu, mười một cảnh, khoảng 45 giây (bản phác lượt 2)", "#1D2045", F(38, 700))
    for n, (k, ten, giay, cau) in enumerate(C):
        x, y = 20 + n % 2 * (W + 20), 90 + n // 2 * 540; i = canh(k).resize((W, W // 2), Image.LANCZOS); q = ImageDraw.Draw(i)
        if cau: q.text((W / 2, W // 2 - 44), cau, "#F3EFE6", F(25, 600), anchor="mm")
        o.paste(i, (x, y)); d.text((x, y + 466), f"{n + 1}. {ten}", "#1D2045", F(25, 700)); d.text((x + W, y + 468), f"{giay} giây", "#5A5D80", F(23), anchor="ra")
    o.save(D / "to-bang.png")
