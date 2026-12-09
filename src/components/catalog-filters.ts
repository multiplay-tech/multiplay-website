import { equipmentLabels, muscleLabels, isEquipmentType, isMuscleGroup } from '../data/gym-classification';
import type { GymEquipmentType, GymMuscleGroup } from '../data/gym-classification';
import type { Product } from '../data/catalog-schema';

export const PAGE_SIZE = 24;
export type GymFilters = { equipment: GymEquipmentType[]; muscles: GymMuscleGroup[] };
export const emptyGymFilters: GymFilters = { equipment: [], muscles: [] };

export function readGymFilters(search: string): GymFilters {
  const params = new URLSearchParams(search);
  const values = (key: string) => [...new Set(params.getAll(key).flatMap(value => value.split(',')))];
  return { equipment: values('equipment').filter(isEquipmentType), muscles: values('muscles').filter(isMuscleGroup) };
}

export function gymFilterUrl(url: URL, filters: GymFilters): string {
  const params = new URLSearchParams(url.search);
  params.delete('equipment');
  params.delete('muscles');
  if (filters.equipment.length) params.set('equipment', filters.equipment.join(','));
  if (filters.muscles.length) params.set('muscles', filters.muscles.join(','));
  const query = params.toString();
  return url.pathname + (query ? '?' + query : '') + url.hash;
}

export function filterCatalogue(products: Product[], category: string, tag: string, query: string, filters = emptyGymFilters): Product[] {
  const term = query.trim().toLowerCase();
  return products.filter(product => {
    if ((category !== 'all' && product.category !== category) || (tag !== 'all' && product.tag !== tag)) return false;
    const gym = product.gym?.status === 'classified' ? product.gym : undefined;
    if (filters.equipment.length && (!gym || !filters.equipment.includes(gym.equipmentType))) return false;
    if (filters.muscles.length && !gym?.muscleGroups.some(group => filters.muscles.includes(group))) return false;
    if (!term) return true;
    const fields = [product.name, product.short, product.description, product.tag, product.subcategory];
    if (gym) {
      fields.push(equipmentLabels[gym.equipmentType], gym.equipmentType);
      for (const group of gym.muscleGroups) fields.push(muscleLabels[group], group);
    }
    return fields.some(value => value?.toLowerCase().includes(term));
  });
}

export function createPaginationKey(category: string, tag: string, query: string, sort: string, filters: GymFilters): string {
  return JSON.stringify([category, tag, query, sort, filters.equipment, filters.muscles]);
}
