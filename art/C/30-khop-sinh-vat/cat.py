"""GD-149: cắt hình sinh vật đã duyệt thành bộ phận có khớp, vẽ bù phần bị che, gom một ảnh và bảng khớp JSON cho game.
python -B -X utf8 cat.py DL-G01 [thư mục ảnh kiểm]  -> projects/game-moi/greybox-web/anh/sinh-vat/<mã>.webp, <mã>.json
Khai một con ở CON. Mọi điểm là px của tranh gốc. Bộ phận xếp từ sau ra trước.
 giu:  đa giác phần nhìn thấy, chỉ lấy px của tranh nằm trong đó mà không nằm trong bộ phận đứng trước.
 bu:   đa giác phần bị che cần vẽ bù, tô bằng màu kề bên. vien: các đường kẻ nét mực cho mép vừa vẽ bù.
 xoay: điểm khớp. cha: bộ phận cha. goc: khoảng xoay an toàn, độ.
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
D = Path(__file__).resolve().parent; C = D.parent; RA = C.parents[1] / "projects/game-moi/greybox-web/anh/sinh-vat"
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
            dict(ten="than", loai=XANH, cha=None, xoay=(515, 565), goc=(-20, 20),
                 giu=[(433, 508), (437, 494), (446, 483), (460, 477), (472, 469), (484, 463), (497, 456), (515, 451), (530, 449), (545, 449), (556, 451), (560, 458), (562, 470), (566, 479), (570, 489), (574, 499), (580, 508), (591, 515), (601, 520), (612, 530), (620, 539), (627, 550), (630, 562), (628, 576), (623, 590), (613, 602), (597, 613), (592, 622), (580, 629), (568, 631), (563, 637), (566, 658), (555, 673), (540, 684), (520, 690), (500, 685), (480, 673), (466, 656), (458, 641), (450, 641), (437, 635), (428, 623), (413, 615), (403, 599), (401, 592), (394, 582), (392, 568), (396, 554), (398, 545), (403, 530), (410, 518), (422, 509)],
                 # chỗ chân râu cắm vào lông: tô lại màu lông
                 bu=[(466, 480), (468, 472), (492, 460), (516, 451), (545, 451), (545, 480), (500, 492), (470, 492)], xoa=[[(464, 462), (494, 452), (496, 480), (468, 484)], [(514, 444), (544, 444), (546, 470), (518, 472)]],
                 vien=[[(460, 477), (472, 469), (484, 463), (497, 456), (515, 452), (530, 450), (545, 450), (556, 453)], [(556, 453), (562, 470), (570, 489), (580, 508), (601, 520), (620, 539), (628, 552), (629, 564)]]),
        ]),
}


def mat_na(co, da):
    im = Image.new("L", (co[0] * 2, co[1] * 2)); ImageDraw.Draw(im).polygon([(x * 2, y * 2) for x, y in da], fill=255); return np.asarray(im.resize(co, Image.BOX), float) / 255


def cat(k):
    goc = np.asarray(Image.open(C / k["tranh"]).convert("RGBA"), float); co = (goc.shape[1], goc.shape[0]); muc = np.array([int(k["muc"][i:i + 2], 16) for i in (1, 3, 5)], float)
    truoc = np.zeros(goc.shape[:2]); ra = []
    for b in reversed(k["boPhan"]):
        m = mat_na(co, b["giu"]) * (1 - truoc) if b["ten"] != "than" else mat_na(co, b["giu"])
        for x in b.get("xoa", []): m = m * (1 - mat_na(co, x))
        a = goc[..., 3] / 255 * m; rgb = goc[..., :3].copy()
        if b.get("loai"): a[b["loai"](rgb)] = 0  # màu của bộ phận đứng sau lọt vào đa giác
        thay = a.copy(); bu = mat_na(co, b["bu"]) > .5 if b.get("bu") else a > 2
        sach = nd.binary_erosion(a > .99, iterations=k["net"] + 1) & (np.abs(rgb - muc).max(2) > 90)  # chỉ lấy màu ở chỗ không dính nét mực
        i = nd.distance_transform_edt(~sach, return_distances=False, return_indices=True); to = nd.gaussian_filter(rgb[i[0], i[1]], (7, 7, 0))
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


def xuat(ma):
    k = CON[ma]; bo, co = cat(k); x0, y0, w = k["dat"]; tl = MAT_DO / 216; ti = w * tl / co[0]  # px bộ phận trên px tranh
    trong_khung = lambda p: [round(p[0] * ti + x0 * tl, 2), round(p[1] * ti + y0 * tl, 2)]
    manh = []
    for b, a in bo:
        im = Image.fromarray(a.round().astype("uint8"), "RGBA"); g = im.getbbox(); bx = [int(np.floor(g[0] * ti)) - 1, int(np.floor(g[1] * ti)) - 1, int(np.ceil(g[2] * ti)) + 1, int(np.ceil(g[3] * ti)) + 1]; W, H = bx[2] - bx[0], bx[3] - bx[1]
        nho = im.convert("RGBa").transform((W * 4, H * 4), Image.AFFINE, (1 / ti / 4, 0, bx[0] / ti, 0, 1 / ti / 4, bx[1] / ti), Image.BICUBIC).resize((W, H), Image.BOX).convert("RGBA"); manh.append((b, nho, bx))
    x = y = h = 0; rong = 256; cho = {}
    for b, im, _ in sorted(manh, key=lambda t: -t[1].height):
        if x + im.width > rong: x, y, h = 0, y + h + 2, 0
        cho[b["ten"]] = (x, y); x += im.width + 2; h = max(h, im.height)
    to = Image.new("RGBA", (rong, (y + h + 3) // 4 * 4)); dong = []
    for z, (b, im, bx) in enumerate(manh):
        X, Y = cho[b["ten"]]; to.paste(im, (X, Y))
        dong.append(dict(ten=b["ten"], cha=b["cha"], o=[X, Y, im.width, im.height], dat=[round(bx[0] + x0 * tl, 2), round(bx[1] + y0 * tl, 2)], xoay=trong_khung(b["xoay"]), z=z, goc=list(b["goc"])))
    khung = Image.open(RA.parent / k["cu"]); RA.mkdir(exist_ok=True); to.save(RA / f"{ma}.webp", quality=92, alpha_quality=100, method=6)
    du = dict(ma=ma, anh=f"sinh-vat/{ma}.webp", pxPerU=MAT_DO, khung=dict(w=round(khung.width * tl), h=round(khung.height * tl), neo=[v * tl for v in k["neo"]]), boPhan=dong)
    (RA / f"{ma}.json").write_text(json.dumps(du, ensure_ascii=False, indent=1).replace("\n    ", " ").replace("\n   ]", "]").replace("\n   }", " }") + "\n", "utf8"); json.loads((RA / f"{ma}.json").read_text("utf8"))
    print(ma, to.size, (RA / f"{ma}.webp").stat().st_size // 1024, "KB", len(dong), "bộ phận"); return du, to, bo, co


def rap(du, to, goc={}, co=1):
    """Ráp bằng đúng bảng JSON. goc: { tên: độ } hoặc { tên: (độ, co dọc theo trục cánh) }."""
    K = 4; ten = {b["ten"]: b for b in du["boPhan"]}; W, H = du["khung"]["w"] * K, du["khung"]["h"] * K; o = Image.new("RGBA", (W, H))
    def bien(b):
        q = goc.get(b["ten"], 0); q, sx = q if isinstance(q, tuple) else (q, 1); r = np.radians(q); x, y = b["xoay"]
        m = np.array([[1, 0, x], [0, 1, y], [0, 0, 1.]]) @ np.array([[np.cos(r) * sx, -np.sin(r), 0], [np.sin(r) * sx, np.cos(r), 0], [0, 0, 1]]) @ np.array([[1, 0, -x], [0, 1, -y], [0, 0, 1.]])
        return (bien(ten[b["cha"]]) if b["cha"] else np.eye(3)) @ m
    for b in sorted(du["boPhan"], key=lambda b: b["z"]):
        X, Y, w, h = b["o"]; im = to.crop((X, Y, X + w, Y + h)); m = np.diag([K, K, 1.]) @ bien(b) @ np.array([[1, 0, b["dat"][0]], [0, 1, b["dat"][1]], [0, 0, 1.]]); n = np.linalg.inv(m)
        o.alpha_composite(im.convert("RGBa").transform((W, H), Image.AFFINE, (*n[0], *n[1]), Image.BICUBIC).convert("RGBA"))
    return o


if __name__ == "__main__":
    ma = sys.argv[1]; du, to, bo, co = xuat(ma)
    if len(sys.argv) > 2:
        S = Path(sys.argv[2])
        for b, a in bo: Image.fromarray(a.round().astype("uint8"), "RGBA").save(S / f"bp-{b['ten']}.png")
        rap(du, to).save(S / "rap.png")
