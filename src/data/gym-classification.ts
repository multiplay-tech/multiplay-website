import registry from './gym-registry.json';

export const equipmentLabels = registry.equipment;
export const muscleLabels = registry.muscles;
export type GymEquipmentType = keyof typeof equipmentLabels;
export type GymMuscleGroup = keyof typeof muscleLabels;
export type GymClassification =
  | { status: 'classified'; equipmentType: GymEquipmentType; muscleGroups: GymMuscleGroup[] }
  | { status: 'pending-review' };

export const isEquipmentType = (x: unknown): x is GymEquipmentType =>
  typeof x === 'string' && Object.hasOwn(equipmentLabels, x);
export const isMuscleGroup = (x: unknown): x is GymMuscleGroup =>
  typeof x === 'string' && Object.hasOwn(muscleLabels, x);

export function isGymClassification(value: unknown): value is GymClassification {
  if (!value || typeof value !== 'object' || !('status' in value)) return false;
  if (value.status === 'pending-review') return Object.keys(value).length === 1;
  if (value.status !== 'classified' || !('equipmentType' in value) || !('muscleGroups' in value)) return false;
  return isEquipmentType(value.equipmentType) && Array.isArray(value.muscleGroups)
    && value.muscleGroups.every(isMuscleGroup) && new Set(value.muscleGroups).size === value.muscleGroups.length;
}
