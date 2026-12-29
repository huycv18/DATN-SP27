#!/usr/bin/env bash
# ghep.sh <file.patch> "<lời commit>": ghép bản vá đã soát vào nhánh đang đứng thành một commit chỉ có bản vá đó.
# Người khác sửa dở cùng file thì phần của họ vẫn nằm nguyên trong cây làm việc, chưa commit. Không áp được thì dừng, không đổi gì.
V=$(realpath "$1"); cd "$(git rev-parse --show-toplevel)" || exit 1
git apply --check --ignore-whitespace "$V" || { echo "DỪNG: không áp được lên cây làm việc"; exit 1; }
export GIT_INDEX_FILE=$(mktemp -u); H=$(git rev-parse HEAD); git read-tree $H && git apply --cached -3 "$V" || { rm -f "$GIT_INDEX_FILE"; echo "DỪNG: không áp được lên HEAD"; exit 1; }
T=$(git write-tree); rm -f "$GIT_INDEX_FILE"; unset GIT_INDEX_FILE
C=$(git commit-tree $T -p $H -m "$2" -m "Co-Authored-By: Claude <noreply@anthropic.com>") && git apply --ignore-whitespace "$V" && git update-ref HEAD $C $H || { echo "DỪNG"; exit 1; }
git diff --name-only $H $C | while read -r f; do git reset -q -- "$f"; done; git diff --stat $H $C | cat; git log --oneline -1 | cat
