"""Ba kiểu cụm đẩy xòe trên D2 (GD-207, Lead 2026-12-31: "Bạn thử tham khảo phần cánh xoè của gundam xem tôi muốn nó như vậy"). python -B -X utf8 to_g.py -> to-g.webp"""
import numpy as np
from PIL import Image, ImageDraw
from khoi_duoi import ve
from canh_xoe import BAN, khung
from to_trinh import D, F, rong, ta
W, H, EM = 1080, 850, 18      # bề ngang tàu = 18 trạm Ember
PA = [("g1", "G1", "Bốn phiến mỗi bên, xòe vừa", "Gọn, phiến bản rộng"), ("g2", "G2", "Sáu phiến mỗi bên, xòe rộng", "Nan quạt rõ nhất"), ("g3", "G3", "Hai tầng phiến lớn và nhỏ", "Ba phiến lớn đè lên bốn phiến nhỏ"), ("g2-khep", "G2", "Lúc khép cánh, tàu trôi", "Phiến xếp chồng sát gốc đuôi, lò tắt")]
o = Image.new("RGB", (W * 2 + 6, H * 2 + 6), "#4A4D70"); than = ve("d2")[1]
for k, (f, so, ten, y2) in enumerate(PA):
    q = Image.new("RGB", (W, H), "#0B0626"); q.paste(Image.open(D / f"goc/{f}.webp").resize((W, 720), Image.LANCZOS), (0, 0)); g = ImageDraw.Draw(q)
    t = Image.new("RGB", than.size, "#FFFFFF"); t = np.asarray(khung(t, BAN["khep" if "khep" in f else f])).min(2) < 250; b = Image.fromarray(((np.asarray(than) < 128) | t).astype("u1") * 255); b = b.crop(b.getbbox()); be = b.width * W / 1536; e = rong(ta, be / EM); b = b.resize((130, round(130 * b.height / b.width)), Image.LANCZOS)
    x = W - 40 - 130; q.paste("#C9C2DC", (x, 785 - b.height // 2), b); q.paste(e, (x - 40 - e.width, 757 - e.height // 2), e); g.text((x - 54 - e.width, 757), "Ember, đúng tỉ lệ", "#FFE2B0", F(24, 600), anchor="rm")
    g.text((30, 736), so, "#FFB45C", F(40, 800)); g.text((110, 742), ten, "#FFFFFF", F(28, 700)); g.text((110, 790), y2, "#CFC9E6", F(24, 500)); o.paste(q, (k % 2 * (W + 6), k // 2 * (H + 6)))
o.save(D / "to-g.webp", quality=92, method=6)
