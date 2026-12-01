"""Pipeline gen asset của The Novent. Hướng dẫn: ../README.md

python art/pipeline/scripts/pipeline.py <lệnh> --help
"""
import argparse
import hashlib
import json
import msvcrt  # shortcut: khóa file chỉ có trên Windows, đổi sang fcntl khi chạy trên máy khác
import os
import re
import sys
from contextlib import contextmanager
from datetime import datetime
from pathlib import Path

import yaml
from PIL import Image, ImageColor, ImageDraw

sys.path.insert(0, str(Path(__file__).parent))
import codex_adapter  # noqa: E402

STATUSES = {"pending", "generating", "review", "approved", "exported", "failed", "rejected",
            "blocked_quota", "blocked_reference"}
RUNNABLE = {"pending", "blocked_quota", "blocked_reference"}
VISUAL = ["palette", "perspective", "lighting", "outline", "silhouette", "scale", "style",
          "extra_objects", "deformation"]
# Khóa an toàn: pipeline không hỗ trợ nới các giá trị này
LOCKED = {"dry_run_default": True, "max_concurrency": 1, "pause_on_quota_error": True,
          "require_approved_style": True, "require_approved_references": True,
          "skip_approved_assets": True, "auto_export": False}
LIMITS = ["pilot_assets", "max_generation_calls_per_run", "max_attempts_per_asset", "timeout_seconds"]
MAX_REFS = 5
# Dòng manifest chỉ được đổi phần của asset, không được đè style trong Art Bible
ROW_FIELDS = ("subject", "category", "style_version", "variant", "orientation", "composition", "output_requirements")


class Stop(Exception):
    """Lỗi có lời giải thích cho người dùng."""


def now():
    return datetime.now().astimezone().isoformat(timespec="seconds")


def sha(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()


def is_int(value, low):
    return isinstance(value, int) and not isinstance(value, bool) and value >= low


def is_size(value):
    return isinstance(value, list) and len(value) == 2 and all(is_int(v, 1) for v in value)


def write(path, text):
    """Ghi nguyên tử: bị ngắt giữa chừng thì file cũ vẫn còn nguyên."""
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(path.name + ".tmp")
    tmp.write_text(text, encoding="utf8", newline="\n")
    os.replace(tmp, path)


def dump(path, data):
    write(path, json.dumps(data, ensure_ascii=False, indent=2) + "\n")


def put(data, dest):
    """Chép không bao giờ đè. File đích đã có đúng nội dung thì coi như xong, nhờ vậy chạy lại được."""
    dest.parent.mkdir(parents=True, exist_ok=True)
    try:
        with open(dest, "xb") as f:
            f.write(data)
    except FileExistsError:
        if dest.read_bytes() != data:
            raise Stop(f"{dest} đã có với nội dung khác, không ghi đè") from None


def render(template, values):
    """Thay biến một lượt. Giá trị thiếu, TBD hoặc còn ngoặc nhọn thì dừng."""
    names = set(re.findall(r"{{(\w+)}}", template))
    bad = sorted(n for n in names if not str(values.get(n) or "").strip()
                 or re.search(r"\bTBD\b|{{|}}", str(values[n])))
    if bad:
        raise Stop("prompt chưa đủ, còn thiếu hoặc TBD: " + ", ".join(bad))
    text = re.sub(r"{{(\w+)}}", lambda m: str(values[m[1]]).strip(), template)
    if "{{" in text or "}}" in text:
        raise Stop("template còn placeholder sai cú pháp")
    return text


def alpha_of(image):
    return image.convert("RGBA").getchannel("A")


def has_alpha(image):
    return alpha_of(image).getextrema()[0] < 255


class Pipeline:
    def __init__(self, root, backend=codex_adapter):
        self.root = Path(root).resolve()
        self.repo = self.root.parents[1]
        self.backend = backend
        self.manifest = self.root / "manifests/assets.jsonl"
        self.ref_file = self.root / "references/reference-index.json"
        self.out = self.root / "output"
        self.cfg = yaml.safe_load((self.root / "config.yaml").read_text("utf8"))
        parts = (self.root / "art-bible.md").read_text("utf8").split("---", 2)
        if len(parts) != 3:
            raise Stop("art-bible.md thiếu khối YAML ở đầu file")
        self.bible = yaml.safe_load(parts[1])

    # ---- dữ liệu ----

    @contextmanager
    def lock(self):
        """Khóa của hệ điều hành, tự nhả khi tiến trình chết."""
        with open(self.root / ".lock", "a+b") as f:
            f.seek(0)
            try:
                msvcrt.locking(f.fileno(), msvcrt.LK_NBLCK, 1)
            except OSError:
                raise Stop("Pipeline đang chạy ở cửa sổ khác") from None
            try:
                yield
            finally:
                f.seek(0)
                msvcrt.locking(f.fileno(), msvcrt.LK_UNLCK, 1)

    def rows(self):
        rows = []
        for n, line in enumerate(self.manifest.read_text("utf8").splitlines(), 1):
            if line.strip():
                try:
                    rows.append(json.loads(line))
                except ValueError as e:
                    raise Stop(f"assets.jsonl dòng {n} không phải JSON: {e}") from None
        return rows

    def row(self, id):
        for r in self.rows():
            if r["id"] == id:
                return r
        raise Stop(f"Không có asset {id}")

    def update(self, changes):
        """changes: {id: {trường: giá trị}}. Đọc lại manifest ngay trước khi ghi để không mất dòng vừa sửa tay."""
        if not changes:
            return
        rows = self.rows()
        for r in rows:
            r.update(changes.get(r["id"], {}))
        write(self.manifest, "".join(json.dumps(r, ensure_ascii=False) + "\n" for r in rows))

    def refs(self):
        return json.loads(self.ref_file.read_text("utf8"))

    def inside(self, rel):
        path = (self.repo / rel).resolve()
        if not path.is_relative_to(self.repo):
            raise Stop(f"Đường dẫn ra ngoài repo: {rel}")
        return path

    def rel(self, path):
        return Path(path).relative_to(self.repo).as_posix()

    def spec(self, row):
        spec = dict(self.cfg["output"]["specs_by_category"].get(row["category"]) or {})
        if row.get("target_size"):
            spec["size"] = row["target_size"]
        return spec

    def sheet_of(self, rows):
        """Ô chưa cắt thuộc sheet nào. Ô này không được gen riêng."""
        return {c: r["id"] for r in rows if r.get("cells") and r["status"] != "approved" for c in r["cells"]}

    # ---- kiểm ----

    def errors(self):
        """Lỗi cấu trúc. Có lỗi thì mọi lệnh thay đổi dữ liệu đều dừng."""
        bad, cfg = [], self.cfg
        prod, models = cfg["production"], cfg["models"]
        bad += [f"config production.{k} phải là {v}" for k, v in LOCKED.items() if prod.get(k) is not v]
        bad += [f"config production.{k} phải là số nguyên từ 1" for k in LIMITS if not is_int(prod.get(k), 1)]
        if not isinstance(prod.get("pilot_approved"), bool):
            bad.append("config production.pilot_approved phải là true hoặc false")
        if cfg.get("provider") != "codex_imagegen":
            bad.append("config provider phải là codex_imagegen")
        if cfg.get("execution_mode") not in ("codex_exec", "manual_until_verified"):
            bad.append("config execution_mode không hợp lệ")
        if cfg["output"].get("format") != "png" or cfg["output"].get("preserve_raw") is not True:
            bad.append("config output phải giữ format png và preserve_raw true")
        for k in ("production", "production_reasoning", "fallback", "fallback_reasoning"):
            if not re.fullmatch(r"[a-z0-9.-]+", str(models.get(k))):
                bad.append(f"config models.{k} không hợp lệ")
        if cfg["style_version"] != self.bible.get("style_version"):
            bad.append("style_version ở config.yaml khác art-bible.md")
        if self.bible.get("status") not in ("draft", "approved"):
            bad.append("art-bible status phải là draft hoặc approved")
        for cat, s in cfg["output"]["specs_by_category"].items():
            if not (self.root / f"templates/categories/{cat}.yaml").exists():
                bad.append(f"thiếu templates/categories/{cat}.yaml")
            size, pad, pivot = s.get("size"), s.get("padding"), s.get("pivot")
            if size is not None and not is_size(size):
                bad.append(f"{cat}: size phải là [rộng, cao] nguyên dương")
            if pad is not None and (not is_int(pad, 0) or is_size(size) and 2 * pad >= min(size)):
                bad.append(f"{cat}: padding không hợp lệ")
            if pivot is not None and not (isinstance(pivot, list) and len(pivot) == 2 and all(
                    isinstance(v, (int, float)) and not isinstance(v, bool) and 0 <= v <= 1 for v in pivot)):
                bad.append(f"{cat}: pivot phải là [x, y] từ 0 tới 1")

        refs = self.refs()
        ref_ids = [r.get("id") for r in refs]
        for r in refs:
            if not re.fullmatch(r"[a-z0-9_]+", str(r.get("id"))) or ref_ids.count(r["id"]) > 1:
                bad.append(f"reference id sai hoặc trùng: {r.get('id')}")
            if r.get("status") not in ("proposed", "approved", "retired"):
                bad.append(f"{r.get('id')}: status reference không hợp lệ")
            if not r.get("path") or not r.get("sha256") or not r.get("style_version"):
                bad.append(f"{r.get('id')}: thiếu path, sha256 hoặc style_version")

        rows, seen, cell_seen = self.rows(), {}, set()
        for r in rows:
            id = str(r.get("id"))
            if not re.fullmatch(r"[a-z0-9_]+", id) or id in seen:
                bad.append(f"asset id sai hoặc trùng: {id}")
            seen[id] = r
            if r.get("status") not in STATUSES:
                bad.append(f"{id}: status không hợp lệ")
            if r.get("category") not in cfg["output"]["specs_by_category"]:
                bad.append(f"{id}: category không có trong config")
            if not all(is_int(r.get(k), 0) for k in ("attempts", "calls")):
                bad.append(f"{id}: attempts và calls phải là số nguyên từ 0")
            if not all(isinstance(r.get(k), str) and r[k].strip() for k in ("subject", "variant", "style_version")):
                bad.append(f"{id}: thiếu subject, variant hoặc style_version")
            if not isinstance(r.get("transparent"), bool):
                bad.append(f"{id}: transparent phải là true hoặc false")
            size = r.get("target_size")
            pad = (cfg["output"]["specs_by_category"].get(r.get("category")) or {}).get("padding")
            if size is not None and (not is_size(size) or is_int(pad, 0) and 2 * pad >= min(size)):
                bad.append(f"{id}: target_size không hợp lệ")
            ids = r.get("reference_ids")
            if not isinstance(ids, list) or len(ids) > MAX_REFS:
                bad.append(f"{id}: reference_ids phải là danh sách tối đa {MAX_REFS}")
            else:
                bad += [f"{id}: không có reference {i}" for i in ids if i not in ref_ids]
        for r in rows:
            cells = r.get("cells")
            if cells is None:
                continue
            id, grid = r.get("id"), r.get("grid")
            if not is_size(grid) or not isinstance(cells, list) or len(cells) != grid[0] * grid[1]:
                bad.append(f"{id}: cells phải đủ đúng số ô của grid [cột, hàng]")
                continue
            for c in cells:
                cell = seen.get(c)
                if not cell or cell.get("cells") or c in cell_seen:
                    bad.append(f"{id}: ô {c} không có trong manifest, bị trùng, hoặc chính nó là sheet")
                elif any(cell.get(k) != r.get(k) for k in ("category", "style_version", "transparent")):
                    bad.append(f"{id}: ô {c} khác category, style_version hoặc transparent với sheet")
                cell_seen.add(c)
            if r.get("transparent") is not True:
                bad.append(f"{id}: sheet phải có transparent true để kiểm khe giữa các ô")
        return bad

    def need_valid(self):
        if bad := self.errors():
            raise Stop("Dữ liệu có lỗi, chạy validate:\n- " + "\n- ".join(bad))

    def style_block(self):
        b = self.bible
        if b["status"] != "approved" or not b.get("approved_by") or not b.get("approved_at"):
            return f"Art Bible {b['style_version']} chưa duyệt (cần status approved, approved_by, approved_at)"
        return None

    def ref_blocks(self, row):
        index, out = {r["id"]: r for r in self.refs()}, []
        if not row["reference_ids"]:
            out.append("chưa gắn reference")
        for id in row["reference_ids"]:
            r, path = index[id], self.inside(index[id]["path"])
            if r["status"] != "approved" or not r.get("approved_by"):
                out.append(f"{id} chưa duyệt")
            if r["style_version"] != row["style_version"]:
                out.append(f"{id} khác style_version")
            if not path.is_file():
                out.append(f"{id} mất file")
            elif sha(path) != r["sha256"]:
                out.append(f"{id} đã bị đổi nội dung")
        return out

    def row_blocks(self, row):
        out = []
        if row["style_version"] != self.cfg["style_version"]:
            out.append("khác style_version hiện hành")
        # Sheet được cắt rồi mới process, nên cỡ phải có ở từng ô chứ không ở dòng sheet
        for r in [self.row(c) for c in row["cells"]] if row.get("cells") else [row]:
            if missing := [k for k in ("size", "padding", "pivot") if self.spec(r).get(k) is None]:
                where = f"ô {r['id']}" if row.get("cells") else f"nhóm {r['category']}"
                out.append(f"{where} còn TBD: " + ", ".join(missing))
        try:
            self.prompt(row)
        except Stop as e:
            out.append(str(e))
        return out

    # ---- prompt và job ----

    def prompt(self, row):
        category = yaml.safe_load((self.root / f"templates/categories/{row['category']}.yaml").read_text("utf8"))
        values = {**self.bible["prompt"], **category, **{k: row[k] for k in ROW_FIELDS if row.get(k) is not None}}
        values["reference_ids"] = ", ".join(f"Image {n} = {r}" for n, r in enumerate(row["reference_ids"], 1))
        if row.get("cells"):
            cols, lines = row["grid"]
            cells = [self.row(c) for c in row["cells"]]
            for c in cells:
                render("{{subject}} {{variant}}", c)
            values["subject"] = (f"a {cols} columns by {lines} rows asset sheet with exactly {len(cells)} separate assets")
            values["variant"] = "Cells in reading order, left to right then top to bottom: " + " ".join(
                f"({n}) {c['subject']}, {c['variant']}." for n, c in enumerate(cells, 1))
            values["composition"] = (
                f"Strict {cols} by {lines} grid of equal cells, one asset centered in each cell at the same scale, "
                "every asset fully visible with wide fully transparent gutters, nothing overlaps or touches a cell "
                "boundary, no grid lines, no labels, no numbers")
        return render((self.root / "templates/base-prompt.md").read_text("utf8"), values)

    def job(self, row, fallback=False):
        models, kind = self.cfg["models"], "fallback" if fallback else "production"
        index = {r["id"]: r for r in self.refs()}
        used = [index[i] for i in row["reference_ids"]]
        job = {"asset_id": row["id"], "category": row["category"], "style_version": row["style_version"],
               "model": models[kind], "reasoning": models[kind + "_reasoning"],
               "image_model": "unknown", "quota_used": "unknown",
               "spec": [self.spec(self.row(c)) for c in row["cells"]] if row.get("cells") else self.spec(row),
               "transparent": row["transparent"],
               "cells": row.get("cells"), "grid": row.get("grid"),
               "reference_hashes": {r["id"]: r["sha256"] for r in used}, "prompt": self.prompt(row)}
        blob = json.dumps(job, sort_keys=True, ensure_ascii=False).encode("utf8")
        job["fingerprint"] = hashlib.sha256(blob).hexdigest()
        # Để ngoài fingerprint: đường dẫn và timeout đổi theo máy, không đổi kết quả
        job["reference_paths"] = [str(self.inside(r["path"])) for r in used]
        job["timeout_seconds"] = self.cfg["production"]["timeout_seconds"]
        return job

    def done_job(self, id, fingerprint):
        for path in (self.root / "jobs/completed").glob(f"{id}-c*.json"):
            old = json.loads(path.read_text("utf8"))
            if old["fingerprint"] == fingerprint and old.get("raw") and not old.get("rejected"):
                return path.name
        return None

    def save_prepared(self, job):
        base = self.root / "jobs/pending" / job["asset_id"]
        dump(base.with_suffix(".json"), job)
        write(base.with_suffix(".prompt.txt"),
              self.backend.wrap(job["prompt"], job["reference_paths"], job["transparent"]))
        return base.with_suffix(".prompt.txt")

    def pick(self, ids, allowed=None):
        rows = self.rows()
        if ids:
            if unknown := set(ids) - {r["id"] for r in rows}:
                raise Stop("Không có asset: " + ", ".join(sorted(unknown)))
            rows = [r for r in rows if r["id"] in ids]
        return [r for r in rows if not allowed or r["status"] in allowed]

    # ---- lệnh ----

    def validate(self):
        bad = self.errors()
        for e in bad:
            print("LỖI  ", e)
        if not bad:
            groups = {}
            if block := self.style_block():
                print("CHẶN ", block)
            for r in self.pick(None, RUNNABLE):
                for why in self.row_blocks(r) + self.ref_blocks(r):
                    groups.setdefault(why, []).append(r["id"])
            for why, ids in groups.items():
                print(f"CHẶN  {why} ({len(ids)} asset)")
            print("Cấu trúc hợp lệ." + (" Còn mục CHẶN nên chưa được gen." if groups or block else ""))
        return not bad

    def plan(self, ids, fallback):
        """Trả về (chạy được, [(id, lý do bỏ qua)]). Không ghi gì."""
        rows, prod = self.rows(), self.cfg["production"]
        in_sheet, run, skip = self.sheet_of(rows), [], []
        all_cells = {c for r in rows for c in r.get("cells") or []}
        started = sum(len(r["cells"]) if r.get("cells") else r["id"] not in all_cells
                      for r in rows if r["attempts"])
        for r in self.pick(ids):
            why = None
            weight = len(r.get("cells") or [r["id"]])
            if r["status"] not in RUNNABLE:
                why = f"trạng thái {r['status']}"
            elif r["id"] in in_sheet:
                why = f"gen chung trong sheet {in_sheet[r['id']]}"
            elif r["attempts"] >= prod["max_attempts_per_asset"]:
                why = "hết số lần thử"
            elif r.get("cells") and any(self.row(c)["status"] != "pending" or self.row(c)["attempts"]
                                        for c in r["cells"]):
                why = "có ô trong sheet đã được xử lý riêng"
            elif blocks := self.row_blocks(r):
                why = "; ".join(blocks)
            elif blocks := self.ref_blocks(r):
                why = "reference: " + "; ".join(blocks)
            elif old := self.done_job(r["id"], self.job(r, fallback)["fingerprint"]):
                why = f"đã có kết quả đúng fingerprint ({old})"
            elif not r["attempts"] and not prod["pilot_approved"] and started + weight > prod["pilot_assets"]:
                why = "vượt số asset pilot, pilot_approved còn false"
            if why:
                skip.append((r["id"], why))
            else:
                run.append(r)
                started += 0 if r["attempts"] else weight
        return run, skip

    def prepare(self, ids=None, fallback=False):
        """Render job để xem hoặc chạy tay. Không gọi Codex."""
        self.need_valid()
        if fallback and not ids:
            raise Stop("--fallback phải kèm ID, không đổi model hàng loạt")
        if block := self.style_block():
            print("CHẶN ", block, "(job chỉ để xem trước)")
        ready = []
        for r in self.pick(ids, RUNNABLE):
            try:
                path = self.save_prepared(self.job(r, fallback))
                blocks = self.row_blocks(r) + self.ref_blocks(r)
                print("JOB  ", self.rel(path), "| CHẶN: " + "; ".join(blocks) if blocks else "")
                ready.append(r["id"])
            except Stop as e:
                print("BỎ   ", r["id"], "|", e)
        return ready

    def generate(self, execute=False, ids=None, limit=None, fallback=False):
        self.need_valid()
        if fallback and not ids:
            raise Stop("--fallback phải kèm ID, không đổi model hàng loạt")
        cap = self.cfg["production"]["max_generation_calls_per_run"]
        if limit is not None:
            if limit < 1:
                raise Stop("--limit phải từ 1")
            cap = min(cap, limit)  # chỉ hạ được trần, không nâng được
        block = self.style_block()
        run, skip = self.plan(ids, fallback)
        for id, why in skip:
            print("BỎ   ", id, "|", why)
        if block:
            print("CHẶN ", block)
        kind = "fallback" if fallback else "production"
        model, effort = self.cfg["models"][kind], self.cfg["models"][kind + "_reasoning"]
        print(f"{len(run)} asset chạy được, trần {cap} lượt gọi, model {model} ({effort})")
        for r in run[:cap]:
            print("GEN  ", r["id"])
        if not execute:
            print("DRY RUN: chưa gọi Codex. Thêm --execute để gen thật.")
            return 0
        if block:
            raise Stop(block)
        # Chỉ ghi trạng thái chặn khi chạy thật, dry-run không đổi dữ liệu
        self.update({id: {"status": "blocked_reference", "error": why} for id, why in skip
                     if why.startswith("reference: ")})
        if not run:
            return 0
        if self.cfg["execution_mode"] != "codex_exec":
            self.prepare([r["id"] for r in run[:cap]], fallback)
            print("Chế độ thủ công: chạy từng job trong Codex rồi dùng ingest --file. Chưa gọi Codex.")
            return 0
        if bad := self.backend.preflight([(model, effort)]):
            raise Stop("Codex chưa sẵn sàng:\n- " + "\n- ".join(bad))
        used = 0
        for r in run:
            if used >= cap:
                print("Chạm trần lượt gọi, dừng.")
                break
            calls, go_on = self.run_one(r, fallback)
            used += calls
            if not go_on:
                print("Dừng batch để người kiểm tra trước khi tốn thêm lượt.")
                break
        return used

    def run_one(self, row, fallback):
        # Reference có thể bị sửa trong lúc batch chạy, nên kiểm lại sát lúc gọi
        if blocks := self.ref_blocks(row):
            self.update({row["id"]: {"status": "blocked_reference", "error": "; ".join(blocks)}})
            return 0, False
        job, call = self.job(row, fallback), row["calls"] + 1
        name = f"{row['id']}-c{call}"
        log = self.out / "logs" / f"{name}.log"
        log.parent.mkdir(parents=True, exist_ok=True)
        job.update(call=call, log=self.rel(log), started_at=now())
        dump(self.root / "jobs/pending" / f"{name}.json", job)
        # Ghi trước khi gọi: bị ngắt thì dòng này nằm lại ở generating và không tự chạy lại
        self.update({row["id"]: {"status": "generating", "attempts": row["attempts"] + 1, "calls": call,
                                 "fingerprint": job["fingerprint"], "error": None, "output": None}})
        print("GỌI  ", name, job["model"], flush=True)
        code = self.backend.generate(job, log)
        found = self.backend.inspect(log)
        made = max(1, len(found["images"]), len(found["tool_calls"]))
        job = self.finish(row["id"], job, found, code, made)
        print("XONG ", name, job["status"], "| reference đã truyền:", job["references_passed"])
        return made, job["status"] == "review" and not found["quota"] and job["references_passed"] is not False

    def finish(self, id, job, found, code=None, made=1, source=None):
        """Chép ảnh về raw, ghi job hoàn tất rồi mới đổi trạng thái."""
        name = f"{id}-c{job['call']}"
        images = [Path(source)] if source else [Path(p) for p in found["images"]]
        raws, errors = [], []
        for n, image in enumerate(images, 1):
            data = image.read_bytes()
            raw = self.out / "raw" / (f"{name}.png" if len(images) == 1 else f"{name}-{n}.png")
            put(data, raw)
            raws.append(raw)
        if len(raws) == 1:
            errors = self.file_errors(id, raws[0])
        row = self.row(id)
        # Số lượt gọi thật có thể lớn hơn 1 nếu Codex gọi tool nhiều lần. Dò lại lượt cũ thì không cộng thêm
        change = {"calls": row["calls"] + made - 1, "error": None}
        if len(raws) == 1 and not errors:
            change.update(status="review", output={"raw": self.rel(raws[0]), "raw_sha256": sha(raws[0]),
                                                   "job": f"{name}.json"})
        elif not raws and found["quota"]:
            # Codex từ chối vì quota và không có ảnh nên không tính là một lần thử
            change.update(status="blocked_quota", attempts=row["attempts"] - 1, error=found["message"][-400:])
        else:
            why = "; ".join(errors) or (f"có {len(raws)} ảnh, chọn một bằng ingest --file" if raws
                                        else f"không có ảnh (exit {code}): {found['message'][-400:]}")
            change.update(status="failed", error=why)
        job = {k: v for k, v in job.items() if k != "reference_paths"}
        job.update(finished_at=now(), exit_code=code, thread_id=found["thread_id"], usage=found["usage"],
                   tool_calls=found["tool_calls"], calls_made=made, status=change["status"], error=change["error"],
                   images=[self.rel(p) for p in raws], raw=(change.get("output") or {}).get("raw"))
        if found["tool_calls"]:
            # Đối chiếu lệnh gọi thật, vì model điều phối có thể tự viết lại prompt hoặc bỏ reference
            sent = "\n".join(found["tool_calls"]).replace("\\\\", "/").replace("\\", "/")
            job["references_passed"] = all(self.inside(r["path"]).as_posix() in sent
                                           for r in self.refs() if r["id"] in job["reference_hashes"])
            if not job["references_passed"] and "num_last_images_to_include" in sent:
                job["references_passed"] = "unknown"  # truyền bằng ảnh đính kèm, không đối chiếu được từng file
        else:
            job["references_passed"] = "unknown"
        dump(self.root / "jobs/completed" / f"{name}.json", job)
        self.update({id: change})
        (self.root / "jobs/pending" / f"{name}.json").unlink(missing_ok=True)
        for suffix in (".json", ".prompt.txt"):
            (self.root / "jobs/pending" / id).with_suffix(suffix).unlink(missing_ok=True)
        return job

    def file_errors(self, id, path):
        try:
            with Image.open(path) as im:
                im.load()
                if im.format != "PNG":
                    return [f"không phải PNG ({im.format})"]
        except (OSError, SyntaxError, ValueError, Image.DecompressionBombError) as e:
            return [f"ảnh không mở được: {e}"]
        digest = sha(path)
        return [f"trùng ảnh với {r['id']}" for r in self.rows()
                if r["id"] != id and (r.get("output") or {}).get("raw_sha256") == digest]

    def ingest(self, id, file=None):
        """Nhập ảnh chạy tay, hoặc dò lại lượt bị ngắt, không gọi Codex."""
        self.need_valid()
        row = self.row(id)
        if file and not Path(file).is_file():
            raise Stop(f"Không có file {file}")
        empty = {"thread_id": None, "images": [], "quota": False, "message": "", "usage": "unknown", "tool_calls": []}
        if row["status"] in RUNNABLE:
            if not file:
                raise Stop("Cần --file cho job chạy tay")
            if id in self.sheet_of(self.rows()):
                raise Stop(f"{id} thuộc một sheet chưa cắt")
            path = self.root / "jobs/pending" / f"{id}.json"
            if not path.exists():
                raise Stop("Chưa có job, chạy prepare trước")
            job = json.loads(path.read_text("utf8"))
            kinds = [self.job(row, f)["fingerprint"] for f in (False, True)]
            if job["fingerprint"] not in kinds:
                raise Stop("Spec, style hoặc reference đã đổi sau khi prepare. Chạy prepare lại rồi gen lại")
            if blocks := [self.style_block()] * bool(self.style_block()) + self.row_blocks(row) + self.ref_blocks(row):
                raise Stop("Chưa được nhập: " + "; ".join(blocks))
            if row["attempts"] >= self.cfg["production"]["max_attempts_per_asset"]:
                raise Stop("Hết số lần thử")
            if errors := self.file_errors(id, file):
                raise Stop("; ".join(errors))
            job.update(call=row["calls"] + 1, log=None, started_at=None, manual=True)
            dump(self.root / "jobs/pending" / f"{id}-c{job['call']}.json", job)
            self.update({id: {"status": "generating", "attempts": row["attempts"] + 1, "calls": row["calls"] + 1,
                              "fingerprint": job["fingerprint"]}})
            self.finish(id, job, empty, source=file)
        elif row["status"] in ("generating", "failed"):
            jobs = [p for d in ("pending", "completed") for p in (self.root / "jobs" / d).glob(f"{id}-c*.json")]
            jobs = sorted((json.loads(p.read_text("utf8")) for p in jobs), key=lambda j: j["call"])
            if not jobs or jobs[-1]["fingerprint"] != row.get("fingerprint"):
                raise Stop("Không có bản ghi của lượt gọi này, kiểm tay rồi dùng reset")
            job = jobs[-1]
            recorded = job.get("finished_at") is not None
            found = self.backend.inspect(self.inside(job["log"])) if job.get("log") else empty
            if not file and len(found["images"]) != 1:
                raise Stop(f"Dò được {len(found['images'])} ảnh cho thread {found['thread_id']}. "
                           "Chọn bằng --file, hoặc xác nhận không có ảnh rồi reset:\n" + "\n".join(found["images"]))
            if file and (errors := self.file_errors(id, file)):
                raise Stop("; ".join(errors))
            made = 1 if recorded else max(1, len(found["images"]), len(found["tool_calls"]))
            self.finish(id, job, found, job.get("exit_code", "interrupted"), made, source=file)
        else:
            raise Stop(f"{id} đang {row['status']}, không nhập đè")
        print(id, self.row(id)["status"], self.row(id).get("error") or "")

    def process(self, ids=None):
        self.need_valid()
        for r in self.pick(ids, {"review"}):
            if r.get("cells"):
                print("BỎ   ", r["id"], "| là sheet, dùng split")
                continue
            spec, raw = self.spec(r), self.inside(r["output"]["raw"])
            if any(spec.get(k) is None for k in ("size", "padding", "pivot")):
                print("BỎ   ", r["id"], "| spec nhóm còn TBD")
                continue
            if not raw.is_file() or sha(raw) != r["output"]["raw_sha256"]:
                raise Stop(f"{r['id']}: file raw bị mất hoặc đã đổi")
            with Image.open(raw) as im:
                image = im.convert("RGBA")
            result, qa, pivot = self.fit(image, spec, r["transparent"])
            output = {k: v for k, v in r["output"].items() if k in ("raw", "raw_sha256", "job", "sheet")}
            if result:
                path = self.out / "review" / f"{r['id']}.png"
                path.parent.mkdir(parents=True, exist_ok=True)
                tmp = path.with_name(path.name + ".tmp")
                result.save(tmp, "PNG")
                os.replace(tmp, path)
                output.update(processed=self.rel(path), processed_sha256=sha(path),
                              meta={"id": r["id"], "size": list(result.size), "pivot": pivot})
            output["qa"] = qa
            self.update({r["id"]: {"output": output}})
            print("XỬ LÝ", r["id"], " ".join(f"{k}={v}" for k, v in qa.items()))

    @staticmethod
    def fit(image, spec, transparent):
        """Crop theo alpha, thu nhỏ vào khung trừ padding. Không bao giờ phóng to. Trả về (ảnh, qa, pivot)."""
        (W, H), pad, (px, py) = spec["size"], spec["padding"], spec["pivot"]
        if not transparent:
            same = abs(image.width / image.height - W / H) <= 0.01 * W / H
            big = image.width >= W and image.height >= H
            qa = {"aspect": "pass" if same else "fail", "resolution": "pass" if big else "fail"}
            return (image.convert("RGB").resize((W, H), Image.LANCZOS) if same and big else None), qa, [px, py]
        alpha = alpha_of(image)
        box = alpha.getbbox()
        if not box or not has_alpha(image):
            return None, {"alpha": "fail"}, None
        edge = box[0] == 0 or box[1] == 0 or box[2] == image.width or box[3] == image.height
        crop = image.crop(box)
        scale = min((W - 2 * pad) / crop.width, (H - 2 * pad) / crop.height)
        qa = {"alpha": "pass", "edge": "fail" if edge else "pass", "resolution": "fail" if scale > 1 else "pass"}
        scale = min(scale, 1)
        w, h = max(1, round(crop.width * scale)), max(1, round(crop.height * scale))
        crop = crop.resize((w, h), Image.LANCZOS)
        x, y = pad + round((W - 2 * pad - w) * px), pad + round((H - 2 * pad - h) * (1 - py))
        canvas = Image.new("RGBA", (W, H))
        canvas.paste(crop, (x, y))
        # Pivot cấu hình tính trên hình đã crop, metadata đổi sang toàn khung cho Unity
        return canvas, qa, [round((x + w * px) / W, 4), round(1 - (y + h * (1 - py)) / H, 4)]

    def review(self, ids=None):
        """Contact sheet và báo cáo từ file thật. Không tự chấm phần nhìn."""
        self.need_valid()
        rows = self.pick(ids, {"review"})
        if not rows:
            raise Stop("Không có asset nào ở trạng thái review")
        index = {r["id"]: r for r in self.refs()}
        ref_ids = list(dict.fromkeys(i for r in rows for i in r["reference_ids"]))
        tiles = [("REF " + i, self.inside(index[i]["path"])) for i in ref_ids]
        tiles += [(r["id"], self.inside(r["output"].get("processed") or r["output"]["raw"])) for r in rows]
        cell, cols = 320, 4
        bg = ImageColor.getrgb(self.cfg["output"]["review_background"])
        sheet = Image.new("RGB", (cols * cell, (len(tiles) + cols - 1) // cols * (cell + 20)), bg)
        draw = ImageDraw.Draw(sheet)
        for n, (label, path) in enumerate(tiles):
            x, y = n % cols * cell, n // cols * (cell + 20)
            with Image.open(path) as im:
                image = im.convert("RGBA")
            big = image.copy()
            big.thumbnail((cell - 10, cell - 10), Image.LANCZOS)
            sheet.paste(big, (x + 5, y + 5), big)
            draw.text((x + 5, y + cell + 3), label, fill="white")
        stamp = datetime.now().strftime("%Y%m%d-%H%M%S")
        base = self.root / "reports" / f"review-{stamp}"
        base.parent.mkdir(exist_ok=True)
        sheet.save(base.with_suffix(".png"))
        # Trang cỡ thật: mỗi ảnh đã process giữ nguyên pixel, không thu phóng
        real = [(r["id"], self.inside(r["output"]["processed"])) for r in rows if r["output"].get("processed")]
        if real:
            sizes = [r["output"]["meta"]["size"] for r in rows if r["output"].get("processed")]
            actual = Image.new("RGB", (max(s[0] for s in sizes) + 20, sum(s[1] + 30 for s in sizes)), bg)
            draw, y = ImageDraw.Draw(actual), 0
            for (label, path), size in zip(real, sizes):
                with Image.open(path) as im:
                    image = im.convert("RGBA")
                actual.paste(image, (10, y + 5), image)
                draw.text((10, y + size[1] + 10), label, fill="white")
                y += size[1] + 30
            actual.save(f"{base}-co-that.png")
        lines = [f"# Review {stamp}", "", f"Ảnh so với reference: `{base.name}.png`."
                 + (f" Cỡ thật 1:1: `{base.name}-co-that.png`." if real else " Chưa asset nào qua process."), "",
                 "Phần nhìn để `needs_review` tới khi người chấm bằng `approve` hoặc `reject`.", "",
                 "| Asset | Kỹ thuật | Reference đã truyền | " + " | ".join(VISUAL) + " |",
                 "|---" * (3 + len(VISUAL)) + "|"]
        for r in rows:
            tech = " ".join(f"{k}:{v}" for k, v in r["output"].get("qa", {}).items()) or "chưa process"
            job = self.root / "jobs/completed" / r["output"]["job"]
            passed = json.loads(job.read_text("utf8"))["references_passed"] if job.exists() else "unknown"
            lines.append(f"| {r['id']} | {tech} | {passed} | " + " | ".join(["needs_review"] * len(VISUAL)) + " |")
        write(base.with_suffix(".md"), "\n".join(lines) + "\n")
        print("Báo cáo:", self.rel(base.with_suffix(".md")))
        return base

    def approve(self, id, by):
        self.need_valid()
        row = self.row(id)
        output = row.get("output") or {}
        if row["status"] != "review" or row.get("cells"):
            raise Stop("Chỉ duyệt được asset ở trạng thái review. Sheet thì dùng split")
        if not by.strip():
            raise Stop("Cần tên người duyệt")
        if not output.get("processed") or any(v != "pass" for v in output["qa"].values()):
            raise Stop("Chưa process hoặc QA kỹ thuật chưa đạt")
        if sha(self.inside(output["processed"])) != output["processed_sha256"]:
            raise Stop("File đã process bị đổi, chạy process lại")
        self.update({id: {"status": "approved", "approved_by": by, "approved_at": now(),
                          "visual": dict.fromkeys(VISUAL, "pass"),
                          "first_pass": row.get("first_pass", row["attempts"] == 1)}})

    def reject(self, id, reason, fail=()):
        self.need_valid()
        row = self.row(id)
        if row["status"] != "review":
            raise Stop("Chỉ loại được asset ở trạng thái review")
        if bad := set(fail) - set(VISUAL):
            raise Stop("Tiêu chí không có: " + ", ".join(bad))
        raw = self.inside(row["output"]["raw"])
        put(raw.read_bytes(), self.out / "rejected" / raw.name)
        path = self.root / "jobs/completed" / row["output"]["job"]
        if row["output"].get("sheet") is None:
            dump(path, {**json.loads(path.read_text("utf8")), "rejected": reason})
        change = {"status": "rejected", "error": reason, "first_pass": False,
                  "visual": {k: "fail" if k in fail else "needs_review" for k in VISUAL}}
        self.update({id: change, **{c: {"first_pass": False} for c in row.get("cells") or []}})

    def reset(self, id, reason):
        """Người xác nhận được gen lại. Số lần thử giữ nguyên nên vẫn bị chặn bởi trần."""
        self.need_valid()
        if self.row(id)["status"] not in ("generating", "failed", "rejected"):
            raise Stop("Chỉ reset được generating, failed hoặc rejected")
        self.update({id: {"status": "pending", "output": None, "error": f"reset: {reason}"}})

    def split(self, id, by):
        """Cắt sheet theo lưới sau khi người đã xác nhận thứ tự ô đúng với cells."""
        self.need_valid()
        row = self.row(id)
        if not row.get("cells") or row["status"] != "review" or not by.strip():
            raise Stop("Cần một sheet ở trạng thái review và tên người đã kiểm thứ tự ô")
        cells = [self.row(c) for c in row["cells"]]
        if any(c["status"] != "pending" or c["attempts"] for c in cells):
            raise Stop("Có ô đã được xử lý trước đó")
        raw = self.inside(row["output"]["raw"])
        if sha(raw) != row["output"]["raw_sha256"]:
            raise Stop("File raw của sheet đã đổi")
        with Image.open(raw) as im:
            image = im.convert("RGBA")
        if not has_alpha(image):
            raise Stop("Sheet không có alpha thật, không cắt")
        (cols, lines), alpha = row["grid"], alpha_of(image)
        xs = [round(image.width * n / cols) for n in range(cols + 1)]
        ys = [round(image.height * n / lines) for n in range(lines + 1)]
        strips = [(x - 2, 0, x + 2, image.height) for x in xs[1:-1]] + [(0, y - 2, image.width, y + 2) for y in ys[1:-1]]
        if any(alpha.crop(s).getbbox() for s in strips):
            raise Stop("Có hình chạm đường cắt, không cắt để khỏi mất nét. Dùng reject")
        boxes = [(xs[c], ys[l], xs[c + 1], ys[l + 1]) for l in range(lines) for c in range(cols)]
        if any(not alpha.crop(b).getbbox() for b in boxes):
            raise Stop("Có ô trống, số ô không khớp. Dùng reject")
        changes = {}
        for cell, box in zip(cells, boxes):
            tmp = self.out / "raw" / "_split.tmp"
            image.crop(box).save(tmp, "PNG")
            data = tmp.read_bytes()
            tmp.unlink()
            path = self.out / "raw" / f"{cell['id']}-from-{raw.name}"
            put(data, path)
            changes[cell["id"]] = {
                "status": "review", "attempts": row["attempts"], "fingerprint": row["fingerprint"],
                "reference_ids": row["reference_ids"], "error": None,
                "output": {"raw": self.rel(path), "raw_sha256": sha(path), "job": row["output"]["job"], "sheet": id}}
        self.update({**changes, id: {"status": "approved", "approved_by": by, "approved_at": now(),
                                     "note": "đã cắt, không export sheet"}})

    def approve_ref(self, id, by):
        """Người duyệt reference: chép bản gốc vào references/master và khóa hash."""
        refs = self.refs()
        ref = next((r for r in refs if r["id"] == id), None)
        if not ref or ref["status"] != "proposed" or not by.strip():
            raise Stop("Cần một reference đang proposed và tên người duyệt")
        if not re.fullmatch(r"[a-z0-9_]+", id):
            raise Stop("reference id không hợp lệ")
        source = self.inside(ref["path"])
        if sha(source) != ref["sha256"]:
            raise Stop("Ảnh đã đổi so với hash đã đề xuất, xem lại rồi sửa sha256")
        with Image.open(source) as im:
            im.verify()
        master = self.root / "references/master" / f"{id}{source.suffix.lower()}"
        put(source.read_bytes(), master)
        ref.update(source_path=ref["path"], path=self.rel(master), status="approved", approved_by=by, approved_at=now())
        dump(self.ref_file, refs)

    def export(self, ids=None):
        self.need_valid()
        target = self.cfg["output"]["engine_asset_directory"]
        if not target or not Path(target).is_absolute() or not Path(target).is_dir():
            raise Stop("engine_asset_directory phải là đường dẫn tuyệt đối tới thư mục đã có")
        rows = [r for r in self.pick(ids) if not r.get("cells")]
        if ids and (wrong := [r["id"] for r in rows if r["status"] != "approved"]):
            raise Stop("Chưa approved hoặc đã export: " + ", ".join(wrong))
        done = []
        for r in (r for r in rows if r["status"] == "approved"):
            out, folder = r["output"], Path(target) / r["category"]
            source = self.inside(out["processed"])
            if sha(source) != out["processed_sha256"]:
                raise Stop(f"{r['id']}: file khác bản đã duyệt")
            meta = (json.dumps(out["meta"], ensure_ascii=False, indent=2) + "\n").encode("utf8")
            files = [(source.read_bytes(), folder / f"{r['id']}.png"), (meta, folder / f"{r['id']}.json")]
            for data, dest in files:  # kiểm cả hai trước khi ghi file nào
                if dest.exists() and dest.read_bytes() != data:
                    raise Stop(f"{dest} đã có với nội dung khác, không ghi đè")
            for data, dest in files:
                put(data, dest)
            self.update({r["id"]: {"status": "exported", "exported_at": now()}})
            done.append(r["id"])
        print("Đã export:", ", ".join(done) or "không có asset approved")
        return done

    def status(self):
        rows = self.rows()
        for s in sorted(STATUSES):
            print(f"{s:18}{sum(r['status'] == s for r in rows)}")
        assets = [r for r in rows if not r.get("cells")]
        judged = [r for r in assets if "first_pass" in r]
        ok, calls = sum(r["first_pass"] for r in judged), sum(r["calls"] for r in rows)
        accepted = sum(r["status"] in ("approved", "exported") for r in assets)
        print(f"{'generation calls':18}{calls}")
        print(f"{'first-pass':18}" + (f"{ok}/{len(judged)} = {ok / len(judged):.0%}" if judged else "chưa có dữ liệu"))
        print(f"{'đạt mỗi lượt gọi':18}" + (f"{accepted / calls:.2f}" if calls else "chưa có dữ liệu"))
        print(f"{'quota Codex':18}unknown")
        for r in rows:
            if r["status"] in ("generating", "failed", "blocked_quota", "blocked_reference"):
                print("XEM  ", r["id"], r["status"], "|", r.get("error") or "bị ngắt, chạy ingest để dò lại ảnh")


def main(argv=None):
    sys.stdout.reconfigure(encoding="utf8")
    p = argparse.ArgumentParser(description="Pipeline gen asset The Novent")
    sub = p.add_subparsers(dest="cmd", required=True)

    def cmd(name, text, ids=None):
        c = sub.add_parser(name, help=text, description=text)
        if ids:
            c.add_argument("ids" if ids == "*" else "id", **({"nargs": "*"} if ids == "*" else {}))
        return c

    cmd("validate", "Kiểm schema, reference, cấu hình, điều kiện gen")
    cmd("status", "Thống kê")
    cmd("prepare", "Render prompt và job, không gọi Codex", "*").add_argument("--fallback", action="store_true")
    c = cmd("generate", "Mặc định dry-run", "*")
    c.add_argument("--execute", action="store_true", help="gọi Codex thật, tốn quota")
    c.add_argument("--limit", type=int, help="hạ trần lượt gọi của lần chạy này")
    c.add_argument("--fallback", action="store_true", help="dùng model fallback, bắt buộc kèm ID")
    cmd("ingest", "Nhập ảnh chạy tay hoặc dò lại lượt bị ngắt", "1").add_argument("--file")
    cmd("process", "Crop, padding, resize, kiểm alpha", "*")
    cmd("review", "Contact sheet và báo cáo QA", "*")
    cmd("approve", "Người duyệt asset", "1").add_argument("--by", required=True)
    c = cmd("reject", "Người loại asset", "1")
    c.add_argument("--reason", required=True)
    c.add_argument("--fail", nargs="*", default=[], choices=VISUAL)
    cmd("reset", "Cho phép gen lại asset lỗi hoặc bị loại", "1").add_argument("--reason", required=True)
    cmd("split", "Cắt sheet sau khi người kiểm thứ tự ô", "1").add_argument("--by", required=True)
    cmd("approve-ref", "Người duyệt reference", "1").add_argument("--by", required=True)
    cmd("export", "Xuất asset đã approved", "*")

    args = vars(p.parse_args(argv))
    name = args.pop("cmd").replace("-", "_")
    try:
        pipe = Pipeline(Path(__file__).resolve().parents[1])
        if name in ("validate", "status"):
            return 0 if getattr(pipe, name)() is not False else 1
        with pipe.lock():
            getattr(pipe, name)(**args)
        return 0
    except (Stop, RuntimeError, OSError, ValueError, yaml.YAMLError) as e:
        print("DỪNG:", e, file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.stderr.reconfigure(encoding="utf8")
    sys.exit(main())
