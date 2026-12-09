import data from './client-identified.json';
import classifications from './gym-classification.generated.json';
import { parseProducts } from './catalog-schema';
import type { Product } from './catalog-schema';
export type { Product } from './catalog-schema';
const gymById = new Map(Object.entries(classifications));
export const products = parseProducts(data.map(product => {
  if (product.category !== 'gym-equipment') return product;
  const entry = gymById.get(product.sourceId);
  if (!entry || entry.slug !== product.slug) throw new Error('Missing or stale gym classification: ' + product.slug);
  const correction = 'correction' in entry ? entry.correction : undefined;
  return { ...product, ...correction, ...(correction ? { short: correction.description } : {}), gym: entry.gym };
}));
export const getProduct = (slug: string) => products.find(p => p.slug === slug);
export const productsByCategory = (slug: string) => products.filter(p => p.category === slug);
export const featuredProducts = () => products.filter(p => p.featured);
export const productBySource = (id: string) => {
  const product = products.find(p => p.sourceIds.includes(id));
  if (!product) throw new Error('Missing curated product ' + id);
  return product;
};
export function relatedProducts(p: Product, n = 4) {
  const related = products.filter(item => item.category === p.category && item.slug !== p.slug);
  const gym = p.gym;
  if (gym?.status !== 'classified') return related.slice(0, n);
  const score = (item: Product) => item.gym?.status === 'classified'
    ? Number(item.gym.equipmentType === gym.equipmentType) * 12
      + item.gym.muscleGroups.filter(group => gym.muscleGroups.includes(group)).length
    : 0;
  return related.sort((a, b) => score(b) - score(a)).slice(0, n);
}
