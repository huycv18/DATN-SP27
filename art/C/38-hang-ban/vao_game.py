"""Đưa bảy món mới vào greybox-web, gỡ chín hình cũ, đổi bong bóng Tikko (GD-183). CHỈ chạy cùng lượt với mã bản 148, chạy sớm thì bản 147 mất hình hàng.
python -B -X utf8 vao_game.py        -> chỉ kiểm và in việc sẽ làm
python -B -X utf8 vao_game.py that   -> làm thật, rồi chạy `node tools/gop-anh.mjs` ở projects/game-moi"""
import json, shutil, sys, pathlib
import numpy as np
from PIL import Image
D = pathlib.Path(__file__).resolve().parent; X = D / "xuat"; ANH = D.parents[2] / "projects/game-moi/greybox-web/anh"; B = ANH / "tam-concept/B"
MOI = [f"CGO-{n}" for n in (101, 115, 116, 161, 162, 163, 164)]; CU = [f"CGO-{n}" for n in (102, 103, 104, 109, 113, 151, 152, 153, 154)]
def bong():      # xuất lại tấm bong bóng, thùng phế liệu thành Bộ vá vỏ
    sys.path.insert(0, str(D.parent / "34-mo-dau")); import bong as b; h = b.kho(); i = Image.open(X / "CGO-101.webp").convert("RGBA"); h["hang"] = i.crop(i.getbbox()); o = Image.new("RGBA", (480, 264 * len(b.O))); [o.paste(b.ve(k, h), (0, n * 264)) for n, k in enumerate(b.O)]; o.save(X / "bong-tikko.webp", quality=90, alpha_quality=95, method=6)
if __name__ == "__main__":
    if "bong" in sys.argv: bong(); sys.exit()
    kb = json.loads((B / "khai-bao-B.json").read_text("utf8")); im = kb["images"]
    assert all(Image.open(X / f"{k}.webp").size == (128, 128) for k in MOI) and Image.open(X / "bong-tikko.webp").size == Image.open(ANH / "ui/bong-tikko.webp").size
    ra = {k: v for k, v in im.items() if k not in CU + MOI}; ra |= {k: dict(file=f"tam-concept/B/{k}.webp", type="icon", nguon="C/38-hang-ban/mon.py") for k in MOI}; ra = dict(sorted(ra.items(), key=lambda q: list(im).index(q[0]) if q[0] in im else list(im).index("CGO-101") + .1 * MOI.index(q[0])))
    print("thêm hoặc đè:", MOI, "\ngỡ:", [k for k in CU if (B / f"{k}.webp").exists()], "\nkhai báo:", len(im), "->", len(ra), "\nđổi: ui/bong-tikko.webp")
    if "that" not in sys.argv: print("Mới chỉ kiểm. Thêm chữ `that` để làm thật."); sys.exit()
    [shutil.copy2(X / f"{k}.webp", B) for k in MOI]; [(B / f"{k}.webp").unlink(missing_ok=True) for k in CU]; shutil.copy2(X / "bong-tikko.webp", ANH / "ui"); (B / "khai-bao-B.json").write_text(json.dumps(kb | dict(images=ra), ensure_ascii=False, indent=1) + "\n", "utf8", newline="\n"); print("Xong. Chạy tiếp gop-anh.mjs.")
