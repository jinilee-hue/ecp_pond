# POND Landing (틀)

POND 화면 흐름 프로토타입: ① POND 런처(Zeplin `Pond_Launcher_1_Main_1` 구조, 책 모양 썸네일 4개 + 아래 구분 Phonics · Song Studio · Quest Studio · Story Studio) → ② 랜딩(POND 메뉴, Phonics 랜딩만 오른쪽 위 버튼 3개) → ③ 게임.
디자인 기준 1280 × 800, 창 크기에 맞춰 축소·확대된다.

## 이미지 넣는 법
아래 경로에 파일을 넣으면 자리표시가 바로 이미지로 바뀐다(코드 수정 없음). 다른 이름·확장자를 쓰려면 `js/config.js` 경로만 고친다.

| 자리 | 경로 | 크기 |
|---|---|---|
| 썸네일 1 · Phonics | `assets/thumb/bookcover-phonics.jpg` | 451 × 582 비율(받은 표지 340 × 454 — 위아래 조금 잘림) |
| 썸네일 2 · Song Studio | `assets/thumb/bookcover-song-studio.png` | 〃 |
| 썸네일 3 · Quest Studio | `assets/thumb/bookcover-quest-studio.png` | 〃 |
| 썸네일 4 · Story Studio | `assets/thumb/bookcover-story-studio.png` | 〃 (기획서 2: png 340 × 454, 타이틀 있는 것) |
| 랜딩 4 · Story Studio (한 장) | `assets/landing/story/story-studio.png` | 1280 × 800 png (기획서 2) |
| 랜딩 N 왼쪽 페이지 (1 Phonics · 2 Song Studio · 3 Quest Studio) | `assets/landing/N-left.png` | 640 × 800 (왼쪽 372 × 726 은 POND 메뉴가 덮음) |
| 랜딩 N 오른쪽 페이지 | `assets/landing/N-right.png` | 640 × 800 |
| 버튼 (Phonics 랜딩에만) | `assets/btn/phonics/speak · gacha · abc.png` | 140 × 140 (화면 70 × 70, 투명 배경) — speak = 카피바라 |

지금 `assets/landing/1-left.png`, `1-right.png` 는 크기 참고용으로 받은 샘플이다.
2026-12-23 버튼 3개를 새 원본(2048 × 2048, 파란 배경의 단품 3장: 입술 · 가챠 · A+연필)으로 교체 — 보라 링 바깥 원을 따라 잘라 투명 140 × 140. 링 지름 138(사방 1px 여백), A 버튼은 링 밖으로 살짝 나온 연필 지우개 끝을 살림. 아래 12-15 세트 설명은 이전 버튼 기록.
2026-12-23 Story Studio 썸네일(타이틀 있는 것)·랜딩도 새 원본으로 교체(랜딩 2560 × 1600 → 1280 × 800 + 좌우 640 × 800, 썸네일 1749 × 2336 → 340 × 454). 원본 오른쪽 아래 Gemini ✦ 표시는 지움. 타이틀 없는 `bookcover-story-studio-plain.png` 은 이전 그림 그대로.
2026-12-23 Quest Studio 썸네일·랜딩도 새 원본으로 교체(랜딩 2560 × 1600 → 1280 × 800 `quest/sparky-woodland-footprint-trail.jpg`, 썸네일 1749 × 2336 → 340 × 454 `bookcover-quest-studio.png`). 원본 오른쪽 아래 Gemini ✦ 표시는 지움.
2026-12-23 Song Studio 썸네일도 새 원본으로 교체(1749 × 2336 → 340 × 454 `bookcover-song-studio.png`, Gemini ✦ 지움). 랜딩은 그대로.
버튼 세트(2026-12-15, `phonics-alphabet-journey` 폴더의 `landing-btn*` 시안에서 배경을 따 투명 PNG 로): Phonics = ref(보라 링, 단품 speak·gacha·abc),
Song Studio = soft3d(크림 원판, 세트 시트의 speak·gacha + 단품 abc-soft3d), Quest Studio = badge(스티커, 세트 시트의 speak·abc + 단품 gacha-badge).
파스텔 2D(flat) 세트는 쓰지 않음. 2026-12-21 1차 피드백 → 세 랜딩 모두 Phonics 세트(1안 보라 테두리), 랜딩별 덮어쓰기는 config landings[].buttons. `assets/btn/1–3.png` 은 처음 목업을 보고 SVG 로 그린 것(`buttons-source.html`) — 랜딩에 세트가 없을 때만 쓰인다.

### 랜딩 후보(한 장짜리 1280 × 800)
`js/config.js` 의 landings[].spreads 에 후보를 넣으면 두 페이지에 걸쳐 한 장으로 깔리고, 창 위 가운데 썸네일 줄(또는 ← / → 키)로 넘겨 본다.
고른 번호는 브라우저에 기억된다. spreads 를 지우면 left / right 두 장 방식으로 돌아간다.
후보 = 2026-12-14 받은 `phonics-alphabet-journey` 폴더: `assets/landing/phonics/` 8장(폴더 맨 위 adventure-map 포함) · `song/` 6장 · `quest/` 7장.
2026-12-21 1차 피드백 이후 랜딩별 이미지 한 장만 사용한다(후보 줄 안 보임). Phonics는 `sky-islands`, Song Studio는 `song-stage-simple`, Quest Studio는 `sparky-woodland-footprint-trail`을 사용한다. 이전 후보 파일은 폴더에 그대로 있다.
같은 날 피드백 반영: Phonics 썸네일·랜딩은 새 파닉스 캐릭터(파랑·주황·노랑), 배 앞은 Pepper 얼굴 대신 Poly 로고. Song Studio 썸네일은 심플한 핑크 무대에서 가운데 노래·양옆 폼폼, Quest는 낮 배경·돋보기 관찰. 네 권 썸네일 타이틀은 위 여백과 글자 크기를 맞춤. Song은 Song 골드·Studio 핑크, Quest는 Quest 민트·Studio 라벤더로, 맞닿는 글자도 각 단어의 윤곽을 따라 색을 나눔.
Song Studio 랜딩은 옅은 핑크 커튼과 크림색 바닥의 2D 무대 원본을 사용. LEO·YURI·PEPPER는 원본 포즈와 비율을 유지해 축소하고, 왼쪽 메뉴에 가리지 않는 선에서 왼쪽으로 모아 배치함. 음표 두 개도 축소함.
Story Studio(기획서 2, 261221): 부엉이 + 펼쳐진 책 + 따뜻한 동화 언덕. 썸네일은 흰색 타이틀 바탕이 있는 `bookcover-story-studio.png`와 타이틀 없는 `bookcover-story-studio-plain.png`. 랜딩과 표지의 부엉이는 Story Studio 봄 인트로 영상(`spring.mp4`, 약 5초)의 원본 프레임에서 분리해 비율을 유지한 채 사용한다.
랜딩에서는 왼쪽 POND 메뉴 오른쪽에 메인 장면을 두고 캐릭터와 주요 소품이 화면 가장자리에서 잘리지 않게 한다. Quest 랜딩은 야외에서 Sparky가 돋보기로 왼발과 오른발 자국을 따라가는 장면이며, 발자국 끝에는 기존 다락방 랜딩의 열쇠구멍 나무를 배치했다.

## 동작
- 썸네일을 누르면 선택(보라 테두리 + PREVIEW/START), START·PREVIEW 또는 선택된 책을 한 번 더 누르면 랜딩 N. 버튼 3개는 Phonics 랜딩에만 나온다(2026-12-23, `config.js` 의 `landings[].gameButtons: true`). Song Studio · Quest Studio · Story Studio 랜딩에는 없다.
- 런처 문구(반 이름 등)는 Zeplin 샘플 그대로 — `js/config.js` launcher 에서 바꾼다.
- 카피바라 = https://jinilee-hue.github.io/Wake-the-Capybara/b.html, 가챠 = https://jinilee-hue.github.io/Word-Gacha/ (프레임 안에서 열림)
- ABC Magic = 아직 없음 → "Coming soon" 안내.
- POND 메뉴 오른쪽 탭으로 접기/펴기, 돋보기 = 확대 토글. Back/Close(창 왼쪽 위)·Esc 로 뒤로.
- 주소: `#/` 썸네일, `#/landing/2` 랜딩 2, `#/landing/2/gacha` 게임.

## 실행
    python3 -m http.server 5431 --bind 127.0.0.1 --directory .
    → http://127.0.0.1:5431/
