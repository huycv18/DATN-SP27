# Đổi trang phục Noor sang cam, phụ kiện điểm trắng (mũ, găng, ủng). Giữ mặt, tóc và nền. Chạy: python doi-mau-trang-phuc-cam.py <nguồn> <đích>
# Vùng vẽ bằng elip và hộp theo lưới ảnh 768 x 1280. Mặt và tóc trong visor là elip loại khỏi vùng.
# Bảng ảnh không gian bên trái để xám, không phải trang phục.
# shortcut: vùng vẽ bằng tay theo lưới, sai mép chỗ tay và chân chồng lên nền. Kiểm bằng mặt nạ -mat-na.png.
import sys
import numpy as np
from PIL import Image
from scipy import ndimage

# Vải cam: lineart nâu đỏ, giữa cam đậm, chỉ vùng sáng nhất ngả cam nhạt và kem
CAM = [(0.0, (55, 14, 6)), (0.5, (150, 45, 12)), (0.8, (220, 88, 28)), (0.93, (244, 118, 46)), (0.97, (255, 170, 115)), (1.0, (255, 226, 200))]
# Phụ kiện trắng: lineart xám ấm, giữa trắng kem, sáng trắng
TRANG = [(0.0, (70, 32, 28)), (0.6, (205, 190, 184)), (0.9, (246, 242, 238)), (1.0, (255, 255, 255))]

ELIP_AO = [(330, 130, 118, 125), (600, 130, 115, 130), (650, 520, 80, 80),
           (645, 910, 115, 110), (645, 1135, 115, 125), (90, 80, 65, 70)]
HOP_AO = [(100, 240, 555, 1275), (550, 600, 645, 745), (660, 625, 760, 795),
          (545, 295, 645, 440), (680, 295, 760, 440), (25, 170, 150, 405)]
ELIP_MAT = [(332, 130, 78, 88), (600, 135, 60, 85), (650, 520, 52, 60), (645, 905, 55, 72),
            (645, 1135, 60, 75), (600, 685, 30, 35), (705, 675, 25, 30), (75, 225, 28, 28)]
HOP_NGOAI = [(0, 790, 180, 1260)]  # bảng ảnh không gian, không phải trang phục

# Phụ kiện trắng: mũ chính (phần trên y 250), găng hai bên, ủng hai chân
ELIP_TRANG = [(330, 130, 118, 125, 250)]  # x, y, rx, ry, y tối đa
# Găng, ủng, túi ngực, túi đùi, đai vai, đai thắt lưng. Hộp đặt tay theo lưới, đai chéo xấp xỉ bằng hộp (shortcut)
HOP_TRANG = [(125, 640, 190, 745), (470, 640, 525, 745), (235, 1130, 315, 1275), (365, 1130, 445, 1275),
             (238, 285, 308, 405), (348, 275, 418, 405),
             (188, 690, 236, 792), (418, 690, 470, 792),
             (215, 646, 445, 662),
             (238, 845, 308, 935), (362, 855, 435, 935)]  # băng gối hai bên
# Đai vai chéo vẽ bằng đoạn thẳng có độ dày, không dùng hộp để khỏi ăn vào thân áo
DOAN_TRANG = [(262, 430, 222, 600, 9), (378, 430, 425, 620, 9)]  # x0, y0, x1, y1, bán kính

def elip(Y, X, cx, cy, rx, ry):
    return ((X - cx) / rx) ** 2 + ((Y - cy) / ry) ** 2 <= 1.0

def hop(Y, X, x0, y0, x1, y1):
    return (X >= x0) & (X < x1) & (Y >= y0) & (Y < y1)

def doan(Y, X, x0, y0, x1, y1, r):
    dx, dy = x1 - x0, y1 - y0
    t = np.clip(((X - x0) * dx + (Y - y0) * dy) / (dx * dx + dy * dy), 0, 1)
    return (X - (x0 + t * dx)) ** 2 + (Y - (y0 + t * dy)) ** 2 <= r * r

def bang(gray, stops):
    xs = [s[0] for s in stops]
    return np.stack([np.interp(gray, xs, [c[k] for _, c in stops]) for k in range(3)], axis=-1)

def main(src, dst):
    gray = np.asarray(Image.open(src).convert('L'), dtype=np.float32) / 255.0
    H, W = gray.shape
    Y, X = np.mgrid[0:H, 0:W]

    mat = np.zeros((H, W), dtype=bool)
    for e in ELIP_MAT:
        mat |= elip(Y, X, *e)

    ao = np.zeros((H, W), dtype=bool)
    for e in ELIP_AO:
        ao |= elip(Y, X, *e)
    for h in HOP_AO:
        ao |= hop(Y, X, *h)
    for h in HOP_NGOAI:
        ao &= ~hop(Y, X, *h)
    ao &= ~mat

    # Nền trắng nối với mép ảnh giữ trắng, không tô thành hộp cam
    lab, _ = ndimage.label(gray > 0.985)
    bien = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
    ao &= ~np.isin(lab, bien[bien != 0])
    ao = ndimage.binary_opening(ao, structure=np.ones((3, 3)))
    ao = ndimage.binary_erosion(ao)

    tr = np.zeros((H, W), dtype=bool)
    for cx, cy, rx, ry, ymax in ELIP_TRANG:
        tr |= elip(Y, X, cx, cy, rx, ry) & (Y < ymax)
    for h in HOP_TRANG:
        tr |= hop(Y, X, *h)
    for d in DOAN_TRANG:
        tr |= doan(Y, X, *d)
    tr &= ~mat
    tr &= ao | (ndimage.binary_dilation(ao, iterations=6))
    ao &= ~tr

    gm = ndimage.median_filter(gray, size=3)  # lọc nhiễu sọc xám của sketch, chỉ áp cho trang phục
    out = np.stack([gray * 255] * 3, axis=-1)
    out = np.where(ao[..., None], bang(gm, CAM), out)
    out = np.where(tr[..., None], bang(gm, TRANG), out)
    Image.fromarray(out.round().astype(np.uint8)).save(dst)
    mat_na = (ao | tr).astype(np.uint8) * 255
    Image.fromarray(mat_na).save(dst.replace('.png', '-mat-na.png'))
    print('ghi', dst, 'pixel cam', int(ao.sum()), 'pixel trang', int(tr.sum()), 'tren', gray.size)

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
