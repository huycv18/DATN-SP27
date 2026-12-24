"""Khung dáng cầm đồ: dáng lơ lửng đã đạt, dụng cụ đã duyệt đặt đúng cỡ. Chạy: python -X utf8 khung_cam.py
CAO: chiều cao đứng thẳng của từng người ở đúng cỡ hình lơ lửng, ước từ bề ngang đai và hông so với turnaround. Cỡ món theo trang-bi/ghep.py.
"""
import sys
from pathlib import Path

from PIL import Image, ImageOps

MAP = Path(__file__).resolve().parents[1] / "map-ngoai"
sys.path += [str(MAP), str(MAP.parent / "driftlife/trang-thai"), str(MAP.parent / "driftlife")]

NEN = (230, 230, 230)
CO = {"plasma_tether": .40, "stasis_gun": .35, "plasma_rifle": .72, "mining_drill": .45, "thermal_cutter": .45, "salvage_cutter": .45, "bo_kich_nguon": .35}
TAY = {"plasma_tether": (.75, .76), "stasis_gun": (.83, .62), "plasma_rifle": (.73, .52), "mining_drill": (.73, .71),
       "thermal_cutter": (.73, .71), "salvage_cutter": (.75, .70), "bo_kich_nguon": (.49, .08)}
# chiều cao Việt quy về cỡ hình của từng ảnh, điểm nắm trên hình lơ lửng, món
AI = {"viet": (580, (95, 290), ("plasma_rifle", "mining_drill", "salvage_cutter", "bo_kich_nguon")),
      "niamh": (789, (95, 370), ("plasma_tether", "stasis_gun", "thermal_cutter"))}
CAO = {"viet": 480, "niamh": 620}  # px trong khung. Niamh 0,94 u, một hàng ba người nên vẽ to hơn


def nguoi_xien(ai):
    """Dáng lơ lửng đồ ngoài mới, nền trong (ART-64 B1)."""
    from dung import cat, tach
    im = tach(MAP / "gen/nguoi-xien-v2.png", khe=60)
    g = im.width // 2
    im = cat(im, (0, 0, g, im.height) if ai == "viet" else (g, 0, im.width, im.height))
    return im.resize((round(im.width * CAO[ai] / im.height), CAO[ai]), Image.LANCZOS)


def mon(ten, dai):
    """Món đã lật để chĩa sang phải, cạnh dài `dai` px, kèm điểm nắm."""
    m = Image.open(f"../trang-bi/gp_{ten}.png").convert("RGBA")
    x, y = TAY[ten]
    if ten != "bo_kich_nguon":
        m, x = ImageOps.mirror(m), 1 - x
    c = round(dai * 1024 / 940)
    return m.resize((c, c), Image.LANCZOS), (round(x * c), round(y * c))


if __name__ == "__main__":
    for ai, (cao, tay, ds) in AI.items():
        nguoi = nguoi_xien(ai)
        to = Image.new("RGB", (1536, 1024), NEN)
        for i, ten in enumerate(ds):
            x, y = ((90, 1536 // 2 + 90)[i % 2], (8, 520)[i // 2]) if ai == "viet" else (20 + i * 505, 200)
            to.paste(nguoi, (x, y), nguoi)
            m, (gx, gy) = mon(ten, CO[ten] * cao)
            tx, ty = (62, 268) if ten == "bo_kich_nguon" else tay
            to.paste(m, (x + tx - gx, y + ty - gy), m)
        to.save(f"khung-cam-{ai}.png")
        bang = Image.new("RGB", (1536, 1024), NEN)
        for i, ten in enumerate(ds):
            m = Image.open(f"../trang-bi/gp_{ten}.png").convert("RGBA")
            m = (m if ten == "bo_kich_nguon" else ImageOps.mirror(m)).resize((500, 500), Image.LANCZOS)
            bang.paste(m, (134 + i % 2 * 768, 6 + i // 2 * 512), m)
        bang.save(f"ref/mon-{ai}.png")
