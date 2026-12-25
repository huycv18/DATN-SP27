"""ART-69 bậc 1: cắt bảy món Lead chốt ra bay-mon/<mã>.png (nền trong, kèm mốc trong moc.json), sửa Stasis, dựng đĩa cưa đủ hình và kim rời.
python -B -X utf8 cat_bay.py"""
import json
import math

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd

import khoi_d
import khoi_e
from to_ba_huong import H, tach

RA = H / "bay-mon"
MA = {"TOL-603": "rifle", "TOL-602": "stasis", "TOL-606": "cutter-a", "TOL-601": "tether-a", "TOL-605": "thermal-a", "TOL-604": "drill", "TOL-401": "kich"}
TRUOC = {**{m: khoi_e.TRUOC[khoi_e.MON[m][0]] for m in khoi_e.MON if m != "kim"}, "drill": (-198, 165)}
LE = 60
GOC = {"kich": 0}
SO_RANG = 16


def quay(x, y, goc=14):
    c, s = math.cos(math.radians(goc)), math.sin(math.radians(goc))
    return x * c + y * s, -x * s + y * c


def dat(im, x, y, kho):
    o = Image.new("RGBA", kho)
    o.paste(im, (round(x), round(y)))
    return o


def lay(im, P, S=4):
    """Phần ảnh trong đa giác, mép mịn."""
    m = Image.new("L", (im.width * S, im.height * S))
    ImageDraw.Draw(m).polygon([(x * S, y * S) for x, y in P], fill=255)
    a = np.array(im)
    a[..., 3] = a[..., 3] * (np.asarray(m.resize(im.size, Image.BOX)) / 255.)
    return Image.fromarray(a)


def sua_stasis(im, g, kim):
    """Thu bình khí còn hai phần ba cho lộ nòng. im: tranh súng, g: góc của tranh trên ảnh GPT (để dùng tọa độ đọc trên ảnh GPT)."""
    p = lambda *q: [(x - g[0], y - g[1]) for x, y in q]
    than = lay(im, p((520, 690), (523, 640), (560, 600), (640, 560), (1000, 520), (1000, 760), (700, 840), (558, 840), (546, 824), (534, 786), (521, 804), (512, 808), (504, 804), (503, 793), (519, 772), (519, 752), (512, 735)))
    # nòng: xoay cho nằm ngang, lấy đoạn sạch rồi lát gương cho dài ra
    goc = 14.2
    xo = im.rotate(-goc, Image.BICUBIC, center=p((484, 707))[0], translate=(0, 0))
    cx, cy = p((484, 707))[0]
    o = xo.crop((round(cx - 32), round(cy - 24), round(cx + 34), round(cy + 24)))
    day = Image.new("RGBA", (o.width * 4, o.height))
    for i in range(4):
        day.paste(o if i % 2 else o.transpose(Image.FLIP_LEFT_RIGHT), (i * o.width, 0))
    nong = Image.new("RGBA", im.size)
    nong.paste(day, (round(cx + 50 - day.width), round(cy - 24)))
    # đầu nòng: cắt thẳng ngay sau thân kim rồi lắp vòng miệng, vẽ to 4 lần cho mịn
    dau = round(cx - (cx - 172) / math.cos(math.radians(goc)))
    nong.paste((0, 0, 0, 0), (0, 0, dau, im.height))
    v = Image.new("RGBA", (22 * 4, 56 * 4))
    d = ImageDraw.Draw(v)
    d.rounded_rectangle((0, 0, 87, 223), 24, fill=(36, 40, 76))
    for y in range(12, 212):  # sáng trên tối dưới như thân nòng
        t = (y - 12) / 200
        d.line((12 + max(0, 12 - min(y - 12, 211 - y)), y, 75 - max(0, 12 - min(y - 12, 211 - y)), y), fill=tuple(round(a + (b - a) * t) for a, b in ((206, 128), (212, 142), (226, 182))))
    nong.alpha_composite(v.resize((22, 56), Image.LANCZOS), (dau - 6, round(cy - 28)))
    nong = nong.rotate(goc, Image.BICUBIC, center=(cx, cy))
    # bình khí và hai đai, thu quanh chỗ ống dẫn bám
    binh = lay(im, p((262, 850), (268, 800), (318, 772), (318, 757), (346, 753), (358, 757), (400, 744), (406, 736), (432, 731), (444, 737), (452, 745), (490, 760), (508, 777), (521, 799), (530, 825), (535, 850), (520, 900), (488, 930), (484, 940), (456, 946), (396, 955), (394, 964), (366, 966), (360, 958), (300, 930), (288, 912), (262, 920), (244, 876)))
    # ống dẫn đè lên bình: lấp bằng màu bình ngay cạnh, viền vẽ lại ở dưới
    m = np.asarray(lay(Image.new("RGBA", im.size, (0, 0, 0, 255)), p((492, 764), (512, 770), (540, 800), (540, 822), (500, 822), (494, 806))))[..., 3] > 128
    q = np.array(binh)
    xau = m & (q[..., :3].max(2) < 175)
    xau = nd.binary_dilation(xau, iterations=2) & (q[..., 3] > 0)
    i = nd.distance_transform_edt(xau | (q[..., 3] < 200), return_distances=False, return_indices=True)
    q[..., :3][xau] = q[..., :3][i[0], i[1]][xau]
    binh = Image.fromarray(q)
    k = .67
    a, b = p((513, 795))[0]
    nho = binh.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    vien = np.array(nho)
    d = nd.binary_dilation(nd.binary_closing(vien[..., 3] > 128, iterations=6), iterations=2)
    q = np.zeros_like(vien)
    q[..., :3], q[..., 3] = (36, 40, 76), nd.gaussian_filter(d.astype(float), .7) * 255
    nho_ = Image.alpha_composite(Image.fromarray(q), nho)  # bù nét viền vì thu nhỏ làm nét mảnh đi
    binh = dat(nho_, a - a * k - 6, b - b * k - 21, im.size)
    # kim rời thay kim cũ, mũi kim đặt đúng chỗ cũ
    kk = .54
    kn = kim.resize((round(kim.width * kk), round(kim.height * kk)), Image.LANCZOS)
    x, y = p((156, 790))[0]
    ay = np.asarray(kn)[..., 3]
    mui = np.flatnonzero(ay[:, 3] > 60).mean()
    kn = dat(kn, x, y - mui, im.size)
    to = Image.new("RGBA", im.size)
    for l in (binh, nong, kn, than):
        to.alpha_composite(l)
    return to, dict(nong=nong, binh=binh, kim=kn, than=than)


def va_rifle(im, goc=(201, 30)):
    """tach() coi thép sáng là nền xám nên ăn mất hai mảng của Rifle: loa ống ngắm và mép trên nòng. Lấy lại từ tranh GPT. goc: góc món trên tờ."""
    a = np.array(im)
    g = np.asarray(Image.open(H / "gen/e2-v1-1.png").convert("RGB"))[goc[1]:goc[1] + im.height, goc[0]:goc[0] + im.width]
    assert np.abs(g.astype(int) - a[..., :3])[a[..., 3] > 250].mean() < 1, "tranh cắt lệch tờ gốc"
    phu = np.zeros(a.shape[:2])
    for P in ([(400, 118), (400, 102), (404, 94), (411, 88), (420, 85), (440, 86.3), (460, 88.1), (480, 90), (500, 92), (520, 94.1), (527, 98), (531, 104), (540, 122), (545, 165), (420, 165)],
              [(100, 376), (104, 371.5), (120, 367.5), (140, 363), (160, 358.5), (173, 355), (176, 360), (178, 368), (160, 372), (130, 380), (112, 386)]):
        phu = np.maximum(phu, np.asarray(lay(Image.new("RGBA", im.size, (0, 0, 0, 255)), P))[..., 3])
    m = phu > a[..., 3]
    a[m] = np.dstack([g, phu])[m]
    return Image.fromarray(a)


def dia_cua(im, tam, r):
    """Đĩa cưa đủ hình, kể cả phần dưới tấm chắn và cánh tay: chỗ khuất lấy từ chỗ thấy được xoay quanh tâm, đĩa có SO_RANG răng."""
    a = np.asarray(im).astype(np.float32)
    n = 2 * r + 12
    Y, X = np.mgrid[:n, :n] - (n - 1) / 2
    R_ = np.hypot(X, Y)
    ra, tong = np.zeros((n, n, 4), np.float32), np.zeros((n, n), np.float32)
    for b in range(0, SO_RANG, 4):  # mỗi lượt lấy cung dưới, mép hai bên hòa dần vào lượt kế
        t = np.radians(b * 360 / SO_RANG)
        x, y = X * np.cos(t) - Y * np.sin(t), X * np.sin(t) + Y * np.cos(t)
        lech = np.abs((np.degrees(np.arctan2(y, x)) - 97 + 180) % 360 - 180)
        w = np.clip((720 / SO_RANG + 4 - lech) / 8, 0, 1)
        k = w > 0
        for i in range(4):
            ra[..., i][k] += w[k] * nd.map_coordinates(a[..., i], [(y + tam[1])[k], (x + tam[0])[k]], order=1)
        tong += w
    ra /= np.maximum(tong, 1e-6)[..., None]
    # ruột đĩa: vòng thép đậm và chốt, vẽ trơn
    q = Image.fromarray(np.uint8(np.clip(ra, 0, 255)))
    S = 4
    v = Image.new("RGBA", (n * S, n * S))
    d = ImageDraw.Draw(v)
    c = n * S / 2
    for rr, mau in ((46, (36, 40, 76, 255)), (42, (96, 104, 140, 255)), (26, (36, 40, 76, 255)), (22, (150, 160, 190, 255))):
        d.ellipse((c - rr * S, c - rr * S, c + rr * S, c + rr * S), fill=mau)
    q.alpha_composite(v.resize((n, n), Image.LANCZOS))
    return q


if __name__ == "__main__":
    RA.mkdir(exist_ok=True)
    ds = {}
    for n, t in (("1", "e1-v1-1"), ("2", "e2-v1-1")):
        ds |= tach(t, khoi_e.KHO[n], khoi_e.ve, khoi_e.K[n])
        # góc của từng món trên ảnh GPT
    cu = tach("d1-v1-1", khoi_d.KHO, lambda m, k, **kw: khoi_d.ve("1", m, k, **kw), khoi_d.K)
    ds |= {m: cu[m] for m in ("drill", "kich")}
    moc = {}
    for ma, m in MA.items():
        im, nam, u, trung = ds[m]
        if m == "rifle":
            im = va_rifle(im)
        if m == "stasis":
            px = khoi_e.KHO["2"]["stasis"]
            bong, (gx, gy) = khoi_e.ve("stasis", khoi_e.K["2"], den=True)
            g = (px[0] - bong.width // 2 + gx - nam[0], px[1] - bong.height // 2 + gy - nam[1])
            im, lop = sua_stasis(im, g, ds["kim"][0])
            for t, l in lop.items():
                dat(l, LE, LE, (im.width + 2 * LE, im.height + 2 * LE)).save(RA / f"{ma}-{t}.png")
        o = dat(im, LE, LE, (im.width + 2 * LE, im.height + 2 * LE))
        o.save(RA / f"{ma}.png")
        b = o.getbbox(alpha_only=True)
        nam = (nam[0] + LE, nam[1] + LE)
        goc = GOC.get(m, 14)
        tr = [nam[i] + quay(*TRUOC[m], goc)[i] * u / 1000 for i in (0, 1)] if m in TRUOC else None
        moc[ma] = dict(mon=m, px_u=round(u, 2), nam_sau=[round(v, 1) for v in nam], nam_truoc=tr and [round(v, 1) for v in tr], hop=b, dai_u=round((b[2] - b[0]) / u, 2), cao_u=round((b[3] - b[1]) / u, 2))
        print(ma, m, o.size, moc[ma])
    k = ds["kim"][0]
    dat(k, LE, LE, (k.width + 2 * LE, k.height + 2 * LE)).save(RA / "TOL-602-kim-roi.png")
    c = Image.open(RA / "TOL-606.png")
    n, u = moc["TOL-606"]["nam_sau"], moc["TOL-606"]["px_u"]
    x, y = quay(-490, -70)
    tam = (n[0] + x * u / 1000 + 2, n[1] + y * u / 1000 - 2)  # nắn theo răng thật trên tranh
    moc["TOL-606"]["tam_dia"] = [round(v, 1) for v in tam]
    dia_cua(c, tam, 146).save(RA / "TOL-606-dia-cua.png")
    (RA / "moc.json").write_text(json.dumps(moc, ensure_ascii=False, indent=1), "utf8")
