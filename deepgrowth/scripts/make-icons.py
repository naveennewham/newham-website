# Draws the PNG/ICO icons and the share image from the logo geometry (public/favicon.svg).
# Run from this folder: python3 scripts/make-icons.py   (needs Pillow)
from PIL import Image, ImageDraw, ImageFont
import os

TEAL, CYAN, DEEP, WHITE = (0, 93, 108), (51, 207, 231), (3, 25, 31), (255, 255, 255)
BARS = [(7, 24, 13, 12), (25.5, 15, 13, 21), (44, 4, 13, 32)]
ROOTS = [(7, 40, 13, 6), (25.5, 40, 13, 11), (44, 40, 13, 18)]

def mark(d, ox, oy, s, bar=WHITE, root=CYAN):
    for rects, col in ((BARS, bar), (ROOTS, root)):
        for x, y, w, h in rects:
            d.rounded_rectangle([ox + x * s, oy + y * s, ox + (x + w) * s, oy + (y + h) * s], radius=3 * s, fill=col)

def icon(size):
    big = size * 4
    im = Image.new('RGBA', (big, big), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, big - 1, big - 1], radius=big * 14 / 64, fill=TEAL)
    s = big * .625 / 64
    mark(d, big * 12 / 64, big * 12 / 64, s)
    return im.resize((size, size), Image.LANCZOS)

os.makedirs('public/images', exist_ok=True)
icon(32).save('public/favicon-32.png')
icon(180).save('public/apple-touch-icon.png')
icon(192).save('public/icon-192.png')
icon(512).save('public/icon-512.png')
icon(48).save('public/favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])

# Share image, 1200x630: mark, name and line on the dark hero colour.
W, H = 1200, 630
og = Image.new('RGB', (W * 2, H * 2), DEEP)
d = ImageDraw.Draw(og)
mark(d, 160, 330, 5.2)
def font(size, bold=True):
    for p in ('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf' if bold else '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',
              '/System/Library/Fonts/Helvetica.ttc', '/Library/Fonts/Arial Bold.ttf'):
        if os.path.exists(p): return ImageFont.truetype(p, size)
    return ImageFont.load_default()
f = font(190)
d.text((560, 390), 'Deep', font=f, fill=CYAN)
d.text((560 + d.textlength('Deep', font=f), 390), 'Growth', font=f, fill=WHITE)
d.text((564, 640), 'Deeper roots. Higher growth.', font=font(76), fill=WHITE)
d.text((564, 770), 'Website, AI marketing and lead generation, from Newham.', font=font(48, False), fill=(195, 211, 216))
og.resize((W, H), Image.LANCZOS).save('public/images/og-deepgrowth.jpg', quality=88)
print('icons written')
