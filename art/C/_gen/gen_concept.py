"""Gen một ảnh concept bằng GPT (Codex CLI, đăng nhập ChatGPT, không API trả phí).

Dùng: python -I art/C/_gen/gen_concept.py --prompt-file p.txt --out-dir art/C/xx --name ten-v1 [--ref a.png ...] [--edit]
--edit: ảnh --ref đầu tiên là ảnh cần sửa, các ảnh sau là style ref. Không có --edit: mọi --ref là style ref.
Mỗi lần chạy gọi tool ảnh đúng một lần. In JSON kết quả. Lỗi quota thì dừng, không thử lại.
"""
import argparse, json, os, shutil, sys, tempfile, time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "pipeline" / "scripts"))
import codex_adapter as ca  # noqa: E402

STYLE_V6 = Path(__file__).resolve().parents[1] / "05-nhan-vat" / "style-ref-anime" / "dan-4-pc-v6-1.png"


def make_wrap(edit):
    def wrap(prompt, refs, transparent):
        paths = json.dumps([Path(r).as_posix() for r in refs])
        role = ("The first attached image is the image to edit, the others are style references only."
                if edit else "The attached images are style references only, not edit targets." if refs
                else "No reference images, create from the text only.")
        return (
            f"Call your built-in image generation tool EXACTLY ONCE to create ONE {'edited' if edit else 'new'} image.\n"
            "Pass the text between the PROMPT markers verbatim as the tool prompt, do not rewrite it.\n"
            f"Set referenced_image_paths to exactly: {paths}\n{role}\n"
            f"Set transparent_background to {str(transparent).lower()}.\n"
            "Do not run shell commands, do not copy or write files, do not post-process. If the tool fails, do not retry.\n"
            "Use only the built-in image tool, never the OpenAI API, curl or python.\n"
            "Then reply DONE, or the exact error text.\n\n"
            f"<<<PROMPT\n{prompt}\nPROMPT>>>\n")
    return wrap


MAX_PARALLEL = 1  # shortcut: từng hình một vì 2-4 lượt làm hết bộ nhớ cấp phát khi Photoshop đang mở, codex chết giữa chừng (2026-12-25). Đóng Photoshop thì nâng lại 4. 2026-12-02: 6 lượt cùng lúc làm máy hết RAM. 2026-12-25 người dùng muốn song song, chay_hang_loat.py canh RAM trước mỗi lượt
SLOTS = Path(tempfile.gettempdir()) / "novent-gen-slots"


def take_slot():
    """Chờ tới khi có chỗ trong MAX_PARALLEL lượt gen trên máy này."""
    # shortcut: khóa bằng file, lượt chết cứng giữ chỗ tới 15 phút rồi mới bị gỡ
    SLOTS.mkdir(exist_ok=True)
    waited = False
    while True:
        for i in range(MAX_PARALLEL):
            p = SLOTS / f"slot-{i}"
            try:
                os.close(os.open(p, os.O_CREAT | os.O_EXCL))
                return p
            except FileExistsError:
                if time.time() - p.stat().st_mtime > 900:
                    p.unlink(missing_ok=True)
        if not waited:
            print(f"Đang chờ chỗ: tối đa {MAX_PARALLEL} lượt gen cùng lúc", flush=True)
            waited = True
        time.sleep(15)


def main():
    sys.stdout.reconfigure(encoding="utf8")
    ap =argparse.ArgumentParser()
    ap.add_argument("--prompt-file", required=True)
    ap.add_argument("--out-dir", required=True)
    ap.add_argument("--name", required=True, help="tên file không đuôi, vd driftmoth-v1")
    ap.add_argument("--ref", action="append", default=[], help="mặc định là bản v6 style nhân vật")
    ap.add_argument("--no-ref", action="store_true", help="gen chỉ từ chữ, không gắn bản v6 mặc định")
    ap.add_argument("--edit", action="store_true")
    ap.add_argument("--transparent", action="store_true")
    a = ap.parse_args()

    refs = [str(Path(r).resolve()) for r in a.ref] or ([] if a.no_ref else [str(STYLE_V6)])
    for r in refs:
        if not Path(r).is_file():
            sys.exit(f"Không thấy ref: {r}")
    prompt = Path(a.prompt_file).read_text("utf8")
    out = Path(a.out_dir)
    out.mkdir(parents=True, exist_ok=True)
    (out / f"prompt-{a.name}.txt").write_text(prompt, "utf8")

    ca.wrap = make_wrap(a.edit)
    job = {"model": "gpt-6.2-sol", "reasoning": "medium", "reference_paths": refs,
           "transparent": a.transparent, "prompt": prompt, "timeout_seconds": 600}
    log = Path(tempfile.gettempdir()) / f"gen-{a.name}.log"
    slot = take_slot()
    try:
        rc = ca.generate(job, log)
    finally:
        slot.unlink(missing_ok=True)
    res = ca.inspect(log)
    saved = []
    for i, img in enumerate(res["images"], 1):
        dst = out / f"{a.name}-{i}.png"
        if dst.exists():
            sys.exit(f"Đã có {dst}, đổi --name, không ghi đè")
        shutil.copy2(img, dst)
        saved.append(str(dst))
    print(json.dumps({"rc": rc, "saved": saved, "quota": res["quota"], "tool_calls": len(res["tool_calls"]),
                      "refs_passed": all(Path(r).name in "".join(res["tool_calls"]) for r in refs),
                      "message": res["message"][-600:]}, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
