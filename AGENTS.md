# 작업 안내

만 4세 아이를 위한 놀이 게임입니다. 사용자에게는 한국어로, 쉬운 말로 답합니다.

## 폴더

- `index.html` 게임 화면과 코드, `js/lines.js` 대사, `voice/` 녹음된 목소리, `icons/` 앱 아이콘
- `characters/` 캐릭터 그림. 규격은 `characters/README.md`
- `tools/prepare_sheets.py` 동작 그림 검사와 변환

## 캐릭터 그림을 만들 때

1. `characters/README.md`와 그 캐릭터의 `prompt.md`를 먼저 읽습니다.
2. 그림 생성 도구로 그립니다. 그림 생성 도구를 쓸 수 없으면 SVG나 코드로 대신 그리지 말고, 멈추고 사용자에게 알립니다.
3. 0번을 먼저 만듭니다. `reference.png`를 참고 그림으로 직접 보고, `prompt.md`의 0번 요청문을 그대로 씁니다.
4. 1번부터 5번은 방금 만든 `sheets/이름_0.png`를 참고 그림으로 쓰고, 한 번에 한 장씩 만듭니다. 여러 장을 한 그림에 합치지 않습니다.
5. 저장하기 전에 그림을 열어 눈으로 봅니다. 칸이 정확히 12개인지, 생김새와 색이 0번과 같은지, 팔다리가 두 개씩인지, 동작 순서가 맞는지, 글자나 그림자가 없는지 확인하고 틀리면 다시 그립니다.
6. `characters/이름/sheets/이름_번호.png`로 저장합니다.
7. `pip install pillow numpy` 후 `python3 tools/prepare_sheets.py 이름`을 실행합니다. "오류"가 나온 장은 다시 그립니다. 같은 장을 세 번 그려도 오류가 남으면 멈추고 알립니다.
8. `python3 -m http.server`로 게임을 열어 그 캐릭터가 첫 화면과 "동물에게 시키기"에서 잘 움직이는지 봅니다.

## 바꾸지 않는 것

- 그림 작업에서는 `characters/` 안의 `sheets/`, `game/`, `manifest.json`만 바꿉니다. `manifest.json`은 도구가 쓰므로 손으로 고치지 않습니다.
- `index.html`, `js/`, `voice/`, `characters/teacher/`, `reference.png`, `prompt.md`, `tools/`는 사용자가 따로 부탁할 때만 바꿉니다.
- 사용자가 말한 캐릭터와 번호만 만듭니다.

## 올릴 때

`main`에 바로 올리지 말고 새 브랜치와 Pull Request로 올립니다. 설명에는 만든 그림 목록, 검사 도구의 결과, 눈으로 봤을 때 아쉬운 점을 적습니다. `main`에 합쳐지면 웹 게임에 바로 반영됩니다.

기존 만화, 영화, 상표의 캐릭터를 닮게 그리지 않습니다.
