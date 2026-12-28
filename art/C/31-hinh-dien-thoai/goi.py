"""GD-151: xếp bộ hình nhẹ thành gói theo vùng, vì một bản web chỉ chứa 512 file.
python -B -X utf8 goi.py <thư mục bộ nhẹ, do xuat_nho.py ra>   -> in bảng gói, ghi <thư mục>/goi.json { gói: [file] }

Xếp theo nội dung: hình trùng từng byte chỉ tính một lần, vùng của nó là hợp các vùng dùng nó.
Dùng ở hai vùng trở lên thì vào gói chung của nhóm đó. Hình không thuộc cảnh nào (tranh màn, nhân vật, giao diện) để file riêng, không ở đây.
"""
import collections, hashlib, json, re, sys
from pathlib import Path
from PIL import Image

PHONG = [(r"KH01", "tram-ngu"), (r"HUB", "tram-giua"), (r"KH07", "tram-cang"), (r"KH0[23]", "tram-cua-kho"), (r"KH0[456]", "tram-xuong"), (r"KH13", "tram-may"), (r"BEN-EMBER", "ben"),
         (r"(LM-)?KEEL", "ngoai-keel"), (r"VG\d", "ngoai-khu"), (r"CINDER-NGOAI", "cinder-ngoai"), (r"C[12]$", "cinder-1"), (r"C[35]$", "cinder-2"), (r"C[67]$", "cinder-3")]
ROI = [(r"PORT", "tram-cang"), (r"ENV-1[2345]", "ben"), (r"VL-keel", "ngoai-keel"), (r"ENV-1[89]", "cinder-ngoai"), (r"DL-|SLV|TOL|NPC", "vat-sinh-vat"), (r"BS-1|CORE", "boss"), (r"", "ngoai-chung")]
CHUNG = {"tram": "tram-giua", "ngoai": "ngoai-chung", "cinder": "cinder-1"}


def vung(ten, r):
    for mau, v in (PHONG if r["type"] == "room" else ROI):
        m = re.match(mau, r["room"] if r["type"] == "room" else ten)
        if m: return m.expand(v)
    raise SystemExit(f"phòng lạ, thêm vào PHONG: {r['room']}")


def gom(vs):
    if len(vs) == 1: return next(iter(vs))
    dau = {v.split("-")[0] for v in vs}
    return CHUNG[dau.pop()] if len(dau) == 1 and dau <= CHUNG.keys() else "chung"


def xep(A):
    d = json.loads((A / "bang-anh.json").read_text("utf8")); dung, ten_cua = collections.defaultdict(set), collections.defaultdict(list)
    for ten, r in d["images"].items():
        fs = [r.get(k) for k in ("file", "top", "side")] + [c.get(k) for c in r.get("cells", []) for k in ("top", "side")]
        if r.get("khop"):
            k = json.loads((Path(__file__).resolve().parents[3] / "projects/game-moi/greybox-web/anh" / r["khop"]).read_text("utf8")); fs += [k["anh"], k.get("vien")]
        for f in filter(None, fs):
            m = hashlib.sha256((A / f).read_bytes()).hexdigest(); dung[m].add(vung(ten, r)); f in ten_cua[m] or ten_cua[m].append(f)
    goi = collections.defaultdict(list)
    for m, vs in dung.items(): goi[gom(vs)].append(ten_cua[m][0])
    assert sum(map(len, goi.values())) == len(dung)
    return goi


if __name__ == "__main__":
    A = Path(sys.argv[1]) / "anh"; goi = xep(A); (A.parent / "goi.json").write_text(json.dumps(goi, ensure_ascii=False, indent=0), "utf8"); T = [0, 0, 0]
    print(f"{'Gói':16}{'Hình':>6}{'Tải MB':>9}{'Mở MB':>9}")
    for g, fs in sorted(goi.items()):
        o = [len(fs), sum((A / f).stat().st_size for f in fs) / 1e6, sum(w * h for w, h in (Image.open(A / f).size for f in fs)) * 4 / 1e6]; T = [a + b for a, b in zip(T, o)]
        print(f"{g:16}{o[0]:6}{o[1]:9.2f}{o[2]:9.1f}")
    print(f"{len(goi)} gói{'':10}{T[0]:6}{T[1]:9.2f}{T[2]:9.1f}")
