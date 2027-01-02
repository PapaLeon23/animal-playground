# 동물 친구 놀이터 (목소리 elevenlabs.io)

만 4세 아이를 위한 숫자·영어·파닉스 놀이입니다. 설치 없이 웹 브라우저에서 열립니다.

**놀러 가기:** https://papaleon23.github.io/animal-playground/

## 놀이

- **숫자 놀이:** 버스 타기, 간식 먹이기, 숨바꼭질, 풍선 터뜨리기, 엘리베이터, 세기, 비교
  - 엘리베이터: 층마다 다른 가게에서 숫자 퀴즈(세기, 더하기, 빼기, 타고 내리기, 비교, 빠진 숫자, 주문 담기, 가장 큰 수)를 풀고 다음 층으로 가는 미션 놀이
- **영어 놀이:** 영어로 말하기(가게 놀이, 인사하기, 간식 고르기), 동물에게 시키기, 색깔 풍선, 쏙쏙 두더지, 먹이 주기, 짝 맞추기, 동물 꾸미기
- **파닉스:** 첫소리, 알파벳, 대문자·소문자, 단어 만들기
- **생각 놀이:** 시소 추리, 다른 하나, 규칙 찾기, 누가 그랬을까

## 설정

첫 화면의 톱니바퀴를 누르고 곱셈 문제를 풀면 열립니다. 하루 놀이 제한, 난이도, 한 판 문제 수, 소리, 보여줄 놀이를 바꿀 수 있습니다. 설정과 놀이 기록은 쓰는 기기의 브라우저에만 저장되고 어디로도 보내지 않습니다.

## 전체 화면으로 쓰기

태블릿이나 스마트폰 브라우저의 메뉴에서 "홈 화면에 추가"를 누르면 앱처럼 열립니다.

## 폴더

| 위치 | 내용 |
| --- | --- |
| `index.html` | 게임 화면과 코드 |
| `js/lines.js` | 모든 대사의 글 |
| `voice/` | 대사 녹음 (MP3를 base64로 담은 것) |
| `characters/` | 캐릭터 그림과 그림 요청문 |
| `characters/teacher/` | 진행자 꼴레리나 티쳐 |
| `tools/` | 캐릭터 그림을 검사하고 게임용으로 바꾸는 도구 |
| `icons/` | 앱 아이콘 |
| `AGENTS.md` | Codex 같은 AI 작업 도구에게 주는 안내 |

## 출처

- 한국어 목소리: ElevenLabs https://elevenlabs.io (아직 바꾸지 않은 일부 대사는 아래 모델)
- 영어와 일부 한국어 목소리: AI 음성 모델 Supertone Supertonic 3 (OpenRAIL-M) https://huggingface.co/Supertone/supertonic-3
- 글꼴: Jua https://fonts.google.com/specimen/Jua , Andika https://fonts.google.com/specimen/Andika
- 동물 그림과 문제는 이 게임을 위해 새로 만들었습니다.
- 꼴레리나 티쳐 그림은 저장소 주인이 만들어 넣은 것입니다.

## 아이 기록과 자동 난이도

- 놀이마다 1~6단계가 따로 있고, 한 판이 끝날 때마다 바로 맞힌 비율, 도움받은 횟수, 걸린 시간으로 오르내립니다. (`index.html`의 `nextStep`)
- 기록은 기기 안(localStorage `animal-kid`)에 먼저 저장하고, 보호자가 이메일로 로그인하면 Supabase(`children`, `plays` 표)에도 저장합니다.
- 코드에 있는 `sb_publishable_…` 키는 공개용입니다. 표마다 행 단위 보안(RLS)이 켜져 있어 로그인한 보호자 자신의 기록만 읽고 쓸 수 있습니다. 비밀 키(`sb_secret_…`)는 이 저장소에 절대 넣지 마세요.
- Supabase 대시보드의 Authentication → URL Configuration에서 Site URL을 `https://papaleon23.github.io/animal-playground/`로 정해야 메일 링크가 게임으로 돌아옵니다.

## 영어로 말하기

- 동물이 영어로 묻고, 들려준 표현으로 아이가 대답하면 이야기가 다섯 번 이어집니다. 상황과 대답은 `index.html`의 `TK`, 말은 `js/lines.js`의 `en_tk_`·`en_mk_`·`en_tr_`에 있습니다.
- 목소리는 `speech/`의 모델이 기기 안에서만 알아듣습니다. 보내거나 저장하지 않습니다. 자세한 내용은 `speech/README.md`에 있습니다.
- 마이크가 없거나 거절하면 그림을 눌러서 할 수 있습니다.
