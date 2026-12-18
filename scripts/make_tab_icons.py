# -*- coding: utf-8 -*-
"""生成原生 tabBar 需要的 81×81 图标。"""
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "miniprogram" / "assets"
OUT.mkdir(parents=True, exist_ok=True)

SCALE = 6
SIZE = 81
CANVAS = SIZE * SCALE
INACTIVE = (144, 151, 143, 255)
ACTIVE = (27, 107, 86, 255)


def pt(x, y):
    return (x / 100 * CANVAS, y / 100 * CANVAS)


def stroke(draw, points, color, width):
    w = max(1, int(round(width / 100 * CANVAS)))
    pts = [pt(x, y) for x, y in points]
    draw.line(pts, fill=color, width=w, joint="curve")
    r = w / 2
    for x, y in (pts[0], pts[-1]):
        draw.ellipse((x - r, y - r, x + r, y + r), fill=color)


def outline_round(draw, box, radius, color, width):
    x1, y1, x2, y2 = box
    w = max(1, int(round(width / 100 * CANVAS)))
    draw.rounded_rectangle(
        (pt(x1, y1)[0], pt(x1, y1)[1], pt(x2, y2)[0], pt(x2, y2)[1]),
        radius=radius / 100 * CANVAS,
        outline=color,
        width=w,
    )


def draw_home(draw, color, width):
    stroke(draw, [(15, 48), (50, 17), (85, 48)], color, width)
    stroke(draw, [(24, 43), (24, 83), (76, 83), (76, 43)], color, width)
    # 门
    draw.rounded_rectangle(
        (pt(42, 62)[0], pt(42, 62)[1], pt(58, 83)[0], pt(58, 83)[1]),
        radius=5 / 100 * CANVAS,
        fill=color,
    )


def draw_bills(draw, color, width):
    stroke(draw, [(23, 15), (77, 15), (77, 85), (64, 77), (50, 85), (36, 77), (23, 85), (23, 15)], color, width)
    stroke(draw, [(36, 35), (64, 35)], color, width * 0.8)
    stroke(draw, [(36, 49), (58, 49)], color, width * 0.8)
    draw.ellipse((pt(36, 61)[0], pt(36, 61)[1], pt(43, 61)[0], pt(43, 61)[1]), fill=color)


def draw_categories(draw, color, width):
    outline_round(draw, (15, 15, 43, 43), 8, color, width)
    outline_round(draw, (57, 15, 85, 43), 8, color, width)
    outline_round(draw, (15, 57, 43, 85), 8, color, width)
    # 右下角用一个实心圆点，和三个轮廓块区分开
    draw.ellipse((pt(60, 60)[0], pt(60, 60)[1], pt(82, 82)[0], pt(82, 82)[1]), fill=color)


def draw_import(draw, color, width):
    stroke(draw, [(17, 52), (17, 82), (83, 82), (83, 52)], color, width)
    stroke(draw, [(50, 12), (50, 59)], color, width)
    stroke(draw, [(33, 43), (50, 60), (67, 43)], color, width)


ICONS = {
    "home": draw_home,
    "bills": draw_bills,
    "cats": draw_categories,
    "import": draw_import,
}


def main():
    for name, painter in ICONS.items():
        for active in (False, True):
            image = Image.new("RGBA", (CANVAS, CANVAS), (0, 0, 0, 0))
            draw = ImageDraw.Draw(image)
            painter(draw, ACTIVE if active else INACTIVE, 8.2 if active else 7.2)
            image = image.resize((SIZE, SIZE), Image.Resampling.LANCZOS)
            filename = f"tab-{name}{'-active' if active else ''}.png"
            image.save(OUT / filename, optimize=True)
            print(filename, (OUT / filename).stat().st_size)


if __name__ == "__main__":
    main()
