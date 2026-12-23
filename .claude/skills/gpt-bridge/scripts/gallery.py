"""Dựng trang xem trực quan cho một phiên GPT: <phiên>/gallery.html, tự tải lại mỗi 4 giây.

Đọc <phiên>/out/*.png (+ <tên>.prompt.txt cạnh ảnh) và <phiên>/hoi/*.md (câu hỏi, trả lời của GPT).
Prompt có mà ảnh chưa có = "đang sinh". Mới nhất lên đầu.
Dùng: python -P gallery.py <thư-mục-phiên>
"""
import html
import os
import sys
import time
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")


def user_prompt(p: Path) -> str:
    # codex-img.sh chèn 2 dòng mở + dòng trống trước prompt của người dùng
    t = p.read_text(encoding="utf-8", errors="replace")
    return t.split("\n\n", 1)[1] if t.startswith("Use your image generation tool") and "\n\n" in t else t


def items(d: Path):
    out, hoi = d / "out", d / "hoi"
    res = []
    if out.is_dir():
        for pr in out.glob("*.prompt.txt"):
            base = pr.name[: -len(".prompt.txt")]
            imgs = sorted(out.glob(base + ".png")) + sorted(out.glob(base + "-alt*.png"))
            res.append((pr.stat().st_mtime, "img", base, imgs, user_prompt(pr)))
    if hoi.is_dir():
        for q in hoi.glob("*.q.txt"):
            base = q.name[: -len(".q.txt")]
            a = hoi / (base + ".md")
            ans = a.read_text(encoding="utf-8", errors="replace") if a.exists() else None
            res.append((q.stat().st_mtime, "hoi", base, ans, q.read_text(encoding="utf-8", errors="replace")))
    return sorted(res, key=lambda r: r[0], reverse=True)


def card(r, d: Path) -> str:
    t, kind, base, payload, prompt = r
    when = time.strftime("%H:%M", time.localtime(t))
    pe = html.escape(prompt.strip())
    if kind == "img":
        if payload:
            body = "".join(
                f'<a href="{html.escape(os.path.relpath(p, d).replace(os.sep, "/"))}" target="_blank">'
                f'<img src="{html.escape(os.path.relpath(p, d).replace(os.sep, "/"))}?t={int(p.stat().st_mtime)}"></a>'
                for p in payload
            )
        else:
            body = '<div class="wait">GPT đang vẽ...</div>'
        return f'<section><h2>{html.escape(base)} <small>{when}</small></h2><div class="imgs">{body}</div><details><summary>Prompt</summary><pre>{pe}</pre></details></section>'
    ans = html.escape(payload) if payload is not None else None
    body = f"<pre>{ans}</pre>" if ans is not None else '<div class="wait">GPT đang trả lời...</div>'
    return f'<section><h2>Hỏi: {html.escape(base)} <small>{when}</small></h2><pre class="q">{pe}</pre>{body}</section>'


def build(d: Path) -> Path:
    rs = items(d)
    cards = "\n".join(card(r, d) for r in rs) or '<p class="wait">Chưa có gì. Gõ yêu cầu ở phiên GPT trong Claude.</p>'
    page = f"""<!doctype html><html lang="vi"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="4">
<title>Phiên GPT</title><style>
:root{{--bg:#f6f5f2;--fg:#1d1d1b;--mut:#6b6a66;--card:#fff;--line:#e3e1dc}}
@media (prefers-color-scheme:dark){{:root{{--bg:#161615;--fg:#ecebe7;--mut:#9a9893;--card:#21211f;--line:#34332f}}}}
body{{margin:0;padding:16px;background:var(--bg);color:var(--fg);font:14px/1.5 system-ui,sans-serif}}
header{{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:12px}}
h1{{font-size:18px;margin:0}} header span{{color:var(--mut)}}
section{{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:12px;margin-bottom:12px}}
h2{{font-size:15px;margin:0 0 8px}} small{{color:var(--mut);font-weight:400}}
.imgs{{display:flex;flex-wrap:wrap;gap:8px}}
.imgs img{{max-height:60vh;max-width:100%;border-radius:6px;background:repeating-conic-gradient(#ccc 0 25%,#fff 0 50%) 0 0/16px 16px}}
pre{{white-space:pre-wrap;overflow-wrap:anywhere;margin:6px 0 0;font:13px/1.45 ui-monospace,Consolas,monospace}}
pre.q{{color:var(--mut)}} .wait{{color:var(--mut);font-style:italic;padding:24px 0}}
</style></head><body><header><h1>Phiên GPT - {html.escape(d.name)}</h1><span>{len(rs)} mục, cập nhật {time.strftime("%H:%M:%S")}</span></header>
{cards}</body></html>"""
    g = d / "gallery.html"
    g.write_text(page, encoding="utf-8")
    return g


if __name__ == "__main__":
    print(build(Path(sys.argv[1]).resolve()))
