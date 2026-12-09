import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { root, readAudit, writeJSON, categories, uid, hash, slugify, mergeGroups, holdReason, forbidden } from './audit-lib.mjs';

const audit = await readAudit();
const previous = await fs.readFile(path.join(root,'src/data/client-identified.json'),'utf8').then(JSON.parse).catch(()=>[]);
const previousImages = previous.flatMap(p=>p.imageMeta || []);
const byId = new Map(audit.distinct.map(r => [r.id, r]));
const statuses = new Map();
for (const r of audit.distinct) {
  const reason = holdReason(r, audit.recommendations);
  if (reason) statuses.set(r.id, { id: r.id, status: r.category.startsWith('none;') ? 'excluded' : 'review', reason: `${reason}. ${audit.recommendations.get(r.id) || r.issues}` });
}
const parent = new Map();
for (const group of mergeGroups) {
  const eligible = group.filter(id => !statuses.has(id));
  if (!eligible.length) continue;
  for (const id of eligible) {
    if (parent.has(id)) throw new Error(`Overlapping merge group: ${id}`);
    if (byId.get(id).category !== byId.get(eligible[0]).category) throw new Error(`Cross-category merge: ${id}`);
    parent.set(id, eligible[0]);
  }
}
const groups = new Map();
for (const r of audit.distinct.filter(r => !statuses.has(r.id))) {
  const key = parent.get(r.id) || r.id;
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push(r);
}
const featuredIds = ['U020','U055','U124','U171','U382','U544'];
const products = [];
const usedNames = new Set();
const usedSlugs = new Set();
// Visually checked distinctions where the audit uses the same descriptive phrase.
const qualifiers = {
  U001:'Black Hexagonal, Flat Pair', U019:'Black Hexagonal, Upright Pair',
  U064:'Yellow Arms', U309:'Black Frame', U077:'Grey Frame', U258:'Green Seat',
  U120:'Red Post, Yellow Seats', U200:'Flower Top', U495:'Rectangular Handles',
  U126:'Yellow Post Caps', U338:'Red Post Caps',
  U170:'Yellow Ladder', U182:'Black Ladder', U458:'Installed Red Slide',
  U277:'Twin Back Pads', U516:'Single Back Pad',
};
const sourceHashes = new Map();
const outputHashes = new Map();
const nameCounts = new Map();
for (const key of groups.keys()) { const n = byId.get(key).name; nameCounts.set(n, (nameCounts.get(n) || 0) + 1); }
const sourceRoot = process.env.PRODUCT_INFO_ROOT || path.resolve(root, '../Product info');
const resolveSource = r => path.join(sourceRoot, r.source.split('/Product info/')[1]);
const imageScore = r => (Math.min(r.width,r.height) >= 300 ? 1e9 : 0) - (/watermark|baked-in|catalogue|icon|blurred|border/i.test(r.issues) ? 1e8 : 0) + r.width * r.height;
const categoryData = [
  ['outdoor-play','Outdoor Play Equipment','Slides, swings, seesaws, riders and climbing equipment.','Outdoor Playground','bg-sky text-white'],
  ['multiplay-systems','Multiplay Systems','Combined play towers, bridges and slides.','Outdoor Playground','bg-coral text-ink'],
  ['outdoor-gym','Outdoor Gym Equipment','Post-mounted park fitness stations.','Outdoor Gym & Fitness','bg-leaf text-white'],
  ['indoor-play','Indoor Play Equipment','Indoor play and soft play structures.','Indoor Playground','bg-sun text-ink'],
  ['gym-equipment','Gym Equipment','Indoor strength machines, benches, racks, cardio and free weights.','Outdoor Gym & Fitness','bg-brand text-white'],
  ['pool-slides','Swimming Pool Slides','Slides for swimming pools and water play.','Accessories & Other Equipment','bg-sky text-white'],
  ['park-furniture','Park Furniture','Park benches, seating and litter bins.','Park Furniture','bg-leaf text-white'],
  ['accessories-other','Accessories & Other Equipment','Gym accessories, sports equipment, play components and decorative items.','Accessories & Other Equipment','bg-ink-mute text-white'],
];

for (const [key, group] of groups) {
  const primary = byId.get(key);
  let name = primary.name;
  if (key === 'U193') name = 'Park Bench Range';
  if ((nameCounts.get(primary.name) || 0) > 1) {
    // The qualifier is a short verbatim visual phrase from the audit, never an invented model code.
    const phrase = qualifiers[key] || primary.visual.replace(/\.$/, '').split(/\s+/).slice(0, 12).join(' ');
    name += ` (${phrase})`;
  }
  if (usedNames.has(name)) {
    for (const r of group) statuses.set(r.id, { id:r.id,status:'review',reason:'Visually indistinguishable name/description collision: confirm variant identity before publishing.' });
    continue;
  }
  usedNames.add(name);
  const retained = primary.old.find(o => o.category === primary.category && o.name === primary.name && !usedSlugs.has(o.slug));
  let slug = retained?.slug || slugify(name);
  if (usedSlugs.has(slug)) slug += `-${key.toLowerCase()}`;
  usedSlugs.add(slug);
  const ordered = [...group].sort((a,b) => imageScore(b)-imageScore(a));
  // Do not add a tiny alternate if this product already has a usable view.
  const hasBetter = ordered.some(r => Math.min(r.width,r.height) >= 300);
  const galleryRows = ordered.filter(r => !hasBetter || Math.min(r.width,r.height) >= 300);
  const imageMeta = [];
  for (const r of galleryRows) {
    const bytes = await fs.readFile(resolveSource(r));
    const sourceHash = hash(bytes);
    sourceHashes.set(r.id, sourceHash);
    const cached = previousImages.find(m=>m.sourceHash===sourceHash);
    let buffer = cached ? await fs.readFile(path.join(root,'public',cached.src)).catch(()=>null) : null;
    if (!buffer || hash(buffer)!==cached?.hash) buffer = await sharp(bytes).rotate().resize({ width:1600, height:1600, fit:'inside', withoutEnlargement:true }).flatten({ background:'#ffffff' }).jpeg({ quality:80, mozjpeg:true }).toBuffer();
    const contentHash = hash(buffer);
    if (outputHashes.has(contentHash)) {
      const owner = outputHashes.get(contentHash);
      if (owner !== slug) throw new Error(`Unmerged identical image content: ${r.id} and ${owner}`);
      continue;
    }
    outputHashes.set(contentHash,slug);
    const info = await sharp(buffer).metadata();
    const src = `/images/${primary.category}/${slug}${imageMeta.length ? `-view-${imageMeta.length+1}` : ''}.jpg`;
    await fs.mkdir(path.join(root,'public/images',primary.category), { recursive:true });
    await fs.writeFile(path.join(root,'public',src),buffer);
    imageMeta.push({src,sourceId:r.id,width:info.width,height:info.height,hash:contentHash,sourceHash,lowRes:Math.min(info.width,info.height)<300,issues:r.issues});
  }
  if (!imageMeta.length) throw new Error(`No gallery: ${key}`);
  const visual = primary.visual.replace(/\.$/, '');
  const tag = primary.category === 'accessories-other' ? (/sculpture|decorative|vase|mirror|peacock|flamingo|giraffe|rabbit|bird/i.test(primary.name) ? 'Decorative' : /basketball/i.test(primary.name) ? 'Sports' : /gym|exercise|cable|roller|rope|push-up/i.test(primary.name) ? 'Gym accessories' : 'Play components') : undefined;
  const p = { slug,name,category:primary.category,tag,short:`${visual}.`,description:`${visual}.`,images:imageMeta.map(x=>x.src),imageMeta,sourceId:key,sourceIds:group.map(r=>r.id),confidence:primary.confidence,lowRes:imageMeta[0].lowRes,featured:featuredIds.includes(key),shot:'studio',specs:[] };
  if (p.featured && (p.confidence !== 'high' || imageMeta[0].width<600 || imageMeta[0].height<600 || /watermark|people|person|child/i.test(imageMeta[0].issues))) throw new Error(`Unsuitable featured item ${key}`);
  products.push(p);
  for (const r of group) statuses.set(r.id,{id:r.id,status:r.id===key?'published':'merged',slug,primary:key,reason:r.id===key?'Audit-approved product':'Visually confirmed same item; better view selected. Tiny redundant alternates omitted.'});
}

const bySource = new Map(products.flatMap(p=>p.sourceIds.map(id=>[id,p])));
const legacy = new Map();
for (const r of audit.distinct) for (const old of r.old) {
  if (!legacy.has(old.slug)) legacy.set(old.slug,{...old,ids:[]});
  legacy.get(old.slug).ids.push(r.id);
}
const redirects = [];
for (const old of legacy.values()) {
  const targets = old.ids.map(id=>bySource.get(id)).filter(Boolean);
  const exact = targets.find(p=>p.slug===old.slug);
  if (exact) continue;
  const target = targets[0];
  const category = byId.get(old.ids[0]).category;
  const destination = target ? `/products/${target.slug}` : `/catalog/${categories.includes(category)?category:'accessories-other'}`;
  redirects.push({source:`/products/${old.slug}`,destination,statusCode:301});
}
for (const old of ['gym-accessories','sports-equipment','decorative-items']) redirects.push({source:`/catalog/${old}`,destination:'/catalog/accessories-other',statusCode:301});
const coverIds = {'outdoor-play':'U171','multiplay-systems':'U544','outdoor-gym':'U124','gym-equipment':'U052','park-furniture':'U055','accessories-other':'U382'};
const generatedCategories = categoryData.map(([slug,name,short,group,tone])=>({slug,name,short,blurb:short,group,tone,...(coverIds[slug] ? {image:bySource.get(coverIds[slug]).images[0]} : {})}));
const ledger = audit.distinct.map(r=>({...statuses.get(r.id),name:r.name,category:r.category,confidence:r.confidence,auditReason:r.issues,source:r.source}));
if (ledger.length!==545 || ledger.some(r=>!r.status)) throw new Error('Unaccounted audit ID');
await writeJSON('src/data/client-identified.json',products);
await writeJSON('src/data/catalog-categories.json',generatedCategories);
await writeJSON('src/data/catalog-redirects.json',redirects);
await writeJSON('scripts/catalog-ledger.json',ledger);
await writeJSON('scripts/catalog-legacy.json',[...legacy.values()]);

// Remove stale files from this generator's previous manifest only.
const currentImages = new Set(products.flatMap(p=>p.images));
for (const m of previousImages) {
  if (currentImages.has(m.src) || !/^\/images\/(outdoor-play|multiplay-systems|outdoor-gym|indoor-play|gym-equipment|pool-slides|park-furniture|accessories-other)\/[a-z0-9-]+\.jpg$/.test(m.src)) continue;
  const target=path.resolve(root,'public',`.${m.src}`);
  if (!target.startsWith(path.resolve(root,'public/images')+path.sep)) throw new Error('Unsafe generated cleanup path');
  await fs.unlink(target).catch(e=>{if(e.code!=='ENOENT')throw e;});
}

// Delete only unreferenced legacy numbered copies, never originals or unrelated assets.
const walk = async dir => (await Promise.all((await fs.readdir(dir,{withFileTypes:true})).map(e=>e.isDirectory()?walk(path.join(dir,e.name)):path.join(dir,e.name)))).flat();
const srcFiles = (await walk(path.join(root,'src'))).filter(f=>/\.(tsx?|json)$/.test(f));
const references = (await Promise.all(srcFiles.map(f=>fs.readFile(f,'utf8')))).join('\n');
const legacyDir = path.resolve(root,'public/images/client-catalog/all-photos');
const publicRoot = path.resolve(root,'public')+path.sep;
if (!legacyDir.startsWith(publicRoot)) throw new Error('Unsafe cleanup path');
let removed = 0;
for (const name of await fs.readdir(legacyDir).catch(()=>[])) {
  if (!/^asset-\d+\.[a-z0-9]+$/i.test(name)) continue;
  if (references.includes(`/images/client-catalog/all-photos/${name}`)) continue;
  await fs.unlink(path.join(legacyDir,name)); removed++;
}

const counts = categories.map(c=>`| ${c} | ${products.filter(p=>p.category===c).length} |`).join('\n');
const review = ledger.filter(r=>r.status==='review'||r.status==='excluded');
const acceptance = ['outdoor-single-leg-press-station-7','outdoor-parallel-bar-station-8','outdoor-pull-up-bar-9','outdoor-sky-walker-10','outdoor-air-walker-station-32','weight-plates-12','straight-playground-slide-13','garden-bench-65'];
let report = `# Catalogue fix report\n\nGenerated from PRODUCT_AUDIT.md by scripts/build-catalog-from-audit.mjs.\n\n## Rollback checkpoint\n\nBranch: codex/fix-catalogue-audit. Pre-change checkpoint: 1cb6fad. Originals are read-only inputs.\n\n## Coverage and counts\n\n1,034 parsed rows = 545 distinct U IDs + 489 exact-copy rows. No U ID skipped.\n\nPublished products: ${products.length}. Merged distinct records: ${ledger.filter(r=>r.status==='merged').length}. Held for review: ${ledger.filter(r=>r.status==='review').length}. Excluded non-products: ${ledger.filter(r=>r.status==='excluded').length}. Exact-copy rows excluded from product creation: 489.\n\n| Category | Published |\n| --- | ---: |\n${counts}\n\n## Decisions and audit differences\n\nNo proposed category was overridden. The user's decisions resolve the audit's taxonomy questions. U193 is named Park Bench Range because its catalogue page contains multiple products. Repeated names gain a visual phrase from the audit or a short visually checked colour/shape qualifier; these are not model codes. Name collisions without distinguishing evidence are held.\n\nLow-resolution-only products remain accessible on their detail page at natural size with lowRes:true, but their cards use a photo placeholder and they cannot be featured or category covers. Tiny gallery alternates are omitted when a better view exists. All approved gallery files are JPEG quality 80, maximum 1600 px, without enlargement.\n\nAdditional images with people, unverified watermarks, or unresolved business scope flagged by the audit are held conservatively. U254/U331 and U140/U287 are not merged: the visible tile sets and station details differ. Individual animal crops are not merged into the mixed range U157. Other visually unconfirmed similarities remain separate.\n\nSix clean high-confidence featured sources: ${featuredIds.join(', ')} across six categories. Pool slides and indoor play have no approved products and retain coming-soon states. Category covers and home/solution images use approved catalogue records.\n\n## Required old-record replacements\n\n| Old slug | Source | New name/category | Destination |\n| --- | --- | --- | --- |\n`;
for (const slug of acceptance) {
  const old = legacy.get(slug); if (!old) throw new Error(`Acceptance slug missing ${slug}`);
  const p = old.ids.map(id=>bySource.get(id)).find(Boolean);
  report += `| ${slug} | ${old.ids.join(', ')} | ${p?`${p.name} / ${p.category}`:`${byId.get(old.ids[0]).name} / ${byId.get(old.ids[0]).category} (held for review)`} | ${redirects.find(r=>r.source===`/products/${slug}`)?.destination||'retained'} |\n`;
}
report+='\n## Needs human review (including excluded assets)\n\n| Source | Audit name | Disposition | Reason |\n| --- | --- | --- | --- |\n';
for (const r of review) report+=`| ${r.id} | ${r.name} | ${r.status} | ${r.reason.replaceAll('|','/')} |\n`;
report+='\n## Visually confirmed merges\n\n| Merged source | Primary source | Published slug |\n| --- | --- | --- |\n';
for (const r of ledger.filter(r=>r.status==='merged')) report+=`| ${r.id} | ${r.primary} | ${r.slug} |\n`;
report+='\n## Complete 301 redirect map\n\n| Old URL | Destination | Status |\n| --- | --- | --- |\n';
for (const r of redirects) report+=`| ${r.source} | ${r.destination} | 301 |\n`;
report+='\n## Retained existing slugs\n\nOnly exact audit-confirmed name/category matches retain their previous slug.\n\n'+[...legacy.keys()].filter(s=>products.some(p=>p.slug===s)).map(s=>`- ${s}`).join('\n');
report+='\n\n## Re-running\n\nRun npm run build:catalog, npm run validate:catalog, npx tsc --noEmit, npm run lint and npm run build. PRODUCT_INFO_ROOT can override the source-image root on another machine. Generated ledger accounts for every distinct U ID. Browser/build acceptance results are recorded in CATALOG_VALIDATION.md.\n';
await fs.writeFile(path.join(root,'CATALOG_FIX_REPORT.md'),report);
console.log(JSON.stringify({distinct:545,exactCopies:489,published:products.length,merged:ledger.filter(r=>r.status==='merged').length,review:review.length,redirects:redirects.length,removedLegacyCopies:removed},null,2));
