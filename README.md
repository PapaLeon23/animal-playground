# 동물 친구 놀이터

만 4세 아이를 위한 숫자·영어·파닉스 놀이입니다. 설치 없이 웹 브라우저에서 열립니다.

**놀러 가기:** https://papaleon23.github.io/animal-playground/

## 놀이

별 조각 세 개를 찾으러 세 장소를 다니는 이야기입니다. 장소마다 한 판을 끝내면 조각을 하나 얻고, 날마다 새로 시작합니다. (`index.html`의 `PL`, `STAR`)

- **배우는 집:** 버스 타기, 세어 봐요, 비교해요, 규칙 찾기, 첫소리 찾기, 알파벳 찾기, 큰 글자 작은 글자, 단어 만들기
- **돌보는 집:** 간식 먹이기, 먹이 주기, 숨바꼭질, 동물 꾸미기, 동물에게 시키기, 짝 맞추기, 영어로 말하기
- **놀이방:** 엘리베이터, 풍선 터뜨리기, 색깔 풍선, 쏙쏙 두더지, 시소 추리, 다른 하나, 누가 그랬을까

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
- 꾸러미에 넣는 아이 목소리: 타입캐스트 https://typecast.ai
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

- 장소(캠핑, 놀이터, 식당, 마트, 바닷가, 놀이방, 아침의 집, 잠자는 방)를 배경으로 동물이 상황을 만들면, 아이가 그때 필요한 말을 합니다. 장소는 판마다 차례로 바뀌고, 누르지 않아도 이어집니다. 대화와 배경은 `js/talk.js`에 있습니다.
- 대답 문장은 아이 차례 전에 두세 낱말씩 끊어 천천히 들려주고, 잘 안 되면 한 문장만 골라 다시 들려줍니다. 단계가 오르면 같은 상황에서 더 긴 문장을 배웁니다. 헤어지는 인사는 문제로 세지 않습니다.
- 표현을 고른 근거: 영어를 처음 배우는 유아가 "I want ___", "Let's play ___"처럼 통째로 익혀 바꿔 쓰는 말 https://files.coxcampus.org/4stagessecondlanguage.pdf , https://www.cde.ca.gov/sp/Cd/re/documents/psenglearnersed2.pdf (49쪽) / 어린이 영어 첫 단계의 부탁·제안 표현 https://www.cambridgeenglish.org/es/Images/young-learners-handbook-2024.pdf / 만 4세의 말과 사회성 발달 https://www.cdc.gov/act-early/milestones/4-years.html
- 목소리는 `speech/`의 모델이 기기 안에서만 알아듣습니다. 보내거나 저장하지 않습니다. 자세한 내용은 `speech/README.md`에 있습니다.
- 마이크가 없거나 거절하면 그림을 눌러서 할 수 있습니다.
- 아이가 말할 차례에는 짧은 신호음이 난 뒤 마이크가 진분홍으로 크게 커지고 화면 둘레가 함께 빛납니다. 기다릴 때는 작은 회색, 알아듣는 중에는 노란색입니다.

### AI와 대화

- 보호자가 설정의 "영어로 말하기: 대화"에서 동의하고 켜면 정해진 대화 대신 AI(Anthropic의 Claude)가 아이 단계에 맞춰 매번 새 대화를 만듭니다. 단계는 한 낱말 대답(1)부터 6~8낱말 대답(6)까지이고, 잘하면 올라가고 어려워하면 내려갑니다. 같은 곳에서 끌 수 있습니다. 나눈 이야기는 보호자 화면에 이 기기에서만 최근 30번까지 남고, 걱정되는 말은 AI로 보내지 않고 표시합니다.
- 목소리는 기기 밖으로 나가지 않습니다. 기기가 글자로 바꾼 대답, 단계, 장소와 상황, 전에 나온 질문만 보냅니다. 글자에서 이름처럼 보이는 낱말과 숫자는 빼고 보내지만, 완벽하게 걸러지지는 않습니다. 아이 이름은 보내지 않고, 대화는 데이터베이스에 저장하지 않습니다.
- 서버 프로그램은 `supabase/functions/talk`, 쓸 수 있는 보호자와 하루 횟수(200번) 확인은 `supabase/migrations/ai_talk.sql`입니다. 로그인 확인은 프로그램 안에서 `ai_take()`로 하므로 `verify_jwt`를 끄고 올립니다.
- AI 비밀 키는 Supabase의 Edge Function secrets에 `ANTHROPIC_API_KEY`라는 이름으로만 넣습니다. 이 저장소에는 넣지 않습니다. `TALK_MODEL`을 넣으면 모델을 바꿀 수 있습니다(기본 `claude-opus-5-6`).
- 로그인하지 않았거나 키가 없거나 연결이 안 되면 정해진 대화로 합니다.
- 어린이가 쓰는 서비스에 대한 Anthropic의 지침: https://support.claude.com/en/articles/9307344-responsible-use-of-anthropic-s-models-guidelines-for-organizations-serving-minors

## 비밀번호와 비공개 꾸러미

- 웹 주소에서는 보호자 이메일과 비밀번호로 로그인해야 놀이가 열립니다. 한 번 연 기기는 로그아웃할 때까지 열려 있습니다.
- 아이 이름과 그림, 진짜 장소 이름, 이름이 들어간 대사와 녹음은 **이 저장소에 절대 넣지 않습니다.** 꾸러미 파일(JSON) 하나에 담아 설정 화면에서 고르면, 기기(IndexedDB)와 로그인한 계정만 여는 Supabase 저장칸 `family`에만 보관됩니다.
- 이름이 들어간 대사의 키는 `p_`로 시작합니다. `p_a`는 첫째 아이, `p_b`는 둘째 아이, 나머지는 티쳐입니다.
