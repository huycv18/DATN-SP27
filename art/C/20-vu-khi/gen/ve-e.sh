#!/usr/bin/env bash
# Vẽ một ảnh của đợt hai tay, chỉ chạy khi Art Lead nhắn. Dùng: bash gen/ve-e.sh 1 v1   (1: sáu dụng cụ, 2: Rifle, Stasis, kim rời)
cd "$(git rev-parse --show-toplevel)" || exit 1
G=art/C/20-vu-khi/gen
export CODEX_EXE="$(cygpath -w "$(bash .claude/skills/gpt-bridge/scripts/find-codex.sh)")"
python -I art/C/_gen/gen_concept.py --prompt-file "$G/p-e$1.txt" --out-dir "$G" --name "e$1-$2" --ref "$G/khoi-e-$1.png" --ref "$G/mau-style.png" --edit
