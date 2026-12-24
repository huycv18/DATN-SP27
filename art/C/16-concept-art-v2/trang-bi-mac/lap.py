"""Lắp mảnh lên bốn góc đã duyệt. lap(ai, góc, {"binh","suit","voi","tui"}, voi0=False để tắt luồng phụt bậc 0, vòi nhỏ thì liền với ba lô của đồ mới) -> RGBA. Tọa độ ở cho_gan.py."""
from functools import lru_cache
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageOps

from cho_gan import CHO, VUNG
from tach_manh import doi_slot, got_vien
from than import CAO, GOC, RONG, Y0, bon_goc, mat_na

HERE = Path(__file__).resolve().parent
TRUC = ("binh", "suit", "voi", "tui")
MAU = {"viet": (253, 133, 40), "niamh": (212, 96, 155)}  # trung vị màu slot trên hình mới (ART-64)
MUC = (28, 33, 66, 255)


@lru_cache(None)
def manh(ten, mau, w, h, lat, xoay):
    im = doi_slot(Image.open(HERE / "manh" / f"{ten}.png"), mau).resize((round(w), round(h)), Image.LANCZOS)
    im = ImageOps.mirror(im) if lat else im
    return im.rotate(xoay, Image.BICUBIC, expand=True) if xoay else im


@lru_cache(None)
def than(ai):
    return bon_goc(ai)


def cat(im, m):
    b = np.array(im)
    b[..., 3] = b[..., 3] * (np.asarray(m, float) / 255)
    return Image.fromarray(b)


def net(ds, x0, rong, mau=MUC):
    """Nét gấp khúc mềm mép."""
    m = Image.new("L", (RONG * 4, CAO * 4))
    ImageDraw.Draw(m).line([((x - x0) * 4, (y - Y0) * 4) for x, y in ds], fill=255, width=round(rong * 4), joint="curve")
    t = Image.new("RGBA", (RONG, CAO), mau)
    t.putalpha(m.resize((RONG, CAO), Image.BOX))
    return t


@lru_cache(None)
def bo_tui(ai, goc):
    """Người không có túi bậc 0: lấp vải đùi vào chỗ túi và dây, vẽ lại viền đùi."""
    im, v, x0 = than(ai)[goc].copy(), VUNG[ai][goc], GOC[goc]
    if "tui_cu" not in v:
        return im
    a = np.array(im)
    o = np.asarray(mat_na(v["tui_cu"], x0)) > 127
    yy, xx = np.mgrid[:CAO, :RONG]
    ngoai = np.zeros_like(o)
    if "vien_dui" in v:
        vx, vy = zip(*v["vien_dui"])
        bien = np.interp(yy + Y0, vy, vx) - x0
        ngoai = (xx > bien) if goc == "nghieng" else (xx < bien)
    y0, y1 = np.flatnonzero(o.any(1))[[0, -1]]
    mau = a[y0:y1 + 1][~o[y0:y1 + 1]].astype(int)
    vai = mau[(mau[:, 3] == 255) & (mau[:, :3].min(1) > 215) & (mau[:, 0] - mau[:, 2] > 8)]
    vai = vai[np.abs(vai - np.median(vai, 0)).max(1) < 5]  # chỉ lấy vải trơn, bỏ đốm sáng
    a[o & ~ngoai] = vai[np.random.default_rng(1).integers(len(vai), size=(o & ~ngoai).sum())]
    a[o & ngoai] = 0
    im = Image.fromarray(a.astype("uint8"))
    if "dai" in v:
        im.alpha_composite(net([(x, y + 2) for x, y in v["dai"]], x0, 4, (*MAU[ai], 255)))
        im.alpha_composite(net(v["dai"], x0, 1.3))
    if "vien_dui" in v:
        im.alpha_composite(net(v["vien_dui"], x0, 1.9))
    return im


def lap(ai, goc, deo=(), phut=True, voi0=True, chu=None):
    """chu: mảng nguyên CAO x RONG, nếu có thì ghi điểm ảnh nào thuộc mảnh nào (1-4 theo TRUC, 0 là người) để đo che khuất."""
    deo, x0, v, c = set(deo), GOC[goc], VUNG[ai][goc], CHO[ai][goc]
    assert deo <= set(TRUC), deo
    nguoi, to = than(ai)[goc], Image.new("RGBA", (RONG, CAO))
    sau = goc == "sau"
    nhac = 0 if "binh" in deo else CHO[ai]["nhac"]

    def ghi(t, ma):
        if chu is not None:
            chu[np.asarray(t)[..., 3] > 128] = ma

    def dat(o, che=None, dx=0, dy=0):
        ten, tx, y, w, h, lat, xoay = (*o, 0, 0)[:7]
        im = manh(ten, MAU[ai], w, h, bool(lat), xoay)
        t = Image.new("RGBA", to.size)
        t.paste(im, (round(tx + dx - im.width / 2 - x0), round(y + dy + h / 2 - im.height / 2 - Y0)))
        t = cat(t, che) if che else t
        to.alpha_composite(t)
        ghi(t, 1 + TRUC.index({"bin": "binh", "gia": "suit", "voi": "voi", "phu": "voi", "tui": "tui"}[ten[:3]]))

    def tren(ten, lo=()):
        t = cat(nguoi, mat_na(v[ten], x0, lo))
        to.alpha_composite(t)
        ghi(t, 0)

    def day():
        if "voi" in deo:
            if phut:
                dat(c["phut"], dy=-nhac)
            dat(c["voi"], dy=-nhac)
        elif "binh" in deo:
            if phut and voi0:
                dat(c["phut0b"])
            dat(c["voi0"])
        elif voi0 and phut:
            dat(c["phut0"])

    if not sau:
        if "binh" in deo:
            if "anten" in v:  # cần ăng ten nối dài xuống sau nắp bình
                (x, y), dai = v["anten"], 40
                to.alpha_composite(net([(x, y), (x, y + dai)], x0, 7))
                to.alpha_composite(net([(x, y), (x, y + dai)], x0, 4, (72, 80, 118, 255)))
            dat(c["binh"])
        day()
    goc_nguoi = bo_tui(ai, goc) if "tui" in deo else nguoi
    if "binh" in deo and "xoa" in v:
        goc_nguoi = cat(goc_nguoi, Image.eval(mat_na(v["xoa"], x0), lambda p: 255 - p))
    elif "voi" in deo and "voi_lien" in v:
        goc_nguoi = cat(goc_nguoi, Image.eval(mat_na(v["voi_lien"], x0), lambda p: 255 - p))
    to.alpha_composite(goc_nguoi)
    ghi(goc_nguoi, 0)
    if "suit" in deo:
        if not sau:
            dat(c["nguc"], mat_na(v["than"], x0))
            tren("hop")
            for o in v["ong"]:
                to.alpha_composite(cat(nguoi, net(o, x0, 11.5 if ai == "viet" else 7.5).getchannel("A")))
            for i, (o, vung) in enumerate(zip(c["dui"], v["dui"])):
                dat(o, mat_na([vung], x0), dx=c["ne"] if i == 0 and "tui" not in deo else 0)
            if "tui" not in deo:
                to.alpha_composite(got_vien(cat(nguoi, mat_na(v["tui_cu"], x0)), 9))
        for o in c["vai"]:
            dat(o)
    if "tui" in deo:
        dat(c["tui"])
    if not sau and deo & {"tui", "suit"}:
        tren("tay")
    if "binh" in deo:
        if sau:
            dat(c["binh"])
        if "den" in v:
            tren("den", v.get("lo", ()))
    if sau:
        day()
        if "tui" in deo:
            tren("tay")
    return to
