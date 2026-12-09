"""Render bounded review sheets for pending PDF pages."""
import argparse
from pathlib import Path

import pymupdf as fitz
from PIL import Image, ImageDraw

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("pdf")
parser.add_argument("start", type=int)
parser.add_argument("end", type=int)
args = parser.parse_args()
with fitz.open(root / "More products" / args.pdf) as doc:
    pages = range(args.start, min(args.end, len(doc)) + 1)
    width, height = (400, 300) if doc[0].rect.width > doc[0].rect.height else (330, 488)
    sheet = Image.new("RGB", (width * 3, height * ((len(pages) + 2) // 3)), "#dedede")
    draw = ImageDraw.Draw(sheet)
    for index, number in enumerate(pages):
        page = doc[number - 1]
        zoom = (width - 4) / page.rect.width
        bitmap = page.get_pixmap(matrix=fitz.Matrix(zoom, zoom), alpha=False)
        x, y = index % 3 * width, index // 3 * height
        sheet.paste(Image.frombytes("RGB", (bitmap.width, bitmap.height), bitmap.samples), (x, y + 16))
        draw.text((x + 4, y + 1), str(number), fill="black")
    sheet.save(root / ".catalog-import" / "review-batch.jpg", quality=92)
