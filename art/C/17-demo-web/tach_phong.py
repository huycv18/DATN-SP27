"""ART-53 nhóm D, đợt thử: phòng C1 của Station Cinder thành một ảnh nền và các lớp che, kèm at, anchor, foot.
Tranh gốc vẽ bằng khung_c1_v2.py nên phép chiếu và gốc tọa độ trùng CinderScene của bản web. Giữ đúng cỡ tranh, không phóng.
python -X utf8 tach_phong.py -> greybox-web/anh/tam-concept/D/*.webp, khai-bao-D.json, to-kiem-D.png"""
import json, subprocess, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
sys.dont_write_bytecode = True
C = Path(__file__).resolve().parent; CIN = C.parent / "16-concept-art-v2/cinder-trong"; WEB = C.parents[2] / "projects/game-moi/greybox-web"; RA = WEB / "anh/tam-concept/D"
sys.path[:0] = [str(CIN), str(C.parent / "16-concept-art-v2/icon-vat-pham")]
from ghep_c1_v2 import bot_vang, font                                                                          # noqa: E402
import khung_c1_v2 as k1                                                                                 # noqa: E402
from khung_c6_v2 import ch                                                                         # noqa: E402

K = 1672 / 1920; PXU = round(k1.U1 * K, 2); P = lambda x, z, h=0: tuple(v * K for v in ch(x, z, h))       # map ra px của tranh gốc
hop = lambda x0, z0, x1, z1: [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]
CUA = [(937, 281), (1102.5, 400), (1102.5, 490), (918, 358.5), (936, 345)]                                 # lòng cửa sang C2, để trong cho thấy phòng sau
VO = [(740, 67), (1348, 501), (1348, 614), (1324, 630), (927, 912.5), (905.7, 899), (839, 851), (754.7, 791), (732.5, 804), (700, 780.5), (683, 767), (662, 763), (632, 743), (624, 729), (602, 719), (566, 693), (541, 676), (521, 655), (512, 655), (482, 634.5), (482, 596), (343, 499), (319.5, 486), (319.5, 370)]
TROI = [[(398, 722), (401, 706), (408, 702), (483, 699.5), (492, 703), (585.5, 808), (585, 823), (577, 826.5), (500, 832), (491, 829)], [(412, 633), (429.5, 638), (435.5, 667), (412, 660.5)], [(672, 798), (683, 803), (689.5, 829), (670, 825)]]      # cánh cửa bung và hai mảnh, trôi ngoài vỏ
# lớp che: (đường cắt trên tranh gốc, chân đế trên map, cao u)
LOP = {
    "tay-bac": ([(342, 469), (365, 453), (439.5, 508), (483, 538), (483, 596), (342, 498.5)], hop(-.5, 8.7, 0, 12), .55),
    "tru-bac": ([(482.5, 506), (520, 480), (547, 499), (593.5, 533), (593, 552), (578, 552), (569, 562.5), (559.5, 562), (559.5, 612), (547, 623), (517, 655), (512, 655), (482.5, 634.5)], hop(-.8, 8, .15, 8.7), 2.3),
    "tru-nam": ([(700, 714), (715, 705), (734, 696), (747, 688), (754, 675.5), (779.5, 691), (779.5, 749), (776, 746), (754, 761), (754, 790.5), (732.5, 804), (700, 780.5)], hop(-.8, 3.3, .15, 4), 1.5),
    "tay-nam": ([(754, 761), (776, 746), (858, 806.5), (924.5, 854.5), (905.7, 868), (905.7, 899), (839, 851), (754, 791)], hop(-.5, 0, 0, 3.3), .55),
    "nam": ([(905.7, 868), (924.5, 854.5), (1302.7, 586), (1322.5, 601.5), (1324, 630), (927, 912.5), (905.7, 899)], hop(-.5, -.5, 8.5, 0), .55),
    "dong-nam": ([(1102.5, 398), (1108, 385), (1108, 358.8), (1129.5, 344), (1348, 501), (1348, 614), (1324, 630), (1322.5, 601.5), (1302.7, 586), (1279, 602), (1137, 502), (1123, 505), (1102.5, 490)], hop(8, 0, 8.5, 4), 2.4),
    "ngang-cua": ([(918, 265), (936, 278), (1102.5, 398), (1108, 385), (1108, 358.8), (1129.5, 344), (933.5, 207), (913, 222), (913, 245)], hop(8, 4, 8.5, 8), 2.4),
    "dong-bac": ([(936, 278), (918, 265), (913, 245), (913, 222), (933.5, 207), (740, 67), (741, 97), (741, 227), (895, 343), (916, 358), (936, 345.5)], hop(8, 8, 8.5, 12.5), 2.4),
}


def che(co, *hinh):
    m = Image.new("L", (co[0] * 4, co[1] * 4)); [ImageDraw.Draw(m).polygon([(4 * x, 4 * y) for x, y in q], fill=255) for q in hinh]; return m.resize(co, Image.LANCZOS)


def tach():
    RA.mkdir(parents=True, exist_ok=True); goc = bot_vang(Image.open(CIN / "gen/c1-v2-a-1.png").convert("RGB")); m = np.asarray(che(goc.size, VO)).astype(float) * (1 - np.asarray(che(goc.size, CUA)) / 255.)
    viec = {"nen": (m, (0, 0), None, None), "hanh-lang-tam": (np.asarray(che(goc.size, CUA)), (8, 4), None, None), "canh-cua-troi": (np.asarray(che(goc.size, *TROI)), (-4, 6), None, None)}
    for t, (q, chan, cao) in LOP.items(): viec[t] = (np.minimum(np.asarray(che(goc.size, q)), m if t != "nam" else 255), tuple(chan[0]), chan, cao)
    bang, hinh = {}, {}
    for t, (a, at, foot, cao) in viec.items():
        im = goc.convert("RGBA"); im.putalpha(Image.fromarray(np.asarray(a).round().astype("uint8"))); x0, y0, x1, y1 = im.getbbox(); o = (x0 - 4, y0 - 4, x1 + 4, y1 + 4); im = im.crop(o); u, v = P(*at); ten = f"PH-C1_{t}"
        im.save(RA / f"{ten}.webp", quality=90, method=6, exact=False); hinh[t] = im
        bang[ten] = {"type": "room", "file": f"tam-concept/D/{ten}.webp", "pxPerU": PXU, "at": list(at), "anchor": [round(u - o[0], 1), round(v - o[1], 1)], **({"foot": foot, "h": cao} if foot else {}), "nguon": "art/C/16-concept-art-v2/cinder-trong/gen/c1-v2-a-1.png"}
    (RA / "khai-bao-D.json").write_text(json.dumps({"images": bang, "use": {"room:C1": list(bang)}}, ensure_ascii=False, indent=1) + "\n", "utf8"); return hinh, bang


NGUOI = {"1": (-.6, 7.5), "2": (.47, 4.42), "3": (3.2, .62), "4": (7.0, 5.0), "5": (8.65, 5.9), "6": (9.7, 7.2)}; BK = .4       # chỗ đứng thử


def thu_tu(bang):
    """Thứ tự vẽ lấy thẳng từ sortScene của game, lớp che dùng chân đế khai trong file."""
    vat = [{"t": t[6:], "poly": b["foot"], "h": b["h"]} for t, b in bang.items() if "foot" in b] + [{"t": n, "poly": [[x + BK * np.cos(i * np.pi / 4), z + BK * np.sin(i * np.pi / 4)] for i in range(8)], "h": 1.25} for n, (x, z) in NGUOI.items()]
    js = "import {screenBox,sortScene} from './src/render/hinh.mjs';const v=JSON.parse(process.argv[1]);for(const i of v){i.box=screenBox(i.poly,i.h);i.key=i.poly.reduce((s,p)=>s+p[0]+p[1],0)/i.poly.length}console.log(JSON.stringify(sortScene(v).map(i=>i.t)))"
    return json.loads(subprocess.run(["node", "--input-type=module", "-e", js, "--", json.dumps(vat)], cwd=WEB, capture_output=True, text=True, check=True).stdout)


def to_kiem(hinh, bang, S=83):
    to = Image.new("RGB", (1920, 1080), "#121236"); d = ImageDraw.Draw(to); f = S / PXU; OX, OY = 1215, 1027; M = lambda x, z, h=0: (OX + (x - z) * .7071 * S, OY - ((x + z) * .5 + h * .7071) * S)
    viet = Image.open(C.parent / "16-concept-art-v2/nhan-vat/dang/viet-bay-1.png").convert("RGBA"); viet = viet.crop(viet.getbbox()); viet = viet.resize((round(viet.width * S / viet.height), S), Image.LANCZOS)
    def dan(t): b = bang[f"PH-C1_{t}"]; im = hinh[t]; q = im.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS); x, y = M(*b["at"]); to.paste(q, (round(x - b["anchor"][0] * f), round(y - b["anchor"][1] * f)), q)
    for t in ("canh-cua-troi", "hanh-lang-tam", "nen"): dan(t)
    day = thu_tu(bang)
    for t in day:
        if t in NGUOI: x, y = M(*NGUOI[t], .25); to.paste(viet, (round(x - viet.width / 2), round(y - S)), viet)
        else: dan(t)
    V = json.loads((WEB.parent / "ban-giao/greybox-web/greybox-map.json").read_text("utf8"))["CinderScene"]["Walls"]
    for w in V:                                                                                          # viền va chạm của game quanh C1, trên mặt phẳng chơi
        (x, z), (a, b) = w["Center"], w["Size"]; q = [max(x - a / 2, -.2), max(z - b / 2, -.2), min(x + a / 2, 8.2), min(z + b / 2, 12.2)]
        if q[0] < q[2] and q[1] < q[3]: q = [M(*p) for p in hop(*q)]; d.line(q + q[:1], fill=(255, 70, 210), width=2)
    for n, (x, z) in NGUOI.items():
        q = [M(x + BK * np.cos(i * np.pi / 16), z + BK * np.sin(i * np.pi / 16)) for i in range(33)]; d.line(q, fill=(255, 220, 90), width=2); u, v = M(x, z, .25); v -= S + 15; d.ellipse((u - 13, v - 13, u + 13, v + 13), fill=(38, 42, 79), outline=(255, 220, 90), width=2); d.text((u, v), n, font=font(17), fill=(255, 220, 90), anchor="mm")
    d.text((36, 26), "Nhóm D, thử phòng C1", font=font(28), fill="#F3EFE6")
    for i, t in enumerate((f"Cỡ thật {S} px mỗi u, tranh gốc {PXU} px mỗi u", "Hình tạm, từ concept AI", "Hồng: vách va chạm của game", "Vàng: thân người, bán kính 0,4 u", "Thứ tự vẽ do hàm của game tính")): d.text((36, 74 + i * 27), t, font=font(18, False), fill="#BEBCD8")
    for i, t in enumerate(("1  Trước trụ bắc của cửa khí", "2  Sau trụ nam", "3  Sau vách nam thấp", "4  Trước khung cửa sang C2", "5  Vừa qua cửa, sau xà ngang", "6  Trong C2, bị vách đông cao che")): d.text((1540, 74 + i * 27), t, font=font(18, False), fill="#F3EFE6")
    to.save(C / "to-kiem-D.png"); return day


if __name__ == "__main__":
    h, b = tach(); day = to_kiem(h, b); i = day.index
    assert i("1") > i("tru-bac") and i("2") < i("tru-nam") and i("3") < i("nam") and i("4") > i("ngang-cua") and max(i("5"), i("6")) < min(i("ngang-cua"), i("dong-nam")), day
    print("thứ tự vẽ:", day); print({t: v.size for t, v in h.items()}, sum(p.stat().st_size for p in RA.iterdir()) // 1024, "KB")
