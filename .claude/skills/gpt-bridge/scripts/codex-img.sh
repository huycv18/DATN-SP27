#!/usr/bin/env bash
# Sinh MỘT ảnh bằng GPT qua Codex CLI (image_gen, hạn mức ChatGPT, không cần API key).
#
# Dùng:  bash codex-img.sh -o <đích.png> [-i ref.png]... [-e low|medium] <prompt.txt>
#   -o  đường đích (bắt buộc, mỗi job một đích riêng khi chạy song song)
#   -i  ảnh tham chiếu, lặp lại được (layout, style board, ảnh vòng trước); prompt phải nói vai trò từng ảnh
#   -e  reasoning effort của Codex, mặc định low (tiết kiệm hạn mức)
# Prompt viết bằng Write tool (không heredoc), chỉ mô tả ảnh; script tự chèn câu "copy AS-IS, không hậu kỳ".
#
# Script: tìm codex.exe, chạy `codex exec` (1 ảnh mất ~1,5-3,5 phút, nên chạy nền), lưu log và prompt đầy đủ
# cạnh ảnh, đọc `session id` trong log, kiểm ảnh đích; đích thiếu hoặc hỏng thì lấy lại bản gốc từ
# ~/.codex/generated_images/<session>/ . Exit 0 khi có ảnh dùng được.
set -uo pipefail

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
dest=""
effort="low"
refs=()
while getopts "o:i:e:" opt; do
  case "$opt" in
    o) dest="$OPTARG" ;;
    i) refs+=("$OPTARG") ;;
    e) effort="$OPTARG" ;;
    *) echo "Dùng: bash codex-img.sh -o <đích.png> [-i ref.png]... [-e low|medium] <prompt.txt>" >&2; exit 2 ;;
  esac
done
shift $((OPTIND - 1))
prompt="${1:-}"
[ -n "$dest" ] && [ -f "$prompt" ] || { echo "Thiếu -o <đích> hoặc file prompt" >&2; exit 2; }

C="$(bash "$here/find-codex.sh")" || exit 1
mkdir -p "$(dirname "$dest")"
dest="$(cd "$(dirname "$dest")" && pwd)/$(basename "$dest")"
work="$(dirname "$dest")"
base="${dest%.*}"
log="$base.log"
full="$base.prompt.txt"
win_dest="$(cygpath -w "$dest")"
rm -f "$dest"

ref_args=()
for r in "${refs[@]}"; do
  [ -f "$r" ] || { echo "Không thấy ảnh tham chiếu: $r" >&2; exit 2; }
  ref_args+=(-i "$(cygpath -w "$(cd "$(dirname "$r")" && pwd)/$(basename "$r")")")
done

{
  printf 'Use your image generation tool to create ONE image as described below, and copy the generated file AS-IS (no cropping, no resizing, no padding) to:\n%s\n' "$win_dest"
  # Nhắc API/curl/python thì Codex bỏ công cụ tích hợp (theo cskwork/claude-codex-skill)
  printf 'Do not write any other files and do not post-process the image. Use only the built-in image tool, never the OpenAI API, curl or python.\n\n'
  cat "$prompt"
} >"$full"

start=$(date +%s)
"$C" exec --skip-git-repo-check -C "$(cygpath -w "$work")" -c model_reasoning_effort="$effort" "${ref_args[@]}" - <"$full" >"$log" 2>&1
code=$?
secs=$(( $(date +%s) - start ))

sid="$(grep -m1 -i 'session id' "$log" | awk '{print $NF}' | tr -d '\r')"
echo "codex exit $code sau ${secs}s; session ${sid:-?}; log $log"
# Lỗi MCP (8080, cổng app) trong log là nhiễu, không chặn sinh ảnh; chỉ báo hạn mức và proxy model.
grep -i -m3 'spend cap\|usage limit\|rate limit\|turn.failed\|unauthorized\|127.0.0.1:8787' "$log" && echo "CHÚ Ý: lỗi hạn mức hoặc kết nối, xem log."

# -P (không -I): -I bỏ qua user site-packages, nơi Pillow thường được cài
chk() { python -P "$here/check_image.py" "$1"; }
res="$(chk "$dest")"
if [[ "$res" != OK* ]] && [ -n "$sid" ] && [ -d "$HOME/.codex/generated_images/$sid" ]; then
  echo "Đích lỗi ($res); lấy bản gốc từ generated_images/$sid"
  n=0
  while IFS= read -r f; do
    n=$((n + 1))
    if [ "$n" -eq 1 ]; then cp "$f" "$dest"; else cp "$f" "$base-alt$n.png"; echo "  thêm bản: $base-alt$n.png"; fi
  done < <(ls -t "$HOME/.codex/generated_images/$sid"/*.png 2>/dev/null)
  res="$(chk "$dest")"
fi
echo "ảnh: $dest -> $res"
[[ "$res" == OK* ]]
