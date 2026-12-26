"""ART-68: tách tranh phòng Ember thành lớp cho file canh/<mã>-da-sua.pcraft. Lõi cắt, lấp, hạ đèn dùng lại của tach_c1.py.
python -B -X utf8 tach_phong.py soi HUB <ra.png>            -> ranh từng món chồng lên tranh
python -B -X utf8 tach_phong.py dung HUB <ra.pcraft> [soi]  -> dựng lớp 108 px mỗi u, kiểm ghép lại ra đúng tranh, ghi file
Đa giác khai theo px của <mã>-kin.png (1920 x 1080). Khổ file nới ra bằng bộ vỏ chung để camera theo người ra sát vách vẫn kín hình."""
import json, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
import khoi_ember as E
import tach_c1 as T
D, U, R = T.D, T.U, T.R; o = T.o
k5 = o(560, 170); z1, z2, z3, z4 = o(400, 30), o(820, 30), o(460, 480), o(1060, 480)
# tên: (nhóm, cỡ chân, đa giác). Xếp từ gần ra xa: món trên che món dưới. Món sát vách phía xa để trong nhóm Sàn vì không ai đứng sau được.
PHONG = {"HUB": dict(moc=(-3, 3), no=(800, 340), hat=(1000, 700, 1090, 760), mon={
    "Vách nam": ("L1", "[4,6x0,4 cao 0,9]", [[(727, 862), (752, 846), (779, 862), (779, 878), (826, 912), (827, 895), (835, 886), (864, 886), (874, 897), (874, 906), (1056, 906), (1056, 897), (1064, 886), (1094, 886), (1102, 897), (1102, 918), (1151, 882), (1151, 862), (1176, 849), (1202, 865), (1202, 962), (1151, 962), (1148, 948), (1104, 922), (1101, 945), (828, 945), (828, 926), (772, 962), (727, 964)]]),
    "Trụ cửa Khoang neo": ("L1", "[0,4x0,4 cao 1,4]", [z3((263, 565), (305, 537), (351, 565), (351, 740), (312, 797), (263, 800))]),
    "Trụ cửa Liên lạc": ("L1", "[0,4x0,4 cao 1,4]", [z4((447, 640), (492, 611), (538, 642), (538, 780), (512, 806), (482, 822), (447, 800))]),
    "Trụ cửa phía đông": ("L1", "[0,5x0,4 cao 1,1]", [z4((781, 400), (840, 361), (880, 388), (880, 485), (850, 545), (781, 548))]),
    "Vách thấp tây nam": ("L1", "[0,3x1,9 cao 0,5]", [z3((72, 352), (118, 348), (118, 418), (285, 545), (263, 572), (100, 442), (72, 430))]),
    "Vách tây": ("L1", "[0,3x1,9 cao 1,6]", [[(483, 422), (497, 416), (520, 422), (523, 414), (536, 420), (536, 520), (533, 556), (520, 560), (520, 652), (496, 652), (494, 694), (482, 690)]]),
    "Vách nam lối sang Cảng": ("L1", "[2,2x2,2 cao 0,5]", [z4((856, 195), (870, 178), (922, 178), (934, 195), (934, 236), (1488, 236), (1488, 192), (1500, 175), (1545, 175), (1556, 195), (1556, 340), (1490, 345), (1488, 325), (934, 325), (930, 392), (860, 392))]),
    "Trụ bắc lối sang Cảng": ("L1", "[0,4x0,4 cao 1,3]", [z2((1338, 710), (1352, 697), (1398, 697), (1411, 710), (1411, 960), (1411, 990), (1338, 990), (1338, 890))]),
    "Bàn điều phối": ("L1", "[2,6x0,75 cao 0,9]", [z4((290, 490), (525, 331), (546, 345), (565, 378), (603, 352), (642, 374), (645, 425), (660, 414), (686, 436), (686, 500), (655, 532), (640, 565), (310, 738), (215, 662), (215, 640), (232, 612), (270, 590), (292, 555))]),
    "Máy chủ": ("L1", "[0,95x2,2 cao 1]", [z3((196, 328), (245, 303), (290, 298), (350, 325), (406, 352), (406, 392), (432, 368), (553, 450), (553, 565), (611, 600), (611, 632), (508, 701), (440, 650), (345, 565), (335, 548), (196, 462))]),
    "Trạm drone": ("L1", "[1x1,3 cao 1,5]", [z3((118, 160), (134, 158), (134, 95), (215, 57), (243, 73), (243, 165), (286, 165), (290, 147), (332, 147), (335, 187), (323, 200), (323, 240), (356, 262), (353, 330), (290, 300), (245, 305), (198, 328), (198, 462), (118, 408))]),
    "Ghế 1": ("L1", "[0,36x0,36 cao 0,5]", [z3((735, 220), (782, 189), (827, 222), (829, 295), (785, 317), (735, 297))]),
    "Ghế 2": ("L1", "[0,36x0,36 cao 0,5]", [z3((1243, 195), (1290, 164), (1341, 200), (1341, 272), (1290, 297), (1243, 270))]),
    "Bàn holo": ("L1", "[2,1x1,35 cao 0,55]", [[(868, 553), (1017, 454), (1112, 500), (1112, 538), (962, 643), (868, 586)]]),
    "Ghế 3": ("L1", "[0,36x0,36 cao 0,5]", [[(851, 500), (875, 481), (900, 499), (900, 536), (877, 544), (851, 536)]]),
    "Ghế 4": ("L1", "[0,36x0,36 cao 0,5]", [[(1099, 478), (1121, 460), (1146, 478), (1146, 510), (1123, 523), (1099, 510)]]),
    "Ống vòng trên cửa KH01": ("L1", "[2,1x0,3 cao 2,3]", [z1((500, 570), (495, 532), (380, 478), (345, 463), (325, 480), (205, 568), (163, 600), (168, 640), (200, 772), (243, 772), (240, 735), (205, 642), (230, 605), (365, 535), (390, 510), (488, 592))]),
    "Ống vòng trên cửa KH05": ("L1", "[2x0,3 cao 2,5]", [z1((1000, 48), (870, 83), (782, 128), (745, 225), (710, 235), (710, 265), (735, 278), (745, 378), (783, 345), (783, 262), (816, 165), (850, 137), (1000, 112))]),
    "Ống vòng trên cửa KH02": ("L1", "[0,3x2 cao 2,5]", [z2((688, 45), (830, 108), (880, 143), (910, 190), (950, 362), (932, 376), (898, 360), (850, 265), (800, 150), (745, 120), (688, 102))]),
    "Vách trạng thái": ("San", "", [[(898, 44), (1166, 44), (1168, 100), (1168, 272), (898, 273)]]),
    "Máy thở của trạm": ("San", "", [z1((488, 560), (572, 507), (600, 520), (665, 470), (662, 413), (695, 394), (736, 410), (745, 382), (765, 384), (764, 350), (782, 340), (798, 350), (798, 384), (838, 435), (838, 513), (849, 530), (846, 582), (836, 602), (864, 626), (864, 656), (570, 864), (486, 802), (486, 772), (497, 760))]),
    "Bảng khóa cửa đông": ("San", "", [z2((862, 390), (888, 364), (928, 366), (940, 369), (1123, 475), (1123, 558), (1136, 568), (1136, 700), (1112, 742), (1076, 726), (1010, 717), (893, 642), (862, 595))]),
}, holo=[(905, 288), (1112, 288), (1112, 499), (1017, 452), (905, 528)]),
"KH05": dict(moc=(0, 11), no=(300, 240), hat=(1065, 598, 1125, 640), mon={
    "Vách nam và tây": ("L1", "[3,9x0,5 cao 0,55]", [k5((8, 800), (75, 800), (385, 1015), (408, 1037), (985, 1037), (1005, 1005), (1045, 994), (1247, 1135), (1247, 1258), (1220, 1287), (1195, 1262), (1195, 1245), (1045, 1152), (995, 1192), (408, 1192), (364, 1157), (6, 905))]),
    "Cửa sang Trung tâm": ("L1", "[1,6x0,3 cao 1]", [k5((1220, 1108), (1385, 988), (1425, 1008), (1452, 1008), (1454, 1155), (1255, 1264), (1245, 1250), (1245, 1130))]),
    "Phễu": ("L1", "[0,7x1,4 cao 1,2]", [k5((198, 737), (340, 672), (380, 688), (552, 853), (552, 957), (410, 1034), (398, 1030), (195, 862))]),
    "Lò tinh chế": ("San", "", [k5((78, 490), (148, 455), (150, 310), (165, 295), (225, 295), (242, 310), (242, 455), (342, 515), (342, 672), (200, 737), (195, 858), (78, 797), (58, 690), (58, 605))]),
    "Bàn chế tạo": ("San", "", [k5((342, 480), (400, 443), (455, 463), (465, 450), (468, 380), (498, 356), (520, 365), (568, 300), (563, 270), (590, 243), (650, 213), (680, 178), (718, 180), (740, 200), (740, 240), (757, 320), (750, 352), (714, 348), (714, 300), (700, 250), (645, 283), (575, 400), (596, 440), (622, 470), (622, 495), (642, 455), (664, 380), (700, 370), (732, 385), (748, 430), (765, 415), (852, 468), (852, 500), (836, 506), (836, 608), (480, 767), (380, 688), (342, 672))]),
    "Máy in vật liệu": ("San", "", [k5((853, 335), (975, 280), (1138, 365), (1056, 420), (1056, 756), (853, 662))]),
    "Kệ thành phẩm": ("San", "", [k5((1050, 408), (1140, 364), (1310, 465), (1310, 792), (1245, 842), (1050, 760))]),
})}

# Vách nam uốn chữ V và luôn nằm trước người: khai chân nhỏ, công cụ xuất đặt nó ở mũi thấp nhất của hình nên xếp đúng ở mọi góc phòng
l_ = lambda ox, oy, le=0: (lambda *q: [(ox + (x - le) / 1.75, oy + y / 1.75) for x, y in q])      # điểm đọc trên tờ luoi.py
a1, a2, a3, a4, a6, a13 = l_(680, 230), l_(730, 250, 1023), l_(730, 240, 1058), l_(710, 210), l_(640, 250), l_(560, 150, 1146); NO = (480, 340); a7 = l_(290, 120)
PHONG |= {
"KH01": dict(moc=(-5.75, 9.7), no=NO, hat=(1046, 573, 1114, 618), mon={
    "Vách nam": ("L1", "[0,4x0,4 cao 0,5]", [a1((15, 752), (32, 738), (124, 806), (240, 862), (355, 872), (605, 872), (690, 843), (740, 878), (740, 942), (690, 962), (215, 962), (15, 785))]),
    "Chồng chăn": ("L1", "[0,5x0,5 cao 0,4]", [a1((188, 785), (262, 743), (340, 793), (340, 827), (275, 868), (193, 827))])}),
"KH02": dict(moc=(4.6, 4), no=NO, hat=(873, 547, 918, 581), mon={
    "Trụ và vách nam": ("L1", "[0,4x0,4 cao 0,6]", [a2((1328, 780), (1363, 750), (1407, 783), (1408, 808), (1523, 808), (1543, 803), (1823, 600), (1860, 625), (1870, 670), (1540, 888), (1408, 888), (1406, 922), (1363, 947), (1328, 920))]),
    "Cửa sang Trung tâm": ("L1", "[1,7x0,3 cao 1,1]", [a2((1100, 610), (1135, 578), (1170, 600), (1173, 625), (1188, 620), (1333, 713), (1346, 758), (1328, 772), (1328, 920), (1303, 938), (1122, 818), (1142, 790), (1100, 730))]),
    "Cuộn ống": ("L1", "[0,4x0,4 cao 0,8]", [a2((1452, 780), (1450, 700), (1466, 660), (1493, 638), (1528, 650), (1544, 680), (1550, 770), (1525, 797), (1483, 799))]),
    "Bình khí": ("L1", "[0,6x0,3 cao 0,9]", [a2((1552, 738), (1560, 620), (1577, 603), (1598, 610), (1606, 600), (1622, 581), (1640, 590), (1654, 620), (1662, 692), (1614, 748), (1582, 750))]),
    "Hộp máy": ("L1", "[0,8x0,5 cao 0,6]", [a2((1650, 625), (1665, 585), (1745, 538), (1774, 555), (1776, 630), (1702, 682), (1668, 655))])}),
"KH03": dict(moc=(4.5, 0), no=NO, hat=(908, 674, 965, 720), mon={
    "Trụ và vách nam": ("L1", "[0,4x0,4 cao 0,6]", [a3((1252, 802), (1290, 783), (1332, 810), (1334, 838), (1415, 868), (1585, 870), (1640, 856), (1674, 868), (1778, 796), (1838, 752), (1893, 708), (1872, 700), (1872, 680), (1910, 643), (1949, 668), (1949, 742), (1912, 792), (1676, 952), (1640, 973), (1410, 973), (1305, 927), (1252, 902))]),
    "Bàn băng chuyền": ("L1", "[2x0,6 cao 1,1]", [a3((1508, 738), (1730, 610), (1770, 578), (1852, 618), (1852, 652), (1836, 666), (1832, 772), (1770, 777), (1747, 747), (1747, 782), (1640, 847), (1606, 837), (1602, 872), (1563, 872), (1563, 797), (1537, 782), (1537, 847), (1508, 847)), a3((1593, 650), (1665, 603), (1727, 630), (1727, 672), (1640, 720), (1593, 697))])}),
"KH04": dict(moc=(-5.9, -5.9), no=NO, hat=(824, 530, 893, 575), mon={
    "Vách nam": ("L1", "[0,4x0,4 cao 0,6]", [a4((38, 668), (85, 638), (134, 672), (134, 690), (225, 764), (300, 832), (347, 836), (407, 876), (404, 890), (615, 890), (620, 878), (660, 864), (704, 872), (790, 792), (860, 738), (898, 708), (893, 680), (940, 650), (977, 680), (977, 772), (702, 962), (690, 987), (310, 987), (293, 947), (38, 772))]),
    "Ròng rọc": ("L1", "[0,8x0,8 cao 1,2]", [a4((612, 540), (690, 612), (735, 615), (760, 645), (760, 690), (747, 706), (768, 775), (755, 784), (738, 740), (738, 795), (742, 812), (735, 832), (685, 850), (640, 837), (618, 810), (620, 780), (655, 762), (658, 650), (680, 628), (606, 560))]),
    "Tời": ("L1", "[1,7x1,5 cao 1,7]", [a4((328, 625), (355, 598), (363, 500), (368, 475), (390, 453), (450, 423), (455, 375), (480, 364), (505, 378), (507, 398), (545, 377), (582, 390), (597, 453), (640, 473), (672, 530), (682, 585), (700, 605), (690, 625), (658, 650), (655, 705), (497, 801), (480, 799), (314, 690), (314, 670), (328, 672))])}),
"KH06": dict(moc=(-.8, -5.5), no=NO, hat=(926, 501, 983, 536), mon={
    "Vách nam và tây": ("L1", "[0,4x0,4 cao 0,7]", [a6((93, 545), (135, 516), (180, 545), (182, 618), (352, 743), (440, 813), (465, 806), (499, 828), (501, 893), (740, 895), (945, 763), (959, 773), (959, 807), (757, 980), (500, 980), (440, 950), (93, 702)), a6((966, 733), (1075, 650), (1114, 673), (1114, 712), (1000, 794), (966, 787))]),
    "Tủ máy": ("L1", "[1,8x0,8 cao 1,1]", [a6((723, 660), (845, 583), (858, 588), (858, 575), (965, 496), (1042, 543), (1042, 652), (927, 767), (912, 772), (800, 853), (723, 797))]),
    "Quầy bán": ("L1", "[3x0,7 cao 1,5]", [a6((278, 435), (318, 416), (605, 600), (605, 622), (590, 640), (590, 745), (620, 748), (622, 792), (545, 868), (248, 672), (250, 600), (283, 588), (288, 462), (278, 457))]),
    "Trụ cửa trong": ("L1", "[0,4x0,4 cao 1,5]", [a6((268, 145), (308, 116), (344, 145), (344, 300), (362, 325), (362, 366), (325, 392), (268, 352))]),
    "Trụ cửa ngoài": ("L1", "[0,4x0,4 cao 1,4]", [a6((26, 310), (62, 288), (99, 315), (99, 463), (120, 480), (120, 530), (80, 552), (48, 522), (26, 490))])}),
"KH07": dict(moc=(7, -7.3), no=(700, 340), hat=(1119, 617, 1193, 669), mon={
    "Vách nam": ("L1", "[0,4x0,4 cao 0,6]", [a7((312, 850), (350, 838), (388, 855), (388, 905), (478, 1026), (515, 1008), (560, 1045), (560, 1098), (632, 1158), (1180, 1158), (1180, 1113), (1203, 1101), (1228, 1116), (1228, 1140), (1458, 1140), (1460, 1110), (1480, 1101), (1505, 1113), (1505, 1158), (1870, 1158), (2010, 1040), (2025, 1000), (2020, 938), (2055, 920), (2090, 938), (2090, 1092), (1900, 1247), (1558, 1247), (1555, 1300), (1500, 1300), (1450, 1287), (1235, 1287), (1180, 1300), (1128, 1300), (1126, 1247), (620, 1247), (555, 1242), (500, 1242), (478, 1190), (478, 1075), (345, 937), (310, 922))]),
    "Máy phân loại hàng": ("L1", "[2,3x2,6 cao 2]", [a7((588, 515), (630, 488), (678, 498), (678, 478), (738, 468), (743, 438), (785, 423), (827, 443), (832, 468), (857, 478), (857, 522), (837, 532), (847, 600), (837, 622), (880, 613), (927, 638), (932, 768), (952, 768), (957, 802), (937, 807), (937, 1010), (947, 1040), (937, 1077), (900, 1097), (872, 1142), (830, 1147), (690, 1147), (663, 1097), (603, 1092), (581, 1040), (581, 980), (568, 950), (566, 730), (570, 660), (598, 623), (653, 613), (653, 532), (593, 542))]),
    "Bảng đơn và khay": ("L1", "[0,8x2 cao 1,1]", [a7((963, 553), (1067, 548), (1072, 608), (1084, 613), (1084, 692), (1052, 702), (1052, 713), (1082, 718), (1082, 1070), (955, 1070), (953, 718), (973, 710), (973, 702), (948, 692), (948, 610), (966, 606))]),
    "Cửa sang Trung tâm": ("L1", "[0,3x1,6 cao 1,3]", [a7((291, 690), (318, 648), (350, 638), (392, 653), (400, 907), (388, 905), (388, 855), (350, 838), (312, 850), (310, 900), (291, 897))])}),
"KH13": dict(moc=(-12, .75), no=NO, hat=(1094, 419, 1145, 458), mon={
    "Vách nam đông": ("L1", "[0,4x0,4 cao 0,6]", [a13((1713, 1190), (1760, 1183), (1830, 1190), (1960, 1155), (1973, 1130), (2030, 1098), (2065, 1104), (2163, 1036), (2163, 1000), (2225, 960), (2262, 966), (2365, 876), (2413, 838), (2438, 808), (2482, 828), (2482, 902), (2400, 987), (2067, 1232), (2000, 1257), (1830, 1272), (1713, 1272))]),
    "Động cơ gần": ("L1", "[3,2x1,5 cao 1,2]", [a13((1488, 1175), (1530, 1160), (1645, 1075), (1650, 1053), (1703, 1035), (1698, 985), (1730, 963), (1980, 813), (2122, 898), (2124, 1022), (1905, 1168), (1800, 1187), (1715, 1182), (1692, 1232), (1640, 1294), (1570, 1232), (1488, 1202))]),
    "Động cơ giữa": ("L1", "[3,2x1,5 cao 1,2]", [a13((1293, 1075), (1330, 1050), (1445, 960), (1450, 930), (1505, 908), (1503, 875), (1540, 838), (1790, 695), (1917, 768), (1922, 852), (1730, 963), (1698, 985), (1703, 1035), (1650, 1053), (1640, 1080), (1530, 1160), (1488, 1172), (1440, 1187), (1380, 1152), (1293, 1102))]),
    "Động cơ xa": ("L1", "[3,2x1,5 cao 1,2]", [a13((1150, 928), (1250, 840), (1258, 810), (1310, 788), (1308, 760), (1340, 733), (1600, 583), (1727, 653), (1727, 732), (1540, 838), (1503, 875), (1505, 908), (1450, 930), (1445, 960), (1330, 1050), (1293, 1072), (1250, 1077), (1150, 1002))]),
    "Tủ làm mát 4": ("L1", "[0,6x0,6 cao 1,1]", [a13((2172, 800), (2195, 775), (2195, 665), (2235, 641), (2309, 687), (2309, 815), (2322, 830), (2322, 857), (2270, 895), (2172, 817))]),
    "Tủ làm mát 3": ("L1", "[0,6x0,6 cao 1,1]", [a13((2060, 730), (2085, 705), (2085, 590), (2125, 563), (2199, 610), (2195, 775), (2172, 800), (2060, 742))]),
    "Tủ làm mát 2": ("L1", "[0,6x0,6 cao 1,1]", [a13((1948, 650), (1973, 630), (1976, 515), (2018, 490), (2089, 535), (2085, 705), (2060, 730), (1948, 667))]),
    "Tủ làm mát 1": ("L1", "[0,6x0,6 cao 1,1]", [a13((1850, 585), (1868, 570), (1868, 440), (1908, 416), (1978, 460), (1973, 632), (1948, 652), (1850, 607))]),
    "Tủ đang chạy": ("L1", "[0,6x0,6 cao 1,1]", [a13((1755, 370), (1805, 346), (1870, 380), (1868, 570), (1830, 584), (1755, 542))]),
    "Ghế gấp": ("L1", "[0,5x0,5 cao 0,5]", [a13((1646, 505), (1695, 476), (1747, 508), (1747, 570), (1695, 600), (1646, 572))]),
    "Trụ cửa sang Trung tâm": ("L1", "[0,4x0,4 cao 1,3]", [a13((2313, 375), (2365, 343), (2402, 375), (2402, 480), (2367, 602), (2313, 572))])}),
}


def ban_hong(ma, bo=(), them=None):
    """Bản hỏng dùng lại ranh món của bản đã sửa. bo: món đã đổ, vẽ dính sàn. them: đa giác nối thêm cho món (tấm trần đè bàn...). Tranh do hong_phong.py dựng."""
    p = dict(PHONG[ma]); p.pop("holo", None); p["mon"] = {t: (n, c, da + list((them or {}).get(t, ()))) for t, (n, c, da) in p["mon"].items() if t not in bo}; PHONG[ma + "-hong"] = p


ban_hong("HUB", ("Ghế 3", "Ghế 4"), {"Bàn holo": [[(1008, 492), (1024, 450), (1066, 434), (1080, 444), (1143, 468), (1149, 492), (1110, 556), (1092, 546), (1080, 554), (1036, 526)]]})
ban_hong("KH05", (), {"Phễu": [[(797, 566), (848, 538), (864, 545), (902, 558), (894, 574), (906, 588), (864, 624), (850, 617), (840, 632), (803, 616), (811, 598)]]})
ban_hong("KH04"); ban_hong("KH06"); ban_hong("KH07"); ban_hong("KH13", ("Ghế gấp",))


SAN_RIENG = None      # giới hạn lớp sàn trong lòng phòng: chỗ dưới vách để trống, vì vách chung có lúc ẩn
MEP = 0      # px tan ở mép giấy và mép BO của lớp ngoài vách, để hai tờ kề nhau không lộ đường ghép
BO = None      # mặt nạ phần ngoài vách không cần vì phòng bên luôn vẽ đè
THUNG = 0      # số điểm mép răng cưa được phép chưa phủ kín
HAT_MEM = 0      # lớn hơn 0: chỗ lấp sàn dùng hạt ngẫu nhiên thay mẩu sàn lát gương, cho sàn nhiều nét khỏi lộ hoa văn lặp
KHUAT = {}      # hình riêng nằm khuất dưới món hay trên sàn đã lấp: tên lớp -> (mặt nạ, ảnh)
NGUONG = 2      # sai số ghép lại cho phép, khổ càng rộng càng lệch vì co ảnh


def nap(ma):
    """Tranh đã nới khổ và hàm đổi u sang px của khổ đó."""
    p, c = PHONG[ma], E.PHONG[ma.split("-")[0]]; nx, ny = p["no"]; w, h = 1920 + 2 * nx, 1080 + 2 * ny; cx, cy = c["cam"][0] - c["cam"][1], c["cam"][0] + c["cam"][1]; k = U / E.TR
    if not c.get("tu_do"): px, py = np.clip(960 + cx * E.TR * R, 960 / k, 1920 - 960 / k), np.clip(540 - cy * E.TR / 2, 540 / k, 1080 - 540 / k); cx, cy = (px - 960) / (E.TR * R), (540 - py) / (E.TR / 2)
    can = lambda x, y, h_=0.: (w / 2 + ((x - y) - cx) * U * R, h / 2 - ((x + y) - cy) * U / 2 - U * R * h_)
    T.CO = (w, h); T.GIAY = tuple(round(v * T.TL) for v in T.CO); T.dac.__defaults__ = (4, T.CO, (0, 0)); T.LE = (0, 0); T.KHUNG_PHONG = (0, 0, T.GIAY[0] / T.TL, T.GIAY[1] / T.TL); f = D / f"gpt/{ma}/noi-kho.png"
    if not f.exists():
        to = Image.new("RGBA", (w, h)); E.ngoai(ma, can, to); a = np.asarray(to.convert("RGB")).astype(float); kin = np.asarray(Image.open(D / f"{ma}-kin.png").convert("RGB"), float); ng = np.asarray(Image.open(D / f"gpt/dan-{ma}-phong.png").convert("L").filter(ImageFilter.MaxFilter(41))) == 0; v = a[ny:ny + 1080, nx:nx + 1920][ng]; b = (a - v.mean(0)) / v.std(0) * kin[ng].std(0) + kin[ng].mean(0)      # tông phần nới khớp với phần ngoài vách của chính khung này
        g = np.zeros((h, w)); q = np.minimum(np.minimum(np.arange(1920)[None], np.arange(1920)[None, ::-1]), np.minimum(np.arange(1080)[:, None], np.arange(1080)[::-1, None])); g[ny:ny + 1080, nx:nx + 1920] = np.clip(q / 50, 0, 1); g[tuple(np.s_[ny + 290:ny + 640, nx:nx + 235])] *= np.clip(np.hypot((np.arange(235)[None] - 40) / 185, (np.arange(350)[:, None] - 175) / 165) * 8 - 7, 0, 1) if ma == "KH05" else 1; b = b * (1 - g[..., None]); b[ny:ny + 1080, nx:nx + 1920] += kin * g[ny:ny + 1080, nx:nx + 1920, None]; Image.fromarray(np.uint8(np.clip(b, 0, 255))).save(f)
    return np.asarray(Image.open(f).convert("RGB"), np.float32), can, (nx, ny)


def mat_na(ma, G, d):
    dich = lambda P_: [(x + d[0], y + d[1]) for x, y in P_]; T.MON = {t: (n, c, [dich(q) for q in da], []) for t, (n, c, da) in PHONG[ma]["mon"].items()}; ra = T.mat_na(G)
    if "holo" in PHONG[ma]:
        v = T.dac(dich(PHONG[ma]["holo"])); s = v & (G[..., 2] - G[..., 0] > 62) & (G.mean(2) > 125); s = nd.binary_dilation(nd.binary_fill_holes(nd.binary_opening(s)), iterations=2)
        for m in ra.values(): s &= ~m
        ra["Holo bãi vỡ"] = s
    return ra


def soi(ma, ra):
    G, can, d = nap(ma); ms = mat_na(ma, G, d); q = G * .8; g = np.random.default_rng(5)
    for t, m in ms.items(): q[m] = q[m] * .6 + g.integers(60, 255, 3) * .4; q[m & ~nd.binary_erosion(m, iterations=2)] = (90, 255, 90); print(t, int(m.sum()), "px")
    Image.fromarray(np.uint8(np.clip(q, 0, 255))).crop((d[0] + 380, d[1] + 20, d[0] + 1880, d[1] + 1000)).save(ra)


def bo_den_rong(n, o=1024):
    """Lớp đèn chỉ sáng tới 1 trên 255 thì bỏ (trả None): mắt không thấy, nén xong thành file rỗng. Lớp lớn bị công cụ xuất cắt ô 1024 px tính từ góc hình, nên ô nào như vậy cũng xóa sạch."""
    a, x, y = np.asarray(n["anh"]).copy(), n["x"], n["y"]
    while True:
        ys, xs = np.nonzero(a[..., 3])
        if not len(ys): return None
        a = a[ys.min():ys.max() + 1, xs.min():xs.max() + 1]; x += int(xs.min()); y += int(ys.min()); sang = a[..., :3].max(2) * (a[..., 3] / np.float32(255)) > 1; h, w = sang.shape; b = o if h * w >= 4e6 else max(h, w)
        bo = [z for v in range(0, h, b) for u in range(0, w, b) for z in [np.s_[v:v + b, u:u + b]] if a[z][..., 3].any() and not sang[z].any()]
        if not bo: return {**n, "anh": Image.fromarray(a), "x": x, "y": y}
        for z in bo: a[z] = 0      # bỏ xong góc hình có thể dời, nên tính lại ô


def dung(ma, ra, soi_=None):
    sys.path.insert(0, str(D.parents[2] / "art/tools/file-ve")); import file_ve as FV
    p = PHONG[ma]; G, can, d = nap(ma); (w, h), TL = T.CO, T.TL; dn = T.den_sang(G.astype(np.float32)).astype(np.float32); P = np.empty(G.shape, np.float32); [np.multiply(G[..., i], 1 - .5 * dn, out=P[..., i], casting="unsafe") for i in range(3)]; ms = mat_na(ma, G, d)
    x0, y0, x1, y1 = p["hat"]; q = P[y0 + d[1]:y1 + d[1], x0 + d[0]:x1 + d[0]]; q = q - np.dstack([nd.gaussian_filter(q[..., i], 4, mode="reflect") for i in range(3)]); q = np.concatenate([q, q[:, ::-1]], 1); q = np.concatenate([q, q[::-1]], 0); hat = q.astype(np.float32) * .5
    if HAT_MEM: hat = np.repeat(nd.gaussian_filter(np.random.default_rng(6).normal(0, HAT_MEM, (256, 256)).astype(np.float32), .9, mode="wrap")[..., None], 3, 2)
    mem = lambda m: nd.gaussian_filter(nd.binary_dilation(m).astype(np.float32), .7); moi = lambda m, n: nd.binary_erosion(m, iterations=n)
    trong = np.zeros((h, w), bool); mt = np.asarray(Image.open(D / f"gpt/dan-{ma.split('-')[0]}-phong.png").convert("L")) > 127; trong[d[1]:d[1] + mt.shape[0], d[0]:d[0] + mt.shape[1]] = mt
    for m in ms.values(): trong |= nd.binary_dilation(m, iterations=3)
    san_ = T.dac([can(*q) for q in E.hinh8(ma.split("-")[0], .1)]) & trong; che = np.zeros((h, w), bool)
    for m in ms.values(): che |= m
    che = nd.binary_dilation(che, iterations=4)
    ys, xs = np.nonzero(trong); z = np.s_[max(0, ys.min() - 40):ys.max() + 41, max(0, xs.min() - 40):xs.max() + 41]; Pz = P[z].copy(); a = Pz; hat = hat[np.ix_(np.arange(z[0].start, z[0].start + a.shape[0]) % hat.shape[0], np.arange(z[1].start, z[1].start + a.shape[1]) % hat.shape[1])]      # chỉ tính trong khung phòng. P[z] mượn làm chỗ để sàn đã lấp rồi vỏ ngoài, cắt lớp xong thì trả lại
    for v in (san_[z], (trong & ~san_)[z]): a = np.where(v[..., None], T.lap(a, moi(v & ~che[z], 2), v & che[z], hat), a).astype(np.float32)
    k = nd.distance_transform_edt(~moi(~trong[z], 3), return_distances=False, return_indices=True); Bz = Pz[k[0], k[1]]; del k, hat; lop = lambda t, m, rgb=P: T.lop(t, rgb, mem(m))      # vành dưới chân vách: lấy điểm ngoài vách gần nhất
    mn = ~moi(trong, 12) & (True if BO is None else ~BO)
    if SAN_RIENG is not None:      # kẽ hở giữa sàn và vách: đưa xuống lớp ngoài cho khỏi lọt nền đen
        kin_ = SAN_RIENG.copy()
        for m in ms.values(): kin_ |= m
        ke = nd.binary_dilation(trong & ~moi(kin_, 2), iterations=3); Bz = np.where((ke & trong)[z][..., None], Pz, Bz); mn |= ke
    P[z] = Bz; ngoai = [dict(ten="Vỏ, nóc và bờ xác tàu", con=[lop("Hình", mn, P)])]; P[z] = a; san = [dict(ten=f"{ma.split('-')[0]} nền", con=[lop("Hình", trong if SAN_RIENG is None else trong & SAN_RIENG, P)])]; P[z] = Pz; del a, Bz, Pz; l1 = []
    if san[0]["ten"] in KHUAT: san[0]["con"].insert(0, lop("Bậu cửa", *KHUAT[san[0]["ten"]]))
    if MEP:
        ramp = np.clip(nd.distance_transform_edt(np.pad(~BO | ke if BO is not None else np.ones((h, w), bool), 1))[1:-1, 1:-1] / MEP, 0, 1).astype(np.float32); n_ = ngoai[0]["con"][0]; al = n_["anh"].getchannel("A"); rr = np.asarray(Image.fromarray(ramp).resize(T.GIAY, Image.BILINEAR))[n_["y"]:n_["y"] + al.height, n_["x"]:n_["x"] + al.width]; n_["anh"].putalpha(Image.fromarray(np.uint8(np.asarray(al) * rr)))
    for t, m in list(ms.items())[::-1]:
        if t == "Holo bãi vỡ": continue
        n, c, _ = p["mon"][t]; con = [lop("Hình", m)]
        if t == "Bàn holo" and "Holo bãi vỡ" in ms: con.insert(0, lop("Holo bãi vỡ", ms["Holo bãi vỡ"]))
        if t in KHUAT: con.append(lop("Phần khuất", *KHUAT[t]))
        (l1 if n == "L1" else san).append(dict(ten=f"{t} {c}".strip(), con=con))
    del P; dong_ = []; dn *= .5; manh = G.max(2) * dn; co = manh > 1.2; al = manh / 255; mau = np.dstack([G[..., i] * dn / np.maximum(manh, 1e-3) * np.float32(255) for i in range(3)]); del manh; sang = []
    for t, m in [*ms.items(), ("sàn và vách", trong), ("ngoài vách", ~trong)]:
        q = co & (nd.binary_dilation(m, iterations=4) if t in ms else m); co = co & ~q
        if q.sum() > 60: sang.append(T.lop(f"Đèn {t[0].lower() + t[1:]}", mau, np.where(q, al, 0), hoa_tron="Linear Dodge"))
    sang = [n for n in (bo_den_rong(n) for n in sang) if n]; del mau, al, co, dn
    if (f := D / f"gpt/{ma}/dong/bang.json").exists():      # đèn chớp, hơi rò của bản hỏng: ánh cộng, không nằm trong tranh gốc
        for ten, ks in json.loads(f.read_text("utf8")):
            con = []
            for i, a_ in enumerate(ks): v = np.asarray(Image.open(f.parent / a_).convert("RGB"), np.float32); m_ = v.max(2); con.append(T.lop(ten if len(ks) == 1 else f"Khung {i + 1}", v / np.maximum(m_, 1e-3)[..., None] * 255, np.where(m_ > 3, m_ / 255, 0)))
            dong_.append({**con[0], "hoa_tron": "Linear Dodge"} if len(con) == 1 else dict(ten=ten, con=con, hoa_tron="Linear Dodge"))
    mx, my = (round(v * TL) for v in can(*p["moc"])); mc = Image.new("RGBA", (25, 25)); g = ImageDraw.Draw(mc); g.line((12, 0, 12, 24), fill="#FFFFFF", width=2); g.line((0, 12, 24, 12), fill="#FFFFFF", width=2); ng = Image.open(D / "mon/viet.png").convert("RGBA"); ng = ng.resize((round(ng.width * 108 / ng.height), 108), Image.LANCZOS); rp = Image.new("RGBA", T.GIAY); ImageDraw.Draw(rp).polygon([tuple(v * TL for v in can(*q)) for q in E.hinh8(ma.split("-")[0], 0)], outline="#FF4060", width=3)
    kin = dict(ten="(thả hình vào nhóm này)", anh=mc, x=mx - 12, y=my - 12, hien=False); Q = dict(hoa_tron="Pass Through")
    hd = [dict(ten="Người cao 1 u", anh=ng, x=mx - ng.width // 2, y=my - 100, khoa=True, hien=False), dict(ten="Ranh phòng", anh=rp, x=0, y=0, khoa=True, hien=False), dict(ten="Mốc {};{}".format(*p["moc"]), anh=mc, x=mx - 12, y=my - 12, khoa=True)]
    cay = [dict(ten="Hướng dẫn (không xuất)", khoa=True, con=hd), dict(ten="L0 Tiền cảnh", con=[kin], **Q), dict(ten="Ánh sáng", con=dong_ + sang[::-1], **Q), dict(ten="L1 Đồ", con=l1[::-1], **Q), dict(ten="Sàn", con=san[::-1], **Q), dict(ten="Ngoài vách", con=ngoai, **Q), *[dict(ten=t, con=[kin], **Q) for t in ("L2 Gần", "L3 Giữa", "L4 Xa")]]
    # kiểm: ghép lại phải ra tranh gốc. Từng kênh, từng dải một cho nhẹ bộ nhớ
    H, W = T.GIAY[1], T.GIAY[0]; phu = np.zeros((H, W), np.float32); le = phu.copy(); ghep_, nen_ = [np.zeros((H, W, 3), np.uint8) for _ in range(2)] if soi_ else (None, None); hop = (0, 0, min(w, W / TL), min(h, H / TL))
    for j0, j1 in T.cac_dai(H):
        def manh_(m, i):      # phần của lớp nằm trong dải: chỗ đặt, kênh i
            a, b = max(j0, m["y"]), min(j1, m["y"] + m["anh"].height); return (np.s_[a - j0:b - j0, m["x"]:m["x"] + m["anh"].width], np.asarray(m["anh"].crop((0, a - m["y"], m["anh"].width, b - m["y"])).getchannel(i), np.float32)) if a < b else (None, None)
        for i in range(3):
            to = np.zeros((j1 - j0, W), np.float32)
            for n in ngoai + san + l1:
                for m in n["con"][::-1]:
                    z, v = manh_(m, i)
                    if z is None: continue
                    k = manh_(m, 3)[1] / 255; to[z] = to[z] * (1 - k) + v * k
                    if not i: f = phu[j0:j1]; f[z] = 1 - (1 - f[z]) * (1 - k)
                if soi_ and n is san[0]: nen_[j0:j1, :, i] = np.clip(to, 0, 255)
            for m in sang:
                z, v = manh_(m, i)
                if z is not None: to[z] += v * manh_(m, 3)[1] / 255
            np.clip(to, 0, 255, out=to); np.maximum(le[j0:j1], np.abs(to - np.clip(T.phong_dai(lambda a, b: G[a:b, :, i], W, H, hop, h, j0, j1), 0, 255)), out=le[j0:j1])
            if soi_: ghep_[j0:j1, :, i] = to
    if BO is not None: b_ = np.asarray(Image.fromarray(ramp).resize(T.GIAY, Image.BILINEAR)) < .999 if MEP else nd.binary_dilation(np.asarray(Image.fromarray(BO).resize(T.GIAY)), iterations=6); phu[b_] = 1; le[b_] = 0
    print(f"{ma}: lệch trung bình {le.mean():.2f} mức, 99% dưới {np.percentile(le, 99):.0f}, thủng {int((phu < .98).sum())} px, {len(l1)} món L1, {len(san)} món Sàn, {len(sang)} đèn")
    if soi_: Image.fromarray(ghep_).save(Path(soi_) / f"{ma}-ghep.png"); Image.fromarray(nen_).save(Path(soi_) / f"{ma}-nen.png")
    assert le.mean() < NGUONG and (phu < .98).sum() <= THUNG, f"thủng {(phu < .98).sum()} px, độ phủ thấp nhất {phu.min():.2f}"
    del G, ms, phu, le, ghep_, nen_, trong, san_, che, mn; KHUAT.clear()
    if str(ra).endswith(".psd"): FV.psd(ra, T.GIAY, cay); print(f"{ra}: {T.GIAY[0]} x {T.GIAY[1]}, chưa đổi sang pcraft"); return      # đổi bằng lệnh riêng thì PhotoCraft không chạy chồng lên bộ nhớ của Python
    with tempfile.TemporaryDirectory() as t: x, y = Path(t) / "a.psd", Path(t) / "a.pcraft"; FV.psd(x, T.GIAY, cay); [v.clear() for v in (cay, sang, san, l1, ngoai, dong_)]; FV.cli("convert", x, y); Path(ra).write_bytes(y.read_bytes())
    print(f"{ra}: {T.GIAY[0]} x {T.GIAY[1]}, {Path(ra).stat().st_size / 1e6:.0f} MB")


if __name__ == "__main__":
    {"soi": soi, "dung": dung}[sys.argv[1]](*sys.argv[2:])
