# Git consolidation report

The catalogue audit, PDF import work and Gym Equipment filters were consolidated in the isolated worktree on `codex/integrate-all-features`. Its validated feature and recovery snapshot is `dac0cad2625c1c6f18e6f378dff442c7ecbcd3f0`. The final fast-forward target includes this report. Its exact commit is recorded with both branch refs in `final-state.txt` in the backup directory.

## Original state

| Branch | Original commit |
| --- | --- |
| main | b82dcd804af4c6719f4e1a10123d29ee76e478b9 |
| codex/fix-catalogue-audit | 1cb6fad9e6e98584448c92b15d119499ef01f7ca |
| codex/feat-pdf-catalogue-expansion | b6edd2756aeb47e7bb8025e46245acdf39c45a55 |
| codex/feat-gym-catalogue-filters | f0c19701f6d4bf2be680d24159f6f449312c7953 |

The only original worktree was the project directory on the gym filters branch. Its index had no staged changes. Its sole unstaged tracked file was `.gitignore`, with rules for private import staging and Python caches. Eleven untracked files consisted of seven PDF utilities, three reports or checkpoints and the detailed PDF product manifest. Relevant ignored files included the private staging tree, four root reference JPGs and two published treadmill images. The supplier PDFs were already present in Git history. There were no stashes, remotes or tracking refs.

Git ancestry proved that each branch extended the preceding branch. The integration branch started at original main and fast-forwarded once through the audit checkpoint, the audited catalogue, the gym filters commit and the newly captured working-tree snapshot. This preserved each commit without reapplying an ancestor. No merge conflicts occurred.

## Backup inventory

All refs below are local.

| Backup | Ref |
| --- | --- |
| Main branch | refs/heads/backup/main-before-consolidation-20261209-090513 |
| Main tag | refs/tags/backup/main-before-consolidation-20261209-090513 |
| Catalogue audit | refs/heads/backup/catalogue-audit-before-consolidation-20261209-090513 |
| PDF expansion | refs/heads/backup/pdf-expansion-before-consolidation-20261209-090513 |
| Gym filters | refs/heads/backup/gym-filters-before-consolidation-20261209-090513 |
| Working tree snapshot | refs/heads/backup/working-tree-before-consolidation-20261209-090513 |

Backup directory: `C:/Programming/Scripts/Our Client Websites/Multiplay Gym website/multiplay-equipments/multiplay-consolidation-backup-20261209-090513`.

- `multiplay-all-refs.bundle` includes all original refs and the completed safety snapshot. `git bundle verify` confirmed complete history. SHA-256: `a683d01a5092f4a3648a864601f7b31f22c0ab6da66a4d49313604c0a75ecbf7`.
- `staged.patch` and `unstaged.patch` preserve the original index and working diff separately in binary-capable format. The staged patch is empty.
- `working-tree` and `source-assets` contain actual copies. `asset-sha256.json` records 1,605 files totalling 353,593,152 bytes. Each copy was compared with its source SHA-256. Inventories of refs, history, stashes, worktrees, untracked paths and ignored paths sit alongside the patches.
- Installed libraries, build outputs and caches were excluded from the asset copy. The private source tree, decision files, layouts, checkpoints, supplier PDFs and staged images were included.

## Changes captured in the safety snapshot

The seven PDF utilities, import report, progress JSON and per-product coverage CSV were recorded in Git. The private product manifest, staged PNGs, private working assets and source PDFs stay on disk and in the separately verified backup. The four supplier PDFs were removed from the new index with `git rm --cached`, leaving the source files in place. Earlier refs and the bundle still contain their historical copies because existing history was preserved.

The broad `man*.jpg` rule had silently excluded both Manual Treadmill product images. It now applies only to root reference JPGs. The two published image files were added byte-for-byte. A clean integration checkout verified that all 475 product images are tracked. The extractor's extra blank line at EOF was removed to pass the whitespace check. The filesystem backup contains its original bytes.

The catalogue JSON, gym classifications, redirects, category definitions and application code match the gym filters commit. No catalogue arrays were merged or regenerated. No supplier candidate became public through consolidation.

## Final catalogue

| Category | Products |
| --- | ---: |
| outdoor-play | 88 |
| multiplay-systems | 18 |
| outdoor-gym | 97 |
| indoor-play | 0 |
| gym-equipment | 137 |
| pool-slides | 0 |
| park-furniture | 6 |
| accessories-other | 60 |
| **Total** | **406** |

There are 475 published product images. Gym Equipment retains 137 products, 151 reviewed gallery images, 124 classified items across 11 equipment types and 13 unresolved items accessible through All Equipment. The Seated Tricep Dip Machine keeps its existing route. Equipment type and training-focus selections still combine with search, persist in shareable URLs and paginate 24 at a time.

The PDF import records 179 reviewed pages, 425 source listings and 426 private PNG views. Zero products were published from the PDFs. There are 423 held listings, two confirmed existing matches and one additional colour view. The original catalogue audit's review and exclusion rules remain enforced.

## Recovery

Use a fresh worktree or clone for recovery. These commands do not alter the current main branch.

```powershell
git worktree add -b recovery/original-main-20261209 ../multiplay-original-main refs/heads/backup/main-before-consolidation-20261209-090513
git worktree add -b recovery/gym-working-snapshot-20261209 ../multiplay-recover-snapshot refs/heads/backup/working-tree-before-consolidation-20261209-090513
git bundle verify ../multiplay-consolidation-backup-20261209-090513/multiplay-all-refs.bundle
git clone -b backup/working-tree-before-consolidation-20261209-090513 ../multiplay-consolidation-backup-20261209-090513/multiplay-all-refs.bundle ../multiplay-recovered-bundle
```

To reconstruct the original unstaged edit, create a separate worktree from the gym backup ref and run `git apply --check <absolute-backup-path>/unstaged.patch` followed by `git apply <absolute-backup-path>/unstaged.patch` there. The staged patch has no entries. Copy untracked and ignored material from the backup's `working-tree` to a new recovery directory, and verify against `asset-sha256.json` before moving any file into use. The source image folder can be recovered from `source-assets/Product info`. Keep the imported manifest, supplier PDFs and staging images outside public web paths.

## Validation and final refs

- The isolated checkout passed `git diff --check` for the complete integration range, `npx tsc --noEmit`, `npm run lint`, `npm run validate:catalog`, all seven `npm run test:gym-filters` tests and `npm run build`. Next.js generated 427 static pages. All 475 referenced images are tracked in this checkout.
- The production preview returned the configured status and destination for all 210 redirects.
- The in-app browser loaded the homepage, complete catalogue and all eight category pages. Populated category counts matched the table above. Indoor Play and Pool Slides displayed their empty-category state.
- Gym Equipment showed 24 of 137 items and Load More displayed 48. Combining two equipment types with Legs and Chest returned 29 products. Searching for leg press within those filters returned seven. Reloading the shared URL restored the filters. At 390 px the filter panel showed the selection count, rendered 44 px controls and had no horizontal overflow.
- The Manual Treadmill pages, the corrected Seated Tricep Dip Machine and the Multi-Station Gym with the confirmed PDF match loaded their product details. The spin bike gallery switched views and the local enquiry item was added and removed without submitting a request.
- The report commit is the intended fast-forward target for both `main` and `codex/integrate-all-features`. Use `git rev-parse main codex/integrate-all-features` or the backup's `final-state.txt` for the exact final commit. The original feature refs, all backups and both worktrees are retained. This operation is local only.
