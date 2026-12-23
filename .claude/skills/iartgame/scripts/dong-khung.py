"""Lấy khung phòng Art từ repo nguồn (mặc định D:/iArtGame) vào assets/template, bỏ tên riêng.

Chạy ở repo studio gốc mỗi khi phòng Art nguồn đổi luật chung:
    python -I skills/iartgame/scripts/dong-khung.py [thư-mục-nguồn]
Chỉ ghi file trong bảng MAP; production/* và các file template khác viết tay, script không đụng.
Cổng rò rỉ: còn tên người, tên game nội bộ, đường dẫn máy thì dừng, không ghi gì.
"""
import pathlib, re, shutil, sys

sys.stdout.reconfigure(encoding="utf-8")
SKILL = pathlib.Path(__file__).resolve().parent.parent
DST = SKILL / "assets" / "template"
SRC = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "D:/iArtGame")

# nguồn (glob, tương đối SRC) -> thư mục đích tương đối DST; tên đích đặc biệt ghi ở RENAME
MAP = {
    "CLAUDE.md": "",
    ".claude/agents/*.md": "dot-claude/agents",
    "docs/knowledge/*.md": "docs/knowledge",
    "docs/nang-luc.md": "docs",
    "docs/bai-hoc-art.md": "docs",
    "docs/tham-chieu/README.md": "docs/tham-chieu",
    "templates/*": "templates",
    "tools/asset_gate.py": "tools",
    "tools/test_asset_gate.py": "tools",
    "tools/README.md": "tools",
    ".gitignore": "",
}
RENAME = {"CLAUDE.md": "CLAUDE.md.tmpl", ".gitignore": "dot-gitignore"}
SUB = [
    (r"tham số nhìn thấy \(lane, cỡ hộp, Link, MaxCap\)", "tham số người chơi nhìn thấy"),
    (r"\(ví dụ Lastaway 1920x1080\)", "(ví dụ 1920x1080)"),
    (r"Gỡ Thanh(?: demo)?: (\w)", lambda m: m.group(1).upper()),
    (r"\biArtGame\b", "{{STUDIO_NAME}}"),
    (r"\bHuy\b", "{{PO_NAME}}"),
]
# "Huy" phân biệt hoa thường để không bắt "huy hiệu"; ổ đĩa chỉ chữ hoa đứng riêng để không bắt "https:/"
LEAK = re.compile(r"\bHuy\b|(?i:huycv|lastaway|gỡ thanh|go-thanh|omakase|iartgame)|\bT-\d{3}\b|(?<![A-Za-z])[A-Z]:[\\/]")


def plan():
    out = []
    for pat, sub in MAP.items():
        files = sorted(p for p in SRC.glob(pat) if p.is_file())
        if not files:
            sys.exit(f"Thiếu nguồn: {SRC / pat}")
        for f in files:
            out.append((f, DST / sub / RENAME.get(f.name, f.name)))
    return out


def clean(text):
    for a, b in SUB:
        text = re.sub(a, b, text)
    return text


def main():
    items = plan()
    texts, leaks = {}, []
    for src, dst in items:
        t = clean(src.read_text(encoding="utf-8"))
        texts[dst] = t
        for i, line in enumerate(t.splitlines(), 1):
            m = LEAK.search(line)
            if m:
                leaks.append(f"{dst.relative_to(DST)}:{i}: {m.group(0)} | {line.strip()[:120]}")
    if leaks:
        print("RÒ RỈ, chưa ghi gì. Thêm luật vào SUB hoặc sửa nguồn:")
        print("\n".join(leaks))
        sys.exit(1)
    for dst, t in texts.items():
        dst.parent.mkdir(parents=True, exist_ok=True)
        dst.write_text(t, encoding="utf-8", newline="\n")
    print(f"Đã ghi {len(texts)} file vào {DST}, cổng rò rỉ 0 dòng")


if __name__ == "__main__":
    main()
