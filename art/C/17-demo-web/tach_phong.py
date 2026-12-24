"""ART-53 nhóm D: sáu phòng của Station Cinder (C4 là vách sập, nằm trong C3 và C5) thành ảnh nền và các lớp che, kèm at, anchor, foot.
Tranh gốc vẽ theo khung cùng phép chiếu và gốc tọa độ với CinderScene của bản web. Giữ đúng cỡ tranh, không phóng.
Vách chung giữa hai phòng khai "room" (phòng nào thì hiện) và "shared" (phòng bên kia). Ảnh nền không chứa các vách đó.
python -X utf8 tach_phong.py [C1 C2 ...] -> greybox-web/anh/tam-concept/D/PH-*.webp, khai-bao-D.json, to-kiem-D-<phòng>.png"""
import json, subprocess, sys
from pathlib import Path
import numpy as np
from scipy.ndimage import binary_dilation, binary_erosion, binary_opening, label
from scipy.spatial import ConvexHull
from PIL import Image, ImageDraw
sys.dont_write_bytecode = True
C = Path(__file__).resolve().parent; CIN = C.parent / "16-concept-art-v2/cinder-trong"; WEB = C.parents[2] / "projects/game-moi/greybox-web"; RA = WEB / "anh/tam-concept/D"
sys.path[:0] = [str(CIN), str(C.parent / "16-concept-art-v2/icon-vat-pham")]
from ghep_c1_v2 import bot_vang, font                                                                    # noqa: E402
import phong_c6                                                                                          # noqa: E402
from cinder_phong import PHONG                                                                           # noqa: E402

BK = .4                                                                                                  # BodyRadius của người chơi


def che(co, *hinh):
    m = Image.new("L", (co[0] * 4, co[1] * 4)); [ImageDraw.Draw(m).polygon([(4 * x, 4 * y) for x, y in q], fill=255) for q in hinh]; return m.resize(co, Image.LANCZOS)


def bao(P, x0, z0, x1, z1, h, no=1.5):
    """Bóng của một hộp trên tranh, nở no px để trọn nét mực."""
    q = np.array([P(x, z, y) for x in (x0, x1) for z in (z0, z1) for y in (0, h)]); q = q[ConvexHull(q).vertices]; g = q.mean(0); v = q - g; return [tuple(p) for p in q + v / np.linalg.norm(v, axis=1)[:, None] * no]


def vo(im, p):
    """Dáng phòng: mọi thứ không phải nền trời, trong khung phòng. Nét mực viền ngoài gần màu trời nên nở lại 2 px."""
    if "vo" in p: return np.asarray(che(im.size, p["vo"])) / 255.
    (x0, z0, x1, z1), P = p["o"], p["P"]; a = np.asarray(im).astype(float); h = 2.4
    khung = np.asarray(che(im.size, [P(x0 - .55, z0 - .55), P(x1 + .55, z0 - .55), P(x1 + .55, z0 - .55, h), P(x1 + .55, z1 + .55, h), P(x0 - .55, z1 + .55, h), P(x0 - .55, z1 + .55)], *(bao(P, *q, 2) for q in p.get("them", ()))) ) > 127
    troi = np.median(a[:60, :60].reshape(-1, 3), 0); nen = np.abs(a - troi).max(2) < 17; m, _ = label(nen); g = np.bincount(m.ravel()); g[0] = 0; nen = m == g.argmax()
    m, _ = label(~nen & khung); g = np.bincount(m.ravel()); g[0] = 0; m = binary_dilation(m == g.argmax(), iterations=2) & khung
    return np.asarray(Image.fromarray((m * 255).astype("uint8")).resize((im.width * 2, im.height * 2), Image.BICUBIC).resize(im.size, Image.LANCZOS)) / 255.


def tach(ten, p):
    im, P = p["anh"](), p["P"]; co = im.size; M = lambda *q: np.asarray(che(co, *q)) / 255.; sil = vo(im, p); cua = M(*p["cua"].values()) if p["cua"] else 0 * sil; viec = {}; chung = 0 * sil
    truoc = np.zeros_like(sil)                                                                            # lớp khai trước đứng gần camera hơn, che phần của lớp sau
    for t, l in p["lop"].items():
        if "roi" in l: continue
        m = np.minimum(M(l.get("ve") or bao(P, *l.get("khoi", l["foot"]), l["h"])), sil) * (1 - cua) * (1 - truoc); truoc = np.maximum(truoc, m); viec[t] = (m, l)
        if "shared" in l: chung = np.maximum(chung, m)
    for t, q in p["cua"].items(): viec[f"{t}_dong"] = (M(q) * sil, p["cua_khai"][t]) if t in p.get("cua_khai", {}) else None
    if "rieng" in p:                                                                                      # nền: sàn, ngưỡng cửa và các vách không chung với phòng nào
        (x0, z0, x1, z1), hop = p["o"], [bao(P, *q, 2) for q in p["rieng"]]; n = sil * (1 - cua) * M(bao(P, x0, z0, x1, z1, 0, 2.5), *hop)
    else: n = sil * (1 - cua) * (1 - binary_erosion(chung > .5, iterations=2)); n *= binary_dilation(binary_opening(n > .3, iterations=2), iterations=2)      # lót 2 px dưới mép lớp cho khỏi hở, rồi bỏ nét mảnh sót
    m, _ = label(n > .1); g = np.bincount(m.ravel()); g[0] = 0; n = n * (m == g.argmax())
    viec = {"nen": (n, {}), **{t: v for t, v in viec.items() if v}, **{t: (M(*q), {"foot": None, "at": a}) for t, (q, a) in p.get("roi", {}).items()}}
    bang, hinh = {}, {}; mon = p["mon"]() if "mon" in p else {}; viec |= {t: (None, l) for t, l in p["lop"].items() if "roi" in l}
    for t, (a, l) in viec.items():
        if a is None: q, u_, (nx, ny) = mon[l["roi"]]      # món rời có mật độ px riêng
        else: q, u_ = im.convert("RGBA"), p["u"]; q.putalpha(Image.fromarray((a * 255).round().astype("uint8")))
        x0, y0, x1, y1 = q.getchannel("A").point(lambda v: 255 * (v > 8)).getbbox(); o = (x0 - 4, y0 - 4, x1 + 4, y1 + 4); q = q.crop(o)
        f = l.get("foot"); at = l.get("at") or (list(f[:2]) if f else list(p["o"][:2])); u, v = P(*at) if a is not None else (nx, ny); n = f"PH-{ten}_{t}"; q.save(RA / f"{n}.webp", quality=90, method=6); hinh[t] = q
        bang[n] = {"type": "room", "file": f"tam-concept/D/{n}.webp", "pxPerU": round(u_, 2), "at": list(at), "anchor": [round(u - o[0], 1), round(v - o[1], 1)], **({"foot": [[f[0], f[1]], [f[2], f[1]], [f[2], f[3]], [f[0], f[3]]], "h": l["h"]} if f else {}), "room": ten, **{i: l[i] for i in ("shared", "door", "state") if i in l}, **({"show": "own" if f[0] >= p["o"][2] - .1 or f[1] >= p["o"][3] else "unless-shared"} if "shared" in l else {}), "nguon": p["nguon"]}
    return hinh, bang


def thu_tu(bang, ten, nguoi, vat={}):
    """Thứ tự vẽ lấy thẳng từ sortScene của game."""
    vat = [{"t": t.split("_", 1)[1], "poly": b["foot"], "h": b["h"]} for t, b in bang.items() if t.startswith(f"PH-{ten}_") and "foot" in b ] + [{"t": n, "poly": [[x + b["base"]["r"] * np.cos(i * np.pi / 8), z + b["base"]["r"] * np.sin(i * np.pi / 8)] for i in range(16)], "h": 1.5} for n, (_, b, x, z, _) in vat.items()] + [{"t": n, "poly": [[x + BK * np.cos(i * np.pi / 4), z + BK * np.sin(i * np.pi / 4)] for i in range(8)], "h": 1.25} for n, (x, z) in nguoi.items()]
    js = "import {screenBox,sortScene} from './src/render/hinh.mjs';const v=JSON.parse(process.argv[1]);for(const i of v){i.box=screenBox(i.poly,i.h);i.key=i.poly.reduce((s,p)=>s+p[0]+p[1],0)/i.poly.length}console.log(JSON.stringify(sortScene(v).map(i=>i.t)))"
    return json.loads(subprocess.run(["node", "--input-type=module", "-e", js, "--", json.dumps(vat)], cwd=WEB, capture_output=True, text=True, check=True).stdout)


def to_kiem(ten, p, hinh, bang, S=83, vat={}, duoi="", net=True):
    """vat: tên -> (ảnh, khai báo sprite, x, z, cao) đặt thêm vào phòng. net: vẽ nét va chạm, thân người và số."""
    (x0, z0, x1, z1) = p["o"]; W, H = max(1920, round((x1 - x0 + z1 - z0) * .7071 * S + 260)), max(1080, round((x1 - x0 + z1 - z0) * .5 * S + 330)); to = Image.new("RGB", (W, H), "#121236"); d = ImageDraw.Draw(to); f = S / p["u"]
    OX, OY = W / 2 - ((x0 - z0) + (x1 - z1)) / 2 * .7071 * S, H - 60 + (x0 + z0) / 2 * S; M = lambda x, z, h=0: (OX + (x - z) * .7071 * S, OY - ((x + z) * .5 + h * .7071) * S)
    viet = Image.open(C.parent / "16-concept-art-v2/nhan-vat/dang/viet-bay-1.png").convert("RGBA"); viet = viet.crop(viet.getbbox()); viet = viet.resize((round(viet.width * S / viet.height), S), Image.LANCZOS)
    def dan(t): b = bang[f"PH-{ten}_{t}"]; im = hinh[t]; f = S / b["pxPerU"]; q = im.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS); x, y = M(*b["at"]); to.paste(q, (round(x - b["anchor"][0] * f), round(y - b["anchor"][1] * f)), q)
    for t in [t for t in hinh if "foot" not in bang[f"PH-{ten}_{t}"] and t != "nen"] + ["nen"]: dan(t)
    day = thu_tu(bang, ten, p["nguoi"], vat)
    for t in day:
        if t in p["nguoi"]: x, y = M(*p["nguoi"][t], .25); to.paste(viet, (round(x - viet.width / 2), round(y - S)), viet)
        elif t in vat: im, b, x, z, h = vat[t]; g = S / b["pxPerU"]; q = im.resize((round(im.width * g), round(im.height * g)), Image.LANCZOS); x, y = M(x, z, h); to.paste(q, (round(x - q.width / 2), round(y + b["anchorUp"] * g - q.height)), q)
        else: dan(t)
    for w in json.loads((WEB.parent / "ban-giao/greybox-web/greybox-map.json").read_text("utf8"))["CinderScene"]["Walls"] if net else ():      # vách va chạm của game quanh phòng
        (x, z), (a, b) = w["Center"], w["Size"]; q = [max(x - a / 2, x0 - .2), max(z - b / 2, z0 - .2), min(x + a / 2, x1 + .2), min(z + b / 2, z1 + .2)]
        if q[0] < q[2] and q[1] < q[3]: q = [M(*c) for c in ((q[0], q[1]), (q[2], q[1]), (q[2], q[3]), (q[0], q[3]))]; d.line(q + q[:1], fill=(255, 70, 210), width=2)
    for n, (x, z) in p["nguoi"].items() if net else (): q = [M(x + BK * np.cos(i * np.pi / 16), z + BK * np.sin(i * np.pi / 16)) for i in range(33)]; d.line(q, fill=(255, 220, 90), width=2); u, v = M(x, z, .25); v -= S + 15; d.ellipse((u - 13, v - 13, u + 13, v + 13), fill=(38, 42, 79), outline=(255, 220, 90), width=2); d.text((u, v), n, font=font(17), fill=(255, 220, 90), anchor="mm")
    d.text((36, 26), f"Nhóm D, phòng {ten}", font=font(28), fill="#F3EFE6")
    for i, t in enumerate((f"Cỡ thật {S} px mỗi u, tranh gốc {p['u']} px mỗi u", "Hình tạm, từ concept AI", "Hồng: vách va chạm. Vàng: thân người", "Thứ tự vẽ do hàm của game tính")): d.text((36, 74 + i * 27), t, font=font(18, False), fill="#BEBCD8")
    to.save(C / f"to-kiem-D-{ten}{duoi}.png")
    for a, b in p["sau"] if not vat else (): assert day.index(a) < day.index(b), (ten, a, "phải vẽ trước", b, day)
    print(ten, len(hinh), "hình, thứ tự:", " ".join(day))


def to_tram(bang, o, mo=(), S=30):
    """Cả trạm khi người ở phòng o, theo đúng luật khai trong JSON. mo: các cửa đã mở. Phòng chưa vào được thì không vẽ."""
    dong = {"D1": {"C5"}, "D2": {"C6", "C7"}, "D3": {"C7"}}; an = set().union(*(v for t, v in dong.items() if t not in mo)); to = Image.new("RGB", (round(88 * .7071 * S + 80), round(45 * S + 140)), "#121236"); f = lambda b: S / b["pxPerU"]; M = lambda x, z: (40 + (x - z + 24.5) * .7071 * S, to.height - 40 - (x + z) * .5 * S)
    hien = {n: b for n, b in bang.items() if b["room"] not in an and b.get("door") not in mo and (b.get("show") is None or (b["room"] == o or b["shared"] in an if b["show"] == "own" else b["shared"] != o))}
    def dan(n): b = hien[n]; im = Image.open(RA / f"{n}.webp"); q = im.resize((round(im.width * f(b)), round(im.height * f(b))), Image.LANCZOS); x, y = M(*b["at"]); to.paste(q, (round(x - b["anchor"][0] * f(b)), round(y - b["anchor"][1] * f(b))), q)
    for n in sorted((n for n in hien if "foot" not in hien[n]), key=lambda n: -sum(hien[n]["at"])): dan(n)
    for n in thu_tu({"PH-X_" + n: b for n, b in hien.items()}, "X", {}): dan(n)
    ImageDraw.Draw(to).text((30, 20), f"Người ở {o}. Cửa đã mở: {', '.join(mo) or 'chưa'}", font=font(26), fill="#F3EFE6"); return to


if __name__ == "__main__":
    RA.mkdir(parents=True, exist_ok=True); f = RA / "khai-bao-D.json"; chay = sys.argv[1:] or list(PHONG); bang = {n: b for n, b in json.loads(f.read_text("utf8"))["images"].items() if b["room"] not in chay} if sys.argv[1:] else {}
    for t in chay: h, b = tach(t, PHONG[t]); bang.update(b); to_kiem(t, PHONG[t], h, b)
    f.write_text(json.dumps({"images": bang, "use": {f"room:{t}": [n for n in bang if n.startswith(f"PH-{t}_")] for t in PHONG if any(n.startswith(f"PH-{t}_") for n in bang)}}, ensure_ascii=False, indent=1) + "\n", "utf8")
    if len({b["room"] for b in bang.values()}) == 6:
        q = [to_tram(bang, "C2"), to_tram(bang, "C6", ("D1", "D2"))]; w = Image.new("RGB", (q[0].width, 2 * q[0].height)); [w.paste(i, (0, j * i.height)) for j, i in enumerate(q)]; w.save(C / "to-kiem-D-tram.png")
    print(len(bang), "hình", sum((RA / Path(b["file"]).name).stat().st_size for b in bang.values()) // 1024, "KB")
