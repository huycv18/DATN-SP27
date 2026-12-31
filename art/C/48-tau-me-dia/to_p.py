"""Tàu mẹ GPT tự thiết kế, không khung, không ảnh mẫu (GD-207, Lead 2026-12-31: "xấu quá để GPT Gen lại tự sáng tạo did"), và hai mức rút ngắn của P3 ("chỉ cần giảm độ sắc nhọn đi là đc"). python -B -X utf8 to_p.py -> to-p.webp, to-p3.webp"""
from PIL import Image, ImageDraw
from to_trinh import D, F
W, H, B = 1200, 800, 84
def to(ra, PA, cot=2):
    o = Image.new("RGB", ((W + 8) * cot - 8, (H + B) * -(-len(PA) // cot)), "#0B0626"); g = ImageDraw.Draw(o)
    for k, (so, ten) in enumerate(PA):
        x, y = k % cot * (W + 8), k // cot * (H + B); o.paste(Image.open(D / f"goc/{so.lower()}.webp").resize((W, H), Image.LANCZOS), (x, y)); g.text((x + 24, y + H + 12), so, "#FFB45C", F(52, 800)); g.text((x + 40 + g.textlength(so, F(52, 800)), y + H + 22), ten, "#FFFFFF", F(36, 600))
    o.save(D / ra, quality=90, method=6)
to("to-p.webp", [("P1", "Thanh thoát"), ("P2", "Uy nghi, cánh như vương miện"), ("P3", "Sắc như lưỡi dao"), ("P4", "Nhìn từ dưới lên")])
to("to-p3.webp", [("P3", "Bản gốc"), ("P3-1", "Rút ngắn khoảng 15%"), ("P3-2", "Rút ngắn khoảng 30%")], 1)
