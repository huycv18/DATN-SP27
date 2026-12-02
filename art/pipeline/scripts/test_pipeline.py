"""Unit test. Chạy: python art/pipeline/scripts/test_pipeline.py

Backend ở đây là giả (FakeBackend, ảnh hình khối đơn giản làm fixture). Test KHÔNG gọi Codex
và KHÔNG chứng minh ImageGen thật chạy được.
"""
import contextlib
import io
import json
import shutil
import tempfile
import unittest
from pathlib import Path
from unittest import mock

import yaml
from PIL import Image, ImageDraw

import codex_adapter
import pipeline
from pipeline import Pipeline, Stop

SRC = Path(__file__).resolve().parents[1]
TID = "01a23297-a2ee-7870-b059-22dfce81e081"


def picture(path, color="red", size=(400, 400), box=(100, 50, 300, 350), mode="RGBA"):
    image = Image.new(mode, size, (0, 0, 0, 0) if mode == "RGBA" else "navy")
    ImageDraw.Draw(image).rectangle(box, fill=color)
    path.parent.mkdir(parents=True, exist_ok=True)
    image.save(path)
    return path


class FakeBackend:
    wrap = staticmethod(codex_adapter.wrap)

    def __init__(self, results=()):
        self.results, self.calls = list(results), []

    def preflight(self, models):
        return []

    def generate(self, job, log):
        self.calls.append(job)
        result = self.results.pop(0) if self.results else {}
        if isinstance(result, BaseException):
            raise result
        self.last = result
        return 0

    def inspect(self, log):
        return {"thread_id": TID, "images": [], "quota": False, "message": "", "usage": "unknown",
                "tool_calls": [], **getattr(self, "last", {})}


class Base(unittest.TestCase):
    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp()).resolve()
        self.addCleanup(shutil.rmtree, self.tmp, ignore_errors=True)
        self.root = self.tmp / "art/pipeline"
        shutil.copytree(SRC / "templates", self.root / "templates")
        self.cfg = yaml.safe_load((SRC / "config.yaml").read_text("utf8"))
        self.cfg["output"]["specs_by_category"]["icon"] = {"size": [100, 100], "padding": 10, "pivot": [0.5, 0]}
        self.bible = yaml.safe_load((SRC / "art-bible.md").read_text("utf8").split("---", 2)[1])
        self.bible.update(status="approved", approved_by="test", approved_at="test")
        self.bible["prompt"]["scale_rules"] = "fixture scale"
        # Test không phụ thuộc vào style_version hay trạng thái duyệt thật của repo
        self.cfg["style_version"] = self.bible["style_version"] = "test-v1"
        self.cfg["production"].update(pilot_approved=False, pilot_assets=10, max_attempts_per_asset=2,
                                      max_generation_calls_per_run=10)
        self.cfg["execution_mode"] = "codex_exec"
        ref = picture(self.tmp / "ref.png", "blue")
        (self.root / "references").mkdir()
        self.refs = [{"id": "ref_a", "category": "icon", "path": "ref.png", "style_version": "test-v1",
                      "sha256": pipeline.sha(ref), "status": "approved", "approved_by": "test"}]
        self.backend = FakeBackend()
        out = io.StringIO()
        ctx = contextlib.redirect_stdout(out)
        ctx.__enter__()
        self.addCleanup(ctx.__exit__, None, None, None)
        self.out = out

    def asset(self, id, **extra):
        return {"id": id, "category": "icon", "subject": f"subject {id}", "variant": "plain",
                "style_version": "test-v1", "reference_ids": ["ref_a"], "target_size": None, "transparent": True,
                "status": "pending", "attempts": 0, "calls": 0, "output": None, **extra}

    def pipe(self, *rows):
        (self.root / "config.yaml").write_text(yaml.safe_dump(self.cfg), "utf8")
        (self.root / "art-bible.md").write_text("---\n" + yaml.safe_dump(self.bible) + "---\n", "utf8")
        (self.root / "references/reference-index.json").write_text(json.dumps(self.refs), "utf8")
        p = Pipeline(self.root, self.backend)
        if rows:
            p.manifest.parent.mkdir(exist_ok=True)
            p.manifest.write_text("".join(json.dumps(r) + "\n" for r in rows), "utf8")
        return p

    def image(self, name, color="red", **kw):
        return {"images": [str(picture(self.tmp / "codex" / name, color, **kw))]}

    def reviewed(self, id="a"):
        self.backend.results = [self.image(f"{id}.png")]
        p = self.pipe(self.asset(id))
        p.generate(execute=True)
        p.process()
        return p


class PromptTest(Base):
    def test_render_rejects_missing_tbd_and_nested(self):
        self.assertEqual(pipeline.render("{{x}} b", {"x": "a"}), "a b")
        for bad in ({}, {"x": None}, {"x": " "}, {"x": "TBD"}, {"x": "{{y}}"}):
            with self.assertRaises(Stop):
                pipeline.render("{{x}}", bad)
        with self.assertRaises(Stop):
            pipeline.render("{{ x }}", {"x": "a"})

    def test_prompt_is_complete_and_row_cannot_override_style(self):
        p = self.pipe(self.asset("a", palette="neon pink", orientation="front"))
        text = p.prompt(p.row("a"))
        self.assertNotIn("{{", text)
        self.assertNotIn("neon pink", text)
        self.assertIn("Pose or orientation: front.", text)
        self.assertIn("Image 1 = ref_a", text)

    def test_wrap_passes_real_reference_paths_and_alpha(self):
        text = codex_adapter.wrap("P", ["D:\\x\\ref.png"], True)
        self.assertIn('referenced_image_paths to exactly: ["D:/x/ref.png"]', text)
        self.assertIn("transparent_background to true", text)


class FingerprintTest(Base):
    def test_changes_with_every_input(self):
        base = self.pipe(self.asset("a"))
        first = base.job(base.row("a"))["fingerprint"]
        self.assertEqual(first, base.job(base.row("a"))["fingerprint"])
        self.assertNotEqual(first, base.job(base.row("a"), fallback=True)["fingerprint"])
        for change in ({"variant": "x"}, {"transparent": False}, {"target_size": [64, 64]}):
            self.assertNotEqual(first, base.job({**base.row("a"), **change})["fingerprint"])
        self.refs[0]["sha256"] = "0" * 64
        p = self.pipe()
        self.assertNotEqual(first, p.job(p.row("a"))["fingerprint"])
        self.refs[0]["sha256"] = pipeline.sha(self.tmp / "ref.png")
        self.bible["prompt"]["palette"] = "other"
        p = self.pipe()
        self.assertNotEqual(first, p.job(p.row("a"))["fingerprint"])


class GateTest(Base):
    def test_dry_run_changes_nothing(self):
        p = self.pipe(self.asset("a"), self.asset("b", reference_ids=[]))
        before = p.manifest.read_bytes()
        p.generate()
        self.assertEqual((self.backend.calls, p.manifest.read_bytes()), ([], before))
        self.assertFalse((self.root / "jobs").exists())

    def test_draft_style_blocks_execute(self):
        self.bible["status"] = "draft"
        p = self.pipe(self.asset("a"))
        with self.assertRaises(Stop):
            p.generate(execute=True)
        self.assertEqual(self.backend.calls, [])

    def test_changed_or_unapproved_reference_blocks(self):
        for change in ({"sha256": "0" * 64}, {"status": "proposed"}, {"approved_by": None}, {"style_version": "old"}):
            with self.subTest(change):
                good = dict(self.refs[0])
                self.refs[0].update(change)
                p = self.pipe(self.asset("a"))
                p.generate(execute=True)
                self.assertEqual((self.backend.calls, p.row("a")["status"]), ([], "blocked_reference"))
                self.refs[0] = good
        # Sửa xong reference thì dòng bị chặn chạy tiếp được
        self.backend.results = [self.image("a.png")]
        p = self.pipe()
        p.generate(execute=True)
        self.assertEqual(p.row("a")["status"], "review")

    def test_tbd_spec_and_old_style_are_skipped(self):
        p = self.pipe(self.asset("a", category="prop"), self.asset("b", style_version="old"))
        run, skip = p.plan(None, False)
        self.assertEqual((run, len(skip)), ([], 2))

    def test_skips_finished_statuses(self):
        rows = [self.asset(s, status=s) for s in sorted(pipeline.STATUSES - pipeline.RUNNABLE)]
        p = self.pipe(*rows)
        before = p.manifest.read_bytes()
        p.generate(execute=True)
        self.assertEqual((self.backend.calls, p.manifest.read_bytes()), ([], before))

    def test_manual_mode_never_calls_codex(self):
        self.cfg["execution_mode"] = "manual_until_verified"
        p = self.pipe(self.asset("a"))
        p.generate(execute=True)
        self.assertEqual(self.backend.calls, [])
        self.assertTrue((self.root / "jobs/pending/a.prompt.txt").exists())

    def test_locked_settings_and_paths(self):
        self.cfg["production"]["max_concurrency"] = 4
        with self.assertRaises(Stop):
            self.pipe(self.asset("a")).generate()
        with self.assertRaises(Stop):
            self.pipe().inside("../../outside.png")

    def test_fallback_needs_ids(self):
        with self.assertRaises(Stop):
            self.pipe(self.asset("a")).generate(fallback=True)

    def test_real_repo_data_is_structurally_valid(self):
        self.assertEqual(Pipeline(SRC).errors(), [])


class GenerateTest(Base):
    def test_cap_and_limit_cannot_raise_cap(self):
        self.cfg["production"]["max_generation_calls_per_run"] = 2
        self.backend.results = [self.image(f"{n}.png", c) for n, c in enumerate(["red", "green", "blue"])]
        p = self.pipe(*[self.asset(i) for i in "abc"])
        p.generate(execute=True, limit=99)
        self.assertEqual(len(self.backend.calls), 2)
        self.assertEqual(p.row("c")["status"], "pending")

    def test_extra_tool_calls_count_against_cap(self):
        self.cfg["production"]["max_generation_calls_per_run"] = 2
        ref = (self.tmp / "ref.png").as_posix()
        self.backend.results = [{**self.image("a.png"), "tool_calls": [f'imagegen("{ref}")'] * 2}]
        p = self.pipe(self.asset("a"), self.asset("b"))
        p.generate(execute=True)
        self.assertEqual((len(self.backend.calls), p.row("a")["calls"]), (1, 2))

    def test_pilot_gate(self):
        self.cfg["production"]["pilot_assets"] = 1
        p = self.pipe(self.asset("a"), self.asset("b"))
        self.assertEqual([r["id"] for r in p.plan(None, False)[0]], ["a"])
        self.cfg["production"]["pilot_approved"] = True
        self.assertEqual(len(self.pipe().plan(None, False)[0]), 2)

    def test_quota_stops_batch_refunds_attempt_and_resumes(self):
        self.backend.results = [{"quota": True, "message": "out of credits"}]
        p = self.pipe(self.asset("a"), self.asset("b"))
        p.generate(execute=True)
        a = p.row("a")
        self.assertEqual((len(self.backend.calls), a["status"], a["attempts"], a["calls"]), (1, "blocked_quota", 0, 1))
        self.assertEqual(p.row("b")["status"], "pending")
        self.backend.results = [self.image("a.png"), self.image("b.png", "green")]
        p.generate(execute=True)
        self.assertEqual((p.row("a")["status"], p.row("b")["status"]), ("review", "review"))
        self.assertEqual(len(list((self.root / "jobs/completed").glob("a-c*.json"))), 2)

    def test_quota_after_image_keeps_image_and_stops(self):
        self.backend.results = [{**self.image("a.png"), "quota": True}]
        p = self.pipe(self.asset("a"), self.asset("b"))
        p.generate(execute=True)
        self.assertEqual((p.row("a")["status"], len(self.backend.calls)), ("review", 1))

    def test_interrupted_job_is_not_retried_but_recoverable(self):
        self.backend.results = [KeyboardInterrupt()]
        p = self.pipe(self.asset("a"))
        with self.assertRaises(KeyboardInterrupt):
            p.generate(execute=True)
        self.assertEqual((p.row("a")["status"], p.row("a")["attempts"]), ("generating", 1))
        p.generate(execute=True)
        self.assertEqual(len(self.backend.calls), 1)
        with self.assertRaises(Stop):  # chưa dò được ảnh thì giữ nguyên
            p.ingest("a")
        self.backend.last = self.image("late.png")
        p.ingest("a")
        a = p.row("a")
        self.assertEqual((a["status"], a["attempts"], a["calls"]), ("review", 1, 1))

    def test_failure_stops_batch_and_attempt_cap_holds(self):
        self.backend.results = [{}, {}]
        p = self.pipe(self.asset("a"), self.asset("b"))
        for n in (1, 2):
            p.generate(execute=True, ids=["a"])
            self.assertEqual((p.row("a")["status"], len(self.backend.calls)), ("failed", n))
            p.reset("a", "thử lại")
        p.generate(execute=True, ids=["a"])
        self.assertEqual(len(self.backend.calls), 2)

    def test_many_images_need_human_choice(self):
        one, two = self.image("1.png"), self.image("2.png", "green")
        self.backend.results = [{"images": one["images"] + two["images"]}]
        p = self.pipe(self.asset("a"))
        p.generate(execute=True)
        self.assertEqual((p.row("a")["status"], p.row("a")["calls"]), ("failed", 2))
        p.ingest("a", two["images"][0])
        self.assertEqual((p.row("a")["status"], p.row("a")["calls"]), ("review", 2))

    def test_missing_reference_in_tool_call_stops_batch(self):
        self.backend.results = [{**self.image("a.png"), "tool_calls": ["imagegen({prompt})"]}]
        p = self.pipe(self.asset("a"), self.asset("b"))
        p.generate(execute=True)
        job = json.loads((self.root / "jobs/completed/a-c1.json").read_text("utf8"))
        self.assertEqual((job["references_passed"], len(self.backend.calls)), (False, 1))

    def test_windows_path_in_tool_call_is_recognised(self):
        path = str(self.tmp / "ref.png").replace("\\", "\\\\")
        self.backend.results = [{**self.image("a.png"), "tool_calls": [f'imagegen({{paths:["{path}"]}})']}]
        self.pipe(self.asset("a")).generate(execute=True)
        job = json.loads((self.root / "jobs/completed/a-c1.json").read_text("utf8"))
        self.assertIs(job["references_passed"], True)

    def test_same_fingerprint_is_not_regenerated(self):
        p = self.reviewed()
        p.update({"a": {"status": "pending"}})
        self.assertIn("fingerprint", p.plan(None, False)[1][0][1])
        p.update({"a": {"status": "review"}})
        p.reject("a", "sai màu", ["palette"])
        p.reset("a", "gen lại")
        self.assertEqual(len(p.plan(None, False)[0]), 1)

    def test_duplicate_and_corrupt_images_fail(self):
        same = self.image("same.png")
        self.backend.results = [same, same]
        p = self.pipe(self.asset("a"), self.asset("b"))
        p.generate(execute=True)
        self.assertEqual((p.row("a")["status"], p.row("b")["status"]), ("review", "failed"))
        broken = self.tmp / "broken.png"
        broken.write_bytes(b"not a png")
        self.assertTrue(p.file_errors("c", broken))

    def test_manifest_edits_during_run_survive(self):
        p = self.pipe(self.asset("a"), self.asset("b"))

        def edit(job, log):
            p.update({"b": {"variant": "edited"}})
            self.backend.last = self.image("a.png")
            return 0
        self.backend.generate = edit
        p.generate(execute=True, ids=["a"])
        self.assertEqual((p.row("a")["status"], p.row("b")["variant"]), ("review", "edited"))

    def test_lock_blocks_second_run(self):
        p = self.pipe(self.asset("a"))
        with p.lock():
            with self.assertRaises(Stop), p.lock():
                pass
        with p.lock():
            pass


class IngestTest(Base):
    def test_manual_ingest_needs_current_prepared_job(self):
        shot = self.image("a.png")["images"][0]
        p = self.pipe(self.asset("a"))
        with self.assertRaises(Stop):
            p.ingest("a", shot)
        p.prepare(["a"])
        p.update({"a": {"variant": "changed"}})
        with self.assertRaises(Stop):
            p.ingest("a", shot)
        p.prepare(["a"])
        p.ingest("a", shot)
        a = p.row("a")
        self.assertEqual((a["status"], a["attempts"], a["calls"]), ("review", 1, 1))
        with self.assertRaises(Stop):
            p.ingest("a", shot)


class ProcessTest(Base):
    SPEC = {"size": [100, 100], "padding": 10, "pivot": [0.5, 0]}

    def test_crop_padding_pivot(self):
        image = Image.open(picture(self.tmp / "x.png", box=(100, 40, 259, 359)))
        result, qa, pivot = Pipeline.fit(image, self.SPEC, True)
        self.assertEqual(set(qa.values()), {"pass"})
        self.assertEqual((result.size, result.getbbox()[1], result.getbbox()[3]), ((100, 100), 10, 90))
        self.assertEqual(pivot, [0.5, 0.1])

    def test_soft_alpha_detail_is_kept(self):
        image = Image.new("RGBA", (200, 200))
        ImageDraw.Draw(image).rectangle((80, 80, 120, 120), fill="red")
        image.putpixel((40, 100), (255, 255, 255, 1))
        result, _, _ = Pipeline.fit(image, {"size": [81, 81], "padding": 0, "pivot": [0, 0]}, True)
        # Chấm alpha 1/255 ở x=40 vẫn nằm trong vùng crop, nên thân bắt đầu ở 80 - 40 = 40
        self.assertEqual((result.getpixel((0, 60))[3], result.getpixel((39, 60))[3], result.getpixel((40, 60))[3]), (1, 0, 255))

    def test_missing_alpha_edge_and_low_resolution(self):
        opaque = Image.open(picture(self.tmp / "o.png", mode="RGB"))
        self.assertEqual(Pipeline.fit(opaque, self.SPEC, True)[1], {"alpha": "fail"})
        self.assertIsNone(Pipeline.fit(Image.new("RGBA", (50, 50)), self.SPEC, True)[0])
        edge = Image.open(picture(self.tmp / "e.png", box=(0, 50, 300, 350)))
        self.assertEqual(Pipeline.fit(edge, self.SPEC, True)[1]["edge"], "fail")
        small = Image.open(picture(self.tmp / "s.png", box=(100, 100, 109, 109)))
        result, qa, _ = Pipeline.fit(small, self.SPEC, True)
        left, top, right, bottom = result.getbbox()
        self.assertEqual((qa["resolution"], right - left, bottom - top), ("fail", 10, 10))

    def test_opaque_needs_matching_aspect(self):
        wide = Image.new("RGB", (400, 200))
        self.assertIsNone(Pipeline.fit(wide, self.SPEC, False)[0])
        self.assertEqual(Pipeline.fit(Image.new("RGB", (400, 400)), self.SPEC, False)[0].size, (100, 100))

    def test_raw_is_preserved_and_checked(self):
        p = self.reviewed()
        raw = p.inside(p.row("a")["output"]["raw"])
        self.assertEqual(raw.read_bytes(), (self.tmp / "codex/a.png").read_bytes())
        raw.write_bytes(b"changed")
        with self.assertRaises(Stop):
            p.process()


class ReviewExportTest(Base):
    def target(self, p):
        folder = self.tmp / "engine"
        folder.mkdir(exist_ok=True)
        p.cfg["output"]["engine_asset_directory"] = str(folder)
        return folder

    def test_review_uses_real_files(self):
        base = self.reviewed().review()
        report = base.with_suffix(".md").read_text("utf8")
        self.assertIn("needs_review", report)
        with Image.open(base.with_suffix(".png")) as im:
            self.assertEqual(im.size, (1280, 340))
        self.assertTrue(Path(f"{base}-co-that.png").exists())

    def test_approve_guards(self):
        self.backend.results = [self.image("a.png", mode="RGB")]
        p = self.pipe(self.asset("a"))
        p.generate(execute=True)
        p.process()
        with self.assertRaises(Stop):
            p.approve("a", "Thơ")

    def test_export_only_approved_and_never_overwrites(self):
        p = self.reviewed()
        with self.assertRaises(Stop):  # chưa cấu hình thư mục
            p.export()
        folder = self.target(p)
        self.assertEqual(p.export(), [])
        with self.assertRaises(Stop):
            p.export(["a"])
        with self.assertRaises(Stop):
            p.approve("a", " ")
        p.approve("a", "Thơ")
        self.assertTrue(p.row("a")["first_pass"])
        (folder / "icon").mkdir()
        (folder / "icon/a.json").write_text("cũ", "utf8")
        with self.assertRaises(Stop):
            p.export()
        self.assertFalse((folder / "icon/a.png").exists())
        (folder / "icon/a.json").unlink()
        self.assertEqual((p.export(), p.row("a")["status"]), (["a"], "exported"))

    def test_export_rejects_file_changed_after_approval(self):
        p = self.reviewed()
        p.approve("a", "Thơ")
        self.target(p)
        p.inside(p.row("a")["output"]["processed"]).write_bytes(b"x")
        with self.assertRaises(Stop):
            p.export()

    def test_approve_ref_copies_master_once(self):
        self.refs[0].update(status="proposed", approved_by=None)
        p = self.pipe(self.asset("a"))
        p.approve_ref("ref_a", "Thơ")
        ref = p.refs()[0]
        self.assertEqual((ref["status"], ref["source_path"]), ("approved", "ref.png"))
        self.assertTrue((self.root / "references/master/ref_a.png").exists())
        self.assertEqual(p.ref_blocks(p.row("a")), [])
        with self.assertRaises(Stop):
            p.approve_ref("ref_a", "Thơ")


class SheetTest(Base):
    def sheet(self, *boxes):
        path = self.tmp / "codex/sheet.png"
        path.parent.mkdir(exist_ok=True)
        image = Image.new("RGBA", (400, 200))
        for n, box in enumerate(boxes):
            ImageDraw.Draw(image).rectangle(box, fill=("red", "green")[n % 2])
        image.save(path)
        self.backend.results = [{"images": [str(path)]}]
        p = self.pipe(self.asset("a"), self.asset("b"), self.asset("s", cells=["a", "b"], grid=[2, 1]))
        p.generate(execute=True)
        return p

    def test_one_call_then_split_by_confirmed_order(self):
        p = self.sheet((50, 50, 150, 150), (250, 50, 350, 150))
        self.assertEqual(len(self.backend.calls), 1)
        self.assertIn("(1) subject a, plain. (2) subject b, plain.", self.backend.calls[0]["prompt"])
        with self.assertRaises(Stop):
            p.approve("s", "Thơ")
        p.split("s", "Thơ")
        colors = [Image.open(p.inside(p.row(i)["output"]["raw"])).getpixel((100, 100)) for i in "ab"]
        self.assertEqual(colors, [(255, 0, 0, 255), (0, 128, 0, 255)])
        p.process()
        p.approve("a", "Thơ")
        p.approve("b", "Thơ")
        p.status()
        self.assertIn("2.00", self.out.getvalue())
        self.assertEqual(sum(r["calls"] for r in p.rows()), 1)

    def test_overlap_or_empty_cell_is_not_cut(self):
        for boxes in ([(50, 50, 250, 150)], [(50, 50, 150, 150)]):
            with self.subTest(boxes):
                shutil.rmtree(self.root / "output", ignore_errors=True)
                shutil.rmtree(self.root / "jobs", ignore_errors=True)
                p = self.sheet(*boxes)
                with self.assertRaises(Stop):
                    p.split("s", "Thơ")
                self.assertEqual(p.row("a")["status"], "pending")

    def test_size_is_checked_per_cell_not_on_sheet(self):
        self.cfg["output"]["specs_by_category"]["icon"]["size"] = None
        p = self.pipe(self.asset("a", target_size=[64, 64]), self.asset("b"),
                      self.asset("s", cells=["a", "b"], grid=[2, 1], target_size=[999, 999]))
        self.assertEqual(p.row_blocks(p.row("s")), ["ô b còn TBD: size"])
        p.update({"b": {"target_size": [64, 64]}, "s": {"target_size": None}})
        self.assertEqual(p.row_blocks(p.row("s")), [])

    def test_bad_mapping_is_invalid(self):
        p = self.pipe(self.asset("a"), self.asset("s", cells=["a", "a"], grid=[2, 1]))
        self.assertTrue(p.errors())


class AdapterTest(unittest.TestCase):
    def setUp(self):
        self.home = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, self.home, ignore_errors=True)
        self.log = self.home / "x.log"

    def read(self, *events):
        self.log.write_text("noise\n" + "\n".join(json.dumps(e) for e in events), "utf8")
        return codex_adapter.inspect(self.log, self.home)

    def test_reads_thread_images_and_tool_calls(self):
        picture(self.home / "generated_images" / TID / "exec-1.png")
        session = self.home / f"sessions/2026/12/02/rollout-{TID}.jsonl"
        session.parent.mkdir(parents=True)
        call = {"payload": {"type": "custom_tool_call", "input": "tools.image_gen__imagegen({})"}}
        session.write_text(json.dumps(call) + "\n" + json.dumps({"payload": {"x": "image_gen__imagegen"}}), "utf8")
        got = self.read({"type": "thread.started", "thread_id": TID}, {"type": "turn.completed", "usage": {"input_tokens": 1}})
        self.assertEqual((len(got["images"]), len(got["tool_calls"]), got["quota"]), (1, 1, False))
        self.assertEqual(got["usage"], {"input_tokens": 1})

    def test_quota_message_and_unsafe_thread_id(self):
        # Câu lỗi lấy nguyên từ log thật ngày 2026-12-01
        got = self.read({"type": "thread.started", "thread_id": "../../x"},
                        {"type": "error", "message": "Your workspace is out of credits. Ask your workspace owner to refill in order to continue."})
        self.assertEqual((got["quota"], got["thread_id"], got["usage"]), (True, None, "unknown"))

    def test_api_keys_never_reach_codex(self):
        with mock.patch.dict("os.environ", {"OPENAI_API_KEY": "x", "CODEX_API_KEY": "y"}):
            self.assertFalse({"OPENAI_API_KEY", "CODEX_API_KEY"} & set(codex_adapter.clean_env()))


if __name__ == "__main__":
    unittest.main()
