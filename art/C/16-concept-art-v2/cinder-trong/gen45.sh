# sinh một ảnh ART-45: bash gen45.sh <tên prompt> <tên ra> <ref> [ref...]
export CODEX_EXE="$(cygpath -w "$(bash "$(git rev-parse --show-toplevel)/.claude/skills/gpt-bridge/scripts/find-codex.sh")")"
p=$1; o=$2; shift 2; a=(); for r in "$@"; do a+=(--ref "$r"); done
python -I ../../_gen/gen_concept.py --prompt-file prompt/$p.txt --out-dir gen --name $o "${a[@]}" | tail -c 150
