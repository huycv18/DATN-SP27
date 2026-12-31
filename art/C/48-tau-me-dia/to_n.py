"""Tàu mẹ N (GD-207, làm lại sau câu "Làm đi chứ tàu bạn làm xấu quá", Lead 2026-12-31). python -B -X utf8 to_n.py -> to-n.png"""
import numpy as np
from PIL import Image, ImageDraw
from to_trinh import D, F, rong, ta
W, H, EM = 1200, 800, 18      # bề ngang tàu = 18 trạm Ember
PA = [("N1", "Ôm lõi, thành phố trong lòng tàu"), ("N2", "Pháo đài, tầng đèn như phố đêm"), ("N3", "Vỏ giáp xếp lớp, khe sáng"), ("N4", "Cánh cung lớn, tháp giữa"), ("N5", "Vành mỏng quanh tháp"), ("N6", "Tàu lữ hành, mũi dài lệch bên")]
def ve(so, ten):
    i = Image.open(next(D.glob(f"goc/{so.lower()}.*"))).convert("RGB").resize((W, H), Image.LANCZOS); a = np.asarray(i).astype(float); n = np.median(a[:30].reshape(-1, 3), 0); cot = np.flatnonzero((np.abs(a - n).max(2) > 70).sum(0) > 2); be = cot[-1] - cot[0]; g = ImageDraw.Draw(i)
    g.text((30, 14), so, "#FFB45C", F(74, 800)); g.text((172, 40), ten, "#FFFFFF", F(38, 600)); e = rong(ta, be / EM); i.paste(e, (W - 40 - e.width, H - 50 - e.height // 2), e); g.text((W - 56 - e.width, H - 50), "Ember, đúng tỉ lệ", "#FFE2B0", F(28, 600), anchor="rm"); print(so, "rộng", be, "px, Ember", round(be / EM)); return i
if __name__ == "__main__":
    co = [p for p in PA if list(D.glob(f"goc/{p[0].lower()}.*"))]; o = Image.new("RGB", (W, len(co) * (H + 6) - 6), "#4A4D70")
    for k, p in enumerate(co): o.paste(ve(*p), (0, k * (H + 6)))
    o.save(D / "to-n.png")
