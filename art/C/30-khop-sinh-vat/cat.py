"""GD-149: cắt hình sinh vật đã duyệt thành bộ phận có khớp, vẽ bù phần bị che, gom một ảnh và bảng khớp JSON cho game.
python -B -X utf8 cat.py DL-G01 [thư mục ảnh kiểm | nho]  -> projects/game-moi/greybox-web/anh/sinh-vat/<mã>.webp, <mã>.json
Khai một con ở CON. Mọi điểm là px của tranh gốc. Bộ phận xếp từ sau ra trước.
 giu:  đa giác phần nhìn thấy, chỉ lấy px của tranh nằm trong đó mà không nằm trong bộ phận đứng trước.
 bu:   đa giác phần bị che cần vẽ bù, tô bằng màu kề bên. vien: các đường kẻ nét mực cho mép vừa vẽ bù.
 xoa:  đa giác xóa khỏi bộ phận này, ví dụ miệng in trên thân, `bu` sẽ tô lại. mauBu: màu da trong bóng cho chỗ bù rộng.
 chong: không trừ phần bộ phận đứng trước che, dùng cho hai đốt chung một khớp. bo: bo tròn hai đầu chung khớp với bộ phận cha, để lúc cong không chìa góc. an: mặc định ẩn, mã tự bật.
 mem:  px, làm mờ dần đầu nối về phía bộ phận cha để hai mảng sáng tối không gãy bậc lúc xoay. Chỉ có tác dụng cùng `cao`.
 cao:  thư mục có cùng hình ở cỡ lớn (net_pha2.py). Cắt và vẽ bù vẫn tính trên hình nhỏ, chỗ nào là tranh thật thì lấy điểm ảnh của hình lớn.
 tu:   lấy từ tấm khác: (file, đa giác trên tấm đó, điểm gốc trên tấm đó, độ xoay, độ phóng), đặt điểm gốc vào `xoay`. lap: đốt ống, xem dot_lap().
 xoay: điểm khớp. cha: bộ phận cha. goc: khoảng xoay an toàn, độ.
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
D = Path(__file__).resolve().parent; C = D.parent; RA = C.parents[1] / "projects/game-moi/greybox-web/anh/sinh-vat"
D_ = "../../projects/game-moi/greybox-web/anh/tam-concept/D/"
DU = 24  # px dư ở cuối mỗi đốt lặp
MAT_DO = 432  # px mỗi u của ảnh bộ phận, gấp đôi tấm cũ để xoay không mờ

XANH = lambda c: (c[..., 2] - c[..., 0] > 60) & (c.max(2) > 110)  # màu cánh Driftmoth

CON = {
    "DL-G01": dict(
        tranh="16-concept-art-v2/driftlife/chinh/v2/driftmoth-thuong.png", muc="#101C3C", net=6,
        cu="tam-concept/C/DL-G01_drift.webp", neo=(72, 64), dat=(18, 34, 102),  # chỗ và bề rộng của tranh trong khung tấm cũ, 216 px mỗi u
        boPhan=[
            dict(ten="canhTruocT", cha="than", xoay=(436, 545), goc=(-35, 30), giu=[(0, 280), (300, 280), (452, 480), (460, 560), (396, 575), (250, 660), (0, 680)],
                 bu=[(446, 484), (480, 520), (470, 575), (400, 612), (320, 640), (262, 652), (236, 655), (300, 600), (396, 560)], vien=[[(236, 655), (275, 651), (330, 638), (400, 613), (455, 585)]]),
            dict(ten="canhTruocP", cha="than", xoay=(604, 545), goc=(-30, 35), giu=[(545, 474), (560, 440), (700, 230), (1000, 0), (1406, 0), (1406, 200), (1200, 640), (840, 640), (640, 565), (560, 480)],
                 bu=[(556, 462), (556, 560), (600, 582), (700, 602), (790, 618), (866, 628), (846, 615), (700, 560), (640, 548), (570, 480)], vien=[[(866, 628), (790, 618), (700, 602), (600, 580), (560, 565)]]),
            dict(ten="canhSauT", loai=XANH, cha="than", xoay=(425, 600), goc=(-30, 30), giu=[(400, 562), (370, 574), (330, 594), (300, 610), (270, 627), (250, 641), (236, 655), (200, 690), (200, 780), (420, 780), (462, 640), (430, 590)],
                 bu=[(396, 564), (430, 565), (462, 600), (458, 642), (446, 650), (410, 620)], vien=[[(396, 566), (430, 563), (458, 590)]]),
            dict(ten="canhSauP", loai=XANH, cha="than", xoay=(590, 603), goc=(-30, 30), giu=[(636, 557), (665, 561), (700, 568), (740, 580), (780, 596), (820, 611), (848, 621), (863, 631), (890, 641), (940, 680), (940, 821), (640, 821), (556, 660), (560, 636), (600, 580)],
                 bu=[(646, 558), (600, 556), (560, 585), (556, 640), (566, 662), (600, 640), (640, 600)], vien=[[(648, 560), (605, 556), (570, 575)], [(566, 660), (557, 630), (560, 595)]]),
            dict(ten="rauT", cha="than", xoay=(482, 478), goc=(-35, 35), giu=[(400, 300), (490, 300), (492, 462), (488, 472), (474, 476), (466, 460), (400, 400)], bu=[(470, 455), (492, 450), (500, 505), (478, 510)], vien=[[(470, 462), (479, 508)], [(491, 455), (499, 503)]]),
            dict(ten="rauP", cha="than", xoay=(530, 465), goc=(-35, 35), giu=[(500, 230), (605, 230), (600, 340), (541, 420), (540, 456), (521, 462), (514, 440), (500, 320)], bu=[(515, 440), (538, 440), (542, 500), (520, 500)], vien=[[(516, 445), (520, 498)], [(538, 445), (541, 498)]]),
            dict(ten="than", chong=1, loai=XANH, cha=None, xoay=(515, 565), goc=(-20, 20),
                 giu=[(433, 508), (437, 494), (446, 483), (460, 477), (472, 469), (484, 463), (497, 456), (515, 451), (530, 449), (545, 449), (556, 451), (560, 458), (562, 470), (566, 479), (570, 489), (574, 499), (580, 508), (591, 515), (601, 520), (612, 530), (620, 539), (627, 550), (630, 562), (628, 576), (623, 590), (613, 602), (597, 613), (592, 622), (580, 629), (568, 631), (563, 637), (566, 658), (555, 673), (540, 684), (520, 690), (500, 685), (480, 673), (466, 656), (458, 641), (450, 641), (437, 635), (428, 623), (413, 615), (403, 599), (401, 592), (394, 582), (392, 568), (396, 554), (398, 545), (403, 530), (410, 518), (422, 509)],
                 # chỗ chân râu cắm vào lông: tô lại màu lông
                 bu=[(466, 480), (468, 472), (492, 460), (516, 451), (545, 451), (545, 480), (500, 492), (470, 492)], xoa=[[(464, 462), (494, 452), (496, 480), (468, 484)], [(514, 444), (544, 444), (546, 470), (518, 472)]],
                 vien=[[(460, 477), (472, 469), (484, 463), (497, 456), (515, 452), (530, 450), (545, 450), (556, 453)], [(556, 453), (562, 470), (570, 489), (580, 508), (601, 520), (620, 539), (628, 552), (629, 564)]]),
        ]),
    # Đuôi và hai vây là dải uốn liền: song là đường sống trên tranh từ gốc ra ngọn, nua là nửa bề ngang lấy mẫu.
    "DL-G02": dict(tranh="16-concept-art-v2/driftlife/chinh/v2/skitter-ray-thuong.png", muc="#101C3C", net=5, cu="tam-concept/C/DL-G02_drift.webp", neo=(154, 130), dat=(61, 7, 217), vien=("#C5DFF6", 2.5), them=(520, 0), boPhan=[
        dict(ten="sungT", cha="than", chong=1, xoay=(178, 1020), goc=(-25, 25), giu=[(55, 925), (120, 925), (168, 955), (192, 1010), (192, 1070), (170, 1070), (160, 1015), (140, 988), (110, 990), (108, 1020), (130, 1050), (100, 1058), (55, 1015)]),
        dict(ten="sungP", cha="than", chong=1, xoay=(262, 1066), goc=(-25, 25), giu=[(228, 1092), (250, 1060), (300, 1026), (360, 996), (405, 996), (440, 1030), (425, 1085), (370, 1112), (305, 1104), (305, 1078), (360, 1076), (366, 1050), (340, 1042), (290, 1062), (252, 1096)]),
        dict(ten="than", cha=None, chong=1, xoay=(420, 760), goc=(-25, 25), giu=[(246, 620), (420, 575), (520, 515), (585, 474), (712, 560), (700, 640), (654, 650), (654, 905), (560, 930), (420, 975), (330, 1022), (250, 1080), (176, 1165), (150, 1165), (170, 1010), (178, 930), (165, 860), (246, 830)]),
        dict(ten="duoiDai", cha="than", xoay=(640, 585), goc=(-28, 28), doan=8, dai=dict(song=[(640, 585), (668, 520), (700, 452), (745, 380), (797, 305), (858, 236), (930, 180), (1000, 133), (1050, 96), (1105, 58), (1160, 30), (1214, 3)], nua=122, dau=30), giu=[(470, 505), (600, 460), (690, 366), (850, 186), (1000, 88), (1090, 0), (1218, 0), (1218, 110), (1060, 134), (900, 262), (800, 424), (730, 560), (706, 625), (690, 660), (560, 640)]),
        dict(ten="vayTDai", lat=[3, 8], cha="than", xoay=(240, 738), goc=(-26, 26), doan=5, dai=dict(song=[(240, 738), (175, 728), (112, 690), (62, 622), (34, 550), (22, 484)], nua=118, dau=40), giu=[(0, 478), (40, 478), (80, 590), (170, 634), (310, 630), (310, 870), (150, 858), (60, 712), (0, 610)]),
        dict(ten="vayPDai", cha="than", xoay=(640, 772), goc=(-22, 22), doan=6, dai=dict(song=[(640, 772), (740, 762), (840, 745), (930, 712), (1010, 660), (1075, 602), (1130, 546)], nua=136, dau=40), giu=[(560, 642), (715, 640), (820, 672), (950, 648), (1132, 538), (1146, 562), (1050, 706), (900, 826), (700, 896), (560, 930)]),
    ]),
    "DL-G04": dict(tranh="16-concept-art-v2/driftlife/chinh/v2/sting-krill-thuong.png", muc="#1D1440", net=6, cu="tam-concept/C/DL-G04_drift.webp", neo=(66, 54), dat=(26.5, 33.5, 83), vien=("#F1D2FF", 1.9), no=5, boPhan=[
        dict(ten="rauT", cha="dau", chong=1, xoay=(505, 222), goc=(-18, 18), giu=[(470, 218), (500, 196), (560, 148), (700, 68), (900, 0), (1260, 0), (1260, 40), (1100, 22), (900, 48), (700, 124), (560, 220), (490, 275)]),
        dict(ten="rauP", cha="dau", chong=1, xoay=(505, 285), goc=(-18, 18), giu=[(466, 312), (478, 280), (560, 212), (750, 128), (1000, 68), (1200, 60), (1392, 108), (1385, 124), (1200, 90), (1000, 112), (800, 168), (650, 230), (545, 300), (500, 330)]),
        dict(ten="canhSau", cha="than", xoay=(690, 455), goc=(-35, 20), giu=[(1088, 290), (1200, 268), (1332, 300), (1332, 352), (1230, 442), (1050, 502), (900, 512), (780, 492), (690, 462), (800, 468), (900, 440), (1000, 370)],
             bu=[(660, 440), (760, 400), (900, 340), (1090, 288), (1080, 330), (960, 430), (840, 490), (740, 480)], vien=[[(660, 440), (760, 398), (900, 338), (1092, 287)]]),
        dict(ten="canhTruoc", cha="than", chong=1, xoay=(600, 408), goc=(-35, 20), giu=[(538, 396), (620, 368), (750, 258), (900, 188), (1060, 152), (1165, 180), (1160, 225), (1085, 300), (965, 402), (862, 462), (780, 482), (690, 470), (610, 430)]),
        dict(ten="chan1", cha="than", chong=1, xoay=(742, 682), goc=(-25, 25), giu=[(692, 686), (712, 662), (775, 660), (792, 700), (835, 800), (815, 820), (760, 790), (700, 725)]),
        dict(ten="chan2", cha="dot2", chong=1, xoay=(925, 675), goc=(-25, 25), giu=[(880, 672), (905, 655), (965, 652), (978, 700), (1015, 785), (998, 800), (940, 755), (885, 700)]),
        dict(ten="chan3", cha="dot3", chong=1, xoay=(1088, 640), goc=(-25, 25), giu=[(1050, 642), (1075, 620), (1125, 618), (1145, 650), (1186, 742), (1168, 756), (1105, 718), (1055, 668)]),
        dict(ten="quat", cha="duoi", chong=1, xoay=(1408, 525), goc=(-30, 30), giu=[(1380, 502), (1425, 484), (1500, 405), (1600, 360), (1665, 370), (1734, 480), (1734, 565), (1665, 645), (1570, 666), (1490, 620), (1425, 562), (1380, 555)]),
        dict(ten="duoi", bo=1, cha="dot3", chong=1, xoay=(1140, 550), goc=(-28, 28), giu=[(1085, 484), (1160, 496), (1300, 510), (1380, 503), (1425, 486), (1436, 500), (1436, 552), (1400, 562), (1320, 557), (1250, 577), (1160, 615), (1105, 626), (1074, 560)]),
        dict(ten="dot3", bo=1, cha="dot2", chong=1, xoay=(945, 585), goc=(-20, 20), giu=[(884, 506), (1000, 500), (1090, 484), (1160, 494), (1200, 545), (1170, 612), (1060, 652), (965, 676), (890, 684), (862, 600)]),
        dict(ten="dot2", bo=1, cha="than", chong=1, xoay=(745, 585), goc=(-18, 18), giu=[(684, 466), (780, 490), (870, 508), (960, 502), (1010, 560), (990, 660), (880, 690), (760, 692), (680, 688), (652, 590)]),
        dict(ten="cangXa", cha="dau", chong=1, xoay=(292, 575), goc=(-30, 30), giu=[(0, 705), (0, 620), (60, 525), (150, 490), (232, 512), (230, 556), (300, 552), (328, 580), (312, 622), (240, 684), (120, 700), (120, 682), (165, 650), (150, 626), (70, 652), (15, 715)]),
        dict(ten="than", cha=None, chong=1, xoay=(640, 560), goc=(-25, 25), giu=[(470, 440), (512, 388), (560, 390), (620, 430), (720, 475), (780, 490), (812, 560), (790, 690), (700, 688), (618, 674), (596, 610), (540, 612), (460, 610), (430, 540)]),
        dict(ten="dau", cha="than", chong=1, xoay=(525, 500), goc=(-20, 20), giu=[(212, 572), (222, 500), (298, 370), (338, 280), (420, 210), (522, 192), (524, 216), (474, 292), (540, 280), (622, 284), (624, 322), (545, 388), (560, 430), (585, 500), (572, 570), (540, 602), (450, 612), (400, 572), (320, 552), (250, 562)]),
        dict(ten="cangGan", cha="than", chong=1, xoay=(585, 612), goc=(-30, 30), giu=[(180, 845), (180, 780), (230, 685), (330, 620), (430, 604), (520, 602), (556, 565), (600, 552), (640, 605), (630, 685), (560, 776), (450, 822), (330, 838), (300, 826), (365, 786), (360, 762), (290, 768), (255, 780), (205, 845)]),
    ]),
    # Đầu lấy từ dáng nghỉ, thân lấy từ dáng duỗi thẳng (bi-bat) để uốn được hai chiều. Khớp ở bảng là lúc duỗi thẳng, `nghi` là góc của dáng nghỉ cuộn chữ S.
    "DL-G05": dict(tranh="16-concept-art-v2/driftlife/chinh/v2/arc-eel-thuong.png", muc="#141638", net=6, cu="tam-concept/C/DL-G05_drift.webp", neo=(260, 168), dat=(158, 39, 213), them=(1480, 100), boPhan=[
        dict(ten="thanDai", cha="dau", xoay=(425, 328), goc=(-50, 50), nghi=[8, 24, 46, 54, 48, 18, -40, -72, -66, -30], doan=10),
        dict(ten="ham", cha="dau", chong=1, xoay=(318, 424), goc=(-28, 0), giu=[(36, 470), (90, 490), (180, 458), (270, 418), (330, 392), (352, 404), (346, 445), (250, 478), (120, 534), (70, 520)], bu=[(60, 478), (92, 488), (180, 456), (275, 414), (325, 396), (310, 372), (180, 410), (90, 440)], mauBu="#3A1838"),
        dict(ten="vayNguc", cha="dau", chong=1, xoay=(255, 484), goc=(-35, 35), giu=[(228, 470), (300, 462), (370, 470), (440, 542), (380, 562), (295, 548)]),
        dict(ten="dau", cha=None, chong=1, xoay=(425, 328), goc=(-30, 30), giu=[(0, 385), (55, 280), (132, 212), (165, 140), (290, 30), (480, 0), (518, 15), (470, 95), (540, 62), (605, 82), (595, 104), (520, 142), (640, 142), (655, 168), (590, 202), (500, 194), (438, 204), (446, 260), (448, 330), (444, 400), (432, 446), (370, 462), (250, 478), (190, 452), (90, 482), (46, 470)]),
    ]),
    # Pha 1: con đứng yên quanh trụ. 70,54 px mỗi u như tấm cũ.
    "BS-1-p1": dict(tranh=D_ + "BS-1_p1.webp", muc="#1B1A2E", net=3, cu="tam-concept/D/BS-1_p1.webp", mat=70.54, matCu=70.54, neo=(191, 255.5), dat=(0, 0, 382), no=2, boPhan=[
        dict(ten="khucSau", cha="khucDuoi", xoay=(195, 205), goc=(-6, 6), cung=dict(tam=(193, 208), R=113, nua=48, tu=166, den=378, phu=(112, 94, 116))),
        dict(ten="napLoi", cha="khucDuoi", xoay=(191, 206), goc=(0, 0), tu=(D_ + "BS-1_loi.webp", [(2, 0), (162, 0), (162, 62), (82, 74), (2, 62)], (82, 56), 0, .9)),
        dict(ten="loi", cha="khucDuoi", chong=1, xoay=(191, 240), goc=(0, 0), giu=[(122, 178), (135, 183), (170, 194), (205, 217), (225, 229), (244, 236), (260, 239), (260, 264), (235, 278), (200, 287), (160, 287), (128, 270), (122, 240)],
             guong=191),
        dict(ten="khucGiua", cha="khucDuoi", chong=1, xoay=(70, 150), goc=(-8, 8), giu=[(18, 185), (24, 160), (34, 128), (72, 90), (88, 84), (110, 100), (116, 140), (124, 172), (126, 196), (112, 206), (60, 200), (24, 200)],
             xoa=[[(78, 116), (84, 88), (100, 70), (128, 60), (132, 130), (108, 134)], [(104, 122), (130, 120), (134, 190), (120, 192), (106, 168)]], vien=[[(80, 90), (80, 106), (92, 124), (108, 140), (116, 168), (124, 194)]]),
        dict(ten="khucPhai", cha="khucDuoi", chong=1, xoay=(310, 215), goc=(-8, 8), giu=[(351, 152), (358, 158), (368, 190), (368, 238), (360, 276), (352, 294), (318, 288), (300, 266), (256, 266), (258, 240), (280, 238), (300, 231), (317, 220), (332, 205), (343, 188), (350, 168)],
             vien=[[(354, 158), (350, 172), (342, 191), (330, 208), (314, 223), (296, 233), (274, 239)]]),
        dict(ten="khucDuoi", cha=None, chong=1, xoay=(190, 320), goc=(-6, 6), giu=[(4, 215), (12, 198), (28, 190), (60, 190), (95, 200), (112, 222), (120, 248), (132, 260), (160, 281), (215, 281), (245, 267), (262, 258), (300, 260), (322, 286), (330, 300), (330, 340), (322, 352), (290, 382), (262, 394), (140, 396), (90, 377), (40, 332), (8, 270)],
             xoa=[[(134, 346), (180, 334), (250, 324), (276, 342), (276, 396), (134, 400)]], bu=[(130, 340), (262, 326), (280, 344), (268, 388), (200, 394), (140, 390)], mauBu="#5E4F68", vien=[[(136, 392), (200, 396), (268, 388)]]),
        dict(ten="cut", cha="khucPhai", chong=1, xoay=(306, 312), goc=(-30, 30), giu=[(296, 296), (312, 280), (330, 286), (352, 288), (376, 310), (374, 346), (354, 352), (320, 347), (300, 328)]),
        dict(ten="de", cha="khucDuoi", chong=1, xoay=(205, 370), goc=(0, 0), giu=[(133, 350), (142, 344), (165, 337), (180, 332), (245, 324), (256, 328), (264, 336), (277, 344), (277, 382), (264, 394), (210, 401), (165, 400), (141, 394), (134, 380)]),
        # Khối đầu: cổ, tấm vỏ, ống, hộp. Miệng là bốn lớp riêng nằm trên.
        dict(ten="dau", cha="khucDuoi", chong=1, xoay=(170, 150), goc=(-22, 22), giu=[(76, 118), (80, 90), (122, 50), (134, 24), (165, 13), (194, 16), (198, 8), (240, 1), (262, 12), (282, 30), (322, 58), (338, 85), (352, 138), (345, 160), (336, 186), (313, 214), (296, 225), (262, 233), (228, 224), (206, 216), (186, 204), (166, 194), (140, 183), (124, 190), (112, 172), (106, 140), (104, 128), (86, 122)],
             xoa=["MIENG"], bu=[(262, 68), (298, 74), (325, 96), (341, 125), (341, 165), (325, 195), (296, 220), (262, 228), (228, 219), (200, 199), (183, 174), (182, 145), (193, 115), (210, 90), (232, 76)], mauBu="#5E4F68", vien=[[(206, 218), (262, 234), (298, 226), (316, 214), (338, 186), (347, 158)]]),
        dict(ten="hong", cha="dau", mieng="hong", xoay=(262, 150), goc=(0, 0)),
        dict(ten="rangTrong", cha="dau", mieng="trong", xoay=(266, 152), goc=(-20, 20)),
        dict(ten="vanh", cha="dau", mieng="vanh", xoay=(262, 148), goc=(-10, 10)),
        dict(ten="rangNgoai", cha="dau", mieng="ngoai", xoay=(262, 148), goc=(-14, 14)),
    ]),
    # Pha 2: rời trụ, 99 px mỗi u như tấm cũ.
    "BS-1-p2": dict(tranh="30-khop-sinh-vat/pha2-cu/BS-1_p2.webp", muc="#1B1A2E", net=3, cu="../../../../art/C/30-khop-sinh-vat/pha2-cu/BS-1_p2.webp", cao="30-khop-sinh-vat/pha2-net", mat=108, matCu=99 / 1.67, neo=(245, 204.1), dat=(0, 0, 490), boPhan=[
        dict(ten="duoi3", bo=1, mem=12, cha="duoi2", chong=1, xoay=(120, 56), goc=(-35, 35), giu=[(105, 0), (150, 0), (150, 50), (140, 66), (122, 72), (100, 66), (90, 50)]),
        dict(ten="duoi2", bo=1, mem=12, cha="duoi1", chong=1, xoay=(121, 104), goc=(-30, 30), giu=[(92, 46), (108, 38), (122, 36), (138, 40), (146, 50), (147, 76), (149, 100), (150, 120), (138, 134), (118, 138), (92, 128)]),
        dict(ten="duoi1", mem=14, xoa=[[(150, 112), (176, 112), (178, 146), (160, 146), (151, 132)]], cha="dot1", chong=1, xoay=(158, 172), goc=(-28, 28), giu=[(92, 90), (110, 78), (130, 74), (148, 82), (151, 100), (150, 124), (170, 140), (188, 166), (187, 200), (176, 208), (156, 212), (134, 205), (108, 184), (94, 150)]),
        dict(ten="dot1", cha="than", chong=1, xoay=(212, 192), goc=(-22, 22), giu=[(156, 97), (168, 102), (184, 104), (200, 108), (222, 130), (236, 160), (240, 195), (232, 232), (214, 262), (186, 258), (150, 233), (138, 212), (134, 178), (140, 150), (148, 130)], mauBu="#6A5A75", xoa=[[(136, 234), (162, 217), (186, 210), (208, 211), (222, 238), (216, 264), (180, 260)]], bu=[(148, 226), (175, 212), (208, 209), (222, 236), (212, 262), (184, 254), (162, 242)], vien=[[(146, 230), (180, 252), (208, 262)]]),
        dict(ten="c1Goc", mem=10, cha="than", xoay=(372, 180), goc=(-35, 45), chong=1, giu=[(376, 151), (400, 149), (426, 158), (440, 176), (436, 196), (420, 210), (402, 206), (378, 207), (367, 190), (367, 172)]),
        dict(ten="c1Khuyu", bo=1, mem=13, cha="c1Goc", xoay=(418, 184), goc=(-50, 50), chong=1, giu=[(398, 176), (406, 158), (426, 158), (444, 180), (455, 200), (466, 214), (426, 238), (412, 216), (400, 204)]),
        dict(ten="c1Mong", cha="c1Khuyu", xoay=(440, 218), goc=(-40, 40), chong=1, giu=[(419, 228), (430, 209), (445, 199), (461, 202), (472, 218), (490, 232), (490, 295), (460, 295), (456, 262), (440, 254), (426, 245)]),
        dict(ten="than", cha=None, chong=1, xoay=(290, 200), goc=(-25, 25), giu=[(192, 190), (198, 165), (206, 146), (218, 134), (222, 128), (200, 96), (214, 94), (240, 108), (258, 104), (300, 100), (368, 120), (378, 160), (378, 210), (368, 250), (345, 275), (300, 292), (262, 290), (252, 280), (244, 272), (215, 262), (198, 250), (192, 222)],
             mauBu="#5E4F68", xoa=[[(298, 84), (326, 85), (344, 98), (360, 114), (368, 140), (369, 156), (359, 184), (340, 200), (315, 207), (285, 200), (263, 184), (249, 158), (249, 142), (257, 114), (273, 97), (286, 89)], [(252, 217), (258, 225), (271, 227), (281, 221), (283, 208), (322, 209), (345, 205), (356, 196), (362, 208), (370, 203), (368, 226), (359, 246), (344, 262), (324, 277), (300, 286), (279, 285), (274, 266), (266, 247), (255, 231)], [(222, 238), (240, 229), (258, 234), (272, 250), (282, 290), (232, 280), (208, 264)]],
             bu=[(298, 82), (330, 84), (362, 114), (371, 150), (370, 205), (365, 238), (346, 264), (302, 286), (262, 285), (236, 276), (208, 264), (214, 236), (240, 212), (246, 150), (258, 112), (274, 95)], vien=[[(208, 262), (236, 276), (262, 286), (300, 289), (325, 281), (347, 266), (362, 248), (371, 226), (373, 205)]]),
        dict(ten="khoang", cha="than", an=1, xoay=(318, 246), goc=(0, 0), tu=("30-khop-sinh-vat/pha2-cu/BS-1_p2_open.webp", [(243, 128), (262, 116), (292, 112), (322, 116), (338, 132), (346, 150), (351, 172), (345, 200), (328, 220), (300, 231), (275, 230), (258, 218), (246, 200), (238, 176), (236, 150)], (293, 171), 0, .8)),
        dict(ten="loi", cha="khoang", an=1, xoay=(318, 246), goc=(-8, 8), tu=("30-khop-sinh-vat/pha2-cu/BS-1_p2_open.webp", [(279, 126), (301, 144), (309, 157), (312, 170), (307, 190), (303, 213), (287, 198), (274, 181), (267, 163), (273, 145)], (290, 170), 0, .8)),
        *[dict(ten=f"nut{i}", cha="loi", an=1, xoay=(318, 246), goc=(0, 0), ve=v) for i, v in enumerate((
            [[(313, 213), (318, 224), (312, 233), (321, 243), (317, 252), (326, 262)]],
            [[(321, 243), (330, 239), (334, 244)], [(312, 233), (304, 236), (301, 242)], [(317, 252), (309, 257), (311, 266)]],
            [[(326, 262), (324, 271), (328, 280)], [(309, 257), (302, 251)], [(330, 239), (327, 230), (331, 224)], [(318, 224), (324, 219)], [(311, 266), (317, 273)]]), 1)],
        dict(ten="voT", cha="than", chong=1, xoay=(266, 251), truc=-21, goc=(-20, 10), giu=[(251, 216), (258, 223), (270, 225), (279, 220), (281, 209), (295, 207), (321, 212), (323, 235), (319, 260), (306, 283), (296, 288), (277, 286), (273, 266), (266, 248), (254, 231)]),
        dict(ten="voP", cha="than", chong=1, xoay=(350, 246), truc=31, goc=(-10, 20), giu=[(324, 210), (345, 205), (355, 195), (362, 206), (370, 201), (370, 226), (361, 247), (346, 264), (325, 279), (300, 288), (317, 265), (324, 240)]),
        dict(ten="dau", cha="than", chong=1, xoay=(308, 148), goc=(-16, 16), giu=[(298, 80), (312, 82), (326, 81), (338, 86), (347, 96), (354, 103), (362, 111), (368, 124), (372, 140), (373, 155), (369, 170), (363, 184), (353, 195), (343, 203), (330, 209), (315, 211), (300, 209), (285, 204), (272, 197), (260, 186), (251, 173), (246, 159), (245, 143), (248, 127), (253, 113), (260, 101), (271, 93), (285, 85)]),
        dict(ten="c2Goc", mem=10, cha="than", xoay=(202, 236), goc=(-40, 40), chong=1, giu=[(208, 212), (180, 211), (140, 225), (112, 245), (97, 268), (94, 290), (106, 304), (128, 306), (143, 294), (144, 281), (156, 269), (180, 261), (204, 259), (214, 248), (216, 226)]),
        dict(ten="c2Khuyu", bo=1, mem=13, cha="c2Goc", xoay=(119, 282), goc=(-50, 50), chong=1, giu=[(94, 278), (104, 262), (122, 257), (140, 264), (146, 280), (146, 292), (156, 314), (160, 332), (110, 337), (98, 315)]),
        dict(ten="c2Mong", cha="c2Khuyu", xoay=(132, 326), goc=(-40, 40), chong=1, giu=[(107, 332), (119, 314), (138, 308), (156, 317), (164, 332), (172, 360), (168, 411), (140, 411), (124, 365), (110, 350)]),
        dict(ten="c3Goc", mem=10, cha="than", xoay=(250, 250), goc=(-40, 40), chong=1, giu=[(272, 262), (262, 240), (245, 228), (226, 235), (208, 256), (194, 283), (190, 304), (202, 318), (224, 318), (237, 306), (238, 291), (248, 279), (264, 274)]),
        dict(ten="c3Khuyu", bo=1, mem=13, cha="c3Goc", xoay=(214, 296), goc=(-50, 50), chong=1, giu=[(189, 292), (200, 276), (220, 270), (237, 279), (240, 294), (240, 302), (252, 314), (262, 328), (216, 344), (196, 326)]),
        dict(ten="c3Mong", cha="c3Khuyu", xoay=(236, 330), goc=(-40, 40), chong=1, giu=[(211, 338), (221, 320), (240, 313), (256, 319), (266, 335), (290, 360), (285, 411), (255, 411), (240, 366), (222, 356)]),
    ]),
    # Bộ dây dùng chung cho đâm càng, quật xúc tu: nằm ngang, gốc bên trái, ngọn bên phải. Xếp đốt nối nhau theo trục ngang, mỗi đốt dài đúng `o` rộng.
    "BS-1-day": dict(muc="#1B1A2E", net=3, mat=108, khung=(420, 300), neo=(0, 60), boPhan=[
        dict(ten="dotXT", cha=None, xoay=(0, 60), goc=(-30, 30), lap=dict(cao=92, phu=None)),
        dict(ten="dotCang", cha=None, xoay=(0, 180), goc=(-30, 30), lap=dict(cao=80, phu=(133, 112, 134))),
        dict(ten="dauDut", cha=None, xoay=(200, 60), goc=(-40, 40), tu=(D_ + "BS-1_NEO-N_broken.webp", [(84, 176), (92, 170), (110, 168), (124, 168), (129, 172), (141, 190), (152, 199), (157, 210), (143, 220), (131, 234), (124, 231), (113, 238), (112, 250), (104, 247), (97, 228), (89, 204)], (107, 174), -62, 1.75)),
        dict(ten="mong", cha=None, xoay=(200, 180), goc=(-40, 40), tu=("16-concept-art-v2/driftlife/trang-thai/gen/scrapmaw-quet-roi-to-a-1.png", [(45, 545), (41, 500), (55, 460), (80, 436), (90, 440), (80, 470), (95, 514), (108, 520), (120, 560), (116, 562), (110, 552), (98, 548), (84, 549), (68, 558), (60, 572), (62, 586), (54, 580)], (87, 556), 112, 1.5)),
    ]),
}


# Dáng khác dựng lại từ cùng ảnh bộ phận: góc đứng yên của từng bộ phận. Xuất <mã>-<dáng>.json.
THE = {
    "DL-G01": {"alert": dict(canhTruocT=24, canhTruocP=-14, canhSauT=-16, canhSauP=22, rauT=12, rauP=-8)},
    "DL-G02": {"alert": dict(vayTDai=[10, 12, 14, 12, 8], vayPDai=[-4, -8, -12, -14, -12, -8], duoiDai=[-6, 0, 10, 22, 34, 40, 38, 20])},
    "DL-G04": {"alert": dict(than=16, dau=-8, cangXa=16, cangGan=20, dot2=-10, dot3=-12, duoi=-8, canhTruoc=-24, canhSau=-26, rauT=-34, rauP=-30)},
}


MIENG = [(262, 65), (280, 67), (298, 71), (313, 82), (325, 93), (335, 108), (341, 125), (344, 145), (341, 165), (335, 183), (325, 198), (312, 212), (296, 223), (278, 229), (262, 231), (244, 228), (228, 222), (212, 213), (200, 202), (190, 190), (183, 176), (179, 160), (179, 145), (184, 130), (190, 115), (198, 102), (206, 89), (218, 80), (232, 73), (246, 68)]


def mat_na(co, da):
    im = Image.new("L", (co[0] * 2, co[1] * 2)); ImageDraw.Draw(im).polygon([(x * 2, y * 2) for x, y in da], fill=255); return np.asarray(im.resize(co, Image.BOX), float) / 255



def mo(f):
    """Mở tấm nguồn. Tranh gốc nền xanh lá thì khử nền."""
    im = Image.open(C / f)
    if im.mode == "RGBA": return np.asarray(im, float)
    c = np.asarray(im.convert("RGB"), float); nen = np.median(c[:8].reshape(-1, 3), 0); k = np.clip((c[..., 1] - np.maximum(c[..., 0], c[..., 2])) / (nen[1] - max(nen[0], nen[2])), 0, 1); a = 1 - k
    return np.dstack([np.clip((c - k[..., None] * nen) / np.maximum(a, .02)[..., None], 0, 255), a * 255])


def tu_tam(b, co):
    """Mảnh lấy từ tấm khác, đưa vào khung của con này."""
    f, da, (gx, gy), do, tl = b["tu"]; g = mo(f); g[..., 3] *= mat_na((g.shape[1], g.shape[0]), da); l, _ = nd.label(g[..., 3] > 20); n = np.bincount(l.ravel()); n[0] = 0; g[..., 3] *= l == n.argmax()
    r = np.radians(do); m = np.array([[np.cos(r), np.sin(r)], [-np.sin(r), np.cos(r)]]) / tl; x, y = b["xoay"]; d = np.array([gx, gy]) - m @ np.array([x, y])
    return np.asarray(Image.fromarray(g.round().clip(0, 255).astype("uint8"), "RGBA").convert("RGBa").transform(co, Image.AFFINE, (*m[0], d[0], *m[1], d[1]), Image.BICUBIC).convert("RGBA"), float)


def dot_lap(b, co):
    """Duỗi thẳng đoạn ống của xúc tu trong BS-1_NEO-N rồi trộn hai đầu cho xếp nối không thấy vết. phu: màu trung bình muốn đổi sang."""
    g = Image.open(C / (D_ + "BS-1_NEO-N.webp")).convert("RGBA"); H = b["lap"]["cao"]; L, P = 160, 44; n = np.array([-.555, .832]) * -2
    t1, t2, d2, d1 = np.array([450, 148.]) - n, np.array([590, 228.]) - n, np.array([533, 313.]) + n, np.array([405, 215.]) + n
    v = np.asarray(g.transform((L * 2, H * 2), Image.QUAD, (*t1, *d1, *d2, *t2), Image.BICUBIC).resize((L, H), Image.BOX).convert("RGB"), float)
    w = (np.arange(P) / P)[None, :, None]; o = v[:, :L - P].copy(); o[:, :P] = v[:, :P] * w + v[:, L - P:] * (1 - w)
    if b["lap"]["phu"]: giua = o[H // 4:-H // 4].reshape(-1, 3); o = (o - giua.mean(0)) * .95 + np.array(b["lap"]["phu"], float) * np.clip(o.mean(2, keepdims=True) / giua.mean() * .15 + .85, 0, 1.2)
    for q, k in ((0, 1.), (1, 1.), (2, .8), (3, .3)): o[q] = o[q] * (1 - k) + np.array((27, 26, 46.)) * k; o[-1 - q] = o[-1 - q] * (1 - k) + np.array((27, 26, 46.)) * k
    o = np.concatenate([o, o[:, :DU]], 1)  # phần dư, đốt sau đè lên để lúc uốn không hở khe
    ra = np.zeros((co[1], co[0], 4)); x, y = b["xoay"]; ra[y - H // 2:y - H // 2 + H, x:x + o.shape[1]] = np.dstack([o.clip(0, 255), np.full(o.shape[:2], 255.)]); return ra


def dai_song(b, goc, co):
    """Duỗi một phần của tranh dọc đường sống thành dải nằm ngang. Ghi `huong` (góc lúc rời gốc) và `nghi` (góc thêm ở mỗi khúc) để uốn lại đúng dáng tranh."""
    from scipy.interpolate import CubicSpline
    q = b["dai"]; P = np.array(q["song"], float); t = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; f = CubicSpline(t, P); u = np.linspace(0, t[-1], 4000); Q = f(u); s_ = np.r_[0, np.cumsum(np.hypot(*np.diff(Q, axis=0).T))]; S = int(s_[-1]); D_ = f(u, 1); g = np.degrees(np.unwrap(np.arctan2(D_[:, 1], D_[:, 0])))
    X = np.arange(-q["dau"], S); lay = lambda v: np.interp(X, s_, v); gx = np.radians(lay(g)); tam = np.stack([lay(Q[:, 0]), lay(Q[:, 1])]); tam[0] += np.minimum(X, 0) * np.cos(gx); tam[1] += np.minimum(X, 0) * np.sin(gx)
    V = np.arange(-q["nua"], q["nua"]) + .5; sx = tam[0][None] - np.sin(gx)[None] * V[:, None]; sy = tam[1][None] + np.cos(gx)[None] * V[:, None]; v = goc.copy(); v[..., 3] *= mat_na((goc.shape[1], goc.shape[0]), b["giu"]); v[..., :3] *= v[..., 3:] / 255
    o = np.dstack([nd.map_coordinates(v[..., c], [sy, sx], order=1) for c in range(4)]); o[..., :3] = np.where(o[..., 3:] > 0, o[..., :3] * 255 / np.maximum(o[..., 3:], 1e-3), 0)
    n = b["doan"]; moc = np.interp(np.arange(n + 1) * S / n, s_, g); b["huong"] = round(float(moc[0]), 2); b["nghi"] = [round(float(x), 2) for x in np.diff(moc)]
    ra = np.zeros((co[1], co[0], 4)); x, y = int(b["xoay"][0]) - q["dau"], int(b["xoay"][1]) - q["nua"]; h, w = min(o.shape[0], co[1] - y), min(o.shape[1], co[0] - x); assert x >= 0 and y >= 0 and w == o.shape[1] and h == o.shape[0], (b["ten"], "tràn khung"); ra[y:y + h, x:x + w] = o; return ra


def doan(b, co, goc):
    """Thân cá điện thành một dải nằm ngang. Đoạn sát cổ lấy từ chính tranh dáng nghỉ để liền với đầu, rồi hòa sang thân của dáng duỗi thẳng, giữ khớp hàng sọc và mép bụng. Thuôn dần về đuôi."""
    n = b["doan"]; H, L, DAU = 246, 186 * b["doan"], 60; r = H / 2; X = np.arange(-DAU, L); Y = (np.arange(H) + .5) / H
    # cổ: duỗi theo đường sống trên tranh dáng nghỉ
    co_ = dict(b, dai=dict(song=[(425, 328), (490, 323), (560, 324), (620, 333), (672, 352), (715, 384)], nua=int(r), dau=DAU), doan=1, giu=[(300, 0), (900, 0), (900, 700), (560, 700), (300, 700)], xoay=(425, 328)); g1 = goc.copy(); g1[:206, 440:660, 3] = 0; cot = dai_song(co_, g1, (1100, 700)); v1 = cot[328 - int(r):328 + int(r), 425 - DAU:]; i = nd.distance_transform_edt(v1[..., 3] < 200, return_distances=False, return_indices=True); v1 = v1[i[0], i[1]]
    # thân: duỗi dáng bị bắt, lặp tám nhịp sọc cho sọc dài bằng ở cổ
    g = np.asarray(Image.open(C / "16-concept-art-v2/driftlife/chinh/v2/arc-eel-bi-bat.png").convert("RGBA"), float); VONG, TL, S0, X0 = 646, 1.25, 240, 884
    cotY = lambda sx, f: ((91 + (930 - sx) * .2207) + 3) * (1 - f) + ((222 + (950 - sx) * .1506) - 3) * f  # mép trên và mép dưới của thân dáng duỗi
    xs = np.arange(200, 960); luoi = np.linspace(0, 1, 160); doT = nd.map_coordinates(g[..., 0], [cotY(xs[None], luoi[:, None]), np.broadcast_to(xs, (160, len(xs)))], order=1); sang = doT > 170
    mep = np.array([luoi[max((j for j in range(60, 150) if not sang[j, c] and sang[j + 1:j + 9, c].all()), default=108)] for c in range(len(xs))]); mep = nd.gaussian_filter1d(nd.median_filter(mep, 61), 20)
    bien = .54 + (.66 - .54) * np.clip((X - 60) / 640, 0, 1)
    def lay(sx): m = np.interp(sx, xs, mep); f = np.where(Y[:, None] < bien, Y[:, None] / bien * m, m + (Y[:, None] - bien) / (1 - bien) * (1 - m)); sx = np.broadcast_to(sx, f.shape); return np.dstack([nd.map_coordinates(g[..., c], [cotY(sx, f), sx], order=1) for c in range(3)])
    q = (X - S0) / TL; q = np.where(q < 0, q, q % VONG); w = np.clip((q - VONG + 34) / 24, 0, 1)[None, :, None]; v2 = lay(X0 - q) * (1 - w) + lay(X0 - q + VONG) * w  # hòa ở khoảng trống giữa hai sọc
    bung = Y[:, None] > bien; v2 = np.where(bung[..., None] & (v2.min(2) > 150)[..., None], np.minimum(v2 * (1.045, 1.075, 1.08), 250), v2)
    k = np.clip((X - 187) / 12, 0, 1)[None, :, None]; dai1 = v1[:, :min(v1.shape[1], len(X)), :3]; dai1 = np.pad(dai1, ((0, 0), (0, len(X) - dai1.shape[1]), (0, 0)), mode="edge"); day_ = dai1 * (1 - k) + v2 * k
    don = (X > 186) & (X < 216) & (Y[:, None] > .1) & (Y[:, None] < bien - .05) & (nd.maximum_filter(day_.min(2), 9) > 95); i = nd.distance_transform_edt(don, return_distances=False, return_indices=True); day_[don] = nd.gaussian_filter(day_[i[0], i[1]], (2, 2, 0))[don]  # mẩu sọc thừa ở chỗ hòa
    t = np.clip(X / L, 0, 1); day = np.clip(1 - np.clip((t - .38) / .62, 0, 1) ** 1.6, .015, 1); YY = (np.arange(H) - r + .5)[:, None] * np.ones(len(X)); D_y = day * r * np.ones((H, 1))
    o = np.dstack([nd.map_coordinates(day_[..., c], [np.clip(YY / D_y * r + r - .5, 0, H - 1), np.arange(len(X)) * np.ones((H, 1))], order=1) for c in range(3)] + [255 * np.clip(D_y - np.abs(YY), 0, 1)])
    net = (np.clip(1 - (D_y - np.abs(YY)) / 6, 0, 1) * np.clip((X - 120) / 60, 0, 1))[..., None]; o[..., :3] = o[..., :3] * (1 - net) + np.array((20, 22, 56.)) * net
    ra = np.zeros((co[1], co[0], 4)); x, y = b["xoay"]; a, c = x - DAU, int(y - r); w = min(o.shape[1], co[0] - a); ra[c:c + H, a:a + w] = o[:, :w]; return ra


def cat(k):
    goc = np.asarray(Image.open(C / k["tranh"]).convert("RGBA"), float) if "tranh" in k else np.zeros((k["khung"][1], k["khung"][0], 4)); goc = np.pad(goc, ((0, k["them"][1]), (0, k["them"][0]), (0, 0))) if "them" in k else goc; co = (goc.shape[1], goc.shape[0]); muc = np.array([int(k["muc"][i:i + 2], 16) for i in (1, 3, 5)], float)
    truoc = np.zeros(goc.shape[:2]); ra = []
    for b in reversed(k["boPhan"]):
        if "ve" in b:  # vết nứt vẽ tay: lòng tối, một bên mép bắt sáng
            im = Image.new("RGBA", (co[0] * 4, co[1] * 4)); d = ImageDraw.Draw(im)
            for mau, day, lech in (("#EAF7FF", 1.5, 1.1), ("#18264F", 2.1, 0)): [d.line([((x + lech) * 4, (y + lech) * 4) for x, y in v], fill=mau, width=round(day * 4), joint="curve") for v in b["ve"]]
            ra.append((b, np.asarray(im.convert("RGBa").resize(co, Image.BOX).convert("RGBA"), float))); continue
        if "cung" in b: ra.append((b, cung(b, co))); continue
        if "mieng" in b: ra.append((b, mieng(b["mieng"], goc))); continue
        if "dai" in b: ra.append((b, dai_song(b, goc, co))); continue
        if "doan" in b: ra.append((b, doan(b, co, goc))); continue
        if "tu" in b or "lap" in b: ra.append((b, tu_tam(b, co) if "tu" in b else dot_lap(b, co))); continue
        m = mat_na(co, b["giu"]) * (1 - truoc if not b.get("chong") else 1)
        if k.get("no") and b.get("chong"): m = nd.grey_dilation(m, k["no"] * 2 + 1)
        for q in k["boPhan"]:  # đầu của chính nó và đầu mà con của nó gắn vào
            if q.get("bo") and b["ten"] in (q["ten"], q["cha"]):
                x, y = q["xoay"]; r = nd.distance_transform_edt(goc[..., 3] > 128)[y, x] * 1.06 + 2; YY, XX = np.mgrid[:co[1], :co[0]]; cy, cx = nd.center_of_mass(m * goc[..., 3]); ra_ngoai = (XX - x) * (x - cx) + (YY - y) * (y - cy) > 0; m = np.where(ra_ngoai, np.minimum(m, np.clip(r + .5 - np.hypot(XX - x, YY - y), 0, 1)), m)
        for x in b.get("xoa", []): m = m * (1 - mat_na(co, MIENG if x == "MIENG" else x))
        a = goc[..., 3] / 255 * m; rgb = goc[..., :3].copy()
        if b.get("loai"): a[b["loai"](rgb)] = 0  # màu của bộ phận đứng sau lọt vào đa giác
        if "guong" in b:  # chỗ bị che lấy nửa bên kia, vật tròn đối xứng qua trục dọc
            x2 = 2 * b["guong"] - np.arange(co[0]); dung = (x2 >= 0) & (x2 < co[0]); a2 = np.zeros_like(a); r2 = np.zeros_like(rgb); a2[:, dung] = a[:, x2[dung]]; r2[:, dung] = rgb[:, x2[dung]]; w = np.clip(1 - a, 0, 1)[..., None]; rgb = rgb * (1 - w) + r2 * w; a = np.maximum(a, a2)
        thay = a.copy(); bu = mat_na(co, b["bu"]) > .5 if b.get("bu") else a > 2
        sach = nd.binary_erosion(a > .99, iterations=k["net"] + 1) & (np.abs(rgb - muc).max(2) > 90)  # chỉ lấy màu ở chỗ không dính nét mực
        i = nd.distance_transform_edt(~sach, return_distances=False, return_indices=True); to = nd.gaussian_filter(rgb[i[0], i[1]], (7, 7, 0))
        if b.get("mauBu"): h = np.array([int(b["mauBu"][q:q + 2], 16) for q in (1, 3, 5)], float); w = np.clip(nd.distance_transform_edt(~sach) / 14, 0, 1)[..., None] * .85; to = to * (1 - w) + h * w  # chỗ sâu ngả về màu da trong bóng
        khe = nd.binary_closing((a > .5) | bu, iterations=8) & nd.binary_dilation(bu, iterations=9)  # vùng bù cộng khe ở chỗ nối
        day = khe & (a < .995); gan = np.clip(1 - nd.distance_transform_edt(~day) / 5, 0, 1) * khe if day.any() else 0 * a
        rgb = rgb * (1 - gan[..., None]) + to * gan[..., None]; a = np.where(khe, 1, a)
        if b.get("vien"):
            im = Image.new("L", (co[0] * 2, co[1] * 2)); d = ImageDraw.Draw(im)
            for v in b["vien"]: d.line([(x * 2, y * 2) for x, y in v], fill=255, width=k["net"] * 2, joint="curve"); [d.ellipse((x * 2 - k["net"], y * 2 - k["net"], x * 2 + k["net"], y * 2 + k["net"]), fill=255) for x, y in (v[0], v[-1])]
            n = np.asarray(im.resize(co, Image.BOX), float) / 255; rgb = rgb * (1 - n[..., None]) + muc * n[..., None]; a = np.maximum(a, n)
        # bỏ vụn rời của bộ phận khác
        l, _ = nd.label(a > .05); n = np.bincount(l.ravel()); n[0] = 0; a = a * (l == n.argmax())
        a = np.minimum(a, nd.gaussian_filter(a, .8) * 1.25); ra.append((b, np.dstack([rgb, a * 255]).clip(0, 255)))
        truoc = np.maximum(truoc, thay)
    return ra[::-1], co


def len_cao(k, bo, co, ti):
    """Đưa từng bộ phận lên cỡ xuất: chỗ là tranh thật lấy từ hình lớn, chỗ vẽ bù phóng từ bản nhỏ."""
    W, H = round(co[0] * ti), round(co[1] * ti); mo_ = lambda f: np.asarray(Image.open(C / k["cao"] / (Path(f).stem + ".png")).convert("RGBa").resize((W, H), Image.LANCZOS).convert("RGBA"), "f4"); lon = mo_(k["tranh"]); goc = np.asarray(Image.open(C / k["tranh"]).convert("RGBA"), "f4"); Y, X = np.mgrid[:H, :W].astype("f4"); Y, X = (Y + .5) / ti - .5, (X + .5) / ti - .5
    phong = lambda v: nd.map_coordinates(v, [Y, X], order=1, mode="nearest"); ra = []
    # đa giác cắt hụt vào trong mép tranh: điểm chưa bộ phận nào giữ thì giao cho bộ phận gần nhất. Thân vẽ bù thì không được lòi ra ngoài dáng gốc.
    that_ = [i for i, (b, _) in enumerate(bo) if "ve" not in b and "tu" not in b]; bo = [(b, a.astype("f4").copy()) for b, a in bo]
    for i in that_:
        if bo[i][0]["cha"] is None: bo[i][1][..., 3] = np.minimum(bo[i][1][..., 3], nd.minimum_filter(goc[..., 3], 3))
    phu_ = np.max([bo[i][1][..., 3] for i in that_], 0); xa = np.stack([nd.distance_transform_edt(bo[i][1][..., 3] < 128) for i in that_]); gan_ = xa.argmin(0); hut = (goc[..., 3] > 8) & (phu_ < goc[..., 3] - 20) & (xa.min(0) < 14)
    for n_, i in enumerate(that_): q = hut & (gan_ == n_); bo[i][1][q] = goc[q]
    for b, a in bo:
        if "ve" in b: im = Image.new("RGBA", (W * 2, H * 2)); d = ImageDraw.Draw(im); [d.line([((x + l) * ti * 2, (y + l) * ti * 2) for x, y in v], fill=m, width=round(day * ti * 2), joint="curve") for m, day, l in (("#EAF7FF", 1.5, 1.1), ("#18264F", 2.1, 0)) for v in b["ve"]]; ra.append((b, np.asarray(im.convert("RGBa").resize((W, H), Image.BOX).convert("RGBA"), "f4"))); continue
        if "tu" in b:
            f, da, g, do, tl = b["tu"]; v = mo_(f); v[..., 3] *= mat_na((v.shape[1], v.shape[0]), [(x * ti, y * ti) for x, y in da]); l, _ = nd.label(v[..., 3] > 20); n = np.bincount(l.ravel()); n[0] = 0; v[..., 3] *= l == n.argmax(); x, y = (q * ti for q in b["xoay"]); r = np.radians(do); m = np.array([[np.cos(r), np.sin(r)], [-np.sin(r), np.cos(r)]]) / tl; e = np.array(g) * ti - m @ np.array([x, y])
            ra.append((b, np.asarray(Image.fromarray(v.round().clip(0, 255).astype("uint8")).convert("RGBa").transform((W, H), Image.AFFINE, (*m[0], e[0], *m[1], e[1]), Image.BICUBIC).convert("RGBA"), "f4"))); continue
        a = a.astype("f4"); that = (np.abs(a[..., :3] - goc[..., :3]).max(2) < 3) & (a[..., 3] > 8) & (goc[..., 3] > 8); gan = nd.binary_dilation(that, iterations=2) & (a[..., 3] < 128) & (goc[..., 3] < 250)      # viền mờ ngoài mép tranh đi theo hình lớn
        phu = np.where(that, np.clip(a[..., 3] / np.maximum(goc[..., 3], 1), 0, 1), np.where(gan, 1, 0)); w = phong((that | gan).astype("f4"))[..., None]; w = np.clip(w * 1.6 - .3, 0, 1); nho = np.dstack([phong(a[..., i] * a[..., 3] / 255) for i in range(3)] + [phong(a[..., 3])])
        al = lon[..., 3] * np.clip(phong(phu.astype("f4")) * 1.6 - .3, 0, 1); to = np.dstack([lon[..., i] * al / 255 for i in range(3)] + [al]); o = nho * (1 - w) + to * w; mem = 1
        if b.get("mem"): x, y = b["xoay"]; cy, cx = nd.center_of_mass(a[..., 3]); n = np.hypot(cx - x, cy - y); q = np.clip((((X - x) * (x - cx) + (Y - y) * (y - cy)) / n + 1) / b["mem"], 0, 1); mem = 1 - q * q * (3 - 2 * q)
        ra.append((b, np.dstack([np.clip(o[..., i] * 255 / np.maximum(o[..., 3], 1e-3), 0, 255) for i in range(3)] + [o[..., 3] * mem])))
    return ra


def xuat(ma):
    k = CON[ma]; bo, co = cat(k); x0, y0, w = k.get("dat", (0, 0, co[0])); rong_goc = co[0] - k.get("them", (0, 0))[0]; mat = k.get("mat", MAT_DO); tl = mat / k.get("matCu", mat if "khung" in k else 216); ti = w * tl / rong_goc  # px bộ phận trên px tranh
    if k.get("cao"): bo = len_cao(k, bo, co, ti)
    trong_khung = lambda p: [round(p[0] * ti + x0 * tl, 2), round(p[1] * ti + y0 * tl, 2)]
    vien = k.get("vien"); le = 1 + int(np.ceil(vien[1] * tl)) + 1 if vien else 1; manh = []
    tc = 1 if k.get("cao") else ti      # hình lớn đã ở đúng cỡ xuất
    for b, a in bo:
        im = Image.fromarray(a.round().astype("uint8"), "RGBA"); g = im.getbbox(); bx = [g[0], g[1], g[2], g[3]] if "lap" in b else [int(np.floor(g[0] * tc)) - le, int(np.floor(g[1] * tc)) - le, int(np.ceil(g[2] * tc)) + le, int(np.ceil(g[3] * tc)) + le]; W, H = bx[2] - bx[0], bx[3] - bx[1]
        nho = im.convert("RGBa").transform((W * 4, H * 4), Image.AFFINE, (1 / tc / 4, 0, bx[0] / tc, 0, 1 / tc / 4, bx[1] / tc), Image.BICUBIC).resize((W, H), Image.BOX).convert("RGBA"); manh.append((b, nho, bx))
    x = y = h = 0; rong = {"DL-G01": 256, "DL-G05": 960, "BS-1-p2": 1024}.get(ma, 512); cho = {}
    for b, im, _ in sorted(manh, key=lambda t: -t[1].height):
        if x + im.width > rong: x, y, h = 0, y + h + 2, 0
        cho[b["ten"]] = (x, y); x += im.width + 2; h = max(h, im.height)
    to = Image.new("RGBA", (rong, (y + h + 3) // 4 * 4)); dong = []
    for z, (b, im, bx) in enumerate(manh):
        X, Y = cho[b["ten"]]; to.paste(im, (X, Y))
        dong.append(dict(ten=b["ten"], cha=b["cha"], o=[X, Y, im.width, im.height], dat=[round(bx[0] + x0 * tl, 2), round(bx[1] + y0 * tl, 2)], xoay=trong_khung(b["xoay"]), z=z, goc=list(b["goc"]), **({"truc": b["truc"]} if "truc" in b else {}), **({"an": True} if b.get("an") else {}), **({"lat": b.get("lat", [6, 8])} if "doan" in b else {}), **({"huong": b["huong"]} if "huong" in b else {}), **({"nghi": b["nghi"]} if "nghi" in b else {}), **({"doan": b["doan"]} if "doan" in b else {}), **({"buoc": im.width - DU} if "lap" in b else {})))
    khung = k["khung"] if "khung" in k else Image.open(RA.parent / k["cu"]).size; RA.mkdir(exist_ok=True); to.save(RA / f"{ma}.webp", quality=92, alpha_quality=100, method=6)
    du = dict(ma=ma, anh=f"sinh-vat/{ma}.webp", pxPerU=mat, khung=dict(w=round(khung[0] * tl), h=round(khung[1] * tl), neo=[round(v * tl, 2) for v in k["neo"]]), boPhan=dong)
    if vien:  # bóng đặc nở ra một chút, cùng chỗ với ảnh gom. Vẽ hết lớp này trước rồi mới vẽ bộ phận.
        v = Image.new("RGBA", to.size); mau = tuple(int(vien[0][q:q + 2], 16) for q in (1, 3, 5)); r = vien[1] * tl
        for b, im, _ in manh: a = np.asarray(im.getchannel("A"), float) / 255; n = np.clip(r + .5 - nd.distance_transform_edt(a < .5), 0, 1); h = np.zeros((*a.shape, 4)); h[..., :3] = mau; h[..., 3] = n * 255; v.paste(Image.fromarray(h.round().astype("uint8"), "RGBA"), cho[b["ten"]])
        v.save(RA / f"{ma}-vien.webp", quality=80, alpha_quality=100, method=6); du["vien"] = f"sinh-vat/{ma}-vien.webp"
    (RA / f"{ma}.json").write_text(json.dumps(du, ensure_ascii=False, indent=1).replace("\n    ", " ").replace("\n   ]", "]").replace("\n   }", " }") + "\n", "utf8"); json.loads((RA / f"{ma}.json").read_text("utf8"))
    for dang, g in THE.get(ma, {}).items():
        assert set(g) <= {b["ten"] for b in dong}; d2 = {**du, "ma": f"{ma}-{dang}", "boPhan": [{**b, **({"nghi": [round(x + y, 2) for x, y in zip(b["nghi"], g[b["ten"]])] if "doan" in b else g[b["ten"]]} if b["ten"] in g else {})} for b in dong]}
        (RA / f"{ma}-{dang}.json").write_text(json.dumps(d2, ensure_ascii=False, indent=1).replace("\n    ", " ").replace("\n   ]", "]").replace("\n   }", " }") + "\n", "utf8")
    print(ma, to.size, (RA / f"{ma}.webp").stat().st_size // 1024, "KB", len(dong), "bộ phận"); return du, to, bo, co


def uon(b, goc, nghi=True):
    """Chia dải thành lát rộng `buoc` px, trả [(cột trái, bề rộng, x, y, góc)] trong khung của bộ phận cha. goc: góc thêm của từng khúc.
    Góc tại s cộng dồn dần trong từng khúc và bằng đúng `huong` ở gốc, nên gốc dải luôn liền với bộ phận cha."""
    buoc, du = b.get("lat", (6, 8)); n = b["doan"]; x0 = b["xoay"][0] - b["dat"][0]; L = (b["o"][2] - x0) / n; g = [a + (c if nghi or "huong" in b else 0) for a, c in zip(goc or [0] * n, b.get("nghi", [0] * n))]; h0 = b.get("huong", 0)
    huong = lambda s: np.radians(h0 + sum(a * min(1, max(0, (s - i * L) / L)) for i, a in enumerate(g))); x, y = b["xoay"]; ra = []; q = x0; t0 = np.radians(h0)
    ra.append((0, x0 + du, x - x0 * np.cos(t0), y - x0 * np.sin(t0), t0))
    while q < b["o"][2]: t = huong(q - x0 + buoc / 2); ra.append((q, min(buoc + du, b["o"][2] - q), x, y, t)); x += buoc * np.cos(t); y += buoc * np.sin(t); q += buoc
    return ra


def rap(du, to, goc={}, hien=(), le=0, nghi=True, vien=True):
    """Ráp bằng đúng bảng JSON. goc: { tên: độ } hoặc { tên: (độ, co dọc theo trục cánh) }."""
    K = 4; ten = {b["ten"]: b for b in du["boPhan"]}; W, H = (du["khung"]["w"] + 2 * le) * K, (du["khung"]["h"] + 2 * le) * K; o = Image.new("RGBA", (W, H))
    def bien(b):
        q = goc.get(b["ten"], 0); q, sx, ex, ey = (*q, *(1, 0, 0)[len(q) - 1:]) if isinstance(q, tuple) else (q, 1, 0, 0); q += b.get("nghi", 0) if nghi and "doan" not in b else 0; r = np.radians(q); x, y = b["xoay"]
        k = np.radians(b.get("truc", 0)); quay = lambda g: np.array([[np.cos(g), -np.sin(g), 0], [np.sin(g), np.cos(g), 0], [0, 0, 1.]])
        m = np.array([[1, 0, x + ex], [0, 1, y + ey], [0, 0, 1.]]) @ quay(r) @ quay(k) @ np.diag([sx, 1, 1.]) @ quay(-k) @ np.array([[1, 0, -x], [0, 1, -y], [0, 0, 1.]])
        return (bien(ten[b["cha"]]) if b["cha"] else np.eye(3)) @ m
    lop = ([Image.open(RA.parent / du["vien"]).convert("RGBA")] if du.get("vien") and vien else []) + [to]
    for anh in lop:
        for b in sorted(du["boPhan"], key=lambda b: b["z"]):
            if b.get("an") and b["ten"] not in hien: continue
            X, Y, w, h = b["o"]
            if "doan" in b:
                M = np.array([[K, 0, le * K], [0, K, le * K], [0, 0, 1.]]) @ bien(ten[b["cha"]]); cy = b["xoay"][1] - b["dat"][1]
                for q, day, x, y, t in reversed(uon(b, goc.get(b["ten"]), nghi)):
                    q0 = int(q); im = anh.crop((X + q0, Y, X + q0 + int(np.ceil(day)), Y + h)); m = M @ np.array([[np.cos(t), -np.sin(t), x], [np.sin(t), np.cos(t), y], [0, 0, 1.]]) @ np.array([[1, 0, q0 - q], [0, 1, -cy], [0, 0, 1.]]); g = m[:2] @ np.array([[0, im.width, 0, im.width], [0, 0, h, h], [1, 1, 1, 1]]); ax, ay = np.maximum(np.floor(g.min(1)).astype(int) - 1, 0); bx, by = np.minimum(np.ceil(g.max(1)).astype(int) + 1, (W, H))
                    if bx <= ax or by <= ay: continue
                    n = np.linalg.inv(m) @ np.array([[1, 0, ax], [0, 1, ay], [0, 0, 1.]]); o.alpha_composite(im.convert("RGBa").transform((int(bx - ax), int(by - ay)), Image.AFFINE, (*n[0], *n[1]), Image.BICUBIC).convert("RGBA"), (int(ax), int(ay)))
                continue
            im = anh.crop((X, Y, X + w, Y + h)); m = np.array([[K, 0, le * K], [0, K, le * K], [0, 0, 1.]]) @ bien(b) @ np.array([[1, 0, b["dat"][0]], [0, 1, b["dat"][1]], [0, 0, 1.]]); n = np.linalg.inv(m)
            o.alpha_composite(im.convert("RGBa").transform((W, H), Image.AFFINE, (*n[0], *n[1]), Image.BICUBIC).convert("RGBA"))
    return o


def mong_tay():
    """Móng ở ngọn tay Đâm càng (BS-1-tay-mong): lấy c1Mong của tấm khớp phase 2, xoay nằm ngang, vòng kim loại rộng bằng ống tay 96 px. Tâm dọc của ảnh trùng tâm ống."""
    du = json.loads((RA / "BS-1-p2.json").read_text("utf8")); b = next(b for b in du["boPhan"] if b["ten"] == "c1Mong"); X, Y, w, h = b["o"]; im = Image.open(RA / "BS-1-p2.webp").convert("RGBA").crop((X, Y, X + w, Y + h)); jx, jy = b["xoay"][0] - b["dat"][0], b["xoay"][1] - b["dat"][1]; a = np.asarray(im)[..., 3] > 128; y, x = np.nonzero(a); i = np.hypot(x - jx, y - jy).argmax(); goc = np.arctan2(y[i] - jy, x[i] - jx) - np.radians(14); c, s = np.cos(goc), np.sin(goc); N = 300
    lay = lambda k: im.convert("RGBa").transform((N, N), Image.AFFINE, (c / k, -s / k, jx - (c * 60 - s * N / 2) / k, s / k, c / k, jy - (s * 60 + c * N / 2) / k), Image.BICUBIC).convert("RGBA"); q = np.asarray(lay(1))[..., 3] > 128; vong = max(q[:, x].sum() for x in range(40, 80)); o = lay(100 / vong); g = o.getbbox(); nua = max(N / 2 - g[1], g[3] - N / 2); o = o.crop((g[0], round(N / 2 - nua), g[2], round(N / 2 + nua))); o.save(RA / "BS-1-tay-mong.webp", quality=90, alpha_quality=100, method=6); print("móng", o.size, "vòng gốc", vong, "px", (RA / "BS-1-tay-mong.webp").stat().st_size // 1024, "KB")


if __name__ == "__main__":
    if sys.argv[1] == "mong": mong_tay(); sys.exit()
    if sys.argv[2:] == ["nho"]:      # tấm nhẹ cho bộ hình điện thoại, 60 px mỗi u, xuat_nho.py lấy thay bản của máy tính
        RA = C / "31-hinh-dien-thoai/thay/sinh-vat"; CON[sys.argv[1]].update(mat=60, cu=str(C / CON[sys.argv[1]]["tranh"])); RA.mkdir(parents=True, exist_ok=True); xuat(sys.argv[1]); sys.exit()
    ma = sys.argv[1]; du, to, bo, co = xuat(ma)
    if len(sys.argv) > 2:
        S = Path(sys.argv[2])
        for b, a in bo: Image.fromarray(a.round().astype("uint8"), "RGBA").save(S / f"bp-{b['ten']}.png")
        rap(du, to).save(S / "rap.png")
