"""Tờ kiểm thành phần U2 (ART-57 nhóm A): to-thanh-phan-u2.png. python -B -X utf8 to_bo3.py <ảnh chụp 1920x1080>. Chạy sau bo2.py và bo3.py."""
import sys
from to_bo2 import *
def icon(to, ma, x, y, k): to.alpha_composite(hinh(f"tam-concept/B/{ma}.webp").resize((k, k), Image.LANCZOS), (round(x), round(y)))
def chon(to, x, y, h): dat(to, "dau-chon", x - 13, y + h / 2 - 15)
def dong(to, d, tt, x, y, w, h, ic, ten, phai="", hieu=None, phu=""):
    c = K[f"dong-{tt}"]["chu"]; dat(to, f"dong-{tt}", x, y, w, h); icon(to, ic, x + 26, y + (h - 52) // 2, 52)
    if tt == "chon": chon(to, x, y, h)
    viet(d, x + 94, y + h / 2 - (14 if phu else 0), ten, 24, c, 600); phu and viet(d, x + 94, y + h / 2 + 16, phu, 20, c)
    if hieu: dat(to, hieu, x + w - 50, y + h / 2 - 16)
    if phai: viet(d, x + w - (64 if hieu else 22), y + h / 2, phai, 22, c, 600, "r")
def the(to, d, tt, x, y, ic, so, sao, ghim=False, mat=False):
    dat(to, f"the-vat-{tt}", x, y); m = MUC if tt == "chon" else "#FFFFFF"
    if tt == "khoa": dat(to, "huy-hieu-khoa", x + 59, y + 69); return
    icon(to, ic, x + 27, y + 16, 96); viet(d, x + 14, y + 146, f"x{so}", 22, m, 700); [dat(to, "sao-dac" if i < sao else "sao-rong", x + 58 + i * 26, y + 132) for i in range(3)]
    if tt == "chon": chon(to, x, y, 170)
    if ghim: dat(to, "ghim", x + 112, y + 6)
    if mat: dat(to, "gach-mat", x, y); dat(to, "huy-hieu-thieu-navy", x + 59, y + 69)
def the_lon(to, d, tt, x, y, tranh, ten, dg):
    dat(to, f"the-lon-{tt}", x, y, 420, 520); a, b, w, h = K["the-lon-thuong"]["tranh"]; m = MUC if tt == "chon" else CHU
    if tt != "khoa": to.alpha_composite(tranh.resize((w, h), Image.LANCZOS), (x + a, y + b)); dat(to, "khung-tranh", x + a, y + b, w, h)
    else: dat(to, "huy-hieu-khoa", x + 194, y + 150)
    viet(d, x + 28, y + 352, ten, 30, m, 700); viet(d, x + 28, y + 396, dg, 22, m)
    if tt == "chon": chon(to, x, y, 520)
def vach(to, vo, fill, x, y, w, pt): dat(to, vo, x, y, w, 22); dai(to, fill, x + 4, y + 4, max(16, round((w - 8) * pt / 16) * 16))
def cot(to, fill, x, y, h, pt, nguong): dat(to, "doc-vo", x, y, 40, h); im = hinh(K[fill]["file"]); n = round((h - 10) * pt); q = Image.new("RGBA", (30, n)); [q.paste(im, (0, n - j)) for j in range(64, n + 64, 64)]; to.alpha_composite(q, (x + 5, y + h - 5 - n)); dat(to, "doc-nguong", x - 12, y + h - 5 - (h - 10) * nguong - 8)
def main(anh):
    nen = Image.open(anh).convert("RGBA"); to = Image.new("RGBA", (1920, 2470), "#141A3A"); d = ImageDraw.Draw(to); t = lambda x, y, s, m=CHU: viet(d, x, y, s, 20, m)
    viet(d, 40, 32, "ART-57 nhóm A: thành phần thêm cho các màn U2, vẽ bằng code", 28, "#FFFFFF", 700)
    dat(to, "khung-phu", 40, 70, 590, 470); dat(to, "cuon-ranh", 598, 100, 16, 410); dat(to, "cuon-tay", 598, 130, 16, 150)
    for i, (tt, ic, ten, hi, p) in enumerate((("thuong", "COM-101", "Tấm thép", "huy-hieu-du", ""), ("tro", "COM-102", "Dây dẫn", "huy-hieu-thieu-navy", ""), ("chon", "COM-104", "Mạch phục hồi", "huy-hieu-du", ""), ("khoa", "CON-101", "Bình Oxy", "huy-hieu-khoa", ""), ("het", "COM-105", "Nước", None, "Hết hôm nay"))): dong(to, d, tt, 66, 96 + i * 84, 516, 72, ic, ten, p, hi)
    t(40, 566, "Dòng cao 72 và thanh cuộn: thường, trỏ, đang chọn, khóa, hết hàng")
    dat(to, "khung-phu", 670, 70, 560, 290); dong(to, d, "thuong", 698, 98, 504, 88, "ENG-101", "Van tiết lưu", "1200", None, "Món cho chương 1"); dat(to, "ghim", 1056, 126); dong(to, d, "chon", 698, 196, 504, 88, "CON-101", "Bình Oxy", "80", None, "Có 2"); t(700, 322, "Dòng cao 88, có ghim")
    x = 700
    for k, tt in (("tru", "thuong"), ("cong", "tro"), ("trai", "bam"), ("phai", "thuong"), ("cong", "khoa")): dat(to, f"nut-{k}-{tt}", x, 400 + K[f"nut-{k}-{tt}"]["dich"][1]); x += 84
    t(700, 482, "Nút 56: thường, trỏ, bấm, thường, khóa"); dat(to, "nut-tru-thuong", 1130, 400); viet(d, 1222, 428, "12", 30, "#FFFFFF", 700, "m"); dat(to, "nut-cong-thuong", 1258, 400)
    dat(to, "khung-chinh-nho", 1270, 70, 610, 130); viet(d, 1300, 136, "330", 56, MUC, 700); dat(to, "mui-ten-so", 1425, 116); viet(d, 1520, 136, "380", 56, MUC, 700); [dat(to, "cap-dac" if i < 2 else "cap-rong", 1700 + i * 34, 122) for i in range(5)]
    dat(to, "khung-phu-nho", 1270, 220, 610, 110); [dat(to, "cap-dac" if i < 3 else "cap-rong", 1300 + i * 34, 262) for i in range(5)]; [dat(to, "sao-dac" if i < 2 else "sao-rong", 1510 + i * 34, 262) for i in range(3)]; dat(to, "ghim", 1650, 260); dat(to, "mui-ten-so", 1720, 256); t(1270, 366, "Chấm cấp, sao, ghim, mũi tên số trên hai khung")
    for i, a in enumerate((("thuong", "RES-101", 6, 1), ("tro", "RES-102", 3, 2), ("chon", "RES-103", 12, 3), ("khoa", "", 0, 0), ("thuong", "RES-105", 2, 1, True), ("thuong", "RES-104", 4, 1, False, True))): the(to, d, a[0], 52 + i * 172, 610, *a[1:])
    t(52, 806, "Thẻ 150 x 170: thường, trỏ, đang chọn, khóa, có ghim, sẽ mất")
    tr = hinh("ui/tranh/tram-da-sua.webp"); cat = [tr.crop((x, y, x + 392, y + 292)) for x, y in ((1330, 420), (430, 120), (210, 270))]
    for i, (tt, ten, dg) in enumerate((("chon", "Giờ giao thương", "Bán hàng lấy Tally"), ("tro", "Đi đêm", "Tranh thử, chưa phải tranh thật"), ("thuong", "Ngủ", "Sang ngày mới"), ("khoa", "Đi đêm", "Lý do khóa ghi ở đây"))): the_lon(to, d, tt, 52 + i * 456, 850, cat[i % 3], ten, dg)
    t(52, 1396, "Thẻ lớn 420 x 520, kéo giãn được: đang chọn, trỏ, thường, khóa")
    dat(to, "dai-canh-bao", 1120, 620, 740, 60); dat(to, "huy-hieu-canh-bao", 1146, 634); viet(d, 1194, 650, "Nguyên liệu nạp mà không dùng sẽ mất", 24, "#FFFFFF", 600)
    for i, (tt, chu) in enumerate((("thuong", "Ghi đè"), ("tro", "Thả"), ("bam", "Ghi đè"))): nut(to, d, f"nut-canh-bao-{tt}", 1120 + i * 250, 716, 226, 68, chu)
    t(1120, 816, "Dải cảnh báo, nút viền cảnh báo: thường, trỏ, bấm")
    y = 1436; dat(to, "khung-canh-bao", 52, y, 560, 300); viet(d, 110, y + 66, "Mất", 30, "#FFFFFF", 700); viet(d, 110, y + 118, "Nguyên liệu nạp thừa", 22, CHU); viet(d, 552, y + 118, "4", 22, CHU, 700, "r"); viet(d, 110, y + 158, "Tàu bỏ đi", 22, CHU); viet(d, 552, y + 158, "1", 22, CHU, 700, "r")
    for i, (l, p, chu) in enumerate((("du", .9, "Trên 50%"), ("thap", .45, "Dưới 50%"), ("nguy", .18, "Dưới 25%"))): vach(to, "kien-nhan-vo", f"kien-nhan-{l}", 670, y + 20 + i * 56, 200, p); viet(d, 924, y + 31 + i * 56, chu, 20, CHU)
    dat(to, "huy-hieu-canh-bao", 880, y + 127); t(670, y + 200, "Kiên nhẫn ba mức")
    for i, (l, p, ic, n) in enumerate((("chat-thai", .45, "ic-chat-thai", .7), ("qua", .82, "ic-chat-thai", .7), ("nhiet", .5, "ic-nhiet", .8), ("qua", .92, "ic-nhiet", .8))):
        x = 1140 + i * 110; cot(to, f"doc-{l}", x, y + 6, 200, p, n); dat(to, ic, x + 2, y + 218); l == "qua" and dat(to, "huy-hieu-canh-bao", x + 48, y + 6)
    t(1120, y + 286, "Chất thải, nhiệt: dưới ngưỡng và quá ngưỡng")
    for i, pt in enumerate((65, 25, 9)): to.paste(hud(nen, pt).crop((60, 560, 690, 1080)), (i * 645, 1810))
    t(40, 1785, "HUD có miếng nền sau số Oxy và Cargo"); im = Image.new("RGBA", (1920, 110), "#D9D4DE"); to.paste(im, (0, 2350)); dat(to, "nen-so", 60, 2372, 244, 60); viet(d, 80, 2402, "6/30 kg", 24, "#FFFFFF", 600); viet(d, 350, 2402, "Miếng nền trên vỏ trạm sáng, trường hợp xấu nhất", 20, MUC); to.convert("RGB").save(B.D / "to-thanh-phan-u2.png")
if __name__ == "__main__": main(sys.argv[1])
