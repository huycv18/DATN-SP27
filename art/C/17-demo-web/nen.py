"""ART-53: hai hình nền cho Demo web, ghép từ tranh concept đã duyệt, không sinh ảnh, không chữ. Chỉ đọc 16-concept-art-v2/.
python -B -X utf8 nen.py      -> greybox-web/anh/tam-concept/nen/nen-mo-dau.webp, nen-ket-chuong.webp, khai-bao-nen.json và to-kiem-nen.png"""
import json, sys
from importlib.util import find_spec, module_from_spec, spec_from_file_location
from pathlib import Path
from types import ModuleType
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from scipy import ndimage as nd
D = Path(__file__).resolve().parent; V2 = D.parent / "16-concept-art-v2"; ANH = D.parents[2] / "projects/game-moi/greybox-web/anh"; RA = ANH / "tam-concept/nen"
W, H = 1920, 1080
def nap(ten, duong):
    """Nạp script nguồn theo đường dẫn, vì nhiều thư mục có file trùng tên."""
    s = spec_from_file_location(ten, duong); m = module_from_spec(s); sys.path.insert(0, str(duong.parent)); s.loader.exec_module(m); return m
def doc(p): return Image.open(p).convert("RGB").resize((W, H), Image.LANCZOS)
def bac(x, a, b): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
YY, XX = np.mgrid[0:H, 0:W].astype(float); CHAM = np.array((12, 14, 40), float)
def toi(im, m): m = m[..., None]; return Image.fromarray((np.asarray(im, float) * (1 - m) + CHAM * m).round().astype("uint8"))      # m: 0 giữ nguyên, 1 thành chàm tối
def quang(im, diem, mau, dam):
    """Quầng ấm cộng sáng kiểu screen quanh các đèn. diem: (x, y, bán kính)."""
    l = np.zeros((H, W))
    for x, y, r in diem: l = np.maximum(l, np.exp(-((XX - x) ** 2 + (YY - y) ** 2) / (2 * r * r)))
    a = np.asarray(im, float); s = np.array(mau, float) * dam * l[..., None]; return Image.fromarray((255 - (255 - a) * (255 - s) / 255).round().astype("uint8"))

CAO = {"viet": 1, "niamh": .94}      # u, Lead chốt 2026-12-24 (ART-61), trước đó Niamh 0,80
VIET_U = 130      # px cho 1 u, tức Việt đứng thẳng. Tranh minh họa, không theo cỡ trạm
NGUOI = (("niamh", 733, 812), ("viet", 888, 728))      # tâm hình
def mo_dau():
    im = doc(V2 / "vanh-dai/canh-v1-1.png"); a = np.asarray(im).astype(int)
    den, _ = nd.label((a[..., 0] > 235) & (a[..., 1] > 190) & (a[..., 2] < 185) & (a[..., 0] - a[..., 2] > 60) & (YY > 130) & (YY < 700) & (XX > 780)); diem = []      # ô kính tròn đang sáng của trạm
    for i, o in enumerate(nd.find_objects(den), 1):
        n = (den[o] == i).sum(); c = (o[1].stop - o[1].start, o[0].stop - o[0].start)
        if n > 60 and max(c) < 40: diem.append(((o[1].start + o[1].stop) / 2, (o[0].start + o[0].stop) / 2, 30))
    print("đèn trạm:", len(diem)); im = quang(im, diem, (255, 176, 84), .85); im = quang(im, [(1230, 350, 330)], (255, 170, 96), .16)
    im = toi(im, .55 * (1 - bac(XX, 420, 900)) + .28 * bac(YY, 700, 1080) * bac(XX, 500, 1100) + .30 * bac(XX, 1690, 1920))      # yên bên trái, hạ khung vỡ tiền cảnh để trạm sáng nhất
    if "cv2" not in sys.modules and not find_spec("cv2"): sys.modules["cv2"] = ModuleType("cv2")
    voi = nap("voi", V2 / "nhan-vat/voi.py"); san = nap("vanh_dai_dung", V2 / "vanh-dai/dung.py").an_sang; im = im.convert("RGBA")
    for ai, x, y in NGUOI:
        cao = Image.open(V2 / f"nhan-vat/dang/{ai}-bay-1.png").height; dg = cao / {"viet": 1, "niamh": .8}[ai]      # px mỗi u của hình rời theo ghep_bay.py. voi.py đo vòi theo số này nên giữ, phóng cả người lẫn vòi ở bước sau
        p = Image.open(V2 / f"nhan-vat/dang/{ai}-bay-3.png").convert("RGBA"); r = Image.new("RGBA", (p.width + 200, p.height + 200)); r.paste(p, (100, 100)); cx, cy, g, t = voi.CHO[f"{ai}-bay-3"]; voi.CHO["rong-" + ai] = (cx + 100, cy + 100, g, t); voi.VOI_U["rong"] = voi.VOI_U[ai]      # nới khung để lửa không bị cắt
        r = voi.gan(r, "rong-" + ai, dg, lua=True); f = VIET_U * CAO[ai] / cao; r = r.convert("RGBa").resize((round(r.width * f), round(r.height * f)), Image.LANCZOS).convert("RGBA").rotate(14, Image.BICUBIC, expand=True); r = san(r)
        lua = np.asarray(r).astype(int); m = (lua[..., 2] > 225) & (lua[..., 2] > lua[..., 0] + 14) & (lua[..., 3] > 120); yy, xx = np.nonzero(m); g = (x - r.width // 2, y - r.height // 2)
        im = quang(im.convert("RGB"), [(g[0] + xx.mean(), g[1] + yy.mean(), 26)], (120, 200, 255), .28).convert("RGBA"); im.alpha_composite(r, g)
    return im.convert("RGB")

def nguoi_tram(i, cao):
    """Việt (0), Niamh (1) mặc đồ trong trạm bản 2, góc 3/4, cắt từ turnaround. Tâm bề ngang của ảnh trả về là giữa hai bàn chân, vì tóc Niamh lệch hẳn về sau lưng."""
    ai, x0, x1 = (("viet", 640, 940), ("niamh", 690, 900))[i]
    a = np.asarray(Image.open(V2 / f"nhan-vat/chinh/turnaround-{ai}-v2.png").convert("RGB").crop((x0, 181, x1, 740)), float)      # giữa hai đường kẻ đỉnh đầu và đường chân
    nen = np.median(a[:4].reshape(-1, 3), 0); lech = np.abs(a - nen).max(2); n, k = nd.label(lech <= 3); to = np.bincount(n.ravel()); to[0] = 0; ngoai = nd.binary_propagation(np.isin(n, np.flatnonzero(to > 3)), np.ones((3, 3)), mask=(lech <= 15) | (a.min(2) > 212) & (np.ptp(a, axis=2) <= 7))      # nền xám phẳng, kể cả khe giữa tay và thân, giữa các lọn tóc, rồi lan ra chỗ pha nhạt và viền trắng do ảnh nguồn làm nét. Vải kem ngả ấm nên không bị ăn
    # điểm ảnh kề nền là nét mực hoặc tóc pha với nền: suy độ đục từ màu ruột gần nhất rồi trả lại màu đó
    trong = ~nd.binary_dilation(ngoai, np.ones((3, 3)), iterations=2); _, (iy, ix) = nd.distance_transform_edt(~trong, return_indices=True); ria = ~ngoai & ~trong; muc = np.minimum(a[iy, ix], nd.minimum_filter(a, (7, 7, 1)))
    al = np.where(ngoai, 0., 1.); q = ((nen - a) * (nen - muc)).sum(2) / np.maximum(((nen - muc) ** 2).sum(2), 1); al[ria] = np.clip(q, 0, 1)[ria]; mau = a.copy(); s = al[..., None]; mau = np.where((ria & (al > .05))[..., None], np.clip((a - nen * (1 - s)) / np.maximum(s, .05), 0, 255), np.where(ngoai[..., None], muc, a))
    p = Image.fromarray(np.dstack([mau, al * 255]).round().astype("uint8")); y = np.asarray(p)[-40:, :, 3] > 128; chan = np.flatnonzero(y.any(0)); tam = (chan[0] + chan[-1]) / 2; r = int(max(tam, p.width - tam)) + 1; o = Image.new("RGBA", (2 * r, p.height)); o.paste(p, (round(r - tam), 0)); b = o.getbbox(alpha_only=True); o = o.crop((0, b[1], o.width, b[3]))
    f = cao / o.height; return o.convert("RGBa").resize((round(o.width * f), cao), Image.LANCZOS).convert("RGBA")

def ket_chuong():
    e = nap("ember_canh", V2 / "ember-canh/ghep_v2.py"); e.nguoi = nguoi_tram; e.DUNG = ((0, -2.2, 2.75, 230), (1, -.45, 3.0, round(230 * CAO["niamh"]))); im = e.canh("sf3")      # cảnh SF3 bản 2 đã duyệt, trước khi in nhãn. ART-58: người phóng lên cho mặt bàn xưởng ngang hông Việt. ART-61: đồ trạm bản 2
    return toi(im, .76 * bac(XX, 1080, 1340) + .15 * bac(YY, 960, 1080) * (1 - bac(XX, 1080, 1340)))

# ---------------------------------------------------------------- tờ kiểm
F = lambda n, b=False: ImageFont.truetype("C:/Windows/Fonts/" + ("segoeuib.ttf" if b else "segoeui.ttf"), n)
VT = {"nen-mo-dau": 57, "nen-ket-chuong": 75}      # object-position theo chiều ngang, phần trăm
def cat(im, w, h, vt):
    """Như object-fit: cover."""
    k = max(w / W, h / H); r = im.resize((round(W * k), round(H * k)), Image.LANCZOS); x = round((r.width - w) * vt / 100); return r.crop((x, 0, x + w, h)).convert("RGBA")
def nut(d, x, y, w, t, chinh, k): d.rectangle((x, y, x + w, y + 52 * k), fill="#F26B1D" if chinh else "#1E2345", outline="#F26B1D" if chinh else "#A9A6D6", width=2); d.text((x + w / 2, y + 26 * k), t, font=F(round(22 * k), True), fill="#FFFFFF", anchor="mm")
def giao_dien(ten, im):
    k = im.height / 1080; d = ImageDraw.Draw(im)
    if ten == "nen-mo-dau":
        x = round(72 * k); l = Image.open(ANH / "the-novent-logo.png").convert("RGBA"); w = round(min(540 * k, .30 * im.width)); l = l.resize((w, round(l.height * w / l.width)), Image.LANCZOS); im.alpha_composite(l, (x, round(250 * k)))
        d.text((x, 340 * k), "Trạm hỏng rồi. Ra ngoài nhặt đồ về sửa.", font=F(round(25 * k)), fill="#FFFFFF")
        for i, t in enumerate(("Chơi tiếp", "Thế giới mới", "Cài đặt")): nut(d, x, (410 + i * 68) * k, 320 * k, t, i == 0, k)
        for i, (p, v) in enumerate((("W A S D", "Bay"), ("Chuột", "Ngắm, giữ chuột trái để dùng đồ"), ("E", "Nhặt, mở, về trạm"), ("Shift, Space", "Lướt nhanh, phanh"), ("Tab, M", "Túi đồ, bản đồ"), ("Esc", "Tạm dừng"))): y = (650 + i * 34) * k; d.text((x, y), p, font=F(round(20 * k), True), fill="#FFFFFF"); d.text((x + 150 * k, y), v, font=F(round(20 * k)), fill="#FFFFFF")
        d.text((x, 890 * k), "Cần bàn phím và chuột.", font=F(round(18 * k)), fill="#DCD9F2")
    else:
        w = 460 * k; x = im.width - w - round(60 * k); d.text((x, 300 * k), "Hết chương 1", font=F(round(48 * k), True), fill="#FFFFFF")
        for i, t in enumerate(("Đầu đẩy sáng lại một phần", "Ngày 14, 22 chuyến ra ngoài", "6 phiên giao thương", "", "Hết bản chơi thử. Cảm ơn bạn đã chơi!", "Bạn bí ở đâu? Thích đoạn nào?", "Kể cho người gửi link này nghe nhé.")): d.text((x, (390 + i * 38) * k), t, font=F(round(23 * k)), fill="#FFFFFF")
        nut(d, x, 690 * k, 215 * k, "Chơi tiếp", True, k); nut(d, x + 235 * k, 690 * k, 225 * k, "Về màn mở đầu", False, k)
    return im
def tuong_phan(im, o):
    """Chữ trắng trên điểm sáng nhất (phần trăm thứ 99) của vùng chữ."""
    a = np.asarray(im.convert("RGB").crop(o), float) / 255; a = np.where(a <= .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4) @ (.2126, .7152, .0722); return 1.05 / (np.percentile(a, 99) + .05)

if __name__ == "__main__":
    RA.mkdir(parents=True, exist_ok=True); bang = {}; to = Image.new("RGB", (1920, 2 * 860 + 60), (13, 20, 48)); d = ImageDraw.Draw(to); d.text((16, 12), "ART-53: hai hình nền cho Demo web", font=F(26, True), fill="#FFFFFF"); d.text((560, 20), "Ảnh AI, concept, dùng tạm. Chữ và nút trên tờ này là giả, hình thật không có chữ.", font=F(17), fill="#DCD9F2")
    for i, (ten, ham, vung) in enumerate((("nen-mo-dau", mo_dau, (0, 200, 640, 940)), ("nen-ket-chuong", ket_chuong, (1280, 290, 1870, 780)))):
        im = ham(); assert im.size == (W, H); f = RA / f"{ten}.webp"
        for q in range(88, 50, -4):
            im.save(f, quality=q, method=6)
            if f.stat().st_size < 400_000: break
        im = Image.open(f).convert("RGB"); tp = tuong_phan(im, vung); print(ten, "chất lượng", q, f.stat().st_size, "byte, tương phản chữ trắng", round(tp, 1)); assert f.stat().st_size < 400_000 and tp >= 7
        bang[ten] = {"type": "background", "file": f"tam-concept/nen/{ten}.webp", "objectPosition": f"{VT[ten]}% 50%", "vungChu": vung, "nguon": ("vanh-dai/canh-v1-1.png, nhan-vat/dang/*-bay-3.png, nhan-vat/voi.py", "ember-canh/ghep_v2.py (sf3 bản 2), nhan-vat/chinh/turnaround-*-v2.png")[i]}
        y = 60 + i * 860; to.paste(giao_dien(ten, cat(im, 1280, 720, VT[ten])).convert("RGB"), (0, y + 28)); to.paste(cat(im, 632, 356, VT[ten]).convert("RGB"), (1288, y + 28)); to.paste(giao_dien(ten, cat(im, 1024, 768, VT[ten])).resize((600, 450), Image.LANCZOS).convert("RGB"), (1288, y + 412))
        for x, yy, t in ((8, y + 3, f"{ten}, khung 1280 x 720"), (1296, y + 3, "Hình gốc, không chữ"), (1296, y + 387, "Khung 4:3, 1024 x 768")): d.text((x, yy), t, font=F(17, True), fill="#FFFFFF")
    (RA / "khai-bao-nen.json").write_text(json.dumps({"images": bang}, ensure_ascii=False, indent=1), "utf8"); to.save(D / "to-kiem-nen.png")
