"""
Generates icon16.png, icon48.png, icon128.png — a minimal ">_" terminal
prompt mark on a near-black rounded square, in the same monochrome +
muted-moss palette as the rest of the extension.

Run once with: python3 generate_icons.py
(Requires Pillow. Not shipped as an extension asset — safe to delete
after the PNGs are generated, or keep for regenerating icons later.)
"""

from PIL import Image, ImageDraw

BG = (8, 8, 10, 255)  # --bg
MARK = (233, 234, 230, 255)  # --text (off-white), kept neutral for icon legibility

SUPERSAMPLE = 8


def draw_icon(size: int, path: str) -> None:
    s = size * SUPERSAMPLE
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # rounded-square background
    radius = int(s * 0.22)
    draw.rounded_rectangle([0, 0, s - 1, s - 1], radius=radius, fill=BG)

    # ">" chevron
    cx, cy = s * 0.38, s * 0.50
    arm = s * 0.16
    stroke = max(2, int(s * 0.09))
    draw.line(
        [(cx - arm * 0.4, cy - arm), (cx + arm * 0.75, cy), (cx - arm * 0.4, cy + arm)],
        fill=MARK,
        width=stroke,
        joint="curve",
    )

    # "_" underscore
    uy = s * 0.66
    draw.line(
        [(s * 0.56, uy), (s * 0.74, uy)],
        fill=MARK,
        width=stroke,
    )

    img = img.resize((size, size), Image.LANCZOS)
    img.save(path)


for sz in (16, 48, 128):
    draw_icon(sz, f"../icons/icon{sz}.png")

print("done")
