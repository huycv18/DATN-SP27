"""ART-81: gen lại sáu tiểu cảnh, mỗi cụm một lượt. python -X utf8 -I sinh.py [tên ...]"""
import subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

G = Path(__file__).resolve().parent
MAU = G.parent / "mau"
GEN = G.parents[2] / "_gen/gen_concept.py"
CHUNG = """Image 1 is the ONE diorama to redraw. Image 2 is the full sheet it comes from, ONLY a style guide - do not draw the other dioramas.
This is a SHARPENING redraw, not a redesign: keep exactly the same composition, viewpoint, every object, count, proportions and colours as image 1. Do not add new objects or details.
STYLE, identical to the images: soft pastel lilac-blue and blue-grey with orange and dusty-rose accents, thin dark purple hand-drawn outlines of varying weight, soft shading with light watercolour texture, cracks and stone edges drawn with line, faint pale tower silhouettes behind. NOT flat hard-edged vector style.
SHARP means: continuous crisp outlines, small details clearly shaped (bolts, joints, hanging tools, screen symbols), no blur, no noise.
One single diorama filling the frame at the largest size, about 5 percent margin on every side, nothing cropped. Flat plain off-white background of one colour, no text. Landscape or square canvas matching the diorama.
MUST KEEP: """
GIU = {
    "1-cong-vom-hanh-tinh": "curved stone arch with a pointed tip reaching right, blue planet in starry sky inside it, pink leaf plants on the left, rock pile, cream platform.",
    "2-dai-dieu-khien": "two floating rings on top, five translucent blue screens, control desk in the middle, round platform.",
    "3-xuong-canh-tay-may": "orange three-joint robot arm with claw, pale orange sun behind, tool board with hanging tools, crates.",
    "4-kho-can-cau": "crane with hook claw, ring and blue planet on the left, orange crates and white-grey crates, mezzanine floor with railing.",
    "5-be-da-phat-sang": "round stone dais, vertical green light beam, four large tilted stone slabs, the floating stones exactly as in image 1, purple plants on both sides.",
    "6-thac-bac-them": "two tall crystal pillars, ring above the waterfall, five steps, two boulders in front, pink leaf plants.",
}


def mot(ten):
    if (G / f"{ten}-1.png").exists():
        return ten, "đã có"
    (G / f"{ten}.txt").write_text(CHUNG + GIU[ten], encoding="utf-8")
    r = subprocess.run([sys.executable, "-I", str(GEN), "--prompt-file", f"{ten}.txt", "--out-dir", ".", "--name", ten,
                        "--ref", str(MAU / f"{ten}.png"), "--ref", str(MAU / "tam-goc.png")], cwd=G, capture_output=True, text=True, errors="replace")
    return ten, "xong" if (G / f"{ten}-1.png").exists() else "HỎNG " + (r.stdout + r.stderr)[-500:]


with ThreadPoolExecutor(6) as ex:
    for k in ex.map(mot, sys.argv[1:] or GIU):
        print(*k, flush=True)
