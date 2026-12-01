"""Gọi ImageGen tích hợp của Codex CLI bằng đăng nhập ChatGPT. Không dùng API trả phí.

Cờ CLI và tham số tool đã kiểm trên codex-cli 0.171.0-alpha.13.2 (2026-12-02), xem README mục "Đã xác minh".
"""
import json
import os
import re
import shutil
import subprocess
import tempfile
from pathlib import Path

QUOTA = re.compile(r"out of credits|usage limit|rate limit|spend cap|quota|too many requests", re.I)
THREAD = re.compile(r"[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}")


def codex_home():
    return Path(os.environ.get("CODEX_HOME") or Path.home() / ".codex")


def find_codex():
    found = os.environ.get("CODEX_EXE") or shutil.which("codex")
    if found:
        return found
    # App desktop không thêm codex vào PATH và đổi tên thư mục hash mỗi lần cập nhật
    exes = Path(os.environ.get("LOCALAPPDATA", "")).glob("OpenAI/Codex/bin/*/codex.exe")
    newest = max(exes, key=lambda p: p.stat().st_mtime, default=None)
    if not newest:
        raise RuntimeError("Không tìm thấy codex.exe. Mở app Codex một lần hoặc đặt biến CODEX_EXE.")
    return str(newest)


def clean_env():
    # Bỏ key để Codex không thể chuyển sang API tính tiền
    return {k: v for k, v in os.environ.items() if k.upper() not in ("OPENAI_API_KEY", "CODEX_API_KEY")}


def preflight(models):
    """Không tốn quota. Trả về danh sách lỗi, rỗng là chạy được."""
    def run(*args):
        return subprocess.run([find_codex(), *args], capture_output=True, text=True, encoding="utf8",
                              errors="replace", env=clean_env(), timeout=60)
    errors = []
    login = run("login", "status")
    if "using ChatGPT" not in login.stdout + login.stderr:
        errors.append("Codex chưa đăng nhập bằng ChatGPT (pipeline không chạy bằng API key)")
    if not re.search(r"^image_generation\s+\S.*\btrue\s*$", run("features", "list").stdout, re.M):
        errors.append("Tính năng image_generation của Codex đang tắt")
    try:
        catalog = {m["slug"]: [r["effort"] for r in m["supported_reasoning_levels"]]
                   for m in json.loads(run("debug", "models").stdout)["models"]}
    except (ValueError, KeyError):
        return errors + ["Không đọc được `codex debug models`"]
    for model, effort in models:
        if effort not in catalog.get(model, []):
            errors.append(f"Codex không có model {model} với reasoning {effort}")
    return errors


def wrap(prompt, refs, transparent):
    paths = json.dumps([Path(r).as_posix() for r in refs])
    return (
        "Call your built-in image generation tool EXACTLY ONCE to create ONE new image.\n"
        "Pass the text between the PROMPT markers verbatim as the tool prompt, do not rewrite it.\n"
        f"Set referenced_image_paths to exactly: {paths}\n"
        "The attached images are these same files in the same order. They are style references, not edit targets.\n"
        f"Set transparent_background to {str(transparent).lower()}.\n"
        "Do not run shell commands, do not copy or write files, do not post-process. If the tool fails, do not retry.\n"
        "Use only the built-in image tool, never the OpenAI API, curl or python.\n"
        "Then reply DONE, or the exact error text.\n\n"
        f"<<<PROMPT\n{prompt}\nPROMPT>>>\n")


def generate(job, log):
    """Chạy đúng một lượt codex exec. Log ghi trực tiếp ra đĩa để còn dò lại được khi bị ngắt."""
    cmd = [find_codex(), "exec", "--skip-git-repo-check", "--json", "--ignore-user-config"]
    for ref in job["reference_paths"]:
        cmd += ["-i", ref]
    cmd += ["-s", "workspace-write", "-m", job["model"], "-c", f"model_reasoning_effort={job['reasoning']}"]
    # Chạy ngoài repo: không nạp AGENTS.md (tốn token) và Codex không ghi được vào repo
    with tempfile.TemporaryDirectory(prefix="novent-gen-", ignore_cleanup_errors=True) as work:
        with open(log, "wb") as out:
            try:
                return subprocess.run(
                    [*cmd, "-C", work, "-"], stdout=out, stderr=subprocess.STDOUT, env=clean_env(), cwd=work,
                    input=wrap(job["prompt"], job["reference_paths"], job["transparent"]).encode("utf8"),
                    timeout=job["timeout_seconds"]).returncode
            except subprocess.TimeoutExpired:
                return "timeout"


def inspect(log, home=None):
    """Đọc kết quả từ log và thư mục Codex. Dùng sau khi chạy và cả khi dò lại lượt bị ngắt."""
    home = Path(home) if home else codex_home()
    result = {"thread_id": None, "images": [], "quota": False, "message": "", "usage": "unknown", "tool_calls": []}
    said = []
    for line in Path(log).read_text("utf8", "replace").splitlines() if Path(log).exists() else []:
        try:
            event = json.loads(line)
        except ValueError:
            said.append(line)
            continue
        if not isinstance(event, dict):
            continue
        kind, item = event.get("type"), event.get("item") or {}
        if kind == "thread.started" and THREAD.fullmatch(str(event.get("thread_id"))):
            result["thread_id"] = event["thread_id"]
        elif kind == "turn.completed":
            result["usage"] = event.get("usage", "unknown")
        elif kind in ("error", "turn.failed") or item.get("type") in ("agent_message", "error"):
            said.append(json.dumps(event, ensure_ascii=False))
    result["message"] = "\n".join(said)[-1500:]
    result["quota"] = bool(QUOTA.search("\n".join(said)))
    tid = result["thread_id"]
    if tid:
        result["images"] = [str(p) for p in sorted((home / "generated_images" / tid).glob("*.png"))]
        for session in (home / "sessions").glob(f"**/*{tid}.jsonl"):
            for line in session.read_text("utf8", "replace").splitlines():
                if "image_gen__imagegen" not in line:
                    continue
                try:
                    payload = json.loads(line).get("payload") or {}
                except ValueError:
                    continue
                if payload.get("type") == "custom_tool_call" and "imagegen(" in str(payload.get("input")):
                    result["tool_calls"].append(payload["input"])
    return result
