#!/usr/bin/env python3
"""동작 그림(sheets)을 게임용 그림(game)으로 바꾸고 규격을 검사한다.

사용법:  python3 tools/prepare_sheets.py            # 모두
         python3 tools/prepare_sheets.py dino bear  # 골라서
필요한 것: pip install pillow numpy

하는 일: 배경색 지우기 → 키와 발 높이 맞추기 → 칸마다 검사 → game/N.webp 저장 → characters/manifest.json 갱신
"오류"가 하나라도 있는 장은 저장하지 않으므로 그 장을 다시 그려야 한다.
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent / "characters"
NAMES = ["dino", "bear", "rabbit", "cat", "chick", "pig", "penguin"]
COLS, ROWS, OUT = 4, 3, 384          # 칸 수와 게임용 한 칸 크기
TALL, FOOT = 0.65, 0.12              # 선 키와 발바닥 높이 (칸에 대한 비율)
# 서 있지 않거나 떠 있어서 키·발 높이 검사를 하지 않는 칸 (장: {(줄, 칸)})
FREE = {2: {(0, 0), (0, 1), (0, 2), (0, 3)}, 3: {(1, 0), (1, 1), (1, 2), (1, 3), (2, 0), (2, 1), (2, 2), (2, 3)},
        4: {(0, 1), (0, 3), (1, 2), (1, 3)}, 5: {(1, 2), (2, 0), (2, 1), (2, 2)}}


def cutout(im):
    """배경을 투명하게. 이미 투명한 그림이면 그대로 쓴다."""
    a = np.asarray(im.convert("RGBA")).astype(np.float32)
    if (a[..., 3] < 10).mean() > 0.15:
        return a
    h, w = a.shape[:2]
    edge = np.concatenate([a[:6].reshape(-1, 4), a[-6:].reshape(-1, 4), a[:, :6].reshape(-1, 4), a[:, -6:].reshape(-1, 4)])[:, :3]
    bg = np.median(edge, axis=0)
    dist = np.sqrt(((a[..., :3] - bg) ** 2).sum(-1))
    alpha = np.clip((dist - 60) / 90, 0, 1)
    # 가장자리에 밴 배경색 빼기
    soft = np.maximum(alpha, 0.05)[..., None]
    rgb = np.where((alpha < 1)[..., None], np.clip((a[..., :3] - bg * (1 - soft)) / soft, 0, 255), a[..., :3])
    return np.dstack([rgb, alpha * 255])


def bounds(alpha):
    ys, xs = np.where(alpha > 90)
    return None if len(ys) < 50 else (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)


def sheet(name, n):
    src = next((p for e in ("png", "webp", "jpg", "jpeg") if (p := ROOT / name / "sheets" / f"{name}_{n}.{e}").exists()), None)
    if not src:
        return None
    im = Image.open(src)
    errors, warns = [], []
    if im.width < 1400:
        warns.append(f"그림이 작습니다 ({im.width}x{im.height}). 가로 2048 이상을 권합니다.")
    a = cutout(im)
    clear = (a[..., 3] < 10).mean()
    if clear < 0.3:
        errors.append("배경이 한 가지 색이 아니어서 지울 수 없습니다.")
    cw, ch = im.width / COLS, im.height / ROWS
    cells, std = {}, []
    for r in range(ROWS):
        for c in range(COLS):
            x0, y0, x1, y1 = round(c * cw), round(r * ch), round((c + 1) * cw), round((r + 1) * ch)
            cell = a[y0:y1, x0:x1]
            b = bounds(cell[..., 3])
            at = f"{r + 1}번째 줄 {c + 1}번째 칸"
            if not b:
                errors.append(f"{at}: 비어 있습니다.")
                continue
            hh, ww = cell.shape[:2]
            if b[0] <= 2 or b[1] <= 2 or b[2] >= ww - 2 or b[3] >= hh - 2:
                errors.append(f"{at}: 그림이 칸 가장자리에 닿거나 옆 칸으로 넘어갔습니다.")
            cells[r, c] = (cell, b, hh, ww)
            if (r, c) not in FREE.get(n, set()):
                std.append((b[3] - b[1], hh - b[3]))
    if not std or errors:
        return errors, warns, None
    tall = float(np.median([s[0] for s in std]))
    foot = float(np.median([s[1] for s in std]))
    for (r, c), (cell, b, hh, ww) in cells.items():
        if (r, c) in FREE.get(n, set()):
            continue
        if abs((b[3] - b[1]) / tall - 1) > 0.12:
            warns.append(f"{r + 1}번째 줄 {c + 1}번째 칸: 키가 다른 칸과 {((b[3] - b[1]) / tall - 1) * 100:+.0f}% 다릅니다.")
        if abs((hh - b[3]) - foot) / hh > 0.04:
            warns.append(f"{r + 1}번째 줄 {c + 1}번째 칸: 발 높이가 다른 칸과 다릅니다.")
    # 선 키 65%, 발 높이 12%로 맞춰 다시 배치
    k = TALL * OUT / tall
    out = Image.new("RGBA", (OUT * COLS, OUT * ROWS))
    for (r, c), (cell, b, hh, ww) in cells.items():
        pic = Image.fromarray(cell.clip(0, 255).astype(np.uint8), "RGBA")
        pic = pic.resize((max(1, round(ww * k)), max(1, round(hh * k))), Image.LANCZOS)
        box = Image.new("RGBA", (OUT, OUT))
        box.paste(pic, (round(OUT / 2 - ww * k / 2), round(OUT * (1 - FOOT) - (hh - foot) * k)))
        out.paste(box, (c * OUT, r * OUT))
    return errors, warns, out


def main():
    names = sys.argv[1:] or NAMES
    bad = 0
    for name in names:
        if name not in NAMES:
            sys.exit(f"모르는 캐릭터입니다: {name}. 쓸 수 있는 이름: {', '.join(NAMES)}")
        for n in range(1, 6):
            res = sheet(name, n)
            if res is None:
                continue
            errors, warns, out = res
            print(f"[{name}_{n}] " + ("오류" if errors else "확인 필요" if warns else "좋음"))
            for e in errors:
                print("   오류:", e)
            for w in warns:
                print("   확인:", w)
            if out:
                p = ROOT / name / "game"
                p.mkdir(exist_ok=True)
                out.save(p / f"{n}.webp", quality=90, method=6)
            bad += bool(errors)
    have = {k: ns for k in NAMES if (ns := [n for n in range(1, 6) if (ROOT / k / "game" / f"{n}.webp").exists()])}
    (ROOT / "manifest.json").write_text(json.dumps({"characters": have}, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print("게임에 쓰이는 그림:", have or "아직 없음")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
