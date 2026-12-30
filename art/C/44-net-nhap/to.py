"""Tờ liệt kê nét nháp (GD-210). python -B -X utf8 to.py <thư mục ảnh chụp> <thư mục goi-unity/_tham-khao/man> -> to-net-nhap.png"""
import sys, glob, pathlib, textwrap
from PIL import Image, ImageDraw, ImageFont
A, M = map(pathlib.Path, sys.argv[1:3]); D = pathlib.Path(__file__).resolve().parent; P = D.parents[2] / "projects/game-moi/greybox-web/phong/montserrat.woff"
def F(c, d=500): f = ImageFont.truetype(str(P), c); f.set_variation_by_axes([d]); return f
m = lambda n: glob.glob(str(M / n))[0]; HOP = (460, 270)
# tên, để làm gì, đề xuất, loại, ảnh nay (file, x, y, rộng), ảnh thử
V = [("1. Vòng dưới chân", "Biết đâu là mình, mỗi người một màu khi chơi nhiều người.", "Vẽ lại: hai vệt cong nét cọ và quầng sáng màu người hắt xuống sàn.", "VẼ LẠI", (A / "cu-chan.png", 780, 420, 380), (A / "moi-chan.png", 780, 420, 380)),
 ("2. Vùng báo đòn", "Thấy trước chỗ sắp bị đánh để né.", "Vẽ lại: bỏ nét đứt và mũi nhọn, mảng sáng dồn ra mép, sọc chạy theo hướng đòn. Vùng trúng và màu giữ đúng.", "VẼ LẠI", (A / "cu-don-0.png", 640, 350, 560), (A / "moi-don-1.png", 700, 350, 560)),
 ("3. Vòng cam ở dock khi đứng gần", "Biết đang tương tác được với dock nào.", "Thay bằng bốn góc ngàm, cùng họ với dấu đích trong trạm.", "THAY", (A / "cu-cang.png", 1110, 460, 400), (A / "moi-cang.png", 1110, 460, 400)),
 ("4. Ba vòng trắng và vạch cam trên sàn cảng", "Chỗ đứng trước mỗi tàu, đường từ quầy ra dock.", "Vẽ lại vào tranh sàn: bệ đứng tám cạnh có đèn, rãnh đèn chìm có nắp và mối nối. Chỗ đặt giữ nguyên.", "VẼ LẠI", (A / "cu-cang.png", 800, 290, 760), None),
 ("5. Vòng quanh thân con đang ra đòn", "Nhắc con nào đang đánh.", "Bỏ. Thân đã đổi màu và vùng báo đòn đã nói đủ.", "BỎ", (m("84_*"), 960, 190, 620), None),
 ("6. Khung con nhộng nét đứt khi bị che", "Thấy mình khi đứng sau vật cao.", "Thay bằng bóng người đặc màu của mình, hiện xuyên qua vật che.", "THAY", (A / "sau-vat.png", 880, 340, 340), None),
 ("7. Khung ngắm và vòng khi bắt", "Tiến độ kéo, sắp thoát hay chưa.", "Vẽ lại thành ngàm của Plasma Tether kẹp dần vào con vật, vòng tiến độ có răng khía.", "VẼ LẠI", (m("61_*"), 700, 480, 440), None),
 ("8. Vạch vàng nhỏ khi khai thác", "Tiến độ đào.", "Bỏ vạch. Đá đã nứt dần, thêm khe nứt sáng lên theo tiến độ.", "BỎ", (m("60_*"), 740, 420, 400), None),
 ("9. Vòng tiến độ và thanh dọc ở máy", "Máy chế xong chưa, nhiệt và chất thải tới đâu.", "Vẽ lại: vòng thành đồng hồ gắn trên thân máy, hai thanh thành ống kính như bình Oxy.", "VẼ LẠI", (A / "cu-cang.png", 470, 560, 460), None),
 ("10. Ô viền cam quanh số mét", "Nhắc nhìn vào khoảng cách.", "Thay bằng nét cọ cam gạch dưới số, như menu chính.", "THAY", (A / "cu-chan.png", 180, 790, 400), None)]
MAU = {"BỎ": "#B3261E", "THAY": "#C24A2C", "VẼ LẠI": "#176B58"}; W = 2 * 1000 + 60; o = Image.new("RGB", (W, 90 + 5 * 440), "#ECEAF0"); d = ImageDraw.Draw(o); d.text((20, 22), "Nét còn giống bản nháp trong game, đề xuất từng chỗ", "#1D2045", F(36, 700))
for k, (ten, lam, dx, loai, nay, thu) in enumerate(V):
    x, y = 20 + k % 2 * 1020, 90 + k // 2 * 440
    for j, c in enumerate((nay, thu)):
        if c: f, a, b, w = c; i = Image.open(f).convert("RGB").crop((a, b, a + w, b + round(w * HOP[1] / HOP[0]))).resize(HOP, Image.LANCZOS); o.paste(i, (x + j * 475, y + 36)); d.rectangle((x + j * 475, y + 36, x + j * 475 + 110, y + 62), fill="#1D2045"); d.text((x + j * 475 + 8, y + 39), ("Hiện nay", "Vẽ thử")[j], "#F3EFE6", F(18, 600))
    d.text((x, y), ten, "#1D2045", F(25, 700)); d.text((x + 990, y + 2), loai, MAU[loai], F(23, 700), anchor="ra")
    if thu: t, tx, r = y + 314, x, 78
    else: t, tx, r = y + 44, x + 480, 40
    for nhan, chu in (("Để làm gì: ", lam), ("Đề xuất: ", dx)):
        for q in textwrap.wrap(nhan + chu, r): d.text((tx, t), q, "#1D2045" if nhan[0] == "Đ" and nhan[1] == "ề" and nhan[3] != "l" else "#4A4D70", F(21)); t += 29
        t += 4
o.save(D / "to-net-nhap.png")
