import fs from 'node:fs/promises';
import { readAudit, readJSON, writeJSON } from './audit-lib.mjs';

const types = {
  C: 'cardio-equipment', S: 'selectorized-machines', P: 'plate-loaded-machines',
  F: 'functional-trainers', R: 'smith-machines-racks', B: 'benches',
  W: 'free-weights', T: 'storage-racks', M: 'multi-station-gyms', A: 'gym-accessories',
  H: 'bodyweight-stations',
};
const purposes = {
  c: 'chest', b: 'back', s: 'shoulders', i: 'biceps', t: 'triceps', l: 'legs',
  g: 'glutes', v: 'calves', k: 'core', f: 'full-body', a: 'cardio',
};
const start = Number(process.argv[2]);
const products = (await readJSON('src/data/client-identified.json')).filter(p => p.category === 'gym-equipment');
const audit = new Map((await readAudit()).distinct.map(r => [r.id, r]));
const previous = await readJSON('GYM_EQUIPMENT_CLASSIFICATION.json').catch(error => {
  if (error.code !== 'ENOENT') throw error;
  return [];
});
const byId = new Map(previous.map(row => [row.id, row]));
const input = await fs.readFile(`.catalog-import/gym-${start}.txt`, 'utf8');
for (const [index, line] of input.trim().split(/\r?\n/).entries()) {
  const [id, classification, visual, discrepancy] = line.replace(/^\uFEFF/, '').split('|');
  const [type, groups = ''] = classification.split(':');
  const product = products[start + index];
  if (product.sourceId !== id || !visual || (!types[type] && type !== '?')) throw new Error('Invalid reviewed row: ' + line);
  const muscleGroups = [...groups].map(group => {
    if (!purposes[group]) throw new Error('Unknown purpose: ' + group);
    return purposes[group];
  });
  byId.set(id, {
    id, slug: product.slug, name: product.name, primaryImage: product.images[0],
    additionalReviewedImages: product.images.slice(1), sourcePdf: null, sourcePage: null,
    visualIdentification: visual, equipmentType: types[type] ?? null, muscleGroups,
    confidence: type === '?' ? 'low' : product.confidence,
    evidence: `Published gallery and PRODUCT_AUDIT.md ${id}: ${audit.get(id).visual}`,
    discrepancy: discrepancy ?? null, reviewStatus: type === '?' ? 'pending-review' : 'classified',
  });
}
const rows = products.map(product => byId.get(product.sourceId)).filter(Boolean);
await writeJSON('GYM_EQUIPMENT_CLASSIFICATION.json', rows);
await writeJSON('GYM_CLASSIFICATION_PROGRESS.json', {
  total: products.length, visuallyInspected: rows.length,
  classified: rows.filter(row => row.reviewStatus === 'classified').length,
  requiringReview: rows.filter(row => row.reviewStatus === 'pending-review').length,
  remaining: products.length - rows.length, completedProductIds: rows.map(row => row.id),
});
