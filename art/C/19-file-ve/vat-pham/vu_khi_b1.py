"""ART-69: file vẽ nhiều lớp và hình Demo của bảy món bậc 1 dáng mới. Tranh lấy ở art/C/20-vu-khi/bay-mon (cat_bay.py), đường viền bộ phận lấy từ chính khối đã đưa GPT vẽ đè.
python -B -X utf8 vu_khi_b1.py [TOL-603 ...] [--icon: chỉ icon]     -> TOL-*.psd, .pcraft, xuat/TOL-*.webp, _icon.webp, TOL-606_dia.webp, TOL-602_kim.webp, vu-khi-b1-soi.png, vu-khi-b1.json"""
import gc
import json
import sys

import numpy as np
from PIL import Image, ImageOps
from scipy import ndimage as nd
from scipy.spatial import ConvexHull

import dung_cu as dc
from dung_cu import T, dv

VK = T.parents[1] / "20-vu-khi"
sys.path.insert(0, str(VK))
import khoi_d  # noqa: E402
import khoi_e  # noqa: E402
from cat_bay import quay  # noqa: E402

RA = VK / "bay-mon"
MOC = json.loads((RA / "moc.json").read_text("utf8"))
PX, LE = 216, 4

# tên bộ phận từ trên xuống: số thứ tự khối trong khoi_e / khoi_d. "/" là con của bộ phận đứng trước.
MON = {
    "TOL-603": ("Plasma Rifle", "rifle-ban-tia", [("Mặt kính", 30), ("Loa kính", 29), ("Đuôi kính", 31), ("Ống kính", 28), ("Chân kính trước", 26), ("Chân kính sau", 27), ("Cụm đèn", 23), ("Đệm má", 2), ("Đệm vai", 1),
                ("Lõi đầu nòng", 14), ("Đầu nòng", 13), ("Cổ nòng", 12), ("Vòng nòng", 11), ("Vòng 1", 8), ("Vòng 2", 9), ("Vòng 3", 10), ("Thân", 22), ("Tay trước", 18), ("Đáy bình", 21), ("Bình plasma", 19),
                ("Cò", 16), ("Tay sau", 15), ("Khung báng", 0), ("Ống plasma", 7), ("Nòng", 6), ("Chân chống", 3)], [("Ống kính", "#4E6A9A"), ("Thân", "#9ACAC0")]),
    "TOL-602": ("Stasis Gun", "stasis-gay-me", [("Kim trong nòng", None), ("Đồng hồ", 17), ("Kim dự trữ 1", (20, 21, 22, 23)), ("Kim dự trữ 2", (24, 25, 26)), ("Kẹp kim", 27), ("Đệm vai", 2), ("Thân", 16), ("Tay sau", 13), ("Cò", 14),
                ("Tay trước", 15), ("Khung báng trên", 0), ("Khung báng dưới", 1), ("Nòng", None), ("Bình khí", None)], [("Bình khí", "#3E9A8C"), ("Thân", "#E2B45C")]),
    "TOL-606": ("Salvage Cutter", "salvage-cua-dia", [("Đèn 1", 15), ("Đèn 2", 16), ("Ô bảng", 17), ("Thân", 11), ("Đuôi máy", 12), ("Quai trên", 0), ("Chốt đĩa", 8), ("Cánh tay", 6), ("Tấm chắn", 5), ("Tay sau", 9), ("Cò", 10), ("Đĩa cưa", 1)],
                [("Tấm chắn", "#C8506E"), ("Đĩa cưa", "#D9B36A")]),
    "TOL-601": ("Plasma Tether", "tether-vac-hong", [("Đai bình 1", 19), ("Đai bình 2", 20), ("Bình khí", 18), ("Van bình", 21), ("Đèn 1", 25), ("Đèn 2", 26), ("Thân", 22), ("Vành ngàm", 12), ("Vòng xanh", 13), ("Loa", 11), ("Cầu plasma", 10), ("Đầu ngàm trên", 5), ("Đầu ngàm dưới", 9),
                ("Đầu ngàm giữa", 1), ("Ngàm trên", 2), ("Ngàm dưới", 6), ("Tay trước", 17), ("Tay sau", 14), ("Cò", 15), ("Tì vai", 24), ("Cần tì vai", 23)], [("Thân", "#E2B45C"), ("Bình khí", "#C8506E")]),
    "TOL-605": ("Thermal Cutter", "thermal-luoi-nung", [("Đèn 1", 4), ("Đèn 2", 5), ("Cục nguồn", 3), ("Tay nắm sau", 1), ("Tay nắm trước", 2), ("Chắn tay", (10, 11)), ("Sống lưỡi", 8), ("Lưỡi nung", 7), ("Cán", 0), ("Dây nguồn", 6)],
                [("Lưỡi nung", "#5AB4E0"), ("Tay nắm trước", "#C8506E")]),
    "TOL-604": ("Mining Drill", "drill-dang-1", [("Thân", 4), ("Cổ tay trước", 2), ("Tay trước", 3), ("Đệm quai", 1), ("Quai sau", 0), ("Mũi khoan", (8, 9, 10, 11, 12)), ("Vành mũi", 7)], [("Mũi khoan", "#D9B36A"), ("Thân", "#9ACAC0")]),
    "TOL-401": ("Bộ kích nguồn", "kich-dang-1", [("Đồng hồ", 17), ("Ô đèn", 20), ("Tai trái", 13), ("Tai phải", 14), ("Đáy máy", 16), ("Thân", 15), ("Quai xách", 12), ("Chốt kẹp 1", 6), ("Cán kẹp 1 trái", 4), ("Cán kẹp 1 phải", 5), ("Hàm kẹp 1", (2, 3)),
                ("Chốt kẹp 2", 11), ("Cán kẹp 2 trái", 9), ("Cán kẹp 2 phải", 10), ("Hàm kẹp 2", (7, 8)), ("Dây 1", 0), ("Dây 2", 1)], [("Thân", "#9ACAC0"), ("Quai xách", "#4E6A9A")]),
}


def vien(o):
    """Một khối -> đa giác. Đường có bề dày thì tách hai mép."""
    P = np.array(o[1], float)
    if o[0] == "p":
        return P
    v = np.diff(P, axis=0)
    v /= np.hypot(*v.T)[:, None]
    P = np.concatenate([[P[0] - v[0] * o[3] / 2], P[1:-1], [P[-1] + v[-1] * o[3] / 2]])
    a, b = np.concatenate([v[:1], v]), np.concatenate([v, v[-1:]])
    n = np.stack([-(a + b)[:, 1], (a + b)[:, 0]], 1)
    n /= np.maximum((n * np.stack([-a[:, 1], a[:, 0]], 1)).sum(1), .3)[:, None]  # góc gấp thì nới cho hai mép song song
    return np.concatenate([P + n * o[3] / 2, (P - n * o[3] / 2)[::-1]])


def bo_phan(ma):
    m, ten = MOC[ma], MOC[ma]["mon"]
    ops = khoi_e.MON[ten][2] if ten in khoi_e.MON else khoi_d.MOT[ten]
    ra = []
    for t, i in MON[ma][2]:
        if i is None:
            a = np.asarray(Image.open(RA / f"{ma}-{RIENG[t]}.png"))[..., 3] > 128
            q = np.argwhere(a)[:, ::-1].astype(float)
            P = q[ConvexHull(q).vertices]
        else:
            q = np.concatenate([vien(ops[j]) for j in (i if isinstance(i, tuple) else (i,))])
            P = q[ConvexHull(q).vertices] if isinstance(i, tuple) else q
            if t == "Cục nguồn":  # GPT vẽ to hơn khối và lùi về phía cán
                P = (P - P.mean(0)) * 1.32 + P.mean(0) - (18, 0)
            P = np.array([quay(*p, 0 if ten == "kich" else 14) for p in P]) * m["px_u"] / 1000 + m["nam_sau"]
        ra.append(dict(ten=t, P=[tuple(p) for p in P], nhon=True))
    return ra


RIENG = {"Kim trong nòng": "kim", "Nòng": "nong", "Bình khí": "binh"}


def sau(ma):
    def f(m):
        al = np.asarray(m["goc"])[..., 3] / 255.
        G = np.asarray(m["goc"].convert("RGB")).astype(float)
        phu, ria = np.zeros_like(al), nd.distance_transform_edt(al > .5) < 5
        for p in m["ds"]:
            anh = None
            if ma == "TOL-602" and p["ten"] in RIENG:
                anh = Image.open(RA / f"{ma}-{RIENG[p['ten']]}.png")
            elif p["ten"] == "Đĩa cưa":
                d = Image.open(RA / "TOL-606-dia-cua.png")
                anh = Image.new("RGBA", m["goc"].size)
                x, y = MOC[ma]["tam_dia"]
                anh.paste(d, (round(x - (d.width - 1) / 2), round(y - (d.height - 1) / 2)))
            if anh:  # bộ phận có sẵn hình đủ cả phần khuất: lấy thẳng, không vẽ bù
                a = np.asarray(anh).astype(float)
                p["phu"], p["mau"] = a[..., 3] / 255, a[..., :3]
                p["net"], p["chi_tiet"] = p["phu"] * 0, p["phu"] * 0
            else:
                p["phu"], p["net"] = np.minimum(p["phu"], al), np.minimum(p["net"], al)
                p["chi_tiet"] = np.minimum(p["chi_tiet"], al)
            k = ria & (nd.maximum_filter(phu, 3) > .5)  # sát mép hình mà đã có thứ khác đè thì không thò màu ra
            for n in ("phu", "net", "chi_tiet"):
                p[n] = np.where(k, 0, p[n])
            phu = np.maximum(phu, np.maximum(p["phu"], p["net"]))
        sot = np.where(phu < al - .02, al, 0)  # chỗ không khối nào phủ (miếng nối nhỏ GPT thêm) giữ nguyên ở lớp dưới cùng
        m["sot"] = float((sot > .5).sum() / (al > .5).sum())
        if (sot > .5).sum() > 20:
            k = dict(ten="Miếng nối", P=[(0, 0)], phu=sot, mau=G, cha=None, con=(), **{n: al * 0 for n in ("net", "chi_tiet", "gach_a", "bong_a")}, bong_rgb=G * 0, muc=m["ds"][0]["muc"])
            m["bo"].append(k)
            m["ds"].append(k)
    return f


def cam(im, ma):
    """Hình cầm: chỗ nắm sau nằm đúng giữa ảnh vì game đặt giữa ảnh vào bàn tay."""
    b, (tx, ty), k = im.getbbox(alpha_only=True), MOC[ma]["nam_sau"], PX / MOC[ma]["px_u"]
    c = [4 * int(np.ceil((2 * max(t - b[i], b[i + 2] - t) * k + 2 * LE + 2) / 4)) for i, t in ((0, tx), (1, ty))]
    h = im.crop(b).resize((round((b[2] - b[0]) * k), round((b[3] - b[1]) * k)), Image.LANCZOS)
    o = Image.new("RGBA", c)
    o.paste(h, (round(c[0] / 2 - (tx - b[0]) * k), round(c[1] / 2 - (ty - b[1]) * k)))
    return o, b


def xuat(im, m, ma):
    """Hình cầm và số bàn giao."""
    o, b = cam(im, ma)
    c, (tx, ty) = o.size, MOC[ma]["nam_sau"]
    o.save(T / "xuat" / f"{ma}.webp", quality=90, alpha_quality=100, method=6)
    pt = lambda p: p and [round((p[j] - b[j]) / (b[j + 2] - b[j]) * 100) for j in (0, 1)]
    r = MOC[ma]
    SO[ma] = dict(ten=MON[ma][0], co=list(o.size), pxPerU=PX, anchorUp=c[1] // 2, dai_u=round((b[2] - b[0]) / r["px_u"], 2), cao_u=round((b[3] - b[1]) / r["px_u"], 2), nam_sau_phan_tram=pt(r["nam_sau"]), nam_truoc_phan_tram=pt(r["nam_truoc"]),
                  nam_truoc_u=r["nam_truoc"] and [round((r["nam_truoc"][j] - r["nam_sau"][j]) / r["px_u"], 3) for j in (0, 1)], dau_nong_u=round((b[0] - tx) / r["px_u"], 3))
    cu = Image.open(dc.DEMO / f"{ma}.webp").convert("RGBA")
    return [(cu, o, 0)]


BANG = {"TOL-603": ("Đệm vai", "Đệm má", "Khung báng"), "TOL-602": ("Đệm vai", "Khung báng trên", "Khung báng dưới")}  # icon bỏ báng để ống ngắm và bình khí to hơn
CHEO = ("TOL-601", "TOL-602", "TOL-603", "TOL-605")


def hinh_icon(ma):
    """Hình lớn để làm icon: gộp từ file nhiều lớp, súng dài bỏ báng, sạch vụn rời."""
    f = T / f"{ma}-{MON[ma][1]}.pcraft"
    im = dc.fv.thu(f, *[("tat", t) for t in (*BANG[ma], "Miếng nối")]) if ma in BANG else dc.fv.gop(f)
    a = np.array(im)
    l, _ = nd.label(a[..., 3] > 40)
    a[..., 3] *= nd.binary_dilation(l == np.bincount(l.ravel())[1:].argmax() + 1, iterations=2)
    im = Image.fromarray(a)
    return im.crop(im.getbbox(alpha_only=True))


def dat_icon(im, ma):
    """Icon 128 px, hình chiếm 88% cạnh. Món dài xoay cho đầu làm việc chĩa lên trái 45 độ (tranh gốc chúc xuống 14 độ)."""
    if ma in CHEO:
        im = im.rotate(-59, Image.BICUBIC, expand=True)
    im = ImageOps.contain(im.crop(im.getbbox(alpha_only=True)), (113, 113), Image.LANCZOS)
    o = Image.new("RGBA", (128, 128))
    o.paste(im, ((128 - im.width) // 2, (128 - im.height) // 2))
    assert max(im.size) == 113
    return o


def icon(ma):
    dat_icon(hinh_icon(ma), ma).save(T / "xuat" / f"{ma}_icon.webp", quality=90, alpha_quality=100, method=6)


def rieng():
    """Đĩa cưa và kim rời, cùng thước 216 px mỗi u."""
    for ten, f, u in (("TOL-606_dia", "TOL-606-dia-cua", MOC["TOL-606"]["px_u"]), ("TOL-602_kim", "TOL-602-kim-roi", MOC["TOL-602"]["px_u"] / .54)):
        im = Image.open(RA / f"{f}.png")
        im = im.crop(im.getbbox(alpha_only=True))
        im = im.resize((round(im.width * PX / u), round(im.height * PX / u)), Image.LANCZOS)
        o = Image.new("RGBA", (im.width + im.width % 2 + 4, im.height + im.height % 2 + 4))
        o.paste(im, ((o.width - im.width) // 2, (o.height - im.height) // 2))
        o.save(T / "xuat" / f"{ten}.webp", quality=90, alpha_quality=100, method=6)
        SO[ten] = dict(co=list(o.size), pxPerU=PX)
    # thân cưa không đĩa, cùng khung với TOL-606: game vẽ đĩa quay trước rồi vẽ thân này đè lên
    f = T / f"TOL-606-{MON['TOL-606'][1]}.pcraft"
    du = dc.fv.gop(f)
    khung = lambda x: x.crop((dc.LE, dc.LE, x.width - dc.LE, x.height - dc.LE))
    o, _ = cam(khung(du), "TOL-606")
    than = khung(dc.fv.thu(f, ("tat", "Đĩa cưa"), ("tat", "Miếng nối")))
    o2 = o.copy()
    o2.paste((0, 0, 0, 0), (0, 0, *o.size))
    b, k, (tx, ty) = khung(du).getbbox(alpha_only=True), PX / MOC["TOL-606"]["px_u"], MOC["TOL-606"]["nam_sau"]
    h = than.crop(b).resize((round((b[2] - b[0]) * k), round((b[3] - b[1]) * k)), Image.LANCZOS)
    o2.paste(h, (round(o.width / 2 - (tx - b[0]) * k), round(o.height / 2 - (ty - b[1]) * k)))
    o2.save(T / "xuat" / "TOL-606_than.webp", quality=90, alpha_quality=100, method=6)
    SO["TOL-606_than"] = dict(co=list(o2.size), pxPerU=PX, anchorUp=o2.height // 2)
    m, u = MOC["TOL-606"], MOC["TOL-606"]["px_u"]
    SO["TOL-606_dia"]["tam_u"] = [round((m["tam_dia"][j] - m["nam_sau"][j]) / u, 3) for j in (0, 1)]


if __name__ == "__main__":
    if "--icon" in sys.argv:  # chỉ làm lại icon từ file nhiều lớp đang có
        for ma in MON:
            icon(ma)
        sys.exit()
    F = T / "vu-khi-b1.json"
    SO = json.loads(F.read_text("utf8")) if F.exists() else {}
    ra = {}
    for ma in [a for a in sys.argv[1:] if a in MON] or list(MON):
        ten, file, _, mau = MON[ma]
        goc = Image.open(RA / f"{ma}.png").convert("RGBA")
        bo = bo_phan(ma)
        c = np.array(goc.size) / 2
        doi = {p["ten"]: tuple(int(x) for x in ((np.mean(p["P"], 0) - c) * .3).clip(-140, 140).round()) for p in bo}
        m = dict(ten=ten, file=file, goc=goc, bo=bo, nam=[MOC[ma]["nam_sau"][j] / goc.size[j] for j in (0, 1)], nang="", mau=mau, doi=doi, sau=sau(ma), xuat_=xuat,
                 chu=(f"{ma}, {ten}, bậc 1. Dấu cộng đỏ là chỗ nắm tay sau. Hình cầm và icon xuất từ file này.",))
        ra[ma] = dc.lam_file(ma, m)
        icon(ma)
        print(ma, "miếng nối", round(m["sot"] * 100, 1), "%", SO[ma])
        assert m["lech"] < (3.5 if ma == "TOL-606" else 2) and m["thung"] < 60, "file nhiều lớp lệch hình gốc"
        del m, bo
        gc.collect()
    rieng()
    F.write_text(json.dumps(SO, ensure_ascii=False, indent=1), "utf8")
    dc.to_soi(ra, "ART-69: bảy món bậc 1 dáng mới, file vẽ nhiều lớp", "vu-khi-b1-soi.png")
