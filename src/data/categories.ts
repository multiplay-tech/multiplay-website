import data from './catalog-categories.json';
import { isCategorySlug } from './catalog-schema';
export type { CategorySlug } from './catalog-schema';
import type { CategorySlug } from './catalog-schema';
export type Category = { slug: CategorySlug; name: string; short: string; blurb: string; image?: string; tone: string; group: string };
function parseCategory(value: unknown): Category {
  if (typeof value !== 'object' || value === null) throw new Error('Invalid category');
  if (!('slug' in value) || !isCategorySlug(value.slug)
    || !('name' in value) || typeof value.name !== 'string'
    || !('short' in value) || typeof value.short !== 'string'
    || !('blurb' in value) || typeof value.blurb !== 'string'
    || !('tone' in value) || typeof value.tone !== 'string'
    || !('group' in value) || typeof value.group !== 'string') throw new Error('Invalid category fields');
  const image = 'image' in value && typeof value.image === 'string' ? value.image : undefined;
  return { slug:value.slug,name:value.name,short:value.short,blurb:value.blurb,tone:value.tone,group:value.group,image };
}
export const categories: Category[] = data.map(parseCategory);
export const getCategory = (slug: string) => categories.find(c => c.slug === slug);
