"""ART-65, trang 6: chỉ dẫn người mới, mỗi bước trong demo-d4.md một khung. Chạy sau trang5.py. python -B -X utf8 trang6.py [mã để chỉ xuất lại ảnh]
Lắp lại đúng HUD, trạm, cảng của trang 2 tới 5, thêm thanh chỉ dẫn. Chữ lấy nguyên từ demo-d4.md mục 6."""
from chung import *
from trang3 import xuat, HONG, DUOC, KHOA
import trang2, trang3, trang4, trang5
TEN = "6. Chuyến đầu"
def dung(vao, ra):
    K = Kich(); M = json.loads((TAM / "ma.json").read_text("utf8")); K("page.add", "p6", name=TEN); K("page.select", id={"$ref": "p6"}); K("page.setBackground", color="#2B2A44"); S = Man(K, M, 4); H = trang2.khoi(K, M); T = trang3.khoi(S); C = trang4.khoi(S); Q = trang5.khoi(S); P = "Hàng phế liệu"
    def vat(f, t, x, y, c, ten=None): p = ANH / (f"{t}.webp" if t[:3] in ("ENV", "nga", "plu") else f"tam-concept/B/{t}.webp"); w, h = Image.open(p).size; k = c / max(w, h); return S.tranh(f, p, ten or t, x - w * k / 2, y - h * k / 2, w * k, h * k)
    def vong_sang(f, x, y, r=105): return K("node.create", type="ellipse", x=x - r, y=y - r * .707, width=2 * r, height=2 * r * .707, parent=f, name="Vòng sáng", select=False, props=dict(fill="none", stroke={"$var": "Nút chính"}, strokeWeight=5, opacity=.8))
    def mui(f, a, b, d=100): u = np.subtract(b, a) / np.hypot(*np.subtract(b, a)); n = np.array([-u[1], u[0]]); p = np.add(a, u * d); q = [p + u * 20, p - u * 8 + n * 14, p - u * 8 - n * 14]; m = np.min(q, 0); return K("node.create", type="vector", path="M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in q - m) + " Z", x=float(m[0]), y=float(m[1]), parent=f, name="Mũi tên tới đích", select=False, props=dict(fill={"$var": "Nút chính"}))
    def bay(ten, ma, dan, oxy=318, minh=(960, 540), ve_=None, canh=False, sau=None, **p):
        """Một khung ngoài không gian. dan: (chữ trước, phím, chữ sau). ve_: vẽ vật dưới HUD."""
        S.ten = (ma, ten); f = S.man("", "", "ngoai"); ve_ and ve_(f); H.nguoi(f, "viet", *minh); sau and sau(f); h = H.hud(f, oxy, do=[("Plasma Tether", None), ("Mining Drill", None), (None, None), (None, None)], **p); H.chi_dan(h, *dan, canh=canh); return f
    def dat(ten, ma): S.ten = (ma, ten)
    # ---------------------------------------------------------------- mục 3: chuyến đầu
    dat("bỏ qua cảnh, UI-05", "Bước 1"); H.chi_dan(Q.tinh_day(), "Bấm", "Esc", "để bỏ qua cảnh", y=998)
    KH_ = {"KH04": HONG, "KH05": KHOA, "KH06": KHOA, "KH07": KHOA, "KH13": KHOA}; TH = [("Mảnh vỏ Cradle", 0, 14), ("Dây cáp đứt", 0, 6), ("Bo mạch cháy", 0, 1)]; tr = lambda ai, **k: T.tram("", "tram-dau", "Ngày 1, pha Sáng", 0, "Ra Cửa khí kiếm đồ sửa Khoang neo", TH, [("viet", *ai)], KH_, "KH02", **k)
    dat("đi tới điểm sáng, UI-10", "Bước 2"); f = tr((400, 470)); vong_sang(f, 760, 560, 83); mui(f, (400, 440), (760, 560), 80); H.chi_dan(f, None, "W A S D", "đi tới điểm sáng", y=998)
    dat("mục tiêu và Sổ tay, UI-10", "Bước 3"); f = tr((760, 565)); H.chi_dan(f, "Mục tiêu ở góc phải,", "J", "Sổ tay", y=998)
    dat("chọn đồ ở Cửa khí, UI-11", "Bước 4"); H.chi_dan(T.cua_khi("", "Chuẩn bị chuyến ngoài bãi vỡ", [("Mining Drill", 1)], [("Plasma Tether", "Thường"), ("Mining Drill", "Thường"), (None, "Đang chọn"), (None, "Trống")], [("Oxy", "330"), ("Cargo", "30 kg"), ("Tốc độ", "6 u/s")], "Sẵn sàng"), "Chọn đồ ở Cửa khí rồi Sẵn sàng", y=998)
    bay("bay tới vòng sáng, UI-30", "Bước 5", (None, "W A S D", "để bay tới vòng sáng"), 330, (700, 600), lambda f: (vong_sang(f, 1120, 330), mui(f, (700, 570), (1120, 330))), kg="0", mt=("Ngày 1, sáng", "Sửa Khoang neo"))
    bay("dừng gọn, UI-30", "Bước 6", ("Giữ", "Space", "để dừng gọn"), 325, (1010, 470), lambda f: (vong_sang(f, 1120, 330), vong_sang(f, 820, 680), mui(f, (1010, 440), (820, 680))), kg="0")
    bay("nhặt phế liệu, UI-30", "Bước 7", (None, "E", "để nhặt phế liệu"), 317, ve_=lambda f: (vong_sang(f, 1120, 610, 83), vat(f, "SLV-101", 1120, 610, 74, "Vật nhặt: mảnh vỏ")), kg="0")
    bay("mở Cargo, UI-30", "Bước 8", (None, "Tab", "mở Cargo, tính bằng kg"), 297, kg="2,6", cargo="Mở vơi", nhat=(("Mảnh vỏ Cradle", "+2 Mảnh vỏ Cradle (1 kg)"), ("Dây cáp đứt", "+4 Dây cáp đứt (1,6 kg)")))
    q = lambda f: vat(f, "SLV-102", 1090, 560, 150, "Cục quặng"); bay("cầm khoan, UI-30", "Bước 9a", ("Bấm", "2", "để cầm khoan"), 295, ve_=q, kg="2,6")
    bay("khoan cho tới khi vỡ, UI-30", "Bước 9b", ("Giữ", "Chuột trái", "để khoan cho tới khi vỡ"), 288, ve_=q, kg="2,6", cam=1, sau=lambda f: S.net(f, "M0 12 L44 0", "Tia khoan", "Oxy", 6, 986, 520))
    bay("mở container, UI-30", "Bước 10", ("Giữ", "E", "để mở container"), 246, ve_=lambda f: vat(f, "SLV-104", 1060, 580, 84, "Container"), sau=lambda f: H.vong(f, 1060, 580, 66, .45), kg="5")
    phao = lambda f: [vat(f, "ENV-16_a", x + dx, y + dy, 58, "Phao hành lang") for x, y in ((640 + 110 * i, 640 - 55 * i) for i in range(6)) for dx, dy in ((0, 0), (110, 100))]
    bay("về hành lang sáng, UI-30", "Bước 11", ("Bay về hành lang sáng, bấm", "E"), 160, (905, 610), phao, kg="10,2", cargo="Mở một phần")
    # ---------------------------------------------------------------- mục 4: lần đầu gặp
    bay("Driftlife đầu tiên, UI-30", "Lần đầu 1", ("Giữ", "Chuột trái", "để Tether bám con vật"), 246, ve_=lambda f: vat(f, "LIV-111", 1160, 440, 110, "Driftmoth"), kg="10,2")
    tia = lambda f: (S.net(f, "M0 112 Q75 0 175 0", "Tia Tether", "Oxy", 5, 985, 400), vat(f, "LIV-111", 1190, 400, 110, "Driftmoth"))
    bay("đang bắt, UI-30", "Lần đầu 2", ("Giữ bám tới khi đầy vòng để bắt",), 240, ve_=tia, sau=lambda f: H.vong(f, 1190, 400, 82, .5), kg="10,2")
    bay("vòng rung, UI-30", "Lần đầu 3", ("Vòng rung: ngắm theo trước khi thoát",), 234, ve_=tia, sau=lambda f: (H.vong(f, 1190, 400, 82, .35, "Cảnh báo", [22, 12]), H.the(H.cum(f, "Chữ trạng thái", 1040, 240, 300, 56), "Lệch", "Chú ý")), kg="10,2")
    don = lambda f: (K("node.create", type="ellipse", x=860, y=470, width=200, height=141, parent=f, name="Vùng đòn báo trước", select=False, props=dict(fill={"$var": "Nguy"}, opacity=.35)), vat(f, "LIV-113", 1190, 420, 120, "Sting Krill"))
    bay("báo đòn, UI-30", "Lần đầu 4", ("Thấy báo đòn thì", "Shift", "để né"), 214, ve_=don, kg="10,2")
    bay("sau lướt, UI-30", "Lần đầu 5", ("Mỗi lần Dash tốn Oxy",), 206, (1010, 520), lambda f: [S.net(f, f"M0 0 L{170 - 40 * i} 0", "Vệt lướt", "Chữ sáng", 4, 800 + 30 * i, 470 + 24 * i, opacity=.5) for i in range(3)], kg="10,2")
    bay("Oxy là thời gian, UI-30", "Lần đầu 6", ("Oxy vừa là thời gian, vừa là mạng",), 316, kg="0"); bay("Oxy còn nửa, UI-30", "Lần đầu 7", ("Oxy còn nửa. Tính đường về đi.",), 165, canh=True, kg="10,2"); bay("Oxy sắp hết, UI-30", "Lần đầu 8", ("Oxy sắp hết. Về ngay!",), 82, canh=True, kg="10,2", bao="Oxy thấp")
    bay("rìa map, UI-30", "Lần đầu 9", ("Xa quá bị dòng cuốn đẩy vào đấy.",), 247, ve_=lambda f: [S.net(f, "M260 0 Q130 40 0 20", "Dòng cuốn", "Chữ sáng phụ", 4, 1010 + 30 * (i % 2), 380 + 70 * i, [40, 20], opacity=.6) for i in range(5)], kg="4")
    bay("miệng ngách, UI-30", "Lần đầu 10", ("Hốc có đèn là bên trong có đồ.",), 247, ve_=lambda f: (vat(f, "plug_b", 1150, 420, 230, "Miệng ngách"), vat(f, "ngach-01", 1100, 520, 90, "Đèn báo ngách")), kg="4")
    bay("Recall Beacon, UI-30", "Lần đầu 11", ("Giữ", "F", "ở Beacon để về"), 150, ve_=lambda f: vat(f, "ENV-26_on_a", 1050, 540, 137, "Recall Beacon"), sau=lambda f: H.vong(f, 1050, 540, 88, .4), kg="10,2", cargo="Mở một phần")
    dat("đủ vật liệu, UI-17", "Lần đầu 12"); H.chi_dan(T.sua_khoang("", (14, 6, 1)), "Đủ vật liệu thì xác nhận sửa", y=998)
    dat("mở bản đồ, UI-10", "Lần đầu 13"); H.chi_dan(T.tram("", "tram-giua", "Ngày 2, pha Chiều", 0, "Vào Cinder, kéo buồng Ingrid về", [], [("viet", 760, 560)], {"KH06": KHOA, "KH07": KHOA, "KH13": KHOA}, "KH02"), None, "M", "mở bản đồ", y=998)
    dat("mở cảng lần đầu, UI-14", "Lần đầu 14"); H.chi_dan(C.ban_hang("", [("Hàng phế liệu", "tối đa 25", "35 Tally", 1), ("Hàng quặng", "tối đa 9", "45 Tally", 0)], [("Hàng phế liệu", 0, 8, 25)], "Menu 1/4 loại", [("Mảnh vỏ Cradle", "x32")], ["Nạp 8 suất mới", "Doanh thu tối đa 280 Tally, chưa tính tip"]), "Nạp mà không dùng sẽ mất", y=998)
    c = lambda ten, n, **p: (dat(ten, f"Lần đầu {n}"), C.cang("", "", p.pop("gio"), p.pop("tally"), [(P, p.pop("con"), 0)], huong_dan=True, **p))[1]; don1 = lambda s, m="Trên 50%": [dict(dock=0, ten="Loose Bolt", don=(P, s, m))]
    H.chi_dan(c("tàu đầu vào dock, UI-40", 15, gio="Còn 4:40", tally=0, con="7/8", tau=don1(58), may="Đang chế", dang=(P, .3), nguoi=[("viet", -1.6, 0)]), "Tàu chờ có hạn, xem thanh trên tàu", y=890)
    H.chi_dan(c("lấy thành phẩm, UI-46", 16, gio="Còn 4:28", tally=0, con="7/8", tau=don1(46), quay=(P, None, None), nguoi=[("viet", -2.2, 1.2)], nhac=f"Lấy {P}", vong_=trang4.QUAY[0]), None, "E", "lấy thành phẩm đã xong", y=890)
    H.chi_dan(c("giao cho tàu, UI-46", 17, gio="Còn 4:20", tally=0, con="7/8", tau=don1(38), tay=P, nguoi=[("viet", 2.2, 2.0)], nhac="Giao hàng", vong_=trang4.DOCK[0]), None, "E", "giao cho tàu đúng món", y=890)
    dat("báo cáo phiên đầu, UI-43", "Lần đầu 18"); H.chi_dan(C.bao_cao("", 245, 245, [("Đơn giao được", "7/8"), ("Doanh thu sản phẩm", "245 Tally"), ("Uy tín", "+7 (đang có 7)"), ("Cảng", "Hạng 1, cao nhất 1")], [("Tàu bỏ đi", "1", None), ("Mảnh vỏ Cradle", "x4", 1)], None, []), "Xem phần Mất để biết đã phí gì", y=998)
    R_ = K.chay(ra, vao); return {t: R_[f"man{i}"] for i, t in enumerate(S.ds)}
if __name__ == "__main__":
    m = dung(TAM / "v2-t5.figcraft", TAM / "v2-t6.figcraft"); (TAM / "man6.json").write_text(json.dumps(m, ensure_ascii=False), "utf8"); print(len(m), "màn"); xuat(m, TAM / "v2-t6.figcraft", TEN, sys.argv[1:])
