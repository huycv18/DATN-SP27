"""Phòng C6 trống: gỡ Scrapmaw, lõi, ba neo, hai đoạn cáp và hòm khỏi tranh C6 đã duyệt.
Chỗ bị che lấp bằng đúng mảng sàn, vách ở cùng tọa độ trong tranh C5 và nửa đông C2 (cùng 52,25 px mỗi u, cùng lưới sàn 4 u), chỉnh màu theo phần C6 còn sạch."""
import sys
import numpy as np
from scipy.ndimage import binary_dilation, gaussian_filter
from PIL import Image, ImageDraw
from pathlib import Path
CIN = Path(__file__).resolve().parent.parent / "16-concept-art-v2/cinder-trong"; sys.path.insert(0, str(CIN))
import khung_c2 as k2                                                                                    # noqa: E402
import khung_c57 as k5                                                                                   # noqa: E402
import khung_c6_v2 as k                                                                                  # noqa: E402

K = 1672 / 1920; P6 = lambda x, z, h=0: (762.1 + (x - z) * .7071 * 52.25, 881.3 - ((x + z) * .5 + h * .7071) * 52.25)
XOA = [[(560, 235), (665, 235), (675, 320), (760, 355), (800, 310), (870, 295), (930, 325), (1070, 245), (1078, 190), (1172, 232), (1172, 345), (1050, 450), (1020, 560), (1070, 590), (1130, 640), (1062, 716), (990, 660), (880, 645), (760, 630), (690, 560), (680, 440), (600, 395), (560, 390)],      # Scrapmaw, xúc tu, neo, bóng
       [(505, 380), (560, 380), (605, 450), (590, 520), (560, 555), (505, 555), (505, 510), (530, 480)], [(1080, 480), (1165, 480), (1170, 530), (1150, 560), (1160, 625), (1100, 625), (1080, 580)],      # hai đoạn cáp
       [P6(5.4, 12), P6(5.4, 12, 2.4), P6(7, 12, 2.4), P6(7, 12)],
       [(1165, 420), (1270, 352), (1360, 395), (1360, 470), (1235, 545), (1165, 510)]]                                                                                                  # hòm


def da(co, *q): m = Image.new("L", co); [ImageDraw.Draw(m).polygon(p, fill=255) for p in q]; return np.asarray(m) > 0


# phòng C3 cùng cỡ 16 x 12 u và cùng chỗ đặt trên tranh với C6: hai buồng và quầng sáng, hòm cũ. Giữ bệ nhật ký và khung cửa nam
XOA3 = [[(870, 690), (780, 660), (740, 590), (760, 500), (860, 470), (960, 470), (1025, 480), (1020, 420), (1080, 400), (1170, 410), (1230, 440), (1230, 520), (1150, 580), (1060, 600), (1060, 660), (980, 700), (900, 700)], [(685, 270), (725, 245), (780, 270), (820, 300), (820, 345), (740, 360), (685, 330)]]
SAN3 = [(.8, .3), (15.6, .3), (15.6, 2.4), (14.6, 3.2), (14.6, 9.4), (15.6, 9.8), (15.6, 11.8), (4.4, 11.8), (4.4, 11), (.8, 11)]
GIU3 = [[(570, 520), (590, 490), (650, 480), (665, 530), (700, 545), (690, 575), (630, 605), (570, 580)], [(814, 828), (814, 764), (824, 755), (956, 662), (984, 680), (989, 692), (989, 765), (968, 780), (843, 868)]]


def nguon(ten, goc, x0, z0):
    """Tranh phòng khác dời sang chỗ của C6: điểm (x0 + x, z0 + z) trên map trùng điểm (x, z) trong phòng C6."""
    goc(); u, v = (c * K for c in k.ch(x0, z0)); X, Y = P6(0, 0); im = Image.open(CIN / f"gen/{ten}.png").convert("RGB")
    return np.asarray(im.transform((1672, 941), Image.AFFINE, (1, 0, u - X, 0, 1, v - Y), Image.BICUBIC, fillcolor=(0, 0, 0))).astype(float)


SAN6 = [(1.2, .3), (15.9, .3), (15.9, 11.75), (5.2, 11.75), (5.2, 9.6), (1.2, 9.6)]                       # thay cả sàn để lưới liền một mạch, chừa dải sát cửa D2 và bàn máy ở góc tây bắc


def trong(ten="c6-v2-a-1", xoa=XOA, san=SAN6, giu=(), vach_nam=True):
    """xoa: vật phải gỡ, đa giác trên tranh gốc. san: vùng sàn thay hẳn, theo u trong phòng. giu: vật nằm trong vùng đó mà phải giữ."""
    im = Image.open(CIN / f"gen/{ten}.png").convert("RGB"); co = im.size; a = np.asarray(im).astype(float); xoa = da(co, *xoa)
    c5, c2 = nguon("c5-a-1", lambda: k5.dat("c5"), 24, 12), nguon("c2-dong-a-1", lambda: k2.dat("dong"), 24, 0)
    phong = da(co, [P6(0, 0), P6(16, 0), P6(16, 0, 2.4), P6(16, 12, 2.4), P6(0, 12, 2.4), P6(0, 12)]); sach = phong & ~binary_dilation(xoa, iterations=6)
    # vách và sàn sát vách bắc, đông lấy ở C5. Giữa phòng và phía nam lấy ở C2, vì chỗ đó của C5 là cửa D1
    gan = da(co, [P6(4, 12, 3), P6(4, 8.5), P6(12.5, 8.5), P6(12.5, 0), P6(17, 0), P6(17, 0, 3), P6(17, 13, 3)]).astype(float); w = gaussian_filter(gan, 10)[..., None]; s = c5 * w + c2 * (1 - w)
    d = a - s; tin = sach & (np.abs(gaussian_filter(d, (3, 3, 0))).max(2) < 45); n = gaussian_filter(tin.astype(float), 45) + 1e-4; s = s + np.stack([gaussian_filter(d[..., i] * tin, 45) / n for i in range(3)], 2)
    giu = da(co, *giu); san = da(co, [P6(*q) for q in san])
    m = gaussian_filter(((binary_dilation(xoa, iterations=4) | san) & ~giu).astype(float), 2.5)[..., None] * (1 - gaussian_filter(giu.astype(float), .7))[..., None]; o = a * (1 - m) + s * m
    # vách nam thấp: giữ bản vẽ, đoạn bị neo, cáp, hòm chạm vào thì chép đoạn sạch cách 4, 8, 10 u về phía tây
    nam = da(co, [P6(-1, 0, .56), P6(17, 0, .56), (1500, 941), (600, 941)]); o[nam] = a[nam]; tren = da(co, [P6(0, 12, 2.42), P6(16, 12, 2.42), P6(16, 0, 2.42), (1672, 0), (0, 0)]); o[tren] = a[tren]      # mép trên hai vách cao cũng giữ bản vẽ
    for q, x in () if not vach_nam else (([(996, 640), (1066, 590), (1130, 636), (1130, 660), (1064, 716), (996, 664)], 4), ([P6(9.7, 0, .7), P6(12.9, 0, .7), P6(12.9, 0, .4), P6(9.7, 0, .4)], 8), ([P6(12.9, 0, .7), P6(15.7, 0, .7), P6(15.7, 0, .4), P6(12.9, 0, .4)], 10)):
        w = gaussian_filter((da(co, q) & (nam | (x > 4))).astype(float), 1)[..., None]; o = o * (1 - w) + np.roll(o, (-round(x * .5 * 52.25), round(x * .7071 * 52.25)), (0, 1)) * w
    return Image.fromarray(o.clip(0, 255).astype("uint8"))


if __name__ == "__main__": trong().save(sys.argv[1])
