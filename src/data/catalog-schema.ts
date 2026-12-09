import { isGymClassification, type GymClassification } from './gym-classification';

export const categorySlugs = ['outdoor-play', 'multiplay-systems', 'outdoor-gym', 'indoor-play', 'gym-equipment', 'pool-slides', 'park-furniture', 'accessories-other'] as const;
export type CategorySlug = typeof categorySlugs[number];
export type ProductImage = { src: string; sourceId: string; width: number; height: number; hash: string; sourceHash: string; lowRes: boolean; issues: string };
export type Product = {
  slug: string; name: string; category: CategorySlug; tag?: string; subcategory?: string;
  short: string; description: string; images: string[]; imageMeta: ProductImage[];
  sourceId: string; sourceIds: string[]; confidence: 'high' | 'medium'; lowRes: boolean;
  featured: boolean; shot: 'studio' | 'photo'; specs: { label: string; value: string }[];
  gym?: GymClassification;
};
const object = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;
const strings = (v: unknown): v is string[] => Array.isArray(v) && v.every(x => typeof x === 'string');
export const isCategorySlug = (v: unknown): v is CategorySlug => categorySlugs.some(c => c === v);
function isProduct(v: unknown): v is Product {
  if (!object(v)) return false;
  if (!['slug','name','short','description','sourceId'].every(k => typeof v[k] === 'string' && v[k].length > 0)) return false;
  if (!isCategorySlug(v.category) || !strings(v.images) || !v.images.length || !strings(v.sourceIds) || !v.sourceIds.includes(String(v.sourceId))) return false;
  if (v.gym !== undefined && (v.category !== 'gym-equipment' || !isGymClassification(v.gym))) return false;
  if (!['high','medium'].includes(String(v.confidence)) || !['photo','studio'].includes(String(v.shot)) || typeof v.featured !== 'boolean' || typeof v.lowRes !== 'boolean') return false;
  if (v.tag !== undefined && typeof v.tag !== 'string') return false;
  if (!Array.isArray(v.specs) || !v.specs.every(s => object(s) && typeof s.label === 'string' && typeof s.value === 'string')) return false;
  if (!Array.isArray(v.imageMeta) || v.imageMeta.length !== v.images.length) return false;
  const images = v.images, sourceIds = v.sourceIds;
  return v.imageMeta.every((m,i) => object(m) && m.src === images[i] && typeof m.sourceId === 'string' && sourceIds.includes(m.sourceId)
    && typeof m.width === 'number' && m.width > 0 && typeof m.height === 'number' && m.height > 0
    && typeof m.hash === 'string' && /^[a-f0-9]{64}$/.test(m.hash) && typeof m.sourceHash === 'string' && /^[a-f0-9]{64}$/.test(m.sourceHash)
    && typeof m.lowRes === 'boolean' && m.lowRes === (Math.min(m.width,m.height) < 300) && typeof m.issues === 'string');
}
export function parseProducts(value: unknown): Product[] {
  if (!Array.isArray(value)) throw new Error('Catalogue must be an array');
  const result: Product[] = [], slugs = new Set<string>();
  for (const item of value) {
    if (!isProduct(item)) throw new Error('Invalid generated catalogue record');
    if (slugs.has(item.slug)) throw new Error('Duplicate product slug: ' + item.slug);
    slugs.add(item.slug); result.push(item);
  }
  return result;
}
