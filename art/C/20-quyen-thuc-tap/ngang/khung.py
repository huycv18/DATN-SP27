"""Khung trang A4 ngang: lưới 12 x 12, kiểu chữ, hình có số và nguồn, dải màu đo từ ảnh. dung.py gọi file này."""
import colorsys, hashlib, html, json, re
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd

O = Path(__file__).resolve().parent
C, R, A = O.parents[1], O / "ref", O / "anh"
A.mkdir(exist_ok=True)
STEAM = json.loads((R / "steam.json").read_text(encoding="utf-8"))
MO = {**json.loads((R / "nasa.json").read_text(encoding="utf-8")), **json.loads((R / "wiki.json").read_text(encoding="utf-8"))}
NAM = dict(sleeper=2022, sleeper2=2025, transistor=2014, lana=2023, boti=2023, alien=2014, ascent=2021, cloudpunk=2020, observer=2020, prey=2017,
           dave=2023, hades2=2025, hardspace=2022, deadspace=2023, oni=2019, ftl=2012, outerwilds=2019)
# Tên và năm ghi tay cho ảnh mở, vì trường gốc trên Wikimedia và NASA lộn xộn
MOTA = {k: v.split("|") for k, v in dict(
    mucha="Áp phích Gismonda, Alphonse Mucha|1894", mucha2="Zodiac, Alphonse Mucha|1896", klimt="Chân dung Adele Bloch-Bauer I, Gustav Klimt|1907", horta="Hôtel Tassel, Victor Horta, ảnh Karl Stas|1893",
    guimard="Cửa metro Abbesses, Hector Guimard, ảnh Iste Praetor|1900", matisse="Người đàn bà đội mũ, Henri Matisse|1905", matisse2="Cửa sổ mở, Collioure, Henri Matisse|1905",
    derain="Cầu Charing Cross, André Derain|1906", derain2="Phơi buồm, André Derain|1905", waterhouse="The Lady of Shalott, J. W. Waterhouse|1888", noah="Con tàu Noah, Edward Hicks|1846",
    genji="Tranh cuộn Truyện Genji, triều đình Kyoto|khoảng 1130", pet="Máy tính Commodore PET 2001, ảnh Rama|1977", vt100="Màn hình DEC VT100, ảnh Jason Scott|1978", ibm="Máy tính IBM 5100, ảnh Sandstein|1975",
    cassette="Băng cassette, ảnh Thegreenj|2007", walkman="Sony Walkman TPS-L2, ảnh Binarysequence|1979", agc="Máy tính dẫn đường Apollo|thập niên 1960", cuulong="Cửu Long Thành Trại, ảnh Ian Lambot|1989",
    kabuki="Phố Kabukicho, Tokyo, ảnh Basile Morin|2019", phatau="Bãi phá tàu Chittagong, ảnh Naquib Hossain|2009", clione="Thiên thần biển, ảnh Kevin Raskoff, NOAA|2005", duoi="Cá đuối đại bàng, ảnh Asman và Lenoble|2012",
    colony1="Khu dân cư ngoài vũ trụ, Rick Guidice|1976", colony2="Bên trong trạm hình bánh xe, Rick Guidice|1975", colony3="Bernal Sphere, Rick Guidice|1976", colony5="Bernal Sphere nhìn từ ngoài, Rick Guidice|1976", colony6="Trạm bánh xe Torus, Rick Guidice|1975").items()}
P, V, U = "12-nhan-dien/", "16-concept-art-v2/", "08-ui-art/"
G = dict(poster=P + "poster/dien-anh/14b-bai-xac-tau-brush-phan.png", logo=U + "logo/lead/the-novent-logo.png", menu=U + "menu-chinh/menu-v6.png", thoai=U + "hop-thoai/thoai-v5.png", caidat=U + "cai-dat/cai-dat-v6.png",
         lienlac=U + "cai-dat/nen-lien-lac-iso.png", xuongiso=U + "hop-thoai/nen-xuong-iso.png", co=V + "so-co-chung.png", ngoai=V + "nhan-vat/chinh/do-ngoai-hai-nguoi-chot-7.png",
         viet=V + "nhan-vat/chinh/gen/viet-vac-v6.png", niamh=V + "nhan-vat/chinh/gen/niamh-v10-1.png", daskel=V + "nguoi/chinh/gen/daskel-chot-1.png", maro=V + "nguoi/chinh/gen/maro-lm-nhe-4.png",
         bcviet=V + "nhan-vat/chinh/bieu-cam-viet-v3.png", bcniamh=V + "nhan-vat/chinh/bieu-cam-niamh-v3.png", bcdaskel=V + "nguoi/chinh/bieu-cam-daskel-v5.png", bcingrid=V + "nguoi/chinh/bieu-cam-ingrid-v7.png", bclinh=V + "nguoi/chinh/bieu-cam-linh-v7.png",
         ttviet=V + "nhan-vat/chinh/turnaround-viet-v3.png", ember=V + "khung-map/06-ember.png", mooring=V + "map-ngoai/ember-mooring.png", tongthe=V + "map-ngoai/tong-the-chuong-1.png", kiem=V + "trang-bi/to-kiem-1920x1080.png",
         ngoaiviet=P + "pano/nen/ngoai-viet.png", ngoainiamh=P + "pano/nen/ngoai-niamh.png", beacon=V + "icon-vat-pham/gp_recall_beacon.png", bandam=V + "icon-vat-pham/gp_sty111_ban_tin.png", dotraidat=V + "icon-vat-pham/ic_cgo109_hang_do_trai_dat.png",
         nhatky=V + "icon-vat-pham/gp_sty101_nhat_ky.png", blueprint=V + "icon-vat-pham/ic_bpr111_blueprint.png",
         **{k: V + f"boi-canh-moi/bay/{f}.png" for k, f in dict(b_baixe="bai-xe", b_cang="cang", b_da="vuong-mien-da", b_xuong="xuong").items()},
         **{k: V + f"boi-canh-moi/{f}.png" for k, f in dict(baixe="n1-bai-xe-v7", da="n2-vuong-mien-da-v4", kholanh="n3-kho-lanh-v4", ngudong="t1-ngu-dong-v4", xuong="t2-xuong-v4", cang="t3-cang-v4", neo="t4-khoang-neo-v4", s_baixe="sang/bai-xe", s_neo="sang/khoang-neo", s_may="sang/khoang-may-scrapmaw", s_ngu="sang/ngu-dong").items()},
         **{f"tb_{k}": V + f"trang-bi/gp_{k}.png" for k in ("plasma_tether", "stasis_gun", "salvage_cutter", "mining_drill", "thermal_cutter", "bo_kich_nguon")},
         **{f"dl_{k}": V + f"driftlife/chinh/v2/{k}-thuong.png" for k in ("driftmoth", "skitter-ray", "sting-krill", "arc-eel")},
         **{f"cc_{k}": P + f"sticker/co-canh/{k}.png" for k in ("viet", "niamh", "ingrid", "linh", "daskel", "maro")},
         **{f"res{i}": next((C / V / "icon-vat-pham").glob(f"ic_res10{i}*.png")).relative_to(C).as_posix() for i in range(1, 5)})
esc = html.escape


def goc(k):
    loai, ten = k.split(":")
    return {"s": R / "steam" / f"{ten}.png" if ten.endswith("-logo") else R / "steam" / f"{ten}.jpg", "m": R / "mo" / f"{ten}.jpg", "g": C / G.get(ten, "")}[loai]


def tach(im, nguong=14):
    """Xóa nền phẳng quanh hình, giữ phần bên trong nét viền."""
    rgb = im.convert("RGB")
    ImageDraw.floodfill(rgb, (0, 0), (1, 255, 2), thresh=nguong)
    for d in ((im.width - 1, 0), (0, im.height - 1), (im.width - 1, im.height - 1)):
        rgb.getpixel(d) != (1, 255, 2) and ImageDraw.floodfill(rgb, d, (1, 255, 2), thresh=nguong)
    a = np.array(rgb)
    ra = np.dstack([np.array(im.convert("RGB")), np.where((a == (1, 255, 2)).all(-1), 0, 255).astype("uint8")])
    return Image.fromarray(ra, "RGBA")


def tachnguoi(im):
    """Tách một người khỏi nền xám có bóng đổ: nền là vùng gần như không màu, sáng, chạm mép ảnh."""
    a = np.array(im.convert("RGB")).astype(int)
    d = a - a[4, 4]
    nen = (np.maximum(abs(d[..., 0] - d[..., 1]), abs(d[..., 1] - d[..., 2])) < 7) & (a.mean(-1) > 185)
    lb, _ = nd.label(nen)
    v = np.unique(np.concatenate([lb[0], lb[-1], lb[:, 0], lb[:, -1]]))
    nguoi, m = nd.label(~np.isin(lb, v[v > 0]))
    giu = np.isin(nguoi, 1 + np.flatnonzero(nd.sum(nguoi > 0, nguoi, range(1, m + 1)) > 3000))
    return Image.fromarray(np.dstack([a, nd.gaussian_filter(nd.binary_erosion(giu) * 255., .7)]).astype("uint8"), "RGBA")


DEUTAN = np.array([[.367322, .860646, -.227968], [.280085, .672501, .047413], [-.011820, .042940, .968881]])  # Machado 2009, mức 1,0


def bien(im, kieu):
    if kieu == "tach":
        im = tach(im)
        return im.crop(im.getbbox())
    if kieu == "nguoi":
        im = tachnguoi(im)
        return im.crop(im.getbbox())
    if kieu == "xam":
        return im.convert("L").convert("RGB")
    if kieu == "den":
        a = np.array(tach(im))
        a[..., :3] = (26, 20, 51)
        return Image.fromarray(a, "RGBA")
    if kieu == "deutan":
        x = np.array(im.convert("RGB")) / 255
        lin = np.where(x <= .04045, x / 12.92, ((x + .055) / 1.055) ** 2.4)
        y = np.clip(lin @ DEUTAN.T, 0, 1)
        return Image.fromarray((np.where(y <= .0031308, y * 12.92, 1.055 * y ** (1 / 2.4) - .055) * 255).round().astype("uint8"))
    return im


def anh(k, cat=None, kieu="", w=1700):
    """Đường dẫn ảnh đã cắt và thu vừa cỡ in, kèm kích thước."""
    f = goc(k)
    ten = re.sub(r"\W+", "-", k) + "-" + hashlib.md5(f"{cat}{kieu}{w}{f.stat().st_mtime}".encode()).hexdigest()[:7]
    for d in ("jpg", "png"):
        if (A / f"{ten}.{d}").exists():
            return f"anh/{ten}.{d}", Image.open(A / f"{ten}.{d}").size
    im = Image.open(f)
    im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB")
    if cat:
        im = im.crop([round(v * s) for v, s in zip(cat, im.size * 2)])
    im = bien(im, kieu)
    im.thumbnail((w, w), 3)
    trong = im.mode == "RGBA" and im.getchannel("A").getextrema()[0] < 250
    ra = A / f"{ten}.{'png' if trong else 'jpg'}"
    im.save(ra) if trong else im.convert("RGB").save(ra, quality=90)
    return f"anh/{ra.name}", im.size


def bangmau(k, n=7, cat=None):
    """Các màu chính của ảnh theo diện tích: gom màu gần nhau, giữ màu nhấn nhỏ nhưng rực."""
    im = Image.open(O / anh(k, cat)[0]).convert("RGB")
    im.thumbnail((220, 220))
    q = im.quantize(28, 0, kmeans=2)
    pal = np.array(q.getpalette()[:28 * 3]).reshape(-1, 3)
    d = sorted(((c, tuple(int(v) for v in pal[i])) for c, i in q.getcolors()), reverse=True)
    tong, nhom = sum(c for c, _ in d), []
    for c, m in d:
        g = next((g for g in nhom if sum((a - b) ** 2 for a, b in zip(g[1], m)) < 34 ** 2), None)
        if g: g[0] += c
        else: nhom.append([c, m])
    s = lambda m: colorsys.rgb_to_hsv(*[v / 255 for v in m])
    chon = sorted(nhom, key=lambda g: -g[0] / tong - .25 * s(g[1])[1] * s(g[1])[2])[:n]
    return sorted([(c / tong, "#%02X%02X%02X" % m) for c, m in chon], reverse=True)


def dai(k, cat=None, n=7, chu=False):
    ds = bangmau(k, n, cat)
    return '<div class="dai">' + "".join(f'<i style="flex:{max(c, .05) * 100:.1f};background:{m}"></i>' for c, m in ds) + "</div>" + (f'<div class="mama">{" ".join(m for _, m in ds[:4])}</div>' if chu else "")


# ---- trang ----
SO, TRANG, NGUON = [0, 0], [], {}


def nguon(k):
    loai, ten = k.split(":")
    if loai == "s":
        g = ten.rsplit("-", 1)[0]
        return ("game", g), f"{STEAM[g]['ten'].title() if g == 'dave' else STEAM[g]['ten']}, {NAM[g]}"
    if loai == "m":
        t = MOTA.get(ten)
        return ("mo", ten), (f"{t[0]}, {t[1]}" if t else f"NASA, {re.search(r'(19|20)[0-9]{2}', MO[ten]['nam'])[0]}")
    return ("nha", ""), "THE NOVENT"


def f(o, k, chu="", pos="50% 50%", fit="cover", cat=None, kieu="", lop="", ve="", w=1700, so=True):
    """Một hình trong lưới. ve: nét SVG vẽ đè theo tọa độ 0-100 của ảnh."""
    src, (rw, rh) = anh(k, cat, kieu, w)
    (nh, ten), ngan = nguon(k)
    if so:
        SO[1] += 1
        ma = f"{SO[0]:02d}.{SO[1]}"
        NGUON.setdefault((nh, ten), []).append(ma)
    lop += "" if so else " tron"
    sv = f'<svg viewBox="0 0 100 {100 * rh / rw:.2f}" preserveAspectRatio="xMidYMid {"slice" if fit == "cover" else "meet"}">{ve}</svg>' if ve else ""
    cap = f'<figcaption><b>{ma}</b> {chu}{" " if chu else ""}<i>{esc(ngan)}</i></figcaption>' if so else (f"<figcaption>{chu}</figcaption>" if chu else "")
    return f'<figure class="{lop}" style="grid-area:{o}"><div class="im"><img src="{src}" style="object-fit:{fit};object-position:{pos}">{sv}</div>{cap}</figure>'


def cham(ds, r=2.1):
    """Chấm số trên ảnh: (x, y, số), x và y theo phần trăm bề ngang ảnh."""
    return "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#F0901E" stroke="#130C30" stroke-width="{r * .16:.2f}"/><text x="{x}" y="{y + r * .42:.2f}" font-size="{r * 1.25:.2f}" text-anchor="middle" fill="#130C30" font-weight="700">{n}</text>' for x, y, n in ds)


t = lambda o, ten, y, lop="": f'<div class="o ten {lop}" style="grid-area:{o}"><h1>{ten}</h1><p class="y">{y}</p></div>'
p = lambda o, s, lop="": f'<div class="o chu {lop}" style="grid-area:{o}">{s}</div>'
pt = lambda o, ds, cot=1, ten="Phân tích": f'<div class="o pt" style="grid-area:{o}"><h2>{ten}</h2><dl style="columns:{cot}">' + "".join(f"<div><dt>{a}</dt><dd>{b}</dd></div>" for a, b in ds) + "</dl></div>"


def ud(o, lay, vi, bo="", hinh="", ten="Ứng dụng cho THE NOVENT", lop=""):
    h = f'<div class="udh">{hinh}</div>' if hinh else ""
    return f'<div class="o ud {lop}" style="grid-area:{o}"><div class="udc"><h2>{ten}</h2><dl><div><dt>Lấy</dt><dd>{lay}</dd></div><div class="vi"><dt>Dùng vì</dt><dd>{vi}</dd></div>' + (f"<div><dt>Bỏ</dt><dd>{bo}</dd></div>" if bo else "") + f"</dl></div>{h}</div>"


hinhud = lambda k, cat=None, kieu="", fit="contain": f'<img src="{anh(k, cat, kieu, 1100)[0]}" style="object-fit:{fit}">'
CHUONG = {0: ("", ""), 1: ("01", "Tổng quan đề tài"), 2: ("02", "Phong cách mỹ thuật"), 3: ("03", "Nhân vật"), 4: ("04", "Môi trường và đạo cụ"), 5: ("05", "Đồ họa và giao diện"), 6: ("06", "Tổng hợp định hướng")}


def trang(ch, *o, lop="", nen=""):
    """Thêm một trang. Gọi mo() trước để hình được đánh số đúng trang."""
    n = SO[0]
    so, ten = CHUONG[ch]
    vach = "".join(f'<i class="{"nay" if i == n else "qua" if i < n else ""}"></i>' for i in range(1, 41))
    dau = "" if "tran" in lop else f'<header><span>{f"<b>{so}</b>{ten}" if so else ""}</span><div class="vach">{vach}</div></header>'
    cuoi = "" if "tran" in lop else f'<footer><span>THE NOVENT - Visual Research & Design Foundation</span><b>{n:02d}</b></footer>'
    TRANG.append(f'<section id="t{n}" class="{"le" if n % 2 else "chan"} {lop}">{nen}{dau}<div class="luoi">{"".join(o)}</div>{cuoi}</section>')


def mo():
    SO[0] += 1
    SO[1] = 0


CSS = """
@page{size:297mm 210mm;margin:0}*{box-sizing:border-box;margin:0;padding:0}
:root{--giay:#F6F5F9;--muc:#1A1433;--mo:#655F80;--tim:#5B47C7;--cam:#F0901E;--dam:#130C30;--ke:#CFCBE0}
body{font-family:'Space Grotesk';color:var(--muc);font-size:9.4pt;line-height:1.46;-webkit-print-color-adjust:exact;print-color-adjust:exact;background:#888}
section{width:297mm;height:210mm;background:var(--giay);position:relative;overflow:hidden;break-after:page}
.luoi{position:absolute;top:18.5mm;height:177.5mm;width:264mm;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));grid-template-rows:repeat(12,minmax(0,1fr));gap:4mm}
.le .luoi,.le header,.le footer{left:20mm}.chan .luoi,.chan header,.chan footer{left:13mm}
header{position:absolute;top:9mm;width:264mm;display:flex;justify-content:space-between;align-items:center;font-size:7.4pt;color:var(--mo);font-weight:500}
header b{color:var(--tim);margin-right:2.5mm;font-weight:700}.vach{display:flex;gap:.75mm;align-items:flex-end}.vach i{width:.7mm;height:2.2mm;background:var(--ke)}.vach .qua{background:var(--tim)}.vach .nay{background:var(--cam);height:4mm;width:1.4mm}
footer{position:absolute;bottom:6mm;width:264mm;display:flex;justify-content:space-between;align-items:baseline;font-size:6.8pt;color:var(--mo)}footer b{font-size:11pt;color:var(--muc)}.chan footer{flex-direction:row-reverse}
.o{min-width:0;min-height:0;overflow:hidden}
h1{font-size:25pt;line-height:1.06;font-weight:600;letter-spacing:-.012em;text-wrap:balance}.ten .y{font-size:11.2pt;line-height:1.34;font-weight:500;color:var(--tim);margin-top:2.6mm;text-wrap:pretty}
h2{font-size:10pt;font-weight:600;line-height:1.2;margin-bottom:1.7mm}
.chu p+p{margin-top:2.2mm}.chu.lon{font-size:10.6pt;line-height:1.55}.chu ul{list-style:none}.chu li{padding-left:3.6mm;position:relative;margin-top:1.2mm}.chu li:before{content:"";position:absolute;left:0;top:1.75mm;width:1.7mm;height:1.7mm;background:var(--cam)}
.pt{border-top:.5mm solid var(--muc);padding-top:2mm}.pt dl{column-gap:5mm}.pt dl div{break-inside:avoid;margin-bottom:1.9mm}.pt dt{font-weight:700;color:var(--tim);font-size:9pt}.pt dd{line-height:1.42}
.ud{background:var(--dam);color:#E9E6F6;display:flex;gap:4mm;padding:3.4mm 4.2mm}.udc{flex:1.7;min-width:0}.ud h2{color:#fff}.ud dl div{margin-top:1.5mm}.ud dt{font-weight:700;color:#B7ABFF;font-size:8.9pt}.ud .vi dt{color:var(--cam)}.ud dd{line-height:1.4}
.udh{flex:1;min-width:0;display:flex;gap:2mm;align-items:stretch}.udh img{flex:1;min-width:0;width:100%;height:100%}.ud.doc{flex-direction:column}.ud.doc .udc{flex:none}.ud.doc .udh{min-height:0}
.ud:not(.doc):not(.ngang) dl div{display:grid;grid-template-columns:15mm 1fr;margin-top:1.8mm}.ud.ngang dl{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm}.ud.ngang dl div{margin-top:0}
figure{min-width:0;min-height:0;display:flex;flex-direction:column}.im{flex:1;min-height:0;position:relative;overflow:hidden;background:#E3E0EE}.im img{width:100%;height:100%;display:block}.im svg{position:absolute;inset:0;width:100%;height:100%;font-family:'Space Grotesk'}
figcaption{font-size:7.3pt;line-height:1.34;margin-top:1.2mm;min-height:6.9mm;color:var(--mo)}figcaption b{color:var(--muc);font-weight:700;margin-right:.6mm}figcaption i{font-style:normal;color:var(--tim)}
.trongnen .im{background:none}.nentoi .im{background:var(--dam)}.nenxam .im{background:#E6E6E6}
.dai{display:flex;height:5mm}.dai i{display:block}.mama{font-size:6.6pt;color:var(--mo);margin-top:.8mm;letter-spacing:.02em}
.dem .im{padding:3mm 4mm}#t30 figcaption{min-height:13.6mm}
.toi{background:var(--dam);color:#E9E6F6}.toi h1{color:#fff}.toi .ten .y{color:var(--cam)}.toi header,.toi footer,.toi figcaption{color:#9E97C4}.toi header b,.toi figcaption i{color:#B7ABFF}.toi footer b,.toi figcaption b{color:#fff}.toi .vach i{background:#3A3168}.toi .vach .qua{background:#8C7BF0}.toi .vach .nay{background:var(--cam)}
.toi .pt{border-color:#8C7BF0}.toi .pt dt{color:#B7ABFF}.toi .im{background:#1F1748}.toi .ud{background:#241A56}
.so{font-size:92pt;line-height:.78;font-weight:700;color:var(--cam);letter-spacing:-.04em}
table{width:100%;border-collapse:collapse;font-size:8.9pt;line-height:1.36}th{text-align:left;font-weight:600;color:var(--tim);padding:0 2.5mm 1.4mm 0;vertical-align:bottom}td{border-top:.25mm solid var(--ke);padding:1.5mm 2.5mm 1.5mm 0;vertical-align:top}td:first-child{font-weight:600}.toi td{border-color:#3A3168}.toi th{color:#B7ABFF}
.nguon{columns:4;column-gap:5mm;column-fill:auto;font-size:6.7pt;line-height:1.36}.nguon h2{font-size:9pt;margin:0 0 1mm;break-after:avoid}.nguon ul+h2,.nguon p+h2{margin-top:3mm}.nguon ul{list-style:none}.nguon li{margin-top:.75mm;break-inside:avoid;overflow-wrap:anywhere}
.nenanh{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
"""
