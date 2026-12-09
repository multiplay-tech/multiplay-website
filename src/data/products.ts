import data from './client-identified.json';
import { parseProducts } from './catalog-schema';
import type { Product } from './catalog-schema';
export type { Product } from './catalog-schema';
export const products = parseProducts(data);
export const getProduct = (slug: string) => products.find(p => p.slug === slug);
export const productsByCategory = (slug: string) => products.filter(p => p.category === slug);
export const featuredProducts = () => products.filter(p => p.featured);
export const productBySource = (id: string) => {
  const product = products.find(p => p.sourceIds.includes(id));
  if (!product) throw new Error('Missing curated product ' + id);
  return product;
};
export const relatedProducts = (p: Product, n = 4) => products.filter(x => x.category === p.category && x.slug !== p.slug).slice(0,n);
