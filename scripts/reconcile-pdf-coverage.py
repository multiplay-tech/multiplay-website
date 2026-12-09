"""Reconcile reviewed source listings and write private import coverage."""
import csv
import hashlib
import json
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

# Listing counts from a second pass over the source page sheets, including excluded pages.
# The two colour views of XB-5816 are one printed listing on Fitness page 7.
SOURCE_COUNTS = {
    "corecap 2.pdf": [0] + [1] * 71,
    "CORECAP FITNESS.pdf": [
        0,0,0,1,1,1,1,0,4,4,4,0,4,4,4,4,4,4,4,3,0,4,4,4,4,4,5,4,3,2,
        1,2,7,5,6,6,3,6,6,6,6,6,6,6,4,5,4,0,0,0,
    ],
    "CORECAP PLAYGROUND & OUTDOOR.pdf": [
        0,0,0,0,6,6,6,6,6,6,4,6,6,2,6,6,6,2,6,6,6,6,0,6,4,6,0,6,6,6,
        6,6,6,1,0,4,2,1,6,4,10,0,0,0,
    ],
    "Garden bench brochure - 2026.pdf": [0,0] + [1] * 10 + [0],
}

MATCHED = {
    ("corecap 2.pdf",24,1): "multi-station-gym-several-weight-stacks-seats-and-cable-attachments",
    ("CORECAP FITNESS.pdf",33,1): "dumbbell-pair-black-hexagonal-flat-pair",
}

PROPOSED_CATEGORIES = {
    "sports-equipment": "Dedicated court equipment, training hurdles and punching stands",
    "flooring": "Installed turf, tile and resilient surfacing systems",
    "recreation-tables": "Dedicated billiards, table tennis and tabletop games",
}

# The crop contact sheets show adjacent printed matter on these views.
CROP_HOLD = {
    "corecap 2.pdf": {13,14,15,16,18,19,21,23,24,29,41,42,45,53,55,60,65,66,67,68,70,71},
    "CORECAP FITNESS.pdf": {20,22,23,24,25,26,27,28,29,30,32,34,35,36,37,38,39,40,41,42,43,44,45,46,47},
    "CORECAP PLAYGROUND & OUTDOOR.pdf": {7,20,22,26,28,29,30,34,39},
    "Garden bench brochure - 2026.pdf": set(range(3,13)),
}


def load(name):
    return json.loads((ROOT / name).read_text(encoding="utf-8"))


def save(name, value):
    path = ROOT / name
    temp = path.with_suffix(".tmp")
    temp.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    temp.replace(path)


def main():
    progress = load("PDF_IMPORT_PROGRESS.json")
    manifest = load("PDF_PRODUCT_MANIFEST.json")
    products = load("src/data/client-identified.json")
    slugs = {p["slug"]: p for p in products}
    rows = sorted(manifest["candidates"], key=lambda r: (r["sourcePdf"].casefold(),r["page"],r["position"]))
    observed = Counter()
    counts = Counter()
    coverage = []
    pending_pages = 0
    for row in rows:
        pdf, page, pos = row["sourcePdf"], row["page"], row["position"]
        alternate = (pdf,page,pos) == ("CORECAP FITNESS.pdf",7,2)
        if not alternate:
            observed[pdf,page] += 1
        if hashlib.sha256((ROOT / row["imagePath"]).read_bytes()).hexdigest() != row["sha256"]:
            raise ValueError(f"Staged image changed: {row['id']}")
        if not row.get("cropReviewed"):
            raise ValueError(f"Crop not visually checked: {row['id']}")
        slug = MATCHED.get((pdf,page,pos),"")
        if page in CROP_HOLD.get(pdf,set()):
            issue = "Page crop requires a clean original or review for residual brochure content before release"
            if issue not in row["issues"]:
                row["issues"].append(issue)
        if (pdf,page,pos) == ("CORECAP FITNESS.pdf",40,6) and "Person visible in product illustration" not in row["issues"]:
            row["issues"].append("Person visible in product illustration")
        row.pop("websiteSlug",None)
        if slug:
            if slug not in slugs or slugs[slug]["category"] != row["category"]:
                raise ValueError(f"Invalid website match: {row['id']}")
            row.update(status="existing-product",websiteSlug=slug,reason="Same product image confirmed visually. Existing listing retained; brochure view adds no clean alternate.")
        elif alternate:
            row.update(status="duplicate",reason="Alternate colour view of the same printed XB-5816 listing; both views remain private.")
        else:
            row["status"] = "needs-review"
            row["reason"] = row["reason"].split(" Additional checks:")[0]
            issues = row.get("issues",[])
            verification = [issue for issue in issues if re.search("person|people|child|clip|crop|text|watermark|diagram|letter|fragment|rights",issue,re.I)]
            if row.get("duplicateShortlist"):
                verification.append("Resolve remaining duplicate shortlist before release")
            if verification:
                row["reason"] += " Additional checks: " + "; ".join(verification) + "."
            row["description"] = row["visual"].rstrip(".") + "."
            row["proposedSlug"] = re.sub(r"[^a-z0-9]+","-",row["name"].lower()).strip("-") + "-" + row["id"]
        counts[row["status"]] += 1
        coverage.append({
            "PDF filename":pdf, "Page number":page, "Product name":row["name"],
            "Model number":row["model"] or "", "Extracted PNG path":row["imagePath"],
            "Website product slug":slug,"Website product URL":f"/products/{slug}" if slug else "",
            "Category":row["category"],"Final disposition":row["status"],
            "Reason if unpublished":row["reason"],"Visual verification status":"Source and crop inspected; see review issues",
        })
    for pdf in progress["pdfs"]:
        name = pdf["file"]
        source = ROOT / "More products" / name
        if hashlib.sha256(source.read_bytes()).hexdigest()!=pdf["sha256"]:
            raise ValueError(f"Source hash changed: {name}")
        expected = SOURCE_COUNTS[name]
        if len(expected)!=pdf["pageCount"]:
            raise ValueError(f"Page count differs: {name}")
        pending_pages += len(pdf["pendingPages"])
        for n,count in enumerate(expected,1):
            if observed[name,n] != count:
                raise ValueError(f"{name} page {n}: found {observed[name,n]}, expected {count}")
            status = manifest["pages"][name][str(n)]
            if status != ("reviewed" if count else "excluded"):
                raise ValueError(f"Incorrect visual disposition: {name} page {n}")
    if pending_pages:
        raise ValueError(f"{pending_pages} pending pages")
    manifest["sourceListingCounts"] = SOURCE_COUNTS
    manifest["proposedCategories"] = PROPOSED_CATEGORIES
    save("PDF_PRODUCT_MANIFEST.json",manifest)
    with (ROOT / "PDF_PRODUCT_COVERAGE_REPORT.csv").open("w",encoding="utf-8-sig",newline="") as dest:
        writer=csv.DictWriter(dest,fieldnames=list(coverage[0]))
        writer.writeheader()
        writer.writerows(coverage)
    progress.update(stage="Page coverage reconciled; publication awaiting supplier approvals and outstanding crop/duplicate review",
                    errors=["Supplier permission and product availability unconfirmed.",
                            "Some candidates need clean source images, crop correction or further duplicate confirmation."],
                    duplicateCount=counts["duplicate"],heldForReviewCount=counts["needs-review"],
                    reviewedProductCount=len(rows),distinctSourceListingCount=sum(observed.values()),
                    matchedExistingCount=counts["existing-product"])
    save("PDF_IMPORT_PROGRESS.json",progress)
    print(f"{sum(observed.values())} source listings, {len(rows)} crops, {counts['existing-product']} existing matches, {counts['duplicate']} alternate duplicate, {counts['needs-review']} held.")


if __name__ == "__main__":
    main()
