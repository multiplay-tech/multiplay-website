"""Apply product identities confirmed against the original playground pages."""
import argparse
import json
import math

from PIL import Image, ImageDraw
from pathlib import Path

# Reuse the placement reader without copying the extraction pipeline.
import importlib.util
spec = importlib.util.spec_from_file_location("layout", Path(__file__).with_name("stage-playground-pdf.py"))
layout = importlib.util.module_from_spec(spec)
spec.loader.exec_module(layout)
extract, pdf = layout.extract, layout.pdf

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("batch", type=Path)
parser.add_argument("--reviewed", action="store_true")
args = parser.parse_args()
batch = json.loads(args.batch.read_text(encoding="utf-8-sig"))
pages = {}
with extract.fitz.open(extract.SOURCES / pdf) as doc:
    for number, rows in batch.items():
        page = doc[int(number)-1]
        images = page.get_image_info(xrefs=True)
        result = []
        for model, name, visual, category, x, y, *issues in rows:
            point = extract.fitz.Point(x * page.rect.width / 326, (y-16) * page.rect.width / 326)
            closest = min(
                ((math.hypot((box.x0+box.x1)/2-point.x,(box.y0+box.y1)/2-point.y), i, box)
                 for i, obj in enumerate(images) if (box := extract.fitz.Rect(obj["bbox"])).contains(point)
                 or (box + (-65,-65,65,65)).contains(point)),
                default=None,
            )
            if closest is None:
                raise ValueError(f"No image at reviewed point {number} {name}: {(x,y)}")
            _, index, box = closest
            row = dict(sourceName=name,name=name,model=model or None,visual=visual,category=category,
                       bbox=list(box),imageIndex=index,confidence="medium",printedPage=int(number)-4,
                       series=None,branding="Corecap source",issues=issues,potentialDuplicates=[],
                       specifications={},cropReviewed=args.reviewed,status="needs-review",
                       reason="Confirm supplier image permission and product availability.")
            result.append(row)
        pages[number] = dict(status=("reviewed" if args.reviewed else "crop extracted; verify crop") if rows else "excluded",candidates=result)
decision = args.batch.with_suffix(".decisions.json")
extract.save_json(decision,{pdf:pages})
extract.apply_decisions(decision)
manifest = json.loads((extract.ROOT / "PDF_PRODUCT_MANIFEST.json").read_text(encoding="utf-8"))
rows = sorted((r for r in manifest["candidates"] if r["sourcePdf"]==pdf and str(r["page"]) in batch),key=lambda r:(r["page"],r["position"]))
sheet=Image.new("RGB",(1120,112*max(1,(len(rows)+7)//8)),"white")
draw=ImageDraw.Draw(sheet)
for i,r in enumerate(rows):
    x,y=i%8*140,i//8*112
    draw.text((x+1,y+1),f'{r["page"]} {r["model"] or ""} {r["name"][:21]}',fill="black")
    draw.text((x+1,y+14),r["category"],fill="black")
    with Image.open(extract.ROOT/r["imagePath"]) as im:
        im.thumbnail((135,84))
        sheet.paste(im,(x,y+27))
sheet.save(args.batch.with_suffix(".jpg"),quality=90)
