"""Tàu mẹ N (GD-207, làm lại sau câu "Làm đi chứ tàu bạn làm xấu quá", Lead 2026-12-31). python -B -X utf8 to_n.py -> to-n.png"""
import numpy as np
from PIL import Image, ImageDraw
from to_trinh import D, F, rong, ta
W, H, EM = 1080, 720, 18      # bề ngang tàu = 18 trạm Ember
PA = [("N1", "Hai cánh tay ôm cột lò"), ("N2", "Pháo đài, tầng đèn như phố đêm"), ("N3", "Vỏ giáp xếp lớp, khe sáng"), ("N4", "Cánh cung lớn, sống bụng sâu"), ("N5", "Vành hở quanh tháp, có cầu"), ("N6", "Vỏ giáp đứng, thành phố bên trong")]
def ve(so, ten):
    i = Image.open(next(D.glob(f"goc/{so.lower()}.*"))).convert("RGB").resize((W, H), Image.LANCZOS)
    if so == "N6":      # tàu cao, lùi xuống cho khỏi đè tên
        w, h = 900, 600; q = Image.new("RGB", (W, H), i.getpixel((W - 20, H - 20))); m = np.minimum(np.minimum(np.arange(w), np.arange(w)[::-1])[None], np.minimum(np.arange(h), np.arange(h)[::-1])[:, None]); q.paste(i.resize((w, h), Image.LANCZOS), (90, 104), Image.fromarray((np.clip(m / 24, 0, 1) * 255).astype("u1"))); i = q
    a = np.asarray(i).astype(float); n = np.median(a[:30].reshape(-1, 3), 0); cot = np.flatnonzero((np.abs(a - n).max(2) > 70).sum(0) > 2); be = cot[-1] - cot[0]; g = ImageDraw.Draw(i)
    g.text((30, 14), so, "#FFB45C", F(74, 800)); g.text((172, 40), ten, "#FFFFFF", F(38, 600)); e = rong(ta, be / EM); i.paste(e, (W - 40 - e.width, H - 50 - e.height // 2), e); g.text((W - 56 - e.width, H - 50), "Ember, đúng tỉ lệ", "#FFE2B0", F(28, 600), anchor="rm"); print(so, "rộng", be, "px, Ember", round(be / EM)); return i
if __name__ == "__main__":
    o = Image.new("RGB", (W * 2 + 6, H * 3 + 12), "#4A4D70")
    for k, p in enumerate(PA): o.paste(ve(*p), (k % 2 * (W + 6), k // 2 * (H + 6)))
    o.save(D / "to-n.png")
