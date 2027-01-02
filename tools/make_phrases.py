"""말하기 놀이에서 인정할 표현을 speech/phrases.json으로 바꾼다.
사용법: python3 tools/make_phrases.py tokens.txt   (tokens.txt는 sherpa-onnx의 moonshine-tiny-en-quantized 묶음에 있다)"""
import base64, json, sys, pathlib
ITEMS = {'apple': ('apple', 'an'), 'banana': ('banana', 'a'), 'strawberry': ('strawberry', 'a'), 'milk': ('milk', ''), 'bread': ('bread', ''), 'cake': ('cake', ''), 'pizza': ('pizza', ''), 'icecream': ('ice cream', ''), 'ball': ('ball', 'a'), 'car': ('car', 'a'), 'hat': ('hat', 'a')}
P = {k: [w, f'{w}, please', f'I want {w}', f'{w} {w}'] + ([f'{a} {w}'] if a else []) for k, (w, a) in ITEMS.items()}
P |= {'hello': ['hello', 'hi', 'hello hello', 'hi there'], 'thanks': ['thank you', 'thanks', 'thank you very much'], 'bye': ['bye bye', 'goodbye', 'bye', 'see you'],
      'n1': ['one', 'one, please', 'just one'], 'n2': ['two', 'two, please'], 'n3': ['three', 'three, please'],
      'happy': ["I'm happy", 'happy', 'I am happy', 'good', "I'm good"], 'hungry': ["I'm hungry", 'hungry', 'I am hungry'], 'sleepy': ["I'm sleepy", 'sleepy', 'I am sleepy'],
      'yes': ['yes', 'yeah', 'yes yes', 'yes, I am', 'okay'], 'no': ['no', 'no no', 'nope'], 'yummy': ['yummy', 'yum', 'yum yum', 'yes', 'yes, yummy', "it's yummy"],
      'more': ['more, please', 'more', 'yes, please', 'yes'], 'nomore': ['no, thank you', 'no', 'no thanks', "I'm full"]}
for k, one, many in (('cat', 'cat', 'cats'), ('rabbit', 'rabbit', 'rabbits'), ('bear', 'bear', 'bears'), ('trex', 'dinosaur', 'dinosaurs'), ('penguin', 'penguin', 'penguins'), ('pig', 'pig', 'pigs')):
    P[k] = [f'I like {many}', many, one, f'I like {one}']
V = {}
for i, l in enumerate(open(sys.argv[1])):
    if i > 258: V.setdefault(base64.b64decode(l.rsplit(' ', 1)[0]).decode('utf8', 'ignore'), i)
def bpe(s):
    w = list('▁' + s.replace(' ', '▁'))
    while True:
        b = min(((V[w[i] + w[i + 1]], i) for i in range(len(w) - 1) if w[i] + w[i + 1] in V), default=None)
        if not b: return [V[x] for x in w]
        w[b[1]:b[1] + 2] = [w[b[1]] + w[b[1] + 1]]
out = {k: [bpe(p[0].upper() + p[1:] + e) for p in v for e in '.!?'] for k, v in P.items()}
pathlib.Path(__file__).resolve().parent.parent.joinpath('speech/phrases.json').write_text(json.dumps(out, separators=(',', ':')) + '\n')
print(len(out), '가지 대답,', sum(map(len, out.values())), '개 표현')
