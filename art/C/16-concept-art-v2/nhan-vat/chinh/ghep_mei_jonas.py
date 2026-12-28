"""Tờ bốn góc của Jonas, Mei (hai bộ đồ) và tờ so cỡ bốn nhân vật chính, cùng khuôn turnaround-viet-v3.
python -X utf8 -I ghep_mei_jonas.py <ảnh sinh ra> <JONAS|MEI> <trong|ngoài> <ra.png>
python -X utf8 -I ghep_mei_jonas.py bon <ra.png>"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage

O = Path(__file__).resolve().parent
sys.path.insert(0, str(O.parents[1] / "nguoi"))
from ghep_xoay import tach  # noqa: E402

NEN, CHU, XAM = (230, 230, 230), (28, 33, 66), (110, 112, 125)
MAU = {"VIỆT": (242, 107, 29), "NIAMH": (214, 48, 155), "JONAS": (20, 140, 168), "MEI": (138, 146, 10)}  # chữ Jonas, Mei đậm hơn màu slot để đọc được trên nền sáng
HAI_BO = {"JONAS": "jonas-hai-bo-v3-a.png", "MEI": "mei-hai-bo-v5.png"}
CAO = {"VIỆT": 1.12, "NIAMH": .94, "JONAS": .94, "MEI": .82}
font = lambda co, dam=True: ImageFont.truetype("C:/Windows/Fonts/" + ("segoeuib.ttf" if dam else "segoeui.ttf"), co)


def goc(p, hop=None, can=4):
    """Tách nền rồi cắt thành từng người, trái sang phải."""
    im = Image.open(p).convert("RGB")
    im = tach(im.crop(hop) if hop else im)
    a = np.asarray(im.getchannel("A")) > 60
    lab, n = ndimage.label(ndimage.binary_dilation(a, iterations=4))
    co = ndimage.sum(a, lab, range(1, n + 1))
    lon = sorted((i + 1 for i in range(n) if co[i] > co.max() * .3), key=lambda i: ndimage.find_objects(lab)[i - 1][1].start)
    assert len(lon) == can, f"tách được {len(lon)} người, cần {can}"
    ra = []
    for i in lon:
        b = np.asarray(im).copy()
        b[lab != i] = 0
        b = Image.fromarray(b)
        ra.append(b.crop(b.getchannel("A").getbbox()))
    return ra


def dat(to, im, x, day):
    to.paste(im, (x - im.width // 2, day - im.height), im)


def den(im, cao):
    s = im.resize((round(im.width * cao / im.height), cao), Image.LANCZOS)
    r = Image.new("RGBA", s.size, CHU + (0,))
    r.putalpha(s.getchannel("A"))
    return r


def to_goc(nguon, ten, bo, ra):
    to = Image.new("RGB", (1920, 1080), NEN)
    d = ImageDraw.Draw(to)
    d.text((40, 38), ten, font=font(46), fill=MAU[ten])
    d.text((40, 110), f"Đồ {bo} trạm, cao {CAO[ten]:.2f} u".replace(".", ","), font=font(22), fill=CHU)
    ng = goc(nguon)
    h = min(558, round(min(370 * im.height / im.width for im in ng)))  # người quá to ngang thì thu cả hàng cho khỏi chạm nhau
    for y, t in ((739 - h, "Đỉnh đầu"), (740, "Đường chân")):
        d.line((150, y, 1890, y), fill=(205, 205, 210))
        d.text((40, y - 9), t, font=font(14, False), fill=XAM)
    d.text((40, 808), "Tô đen", font=font(21), fill=CHU)
    for x, t, im in zip((390, 790, 1190, 1590), ("Trước", "3/4", "Nghiêng", "Sau"), ng):
        dat(to, im.resize((round(im.width * h / im.height), h), Image.LANCZOS), x, 739)
        d.text((x, 752), t, font=font(23), fill=MAU[ten], anchor="ma")
        dat(to, den(im, 222), x, 1028)
    d.text((1892, 1052), "Ảnh AI, concept, chưa duyệt", font=font(13, False), fill=XAM, anchor="ra")
    to.save(ra)


def bon(ra):
    to = Image.new("RGB", (1920, 1080), NEN)
    d = ImageDraw.Draw(to)
    d.text((40, 30), "BỐN NHÂN VẬT CHÍNH", font=font(40), fill=CHU)
    hop = (150, 182, 1890, 739)  # vùng hình trong tờ bốn góc, bỏ vạch kẻ
    trong = {"VIỆT": goc(O / "turnaround-viet-v3.png", hop)[1], "NIAMH": goc(O / "turnaround-niamh-v3.png", hop)[1]}
    v, n = goc(O / "do-ngoai-hai-nguoi-chot-10.png", (150, 130, 1530, 985), 2)
    k = .97 * 560 / v.height  # Việt và Niamh đang bay, chân co, giữ nguyên tỉ lệ giữa hai người
    ngoai = {"VIỆT": (v, k * CAO["VIỆT"]), "NIAMH": (n, k)}
    for t in ("JONAS", "MEI"):
        tr, ng = goc(O / HAI_BO[t], None, 2)
        trong[t], ngoai[t] = tr, (ng, 560 * CAO[t] / tr.height)
    for b, (x0, nhan) in enumerate(((40, "Đồ trong trạm"), (920, "Đồ ngoài trạm"))):
        d.text((x0, 96), nhan, font=font(24), fill=CHU)
        for x, t in zip(((164, 452, 640, 772), (166, 467, 692, 876))[b], ("JONAS", "VIỆT", "NIAMH", "MEI")):
            im = trong[t] if b == 0 else ngoai[t][0]
            f = 560 * CAO[t] / im.height if b == 0 else ngoai[t][1]
            to_, nho = (im.resize((round(im.width * f * z), round(im.height * f * z)), Image.LANCZOS) for z in (.76, .3))
            dat(to, to_, x0 + x, 800)
            d.text((x0 + x, 812), t, font=font(22), fill=MAU[t], anchor="ma")
            dat(to, den(nho, nho.height), x0 + x, 1035)
    d.text((1892, 1052), "Ảnh AI, concept, Jonas và Mei chưa duyệt", font=font(13, False), fill=XAM, anchor="ra")
    to.save(ra)


bon(sys.argv[2]) if sys.argv[1] == "bon" else to_goc(*sys.argv[1:])
