"""ART-68: tách tranh phòng Ember thành lớp cho file canh/<mã>-da-sua.pcraft. Lõi cắt, lấp, hạ đèn dùng lại của tach_c1.py.
python -B -X utf8 tach_phong.py soi HUB <ra.png>            -> ranh từng món chồng lên tranh
python -B -X utf8 tach_phong.py dung HUB <ra.pcraft> [soi]  -> dựng lớp 108 px mỗi u, kiểm ghép lại ra đúng tranh, ghi file
Đa giác khai theo px của <mã>-kin.png (1920 x 1080). Khổ file nới ra bằng bộ vỏ chung để camera theo người ra sát vách vẫn kín hình."""
import json, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
import khoi_ember as E
import tach_c1 as T
D, U, R = T.D, T.U, T.R; o = T.o
k5 = o(560, 170); z1, z2, z3, z4 = o(400, 30), o(820, 30), o(460, 480), o(1060, 480)
# tên: (nhóm, cỡ chân, đa giác). Xếp từ gần ra xa: món trên che món dưới. Món sát vách phía xa để trong nhóm Sàn vì không ai đứng sau được.
PHONG = {"HUB": dict(moc=(-3, 3), no=(480, 340), hat=(1000, 700, 1090, 760), mon={
    "Vách nam": ("L1", "[4,6x0,4 cao 0,9]", [[(727, 862), (752, 846), (779, 862), (779, 878), (826, 912), (827, 895), (835, 886), (864, 886), (874, 897), (874, 906), (1056, 906), (1056, 897), (1064, 886), (1094, 886), (1102, 897), (1102, 918), (1151, 882), (1151, 862), (1176, 849), (1202, 865), (1202, 962), (1151, 962), (1148, 948), (1104, 922), (1101, 945), (828, 945), (828, 926), (772, 962), (727, 964)]]),
    "Trụ cửa Khoang neo": ("L1", "[0,4x0,4 cao 1,4]", [z3((263, 565), (305, 537), (351, 565), (351, 740), (312, 797), (263, 800))]),
    "Trụ cửa Liên lạc": ("L1", "[0,4x0,4 cao 1,4]", [z4((447, 640), (492, 611), (538, 642), (538, 780), (512, 806), (482, 822), (447, 800))]),
    "Trụ cửa phía đông": ("L1", "[0,5x0,4 cao 1,1]", [z4((781, 400), (840, 361), (880, 388), (880, 485), (850, 545), (781, 548))]),
    "Vách thấp tây nam": ("L1", "[0,3x1,9 cao 0,5]", [z3((72, 352), (118, 348), (118, 418), (285, 545), (263, 572), (100, 442), (72, 430))]),
    "Vách tây": ("L1", "[0,3x1,9 cao 1,6]", [[(483, 422), (497, 416), (520, 422), (523, 414), (536, 420), (536, 520), (533, 556), (520, 560), (520, 652), (496, 652), (494, 694), (482, 690)]]),
    "Vách nam lối sang Cảng": ("L1", "[2,2x2,2 cao 0,5]", [z4((856, 195), (870, 178), (922, 178), (934, 195), (934, 236), (1488, 236), (1488, 192), (1500, 175), (1545, 175), (1556, 195), (1556, 340), (1490, 345), (1488, 325), (934, 325), (930, 392), (860, 392))]),
    "Trụ bắc lối sang Cảng": ("L1", "[0,4x0,4 cao 1,3]", [z2((1338, 710), (1352, 697), (1398, 697), (1411, 710), (1411, 960), (1411, 990), (1338, 990), (1338, 890))]),
    "Bàn điều phối": ("L1", "[2,6x0,75 cao 0,9]", [z4((290, 490), (525, 331), (546, 345), (565, 378), (603, 352), (642, 374), (645, 425), (660, 414), (686, 436), (686, 500), (655, 532), (640, 565), (310, 738), (215, 662), (215, 640), (232, 612), (270, 590), (292, 555))]),
    "Máy chủ": ("L1", "[0,95x2,2 cao 1]", [z3((196, 328), (245, 303), (290, 298), (350, 325), (406, 352), (406, 392), (432, 368), (553, 450), (553, 565), (611, 600), (611, 632), (508, 701), (440, 650), (345, 565), (335, 548), (196, 462))]),
    "Trạm drone": ("L1", "[1x1,3 cao 1,5]", [z3((118, 160), (134, 158), (134, 95), (215, 57), (243, 73), (243, 165), (286, 165), (290, 147), (332, 147), (335, 187), (323, 200), (323, 240), (356, 262), (353, 330), (290, 300), (245, 305), (198, 328), (198, 462), (118, 408))]),
    "Ghế 1": ("L1", "[0,36x0,36 cao 0,5]", [z3((735, 220), (782, 189), (827, 222), (829, 295), (785, 317), (735, 297))]),
    "Ghế 2": ("L1", "[0,36x0,36 cao 0,5]", [z3((1243, 195), (1290, 164), (1341, 200), (1341, 272), (1290, 297), (1243, 270))]),
    "Bàn holo": ("L1", "[2,1x1,35 cao 0,55]", [[(868, 553), (1017, 454), (1112, 500), (1112, 538), (962, 643), (868, 586)]]),
    "Ghế 3": ("L1", "[0,36x0,36 cao 0,5]", [[(851, 500), (875, 481), (900, 499), (900, 536), (877, 544), (851, 536)]]),
    "Ghế 4": ("L1", "[0,36x0,36 cao 0,5]", [[(1099, 478), (1121, 460), (1146, 478), (1146, 510), (1123, 523), (1099, 510)]]),
    "Ống vòng trên cửa KH01": ("L1", "[2,1x0,3 cao 2,3]", [z1((500, 570), (495, 532), (380, 478), (345, 463), (325, 480), (205, 568), (163, 600), (168, 640), (200, 772), (243, 772), (240, 735), (205, 642), (230, 605), (365, 535), (390, 510), (488, 592))]),
    "Ống vòng trên cửa KH05": ("L1", "[2x0,3 cao 2,5]", [z1((1000, 48), (870, 83), (782, 128), (745, 225), (710, 235), (710, 265), (735, 278), (745, 378), (783, 345), (783, 262), (816, 165), (850, 137), (1000, 112))]),
    "Ống vòng trên cửa KH02": ("L1", "[0,3x2 cao 2,5]", [z2((688, 45), (830, 108), (880, 143), (910, 190), (950, 362), (932, 376), (898, 360), (850, 265), (800, 150), (745, 120), (688, 102))]),
    "Vách trạng thái": ("San", "", [[(898, 44), (1166, 44), (1168, 100), (1168, 272), (898, 273)]]),
    "Máy thở của trạm": ("San", "", [z1((488, 560), (572, 507), (600, 520), (665, 470), (662, 413), (695, 394), (736, 410), (745, 382), (765, 384), (764, 350), (782, 340), (798, 350), (798, 384), (838, 435), (838, 513), (849, 530), (846, 582), (836, 602), (864, 626), (864, 656), (570, 864), (486, 802), (486, 772), (497, 760))]),
    "Bảng khóa cửa đông": ("San", "", [z2((862, 390), (888, 364), (928, 366), (940, 369), (1123, 475), (1123, 558), (1136, 568), (1136, 700), (1112, 742), (1076, 726), (1010, 717), (893, 642), (862, 595))]),
}, holo=[(905, 288), (1112, 288), (1112, 499), (1017, 452), (905, 528)]),
"KH05": dict(moc=(0, 11), no=(300, 240), hat=(1065, 598, 1125, 640), mon={
    "Vách nam và tây": ("L1", "[3,9x0,5 cao 0,55]", [k5((8, 800), (75, 800), (385, 1015), (408, 1037), (985, 1037), (1005, 1005), (1045, 994), (1247, 1135), (1247, 1258), (1220, 1287), (1195, 1262), (1195, 1245), (1045, 1152), (995, 1192), (408, 1192), (364, 1157), (6, 905))]),
    "Cửa sang Trung tâm": ("L1", "[1,6x0,3 cao 1]", [k5((1220, 1108), (1385, 988), (1425, 1008), (1452, 1008), (1454, 1155), (1255, 1264), (1245, 1250), (1245, 1130))]),
    "Phễu": ("L1", "[0,7x1,4 cao 1,2]", [k5((198, 737), (340, 672), (380, 688), (552, 853), (552, 957), (410, 1034), (398, 1030), (195, 862))]),
    "Lò tinh chế": ("San", "", [k5((78, 490), (148, 455), (150, 310), (165, 295), (225, 295), (242, 310), (242, 455), (342, 515), (342, 672), (200, 737), (195, 858), (78, 797), (58, 690), (58, 605))]),
    "Bàn chế tạo": ("San", "", [k5((342, 480), (400, 443), (455, 463), (465, 450), (468, 380), (498, 356), (520, 365), (568, 300), (563, 270), (590, 243), (650, 213), (680, 178), (718, 180), (740, 200), (740, 240), (757, 320), (750, 352), (714, 348), (714, 300), (700, 250), (645, 283), (575, 400), (596, 440), (622, 470), (622, 495), (642, 455), (664, 380), (700, 370), (732, 385), (748, 430), (765, 415), (852, 468), (852, 500), (836, 506), (836, 608), (480, 767), (380, 688), (342, 672))]),
    "Máy in vật liệu": ("San", "", [k5((853, 335), (975, 280), (1138, 365), (1056, 420), (1056, 756), (853, 662))]),
    "Kệ thành phẩm": ("San", "", [k5((1050, 408), (1140, 364), (1310, 465), (1310, 792), (1245, 842), (1050, 760))]),
})}


def nap(ma):
    """Tranh đã nới khổ và hàm đổi u sang px của khổ đó."""
    p, c = PHONG[ma], E.PHONG[ma]; nx, ny = p["no"]; w, h = 1920 + 2 * nx, 1080 + 2 * ny; cx, cy = c["cam"][0] - c["cam"][1], c["cam"][0] + c["cam"][1]; k = U / E.TR
    if not c.get("tu_do"): px, py = np.clip(960 + cx * E.TR * R, 960 / k, 1920 - 960 / k), np.clip(540 - cy * E.TR / 2, 540 / k, 1080 - 540 / k); cx, cy = (px - 960) / (E.TR * R), (540 - py) / (E.TR / 2)
    can = lambda x, y, h_=0.: (w / 2 + ((x - y) - cx) * U * R, h / 2 - ((x + y) - cy) * U / 2 - U * R * h_)
    T.CO = (w, h); T.GIAY = tuple(round(v * T.TL) for v in T.CO); f = D / f"gpt/{ma}/noi-kho.png"
    if not f.exists():
        to = Image.new("RGBA", (w, h)); E.ngoai(ma, can, to); a = np.asarray(to.convert("RGB")).astype(float); kin = np.asarray(Image.open(D / f"{ma}-kin.png").convert("RGB"), float); ng = np.asarray(Image.open(D / f"gpt/dan-{ma}-phong.png").convert("L").filter(ImageFilter.MaxFilter(41))) == 0; v = a[ny:ny + 1080, nx:nx + 1920][ng]; b = (a - v.mean(0)) / v.std(0) * kin[ng].std(0) + kin[ng].mean(0)      # tông phần nới khớp với phần ngoài vách của chính khung này
        g = np.zeros((h, w)); q = np.minimum(np.minimum(np.arange(1920)[None], np.arange(1920)[None, ::-1]), np.minimum(np.arange(1080)[:, None], np.arange(1080)[::-1, None])); g[ny:ny + 1080, nx:nx + 1920] = np.clip(q / 50, 0, 1); g[tuple(np.s_[ny + 290:ny + 640, nx:nx + 235])] *= np.clip(np.hypot((np.arange(235)[None] - 40) / 185, (np.arange(350)[:, None] - 175) / 165) * 8 - 7, 0, 1) if ma == "KH05" else 1; b = b * (1 - g[..., None]); b[ny:ny + 1080, nx:nx + 1920] += kin * g[ny:ny + 1080, nx:nx + 1920, None]; Image.fromarray(np.uint8(np.clip(b, 0, 255))).save(f)
    return np.asarray(Image.open(f).convert("RGB"), np.float32), can, (nx, ny)


def mat_na(ma, G, d):
    dich = lambda P_: [(x + d[0], y + d[1]) for x, y in P_]; T.MON = {t: (n, c, [dich(q) for q in da], []) for t, (n, c, da) in PHONG[ma]["mon"].items()}; ra = T.mat_na(G)
    if "holo" in PHONG[ma]:
        v = T.dac(dich(PHONG[ma]["holo"])); s = v & (G[..., 2] - G[..., 0] > 62) & (G.mean(2) > 125); s = nd.binary_dilation(nd.binary_fill_holes(nd.binary_opening(s)), iterations=2)
        for m in ra.values(): s &= ~m
        ra["Holo bãi vỡ"] = s
    return ra


def soi(ma, ra):
    G, can, d = nap(ma); ms = mat_na(ma, G, d); q = G * .8; g = np.random.default_rng(5)
    for t, m in ms.items(): q[m] = q[m] * .6 + g.integers(60, 255, 3) * .4; q[m & ~nd.binary_erosion(m, iterations=2)] = (90, 255, 90); print(t, int(m.sum()), "px")
    Image.fromarray(np.uint8(np.clip(q, 0, 255))).crop((d[0] + 380, d[1] + 20, d[0] + 1880, d[1] + 1000)).save(ra)


def dung(ma, ra, soi_=None):
    sys.path.insert(0, str(D.parents[2] / "art/tools/file-ve")); import file_ve as FV
    p = PHONG[ma]; G, can, d = nap(ma); (w, h), TL = T.CO, T.TL; dn = T.den_sang(G).astype(np.float32); P = G * (1 - .5 * dn[..., None]); S = G - P; ms = mat_na(ma, G, d)
    x0, y0, x1, y1 = p["hat"]; q = P[y0 + d[1]:y1 + d[1], x0 + d[0]:x1 + d[0]]; q = q - np.dstack([nd.gaussian_filter(q[..., i], 4, mode="reflect") for i in range(3)]); q = np.concatenate([q, q[:, ::-1]], 1); q = np.concatenate([q, q[::-1]], 0); hat = np.tile(q, (h // q.shape[0] + 1, w // q.shape[1] + 1, 1))[:h, :w].astype(np.float32) * .5
    mem = lambda m: nd.gaussian_filter(nd.binary_dilation(m).astype(np.float32), .7); moi = lambda m, n: nd.binary_erosion(m, iterations=n)
    trong = np.zeros((h, w), bool); trong[d[1]:d[1] + 1080, d[0]:d[0] + 1920] = np.asarray(Image.open(D / f"gpt/dan-{ma}-phong.png").convert("L")) > 127
    for m in ms.values(): trong |= nd.binary_dilation(m, iterations=3)
    san_ = T.dac([can(*q) for q in E.hinh8(ma, .1)]) & trong; che = np.zeros((h, w), bool)
    for m in ms.values(): che |= m
    che = nd.binary_dilation(che, iterations=4); A = P
    ys, xs = np.nonzero(trong); z = np.s_[max(0, ys.min() - 40):ys.max() + 41, max(0, xs.min() - 40):xs.max() + 41]; A = P.copy(); a = A[z]      # chỉ tính trong khung phòng cho đỡ bộ nhớ
    for v in (san_[z], (trong & ~san_)[z]): a = np.where(v[..., None], T.lap(a, moi(v & ~che[z], 2), v & che[z], hat[z]), a).astype(np.float32)
    A[z] = a; B = P.copy(); k = nd.distance_transform_edt(~moi(~trong[z], 3), return_distances=False, return_indices=True); B[z] = P[z][k[0], k[1]]; lop = lambda t, m, rgb=P: T.lop(t, rgb, mem(m))      # vành dưới chân vách: lấy điểm ngoài vách gần nhất
    ngoai = [dict(ten="Vỏ, nóc và bờ xác tàu", con=[lop("Hình", ~moi(trong, 12), B)])]; san = [dict(ten=f"{ma} nền", con=[lop("Hình", trong, A)])]; l1 = []
    for t, m in list(ms.items())[::-1]:
        if t == "Holo bãi vỡ": continue
        n, c, _ = p["mon"][t]; con = [lop("Hình", m)]
        if t == "Bàn holo": con.insert(0, lop("Holo bãi vỡ", ms["Holo bãi vỡ"]))
        (l1 if n == "L1" else san).append(dict(ten=f"{t} {c}".strip(), con=con))
    co = S.max(2) > 1.2; al = S.max(2) / 255; mau = S / np.maximum(S.max(2), 1e-3)[..., None] * 255; sang = []
    for t, m in [*ms.items(), ("sàn và vách", trong), ("ngoài vách", ~trong)]:
        q = co & (nd.binary_dilation(m, iterations=4) if t in ms else m); co = co & ~q
        if q.sum() > 60: sang.append(T.lop(f"Đèn {t[0].lower() + t[1:]}", mau, np.where(q, al, 0), hoa_tron="Linear Dodge"))
    mx, my = (round(v * TL) for v in can(*p["moc"])); mc = Image.new("RGBA", (25, 25)); g = ImageDraw.Draw(mc); g.line((12, 0, 12, 24), fill="#FFFFFF", width=2); g.line((0, 12, 24, 12), fill="#FFFFFF", width=2); ng = Image.open(D / "mon/viet.png").convert("RGBA"); ng = ng.resize((round(ng.width * 108 / ng.height), 108), Image.LANCZOS); rp = Image.new("RGBA", T.GIAY); ImageDraw.Draw(rp).polygon([tuple(v * TL for v in can(*q)) for q in E.hinh8(ma, 0)], outline="#FF4060", width=3)
    kin = dict(ten="(thả hình vào nhóm này)", anh=mc, x=mx - 12, y=my - 12, hien=False); Q = dict(hoa_tron="Pass Through")
    hd = [dict(ten="Người cao 1 u", anh=ng, x=mx - ng.width // 2, y=my - 100, khoa=True, hien=False), dict(ten="Ranh phòng", anh=rp, x=0, y=0, khoa=True, hien=False), dict(ten="Mốc {};{}".format(*p["moc"]), anh=mc, x=mx - 12, y=my - 12, khoa=True)]
    cay = [dict(ten="Hướng dẫn (không xuất)", khoa=True, con=hd), dict(ten="L0 Tiền cảnh", con=[kin], **Q), dict(ten="Ánh sáng", con=sang[::-1], **Q), dict(ten="L1 Đồ", con=l1[::-1], **Q), dict(ten="Sàn", con=san[::-1], **Q), dict(ten="Ngoài vách", con=ngoai, **Q), *[dict(ten=t, con=[kin], **Q) for t in ("L2 Gần", "L3 Giữa", "L4 Xa")]]
    del B; to = np.zeros((T.GIAY[1], T.GIAY[0], 3), np.float32); phu = np.zeros(to.shape[:2])      # kiểm: ghép lại phải ra tranh gốc
    for n in ngoai + san + l1:
        for m in n["con"][::-1]: v = np.asarray(m["anh"], np.float32); z = np.s_[m["y"]:m["y"] + v.shape[0], m["x"]:m["x"] + v.shape[1]]; k = v[..., 3:] / 255; to[z] = to[z] * (1 - k) + v[..., :3] * k; phu[z] = 1 - (1 - phu[z]) * (1 - k[..., 0])
    nen_ = to * 0
    for n in ngoai + san[:1]:
        for m in n["con"]: v = np.asarray(m["anh"], np.float32); z = np.s_[m["y"]:m["y"] + v.shape[0], m["x"]:m["x"] + v.shape[1]]; k = v[..., 3:] / 255; nen_[z] = nen_[z] * (1 - k) + v[..., :3] * k
    for m in sang: v = np.asarray(m["anh"], np.float32); z = np.s_[m["y"]:m["y"] + v.shape[0], m["x"]:m["x"] + v.shape[1]]; to[z] += v[..., :3] * v[..., 3:] / 255
    goc = np.clip(np.dstack([np.asarray(Image.fromarray(G[..., i].astype(np.float32)).resize(T.GIAY, Image.BICUBIC, box=(0, 0, min(w, T.GIAY[0] / TL), min(h, T.GIAY[1] / TL)))) for i in range(3)]), 0, 255); le = np.abs(np.clip(to, 0, 255) - goc).max(2); print(f"{ma}: lệch trung bình {le.mean():.2f} mức, 99% dưới {np.percentile(le, 99):.0f}, thủng {int((phu < .98).sum())} px, {len(l1)} món L1, {len(san)} món Sàn, {len(sang)} đèn")
    if soi_: Image.fromarray(np.uint8(np.clip(to, 0, 255))).save(Path(soi_) / f"{ma}-ghep.png"); Image.fromarray(np.uint8(np.clip(nen_, 0, 255))).save(Path(soi_) / f"{ma}-nen.png")
    assert le.mean() < 2 and (phu < .98).sum() == 0
    with tempfile.TemporaryDirectory() as t: x, y = Path(t) / "a.psd", Path(t) / "a.pcraft"; FV.psd(x, T.GIAY, cay); FV.cli("convert", x, y); Path(ra).write_bytes(y.read_bytes())
    print(f"{ra}: {T.GIAY[0]} x {T.GIAY[1]}, {Path(ra).stat().st_size / 1e6:.0f} MB")


if __name__ == "__main__":
    {"soi": soi, "dung": dung}[sys.argv[1]](*sys.argv[2:])
