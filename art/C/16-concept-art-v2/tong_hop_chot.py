"""Hai ảnh tổng hợp hình đã chốt: tong-hop-nhan-vat.png, tong-hop-quai.png. Chạy: python -X utf8 -I tong_hop_chot.py"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw

sys.dont_write_bytecode = True
O = Path(__file__).resolve().parent
sys.path[:0] = [str(O / "nhan-vat/chinh")]
import ghep_nhom as n  # noqa: E402  (nạp là ghép lại bốn tờ dáng)
import ghep_linh_do_tram as l  # noqa: E402

gx, v2 = n.gx, n.v2
xoay = Image.open(O / "nhan-vat/chinh/gen/viet-xoay2-1.png").convert("RGB")
dung = (*v2.cat(xoay.crop((0, 0, xoay.width // 4 + 20, xoay.height))), 1.0)
linh = (*l.linh("gen/linh-v6-1.png", ((482, 574), (526, 574), (482, 597))), 1.05)
N = n.NGUOI
DS = [  # tên, việc theo Huy, tình trạng, hình, màu
    ("Việt đứng, 1,00 u", "Dáng chuẩn", "Chờ bạn chốt", dung, N["Việt"][2]),
    ("Việt vác thùng", "Dáng thêm", "Đã chốt", N["Việt"][0], N["Việt"][2]),
    ("Niamh, 0,94 u", "Cao thêm, chờ Huy xem", "Đã chốt", N["Niamh"][0], N["Niamh"][2]),
    ("Ingrid, 0,95 u", "Nâng từ 0,70 u", "Đã chốt dáng", N["Ingrid"][0], N["Ingrid"][2]),
    ("Linh, 1,05 u", "Đồ của trạm, máy bảng, số 05-A", "Chờ bạn chốt", linh, N["Linh"][2]),
]
to, d = v2.to_moi("NHÂN VẬT, THEO YÊU CẦU CỦA HUY", "Hai nhân vật chính và hai NPC, cùng tỉ lệ", gx.CHU)
d.rectangle((0, v2.DAT - 2, 1920, v2.DAT + 2), fill=gx.NEN)
CHAN, CAO = 900, 575
for (ten, ta, tt, (_, so, _), mau), (x, (x0, y0, k)) in zip(DS, n.hang(to, CAO, 20, 1900, [q[3] for q in DS], CHAN)):
    if so:
        gx.so_buong(to, so[0], *[(x0 + px * k, y0 + py * k) for px, py in so[1]])
    d.text((x, CHAN + 18), ten, font=gx.font(24), fill=mau, anchor="ma")
    d.text((x, CHAN + 54), ta, font=gx.font(18, False), fill=gx.CHU, anchor="ma")
    d.text((x, CHAN + 82), tt, font=gx.font(18), fill=(20, 120, 70) if tt.startswith("Đã") else (176, 70, 20), anchor="ma")
d.line((40, CHAN, 1880, CHAN), fill=(196, 198, 206))
d.text((1880, 1050), "Ảnh AI, concept, 2026-12-24", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
to.save(O / "tong-hop-nhan-vat.png")

QUAI = [  # tên, tình trạng, tờ trạng thái, đáy phần cần lấy
    ("DRIFTMOTH", "Đã chốt. Không có đòn. Chết còn nguyên thân", "driftmoth", 420),
    ("SKITTER RAY", "Tạm chốt. Không có đòn. Chết còn nguyên thân", "skitter-ray", 420),
    ("STING KRILL", "Đã chốt. Đòn lao hẹp màu vàng. Chết còn nguyên thân", "sting-krill", 540),
    ("ARC EEL", "Đã chốt. Đòn vùng màu đỏ, đòn hẹp màu vàng. Tím chỉ cho tê liệt", "arc-eel", 540),
]
DAU, TEN = 120, 56
nen = Image.open(O / "driftlife/chinh/trang-thai-arc-eel-v3.png").convert("RGB").getpixel((5, 5))
to = Image.new("RGB", (1920, DAU + sum(TEN + y - 98 for *_, y in QUAI) + 40), nen)
d = ImageDraw.Draw(to)
d.text((40, 24), "BỐN CON QUÁI, THEO YÊU CẦU CỦA HUY", font=gx.font(44), fill=gx.CHU)
y = DAU
for ten, ta, f, day in QUAI:
    d.text((40, y + 10), ten, font=gx.font(28), fill=gx.CHU)
    d.text((300, y + 17), ta, font=gx.font(20, False), fill=gx.CHU)
    to.paste(Image.open(O / f"driftlife/chinh/trang-thai-{f}-v3.png").convert("RGB").crop((0, 98, 1920, day)), (0, y + TEN))
    y += TEN + day - 98
d.text((1880, y + 10), "Ảnh AI, concept, 2026-12-24", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
to.save(O / "tong-hop-quai.png")
