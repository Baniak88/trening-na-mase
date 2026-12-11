"""PNG hero renders -> WebP (alpha kept), cropped to the figure with a small margin; the PNGs are removed."""
import glob, os
from PIL import Image
for f in glob.glob('img/hero/*.png'):
    im = Image.open(f).convert('RGBA')
    x0, y0, x1, y1 = im.getchannel('A').point(lambda a: 255 if a > 10 else 0).getbbox()
    m = int(0.04 * max(x1 - x0, y1 - y0))
    im = im.crop((max(0, x0 - m), max(0, y0 - m), min(im.width, x1 + m), min(im.height, y1 + m)))
    if im.height > 720: im = im.resize((round(im.width * 720 / im.height), 720), Image.LANCZOS)
    im.save(f[:-4] + '.webp', 'WEBP', quality=82, method=6)
    os.remove(f)
