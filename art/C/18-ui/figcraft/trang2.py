"""ART-65, trang 2: các màn ngoài không gian. Chạy sau trang0.py và nen_man.py. python -B -X utf8 trang2.py [mã màn để chỉ xuất lại ảnh]"""
from fig import *
from trang0 import ve
from types import SimpleNamespace
M = json.loads((TAM / "ma.json").read_text("utf8")) if (TAM / "ma.json").exists() else {}; NEN = D / "nen"; ds_man = []
def khoi(K, M):
    """Hàm dựng HUD và cảnh ngoài không gian, dùng lại ở trang 6."""
    icon = lambda t: M[f"Icon/{t}"]
    def nguoi(f, ai, x, y, vong=True):
        """Người bay, chân ở (x, y), vòng màu slot."""
        g = khung(K, f, "Việt" if ai == "viet" else "Niamh", x - 60, y - 100, 120, 130); w, h = Image.open(NEN / f"{ai}.png").size
        if vong: K("node.create", type="ellipse", x=27, y=77, width=66, height=46, parent=g, name="Vòng slot", select=False, props=dict(fill="none", stroke={"$var": "Slot Việt" if ai == "viet" else "Slot Niamh"}, strokeWeight=3))
        anh(K, g, NEN / f"{ai}.png", "Hình người", 60 - w / 4, 104 - h / 2, w / 2, h / 2); return g
    def cum(f, ten, x, y, w, h, huong="vertical", chinh="min", phu="center", gap=12): return hang(K, khung(K, f, ten, x, y, w, h), huong, gap, 0, chinh, phu, sizingH="fixed", sizingV="fixed")
    def the(f, c, tt="Thường", phu=None): return ban(K, M["Thẻ HUD"], f, 0, 0, **{"Trạng thái": tt, "Chữ": c, "Hiện dòng phụ": bool(phu)} | ({"Dòng phụ": phu} if phu else {}))
    DO = [("Plasma Tether", None), ("Mining Drill", None), ("Stasis Gun", "4"), (None, None)]
    def hud(f, oxy=287, tong=330, bao=None, kg="6,4", cargo="Gọn", cam=0, ten_o=False, mt="cờ", ai="Việt", khu=None, nhat=(), dan=None, dong_doi=None, binh=None, khoa=False, map_=True, do=None):
        """Lớp HUD theo hud.mjs và kieu.mjs."""
        h = khung(K, f, "HUD", 0, 0, 1920, 1080); n = int(np.ceil(oxy / tong * 20)); cot = {20: "100%", 18: "90%", 15: "75%", 13: "65%", 10: "50%", 5: "25%", 2: "10%", 1: "5%", 0: "Cạn"}[n]; muc = "Nguy" if n <= 2 else "Thấp" if n <= 5 else "Một nửa" if n <= 10 else "Đủ"      # mỗi vạch 5%
        if muc == "Nguy": anh(K, h, NEN / "vien-nguy.png", "Viền nguy", locked=True)
        if muc == "Thấp": [K("node.create", type="vector", path=P, parent=h, name=f"Góc cảnh báo {i + 1}", select=False, props=dict(fill="none", stroke={"$var": "Cảnh báo"}, strokeWeight=10, dashes=[30, 20])) for i, P in enumerate(("M19 190 L19 19 L330 19", "M1590 19 L1901 19 L1901 190", "M1901 890 L1901 1061 L1590 1061", "M330 1061 L19 1061 L19 890"))]
        ban(K, M["Nền số"], h, 184, 866); ban(K, M["Cột Oxy"], h, 96, 660, Mức=cot); ban(K, M["Số Oxy"], h, 208, 958, **{"Trạng thái": "Nguy" if muc == "Nguy" else "Thường", "Số": str(oxy), "Tổng": f"/{tong}"}); ban(K, M["Cargo HUD"], h, 208, 918 if cargo == "Gọn" else 883, **{"Trạng thái": cargo, "Kg": kg})
        if bao or muc == "Một nửa" or binh:
            c = cum(h, "Báo Oxy", 96, 480, 400, 156, chinh="max", phu="min")
            if binh: ban(K, M["Bình Oxy HUD"], c, 0, 0, **{"Chữ": binh[0], "Dòng phụ": binh[1]})
            if bao: ban(K, M["Cảnh báo Oxy"], c, 0, 0, Mức=bao)
            if muc == "Một nửa": ban(K, M["Dấu/Cảnh báo"], c, 0, 0)
        o = khung(K, h, "Toolbelt", 756 if khoa else 748, 890, 424, 136); x = 0
        for i, (t, n) in enumerate(do or DO): co = 112 if i == cam and t else 96; tt = "Khóa" if khoa else "Trống" if not t else "Đang cầm" if i == cam else "Thường"; co = 96 if khoa else co; ban(K, M["Ô dụng cụ"], o, x, 16 if co == 112 else 40, **{"Trạng thái": tt, "Phím": str(i + 1), "Hiện đạn": bool(n) and not khoa} | ({"Đạn": n} if n else {}) | ({"Icon": icon(t)} if t else {})); x += co + 8
        if ten_o: chu(K, cum(h, "Tên trang bị", 660, 852, 600, 36), (do or DO)[cam][0], "Chữ vừa", ten="Tên trang bị")
        if map_: ban(K, M["Khung Minimap"], h, 1522, 46, Mình=M[f"Slot/{ai}"])
        p = cum(h, "Cột phải", 1344, 282, 480, 160, phu="max", gap=8)
        if mt == "cờ": c = hang(K, khung(K, p, "Mục tiêu thu gọn", w=72, h=55), pad=10, chinh="center", sizingH="fixed", sizingV="fixed"); chin_manh(K, c, "khung-phu-nho", 72, 55, "Khung navy", "#1B2050"); K("node.create", type="vector", path="M2 0 L2 28 M2 2 L22 7 L2 14", parent=c, name="Cờ", select=False, props=dict(fill="none", stroke={"$var": "Cảnh báo"}, strokeWeight=3))
        elif mt: the(p, f"Mục tiêu: {mt[1]}", "Căn phải", mt[0])
        if khu: the(cum(h, "Tên khu", 660, 54, 600, 60), khu)
        if nhat: c = cum(h, "Thông báo nhặt", 1264, 640, 560, 240, chinh="max", phu="max"); [ban(K, M["Thẻ nhặt"], c, 0, 0, Icon=icon(t), Chữ=s) for t, s in nhat]
        if dan: chi_dan(h, *dan)
        if dong_doi: ban(K, M["Đồng đội"], h, 58, 200, **{"Tình trạng": dong_doi[0], "Tên": dong_doi[1], "Slot": M[f"Slot/{dong_doi[1]}"], "Trạng thái": dong_doi[2]})
        return h
    def vong(f, x, y, r, phan, m="Chữ sáng", dut=None, day=10):
        """Vòng tiến độ nét liền, đầy theo chiều kim đồng hồ từ đỉnh, trên rãnh tối."""
        g = khung(K, f, "Vòng tiến độ", x - r - 8, y - r - 8, 2 * r + 16, 2 * r + 16); c = r + 8; K("node.create", type="ellipse", x=8, y=8, width=2 * r, height=2 * r, parent=g, name="Rãnh", select=False, props=dict(fill="none", stroke="#0C0F2CB3", strokeWeight=day + 4, strokeAlign="center")); a = 2 * np.pi * phan; P = f"M{c} {c - r} A{r} {r} 0 {int(phan > .5)} 1 {c + r * np.sin(a):.1f} {c - r * np.cos(a):.1f}"
        [K("node.create", type="vector", path=P, parent=g, name=t, select=False, props=dict(fill="none", stroke=s, strokeWeight=w) | (dict(dashes=dut) if dut else {})) for t, s, w in (("Viền tối", {"$var": "Chữ mực"}, day + 4), ("Tiến độ", {"$var": m}, day))]; return g

    def chi_dan(f, truoc=None, phim=None, sau=None, y=782, canh=False):
        """Thanh chỉ dẫn. y: 782 khi bay, 890 ở cảng, 998 ở trạm và trong màn (kieu.mjs .ui-chi-dan)."""
        return ban(K, M["Thanh chỉ dẫn"], cum(f, "Lời nhắc", 360, y, 1200, 62, "horizontal", "center"), 0, 0, **{"Trạng thái": "Cảnh báo" if canh else "Thường", "Hiện chữ trước": bool(truoc), "Hiện phím": bool(phim), "Hiện chữ": bool(sau)} | ({"Chữ trước": truoc} if truoc else {}) | ({"Phím": phim} if phim else {}) | ({"Chữ": sau} if sau else {}))
    return SimpleNamespace(nguoi=nguoi, cum=cum, the=the, hud=hud, vong=vong, chi_dan=chi_dan)
def dung(vao, ra):
    K = Kich(); K("page.add", "p2", name="2. Ngoài không gian"); K("page.select", id={"$ref": "p2"}); K("page.setBackground", color="#2B2A44"); ds_man.clear()
    icon = lambda t: M[f"Icon/{t}"]
    def man(ma, ten, canh=None, nen="Nền màn"):
        """Một khung màn 1920x1080, tên theo mã. canh: lớp cảnh khóa ở dưới cùng."""
        i = len(ds_man); x, y = i % 3 * 2080, i // 3 * 1260; f = khung(K, None, f"{ma} {ten}", x, y, 1920, 1080, ma=f"man{i}", clip=True, fill={"$var": nen}); ds_man.append(f"{ma} {ten}"); K("node.create", type="text", text=f"{ma} {ten}", x=x, y=y - 64, name=f"Nhãn {ma}", select=False, props=dict(fontFamily="Montserrat", fontWeight=600, fontSize=32, fill="#EAF1FF"))
        if canh: anh(K, f, NEN / f"{canh}.webp", "Cảnh", 0, 0, 1920, 1080, "fill", locked=True)
        if canh == "ngoai" and ma in ("UI-30", "UI-31", "UI-34", "UI-37"): [anh(K, f, ANH / f"tam-concept/B/{t}.webp", n, a - c / 2, b - c / 2, c, c) for t, n, a, b, c in (("SLV-101", "Vật nhặt: mảnh vỏ", 1120, 610, 74), ("SLV-102", "Vật nhặt: quặng", 860, 730, 84))]
        return f
    q = khoi(K, M); nguoi, cum, the, hud, vong = q.nguoi, q.cum, q.the, q.hud, q.vong
    # ---------------------------------------------------------------- UI-30
    f = man("UI-30", "HUD, bình thường", "ngoai"); nguoi(f, "viet", 960, 540); hud(f, ten_o=True, mt=("Ngày 2, sáng", "Sửa Khoang neo"), khu="Vành đai ngoài, khu Gần", cargo="Mở", kg="18,4", nhat=(("Mảnh vỏ Cradle", "+3 Mảnh vỏ Cradle (1,5 kg)"), ("Dây cáp đứt", "+2 Dây cáp đứt (0,8 kg)")))
    f = man("UI-30", "HUD, Oxy thấp", "ngoai"); nguoi(f, "viet", 960, 540); hud(f, 82, bao="Oxy thấp", binh=("Bình x2 (giữ G)", "Còn hồi được 82 Oxy"))
    f = man("UI-30", "HUD, Oxy nguy", "ngoai"); nguoi(f, "viet", 960, 540); hud(f, 21, bao="Sắp hết Oxy")
    f = man("UI-30", "HUD, đang bắt", "ngoai"); K("node.create", type="vector", path="M985 512 Q1060 400 1160 400", parent=f, name="Tia Tether", select=False, props=dict(fill="none", stroke={"$var": "Oxy"}, strokeWeight=5)); nguoi(f, "viet", 960, 540); anh(K, f, ANH / "tam-concept/B/LIV-112.webp", "Skitter Ray", 1125, 335, 130, 130); vong(f, 1190, 400, 82, .65); hud(f, 212, cargo="Gọn"); the(cum(f, "Chữ trạng thái", 1040, 240, 300, 56), "Đang bắt")
    f = man("UI-30", "HUD, Cargo đầy", "ngoai"); nguoi(f, "viet", 1130, 700); anh(K, f, ANH / "ENV-26_on_a.webp", "Recall Beacon", 1000, 560, *(round(c * 83 / 216) for c in Image.open(ANH / "ENV-26_on_a.webp").size)); hud(f, 160, kg="30", cargo="Đầy", dan=("Giữ", "F", "ở Beacon để về")); the(cum(f, "Chữ trên vật", 1060, 540, 240, 56), "Đầy kg", "Chú ý")
    f = man("UI-30", "HUD, gặp trùm", "trum"); nguoi(f, "viet", 760, 800); hud(f, 246, kg="11,2")
    f = man("UI-30", "HUD, co-op 2 người", "ngoai"); nguoi(f, "viet", 960, 540); nguoi(f, "niamh", 720, 640); hud(f, 246, kg="11,2", dong_doi=("Thường", "Niamh", "61%"))
    # ---------------------------------------------------------------- UI-31
    def cargo(f, con, kg, muc, mon, chon=None, khoa=None):
        p = khung(K, f, "Panel Cargo", 1204, 96, 620, 888); ban(K, M["Khung phụ"], p, 0, 0, 620, 888, "Khung"); chu(K, p, "Cargo", "Tên khung", x=34, y=34); ban(K, M["Nút phụ"], p, 406, 26, 180, 56, "Nút Đóng", **{"Chữ": "Đóng", "Phím": "Tab", "Hiện phím": True})
        if muc == "Đầy": ban(K, M["Dấu/Cảnh báo"], p, 34, 106, 40, 40)
        chu(K, p, con, "Số chính", ten="Số chính", x=86 if muc == "Đầy" else 34, y=93); chu(K, p, f"{kg}/30 kg", "Chữ", ten="Kg trên thanh", x=330, y=167, w=256, can="right"); ban(K, M["Thanh kg"], p, 34, 202, 552, 32, "Thanh kg", Mức=muc or "Rỗng")
        if not mon: ds = hang(K, khung(K, p, "Danh sách", 34, 260, 552, 588), "vertical", 0, [48, 0, 0, 0], phu="center", sizingH="fixed", sizingV="fixed"); K("node.set", ids=[ds], gap=20); ban(K, M["Dấu/Túi"], ds, 0, 0, 120, 120, "Hình túi rỗng"); chu(K, ds, "Túi trống", "Chữ", "Chữ sáng phụ"); return
        cao = 445 if chon[2] == 2 else 477; ds = hang(K, khung(K, p, "Danh sách, cuộn", 34, 260, 552, 82 * len(mon) - 10), "vertical", 10, 0, sizingH="fixed", sizingV="fixed")
        cua = khung(K, p, "Cửa sổ danh sách", 20, 246, 580, cao + 14, clip=True); K("node.reparent", ids=[ds], parent=cua); K("node.set", ids=[ds], x=14, y=14)
        for i, (t, s, k, phu, ghim, tt) in enumerate(mon): ban(K, M["Dòng"], ds, 0, 0, 552, 72, **{"Trạng thái": tt, "Icon": icon(t), "Tên": t.replace(" chết", ""), "Số": s, "Kg": k, "Hiện dòng phụ": bool(phu), "Ghim": ghim} | ({"Dòng phụ": phu} if phu else {}))
        if 82 * len(mon) - 10 > cao: ban(K, M["Rãnh cuộn"], p, 596, 260, 16, cao); ban(K, M["Tay cuộn"], p, 596, 260, 16, cao * .8)
        day_ = hang(K, khung(K, p, "Món đang chọn", 34, 640, 552, 222), "vertical", 16, 0, "max", "min", sizingH="fixed", sizingV="fixed"); K("node.create", type="vector", path="M0 0 L552 0", parent=day_, name="Đường may ngăn", select=False, props=dict(fill="none", stroke={"$var": "Viền"}, strokeWeight=2, dashes=[8, 6]))
        d = hang(K, khung(K, day_, "Tên, số lượng, nút", w=552, h=100), gap=16, sizingH="fill", sizingV="hug"); c = hang(K, khung(K, d, "Tên món", w=180, h=90), "vertical", phu="min", sizingH="fill", sizingV="hug"); chu(K, c, chon[0], "Tiêu đề khối", sizingH="fill"); chu(K, c, chon[1], "Chữ", "Chữ sáng phụ", sizingH="fill"); q = hang(K, khung(K, d, "Chỉnh số", w=192, h=56), gap=8, sizingH="hug", sizingV="hug"); ban(K, M["Nút trừ"], q, 0, 0, **{"Trạng thái": "Khóa"}); chu(K, q, "1", "Chữ đậm", w=64, can="center"); ban(K, M["Nút cộng"], q, 0, 0); ban(K, M["Nút chính"], d, 0, 0, 145, 56, "Nút Thả", **{"Trạng thái": "Khóa" if khoa else "Thường", "Chữ": "Thả", "Phím": "R", "Hiện phím": True})
    f = man("UI-31", "Cargo, có đồ", "ngoai"); nguoi(f, "viet", 960, 540); hud(f, 212, kg="16,8", cargo="Mở", map_=False, mt=None)
    cargo(f, "Còn 13,2 kg", "16,8", "Vừa", [("Skitter Ray chết", "x1", "1,8 kg", "✕ Chết", False, "Thường"), ("Quặng sắt thiên thạch", "x4", "4,8 kg", None, False, "Chọn"), ("Băng nước đục", "x3", "3 kg", None, False, "Thường"), ("Đồ Trái Đất vụn", "x4", "2 kg", None, False, "Thường"), ("Mảnh vỏ Cradle", "8/14", "4 kg", "Đang cần", True, "Thường"), ("Dây cáp đứt", "3/6", "1,2 kg", "Đang cần", True, "Thường")], ("Quặng sắt thiên thạch", "Thả xong còn 14,4 kg trống", 2))
    f = man("UI-31", "Cargo, trống", "ngoai"); nguoi(f, "viet", 960, 540); hud(f, 318, kg="0", map_=False, mt=None); cargo(f, "Còn 30 kg", "0", None, [])
    f = man("UI-31", "Cargo, đầy", "ngoai"); nguoi(f, "viet", 960, 540); hud(f, 160, kg="30", cargo="Đầy", map_=False, mt=None)
    cargo(f, "Đầy", "30", "Đầy", [("Quặng sắt thiên thạch", "x12", "14,4 kg", None, False, "Thường"), ("Băng nước đục", "x5", "5 kg", None, False, "Chọn"), ("Driftmoth", "x1", "1,2 kg", "Sống 3 sao", False, "Thường"), ("Mảnh vỏ Cradle", "14/14", "7 kg", "Đang cần", True, "Thường"), ("Dây cáp đứt", "6/6", "2,4 kg", "Đang cần", True, "Thường")], ("Băng nước đục", "Thả xong còn 1 kg trống", 1))
    # ---------------------------------------------------------------- UI-33
    V = json.loads((UI / "tranh/map-vung.json").read_text("utf8")); c = V["u_sang_px"]; px = lambda x, z: ((c["a"] * x + c["c"] * z + c["e"]) / 2, (c["b"] * x + c["d"] * z + c["f"]) / 2)
    TA = {v["ten_en"]: v["mo_ta"] for v in json.loads((GOC / "projects/game-moi/ban-giao/art/map-dang-a-ten.json").read_text("utf8"))}
    def ban_do(f, suong, vung, dau_, oxy, minh, giai, dung_):
        chu(K, f, "Bản đồ", "Tên màn", x=58, y=38); ban(K, M["Phím"], f, 300, 45, Phím="M"); chu(K, f, "Đóng. Thời gian vẫn chạy", "Chữ", "Chữ sáng phụ", x=346, y=49); ban(K, M["Số Oxy"], f, 1562, 30, Số=str(oxy), Tổng="/330")
        t = khung(K, f, "Khung bản đồ", 58, 112, 1464, 910, clip=True); anh(K, t, NEN / "map.webp", "Tranh map", locked=True); anh(K, t, NEN / f"{suong}.webp", "Sương che chỗ chưa tới", locked=True)
        for v in V["vung"]: K("node.create", type="vector", path=" ".join("M" + " L".join(f"{a / 2:.1f} {b / 2:.1f}" for a, b in w) + " Z" for w in v["vong"]), parent=t, name=f"Viền {v['ten_en']}", select=False, props=dict(fill="none", stroke={"$var": "Chữ sáng phụ"}, strokeWeight=2, dashes=[8, 8], opacity=.45))
        for v in V["vung"]:
            if v["ten_en"] in vung: chu(K, t, v["ten_en"], "Tiêu đề khối", x=v["tam"][0] / 2 - 180, y=v["tam"][1] / 2 - 18 - 44 * (v["ten_en"] == dung_), w=360, can="center")
            if v["ten_en"] == dung_: chu(K, t, TA[dung_], "Chữ nhỏ", ten=f"Câu tả {dung_}", x=v["tam"][0] / 2 - 180, y=v["tam"][1] / 2 - 28, w=360, can="center")
        for ten, x, y in dau_: w = 48; ban(K, M[f"Dấu/{ten}"], t, x - w / 2, y - w / 2, w, w)
        x, y = minh; ban(K, M["Dấu/Map mình, Việt"], t, x - 32, y - 32); ban(K, M["Dấu/Map hướng"], t, x - 32, y - 32); ban(K, M["Khung tranh"], f, 58, 112, 1464, 910, "Viền khung bản đồ")
        h = 125 + 58 * len(giai); p = khung(K, f, "Chú giải", 1546, 184, 316, h); ban(K, M["Khung phụ"], p, 0, 0, 316, h, "Khung"); chu(K, p, "Chú giải", "Tên khung", x=26, y=26); [(ban(K, M[f"Dấu/{d}"], p, 26, 97 + 58 * i, 44, 44) if d else K("node.create", type="vector", path="M0 0 L44 0 M0 12 L44 12", x=26, y=113 + 58 * i, parent=p, name="Dải phao", select=False, props=dict(fill="none", stroke={"$var": "Chữ sáng"}, strokeWeight=3, dashes=[6, 6])), chu(K, p, t_, "Chữ", x=84, y=104 + 58 * i, w=222)) for i, (d, t_) in enumerate(giai)]
    nha, cin = (341, 760), px(100, 56); f = man("UI-33", "World Map, đang bay", nen="Nền màn"); ban_do(f, "suong", ("Mooring Basin", "Cinder Bay", "Wrecker's Reach"), [("Map Station Ember", *nha), ("Map lối vào Cinder", *cin), ("Map Beacon bật", 640, 440), ("Map ngách 1", V["ngach"][0]["tam"][0] / 2, V["ngach"][0]["tam"][1] / 2)], 212, (500, 440), [("Map mình, Việt", "Bạn"), ("Map Station Ember", "Station Ember"), (None, "Recovery Corridor"), ("Map lối vào Cinder", "Lối vào Cinder"), ("Map Beacon bật", "Beacon"), ("Map ngách 1", "Ngách")], "Wrecker's Reach")
    f = man("UI-33", "World Map, chuyến đầu", nen="Nền màn"); ban_do(f, "suong-dau", ("Mooring Basin",), [("Map Station Ember", *nha)], 318, (368, 716), [("Map mình, Việt", "Bạn"), ("Map Station Ember", "Station Ember"), (None, "Recovery Corridor")], "Mooring Basin")
    # ---------------------------------------------------------------- UI-34
    for ten, oxy, so_, tt, phan in (("Ngạt", 0, "0:08", "Tới đồng đội hoặc vùng thoát", .66), ("Ngạt, đang nhận Oxy", 16, "0:08", "Đang nhận Oxy", .66)):
        f = man("UI-34", ten, "ngoai"); nhan = oxy > 0; nguoi(f, "viet", 960, 560); nguoi(f, "niamh", 1060 if nhan else 720, 540 if nhan else 640); K("node.create", type="rectangle", x=0, y=0, width=1920, height=1080, parent=f, name="Viền tối", select=False, props=dict(locked=True, fills=[dict(type="radialGradient", stops=["#12123600", "#121236E6"])]))
        h = hud(f, oxy, khoa=True, mt=None, map_=True, dong_doi=("Còn nửa" if nhan else "Thường", "Niamh", "52%" if nhan else "61%")); g = vong(f, 960, 190, 130, phan, "Chữ sáng" if nhan else "Nguy", day=16); chu(K, f, "Ngạt", "Tiêu đề khối", "Chữ sáng" if nhan else "Nguy", x=860, y=122, w=200, can="center"); chu(K, f, so_, "Số chính", x=830, y=158, w=260, can="center")
        if nhan: K("node.create", type="vector", path="M0 0 L62 0", x=92, y=975, parent=h, name="Mốc thoát ngạt 30/330", select=False, props=dict(fill="none", stroke={"$var": "Cảnh báo"}, strokeWeight=4)); chu(K, h, "30", "Chữ nhỏ đậm", "Cảnh báo", ten="Số mốc thoát ngạt", x=50, y=962, w=36, can="right")
        if nhan: [K("node.create", type="rectangle", x=946 + 18 * i, y=232, width=9, height=28, parent=f, name="Tạm dừng", select=False, props=dict(fill={"$var": "Chữ sáng"}, cornerRadius=2)) for i in (0, 1)]; K("node.create", type="vector", path="M978 505 Q1010 478 1040 492", parent=f, name="Dây chia Oxy", select=False, props=dict(fill="none", stroke={"$var": "Oxy"}, strokeWeight=6))
        the(cum(f, "Chỉ dẫn", 560, 348, 800, 56), tt); c = cum(f, "Đang bị khóa", 1220, 974, 640, 52, "horizontal"); [(lambda q: (chin_manh(K, q, "khung-phu-nho", 180, 52, "Khung navy", "#1B2050"), hang(K, q, gap=10, pad=[8, 20], sizingH="hug", sizingV="fixed"), ban(K, M["Dấu/Khóa"], q, 0, 0, 28, 28), chu(K, q, t, "Chữ", "Chữ sáng phụ")))(khung(K, c, f"{t}, khóa", w=180, h=52)) for t in ("Dash", "Bình Oxy", "Recall Beacon")]
    # ---------------------------------------------------------------- UI-35, UI-36, UI-39: khung màn đầy
    def day(ma, ten, tieu, phu, nut, phim=None, canh="ngoai"):
        f = man(ma, ten, canh); K("node.create", type="rectangle", x=0, y=0, width=1920, height=1080, parent=f, name="Nền che", select=False, props=dict(fill={"$var": "Nền màn"}, opacity=.86, locked=True)); d = hang(K, khung(K, f, "Đầu màn", 58, 32, 1804, 64), gap=32, sizingH="fixed", sizingV="fixed"); chu(K, d, tieu, "Tên màn")
        if phu: chu(K, d, phu, "Chữ", "Chữ sáng phụ")
        q = ban(K, M["Nút lớn"], f, 1444, 968, 418, 80, **{"Chữ": nut, "Hiện phím": bool(phim)} | ({"Phím": phim} if phim else {})); ban(K, M["Focus"], f, 1444, 968, 418, 80); return f
    LOOT = [("Driftmoth", "x1", "1,2 kg", "Chọn", 3), ("Mảnh vỏ Cradle", "x14", "7 kg", "", 0), ("Dây cáp đứt", "x6", "2,4 kg", "", 0), ("Bo mạch cháy", "x1", "0,3 kg", "", 0), ("Quặng sắt thiên thạch", "x3", "3,6 kg", "", 0), ("Skitter Ray chết", "x1", "1,8 kg", "Chết", 0)]
    def luoi(p, w, mon, mat=False):
        cot = 5 if w < 1400 else 7; rong = (w - 52 - 16 * (cot - 1)) / cot
        for i, (t, s, k, tt, sao) in enumerate(mon): q = ban(K, M["Thẻ vật phẩm"], p, 26 + i % cot * (rong + 16), 40 + i // cot * 294, rong, 274, **{"Trạng thái": "Sẽ mất" if mat and tt != "Chọn" else tt if mat else "Chết" if tt == "Chết" else "Thường", "Icon": icon(t), "Tên": t.replace(" chết", ""), "Số": s, "Dòng phụ": k, "Hiện sao": sao > 0, "Hiện chết": mat and tt == "Chết"} | ({"Sao": M[f"Sao/{sao}"]} if sao else {}))
    f = day("UI-35", "Thua chuyến, chọn món giữ", "Chọn 1 món giữ lại", None, "Giữ món này"); p = khung(K, f, "Lưới món", 58, 128, 1354, 808); ban(K, M["Khung phụ"], p, 0, 0, 1354, 808, "Khung"); luoi(p, 1354, LOOT, True); p = khung(K, f, "Giữ lại", 1444, 128, 418, 808); ban(K, M["Khung chính"], p, 0, 0, 418, 808, "Khung"); chu(K, p, "Giữ lại", "Tên khung", "Chữ mực", x=26, y=26); ban(K, icon("Driftmoth"), p, 109, 95, 200, 200, "Món đang chọn"); chu(K, p, "Driftmoth sống 3 sao", "Tên khung", "Chữ mực", ten="Tên món giữ", x=26, y=305, w=366); chu(K, p, "Các món còn lại sẽ mất", "Chữ", "Chữ mực", x=26, y=357, w=366); ban(K, M["Dấu/Đủ"], p, 26, 398); chu(K, p, "Vật nhiệm vụ không mất", "Chữ", "Chữ mực", x=66, y=398, w=326)
    f = day("UI-35", "Thua chuyến, không có đồ", "Chuyến thất bại", None, "Tiếp tục", "Enter"); p = khung(K, f, "Nội dung", 58, 128, 1804, 808); ban(K, M["Khung phụ"], p, 0, 0, 1804, 808, "Khung"); chu(K, p, "Không có gì để mất", "Tên khung", x=402, y=88, w=1000, can="center")
    f = day("UI-36", "Về tới trạm", "Đã về trạm", "Mang về kho: 16,3 kg", "Tiếp tục", "Enter"); p = khung(K, f, "Mang về", 58, 128, 1804, 808); ban(K, M["Khung phụ"], p, 0, 0, 1804, 808, "Khung"); luoi(p, 1804, LOOT); q = hang(K, khung(K, p, "Mục tiêu sửa", 26, 328, 900, 40), gap=12, sizingH="hug", sizingV="hug"); ban(K, M["Dấu/Đủ"], q, 0, 0); chu(K, q, "Khoang neo: 14/14", "Chữ vừa"); chu(K, q, "Sửa được rồi", "Chữ", "Đủ")
    f = day("UI-36", "Về tới trạm, chuyến trống", "Đã về trạm", None, "Tiếp tục", "Enter"); p = khung(K, f, "Mang về", 58, 128, 1804, 808); ban(K, M["Khung phụ"], p, 0, 0, 1804, 808, "Khung"); chu(K, p, "Chuyến trống", "Tên khung", x=402, y=88, w=1000, can="center")
    # ---------------------------------------------------------------- UI-37, UI-39
    f = man("UI-37", "Chờ đồng đội", "ngoai"); nguoi(f, "niamh", 960, 540); ban(K, M["Khung Minimap"], f, 1522, 46, Mình=M["Slot/Niamh"]); ban(K, M["Thẻ tên"], cum(f, "Đang theo dõi", 560, 54, 800, 60), 0, 0, Tên="Đang theo dõi Niamh"); c = cum(f, "Đang chờ", 58, 54, 480, 100, phu="min"); the(c, "Chưa dùng được trạm", phu="Chờ cả nhóm"); ban(K, M["Đồng đội"], f, 58, 200, Tên="Niamh", **{"Trạng thái": "61%"})
    f = day("UI-39", "Tổng kết chuyến", "Tổng kết chuyến", "Ngày 6", "Tiếp tục", "Enter")
    for i, (ai, kq, m, ve_, mat) in enumerate((("Việt", "Thoát", "Chữ sáng", [("Bo mạch cháy", "x1", "0,3 kg"), ("Mảnh vỏ Cradle", "x4", "2 kg"), ("Dây cáp đứt", "x2", "0,8 kg"), ("Driftmoth", "x1", "1,2 kg")], []), ("Niamh", "Thất bại", "Nguy", [("Quặng sắt thiên thạch", "x1", "1,2 kg")], [("Băng nước đục", "x3", "3 kg"), ("Driftmoth", "x2", "2,4 kg")]))):
        p = khung(K, f, f"Kết quả {ai}", 58 + 918 * i, 128, 886, 740); ban(K, M["Khung phụ"], p, 0, 0, 886, 740, "Khung"); ban(K, M[f"Slot/{ai}"], p, 32, 34); chu(K, p, ai, "Tên khung", x=86, y=34); chu(K, p, kq, "Tên màn", m, x=554, y=28, w=300, can="right"); chu(K, p, "Mang về", "Chữ", "Chữ sáng phụ", x=32, y=100); y = 140
        for t, s, k in ve_: ban(K, M["Dòng"], p, 32, y, 822, 72, Icon=icon(t), Tên=t, Số=s, Kg=k); y += 82
        if mat: ban(K, M["Dấu/Thiếu, khung navy"], p, 32, y + 14); chu(K, p, "Mất", "Chữ vừa", "Nguy", x=74, y=y + 14); y += 58
        for t, s, k in mat: ban(K, M["Dòng"], p, 32, y, 822, 72, **{"Trạng thái": "Hết", "Icon": icon(t), "Tên": t, "Số": s, "Kg": k}); y += 82
    ban(K, M["Dấu/Đủ"], f, 58, 988); chu(K, f, "Đã vào kho chung", "Chữ vừa", x=100, y=988)
    R_ = K.chay(ra, vao); return {t: R_[f"man{i}"] for i, t in enumerate(ds_man)}
if __name__ == "__main__":
    import shutil
    chon = sys.argv[1:]; m = dung(TAM / "v2.figcraft", TAM / "v2-t2.figcraft"); (TAM / "man2.json").write_text(json.dumps(m, ensure_ascii=False), "utf8"); print(len(m), "màn"); (TAM / "man").mkdir(exist_ok=True)
    for t, i in m.items():      # từng màn một, máy đang thiếu bộ nhớ
        if not chon or any(c in t for c in chon): ve(TAM / "v2-t2.figcraft", TAM / f"man/{i}.png", str(i), "2. Ngoài không gian"); shutil.copy(TAM / f"man/{i}.png", TAM / ("man/" + t.replace(" ", "-").replace(",", "") + ".png"))
