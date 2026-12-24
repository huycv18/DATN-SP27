"""ART-64: Việt và Niamh theo hình Lead chốt 2026-12-24, cho mọi tờ Concept Art. Chỉ đọc nhan-vat/chinh/.
ngoai(ai): đồ ngoài không gian, góc 3/4, cỡ gốc. tram(i, cao): đồ trong trạm, Việt 0, Niamh 1. CAO: cao bao nhiêu u."""
from functools import lru_cache
from importlib.util import module_from_spec, spec_from_file_location
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import find_objects, label
C = Path(__file__).resolve().parent
_s = spec_from_file_location("nen_demo", C.parent / "17-demo-web/nen.py"); _nen = module_from_spec(_s); _s.loader.exec_module(_nen)
CAO, tram = _nen.CAO, _nen.nguoi_tram


@lru_cache(None)
def _cat(ai):
    a = np.asarray(Image.open(C / "nhan-vat/chinh/gen" / {"viet": "viet-ngoai-xoay3-1.png", "niamh": "niamh-ngoai-xoay-v3-3.png"}[ai]).convert("RGB"), float)
    p = _nen.tach_xam(a); l, _ = label(np.asarray(p)[..., 3] > 40)
    b = sorted((s[1].start, s[0].start, s[1].stop, s[0].stop) for i, s in enumerate(find_objects(l), 1) if (l[s] == i).sum() > 5000); assert len(b) == 4, b      # trước, 3/4, ngang, sau
    return p.crop(b[1])


def ngoai(ai): return _cat(ai).copy()
