"""GD-145: tiếng nghe thử, chưa vào game. Mỗi nhóm ra một trang một file, Lead duyệt rồi mới gộp vào BANG của tao.py.

Chạy ở projects/game-moi:  python -X utf8 tools/am-thanh/tao_gd145.py 1 <thư mục ra>
"""
import base64
import html
import io
import sys
import wave
from pathlib import Path

import numpy as np

from dsp import SR, bao, can, dat, dinh, dinh_that, duong, go, hat, lach_tach, mau, mode, nhieu_ve, sin_theo, troi, truc
from tao_dot2 import chuong, gio, xep

VONG = 6.0  # giây, mọi tiếng nền phòng cùng độ dài


# ---- Nhóm 1: trạm và Xưởng ----

def bua(r, goc, muc):
    return can(go(r, mau(0.25), mode(r, goc, 7, 0.04, 0.6), 1.2, 0.4), muc)


def che_may(r):
    n = mau(0.7)
    moto = can(sin_theo(duong(n, [(0, 60), (0.2, 118), (0.55, 112), (0.7, 70)])) + 0.4 * sin_theo(duong(n, [(0, 180), (0.2, 354), (0.7, 210)])), -22)
    return moto * bao(n, [(0, 0.01), (0.12, 1), (0.55, 0.7), (0.7, 0.001)]) + xep(0.7, (bua(r, 190, -17), 0.14), (bua(r, 240, -20), 0.34),
                                                                             (gio(r, 0.18, [(0, 3800), (0.18, 1500)], [(0, 0.02), (0.02, 1), (0.18, 0.001)], muc=-28), 0.5))


def nang_cap(r):
    n = mau(1.6)
    len_vong = sum(sin_theo(duong(n, [(0, 34), (0.9, 110), (1.6, 110)]) * k) / k for k in range(1, 7))
    return can(len_vong, -22) * bao(n, [(0, 0.01), (0.7, 1), (1.1, 0.4), (1.6, 0.001)]) + xep(1.6, (bua(r, 150, -18), 0),
                                                                                          (chuong(r, 523.3, 0.8, 0.18, -20), 0.78), (chuong(r, 784, 0.8, 0.2, -19), 0.94))


def mo_ban_ve(r):
    chot = can(go(r, mau(0.12), mode(r, 900, 6, 0.012, 0.3), 0.3), -21)
    not_ = [(chuong(r, f, 0.7, 0.16, -20), 0.14 + i * 0.11) for i, f in enumerate((659.3, 880, 1318.5))]
    return xep(1.1, (chot, 0), (chot, 0.07), *not_)


def hop_xac_nhan(r):
    nhip = [(can(go(r, mau(0.3), [(f, 1, 0.07), (f * 2.02, 0.35, 0.04)], 2.0, 0.2), -20), luc) for f, luc in ((294, 0), (262, 0.14))]
    return xep(0.45, *nhip)


def thu_am(r):
    return xep(0.6, (chuong(r, 784, 0.45, 0.1, -20), 0), (chuong(r, 1046.5, 0.45, 0.12, -20), 0.12))


def cua_phong_mo(r):
    truot = gio(r, 0.42, [(0, 500), (0.3, 1900), (0.42, 1200)], [(0, 0.05), (0.06, 1), (0.3, 0.7), (0.42, 0.001)], 0.7, -23)
    return xep(0.62, (can(go(r, mau(0.12), mode(r, 520, 5, 0.015, 0.4), 0.5), -22), 0), (truot, 0.04), (bua(r, 130, -22), 0.4))


def cua_phong_dong(r):
    truot = gio(r, 0.36, [(0, 1700), (0.36, 500)], [(0, 0.05), (0.04, 0.8), (0.3, 1), (0.36, 0.001)], 0.7, -23)
    return xep(0.66, (truot, 0), (bua(r, 105, -18), 0.33), (gio(r, 0.14, [(0, 4200), (0.14, 2400)], [(0, 1), (0.14, 0.001)], muc=-31), 0.44))


def u(r, ds, lung=0.12, giay=VONG):
    """Nền ù: các sin chạy tròn vòng, phình xẹp chậm."""
    t = truc(mau(giay))
    return sum(a * np.sin(2 * np.pi * round(f * giay) / giay * t + r.uniform(0, 6)) for f, a in ds) * (1 + lung * troi(r, len(t), 0.4))


def hoi_nen(r, giua, rong, tho=0.15, nhip=0.5, giay=VONG):
    n = mau(giay)
    return nhieu_ve(r, n, lambda t, f: dinh(f, giua, rong), True) * (1 + tho * troi(r, n, nhip))


def rai(r, so, tieng, muc_lech=4, giay=VONG):
    """Vài tiếng nhỏ rơi lệch nhịp trong vòng, không đều để khỏi nghe ra tiếng lặp."""
    x = np.zeros(mau(giay))
    for i in range(so):
        dat(x, tieng(), (i + r.uniform(0.15, 0.85)) * giay / so, 10 ** (-r.uniform(0, muc_lech) / 20), True)
    return x


def keu_cot(r, f):
    n = mau(0.7)
    return can(sin_theo(duong(n, [(0, f), (0.7, f * 0.82)])) * (1 + 0.6 * troi(r, n, 25, False)), -30) * bao(n, [(0, 0.001), (0.25, 1), (0.7, 0.001)])


def phong_ngu(r):
    return can(u(r, [(98, 1), (147, 0.5), (196, 0.25)], 0.2), -30, True) + can(hoi_nen(r, 500, 1.0, 0.45, 0.25), -33, True)


def phong_khi(r):
    return can(hoi_nen(r, 2600, 0.9, 0.2), -31, True) + can(u(r, [(55, 1), (110, 0.4)]), -30, True) + rai(r, 2, lambda: keu_cot(r, r.uniform(380, 520)))


def phong_kho(r):
    return (can(hoi_nen(r, 260, 1.1), -29, True) + can(u(r, [(70, 1), (140, 0.3)]), -33, True)
            + rai(r, 3, lambda: can(go(r, mau(0.4), mode(r, r.uniform(170, 300), 6, 0.05, 0.9), 2.5, 0.3), -34), 6))


def phong_neo(r):
    return (can(u(r, [(38, 1), (57, 0.6), (76, 0.35)], 0.3), -27, True) + can(hoi_nen(r, 150, 0.9, 0.3, 0.3), -31, True)
            + rai(r, 2, lambda: keu_cot(r, r.uniform(120, 190))))


def phong_xuong(r):
    moto = u(r, [(55 * k, k ** -1.1) for k in range(1, 8)], 0.08)
    phut = lambda: gio(r, 0.35, [(0, 2200), (0.35, 900)], [(0, 0.02), (0.05, 1), (0.35, 0.001)], muc=-34)
    return can(moto, -29, True) + can(hoi_nen(r, 900, 0.8), -36, True) + rai(r, 3, phut)


def phong_lien_lac(r):
    n = mau(VONG)
    nhieu = nhieu_ve(r, n, lambda t, f: dinh(f, 1800, 0.7), True) * (0.6 + 0.4 * np.clip(troi(r, n, 2.5), -1, 1.5))
    huyt = np.sin(2 * np.pi * 900 * truc(n) + 9 * np.sin(2 * np.pi * truc(n) / VONG * 2))
    huyt = huyt * np.clip(troi(r, n, 0.5), 0, 2)
    return can(nhieu, -33, True) + can(huyt, -40, True) + can(u(r, [(120, 1), (240, 0.4)]), -34, True)


def phong_cang(r):
    ken = lambda: can(go(r, mau(1.2), mode(r, r.uniform(110, 190), 8, 0.25, 0.7), 3.0, 0.3), -33)
    return can(hoi_nen(r, 420, 1.6, 0.25, 0.3), -29, True) + can(u(r, [(45, 1), (90, 0.3)]), -33, True) + rai(r, 3, ken, 6)


def phong_may(r):
    t = truc(mau(VONG))
    dap = 0.55 + 0.45 * np.maximum(0, np.sin(2 * np.pi * t)) ** 2  # tim lò, một nhịp mỗi giây
    return can(u(r, [(41, 1), (82, 0.6), (123, 0.3), (164, 0.15)], 0.05) * dap, -26, True) + can(hoi_nen(r, 700, 1.2), -34, True)


# ---- Nhóm 2: Cảng ----

def song(f, giay, hai=(1, 0.5, 0.33, 0.25, 0.2)):
    """Âm nhiều hài bậc, f là số hoặc đường (giây, Hz)."""
    n = mau(giay)
    d = duong(n, f) if isinstance(f, list) else np.full(n, float(f))
    return sum(a * sin_theo(d * (k + 1)) for k, a in enumerate(hai)), n


def not_coi(f, giay, muc, vao=0.02):
    x, n = song(f, giay)
    return can(x, muc) * bao(n, [(0, 0.01), (vao, 1), (giay * 0.75, 0.8), (giay, 0.001)])


def lay_hang(r):
    return xep(0.24, (can(go(r, mau(0.1), mode(r, 420, 5, 0.012, 0.6), 1.6), -23), 0),
               (gio(r, 0.18, [(0, 900), (0.18, 2400)], [(0, 0.02), (0.05, 1), (0.18, 0.001)], muc=-27), 0.04))


def giao_sai(r):
    return xep(0.42, (not_coi(185, 0.16, -20), 0), (not_coi(139, 0.22, -19), 0.17))


def tien_tip(r):
    return xep(0.5, (chuong(r, 1760, 0.35, 0.07, -20), 0), (chuong(r, 2349, 0.4, 0.09, -20), 0.07))


def tau_cho(r):
    return xep(1.5, (not_coi([(0, 174), (1.1, 172)], 1.1, -20, 0.2), 0), (not_coi(174, 0.7, -32, 0.2), 0.75))


def gap_gap(r):
    go_mo = lambda f: can(go(r, mau(0.12), [(f, 1, 0.02), (f * 2.4, 0.4, 0.008)], 0.8), -22)
    x = np.zeros(mau(1.6))
    for i, f in enumerate((990, 760, 990, 760)):
        dat(x, go_mo(f), i * 0.4)
    return x


def ep_rac(r):
    n = mau(2.0)
    t = truc(n)
    ep = can(nhieu_ve(r, n, lambda _, f: dinh(f, 220, 0.9), True) * (0.6 + 0.4 * np.sin(2 * np.pi * t)), -22, True)
    dau = can(sum(np.sin(2 * np.pi * 48 * k * t) / k for k in range(1, 6)), -25, True)
    nghien = np.zeros(n)
    for _ in range(9):
        dat(nghien, can(go(r, mau(0.15), mode(r, r.uniform(300, 700), 6, 0.02, 0.4), 0.8, 0.6), -29), r.uniform(0, 2), 1, True)
    return ep + dau + nghien


def ket_neo(r):
    return xep(0.62, (bua(r, 120, -18), 0), (not_coi(311, 0.11, -23), 0.18), (not_coi(311, 0.14, -23), 0.34))


def mo_neo(r):
    tach = can(go(r, mau(0.14), mode(r, 640, 6, 0.018, 0.4), 0.4), -20)
    return xep(0.66, (tach, 0), (tach, 0.09), (bua(r, 160, -21), 0.16), (gio(r, 0.3, [(0, 3600), (0.3, 1200)], [(0, 1), (0.3, 0.001)], muc=-27), 0.22))


def goi_dich_vu(r):
    nhieu = gio(r, 0.09, [(0, 1800), (0.09, 1800)], [(0, 0.2), (0.02, 1), (0.09, 0.001)], muc=-30)
    return xep(0.46, (nhieu, 0), (not_coi(660, 0.11, -21, 0.006), 0.08), (not_coi(990, 0.17, -21, 0.006), 0.22))


def nap_dien(r):
    t = truc(mau(1.0))
    am = sum(a * np.sin(2 * np.pi * f * t) for f, a in ((220, 1), (330, 0.5), (440, 0.35), (880, 0.12)))
    return can(am * (0.8 + 0.2 * np.sin(2 * np.pi * 12 * t)), -24, True) + can(nhieu_ve(r, len(t), lambda _, f: dinh(f, 3000, 0.6), True), -36, True)


def truot_tay(r):
    return xep(0.28, (not_coi([(0, 620), (0.22, 190)], 0.22, -21, 0.008), 0), (gio(r, 0.2, [(0, 3000), (0.2, 700)], [(0, 1), (0.2, 0.001)], muc=-28), 0.03))


def han_diem(r):
    n = mau(1.5)
    t = truc(n)
    lua = lach_tach(r, n, 320, [(2400, 1, 0.004), (5200, 0.6, 0.002)], True)
    ho_quang = sum(np.sin(2 * np.pi * 100 * k * t) / k for k in range(1, 12, 2))
    return can(lua, -23, True) + can(ho_quang, -31, True) + can(nhieu_ve(r, n, lambda _, f: dinh(f, 6000, 0.7), True), -32, True)


def chon_sai(r):
    return xep(0.2, (not_coi(208, 0.07, -20, 0.004), 0), (not_coi(196, 0.09, -20, 0.004), 0.09))


def xong_viec(r):
    return xep(1.2, *[(chuong(r, f, 1.0, 0.24, -21), i * 0.03) for i, f in enumerate((523.3, 659.3, 784, 1046.5))])


def het_gio(r):
    return xep(2.2, (not_coi([(0, 208), (0.15, 233), (1.8, 228)], 1.8, -20, 0.08), 0), (not_coi(175, 1.8, -24, 0.12), 0.04), (not_coi(233, 0.5, -34, 0.1), 1.7))


def tong_ket(r):
    tick = can(go(r, mau(0.06), [(1500, 1, 0.008), (2700, 0.5, 0.005)], 0.3), -24)
    return xep(1.4, *[(tick, i * 0.11) for i in range(6)], (chuong(r, 1046.5, 0.65, 0.16, -19), 0.74))


def len_hang(r):
    not_ = [(chuong(r, f, 1.1, 0.26, -20), i * 0.16) for i, f in enumerate((523.3, 659.3, 784, 1046.5))]
    return xep(2.4, *not_, *[(chuong(r, f, 1.6, 0.45, -22), 0.72) for f in (523.3, 784, 1318.5)])


# ---- Nhóm 3: ngoài không gian ----

def cach(f, muc, tat=0.006):
    return lambda r: can(go(r, mau(0.08), [(f, 1, tat), (f * 2.3, 0.4, tat * 0.5)], 1.0, 0.6), muc)


def nap_oxy(r):
    hoi = gio(r, 1.5, [(0, 700), (1.2, 2300), (1.5, 1600)], [(0, 0.05), (0.15, 1), (1.2, 0.8), (1.5, 0.001)], 0.8, -24)
    am, n = song([(0, 150), (1.4, 250)], 1.5, (1, 0.3))
    return xep(1.65, (hoi, 0), (can(am, -29) * bao(n, [(0, 0.01), (0.3, 1), (1.3, 0.6), (1.5, 0.001)]), 0), (cach(900, -25)(r), 1.45))


def het_dan(r):
    return xep(0.14, (cach(1900, -22)(r), 0), (cach(1100, -26)(r), 0.045))


def sai_dung_cu(r):
    chat = can(go(r, mau(0.35), [(710, 1, 0.06), (1130, 0.8, 0.045), (1870, 0.6, 0.03), (2930, 0.4, 0.015)], 1.6, 0.6), -19)
    cao = gio(r, 0.1, [(0, 5200), (0.1, 3800)], [(0, 1), (0.1, 0.001)], muc=-29)
    return xep(0.4, (chat, 0), (cao, 0.02))


def mien_te(r):
    am, n = song([(0, 480), (0.06, 620), (0.32, 210)], 0.32, (1, 0.4, 0.2))
    return xep(0.36, (cach(2600, -25)(r), 0), (can(am * (1 + 0.5 * np.sin(2 * np.pi * 31 * truc(n))), -20) * bao(n, [(0, 0.01), (0.01, 1), (0.32, 0.001)]), 0.01))


def mo_hom(r):
    nap = gio(r, 0.3, [(0, 500), (0.3, 1700)], [(0, 0.05), (0.08, 1), (0.3, 0.001)], 0.7, -25)
    return xep(0.6, (cach(640, -20, 0.015)(r), 0), (cach(980, -22, 0.012)(r), 0.09), (nap, 0.14), (bua(r, 170, -23), 0.4))


def tha_do(r):
    troi_ra = gio(r, 0.4, [(0, 1500), (0.4, 420)], [(0, 0.02), (0.08, 1), (0.4, 0.001)], muc=-28)
    return xep(0.45, (can(go(r, mau(0.12), mode(r, 240, 5, 0.02, 0.5), 0.7), -23), 0), (troi_ra, 0.03))


def luot_hut(r):
    phut = lambda giay, muc: gio(r, giay, [(0, 1200), (giay, 600)], [(0, 1), (giay * 0.6, 0.3), (giay, 0.001)], muc=muc)
    return xep(0.22, (phut(0.07, -23), 0), (phut(0.05, -28), 0.085), (cach(380, -24, 0.01)(r), 0.15))


def thay_coc(r):
    ping = chuong(r, 1318.5, 0.5, 0.12, -20)
    return xep(1.1, (ping, 0), (ping, 0.18), (ping * 0.35, 0.42))


def recall_giu(r):
    x = np.zeros(mau(1.0))
    for i, f in enumerate((880, 988)):
        dat(x, not_coi(f, 0.09, -23, 0.006), 0.05 + i * 0.5)
    am = sum(np.sin(2 * np.pi * f * truc(len(x))) for f in (110, 220))
    return x + can(am, -34, True)


def recall_huy(r):
    am, n = song([(0, 700), (0.28, 240)], 0.28, (1, 0.3))
    return xep(0.3, (can(am, -22) * bao(n, [(0, 0.01), (0.01, 1), (0.28, 0.001)]), 0))


def recall_xong(r):
    return xep(0.9, *[(not_coi(f, 0.08, -21, 0.005), luc) for f, luc in ((880, 0), (1109, 0.16), (1318, 0.29), (1760, 0.40))],
               (gio(r, 0.3, [(0, 900), (0.3, 6000)], [(0, 0.02), (0.29, 1), (0.3, 0.001)], muc=-23), 0.42))


def vao_hanh_lang(r):
    return xep(1.5, (chuong(r, 587.3, 1.1, 0.3, -22), 0), (chuong(r, 880, 1.2, 0.34, -23), 0.16))


def song_tram(r):
    n = mau(14.0)  # dài như tiếng nền phòng để khỏi nghe ra vòng lặp (GDM)
    t = truc(n)
    nhieu = nhieu_ve(r, n, lambda t, f: dinh(f, 1400, 0.8), True) * (0.7 + 0.3 * np.clip(troi(r, n, 1.5), -1, 1))
    hop_am = sum(a * np.sin(2 * np.pi * f * t) for f, a in ((220, 1), (330, 0.6), (440, 0.3)))
    bip = np.zeros(n)
    for luc in (0.6, 3.4, 5.9, 9.1, 11.8):
        dat(bip, not_coi(1046.5, 0.07, -36, 0.008), luc)
    return can(nhieu, -37, True) + can(hop_am * (1 + 0.3 * np.sin(2 * np.pi * 5 * t / 14)), -34, True) + bip


def bao_manh(r):
    vut = gio(r, 0.55, [(0, 300), (0.4, 1600), (0.55, 700)], [(0, 0.02), (0.4, 1), (0.55, 0.001)], 0.6, -21)
    return xep(0.7, (vut, 0), *[(cach(f, -25, 0.012)(r), luc) for f, luc in ((520, 0.12), (430, 0.3), (610, 0.41))])


def bao_cap(r):
    n = mau(0.9)
    re = sum(np.sin(2 * np.pi * 100 * k * truc(n)) / k for k in range(1, 14, 2))
    lua = lach_tach(r, n, 220, [(3400, 1, 0.003), (6100, 0.6, 0.002)], False)
    len_ = bao(n, [(0, 0.05), (0.8, 1), (0.9, 0.001)])
    return (can(re, -24) + can(lua, -24)) * len_


def bao_ong(r):
    xi = gio(r, 0.8, [(0, 1300), (0.8, 2150)], [(0, 0.05), (0.6, 0.7), (0.75, 1), (0.8, 0.001)], 0.45, -21)  # giữ dải thấp, 2,5-5 kHz nghe chói (GDM)
    return xep(0.85, (cach(300, -23, 0.02)(r), 0), (xi, 0.05))


# ---- Nhóm 4: Cinder và truyện ----

def nen_dem(r):
    return (can(u(r, [(33, 1), (49.5, 0.5)], 0.25, 14.0), -32, True) + can(hoi_nen(r, 3400, 0.6, 0.4, 0.2, 14.0), -38, True)
            + rai(r, 2, lambda: chuong(r, r.uniform(1500, 2100), 0.9, 0.2, -40), 5, 14.0))


def trong_cinder(r):
    return (can(u(r, [(46, 1), (92, 0.6), (139, 0.3)], 0.3, 14.0), -28, True) + can(hoi_nen(r, 210, 1.3, 0.35, 0.3, 14.0), -31, True)
            + rai(r, 4, lambda: keu_cot(r, r.uniform(90, 160)), giay=14.0) + rai(r, 4, lambda: can(bua(r, r.uniform(80, 130), -20), -34), 6, 14.0))


def loi_u(r):
    t = truc(mau(14.0))
    nhip = 0.45 + 0.55 * np.sin(np.pi * t / 2) ** 4  # một nhịp mỗi hai giây
    return (can(u(r, [(37, 1), (74, 0.8), (111, 0.45), (148, 0.25), (222, 0.1)], 0.04, 14.0) * nhip, -24, True)
            + can(hoi_nen(r, 1200, 0.8, giay=14.0), -37, True))


def dap_cua(r):
    x = np.zeros(mau(2.4))
    for luc, muc in ((0.1, -18), (0.55, -21)):
        dat(x, can(go(r, mau(0.5), mode(r, 75, 6, 0.09, 0.7), 1.0, 0.5), muc), luc, 1, True)
    keo = gio(r, 0.9, [(0, 260), (0.5, 420), (0.9, 220)], [(0, 0.001), (0.25, 1), (0.9, 0.001)], 0.5, -27)
    dat(x, keo * (1 + 0.5 * troi(r, len(keo), 18, False)), 1.2, 1, True)
    return x


def keo_buong(r):
    x = np.zeros(mau(1.0))
    t = truc(len(x))
    for luc in (0.0, 0.25, 0.5, 0.75):
        dat(x, can(go(r, mau(0.12), mode(r, 210, 5, 0.02, 0.4), 0.7), -27), luc, 1, True)
    return x + can(sum(np.sin(2 * np.pi * 70 * k * t) / k for k in (1, 2, 3, 5)), -27, True)


def nhip_buong(r):
    x = can(hoi_nen(r, 260, 1.2, 0.2, 0.6, 1.6), -44, True)  # nền máy rất nhỏ: buồng còn chạy, và nhịp lặp không có quãng câm
    dat(x, not_coi(784, 0.12, -23, 0.008), 0.0)
    return x


def manh_moi(r):
    return xep(1.0, (chuong(r, 987.8, 0.9, 0.3, -21), 0))


def tinh_day(r):
    x = np.zeros(mau(3.0))
    for i in range(3):
        dat(x, not_coi([(0, 520), (0.28, 470)], 0.28, -24, 0.03), 0.1 + i * 0.55)
    dat(x, gio(r, 1.3, [(0, 4200), (1.3, 900)], [(0, 0.02), (0.08, 1), (1.3, 0.001)], 0.8, -22), 1.6)
    dat(x, bua(r, 120, -23), 1.55)
    return x


def tau_oru(r):
    x = np.zeros(mau(3.0))
    luc = 0.0
    while luc < 2.7:
        gan = np.sin(np.pi * min(1, luc / 2.7)) * 0.8 + 0.2
        dat(x, can(go(r, mau(0.14), mode(r, r.uniform(88, 104), 6, 0.022, 0.5), 0.6, 0.7), -21) * gan, luc)
        luc += r.uniform(0.11, 0.15) + (0.09 if r.random() < 0.12 else 0)  # thỉnh thoảng hụt một nhịp
    t = truc(len(x))
    return x + can(sum(np.sin(2 * np.pi * 52 * k * t) / k for k in (1, 2, 3)), -28) * np.sin(np.pi * t / 3.0)


def song_lantern(r):
    """Giọng người giả bằng ba đỉnh cộng hưởng, không thành lời, chìm trong nhiễu radio."""
    x = np.zeros(mau(3.2))
    luc = 0.3
    for _ in range(9):
        dai, cao = r.uniform(0.1, 0.26), r.uniform(150, 230)
        n = mau(dai)
        day = sum(sin_theo(duong(n, [(0, cao), (dai, cao * r.uniform(0.85, 1.1))]) * k) / k for k in range(1, 24))
        tieng = sum(dinh(np.maximum(np.fft.rfftfreq(n, 1 / SR), 1), f, 0.18) * a for f, a in ((r.uniform(400, 800), 1), (r.uniform(1100, 1900), 0.7), (2600, 0.25)))
        am = np.fft.irfft(np.fft.rfft(day) * tieng, n)
        dat(x, can(am, -22) * bao(n, [(0, 0.001), (0.03, 1), (dai * 0.7, 0.8), (dai, 0.001)]), luc)
        luc += dai + r.uniform(0.02, 0.12)
        if luc > 2.6:
            break
    nhieu = gio(r, 3.2, [(0, 1800), (3.2, 1500)], [(0, 0.2), (0.15, 1), (2.9, 0.8), (3.2, 0.001)], 0.9, -31)
    return x + nhieu


# (tên, nhóm mức âm, nghe ra sao, lúc nào kêu, hàm)
NHOM = {
    '1': ('Trạm và Xưởng', [
        ('SFX_Craft_Machine', 'mot-lan', 'Mô tơ rít ngắn, hai nhát ép, xì hơi', 'Chế hoặc tinh chế ở Xưởng', che_may),
        ('SFX_Upgrade_Done', 'mot-lan', 'Máy lên vòng rồi hai nốt chuông', 'Xác nhận một nâng cấp', nang_cap),
        ('SFX_Blueprint_Unlock', 'mot-lan', 'Hai nấc chốt rồi ba nốt đi lên', 'Nhặt hoặc nhận bản thiết kế', mo_ban_ve),
        ('UI_Confirm_Box_Open', 'giao-dien', 'Hai nhịp thấp', 'Hiện hộp xác nhận', hop_xac_nhan),
        ('UI_Volume_Test', 'giao-dien', 'Hai nốt trung tính', 'Thả thanh âm lượng ở Cài đặt', thu_am),
        ('SFX_Room_Door_Open', 'mot-lan', 'Chốt nhả, cánh trượt, chạm cữ', 'Cửa phòng trong trạm mở, mọi cửa dùng chung', cua_phong_mo),
        ('SFX_Room_Door_Close', 'mot-lan', 'Cánh trượt về, sập, xì nhẹ', 'Cửa phòng trong trạm đóng, mọi cửa dùng chung', cua_phong_dong),
        ('AMB_Room_Sleep', 'nen', 'Ù ấm, quạt gió thở chậm', 'Phòng ngủ (KH01)', phong_ngu),
        ('AMB_Room_Airlock', 'nen', 'Khí rò mảnh, ống kẽo kẹt', 'Cửa khí (KH02)', phong_khi),
        ('AMB_Room_Storage', 'nen', 'Phòng kín đục, thùng cựa', 'Kho (KH03)', phong_kho),
        ('AMB_Room_Anchor', 'nen', 'Rền sâu, thép vặn', 'Khoang neo (KH04)', phong_neo),
        ('AMB_Room_Workshop', 'nen', 'Mô tơ chạy không, máy nén phụt', 'Xưởng (KH05)', phong_xuong),
        ('AMB_Room_Comms', 'nen', 'Nhiễu sóng, tiếng dò đài xa', 'Liên lạc (KH06)', phong_lien_lac),
        ('AMB_Room_Port', 'nen', 'Khoang rộng, kim loại vọng xa', 'Cảng (KH07)', phong_cang),
        ('AMB_Room_Engine', 'nen', 'Lò máy đập mỗi giây', 'Phòng động cơ (KH13)', phong_may),
    ], ['SFX_Pin_Click: bản web chưa có thao tác ghim.', 'UI_Keybind_Set: bản web chưa có màn đổi phím.']),
    '2': ('Cảng', [
        ('SFX_Product_Take', 'mot-lan', 'Tiếng nhấc khẽ', 'Lấy thành phẩm khỏi quầy', lay_hang),
        ('SFX_Delivery_Wrong', 'mot-lan', 'Hai nốt trầm đi xuống', 'Giao sai loại hoặc sai phẩm cấp', giao_sai),
        ('SFX_Tip_Chime', 'mot-lan', 'Chuông nhỏ sáng, nhẹ hơn tiếng xu', 'Giao hàng có tip', tien_tip),
        ('SFX_Ship_Waiting', 'canh-bao', 'Còi xa', 'Tàu chờ ngoài khi cửa neo đầy', tau_cho),
        ('SFX_Dock_Timer', 'lap', 'Gõ mõ đều hai cao độ, game đẩy nhanh dần', 'Tàu sắp hết kiên nhẫn', gap_gap),
        ('SFX_Waste_Press', 'lap', 'Ép thủy lực, rác vỡ', 'Đang giữ phím nén chất thải', ep_rac),
        ('SFX_Dock_Stuck', 'canh-bao', 'Kẹp sập rồi hai tiếng báo lỗi', 'Dock kẹt khóa sau khi tàu rời', ket_neo),
        ('SFX_Dock_Reset', 'mot-lan', 'Hai nấc khóa bật, xì khí', 'Giữ đủ để reset dock', mo_neo),
        ('SFX_Service_Request', 'canh-bao', 'Sóng rè rồi hai nốt gọi', 'Tàu nhờ một dịch vụ', goi_dich_vu),
        ('SFX_Recharge_Loop', 'lap', 'Ù điện rung, game nâng cao độ theo thanh nạp', 'Đang giữ phím nạp năng lượng', nap_dien),
        ('SFX_Recharge_Slip', 'mot-lan', 'Trượt xuống ngắn', 'Thả phím ngoài vùng mục tiêu', truot_tay),
        ('SFX_Hull_Weld', 'lap', 'Lửa hàn lách tách', 'Đang giữ phím vá điểm hư', han_diem),
        ('SFX_Diagnostic_Wrong', 'mot-lan', 'Hai nhịp khô, ngắn', 'Chọn sai module', chon_sai),
        ('SFX_Service_Complete', 'mot-lan', 'Hợp âm chuông', 'Xong một dịch vụ, kêu cùng tiếng xu đang có', xong_viec),
        ('SFX_Session_End', 'mot-lan', 'Hồi còi dài', 'Hết giờ giao thương', het_gio),
        ('SFX_Trade_Summary', 'mot-lan', 'Sáu tiếng đếm rồi chuông', 'Hiện báo cáo phiên bán', tong_ket),
        ('SFX_Port_Rank_Up', 'mot-lan', 'Chuông đi lên rồi ngân', 'Lên Hạng cảng', len_hang),
    ], []),
    '3': ('Ngoài không gian', [
        ('SFX_Oxy_Refill', 'mot-lan', 'Xì nạp ấm một giây rưỡi rồi nấc khóa', 'Dùng bình Oxy hoặc lấy Oxy từ Cache', nap_oxy),
        ('SFX_Ammo_Empty', 'mot-lan', 'Hai tiếng cạch khô', 'Bắn khi hết đạn', het_dan),
        ('SFX_Tool_Wrong', 'mot-lan', 'Kim loại chát, rít ngắn', 'Sai dụng cụ hoặc thiếu bậc lên node', sai_dung_cu),
        ('SFX_Stun_Immune', 'mot-lan', 'Dội bật ra, rung', 'Stasis Gun trúng loài miễn nhiễm', mien_te),
        ('SFX_Container_Open', 'mot-lan', 'Hai nấc chốt, nắp bật, chạm cữ', 'Giữ đủ để mở hòm', mo_hom),
        ('SFX_Item_Drop', 'mot-lan', 'Đẩy nhẹ rồi trôi xa', 'Thả một món khỏi Cargo', tha_do),
        ('SFX_Dash_No_Oxy', 'mot-lan', 'Phụt hụt hai nhịp, khô', 'Bấm Dash khi thiếu Oxy', luot_hut),
        ('SFX_Beacon_Found', 'mot-lan', 'Ping đôi có vọng', 'Lần đầu thấy Recall Beacon', thay_coc),
        ('SFX_Recall_Charge', 'lap', 'Bíp đôi trên nền ù, game đẩy nhanh và cao dần', 'Đang giữ Recall Beacon', recall_giu),
        ('SFX_Recall_Cancel', 'mot-lan', 'Tụt giọng tắt', 'Giữ Beacon bị hủy', recall_huy),
        ('SFX_Recall_Complete', 'mot-lan', 'Bíp dồn lên rồi hút vào chớp sáng', 'Giữ đủ 5 giây', recall_xong),
        ('SFX_Corridor_Enter', 'mot-lan', 'Hai nốt chuông mềm', 'Bay vào Recovery Corridor', vao_hanh_lang),
        ('AMB_Corridor_Radio', 'nen', 'Sóng trạm ấm, bíp thưa', 'Đang ở Recovery Corridor', song_tram),
        ('SFX_Hazard_Warn_Debris', 'canh-bao', 'Vút tới kèm đá lạo xạo, game lệch trái phải', 'Mảnh trôi sắp tới', bao_manh),
        ('SFX_Hazard_Warn_Cable', 'canh-bao', 'Rè điện lớn dần', 'Cáp chập sắp phóng', bao_cap),
        ('SFX_Hazard_Warn_Pipe', 'canh-bao', 'Gõ ống rồi xì hơi', 'Ống xì sắp phun', bao_ong),
    ], ['SFX_Ammo_Pickup: bản web chưa có đạn nhặt trên map.', 'SFX_Rarity_Chime: bản web chưa có độ hiếm.']),
    '4': ('Cinder và truyện', [
        ('AMB_Void_Night', 'nen', 'Ù thấp lạnh, gió mảnh, ping xa thưa', 'Đang ở chuyến đêm', nen_dem),
        ('AMB_Cinder_Interior', 'nen', 'Kim loại rền, thép vặn', 'Trong hoặc gần Station Cinder', trong_cinder),
        ('AMB_Core_Hum', 'nen', 'Ù lõi nặng, đập hai giây một nhịp', 'Trong khoang lõi của Scrapmaw', loi_u),
        ('SFX_Door_Thumping', 'mot-lan', 'Hai cú đập rồi tiếng kéo lê', 'Gần cửa khoang máy, cách nhau không đều 6 tới 14 giây, tắt khi vào trận', dap_cua),
        ('SFX_Cryo_Pod_Pull', 'lap', 'Mô tơ buồng gõ đều', 'Đang kéo buồng ngủ đông', keo_buong),
        ('SFX_Pod_Pulse', 'lap', 'Một bíp mỗi nhịp', 'Buồng còn chạy trong tầm khoảng 8 u', nhip_buong),
        ('SFX_Story_Clue', 'mot-lan', 'Một tiếng chuông', 'Nhặt vật manh mối', manh_moi),
        ('SFX_Wake_Alarm', 'canh-bao', 'Ba tiếng báo yếu rồi buồng xả khí', 'Cảnh tỉnh dậy đầu game', tinh_day),
        ('SFX_Oru_Engine', 'mot-lan', 'Động cơ lọc xọc, hụt nhịp', 'Tàu Oru đầu tiên tới', tau_oru),
        ('SFX_Lantern_Signal', 'mot-lan', 'Giọng không rõ lời trong nhiễu radio', 'Bắt được sóng Lantern', song_lantern),
    ], ['SFX_Anchor_Lock: bản web chưa có cảnh neo trạm vào khối xác.']),
}

BU = {'SFX_Tip_Chime': -5, 'AMB_Void_Night': -5}  # dB, hạ so với mức của nhóm

# Nhóm đã vào game, tao.py gộp vào BANG và BU (GDM cho nhóm 1 và 2 vào bản 132, nhóm 3 và 4 vào 134).
DA_VAO = {ten: (ten, luc, muc, [('', '', ham)]) for so in ('1', '2', '3', '4') for ten, muc, _, luc, ham in NHOM[so][1]}


def wav64(x):
    y = np.round(np.clip(x, -1, 1) * 32767).astype('<i2')
    b = io.BytesIO()
    with wave.open(b, 'wb') as w:
        w.setnchannels(1 if y.ndim == 1 else y.shape[1])
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(y.tobytes())
    return base64.b64encode(b.getvalue()).decode()


def main(so, ra):
    from tao import chuan  # nhập trễ: tao.py lại nhập bảng DOT ở dưới

    ten_nhom, ds, chua = NHOM[so]
    hang, loi = [], []
    for ten, muc, nghe, luc, ham in ds:
        lap = muc in ('lap', 'nen')
        x = chuan(ham(hat(ten)), muc, lap) * 10 ** (BU.get(ten, 0) / 20)
        dinh_db = dinh_that(x)
        # mối nối của âm lặp không được nhảy quá bậc lớn nhất trong lòng file
        nhay = lap and np.abs(x[0] - x[-1]).max() > np.abs(np.diff(x, axis=0)).max()
        if dinh_db >= -1 or nhay or not np.isfinite(x).all():
            loi.append(f'{ten}: đỉnh {dinh_db:.1f} dBFS, nối vòng {"nhảy" if nhay else "êm"}')
        print(f'{ten}: {len(x) / SR:.2f} s, đỉnh {dinh_db:.1f} dBFS')
        hang.append(f'<tr><td><code>{ten}</code></td><td>{html.escape(nghe)}</td><td>{html.escape(luc)}</td>'
                    f'<td><audio controls{" loop" if lap else ""} preload="auto" src="data:audio/wav;base64,{wav64(x)}"></audio></td></tr>')
    if loi:
        raise SystemExit('RỚT\n' + '\n'.join(loi))
    trang = ('<!doctype html><html lang="vi"><meta charset="utf-8">'
             f'<title>Nghe thử âm - {ten_nhom} - The Novent</title><style>body{{font:15px system-ui;margin:24px;background:#10141c;color:#dde4f0}}'
             'table{border-collapse:collapse}td,th{border-bottom:1px solid #2a3244;padding:8px 10px;text-align:left}audio{width:260px}</style>'
             f'<h1>Nhóm {so}: {ten_nhom}, {len(ds)} âm</h1><p>Chưa vào game. Ghi lại tên âm nào cần sửa. Tiếng nền tự lặp, bấm dừng khi nghe xong.</p>'
             '<table><tr><th>Tên</th><th>Nghe ra sao</th><th>Lúc nào kêu</th><th>Nghe</th></tr>' + ''.join(hang) + '</table>'
             + ('<h2>Chưa làm</h2><ul>' + ''.join(f'<li>{html.escape(c)}</li>' for c in chua) + '</ul>' if chua else '')
             + "<script>addEventListener('play',(e)=>{for(const a of document.querySelectorAll('audio'))if(a!==e.target)a.pause()},true)</script>")
    f = Path(ra) / f'Nghe-thu-am-GD145-nhom{so}.html'
    f.write_text(trang, encoding='utf-8')
    print(f, f.stat().st_size // 1024, 'KB')


if __name__ == '__main__':
    main(*sys.argv[1:3])
