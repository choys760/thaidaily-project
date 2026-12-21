# 매일 태국어 (ThaiDaily)

매일 정해진 시간에 알림 → 오늘의 상황 대화 5문장 학습 → 간격 반복 복습.

- 태국어 + 한글 발음 + 성조 기호(평성·저성·하강성·고성·상승성) + 로마자
- 상대/나 대화 형식, 원어민 음성(안드로이드 TTS), 천천히 듣기
- 남성(ครับ) / 여성(ค่ะ·คะ) 말투 전환
- 주차별 장면, 학습 기록(연속일·히트맵)

## APK 만들기 (방법 1: GitHub — PC 설치 필요 없음)
1. github.com 에서 새 저장소를 만들고 이 폴더 내용을 그대로 업로드(Add file → Upload files)
2. 저장소의 **Actions** 탭 → "Build APK" 실행이 끝나면(약 5분) 결과 화면 아래 **ThaiDaily-apk** 다운로드
3. 압축을 풀면 `app-debug.apk` → 휴대폰에 옮겨 설치("출처를 알 수 없는 앱" 허용)

## APK 만들기 (방법 2: Android Studio)
폴더 열기 → Build → Build APK(s) → `app/build/outputs/apk/debug/app-debug.apk`

## 처음 실행할 때
- 알림 권한 허용
- 소리가 안 나면: 설정 → 태국어 음성 '설치' (Google 음성 인식 및 합성 → 태국어 다운로드)

## 새 장면 추가
`app/src/main/assets/data.js` 의 `WEEKS` 배열에 같은 형식으로 주차를 추가.
발음 형식: `한글|로마자|성조` (M 평성, L 저성, F 하강성, H 고성, R 상승성), 단어는 ` / ` 로 구분.

## 커리큘럼 (52주 · 260장면 · 2,080문장)
- 1~4주차: `assets/data.js` (직접 작성)
- 5~52주차: `assets/data_more.js` — `tools/content/*.txt` 대본에서 `tools/gen.py`로 생성
  - 대본 형식: `m 단어 단어 ครับ ? = 뜻` (m=나, y=상대, `,`=띄어쓰기, `?`=질문)
  - 실행: `pip install tltk` 후 `python3 tools/gen.py` → 결과 JSON을 data_more.js로 변환
