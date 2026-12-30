"""Tờ trình ba dáng Cradle và màu trạm Ember (GD-207). python -B -X utf8 to_trinh.py -> to-cradle.png, to-ember.png"""
import pathlib, sys, textwrap
import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFont
D = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(D.parent / "47-phim-mo-dau")); from lop import lay, vat
from scipy.ndimage import binary_dilation
def F(c, d=500): f = ImageFont.truetype(str(D.parents[2] / "projects/game-moi/greybox-web/phong/montserrat.woff"), c); f.set_variation_by_axes([d]); return f
def rong(i, w): return i.resize((round(w), round(i.height * w / i.width)), Image.LANCZOS)
ta, roi = vat(Image.open(D / "goc/ember.png"))[:2]          # roi: có đèn rọi và khí phụt
MUC, NHAT = "#1D2045", "#4A4D70"; VUA = .8                             # Ember rộng 0,8 cửa khoang
# tâm cửa khoang và đường kính (px ảnh gốc 1774), bề ngang đĩa
PA = [("A. Thành phố xếp tầng", "a", (900, 625), 49, 1732, "Đĩa bay rõ nhất. Ba tầng phố chụm quanh mái vòm, khung sườn cong như gọng ô, sọc cam chạy quanh vành.", "Gãy ra: gọng cong thành sườn cong, vành thành vỏ sọc cam, tầng phố thành mảng cửa sổ và bồn.", "ĐỀ XUẤT"),
      ("B. Bánh xe", "b", (886, 795), 43, 1726, "Vành dày, tám cầu nối vào khối giữa, khoảng rỗng thấy trời sao.", "Gãy ra: tám cầu thành dầm dài, sừng cong thành sườn cong, vành đứt thành từng khúc. Dễ gãy nhất, nhưng trông giống bánh xe hơn đĩa bay.", ""),
      ("C. Lòng chảo", "c", (802, 551), 40, 1634, "Vành cao nhiều tầng cửa sổ, thành phố nằm lõm ở giữa, đai cong kẹp quanh vành.", "Gãy ra: đai thành sườn cong, nan cam trên mặt thành vỏ sọc cam, dầm treo dưới bụng. Nặng và to nhất, nhìn gần giống sân vận động.", "")]
def cua(i, c, d):                                                       # mở một cửa, trạm con nằm trong
    k = 4; w, h = 168, 78; x, y = c[0] - 84, c[1] - 40; z = i.crop((x, y, x + w, y + h)).resize((w * k, h * k), Image.LANCZOS); g = ImageDraw.Draw(z); r = d * k * .42; X, Y = 84 * k, 40 * k
    g.ellipse((X - r, Y - r, X + r, Y + r), "#0B0A22", "#F4B45A", 4); e = rong(ta, d * k * VUA); z.paste(e, (round(X - e.width / 2), round(Y - e.height / 2)), e); return z
def cradle():
    o = Image.new("RGB", (1940, 100 + 3 * 660), "#ECEAF0"); g = ImageDraw.Draw(o); g.text((20, 14), "Tàu mẹ Cradle: ba dáng đĩa bay", MUC, F(38, 700)); g.text((20, 62), "Mọi cửa tròn quanh vành là một khoang cất trạm con. Mỗi khoang vừa một trạm cỡ Ember. Chấm nhỏ khoanh vàng là Ember, đúng tỉ lệ.", NHAT, F(22))
    for n, (ten, f, c, d, w, ta1, ta2, dx) in enumerate(PA):
        y = 100 + n * 660; i = Image.open(D / f"goc/{f}.png").convert("RGB"); s = 1240 / i.width; b = i.resize((1240, 620), Image.LANCZOS); h = ImageDraw.Draw(b); e = rong(ta, d * VUA * s); b.paste(e, (70, 556), e); X = 70 + e.width / 2; Y = 556 + e.height / 2
        h.ellipse((X - 24, Y - 24, X + 24, Y + 24), None, "#F4B45A", 2); h.text((X + 34, Y), "Ember", "#FFE2B0", F(20, 600), anchor="lm"); o.paste(b, (20, y)); g.text((1280, y), ten, MUC, F(30, 700)); z = rong(cua(i, c, d), 640); o.paste(z, (1280, y + 46)); t = y + 46 + z.height + 8
        g.text((1280, t), "Phóng to vành: một khoang mở, Ember nằm trong", NHAT, F(19)); t += 32; g.text((1280, t), f"Bề ngang bằng khoảng {round(w / (d * VUA))} trạm Ember xếp hàng", MUC, F(21, 700)); t += 34
        for v in (ta1, ta2):
            for q in textwrap.wrap(v, 54): g.text((1280, t), q, MUC, F(20)); t += 26
            t += 5
        if dx: g.text((1920, y + 4), dx, "#B3261E", F(24, 700), anchor="ra")
    o.save(D / "to-cradle.png")
def em(i):                                                              # trạm khác: tối hơn, không tên
    a = np.array(i).astype("f4"); h, w = a.shape[:2]; y, x = np.mgrid[:h, :w]; o = (x > w * .74) & (x < w * .94) & (y > h * .43) & (y < h * .6); m = o & (a[..., 0] - a[..., 2] > 25); v = o & ~m & (a[..., :3].sum(2) > 420); a[binary_dilation(m, iterations=3) & o, :3] = np.median(a[v, :3], 0); a[..., :3] *= (.6, .58, .68); return Image.fromarray(a.clip(0, 255).astype("u1"))
def ember():
    o = Image.new("RGB", (1940, 860), "#ECEAF0"); g = ImageDraw.Draw(o); g.text((20, 14), "Trạm Ember: cùng màu thân với tàu mẹ, có tên, có vòi phụt khí", MUC, F(36, 700)); nen = Image.open(D / "goc/a.png").convert("RGB").crop((60, 380, 660, 610)).resize((1900, 728), Image.LANCZOS); o.paste(ImageEnhance.Brightness(nen).enhance(.5), (20, 76))
    for k, (i, t) in enumerate(((em(ta), "Trạm con khác"), (ta, "Ember"), (roi, "Ember khi có đèn rọi, vòi đang phụt"))): e = rong(i, 590 * i.width / ta.width); o.paste(e, (40 + k * 625, 270), e); g.text((335 + k * 625, 700), t, "#FFFFFF", F(24, 700), anchor="mm")
    g.text((20, 818), "Ember sáng hơn trạm khác một bậc. Màu kem chỉ có ở mặt bị đèn chiếu. Các vòi nhỏ chia quanh thân, dùng để hãm trạm khi bị xoay.", NHAT, F(22)); o.save(D / "to-ember.png")
if __name__ == "__main__": cradle(); ember()
