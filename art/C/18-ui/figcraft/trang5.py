"""ART-65, trang 5: menu, cài đặt, truyện. Chạy sau trang4.py. python -B -X utf8 trang5.py [mã màn để chỉ xuất lại ảnh]
UI-01, 05, 50, 51, 53, 54 theo greybox-web/src/ui/man/. UI-02, 04, 52 web chưa có: nội dung theo ux-ui.md và bản FigCraft cũ, dựng bằng khung mới."""
from chung import *
from trang3 import xuat
from types import SimpleNamespace
TEN = "5. Menu và truyện"; MO = ANH / "tam-concept/nen/nen-mo-dau.webp"; CD = ANH / "tam-concept/chan-dung"
PHIM = [("W A S D", "Bay"), ("Chuột trái", "Dùng đồ đang cầm"), ("E", "Nhặt, mở, về ở hành lang"), ("Shift, Space", "Lướt nhanh, phanh"), ("F", "Giữ: về ở Recall Beacon"), ("G", "Giữ: dùng bình Oxy"), ("Tab, M", "Túi đồ, bản đồ"), ("Esc", "Tạm dừng")]      # MO_DAU.phim của src/data/chi-dan.mjs
def khoi(S):
    K = S.K
    def o_phim(cha, x, y, ds):
        """Một hay nhiều ô phím cạnh nhau, trả bề rộng."""
        x0 = x
        for p in ds.split(", "): S.ban("Phím", cha, x, y, lop=f"Phím {p}", Phím=p); x += max(36, rong(p, "Chữ nhỏ đậm") + 22) + 8
        return x - 8 - x0
    def tinh_day(ten="Cảnh tỉnh dậy"):
        f = S.man("UI-05", ten, None); t = ANH / "tam-concept/D/KH01_broken.webp"; w, h = Image.open(t).size; w = 560 * w / h; S.tranh(f, t, "Buồng ngủ đông, một buồng mở", 960 - w / 2, 161, w, 560)
        for i, c in enumerate(("Trạm Ember: Station Ember. Trạm đang trôi, chưa neo.", "Trạm Ember: Buồng ngủ đông đã mở. Liên lạc hỏng. Cảng hỏng.")): S.chu(f, c, "Chữ", "Chữ sáng phụ", x=960 - rong(c) / 2 if i else 960 - rong("Trạm Ember: Buồng ngủ đông đã mở. Liên lạc hỏng. Cảng hỏng.") / 2, y=761 + 31 * i)
        w = S.rong_nut("Bỏ qua", "Esc"); S.nut(f, 960 - w / 2, 863, "Bỏ qua", "Esc"); S.ban("Focus", f, 960 - w / 2, 863, w, 56); return f
    return SimpleNamespace(o_phim=o_phim, tinh_day=tinh_day)
def dung(vao, ra):
    K = Kich(); M = json.loads((TAM / "ma.json").read_text("utf8")); K("page.add", "p5", name=TEN); K("page.select", id={"$ref": "p5"}); K("page.setBackground", color="#2B2A44"); S = Man(K, M); q = khoi(S); o_phim = q.o_phim
    che = lambda f, dam: K("node.create", type="rectangle", x=0, y=0, width=1920, height=1080, parent=f, name="Nền che", select=False, props=dict(fill={"$var": "Nền màn"}, opacity=dam, locked=True))
    # ---------------------------------------------------------------- UI-01
    def mo_dau(ten, nut_, luu=None, ma="UI-01"):
        f = S.man(ma, ten, MO); S.tranh(f, ANH / "the-novent-logo.png", "Logo The Novent", 96, 70, 640, 71.3); S.chu(f, "Trạm hỏng rồi. Ra ngoài nhặt đồ về sửa.", "Tiêu đề khối", x=96, y=163); y = 230
        if luu: S.chu(f, luu, "Chữ vừa", x=96, y=y); S.chu(f, "Xóa thế giới", "Chữ nhỏ", "Chữ sáng phụ", x=356, y=y + 3, w=160, can="right"); y += 45
        for i, c in enumerate(nut_): S.ban("Nút lớn phụ" if i else "Nút lớn", f, 96, y, 420, 68, f"Nút {c}", Chữ=c); i or S.ban("Focus", f, 96, y, 420, 68); y += 82
        cot = [max(o_rong(p) + 14 + rong(v) for p, v in PHIM[k::2]) for k in (0, 1)]; w = 48 + sum(cot) + 40; p = khung(K, f, "Bảng phím", 96, 759, w, 267); S.ban("Khung phụ nhỏ", p, 0, 0, w, 267, "Khung")
        for i, (ph, v) in enumerate(PHIM): x, yy = 24 + (cot[0] + 40) * (i % 2), 18 + 50 * (i // 2); r_ = o_phim(p, x, yy + 2, ph); S.chu(p, v, x=x + r_ + 14, y=yy + 5.6)
        S.chu(p, "Cần bàn phím và chuột.", "Chữ", "Chữ sáng phụ", x=24, y=218); return f
    o_rong = lambda ds: sum(max(36, rong(p, "Chữ nhỏ đậm") + 22) + 8 for p in ds.split(", ")) - 8
    mo_dau("Mở đầu, có bản lưu", ["Chơi tiếp", "Thế giới mới", "Tham gia", "Cài đặt", "Thoát"], "Lần lưu: Ngày 6, Chiều"); mo_dau("Mở đầu, chưa có bản lưu", ["Thế giới mới", "Tham gia", "Cài đặt", "Thoát"])
    # ---------------------------------------------------------------- UI-02, UI-04
    def lui(f): S.nut(f, 58, 980, "Quay lại", "Esc")
    def tao(ten, chu_, tt, ly=None):
        f = S.man("UI-02", ten, MO, True); S.dau(f, "Tạo thế giới"); p, y = S.panel(f, "Thế giới mới", 520, 880, 200, 470); S.chu(p, "Tên thế giới", "Chữ vừa", x=26, y=y); S.ban("Ô nhập", p, 26, y + 42, 828, 64, **{"Trạng thái": tt, "Chữ": chu_})
        S.chu(p, "Số người", "Chữ vừa", x=26, y=y + 142); [S.ban("Ô số người", p, 26 + 217.3 * i, y + 186, lop=f"{i + 1} người", **{"Trạng thái": ("Thường", "Chọn", "Khóa", "Khóa")[i], "Số": str(i + 1)}) for i in range(4)]; lui(f); S.chan(f, "Tạo", ly_do=ly)
    tao("Tạo thế giới", "Ember của Việt", "Đang nhập"); tao("Tạo thế giới, trùng tên", "Ember của Việt", "Lỗi", "Tên đã dùng")
    def tham_gia(ten, ban_, ma_, tt, ly=None):
        f = S.man("UI-04", ten, MO, True); S.dau(f, "Tham gia thế giới"); p, y = S.panel(f, "Bạn đang chơi", 520, 880, 200, 620)
        for i, (t, g, k) in enumerate(ban_): y = S.dong(p, y, 828, t, g, "Chọn" if i == 0 else "Thường", khoa=k)
        ban_ or S.chu(p, "Chưa có bạn nào đang chơi", "Tiêu đề khối", "Chữ sáng phụ", x=26, y=170, w=828, can="center"); S.chu(p, "Nhập mã", "Chữ vừa", x=26, y=460); S.ban("Ô nhập", p, 26, 502, 828, 64, **{"Trạng thái": tt, "Chữ": ma_}); lui(f); S.chan(f, "Vào", ly_do=ly)
    tham_gia("Tham gia thế giới", [("Niamh", "Ngày 6", 0), ("Bình", "Phòng đầy", 1)], " ", "Trống"); tham_gia("Tham gia thế giới, chưa có bạn, mã sai", [], "K7M2QX", "Lỗi", "Mã sai hoặc hết hạn")
    # ---------------------------------------------------------------- UI-05
    q.tinh_day()
    # ---------------------------------------------------------------- UI-50
    for ten, viec, nut_, them in (("Tạm dừng", "Ra ngoài kiếm đồ sửa Xưởng", ["Tiếp tục", "Sổ tay", "Cài đặt", "Về màn mở đầu"], None), ("Tạm dừng, co-op 2 người", "Vào Cinder, kéo buồng Linh về", ["Tiếp tục", "Sổ tay", "Mời bạn", "Cài đặt", "Về màn mở đầu"], "Thời gian vẫn chạy")):
        f = S.man("UI-50", ten, "tram-giua"); che(f, .6); H = 500 if len(nut_) == 4 else 588; p = khung(K, f, "Menu tạm dừng", 96, 260, 420, H); S.ban("Khung phụ", p, 0, 0, 420, H, "Khung"); S.chu(p, "Tạm dừng", "Tên khung", x=38, y=38); S.chu(p, viec, "Chữ", "Chữ sáng phụ", x=38, y=93, w=344); y = H - 38 - 72 * len(nut_) + 16 - (47 if them else 0)
        for i, c in enumerate(nut_): S.nut(p, 38, y, c, None if i else "Enter", "Nút phụ" if i else "Nút chính", w=344); i or S.ban("Focus", p, 38, y, 344, 56); y += 72
        if them: S.chu(p, them, "Chữ", "Chữ sáng phụ", x=38, y=y, w=344, can="center")
    # ---------------------------------------------------------------- UI-51, UI-52
    f = S.man("UI-51", "Cài đặt", "tram-giua", True); DC = [("Cỡ giao diện", "100%"), ("Giảm chuyển động", "Tắt"), ("Gợi ý cho người mới", "Bật"), ("Nhân vật (phím N)", "Việt")]
    S.hop(f, "Cài đặt", 760, [(288, lambda p, y: ([S.ban("Dòng chỉnh", p, 46, y + 72 * i, lop=f"Dòng {t}", **{"Tên": t, "Giá trị": v}) for i, (t, v) in enumerate(DC)], S.ban("Focus", p, 46, y, 668, 72)))], [("Đổi phím", None, "Nút phụ", None), ("Quay lại", "Esc", "Nút phụ", None)])
    PH = [("Di chuyển", "W A S D"), ("Bắn hoặc dùng dụng cụ", "Chuột trái"), ("Chọn ô Toolbelt", "1 đến 4"), ("Dash", "Shift trái"), ("Phanh", "Space"), ("Tương tác", "E"), ("Kích Recall Beacon (giữ)", "F"), ("Dùng bình Oxy (giữ)", "G"), ("Chia Oxy (giữ)", "V"), ("Cargo, xem Kho từ xa", "Tab"), ("World Map", "M"), ("Sổ tay", "J"), ("Ping", "T"), ("Thả món", "R"), ("Từ chối dịch vụ", "R"), ("Ngắm", "Con trỏ chuột"), ("Menu", "Esc")]      # ux-ui.md 2.9
    def doi_phim(ten, chon, cho=False):
        f = S.man("UI-52", ten, "tram-giua", True); S.dau(f, "Đổi phím"); p, y0 = S.panel(f, "Bảng phím", 58, 1804)
        for i, (t, k) in enumerate(PH):
            x, y = 26 + 892 * (i // 9), y0 + 70 * (i % 9); hoi = cho and t == chon; S.dong(p, y, 860, t, "Bấm phím mới" if hoi else "Cố định" if t == "Menu" else "", "Chọn" if t == chon else "Hết" if t == "Menu" else "Thường", x=x)
            if not hoi: w = max(36, rong(k, "Chữ nhỏ đậm") + 22); S.ban("Phím", p, x + 860 - 20 - w - (rong("Cố định", "Chữ vừa") + 16 if t == "Menu" else 0), y + 11, lop=f"Phím {k}", Phím=k)
        lui(f); w = 260; S.nut(f, 1862 - w, 980, "Mặc định", w=w); return f
    doi_phim("Đổi phím", "Kích Recall Beacon (giữ)", True); f = doi_phim("Đổi phím, trùng phím", "Kích Recall Beacon (giữ)"); che(f, .6); S.hop(f, "Phím G đang dùng", 760, [(31, lambda p, y: S.chu(p, "Dùng bình Oxy (giữ) đang dùng phím G", "Chữ", "Chữ mực", x=46, y=y))], [("Quay lại", None, "Nút phụ", None), ("Hoán đổi", None, "Nút chính", None)])
    # ---------------------------------------------------------------- UI-53
    def thoai(ten, ai, cau, hinh_, cuoi=False, canh="tram-dau", vat=False):
        f = S.man("UI-53", ten, canh); K("node.create", type="rectangle", x=0, y=702, width=1920, height=378, parent=f, name="Tối dần ở đáy", select=False, props=dict(locked=True, fills=[dict(type="linearGradient", stops=["#12123600", "#121236"], **{"from": [.5, 0], "to": [.5, 1]})])); a, b = (120, 460) if vat else (58, 600); w, h = Image.open(hinh_).size; k = min((360 if vat else 480) / w, (580 if vat else 660) / h); S.tranh(f, hinh_, f"Chân dung {ai}", 298 - w * k / 2, (750 - h * k / 2) if vat else 1080 - h * k, w * k, h * k)
        p = khung(K, f, "Hộp lời", 440, 790, 1422, 242); S.ban("Khung chính", p, 0, 0, 1422, 242, "Khung"); w = max(170, rong(ai, "Tiêu đề khối", 700) * 28 / 26 + 92); g = khung(K, p, "Thẻ tên", 142, -28, w, 58); chin_manh(K, g, "the-ten", w, 58, lop="Thẻ"); n = S.chu(g, ai, "Tiêu đề khối", "Khung trắng ngà", x=0, y=10, w=w, can="center", fontWeight=700, lineHeight="135%"); K("node.set", ids=[n], fontSize=28); S.chu(p, cau, "Câu nói", "Chữ mực", x=142, y=58, w=1196)
        c = "Xong" if cuoi else "Tiếp"; b = S.rong_nut(c, "E"); S.nut(p, 1338 - b, 162, c, "E", "Nút chính", w=b); S.ban("Focus", p, 1338 - b, 162, b, 56); x = 1338 - b - 16 - S.rong_nut("Bỏ qua", "Esc"); S.ban("Phím", p, x + 26, 171, Phím="Esc"); S.chu(p, "Bỏ qua", "Chữ", "Chữ mực phụ", x=x + 26 + rong("Esc", "Chữ nhỏ đậm") + 34, y=174.6)
    thoai("Hộp thoại, Ingrid", "Ingrid", "Đừng cảm ơn. Đưa tôi cái cờ lê.", CD / "ingrid_met.webp"); thoai("Hộp thoại, Linh, câu cuối", "Linh", "Giúp tôi sửa liên lạc và cảng. Không gọi được thì chẳng ai ghé.", CD / "linh_lo.webp", True, "tram-giua"); thoai("Hộp thoại, Bram nói qua sóng", "Bram", "Có ai ở đó không? Đây là Lantern. Làm ơn, có ai không?", ANH / "tam-concept/B/STY-111.webp", canh="tram-xong", vat=True)
    # ---------------------------------------------------------------- UI-54
    def hoi(f, ten, he_qua, dong): che(f, .86); S.hop(f, ten, 760, [(cao(c, "Chữ", 668), lambda p, y, c=c: S.chu(p, c, "Chữ", "Chữ mực", x=46, y=y, w=668)) for c in he_qua], [("Quay lại", None, "Nút chính", None), (dong, None, "Nút cảnh báo", None)])
    hoi(mo_dau("Hộp xác nhận, ghi đè bản lưu", ["Chơi tiếp", "Thế giới mới", "Tham gia", "Cài đặt", "Thoát"], "Lần lưu: Ngày 6, Chiều", "UI-54"), "Ghi đè bản lưu cũ?", ["Lần lưu: Ngày 6, Chiều", "Thế giới mới sẽ xóa bản lưu này, không lấy lại được"], "Ghi đè")
    hoi(S.man("UI-54", "Hộp xác nhận, thoát giữa chuyến", "ngoai"), "Thoát chuyến?", ["Cargo 12,5 kg sẽ mất", "Vẫn mất một pha"], "Thoát chuyến"); hoi(S.man("UI-54", "Hộp xác nhận, mở bán", "tram-xong"), "Mở bán?", ["Nạp 7 suất vào máy. Phần không dùng mất"], "Mở bán")
    # ---------------------------------------------------------------- Hết chương 1
    f = S.man("Hết chương", "1", TRANH / "tram-da-sua.webp"); che(f, .55); S.tranh(f, TRANH / "dong-co-sang.webp", "Động cơ sáng", 90, 640, 590, 400); mo_ = "Đầu đẩy sáng lại một phần. Sóng của Station Lantern vang lên trong khoang liên lạc"; h1 = cao(mo_, "Tiêu đề khối", 956) * 1.12; H = 92 + 67 + 18 + h1 + 18 + 148 + 3 * 54.4 + 38 + 56; p = khung(K, f, "Bảng kết chương", 760, 150, 1064, H); S.ban("Khung phụ", p, 0, 0, 1064, H, "Khung"); S.chu(p, "Hết chương 1", "Số chính", x=54, y=46, lineHeight="120%"); S.chu(p, mo_, "Tiêu đề khối", x=54, y=131, w=956, fontWeight=500, lineHeight="140%"); y = 131 + h1 + 38
    for i, (n, t) in enumerate((("14", "ngày"), ("22", "chuyến ra ngoài"), ("6", "phiên giao thương"), ("1", "hạng cảng cao nhất"))): S.chu(p, n, "Tên màn", x=54 + 245 * i, y=y); S.chu(p, t, "Chữ", "Chữ sáng phụ", x=54 + 245 * i, y=y + 50, w=221)
    y += 128
    for c in ("Hết bản chơi thử. Cảm ơn bạn đã chơi!", "Bạn bí ở đâu? Thích đoạn nào?", "Kể cho người gửi link này nghe nhé."): S.chu(p, c, "Tiêu đề khối", "Chữ sáng phụ", x=54, y=y, fontWeight=500, lineHeight="140%"); y += 54.4
    w = S.nut(p, 54, y + 20, "Về màn mở đầu"); b = S.nut(p, 70 + w, y + 20, "Chơi tiếp", loai="Nút chính"); S.ban("Focus", p, 70 + w, y + 20, b, 56)
    R_ = K.chay(ra, vao); return {t: R_[f"man{i}"] for i, t in enumerate(S.ds)}
if __name__ == "__main__":
    m = dung(TAM / "v2-t4.figcraft", TAM / "v2-t5.figcraft"); (TAM / "man5.json").write_text(json.dumps(m, ensure_ascii=False), "utf8"); print(len(m), "màn"); xuat(m, TAM / "v2-t5.figcraft", TEN, sys.argv[1:])
