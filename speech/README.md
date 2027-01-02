# 말하기 놀이의 음성 인식

아이의 목소리는 이 폴더의 모델로 **기기 안에서만** 알아듣습니다. 어디로도 보내지 않고 저장하지도 않습니다.

- 모델: Moonshine tiny 영어 (MIT) https://github.com/moonshine-ai/moonshine , 변환본 https://github.com/k2-fsa/sherpa-onnx/releases/tag/asr-models
- 실행기: ONNX Runtime Web 1.31.1 (MIT) https://github.com/microsoft/onnxruntime
- `phrases.json`: 대답마다 인정할 표현을 모델의 글자 조각 번호로 바꾼 것. 고치려면 `tools/make_phrases.py`를 실행합니다.
- `worker.js`: 받아쓰기를 하지 않고, 나올 만한 대답마다 점수를 매겨 가장 가까운 것을 고릅니다.
- `tokens.json`: AI 대화처럼 미리 만들어 두지 않은 문장을 글자 조각으로 나누는 표. Moonshine의 공식 꾸러미에서 가져왔습니다 (MIT) https://pypi.org/project/useful-moonshine-onnx/
