"""Apply a visually annotated batch and generate a contact sheet for crop review."""
import importlib.util
import json
from pathlib import Path
import sys

from PIL import Image, ImageDraw

module_path = Path(__file__).with_name("extract-pdf-products.py")
spec = importlib.util.spec_from_file_location("extract", module_path)
extract = importlib.util.module_from_spec(spec)
spec.loader.exec_module(extract)
pdf, batch_file, *options = sys.argv[1:]
source = Path(batch_file)
batch = json.loads(source.read_text(encoding="utf-8-sig"))
with extract.fitz.open(extract.SOURCES / pdf) as document:
    pages = {}
    for page, annotations in batch.items():
        if not annotations:
            pages[page] = {"status": "excluded"}
            continue
        scale = document[int(page)-1].rect.width / (396 if document[0].rect.width > document[0].rect.height else 326)
        rows = []
        for name, model, visual, category, box, issues in annotations:
            x0, y0, x1, y1 = box
            rows.append(dict(
                sourceName=name, name=name, model=model or None, visual=visual,
                category=category, bbox=[x0*scale,(y0-16)*scale,x1*scale,(y1-16)*scale],
                confidence="medium", printedPage=None, series=None,
                branding="Supplier catalogue; preserve original equipment marks",
                issues=issues, potentialDuplicates=[], specifications={}, cropReviewed="--reviewed" in options,
                status="needs-review", reason="Supplier image publication permission and product availability unconfirmed."
            ))
        pages[page] = {"status": "reviewed" if "--reviewed" in options else "crop extracted; verify crop", "candidates": rows}
decision_path = source.with_suffix(".decisions.json")
extract.save_json(decision_path, {pdf: pages})
extract.apply_decisions(decision_path)
manifest = json.loads((extract.ROOT / "PDF_PRODUCT_MANIFEST.json").read_text(encoding="utf-8"))
rows = sorted((r for r in manifest["candidates"] if r["sourcePdf"] == pdf and str(r["page"]) in batch), key=lambda r:(r["page"],r["position"]))
cols = 5
sheet = Image.new("RGB", (1100, 160*max(1,(len(rows)+cols-1)//cols)), "white")
draw = ImageDraw.Draw(sheet)
for index, row in enumerate(rows):
    x, y = index%cols*220,index//cols*160
    draw.text((x+2,y+1),f'{row["page"]}/{row["position"]} {row["model"] or ""} {row["name"]}',fill="black")
    draw.text((x+2,y+14),row["category"],fill="black")
    with Image.open(extract.ROOT / row["imagePath"]) as im:
        im.thumbnail((214,130))
        sheet.paste(im,(x,y+28))
sheet.save(source.with_suffix(".jpg"),quality=91)
