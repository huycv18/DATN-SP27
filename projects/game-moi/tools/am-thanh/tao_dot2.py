"""20 tiếng Huy duyệt 2026-12-26 (GD-141). Chỉ là hàm và bảng, dựng bằng tao.py: python -X utf8 tools/am-thanh/tao.py UI_Panel_Open ..."""

import numpy as np

from dsp import SR, bao, bao_hoa, can, dat, dinh, duong, go, hat, lach_tach, loc, mau, mode, nhieu_ve, phong, qua_mu, sin_theo, troi, truc, vang


def chuong(r, f, giay, tat, muc):
    """Một nốt chuông máy, cùng chất với product_ready."""
    return can(go(r, mau(giay), [(f, 1, tat), (f * 2.76, 0.22, tat * 0.3), (f * 5.4, 0.08, tat * 0.1)], 0.7, 0.15), muc)


def gio(r, giay, diem_hz, diem_muc, rong=0.45, muc=-20):
    """Luồng nhiễu có đỉnh cộng hưởng chạy theo diem_hz."""
    n = mau(giay)
    f = duong(n, diem_hz)
    return can(nhieu_ve(r, n, lambda t, hz: dinh(hz, f[np.clip((t * SR).astype(int), 0, n - 1)], rong)) * bao(n, diem_muc), muc)


def xep(giay, *lop):
    x = np.zeros(mau(giay))
    for tieng, luc in lop:
        dat(x, tieng, luc)
    return x


# ---- Giao diện ----

def mo_bang(r):
    return xep(0.22, (gio(r, 0.16, [(0, 700), (0.16, 2600)], [(0, 0.05), (0.05, 1), (0.16, 0.001)]), 0), (chuong(r, 1046.5, 0.12, 0.03, -24), 0.08))


def dong_bang(r):
    return xep(0.22, (gio(r, 0.16, [(0, 2600), (0.16, 600)], [(0, 0.05), (0.03, 1), (0.16, 0.001)]), 0), (chuong(r, 698.5, 0.12, 0.03, -24), 0.07))


def chu_tiep(r):
    return can(go(r, mau(0.05), [(1900, 1, 0.006), (3100, 0.5, 0.004)], 0.25), -22)


def goi_y(r):
    n = mau(0.3)
    return sin_theo(duong(n, [(0, 784), (0.3, 784)])) * bao(n, [(0, 0.02), (0.015, 1), (0.1, 0.5), (0.3, 0.001)])


def mua_xong(r):
    xu = [(go(r, mau(0.2), mode(r, f, 6, 0.03, 0.4), 0.2), l) for f, l in ((2100, 0), (2500, 0.07), (1800, 0.13))]
    return xep(0.9, *[(can(x, -20), l) for x, l in xu], (chuong(r, 1318.5, 0.6, 0.14, -17), 0.24))


def khong_du(r):
    return xep(0.3, *[(can(go(r, mau(0.12), [(170, 1, 0.022), (268, 0.7, 0.016), (590, 0.25, 0.008)], 1.6, 0.4), m), l) for l, m in ((0, -18), (0.1, -20))])


# ---- Trong chuyến ----

def ha_quai(r):
    m = mau(0.6)
    than = can(sin_theo(duong(m, [(0, 190), (0.08, 90), (0.6, 42)])) * bao(m, [(0, 0.05), (0.008, 1), (0.2, 0.4), (0.6, 0.001)]), -17)
    vo = can(lach_tach(r, m, 900 * np.exp(-truc(m) / 0.09), [(420, 0.8, 0.012), (780, 0.7, 0.01), (1500, 0.5, 0.006)], tan=0.5), -18)
    xi = gio(r, 0.55, [(0, 1100), (0.55, 260)], [(0, 0.01), (0.04, 1), (0.55, 0.001)], 0.6, -23)
    return qua_mu(bao_hoa(xep(0.8, (than, 0), (vo, 0.01), (xi, 0.05)), 1.4), he=0.7)


def tether_truot_vo(r):
    """Trúng mà chưa bắt được: tiếng xẹt cụt."""
    m = mau(0.2)
    xet = can(lach_tach(r, m, 2600 * np.exp(-truc(m) / 0.04), [(1700, 1, 0.003), (2900, 0.6, 0.002)]), -18)
    ngat = can(sin_theo(duong(m, [(0, 520), (0.2, 170)])) * bao(m, [(0, 0.05), (0.004, 1), (0.07, 0.15), (0.09, 0.0005), (0.2, 0.0001)]), -20)
    return xep(0.24, (xet, 0), (ngat, 0))


def tether_sap_thoat(r):
    """Vòng 1 giây liền mạch: rung đứt quãng và bíp nhanh."""
    n = mau(1.0)
    t = truc(n)
    rung = (np.sin(2 * np.pi * 96 * t) + 0.5 * np.sin(2 * np.pi * 193 * t)) * (0.55 + 0.45 * np.sign(np.sin(2 * np.pi * 14 * t)))
    bip = np.sin(2 * np.pi * 1240 * t) * np.clip(np.sin(2 * np.pi * 8 * t) * 4, 0, 1)
    return can(loc(np.tile(rung, 3), 'low', 900, 1)[n:2 * n], -21, True) + can(bip, -25, True)


def tether_dut(r):
    m = mau(0.5)
    day = can(sin_theo(duong(m, [(0, 430), (0.03, 190), (0.5, 55)])) * bao(m, [(0, 0.05), (0.003, 1), (0.1, 0.35), (0.5, 0.001)]), -17)
    tach = can(go(r, mau(0.1), mode(r, 820, 6, 0.012), 0.2), -18)
    return qua_mu(xep(0.6, (tach, 0), (day, 0.005)), he=0.6)


def te_liet(r):
    m = mau(0.85)
    kim = can(go(r, mau(0.12), [(240, 1, 0.018), (660, 0.6, 0.01), (2100, 0.3, 0.004)], 0.5, 0.6), -17)
    dien = can(lach_tach(r, mau(0.3), 1400 * np.exp(-truc(mau(0.3)) / 0.1), [(2400, 1, 0.003), (3700, 0.5, 0.002)]), -21)
    u = can((sin_theo(duong(m, [(0, 150), (0.85, 132)])) + 0.4 * sin_theo(duong(m, [(0, 302), (0.85, 266)]))) * (1 + 0.3 * np.sin(2 * np.pi * 22 * truc(m)))
            * bao(m, [(0, 0.01), (0.06, 1), (0.4, 0.45), (0.85, 0.001)]), -23)
    return qua_mu(xep(0.95, (kim, 0), (dien, 0.03), (u, 0.05)), he=0.5)


def qua_dai(r):
    return xep(1.1, (gio(r, 0.9, [(0, 220), (0.45, 1100), (0.9, 320)], [(0, 0.01), (0.45, 1), (0.9, 0.001)], 0.7, -23), 0),
               (chuong(r, 587.3, 0.7, 0.2, -23), 0.4))


def tui_day(r):
    return xep(0.42, *[(can(go(r, mau(0.14), [(440, 1, 0.04), (622, 0.8, 0.03), (1320, 0.2, 0.01)], 1.0, 0.2), -18), l) for l in (0, 0.14)])


def that_bai(r):
    """Ba nốt đi xuống, tắt dần, không chói."""
    lop = []
    for f, l, muc in ((392, 0, -20), (311.1, 0.42, -22), (233.1, 0.9, -24)):
        m = mau(1.3)
        lop.append((can((sin_theo(duong(m, [(0, f), (1.3, f * 0.97)])) + 0.25 * sin_theo(duong(m, [(0, f * 2), (1.3, f * 1.94)])))
                        * bao(m, [(0, 0.02), (0.08, 1), (0.6, 0.35), (1.3, 0.001)]), muc), l))
    x = xep(2.3, *lop, (gio(r, 2.0, [(0, 900), (2.0, 180)], [(0, 0.02), (0.3, 1), (2.0, 0.001)], 0.6, -30), 0))
    return vang(x, phong(r, 1.2, 25, 1800), 0.25)


def ve_tram(r):
    x = xep(1.6, (gio(r, 1.0, [(0, 500), (1.0, 1900)], [(0, 0.01), (0.25, 1), (1.0, 0.001)], 0.8, -26), 0),
            *[(chuong(r, f, 1.1, 0.3, -20), l) for f, l in ((523.3, 0.12), (784, 0.3), (1046.5, 0.5))])
    return vang(x, phong(r, 0.8, 20, 3000), 0.18)


# ---- Trạm và cảng ----

def khoa_buong(r):
    nang = lambda f: can(go(r, mau(0.35), mode(r, f, 8, 0.06, 0.6), 1.2, 0.5), -17)
    hoi = gio(r, 0.5, [(0, 3200), (0.5, 1400)], [(0, 0.02), (0.03, 1), (0.5, 0.001)], 0.5, -24)
    return vang(xep(1.1, (nang(130), 0), (nang(180), 0.22), (hoi, 0.3), (chuong(r, 659.3, 0.4, 0.09, -23), 0.6)), phong(r, 0.5, 12, 2500), 0.14)


def che_xong(r):
    return xep(0.7, (chuong(r, 1567.98, 0.7, 0.18, -18), 0), (can(go(r, mau(0.1), mode(r, 500, 6, 0.012), 0.5), -23), 0))


def xu_tally(r):
    return xep(0.45, (can(go(r, mau(0.3), mode(r, 2300, 6, 0.05, 0.4), 0.2), -19), 0), (chuong(r, 1975.5, 0.35, 0.09, -21), 0.05))


def tau_du_hang(r):
    x = xep(1.3, *[(chuong(r, f, 0.9, 0.24, -19), l) for f, l in ((523.3, 0), (659.3, 0.11), (784, 0.22), (1046.5, 0.36))])
    return vang(x, phong(r, 0.6, 16, 3000), 0.15)


def het_ngay(r):
    m = mau(1.8)
    may = can((sin_theo(duong(m, [(0, 210), (1.8, 48)])) + 0.4 * sin_theo(duong(m, [(0, 420), (1.8, 96)]))) * bao(m, [(0, 0.02), (0.15, 1), (1.1, 0.4), (1.8, 0.001)]), -23)
    cua = can(go(r, mau(0.35), [(92, 1, 0.07), (170, 0.7, 0.05), (410, 0.3, 0.02)], 3.0, 0.5), -18)
    xi = gio(r, 0.6, [(0, 2400), (0.6, 700)], [(0, 0.02), (0.08, 1), (0.6, 0.001)], 0.5, -26)
    return vang(xep(2.1, (xi, 0), (cua, 0.45), (may, 0.3)), phong(r, 0.7, 15, 2000), 0.15)


# Cùng khuôn với BANG của tao.py: tên: (tên Việt, lúc nào kêu, nhóm, [(đuôi, ghi chú, hàm)]). tao.py gộp vào.
_DS = [
    ('UI_Panel_Open', 'Mở bảng', 'Mở một màn hoặc bảng: Cargo, bản đồ, Kho, Xưởng, Shop, Cài đặt', 'giao-dien', mo_bang),
    ('UI_Panel_Close', 'Đóng bảng', 'Đóng bảng bằng Esc, nút Đóng hay phím mở', 'giao-dien', dong_bang),
    ('UI_Dialog_Advance', 'Sang câu thoại', 'Bấm sang câu tiếp trong hộp thoại truyện', 'giao-dien', chu_tiep),
    ('UI_Tutorial_Pop', 'Gợi ý hướng dẫn', 'Một gợi ý hiện lần đầu trên HUD', 'giao-dien', goi_y),
    ('UI_Purchase_Done', 'Mua xong', 'Mua xong một món ở Shop', 'giao-dien', mua_xong),
    ('UI_Not_Enough_Tally', 'Không đủ Tally', 'Nhấn nút đang khóa vì thiếu Tally', 'giao-dien', khong_du),
    ('SFX_Enemy_Defeated', 'Hạ Driftlife', 'Driftlife chết, thay tiếng trúng đòn của cú cuối', 'mot-lan', ha_quai),
    ('SFX_Tether_Weak_Hit', 'Tether trúng mà chưa bắt', 'Tether trúng con chưa đủ yếu hoặc loài không bắt được', 'mot-lan', tether_truot_vo),
    ('SFX_Tether_Slip', 'Sắp thoát', 'Lệch ngắm hoặc quá tầm khi đang giữ, còn cứu được', 'lap', tether_sap_thoat),
    ('SFX_Tether_Break', 'Đứt Tether', 'Con đang giữ thoát', 'mot-lan', tether_dut),
    ('SFX_Stun', 'Tê liệt', 'Stasis Gun làm một con Tê liệt', 'mot-lan', te_liet),
    ('SFX_Zone_Cross', 'Qua ranh dải', 'Sang dải khác ở ngoài, cách nhau ít nhất 20 giây', 'mot-lan', qua_dai),
    ('SFX_Bag_Full', 'Túi đầy', 'Không nhặt được vì quá kg Cargo', 'canh-bao', tui_day),
    ('SFX_Expedition_Fail', 'Chuyến thất bại', 'Chuyến đi thất bại', 'mot-lan', that_bai),
    ('SFX_Return_Station', 'Về tới trạm', 'Chuyến về được trạm', 'mot-lan', ve_tram),
    ('SFX_Pod_Lock', 'Khóa buồng', 'Buồng ngủ đông kéo về tới nơi', 'mot-lan', khoa_buong),
    ('SFX_Craft_Done', 'Chế xong', 'Chế xong một món ở Xưởng', 'mot-lan', che_xong),
    ('SFX_Tally_Coin', 'Nhận Tally', 'Xong một dịch vụ cho tàu. Giao hàng đã có tiếng riêng', 'mot-lan', xu_tally),
    ('SFX_Ship_Served', 'Tàu đủ hàng rời bến', 'Tàu rời bến sau khi giao đủ lúc còn từ 2/3 kiên nhẫn, liền nhau thì cao dần', 'mot-lan', tau_du_hang),
    ('SFX_Day_End', 'Kết thúc ngày', 'Nắp buồng ngủ đóng lại', 'mot-lan', het_ngay),
]
DOT2 = {ten: (viet, luc, nhom, [('', '', ham)]) for ten, viet, luc, nhom, ham in _DS}
