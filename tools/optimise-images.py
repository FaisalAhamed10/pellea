"""Grade and export site images as responsive WebP.
Usage: python tools/optimise-images.py <renders dir> <photos dir>
"""
import sys, pathlib
from PIL import Image, ImageEnhance

renders, photos = map(pathlib.Path, sys.argv[1:3])
out = pathlib.Path(__file__).parent.parent / "public" / "images"
out.mkdir(parents=True, exist_ok=True)
PHOTOS = {"photo-hand": "face19", "photo-dropper": "face32", "photo-towel": "face38", "photo-beach": "ed32", "photo-jar": "tex19"}

def warm(im, k=(1.03, 1.005, .965)):
    return Image.merge("RGB", [c.point(lambda v, m=m: min(255, int(v * m + .5))) for c, m in zip(im.split(), k)])

def export(im, name, widths, q=80):
    for w in widths:
        im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(out / f"{name}-{w}.webp", quality=q, method=6)

for p in sorted(renders.glob("*.png")):
    im = warm(Image.open(p).convert("RGB")); n = p.stem
    if n.startswith("tex"): im = ImageEnhance.Contrast(ImageEnhance.Brightness(im).enhance(1.1)).enhance(1.18)
    elif n.startswith(("pack", "life", "row")): im = ImageEnhance.Brightness(im).enhance(1.05)
    if n in ("life-vitc", "life-niac"): im = im.crop((60, 280, 960, 1405))  # small packs: move in closer
    export(im, n, {"hero": (1600, 2560), "hero-m": (720, 1200), "row": (1200, 2400)}.get(n, (480, 960, 1200)), 84 if n.startswith(("hero", "row")) else 80)
for name, src in PHOTOS.items():
    im = Image.open(photos / f"{src}.jpg").convert("RGB")
    tan = src in ("face19", "face32", "tex19")
    im = ImageEnhance.Color(im).enhance(.78 if tan else .85)
    export(im if tan else warm(im), name, (640, 960))
