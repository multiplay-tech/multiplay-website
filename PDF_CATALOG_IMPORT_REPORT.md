# PDF catalogue import report

The reviewed source contains 425 product listings across 179 pages. The manifest accounts for each listing, with a second crop for the XB-5816 spin bike colour view. Publication is on hold because Corecap and Flowtech image permissions and product availability have not been established. No supplier prices, contact information, source PDFs or private crops were added to the public site.

## Source coverage

| PDF | Pages | Pages with listings | Non-listing pages | Listings | Staged PNGs | Pending pages |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| corecap 2.pdf | 72 | 71 | 1 | 71 | 71 | 0 |
| CORECAP FITNESS.pdf | 50 | 41 | 9 | 166 | 167 | 0 |
| CORECAP PLAYGROUND & OUTDOOR.pdf | 44 | 34 | 10 | 178 | 178 | 0 |
| Garden bench brochure - 2026.pdf | 13 | 10 | 3 | 10 | 10 | 0 |
| Total | 179 | 156 | 23 | 425 | 426 | 0 |

The page count pass used the original rendered source pages. It counted each labelled product separately on grid pages and excluded contents, series covers, client logos, installation spreads and unlabelled promotional overviews. Same-model insets, demonstrations and colour views were counted with their corresponding listing. The reconciliation script checks these source counts page by page against the manifest, then verifies the original PDF hashes and staged PNG hashes.

## Dispositions

| Disposition | Source listings | PNG views |
| --- | ---: | ---: |
| Published as new products | 0 | 0 |
| Matched to existing product | 2 | 2 |
| Held for human review | 423 | 423 |
| Same-model extra colour view | 0 | 1 |
| Total | 425 | 426 |

The two confirmed matches were visually checked against their published photos. No alternate images were added.

| Source listing | Existing website slug | Decision |
| --- | --- | --- |
| corecap 2.pdf, page 24, Multi Gym with Leg Curl and Extension | `multi-station-gym-several-weight-stacks-seats-and-cable-attachments` | Same product image. Keep the existing clean image. |
| CORECAP FITNESS.pdf, page 33, Hex Dumbbell | `dumbbell-pair-black-hexagonal-flat-pair` | Same pictured pair. Keep the existing image. |
| CORECAP FITNESS.pdf, page 7, XB-5816 | — | Keep both brochure colours together in private staging. Existing U020 was visually compared and showed a different drive cover and frame. |

Duplicate shortlisting covered every staged crop, other PDF candidates, and 543 published or prior-review reference images. Strong matches and selected visually similar models were compared side by side. Unresolved similarities remain in the manifest and need confirmation before release. The total of 425 measures source listings rather than a verified count of unique sellable models.

The private review list is in `PDF_PRODUCT_COVERAGE_REPORT.csv`. The PNGs, crop coordinates, source provenance and duplicate shortlists are indexed in `PDF_PRODUCT_MANIFEST.json`. Some crops, including the watermarked bench references and images with nearby text, people or callouts, need a clean replacement or further crop review. Those images remain private. Confirm availability of complete assembled benches because their brochure covers a raw-material offer.

## Catalogue counts

| Category | Previous | Added | Merged | Final |
| --- | ---: | ---: | ---: | ---: |
| Outdoor Play | 88 | 0 | 0 | 88 |
| Multiplay Systems | 18 | 0 | 0 | 18 |
| Outdoor Gym | 97 | 0 | 0 | 97 |
| Indoor Play | 0 | 0 | 0 | 0 |
| Gym Equipment | 137 | 0 | 0 | 137 |
| Pool Slides | 0 | 0 | 0 | 0 |
| Park Furniture | 6 | 0 | 0 | 6 |
| Accessories & Other | 60 | 0 | 0 | 60 |
| Total | 406 | 0 | 0 | 406 |

The published catalogue has 475 images. There are no new live categories. The manifest proposes Sports Equipment for court and training gear, Flooring for installed surface materials, and Recreation Tables for tabletop games, subject to approved products and representative images. Existing URLs and the audit generator retain their current data sources. Public import and route verification for new product pages remain pending supplier approval.

## Reproduction

The recoverable baseline is `b6edd27` on `codex/feat-pdf-catalogue-expansion`. With Python 3.12, install PyMuPDF 1.26.7 and Pillow 12.0.0. The local batch decisions and images are under `.catalog-import` and ignored by Git.

- Run `python scripts/extract-pdf-products.py` to verify source hashes and index the layouts.
- Use `scripts/pdf-review-sheet.py` for bounded original page sheets and `scripts/stage-pdf-review-batch.py` or `scripts/stage-playground-batch.py` for reviewed crop batches.
- Run `python scripts/shortlist-pdf-duplicates.py` and then `python scripts/reconcile-pdf-coverage.py` to regenerate the coverage CSV and checkpoint after batch changes.


## Validation

- TypeScript, ESLint, catalogue validation and production build passed. Next.js generated 427 static pages.
- The local production browser rendered the homepage and 406-product catalogue. The Gym Equipment filter returned 137 products and Load More increased the first page from 24 to 48.
- Search exposed links to both matched products under Gym Equipment. Both detail pages resolved, displayed images and exposed enquiry buttons. No enquiry was sent.
- No new public routes, imported images or categories exist to verify.
