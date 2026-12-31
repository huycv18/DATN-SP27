"""Ảnh mở màn buồng ngủ đông: thay xác tàu cũ ngoài cửa sổ bằng xác P3-2 (GD-207). python -B -X utf8 to_ngu_dong.py -> ngu-dong-xa.webp (hình thay), to-ngu-dong.webp (trước ở trên, sau ở dưới). Lead duyệt 2026-12-31, chép vào anh/ cùng bản 163"""
import pathlib, numpy as np
from PIL import Image
D = pathlib.Path(__file__).resolve().parent; E = D.parents[2] / "projects/game-moi/greybox-web/anh/splash"
a = Image.open(E / "ngu-dong-xa.webp").convert("RGB"); w, h = 1584, 890; n = Image.open(D / "goc/ngu-dong.webp").convert("RGB").resize((w, h), Image.LANCZOS)
# xác tàu to và hạ xuống một chút (GDM 2026-12-31): kéo giãn riêng vùng xác, mép vùng hòa mềm, con vật bên trái không đụng
c = n.crop((round(.365 * w), round(.17 * h), w, round(.53 * h))); c = c.resize((round(c.width * 1.12), round(c.height * 1.5)), Image.LANCZOS); u, v = (np.arange(k)[None] if k == c.width else np.arange(k)[:, None] for k in c.size); f = np.clip(np.minimum(np.minimum(u / 60, v / 70), (c.height - 1 - v) / 90), 0, 1); n.paste(c, (round(.352 * w), round(.135 * h)), Image.fromarray((f * f * (3 - 2 * f) * 255).astype("u1")))
x, y = (np.minimum(np.arange(k), np.arange(k)[::-1]) for k in (w, h)); m = Image.fromarray((np.clip(np.minimum(x[None], y[:, None]) / 28, 0, 1) * 255).astype("u1")); b = a.copy(); b.paste(n, (212, 34), m); b.save(D / "ngu-dong-xa.webp", quality=88, method=6)
def ghep(xa): o = xa.convert("RGBA"); [o.alpha_composite(Image.open(E / f"ngu-dong-{k}.webp").convert("RGBA")) for k in ("giua", "gan")]; return o.convert("RGB").crop((0, 150, 2000, 950)).resize((1200, 480), Image.LANCZOS)
o = Image.new("RGB", (1200, 968), "#FFFFFF"); o.paste(ghep(a), (0, 0)); o.paste(ghep(b), (0, 488)); o.save(D / "to-ngu-dong.webp", quality=90, method=6)
