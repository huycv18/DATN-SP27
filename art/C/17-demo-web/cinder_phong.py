"""Khai từng phòng Cinder cho tach_phong.py. Tọa độ map của trạm, gốc ở góc tây nam. foot là hộp (x0, z0, x1, z1), h là cao.
rieng: hộp (x0, z0, x1, z1, h) của vách và ngưỡng nằm trong ảnh nền. khoi: hộp thân lớp khi to hơn chân đế. roi: món đã thu, hình riêng lấy từ mon(). lop: khai từ gần camera ra xa. Có shared là vách chung với phòng đó. cua: lòng cửa trên tranh gốc, để trong suốt trên ảnh nền."""
from math import cos, pi, sin
import numpy as np
from PIL import Image
import khung_c1_v2
from phong_c6 import CIN, K, k, k2, k5, P6
import phong_khac as pk

mo = lambda n: Image.open(CIN / f"gen/{n}.png").convert("RGB")


def Pf(dat):
    """Phép chiếu tọa độ map ra px tranh gốc, theo gốc đặt của từng khung."""
    dat(); g = k.U, k.OX, k.OY
    def P(x, z, h=0): k.U, k.OX, k.OY = g; return tuple(v * K for v in k.ch(x, z, h))
    return P


def chan(P, *q):
    """Chân đế (x0, z0, x1, z1) của món đồ từ các điểm chạm sàn đọc trên tranh."""
    o = np.array(P(0, 0)); M = np.linalg.inv(np.array([np.array(P(1, 0)) - o, np.array(P(0, 1)) - o]).T); w = np.array([M @ (np.array(p) - o) for p in q]); return tuple(round(float(v), 2) for v in (*w.min(0), *w.max(0)))


def dat1(): k.U, k.OX, k.OY = 76, 960 + 2 * .7071 * 76, 1006


def doi(q, tu, den): (a, b), (c, d) = tu(0, 0), den(0, 0); return [(x + c - a, y + d - b) for x, y in q]      # điểm đọc trên tranh này sang tranh kia


Pt, Pd = Pf(lambda: k2.dat("tay")), Pf(lambda: k2.dat("dong"))
NG = "art/C/16-concept-art-v2/cinder-trong/gen/"
PHONG = {
    "C1": dict(o=(0, 0, 8, 12), u=66.18, P=Pf(dat1), anh=lambda: pk.do1()[0], mon=lambda: pk.do1()[1], nguon=NG + "c1-v2-a-1.png",
        vo=[(740, 67), (1348, 501), (1348, 614), (1324, 630), (927, 912.5), (905.7, 899), (839, 851), (754.7, 791), (732.5, 804), (700, 780.5), (683, 767), (662, 763), (632, 743), (624, 729), (602, 719), (566, 693), (541, 676), (521, 655), (512, 655), (482, 634.5), (482, 596), (343, 499), (319.5, 486), (319.5, 370)],
        cua={"C2": [(937, 281), (1102.5, 400), (1102.5, 490), (918, 358.5), (936, 345)]},
        roi={"canh-cua-troi": ([[(398, 722), (401, 706), (408, 702), (483, 699.5), (492, 703), (585.5, 808), (585, 823), (577, 826.5), (500, 832), (491, 829)], [(412, 633), (429.5, 638), (435.5, 667), (412, 660.5)], [(672, 798), (683, 803), (689.5, 829), (670, 825)]], [-4, 6])},
        lop={
            "tu-do": dict(**pk.chan_moi(pk.P1, pk.MON1["tu-do"], chan(pk.P1, *pk.w([(420, 1030), (892, 690), (313, 952)], *pk.A1)), 2), roi="tu-do"),
            "nam": dict(foot=(-.5, -.5, 8.5, 0), h=.55, ve=[(905.7, 868), (924.5, 854.5), (1302.7, 586), (1322.5, 601.5), (1324, 630), (927, 912.5), (905.7, 899)]),
            "tay-nam": dict(foot=(-.5, 0, 0, 3.3), h=.55, ve=[(754, 761), (776, 746), (858, 806.5), (924.5, 854.5), (905.7, 868), (905.7, 899), (839, 851), (754, 791)]),
            "tru-nam": dict(foot=(-.8, 3.3, .15, 4), h=1.5, ve=[(700, 714), (715, 705), (734, 696), (747, 688), (754, 675.5), (779.5, 691), (779.5, 749), (776, 746), (754, 761), (754, 790.5), (732.5, 804), (700, 780.5)]),
            "tru-bac": dict(foot=(-.8, 8, .15, 8.7), h=2.3, ve=[(482.5, 506), (520, 480), (547, 499), (593.5, 533), (593, 552), (578, 552), (569, 562.5), (559.5, 562), (559.5, 612), (547, 623), (517, 655), (512, 655), (482.5, 634.5)]),
            "tay-bac": dict(foot=(-.5, 8.7, 0, 12), h=.55, ve=[(342, 469), (365, 453), (439.5, 508), (483, 538), (483, 596), (342, 498.5)]),
            "dong-nam": dict(foot=(8, 0, 8.5, 4), h=2.4, shared="C2", ve=[(1102.5, 398), (1108, 385), (1108, 358.8), (1129.5, 344), (1348, 501), (1348, 614), (1324, 630), (1322.5, 601.5), (1302.7, 586), (1279, 602), (1137, 502), (1123, 505), (1102.5, 490)]),
            "ngang-cua": dict(foot=(8, 4, 8.5, 8), h=2.4, shared="C2", ve=[(918, 265), (936, 278), (1102.5, 398), (1108, 385), (1108, 358.8), (1129.5, 344), (933.5, 207), (913, 222), (913, 245)]),
            "dong-bac": dict(foot=(8, 8, 8.5, 12.5), h=2.4, shared="C2", ve=[(936, 278), (918, 265), (913, 245), (913, 222), (933.5, 207), (760, 81), (741, 97), (741, 227), (895, 343), (916, 358), (936, 345.5)]),
        },
        nguoi={"1": (-.6, 7.5), "2": (.47, 4.42), "3": (3.2, .62), "4": (7.0, 5.0), "5": (8.65, 5.9)}, sau=[("tru-bac", "1"), ("2", "tru-nam"), ("3", "nam"), ("ngang-cua", "4"), ("5", "ngang-cua")]),
    "C6": dict(o=(40, 0, 56, 12), rieng=[(39.5, 12, 56.5, 12.5, 2.4), (39.5, -.5, 56.5, 0, .55), (39.4, 3, 40, 9, 0)], u=52.25, P=lambda x, z, h=0: P6(x - 40, z, h), anh=lambda: pk.do6()[0], mon=lambda: pk.do6()[1], nguon=NG + "c6-v2-a-1.png, gỡ vật bằng phong_c6.py",
        cua={"D3": [(926, 122), (937, 114.6), (1003, 158.6), (1011.4, 174), (1011.6, 228), (926, 171)]}, cua_khai={"D3": dict(foot=(56.12, 8.5, 56.5, 11.5), h=1.9, door="D3", state="closed", shared="C7")},
        lop={
            "ban-may": dict(**pk.chan_moi(lambda x, z, h=0: P6(x - 40, z, h), pk.MON6["ban-may"], chan(lambda x, z, h=0: P6(x - 40, z, h), *pk.w([(242, 730), (700, 420), (122, 650)], *pk.A6)), 1.3), roi="ban-may"),
            "nam-tay": dict(foot=(39.5, -.5, 46.5, 0), h=.55),      # đoạn 46,5 tới 49,8 để trong nền, vì tấm neo nam trùm lên mép vách
            "nam-dong": dict(foot=(49.8, -.5, 56.5, 0), h=.55),
            "tay-nam": dict(foot=(39.4, 0, 40, 2.6), h=.75, shared="C2"),
            "tru-nam": dict(foot=(39.35, 2.6, 40.1, 3), h=1.5, shared="C2"),
            "tru-bac": dict(foot=(39.35, 9, 40.1, 9.4), h=1.5, shared="C2"),
            "tay-bac": dict(foot=(39.4, 9.4, 40, 12), h=.75, shared="C2"),
            "dong-nam": dict(foot=(56.15, 0, 56.5, 8.5), khoi=(55.7, -.5, 56.5, 8.5), h=2.4, shared="C7"),
            "ngang-cua": dict(foot=(56.15, 8.5, 56.5, 11.5), khoi=(55.7, 8.5, 56.5, 11.5), h=2.4, shared="C7"),
            "dong-bac": dict(foot=(56.15, 11.5, 56.5, 12), khoi=(55.7, 11.5, 56.5, 12.5), h=2.4, shared="C7"),
        },
        nguoi={"1": (40.0, 4.2), "2": (40.75, 2.2), "3": (50, .65), "4": (55.2, 10)}, sau=[("1", "tru-nam"), ("2", "tay-nam"), ("3", "nam-dong"), ("ngang-cua", "4")]),
    "C2": dict(o=(8, 0, 40, 12), rieng=[(7.5, -.5, 40.5, 0, .55), (7.5, 4, 8, 8, 0)], u=52.25, P=pk.P2, anh=lambda: pk.do2()[0], mon=lambda: pk.do2()[1], nguon=NG + "c2-tay-a-1.png, c2-dong-a-1.png, c2-d2-a-1.png",
        cua={"C3": doi([(370, 480), (374.5, 471), (471, 404.5), (471, 463), (480, 470), (370, 547)], Pt, pk.P2), "D1": doi([(466, 403.7), (692, 244.7), (692, 313.7), (466, 473.7)], Pd, pk.P2), "D2": [(1364.3, 173.8), (1385, 169.3), (1572.5, 301.8), (1589.5, 330), (1589.5, 401.8), (1364.3, 252.5)]},
        cua_khai={"D1": dict(foot=(27, 12.02, 33, 12.4), h=1.6, door="D1", state="closed", shared="C5"), "D2": dict(foot=(40.02, 3, 40.4, 9), h=2, door="D2", state="closed", shared="C6")},
        lop={
            "tru-nguon": dict(**pk.chan_moi(pk.P2, pk.MON2["tru-nguon"], (33.5, 11.15, 34.7, 11.9), 1.5), roi="tru-nguon", shared="C5"),
            "nam": dict(foot=(7.5, -.5, 40.5, 0), h=.55),
            "tay-nam": dict(foot=(7.5, 0, 8, 3.6), h=.55, shared="C1"),
            "tru-nam": dict(foot=(7.35, 3.6, 8.1, 4), h=1.5, shared="C1"),
            "tru-bac": dict(foot=(7.35, 8, 8.1, 8.4), h=1.5, shared="C1"),
            "tay-bac": dict(foot=(7.5, 8.4, 8, 12), h=.55, shared="C1"),
            "dong-nam": dict(foot=(40, 0, 40.5, 3), khoi=(39.6, -.5, 40.5, 3), h=2.4, shared="C6"),
            "ngang-D2": dict(foot=(40, 3, 40.5, 9), khoi=(39.6, 3, 40.5, 9), h=2.4, shared="C6"),
            "dong-bac": dict(foot=(40, 9, 40.5, 12), khoi=(39.6, 9, 40.5, 12.5), h=2.4, shared="C6"),
            "bac-1": dict(foot=(8, 12, 10, 12.5), khoi=(7.5, 11.72, 10, 12.5), h=2.4, shared="C3"),
            "ngang-C3": dict(foot=(10, 12, 13, 12.5), khoi=(10, 11.72, 13, 12.5), h=2.4, shared="C3"),
            "bac-2": dict(foot=(13, 12, 25, 12.5), khoi=(13, 11.72, 25, 12.5), h=2.4, shared="C3"),
            "bac-3": dict(foot=(25, 12, 27, 12.5), khoi=(25, 11.82, 27, 12.5), h=2.4, shared="C5"),
            "ngang-D1": dict(foot=(27, 12, 33, 12.5), khoi=(27, 11.82, 33, 12.5), h=2.4, shared="C5"),
            "bac-4": dict(foot=(33, 12, 40, 12.5), khoi=(33, 11.3, 40.4, 12.5), h=2.4, shared="C5"),
        },
        nguoi={"1": (7.6, 5.0), "2": (8.75, 3.2), "3": (24, .65), "4": (11.5, 12.6), "5": (30, 11.3), "6": (39.1, 6)}, sau=[("1", "tru-nam"), ("2", "tay-nam"), ("3", "nam"), ("4", "ngang-C3"), ("D1_dong", "5"), ("D2_dong", "6")]),
    "C3": dict(o=(8, 12, 24, 24), rieng=[(7.5, 24, 24.5, 24.5, 2.4), (7.5, 12, 8, 24.5, .55), (10, 11.5, 13, 12, 0)], u=52.25, P=pk.P3, anh=lambda: pk.do3()[0], mon=lambda: pk.do3()[1], nguon=NG + "c3-v2-a-1.png, gỡ vật bằng phong_c6.py",
        them=[(23.5, 15, 26.6, 21.2, 2.7)], cua={},      # lòng cửa sang C2 nhìn vào sàn C3 đang khuất bóng, giữ trong nền
        lop={
            "nam-tay": dict(foot=(7.5, 11.5, 9.6, 12), h=.55, shared="C2"),
            "tru-tay": dict(foot=(9.6, 11.4, 10, 12.1), h=1.6, shared="C2", ve=[(814, 828), (814, 764), (824, 754), (843, 762), (860, 778), (858, 784), (858, 856), (843, 868), (830, 850)]),
            "tru-dong": dict(foot=(13, 11.4, 13.4, 12.1), h=1.6, shared="C2", ve=[(943.5, 722), (961, 707), (984, 680), (989, 692), (989, 765), (968, 780), (943, 759)]),
            "ngang-C2": dict(foot=(10, 11.4, 13, 12.1), h=2.2, shared="C2", ve=[(824, 754), (956, 662), (984, 680), (961, 707), (943.5, 722), (861, 778), (843, 762)]),
            "nam-dong": dict(foot=(13.4, 11.5, 24.5, 12), h=.55, shared="C2"),
            "tay": dict(foot=(7.5, 12, 8, 24.5), h=.55),
            "be-nhat-ky": dict(**pk.chan_moi(pk.P3, pk.MON3["be-nhat-ky"], chan(pk.P3, (607.5, 596), (651, 567), (577, 577)), 1.2), roi="be-nhat-ky"),
            "dong": dict(foot=(23.95, 12, 26, 24), khoi=(23.45, 11.5, 26.7, 24.5), h=2.7, shared="C5"),
        },
        nguoi={"1": (11.5, 11.8), "2": (14.6, 12.65), "3": (8.6, 18), "4": (12.6, 21.1), "5": (22.9, 18)}, sau=[("1", "tru-tay"), ("2", "nam-dong"), ("3", "tay"), ("4", "be-nhat-ky"), ("dong", "5")]),
    "C5": dict(o=(26, 12, 40, 24), rieng=[(25.5, 24, 40.5, 24.5, 2.4), (40, 11.5, 40.5, 24.5, 2.4), (27, 11.5, 33, 12, 0)], u=52.25, P=Pf(lambda: k5.dat("c5")), anh=lambda: pk.do5()[0], mon=lambda: pk.do5()[1], nguon=NG + "c5-a-1.png",
        them=[(23.5, 14.8, 26.8, 21, 1.3), (33, 10.2, 36.5, 12, 1.5)], cua={},
        lop={
            "tru-nguon": dict(**pk.chan_moi(pk.P5, pk.MON5["tru-nguon"], (33.5, 11.15, 34.7, 11.9), 1.5), roi="tru-nguon", shared="C2"),
            "tru-dong": dict(foot=(33, 11.4, 33.4, 12.1), h=1.5, shared="C2"),
            "tru-tay": dict(foot=(26.6, 11.4, 27, 12.1), h=1.5, shared="C2"),
            "nam-tay": dict(foot=(25.5, 11.2, 26.6, 12), h=.95, shared="C2"),
            "nam-dong": dict(foot=(33.4, 11.3, 40.5, 12), h=.85, shared="C2"),
            "tay-nam": dict(foot=(25.5, 12, 26, 15), h=.55, shared="C3"),
            "da-1": dict(foot=(23.8, 15, 25.6, 16.5), h=1.2, shared="C3", ve=[(550, 747), (639, 698), (692, 746), (692, 751), (669, 763), (668, 786), (606, 824), (550, 786)]),
            "da-2": dict(foot=(23.7, 16.7, 26.6, 18.5), h=1, shared="C3", ve=[(472.5, 724), (502, 705), (577.5, 660), (608, 670), (648.5, 679), (648.5, 703), (639, 698), (551, 746), (551, 779), (541, 784.5), (472.5, 739)]),
            "da-3": dict(foot=(23.6, 19, 26.2, 20.9), h=1.25, shared="C3", ve=[(383, 626), (395, 619), (470, 569), (510, 599), (546, 625), (547, 635), (546, 659), (456, 721), (451, 723), (382, 677)]),
            "tay-bac": dict(foot=(25.5, 20.9, 26, 24), h=.55, shared="C3"),
        },
        nguoi={"1": (29, 12.0), "2": (34.5, 12.65), "3": (26.7, 13.5), "4": (27.2, 17.6), "5": (39.2, 18)}, sau=[("1", "tru-tay"), ("2", "nam-dong"), ("2", "tru-nguon"), ("3", "tay-nam"), ("4", "da-1")]),
    "C7": dict(o=(56, 0, 64, 24), rieng=[(55.5, 24, 64.5, 24.5, 2.4), (64, -.5, 64.5, 24.5, 2.4), (55.5, -.5, 64.5, 0, .55), (55.5, 12, 56, 24.5, .55), (55.4, 8.5, 56, 11.5, 0)], u=round(pk.U7, 2), P=pk.P7, anh=pk.c7, mon=lambda: pk.do7()[1], nguon=NG + "c7-a-1.png, c7-ghe-a-1.png",
        them=[(55.1, 6.6, 56, 13.4, 1.6)], cua={},
        lop={
            "nam": dict(foot=(55.5, -.5, 64.5, 0), h=.55),
            "tay-nam": dict(foot=(55.5, 0, 56, 6.7), h=.55, shared="C6"),
            "canh-nam": dict(foot=(55.2, 6.7, 56, 8.1), h=1.1, shared="C6"),
            "tru-nam": dict(foot=(55.28, 8.1, 56.12, 8.5), h=1.55, shared="C6"),
            "tru-bac": dict(foot=(55.28, 11.5, 56.12, 11.9), h=1.55, shared="C6"),
            "canh-bac": dict(foot=(55.2, 11.9, 56, 13.3), h=1.1, shared="C6"),
            "tay-bac": dict(foot=(55.5, 13.3, 56, 24.5), h=.55),
            "o-V1": dict(**pk.chan_moi(pk.P7, pk.MON7["o-V1"], chan(pk.P7, (735, 558), (763, 538), (707, 538), (735, 520)), .5), roi="o-V1"),
            "ghe-1": dict(**pk.chan_moi(pk.P7, pk.MON7["ghe-1"], chan(pk.P7, (801, 456), (815, 448), (788, 448)), 1.3), roi="ghe-1"),
            "ghe-2": dict(**pk.chan_moi(pk.P7, pk.MON7["ghe-2"], chan(pk.P7, (846, 527), (912, 502), (825, 517)), .9), roi="ghe-2"),
            "be-M3": dict(**pk.chan_moi(pk.P7, pk.MON7["be-M3"], chan(pk.P7, (638.5, 393), (668, 377), (597, 369)), 1.5), roi="be-M3"),
            "ban-lai": dict(**pk.chan_moi(pk.P7, pk.MON7["ban-lai"], chan(pk.P7, (933, 469), (973, 444), (828, 399)), 1.1), roi="ban-lai"),
        },
        nguoi={"1": (55.8, 9.8), "2": (56.7, 7.2), "3": (60, .65), "4": (60.8, 18.9), "5": (59, 13.8), "6": (61.3, 14.6)}, sau=[("1", "tru-nam"), ("2", "canh-nam"), ("3", "nam"), ("4", "be-M3"), ("5", "o-V1")]),
}
