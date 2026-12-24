"""Sáu tờ 1920x1080: K19 icon, K19 quy tắc, K04 vật kể chuyện, và ba tờ ART-42 (46 món, kiểm 48 px, điểm khai thác). python -I ghep.py"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageOps
from scipy import ndimage

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
from asset_gate import bleed  # noqa: E402

H = Path(__file__).resolve().parent
VIET = H.parents[1] / "05-nhan-vat" / "style-citizen-sleeper" / "viet-ngoai-d5-mau.png"
NEN, KEM, MUC, MO, NAVY = "#E4E2DE", "#F3EFE6", "#24304F", "#5E6786", "#24304F"
# bậc -> (tên, màu phụ, số chevron, 0 là vương miện). Sao để dành cho phẩm cấp mẫu sống
HIEM = {1: ("Thường", "#AEB6CC", 1), 2: ("Ít gặp", "#4FA8E0", 2), 3: ("Hiếm", "#9A62DC", 3), 4: ("Đặc biệt", "#3FCFB0", 0)}
NHOM = [
    ("Tài nguyên thô", [("res101_manh_vo", "RES-101", "Mảnh vỏ Cradle", 1), ("res104_bo_mach", "RES-104", "Bo mạch cháy", 2)]),
    ("Vật liệu tinh chế", [("com103_thoi_sat", "COM-103", "Thỏi sắt", 1), ("com105_nuoc", "COM-105", "Nước tinh khiết", 1)]),
    ("Mẫu Driftlife", [("smp111_mau_chet", "SMP-111", "Mẫu chết Driftmoth", 2), ("liv111_mau_song", "LIV-111", "Mẫu sống Driftmoth", 2)]),
    ("Sản phẩm bán", [("cgo101_hang_phe_lieu", "CGO-101", "Hàng phế liệu", 1), ("cgo113_hang_nuoc", "CGO-113", "Hàng nước tinh khiết", 1)]),
    ("Tiêu hao và kéo về", [("con101_binh_oxy", "CON-101", "Bình Oxy nhỏ", 2), ("bng101_buong_ngu", "BNG-101", "Buồng ngủ đông", 4)]),
    ("Mở khóa và nhiệm vụ", [("bpr111_blueprint", "BPR-111", "Blueprint Stasis Gun", 2), ("smp191_hach", "SMP-191", "Hạch Scrapmaw", 4)]),
]
MON = [m for _, ms in NHOM for m in ms]


def chu(cd, dam=False):
    return ImageFont.truetype("segoeuib.ttf" if dam else "segoeui.ttf", cd)


def mo(ten):
    return Image.open(H / f"{ten}.png").convert("RGBA")


def vua(im, n, m=None):
    return ImageOps.contain(im.crop(im.getbbox(alpha_only=True)), (n, m or n), Image.LANCZOS)


def huy_hieu(bac, co):
    """Ký hiệu độ hiếm: khiên tối viền kem, trong là 1/2/3 chevron hoặc vương miện. Vẽ to rồi thu cho mịn."""
    S = 256
    o = Image.new("RGBA", (S, S))
    d = ImageDraw.Draw(o)
    _, mau, n = HIEM[bac]
    d.rounded_rectangle((4, 4, S - 5, S - 5), 60, fill="#141B30", outline=KEM, width=16)
    if n:
        buoc, cao, day = 62, 44, 30
        y0 = S / 2 - ((n - 1) * buoc + cao) / 2
        for i in range(n):
            y = y0 + i * buoc
            d.line([(58, y + cao), (S / 2, y), (S - 58, y + cao)], fill=mau, width=day, joint="curve")
    else:
        d.polygon([(66, 158), (42, 76), (92, 112), (128, 48), (164, 112), (214, 76), (190, 158)], fill=mau)
        d.rounded_rectangle((66, 174, 190, 204), 8, fill=mau)
    return o.resize((co, co), Image.LANCZOS)


CAP = {0: ("Mẫu chết", "gạch chéo, viền đứt"), 1: ("1 sao", "viền mảnh"), 2: ("2 sao", "viền đôi"), 3: ("3 sao", "viền dày kín")}


def khung_cap(cap, co):
    """Viền phẩm cấp mẫu Driftlife, phủ lên ô icon. Đọc bằng số sao và số nét viền, không cần màu."""
    k = max(2, 1536 // co)
    S = co * k
    o = Image.new("RGBA", (S, S))
    d = ImageDraw.Draw(o)
    u = max(k, round(S * .02))  # một nét, ít nhất 1 px thật
    vien = lambda lui, day, mau: d.rounded_rectangle((lui, lui, S - 1 - lui, S - 1 - lui), max(4, S // 8 - lui), outline=mau, width=day)
    le = round(S * .005)
    if cap == 0:
        vien(le, u, "#8C93A8")
        for v in range(0, S, S // 6):  # viền đứt
            for b in ((v, 0, v + S // 14, 3 * u), (v, S - 3 * u, v + S // 14, S), (0, v, 3 * u, v + S // 14), (S - 3 * u, v, S, v + S // 14)):
                d.rectangle(b, fill=(0, 0, 0, 0))
    elif cap == 1:
        vien(le, u, "#C9D6EE")
    elif cap == 2:
        vien(le, u, "#C9D6EE")
        vien(le + 2 * u, u, "#C9D6EE")
    else:
        vien(le, round(3.6 * u), "#FFFFFF")
    sao = max(9 * k, round(S * .15))
    n = max(cap, 1)
    rong = n * sao + 2 * u
    x0 = S - le - rong - u
    d.rounded_rectangle((x0, le, S - 1 - le, le + sao + 2 * u), S // 20, fill="#141B30", outline="#8C93A8" if cap == 0 else "#FFFFFF" if cap == 3 else "#C9D6EE", width=max(u // 2, k // 2))
    for i in range(n):
        cx, cy = x0 + u + (i + .5) * sao, le + u + sao / 2
        if cap:
            goc = np.arange(10) * np.pi / 5 - np.pi / 2
            r = np.where(np.arange(10) % 2, .21, .47) * sao
            d.polygon([(cx + a * np.cos(g), cy + sao * .03 + a * np.sin(g)) for a, g in zip(r, goc)], fill=KEM)
        else:
            h = sao * .26
            for a in (-1, 1):
                d.line((cx - h, cy - a * h, cx + h, cy + a * h), fill="#B9BFD0", width=round(sao * .17))
    return o.resize((co, co), Image.LANCZOS)


def o_icon(ten, bac, co, xam=False, cap=None):
    """Một ô túi đồ: nền navy, món chiếm 7/8, huy hiệu góc dưới trái, viền phẩm cấp nếu có. bac=None: vật trong màn chơi, không có độ hiếm."""
    o = Image.new("RGBA", (co, co))
    ImageDraw.Draw(o).rounded_rectangle((0, 0, co - 1, co - 1), co // 8, fill=NAVY)
    o.alpha_composite(mo(ten if ten.startswith("gp_") else "ic_" + ten).resize((co, co), Image.LANCZOS))
    if cap is not None:
        o.alpha_composite(khung_cap(cap, co))
    if bac:
        hh = max(17, round(co * .3))
        o.alpha_composite(huy_hieu(bac, hh), (1, co - hh - 1))
    if xam:
        o = Image.merge("RGBA", [*[o.convert("L")] * 3, o.getchannel("A")])
    return o


def to_moi(tieu_de, phu, nhan="Ảnh AI, concept, GDM duyệt 2026-12-24"):
    to = Image.new("RGBA", (1920, 1080), NEN)
    d = ImageDraw.Draw(to)
    d.text((32, 16), tieu_de, font=chu(32, True), fill=MUC)
    d.text((1888, 18), nhan, font=chu(20, True), fill=MUC, anchor="ra")
    d.text((1888, 46), phu, font=chu(16), fill=MO, anchor="ra")
    return to, d


def luu(to, ten):
    to.convert("RGB").save(H / ten)


# Tờ 1: 12 icon theo 6 nhóm
to, d = to_moi("K19 - Icon vật phẩm", "12 mẫu MVP theo vat-pham.md, 6 nhóm mỗi nhóm 2 món. Cách chia nhóm là đề xuất")
for i, (nhom, ms) in enumerate(NHOM):
    x, y = 24 + (i % 3) * 628, 86 + (i // 3) * 420
    d.rounded_rectangle((x, y, x + 616, y + 408), 16, fill=KEM)
    d.text((x + 24, y + 16), nhom, font=chu(26, True), fill=MUC)
    for j, (ten, ma, nhan, bac) in enumerate(ms):
        cx = x + 24 + j * 296
        to.alpha_composite(o_icon(ten, bac, 272), (cx, y + 64))
        d.text((cx + 136, y + 344), nhan, font=chu(20, True), fill=MUC, anchor="ma")
        d.text((cx + 136, y + 372), f"{ma} - {HIEM[bac][0]}", font=chu(16), fill=MO, anchor="ma")
d.text((32, 944), "Độ hiếm", font=chu(24, True), fill=MUC)
d.text((32, 980), "Đọc bằng số vạch và vương miện, màu chỉ phụ thêm", font=chu(16), fill=MO)
for i, (bac, (nhan, _, n)) in enumerate(HIEM.items()):
    x = 470 + i * 360
    hh = huy_hieu(bac, 84)
    to.alpha_composite(hh, (x, 938))
    to.alpha_composite(Image.merge("RGBA", [*[hh.convert("L")] * 3, hh.getchannel("A")]), (x + 94, 938))
    d.text((x + 190, 946), nhan, font=chu(22, True), fill=MUC)
    d.text((x + 190, 978), f"{n} vạch" if n else "vương miện", font=chu(16), fill=MO)
d.text((470, 1036), "Mỗi cặp: màu và đen trắng. MVP hiện chưa có món nào ở bậc Hiếm", font=chu(16), fill=MO)
luu(to, "to-k19-icon-1920x1080.png")

# Tờ 2: quy tắc và kiểm cỡ
to, d = to_moi("K19 - Quy tắc icon và kiểm cỡ", "Master 512 x 512 nền trong. Huy hiệu độ hiếm do game ghép, không vẽ vào ảnh")
d.rounded_rectangle((24, 86, 1896, 500), 16, fill=KEM)
GOC, K = (48, 110), 366
d.rectangle((*GOC, GOC[0] + K, GOC[1] + K), fill=NAVY)
to.alpha_composite(mo("ic_res101_manh_vo").resize((K, K), Image.LANCZOS), GOC)
le = round(K * 32 / 512)
khung = (GOC[0] + le, GOC[1] + le, GOC[0] + K - le, GOC[1] + K - le)
for a in range(khung[0], khung[2], 16):
    for y in (khung[1], khung[3]):
        d.line((a, y, min(a + 8, khung[2]), y), fill=KEM, width=2)
for a in range(khung[1], khung[3], 16):
    for x in (khung[0], khung[2]):
        d.line((x, a, x, min(a + 8, khung[3])), fill=KEM, width=2)
hh = round(K * .3)
to.alpha_composite(huy_hieu(1, hh), (GOC[0] + 1, GOC[1] + K - hh - 1))
LUAT = [
    ("Góc nhìn", "Ba phần tư, hơi từ trên xuống. Món dài nằm chéo. Sáng từ trên trái"),
    ("Nét", "Mực navy mảnh, hơi run, viền ngoài chỉ đậm hơn nét trong một chút. Không đen tuyền, không viền dày"),
    ("Bóng", "Một mảng bóng cứng liền ở phía xa sáng, ngả xanh tím. Không bóng đổ, không đế"),
    ("Hình", "Một khối to hoặc một cụm, bóng đen nhận ra được. Tối đa 2 đường khâu, 2 ốc, 2 dấu x"),
    ("Màu", "Mảng lớn không tối hơn #4A5B85. Không dùng cam, hồng của nhân vật, không vàng và đỏ báo đòn làm màu chính"),
    ("Cỡ và lề", "Cạnh dài 448 trên 512, chừa 32 px mỗi mép (khung nét đứt). Hiển thị 96, 64, 48 px"),
    ("Độ hiếm", "Huy hiệu góc dưới trái, rộng 30% ô, nhỏ nhất 17 px. 1, 2, 3 vạch hoặc vương miện"),
    ("Nhóm", "Sản phẩm bán: cùng thùng và đai, khác hàng bên trên. Mẫu chết: khay, màu xám. Mẫu sống: màu tươi, viền sáng, vệt động, không bình"),
]
for i, (ten, noi) in enumerate(LUAT):
    y = 122 + i * 45
    d.text((448, y), ten, font=chu(20, True), fill=MUC)
    d.text((590, y), noi, font=chu(20), fill=MUC)
y = 516
for co, xam, cao in ((96, False, 124), (96, True, 124), (64, False, 88), (64, True, 88), (48, False, 68), (48, True, 68)):
    d.text((32, y + cao // 2 - 16), f"{co} px", font=chu(22, True), fill=MUC)
    d.text((32, y + cao // 2 + 12), "đen trắng" if xam else "màu", font=chu(16), fill=MO)
    for i, (ten, _, _, bac) in enumerate(MON):
        to.alpha_composite(o_icon(ten, bac, co, xam), (200 + i * 140 + (96 - co) // 2, y + (cao - co) // 2))
    y += cao - (6 if co == 48 else 8)
luu(to, "to-k19-quy-tac-1920x1080.png")


# Tờ 3: vật kể chuyện và Recall Beacon
def viet(cao):
    a = np.array(Image.open(VIET).convert("RGBA"))
    nhan, n = ndimage.label(np.abs(a[..., :3].astype(int) - a[4, 4, :3].astype(int)).max(-1) <= 7)
    co = np.bincount(nhan.ravel())
    mep = set(np.unique(np.r_[nhan[0], nhan[-1], nhan[:, 0], nhan[:, -1]]))
    a[..., 3][np.isin(nhan, [i for i in range(1, n + 1) if i in mep or co[i] > 600])] = 0
    im = Image.fromarray(a)
    im = im.crop(im.getbbox(alpha_only=True))
    return im.resize((round(im.width * cao / im.height), cao), Image.LANCZOS)


TRUYEN = [
    ("sty101_nhat_ky", "STY-101", "Nhật ký trạm", "Station Cinder, M4. Vào Sổ tay", "MVP"),
    ("sty102_loi_dan_duong", "STY-102", "Mảnh lõi dẫn đường Cinder", "Station Cinder, V1. Nộp về trạm", "MVP"),
    ("sty111_ban_tin", "STY-111", "Bản tin trong máy liên lạc", "Station Cinder, M3. Vào Sổ tay", "MVP"),
    ("sty601_the_ten", "STY-601", "Thẻ tên buồng ngủ đông", "Station Cinder, M1 và M2. Tên để trống", "MVP"),
]
to, d = to_moi("K04 - Vật kể chuyện và Recall Beacon", "STY-101, 111, 601 mang dấu manh mối. STY-102 là vật nhiệm vụ phải mang về nên không có dấu")
for i, (ten, ma, nhan, noi, moc) in enumerate(TRUYEN):
    x, y = 24 + (i % 2) * 560, 86 + (i // 2) * 396
    d.rounded_rectangle((x, y, x + 548, y + 384), 16, fill=KEM)
    d.text((x + 20, y + 14), f"{ma}  {nhan}", font=chu(22, True), fill=MUC)
    d.text((x + 20, y + 46), f"{noi}. {moc}", font=chu(16), fill=MO)
    m = vua(mo("gp_" + ten), 420, 280)
    to.alpha_composite(m, (x + 274 - m.width // 2, y + 228 - m.height // 2))

x = 1144
d.rounded_rectangle((x, 86, 1896, 866), 16, fill=KEM)
d.text((x + 20, 100), "Recall Beacon", font=chu(22, True), fill=MUC)
d.text((x + 20, 132), "Lối về từ khu Giữa và Xa. Ngoài vành đai đổi chỗ mỗi chuyến, trong Cinder đứng cố định", font=chu(16), fill=MO)
v = viet(420)
b = vua(mo("gp_recall_beacon"), 480, 630)
to.alpha_composite(v, (x + 40, 830 - v.height))
to.alpha_composite(b, (x + 730 - b.width, 840 - b.height))
d.text((x + 40 + v.width // 2, 836), "Việt, mốc so cỡ", font=chu(16), fill=MO, anchor="ma")

d.rounded_rectangle((24, 878, 1896, 1056), 16, fill=KEM)
d.text((48, 894), "Dấu manh mối", font=chu(24, True), fill=MUC)
d.text((48, 930), "Triện tím, vòng kem hở một khấc, chấm giữa", font=chu(16), fill=MO)
dau = mo("gp_sty601_the_ten").crop((143, 430, 348, 635))
# shortcut: cắt dấu từ ảnh thẻ tên theo tọa độ, sinh lại STY-601 thì phải chỉnh
tron = Image.new("L", dau.size)
ImageDraw.Draw(tron).ellipse((14, 14, dau.width - 14, dau.height - 14), fill=255)
dau.putalpha(tron)
to.alpha_composite(dau.resize((150, 150), Image.LANCZOS), (470, 892))
d.text((700, 894), "Cỡ so với Việt", font=chu(24, True), fill=MUC)
d.text((700, 930), "Cùng tỉ lệ, đề xuất", font=chu(16), fill=MO)
v = viet(150)
to.alpha_composite(v, (920, 892))
x = 1060
for (ten, ma, *_), co in zip(TRUYEN, (.22, .34, .20, .24)):
    m = vua(mo("gp_" + ten), round(150 * co * 1.6))
    to.alpha_composite(m, (x, 1008 - m.height))
    d.text((x + m.width // 2, 1022), ma, font=chu(15), fill=MO, anchor="ma")
    x += m.width + 76
luu(to, "to-k04-vat-ke-chuyen-1920x1080.png")

# ---- ART-42 ----
MOI = "Ảnh AI, concept, GDM duyệt 2026-12-24"


def luu_ui(im, ten):
    a = np.array(im)
    al = a[..., 3]
    al[al < 16] = 0
    al[al >= 240] = 255
    a[..., :3][al == 0] = np.rint(bleed(a[..., :3], al, 4)[al == 0])
    Image.fromarray(a).save(H / f"ui_{ten}.png", optimize=True)


for cap, ten in ((0, "mau_chet"), (1, "mau_song_1_sao"), (2, "mau_song_2_sao"), (3, "mau_song_3_sao")):
    luu_ui(khung_cap(cap, 512), ten)
luu_ui(huy_hieu(4, 128), "do_hiem_dac_biet")

HANG46 = [
    [("Tài nguyên thô", [("res101_manh_vo", "RES-101", "Mảnh vỏ Cradle", 1), ("res102_day_cap", "RES-102", "Dây cáp đứt", 1), ("res103_quang_sat", "RES-103", "Quặng sắt thiên thạch", 1), ("res104_bo_mach", "RES-104", "Bo mạch cháy", 2), ("res105_bang_duc", "RES-105", "Băng nước đục", 1), ("res106_do_trai_dat", "RES-106", "Đồ Trái Đất vụn", 2)]),
     ("Vật liệu tinh chế", [("com101_tam_thep", "COM-101", "Tấm thép nén", 1), ("com102_day_dan", "COM-102", "Dây dẫn bện", 1), ("com103_thoi_sat", "COM-103", "Thỏi sắt", 1), ("com104_mach_phuc_hoi", "COM-104", "Mạch phục hồi", 1), ("com105_nuoc", "COM-105", "Nước tinh khiết", 1)])],
    [("Mẫu chết", [("smp111_mau_chet", "SMP-111", "Driftmoth", 2), ("smp112_mau_chet_ray", "SMP-112", "Skitter Ray", 2), ("smp113_mau_chet_krill", "SMP-113", "Sting Krill", 2), ("smp114_mau_chet_eel", "SMP-114", "Arc Eel", 2)]),
     ("Mẫu sống", [("liv111_mau_song", "LIV-111", "Driftmoth", 2), ("liv112_mau_song_ray", "LIV-112", "Skitter Ray", 2), ("liv113_mau_song_krill", "LIV-113", "Sting Krill", 2), ("liv114_mau_song_eel", "LIV-114", "Arc Eel", 2)]),
     ("Mở khóa, boss, động cơ", [("bpr111_blueprint", "BPR-111", "Blueprint Stasis Gun", 2), ("bpr112_blueprint_rifle", "BPR-112", "Blueprint Plasma Rifle", 2), ("smp191_hach", "SMP-191", "Hạch Scrapmaw", 4), ("eng101_van_tiet_luu", "ENG-101", "Van tiết lưu", 4)])],
    [("Hàng bán", [("cgo101_hang_phe_lieu", "CGO-101", "Hàng phế liệu", 1), ("cgo102_hang_cap", "CGO-102", "Hàng cáp", 1), ("cgo103_hang_quang", "CGO-103", "Hàng quặng", 1), ("cgo104_hang_bang", "CGO-104", "Hàng băng", 1), ("cgo109_hang_do_trai_dat", "CGO-109", "Hàng đồ Trái Đất", 1), ("cgo113_hang_nuoc", "CGO-113", "Hàng nước tinh khiết", 1), ("cgo151_hang_driftmoth", "CGO-151", "Hàng Driftmoth", 1), ("cgo152_hang_skitter_ray", "CGO-152", "Hàng Skitter Ray", 1), ("cgo153_hang_sting_krill", "CGO-153", "Hàng Sting Krill", 1), ("cgo154_hang_arc_eel", "CGO-154", "Hàng Arc Eel", 1)]),
     ("Tiêu hao, kéo về", [("con101_binh_oxy", "CON-101", "Bình Oxy nhỏ", 2), ("bng101_buong_ngu", "BNG-101", "Buồng ngủ đông", 4)])],
    [("Vật kể chuyện", [("gp_sty101_nhat_ky", "STY-101", "Nhật ký trạm", 4), ("gp_sty102_loi_dan_duong", "STY-102", "Mảnh lõi dẫn đường", 4), ("gp_sty111_ban_tin", "STY-111", "Bản tin liên lạc", 4), ("gp_sty601_the_ten", "STY-601", "Thẻ tên buồng ngủ", 4)]),
     ("Điểm khai thác, không vào túi đồ", [("slv101_manh_vo_troi", "SLV-101", "Mảnh vỡ trôi", None), ("slv102_mach_quang", "SLV-102", "Mạch quặng sắt", None), ("slv103_tang_bang", "SLV-103", "Tảng băng trôi", None), ("slv104_hom_vo", "SLV-104", "Hòm kỹ thuật vỡ", None), ("slv105_tam_vo", "SLV-105", "Tấm vỏ lớn", None), ("slv111_hom_seed", "SLV-111", "Hòm kỹ thuật Seed", None), ("slv112_kho_gia_co", "SLV-112", "Kho Seed gia cố", None)])],
]
TAT = [m for h in HANG46 for _, ms in h for m in ms]
assert len(TAT) == 46 and len({m[1] for m in TAT}) == 46


def xam_hoa(o):
    return Image.merge("RGBA", [*[o.convert("L")] * 3, o.getchannel("A")])


to, d = to_moi("46 vật phẩm MVP", "16 món cũ đã sửa, 30 món mới. Độ hiếm và tên theo vat-pham.md", MOI)
y = 80
for h in HANG46:
    x = 24
    for nhom, ms in h:
        rong = len(ms) * 152 + 10
        d.rounded_rectangle((x, y, x + rong, y + 214), 14, fill=KEM)
        d.text((x + 14, y + 6), nhom, font=chu(20, True), fill=MUC)
        for j, (ten, ma, nhan, bac) in enumerate(ms):
            cx = x + 5 + j * 152 + 76
            to.alpha_composite(o_icon(ten, bac, 128), (cx - 64, y + 36))
            cd = next(c for c in range(16, 8, -1) if chu(c, True).getlength(nhan) <= 148)
            d.text((cx, y + 166), nhan, font=chu(cd, True), fill=MUC, anchor="ma")
            d.text((cx, y + 188), ma, font=chu(15), fill=MO, anchor="ma")
        x += rong + 8
    y += 217
d.text((24, 956), "Phẩm cấp mẫu Driftlife", font=chu(20, True), fill=MUC)
d.text((24, 986), "Phủ lên cùng một hình,", font=chu(16), fill=MO)
d.text((24, 1008), "dùng cho LIV, SMP, CGO-151 đến 154", font=chu(16), fill=MO)
for i, cap in enumerate((0, 1, 2, 3)):
    x = 330 + i * 250
    o = o_icon("smp111_mau_chet" if cap == 0 else "liv111_mau_song", None, 96, cap=cap)
    to.alpha_composite(o, (x, 954))
    to.alpha_composite(xam_hoa(o), (x + 102, 954))
    d.text((x + 98, 1053), f"{CAP[cap][0]}: {CAP[cap][1]}", font=chu(14), fill=MO, anchor="ma")
d.text((1350, 956), "Độ hiếm", font=chu(20, True), fill=MUC)
for i, (bac, (nhan, _, n)) in enumerate(HIEM.items()):
    x = 1350 + i * 138
    hh = huy_hieu(bac, 56)
    to.alpha_composite(hh, (x, 988))
    to.alpha_composite(xam_hoa(hh), (x + 60, 988))
    d.text((x + 58, 1051), nhan, font=chu(14), fill=MO, anchor="ma")
luu(to, "to-46-vat-pham.png")

to, d = to_moi("Kiểm 46 icon ở 48 px", "Mỗi món: màu, đen trắng, tô đen. Xem ở 100%", MOI)
d.rounded_rectangle((24, 80, 1896, 800), 16, fill=NAVY)
for i, (ten, ma, nhan, bac) in enumerate(TAT):
    x, y = 40 + (i % 10) * 186, 94 + (i // 10) * 141
    to.alpha_composite(o_icon(ten, bac, 48), (x, y))
    to.alpha_composite(o_icon(ten, bac, 48, True), (x + 56, y))
    m = mo(ten if ten.startswith("gp_") else "ic_" + ten).resize((48, 48), Image.LANCZOS)
    den = Image.new("RGBA", (48, 48), KEM)
    den.putalpha(m.getchannel("A"))
    to.alpha_composite(den, (x + 112, y))
    d.text((x, y + 56), ma, font=chu(15, True), fill=KEM)
    d.text((x, y + 76), nhan, font=chu(15), fill="#AEB6CC")
d.rounded_rectangle((24, 812, 1896, 1064), 16, fill=NAVY)
d.text((40, 822), "Phẩm cấp ở 48 px và 96 px, màu và đen trắng", font=chu(20, True), fill=KEM)
for i, (cap, con) in enumerate([(0, "smp114_mau_chet_eel"), (1, "liv114_mau_song_eel"), (2, "liv114_mau_song_eel"), (3, "liv114_mau_song_eel"), (0, "cgo153_hang_sting_krill"), (3, "cgo153_hang_sting_krill")]):
    x = 40 + i * 310
    bac = 1 if con.startswith("cgo") else 2
    for j, co in enumerate((48, 96)):
        for k in (0, 1):
            to.alpha_composite(o_icon(con, bac, co, bool(k), cap), (x + (j * 58) + k * (0 if co == 48 else 104), 862 + (k * 56 if co == 48 else 0)))
    d.text((x, 990), f"{CAP[cap][0]}", font=chu(16, True), fill=KEM)
    d.text((x, 1012), CAP[cap][1], font=chu(15), fill="#AEB6CC")
luu(to, "to-kiem-46-48px.png")

# Điểm khai thác: cạnh dài theo u, theo vat-pham.md
KT = [
    ("slv101_manh_vo_troi", "SLV-101  Mảnh vỡ trôi", .7, "Tay, bấm nhặt"),
    ("slv102_mach_quang", "SLV-102  Mạch quặng sắt", 1.5, "Mining Drill"),
    ("slv103_tang_bang", "SLV-103  Tảng băng trôi", 1.4, "Thermal Cutter"),
    ("slv105_tam_vo", "SLV-105  Tấm vỏ lớn", 2.2, "Salvage Cutter"),
    ("slv104_hom_vo", "SLV-104  Hòm kỹ thuật vỡ", 1.0, "Tay, giữ 3 giây"),
    ("slv111_hom_seed", "SLV-111  Hòm kỹ thuật Seed", 1.1, "Tay, giữ 3 giây"),
    ("slv112_kho_gia_co", "SLV-112  Kho Seed gia cố", 1.7, "Salvage Cutter bậc 2"),
]
that = lambda ten, u: mo("ic_" + ten).resize((round(u * 108 * 512 / 448),) * 2, Image.LANCZOS)
canh_game = Image.open(H.parents[1] / "15-style-citizen-sleeper" / "map" / "07-xac-lon-1920.png").convert("RGBA")
to, d = to_moi("Bảy điểm khai thác", "Cỡ thật 1080p, 108 px mỗi u, Việt cao 108 px", MOI)
v = viet(108)
to.alpha_composite(canh_game.crop((24, 560, 1896, 860)), (24, 80))
x = 60
for ten, nhan, u, dung in KT:
    if ten == "slv101_manh_vo_troi":
        to.alpha_composite(v, (x, 230 - 54))
        d.text((x + v.width // 2, 352), "Việt", font=chu(16, True), fill=KEM, anchor="ma", stroke_width=4, stroke_fill="#141B30")
        x += v.width + 60
    m = that(ten, u)
    w = round(u * 108)
    to.alpha_composite(m, (x + w // 2 - m.width // 2, 230 - m.height // 2))
    d.text((x + w // 2, 352), f"{nhan[:7]}  {str(u).replace('.', ',')} u", font=chu(16, True), fill=KEM, anchor="ma", stroke_width=4, stroke_fill="#141B30")
    x += w + 88
d.rounded_rectangle((24, 392, 1896, 640), 16, fill=KEM)
d.text((40, 400), "Phóng to: cái nào cần dụng cụ", font=chu(20, True), fill=MUC)
for i, (ten, nhan, u, dung) in enumerate(KT):
    cx = 24 + 134 + i * 267
    m = vua(mo("ic_" + ten), 190, 142)
    to.alpha_composite(m, (cx - m.width // 2, 510 - m.height // 2))
    d.text((cx, 588), nhan, font=chu(16, True), fill=MUC, anchor="ma")
    d.text((cx, 610), dung, font=chu(16), fill=MO, anchor="ma")
to.alpha_composite(canh_game.crop((24, 0, 1896, 416)), (24, 652))
for i, (ten, nhan, u, dung) in enumerate(KT[1:4]):
    x0 = (24, 600, 1130)[i]
    b = round(u * 108) + 24
    for j, (duoi, chu_y) in enumerate((("", "Nguyên"), ("_nut1", "Nứt 1"), ("_nut2", "Nứt 2"), ("_vo", "Vỡ"))):
        cot, hang = j % 2, j // 2
        cx, cy = x0 + 30 + b // 2 + cot * (b + 60), 750 + hang * 196
        m = that(ten + duoi, u)
        to.alpha_composite(m, (cx - m.width // 2, cy - m.height // 2))
        d.text((cx, cy + 78), f"{ten[:6].upper().replace('SLV', 'SLV-')}  {chu_y}", font=chu(16, True), fill=KEM, anchor="ma", stroke_width=4, stroke_fill="#141B30")
luu(to, "to-diem-khai-thac.png")
print("xong")
