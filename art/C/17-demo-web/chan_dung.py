"""ART-53 D3: chân dung bốn người cho khung thoại, tách từ ảnh biểu cảm đã duyệt của Concept Art v2. Chỉ đọc concept, không chỉnh mặt.
python -B -X utf8 chan_dung.py [viet|niamh|ingrid|linh]   (không ghi tên thì xuất cả) -> greybox-web/anh/tam-concept/chan-dung/*.webp, khai-bao-chan-dung.json và to-kiem-chan-dung.png
Ảnh nguồn đổi thì đo lại MAT, rồi soi mắt và răng trên tờ kiểm. Script và màu của hai thư mục nguồn được gọi thẳng, không chép."""
import io, json, os, subprocess, sys, time, zlib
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

# Ingrid, Linh bản chốt v6, Niamh bộ tóc xõa, Việt cắt rộng cho đủ búi tóc và hai vai (ART-61). Mỗi mặt: (ảnh, x, y của điểm giữa hai mắt trên ảnh đó, số lần phóng). Ingrid tập trung cúi đầu nên để mắt thấp hơn 12 px cho búi tóc không chạm mép. Đo tay, ảnh nguồn đổi thì đo lại rồi ghi CRC.
NG = "nguoi/chinh/"; TO_I, LA, LB = NG + "bieu-cam-ingrid-v6.png", NG + "gen/linh-v6-bc-a-1.png", NG + "gen/linh-v6-bc-b-1.png"; NA, NB = (f"nhan-vat/chinh/gen/niamh-mat4{l}-1.png" for l in "ab"); VA, VB = (f"nhan-vat/gen/bieu-cam-viet-{l}-1.png" for l in "ab")
MAT = {"ingrid": ((TO_I, 522, 247, 1.45), (TO_I, 1044, 250, 1.45), (TO_I, 1569, 257, 1.45), (TO_I, 783, 753, 1.45), (TO_I, 1303, 756, 1.45)), "linh": ((LA, 376, 181, 1.2), (LA, 911, 195, 1.2), (LA, 1517, 168, 1.2), (LB, 510, 219, 1.0), (LB, 1184, 211, 1.0)), "niamh": tuple((f, 470 + 768 * (k % 2), 222 + 512 * (k // 2), 1.04) for f in (NA, NB) for k in range(4)), "viet": tuple((f, 400 + 768 * (k % 2), 146 + 512 * (k // 2), 1.15) for f in (VA, VB) for k in range(4))}
DICH = {"ingrid": (279, 282), "linh": (320, 217), "niamh": (400, 234), "viet": (384, 214)}      # chỗ của điểm giữa hai mắt trên hình 512, giữ đúng cỡ và chỗ của đầu như bộ trước
CRC = {TO_I: 3231372717, LA: 1378499652, LB: 1656839879, NA: 3361232427, NB: 861518149, VA: 2236367059, VB: 3813163352}
KHE = {TO_I: ((1401, 770), (1645, 254), (867, 775)), NA: ((514, 221), (1281, 220), (1282, 733))}      # nền kẹt giữa hai lọn tóc, màu lệch hẳn nền chung nên phải chỉ chỗ
def nap(f):
    im = Image.open(V2 / f).convert("RGB")
    if f not in (VA, VB): return im
    for m in ("ghep_xoay", "ghep_to", "hang_xoay"): sys.modules.pop(m, None)      # cách kéo màu cam như nhan-vat/ghep_bieu_cam.py, file đó vẽ ngay khi nạp nên không gọi thẳng được
    if "cv2" not in sys.modules and not find_spec("cv2"): sys.modules["cv2"] = ModuleType("cv2")
    sys.path.insert(0, str(V2 / "nhan-vat")); import ghep_xoay as N
    a = np.asarray(im, float); return Image.fromarray(N.keo(a, N.cam(a), N.CAM).round().astype("uint8"))

def bo_vai(h):
    """Tranh của Việt bị cắt ngang giữa bắp tay. Bo hai đầu vai và kẻ tiếp nét mực, để trên hộp thoại trắng không lộ đường cắt dọc."""
    n = 4; m = Image.new("L", (CO * n, CO * n), 0); d = ImageDraw.Draw(m); net = Image.new("L", m.size, 0); e = ImageDraw.Draw(net); q = np.linspace(0, np.pi / 2, 40)
    trai = [(80 - 77 * np.sin(v), 466 - 90 * np.cos(v)) for v in q[::-1]]; phai = [(448 + 61 * np.sin(v), 484 - 85 * np.cos(v)) for v in q]
    trai, phai = ([(x * n, y * n) for x, y in p] for p in ([(3, 530)] + trai, phai + [(509, 530)])); d.polygon(trai + phai, fill=255); d.rectangle((0, 0, CO * n, 375 * n), fill=255); d.rectangle((80 * n, 300 * n, 448 * n, CO * n), fill=255)
    for p in (trai, phai): e.line(p, fill=255, width=7 * n, joint="curve")
    m, net = (np.asarray(v.resize((CO, CO), Image.BOX), float) / 255 for v in (m, net)); a = np.asarray(h, float).copy(); co = a[..., 3] / 255; a[..., :3] += (np.array(G.MUC) - a[..., :3]) * net[..., None]; a[..., 3] = np.minimum(co, m) * 255; return Image.fromarray(a.round().astype("uint8"), "RGBA")

def tach_mat(ai):
    o = []
    for f, x, y, k in MAT[ai]:
        X, Y = DICH[ai]; L = round(CO / k) + 40; x0, y0 = round(x - X / k) - 20, round(y - Y / k) - 20; im = nap(f); W, H = im.size; nen = np.median(np.asarray(im)[2:12, 2:12].reshape(-1, 3), 0); c = Image.new("RGB", (L, L), tuple(int(v) for v in nen)); b = (max(0, x0), max(0, y0), min(W, x0 + L), min(H, y0 + L)); c.paste(im.crop(b), (b[0] - x0, b[1] - y0))
        a = np.asarray(GX.tach(c, 3) if ai == "linh" else c.convert("RGBA")).copy(); g = np.asarray(c).astype(float); phang, nho, du = {"ingrid": (1, 5, .6), "linh": (6, 40, 2), "niamh": (8, 12, 5), "viet": (8, 12, 5)}[ai]      # tờ Ingrid có nền đúng một màu nên chỉ nhận đúng màu đó, áo trắng chạm mép cắt không bị ăn. Ảnh Linh nền có hạt
        l, _ = nd.label(np.abs(g - nen).max(2) <= phang)
        for i, q in enumerate(nd.find_objects(l), 1):
            m = l[q] == i
            if m.sum() >= nho and np.abs(g[q][m].mean(0) - nen).max() < du: a[q][..., 3][m] = 0
        l, _ = nd.label((g.min(2) > 185) & (np.ptp(g, 2) < 30) & (a[..., 3] > 0))
        for u, v in KHE.get(f, ()):
            if 0 <= u - x0 < L and 0 <= v - y0 < L and (i := l[v - y0, u - x0]): m = l == i; assert m.sum() < 200; a[m, 3] = 0; a[nd.binary_dilation(m) & ~m & (a[..., 3] > 0)] = (*G.MUC, 255)
        for _ in range(3 if ai in ("niamh", "viet") else 0):      # bỏ mấy sợi tóc mảnh rời, trên nền tối chúng thành răng cưa. Bỏ nền kẹt xong lại lộ ra sợi mới nên lặp
            u, v = np.arange(L) + x0 - x, np.arange(L)[:, None] + y0 - y
            if ai == "viet": a[(u > np.interp(v, (-16, 0, 10, 20, 30, 45, 66), (43, 46.5, 52, 55.5, 57.5, 60, 64))) & (v >= -16) & (v <= 66), 3] = 0      # cắt sợi tóc trước mặt theo đúng viền ngoài của mũi, đo trên cả tám ô
            if ai == "viet": a[(np.abs(g - nen).max(2) < 110) & (np.ptp(g, 2) < 30) & (u > -215) & (u < -165) & (v > 90) & (v < 150), 3] = 0      # nền kẹt giữa các sợi dưới búi tóc
            day = a[..., 3] > 0; le = day & ~nd.binary_opening(np.pad(day, 9, "edge"), np.hypot(*np.mgrid[-3:4, -3:4]) < 3.2)[9:-9, 9:-9]; l, _ = nd.label(le, np.ones((3, 3))); n = np.bincount(l.ravel()); a[le & (n[l] >= np.where(u < -150, 6, 40)) & (ai == "niamh"), 3] = 0
            lo_ = np.abs(g - nen).max(2) < 60; lo_[y - y0 + 262:] = False; a[nd.binary_propagation(a[..., 3] == 0, mask=(a[..., 3] == 0) | lo_), 3] = 0      # nền kẹt giữa các sợi. Dừng trên mép cắt của tranh vì áo trắng ở đó không có viền
        l, _ = nd.label(a[..., 3] > 0); d = np.bincount(l.ravel()); d[0] = 0; a[..., 3] *= l == d.argmax()      # bỏ người bên cạnh và chữ trên tờ
        c = sach(Image.fromarray(a), nen).convert("RGBa"); o.append(c.transform((CO, CO), Image.AFFINE, (1 / k, 0, x - x0 - X / k, 0, 1 / k, y - y0 - Y / k), Image.BICUBIC).convert("RGBA"))
    return [bo_vai(h) for h in o] if ai == "viet" else o

def sach(c, nen):
    """tach() của tờ duyệt chỉ cần đẹp trên nền xám sáng. Ở đây trả mép ngoài về đúng màu mực, để không còn viền sáng trên nền tối."""
    a = np.asarray(c, float); al = a[..., 3:] / 255; g = a[..., :3] * al + nen * (1 - al); ngoai = al[..., 0] < .05
    v = nen - np.array(G.MUC, float); k = ((nen - g) @ v) / (v @ v); du = np.abs(g - nen + k[..., None] * v).max(2); k = np.clip(k * 1.08, 0, 1)
    pha = (k < .9) & (du < 34) & (nd.distance_transform_edt(~ngoai) <= 4)      # điểm lẫn giữa nền và nét mực
    pha = nd.binary_propagation(ngoai, mask=ngoai | pha) & ~ngoai; a = a.copy(); a[..., 3][ngoai] = 0; a[pha, :3] = G.MUC; a[..., 3][pha] = 255 * k[pha]
    con = nd.binary_dilation(ngoai | pha) & ~ngoai & ~pha; a[..., 3][con] = 255; a[con, :3] = g[con]
    return Image.fromarray(a.round().clip(0, 255).astype("uint8"), "RGBA")

def ghi(f, h):
    """OneDrive hay khóa file đang đồng bộ: nén xong mới ghi, bị khóa thì thử lại, ghi xong đọc lại để chắc file không dở dang."""
    b = io.BytesIO(); h.save(b, "WEBP", quality=74, alpha_quality=100, method=6)
    for n in range(8):
        try: f.write_bytes(b.getvalue()); break
        except OSError:
            if n == 7: raise
            time.sleep(1)
    Image.open(f).load()

CU = "1d6f229"      # commit còn đủ bộ chân dung trước ART-61, để so cỡ đầu
def to_kiem():
    """Bốn người cùng hàng trong khung thoại theo ui/kieu.mjs, cỡ thật 1080p, hàng trên hình mới, hàng dưới hình cũ. Phía dưới là đủ 26 mặt."""
    sys.path.insert(0, str(D.parent / "18-ui")); import to_bo2 as T
    canh = T.hinh("ui/tranh/tram-da-sua.webp").resize((1920, 1080)); m = np.zeros((1080, 1920)); m[702:] = np.linspace(0, .92, 378)[:, None]; canh = Image.fromarray((np.asarray(canh.convert("RGB")) * (1 - m[..., None]) + np.array((13, 16, 42)) * m[..., None]).astype("uint8")).convert("RGBA")
    def thoai(ai, im, chu):
        to = canh.copy(); d = ImageDraw.Draw(to); phai = ai in ("viet", "niamh"); ten = {"viet": "Việt", "niamh": "Niamh", "ingrid": "Ingrid", "linh": "Linh"}[ai]; w = max(170, 88 + T.rong(ten, 28, 700)); x = 1340 - w if phai else 580
        T.dat(to, "khung-chinh", 58 if phai else 440, 790, 1422, 276); im = im.resize((480, 480), Image.LANCZOS); to.alpha_composite(im, (1382 if phai else 58, 600)); T.dat(to, "the-ten", x, 760, w, 56); T.viet(d, x + w / 2, 788, ten, 28, "#FFFFFF", 700, "m"); T.viet(d, x, 880, chu, 24, "#1D2045", 500); return to.crop((1050, 560, 1890, 1080) if phai else (30, 560, 870, 1080)).convert("RGB")
    cu = lambda ai: Image.open(io.BytesIO(subprocess.run(["git", "show", f"{CU}:projects/game-moi/greybox-web/anh/tam-concept/chan-dung/{ai}_binh_thuong.webp"], capture_output=True, check=True, cwd=D).stdout)).convert("RGBA"); moi = lambda ai, t: Image.open(RA / f"{ai}_{t}.webp").convert("RGBA")
    o = Image.new("RGB", (3390, 2760), (13, 20, 48)); d = ImageDraw.Draw(o); T.viet(d, 12, 20, "Ảnh AI, concept, dùng tạm cho Demo web", 26, "#DCD9F2", 500)
    for i, ai in enumerate(("ingrid", "linh", "niamh", "viet")): o.paste(thoai(ai, moi(ai, "binh_thuong"), "Hình mới"), (i * 850, 40)); o.paste(thoai(ai, cu(ai), "Hình cũ"), (i * 850, 570))
    for i, (ai, t) in enumerate((a, t) for a in ("ingrid", "linh", "niamh", "viet") for t in TEN[a]): x, y = i % 9 * 376, 1110 + i // 9 * 420; h = moi(ai, t); o.paste(h.resize((370, 370), Image.LANCZOS), (x, y), h.resize((370, 370), Image.LANCZOS)); T.viet(d, x + 10, y + 392, f"{ai}_{t}", 26, "#DCD9F2", 500)
    o.crop((0, 0, 3390, 2370)).resize((1920, 1342), Image.LANCZOS).save(D / "to-kiem-chan-dung.png")

if __name__ == "__main__":
    ds = sys.argv[1:] or list(MAT); RA.mkdir(parents=True, exist_ok=True); kb = RA / "khai-bao-chan-dung.json"; bang = json.loads(kb.read_text("utf8"))["images"] if kb.exists() else {}      
    for f, v in CRC.items():
        c = zlib.crc32((V2 / f).read_bytes()); assert c == v, f"{f} đã đổi: đo lại MAT rồi ghi CRC {c}"
    for ai in sorted(ds, key=lambda a: a == "viet"):      # màu của Việt nạp module trùng tên với nguoi/, phải chạy sau cùng
        o = tach_mat(ai); assert len(o) == len(TEN[ai])
        for k, (t, h) in enumerate(zip(TEN[ai], o)): f = RA / f"{ai}_{t}.webp"; ghi(f, h); bang[f"{ai}_{t}"] = {"type": "portrait", "file": f"tam-concept/chan-dung/{ai}_{t}.webp", "nguoi": ai, "state": t, "nguon": MAT[ai][k][0]}; print(ai, t, f.stat().st_size)
    tong = sum(f.stat().st_size for f in RA.glob("*.webp")); print(len(bang), "hình, tổng", tong); assert len(bang) == 26 and tong < 1e6
    kb.write_text(json.dumps({"images": bang}, ensure_ascii=False, indent=1), "utf8"); to_kiem()
