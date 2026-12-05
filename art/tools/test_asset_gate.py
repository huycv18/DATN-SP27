"""Tự kiểm cổng asset: sinh fixture, assert từng kiểm.
Chạy: tools/.venv/Scripts/python -I tools/test_asset_gate.py [--keep THU_MUC]  (--keep giữ fixture để chạy tay)
"""
import sys

sys.stdout.reconfigure(encoding="utf-8")
sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent))

import hashlib
import json
import subprocess
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

import asset_gate as G

RED, HI, GREEN = (208, 48, 48), (240, 128, 128), (48, 160, 48)
N = 0


def save(path, rgb, alpha):
    Image.fromarray(np.dstack([rgb, alpha]), "RGBA").save(path)


def sprite(w=64, h=64, cx=None, r=None, color=RED, hi=HI):
    """Hình tròn khử răng cưa, RGB tô phẳng cả vùng trong suốt (đã bleed sẵn)."""
    cx = w / 2 if cx is None else cx
    r = min(w, h) * 0.375 if r is None else r
    yy, xx = np.mgrid[0:h, 0:w] + 0.5
    cov = np.clip(r + 0.5 - np.hypot(xx - cx, yy - h / 2), 0, 1)
    rgb = np.empty((h, w, 3), np.uint8)
    rgb[:] = color
    rgb[np.hypot(xx - (cx - 6), yy - (h / 2 - 6)) < 5] = hi
    return rgb, (cov * 255).round().astype(np.uint8), cov


def make_fixtures(d):
    rng = np.random.default_rng(1)
    rgb, a, cov = sprite()
    save(d / "gp_tile_clean_idle.png", rgb, a)
    save(d / "BadName Final.png", rgb, a)
    c2 = rgb.copy()
    c2[40, 32] = (200, 48, 48)
    save(d / "gp_tile_clean_idle_copy.png", c2, a)  # gần trùng bản sạch
    h = rgb.copy()
    h[a < 255] = 255  # viền trắng kiểu xuất từ Photoshop
    save(d / "gp_tile_halo_idle.png", h, a)
    yy, xx = np.mgrid[0:64, 0:64]
    chk = np.where(((yy // 8 + xx // 8) % 2)[..., None] == 1, 200, 255).astype(float) * np.ones(3)
    save(d / "gp_tile_checker_idle.png", (chk * (1 - cov[..., None]) + rgb * cov[..., None]).astype(np.uint8), np.full((64, 64), 255, np.uint8))
    junk = a.copy()
    z = (a == 0) & (rng.random(a.shape) < 0.5)
    junk[z] = rng.integers(1, 6, z.sum())
    save(d / "gp_tile_residue_idle.png", rgb, junk)
    g, ga, _ = sprite(color=GREEN, hi=(120, 220, 120))
    save(d / "gp_tile_offpal_idle.png", g, ga)
    Image.fromarray(np.dstack([rgb, a]), "RGBA").filter(ImageFilter.GaussianBlur(3)).save(d / "gp_tile_blur_idle.png")
    o, oa, _ = sprite(cx=38, r=20)
    save(d / "gp_tile_offcenter_idle.png", o, oa)
    u, ua, _ = sprite(63, 60)
    save(d / "ui_btn_odd_normal.png", u, ua)
    wide = np.zeros((8, 2052), np.uint8)
    wide[2:6, 100:120] = 255
    save(d / "ui_wide_big_normal.png", np.full((8, 2052, 3), RED, np.uint8), wide)
    atl = np.zeros((100, 100), np.uint8)
    atl[10:50, 10:50] = 255
    save(d / "ui_atlas_main.png", np.full((100, 100, 3), RED, np.uint8), atl)
    Image.new("P", (64, 64)).save(d / "fx_palette_01.png")
    Image.fromarray((np.indices((64, 64)).sum(0) * 2 % 256).astype(np.uint8)[..., None].repeat(3, 2), "RGB").save(d / "bg_forest_01.png")
    cfg = {
        "palette": ["#D03030", "#F08080"],
        "piece_colors": {"red": "#D03030", "green": "#30A030"},
        "text_pairs": [{"name": "dat", "fg": "#000000", "bg": "#FFFFFF", "kind": "text"}, {"name": "thap", "fg": "#777777", "bg": "#888888", "kind": "text"}],
        "budget_kb": {"ui_btn": 0.05, "gp_tile": 50},
        "max_edge": {"gp_tile": 128},
        "atlas_prefixes": ["ui_atlas"],
        "tile_prefixes": ["gp_tile"],
        "display_px": 48,
    }
    (d / "gate.json").write_text(json.dumps(cfg), encoding="utf-8")
    return cfg


def expect(rows, file, check, want):
    global N
    got = [r["result"] for r in rows if r["file"] == file and r["check"] == check]
    assert got == [want], f"{file} / {check}: muốn {want}, ra {got}"
    N += 1


def main():
    global N
    keep = sys.argv[sys.argv.index("--keep") + 1] if "--keep" in sys.argv else None
    tmp = tempfile.TemporaryDirectory()
    d = Path(keep) if keep else Path(tmp.name) / "fx"
    d.mkdir(parents=True, exist_ok=True)
    cfg = make_fixtures(d)
    rows = G.run(d, cfg)
    clean = "gp_tile_clean_idle.png"

    # sprite sạch: 0 FAIL và các kiểm chính PASS
    fails = [r for r in rows if r["file"] == clean and r["result"] == "FAIL"]
    assert not fails, fails
    N += 1
    for c in ("format_mode", "alpha_exists", "alpha_fake_checker", "alpha_residue", "halo_white", "bleed_present", "padding_margin", "pivot_centered", "palette_sync", "naming", "file_size", "size_max"):
        expect(rows, clean, c, "PASS")

    expect(rows, "gp_tile_halo_idle.png", "halo_white", "FAIL")
    expect(rows, "gp_tile_halo_idle.png", "bleed_present", "WARN")
    expect(rows, "gp_tile_checker_idle.png", "alpha_exists", "FAIL")
    expect(rows, "gp_tile_checker_idle.png", "alpha_fake_checker", "FAIL")
    expect(rows, "BadName Final.png", "naming", "FAIL")
    expect(rows, "ui_btn_odd_normal.png", "size_multiple4", "FAIL")
    expect(rows, "ui_btn_odd_normal.png", "file_size", "FAIL")
    expect(rows, "gp_tile_residue_idle.png", "alpha_residue", "FAIL")
    expect(rows, "gp_tile_offpal_idle.png", "palette_sync", "FAIL")
    expect(rows, "gp_tile_blur_idle.png", "blur_sharp", "WARN")
    expect(rows, clean, "blur_sharp", "PASS")
    expect(rows, "gp_tile_clean_idle_copy.png", "dup_check", "WARN")
    expect(rows, "gp_tile_offcenter_idle.png", "pivot_centered", "FAIL")
    expect(rows, "ui_wide_big_normal.png", "size_max", "FAIL")
    expect(rows, "ui_atlas_main.png", "size_multiple4", "FAIL")  # 100 chia hết 4 nhưng không phải lũy thừa 2
    expect(rows, "fx_palette_01.png", "format_mode", "FAIL")
    expect(rows, "bg_forest_01.png", "format_mode", "PASS")
    expect(rows, "bg_forest_01.png", "alpha_exists", "SKIP")
    expect(rows, clean, "garbage_text", "SKIP")
    expect(rows, "(config)", "cvd_distinct", "FAIL")
    got = {r["measure"].split(":")[0]: r["result"] for r in rows if r["check"] == "contrast_wcag"}
    assert got == {"dat": "PASS", "thap": "FAIL"}, got
    N += 1

    # cvd: màu phân biệt được thì PASS; không config thì các kiểm cần ngữ cảnh SKIP
    ok = G.context_rows({"piece_colors": {"red": "#D03030", "blue": "#2040D0"}})
    assert ok[-1]["result"] == "PASS", ok[-1]
    N += 1
    bare = G.run(d, {})
    for c in ("palette_sync", "tiny_legibility", "file_size", "pivot_centered"):
        expect(bare, clean, c, "SKIP")
    assert {r["result"] for r in bare if r["file"] == "(config)"} == {"SKIP"}
    N += 1

    # --fix-bleed: ghi sang thư mục khác, file gốc nguyên vẹn, alpha 0 hết trắng
    src = d / "gp_tile_halo_idle.png"
    before = hashlib.md5(src.read_bytes()).hexdigest()
    out = Path(tmp.name) / "fixed"
    assert G.fix_bleed(d, out) > 0
    assert hashlib.md5(src.read_bytes()).hexdigest() == before
    rgb0, a0 = G.load(src)
    rgb1, a1 = G.load(out / src.name)
    assert (a0 == a1).all() and (rgb0[a0 == 0] == 255).all() and not (rgb1[(a1 == 0) & G.dilate(a1 > 0, 2)] == 255).any()
    fixed_rows = [r for r in G.run(out / src.name, {}) if r["check"] == "bleed_present"]
    assert fixed_rows[0]["result"] == "PASS", fixed_rows
    try:
        G.fix_bleed(d, d)
        raise AssertionError("fix_bleed ghi đè file gốc")
    except SystemExit:
        pass
    N += 4

    # CLI: exit code và JSON
    gate = str(Path(G.__file__))
    js = Path(tmp.name) / "bc.json"
    r = subprocess.run([sys.executable, "-I", gate, str(d), "--config", str(d / "gate.json"), "-q", "--json", str(js)], capture_output=True, text=True, encoding="utf-8")
    assert r.returncode == 1 and "FAIL" in r.stdout, r
    assert json.loads(js.read_text(encoding="utf-8"))["summary"]["FAIL"] > 0
    ok_cfg = Path(tmp.name) / "ok.json"  # bỏ hai kiểm config cố ý FAIL để thử exit code 0
    ok_cfg.write_text(json.dumps({k: v for k, v in cfg.items() if k not in ("text_pairs", "piece_colors")}), encoding="utf-8")
    r = subprocess.run([sys.executable, "-I", gate, str(d / clean), "--config", str(ok_cfg)], capture_output=True, text=True, encoding="utf-8")
    assert r.returncode == 0, r.stdout
    N += 3

    s = G.summary(rows)
    print(f"OK: {N} nhóm assert đạt; fixture {len(list(d.glob('*.png')))} ảnh, gate ra {s['FAIL']} FAIL, {s['WARN']} WARN")


if __name__ == "__main__":
    main()
