"""Ba tờ 1920x1080: K19 icon, K19 quy tắc, K04 vật kể chuyện. python -I ghep.py"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageOps
from scipy import ndimage

H = Path(__file__).resolve().parent
VIET = H.parents[1] / "05-nhan-vat" / "style-citizen-sleeper" / "viet-ngoai-d5-mau.png"
NEN, KEM, MUC, MO, NAVY = "#E4E2DE", "#F3EFE6", "#24304F", "#5E6786", "#24304F"
# bậc -> (tên, màu phụ, số chevron, 0 là sao)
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
    """Ký hiệu độ hiếm: khiên tối viền kem, trong là 1/2/3 chevron hoặc sao. Vẽ to rồi thu cho mịn."""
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
        goc = np.arange(10) * np.pi / 5 - np.pi / 2
        r = np.where(np.arange(10) % 2, 44, 96)
        d.polygon([(S / 2 + a * np.cos(g), S / 2 + 8 + a * np.sin(g)) for a, g in zip(r, goc)], fill=mau)
    return o.resize((co, co), Image.LANCZOS)


def o_icon(ten, bac, co, xam=False):
    """Một ô túi đồ: nền navy, món chiếm 7/8, huy hiệu góc dưới trái."""
    o = Image.new("RGBA", (co, co))
    ImageDraw.Draw(o).rounded_rectangle((0, 0, co - 1, co - 1), co // 8, fill=NAVY)
    o.alpha_composite(mo("ic_" + ten).resize((co, co), Image.LANCZOS))
    hh = max(17, round(co * .3))
    o.alpha_composite(huy_hieu(bac, hh), (1, co - hh - 1))
    if xam:
        o = Image.merge("RGBA", [*[o.convert("L")] * 3, o.getchannel("A")])
    return o


def to_moi(tieu_de, phu):
    to = Image.new("RGBA", (1920, 1080), NEN)
    d = ImageDraw.Draw(to)
    d.text((32, 16), tieu_de, font=chu(32, True), fill=MUC)
    d.text((1888, 18), "Ảnh AI, concept, duyệt 2026-12-24", font=chu(20, True), fill=MUC, anchor="ra")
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
d.text((32, 980), "Đọc bằng số vạch và hình sao, màu chỉ phụ thêm", font=chu(16), fill=MO)
for i, (bac, (nhan, _, n)) in enumerate(HIEM.items()):
    x = 470 + i * 360
    hh = huy_hieu(bac, 84)
    to.alpha_composite(hh, (x, 938))
    to.alpha_composite(Image.merge("RGBA", [*[hh.convert("L")] * 3, hh.getchannel("A")]), (x + 94, 938))
    d.text((x + 190, 946), nhan, font=chu(22, True), fill=MUC)
    d.text((x + 190, 978), f"{n} vạch" if n else "ngôi sao", font=chu(16), fill=MO)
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
    ("Độ hiếm", "Huy hiệu góc dưới trái, rộng 30% ô, nhỏ nhất 17 px. 1, 2, 3 vạch hoặc sao"),
    ("Nhóm", "Sản phẩm bán: cùng thùng và đai, khác hàng bên trên. Mẫu chết: khay hở. Mẫu sống: bình kín"),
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
    ("sty601_the_ten", "STY-601", "Thẻ tên buồng ngủ đông", "Station Cinder, M1 và M2. Tên để trống", "Bảng vật phẩm ghi Sau MVP"),
]
to, d = to_moi("K04 - Vật kể chuyện và Recall Beacon", "Bốn vật STY mang cùng một dấu manh mối: không phải đồ bán")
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
d.text((x + 20, 132), "Lối về ở vùng xa, đứng cố định, không nhặt được. Không mang dấu manh mối", font=chu(16), fill=MO)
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
print("xong")
