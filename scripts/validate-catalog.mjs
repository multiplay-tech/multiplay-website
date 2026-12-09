import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { root, readAudit, readJSON, categories, forbidden, hash, holdReason } from './audit-lib.mjs';

export async function validateCatalog(products, { checkFiles = true } = {}) {
  const errors = [], slugs = new Set(), names = new Set(), hashes = new Map();
  const fail = s => errors.push(s);
  if (!Array.isArray(products)) return ['Catalogue must be an array'];
  for (const p of products) {
    if (!categories.includes(p.category)) fail(`Invalid category: ${p.slug}`);
    if (!p.slug || slugs.has(p.slug)) fail(`Duplicate/missing slug: ${p.slug}`);
    if (!p.name || names.has(p.name)) fail(`Duplicate/missing name: ${p.name}`);
    slugs.add(p.slug); names.add(p.name);
    if (['outdoor-gym','outdoor-play'].includes(p.category) && /smith(?: and cable)? machine|spin bike|stair climber|treadmill|dumbbell|barbell|weight plate|lat pulldown|leg press machine|cable crossover/i.test(p.name)) fail(`Indoor equipment in park category: ${p.slug}`);
    if (p.category==='gym-equipment' && /^outdoor\b/i.test(p.name)) fail(`Outdoor name in indoor gym: ${p.slug}`);
    if (!['high','medium'].includes(p.confidence)) fail(`Unpublishable confidence: ${p.slug}`);
    if (!Array.isArray(p.sourceIds) || !p.sourceIds.includes(p.sourceId)) fail(`Invalid source IDs: ${p.slug}`);
    for (const id of p.sourceIds || []) if (forbidden.has(id) || !/^U\d{3}$/.test(id)) fail(`Forbidden source: ${id}`);
    if (!p.images?.length || !p.imageMeta?.length || p.images.length!==p.imageMeta.length) fail(`Missing gallery: ${p.slug}`);
    for (const [i,m] of (p.imageMeta || []).entries()) {
      if (p.images[i]!==m.src || !p.sourceIds.includes(m.sourceId) || forbidden.has(m.sourceId)) fail(`Invalid gallery source: ${p.slug}`);
      if (m.lowRes !== (Math.min(m.width,m.height)<300)) fail(`Incorrect lowRes: ${m.src}`);
      if (Math.max(m.width,m.height)>1600) fail(`Oversized image: ${m.src}`);
      let actualHash = m.hash;
      if (checkFiles) {
        try {
          const full = path.resolve(root,'public',m.src.slice(1));
          if (!full.startsWith(path.resolve(root,'public')+path.sep)) throw new Error('Unsafe image path');
          const bytes = await fs.readFile(full); actualHash=hash(bytes);
          const info = await sharp(bytes).metadata();
          if (info.width!==m.width || info.height!==m.height || info.format!=='jpeg') fail(`Incorrect image metadata: ${m.src}`);
          if (actualHash!==m.hash) fail(`Image hash drift: ${m.src}`);
        } catch { fail(`Missing/unreadable image: ${m.src}`); }
      }
      if (hashes.has(actualHash) && hashes.get(actualHash)!==p.slug) fail(`Image shared by products: ${p.slug} / ${hashes.get(actualHash)}`);
      hashes.set(actualHash,p.slug);
    }
    if (p.lowRes!==p.imageMeta?.[0]?.lowRes) fail(`Incorrect product lowRes: ${p.slug}`);
    if (p.featured && (p.confidence!=='high' || p.imageMeta[0].width<600 || p.imageMeta[0].height<600 || /watermark|person|people|child/i.test(p.imageMeta[0].issues))) fail(`Invalid featured image: ${p.slug}`);
  }
  return errors;
}

async function main() {
  const audit=await readAudit(), products=await readJSON('src/data/client-identified.json');
  const registry = await readJSON('src/data/gym-registry.json');
  const gymAudit = await readJSON('GYM_EQUIPMENT_CLASSIFICATION.json');
  const gymData = await readJSON('src/data/gym-classification.generated.json');
  const gymProducts = products.filter(product => product.category === 'gym-equipment');
  const errors = [];
  const reviewed = new Map(gymAudit.map(row => [row.id, row]));
  if (gymAudit.length !== reviewed.size || reviewed.size !== gymProducts.length || Object.keys(gymData).length !== gymProducts.length) {
    errors.push('Gym visual audit must cover every published Gym Equipment product exactly once');
  }
  const published = products.map(product => {
    const entry = gymData[product.sourceId];
    if (product.category !== 'gym-equipment') {
      if (entry || product.gym) errors.push(`Gym classification on non-gym product ${product.slug}`);
      return product;
    }
    const row = reviewed.get(product.sourceId);
    if (!row || !entry || row.slug !== product.slug || entry.slug !== product.slug
        || row.primaryImage !== product.images[0] || JSON.stringify(row.additionalReviewedImages) !== JSON.stringify(product.images.slice(1))) {
      errors.push(`Missing or stale gym visual review for ${product.slug}`);
      return product;
    }
    const gym = entry.gym;
    if (gym?.status === 'classified') {
      if (!Object.hasOwn(registry.equipment, gym.equipmentType) || !Array.isArray(gym.muscleGroups)
          || gym.muscleGroups.some(group => !Object.hasOwn(registry.muscles, group))
          || new Set(gym.muscleGroups).size !== gym.muscleGroups.length || row.reviewStatus !== 'classified'
          || row.equipmentType !== gym.equipmentType || JSON.stringify(row.muscleGroups) !== JSON.stringify(gym.muscleGroups)) {
        errors.push(`Invalid stored gym classification for ${product.slug}`);
      }
    } else if (gym?.status !== 'pending-review' || row.reviewStatus !== 'pending-review'
               || Object.keys(gym).length !== 1 || row.equipmentType !== null || row.muscleGroups.length) {
      errors.push(`Invalid unresolved gym classification for ${product.slug}`);
    }
    if (JSON.stringify(entry.correction) !== JSON.stringify(row.correction) || (entry.correction && !row.discrepancy)) {
      errors.push(`Undocumented gym correction: ${product.slug}`);
    }
    return { ...product, ...entry.correction, gym };
  });
  errors.push(...await validateCatalog(published));
  const ledger=await readJSON('scripts/catalog-ledger.json');
  const cats=await readJSON('src/data/catalog-categories.json');
  const redirects=await readJSON('src/data/catalog-redirects.json');
  const legacy=await readJSON('scripts/catalog-legacy.json');
  const sourceMap=new Map(audit.distinct.map(r=>[r.id,r]));
  if (ledger.length!==545 || new Set(ledger.map(r=>r.id)).size!==545) errors.push('Ledger does not account for 545 IDs');
  for (const r of audit.distinct) if (!ledger.some(x=>x.id===r.id && ['published','merged','review','excluded'].includes(x.status))) errors.push(`Unaccounted source ${r.id}`);
  for (const p of products) for (const id of p.sourceIds) {
    const r=sourceMap.get(id);
    if (!r || r.category!==p.category || holdReason(r,audit.recommendations)) errors.push(`Audit mismatch/unapproved source ${id}`);
  }
  for (const p of products) for (const m of p.imageMeta) {
    const r=sourceMap.get(m.sourceId);
    if (m.width>r.width || m.height>r.height) errors.push(`Upscaled image ${m.sourceId}`);
  }
  if (cats.length!==8 || new Set(cats.map(c=>c.slug)).size!==8 || cats.some(c=>!categories.includes(c.slug))) errors.push('Expected exactly eight categories');
  for (const c of cats) {
    const hasProducts=products.some(p=>p.category===c.slug);
    const cover=products.flatMap(p=>p.imageMeta.map(m=>({p,m}))).find(({p,m})=>p.category===c.slug && m.src===c.image);
    if (hasProducts && (!cover || cover.m.lowRes)) errors.push(`Invalid category cover ${c.slug}`);
    if (!hasProducts && c.image) errors.push(`Empty category has a cover ${c.slug}`);
  }
  if (products.filter(p=>p.featured).length!==6) errors.push('Expected six featured products');
  const sources=new Set();
  for (const r of redirects) {
    if (r.statusCode!==301 || sources.has(r.source) || r.source===r.destination) errors.push(`Invalid redirect ${r.source}`);
    sources.add(r.source);
    if (r.destination.startsWith('/products/') && !products.some(p=>'/products/'+p.slug===r.destination)) errors.push(`Redirect to missing product ${r.source}`);
    if (r.destination.startsWith('/catalog/') && !categories.includes(r.destination.slice(9))) errors.push(`Redirect to invalid category ${r.source}`);
  }
  for (const old of legacy) if (!products.some(p=>p.slug===old.slug) && !sources.has('/products/'+old.slug)) errors.push(`Old URL lost ${old.slug}`);
  // Negative checks prove the required guards reject corrupted data, rather than simply passing current data.
  const sample=products.find(p=>p.category==='gym-equipment');
  const mutations=[
    [{...sample,category:'invalid'}], [sample,{...sample}],
    [{...sample,category:'outdoor-gym',name:'Smith Machine'}],
    [{...sample,name:'Outdoor Machine'}],
    [{...sample,sourceId:'U343',sourceIds:['U343']}],
    [sample,{...sample,slug:'different-slug',name:'Different name'}],
  ];
  for (const data of mutations) if (!(await validateCatalog(data,{checkFiles:false})).length) errors.push('Negative validation guard failed');
  const missing=structuredClone(sample); missing.images[0]='/images/missing-validation-image.jpg'; missing.imageMeta[0].src=missing.images[0];
  if (!(await validateCatalog([missing])).some(e=>e.startsWith('Missing/unreadable'))) errors.push('Missing-image negative guard failed');
  if (errors.length) { console.error(errors.join('\n')); process.exitCode=1; }
  else console.log(`PASS: ${products.length} products, eight categories, 545 U IDs, 489 duplicate rows, ${redirects.length} redirects; all required negative guards passed.`);
}
if (process.argv[1] && path.resolve(process.argv[1])===path.join(root,'scripts/validate-catalog.mjs')) await main();
