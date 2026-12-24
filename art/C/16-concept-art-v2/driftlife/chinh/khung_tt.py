"""Khung sinh vết thương: hai dáng rũ (Rạn, Nặng) của một con trên nền xám, chưa xỉn, chưa có vết."""
import json
from PIL import Image
import thuong_tich_v2 as V

XEP = {"Driftmoth": ("moth", 1), "Skitter Ray": ("ray", 0), "Sting Krill": ("krill", 1), "Arc Eel": ("eel", 0)}  # 1: trên dưới

if __name__ == "__main__":
    ti = {}
    for ten, (ma, doc) in XEP.items():
        hai = [V.dang_muc(ten, m)[0] for m in (1, 2)]
        ow, oh = (1536, 512) if doc else (768, 1024)
        s = min(min((ow - 80) / p.width, (oh - 60) / p.height) for p in hai)
        k = Image.new("RGBA", (1536, 1024), (128, 128, 128, 255))
        for i, p in enumerate(hai):
            q = p.resize((round(p.width * s), round(p.height * s)), Image.LANCZOS)
            x, y = (0, i * oh) if doc else (i * ow, 0)
            k.alpha_composite(q, (x + (ow - q.width) // 2, y + (oh - q.height) // 2))
        k.convert("RGB").save(f"khung-tt-{ma}.png")
        ti[ten] = s
    json.dump(ti, open("khung-tt.json", "w"))
