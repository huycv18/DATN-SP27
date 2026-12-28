"""Tạo SFX của The Novent bằng tổng hợp số, không dùng mẫu âm nào. GD-127: đợt 1 (18 âm), bước chân, đợt 2.

Chạy ở projects/game-moi:
  python -X utf8 tools/am-thanh/tao.py                 cả bộ
  python -X utf8 tools/am-thanh/tao.py SFX_Dash ...    vài âm
Ra am-thanh/goc/<Tên>.wav (48 kHz, 16 bit) và am-thanh/danh-sach.json (các bước sau đọc file này).
Thêm âm: viết một hàm, thêm một dòng vào BANG. Hạt giống lấy theo tên file nên chạy lại ra đúng file cũ.
"""
import json
import os
import sys
import wave
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

os.environ.setdefault('OPENBLAS_NUM_THREADS', '1')  # mỗi tiến trình một luồng, đỡ ngốn bộ nhớ
import numpy as np

from dsp import (SR, bao, bao_hoa, can, dat, dinh, dinh_that, do_to, duong, go, hat, lach_tach, loc, mau, mode, nhieu_ve,
                 pho, phong, qua_mu, sin_theo, troi, truc, vang)

GOC = Path(__file__).resolve().parents[2] / 'am-thanh'
MUC = {'mot-lan': -20, 'lap': -24, 'canh-bao': -20, 'giao-dien': -30, 'nen': -30}  # LUFS từng nhóm, âm lượng trong game chỉnh ở bộ phát


# ---- Người chơi ----

def thrust(r):
    """Khí nén qua ống xả ba lô, nghe qua lưng áo: hơi đục, thân rung thấp, van rung nhẹ."""
    n = mau(8)
    song = 10 ** (troi(r, n, 5) * 1.3 / 20)
    trai = troi(r, n, 1.2) * 0.12
    k = lambda t: trai[np.minimum((t * SR).astype(int), n - 1)]
    hoi = nhieu_ve(r, n, lambda t, f: 0.9 * dinh(f, 430 * 2 ** k(t), 0.8) + 0.42 * dinh(f, 1250 * 2 ** (k(t) * 1.4), 0.42) + 0.3 * dinh(f, 2900, 0.7), True)
    than = nhieu_ve(r, n, lambda t, f: dinh(f, 82, 0.3) + 0.5 * dinh(f, 164, 0.22), True)
    van = 1 + 0.16 * np.sin(2 * np.pi * 27 * truc(n) + 1.5 * troi(r, n, 2))
    return qua_mu(hoi * song * van + 1.5 * than * (1 + 0.2 * troi(r, n, 3)), True, 0.8)


def brake(r):
    """Van mở đánh cạch, hơi phụt gắt tụt cao độ, van đóng."""
    n = mau(0.52)
    hoi = nhieu_ve(r, n, lambda t, f: dinh(f, 700 + 2900 * np.exp(-np.maximum(t, 0) / 0.13), 0.6) + 0.5 * dinh(f, 420, 0.5) + 0.3 * dinh(f, 5200, 0.6) * np.exp(-np.maximum(t, 0) / 0.05))
    x = can(hoi * bao(n, [(0, 0.02), (0.006, 1), (0.05, 0.85), (0.2, 0.4), (0.3, 0.1), (0.42, 0.01), (0.52, 0.0001)]), -14)
    dat(x, can(go(r, mau(0.12), mode(r, 640, 7, 0.02), 0.4), -17), 0)
    dat(x, can(go(r, mau(0.2), [(118, 1, 0.045), (205, 0.8, 0.04)], 4), -20), 0)
    dat(x, can(go(r, mau(0.1), mode(r, 900, 5, 0.012), 0.4), -27), 0.3)
    return qua_mu(bao_hoa(x, 1.5), he=0.62)


def dash(r):
    """Cú đạp thấp rồi luồng khí lướt qua tai."""
    n = mau(0.72)
    luot = duong(n, [(0, 330), (0.09, 1700), (0.22, 950), (0.5, 280), (0.72, 190)])
    k = lambda t: luot[np.clip((t * SR).astype(int), 0, n - 1)]
    gio = nhieu_ve(r, n, lambda t, f: dinh(f, k(t), 0.42) + 0.6 * dinh(f, k(t) * 2.2, 0.32) + 0.3 * dinh(f, 260, 0.6))
    x = can(gio * bao(n, [(0, 0.05), (0.012, 0.6), (0.08, 1), (0.2, 0.6), (0.45, 0.1), (0.72, 0.0003)]), -14)
    x += can(sin_theo(duong(n, [(0, 150), (0.05, 88), (0.3, 52)])) * bao(n, [(0, 0.01), (0.005, 1), (0.08, 0.5), (0.3, 0.01), (0.72, 0.0001)]), -18)
    dat(x, can(go(r, mau(0.1), mode(r, 430, 7, 0.018), 0.6), -18), 0)
    return qua_mu(bao_hoa(x, 1.6), he=0.7)


def oxy_beep(r):
    """Còi báo nhỏ gắn trong mũ: lá kim loại rung, hai nhịp dính nhau, cao độ sáng nhưng mép tròn."""
    n = mau(0.5)
    x = np.zeros(n)
    for luc, muc in [(0, 1), (0.105, 0.72)]:
        m = mau(0.36)
        t = truc(m)
        f = 1174.7 * (1 + 0.006 * np.exp(-t / 0.02))
        nuoc = 1.1 * np.exp(-t / 0.035)
        la = np.sin(2 * np.pi * np.cumsum(f) / SR + nuoc * np.sin(2 * np.pi * np.cumsum(f * 2.003) / SR))
        la = la * np.exp(-t / 0.062) + 0.2 * np.sin(2 * np.pi * 2793 * t) * np.exp(-t / 0.028) + 0.1 * np.sin(2 * np.pi * 587.3 * t) * np.exp(-t / 0.09)
        la *= np.minimum(1, t / 0.0035)
        dat(x, la, luc, muc)
        dat(x, go(r, mau(0.03), [(3400, 1, 0.003), (1900, 0.8, 0.004)], 0.2), luc, 0.16)
    return loc(vang(x, phong(r, 0.09, 7, 2500), 0.16), 'low', 6500, 1)


def player_hit(r):
    """Vỏ mũ bị đập, hơi xì ra khỏi khớp áo, rồi một hơi hít gấp."""
    n = mau(1.05)
    x = np.zeros(n)
    dat(x, can(go(r, mau(0.4), [(196, 0.7, 0.06), (341, 0.8, 0.05), (587, 0.8, 0.038), (905, 0.65, 0.026), (1490, 0.5, 0.016), (2350, 0.4, 0.009)], 0.9, 0.5), -12), 0)
    dat(x, can(sin_theo(duong(mau(0.3), [(0, 130), (0.06, 72), (0.3, 50)])) * bao(mau(0.3), [(0, 0.05), (0.004, 1), (0.1, 0.35), (0.3, 0.0005)]), -20), 0)
    dat(x, can(lach_tach(r, mau(0.12), 700 * np.exp(-truc(mau(0.12)) / 0.03), mode(r, 1300, 5, 0.007), tan=0.4), -19), 0.006)
    x = bao_hoa(x, 1.9)
    xi = nhieu_ve(r, n, lambda t, f: dinh(f, 3000 - 1100 * np.clip(t, 0, 1), 0.45) + 0.5 * dinh(f, 1400, 0.45))
    x += can(xi * (1 + 0.25 * troi(r, n, 24, False)) * bao(n, [(0, 0.01), (0.03, 0.05), (0.07, 1), (0.25, 0.5), (0.5, 0.04), (1.05, 0.0001)]), -16)
    x = qua_mu(x, he=0.72)
    dat(x, can(_hoi(r, mau(0.46), 'hit', 0.45, 1.12), -22), 0.44)
    return x


def _hoi(r, n, kieu, dai, cao=1.0):
    """Một hơi thở: nhiễu qua khoang miệng, cộng hưởng nhích theo thời gian. kieu 'hit' sáng hơn 'tho'."""
    s = [r.normal(1, 0.035) for _ in range(5)]
    if kieu == 'hit':
        F = lambda u: [(1500, 0.3, 1.1), (520, 0.4, 0.4), (1380 + 260 * u, 1.0, 0.27), (2480 + 200 * u, 0.6, 0.22), (3700, 0.3, 0.25)]
        d = [(0, 0.004), (0.12, 0.12), (0.4, 0.62), (0.74, 1), (0.9, 0.42), (1, 0.003)]
    else:
        F = lambda u: [(700, 0.3, 1.2), (450 - 50 * u, 0.9, 0.48), (1020 - 170 * u, 0.75, 0.3), (2050 - 200 * u, 0.28, 0.25), (3200, 0.12, 0.25)]
        d = [(0, 0.004), (0.07, 0.45), (0.17, 1), (0.4, 0.55), (0.75, 0.13), (1, 0.003)]

    def mat_na(t, f):
        u = np.clip(t / dai, 0, 1)
        return sum(a * dinh(f, c * cao * k, q) for (c, a, q), k in zip(F(u), s))
    x = nhieu_ve(r, n, mat_na) * (1 + 0.13 * troi(r, n, 14, False))
    return x * bao(n, [(p * dai, a) for p, a in d])


# ---- Dụng cụ ----

def mine_drill(r):
    """Một nhịp khoan nửa giây: mô tơ ghì xuống vì gặp đá, mũi nghiến, vụn văng."""
    n = mau(0.56)
    t = truc(n)
    b = bao(n, [(0, 0.05), (0.012, 0.8), (0.06, 1), (0.36, 0.75), (0.46, 0.2), (0.56, 0.0003)])
    f = duong(n, [(0, 118), (0.05, 94), (0.2, 102), (0.4, 109), (0.56, 88)]) * (1 + 0.012 * troi(r, n, 18, False)) * r.uniform(0.985, 1.015)
    p = 2 * np.pi * np.cumsum(f) / SR
    moto = sum(np.sin(k * p + r.uniform(0, 6)) * k ** -0.6 * (1.6 if k in (3, 7) else 1) for k in range(1, 18))
    moto = loc(bao_hoa(moto, 2.2), 'low', 1700, 1)
    ranh = 0.45 + 0.6 * np.maximum(0, np.sin(2 * p)) ** 2 + 0.2 * troi(r, n, 30, False)
    nghien = nhieu_ve(r, n, lambda t, f: 0.8 * dinh(f, 620, 0.4) + dinh(f, 1480, 0.36) + 0.7 * dinh(f, 2700, 0.4)) * ranh
    da = lach_tach(r, n, 320, [(410, 0.7, 0.01), (930, 0.9, 0.008), (1710, 0.8, 0.006), (2900, 0.6, 0.004)], tan=0.45)
    x = can(moto * b, -20) + can(nghien * b, -17) + can(da * b, -17)
    dat(x, can(go(r, mau(0.2), [(128, 1, 0.04), (246, 0.8, 0.03), (470, 0.6, 0.018), (1120, 0.3, 0.008)], 1.6, 0.5), -17), 0)
    return qua_mu(bao_hoa(x, 1.8), he=0.75) * np.minimum(1, (n / SR - t) / 0.03)


def mine_break(r):
    """Khối đá nứt toác, thân trầm sụp xuống, mảnh va nhau thưa dần, vài mẩu quặng leng keng."""
    n = mau(1.7)
    x = np.zeros(n)
    dat(x, can(sin_theo(duong(mau(0.9), [(0, 150), (0.07, 84), (0.3, 54), (0.9, 40)])) * bao(mau(0.9), [(0, 0.05), (0.006, 1), (0.16, 0.5), (0.5, 0.06), (0.9, 0.0002)]), -16), 0.018)
    nut = nhieu_ve(r, mau(0.5), lambda t, f: dinh(f, 420 + 1700 * np.exp(-np.maximum(t, 0) / 0.06), 0.9))
    dat(x, can(nut * bao(mau(0.5), [(0, 0.1), (0.003, 1), (0.05, 0.5), (0.2, 0.12), (0.5, 0.0003)]), -13), 0)
    for luc, muc in [(0, -17), (0.021, -13), (0.047, -17), (0.09, -20)]:
        dat(x, can(go(r, mau(0.25), mode(r, r.uniform(260, 420), 9, 0.04, 0.3), 0.4, 0.6), muc), luc)
    x = bao_hoa(x, 2.0)
    for _ in range(34):  # mảnh: to rơi trước, nhỏ rơi sau
        luc = min(0.07 + r.exponential(0.27), 1.35)
        co = r.uniform(0.25, 1)
        dat(x, can(go(r, mau(0.18), mode(r, r.uniform(260, 520) / (0.35 + co), 7, 0.016 + 0.02 * co, 0.4), 0.3 + 0.7 * co, 0.5), -21 - 16 * luc - 6 * (1 - co)), luc)
    for luc in (0.16, 0.31, 0.38, 0.62, 0.9):  # quặng
        dat(x, can(go(r, mau(0.7), mode(r, r.uniform(980, 1500), 5, 0.13, 0.6), 0.25), -27 - 9 * luc), luc + r.uniform(0, 0.05))
    return qua_mu(vang(x, phong(r, 0.7, 30, 1200), 0.14), he=0.7)


def pickup(r):
    """Găng chộp lấy, món cứng chạm miệng túi, khóa túi sập. Thân ấm có cao độ để đẩy lên theo độ quý."""
    n = mau(0.44)
    x = np.zeros(n)
    m = mau(0.14)
    vai = nhieu_ve(r, m, lambda t, f: dinh(f, 900, 0.7) + 0.5 * dinh(f, 2600, 0.5)) * (1 + 0.5 * troi(r, m, 40, False))
    dat(x, can(vai * bao(m, [(0, 0.06), (0.015, 1), (0.06, 0.5), (0.14, 0.0005)]), -23), 0)
    a = 0.034 + r.uniform(0, 0.008)
    dat(x, can(go(r, mau(0.38), [(587 * r.uniform(0.99, 1.01), 0.8, 0.06), (1618, 0.6, 0.034), (2790, 0.6, 0.02), (4150, 0.45, 0.011)], 0.3), -15), a)
    dat(x, can(go(r, mau(0.14), mode(r, r.uniform(860, 1040), 7, 0.018, 0.4), 0.3), -19), a + 0.004)
    dat(x, can(go(r, mau(0.18), [(205, 1, 0.03), (330, 0.7, 0.022)], 2.0), -20), a)
    k = 0.15 + r.uniform(-0.01, 0.01)
    dat(x, can(go(r, mau(0.1), mode(r, 1350, 6, 0.01, 0.4), 0.2), -19), k)
    dat(x, can(go(r, mau(0.12), [(270, 1, 0.018), (510, 0.8, 0.012)], 1.2), -21), k + 0.003)
    return qua_mu(bao_hoa(x, 1.3), he=0.5)


def _tia_dien(r, n, day, sang, vong=False):
    """Tia hồ quang: nhịp phóng không đều, mỗi nhịp là chùm xẹt rất ngắn."""
    return lach_tach(r, n, day, [(sang * 0.55, 1, 0.0022), (sang, 0.9, 0.0014), (sang * 1.7, 0.5, 0.0009)], vong, 0.5)


def tether_fire(r):
    """Tụ xả đánh phựt, luồng plasma duỗi ra rồi xẹt tắt."""
    n = mau(0.62)
    f = duong(n, [(0, 1250), (0.035, 620), (0.13, 270), (0.62, 175)])
    e = bao(n, [(0, 0.05), (0.004, 1), (0.07, 0.6), (0.22, 0.16), (0.62, 0.0002)])
    p = 2 * np.pi * np.cumsum(f) / SR
    than = np.sin(p + 2.6 * e * np.sin(1.503 * p) + 1.2 * e * troi(r, n, 160, False))
    gio = nhieu_ve(r, n, lambda t, g: dinh(g, 600 + 2300 * np.exp(-np.maximum(t, 0) / 0.07), 0.5) + 0.3 * dinh(g, 340, 0.5))
    x = can(than * e, -15) + can(gio * bao(n, [(0, 0.05), (0.008, 1), (0.1, 0.45), (0.3, 0.06), (0.62, 0.0002)]), -16)
    x += can(_tia_dien(r, n, 90 + 700 * np.exp(-truc(n) / 0.12), 2600) * bao(n, [(0, 0.3), (0.02, 1), (0.25, 0.35), (0.62, 0.003)]), -18)
    dat(x, can(go(r, mau(0.25), [(128, 1, 0.05), (236, 0.7, 0.035), (520, 0.5, 0.016)], 1.6), -17), 0)
    return qua_mu(bao_hoa(x, 1.7), he=0.6)


def tether_hold(r):
    """Luồng giữ căng như dây đang kéo: ù điện thấp đập chậm, xẹt lăn tăn. Cao độ do bộ phát tăng theo tiến độ."""
    n = mau(4)
    t = truc(n)
    x = np.zeros(n)
    rung = 0.35 * troi(r, n, 2.5)
    for f, a in [(110, 1), (110.5, 0.7), (165, 0.6), (220.25, 0.7), (330, 0.5), (440.5, 0.42), (550, 0.26), (660.25, 0.26), (990, 0.14), (1320.5, 0.09)]:
        x += a * np.sin(2 * np.pi * f * t + r.uniform(0, 6) + rung * f / 98) * (1 + 0.16 * troi(r, n, 6))
    # Bão hòa trên bản cuốn vòng để mối nối vẫn khớp
    d = mau(0.5)
    x = bao_hoa(np.concatenate([x[-d:], x, x[:d]]), 2.0)[d:d + n]
    gio = nhieu_ve(r, n, lambda u, f: dinh(f, 1500 * 2 ** (0.35 * np.sin(2 * np.pi * u * 0.75)), 0.3) + 0.5 * dinh(f, 640, 0.3), True)
    day = 170 * np.exp(0.5 * troi(r, n, 5))
    y = can(x, -20, True) + can(gio * (1 + 0.3 * troi(r, n, 9)), -26, True) + can(_tia_dien(r, n, day, 2700, True), -27, True)
    return qua_mu(y, True, 0.65)


def capture(sao):
    """Bong bóng plasma khép lại đánh pốp, rồi hợp âm gõ ấm. 1, 2, 3 sao thêm nốt."""
    def ham(r):
        n = mau([1.0, 1.2, 1.55][sao - 1])
        x = np.zeros(n)
        m = mau(0.11)
        dat(x, sin_theo(duong(m, [(0, 240), (0.03, 420), (0.11, 830)])) * bao(m, [(0, 0.05), (0.004, 1), (0.03, 0.6), (0.11, 0.0005)]) * 0.5, 0, 1.0)
        dat(x, 0.5 * nhieu_ve(r, m, lambda t, f: dinh(f, 1300, 0.6)) * bao(m, [(0, 0.1), (0.002, 1), (0.015, 0.2), (0.11, 0.0005)]), 0, 0.9)
        dat(x, can(go(r, mau(0.2), [(158, 1, 0.04), (260, 0.7, 0.03)], 2), -18), 0)
        not_nhac = [[(293.7, 0.075, 0.8), (440, 0.075, 0.9)], [(293.7, 0.075, 0.8), (440, 0.075, 0.8), (587.3, 0.165, 0.9)],
                    [(293.7, 0.075, 0.8), (440, 0.075, 0.7), (587.3, 0.155, 0.8), (740, 0.235, 0.8), (880, 0.315, 0.85)]][sao - 1]
        for f, luc, muc in not_nhac:  # thanh gỗ kim loại nhỏ: có tiếng búa, họa âm giãn, hai bên lệch nhau chút nên lung linh
            dat(x, can(go(r, mau(1.25), [(f, 1, 0.24), (f * 2.01, 0.45, 0.15), (f * 2.99, 0.2, 0.1), (f * 3.93, 0.34, 0.07), (f * 6.4, 0.2, 0.03), (f * 9.1, 0.14, 0.015)], 0.7, 0.2, 0.0035), -17 + 20 * np.log10(muc)), luc)
            dat(x, can(go(r, mau(0.05), mode(r, 1500, 5, 0.006, 0.4), 0.3), -30), luc)
        return qua_mu(vang(x, phong(r, 0.6, 16, 2600), 0.2), he=0.35)
    return ham


def stasis_fire(r):
    """Buồng hơi phụt trầm và gọn, kim lao đi nhỏ dần."""
    n = mau(0.62)
    x = can(sin_theo(duong(n, [(0, 220), (0.04, 120), (0.2, 74), (0.62, 62)])) * bao(n, [(0, 0.05), (0.005, 1), (0.07, 0.55), (0.2, 0.04), (0.62, 0.0001)]), -16)
    x += can(nhieu_ve(r, n, lambda t, f: dinh(f, 430 + 1100 * np.exp(-np.maximum(t, 0) / 0.045), 0.65)) * bao(n, [(0, 0.05), (0.004, 1), (0.05, 0.6), (0.16, 0.1), (0.4, 0.002), (0.62, 0.0001)]), -13)
    kim = duong(n, [(0, 2700), (0.1, 2300), (0.3, 1500), (0.62, 1050)])
    k = lambda t: kim[np.clip((t * SR).astype(int), 0, n - 1)]
    x += can(nhieu_ve(r, n, lambda t, f: dinh(f, k(t), 0.13) + 0.35 * dinh(f, k(t) * 1.5, 0.14)) * bao(n, [(0, 0.001), (0.02, 0.05), (0.06, 1), (0.2, 0.4), (0.45, 0.03), (0.62, 0.0002)]), -20)
    dat(x, can(go(r, mau(0.12), mode(r, 780, 7, 0.014, 0.4), 0.3), -17), 0)
    dat(x, can(go(r, mau(0.08), mode(r, 1150, 5, 0.008), 0.3), -28), 0.13)
    return qua_mu(bao_hoa(x, 1.6), he=0.6)


def rifle_fire(r):
    """Phát nổ khô, thân plasma sập từ cao xuống trầm, khung súng rung, đuôi vang tối qua bãi xác tàu."""
    n = mau(1.9)
    f = duong(n, [(0, 2400), (0.02, 820), (0.09, 230), (0.35, 105), (1.9, 80)])
    e = bao(n, [(0, 0.1), (0.002, 1), (0.05, 0.75), (0.2, 0.16), (0.6, 0.004), (1.9, 0.0001)])
    p = 2 * np.pi * np.cumsum(f) / SR
    x = can(np.sin(p + 3.4 * e * np.sin(0.707 * p) + 0.8 * e * troi(r, n, 220, False)) * e, -13)
    x += can(sin_theo(duong(n, [(0, 150), (0.05, 82), (0.4, 47), (1.9, 40)])) * bao(n, [(0, 0.05), (0.004, 1), (0.14, 0.55), (0.45, 0.03), (1.9, 0.0001)]), -17)
    x += can(nhieu_ve(r, n, lambda t, g: dinh(g, 600 + 3000 * np.exp(-np.maximum(t, 0) / 0.05), 0.85)) * bao(n, [(0, 0.2), (0.0015, 1), (0.03, 0.55), (0.14, 0.1), (0.5, 0.002), (1.9, 0.0001)]), -11)
    x = bao_hoa(x, 3.0)
    dat(x, can(go(r, mau(0.6), [(233, 0.8, 0.09), (527, 0.8, 0.07), (861, 0.7, 0.05), (1427, 0.6, 0.032), (2210, 0.5, 0.02), (3300, 0.4, 0.01)], 0.3), -17), 0.004)
    x += can(_tia_dien(r, n, 900 * np.exp(-truc(n) / 0.09), 2400) * bao(n, [(0, 0.3), (0.03, 1), (0.4, 0.05), (1.9, 0.0001)]), -21)
    return qua_mu(vang(x, loc(phong(r, 1.7, 70, 700, 0.7), 'low', 1700, 1), 0.24), he=0.55)


# ---- Trạm và giao diện ----

def _coi(r, n, not_, doan, be, thu):
    """Còi hơi: màng rung nhiều họa âm, càng to càng sáng. doan: [(giây, dài)], be: Hz vành loa, thu: độ long máy."""
    x = np.zeros(n)
    for luc, dai in doan:
        m = mau(dai + 0.2)
        t = truc(m)
        e = bao(m, [(0, 0.02), (0.035, 0.7), (0.09, 1), (dai, 0.85), (dai + 0.07, 0.08), (dai + 0.2, 0.0003)])
        for f0, a in not_:
            f = f0 * (1 - 0.055 * np.exp(-t / 0.03) - 0.05 * np.clip((t - dai) / 0.1, 0, 1)) * (1 + thu * 0.006 * troi(r, m, 11, False))
            p = 2 * np.pi * np.cumsum(f) / SR
            y = sum(np.sin(k * p + 0.3 * k) * k ** (-1.9 + 1.05 * e) for k in range(1, int(7000 / f0)))
            dat(x, y * e * (1 + thu * 0.1 * troi(r, m, 26, False)), luc, a)
        dat(x, nhieu_ve(r, m, lambda t, f: dinh(f, 1900, 0.8)) * e, luc, 0.12)
    f = [(30, -30), (be * 0.35, -9), (be * 0.7, 0), (be, 5), (be * 1.6, 0), (be * 2.4, 3), (be * 4, -9), (12000, -40)]
    from dsp import pha_toi_thieu
    return np.convolve(bao_hoa(x, 1.5), pha_toi_thieu(f, 2048), 'full')[:n]


def ship_dock(tau):
    """Còi riêng của tàu rồi hai kẹp neo sập, thủy lực xả. Khớp 3 giây tàu trôi vào bến."""
    def ham(r):
        n = mau(4.7)
        if tau == 'TA01':  # Loose Bolt của Tikko: tàu gom phế liệu, còi già hơi lạc, một ngắn một dài
            x = _coi(r, n, [(155.6, 1), (196.9, 0.8), (233.5, 0.35)], [(0, 0.2), (0.36, 0.85)], 620, 1.0)
        else:  # TA02: tàu vội, hai tiếng gọn, cao hơn
            x = _coi(r, n, [(277.2, 1), (369.99, 0.8)], [(0, 0.13), (0.24, 0.24)], 980, 0.25)
        x *= 0.32 / np.sqrt((x ** 2)[:mau(1.2)].mean())
        kep = np.zeros(n)
        for luc, muc in [(2.85, 1), (3.18, 0.8)]:
            dat(kep, go(r, mau(1.0), mode(r, 74, 12, 0.3, 0.35), 3.0, 0.5), luc, 2.4 * muc)
            dat(kep, go(r, mau(0.5), mode(r, 310, 9, 0.09, 0.5), 0.7, 0.5), luc + 0.006, 1.5 * muc)
            dat(kep, go(r, mau(0.2), mode(r, 1150, 6, 0.022, 0.6), 0.3, 0.5), luc + 0.03, 0.7 * muc)
        xa = nhieu_ve(r, n, lambda t, f: dinh(f, 2100 - 900 * np.clip(t - 3.27, 0, 1), 0.6) + 0.5 * dinh(f, 600, 0.5))
        kep += 0.3 * xa * bao(n, [(0, 0.0001), (3.23, 0.0002), (3.31, 1), (3.52, 0.5), (4.1, 0.03), (4.7, 0.0001)])
        keo = nhieu_ve(r, n, lambda t, f: dinh(f, 95, 0.5) + 0.4 * dinh(f, 260, 0.4)) * bao(n, [(0, 0.01), (1.4, 0.06), (2.77, 0.3), (2.87, 0.02), (4.7, 0.0001)])
        return loc(vang(x + bao_hoa(kep, 1.7) * 0.6 + keo, phong(r, 1.1, 34, 2200), 0.22), 'low', 9000, 1)
    return ham


def ui(kieu):
    """Nút cơ của bảng điều khiển cũ: lẫy chạm, thân bảng đáp, có nảy lên."""
    def ham(r):
        n = mau({'click': 0.11, 'hover': 0.06, 'confirm': 0.42, 'cancel': 0.26}[kieu])
        x = np.zeros(n)
        lay = lambda: go(r, mau(0.05), [(r.uniform(1750, 1950), 0.9, 0.006), (3150 * r.uniform(0.96, 1.04), 0.8, 0.004), (5200, 0.7, 0.003), (7900, 0.45, 0.002)], 0.1, 0.08) * 1.5
        than = lambda f, tat: go(r, mau(0.1), [(f, 1, tat), (f * 2.3, 0.5, tat * 0.6)], 1.2, 0.08)
        if kieu == 'hover':
            dat(x, go(r, mau(0.05), [(1320, 0.8, 0.006), (2700, 0.6, 0.004), (4900, 0.4, 0.002)], 0.2), 0)
            dat(x, than(410, 0.006), 0, 0.4)
        elif kieu == 'click':
            dat(x, lay(), 0)
            dat(x, than(r.uniform(300, 335), 0.014), 0.0015, 1.1)
            dat(x, lay(), 0.043 + r.uniform(0, 0.006), 0.32)
        elif kieu == 'confirm':
            dat(x, lay(), 0, 0.9)
            dat(x, than(300, 0.016), 0.001, 1.1)
            for f, luc, muc in [(523.3, 0.012, 0.55), (784, 0.085, 0.62)]:
                dat(x, go(r, mau(0.33), [(f, 1, 0.075), (f * 2, 0.25, 0.04), (f * 3.93, 0.16, 0.016)], 0.9, 0.2), luc, muc)
        else:
            dat(x, lay(), 0, 0.6)
            dat(x, than(230, 0.022), 0.001, 1.3)
            dat(x, go(r, mau(0.2), [(392, 1, 0.045), (784, 0.2, 0.02)], 1.2, 0.2), 0.01, 0.5)
            dat(x, go(r, mau(0.18), [(293.7, 1, 0.05), (587, 0.18, 0.02)], 1.4, 0.2), 0.07, 0.55)
        return vang(x, phong(r, 0.08, 6, 3000), 0.1)
    return ham


# ---- Âm nền, stereo ----

def _hai_tai(r, x, ir_dai, som, sang, uot):
    """Hai tai nghe hai bản vang khác nhau của cùng một nguồn, trên vòng tròn."""
    return np.stack([vang(x, phong(r, ir_dai, som, sang), uot, True) for _ in range(2)], 1)


def station_hum(r):
    """Trạm đang sống: biến áp ù, quạt gió, hai đường ống cộng hưởng, đèn rè rất nhỏ, thỉnh thoảng ống giãn đánh cộc."""
    n = mau(24)
    t = truc(n)
    k = lambda hz: round(hz * 24) / 24  # số vòng nguyên trong 24 giây
    giua = np.zeros(n)
    for f, a in [(50, 0.45), (50.17, 0.2), (100, 0.75), (100.25, 0.4), (150, 0.4), (200.08, 0.36), (250, 0.16), (300, 0.17), (400, 0.07)]:
        giua += a * np.sin(2 * np.pi * k(f) * t + r.uniform(0, 6)) * (1 + 0.1 * troi(r, n, 0.3))
    den = sum(np.sin(2 * np.pi * 100 * j * t + r.uniform(0, 6)) * j ** -0.4 for j in range(14, 30)) * (1 + 0.35 * troi(r, n, 1.5))
    y = np.stack([giua * 0.12 + den * 0.003] * 2, 1)
    for i in range(2):
        cham = troi(r, n, 0.18)
        c = lambda u: cham[np.minimum((u * SR).astype(int), n - 1)]
        y[:, i] += 0.75 * nhieu_ve(r, n, lambda u, f: (f / 200) ** -0.55 * (f < 6000) * dinh(f, 330, 1.5), True) * (1 + 0.07 * cham)
        y[:, i] += 0.42 * nhieu_ve(r, n, lambda u, f: dinh(f, 318 * 2 ** (0.03 * c(u)), 0.045) + 0.7 * dinh(f, 476, 0.04) + 0.3 * dinh(f, 905, 0.05), True) * (1 + 0.35 * cham)
    coc = np.zeros(n)
    for luc, goc, muc in [(3.7, 270, 0.5), (4.05, 268, 0.22), (11.2, 188, 0.7), (18.9, 342, 0.38), (19.4, 341, 0.3), (19.6, 343, 0.14)]:
        dat(coc, go(r, mau(1.2), mode(r, goc, 8, 0.12, 0.7), 2.2), luc, muc, True)
    y += 0.8 * loc_vong(_hai_tai(r, coc, 1.3, 40, 1500, 0.8), 2600)
    return pho(y, [(20, -30), (40, -3), (90, 0), (2500, 0), (6000, -6), (12000, -20), (24000, -50)])


def loc_vong(x, f):
    return pho(x, [(20, 0), (f, -3), (f * 2, -12), (f * 4, -26), (24000, -60)])


def helmet_breath(chu_ky, so, cao):
    """Thở trong mũ. chu_ky: giây một hơi. Càng thiếu Oxy càng nhanh, nông và sáng. Mỗi hơi lệch nhau một chút."""
    def ham(r):
        n = mau(chu_ky * so)
        x = np.zeros(n)
        for i in range(so):
            t0 = i * chu_ky + (r.uniform(-0.03, 0.03) * chu_ky if i else 0.0)
            hit = chu_ky * r.uniform(0.33, 0.38)
            tho = chu_ky * r.uniform(0.44, 0.5)
            dat(x, _hoi(r, mau(hit * 1.02), 'hit', hit, cao * r.uniform(0.96, 1.04)), t0, (0.62 + 0.3 * (cao - 1) * 4) * r.uniform(0.85, 1.12), True)
            dat(x, _hoi(r, mau(tho * 1.02), 'tho', tho, cao * r.uniform(0.96, 1.04)), t0 + hit + 0.05 * chu_ky, r.uniform(0.85, 1.1), True)
            dat(x, go(r, mau(0.06), mode(r, 830, 5, 0.007), 0.5), t0 + hit + 0.035 * chu_ky, 0.09, True)  # van thở
        x = pho(x, [(20, -30), (90, -12), (220, 2), (330, 4), (520, 0), (1800, 0), (3500, -5), (6500, -16), (12000, -34), (24000, -60)])
        y = _hai_tai(r, x, 0.055, 5, 2500, 0.35)
        for i in range(2):  # quạt lọc khí của bộ đồ, luôn chạy
            y[:, i] += 0.03 * nhieu_ve(r, n, lambda u, f: dinh(f, 260, 0.9) + 0.25 * dinh(f, 1100, 0.5), True)
        return np.roll(y, mau(0.05 * chu_ky), axis=0)  # mối nối nằm ở khoảng nghỉ giữa hai hơi
    return ham


def void_outer(r):
    """Gần như trống. Một nền rất trầm, vỏ xác lớn rè từng cụm, thép xa oằn mình vài lần, không lần nào cách đều."""
    n = mau(40)
    y = np.zeros((n, 2))
    for i in range(2):
        cham = troi(r, n, 0.08)
        c = lambda u: cham[np.minimum((u * SR).astype(int), n - 1)]
        y[:, i] += 1.0 * nhieu_ve(r, n, lambda u, f: dinh(f, 62 * 2 ** (0.15 * c(u)), 0.55) + 0.3 * dinh(f, 175, 0.5) + 0.05 * dinh(f, 620, 0.7), True) * (1 + 0.3 * cham)
    xa = np.zeros(n)
    for luc, dai, goc, muc in [(5.5, 4.2, 93, 1.0), (15.8, 3.0, 137, 0.6), (17.9, 5.0, 71, 0.85), (30.6, 3.6, 118, 0.75)]:
        m = mau(dai)
        t = truc(m)
        keo = np.sin(np.pi * np.clip(t / dai, 0, 1)) ** 1.6
        dinh_truot = np.maximum(0, 1 + 0.75 * troi(r, m, 13, False)) * keo
        g = 1 + 0.035 * np.sin(np.pi * t / dai * r.uniform(0.8, 1.4)) * r.choice([-1, 1]) + 0.004 * troi(r, m, 5, False)
        oan = sum(a * np.sin(2 * np.pi * np.cumsum(f * g) / SR + r.uniform(0, 6)) * (1 + 0.4 * troi(r, m, 3, False)) for f, a, _ in mode(r, goc, 9, 1, 0.75))
        dat(xa, oan * dinh_truot, luc, 0.34 * muc, True)
    for luc, goc, muc in [(11.3, 158, 0.7), (24.4, 104, 1.0), (24.9, 214, 0.35), (36.2, 131, 0.55)]:  # va xa
        dat(xa, go(r, mau(3), mode(r, goc, 10, 0.75, 0.55), 6), luc, 1.5 * muc, True)
    y += loc_vong(_hai_tai(r, xa, 3.6, 120, 700, 1.5), 900)
    cum = np.exp(1.5 * troi(r, n, 0.12) - 1.6)
    re = lach_tach(r, n, 26 * cum, mode(r, 520, 6, 0.012, 0.6), True, 0.8)
    y += 0.42 * _hai_tai(r, re, 0.5, 20, 1500, 0.5)
    return pho(y, [(20, -20), (38, -2), (60, 0), (300, 0), (900, -2), (2200, -8), (4500, -20), (9000, -40), (24000, -70)])


def step(r):
    """Đế cao su dậm xuống sàn kim loại: cú bịch trầm, tấm sàn ngân rất ngắn, đế miết nhẹ."""
    n = mau(0.14)
    x = can(go(r, n, [(r.uniform(85, 112), 1, 0.022), (r.uniform(150, 190), 0.5, 0.016)], 5), -18)
    dat(x, can(go(r, mau(0.09), mode(r, r.uniform(250, 340), 5, 0.016), 2.5), -21), 0.002)
    mie = nhieu_ve(r, n, lambda t, f: dinh(f, r.uniform(650, 850), 0.7))
    x += can(mie * bao(n, [(0, 0.02), (0.006, 1), (0.03, 0.25), (0.07, 0.03), (0.14, 0.0005)]), -24)
    return loc(bao_hoa(x, 1.6), 'low', 2800, 1)  # ép bớt đỉnh, để Opus giải ra không chạm -1 dBFS


# ---- Đợt 2: cửa ----

def _dap(r, n, diem, muc_do):
    """Đường bao rồi mức: lối viết gọn cho một lớp nhiễu hơi."""
    return can(nhieu_ve(r, n, diem[0]) * bao(n, diem[1]), muc_do)


def _sap(r, x, luc, goc, muc):
    """Chốt hay kẹp thép sập: tấm ngân trầm cộng tiếng lẫy."""
    dat(x, can(go(r, mau(0.5), mode(r, goc, 10, 0.09, 0.45), 1.6, 0.5), muc), luc)
    dat(x, can(go(r, mau(0.09), mode(r, goc * 6, 5, 0.01, 0.5), 0.3, 0.4), muc - 7), luc)


def airlock_cycle(r):
    """Kẹp mở, khí xả dài tụt áp, cửa trượt ra rồi đóng sập lại."""
    n = mau(2.5)
    x = np.zeros(n)
    _sap(r, x, 0, 130, -13)
    x += _dap(r, n, (lambda t, f: dinh(f, 2600 - 1500 * np.clip(t / 1.2, 0, 1), 0.7) + 0.5 * dinh(f, 500, 0.6),
                     [(0, 0.001), (0.08, 0.05), (0.14, 1), (0.5, 0.45), (1.2, 0.03), (2.5, 0.0001)]), -15)
    x += _dap(r, n, (lambda t, f: dinh(f, 190, 0.45) + 0.4 * dinh(f, 620, 0.3),
                     [(0, 0.001), (0.6, 0.02), (0.8, 1), (1.6, 0.7), (1.85, 0.02), (2.5, 0.0001)]), -20)
    x += can(sin_theo(duong(n, [(0, 70), (0.6, 95), (1.6, 120), (2.5, 80)])) * bao(n, [(0, 0.001), (0.65, 0.02), (0.85, 1), (1.75, 0.5), (1.9, 0.001), (2.5, 0.0001)]), -24)
    _sap(r, x, 1.95, 96, -12)
    _sap(r, x, 2.12, 210, -19)
    return qua_mu(vang(bao_hoa(x, 1.6), phong(r, 0.8, 26, 2000), 0.16), he=0.45)


def airlock_breath(r):
    """Khóa khí cạch, rồi một hơi hít sâu nhẹ người."""
    n = mau(1.5)
    x = np.zeros(n)
    _sap(r, x, 0, 260, -16)
    dat(x, can(_hoi(r, mau(0.95), 'hit', 0.9, 0.92), -17), 0.3)
    dat(x, can(go(r, mau(0.1), mode(r, 830, 5, 0.009), 0.4), -27), 1.3)
    return qua_mu(vang(x, phong(r, 0.4, 12, 2500), 0.12), he=0.4)


def door_unlock(r):
    """Điện cấp vào trụ, rơ le đóng, hai chốt nặng rút ra."""
    n = mau(1.9)
    t = truc(n)
    x = can((sin_theo(duong(n, [(0, 55), (0.7, 108), (1.9, 110)])) + 0.5 * sin_theo(duong(n, [(0, 165), (0.7, 325), (1.9, 330)])))
            * bao(n, [(0, 0.05), (0.1, 0.2), (0.65, 1), (0.9, 0.5), (1.6, 0.03), (1.9, 0.0001)]), -20)
    x += can(_tia_dien(r, n, 380 * np.exp(-t / 0.25), 2400) * bao(n, [(0, 1), (0.6, 0.2), (1.9, 0.0001)]), -24)
    for luc in (0, 0.11):
        dat(x, can(go(r, mau(0.08), mode(r, 1200, 5, 0.008), 0.3), -20), luc)
    _sap(r, x, 0.72, 88, -10)
    _sap(r, x, 1.02, 112, -12)
    return qua_mu(vang(bao_hoa(x, 1.7), phong(r, 1.0, 30, 1800), 0.18), he=0.45)


# ---- Đợt 2: Fabricator ----

def session_start(r):
    """Nguyên liệu lăn xuống phễu, máy lên vòng, chuông mở cảng."""
    n = mau(1.9)
    x = np.zeros(n)
    for i in range(11):
        luc = i * 0.055 + r.uniform(0, 0.025)
        dat(x, can(go(r, mau(0.2), mode(r, r.uniform(240, 520), 7, 0.025, 0.45), 0.7, 0.5), -19 - i * 0.5), luc)
    x += can(sum(sin_theo(duong(n, [(0, 30), (0.5, 40), (1.3, 100), (1.9, 100)]) * k, k) / k for k in range(1, 9))
             * bao(n, [(0, 0.001), (0.45, 0.05), (1.3, 1), (1.6, 0.4), (1.9, 0.0001)]), -20)
    for f, luc in [(392, 1.05), (587.3, 1.19)]:
        dat(x, can(go(r, mau(0.7), [(f, 1, 0.16), (f * 2.01, 0.3, 0.08), (f * 3.9, 0.15, 0.03)], 0.9, 0.2), -20), luc)
    return vang(x, phong(r, 0.6, 20, 2500), 0.15)


def fabricator_loop(r):
    """Máy chế: mô tơ đều, búa ép hai nhịp mỗi giây, băng chuyền sột soạt. Vòng 4 giây."""
    n = mau(4)
    t = truc(n)
    moto = sum(np.sin(2 * np.pi * 55 * k * t + r.uniform(0, 6)) * k ** -0.9 for k in range(1, 14))
    y = can(moto * (1 + 0.1 * np.sin(2 * np.pi * 4 * t)), -22, True)
    bang = nhieu_ve(r, n, lambda u, f: dinh(f, 900, 0.8) + 0.4 * dinh(f, 2400, 0.5), True)
    y += can(bang * (0.6 + 0.4 * np.sin(2 * np.pi * 6 * t) ** 2), -27, True)
    bua = np.zeros(n)
    for i in range(8):
        dat(bua, go(r, mau(0.3), mode(r, 150 if i % 2 == 0 else 205, 8, 0.045, 0.6), 1.4, 0.4), i * 0.5 + 0.06, 1 if i % 2 == 0 else 0.6, True)
    y += can(bua, -20, True)
    return pho(y, [(20, -30), (50, -2), (200, 0), (2000, -1), (5000, -10), (12000, -26), (24000, -60)])


def product_ready(r):
    """Khay đẩy thành phẩm ra quầy, chuông máy một tiếng đôi."""
    n = mau(1.1)
    x = np.zeros(n)
    dat(x, can(go(r, mau(0.2), mode(r, 290, 8, 0.03, 0.5), 1.0, 0.4), -17), 0)
    for f, luc, muc in [(880, 0.07, -15), (1318.5, 0.19, -16)]:
        dat(x, can(go(r, mau(0.85), [(f, 1, 0.2), (f * 2.76, 0.22, 0.06), (f * 5.4, 0.08, 0.02)], 0.7, 0.15), muc), luc)
    return vang(x, phong(r, 0.5, 14, 3000), 0.14)


def heat_warning(r):
    """Hơi rít qua khe, phồng lên từng nhịp gấp. Vòng 2 giây."""
    n = mau(2)
    t = truc(n)
    nhip = 0.5 - 0.5 * np.cos(2 * np.pi * 2 * t)
    rit = nhieu_ve(r, n, lambda u, f: dinh(f, 3100, 0.22) + 0.5 * dinh(f, 5200, 0.3) + 0.3 * dinh(f, 1500, 0.4), True)
    coi = sin_theo(1568 * (1 + 0.03 * nhip)) + 0.3 * sin_theo(2349 * (1 + 0.03 * nhip))
    y = can(rit * (0.25 + 0.75 * nhip ** 2), -18, True) + can(coi * nhip ** 3, -24, True)
    return pho(y, [(20, -40), (400, -6), (1500, 0), (6000, -2), (11000, -18), (24000, -60)])


def machine_stop(r):
    """Cầu dao nhảy, mô tơ tụt vòng nặng nề, xì một hơi."""
    n = mau(1.8)
    x = np.zeros(n)
    _sap(r, x, 0, 115, -11)
    f = duong(n, [(0, 110), (0.15, 90), (0.8, 38), (1.8, 24)])
    x += can(sum(sin_theo(f * k, k) * k ** -0.9 for k in range(1, 12)) * bao(n, [(0, 0.3), (0.03, 1), (0.6, 0.5), (1.2, 0.08), (1.8, 0.0001)]), -16)
    x += _dap(r, n, (lambda t, f: dinh(f, 1800, 0.7), [(0, 0.001), (0.7, 0.02), (0.85, 1), (1.2, 0.12), (1.8, 0.0001)]), -22)
    return vang(bao_hoa(x, 1.6), phong(r, 0.7, 22, 1800), 0.16)


def cooling_vent(r):
    """Van làm mát mở hết: hơi phun mạnh, ống rung. Vòng 2,5 giây."""
    n = mau(2.5)
    hoi = nhieu_ve(r, n, lambda u, f: dinh(f, 2300, 1.0) + 0.5 * dinh(f, 620, 0.7) + 0.35 * dinh(f, 6000, 0.6), True)
    ong = nhieu_ve(r, n, lambda u, f: dinh(f, 140, 0.35), True)
    y = can(hoi * (1 + 0.12 * troi(r, n, 11)), -18, True) + can(ong, -25, True)
    return pho(y, [(20, -30), (80, -3), (400, 0), (6000, -2), (11000, -16), (24000, -60)])


# ---- Đợt 2: sửa khoang ----

def repair_confirm(r):
    """Mỏ hàn xẹt hai đoạn, rồi súng vặn ốc siết hai phát."""
    n = mau(1.6)
    han = _tia_dien(r, n, 900, 3000) * (1 + 0.3 * troi(r, n, 20, False))
    x = can(han * bao(n, [(0, 0.3), (0.01, 1), (0.28, 0.8), (0.33, 0.01), (0.4, 1), (0.62, 0.7), (0.68, 0.001), (1.6, 0.0001)]), -18)
    for luc in (0.82, 1.14):
        m = mau(0.24)
        f = duong(m, [(0, 90), (0.06, 190), (0.18, 150), (0.24, 60)])
        sung = sum(sin_theo(f * k, k) * k ** -0.6 for k in range(1, 14)) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 34 * truc(m))))
        dat(x, can(sung * bao(m, [(0, 0.1), (0.01, 1), (0.18, 0.8), (0.24, 0.001)]), -17), luc)
        _sap(r, x, luc + 0.2, 340, -19)
    return vang(bao_hoa(x, 1.5), phong(r, 0.5, 18, 2500), 0.14)


def room_online(r):
    """Cầu dao đóng, đèn bật từng dãy, quạt và biến áp lên tiếng."""
    n = mau(2.8)
    x = np.zeros(n)
    _sap(r, x, 0, 100, -14)
    for i, luc in enumerate((0.45, 0.75, 1.05)):
        _sap(r, x, luc, 190 + 35 * i, -17)
        dat(x, can(go(r, mau(0.4), [(400 * (1 + 0.25 * i), 1, 0.09), (800 * (1 + 0.25 * i), 0.3, 0.05)], 1.0), -22), luc + 0.02)
    e = bao(n, [(0, 0.001), (0.5, 0.02), (1.6, 1), (2.2, 0.55), (2.8, 0.0001)])
    u = sum(sin_theo(np.full(n, f), r.uniform(0, 6)) * a for f, a in [(100, 1), (100.6, 0.6), (200, 0.45), (300, 0.2), (400, 0.12)])
    quat = nhieu_ve(r, n, lambda t, f: dinh(f, 200 + 250 * np.clip(t / 1.8, 0, 1), 0.9))
    x += can(u * e, -20) + can(quat * e, -22)
    return vang(x, phong(r, 0.9, 30, 2000), 0.18)


# ---- Đợt 2: hai lưỡi cắt ----

def mine_thermal(r):
    """Một nhịp cắt nhiệt: lưỡi xèo trên băng, hơi bốc, vài vết rạn lách tách."""
    n = mau(0.56)
    b = bao(n, [(0, 0.08), (0.02, 1), (0.34, 0.8), (0.48, 0.15), (0.56, 0.0003)])
    xeo = nhieu_ve(r, n, lambda t, f: dinh(f, r.uniform(3300, 4100), 0.6) + 0.6 * dinh(f, 1600, 0.45)) * (1 + 0.35 * troi(r, n, 35, False))
    ran = lach_tach(r, n, 70, [(1350, 1, 0.012), (2300, 0.8, 0.008), (3900, 0.5, 0.004)], tan=0.8)
    u = sin_theo(np.full(n, r.uniform(205, 225))) + 0.4 * sin_theo(np.full(n, 440.0))
    x = can(xeo * b, -18) + can(ran * b, -18) + can(u * b, -23)
    return qua_mu(bao_hoa(x, 1.5), he=0.55)


def mine_salvage(r):
    """Đĩa cưa rít lên rồi trầm xuống khi ăn vào kim loại, mối gắn bật."""
    n = mau(0.6)
    b = bao(n, [(0, 0.06), (0.04, 0.9), (0.12, 1), (0.4, 0.8), (0.52, 0.1), (0.6, 0.0003)])
    f = duong(n, [(0, 520), (0.08, 760), (0.16, 470), (0.42, 440), (0.6, 600)]) * r.uniform(0.96, 1.04)
    rang = bao_hoa(sin_theo(f) + 0.7 * sin_theo(f * 2.01) + 0.5 * sin_theo(f * 3.48) + 0.3 * sin_theo(f * 5.2), 2.5)
    mat = nhieu_ve(r, n, lambda t, g: dinh(g, 2100, 0.5) + 0.5 * dinh(g, 900, 0.5)) * (1 + 0.5 * np.sin(2 * np.pi * 47 * truc(n)))
    x = can(rang * b, -19) + can(mat * b, -19)
    dat(x, can(go(r, mau(0.14), mode(r, r.uniform(300, 380), 8, 0.02, 0.4), 0.4, 0.5), -16), 0.45)
    return qua_mu(bao_hoa(x, 1.6), he=0.65)


# ---- Đợt 2: Driftlife ----

def _hong(r, n, f, eq, rung=0.0, hz=30.0):
    """Cổ họng sinh vật: họa âm theo đường cao độ f, run theo hz, rồi ép qua khoang cộng hưởng eq."""
    f = f * (1 + 0.025 * troi(r, n, 14, False))
    y = sum(sin_theo(f * k, r.uniform(0, 6)) * k ** -0.8 for k in range(1, 16))
    y = y * (1 - rung * (0.5 - 0.5 * np.cos(2 * np.pi * np.cumsum(hz * (1 + 0.15 * troi(r, n, 3, False))) / SR)))
    y += 0.25 * r.standard_normal(n) * np.abs(y)
    return pho(np.concatenate([y, np.zeros(mau(0.05))]), eq)[:n]


def _tach(r, x, luc, goc, muc):
    dat(x, can(go(r, mau(0.08), [(goc, 1, 0.006), (goc * 1.73, 0.6, 0.004), (goc * 2.6, 0.35, 0.002)], 0.2, 0.4), muc), luc)


_EQ_HONG = {  # khoang miệng từng loài
    'moth': [(100, -30), (500, -8), (1100, 0), (2200, -6), (5000, -18), (24000, -60)],
    'ray': [(100, -30), (600, -6), (1700, 0), (3000, -4), (6000, -20), (24000, -60)],
    'krill': [(200, -40), (1200, -8), (2600, 0), (4200, -6), (9000, -24), (24000, -60)],
    'eel': [(40, -12), (130, 0), (420, 2), (900, -6), (2500, -16), (24000, -60)],
    'maw': [(25, -8), (60, 0), (180, 3), (480, -2), (1200, -12), (4000, -28), (24000, -60)],
}


def _canh(r, n, hz, giua):
    """Cánh mỏng đập: nhiễu mềm bị chặt theo nhịp."""
    g = nhieu_ve(r, n, lambda t, f: dinh(f, giua, 0.6))
    return g * np.maximum(0, np.sin(2 * np.pi * np.cumsum(hz * (1 + 0.2 * troi(r, n, 4, False))) / SR)) ** 2


def alert_moth(r):
    n = mau(0.7)
    b = bao(n, [(0, 0.1), (0.05, 1), (0.4, 0.6), (0.7, 0.0005)])
    x = can(_canh(r, n, np.full(n, 26.0), 800) * b, -17)
    for luc in (0.06, 0.2):
        m = mau(0.12)
        dat(x, can(_hong(r, m, duong(m, [(0, 520), (0.05, 760), (0.12, 610)]), _EQ_HONG['moth']) * bao(m, [(0, 0.1), (0.02, 1), (0.12, 0.001)]), -21), luc)
    return qua_mu(x, he=0.55)


def alert_ray(r):
    n = mau(0.75)
    x = np.zeros(n)
    for i in range(6):
        _tach(r, x, i * 0.045, 900 + 90 * i, -19)
    m = mau(0.42)
    dat(x, can(_hong(r, m, duong(m, [(0, 900), (0.08, 1150), (0.42, 520)]), _EQ_HONG['ray'], 0.5, 22) * bao(m, [(0, 0.1), (0.03, 1), (0.2, 0.6), (0.42, 0.001)]), -16), 0.24)
    return qua_mu(vang(x, phong(r, 0.5, 18, 1800), 0.15), he=0.55)


def alert_krill(r):
    n = mau(0.6)
    x = np.zeros(n)
    luc = 0.0
    for i in range(14):
        _tach(r, x, luc, r.uniform(1900, 2600), -19 + 3 * np.sin(i / 13 * np.pi))
        luc += r.uniform(0.022, 0.038)
    m = mau(0.18)
    dat(x, can(_hong(r, m, duong(m, [(0, 1100), (0.18, 1500)]), _EQ_HONG['krill'], 0.7, 55) * bao(m, [(0, 0.1), (0.02, 1), (0.18, 0.001)]), -20), 0.3)
    return qua_mu(x, he=0.5)


def alert_eel(r):
    n = mau(1.2)
    b = bao(n, [(0, 0.1), (0.12, 0.7), (0.35, 1), (0.8, 0.5), (1.2, 0.0005)])
    g = _hong(r, n, duong(n, [(0, 78), (0.3, 112), (0.8, 90), (1.2, 62)]), _EQ_HONG['eel'], 0.6, 31)
    x = can(g * b, -15) + can(_tia_dien(r, n, 130, 2100) * b, -24)
    return qua_mu(vang(bao_hoa(x, 1.5), phong(r, 0.7, 24, 1200), 0.16), he=0.7)


def alert_maw(r):
    """Scrapmaw tỉnh: gầm sâu, sắt vụn quanh mình rung theo."""
    n = mau(2.2)
    b = bao(n, [(0, 0.08), (0.25, 0.7), (0.55, 1), (1.4, 0.55), (2.2, 0.0005)])
    g = _hong(r, n, duong(n, [(0, 44), (0.5, 68), (1.3, 55), (2.2, 33)]), _EQ_HONG['maw'], 0.55, 19)
    sat = lach_tach(r, n, 60, mode(r, 380, 7, 0.03, 0.5))
    x = can(g * b, -13) + can(sat * b, -26)
    return qua_mu(vang(bao_hoa(x, 2.0), phong(r, 1.5, 50, 900), 0.22), he=0.65)


def hit_cua(loai, dai, f0, f1, chat):
    """Trúng đòn: cú chạm vào thân mềm hay vỏ cứng, rồi tiếng kêu tụt cao độ."""
    def ham(r):
        n = mau(dai)
        x = np.zeros(n)
        dat(x, can(go(r, mau(0.12), [(chat, 1, 0.022), (chat * 1.6, 0.7, 0.015), (chat * 3.1, 0.3, 0.007)], 1.2, 0.6), -16), 0)
        m = mau(dai - 0.02)
        dat(x, can(_hong(r, m, duong(m, [(0, f0), (dai * 0.5, f1), (dai - 0.02, f1 * 0.85)]), _EQ_HONG[loai], 0.3, 34)
                   * bao(m, [(0, 0.3), (0.015, 1), (dai * 0.45, 0.35), (dai - 0.02, 0.0005)]), -17), 0.012)
        return qua_mu(bao_hoa(x, 1.6), he=0.6)
    return ham


def _len(n, dai, day=0.12):
    """Đường bao của tiếng báo đòn: to dần suốt lúc báo trước rồi cắt gọn."""
    return bao(n, [(0, day), (dai * 0.5, 0.4), (dai * 0.95, 1), (dai + 0.1, 0.0005)])


def bao_krill(r):
    """0,7 giây: càng gõ dồn dần, tiếng rít mảnh leo lên."""
    dai = 0.7
    n = mau(dai + 0.1)
    x = can(_hong(r, n, duong(n, [(0, 700), (dai, 1900), (dai + 0.1, 1900)]), _EQ_HONG['krill'], 0.8, 40) * _len(n, dai), -17)
    luc, buoc = 0.0, 0.1
    while luc < dai:
        _tach(r, x, luc, 1800 + 1400 * luc / dai, -19)
        luc, buoc = luc + buoc, max(0.022, buoc * 0.82)
    return qua_mu(x, he=0.3)


def bao_ray_can(r):
    """Arc Eel sắp lao cắn, 0,7 giây: rít lấy đà, cổ họng leo cao."""
    dai = 0.7
    n = mau(dai + 0.1)
    g = _hong(r, n, duong(n, [(0, 90), (dai, 310), (dai + 0.1, 320)]), _EQ_HONG['ray'], 0.6, 26)
    hoi = nhieu_ve(r, n, lambda t, f: dinh(f, 700 + 2600 * np.clip(t / dai, 0, 1), 0.35))
    x = can(g * _len(n, dai), -16) + can(hoi * _len(n, dai, 0.06), -17)
    return qua_mu(bao_hoa(x, 1.7), he=0.35)


def bao_dien(r):
    """Arc Eel sắp phóng điện, 1 giây: tụ nạp, ù leo cao, tia xẹt dày lên."""
    dai = 1.0
    n = mau(dai + 0.1)
    f = duong(n, [(0, 160), (dai, 920), (dai + 0.1, 940)])
    u = sin_theo(f) + 0.6 * sin_theo(f * 1.5) + 0.35 * sin_theo(f * 3.02)
    u = u * (0.7 + 0.3 * np.sin(2 * np.pi * np.cumsum(duong(n, [(0, 12), (dai, 46), (dai + 0.1, 46)])) / SR))
    tia = _tia_dien(r, n, duong(n, [(0, 40), (dai, 900), (dai + 0.1, 900)]), 3200)
    x = can(u * _len(n, dai), -16) + can(tia * _len(n, dai), -18)
    return qua_mu(bao_hoa(x, 1.5), he=0.3)


def bao_quet(r):
    """Scrapmaw vung quét, 1,3 giây: kim loại oằn rít lên, gầm dâng."""
    dai = 1.3
    n = mau(dai + 0.15)
    g = _hong(r, n, duong(n, [(0, 46), (dai, 125), (dai + 0.15, 125)]), _EQ_HONG['maw'], 0.5, 24)
    oan = sum(a * sin_theo(duong(n, [(0, f), (dai, f * 2.2), (dai + 0.15, f * 2.2)]) * (1 + 0.01 * troi(r, n, 9, False)), r.uniform(0, 6))
              for f, a in [(290, 1), (447, 0.7), (731, 0.5)])
    x = can(g * _len(n, dai), -14) + can(oan * _len(n, dai, 0.05), -18)
    return qua_mu(vang(bao_hoa(x, 1.8), phong(r, 0.6, 24, 1500), 0.12), he=0.4)


def bao_lao(r):
    """Scrapmaw lấy đà lao, 1 giây: ba cú thở bơm dồn, còi cổ leo cao."""
    dai = 1.0
    n = mau(dai + 0.15)
    x = can(_hong(r, n, duong(n, [(0, 70), (dai, 240), (dai + 0.15, 240)]), _EQ_HONG['maw'], 0.7, 33) * _len(n, dai), -15)
    x += can(sin_theo(duong(n, [(0, 330), (dai, 1320), (dai + 0.15, 1320)])) * _len(n, dai, 0.03), -22)
    for luc, muc in [(0, -17), (0.4, -15), (0.7, -13), (0.9, -12)]:
        dat(x, can(go(r, mau(0.2), [(82, 1, 0.05), (150, 0.7, 0.03), (420, 0.3, 0.012)], 3), muc), luc)
    return qua_mu(bao_hoa(x, 1.8), he=0.4)


# ---- Đợt 2: Scrapmaw ----

def anchor_crack(r):
    """Điểm neo rạn: một tiếng nứt khô rồi vết nứt bò lan."""
    n = mau(0.8)
    x = np.zeros(n)
    dat(x, can(go(r, mau(0.3), mode(r, 340, 10, 0.045, 0.35), 0.3, 0.6), -13), 0)
    x += can(lach_tach(r, n, 420 * np.exp(-truc(n) / 0.2), mode(r, 1100, 6, 0.008, 0.5)) * bao(n, [(0, 1), (0.5, 0.3), (0.8, 0.0005)]), -18)
    return qua_mu(vang(x, phong(r, 0.5, 20, 1500), 0.14), he=0.55)


def anchor_break(r):
    """Xúc tu đứt phựt, quật văng, con quái rống lên."""
    n = mau(2.0)
    x = np.zeros(n)
    _sap(r, x, 0, 90, -10)
    dat(x, can(lach_tach(r, mau(0.3), 900 * np.exp(-truc(mau(0.3)) / 0.08), mode(r, 700, 7, 0.012, 0.4)), -15), 0)
    m = mau(0.45)
    dat(x, can(nhieu_ve(r, m, lambda t, f: dinh(f, 1600 * np.exp(-np.maximum(t, 0) / 0.18) + 180, 0.5)) * bao(m, [(0, 0.1), (0.05, 1), (0.45, 0.001)]), -16), 0.05)
    m = mau(1.55)
    dat(x, can(_hong(r, m, duong(m, [(0, 130), (0.2, 165), (0.9, 90), (1.55, 48)]), _EQ_HONG['maw'], 0.6, 23)
               * bao(m, [(0, 0.1), (0.1, 1), (0.8, 0.6), (1.55, 0.0005)]), -13), 0.4)
    return qua_mu(vang(bao_hoa(x, 2.0), phong(r, 1.3, 45, 1000), 0.2), he=0.6)


def armor_clank(r):
    """Đạn dội vỏ giáp: tiếng sắt cụt, khô, không ngân."""
    n = mau(0.34)
    x = np.zeros(n)
    dat(x, can(go(r, n, mode(r, 520, 8, 0.03, 0.35, meo=0.09), 0.25, 0.4), -14), 0)
    dat(x, can(go(r, mau(0.12), [(140, 1, 0.02), (230, 0.6, 0.015)], 2), -20), 0)
    return qua_mu(bao_hoa(x, 1.8), he=0.45)


def boss_phase(r):
    """Ba neo vỡ hết: một cú nện nặng, rồi tiếng rống khi nó rời tổ."""
    n = mau(2.6)
    x = np.zeros(n)
    dat(x, can(sin_theo(duong(mau(1.0), [(0, 110), (0.1, 52), (1.0, 34)])) * bao(mau(1.0), [(0, 0.1), (0.008, 1), (0.3, 0.35), (1.0, 0.0005)]), -13), 0)
    _sap(r, x, 0, 62, -12)
    m = mau(2.1)
    dat(x, can(_hong(r, m, duong(m, [(0, 60), (0.45, 150), (1.2, 118), (2.1, 42)]), _EQ_HONG['maw'], 0.65, 27)
               * bao(m, [(0, 0.05), (0.35, 1), (1.3, 0.7), (2.1, 0.0005)]), -12), 0.45)
    return qua_mu(vang(bao_hoa(x, 2.2), phong(r, 1.6, 55, 900), 0.22), he=0.6)


def core_expose(r):
    """Lõi lộ: nhịp đập như tim, hai nhịp một giây, điện rỉ ra. Vòng 2 giây."""
    n = mau(2)
    t = truc(n)
    tim = np.zeros(n)
    for i in range(4):
        for tre, muc in [(0, 1), (0.13, 0.65)]:
            m = mau(0.26)
            dat(tim, sin_theo(duong(m, [(0, 118), (0.05, 74), (0.26, 58)])) * bao(m, [(0, 0.05), (0.008, 1), (0.1, 0.3), (0.26, 0.0005)]), i * 0.5 + tre, muc, True)
    sang = sum(np.sin(2 * np.pi * f * t) for f in (440, 660, 881)) * (0.5 - 0.5 * np.cos(2 * np.pi * 2 * t)) ** 2
    y = can(tim, -18, True) + can(sang, -27, True) + can(_tia_dien(r, n, np.full(n, 45.0), 2600, True), -28, True)
    return pho(y, [(20, -30), (40, -2), (100, 0), (3000, -1), (8000, -14), (24000, -60)])


def core_discharge(r):
    """Lõi phòng ù lên 1,3 giây rồi nổ một vòng điện."""
    n = mau(2.2)
    t = truc(n)
    f = duong(n, [(0, 85), (1.3, 620), (2.2, 620)])
    u = sin_theo(f) + 0.5 * sin_theo(f * 2.01) + 0.3 * sin_theo(f * 3.03)
    x = can(u * bao(n, [(0, 0.1), (0.7, 0.4), (1.28, 1), (1.34, 0.001), (2.2, 0.0001)]), -17)
    x += can(_tia_dien(r, n, duong(n, [(0, 30), (1.3, 500), (2.2, 500)]), 2800) * bao(n, [(0, 0.2), (1.28, 1), (1.34, 0.01), (2.2, 0.0001)]), -23)
    m = mau(0.85)
    no = nhieu_ve(r, m, lambda t, f: dinh(f, 500 + 3200 * np.exp(-np.maximum(t, 0) / 0.09), 0.8))
    dat(x, can(no * bao(m, [(0, 0.2), (0.004, 1), (0.1, 0.4), (0.85, 0.0005)]), -11), 1.3)
    dat(x, can(_tia_dien(r, m, 1200 * np.exp(-truc(m) / 0.15), 3400), -18), 1.3)
    dat(x, can(go(r, mau(0.5), [(64, 1, 0.12), (131, 0.6, 0.07)], 4), -15), 1.3)
    return qua_mu(vang(bao_hoa(x, 2.0), phong(r, 0.9, 35, 1600), 0.16), he=0.45)


def core_break(r):
    """Scrapmaw gục: lõi vỡ, tiếng gầm tắt dần, lõi phòng ngân đều."""
    n = mau(4.2)
    x = np.zeros(n)
    _sap(r, x, 0, 70, -10)
    for i in range(40):
        luc = r.exponential(0.22)
        if luc < 1.4:
            dat(x, can(go(r, mau(0.4), mode(r, r.uniform(700, 2000), 5, 0.05, 0.5), 0.3), -20 - 10 * luc), luc)
    m = mau(2.8)
    dat(x, can(_hong(r, m, duong(m, [(0, 140), (0.4, 105), (2.8, 26)]), _EQ_HONG['maw'], 0.7, 15)
               * bao(m, [(0, 0.2), (0.15, 1), (1.2, 0.35), (2.8, 0.0005)]), -13), 0.12)
    ngan = sum(a * sin_theo(np.full(n, f), r.uniform(0, 6)) for f, a in [(110, 1), (164.8, 0.6), (220, 0.5), (329.6, 0.25)])
    x += can(ngan * bao(n, [(0, 0.001), (1.2, 0.02), (2.4, 1), (3.4, 0.5), (4.2, 0.0001)]), -23)
    return qua_mu(vang(bao_hoa(x, 1.8), phong(r, 2.0, 60, 1100), 0.2), he=0.5)


# ---- Đợt 2: giao hàng ----

def delivery_accepted(r):
    """Kiện hàng đặt xuống khay tàu, khay rút, hai nốt ưng ý đi lên."""
    n = mau(0.95)
    x = np.zeros(n)
    dat(x, can(go(r, mau(0.2), [(150, 1, 0.035), (265, 0.7, 0.025), (610, 0.4, 0.012)], 2.0, 0.4), -15), 0)
    dat(x, can(go(r, mau(0.2), mode(r, 700, 7, 0.02, 0.5), 0.5), -23), 0.07)
    for f, luc in [(587.3, 0.15), (880, 0.27)]:
        dat(x, can(go(r, mau(0.6), [(f, 1, 0.13), (f * 2, 0.3, 0.07), (f * 3.93, 0.2, 0.025)], 0.8, 0.2), -16), luc)
    return vang(x, phong(r, 0.4, 14, 3000), 0.14)


def ship_left(r):
    """Còi ngắn đi xuống, bong bóng đơn vỡ. Trung tính, không chói."""
    n = mau(1.2)
    x = _coi(r, n, [(220, 1), (277.2, 0.6)], [(0, 0.16), (0.24, 0.42)], 560, 0.3)
    x[mau(0.22):] *= np.linspace(1, 0.55, n - mau(0.22))
    x = can(x, -18)
    m = mau(0.1)
    dat(x, can(sin_theo(duong(m, [(0, 620), (0.1, 190)])) * bao(m, [(0, 0.1), (0.003, 1), (0.1, 0.0005)]), -20), 0.82)
    return loc(vang(x, phong(r, 0.9, 30, 1500), 0.2), 'low', 5000, 1)


# ---- Bảng âm ----
# tên: (tên tiếng Việt, lúc nào phát, nhóm mức, [(đuôi tên file, ghi chú, hàm)])
BANG = {
    'SFX_Thrust_Loop': ('Bộ đẩy khi bay', 'Kêu suốt lúc bay, càng nhanh càng to', 'lap', [('', '', thrust)]),
    'SFX_Brake': ('Phanh', 'Bấm Phanh khi đang bay', 'mot-lan', [('', '', brake)]),
    'SFX_Dash': ('Dash', 'Bấm Dash', 'mot-lan', [('', '', dash)]),
    'SFX_Oxy_Beep': ('Bíp Oxy thấp', 'Một tiếng khi Oxy còn 50%. Còn 25% thì lặp mỗi 1,5 giây, còn 10% thì mỗi 0,7 giây', 'canh-bao', [('', '', oxy_beep)]),
    'SFX_Step': ('Bước chân', 'Mỗi lần bàn chân chạm sàn trong trạm và ở cảng', 'mot-lan', [(f'_{i}', f'Bản {i}', step) for i in range(1, 7)]),
    'SFX_Player_Hit': ('Trúng đòn', 'Bị đánh trúng và mất Oxy', 'mot-lan', [('', '', player_hit)]),
    'SFX_Mine_Drill': ('Khoan quặng', 'Mỗi nhịp khoan vào quặng, nửa giây một nhịp', 'mot-lan', [('', 'Bản 1', mine_drill), ('_2', 'Bản 2', mine_drill), ('_3', 'Bản 3', mine_drill)]),
    'SFX_Mine_Break': ('Quặng vỡ', 'Khoan xong, khối quặng vỡ và đồ bung ra', 'mot-lan', [('', '', mine_break)]),
    'SFX_Pickup': ('Nhặt đồ', 'Một món vào Cargo', 'mot-lan', [('', 'Bản 1', pickup), ('_2', 'Bản 2', pickup), ('_3', 'Bản 3', pickup)]),
    'SFX_Tether_Fire': ('Phóng Plasma Tether', 'Bấm dùng Plasma Tether', 'mot-lan', [('', '', tether_fire)]),
    'SFX_Tether_Hold_Loop': ('Tether đang giữ con vật', 'Kêu suốt lúc giữ, cao dần tới khi bắt xong', 'lap', [('', '', tether_hold)]),
    'SFX_Capture_Success': ('Bắt được', 'Vòng bắt vừa đầy', 'mot-lan', [('_1', '1 sao', capture(1)), ('_2', '2 sao', capture(2)), ('_3', '3 sao', capture(3))]),
    'SFX_Stasis_Fire': ('Bắn Stasis Gun', 'Bắn Stasis Gun', 'mot-lan', [('', '', stasis_fire)]),
    'SFX_Rifle_Fire': ('Bắn Plasma Rifle', 'Bắn Plasma Rifle', 'mot-lan', [('', '', rifle_fire)]),
    'SFX_Ship_Dock': ('Tàu cập bến', 'Một tàu trôi vào bến ở giờ giao thương', 'mot-lan', [('_TA01', 'Loose Bolt của Tikko', ship_dock('TA01')), ('_TA02', 'Tàu vội', ship_dock('TA02'))]),
    'SFX_UI_Click': ('Nút bấm', 'Bấm nút, rê chuột qua nút, xác nhận, quay lại', 'giao-dien', [('', 'Bấm, bản 1', ui('click')), ('_2', 'Bấm, bản 2', ui('click')), ('_3', 'Bấm, bản 3', ui('click')), ('_Hover', 'Rê chuột', ui('hover')), ('_Confirm', 'Xác nhận', ui('confirm')), ('_Cancel', 'Quay lại', ui('cancel'))]),
    'AMB_Station_Hum': ('Nền trong trạm', 'Kêu suốt lúc ở trong trạm', 'nen', [('', '', station_hum)]),
    'AMB_Helmet_Breath': ('Tiếng thở trong mũ', 'Kêu suốt lúc ở ngoài, nhanh dần khi Oxy xuống 50%, 25%, 10%', 'nen', [('', 'Bình thường', helmet_breath(4.4, 5, 1.0)), ('_50', 'Oxy dưới 50%', helmet_breath(3.4, 6, 1.03)), ('_25', 'Oxy dưới 25%', helmet_breath(2.2, 8, 1.08)), ('_10', 'Oxy dưới 10%', helmet_breath(1.4, 12, 1.14))]),
    'AMB_Void_Outer': ('Nền Vành đai ngoài', 'Kêu suốt lúc bay ở Vành đai ngoài', 'nen', [('', '', void_outer)]),
    # Đợt 2
    'SFX_Airlock_Cycle': ('Cửa khí đi ra', 'Ra khỏi trạm để đi chuyến', 'mot-lan', [('', '', airlock_cycle)]),
    'SFX_Airlock_Breath': ('Cửa khí về trạm', 'Vào lại trạm sau chuyến', 'mot-lan', [('', '', airlock_breath)]),
    'SFX_Door_Unlock': ('Mở cửa khóa nguồn', 'Kích nguồn mở cửa ở Cinder', 'mot-lan', [('', '', door_unlock)]),
    'SFX_Session_Start': ('Mở bán', 'Xác nhận Mở bán, nguyên liệu trôi vào Fabricator', 'mot-lan', [('', '', session_start)]),
    'SFX_Fabricator_Loop': ('Fabricator đang chế', 'Kêu suốt lúc máy chạy', 'lap', [('', '', fabricator_loop)]),
    'SFX_Product_Ready': ('Chế xong món', 'Thành phẩm ra quầy', 'mot-lan', [('', '', product_ready)]),
    'SFX_Heat_Warning': ('Fabricator nóng', 'Nhiệt vượt mức cảnh báo', 'lap', [('', '', heat_warning)]),
    'SFX_Machine_Stop': ('Fabricator dừng', 'Quá nhiệt hoặc khay chất thải đầy', 'mot-lan', [('', '', machine_stop)]),
    'SFX_Cooling_Vent': ('Làm mát', 'Giữ phím làm mát', 'lap', [('', '', cooling_vent)]),
    'SFX_Repair_Confirm': ('Sửa khoang', 'Xác nhận sửa khoang hoặc lắp động cơ', 'mot-lan', [('', '', repair_confirm)]),
    'SFX_Room_Online': ('Khoang hoạt động', 'Khoang chuyển sang Hoạt động', 'mot-lan', [('', '', room_online)]),
    'SFX_Mine_Thermal': ('Cắt nhiệt', 'Mỗi nhịp Thermal Cutter', 'mot-lan', [('', 'Bản 1', mine_thermal), ('_2', 'Bản 2', mine_thermal), ('_3', 'Bản 3', mine_thermal)]),
    'SFX_Mine_Salvage': ('Cưa vỏ tàu', 'Mỗi nhịp Salvage Cutter', 'mot-lan', [('', 'Bản 1', mine_salvage), ('_2', 'Bản 2', mine_salvage), ('_3', 'Bản 3', mine_salvage)]),
    'SFX_Enemy_Alert': ('Driftlife thấy người chơi', 'Một con bắt đầu để ý, bỏ chạy hoặc lao vào', 'mot-lan', [('_G01', 'Driftmoth', alert_moth), ('_G02', 'Skitter Ray', alert_ray), ('_G04', 'Sting Krill', alert_krill), ('_G05', 'Arc Eel', alert_eel), ('_BS1', 'Scrapmaw', alert_maw)]),
    'SFX_Enemy_Telegraph': ('Báo trước đòn', 'Pha Báo trước của một đòn, đỉnh đúng lúc ra đòn', 'canh-bao', [('_Krill', 'Sting Krill lao chích', bao_krill), ('_EelBite', 'Arc Eel lao cắn', bao_ray_can), ('_EelShock', 'Arc Eel phóng điện', bao_dien), ('_Sweep', 'Scrapmaw quét', bao_quet), ('_Charge', 'Scrapmaw lao', bao_lao)]),
    'SFX_Enemy_Hit': ('Driftlife trúng đòn', 'Một con mất máu', 'mot-lan', [('_G01', 'Driftmoth', hit_cua('moth', 0.28, 800, 420, 420)), ('_G02', 'Skitter Ray', hit_cua('ray', 0.34, 1100, 560, 330)), ('_G04', 'Sting Krill', hit_cua('krill', 0.22, 1700, 900, 900)), ('_G05', 'Arc Eel', hit_cua('eel', 0.46, 190, 90, 190)), ('_BS1', 'Scrapmaw', hit_cua('maw', 0.7, 150, 62, 110))]),
    'SFX_Anchor_Crack': ('Điểm neo rạn', 'Tether trúng điểm neo', 'mot-lan', [('', '', anchor_crack)]),
    'SFX_Anchor_Break': ('Vỡ điểm neo', 'Một điểm neo vỡ', 'mot-lan', [('', '', anchor_break)]),
    'SFX_Boss_Armor_Clank': ('Vỏ giáp', 'Bắn vào Scrapmaw khi lõi chưa hở', 'mot-lan', [('', '', armor_clank)]),
    'SFX_Boss_Phase': ('Scrapmaw rời tổ', 'Vỡ đủ ba điểm neo', 'mot-lan', [('', '', boss_phase)]),
    'SFX_Core_Expose_Loop': ('Lõi đang lộ', 'Kêu suốt lúc lõi Scrapmaw hở', 'lap', [('', '', core_expose)]),
    'SFX_Core_Discharge': ('Lõi phòng phóng điện', 'Lõi phòng bắt đầu nạp, nổ sau 1,3 giây', 'canh-bao', [('', '', core_discharge)]),
    'SFX_Core_Break': ('Hạ Scrapmaw', 'Scrapmaw gục', 'mot-lan', [('', '', core_break)]),
    'SFX_Delivery_Accepted': ('Giao đúng đơn', 'Giao đúng sản phẩm cho tàu', 'mot-lan', [('', '', delivery_accepted)]),
    'SFX_Ship_Left': ('Khách bỏ đi', 'Tàu rời khi chưa được giao', 'mot-lan', [('', '', ship_left)]),
}


def chuan(x, nhom, lap):
    """Cắt đuôi lặng, vuốt cuối, đưa về mức của nhóm. Đỉnh quá -1,5 dBFS thì ép mềm rồi đo lại."""
    if not lap:
        x = x - x.mean()
        to = np.nonzero(np.abs(x) > np.abs(x).max() * 10 ** (-62 / 20))[0]
        x = x[to[0]:to[-1] + mau(0.02)].copy()
        k = min(mau(0.02), len(x) // 4)
        x[-k:] *= np.cos(np.linspace(0, np.pi / 2, k)) ** 2
        x[:24] *= np.linspace(0, 1, 24)  # nửa ms, khỏi tiếng tách
    tran = 10 ** (-1.6 / 20)
    for _ in range(12):
        x = x * 10 ** ((MUC[nhom] - do_to(x, lap)) / 20)
        if dinh_that(x) <= -1.5:
            return x
        a = np.abs(x)
        goi = 0.6 * tran
        x = np.where(a > goi, np.sign(x) * (goi + (tran * 0.97 - goi) * np.tanh((a - goi) / (tran * 0.97 - goi))), x)
    return x * min(1, 10 ** ((-1.5 - dinh_that(x)) / 20))


BU = {'UI_Purchase_Done': 2.3}  # dB: tiếng dài nên đo đều mức vẫn nghe nhỏ, bù cho ngang UI_Not_Enough_Tally (đo ở cửa sổ 50 ms)


def lam(viec):
    ten, i = viec
    _, _, nhom, ds = BANG[ten]
    duoi, _, ham = ds[i]
    lap = nhom in ('lap', 'nen')
    x = chuan(ham(hat(ten + duoi)), nhom, lap) * 10 ** (BU.get(ten, 0) / 20)
    y = np.round(np.clip(x, -1, 1) * 32767).astype('<i2')
    with wave.open(str(GOC / 'goc' / f'{ten}{duoi}.wav'), 'wb') as w:
        w.setnchannels(1 if y.ndim == 1 else y.shape[1])
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(y.tobytes())
    return f'{ten}{duoi}: {len(y) / SR:.2f} giây'


from tao_dot2 import DOT2  # 20 tiếng GD-141 để riêng file cho tao.py khỏi phình thêm
BANG.update(DOT2)
from tao_gd145 import BU as BU_145, DA_VAO  # GD-145
BANG.update(DA_VAO)
BU.update(BU_145)


def main():
    chon = sys.argv[1:] or list(BANG)
    la = [t for t in chon if t not in BANG]
    if la:
        raise SystemExit(f'Không có âm: {", ".join(la)}')
    (GOC / 'goc').mkdir(parents=True, exist_ok=True)
    with ProcessPoolExecutor(4) as nhom:
        for dong in nhom.map(lam, [(t, i) for t in chon for i in range(len(BANG[t][3]))]):
            print(dong)
    bang = [{'ten': t, 'viet': v, 'luc': luc, 'nhom': nh, 'lap': nh in ('lap', 'nen'), 'file': [{'ten': t + d, 'ghiChu': g} for d, g, _ in ds]}
            for t, (v, luc, nh, ds) in BANG.items()]
    (GOC / 'danh-sach.json').write_text(json.dumps(bang, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')


if __name__ == '__main__':
    main()
