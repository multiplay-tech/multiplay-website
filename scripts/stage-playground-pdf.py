"""Associate visually confirmed Corecap playground listings with their placed images."""
import argparse
import importlib.util
import re
from pathlib import Path

from PIL import Image, ImageDraw

spec = importlib.util.spec_from_file_location("extract", Path(__file__).with_name("extract-pdf-products.py"))
extract = importlib.util.module_from_spec(spec)
spec.loader.exec_module(extract)
pdf = "CORECAP PLAYGROUND & OUTDOOR.pdf"
MODEL = re.compile(r"^[A-Z]{2,5}\s*[- ]?\s*\d{1,4}[A-Z]?$")


def placed_items(page):
    lines = []
    for block in page.get_text("dict", flags=0)["blocks"]:
        for line in block.get("lines", []):
            value = "".join(span["text"] for span in line["spans"]).strip()
            if value:
                lines.append((extract.fitz.Rect(line["bbox"]), value))
    images = page.get_image_info(xrefs=True)
    result = []
    for model_box, model in lines:
        if not MODEL.fullmatch(model):
            continue
        eligible = []
        for index, image in enumerate(images):
            rectangle = extract.fitz.Rect(image["bbox"])
            dy = model_box.y0 - rectangle.y1
            dx = abs((model_box.x0 + model_box.x1 - rectangle.x0 - rectangle.x1) / 2)
            if -8 <= dy <= 70 and dx <= max(65, rectangle.width / 2):
                eligible.append((max(0, dy) + dx / 3, index, rectangle))
        if not eligible:
            continue
        _, index, rectangle = min(eligible)
        titles = []
        for rect, value in lines:
            dy = rectangle.y0 - rect.y1
            dx = abs((rect.x0 + rect.x1 - rectangle.x0 - rectangle.x1) / 2)
            if -4 <= dy <= 50 and dx <= 65 and not MODEL.fullmatch(value):
                titles.append((max(0,dy) + dx / 4, value))
        if titles:
            result.append((model, min(titles)[1], index, rectangle, model_box))
    return result


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("start", type=int)
    parser.add_argument("end", type=int)
    args = parser.parse_args()
    with extract.fitz.open(extract.SOURCES / pdf) as doc:
        for i in range(args.start,args.end+1):
            print(i, " | ".join(f"{model}={title} [{index}]" for model,title,index,_,_ in placed_items(doc[i-1])))
