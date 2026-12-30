"""Tờ trình bốn kiểu đĩa khuyết (GD-207). python -B -X utf8 to_khuyet.py -> to-khuyet.png"""
import numpy as np, textwrap
from PIL import Image, ImageDraw
from to_trinh import D, F, MUC, NHAT, lay, rong, ta
from khung_khuyet import B, EM
PA = [("K4. Vành khuyết, mới", "Vành dày phía mũi, mỏng dần về hai đuôi. Lòng khuyết trống, vách trong là cửa bến khổng lồ. Hai đuôi là hai cụm động cơ, tàu bay về phía dày.", "Vỏ để trống cho mắt nghỉ, chi tiết dồn vào rãnh dài và vách trong. Cỡ lớn nhờ hàng ô sáng li ti. Vỏ vá, sơn cam bong vì dùng lâu năm.", "ĐỀ XUẤT"),
      ("K1. Trăng khuyết", "Khuyết một miếng tròn ở mép trước. Chỗ khuyết là cửa bến lớn, sáng đèn, tàu ra vào ở đây.", "Giống đĩa bay nhất, nhìn chỗ khuyết là hiểu. Từ xa khuyết chưa rõ bằng K2, nếu chọn sẽ khoét sâu thêm.", ""),
      ("K2. Khuyết sâu", "Rãnh khuyết ăn gần tới tâm, mái vòm lệch về phía đầy. Chỗ khuyết là khoang động cơ, năm miệng đẩy sáng.", "Từ xa cũng thấy khuyết rõ. Hai càng nhọn nên hơi giống tàu chiến.", ""),
      ("K3. Vành chữ C", "Vành hở ôm khối giữa, nối bằng một cầu. Chỗ hở là lối vào bến, có tay đón tàu.", "Giống trạm vũ trụ nhất, nhưng khối tròn nằm giữa vành dễ bị thấy giống một tàu nổi tiếng trong phim.", "")]
def nen(w, h):
    r = np.random.default_rng(7); a = np.full((h, w, 3), (14, 10, 40), "u1"); y, x = r.integers(0, h, 260), r.integers(0, w, 260); a[y, x] = r.integers(90, 220, (260, 1)); return Image.fromarray(a)
if __name__ == "__main__":
    o = Image.new("RGB", (1940, 100 + 4 * 660), "#ECEAF0"); g = ImageDraw.Draw(o); g.text((20, 14), "Tàu mẹ Cradle: bốn kiểu đĩa khuyết", MUC, F(38, 700)); g.text((20, 62), "Nhỏ lại còn khoảng 18 trạm Ember xếp hàng, bản trước là 44. Cửa tròn ít hơn và to hơn, mỗi cửa cất một trạm con.", NHAT, F(22))
    for n, (ten, t1, t2, dx) in enumerate(PA):
        y = 100 + n * 660; i = lay(Image.open(D / f"goc/{ten[:2].lower()}.png")); a = np.asarray(i)[..., 3] > 128; cot = np.flatnonzero(a.sum(0) > 8); be = cot[-1] - cot[0]; em = B / EM; print(ten, "bề ngang", round(be / em, 1), "Ember"); s = .92 * 1240 / i.width; b = nen(1240, 620); q = rong(i, i.width * s); b.paste(q, (76, 24), q); h = ImageDraw.Draw(b)
        e = rong(ta, em * s); b.paste(e, (34, 548), e); h.text((34 + e.width + 12, 548 + e.height / 2), "Ember", "#FFE2B0", F(20, 600), anchor="lm"); o.paste(b, (20, y)); g.text((1280, y), ten, MUC, F(30, 700)); g.text((1920, y + 4), dx, "#B3261E", F(24, 700), anchor="ra")
        v = i.crop((cot[0], 0, cot[-1], i.height)); v = v.crop((0, v.getbbox()[1], v.width, v.getbbox()[3])); m = v.getchannel("A").resize((400, round(v.height * 400 / v.width)), Image.LANCZOS); z = Image.new("RGB", (430, 240), "#FFFFFF"); z.paste(MUC, ((430 - 400) // 2, (240 - m.height) // 2), m); o.paste(z, (1280, y + 50))
        z = nen(200, 240); e = rong(v, 110); z.paste(e, (45, 90), e); o.paste(z, (1720, y + 50)); g.text((1280, y + 298), "Bóng đặc", NHAT, F(19)); g.text((1720, y + 298), "Nhìn từ xa", NHAT, F(19)); t = y + 340
        for c in (t1, t2):
            for p in textwrap.wrap(c, 54): g.text((1280, t), p, MUC, F(21)); t += 28
            t += 8
    o.save(D / "to-khuyet.png")
