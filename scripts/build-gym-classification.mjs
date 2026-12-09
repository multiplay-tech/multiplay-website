import { readJSON, writeJSON } from './audit-lib.mjs';

const rows = await readJSON('GYM_EQUIPMENT_CLASSIFICATION.json');
const classification = Object.fromEntries(rows.map(row => [row.id, {
  slug: row.slug,
  gym: row.reviewStatus === 'classified'
    ? { status: 'classified', equipmentType: row.equipmentType, muscleGroups: row.muscleGroups }
    : { status: 'pending-review' },
  ...(row.correction ? { correction: row.correction } : {}),
}]));
await writeJSON('src/data/gym-classification.generated.json', classification);
