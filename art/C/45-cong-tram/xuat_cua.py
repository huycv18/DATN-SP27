"""GD-208: đưa hình cửa tròn và đèn dẫn của Art (xuat/tron.json, den.json) vào greybox. Art xuất lại thì chạy lại rồi chạy tools/gop-anh.mjs.
python -B -X utf8 art/C/45-cong-tram/xuat_cua.py
"""
import json, re, shutil
from pathlib import Path

XUAT = Path(__file__).resolve().parent / "xuat"
ANH = Path(__file__).resolve().parents[3] / "projects/game-moi/greybox-web/anh"
tron, den = (json.loads((XUAT / f"{t}.json").read_text("utf8")) for t in ("tron", "den"))
(ANH / "cua").mkdir(exist_ok=True)
images, use = {}, {}


def chep(f):
    shutil.copyfile(XUAT / f, ANH / "cua" / f)
    return f"cua/{f}"


# Mảnh cửa khai kiểu room: cỡ và anchor tính theo px gốc, nên bản hình nhỏ cho điện thoại vẫn đặt đúng.
for ten, r in [*tron["lop"].items(), ("canh", tron["canh"])]:
    o = dict(type="room", file=chep(r["file"]), pxPerU=tron["pxPerU"], at=[0, 0], anchor=r["anchor"], room="CUA-TRON")
    if ten == "canh": o["dai"] = [r["cot"], r["so"]]
    images[f"cua:{ten}"], use[f"cua:{ten}"] = o, [f"cua:{ten}"]
for ten, r in den["lop"].items():
    images[f"den:{ten}"] = dict(type="sprite", file=chep(r["file"]), pxPerU=den["pxPerU"], anchorUp=round(r["co"][1] - r["anchor"][1], 1))
    use[f"den:{ten}"] = [f"den:{ten}"]
use["corridor:buoy"] = ["den:kep-sang"]  # phao ở ngách dùng đèn kẹp cáp, hình phao trắng rời gói

# Lớp tranh bến phải tắt và phải đổi, ghi theo tên: số thứ tự đổi mỗi lần Art xuất lại cảnh.
khong_so = lambda t: re.sub(r"\|\d+\|", "|", t)
bo = sorted({khong_so(t) for t in tron["bo"]})
thay = {}
for t, f in sorted(tron["thay"].items()):
    thay.setdefault(khong_so(t), []).append(chep(f))
(ANH / "khai-bao-cua.json").write_text(json.dumps({"images": images, "use": use, "bo": bo, "thay": thay}, ensure_ascii=False, indent=1) + "\n", "utf8")
print(f"{len(images)} hình, bỏ {len(bo)} tên lớp, đổi {len(tron['thay'])} lớp")
