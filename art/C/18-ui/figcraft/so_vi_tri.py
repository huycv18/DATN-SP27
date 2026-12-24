"""So vị trí khối giữa ảnh Demo và ảnh xuất từ FigCraft, đạt khi lệch tối đa 8 px. python -B -X utf8 so_vi_tri.py <thư mục ảnh Demo>
Cắt khối ở ảnh FigCraft, dò lại theo nét viền trong ảnh Demo quanh chỗ cũ 14 px (rộng hơn thì khung Minimap bắt nhầm mép ruột bản đồ). Chỉ dùng khối có hình và chữ giống nhau ở hai ảnh."""
from fig import *
from scipy.ndimage import sobel
from scipy.signal import fftconvolve
R = 14
KHOI = {("hud-dang-bay", "UI-30-HUD-bình-thường"): {"Cột Oxy, nắp trên": (90, 655, 92, 40), "Cột Oxy, nắp dưới": (90, 1000, 92, 32), "Tổng Oxy": (330, 985, 62, 32), "Ô dụng cụ 2, phím": (850, 912, 44, 40), "Ô dụng cụ 4": (1060, 918, 116, 112), "Minimap, góc phải trên": (1770, 38, 66, 60), "Minimap, góc phải dưới": (1770, 210, 66, 68)},
        ("hud-dang-bay", "Bước-7-nhặt-phế-liệu-UI-30"): {"Thanh chỉ dẫn khi bay": (780, 778, 360, 72)},
        ("cua-khi", "Bước-4-chọn-đồ-ở-Cửa-khí-UI-11"): {"Thanh chỉ dẫn trong màn": (720, 996, 480, 68)}, ("tram-bam-chon", "Lần-đầu-13-mở-bản-đồ-UI-10"): {"Thanh chỉ dẫn ở trạm": (814, 996, 292, 68)}, ("cang-gio-ban", "Lần-đầu-15-tàu-đầu-vào-dock-UI-40"): {"Thanh chỉ dẫn ở cảng": (674, 888, 572, 68)},
        ("hud-dang-bay", "UI-30-HUD-co-op-2-người"): {"Icon Cargo": (208, 916, 32, 34)},
        ("cargo", "UI-31-Cargo-có-đồ"): {"Tiêu đề Cargo": (1236, 124, 110, 48), "Panel, góc phải trên": (1776, 92, 56, 60), "Nút Đóng": (1630, 118, 164, 66), "Đuôi thanh kg": (1720, 296, 76, 40), "Panel, góc phải dưới": (1776, 930, 56, 60)},
        ("world-map", "UI-33-World-Map-chuyến-đầu"): {"Tiêu đề Bản đồ": (54, 40, 166, 62), "Phím M và lời nhắc": (296, 44, 336, 44), "Khung bản đồ, góc trái trên": (50, 104, 60, 40), "Khung bản đồ, góc phải dưới": (1470, 985, 60, 44), "Chú giải, góc trái trên": (1544, 184, 60, 60), "Chữ Chú giải": (1566, 208, 140, 44)},
        ("tong-ket-chuyen", "UI-36-Về-tới-trạm"): {"Tiêu đề": (54, 36, 250, 60), "Khung, góc trái trên": (52, 122, 60, 40), "Khung, góc phải dưới": (1810, 890, 60, 54), "Thẻ 1, góc trái trên": (78, 162, 50, 50), "Nút Tiếp tục": (1440, 962, 428, 92)},
        ("cua-khi", "UI-11-Cửa-khí-đủ-đồ"): {"Tiêu đề và dòng phụ": (54, 36, 560, 60), "Nút Bản đồ": (1430, 34, 196, 62), "Nút Quay lại": (1650, 34, 216, 62), "Chữ Trang bị": (80, 150, 140, 44), "Ô 1 và tên": (650, 236, 160, 180), "Ô 3, phím": (654, 550, 44, 44), "Người đứng": (870, 292, 300, 620), "Dòng Cargo": (1474, 306, 130, 50), "Dòng Tốc độ": (1474, 376, 130, 50), "Chữ Bình Oxy": (1470, 436, 130, 40), "Nút Sẵn sàng": (1440, 962, 428, 92)},
        ("kho", "UI-12-Kho-có-đồ"): {"Tiêu đề Kho": (54, 36, 100, 60), "Nút Đóng": (1680, 34, 186, 62), "Dòng Tất cả": (76, 162, 220, 70), "Dòng Vật liệu": (76, 234, 220, 64), "Thẻ 1, góc trái trên": (378, 160, 60, 60), "Thẻ 4, góc phải trên": (1336, 160, 50, 50), "Khung giữa, góc phải dưới": (1360, 1000, 56, 52), "Đang có": (1466, 268, 120, 50), "Mỗi đơn vị": (1466, 330, 130, 50), "Dùng cho": (1466, 398, 120, 40)},
        ("so-tay", "UI-19-Sổ-tay-mục-tiêu"): {"Tiêu đề Sổ tay": (54, 36, 150, 60), "Nút Đóng": (1680, 34, 186, 62), "Dòng Mục tiêu": (76, 162, 220, 70), "Dòng Mục tiêu hiện tại": (376, 162, 440, 70), "Dòng Tỉnh dậy": (376, 234, 440, 64), "Tên nội dung": (890, 150, 250, 44)},
        ("xuong-che", "UI-13-Xưởng-đủ-vật-liệu"): {"Tiêu đề Xưởng": (54, 36, 160, 60), "Tab Chế": (60, 122, 276, 66), "Tab Nâng cấp": (334, 122, 270, 66), "Dòng Tấm thép nén": (76, 224, 300, 70), "Dòng Dây dẫn bện": (76, 298, 260, 64), "Hình thành phẩm": (930, 180, 190, 170), "Tên thành phẩm": (654, 376, 180, 44), "Dòng vật liệu": (654, 464, 240, 58), "Số lượng": (1466, 166, 120, 36), "Nút trừ, khóa": (1466, 204, 66, 96), "Nút cộng": (1606, 222, 66, 66), "Nút Chế": (1440, 962, 428, 92)},
        ("xuong-nang-cap", "UI-16-Nâng-cấp-thiếu-đồ"): {"Tab Nâng cấp": (334, 122, 270, 66), "Dòng Bình Oxy bộ đồ": (76, 224, 300, 70), "Hình nâng cấp": (930, 170, 190, 200), "330 lên 450 Oxy": (654, 424, 270, 44), "Nước tinh khiết": (654, 540, 740, 56), "Dòng Giá": (1466, 166, 80, 60), "Dòng Đang có": (1466, 236, 120, 60)},
        ("shop", "UI-15-Shop-thiếu-tiền"): {"Tiêu đề Shop": (54, 36, 124, 60), "Nút Đóng": (1680, 34, 186, 62), "Dòng Van tiết lưu": (76, 162, 260, 78), "Dòng Mảnh vỏ Cradle": (76, 246, 300, 64), "Dòng Bo mạch cháy": (76, 526, 260, 64), "Hình món": (1290, 180, 210, 180), "Tên món": (954, 376, 240, 44), "Dòng Giá": (954, 428, 880, 50), "Trong kho đang có": (954, 490, 220, 50), "Lý do và nút Mua": (1240, 968, 628, 84)},
        ("sua-khoang-lien-lac", "UI-17-Sửa-khoang-thiếu-đồ"): {"Hộp, góc trái trên": (574, 100, 60, 50), "Hộp, góc phải dưới": (1290, 920, 60, 54)},
        ("tram-bam-chon", "UI-10-Trạm-hết-việc-trong-ngày"): {"Tên trạm": (60, 36, 330, 60), "Nút Sổ tay": (1110, 34, 170, 62), "Nút Menu": (1674, 34, 194, 62), "Thẻ mục tiêu, góc phải trên": (1810, 110, 60, 50)},
        ("cang-gio-ban", "UI-40-HUD-cảng-máy-kẹt-cuối-phiên"): {"Tàu dock 2": (1260, 170, 170, 130), "Tàu dock 3": (1290, 500, 170, 140)},
        ("cang-gio-ban", "UI-40-HUD-cảng-đang-bán"): {"Vách góc trên": (1100, 0, 160, 200), "Vách trái": (300, 540, 160, 120), "Tàu dock 1": (790, 160, 180, 140), "Bình làm mát": (430, 540, 90, 116), "Chữ Quầy": (680, 534, 70, 30), "Ô cất": (866, 700, 104, 104)}}
# HUD cảng: ux-tung-man.md U2.11, (trái, trên, phải, dưới). None là cạnh co theo nội dung. Phiên hướng dẫn ẩn hai dòng của bảng máy nên bảng thấp hơn, ô giờ thường chỉ một hàng, ô Tally nới trái tới 1380
U211 = {"Menu còn lại": (96, None, 262, 1026), "Giờ còn lại": (96, 54, 340, 150), "Tally phiên": (None, 54, 1824, 110), "Dòng gợi ý": (None, 970, None, 1026), "Bảng máy": (286, 880, 600, 1026)}
def cang():
    """So các ô HUD cảng trong file FigCraft với tọa độ U2.11."""
    from soat import lenh
    v = TAM / "v2-t1.figcraft"; m = json.loads((TAM / "man4.json").read_text("utf8")); p = lenh(v, ("page.list", {}))[0]; p = next(q["id"] for q in (p if isinstance(p, list) else p["pages"]) if q["name"].startswith("4")); xau = n = 0
    for t, i in m.items():
        if not t.startswith(("UI-40", "UI-46")): continue
        print("##", t)
        for o in next(c for c in lenh(v, ("page.select", dict(id=p)), ("node.get", dict(id=i, depth=2)))[1]["children"] if c["name"] == "HUD")["children"]:
            that = o["x"], o["y"], o["x"] + o["width"], o["y"] + o["height"]; lech = [round(a - b) for a, b in zip(that, U211[o["name"]]) if b is not None and not (o["name"] in ("Bảng máy", "Giờ còn lại") and o["height"] < 90 and b in (880, 340, 150))]; dat = max(map(abs, lech)) <= 8 and (o["name"] != "Tally phiên" or that[0] >= 1380); xau += not dat; n += 1; print(f"  {'ĐẠT' if dat else 'LỆCH'} {o['name']}: {[round(a) for a in that]}, lệch {lech}")
    print(n, "ô,", xau, "ô cần xem")
def net(im): a = np.asarray(im.convert("L"), float); return np.hypot(sobel(a, 0), sobel(a, 1))
def do(mau, vung):
    m = mau - mau.mean(); tu = fftconvolve(vung, m[::-1, ::-1], "valid"); n = mau.size; o = np.ones(mau.shape); tb = fftconvolve(vung, o, "valid"); ph = np.maximum(fftconvolve(vung ** 2, o, "valid") - tb ** 2 / n, 1); c = tu / np.sqrt(ph * (m ** 2).sum()); y, x = np.unravel_index(c.argmax(), c.shape); return x - R, y - R, c.max()
if __name__ == "__main__":
    t = net(Image.effect_noise((200, 200), 90)); assert do(t[60:100, 60:120], t[60 - R - 5:100 + R - 5, 60 - R + 3:120 + R + 3])[:2] == (-3, 5)      # tự thử: khối dời 3 và 5 px phải đo ra đúng
    xau = 0
    for (d, m), ks in KHOI.items():
        a = net(Image.open(Path(sys.argv[1]) / f"{d}.png").convert("RGB").resize((1920, 1080), 3)); b = net(Image.open(TAM / "man" / f"{m}.png")); a, b = (np.pad(i, R) for i in (a, b)); print("##", m)
        for t, (x, y, w, h) in ks.items():
            dx, dy, c = do(b[y + R:y + h + R, x + R:x + w + R], a[y:y + h + 2 * R, x:x + w + 2 * R]); ro = c >= .5; dat = max(abs(dx), abs(dy)) <= 8; xau += not (ro and dat); print(f"  {'ĐẠT' if ro and dat else 'LỆCH' if ro else 'KHÔNG RÕ'} {t}: ngang {dx:+d}, dọc {dy:+d}, độ khớp {c:.2f}")
    print(xau, "khối cần xem"); cang()
