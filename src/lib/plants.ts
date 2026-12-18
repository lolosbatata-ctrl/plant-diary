import { Plant } from '@/types';

const DAY = 24 * 60 * 60 * 1000;

export function needsWater(plant: Plant): boolean {
  return Date.now() - plant.lastWatered > plant.everyDays * DAY;
}