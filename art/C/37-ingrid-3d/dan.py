"""Tờ dẫn dựng Ingrid 3D (GD-182, ART-96). Đo thẳng trên tranh xoay đã duyệt nguoi/chinh/turnaround-ingrid-v6.png, không vẽ mới, không gọi GPT.
python -B -X utf8 dan.py -> so-do-ingrid.json (tâm, khớp theo khuôn KHUNG và KHOP của tools/nhan-vat-3d/so_do.py, bề rộng, màu), to-dan-ingrid.png"""
import json, pathlib
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import binary_fill_holes, label
D = pathlib.Path(__file__).resolve().parent; TR = D.parent / "16-concept-art-v2/nguoi/chinh/turnaround-ingrid-v6.png"; im = Image.open(TR).convert("RGB"); c = np.asarray(im, "f4"); DINH, CHAN = 182, 738; CAO = CHAN - DINH; U = .95 / CAO
GIUA = dict(T=332, N=1092, S=1454); O = dict(T=(125, 178, 535, 742), G=(575, 178, 895, 742), N=(955, 178, 1235, 742), S=(1245, 178, 1665, 742), L=(1690, 95, 1870, 742))
nen = np.median(c[60:90, 700:1200].reshape(-1, 3), 0); mat = np.abs(c - nen).sum(2) > 26; mat[180:182] = False; mat[740:742] = False
def bong(g): x0, y0, x1, y1 = O[g]; m = binary_fill_holes(mat[y0:y1, x0:x1]); v, n = label(m); return v == 1 + np.argmax([(v == i).sum() for i in range(1, n + 1)])
B = {g: bong(g) for g in O}
def be(g, y): h = np.where(B[g][y - O[g][1]])[0]; return h.min() + O[g][0], h.max() + O[g][0]
KHOP = dict(co=((332, 288), 1098), vai=((213, 322), 1108), khuyu=((172, 408), 1106), coTay=((158, 494), 1100), eo=((332, 520), 1090), hong=((270, 572), 1096), goi=((250, 656), 1082), coChan=((238, 704), 1078))
RONG = {"đầu, ngang mắt": (244, 244), "vai": (318, 318), "chỗ rộng nhất, hai cẳng tay": (440, None), "bụng": (None, 440), "đai, kể cả tay": (525, 525), "bắp đùi": (600, 620), "cổ chân": (694, 694)}
MAU = {"Da": ((178, 430, 30), (182, 470, 16)), "Tóc": ((1453, 208, 16), (326, 198, 9)), "Áo, quần": ((1345, 430, 14), (1398, 640, 14), (1520, 640, 12)), "Tạp dề": ((330, 400, 46), (352, 560, 30)), "Da thuộc: túi, đai": ((1340, 556, 24), (232, 545, 20)), "Găng": ((158, 520, 16), (1636, 520, 14)), "Giày": ((236, 718, 14), (1080, 718, 18)), "Kim loại, kính": ((1785, 440, 22), (1725, 215, 14)), "Cuộn thảm": ((1570, 534, 26), (1205, 528, 12)), "Kìm đỏ": ((468, 506, 14), (1393, 512, 14))}
def mau(ds, do=False):      # sáng và bóng của một mảng: bỏ nét mực, chia hai nửa theo độ sáng
    p = np.concatenate([c[y - r:y + r, x - r:x + r].reshape(-1, 3) for x, y, r in ds]); p = p[p[:, 0] - p[:, 2] > 90] if do else p; l = p @ [.3, .59, .11]; p, l = p[l > np.percentile(l, 12)], l[l > np.percentile(l, 12)]; hx = lambda q: "#%02X%02X%02X" % tuple(np.median(q, 0).round().astype(int)); return hx(p[l >= np.percentile(l, 55)]), hx(p[l <= np.percentile(l, 22)])
def chay():
    M_ = {k: mau(v, k == "Kìm đỏ") for k, v in MAU.items()}; R = {}
    for k, (a, b) in RONG.items(): R[k] = dict(**({"truoc": round((be("T", a)[1] - be("T", a)[0]) * U, 2)} if a else {}), **({"nghieng": round((be("N", b)[1] - be("N", b)[0]) * U, 2)} if b else {}))
    j = dict(ghi_chu="GD-182. px của turnaround-ingrid-v6.png (1920 x 1080). Đơn vị u: cao 0,95 u tính tới đỉnh búi tóc.", tranh="chinh/turnaround-ingrid-v6.png", KHUNG=dict(tren=0, lech=[0, 0, 0], giua=[GIUA["T"], GIUA["N"], GIUA["S"]], dinh=DINH, cao=CAO), uMoiPx=round(U, 6),
        KHOP={k: [*v[0], v[1]] for k, v in KHOP.items()}, rongU=R, mau={k: dict(sang=a, bong=b) for k, (a, b) in M_.items()}, coLe=dict(o=O["L"], daiU=.8)); (D / "so-do-ingrid.json").write_text(json.dumps(j, ensure_ascii=False, indent=1) + "\n", "utf8", newline="\n"); return j
def to(j):
    F = lambda n, d=600: (lambda f: (f.set_variation_by_axes([d]), f)[1])(ImageFont.truetype(str(D.parents[2] / "projects/game-moi/greybox-web/phong/montserrat.woff"), n)); o = Image.new("RGB", (1920, 1500), "#ECEAF0"); d = ImageDraw.Draw(o); M = "#1D2045"; o.paste(im.crop((0, 90, 1920, 745)), (0, 60)); dy = -30; d.rectangle((0, 0, 1920, 60), fill="#ECEAF0"); d.rectangle((0, 60, 290, 148), fill="#E6E6E6"); d.rectangle((0, 140, 126, 715), fill="#E6E6E6")
    d.text((30, 14), "Ingrid 3D, tờ dẫn dựng (GD-182). Cao 0,95 u tới đỉnh búi tóc", M, F(28, 700))
    for g, x in GIUA.items(): [d.line([(x, y), (x, y + 8)], fill="#D6309B", width=2) for y in range(150, 712, 16)]
    for g, t in (("T", "Trước"), ("G", "3/4, chỉ để soi"), ("N", "Nghiêng"), ("S", "Sau"), ("L", "Cờ lê, khối rời")): d.text(((O[g][0] + O[g][2]) / 2, 735), t, M, F(20, 700), "mm")
    ten = dict(co="cổ", vai="vai", khuyu="khuỷu", coTay="cổ tay", eo="eo", hong="hông", goi="gối", coChan="cổ chân")
    for k, ((x, y), z) in KHOP.items():
        for a, doi in ((x, 0), (2 * GIUA["T"] - x, 1), (z, 0)): (doi and k in ("co", "eo")) or d.ellipse((a - 6, y + dy - 6, a + 6, y + dy + 6), fill="#FFE14A", outline=M, width=2)
        d.text((50, y + dy), ten[k], M, F(15), "lm"); [d.line([(a, y + dy), (a + 5, y + dy)], fill="#8A88A0") for a in range(120, x - 8, 10)]
    y = 790; d.text((30, y), "Tỉ lệ (u)", M, F(22, 700)); d.text((330, y + 4), "trước", "#5A5870", F(16)); d.text((410, y + 4), "nghiêng", "#5A5870", F(16))
    for n, (k, v) in enumerate(j["rongU"].items()): t = y + 38 + n * 30; d.text((30, t), k, M, F(17)); [d.text((x, t), f"{v[a]:.2f}".replace(".", ","), M, F(17, 700)) for a, x in (("truoc", 335), ("nghieng", 425)) if a in v]
    d.text((560, y), "Màu từng mảng: sáng, bóng", M, F(22, 700))
    for n, (k, v) in enumerate(j["mau"].items()): x, t = 560 + n // 5 * 330, y + 38 + n % 5 * 46; d.rectangle((x, t, x + 48, t + 36), fill=v["sang"], outline=M); d.rectangle((x + 48, t, x + 84, t + 36), fill=v["bong"], outline=M); d.text((x + 94, t + 2), k, M, F(16)); d.text((x + 94, t + 21), f"{v['sang']} {v['bong']}", "#5A5870", F(12))
    d.text((1240, y), "Khối rời", M, F(22, 700))
    for n, t in enumerate(("1. Búi tóc và kính trên trán: khối riêng, gắn vào đầu", "2. Vạt tạp dề dưới đai: tấm riêng, có hai khớp, đi thì đưa nhẹ", "3. Ba túi đai, cuộn thảm: gắn hông, không gắn đùi", "4. Túi vai: gắn bắp tay, xoay theo tay", "5. Cờ lê: khối rời, cầm tay hoặc dựng cạnh", "6. Găng tới cổ tay, cẳng tay trần: hai khối khác màu")): d.text((1240, y + 40 + n * 32), t, M, F(17))
    y = 1070; d.text((30, y), "Cỡ thật trong game, 962 x 325 và 1920 x 1080", M, F(22, 700)); d.rectangle((30, y + 40, 1890, 1480), fill="#4B4460"); x = 60
    for px in (42, 83):
        for g in ("T", "N", "S"):
            x0, y0, x1, y1 = O[g]; q = Image.fromarray(np.dstack([c[y0:y1, x0:x1], B[g] * 255]).astype("uint8")); k = px * .95 / CAO; q = q.convert("RGBa").resize((round(q.width * k), round(q.height * k)), Image.LANCZOS).convert("RGBA"); o.paste(q, (x, y + 150 - q.height), q); x += q.width + 18
        x += 40
    x += 30; d.text((x, y + 60), "Phải đọc ra ngay ở cỡ này:", "#FFFFFF", F(20, 700))
    for n, t in enumerate(("Vai rộng hơn nửa chiều cao, đầu nhỏ, búi tóc tròn trên đỉnh", "Mảng xanh tạp dề phía trước, chữ X xanh phía sau. Nhìn là biết quay mặt hay lưng", "Cẳng tay trần màu da, găng tối: hai khúc tương phản, thấy rõ tay đang làm gì", "Chân thon, giày nhỏ. Người nặng ở nửa trên")): d.text((x, y + 96 + n * 30), "- " + t, "#EAF1FF", F(18, 500))
    d.text((60, y + 250), "Dáng đi: bước ngắn, chắc. Vai đưa ngang nhiều hơn tay đưa trước sau, vì bụng và đai chặn tay. Tay để dang chừng 20 độ, không khép sát người.", "#EAF1FF", F(18, 500)); d.text((60, y + 284), "Quay người bằng cả thân trên, đầu quay trước một nhịp. Đứng yên thì chống tay lên đai hoặc tì cờ lê.", "#EAF1FF", F(18, 500))
    d.text((60, y + 330), "Màu da và nét lấy từ tranh đã duyệt. Mặt không vẽ lại. Tạp dề xanh trầm, không dùng màu slot của bốn người chơi.", "#EAF1FF", F(18, 500)); q = Image.open(D.parent / "29-nguoi-tram/to-duyet.png").convert("RGB").crop((380, 270, 640, 490)); o.paste(q.resize((390, 330), Image.LANCZOS), (1480, 1130)); o.save(D / "to-dan-ingrid.png")
if __name__ == "__main__": j = chay(); assert all(.05 < v < .95 for r in j["rongU"].values() for v in r.values()), j["rongU"]; to(j); print(j["rongU"]); print(j["mau"])
