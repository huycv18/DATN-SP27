"""ART-65, trang 4: các màn ở cảng. Chạy sau trang3.py và nen_man.py. python -B -X utf8 trang4.py [mã màn để chỉ xuất lại ảnh]
Chỗ vật theo BO_CUC của src/trade/so-tam.mjs, HUD và thẻ theo ux-tung-man.md U2.11 (bản xếp lại 2026-12-24, web chưa đổi)."""
from chung import *
from trang3 import xuat
from types import SimpleNamespace
TEN = "4. Cảng"; U = 1080 / 13; R = .5 ** .5; LOP = json.loads((NEN / "cang.json").read_text("utf8")) if (NEN / "cang.json").exists() else {}
at = lambda x, z, h=0: (960 + U * R * (x - z), 540 - U * (.5 * (x + z) + R * h))
FAB, QUAY, CAT, MAT, THAI, DOCK, TAU = (-4.6, 0), ((-3.1, 1.1), (-3.1, 0), (-3.1, -1.1)), (-3.1, -2.4), (-5.2, 3.1), (-5.3, -1.7), ((2.6, 2.6), (5, 0), (2.6, -2.6)), ((2.6, 4.2), (6.6, 0), (2.6, -4.2))
CHO = (((-521, -128), (-770, 16)), ((177, -140), (197, 4)), ((165, 74), (165, 218))); HANG = {"phe": "Hàng phế liệu", "quang": "Hàng quặng", "bang": "Hàng băng", "nuoc": "Hàng nước tinh khiết", "cap": "Hàng cáp"}
kep = lambda v, a, b: max(a, min(b, v))

def khoi(S):
    """Màn chuẩn bị bán, cảng, báo cáo, dùng lại ở trang 6."""
    K = S.K
    def ban_hang(ten, lam_duoc, menu, ten_menu, nap, phu, ly=None, day=None, thieu=()):
        f = S.man("UI-14", ten, "tram-xong", True); S.dau(f, "Chuẩn bị bán", "Phiên dài 300 giây", [("Quay lại", "Esc")]); p, y = S.panel(f, "Làm được", 58, 542, tieu="Làm được")
        for t, ph, g, c in lam_duoc: y = S.dong(p, y, 490, t, g, "Chọn" if c else "Thường", t.split(" (")[0], ph)
        lam_duoc or S.chu(p, "Không đủ nguyên liệu cho món nào", x=26, y=y, w=490)
        p, y = S.panel(f, "Menu", 632, 780, tieu=ten_menu)
        if day: S.chu(p, day, "Chữ", "Chữ sáng phụ", x=26, y=81); y += 47
        cua = khung(K, p, "Danh sách Menu", 12, y - 14, 756, 808 - 26 - y + 14, clip=True); y = 14
        for t, sao, n, mx in menu:
            tru, cong = n > 1, n < mx; h = max(150, 69 + (56 if tru and cong else 92)); g = khung(K, cua, f"Món {t}", 14, y, 728, h); S.ban(f"Icon/{t}", g, 0, (h - 88) / 2, 88, 88, "Hình món"); y0 = (h - 43 - (56 if tru and cong else 92)) / 2; S.chu(g, t, "Tiêu đề khối", x=104, y=y0); sao and S.ban(f"Sao/{sao}", g, 116 + rong(t, "Tiêu đề khối"), y0 + 6); w, _ = S.chinh_so(g, 104, y0 + 43, n, tru, cong); x = 118 + w
            for c in (f"Hết {mx}", "Bỏ"): x += S.nut(g, x, y0 + 43, c) + 14
            S.net(g, "M0 0 L728 0", "Đường may", y=h - 1, dut=[8, 6]); y += h + 10
        for _ in range(4 - len(menu)): g = khung(K, cua, "Ô Menu trống", 14, y, 728, 150, cornerRadius=14, stroke={"$var": "Viền"}, strokeWeight=2, dashes=[8, 6]); S.chu(g, "Ô trống", "Chữ", "Chữ sáng phụ", x=0, y=59.6, w=728, can="center"); y += 160
        p, y = S.panel(f, "Sẽ nạp", 1444, 418, trang=True, tieu="Sẽ nạp"); S.ban("Dấu/Cảnh báo", p, 26, y + 15, 32, 32); S.chu(p, "Nguyên liệu nạp mà không dùng sẽ mất", "Chữ vừa", "Chữ mực", x=66, y=y, w=326); y += 72
        for t, n in nap: y = S.dong_trang(p, y, 366, t, n, icon=t)
        for t, n in thieu: S.ban(f"Icon/{t}", p, 30, y + 11, 40, 40, "Icon"); S.chu(p, t, "Chữ", "Chữ mực", x=82, y=y, w=150); S.chu(p, n, "Chữ vừa", "Thiếu trên trắng", x=270, y=y + 15, w=118, can="right"); S.ban("Dấu/Thiếu, khung trắng", p, 236, y + 15, 32, 32); S.net(p, "M0 0 L366 0", "Đường may", "Chữ sáng phụ", x=26, y=y + 68, dut=[6, 6]); y += 80
        for c in phu: S.chu(p, c, "Chữ", "Chữ mực phụ", x=26, y=y, w=366); y += cao(c, "Chữ", 366) + 10
        S.chan(f, "Mở bán", ly_do=ly); return f
    def the(f, ten, x, y, w, h): g = khung(K, f, ten, kep(x, 96, 1824 - w), kep(y, 54, 1026 - h), w, h); S.ban("Khung phụ nhỏ", g, 0, 0, w, h, "Khung"); return g
    def c20(g, c, x, y, mau="Chữ sáng", dam=600, co="Chữ nhỏ", w=None, can="left", vien=False): return S.chu(g, c, co, mau, x=x, y=y - KIEU[co][0] * KIEU[co][2] / 2, w=w, can=can, fontWeight=dam, **(dict(stroke={"$var": "Nền màn"}, strokeWeight=2.5, strokeAlign="outside", strokeJoin="round") if vien else {}))      # y là giữa dòng, như textBaseline middle
    def phim(g, x, y, k="E"): q = khung(K, g, f"Phím {k}", x, y - 14, 28, 28, fill={"$var": "Nền màn"}, stroke={"$var": "Chữ sáng"}, strokeWeight=2); c20(q, k, 0, 14, w=28, can="center")
    def cang(ma, ten, gio, tally, menu, tau=(), goi=None, gap=None, cong=None, cho=None, may="Chờ đơn", dang=None, hang_=(), nhiet=("Nhiệt thấp", 12), thai=("Chất thải ít", 20), quay=(), tay=None, nguoi=(), nhac=None, viec=None, giu=None, vong_=None, ket=None, huong_dan=False):
        """huong_dan: phiên đầu chưa có nhiệt và chất thải."""
        f = S.man(ma, ten, "cang"); lop = lambda t, n: (lambda x, y, w, h: S.tranh(f, NEN / f"cang-{t}.png", n, x, y, w, h))(*LOP[t])
        if thai[0] == "Chất thải đầy": lop("WASTE_full", "Khay chất thải đầy")
        if may == "Quá nhiệt": lop("FAB_hot", "Fabricator quá nhiệt")
        vt = khung(K, f, "Vòng trên sàn", 0, 0, 1920, 1080)
        for i, d in enumerate(DOCK): x, y = at(*d); r = .8 * U; K("node.create", type="ellipse", x=x - r, y=y - r * R, width=2 * r, height=2 * r * R, parent=vt, name=f"Ô đậu dock {i + 1}", select=False, props=dict(fill="none", stroke={"$var": "Nguy" if i == ket else "Viền"}, strokeWeight=5 if i == ket else 3)); i == ket and S.net(vt, f"M0 0 L0 {U:.1f}", "Gạch kẹt khóa neo", "Nguy", 5, x, y - U / 2)
        if vong_: x, y = at(*vong_); r = .75 * U; K("node.create", type="ellipse", x=x - r, y=y - r * R, width=2 * r, height=2 * r * R, parent=vt, name="Chỗ đang tới", select=False, props=dict(fill="none", stroke={"$var": "Nút chính"}, strokeWeight=4))
        co = {t["dock"]: t for t in tau}
        for i, (a, b) in enumerate((("TA01", "len"), ("TA02_doc", "phai"), ("TA02", "xuong"))):
            if i in co: lop(a, f"Tàu ở dock {i + 1}")
            lop(f"DOCK_{b}_truoc", f"Dock {i + 1}, phần trước")
        for j, q in enumerate(quay): x, y = at(*QUAY[j], .5 + .2); q and S.ban(f"Icon/{q}", f, x - 21, y - 21, 42, 42, f"Hàng ở quầy {j + 1}")
        for ai, u, v in sorted(nguoi, key=lambda n: -n[1] - n[2]):
            x, y = at(u, v); p = NEN / f"{ai}-tram.png"; w, h = (a / 2 for a in Image.open(p).size); S.tranh(f, p, "Việt" if ai == "viet" else "Niamh", x - w / 2, y - h, w, h)
            if tay and ai == "viet": S.ban(f"Icon/{tay}", f, x - 28, y - 145, 56, 56, "Món đang cầm")
        co_ = lambda *a, **p: c20(*a, vien=True, **p)      # chữ nằm trên cảnh thì có viền tối như web
        if giu: x, y = at(*nguoi[0][1:], .5); cung(khung(K, f, "Vòng giữ E", 0, 0, 1920, 1080), x, y, 48, giu, "Nút chính", 10)
        o = khung(K, f, "Chữ và thẻ bám vật", 0, 0, 1920, 1080)
        for i, d in enumerate(DOCK): x, y = at(*d); co_(o, f"{'▲ ' * (i == ket)}Dock {i + 1}: {'khóa neo kẹt' if i == ket else 'có tàu' if i in co else 'trống'}", x - 150, y + (-1 if i == 2 else 1) * (.57 * U + 18), "Nguy" if i == ket else "Chữ sáng", w=300, can="center")
        fx, fy = at(*FAB); xau = may in ("Quá nhiệt", "Máy kẹt, cần nén"); huong_dan or S.ban("Thanh dọc", o, fx - .6 * U - 56, fy - 93, lop="Thanh nhiệt", Loại=nhiet[0])
        if dang:
            x, y = at(*FAB, 1.2); g = khung(K, o, "Đang chế", x - 34, y - 34, 68, 68); K("node.create", type="ellipse", x=4, y=4, width=60, height=60, parent=g, name="Rãnh", select=False, props=dict(fill={"$var": "Nền màn"}, stroke={"$var": "Nền màn"}, strokeWeight=8)); cung(g, 34, 34, 30, dang[1], "Nguy" if xau else "Đủ", 8); S.ban(f"Icon/{dang[0]}", g, 15, 15, 38, 38, "Món")
        x, y = at(*MAT); co_(o, "Làm mát", x - 100, y - .85 * U, w=200, can="center"); x, y = at(*THAI); huong_dan or S.ban("Thanh dọc", o, x - .45 * U - 48, y - 73, lop="Thanh chất thải", Loại=thai[0])
        if thai[1] >= 70: S.ban("Dấu/Cảnh báo", o, x - 24, y - 62, 48, 48, "Cần nén")
        if xau: S.ban("Dấu/Cảnh báo", o, fx - 32, fy - 118, 64, 64, "Máy kẹt")
        x, y = at(*CAT); co_(o, "Ô cất: 0", x - 100, y + .28 * U + 18, w=200, can="center"); x, y = at(*QUAY[0], .5); co_(o, "Quầy", x - 100, y - .28 * U - 22, dam=700, w=200, can="center")
        for j, q in enumerate(quay): x, y = at(*QUAY[j], .65); q and co_(o, q, x + .4 * U + 10, y + 4)
        if not any(quay): x, y = at(*QUAY[1]); co_(o, "Trống", x + .4 * U + 10, y - .35 * U, "Chữ sáng phụ")
        for t in tau:
            i = t["dock"]; x, y = at(*TAU[i]); (dx, dy), (vx, vy) = CHO[i]
            if t.get("don"):
                q, giay, muc = t["don"]; g = the(o, f"Đơn dock {i + 1}", x + dx, y + dy, 300, 132); c20(g, f"Dock {i + 1}: {t['ten']}", 20, 26, "Chữ sáng phụ"); S.ban(f"Icon/{q}", g, 16, 38, 40, 40, "Món gọi"); c20(g, q, 62, 58, dam=700, co="Chữ"); c20(g, f"{giay} giây", 198, 101, "Nguy" if muc == "25%" else "Chữ sáng", w=84, can="right"); S.ban("Kiên nhẫn", g, 18, 86, 182, 30, "Kiên nhẫn", Mức=muc); muc == "25%" and S.ban("Dấu/Cảnh báo", g, 250, 42, 32, 32)
            if t.get("loi"): a, c = t["loi"]; ch = cao(c, "Chữ nhỏ", 260); g = the(o, f"Lời {a}", x + dx, y + dy, 300, 56 + ch); c20(g, a, 20, 26, "Nút chính", 700); S.chu(g, c, "Chữ nhỏ", x=20, y=41, w=262)
            if t.get("dv"): g = the(o, f"Dịch vụ dock {i + 1}", x + vx, y + vy, 280, 80); c20(g, "Tàu nhờ sửa", 20, 26, dam=700); c20(g, "+20 Tally", 110, 26, w=150, can="right"); c20(g, "Được mời", 20, 54, "Chữ sáng phụ")
        if viec:      # UI-46: thẻ cạnh thiết bị
            a, cho_, ti, ghi = viec; x, y = at(*cho_); x, y = {MAT: (x - .6 * U - 296, y - 78), THAI: (x + .9 * U, y)}.get(cho_, (x - U - 296, y - 60)); g = the(o, f"Việc: {a}", x, y, 280, 120); c20(g, a, 20, 25, dam=700); [K("node.create", type="rectangle", x=20, y=42, width=max(1, w), height=12, parent=g, name=n, select=False, props=dict(fill={"$var": m})) for n, w, m in (("Rãnh", 240, "Viền"), ("Tiến độ", 240 * ti, "Nút chính"))]; c20(g, "Giữ", 20, 73); phim(g, 28 + rong("Giữ", "Chữ nhỏ"), 73); c20(g, ghi, 20, 99, "Chữ sáng phụ")
        if nguoi: mx, my = at(*nguoi[0][1:]); dy = at(*nguoi[0][1:], 1)[1] - .3 * U - 36 - (62 if tay else 0)
        if nhac: w = rong(nhac, "Tiêu đề khối", 700) * 24 / 26 + 84; g = the(o, "Lời nhắc trên đầu", mx - w / 2, dy - 22, w, 48); phim(g, 18, 24); q = c20(g, nhac, 58, 24, dam=700, co="Chữ"); K("node.set", ids=[q], fontSize=24)
        # HUD mép màn: .ui-tam
        h = khung(K, f, "HUD", 0, 0, 1920, 1080)
        def tam(ten, w, hh, x=None, phai=None, y=None, duoi=None): x = x if x is not None else phai - w; y = y if y is not None else duoi - hh; g = khung(K, h, ten, x, y, w, hh); S.ban("Khung phụ nhỏ", g, 0, 0, w, hh, "Khung"); return g
        def dong_so(ten, chinh, mau, them, w0, phai):
            """Một hàng cao 56: số chính nằm bên phải, chữ thêm nối sang trái nên ô nới sang trái."""
            so_ = rong(chinh, "Tên khung", 700) + 6; w = max(w0, so_ + sum(rong(c, k) + 30 for c, _, k in them) + 54); g = tam(ten, w, 56, phai=phai, y=54); x = w - 26 - so_ if them or w > w0 else (w - so_) / 2; S.chu(g, chinh, "Tên khung", mau, x=x, y=7, w=so_, can="right" if them else "center", fontWeight=700, lineHeight="140%")
            for c, m, k in them: x -= rong(c, k) + 30; S.chu(g, c, k, m, x=x + 6, y=12.6)
        dong_so("Giờ còn lại", gio, "Nguy" if gap else "Chữ sáng", [("Ngừng nhận tàu", "Chữ sáng", "Chữ")] if gap else [], 240, 1080); dong_so("Tally phiên", f"Tally {tally}", "Chữ sáng", [(c, m, k) for c, m, k in ((cong, "Đủ", "Chữ đậm"), (cho, "Cảnh báo", "Chữ vừa")) if c], 0, 1824)
        # bảng máy, ngoài sàn
        ds = [None] + ([] if huong_dan else [("Nhiệt", nhiet[1], 60), ("Chất thải", thai[1], 70)]) + ["cho"]; hb = 28 + 29.5 * len(ds); g = tam("Bảng máy", 314, hb, x=286, duoi=1026); mt = "Nguy" if xau else "Cảnh báo" if "nóng" in may else "Chữ sáng"
        for i, d in enumerate(ds):
            y = 14 + 29.5 * (i + .5)
            if d is None: c20(g, "Fabricator", 14, y, dam=700); c20(g, may, 112, y, mt, 500, w=188, can="right")
            elif d == "cho": c20(g, "Chờ chế", 14, y, "Chữ sáng phụ"); [S.ban(f"Icon/{q}", g, 118 + 34 * j, y - 15, 30, 30, f"Chờ chế: {q}") for j, q in enumerate(hang_)] or c20(g, "Không có", 128, y, "Chữ sáng phụ", w=172, can="right")
            else: t, v, ng = d; m = "Nguy" if v >= 100 else "Cảnh báo" if v >= ng else "Chữ sáng"; c20(g, t, 14, y, "Chữ sáng phụ"); [K("node.create", type="rectangle", x=118, y=y - 6, width=max(1, w), height=12, parent=g, name=f"{n} {t.lower()}", select=False, props=dict(fill={"$var": c}, cornerRadius=3)) for n, w, c in (("Rãnh", 84, "Viền"), ("Mức", .84 * v, m))]; c20(g, f"{v}/100", 206, y, m, w=94, can="right")
        w = 166; g = tam("Menu còn lại", w, 32 + 56 * len(menu), x=96, duoi=1026)
        for i, (t, n, het) in enumerate(menu): q = khung(K, g, f"Còn lại: {t}", 16, 16 + 56 * i, w - 34, 56, opacity=.5 if het else 1); S.ban(f"Icon/{t}", q, 0, 7, 42, 42, "Icon"); S.chu(q, n, "Tiêu đề khối", x=0, y=12, w=w - 34, can="right", fontWeight=700)
        if goi: w = rong(goi, "Tiêu đề khối") + 60; assert w <= 800, goi; g = tam("Dòng gợi ý", w, 56, x=960 - w / 2, duoi=1026); S.chu(g, goi, "Tiêu đề khối", x=20, y=10, w=w - 40, can="center", lineHeight="140%")
        return f
    def cung(cha, x, y, r, phan, mau, day):
        """Cung tiến độ từ đỉnh theo chiều kim đồng hồ, tâm (x, y) trong khung cha."""
        a = 2 * np.pi * min(phan, .999); X, Y = r + r * np.sin(a), r - r * np.cos(a); x0 = 0 if phan > .75 else min(r, X) if phan <= .5 else r - r * np.sin(a - np.pi) if phan < .75 else 0; S.net(cha, f"M{r - x0:.1f} 0 A{r} {r} 0 {int(phan > .5)} 1 {X - x0:.1f} {Y:.1f}", "Tiến độ", mau, day, x - r + x0, y - r)
    def bao_cao(ten, tong, vi, trai, phai, cham, ve_kho):
        f = S.man("UI-43", ten, "cang", True); S.dau(f, "Báo cáo phiên"); p, y = S.panel(f, "Kiếm được", 58, 886, trang=True, tieu="Kiếm được"); S.chu(p, f"{tong} Tally", "Số chính", "Chữ mực", x=26, y=y); S.chu(p, f"Ví: {vi} Tally", "Chữ", "Chữ mực phụ", x=26, y=y + 74); y += 115
        for a, b in trai: y = S.dong_trang(p, y, 834, a, b)
        p, y = S.panel(f, "Mất", 976, 886, tieu="Mất"); phai or S.chu(p, "Không phí gì", x=26, y=y)
        for a, b, ic in phai: y = S.dong(p, y, 834, a, b, "Thiếu", a if ic else None)
        if cham: S.chu(p, cham, "Chữ", "Chữ sáng phụ", x=26, y=y); y += 41
        if ve_kho: S.chu(p, "Thành phẩm về kho", "Chữ đậm", x=26, y=y + 8); y += 49
        for a, b in ve_kho: y = S.dong(p, y, 834, a, b, icon=a)
        S.chan(f, "Tiếp tục", "Enter")
        return f
    return SimpleNamespace(ban_hang=ban_hang, cang=cang, bao_cao=bao_cao)
def dung(vao, ra):
    K = Kich(); M = json.loads((TAM / "ma.json").read_text("utf8")); K("page.add", "p4", name=TEN); K("page.select", id={"$ref": "p4"}); K("page.setBackground", color="#2B2A44"); S = Man(K, M); q = khoi(S); ban_hang, cang, bao_cao = q.ban_hang, q.cang, q.bao_cao
    # ---------------------------------------------------------------- UI-14
    LD = [("Hàng phế liệu", "tối đa 25", "35 Tally", 1), ("Hàng quặng", "tối đa 9", "45 Tally", 1), ("Hàng cáp", "tối đa 6", "30 Tally", 0), ("Hàng băng", "tối đa 4", "40 Tally", 0), ("Hàng nước tinh khiết", "tối đa 2", "50 Tally", 0)]
    ban_hang("Chuẩn bị bán, đã chọn", LD, [("Hàng phế liệu", 0, 8, 25), ("Hàng quặng", 0, 2, 9)], "Menu 2/4 loại", [("Mảnh vỏ Cradle", "x20"), ("Quặng sắt thiên thạch", "x4")], ["Nạp 7 suất mới", "Dùng 3 có sẵn", "Doanh thu tối đa 370 Tally, chưa tính tip"])
    ban_hang("Chuẩn bị bán, thiếu nguyên liệu", [(a, b, c, i < 4) for i, (a, b, c, _) in enumerate(LD)], [("Hàng phế liệu", 0, 8, 25), ("Hàng quặng", 0, 9, 9), ("Hàng cáp", 0, 2, 6), ("Hàng băng", 0, 1, 4)], "Menu 4/4 loại", [], ["Doanh thu tối đa 785 Tally, chưa tính tip"], "Thiếu nguyên liệu", "Menu đầy: bỏ bớt một loại để thêm loại khác", [("Quặng sắt thiên thạch", "thiếu 4")])
    ban_hang("Chuẩn bị bán, kho không làm được gì", [], [], "Menu 0/4 loại", [], [], "Chưa chọn món nào")
    # ---------------------------------------------------------------- UI-40, UI-46
    P, Q, B, C = HANG["phe"], HANG["quang"], HANG["bang"], HANG["cap"]
    cang("UI-40", "HUD cảng, chờ tàu", "Còn 4:58", 0, [(P, "10/10", 0), (Q, "2/2", 0)], goi="Chờ tàu đầu tiên", nguoi=[("viet", -1.6, 0)])
    cang("UI-40", "HUD cảng, đang bán", "Còn 3:12", 175, [(P, "6/10", 0), (Q, "1/2", 0), (B, "Hết", 1)], tau=[dict(dock=0, ten="Loose Bolt", don=(P, 42, "Trên 50%"), dv=1), dict(dock=1, ten="Tàu vội", don=(Q, 18, "50%"))], cong="+35 Tally", may="Đang chế", dang=(Q, .4), hang_=(P,), nhiet=("Nhiệt", 35), thai=("Chất thải", 40), quay=(None, P, None), tay=P, nguoi=[("viet", .9, -.9)])
    cang("UI-40", "HUD cảng, máy kẹt cuối phiên", "Còn 0:08", 1284, [(P, "2/20", 0), (Q, "4/9", 0), (C, "Hết", 1), (B, "1/4", 0)], tau=[dict(dock=0, ten="Loose Bolt", don=(P, 6, "25%")), dict(dock=1, ten="Tàu vội", don=(Q, 14, "50%")), dict(dock=2, ten="Tàu vội", don=(B, 21, "50%"))], goi="Khay chất thải đầy: tới khay, giữ E để nén", gap=1, cho="Tàu chờ ngoài: 3", may="Máy kẹt, cần nén", hang_=(P, Q, B), nhiet=("Nhiệt cao", 88), thai=("Chất thải đầy", 100), nguoi=[("viet", -1.4, -.6)])
    cang("UI-40", "HUD cảng, co-op 2 người", "Còn 2:40", 240, [(P, "5/10", 0), (Q, "1/2", 0)], tau=[dict(dock=1, ten="Tàu vội", don=(Q, 33, "Trên 50%")), dict(dock=2, ten="Tàu vội", don=(P, 25, "Trên 50%"))], may="Đang chế", dang=(P, .7), nhiet=("Nhiệt", 35), thai=("Chất thải", 40), quay=(P, None, None), nguoi=[("viet", -2.2, 1.2), ("niamh", 1.6, -1.2)], nhac="Lấy Hàng phế liệu", vong_=QUAY[0])
    cang("UI-46", "Tương tác tại chỗ, giữ E nén chất thải", "Còn 1:45", 520, [(P, "3/10", 0), (Q, "1/2", 0)], tau=[dict(dock=0, ten="Loose Bolt", don=(P, 17, "50%"))], may="Máy kẹt, cần nén", hang_=(P,), nhiet=("Nhiệt", 35), thai=("Chất thải đầy", 100), nguoi=[("viet", -4.5, -2.5)], viec=("Nén chất thải", THAI, .45, "Thả ra là làm lại"), giu=.45, vong_=THAI, ket=2)
    cang("UI-46", "Tương tác tại chỗ, giao đơn đầu", "Còn 3:50", 35, [(P, "Hết", 1)], tau=[dict(dock=0, ten="Loose Bolt", loi=("Tikko", "Tikko biết chỗ có lõi to. Xong phiên Tikko kể!"))], goi="Xong đơn đầu tiên", cong="+35 Tally", huong_dan=True, nguoi=[("viet", 2.2, 2.0)])
    # ---------------------------------------------------------------- UI-43
    for b in (("Báo cáo phiên", 754, 1174, [("Đơn giao được", "14/19"), ("Doanh thu sản phẩm", "620 Tally"), ("Tip", "74 Tally"), ("Dịch vụ", "60 Tally"), ("Uy tín", "+16 (đang có 86)"), ("Cảng", "Hạng 2, cao nhất 2")], [("Tàu bỏ đi", "5", None), ("Quặng sắt thiên thạch", "x12", 1), ("Mảnh vỏ Cradle", "x8", 1)], "Chậm nhất ở: Máy dừng vì khay chất thải đầy 41 giây", [("Hàng quặng", "x2"), ("Hàng phế liệu", "x1")]), ("Báo cáo phiên, không bán được gì", 0, 420, [("Đơn giao được", "0/0"), ("Uy tín", "+0 (đang có 0)"), ("Cảng", "Hạng 1, cao nhất 1")], [], None, [])): bao_cao(*b)
    R_ = K.chay(ra, vao); return {t: R_[f"man{i}"] for i, t in enumerate(S.ds)}
if __name__ == "__main__":
    m = dung(TAM / "v2-t3.figcraft", TAM / "v2-t4.figcraft"); (TAM / "man4.json").write_text(json.dumps(m, ensure_ascii=False), "utf8"); print(len(m), "màn"); xuat(m, TAM / "v2-t4.figcraft", TEN, sys.argv[1:])
