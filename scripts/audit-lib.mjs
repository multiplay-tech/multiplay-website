import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const categories = ['outdoor-play', 'multiplay-systems', 'outdoor-gym', 'indoor-play', 'gym-equipment', 'pool-slides', 'park-furniture', 'accessories-other'];
export const uid = n => `U${String(n).padStart(3, '0')}`;
export const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
export const readJSON = async p => JSON.parse(await fs.readFile(path.join(root, p), 'utf8'));
export const writeJSON = async (p, value) => { await fs.mkdir(path.dirname(path.join(root, p)), { recursive: true }); await fs.writeFile(path.join(root, p), JSON.stringify(value, null, 2) + '\n'); };
export const slugify = value => value.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export async function readAudit() {
  const text = await fs.readFile(path.join(root, 'PRODUCT_AUDIT.md'), 'utf8');
  const section = text.split('## 4. Full per-image table')[1]?.split('## 5. Exact duplicates')[0];
  if (!section) throw new Error('Audit section 4 missing');
  const rows = section.split(/\r?\n/).filter(line => line.startsWith('| <a id=')).map(line => {
    const c = line.split('|').slice(1, -1).map(x => x.trim().replaceAll('&#124;', '|'));
    if (c.length !== 9) throw new Error('Malformed audit row');
    const id = c[0].match(/<\/a>(U\d{3}(?:-D\d+)?)/)?.[1];
    const source = c[1].match(/\]\(<(.+)>\)/)?.[1];
    if (!id || !source) throw new Error('Missing image identity/path');
    const [width, height] = c[2].split('×').map(Number);
    const old = [...c[7].matchAll(/(?:^|<br>)([^—]+) — (.*?) \(slug: ([^;]+);/g)].map(m => ({ category: m[1].trim(), name: m[2], slug: m[3] }));
    return { id, source, width, height, visual: c[3], category: c[4], name: c[5], confidence: c[6], old, issues: c[8] };
  });
  const distinct = rows.filter(r => !r.id.includes('-D'));
  const copies = rows.filter(r => r.id.includes('-D'));
  if (rows.length !== 1034 || distinct.length !== 545 || copies.length !== 489 || new Set(rows.map(r => r.id)).size !== 1034) throw new Error('Audit coverage mismatch');
  for (let n = 1; n <= 545; n++) if (!distinct.some(r => r.id === uid(n))) throw new Error(`Skipped ${uid(n)}`);
  const recommendations = new Map([...text.split('## 7. Images recommended')[1].split('## 8. Questions')[0].matchAll(/\| \[(U\d{3})\]\([^\n]+?\| (.+?) \|/g)].map(m => [m[1], m[2]]));
  return { rows, distinct, copies, recommendations, text };
}

// User's mandatory quarantine list; IDs must never enter published sourceIds or galleries.
export const forbidden = new Map();
const deny = (ids, reason) => ids.forEach(n => forbidden.set(uid(n), reason));
deny([39,69,75,306,371,416,433,444,503], 'Low confidence: needs human identification');
deny([173,343,425], 'Non-product or sensitive document');
deny([422,423,424], 'Brand asset: not a product');
deny([163], 'Paint tins: business relevance unconfirmed');
deny([289,290,294,532], 'Another supplier’s watermark/contact details');
deny([267,323,324,385,389,433,443,444,451,453,454,467,470,527,534,535,540], 'Identifiable people/children: permission unconfirmed');
deny([288,292,318,375,379,380,384,386,397,413,429,430,432,473], 'Phone/social screenshot or photographed screen: clean original required');

// Pairings were visually rechecked against the source photographs. These are not filename-based joins.
export const mergeGroups = [[9,10],[36,14],[20,41],[50,16],[37,96],[103,106],[101,110,130,184],[54,121],[142,145],[156,144,496],[123,167],[55,179],[118,183],[117,185],[181,187,278],[137,207],[208,210],[141,222],[228,119],[112,231],[194,233],[33,253],[260,264],[100,275],[276,255],[182,280],[282,13],[115,291],[279,295],[6,303],[90,307],[265,310],[244,311],[76,353],[342,356],[124,357],[359,133],[364,374],[390,392],[398,404],[394,408],[395,409],[410,411],[414,417],[438,442],[446,447],[426,459,461],[464,468,472,474,528,529,530,533],[476,463],[436,479],[499,498],[154,509],[525,223],[536,466,526],[478,537],[462,538],[544,542,543],[545,480]].map(g => g.map(uid));

export function holdReason(row, recommendations) {
  if (forbidden.has(row.id)) return forbidden.get(row.id);
  if (row.confidence === 'low') return 'Low-confidence identification';
  if (!categories.includes(row.category)) return 'Non-product image';
  // Apply the same permission rule to additional people flagged by the audit, rather than assuming a release.
  if (/(?:people|person|children|child|faces?)/i.test(row.issues) && !/without prominent person/.test(row.issues)) return 'People flagged by the audit: permission unconfirmed';
  if (/watermark/i.test(row.issues) && !/phone watermark/i.test(row.issues)) return 'Unverified third-party watermark: obtain clean original';
  if (/hold for business/i.test(recommendations.get(row.id) || '')) return 'Business scope or product completeness unconfirmed';
  return null;
}
