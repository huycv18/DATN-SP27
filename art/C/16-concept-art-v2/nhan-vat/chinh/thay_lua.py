"""Bỏ lửa cũ, đặt cùng một luồng lửa mẫu, cùng cỡ trên tờ bốn người, cho cả bốn nhân vật bay.
python -X utf8 -I thay_lua.py [TÊN ...]   ra bay-<tên>-v<bản>.png"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

O = Path(__file__).resolve().parent
CAO_LUA, RONG_LUA = 165, 104  # px trên tờ bốn người, 560 px cho 1 u
# tên: ảnh vào, vùng cắt, hệ số thu về tờ bốn người, góc lửa (độ, dương là ngả trái), miệng phụt, điểm mồi trong lỗ kín
NGUOI = {
    "viet": ("viet-niamh-ngoai-v1.png", (0, 0, 860, 1016), .642, 0, ((183, 513), (531, 515)), ()),
    "niamh": ("viet-niamh-ngoai-v1.png", (860, 0, 1593, 1016), .574, 0, ((182, 497), (404, 497)), ()),
    "jonas": ("gen/mj/jonas-bay-co-mau.png", None, .535, 21, ((232, 655), (870, 717)), ()),
    "mei": ("mei-bay-v5.png", None, .426, 20, ((412, 608), (750, 615)), ()),
}


def ra(ten):
    return O / f"bay-{ten}-v{ {'jonas': 2, 'mei': 4}.get(ten, 1)}.png"


def la_nen(im, moi):
    """Nền và lửa cũ: mọi điểm nối tới mép ảnh mà không cắt qua nét chàm đậm hay màu ngà của người."""
    a = np.asarray(im).astype(int)
    r, b, sang = a[..., 0], a[..., 2], a @ (.299, .587, .114)
    lab, _ = ndimage.label(((sang > 80) & (b >= r - 5)) | ((sang > 50) & (b - r > 55)))  # vế sau: viền lửa cũ xanh đậm
    so = {lab[y, x] for x, y in ((3, 3), (im.width - 4, 3), (3, im.height - 4), (im.width - 4, im.height - 4), *moi)} - {0}
    return np.isin(lab, list(so))


def luong_lua(cao, rong, goc):
    """Luồng lửa mẫu cắt từ hình Jonas, đã xoay. Trả ảnh và vị trí gốc lửa trong ảnh."""
    im = Image.open(O / "gen/mj/jonas-bay-3-mau.png").convert("RGB").crop((112, 484, 296, 822))
    a = np.asarray(im).astype(int)
    lab, _ = ndimage.label((a[..., 2] - a[..., 0] > 5) | (a.min(2) > 238))
    lua = ndimage.binary_fill_holes(lab == np.bincount(lab[lab > 0]).argmax())
    im.putalpha(Image.fromarray((lua * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(.6)))
    im = im.crop(im.getchannel("A").getbbox()).resize((round(rong), round(cao)), Image.LANCZOS)
    o = Image.new("RGBA", (im.height * 2, im.height * 2))  # tâm ảnh là gốc lửa nên xoay không lệch
    o.paste(im, (im.height - im.width // 2, im.height))
    return o.rotate(-goc, Image.BICUBIC)


def mieng_viet(im):
    """Niamh có miệng phụt bé quá so với lửa chung: thay bằng miệng phụt của Việt, nằm sau túi và đùi."""
    v = Image.open(O / NGUOI["viet"][0]).convert("RGB")
    m = Image.new("L", v.size)
    ImageDraw.Draw(m).polygon([(503, 471), (508, 466), (530, 463), (551, 466), (554, 480), (564, 507), (560, 514), (548, 514), (516, 519), (503, 515), (498, 508), (502, 485)], fill=255)
    hop = (496, 461, 567, 521)
    k = np.asarray(v).copy()
    k[k[..., 0].astype(int) - k[..., 2] > 45] = (46, 41, 82)  # chút cam của bình Việt dính ở mép
    v = Image.fromarray(k)
    v, m = v.crop(hop), m.crop(hop).filter(ImageFilter.GaussianBlur(.6))
    nen, giu = la_nen(im, ()), np.zeros((im.height, im.width), bool)
    for x, x0, x1 in ((182, 164, 197), (404, 385, 424)):  # tâm, và miệng cũ được phép đè
        duoc = nen.copy()
        duoc[448:480, x0:x1] = True
        lop, ml = im.copy(), Image.new("L", im.size)
        lop.paste(v, (x - 36, 448))
        ml.paste(m, (x - 36, 448))
        ml = np.where(duoc, np.asarray(ml), 0).astype("uint8")
        giu |= ml > 100
        im.paste(lop, (0, 0), Image.fromarray(ml))
    k, nguoi = np.asarray(im).copy(), ~la_nen(im, ()) | giu
    khe = ndimage.binary_closing(nguoi, iterations=3) & ~nguoi  # khe một hai điểm ảnh giữa miệng phụt và túi, đùi
    khe[:448], khe[497:] = False, False
    k[khe] = (46, 41, 82)
    im.paste(Image.fromarray(k))
    return giu | khe


def lam(ten):
    p, hop, f, goc, mieng, moi = NGUOI[ten]
    im = Image.open(O / p).convert("RGB")
    im = im.crop(hop) if hop else im
    giu = mieng_viet(im) if ten == "niamh" else False
    nen = la_nen(im, moi) & ~np.asarray(giu)
    if ten == "mei":  # bướm đêm treo đè lên lửa, giữ nguyên
        yy, xx = np.ogrid[:im.height, :im.width]
        nen &= ((xx - 711) / 30) ** 2 + ((yy - 655) / 28) ** 2 > 1
    mau = tuple(int(v) for v in np.median(np.asarray(im)[:40, :40].reshape(-1, 3), 0))  # nền của chính ảnh, để không lộ vệt lửa cũ
    duoi, phu = Image.new("RGB", im.size, mau), Image.new("L", im.size)
    lua = luong_lua(CAO_LUA / f, RONG_LUA / f, goc)
    for x, y in mieng:
        cho = (x - lua.width // 2, y - lua.height // 2 - 6)
        duoi.paste(lua, cho, lua)
        phu.paste(255, cho, lua.getchannel("A"))
    a = np.asarray(im).astype(int)
    cu = nen & (a[..., 2] - a[..., 0] > 9)  # lửa cũ ngả xanh, nền thì xám
    lab, n = ndimage.label(ndimage.binary_dilation(cu, iterations=3))
    co = ndimage.sum(cu, lab, range(1, n + 1))
    cu = ndimage.binary_fill_holes(np.isin(lab, [i + 1 for i in range(n) if co[i] > 400]))
    # vụn nét của viền lửa cũ
    lab, n = ndimage.label(~nen)
    co = ndimage.sum(~nen, lab, range(1, n + 1))
    nen |= np.isin(lab, [i + 1 for i in range(n) if co[i] < 150]) & cu
    # chỉ đụng vào chỗ lửa cũ và lửa mới, viền người ở nơi khác giữ nguyên từng điểm ảnh
    m = nen & (cu | (np.asarray(phu) > 0))
    im.paste(duoi, (0, 0), Image.fromarray((m * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(.6)))
    if ten == "niamh":  # chấm trắng sót ở khe giữa miệng phụt và túi
        k = np.asarray(im).copy()
        o = k[450:493, 193:203]
        o[o.min(-1) > 150] = (46, 41, 82)
        im = Image.fromarray(k)
    im.save(ra(ten))
    print(ten, im.size, "lửa trên tờ:", round(lua.height / 2 * f), "px")


if __name__ == "__main__":
    for t in sys.argv[1:] or NGUOI:
        lam(t)
