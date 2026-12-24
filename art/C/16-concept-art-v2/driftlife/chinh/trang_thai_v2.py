"""Tờ trạng thái bản 2: chết giữ nguyên thân, Skitter Ray đổi dáng tê liệt và bị bắt. Các dáng khác giữ như trang_thai.py.
python -X utf8 trang_thai_v2.py [loài ...] -> trang-thai-<loài>-v2.png, v2/<loài>-<trạng thái>-b2.png. Không ghi đè ảnh cũ."""
import sys

import numpy as np
from PIL import Image, ImageColor, ImageDraw
from scipy import ndimage

import trang_thai as T

C, TT, DL, MUC = T.C, T.TT, T.DL, T.MUC
T.luu = lambda loai, ten, st: st  # ảnh v2 đã có thì giữ nguyên
TIM_DIEN = T.TIM_DIEN


def xin(im, con=.5, sang=18):
    """Xỉn và nhạt đi, vẫn còn màu loài."""
    a = np.array(im).astype(float)
    L = a[..., :3] @ [.299, .587, .114]
    a[..., :3] = (a[..., :3] * con + L[..., None] * (1 - con)) * (1 - sang / 255) + sang
    return Image.fromarray(a.clip(0, 255).astype(np.uint8))


def chet_nguyen(than, k, ma, khay_px, ho=3):
    """Thân chết còn nguyên, khay mẫu SMP có viền nhặt ở dưới. Trả (hình đủ khay, chỉ thân)."""
    khay = Image.open(T.ICON / f"ic_{ma}.png").convert("RGBA")
    khay = khay.crop(khay.getbbox())
    khay = TT.vien(DL.co(khay, khay_px / k), max(2, round(1.6 / k)), (255, 255, 255))
    khe = round(ho / k)
    w, h = max(than.width, khay.width), than.height + khe + khay.height
    ra, chi_than = (Image.new("RGBA", (w, h)) for _ in range(2))
    for x in (ra, chi_than):
        x.alpha_composite(than, ((w - than.width) // 2, 0))
    ra.alpha_composite(khay, ((w - khay.width) // 2, than.height + khe))
    return ra, chi_than


def luu(st, ten):
    f = C / "v2" / f"{ten}-b2.png"
    st.save(f)


# ---------------------------------------------------------------- Arc Eel
def gong(im, he=1.6):
    """Dáng sóng gồng cứng: nhân biên độ sóng của đường giữa thân, giữ nguyên bề dày."""
    a = np.array(im)
    H, W = a.shape[:2]
    co = (a[..., 3] > 128).astype(float)
    n = co.sum(0)
    giua = (co * np.arange(H)[:, None]).sum(0) / np.maximum(n, 1)
    giua = np.interp(np.arange(W), np.nonzero(n)[0], giua[n > 0])
    giua = ndimage.gaussian_filter1d(giua, W * .03)
    lech = (giua - giua[n > 0].mean()) * (he - 1)
    le = int(np.abs(lech).max()) + 2
    b = np.pad(a, ((le, le), (0, 0), (0, 0)))
    ra = np.zeros_like(b)
    for x in range(W):
        ra[..., x, :] = np.roll(b[:, x, :], int(round(lech[x])), axis=0)
    out = Image.fromarray(ra)
    return out.crop(out.getbbox())


def lo_xo(than, k, vong, tia, mep):
    """Vòng điện nối nhau như lò xo quanh thân duỗi: nửa sau khuất sau thân, nửa trước đè lên. Tia lan ra ngoài.
    k: px game mỗi px ảnh. vong: số vòng, tia: dài tia (px game), mep: độ đậm đường mép vùng trúng đòn."""
    S, u = 2, 1 / k
    a = np.array(than.getchannel("A")) > 128
    H, W = a.shape
    n = a.sum(0)
    co = n > 0
    xs = np.arange(W)
    giua = np.interp(xs, xs[co], (a * np.arange(H)[:, None]).sum(0)[co] / n[co])
    giua = ndimage.uniform_filter1d(giua, round(W * .08))
    day = ndimage.uniform_filter1d(np.interp(xs, xs[co], n[co]), round(W * .1))
    le_x, le_y = round(W * .1), round(H * .35 + (tia + 14) * u)
    rong, cao = W + 2 * le_x, H + 2 * le_y
    sau, truoc = (Image.new("RGBA", (rong * S, cao * S)) for _ in range(2))
    tim = ImageColor.getrgb(TIM_DIEN)
    x0, x1 = W * .27, W * .9
    buoc = (x1 - x0) / vong
    r0 = np.median(day[int(x0):int(x1)])

    def diem(th):
        x = x0 + buoc * th / (2 * np.pi) + buoc * .34 * np.cos(th)
        xi = int(np.clip(x, 0, W - 1))
        ry = max(day[xi], r0 * .8) * .5 + 11 * u
        return np.array([x + le_x, giua[xi] + le_y + ry * np.sin(th)]) * S

    def ve(lop, q, rong_, do_dam=1.0):
        d = ImageDraw.Draw(lop)
        for w, m in ((6.6, (24, 24, 60)), (4.6, tim), (1.8, (255, 255, 255))):
            d.line([tuple(v) for v in q], fill=(*m, 255), width=max(1, round(w * rong_ * do_dam * u * S)), joint="curve")

    th = np.linspace(-np.pi / 2, 2 * np.pi * vong - np.pi / 2, 60 * vong + 1)
    q = [diem(t) for t in th]
    for i in range(len(th) - 1):  # nửa vòng có cos > 0 nằm trước thân
        ve(truoc if np.cos((th[i] + th[i + 1]) / 2) > 0 else sau, q[i:i + 3], 1)
    g = np.random.default_rng(5)
    for v in range(vong):
        for goc, huong in ((np.pi / 2, 1), (-np.pi / 2, -1)):
            goc_ = diem(2 * np.pi * v + goc + .5 * huong)
            cuoi = goc_ + np.array([g.uniform(-.35, .35), huong]) * tia * u * S
            vec = cuoi - goc_
            ngang = np.array([-vec[1], vec[0]]) / np.linalg.norm(vec)
            gay = [goc_ + vec * t + ngang * l * tia * .22 * u * S for t, l in ((0, 0), (.35, 1), (.65, -.8), (1, 0))]
            ve(truoc, gay, .75)
    # đường mép vùng trúng đòn (vẽ thu nhỏ): răng cưa nhỏ để không lẫn với vòng tê liệt trơn
    cx, cy = rong * S / 2, cao * S / 2
    rx, ry = (rong / 2 - 3 * u) * S, (cao / 2 - 3 * u) * S
    t = np.linspace(0, 2 * np.pi, 145)
    rang = 1 + .025 * (-1.0) ** np.arange(145)
    vien_ = np.stack([cx + rx * rang * np.cos(t), cy + ry * rang * np.sin(t)], 1)
    ve(sau, vien_, .55, mep)
    sau.alpha_composite(than.resize((W * S, H * S), Image.LANCZOS), (le_x * S, le_y * S))
    sau.alpha_composite(truoc)
    return sau.resize((rong, cao), Image.LANCZOS)


def arc_eel():
    thuong = T.cu("arc-eel-thuong")
    hoi = T.cu("arc-eel-hoi")
    bao = T.cu("arc-eel-bao-lao-can")
    o = T.o_sinh("b2-arc-eel-v1", {"dien": (0, 0, 1, .46), "cuon": (0, .46, .53, 1), "chet": (.53, .46, 1, 1)})
    ti = Image.open(C / "b2-arc-eel-v1-1.png").width / 1536  # ảnh sinh so với khung
    o["chet"] = xin(T.keo(o["chet"], thuong[0], 150, 195), .55, 20)
    k_dien = 216 / o["dien"].width
    k_cuon = bao[1] / (1.5 * ti)  # đầu trong khung là đầu đã duyệt phóng 1,5 lần
    k_chet = 185 / o["chet"].width
    te = T.keo(gong(hoi[0]), thuong[0], 150, 195)
    for n, p in (("te-liet", te), ("bao-lao-can", o["cuon"]), ("phong-dien-than", o["dien"]), ("chet", o["chet"])):
        luu(p, f"arc-eel-{n}")
    bao_pd = lo_xo(o["dien"], k_dien, 3, 9, .7)
    pd = lo_xo(o["dien"], k_dien, 5, 18, 1)
    luu(bao_pd, "arc-eel-bao-phong-dien-lo-xo")
    luu(pd, "arc-eel-phong-dien-lo-xo")
    im, den = chet_nguyen(o["chet"], k_chet, "smp114_mau_chet_eel", 54)
    return {
        "s": ("Tê liệt", "Sóng gồng cứng, vòng cạn dần", (te, hoi[1], {"loai": "te-liet", "vong": .8})),
        "x": ("Chết", CHU["arc-eel"], (im, k_chet, {"den": den})),
        "1": ("Báo trước Lao cắn", "Đuôi cuộn ra sau, 0,7 giây", (o["cuon"], k_cuon, {})),
        "3": ("Báo trước Phóng điện", "Vòng điện hiện, tia ngắn, 1,0 giây", (bao_pd, k_dien, {"den": o["dien"]})),
        "4": ("Phóng điện", "Lò xo điện, tia lan ra", (pd, k_dien, {"den": o["dien"]})),
        "5": ("Hồi", "Dáng và màu như thường", thuong),
    }


# loài: (ảnh sinh, ô tê liệt/bị bắt/chết, dải màu thân, px game mỗi px ảnh sinh, mã mẫu chết, cạnh khay)
def bot_moc(im):
    """Ảnh sinh tê liệt vẽ hai chùm mỏ neo, dáng duyệt chỉ có một: tô chùm bên trái bằng màu thân."""
    a = np.array(im)
    sang = (a[..., 3] > 200) & (a[..., :3].min(2) > 185)
    lab, n = ndimage.label(sang)
    dem = np.bincount(lab.ravel(), minlength=n + 1)
    o = ndimage.find_objects(lab)
    moc = []
    for i in range(1, n + 1):
        cao, rong = (sl.stop - sl.start for sl in o[i - 1])
        if 200 < dem[i] < dem[1:].max() * .2 and rong > cao * 1.2 and dem[i] < cao * rong * .65:  # nét chữ V, không phải chấm mắt
            moc.append((o[i - 1][1].start, i))
    moc.sort()
    assert len(moc) == 6, ("mong đợi hai chùm ba nét", len(moc))
    m = ndimage.binary_dilation(np.isin(lab, [i for _, i in moc[:3]]), iterations=7)
    quanh = ndimage.binary_dilation(m, iterations=8) & ~m & ~sang & (a[..., 3] > 200)
    a[m, :3] = np.median(a[quanh, :3], 0)
    return Image.fromarray(a)


def moi_loai(ten):
    if ten == "arc-eel":
        return arc_eel()
    thuong = T.cu(f"{ten}-thuong")
    cfg = {
        "driftmoth": ({"chet": (0, 0, 1, 1)}, (115, 140, 30), .054, "smp111_mau_chet", 40),
        "skitter-ray": ({"te-liet": (0, 0, .34, 1), "bi-bat": (.34, 0, .66, 1), "chet": (.66, 0, 1, 1)}, (135, 178, 60), .145, "smp112_mau_chet_ray", 44),
        "sting-krill": ({"chet": (0, 0, 1, 1)}, (188, 236, 60), .046, "smp113_mau_chet_krill", 32),
    }[ten]
    o_, (h0, h1, s0), k, ma, khay = cfg
    o = T.o_sinh(f"b2-{ten}-v{1 if ten == 'skitter-ray' else 2}", o_)
    if ten == "skitter-ray":
        o["te-liet"] = bot_moc(o["te-liet"])
        o["chet"] = T.o_sinh("b2-skitter-ray-v2", {"chet": (0, 0, 1, 1)})["chet"]
    o = {n: T.keo(p, thuong[0], h0, h1, s0) for n, p in o.items()}
    o["chet"] = xin(o["chet"], .34 if ten == "driftmoth" else .5)
    for n, p in o.items():
        luu(p, f"{ten}-{n}")
    kc = 108 / max(o["chet"].size) if ten == "skitter-ray" else k
    im, den = chet_nguyen(o["chet"], kc, ma, khay, 16 if ten == "driftmoth" else 3)  # moth: khay cách xa để vòng ở ô bên không tràn
    ra = {"x": ("Chết", CHU[ten], (im, kc, {"den": den}))}
    if ten == "skitter-ray":
        ra["s"] = ("Tê liệt", "Co cong xuống dưới, vòng cạn dần", (o["te-liet"], k, {"loai": "te-liet", "vong": .5}))
        ra["b"] = ("Bị bắt", "Cuộn tròn trong luồng bám", (o["bi-bat"], k, {"loai": "bi-bat", "vong": .5, "tay": (1.3, .7), "bam": (.3, .7)}))
    return ra


CHU = {"driftmoth": "Cánh gấp đôi, nằm bẹp, mẫu SMP-111", "skitter-ray": "Cánh rũ, đuôi thõng, mắt tắt, SMP-112",
       "sting-krill": "Ôm nhẹ, càng buông, SMP-113", "arc-eel": "Thân buông, mào cụp, mắt tắt, SMP-114"}
goc_to = T.to_loai


def main(ten):
    moi = moi_loai(ten)

    def to_loai(tep, tieu_de, phu, hang, ghi):
        hang = [[(c[0], moi[c[0]][0], moi[c[0]][1], c[3], moi[c[0]][2], c[5]) if c[0] in moi else c for c in h] for h in hang]
        goc_to(tep.replace(".png", "-v2.png"), tieu_de, phu, hang, ghi + " Chết: thân còn nguyên, màu xỉn.")

    T.to_loai = to_loai
    getattr(T, ten.replace("-", "_"))()


if __name__ == "__main__":
    for t in sys.argv[1:] or ["driftmoth", "skitter-ray", "sting-krill", "arc-eel"]:
        main(t)
