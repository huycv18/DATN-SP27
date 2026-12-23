"""Tờ đồ trạm 1920x1080: hai hình đã chốt đứng cạnh nhau, chỉ từng món đồ theo tính cách. Không sinh ảnh mới.
Chạy: python -X utf8 ghep_do_tram.py
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

G = Path(__file__).resolve().parents[2] / "05-nhan-vat" / "style-citizen-sleeper"
sys.path.insert(0, str(G))
from ghep_to import CAM, CHU, HONG, NEN, cat_nen, font  # noqa: E402

XAM, CHAN = (92, 95, 112), 1010
# ảnh, gốc cắt trong ảnh, cao trên tờ, x trái, màu, tên, tính cách, món: (tên món, lý do, x, y trong ảnh gốc)
NGUOI = [
    ("viet-trong-d5-mau.png", (64, 42), 890, 440, CAM, "VIỆT", "Nhiệt huyết, lạc quan. Làm trước, nghĩ sau.", [
        ("Áo khoác trực đêm mở phanh", "Vớ khoác vào khi đã chạy", 330, 215),
        ("Tay áo đẩy quá khuỷu", "Xắn tay làm ngay", 215, 470),
        ("Đèn tròn đeo chéo ngực", "Đồ nghề ca đêm ở khu ngủ đông", 582, 535),
        ("Dây vải cam ở cổ tay", "Món đồ riêng duy nhất", 330, 645),
        ("Đồ liền thân buộc ngang hông", "Mặc dở rồi đi luôn", 440, 745),
        ("Túi đùi mở nắp, găng nhét dở", "Không kiểm lại đồ", 414, 920),
        ("Bốt thắt một nút to", "Xỏ nhanh khi có báo động", 462, 1425)]),
    ("niamh-trong-d6-mau.png", (218, 42), 712, 1075, HONG, "NIAMH", "Cẩn thận, hay lo. Luôn có kế hoạch B.", [
        ("Cổ đứng, khóa kéo kín", "Gọn và kín, tự kiềm chế", 535, 245),
        ("Áo gile bốc hàng, vai độn", "Đồ nghề cũ ở bến hàng", 600, 285),
        ("Túi ngực cài nút, một cây bút", "Mỗi thứ một chỗ", 628, 360),
        ("Đai siết vừa", "Không để gì xộc xệch", 580, 585),
        ("Hộp danh sách kiểm, tay đặt trên nắp", "Hay kiểm lại xem đã đóng chưa", 612, 712),
        ("Đệm gối", "Quen quỳ xếp hàng", 612, 1025),
        ("Bốt dây đều, ống quần nhét gọn", "Không để vướng", 655, 1412)]),
]

to = Image.new("RGB", (1920, 1080), NEN)
d = ImageDraw.Draw(to)
K = 4  # vẽ đường chỉ dẫn to gấp 4 rồi thu lại cho mịn
lop = Image.new("RGBA", (1920 * K, 1080 * K))
v = ImageDraw.Draw(lop)
for i, (f, goc, cao, x0, mau, ten, tinh, mon) in enumerate(NGUOI):
    im = cat_nen(str(G / f))
    s = cao / im.height
    im = im.resize((round(im.width * s), cao), Image.LANCZOS)
    bong = Image.new("L", to.size)
    b = im.getchannel("A").crop((0, round(cao * .95), im.width, cao)).getbbox()
    ImageDraw.Draw(bong).ellipse((x0 + b[0] - 26, CHAN - 22, x0 + b[2] + 26, CHAN + 13), fill=90)
    to.paste((40, 42, 76), mask=bong.filter(ImageFilter.GaussianBlur(7)))
    to.paste(im, (x0, CHAN - cao), im)
    tx = 40 if i == 0 else 1530
    d.text((tx, 36), ten, font=font(46), fill=mau)
    d.text((tx, 96), tinh, font=font(17, False), fill=CHU)
    for k, (t, ly, px, py) in enumerate(mon):
        X, Y = x0 + (px - goc[0]) * s, CHAN - cao + (py - goc[1]) * s
        y = 170 + k * 122
        d.text((tx, y), t, font=font(20), fill=CHU)
        d.text((tx, y + 28), ly, font=font(17, False), fill=XAM)
        m = (tx + d.textlength(t, font=font(20)) + 10, y + 15) if i == 0 else (tx - 10, y + 15)
        g = (max(m[0] + 8, 400), m[1]) if i == 0 else (1500, m[1])
        v.line([(q[0] * K, q[1] * K) for q in (m, g, (X, Y))], fill=mau, width=2 * K, joint="curve")
        v.ellipse([q * K for q in (X - 6, Y - 6, X + 6, Y + 6)], fill=mau, outline="white", width=2 * K)
d.text((40, 1050), "Ảnh AI, concept, duyệt 2026-12-24", font=font(14, False), fill=XAM)
lop = lop.resize(to.size, Image.LANCZOS)
to.paste(lop, (0, 0), lop)
to.save("do-tram-hai-nguoi.png")
