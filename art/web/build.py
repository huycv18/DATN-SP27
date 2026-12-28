"""Nén ảnh concept đã duyệt vào art/web/img/ (webp, cạnh dài tối đa 1800) để trang web nhẹ.

Chạy lại khi thêm ảnh đã duyệt: python -I art/web/build.py
"""
from pathlib import Path
from PIL import Image

C = Path(__file__).resolve().parents[1] / "C"
OUT = Path(__file__).resolve().parent / "img"

# Ảnh đã duyệt, tờ bóng dáng còn chờ duyệt có nhãn trên trang (xem art/production/DECISIONS.md). Thêm ảnh mới vào đây sau khi người dùng duyệt.
DUYET = [
    "05-nhan-vat/style-ref-anime/dan-4-pc-v6-1.png",
    "05-nhan-vat/v6-k08/do-tram-v2-1.png",
    "05-nhan-vat/v6-k08/bieu-cam-v2-1.png",
    "05-nhan-vat/v6-k08/turnaround-viet-v1-1.png",
    "05-nhan-vat/v6-k08/turnaround-niamh-v3b-1.png",
    "06-moi-truong/v6-k02-k03/k02-v3-1.png",
    "06-moi-truong/v6-k02-k03/k03-v2-1.png",
    "06-moi-truong/v6-k18-k13/so-do-ember-v2-1.png",
    "06-moi-truong/v6-k18-k13/ember-cat-iso-v1-1.png",
    "07-driftlife-boss/v6-k09/k09-to-bo-v6-1.png",
    "07-driftlife-boss/v6-k09/k09-dang-bao-don-v3-1.png",
    "07-driftlife-boss/scrapmaw/scrapmaw-v4-1.png",
    "11-vu-khi-trang-bi/v6-k16/to1-v4-1.png",
    "11-vu-khi-trang-bi/v6-k16/to2-v4-1.png",
    "16-concept-art-v2/nhan-vat/chinh/bon-nhan-vat-chinh-v15.png",
    "16-concept-art-v2/nhan-vat/chinh/bon-nhan-vat-chinh-bong-v1.png",
    "16-concept-art-v2/nhan-vat/chinh/jonas-hai-bo-v6.png",
    "16-concept-art-v2/nhan-vat/chinh/mei-hai-bo-v11.png",
]

OUT.mkdir(exist_ok=True)
for rel in DUYET:
    im = Image.open(C / rel).convert("RGB")
    im.thumbnail((1800, 1800))
    dst = OUT / (Path(rel).stem + ".webp")
    im.save(dst, "WEBP", quality=82)
    assert dst.stat().st_size > 0
    print(f"{dst.name}: {dst.stat().st_size // 1024} KB")
