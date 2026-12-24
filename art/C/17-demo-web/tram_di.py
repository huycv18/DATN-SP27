"""ART-63 phần A: mặt nạ sàn đi được và mảnh che của Station Ember, cho bản hỏng và bản đã sửa.
Vách lấy từ khung khối ember_hinh.py, chân vách phía xa và đồ đạc khoanh trên tranh (px tranh 1920 x 1080).
python -B -X utf8 tram_di.py -> anh/ui/tranh/tram-san-*.png, tram-che-*.webp, tram-che.json, to-kiem-tram-di.png, in số tự kiểm"""
import json, sys
from heapq import heappop, heappush
from math import hypot
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from scipy.ndimage import binary_propagation, distance_transform_edt, label
D = Path(__file__).resolve().parent; RA = D.parents[2] / "projects/game-moi/greybox-web/anh/ui/tranh"
sys.path.insert(0, str(D.parent / "16-concept-art-v2/tram")); sys.dont_write_bytecode = True
import ember_hinh as H                                                                                    # noqa: E402
import iso_cat as I                                                                                       # noqa: E402

CAO = 83                    # Việt cao bao nhiêu px, cũng là 1 u. Bán kính thân người 0,3 u (GDM 2026-12-24). Đổi số rồi chạy lại
R, TOC, DOC = .3 * CAO, 5.5 * CAO, .7071
W, HH = 1920, 1080; BAN = ("hong", "da_sua")
_k = I.khung_nhin(I.dung()); K = W / 1672; U = _k[0] * K
P = lambda x, z: (K * _k[1] + (x - z) / H.R2 * U, K * _k[2] - (x + z) / H.R2 * DOC * U)                   # điểm trên sàn ra px tranh


def lui(k, d=.3):
    """Đường chân trong của vách phòng: khung khối thu vào đúng bề dày vách."""
    if k == "HUB": q = H.vat(H.hop(0, 0, 13 - 2 * d, 12 - 2 * d), 2.5 - .586 * d)
    else: _, x, z, w, h, _ = H.PHONG[k]; q = H.vat(H.hop(x, z, w - 2 * d, h - 2 * d), 1 - .586 * d)
    return [P(*p) for p in q]


# Sàn: phòng nào cũng là khung khối giao với chân vách phía xa đã vẽ (vách vẽ dày hơn khung)
XA = {
    "KH01": [(275, 476), (308, 466), (322, 453), (350, 441), (365, 431), (393, 419), (405, 408), (428, 395), (432, 378), (481, 408), (481, 452), (470, 460), (540, 540), (200, 560)],
    "KH05": [(441, 274), (461, 289), (466, 287), (531, 244), (558, 236), (597, 261), (616, 250), (673, 289), (673, 300), (657, 326), (643, 328), (640, 420), (480, 420), (400, 300), (433, 293)],
    "KH02": [(886, 289), (904, 275), (919, 286), (978, 245), (981, 230), (1008, 230), (1012, 243), (1048, 270), (1060, 266), (1110, 300), (1110, 420), (900, 420), (886, 330)],
    "KH03": [(1035, 405), (1047, 394), (1107, 352), (1126, 341), (1156, 341), (1157, 372), (1215, 413), (1215, 420), (1138, 474), (1160, 500), (1020, 500), (1034, 430)],
    "KH13": [(451, 739), (497, 739), (529, 764), (541, 757), (595, 797), (595, 813), (611, 820), (635, 848), (640, 850), (640, 1000), (545, 1000), (545, 935), (553, 905), (551, 880), (415, 787), (413, 765)],
    "KH04": [(828, 858), (857, 838), (857, 815), (913, 772), (918, 795), (949, 772), (989, 772), (1005, 787), (1092, 858), (1092, 1000), (815, 1000)],
    "KH06": [(1022, 716), (1034, 690), (1087, 643), (1168, 643), (1168, 670), (1250, 729), (1274, 714), (1284, 722), (1284, 850), (1015, 850)],
}
CANG = [(1243, 517), (1292, 480), (1309, 468), (1722, 468), (1738, 477), (1778, 510), (1778, 640), (1732, 688), (1326, 688), (1243, 632)]
# Lối qua cửa, kéo thêm khoảng 0,4 đơn vị khung ở hai đầu để qua hết bề dày vách
LOI = {
    "KH01": [(406, 503), (470, 458), (536, 504), (468, 550)], "KH05": [(584, 374), (643, 328), (704, 372), (646, 420)],
    "KH02": [(945, 367), (897, 331), (830, 379), (882, 418)], "KH03": [(1085, 472), (1034, 437), (964, 482), (1022, 520)],
    "KH13": [(541, 757), (529, 765), (581, 806), (595, 813), (595, 797), (655, 760), (590, 712)], "KH04": [(857, 838), (872, 830), (918, 796), (912, 788), (912, 772), (850, 727), (790, 769), (857, 815)],
    "KH06": [(1034, 690), (1046, 699), (1101, 654), (1089, 645), (1018, 599), (971, 647)], "KH07": [(1030, 547), (1250, 547), (1250, 593), (1030, 593)],
}
# Chân đồ đạc và chân trụ cửa
VAT = [
    [(605, 424), (620, 413), (634, 422), (620, 432)], [(524, 485), (538, 476), (552, 485), (537, 495)], [(452, 532), (472, 532), (472, 548), (452, 548)],
    [(690, 363), (717, 363), (717, 379), (690, 379)], [(814, 362), (839, 362), (839, 378), (814, 378)], [(896, 421), (910, 412), (923, 421), (909, 431)],
    [(953, 464), (966, 455), (979, 464), (966, 474)], [(1033, 505), (1054, 505), (1054, 546), (1033, 546)], [(1032, 598), (1055, 598), (1055, 618), (1032, 610)],
    [(972, 657), (983, 650), (983, 664), (964, 679)], [(871, 737), (888, 725), (888, 738), (881, 743)], [(1215, 596), (1240, 596), (1240, 613), (1215, 613)],
    [(911, 884), (980, 838), (1029, 872), (961, 919)], [(1014, 916), (1022, 906), (1037, 906), (1045, 916), (1037, 927), (1022, 927)],                          # tời, trụ neo
    [(1063, 736), (1086, 717), (1161, 767), (1141, 784)], [(1008, 700), (1020, 690), (1034, 697), (1022, 716)],                                                    # quầy Shop, trụ cửa KH06
    [(1337, 503), (1397, 503), (1410, 558), (1426, 558), (1426, 525), (1463, 525), (1463, 638), (1426, 638), (1426, 578), (1410, 578), (1410, 625), (1408, 672), (1328, 672), (1322, 622), (1322, 560)],   # ba máy và quầy cảng
    [(608, 845), (620, 838), (636, 848), (634, 858), (615, 866)],                                                                                                   # gạch vụn KH13
    [(413, 787), (427, 780), (600, 897), (588, 906), (437, 803)],                                                                                                  # hàng năm khối đèn
]
VAT_RIENG = {
    "hong": [[(581, 257), (597, 264), (612, 262), (630, 268), (655, 270), (640, 283), (603, 277)]],                                                                  # cánh tủ rơi, gạch vụn Xưởng
    "da_sua": [[(291, 480), (320, 452), (379, 500), (350, 525)], [(396, 436), (455, 385), (486, 408), (425, 458)]],                                                  # buồng của Ingrid, Linh
}
# Mảnh che: mã, khoang, bản (None là cả hai), viền, chân trái, chân phải. Vật có chân lồi thì chân là đường chéo góc trái sang góc phải:
# người không đứng lọt vào chân vật nên luôn ở hẳn một bên đường chéo, khỏi tách đôi ở góc gần
KHOI = [(414, 746, 787), (452, 774, 812), (490, 800, 839), (527, 825, 866), (564, 851, 891)]
CHE = [
    ("KH01-tay-nam", "KH01", None, [(200, 440), (216, 433), (237, 447), (239, 455), (287, 496), (303, 494), (322, 508), (322, 553), (300, 554), (286, 543), (222, 494), (200, 480)], (200, 451), (319, 535)),
    ("KH01-nam", "KH01", None, [(320, 511), (379, 511), (379, 551), (320, 551)], (319, 535), (379, 535)),
    ("KH01-cua-trai", "KH01", None, [(379, 511), (386, 504), (402, 491), (419, 500), (419, 528), (388, 551), (379, 551)], (379, 535), (430, 499)),
    ("KH01-cua-phai", "KH01", None, [(470, 447), (481, 437), (481, 366), (500, 366), (500, 452), (481, 467), (470, 458)], (430, 499), (498, 451)),
    ("KH01-dong-bac", "KH01", None, [(386, 256), (406, 270), (470, 321), (486, 327), (492, 338), (500, 346), (500, 412), (386, 331)], (379, 325), (498, 409)),
    ("KH01-buong-truoc", "KH01", "da_sua", [(286, 455), (285, 440), (292, 425), (305, 415), (318, 411), (334, 413), (339, 421), (337, 432), (327, 447), (345, 459), (368, 478), (379, 492), (379, 505), (374, 512), (322, 512), (303, 494), (290, 490)], (291, 480), (379, 500)),
    ("KH05-nam", "KH05", None, [(500, 359), (516, 369), (565, 369), (565, 400), (515, 400), (500, 391)], (500, 399), (572, 399)),
    ("KH05-cua-trai", "KH05", None, [(565, 370), (577, 361), (589, 368), (589, 388), (572, 400), (565, 400)], (572, 399), (600, 379)),
    ("KH05-cua-phai", "KH05", None, [(644, 316), (657, 303), (673, 292), (673, 222), (692, 222), (692, 306), (657, 337), (645, 330)], (630, 358), (691, 315)),
    ("HUB-tru-tay", "HUB", None, [(451, 484), (473, 484), (473, 548), (451, 548)], (452, 540), (473, 540)),
    ("HUB-tay-bac", "HUB", None, [(523, 437), (538, 427), (553, 434), (605, 384), (605, 376), (620, 365), (635, 376), (635, 425), (620, 433), (612, 434), (553, 477), (553, 485), (537, 496), (523, 487)], (524, 495), (634, 417)),
    ("HUB-bac", "HUB", None, [(689, 312), (717, 312), (717, 316), (814, 316), (814, 312), (840, 312), (840, 379), (814, 379), (814, 376), (717, 376), (717, 380), (689, 380)], (689, 371), (840, 371)),
    ("HUB-dong-bac", "HUB", None, [(895, 374), (910, 364), (924, 373), (924, 382), (956, 408), (967, 407), (981, 416), (981, 466), (967, 476), (953, 467), (953, 447), (923, 425), (909, 432), (895, 422)], (895, 411), (981, 472)),
    ("HUB-tru-dong", "HUB", None, [(1032, 464), (1055, 464), (1055, 546), (1037, 547), (1032, 521)], (1032, 522), (1055, 522)),
    ("HUB-lan-can-cang", "HUB", None, [(1056, 594), (1186, 594), (1181, 626), (1056, 626)], (1055, 608), (1190, 608)),
    ("HUB-tru-dong-nam", "HUB", None, [(1031, 574), (1056, 574), (1056, 620), (1050, 620), (1031, 609)], (1031, 610), (1056, 610)),
    ("HUB-dong-nam", "HUB", None, [(870, 721), (888, 709), (953, 657), (972, 642), (984, 649), (984, 664), (964, 680), (881, 744), (870, 738)], (871, 747), (990, 663)),
    ("HUB-nam", "HUB", None, [(648, 762), (664, 754), (683, 764), (784, 765), (784, 760), (808, 760), (811, 768), (803, 780), (803, 810), (662, 811), (660, 775)], (662, 789), (811, 789)),
    ("HUB-tay-nam", "HUB", None, [(452, 575), (471, 575), (473, 630), (512, 657), (543, 677), (568, 696), (588, 708), (588, 723), (577, 732), (559, 719), (505, 684), (452, 645)], (454, 641), (590, 737)),
    ("KH02-nam", "KH02", None, [(958, 366), (1003, 367), (1012, 360), (1012, 398), (958, 398)], (948, 389), (1012, 389)),
    ("KH02-cua-phai", "KH02", None, [(944, 371), (954, 360), (958, 362), (958, 398), (944, 386)], (920, 370), (948, 389)),
    ("KH02-cua-trai", "KH02", None, [(862, 230), (883, 230), (884, 300), (897, 317), (897, 328), (886, 339), (866, 325), (862, 318)], (865, 330), (905, 359)),
    ("KH03-tay-bac", "KH03", None, [(1010, 343), (1014, 329), (1033, 318), (1092, 275), (1107, 258), (1125, 258), (1125, 325), (1019, 400), (1010, 404)], (1019, 398), (1114, 331)),
    ("KH03-cua-trai", "KH03", None, [(1010, 404), (1033, 390), (1034, 412), (1037, 421), (1037, 433), (1018, 443), (1010, 437)], (1019, 440), (1042, 456)),
    ("KH03-cua-phai", "KH03", None, [(1084, 470), (1097, 460), (1115, 473), (1115, 513), (1102, 513), (1084, 500)], (1060, 469), (1102, 499)),
    ("KH03-nam", "KH03", None, [(1115, 476), (1159, 476), (1159, 511), (1115, 511)], (1102, 499), (1162, 499)),
    ("KH03-dong-nam", "KH03", None, [(1159, 476), (1174, 464), (1182, 466), (1238, 425), (1240, 440), (1220, 470), (1172, 512), (1159, 512)], (1162, 499), (1257, 431)),
    ("KH03-ke-truoc", "KH03", None, [(1138, 422), (1147, 414), (1147, 406), (1168, 391), (1185, 401), (1182, 386), (1201, 370), (1218, 379), (1218, 386), (1231, 392), (1231, 430), (1181, 466), (1174, 464), (1159, 476), (1138, 476)], (1138, 474), (1231, 440)),
    ("KH04-cua-phai", "KH04", None, [(912, 711), (932, 695), (932, 785), (918, 796), (912, 790)], (890, 788), (932, 758)),
    ("KH04-bac", "KH04", None, [(932, 695), (948, 694), (990, 697), (990, 760), (932, 760)], (932, 758), (991, 758)),
    ("KH04-dong-bac", "KH04", None, [(990, 697), (1006, 695), (1022, 708), (1042, 733), (1083, 773), (1093, 772), (1111, 787), (1111, 843), (990, 758)], (991, 758), (1110, 842)),
    ("KH04-cua-trai", "KH04", None, [(803, 793), (806, 782), (821, 773), (842, 756), (857, 765), (857, 836), (828, 860), (803, 842)], (813, 842), (870, 802)),
    ("KH04-tay-nam", "KH04", None, [(812, 877), (828, 868), (845, 880), (897, 929), (913, 929), (932, 944), (932, 985), (915, 986), (897, 975), (830, 921), (812, 905)], (813, 884), (932, 968)),
    ("KH04-nam", "KH04", None, [(932, 948), (988, 948), (988, 984), (932, 984)], (932, 968), (991, 968)),
    ("KH04-dong-nam", "KH04", None, [(988, 948), (1003, 937), (1013, 941), (1081, 885), (1092, 868), (1106, 878), (1106, 912), (1095, 911), (1018, 971), (1003, 986), (988, 986)], (991, 968), (1110, 884)),
    ("KH04-toi", "KH04", None, [(911, 866), (921, 861), (921, 845), (928, 830), (941, 822), (955, 826), (968, 815), (972, 800), (985, 793), (1000, 798), (1015, 818), (1020, 835), (1020, 848), (1029, 855), (1029, 873), (961, 920), (911, 887)], (911, 884), (1029, 866)),
    ("KH04-tru", "KH04", None, [(1014, 880), (1016, 873), (1029, 869), (1042, 873), (1045, 880), (1045, 906), (1030, 927), (1014, 921)], (1014, 916), (1045, 916)),
    ("KH06-tru-cua", "KH06", None, [(1007, 636), (1022, 625), (1035, 635), (1035, 703), (1027, 716), (1020, 716), (1007, 700)], (1006, 706), (1040, 682)),
    ("KH06-quay", "KH06", None, [(1062, 692), (1086, 673), (1162, 722), (1160, 770), (1141, 785), (1063, 738)], (1063, 736), (1161, 767)),
    ("KH06-may-tinh", "KH06", None, [(1168, 640), (1182, 632), (1188, 596), (1198, 589), (1274, 640), (1274, 714), (1250, 730), (1168, 671)], (1168, 670), (1274, 714)),
    ("KH06-dong-nam", "KH06", None, [(1245, 761), (1279, 733), (1290, 725), (1290, 662), (1303, 662), (1303, 750), (1258, 780)], (1184, 832), (1303, 748)),
    ("KH06-nam", "KH06", None, [(1111, 797), (1128, 805), (1140, 806), (1140, 836), (1124, 836), (1111, 826)], (1111, 822), (1125, 832)),
    ("KH06-ang-ten", "KH06", None, [(1137, 812), (1140, 795), (1150, 775), (1165, 758), (1185, 749), (1205, 747), (1228, 753), (1248, 768), (1260, 788), (1262, 805), (1255, 830), (1240, 853), (1232, 862), (1232, 908), (1234, 925), (1215, 937), (1195, 925), (1199, 872), (1180, 866), (1158, 850), (1143, 832)], (1137, 925), (1262, 925)),
    ("KH13-cua-trai", "KH13", None, [(497, 668), (507, 664), (526, 679), (531, 677), (543, 688), (543, 757), (530, 765), (505, 745), (497, 738)], (505, 732), (560, 771)),
    ("KH13-cua-phai", "KH13", None, [(595, 745), (610, 734), (624, 744), (647, 772), (661, 782), (661, 842), (625, 813), (611, 821), (595, 813)], (560, 771), (654, 837)),
    ("KH13-dong-nam", "KH13", None, [(478, 965), (503, 965), (513, 956), (526, 958), (548, 938), (548, 925), (568, 913), (582, 918), (627, 878), (638, 864), (640, 800), (657, 800), (657, 895), (641, 907), (565, 961), (527, 983), (505, 1000), (478, 1000)], (505, 984), (654, 879)),
    *[(f"KH13-khoi-{i + 1}", "KH13", None, [(x, t), (x + 13, t - 8), (x + 36, t + 8), (x + 36, y + 7), (x + 24, y + 15), (x, y + 1)], (x + 1, y), (x + 36, y + 7)) for i, (x, t, y) in enumerate(KHOI)],
    ("KH07-cong", "KH07", None, [(1215, 567), (1218, 510), (1241, 510), (1241, 602), (1215, 600)], (1215, 597), (1241, 597)),
    ("KH07-tay-nam", "KH07", None, [(1241, 594), (1282, 626), (1290, 628), (1304, 640), (1304, 660), (1324, 677), (1324, 705), (1318, 705), (1290, 690), (1270, 660), (1241, 632)], (1222, 626), (1323, 697)),
    ("KH07-nam", "KH07", None, [(1324, 678), (1481, 678), (1481, 706), (1324, 706)], (1323, 697), (1481, 697)),
    ("KH07-nam-phai", "KH07", None, [(1637, 678), (1735, 678), (1735, 706), (1637, 706)], (1637, 697), (1735, 697)),
    ("KH07-dong-nam", "KH07", None, [(1735, 678), (1754, 664), (1788, 640), (1800, 640), (1800, 660), (1760, 692), (1740, 708), (1735, 708)], (1735, 697), (1798, 653)),
    ("KH07-neo-3-trai", "KH07", "da_sua", [(1481, 679), (1506, 679), (1506, 660), (1521, 660), (1521, 708), (1481, 708)], (1481, 697), (1521, 697)),
    ("KH07-neo-3-phai", "KH07", "da_sua", [(1596, 660), (1611, 660), (1611, 680), (1637, 680), (1637, 708), (1596, 708)], (1596, 697), (1637, 697)),
    ("KH07-neo-3", "KH07", "hong", [(1486, 670), (1514, 670), (1515, 650), (1523, 636), (1600, 636), (1611, 648), (1611, 670), (1632, 670), (1632, 706), (1486, 706)], (1486, 697), (1632, 697)),
    ("KH07-van", "KH07", None, [(1336, 448), (1350, 447), (1358, 439), (1376, 439), (1385, 447), (1398, 448), (1398, 474), (1396, 490), (1393, 508), (1386, 518), (1348, 518), (1340, 508), (1336, 490)], (1336, 508), (1398, 508)),
    ("KH07-fabricator", "KH07", None, [(1331, 519), (1402, 519), (1411, 532), (1411, 557), (1426, 557), (1426, 578), (1411, 578), (1411, 623), (1321, 623), (1321, 532)], (1321, 592), (1411, 592)),
    ("KH07-may-nen", "KH07", None, [(1328, 648), (1336, 637), (1400, 637), (1409, 648), (1409, 662), (1396, 673), (1340, 673), (1328, 660)], (1328, 660), (1409, 660)),
    ("KH07-quay", "KH07", None, [(1425, 505), (1464, 505), (1464, 638), (1425, 638)], (1425, 582), (1464, 582)),
]
# Món cần bấm E: chân món trên sàn, và điểm giữa phòng để loang và đo đường
MON = {
    "KH01": ("Buồng ngủ", [(322, 453), (350, 441), (393, 419)]), "KH05": ("Bàn Xưởng", [(466, 287), (531, 244)]), "KH05b": ("Tủ Xưởng", [(558, 237), (597, 261), (616, 250)]),
    "KH02": ("Vòng cửa khí", [(1020, 250), (1047, 270)]), "KH03": ("Kệ kho", [(1157, 372), (1215, 413)]), "KH06": ("Quầy Shop", [(1086, 717), (1161, 767)]),
    "KH06b": ("Máy tính liên lạc", [(1168, 670), (1250, 729)]), "KH04": ("Tời", [(911, 884), (961, 919), (1029, 872)]), "KH13": ("Khối đèn", [(449, 795), (489, 819), (526, 845), (563, 872)]), "KH07": ("Cửa cảng", [(1229, 547), (1229, 593)]),
}


def da_giac(ds, co=1):
    m = Image.new("L", (W, HH)); d = ImageDraw.Draw(m)
    for q in ds: d.polygon([tuple(p) for p in q], fill=255)
    return np.asarray(m) > 0


def san(ban):
    """Sàn trống trước khi lùi bán kính người."""
    m = da_giac([lui("HUB")])
    for k, q in XA.items(): m |= da_giac([lui(k)]) & da_giac([q])
    return (m | da_giac([CANG]) | da_giac(LOI.values())) & ~da_giac(VAT + VAT_RIENG[ban])


cach = lambda m: distance_transform_edt(m, sampling=(1 / DOC, 1))                                         # khoảng cách tới mép, đo trên mặt sàn, px
MAU = {"KH01": (430, 470), "KH05": (560, 310), "KH02": (960, 320), "KH03": (1090, 420), "KH04": (900, 830), "KH06": (1130, 680), "KH13": (560, 810), "KH07": (1280, 560), "HUB": (752, 578)}
gan = lambda m, p: min(((hypot(x - p[0], (y - p[1]) / DOC), x, y) for y, x in np.argwhere(m)), default=(1e9, 0, 0))


def thong(m):
    l, _ = label(m, np.ones((3, 3))); return l == l[MAU["HUB"][1], MAU["HUB"][0]]


def duong(m, a, bs):
    """Đường ngắn nhất trên mặt nạ từ a tới từng điểm trong bs, px mặt sàn. shortcut: tám hướng nên dài hơn thật tối đa khoảng 8%, đủ cho mốc 3 giây."""
    xa = np.full(m.shape, np.inf); xa[a[1], a[0]] = 0; h = [(0, a)]; con = set(bs)
    B = [(i, j, hypot(i, j / DOC)) for i in (-1, 0, 1) for j in (-1, 0, 1) if i or j]
    while h and con:
        d, (x, y) = heappop(h)
        if d > xa[y, x]: continue
        con.discard((x, y))
        for i, j, c in B:
            if m[y + j, x + i] and d + c < xa[y + j, x + i]: xa[y + j, x + i] = d + c; heappush(h, (d + c, (x + i, y + j)))
    return [xa[b[1], b[0]] for b in bs]


def cat(anh, vien):
    """Mặt nạ mảnh: theo viền khoanh tay, nới 3 px rồi gọt phần sàn bám ngoài nét mực."""
    m = Image.fromarray(da_giac([vien])); to, nho = np.asarray(m.filter(ImageFilter.MaxFilter(7))), np.asarray(m.convert("L").filter(ImageFilter.MinFilter(7))) > 0
    to = to > 0; muc = np.asarray(anh.convert("L")) < 58
    ngoai = binary_propagation(~to, mask=(~nho & ~muc) | ~to)
    return Image.fromarray(np.uint8(to & ~ngoai) * 255).filter(ImageFilter.GaussianBlur(.6))


chan_y = lambda c, x: np.interp(x, [c["chan"][0][0], c["chan"][1][0]], [c["chan"][0][1], c["chan"][1][1]])   # ngoài hai đầu thì lấy đầu gần nhất


def can(m, a, c):
    """Có chỗ đứng nào trên sàn mà mảnh này che được người không."""
    s = np.pad(np.asarray(a) > 40, ((1, 0), (1, 0))).cumsum(0, "i4").cumsum(1, "i4"); y, x = np.nonzero(m); g = y < chan_y({"chan": c}, x); y, x = y[g], x[g]; n = round(CAO / 2)      # rộng hơn Việt, chừa cho tóc Niamh và dáng cầm đồ
    x0, x1, y0, y1 = np.clip(x - n, 0, W), np.clip(x + n, 0, W), np.clip(y - CAO, 0, HH), np.clip(y, 0, HH)
    return ((s[y1, x1] - s[y0, x1] - s[y1, x0] + s[y0, x0]) > 12).any()


def ghep(nen, tam, che, nguoi, hinh):
    """Vẽ người vào tranh đúng luật chan. nguoi: [(x, y)]."""
    ra = nen.convert("RGBA")
    for x, y in sorted(nguoi, key=lambda p: p[1]):
        lop = Image.new("RGBA", ra.size); lop.paste(hinh, (round(x - hinh.width / 2), round(y - hinh.height))); a = np.asarray(lop).copy()
        for c in che:
            if y < chan_y(c, x):
                X, Y, w, h = c["o"]; q = np.asarray(tam.crop((X, Y, X + w, Y + h)))[..., 3] / 255; v = a[c["y"]:c["y"] + h, c["x"]:c["x"] + w, 3]; v[:] = v * (1 - q)
        ra.alpha_composite(Image.fromarray(a))
    return ra


def viet():
    """Việt mặc đồ trong trạm, tâm ngang của hình là giữa hai bàn chân."""
    import nen; return nen.nguoi_tram(0, CAO)


def lam():
    """Dựng mặt nạ và tấm mảnh che, trả lại dữ liệu cho phần tự kiểm."""
    ra, che = {}, []
    for ban in BAN:
        anh = Image.open(RA / f"tram-{ban.replace('_', '-')}.webp").convert("RGB"); tho = san(ban); di = thong(cach(tho) >= R); hop = []
        for ma, khoang, rieng, vien, a, b in CHE:
            if rieng not in (None, ban): continue
            m = cat(anh, vien)
            if can(di, m, (a, b)): o = m.getbbox(); hop.append((ma, khoang, o, m.crop(o), (a, b)))
            else: print(f"  {ban}: bỏ {ma}, không ai đứng sau được")
        hop.sort(key=lambda v: v[2][1] - v[2][3]); x = y = cao = 0; dat = []                              # xếp hàng ngang, cao trước thấp sau
        for v in hop:
            w, h = v[3].size
            if x + w > 1024: x, y, cao = 0, y + cao + 2, 0
            dat.append((x, y)); x += w + 2; cao = max(cao, h)
        tam = Image.new("RGBA", (1024, y + cao)); tron = Image.fromarray(np.minimum((np.asarray(anh).astype(int) + 2) // 4 * 4, 255).astype("uint8"))      # tròn màu về bội của 4, lệch tối đa 2 mức, file nhẹ hẳn
        for (ma, khoang, o, m, c), (x, y) in zip(hop, dat):
            q = tron.crop(o).convert("RGBA"); q.putalpha(m); tam.paste(q, (x, y)); che.append(dict(ma=ma, khoang=khoang, ban=ban, o=[x, y, *m.size], x=o[0], y=o[1], chan=[list(c[0]), list(c[1])]))
        ra[ban] = dict(anh=anh, tho=tho, di=di, tam=tam)
    return ra, che


def hep(m, k):
    """Bề rộng chỗ hẹp nhất trên đường từ trung tâm tới giữa phòng, theo u, và chỗ đó."""
    d = cach(m); q = da_giac([XA[k]]) & da_giac([lui(k)]) if k in XA else da_giac([[(1243, 480), (1322, 480), (1322, 690), (1243, 690)]]); y, x = np.unravel_index(np.argmax(d * q), d.shape); a, b = 0, d[y, x]
    while b - a > .1:
        g = (a + b) / 2; l, _ = label(d >= g, np.ones((3, 3))); a, b = (g, b) if l[y, x] and l[y, x] == l[MAU["HUB"][1], MAU["HUB"][0]] else (a, g)
    return 2 * a / CAO


def kiem(ra, che):
    """Bốn phép tự kiểm của brief. Trả True nếu đạt hết."""
    dat = True
    for ban in BAN:
        di, tho = ra[ban]["di"], ra[ban]["tho"]; san_ = np.asarray(Image.open(RA / f"tram-san-{ban.replace('_', '-')}.png")) > 0; assert (san_ == di).all(); dung = {}
        print(f"== {ban}: mặt nạ {di.mean() * 100:.1f}% tranh")
        for k, (ten, q) in MON.items():
            m = Image.new("L", (W, HH), 1); ImageDraw.Draw(m).line(q, fill=0); g = np.where(di, distance_transform_edt(np.asarray(m), sampling=(1 / DOC, 1)), 1e9); y, x = np.unravel_index(np.argmin(g), g.shape); dung[k] = (int(x), int(y)); xa = g[y, x] / CAO
            dat &= xa <= .9; print(f"  {ten} ({k[:4]}): đứng gần nhất cách {xa:.2f} u tại {x}, {y}{'' if xa <= .9 else '  <-- XA'}")
        for k in LOI: r = hep(tho, k); dat &= r > 2 * R / CAO; print(f"  Lối vào {k}: rộng {r:.2f} u, trên mặt nạ còn {hep(di, k):.2f} u cho tâm người{'' if r >= .9 else '  <-- hẹp hơn 0,9'}")
        ks = [k for k in dung if len(k) == 4]; bang = {a: duong(di, dung[a], [dung[b] for b in ks]) for a in ks}; xa, a, b = max((v, a, b) for a in ks for b, v in zip(ks, bang[a])); dat &= xa < 1e9
        print(f"  Xa nhất: {a} sang {b} {xa / CAO:.1f} u, {xa / TOC:.1f} giây. Từ Cửa khí tới phòng xa nhất {max(bang['KH02']) / TOC:.1f} giây")
        t = Image.open(RA / f"tram-che-{ban.replace('_', '-')}.webp").convert("RGBA"); g = ra[ban]["anh"].convert("RGBA")
        for c in che:
            if c["ban"] == ban: X, Y, w, h = c["o"]; g.alpha_composite(t.crop((X, Y, X + w, Y + h)), (c["x"], c["y"]))
        l = np.abs(np.asarray(g.convert("RGB")).astype(int) - np.asarray(ra[ban]["anh"])).max(); dat &= l <= 2; print(f"  Ghép lại không có người: lệch tối đa {l} mức, {sum(c['ban'] == ban for c in che)} mảnh")
    return dat


NGUOI = [(752, 560), (365, 462), (472, 328), (560, 310), (623, 382), (960, 305), (1048, 322), (1085, 425), (1165, 430), (950, 676), (740, 775), (880, 830), (985, 940), (1108, 706), (1172, 790), (500, 808), (575, 800), (1275, 560), (1445, 510), (1445, 668), (1120, 570)]


def to_kiem(ra, che):
    o = (0, 90, W, 1040); r = ra["da_sua"]; nguoi = []
    for x, y in NGUOI: _, X, Y = gan(r["di"][y - 30:y + 30, x - 30:x + 30], (30, 30)); nguoi.append((int(X) + x - 30, int(Y) + y - 30))
    tren = ghep(r["anh"], r["tam"], [c for c in che if c["ban"] == "da_sua"], nguoi, viet()).convert("RGB"); r = ra["hong"]
    a = np.asarray(r["anh"]).astype(float).copy(); a[r["di"]] = a[r["di"]] * .55 + np.array((60, 150, 255)) * .45; duoi = Image.fromarray(a.astype("uint8")); d = ImageDraw.Draw(duoi)
    for c in che:
        if c["ban"] == "hong": d.line([tuple(p) for p in c["chan"]], fill="#FF8A00", width=2)
    f = ImageFont.truetype(str(RA.parents[3] / "tools/phong-goc/montserrat-wght.ttf"), 20); to = Image.new("RGB", (W, 2 * (o[3] - o[1]) + 80), "#14142B"); d = ImageDraw.Draw(to)
    for i, (t, chu) in enumerate(((tren, f"Đã sửa: Việt cao {CAO} px, che theo luật chan. Ảnh AI, concept, chưa phải hình cuối"), (duoi, "Hỏng: xanh là chỗ đặt được chân, cam là đường chan. Ảnh AI, concept, chưa phải hình cuối"))):
        y = i * (o[3] - o[1] + 40); d.text((16, y + 8), chu, "#F2EEFF", font=f); to.paste(t.crop(o), (0, y + 40))
    to.quantize(256, dither=Image.Dither.FLOYDSTEINBERG).save(D / "to-kiem-tram-di.png", optimize=True); return nguoi


if __name__ == "__main__":
    ra, che = lam()
    for ban in BAN:
        t = ban.replace("_", "-"); Image.fromarray(np.uint8(ra[ban]["di"]) * 255).save(RA / f"tram-san-{t}.png", optimize=True); ra[ban]["tam"].save(RA / f"tram-che-{t}.webp", lossless=True, quality=100, method=6)
    (RA / "tram-che.json").write_text(json.dumps({"co": [W, HH], "caoNguoi": CAO, "anh": {b: f"tram-che-{b.replace('_', '-')}.webp" for b in BAN}, "manh": che}, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf8")
    dat = kiem(ra, che); to_kiem(ra, che); f = sorted(RA.glob("tram-san-*")) + sorted(RA.glob("tram-che*")); [print(f"  {p.name} {p.stat().st_size / 1024:.0f} KB") for p in f]; n = sum(p.stat().st_size for p in f) / 1024; print(f"Tổng {n:.0f} KB"); dat &= n < 700
    print("ĐẠT" if dat else "CHƯA ĐẠT"); sys.exit(not dat)
