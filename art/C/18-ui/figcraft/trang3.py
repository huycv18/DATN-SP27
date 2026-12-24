"""ART-65, trang 3: các màn trong Station Ember. Chạy sau trang2.py và nen_man.py. python -B -X utf8 trang3.py [mã màn để chỉ xuất lại ảnh]"""
from chung import *
from trang0 import ve
from ve import keo
from types import SimpleNamespace
TEN = "3. Trạm"
CHE = json.loads((TRANH / "tram-che.json").read_text("utf8"))["manh"]; KH = json.loads((TRANH / "khoang.json").read_text("utf8"))["khoang"]
PHONG = {"KH01": ("Buồng ngủ đông", (335, 450), (346, 262)), "KH05": ("Xưởng", (485, 270), (540, 132)), "KH02": ("Cửa khí", (1020, 260), (985, 156)), "KH03": ("Kho", (1180, 390), (1135, 276)), "KH06": ("Khoang liên lạc và Shop", (1200, 665), (1165, 610)), "KH04": ("Khoang neo", (965, 870), (955, 700)), "KH13": ("Động cơ chính", (450, 830), (455, 664)), "KH07": ("Cảng", (1190, 555), (1540, 390))}      # src/tram/index.mjs
SUA = {"tram-dau": ("KH02", "KH03"), "tram-giua": ("KH02", "KH03", "KH04", "KH05"), "tram-xong": ("KH01", "KH02", "KH03", "KH04", "KH05", "KH06", "KH07")}      # như nen_man.py
def che(canh, x, y):
    """Mảnh tranh nằm trước người đứng ở (x, y), đúng hàm manhChe của src/tram/ve.mjs."""
    ra = []
    for m in CHE:
        (ax, ay), (bx, by) = m["chan"]; k = 0 if bx == ax else min(1, max(0, (x - ax) / (bx - ax))); w, h = m["o"][2:]
        if m["ban"] == ("da_sua" if m["khoang"] in SUA[canh] else "hong") and m["x"] < x + 40 and m["x"] + w > x - 40 and m["y"] < y + 6 and m["y"] + h > y - 95 and y < ay + (by - ay) * k: ra.append(m)
    return ra
def di_duoc(canh, x, y):
    k = next((k for k, v in KH.items() if k in PHONG and trong(v["vong"], x, y)), None); return np.asarray(Image.open(TRANH / f"tram-san-{'da-sua' if k in SUA[canh] else 'hong'}.png").convert("L"))[y, x] > 0
def trong(v, x, y): m = Image.new("1", (1920, 1080)); ImageDraw.Draw(m).polygon([tuple(p) for p in v], fill=1); return bool(m.getpixel((x, y)))

HONG, DUOC, KHOA = "hỏng", "sửa được", "khóa"
def khoi(S):
    """Màn trạm đi lại, Cửa khí, Sửa khoang, dùng lại ở trang 6."""
    K = S.K
    def tram(ten, canh, pha, tally, cau, thieu, nguoi, dau_={}, dich=None, nhac=None, ghi=None, san_sang=False):
        """nguoi: [(ai, x, y)], người đầu tiên là mình. dau_: {phòng: hong | duoc | khoa}. dich: phòng mục tiêu. nhac: chữ sau phím E."""
        f = S.man("UI-10", ten, canh); K("node.set", ids=[f], fill="#21204A"); tm = {}; minh = nguoi[0]
        for ai, x, y in sorted(nguoi, key=lambda v: v[2]):
            assert ai.startswith("NPC") or di_duoc(canh, x, y), (ten, ai, x, y)
            if ai.startswith("NPC"): t = f"{ai}_{'noi' if nhac == 'Nói chuyện' and abs(minh[1] - x) < 90 else 'tho'}"; p = ANH / f"tam-concept/E/{t}.webp"; w, h = (round(v * 83 / 108) for v in Image.open(p).size); nen_ = 4 * 83 / 108
            else: p = NEN / f"{ai}-tram.png"; w, h = (round(v / 2) for v in Image.open(p).size); nen_ = 0
            S.tranh(f, p, {"viet": "Việt", "niamh": "Niamh", "NPC-INGRID": "Ingrid", "NPC-LINH": "Linh"}[ai], x - w / 2, y + nen_ - h, w, h)
            for m in che(canh, x, y): X, Y, w, h = m["o"]; q = TAM / f"che-{m['ban']}-{m['ma']}.png"; Image.open(TRANH / f"tram-che-{m['ban'].replace('_', '-')}.webp").crop((X, Y, X + w, Y + h)).save(q); S.tranh(f, q, f"Che: {m['ma']}", m["x"], m["y"], w, h, locked=True)
        o = khung(K, f, "Dấu trên phòng", 0, 0, 1920, 1080); o_ = next((k for k, v in PHONG.items() if trong(KH[k]["vong"], *minh[1:])), None)
        if dich: (lambda v, x0, y0: S.net(o, "M" + " L".join(f"{a - x0:.1f} {b - y0:.1f}" for a, b in v) + " Z", f"Viền tường {PHONG[dich][0]}", "Chữ sáng", 4, x0, y0, [16, 10]))(KH[dich]["vong"], *(min(p[i] for p in KH[dich]["vong"]) for i in (0, 1)))
        for k, d in dau_.items(): x, y = KH[k]["huy_hieu"]; S.ban(f"Dấu/Trạm {d}", o, x - 24, y - 24, 48, 48, f"Huy hiệu {PHONG[k][0]}")
        for k in {dich, o_} - {None}:
            (t, e, (bx, by)) = PHONG[k]; them = "Sửa được" if dau_.get(k) == "sửa được" else ghi if k == o_ and k in dau_ else None; S.ban("Bảng tên phòng", S.giua(o, f"Tên {t}", bx, by - 20, 600, 40 + 28 * bool(them)), 0, 0, **{"Tên": t, "Hiện dòng phụ": bool(them)} | ({"Dòng phụ": them} if them else {}))
            if k == dich and not (nhac and k == o_): x, y = (e[0], e[1] - 40) if k == o_ else (bx, by - 56); S.ban("Dấu/Trạm mục tiêu", o, x - 28, max(0, y - 28), 56, 56, "Mũi tên mục tiêu")
        if nhac: S.ban("Lời nhắc", S.giua(o, "Lời nhắc trên đầu", minh[1], minh[2] - 145, 600, 48), 0, 0, Chữ=nhac)
        # đầu trang và thẻ mục tiêu: src/tram/hud.mjs
        h = khung(K, f, "HUD", 0, 0, 1920, 1080); w = round(rong("Station Ember", "Tên màn") + 24 + rong(pha) + 56); q = TAM / f"nen-ten-{w}.png"; keo(hinh("nen-so"), w + 32, 94, BANG["nen-so"]["slice"]).save(q); S.tranh(h, q, "Nền tên trạm", 20, 17, w + 32, 94); S.chu(h, "Station Ember", "Tên màn", x=64, y=38.8); S.chu(h, pha, "Chữ", "Chữ sáng phụ", x=64 + rong("Station Ember", "Tên màn") + 24, y=48.6); x = 1862
        for c, p in (("Menu", "Esc"), ("Bản đồ", "M"), ("Kho", "Tab"), ("Sổ tay", "J")): w = S.rong_nut(c, p); x -= w; S.nut(h, x, 36, c, p); x -= 12
        c = f"{tally} Tally"; S.chu(h, c, "Chữ đậm", x=x - rong(c, "Chữ đậm"), y=48.6); ch = cao(cau, "Tiêu đề khối", 466); H = 44 + ch + 54 * len(thieu); p = khung(K, h, "Thẻ mục tiêu", 1344, 116, 518, H); S.ban("Khung phụ nhỏ", p, 0, 0, 518, H, "Khung"); S.chu(p, cau, "Tiêu đề khối", x=26, y=22, w=466); y = 22 + ch + 8
        for t, co, can in thieu: du = co >= can; g = hang(K, khung(K, p, f"Vật liệu {t}", 26, y, 466, 46), gap=12, pad=[2, 6], sizingH="fixed", sizingV="fixed"); S.net(g, "M0 0 L466 0", "Đường may", dut=[6, 6], absolute=True); S.ban(f"Icon/{t}", g, 0, 0, 40, 40, "Icon"); S.chu(g, t, sizingH="fill"); S.ban("Dấu/Đủ" if du else "Dấu/Thiếu, khung navy", g, 0, 0, 32, 32); S.chu(g, f"{co}/{can}", "Chữ vừa", "Đủ" if du else "Nguy"); y += 54
        if san_sang:      # HTR-05, web chưa có vì chưa có co-op
            p = khung(K, h, "Sẵn sàng cả nhóm", 1480, 800, 382, 160); S.ban("Khung phụ nhỏ", p, 0, 0, 382, 160, "Khung"); S.chu(p, "Sẵn sàng 1/2", "Tiêu đề khối", x=26, y=20)
            for i, (t, ok) in enumerate((("Niamh", 1), ("Việt", 0))): S.ban(f"Slot/{t}", p, 26, 62 + 40 * i, 32, 32); S.chu(p, t, x=70, y=63 + 40 * i); S.ban("Dấu/Đủ", p, 324, 62 + 40 * i, 32, 32) if ok else S.chu(p, "Chưa sẵn sàng", "Chữ nhỏ", "Chữ sáng phụ", x=176, y=65 + 40 * i, w=180, can="right")
        return f
    def cua_khi(ten, phu, kho, o, bo_do, nut_, ly=None, ai="viet"):
        f = S.man("UI-11", ten, "tram-giua", True); S.dau(f, "Cửa khí", phu, [("Bản đồ", "M"), ("Quay lại", "Esc")]); p, y = S.panel(f, "Trang bị", 58, 542, tieu="Trang bị"); S.luoi(p, y, 490, [(t, "✓ Đang đeo" if d else "Chưa đeo", 0, "Thường") for t, d in kho]) if kho else S.chu(p, "Chưa có món nào ngoài Plasma Tether", x=26, y=y, w=490)
        n = TRANH / f"dung-{ai}.webp"; w, h = Image.open(n).size; w = 620 * w / h; S.tranh(f, n, "Việt đứng" if ai == "viet" else "Niamh đứng", 1022 - w / 2, 292, w, 620)
        for i, (t, tt) in enumerate(o): x, y_ = (672, 1260)[i % 2], (248, 568)[i // 2]; S.ban("Ô đeo", f, x, y_, lop=f"Ô {i + 1}", **{"Trạng thái": tt, "Phím": str(i + 1)} | ({"Icon": S.icon(t)} if t else {})); S.chu(f, t or "Trống", "Chữ vừa", x=x - 44, y=y_ + 124, w=200, can="center"); i or S.chu(f, "cố định", "Chữ nhỏ", "Chữ sáng phụ", x=x - 44, y=y_ + 152, w=200, can="center")
        p, y = S.panel(f, "Bộ đồ", 1444, 418, tieu="Bộ đồ"); [y := S.dong(p, y, 366, a, b) for a, b in bo_do[:3]]
        if len(bo_do) > 3: S.chu(p, f"Bình Oxy, kho còn {bo_do[3][1]}", x=26, y=y); S.chinh_so(p, 26, y + 41, bo_do[3][0])
        S.chan(f, nut_, ly_do=ly); return f
    def sua_khoang(ten, vl, ly=None):
        f = S.man("UI-17", ten, "tram-dau", True); h_ = ANH / "tam-concept/D/KH04_repaired.webp"; w, h = Image.open(h_).size; w = min(668, 300 * w / h)
        S.hop(f, "Khoang neo", 760, [(300, lambda p, y: S.tranh(p, h_, "Khoang neo đã sửa", 380 - w / 2, y, w, 300)), (42, lambda p, y: S.chu(p, "Mở: Lối vào Station Cinder", "Tên khung", "Chữ mực", x=46, y=y, fontWeight=700)), *((54, lambda p, y, t=t, a=a, b=b: S.vat_lieu(p, y, 668, [(t, a, b)], 46)) for t, a, b in zip(("Mảnh vỏ Cradle", "Dây cáp đứt", "Bo mạch cháy"), vl, (14, 6, 1)))], [("Quay lại", "Esc", "Nút phụ", None), ("Sửa", None, "Nút chính", ly)])
        return f
    return SimpleNamespace(tram=tram, cua_khi=cua_khi, sua_khoang=sua_khoang)
def dung(vao, ra):
    K = Kich(); M = json.loads((TAM / "ma.json").read_text("utf8")); K("page.add", "p3", name=TEN); K("page.select", id={"$ref": "p3"}); K("page.setBackground", color="#2B2A44"); S = Man(K, M); q = khoi(S); tram, cua_khi, sua_khoang = q.tram, q.cua_khi, q.sua_khoang
    # ---------------------------------------------------------------- UI-10
    tram("Trạm, ngày đầu", "tram-dau", "Ngày 1, pha Sáng", 0, "Ra Cửa khí kiếm đồ sửa Khoang neo", [("Mảnh vỏ Cradle", 0, 14), ("Dây cáp đứt", 0, 6), ("Bo mạch cháy", 0, 1)], [("viet", 760, 560)], {"KH04": HONG, "KH05": KHOA, "KH06": KHOA, "KH07": KHOA, "KH13": KHOA}, "KH02")
    tram("Trạm, đủ đồ sửa Khoang neo", "tram-dau", "Ngày 2, pha Chiều", 0, "Đủ đồ rồi. Đi sửa Khoang neo", [("Mảnh vỏ Cradle", 14, 14), ("Dây cáp đứt", 6, 6), ("Bo mạch cháy", 1, 1)], [("viet", 911, 912)], {"KH04": DUOC, "KH05": KHOA, "KH06": KHOA, "KH07": KHOA, "KH13": KHOA}, "KH04", "Sửa Khoang neo")
    tram("Trạm, co-op 2 người", "tram-giua", "Ngày 4, pha Sáng", 85, "Vào Cinder, kéo buồng Linh về", [], [("viet", 545, 330), ("niamh", 985, 320), ("NPC-INGRID", 600, 318)], {"KH06": KHOA, "KH07": KHOA, "KH13": KHOA}, "KH02", "Nói chuyện", san_sang=True)
    tram("Trạm, hết việc trong ngày", "tram-xong", "Ngày 8, pha Tối", 640, "Về buồng ngủ đông để qua ngày", [], [("viet", 378, 462), ("NPC-INGRID", 600, 318), ("NPC-LINH", 1207, 738)], {"KH13": HONG}, "KH01", "Ngủ")
    # ---------------------------------------------------------------- UI-11
    cua_khi("Cửa khí, đủ đồ", "Chuẩn bị chuyến ngoài bãi vỡ", [("Mining Drill", 1), ("Stasis Gun", 1), ("Plasma Rifle", 1), ("Thermal Cutter", 0), ("Salvage Cutter", 0)], [("Plasma Tether", "Thường"), ("Mining Drill", "Thường"), ("Stasis Gun", "Thường"), ("Plasma Rifle", "Thường")], [("Oxy", "450"), ("Cargo", "40 kg"), ("Tốc độ", "6,5 u/s"), (1, 5)], "Sẵn sàng")
    cua_khi("Cửa khí, đi đêm còn khóa", "Chuyến đêm", [("Mining Drill", 1)], [("Plasma Tether", "Thường"), ("Mining Drill", "Thường"), (None, "Đang chọn"), (None, "Trống")], [("Oxy", "330"), ("Cargo", "30 kg"), ("Tốc độ", "6 u/s")], "Đi đêm", "Đi đêm mở sau đơn hướng dẫn", "niamh")
    # ---------------------------------------------------------------- UI-12
    f = S.man("UI-12", "Kho, có đồ", "tram-giua", True); S.dau(f, "Kho", None, [("Đóng", "Esc")]); p, y = S.panel(f, "Nhóm", 58, 270, h=920)
    for i, (t, ic) in enumerate((("Tất cả", "Hòm đồ"), ("Vật liệu", "Mảnh vỏ Cradle"), ("Linh kiện", "Mạch phục hồi"), ("Mẫu sống", "Arc Eel"), ("Mẫu chết", "Arc Eel chết"), ("Vật tư", "Bình Oxy nhỏ"))): y = S.dong(p, y, 218, t, tt="Thường" if i else "Chọn", icon=ic)
    p, y = S.panel(f, "Lưới món", 360, 1052, h=920); S.luoi(p, y, 1000, [("Mảnh vỏ Cradle", "x24", 0, "Chọn"), ("Quặng sắt thiên thạch", "x18", 0, "Thường"), ("Đồ Trái Đất vụn", "x4", 0, "Thường"), ("Tấm thép nén", "x6", 0, "Thường"), ("Mạch phục hồi", "x1", 0, "Thường"), ("Driftmoth", "x3", 3, "Thường"), ("Driftmoth", "x1", 2, "Thường"), ("Skitter Ray chết", "x2", 0, "Chết"), ("Bình Oxy nhỏ", "x2", 0, "Thường")])
    p, y = S.panel(f, "Chi tiết", 1444, 418, h=920, trang=True, tieu="Mảnh vỏ Cradle", hinh="Mảnh vỏ Cradle"); y = S.dong_trang(p, y, 366, "Đang có", "24"); y = S.dong_trang(p, y, 366, "Mỗi đơn vị", "0,5 kg"); S.chu(p, "Dùng cho", "Chữ đậm", "Chữ mực", x=26, y=y + 8); [S.chu(p, t, "Chữ", "Chữ mực", x=26, y=y + 49 + 41 * i, w=366) for i, t in enumerate(("Tấm thép nén", "Bộ kích nguồn", "Sửa Khoang neo", "Sửa Xưởng"))]
    f = S.man("UI-12", "Kho, trống", "tram-dau", True); S.dau(f, "Kho", None, [("Đóng", "Esc")]); S.tranh(f, TRANH / "ke-trong.webp", "Kệ trống", 720, 409.6, 480, 320); S.chu(f, "Kho chưa có gì. Ra ngoài nhặt về.", "Tiêu đề khối", x=560, y=762, w=800, can="center", fontWeight=500)
    # ---------------------------------------------------------------- UI-13, UI-16
    def xuong(ma, ten, the_, ds, ve_giua, ve_phai, nut_, ly=None):
        f = S.man(ma, ten, "tram-giua", True); S.dau(f, "Xưởng", None, [("Đóng", "Esc")]); [S.ban("Tab", f, 68 + 270 * i, 128, 262, 58, f"Tab {t}", **{"Trạng thái": "Chọn" if t == the_ else "Thường", "Chữ": t}) for i, t in enumerate(("Chế", "Nâng cấp"))]; p, y = S.panel(f, "Danh sách", 58, 542, 192, 744)
        cua = khung(K, p, "Danh sách, cuộn", 12, 26, 518, 692, clip=True); y = 14
        for i, (t, ic, d, gia, kh) in enumerate(ds): y = S.dong(cua, y, 490, t, gia, "Chọn" if i == 0 else d or "Thường", ic, khoa=kh, du=d.lower() if i == 0 and d else None, x=14, cao=80 if d == "Cần tinh chế" else None)
        if y > 700: S.ban("Rãnh cuộn", p, 518, 34, 10, 676); S.ban("Tay cuộn", p, 518, 34, 10, 676 * 692 / y)
        p, y = S.panel(f, "Vật liệu", 632, 780, trang=True); ve_giua(p, y); p, y = S.panel(f, "Làm", 1444, 418); ve_phai(p, y); S.chan(f, nut_, ly_do=ly)
    def che_(ten, co_san, vl): return lambda p, y: (S.ban(f"Icon/{ten}", p, 290, y, 200, 200, "Hình thành phẩm"), S.chu(p, ten, "Tên khung", "Chữ mực", x=26, y=y + 210, w=728), S.chu(p, f"Trong kho đang có {co_san}", "Chữ", "Chữ mực phụ", x=26, y=y + 259), S.vat_lieu(p, y + 300, 728, vl))
    TC = lambda t: (t, t, "Cần tinh chế", "Đủ nếu tinh chế", 0); CT = [*((t, t, "Đủ", "", 0) for t in ("Tấm thép nén", "Dây dẫn bện", "Thỏi sắt", "Mạch phục hồi", "Nước tinh khiết")), TC("Bình Oxy nhỏ"), ("Bộ kích nguồn", "Bộ kích nguồn", "Đủ", "", 0), TC("Thermal Cutter"), TC("Salvage Cutter"), ("Stasis Gun", "Stasis Gun", "", "Cần bản thiết kế", 1)]
    xuong("UI-13", "Xưởng, đủ vật liệu", "Chế", CT, che_("Tấm thép nén", 2, [("Mảnh vỏ Cradle", 24, 3)]), lambda p, y: (S.chu(p, "Số lượng", x=26, y=y), S.chinh_so(p, 26, y + 41, 1, tru=False)), "Chế")
    xuong("UI-13", "Xưởng, thiếu vật liệu", "Chế", [("Stasis Gun", "Stasis Gun", "Thiếu", "", 0), ("Tấm thép nén", "Tấm thép nén", "Đủ", "", 0), *((t, t, "Thiếu", "", 0) for t in ("Dây dẫn bện", "Thỏi sắt", "Mạch phục hồi", "Nước tinh khiết", "Bình Oxy nhỏ", "Bộ kích nguồn")), ("Plasma Rifle", "Plasma Rifle", "", "Cần bản thiết kế", 1)], che_("Stasis Gun", 0, [("Thỏi sắt", 0, 2), ("Mạch phục hồi", 1, 1), ("Tấm thép nén", 2, 1)]), lambda p, y: S.nut(p, 26, y, "Chế phần thiếu", w=366), "Chế", "Không đủ vật liệu")
    def nang(ten, hieu, vl): return lambda p, y: (S.ban(f"Icon/{ten}", p, 290, y, 200, 200, "Hình nâng cấp"), S.chu(p, "Bình Oxy bộ đồ", "Tên khung", "Chữ mực", x=26, y=y + 210), S.chu(p, hieu, "Tên khung", "Chữ mực", x=26, y=y + 259, fontWeight=700), S.vat_lieu(p, y + 311, 728, vl))
    CHUA = ("Thermal Cutter", "Salvage Cutter", "Plasma Rifle"); NC = [("Bình Oxy bộ đồ", "Nâng cấp bình Oxy"), ("Cargo", "Nâng cấp Cargo"), ("Thruster", "Nâng cấp Thruster"), ("Vỏ bộ đồ", "Nâng cấp vỏ bộ đồ"), *((t, f"Nâng cấp {t}") for t in ("Plasma Tether", "Mining Drill", "Thermal Cutter", "Salvage Cutter", "Stasis Gun", "Plasma Rifle"))]
    for ten, d, vl, co, ly in (("Nâng cấp, đủ đồ", "Đủ", [("Tấm thép nén", 6, 4), ("Nước tinh khiết", 2, 2)], 1200, None), ("Nâng cấp, thiếu đồ", "Thiếu", [("Tấm thép nén", 2, 4), ("Nước tinh khiết", 0, 2)], 120, "Cần 930 Tally")):
        def phai(p, y, co=co): y = S.dong(p, y, 366, "Giá", "930 Tally", "Đủ" if co >= 930 else "Thiếu"); S.dong(p, y, 366, "Đang có", f"{co} Tally")
        xuong("UI-16", ten, "Nâng cấp", [(a, b, "Thiếu" if a in CHUA else "Đủ" if i == 1 else d, "Chưa có" if a in CHUA else "Tối đa" if i == 1 else "", 0) for i, (a, b) in enumerate(NC)], nang("Nâng cấp bình Oxy", "330 lên 450 Oxy", vl), phai, "Nâng cấp", ly)
    # ---------------------------------------------------------------- UI-15
    for ten, co in (("Shop, đủ tiền", 2400), ("Shop, thiếu tiền", 10)):
        f = S.man("UI-15", ten, "tram-xong", True); S.dau(f, "Shop", None, [(f"{co} Tally", None), ("Đóng", "Esc")]); p, y = S.panel(f, "Hàng", 58, 842); ok = co >= 2000
        for t, g, tt, phu in (("Van tiết lưu", "2000 Tally", "Chọn", "Cần cho động cơ"), ("Mảnh vỏ Cradle", "15 Tally, còn 8", "Thường", None), ("Dây cáp đứt", "15 Tally, còn 8", "Thường", None), ("Quặng sắt thiên thạch", "40 Tally, còn 4", "Thường", None), ("Băng nước đục", "40 Tally, còn 4", "Thường", None), ("Bo mạch cháy", "60 Tally, còn 2", "Thường", None), ("Bình Oxy nhỏ", "Hết hàng hôm nay", "Hết", None)): y = S.dong(p, y, 790, t, g, tt, t, phu)
        p, y = S.panel(f, "Chi tiết", 932, 930, trang=True); S.ban("Icon/Van tiết lưu", p, 365, y, 200, 200, "Hình món"); S.chu(p, "Van tiết lưu x1", "Tên khung", "Chữ mực", x=26, y=y + 210); y = S.dong_trang(p, y + 259, 878, "Giá", "2000 Tally", tt="Thường" if ok else "Thiếu"); y = S.dong_trang(p, y, 878, "Trong kho đang có", "0"); S.chu(p, f"Có {co}, mua xong còn {co - 2000} Tally" if ok else f"Còn thiếu {2000 - co} Tally", "Chữ", "Chữ mực", x=26, y=y); S.chan(f, "Mua", ly_do=None if ok else "Không đủ Tally")
    # ---------------------------------------------------------------- UI-17, UI-18, UI-44: hộp giữa màn
    sua_khoang("Sửa khoang, đủ đồ", (14, 6, 1)); sua_khoang("Sửa khoang, thiếu đồ", (8, 6, 0), "Không đủ vật liệu")
    for ten, vl, ly in (("Động cơ, còn thiếu", (0, 0, 3, 8), "Không đủ vật liệu"), ("Động cơ, đủ đồ", (1, 1, 8, 8), None)):
        def ba_o(p, y):
            for i, (t, ds, noi) in enumerate((("Van tiết lưu", [("Van tiết lưu", vl[0], 1)], "Mua ở Shop"), ("Lõi của Scrapmaw", [("Hạch thủ lĩnh Scrapmaw", vl[1], 1)], "Hạ Scrapmaw"), ("Vật liệu", [("Tấm thép nén", vl[2], 8), ("Thỏi sắt", vl[3], 8)], "Nhặt ngoài bãi vỡ"))):
                du = all(a >= b for _, a, b in ds); o = khung(K, p, f"Điều kiện {t}", 46 + i * 425.3, y, 401.3, 320, cornerRadius=14, stroke={"$var": "Đủ trên trắng" if du else "Chữ sáng phụ"}, strokeWeight=2, **({} if du else dict(dashes=[8, 6]))); S.ban("Dấu/Đủ" if du else "Dấu/Thiếu, khung trắng", o, 22, 23, 32, 32); S.chu(o, t, "Tiêu đề khối", "Chữ mực", x=62, y=22); yy = 68
                for m in ds:
                    if rong(m[0]) > 215: S.ban(f"Icon/{m[0]}", o, 26, yy + 11, 40, 40, "Icon"); S.chu(o, m[0], "Chữ", "Chữ mực", x=78, y=yy, w=200, ten=m[0]); S.ban("Dấu/Đủ" if m[1] >= m[2] else "Dấu/Thiếu, khung trắng", o, 290, yy + 15, 32, 32); S.chu(o, f"{m[1]}/{m[2]}", "Chữ vừa", "Đủ trên trắng" if m[1] >= m[2] else "Thiếu trên trắng", x=330, y=yy + 15); S.net(o, "M0 0 L357 0", "Đường may", "Chữ sáng phụ", x=22, y=yy + 68, dut=[6, 6]); yy += 82
                    else: yy = S.vat_lieu(o, yy, 357, [m], 22) + 2
                if not du: S.chu(o, noi, "Chữ", "Chữ mực phụ", x=22, y=yy)
        f = S.man("UI-18", ten, "tram-xong", True); S.hop(f, "Động cơ giai đoạn 1", 1344, [(320, ba_o)], [("Quay lại", "Esc", "Nút phụ", None), ("Lắp giai đoạn", None, "Nút chính", ly)])
    for ten, a, pha, nhac, nut_ in (("Ngủ, buổi tối", 8, "Tối", "Tối nay chưa mở phiên bán", [("Quay lại", "Esc", "Nút phụ", None), ("Ngủ", None, "Nút chính", None)]), ("Ngủ, chưa tới tối", 2, "Chiều", None, [("Quay lại", "Esc", "Nút phụ", None), ("Bỏ qua pha", None, "Nút phụ", None), ("Ngủ", None, "Nút chính", "Chưa tới tối")])):
        f = S.man("UI-44", ten, "tram-xong" if a == 8 else "tram-dau", True); S.hop(f, "Đi ngủ", 760, [(64, lambda p, y, a=a: S.chu(p, f"Ngày {a} → {a + 1}", "Số chính", "Chữ mực", x=46, y=y)), (31, lambda p, y, pha=pha: S.chu(p, f"Đang là pha {pha}", "Chữ", "Chữ mực phụ", x=46, y=y)), *([(31, lambda p, y, n=nhac: S.chu(p, n, "Chữ", "Chữ mực", x=46, y=y))] if nhac else [])], nut_)
    # ---------------------------------------------------------------- UI-19
    for ten, chon, ds, tieu, noi in (("Sổ tay, mục tiêu", 0, [("Mục tiêu hiện tại", 0), ("Tỉnh dậy", 1), ("Hãm trôi và neo", 1), ("Một trạm khác", 1), ("Người đầu tiên", 1)], "Mục tiêu hiện tại", ["Ra ngoài kiếm đồ sửa Xưởng"]), ("Sổ tay, cách chơi", 3, [("Bay", 0), ("Trang bị và nhặt đồ", 0), ("Đường về và Oxy", 0)], "Đường về và Oxy", ["Vào Recovery Corridor rồi bấm E để về", "Giữ F gọi Recall Beacon khi đã tìm ra Beacon", "Giữ G dùng bình Oxy. Hết Oxy là thất bại, chỉ giữ được một món"])):
        f = S.man("UI-19", ten, "tram-giua", True); S.dau(f, "Sổ tay", None, [("Đóng", "Esc")]); p, y = S.panel(f, "Mục", 58, 270, h=920)
        for i, (t, ic) in enumerate((("Mục tiêu", "Bo mạch cháy"), ("Driftlife", "Arc Eel"), ("Công thức", "Đồ Trái Đất vụn"), ("Cách chơi", "Plasma Tether"))): y = S.dong(p, y, 218, t, tt="Chọn" if i == chon else "Thường", icon=ic)
        p, y = S.panel(f, "Danh sách", 360, 476, h=920)
        for t, x in ds: y = S.dong(p, y, 424, t, tt="Chọn" if t == tieu else "Đủ" if x else "Thường")
        p, y = S.panel(f, "Nội dung", 868, 994, h=920, trang=True, tieu=tieu); 
        for c in noi: S.chu(p, c, "Tiêu đề khối", "Chữ mực", x=26, y=y, w=720, fontWeight=500, lineHeight="150%"); y += cao(c, "Tiêu đề khối", 720) * 1.2 + 10
    # ---------------------------------------------------------------- UI-38
    THE = [("Giờ giao thương", "toi-giao-thuong", "Chọn hàng, mở cảng, bán cho tàu ghé lấy Tally"), ("Đi đêm", "toi-di-dem", "Ra bãi vỡ ban đêm"), ("Bỏ qua và đi ngủ", "toi-ngu", "Bỏ tối nay, sang Ngày {}")]
    for ten, ngay, tally, tts in (("Buổi tối, đủ ba lựa chọn", 6, 420, ("Chọn", "Thường", "Thường")), ("Buổi tối, còn khóa", 2, 0, ("Cần sửa Khoang liên lạc và Cảng", "Đi đêm mở sau đơn hướng dẫn", "Chọn"))):
        f = S.man("UI-38", ten, "tram-xong" if ngay == 6 else "tram-dau", True); S.dau(f, "Tối nay làm gì?", f"Ngày {ngay}, Tối. Tally {tally}", [("Quay lại", "Esc")])
        for i, ((t, h_, c), tt) in enumerate(zip(THE, tts)): kh = tt not in ("Chọn", "Thường"); x = 290 + 460 * i; q = S.ban("Thẻ lớn", f, x, 308, lop=f"Thẻ {t}", **{"Trạng thái": "Khóa" if kh else tt, "Tên": t, "Chữ": tt if kh else c.format(ngay + 1)}); S.tranh(f, TRANH / f"{h_}.webp", f"Tranh {t}", x + 18, 326, 384, 292, "fill", cornerRadius=10, opacity=.45 if kh else 1); kh and S.ban("Dấu/Khóa", f, x + 364, 332, 32, 32); tt == "Chọn" and S.ban("Focus", f, x, 308, 420, 560)
    R_ = K.chay(ra, vao); return {t: R_[f"man{i}"] for i, t in enumerate(S.ds)}
def xuat(m, tep, trang, chon):
    import shutil; (TAM / "man").mkdir(exist_ok=True)
    for t, i in m.items():      # từng màn một, máy đang thiếu bộ nhớ
        if not chon or any(c in t for c in chon): ve(tep, TAM / f"man/{i}.png", str(i), trang); shutil.move(TAM / f"man/{i}.png", TAM / ("man/" + t.replace(" ", "-").replace(",", "") + ".png"))
if __name__ == "__main__":
    m = dung(TAM / "v2-t2.figcraft", TAM / "v2-t3.figcraft"); (TAM / "man3.json").write_text(json.dumps(m, ensure_ascii=False), "utf8"); print(len(m), "màn"); xuat(m, TAM / "v2-t3.figcraft", TEN, sys.argv[1:])
