#!/usr/bin/env bash
# Nạp lại, chờ biên dịch, chạy test trong Unity Editor đang mở, in tổng và lỗi. Chỉ Tech Lead dùng.
#   chay-test.sh edit | play | phim | bot ["1 4"]
#   phim: chơi từ menu bằng phím và chuột giả lập: ngày đầu có sửa phòng và bán hàng, rồi ca mở lại giữa ngày và ca thua chuyến, ảnh ở F:/The-Novent/Logs/KeyPlay
#   bot: chơi hết chương 1, 6 seed hoặc các seed nêu ra
D=$(cd "$(dirname "$0")" && pwd); KQ=$(mktemp)
N=Novent.Tests.Gameplay.Autoplay.ChapterAutoplayTests
case "$1" in
  edit) set -- '{"mode":"EditMode","include_failed_tests":true}' ;;
  play) set -- '{"mode":"PlayMode","include_failed_tests":true,"init_timeout":120000}' ;;
  phim) set -- '{"mode":"PlayMode","include_failed_tests":true,"init_timeout":120000,"test_names":["Novent.Tests.Play.KeyPlayTests.FirstDay_FromTheMenu_RepairsSellsAndSleeps","Novent.Tests.Play.KeyPlayTests.LaterDays_ReloadedAndLost_KeepWhatTheyShould"]}' ;;
  bot) L=$(for i in ${2:-1 2 3 4 5 6}; do printf '"%s.Chapter_PlayedFromTheFirstDay_ReachesTheEnd(%s)",' $N $i; done)
    set -- "{\"mode\":\"EditMode\",\"include_details\":true,\"include_failed_tests\":true,\"test_names\":[$L\"$N.Trip_OxygenRunsOut_KeepsOneThingAndTheDayGoesOn\"]}" true ;;
  *) echo "edit | play | phim | bot"; exit 2 ;;
esac
export PYTHONIOENCODING=utf8
python "$D/mcp.py" refresh_unity '{"mode":"force","scope":"all","compile":"request","wait_for_ready":true}' >/dev/null 2>&1
# Mã mới hơn thư viện đã dịch là Unity chưa dịch xong: chạy lúc này sẽ ra kết quả của mã cũ.
N3=F:/The-Novent
cu() { [ -n "$(find $N3/Assets/_Project -name '*.cs' -newer "$(ls -t $N3/Library/ScriptAssemblies/Novent.*.dll | head -1)" -print -quit)" ]; }
ranh() { python "$D/mcp.py" execute_code '{"action":"execute","code":"return UnityEditor.EditorApplication.isCompiling || UnityEditor.EditorApplication.isUpdating;"}' 2>/dev/null | grep -q '"result":false'; }
for i in $(seq 45); do sleep 2; ! cu && ranh && break; done
LOI=$(python "$D/mcp.py" read_console '{"action":"get","types":["error"],"filter_text":"error CS","count":8}' | grep 'error CS')
if cu || [ -n "$LOI" ]; then echo "DỪNG: Unity chưa dịch được mã mới."; head -c 2500 <<<"$LOI"; exit 3; fi
for i in $(seq 30); do j=$(python "$D/mcp.py" run_tests "$1" 2>/dev/null | grep -o '"job_id":"[a-f0-9]*"' | cut -d'"' -f4); [ -n "$j" ] && break; sleep 5; done
echo "job $j"
for i in $(seq 280); do sleep 2; python "$D/mcp.py" get_test_job "{\"job_id\":\"$j\",\"include_failed_tests\":true,\"include_details\":${2:-false}}" > "$KQ" 2>/dev/null; grep -qE "\"status\":\"running\"|\"success\":false" "$KQ" || { [ -s "$KQ" ] && break; }; done
python - "$KQ" <<'P'
import json,re,sys
d=json.load(open(sys.argv[1],encoding='utf8'))['data'];r=d.get('result') or {}
print(d['status'],r.get('summary'),d.get('error'))
for t in r.get('results',[]):
  if t['state'].startswith('Fail'): print('TRUOT',t['fullName'],'\n  ',(t['message'] or '')[:600])
  elif t.get('output') and 'Autoplay' in t['fullName']: print(' '.join([l for l in t['output'].splitlines() if l.startswith('Seed')]), '| Scrapmaw', re.findall(r'Scrapmaw down after (\d+)s', t['output']), '| đánh', t['output'].count('[FightBoss]'), 'chuyến')
P
# Bộ chạy test PlayMode để lại tùy chọn Enter Play Mode bị đổi, trả về mặc định của dự án.
if grep -q PlayMode <<<"$1"; then python "$D/mcp.py" execute_code '{"action":"execute","code":"UnityEditor.EditorSettings.enterPlayModeOptions = UnityEditor.EnterPlayModeOptions.None; UnityEditor.AssetDatabase.SaveAssets(); return 0;"}' >/dev/null; fi
