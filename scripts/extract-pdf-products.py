import hashlib
import json
from pathlib import Path

import pymupdf as fitz
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
SOURCES = ROOT / "More products"
STAGE = ROOT / ".catalog-import"
CHECKPOINT = ROOT / "PDF_IMPORT_PROGRESS.json"


def save_json(path, value):
    temp = path.with_suffix(".tmp")
    temp.write_text(json.dumps(value, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    temp.replace(path)


def inventory():
    STAGE.mkdir(exist_ok=True)
    progress = json.loads(CHECKPOINT.read_text(encoding="utf-8")) if CHECKPOINT.exists() else {}
    previous = {entry["file"]: entry for entry in progress.get("pdfs", [])}
    files = []
    for source in sorted(SOURCES.rglob("*.pdf")):
        name = source.relative_to(SOURCES).as_posix()
        digest = hashlib.sha256(source.read_bytes()).hexdigest()
        old = previous.get(name)
        if old and old["sha256"] != digest:
            raise ValueError(f"Source changed since checkpoint: {name}")
        with fitz.open(source) as document:
            page_count = len(document)
            entry = old or {
                "file": name, "sha256": digest, "pageCount": page_count,
                "completedPages": [], "pendingPages": list(range(1, page_count + 1)),
            }
            files.append(entry)
            folder = STAGE / digest[:12]
            folder.mkdir(exist_ok=True)
            index = folder / "layout.json"
            if index.exists():
                continue
            layouts = []
            for page in document:
                layouts.append({
                    "page": page.number + 1, "size": list(page.rect)[2:],
                    "text": [{"bbox": block[:4], "text": block[4]} for block in page.get_text("blocks") if block[6] == 0],
                    "images": [{key: image[key] for key in ("bbox", "width", "height", "xref", "transform")}
                               for image in page.get_image_info(xrefs=True)],
                    "vectorPaths": len(page.get_drawings()),
                })
            save_json(index, layouts)
    progress.update(pdfs=files, stage=progress.get("stage", "layout indexed; visual review pending"))
    for key in ("extractedProductCount", "reviewedProductCount", "duplicateCount", "heldForReviewCount"):
        progress.setdefault(key, 0)
    progress.setdefault("errors", [])
    save_json(CHECKPOINT, progress)
    return files



def perceptual_hash(image):
    gray = image.convert("L").resize((9, 8), Image.Resampling.LANCZOS)
    bits = 0
    for y in range(8):
        for x in range(8):
            bits = (bits << 1) | (gray.getpixel((x, y)) > gray.getpixel((x + 1, y)))
    return f"{bits:016x}"


def export_candidate(document, entry, decision):
    page = document[decision["page"] - 1]
    rect = fitz.Rect(decision["bbox"]) & page.rect
    image_info = page.get_image_info(xrefs=True)
    if "imageIndex" in decision:
        item = image_info[decision["imageIndex"]]
        rect = fitz.Rect(item["bbox"]) & page.rect
        # Page rendering preserves placement, masks, reflections and any visible supplier marks.
        dpi_scale = min(item["width"] / rect.width, item["height"] / rect.height)
    elif len(image_info) == 1:
        item = image_info[0]
        extent = fitz.Rect(item["bbox"])
        dpi_scale = min(item["width"] / extent.width, item["height"] / extent.height)
    else:
        dpi_scale = 3
    scale = min(dpi_scale, 1600 / max(rect.width, rect.height))
    pixmap = page.get_pixmap(matrix=fitz.Matrix(scale, scale), clip=rect, alpha=False)
    image = Image.frombytes("RGB", (pixmap.width, pixmap.height), pixmap.samples)
    if outline := decision.get("cropOutline"):
        # Clip only surrounding page areas. Keep every pixel inside the reviewed outline.
        alpha = Image.new("L", image.size)
        ImageDraw.Draw(alpha).polygon(
            [((x * scale) - pixmap.x, (y * scale) - pixmap.y) for x, y in outline], fill=255
        )
        image.putalpha(alpha)
    image.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
    import_id = f'{entry["sha256"][:12]}-p{decision["page"]:03d}-{decision["position"]:02d}'
    target = STAGE / "staging" / f"{import_id}.png"
    target.parent.mkdir(exist_ok=True)
    image.save(target, optimize=True)
    return {
        **decision, "id": import_id, "sourcePdf": entry["file"],
        "crop": list(rect), "imagePath": target.relative_to(ROOT).as_posix(),
        "dimensions": list(image.size),
        "nativeDimensions": [round(rect.width * dpi_scale), round(rect.height * dpi_scale)],
        "sha256": hashlib.sha256(target.read_bytes()).hexdigest(),
        "pixelSha256": hashlib.sha256(image.tobytes()).hexdigest(),
        "perceptualHash": perceptual_hash(image),
        "lowResolution": min(image.size) < 300,
    }


def apply_decisions(decision_file):
    entries = inventory()
    path = ROOT / "PDF_PRODUCT_MANIFEST.json"
    manifest = json.loads(path.read_text(encoding="utf-8")) if path.exists() else {"pages": {}, "candidates": []}
    decisions = json.loads(decision_file.read_text(encoding="utf-8-sig"))
    for entry in entries:
        pages = manifest["pages"].setdefault(entry["file"], {str(p): "pending" for p in range(1, entry["pageCount"] + 1)})
        batch = decisions.get(entry["file"], {})
        if not batch:
            continue
        with fitz.open(SOURCES / entry["file"]) as document:
            for page, record in batch.items():
                crops = [
                    export_candidate(document, entry, {**row, "page": int(page), "position": position})
                    for position, row in enumerate(record.get("candidates", []), 1)
                ]
                manifest["candidates"] = [
                    row for row in manifest["candidates"]
                    if row["sourcePdf"] != entry["file"] or row["page"] != int(page)
                ] + crops
                pages[page] = record["status"]
    save_json(path, manifest)
    progress = json.loads(CHECKPOINT.read_text(encoding="utf-8"))
    for entry in progress["pdfs"]:
        pages = manifest["pages"][entry["file"]]
        entry["completedPages"] = [int(page) for page, status in pages.items() if status in ("reviewed", "excluded")]
        entry["pendingPages"] = [int(page) for page, status in pages.items() if status not in ("reviewed", "excluded")]
    rows = manifest["candidates"]
    progress.update(
        stage="private extraction and visual review",
        extractedProductCount=len(rows),
        reviewedProductCount=sum(bool(row.get("cropReviewed")) for row in rows),
        duplicateCount=sum(row["status"] == "duplicate" for row in rows),
        heldForReviewCount=sum(row["status"] == "needs-review" for row in rows),
    )
    save_json(CHECKPOINT, progress)


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--decisions", type=Path)
    args = parser.parse_args()
    if args.decisions:
        apply_decisions(args.decisions)
    else:
        for file in inventory():
            print(f'{file["file"]}: {file["pageCount"]} pages')
