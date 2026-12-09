"""Shortlist duplicate candidates without treating similarity as proof."""
import importlib.util
import json
import re
from itertools import chain
from pathlib import Path

from PIL import Image, ImageOps

spec = importlib.util.spec_from_file_location("pdf_extract", Path(__file__).with_name("extract-pdf-products.py"))
extract = importlib.util.module_from_spec(spec)
spec.loader.exec_module(extract)
root = extract.ROOT


def fingerprint(path):
    with Image.open(path) as picture:
        image = ImageOps.exif_transpose(picture).convert("RGBA")
        white = Image.new("RGBA", image.size, "white")
        white.alpha_composite(image)
        rgb = white.convert("RGB")
        return extract.perceptual_hash(rgb)


def tokens(value):
    return set(re.findall(r"[a-z0-9]+", value.lower()))


def main():
    manifest_path = root / "PDF_PRODUCT_MANIFEST.json"
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    published = json.loads((root / "src/data/client-identified.json").read_text(encoding="utf-8"))
    ledger = json.loads((root / "scripts/catalog-ledger.json").read_text(encoding="utf-8"))
    reference = []
    for product in published:
        for image in product["imageMeta"]:
            path = root / "public" / image["src"].lstrip("/")
            reference.append(dict(id=product["slug"], category=product["category"], name=product["name"],
                                  hash=fingerprint(path), exact=image["hash"], type="published"))
    for item in ledger:
        if item["status"] not in ("review", "excluded"):
            continue
        path = Path(item["source"])
        if path.exists():
            reference.append(dict(id=item["id"], category=item["category"], name=item["name"],
                                  hash=fingerprint(path), exact=None, type="prior-review"))
    candidates = manifest["candidates"]
    imported = [dict(id=row["id"], category=row["category"], name=row["name"],
                     model=row["model"], type="pdf", hash=fingerprint(root / row["imagePath"]),
                     exact=row["sha256"]) for row in candidates]
    pool = list(chain(reference, imported))
    for row, source in zip(candidates, imported):
        matches = {}
        for candidate in pool:
            if source["id"] == candidate["id"]:
                continue
            distance = (int(source["hash"], 16) ^ int(candidate["hash"], 16)).bit_count()
            exact = source["exact"] == candidate["exact"]
            model = bool(source["model"] and source["model"] == candidate.get("model"))
            words = tokens(source["name"])
            similar_name = words <= tokens(candidate["name"]) and candidate["category"] == row["category"]
            if exact or model or distance <= 7 or (similar_name and distance <= 19):
                key = (candidate["type"], candidate["id"])
                score = (not exact, not model, distance)
                if key not in matches or score < matches[key][0]:
                    matches[key] = (score, dict(id=key[1], type=key[0], name=candidate["name"],
                                                exact=exact, sameModel=model, distance=distance))
        row["duplicateShortlist"] = [match for _, match in sorted(matches.values(), key=lambda x: x[0])[:8]]
    extract.save_json(manifest_path, manifest)
    print(f"Compared {len(candidates)} staged views against {len(reference)} existing and prior-review images.")


if __name__ == "__main__":
    main()
