"""Tờ dẫn dựng Linh 3D (GD-182, ART-96). Cùng cách với dan.py của Ingrid, đo thẳng trên turnaround-linh-v6.png đã duyệt, không vẽ mới, không gọi GPT.
python -B -X utf8 dan_linh.py -> so-do-linh.json, to-dan-linh.png"""
import json
import numpy as np
from PIL import Image, ImageDraw, ImageFont
import dan
D = dan.D; im = Image.open(dan.TR.with_name("turnaround-linh-v6.png")).convert("RGB"); c = np.asarray(im, "f4"); DINH, CHAN = 170, 820; CAO = CHAN - DINH; U = 1.05 / CAO
GIUA = dict(T=426, N=1172, S=1558); O = dict(T=(300, 166, 540, 824), G=(695, 166, 905, 824), N=(1095, 166, 1265, 824), S=(1445, 166, 1675, 824))
nen = np.median(c[60:90, 700:1200].reshape(-1, 3), 0); mat = np.abs(c - nen).sum(2) > 26; mat[169:172] = False; mat[819:822] = False; dan.O, dan.mat, dan.c = O, mat, c; B = {g: dan.bong(g) for g in O}
def be(g, y): h = np.where(B[g][y - O[g][1]])[0]; return h.min() + O[g][0], h.max() + O[g][0]
EO = (1521, 1593)      # mép eo ở góc sau, đo bằng mắt: kẽ giữa tay và eo bị bong() lấp mất
KHOP = dict(co=((426, 250), 1180), vai=((366, 290), 1180), khuyu=((348, 385), 1181), coTay=((338, 460), 1178), eo=((426, 373), 1166), hong=((405, 478), 1172), goi=((406, 632), 1173), coChan=((405, 782), 1174))
RONG = {"đầu, kể cả tai nghe": (("T", 212), ("N", 212)), "khăn trùm vai": (("S", 312), ("N", 300)), "chỗ rộng nhất, hai cổ tay": (("S", 455), None), "gấu áo": (("T", 566), ("N", 566)), "hai chân, ngang gối": (("T", 632), ("N", 632)), "hai cổ chân": (("T", 772), ("N", 772))}
MAU = {"Da": ((508, 492, 6), (1172, 490, 8)), "Tóc": ((1558, 215, 18),), "Áo khoác": ((1558, 520, 30), (1600, 480, 12)), "Quần": ((406, 640, 10), (1172, 640, 12)), "Khăn, viền, tai nghe": ((1558, 282, 14), (478, 340, 12), (1187, 213, 9)), "Sóng vàng": ((478, 391, 8), (1148, 398, 8)), "Sóng lục": ((478, 420, 8), (1148, 429, 7)), "Đai": ((446, 373, 4), (1556, 373, 9)), "Máy bảng": ((360, 480, 8), (1628, 460, 5)), "Giày": ((447, 802, 9), (1168, 806, 8))}
def chay():
    R = {k: {n: round(float(np.ptp(be(*v))) * U, 2) for n, v in zip(("truoc", "nghieng"), ab) if v} for k, ab in RONG.items()}; R["eo, riêng thân"] = dict(truoc=round((EO[1] - EO[0]) * U, 2)); h = KHOP["hong"][0][1]; sau = np.ptp(be("N", 566)) / 2; dui = np.ptp(be("N", 585)) / 2; goc = float(np.degrees(np.arcsin((sau - dui) / (566 - h))))      # chân vung quá góc này thì đùi chạm mặt trong gấu áo
    j = dict(ghi_chu="GD-182. px của turnaround-linh-v6.png (1920 x 1080). Đơn vị u: cao 1,05 u tính tới đỉnh tai nghe. Cột trước của khăn, eo, cổ tay đo ở góc sau vì góc trước bị máy bảng và khăn che.", tranh="chinh/turnaround-linh-v6.png", KHUNG=dict(tren=0, lech=[0, 0, 0], giua=[GIUA[g] for g in "TNS"], dinh=DINH, cao=CAO), uMoiPx=round(U, 6),
        KHOP={k: [*v[0], v[1]] for k, v in KHOP.items()}, rongU=R, chanVungToiDaDo=round(goc), mau={k: dict(zip(("sang", "bong"), dan.mau(v))) for k, v in MAU.items()}, khanRoi=dict(truoc=[458, 292, 499, 446], nghieng=[1131, 292, 1164, 456]), mayBang=dict(truoc=[337, 417, 387, 497], rongU=round(50 * U, 2), caoU=round(80 * U, 2)))
    (D / "so-do-linh.json").write_text(json.dumps(j, ensure_ascii=False, indent=1) + "\n", "utf8", newline="\n"); return j
def to(j):
    F = lambda n, d=600: (lambda f: (f.set_variation_by_axes([d]), f)[1])(ImageFont.truetype(str(D.parents[2] / "projects/game-moi/greybox-web/phong/montserrat.woff"), n)); o = Image.new("RGB", (1920, 1590), "#ECEAF0"); d = ImageDraw.Draw(o); M = "#1D2045"; o.paste(im.crop((0, 155, 1920, 828)), (0, 60)); dy = -95; d.rectangle((0, 60, 290, 733), fill="#E6E6E6")
    d.text((30, 14), "Linh 3D, tờ dẫn dựng (GD-182). Cao 1,05 u tới đỉnh tai nghe", M, F(28, 700))
    for x in GIUA.values(): [d.line([(x, y), (x, y + 8)], fill="#D6309B", width=2) for y in range(76, 730, 16)]
    for g, t in (("T", "Trước"), ("G", "3/4, chỉ để soi"), ("N", "Nghiêng"), ("S", "Sau")): d.text(((O[g][0] + O[g][2]) / 2, 752), t, M, F(20, 700), "mm")
    ten = dict(co="cổ", vai="vai", khuyu="khuỷu", coTay="cổ tay", eo="eo", hong="hông", goi="gối", coChan="cổ chân")
    for k, ((x, y), z) in KHOP.items():
        for a, doi in ((x, 0), (2 * GIUA["T"] - x, 1), (z, 0)): (doi and k in ("co", "eo")) or d.ellipse((a - 6, y + dy - 6, a + 6, y + dy + 6), fill="#FFE14A", outline=M, width=2)
        d.text((190, y + dy + dict(eo=-7, khuyu=7).get(k, 0)), ten[k], M, F(15), "lm"); [d.line([(a, y + dy), (a + 5, y + dy)], fill="#8A88A0") for a in range(262, x - 8, 10)]
    y = 795; d.text((30, y), "Tỉ lệ (u)", M, F(22, 700)); d.text((330, y + 4), "trước", "#5A5870", F(16)); d.text((410, y + 4), "nghiêng", "#5A5870", F(16))
    for n, (k, v) in enumerate(j["rongU"].items()): t = y + 38 + n * 30; d.text((30, t), k, M, F(17)); [d.text((x, t), f"{v[a]:.2f}".replace(".", ","), M, F(17, 700)) for a, x in (("truoc", 335), ("nghieng", 425)) if a in v]
    d.text((560, y), "Màu từng mảng: sáng, bóng", M, F(22, 700))
    for n, (k, v) in enumerate(j["mau"].items()): x, t = 560 + n // 5 * 330, y + 38 + n % 5 * 46; d.rectangle((x, t, x + 48, t + 36), fill=v["sang"], outline=M); d.rectangle((x + 48, t, x + 84, t + 36), fill=v["bong"], outline=M); d.text((x + 94, t + 2), k, M, F(16)); d.text((x + 94, t + 21), f"{v['sang']} {v['bong']}", "#5A5870", F(12))
    d.text((1240, y), "Khối rời", M, F(22, 700))
    for n, t in enumerate(("1. Tai nghe: vành và hai chụp tròn, gắn vào đầu. Micro chỉ bên trái", "2. Khăn trùm vai: gắn ngực, phủ ngoài bắp tay", "3. Đuôi khăn: dải riêng hai khớp, chỉ rủ trước ngực trái", "4. Áo dưới đai: chuông xòe riêng, gắn hông, không gắn đùi", "5. Máy bảng: khối rời ở tay phải, cất được", "6. Hai túi hông: vẽ trên áo, không cần khối")): d.text((1240, y + 40 + n * 32), t, M, F(17))
    y = 1085; d.text((30, y), "Cỡ thật trong game, 962 x 325 và 1920 x 1080", M, F(22, 700)); d.rectangle((30, y + 40, 1890, 1570), fill="#4B4460"); x = 60
    for px in (42, 83):
        for g in "TNS":
            x0, y0, x1, y1 = O[g]; q = Image.fromarray(np.dstack([c[y0:y1, x0:x1], B[g] * 255]).astype("uint8")); k = px * 1.05 / CAO; q = q.convert("RGBa").resize((round(q.width * k), round(q.height * k)), Image.LANCZOS).convert("RGBA"); o.paste(q, (x, y + 150 - q.height), q); x += q.width + 24
        x += 40
    x += 30; d.text((x, y + 60), "Phải đọc ra ngay ở cỡ này:", "#FFFFFF", F(20, 700))
    for n, t in enumerate(("Cao và mảnh, áo xòe như cái chuông, hai chân thon thò ra dưới", "Hai chụp tai nghe tròn hai bên đầu, thấy được từ cả ba góc", "Mảng khăn tím ngang vai. Có dải khăn rủ là mặt trước, không có là lưng", "Áo màu ngà, không trắng gắt: phải tối hơn chữ và đèn trong phòng")): d.text((x, y + 96 + n * 30), "- " + t, "#EAF1FF", F(18, 500))
    for n, t in enumerate((f"Dáng đi: bước nhẹ, đặt chân gần đường giữa. Chân vung quá {j['chanVungToiDaDo']} độ thì đùi xuyên gấu áo, khi đó gấu phải đưa theo chân.", "Tay phải ôm máy bảng sát hông, ít vung. Tay trái vung nhẹ, tay khép gần người, không dang như Ingrid.", "Giơ tay lên tai nghe hay bấm bảng thì mép khăn trên bắp tay phải nâng theo, không để tay chọc qua khăn.", "Đuôi khăn chậm hơn thân một nhịp. Mặt cắt nguyên từ tranh, không vẽ lại. Tím trầm, không dùng màu slot của bốn người chơi.")): d.text((60, y + 250 + n * 36), t, "#EAF1FF", F(18, 500))
    d.text((60, y + 400), "Cổ chân chỉ rộng chừng 1,3 px trên điện thoại. Viền nuốt mất chân thì làm viền mỏng đi, không làm chân to ra.", "#EAF1FF", F(18, 500)); q = Image.open(D.parent / "29-nguoi-tram/to-duyet.png").convert("RGB").crop((1370, 272, 1590, 442)); o.paste(q.resize((440, 340), Image.LANCZOS), (1435, y + 55)); o.save(D / "to-dan-linh.png")
if __name__ == "__main__": j = chay(); assert all(.02 < v < .95 for r in j["rongU"].values() for v in r.values()), j["rongU"]; to(j); print(j["rongU"], j["chanVungToiDaDo"]); print(j["mau"])
