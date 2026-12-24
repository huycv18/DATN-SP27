"""Tờ ba mức thương tích trên dáng bản 2 đã duyệt. Vết nứt dùng lại của trang-thai/muc_thuong_tich.py, chừa mắt.
python -X utf8 thuong_tich.py -> muc-thuong-tich.png"""
import ast

import numpy as np
from PIL import Image, ImageChops, ImageDraw
from scipy.ndimage import distance_transform_edt

import trang_thai as T

C, G, TT, f, MUC, MO, NEN, PX = T.C, T.G, T.TT, T.f, T.MUC, T.MO, T.NEN, T.PX

# chỉ lấy các hàm và bảng DAU, không chạy phần vẽ tờ cũ
cay = ast.parse((G / "trang-thai/muc_thuong_tich.py").read_text(encoding="utf8"))
cay.body = [n for n in cay.body if isinstance(n, ast.FunctionDef) or (isinstance(n, ast.Assign) and getattr(n.targets[0], "id", "") == "DAU")]
ns = dict(np=np, Image=Image, ImageChops=ImageChops, ImageDraw=ImageDraw, distance_transform_edt=distance_transform_edt)
exec(compile(cay, "muc_thuong_tich", "exec"), ns)
DAU, cho_nut, nut, xin = ns["DAU"], ns["cho_nut"], ns["nut"], ns["xin"]

LOAI = {  # tên: (dáng đã duyệt, hộp chừa lại theo px ảnh nguồn (mắt, đốm cánh), độ đậm nét nứt)
    "DRIFTMOTH": ("driftmoth-thuong", [(874, 172, 1109, 405), (119, 369, 289, 544)], .65),
    "SKITTER RAY": ("skitter-ray-thuong", [(190, 890, 405, 980)], 1),
    "STING KRILL": ("sting-krill-thuong", [(315, 448, 490, 525)], .65),
    "ARC EEL": ("arc-eel-thuong", [(135, 320, 290, 420)], 1),
}


def hinh(ten, im, muc, z, hops, dam):
    """im: hình đã co, z: px hình cho mỗi px game, hops: hộp chừa lại cùng cỡ với im."""
    if muc == 0:
        return im
    r, n2, n3 = DAU[ten]
    nen = xin(im) if muc == 2 else im
    cam = im.copy()
    d = ImageDraw.Draw(cam)
    le = r * z * .45
    for x0, y0, x1, y1 in hops:
        d.rectangle((x0 - le, y0 - le, x1 + le, y1 + le), fill=(0, 0, 0, 0))
    out = nut(nen, cho_nut(cam, r * z, (n2, n3)[muc - 1]), r, z, dam)
    for h in hops:
        h = tuple(round(v) for v in h)
        out.paste(nen.crop(h), h[:2])
        assert np.array_equal(np.array(out.crop(h)), np.array(nen.crop(h))), ("nứt đè mắt", ten)
    return out


to = Image.new("RGBA", (1920, 1080), NEN)
d = ImageDraw.Draw(to)
d.text((40, 18), "BA MỨC THƯƠNG TÍCH", font=f(38, True), fill=MUC)
d.text((40, 70), "Người chơi nhìn vết nứt để đoán số sao trước khi bắt. Mức đổi đúng lúc HP xuống dưới 70% và dưới 30%.", font=f(20), fill=MO)
d.text((1880, 32), "Ảnh AI, concept, chưa duyệt", font=f(18, True), fill="#B4471A", anchor="ra")
X, R, Cao, Y = 236, 411, 306, 122
nen = T.nen_hai()[1]
MUC3 = (("Lành", "Từ 70% HP trở lên", "Bắt lúc này: 3 sao", "Không có vết nứt"),
        ("Rạn", "Từ 30% đến dưới 70%", "Bắt lúc này: 2 sao", "Vài dấu nứt, màu giữ nguyên"),
        ("Nứt vỡ", "Dưới 30% HP", "Bắt lúc này: 1 sao", "Nứt khắp thân, thân xỉn"))
for i, ten in enumerate(LOAI):
    d.text((X + R * (i + .5), 104), ten.title(), font=f(22, True), fill=MUC, anchor="ma")
for m, (a, b, c, e) in enumerate(MUC3):
    y = Y + 14 + Cao * m
    d.text((40, y + 34), a, font=f(26, True), fill=MUC)
    d.text((40, y + 72), b, font=f(17), fill=MUC)
    d.text((40, y + 96), c, font=f(17), fill=MUC)
    d.text((40, y + 124), e, font=f(14), fill=MO)
    d.text((40, y + 222), "Cỡ thật, 108 px mỗi u", font=f(17), fill=MO)
    for i, (ten, (dang, hops, dam)) in enumerate(LOAI.items()):
        im, k, _ = T.cu(dang)
        cx = X + R * (i + .5)
        for that in (False, True):
            z = 1 if that else min(330 / (im.width * k), 158 / (im.height * k))
            nho = TT.co(im, k * z)
            ti = nho.width / im.width
            p = hinh(ten, nho, m, z, [[v * ti for v in h] for h in hops], dam)
            if that:
                s = nen.crop((i * 300, 0, i * 300 + R - 12, 114))
                q = T.V.co_vien(p, max(p.size)) if ten == "STING KRILL" else p
                s.alpha_composite(q, ((s.width - q.width) // 2, (s.height - q.height) // 2))
                to.alpha_composite(s, (round(X + R * i + 6), y + 176))
            else:
                to.alpha_composite(p, (round(cx - p.width / 2), round(y + 92 - p.height / 2)))
    if m:
        d.line((40, y - 6, 1880, y - 6), fill="#CFCCC6", width=2)
d.text((40, 1050), "Một dấu nứt dùng chung cho cả bốn loài, vẽ bằng code: lõi chàm, mép sáng, chừa mắt và đốm cánh. Không máu, không dùng màu báo đòn.", font=f(17), fill=MO)
to.convert("RGB").save(C / "muc-thuong-tich.png")
print("muc-thuong-tich.png")
