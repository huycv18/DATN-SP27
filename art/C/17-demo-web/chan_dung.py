"""ART-53 D3: chân dung bốn người cho khung thoại, tách từ ảnh biểu cảm đã duyệt của Concept Art v2. Chỉ đọc concept, không chỉnh mặt.
python -B -X utf8 chan_dung.py      -> greybox-web/anh/tam-concept/chan-dung/*.webp, khai-bao-chan-dung.json và to-kiem-chan-dung.png
Có bản mới cùng tên file, cùng cách xếp ô thì chỉ cần chạy lại, rồi soi mắt và răng trên tờ kiểm: vùng GIU đo theo mặt hiện tại. Script và màu của hai thư mục nguồn được gọi thẳng, không chép."""
import contextlib, io, json, os, sys, zlib
from importlib.util import find_spec
from pathlib import Path
from types import ModuleType
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as nd
D = Path(__file__).resolve().parent; V2 = D.parent / "16-concept-art-v2"
RA = D.parents[2] / "projects/game-moi/greybox-web/anh/tam-concept/chan-dung"
CO = 512
TEN = {"viet": ("binh_thuong", "vui", "lo", "quyet_tam", "dau", "met", "so_ngat", "ngac_nhien"), "ingrid": ("binh_thuong", "buc", "tap_trung", "vui", "met"), "linh": ("binh_thuong", "lich_su", "boi_roi", "lo", "cuoi_nguong")}
TEN["niamh"] = TEN["viet"]
sys.path.insert(0, str(V2 / "nguoi")); os.chdir(V2 / "nguoi")
import ghep_bieu_cam as G, ghep_xoay as GX

def ingrid_linh(ai):
    """Gọi chính hàm dựng tờ đã duyệt, bắt từng ô đã tách nền trước khi dán lên tờ. Khóa lệnh ghi file để không đụng thư mục nguồn."""
    o, luu, tranh, bang = [], Image.Image.save, G.o_tranh, dict(G.NGUOI)
    try:
        Image.Image.save = lambda *a, **k: None; G.o_tranh = lambda to, d, c, x, y, t: o.append(c)
        if ai in G.NGUOI: v = list(G.NGUOI[ai]); v[2] = (CO, CO); G.NGUOI[ai] = tuple(v)      # tờ duyệt thu còn 434 px, ở đây lấy gần cỡ gốc 500
        with contextlib.redirect_stdout(io.StringIO()): os.chdir(V2 / "nguoi"); G.ingrid() if ai == "ingrid" else G.nguoi(ai)
    finally: Image.Image.save, G.o_tranh = luu, tranh; G.NGUOI.update(bang)
    return o

def viet_niamh(ai):
    """Ô cắt và cách kéo màu như nhan-vat/ghep_bieu_cam.py. File đó vẽ ngay khi nạp nên không gọi thẳng được."""
    for m in ("ghep_xoay", "ghep_to", "hang_xoay"): sys.modules.pop(m, None)
    if "cv2" not in sys.modules and not find_spec("cv2"): sys.modules["cv2"] = ModuleType("cv2")
    sys.path.insert(0, str(V2 / "nhan-vat")); import ghep_xoay as N
    loc, dich = (N.cam, N.CAM) if ai == "viet" else (N.hong, N.HONG); o = []
    for luot in "ab":
        a = np.asarray(Image.open(V2 / f"nhan-vat/gen/bieu-cam-{ai}-{luot}-1.png").convert("RGB"), float); im = Image.fromarray(N.keo(a, loc(a), dich).round().astype("uint8"))
        for k in range(4):
            px, py = (14, 782)[k % 2], (16, 528)[k // 2]; c = im.crop((px, py - 12, px + 740, py + 480)); c.paste(G.MUC, (0, c.height - 3, c.width, c.height)); o.append(GX.tach(c, 9).crop((0, 0, c.width, c.height - 3)))
    return o

def lech(a, b):
    """Độ dời (x, y) đưa b về khớp a, tính trên cả đầu. Sai khác được chặn trần nên mắt, miệng đổi không kéo lệch."""
    def x(im, k): n = Image.new("RGBA", im.size, (150, 150, 160, 255)); n.alpha_composite(im); return np.asarray(n.convert("L").resize((im.width // k, im.height // k), Image.BOX), float)
    dx = dy = 0
    for k, r in ((8, 6), (2, 6), (1, 2)):
        A, B = x(a, k), x(b, k); A, B = A[: A.shape[0] * 3 // 4], B[: B.shape[0] * 3 // 4]; e = 60 // k + r; l = {}
        for v in range(round(dy / k) - r, round(dy / k) + r + 1):
            for u in range(round(dx / k) - r, round(dx / k) + r + 1): l[u, v] = np.minimum(np.abs(np.roll(B, (v, u), (0, 1)) - A)[e:-e or None, e:-e or None], 40).mean()
        u, v = min(l, key=l.get); dx, dy = u * k, v * k
    return dx, dy, round(l[u, v], 1)

# chỗ có màu trắng xám thật (mắt, răng, kính, áo), bước dò khe nền không được đụng. Tọa độ trên hình 512 đã xuất
GIU = {"viet": [[(254, 49), (350, 49), (380, 118), (417, 135), (417, 333), (254, 333)], [(64, 22), (340, 22), (350, 60), (254, 144), (64, 144)]],
       "niamh": [[(375, 180), (476, 180), (476, 222), (472, 228), (472, 245), (460, 285), (440, 335), (425, 352), (398, 350), (396, 338), (375, 335)], [(240, 30), (480, 30), (480, 120), (240, 130)], [(282, 270), (383, 270), (380, 332), (383, 360), (404, 364), (430, 364), (512, 420), (512, 512), (120, 512), (160, 470), (262, 425), (275, 335)]],
       "ingrid": [[(235, 130), (435, 130), (435, 262), (235, 262)], [(280, 270), (415, 270), (415, 400), (280, 400)], [(100, 476), (129, 470), (135, 445), (146, 437), (165, 437), (400, 480), (512, 512), (0, 512)]]}      # Linh vẽ trên nền chàm xám, không có khe nào sót nên không cần

def sach(c, nen, ai):
    """tach() của tờ duyệt chỉ cần đẹp trên nền xám sáng. Ở đây bỏ nốt nền kẹt giữa các sợi tóc và trả mép ngoài về đúng màu mực, để không còn viền sáng trên nền tối."""
    a = np.asarray(c, float); al = a[..., 3:] / 255; g = a[..., :3] * al + nen * (1 - al); ngoai = al[..., 0] < .05; lech_ = np.abs(g - nen).max(2)
    x0, y0, S = KHUNG[ai]; k_giu = Image.new("L", c.size)
    for q in GIU.get(ai, ()): ImageDraw.Draw(k_giu).polygon([(x * S / CO + x0, y * S / CO + y0) for x, y in q], fill=255)
    xam = (g.min(2) > 130) & (np.ptp(g, 2) < 24) & (lech_ < 70) & (np.asarray(k_giu) == 0) & (ai in GIU)
    for _ in range(3):      # khe sau lộ ra khi khe trước đã bỏ
        l, n = nd.label(xam & ~ngoai); xa = nd.distance_transform_edt(~ngoai)
        for i, o in enumerate(nd.find_objects(l), 1):
            if xa[o][l[o] == i].min() <= 14: ngoai[o] |= l[o] == i
    v = nen - np.array(G.MUC, float); k = ((nen - g) @ v) / (v @ v); du = np.abs(g - nen + k[..., None] * v).max(2); k = np.clip(k * 1.08, 0, 1)
    pha = (k < .9) & (du < 34) & (nd.distance_transform_edt(~ngoai) <= 4)      # điểm lẫn giữa nền và nét mực
    pha = nd.binary_propagation(ngoai, mask=ngoai | pha) & ~ngoai; a = a.copy(); a[..., 3][ngoai] = 0; a[pha, :3] = G.MUC; a[..., 3][pha] = 255 * k[pha]
    con = nd.binary_dilation(ngoai | pha) & ~ngoai & ~pha; a[..., 3][con] = 255; a[con, :3] = g[con]
    kin = (np.asarray(k_giu) > 0) & (nd.distance_transform_edt(al[..., 0] >= .05) > 6); assert (a[..., 3][kin] < 250).mean() < .01 if kin.any() else True, f"{ai}: bước làm sạch ăn vào mắt, răng hoặc áo"
    return Image.fromarray(a.round().clip(0, 255).astype("uint8"), "RGBA")

# khung vuông cắt trên ô nguồn (x, y, cạnh), chung cho mọi mặt của một người. Việt lấy hẹp quanh mặt và cổ: tranh gốc dừng ngay trên áo trong, lấy rộng nhìn như cởi trần
KHUNG = {"viet": (140, 30, 355), "niamh": (48, 8, 480), "ingrid": (0, 0, 434), "linh": (31, -8, 500)}
# Linh nghiêng đầu khác nhau ở từng ô nên phép dò tự động không bắt được. Điểm giữa hai mắt, đo tay trên ô 512 px. Ảnh nguồn đổi thì đo lại.
MAT_LINH = ((344, 204), (338, 224), (316, 188), (344, 220), (338, 211)); CRC_LINH = 3948891644
NGUON = {"viet": "nhan-vat/gen/bieu-cam-viet-{}-1.png", "niamh": "nhan-vat/gen/bieu-cam-niamh-{}-1.png", "ingrid": "nguoi/gen/bieu-cam-ingrid-a-1.png", "linh": "nguoi/gen/bieu-cam-linh-a-1.png"}

def cat(c, dx, dy, x, y, S):
    """Cắt khung vuông sau khi dời (dx, dy), phóng về CO px trên nền nhân sẵn alpha để mép không ám."""
    o = Image.new("RGBa", (S, S)); o.paste(c.convert("RGBa"), (dx - x, dy - y)); return o.resize((CO, CO), Image.LANCZOS).convert("RGBA")

def to_kiem(hinh):
    F = lambda n: ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf", n); TROI, SANG = (13, 20, 48), (222, 221, 226); W = 4 * CO + 5 * 16
    to = Image.new("RGB", (W, 96 + CO + 40 + 4 * 2 * 176 + 8), TROI); d = ImageDraw.Draw(to); d.text((16, 8), "ART-53: chân dung bốn người cho Demo web", font=F(30), fill="#FFFFFF"); d.text((16, 52), "Ảnh AI, concept, dùng tạm cho Demo web. Hàng đầu cỡ 512, dưới là cỡ 160 trên nền tối và nền sáng.", font=F(18), fill="#DCD9F2")
    for i, (ai, t) in enumerate((("viet", "binh_thuong"), ("niamh", "lo"), ("ingrid", "vui"), ("linh", "boi_roi"))): to.paste(hinh[ai, t], (16 + i * (CO + 16), 88), hinh[ai, t]); d.text((20 + i * (CO + 16), 88), f"{ai}_{t}", font=F(18), fill="#DCD9F2")
    for r, ai in enumerate(TEN_THU_TU):
        for n in range(2):
            y = 96 + CO + 32 + (r * 2 + n) * 176; d.rectangle((0, y - 8, W, y + 168), fill=(TROI, SANG)[n]); d.text((16, y + 60), ai, font=F(22), fill=(SANG, TROI)[n])
            for k, t in enumerate(TEN[ai]): h = hinh[ai, t].resize((160, 160), Image.LANCZOS); x = 130 + k * 240; to.paste(h, (x, y), h); d.multiline_text((x + 162, y + 100), t.replace("_", "\n"), font=F(15), fill=(SANG, TROI)[n])
    to.save(D / "to-kiem-chan-dung.png")
TEN_THU_TU = ("viet", "niamh", "ingrid", "linh")

if __name__ == "__main__":
    RA.mkdir(parents=True, exist_ok=True); hinh, bang = {}, {}
    if zlib.crc32((V2 / NGUON["linh"]).read_bytes()) != CRC_LINH: sys.exit("Ảnh nguồn của Linh đã đổi: đo lại MAT_LINH rồi ghi CRC_LINH = %d" % zlib.crc32((V2 / NGUON["linh"]).read_bytes()))
    for ai in ("ingrid", "linh", "viet", "niamh"):      # hai người đầu dùng module của nguoi/, phải chạy trước
        o = ingrid_linh(ai) if ai in ("ingrid", "linh") else viet_niamh(ai); assert len(o) == len(TEN[ai])
        n = np.asarray(Image.open(V2 / NGUON[ai].format('a')).convert('RGB'), float); nen = np.median(n[10:24, 30:110].reshape(-1, 3), 0); o = [sach(c, nen, ai) for c in o]
        for k, (t, c) in enumerate(zip(TEN[ai], o)):
            dx, dy, du = (MAT_LINH[0][0] - MAT_LINH[k][0], MAT_LINH[0][1] - MAT_LINH[k][1], 0) if ai == "linh" else lech(o[0], c); assert du < 10, f"{ai}_{t} lệch {du}, đầu không trùng ô bình thường, xem lại"
            h = hinh[ai, t] = cat(c, dx, dy, *KHUNG[ai]); f = RA / f"{ai}_{t}.webp"; h.save(f, quality=74, alpha_quality=100, method=6)
            bang[f"{ai}_{t}"] = {"type": "portrait", "file": f"tam-concept/chan-dung/{ai}_{t}.webp", "nguoi": ai, "state": t, "nguon": NGUON[ai].format("ab"[k // 4])}; print(ai, t, "dời", dx, dy, f.stat().st_size)
    tong = sum(f.stat().st_size for f in RA.glob("*.webp")); print(len(bang), "hình, tổng", tong); assert tong < 1e6
    (RA / "khai-bao-chan-dung.json").write_text(json.dumps({"images": bang}, ensure_ascii=False, indent=1), "utf8"); to_kiem(hinh)
