"""ART-76: tách tranh Cảng giờ giao thương thành cảnh KH07-giao-thuong, camera cố định ở (0; 0), cỡ khung 6,5. python -B -X utf8 tach_cang.py <ra.pcraft>
Nền giữ nguyên cả tranh, món ở L1 là bản cắt nằm đúng trên nền nên không cần lấp chỗ khuất: camera không trôi và không món nào bị ẩn."""
import sys, tempfile, numpy as np
from pathlib import Path
from PIL import Image, ImageDraw
from scipy import ndimage as nd
import khoi_cang as C, tach_c1 as T
D = Path(__file__).resolve().parent; VIEN = 36      # px nới mỗi bên bằng cách lật gương, để rung màn không hở mép
Q = 1920 / 1672; q = lambda *p: [(x * Q + VIEN, y * Q + VIEN) for x, y in p]
MON = {
    "Máy chế [1,2x1,2 cao 1,4]": [(527, 565), (585, 530), (645, 563), (651, 616), (661, 632), (656, 656), (602, 688), (578, 686), (506, 645), (506, 622), (522, 610)],
    "Quầy ba ô [0,8x3,0 cao 0,5]": [(571, 514), (617, 484), (664, 513), (664, 526), (674, 522), (721, 552), (719, 565), (731, 560), (777, 594), (777, 617), (732, 651), (676, 616), (674, 604), (655, 602), (645, 563), (590, 530), (571, 546)],
    "Kệ cất [1,0x0,8 cao 0,5]": [(745, 650), (803, 608), (854, 641), (853, 669), (795, 711), (747, 684)],
    "Bình làm mát [0,84x0,84 cao 1,0]": [(361, 546), (383, 530), (384, 495), (410, 480), (438, 497), (440, 530), (461, 548), (459, 563), (410, 593), (361, 563)],
    "Khay chất thải [0,9x0,9 cao 0,3]": [(597, 713), (652, 671), (706, 712), (705, 729), (652, 761), (599, 731)],
    "Trụ neo 1 trái [0,44x0,5 cao 1,75]": [(636, 197), (664, 181), (693, 198), (692, 291), (665, 314), (657, 309), (656, 240), (637, 250)],
    "Trụ neo 1 phải [0,44x0,5 cao 1,75]": [(818, 72), (845, 55), (872, 72), (871, 166), (846, 185), (820, 169)],
    "Trụ neo 2 trái [0,5x0,44 cao 1,75]": [(1058, 75), (1085, 57), (1113, 73), (1111, 169), (1087, 184), (1059, 166)],
    "Trụ neo 2 phải [0,5x0,44 cao 1,75]": [(1237, 205), (1265, 186), (1294, 203), (1292, 294), (1265, 317), (1239, 301)],
    "Trụ neo 3 trái [0,44x0,5 cao 0,8]": [(1059, 543), (1090, 526), (1121, 543), (1119, 611), (1092, 631), (1061, 613)],
    "Trụ neo 3 phải [0,44x0,5 cao 0,8]": [(1240, 423), (1268, 405), (1296, 422), (1294, 476), (1270, 496), (1242, 479)],
    "Vách gần tây": [(290, 602), (318, 586), (322, 566), (500, 684), (694, 802), (674, 812), (676, 872)],
    "Vách gần nam trái": [(738, 813), (1060, 580), (1062, 613), (1062, 640), (738, 868)],
    "Vách gần nam phải": [(1296, 425), (1360, 376), (1372, 392), (1296, 448)],
    "Trụ góc nam [0,6x0,6 cao 0,6]": [(673, 812), (707, 792), (739, 812), (739, 881), (707, 902), (675, 886)]}
RONG_MAY, GOC_MAY = 182, (668, 795)      # bề ngang máy và góc dưới của đế, px khung 1920
DEN = {"Đèn cửa neo 1": (C.DOCK[0], (0, 1)), "Đèn cửa neo 2": (C.DOCK[1], (1, 0)), "Đèn cửa neo 3": (C.DOCK[2], (0, -1))}
MAY = {}      # mặt nạ máy vẽ riêng, px khung 1920
def dat_may(a):
    """Máy phân loại vẽ riêng (gpt/CANG/may-01.png) đặt đè lên máy trong tranh phòng, góc dưới của đế trùng chỗ cũ."""
    m = np.asarray(Image.open(D / "gpt/CANG/may-01.png").convert("RGB"), np.float32); xanh = m[..., 1] - np.maximum(m[..., 0], m[..., 2]); v = nd.binary_opening(xanh < 60, iterations=2); l, _ = nd.label(v); v = l == np.bincount(l.ravel())[1:].argmax() + 1; v = nd.binary_erosion(nd.binary_fill_holes(v) & ~(nd.binary_opening(xanh > 90, iterations=3)), iterations=1); g = np.maximum(m[..., 0], m[..., 2]); m[..., 1] = np.minimum(m[..., 1], g + 12 * ~nd.binary_dilation(~v, iterations=6))
    im = Image.fromarray(np.uint8(np.clip(np.dstack([m, nd.gaussian_filter(v.astype(np.float32), .8) * 255]), 0, 255))); im = im.crop(im.getbbox()); k = RONG_MAY / im.width; im = im.resize((RONG_MAY, round(im.height * k)), Image.LANCZOS); x, y = round(GOC_MAY[0] - RONG_MAY / 2), round(GOC_MAY[1] - im.height); t = Image.new("RGBA", a.size); t.paste(im, (x, y)); al = np.asarray(t.getchannel("A"), np.float32) / 255
    b = np.asarray(a, np.float32) * (1 - .34 * np.clip(nd.gaussian_filter(np.roll(al, (7, 4), (0, 1)), 7), 0, 1))[..., None]; MAY["m"] = al > .5; q_ = np.asarray(t, np.float32)[..., :3] * np.array((.93, .88, .93)); return Image.fromarray(np.uint8(np.clip(b * (1 - al[..., None]) + q_ * al[..., None], 0, 255)))
def tranh():
    a = dat_may(Image.open(D / "gpt/CANG/phong-01.png").convert("RGB").resize((1920, 1080), Image.LANCZOS)); return np.pad(np.asarray(a, np.float32), ((VIEN, VIEN), (VIEN, VIEN), (0, 0)), mode="reflect")
def dung(ra):
    sys.path.insert(0, str(D.parents[2] / "art/tools/file-ve")); import file_ve as FV
    G = tranh(); h, w = G.shape[:2]; T.CO, T.TL, T.LE = (w, h), 108 / C.U, (0, 0); T.GIAY = tuple(round(v * T.TL) for v in T.CO); can = lambda *p: tuple(v + VIEN for v in C.P(*p)); da = lambda ds: np.asarray((lambda m: (ImageDraw.Draw(m).polygon(ds, fill=255), m)[1])(Image.new("L", (w, h)))) > 127
    dn = T.den_sang(G); dn = np.maximum(dn, nd.grey_closing(dn, size=(9, 9)) * np.clip((G.mean(2) - 150) / 25, 0, 1)).astype(np.float32); P_ = G * (1 - .5 * dn[..., None]); S = G - P_; mem = lambda m: nd.gaussian_filter(m.astype(np.float32), .7); lop = lambda t, m, rgb=P_: T.lop(t, rgb, mem(m))
    ms = {t: da(q(*p)) for t, p in MON.items()}; ms["Máy chế [1,2x1,2 cao 1,4]"] = np.pad(MAY["m"], VIEN); che = np.zeros((h, w), bool); cat = {}      # món gần camera hơn thì giữ trọn, món sau nó bỏ phần bị đè
    for t in ("Trụ góc nam [0,6x0,6 cao 0,6]", "Khay chất thải [0,9x0,9 cao 0,3]", "Vách gần tây", "Vách gần nam trái", "Vách gần nam phải", "Máy chế [1,2x1,2 cao 1,4]", "Kệ cất [1,0x0,8 cao 0,5]", *ms): 
        if t not in cat: cat[t] = ms[t] & ~che; che |= ms[t]
    san = da([can(*p) for p in ((-6.5, -4), (6.5, -4), (6.5, 4), (-6.5, 4))]); m1 = np.maximum(S.max(2), 1e-3)[..., None]; sang = [T.lop("Đèn và màn trong phòng", S / m1 * 255, np.where(S.max(2) > 1.2, S.max(2) / 255, 0), hoa_tron="Linear Dodge")]; Y, X = np.mgrid[:h, :w]
    for t, ((u, v), (a, b)) in DEN.items():      # quầng ngọc ở hai trụ và vệt ấm trên ngưỡng cửa: game bật khi dock có tàu
        k = np.zeros((h, w, 3), np.float32)
        for s in (-1, 1): x, y = can(u + (s * C.CUA if b else 1.55), v + (s * C.CUA if a else 1.55 * b), .9 if b >= 0 else .4); e = np.hypot(X - x, Y - y); k += np.exp(-(e / 34) ** 2)[..., None] * np.array((24, 70, 66)) + np.exp(-(e / 105) ** 2)[..., None] * np.array((7, 24, 23))
        x, y = can(u + a * 1.0, v + b * .9); k += np.exp(-(((X - x) / 150) ** 2 + ((Y - y) / 88) ** 2))[..., None] * np.array((40, 27, 15)); mx = np.maximum(k.max(2), 1e-3)[..., None]; sang.append(T.lop(t, k / mx * 255, np.where(k.max(2) > 2, k.max(2) / 255, 0), hoa_tron="Linear Dodge"))
    mx, my = (round(v * T.TL) for v in can(0, 0)); mc = Image.new("RGBA", (25, 25)); g = ImageDraw.Draw(mc); g.line((12, 0, 12, 24), fill="#FFFFFF", width=2); g.line((0, 12, 24, 12), fill="#FFFFFF", width=2); pt = dict(hoa_tron="Pass Through"); kin = dict(ten="(thả hình vào nhóm này)", anh=mc, x=mx - 12, y=my - 12, hien=False)
    cay = [dict(ten="Hướng dẫn (không xuất)", khoa=True, con=[dict(ten="Mốc 0;0", anh=mc, x=mx - 12, y=my - 12, khoa=True)]), dict(ten="L0 Tiền cảnh", con=[kin], **pt), dict(ten="Ánh sáng", con=sang[::-1], **pt), dict(ten="L1 Đồ", con=[dict(ten=t, con=[lop("Hình", m)]) for t, m in cat.items()], **pt), dict(ten="Sàn", con=[dict(ten="Sàn Cảng", con=[lop("Hình", san)])], **pt), dict(ten="Ngoài vách", con=[dict(ten="Bến và mái Cradle", con=[T.lop("Hình", P_, 1 - nd.gaussian_filter(nd.binary_erosion(san, iterations=4).astype(np.float32), .7))])], **pt), *[dict(ten=t, con=[kin], **pt) for t in ("L2 Gần", "L3 Giữa", "L4 Xa")]]
    with tempfile.TemporaryDirectory() as t: x, y = Path(t) / "a.psd", Path(t) / "a.pcraft"; FV.psd(x, T.GIAY, cay); FV.cli("convert", x, y); Path(ra).write_bytes(y.read_bytes())
    print(T.GIAY, len(cat), "món L1", Path(ra).stat().st_size // 10 ** 6, "MB"); s = G * .7
    for i, (t, m) in enumerate(cat.items()): s[m] = s[m] * .7 + np.random.default_rng(i).integers(40, 255, 3) * .45
    return Image.fromarray(np.uint8(np.clip(s, 0, 255)))
if __name__ == "__main__": C.tu_ma(); dung(sys.argv[1]).save(sys.argv[2])
