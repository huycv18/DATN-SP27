#!/usr/bin/env bash
# Hàng đợi vẽ ảnh GPT, tối đa 4 lượt cùng lúc trên cả máy, mọi phiên dùng chung.
# Dùng (chạy nền): bash art/tools/gpt-hang-doi/chay.sh <loạt.tsv>
# Mỗi dòng: ảnh đích <TAB> file prompt <TAB> ảnh mẫu 1,ảnh mẫu 2 . Đường dẫn tính từ gốc repo.
# LUOT=1 ở đầu lệnh để loạt này chỉ chạy một lượt một lúc (mặc định 4), dùng để nhường loạt khác.
# Đích đã có ảnh thì bỏ qua, muốn vẽ lại thì đổi tên đích. Hết tín dụng thì cả hàng đợi dừng.
# shortcut: chỗ giữ quá 15 phút coi như bỏ hoang, tăng số này khi một ảnh mất lâu hơn.
set -uo pipefail
here="$(cd "$(dirname "$0")" && pwd)"; cd "$here/../../.."
IMG="${GPT_IMG:-.claude/skills/gpt-bridge/scripts/codex-img.sh}"
export IMG S="${GPT_SLOT:-/c/Users/Public/gpt-hang-doi}"; mkdir -p "$S"
mot() {
  IFS=$'\t' read -r dich prompt mau <<<"$1"
  [ -s "$dich" ] && { echo "BỎ QUA $dich"; return 0; }
  local cho=""
  while [ -z "$cho" ]; do
    [ -f "$S/het-luot" ] && { echo "DỪNG $dich: hết tín dụng"; return 1; }
    for i in 1 2 3 4; do
      [ -n "$(find "$S/cho-$i" -maxdepth 0 -mmin +15 2>/dev/null)" ] && rmdir "$S/cho-$i" 2>/dev/null
      mkdir "$S/cho-$i" 2>/dev/null && { cho="$S/cho-$i"; break; }
    done
    [ -z "$cho" ] && sleep "${GPT_CHO:-5}"
  done
  # Làm ở thư mục chung để đường dẫn gửi đi không có tên tài khoản máy
  local w; w="$(mktemp -d "$S/viec-XXXXXX")"; local a=() n=0 m ds
  cp "$prompt" "$w/prompt.txt"; IFS=, read -ra ds <<<"${mau%$'\r'}"
  for m in "${ds[@]}"; do n=$((n+1)); cp "$m" "$w/mau-$n.png" || { rmdir "$cho"; echo "HỎNG $dich: thiếu $m"; return 1; }; a+=(-i "$w/mau-$n.png"); done
  bash "$IMG" -o "$w/ra.png" "${a[@]}" "$w/prompt.txt" >"$w/ket.txt" 2>&1; local ma=$?
  rmdir "$cho"; mkdir -p "$(dirname "$dich")"; cp "$w/ra.log" "${dich%.*}.log" 2>/dev/null
  if [ $ma = 0 ]; then cp "$w/ra.png" "$dich" && echo "XONG $dich"
  else grep -qi 'out of credits\|usage limit\|spend cap' "$w"/*.log "$w/ket.txt" 2>/dev/null && touch "$S/het-luot"; echo "HỎNG $dich: $(tail -1 "$w/ket.txt")"; fi
  return $ma
}
export -f mot
tr -d '\r' <"$1" | grep -v '^\s*$' | tr '\n' '\0' | xargs -0 -P "${LUOT:-4}" -I{} bash -c 'mot "$1"' _ {}
