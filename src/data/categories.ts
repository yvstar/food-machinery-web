import type { Category, CategoryId } from './types';

export const categories: Category[] = [
  {
    id: 'fruit-vegetable',
    name: 'Fruit & Vegetable Processing',
    description: 'Washing, peeling, cutting and dewatering for fresh-cut and pre-processed produce.',
  },
  {
    id: 'meat-processing',
    name: 'Meat Processing',
    description: 'Marinating, tumbling, mincing and forming equipment for meat and seafood plants.',
  },
  {
    id: 'snack-frying',
    name: 'Snack & Frying',
    description: 'Continuous fryers, de-oiling and seasoning systems for chips, nuts and snacks.',
  },
  {
    id: 'dough-pastry',
    name: 'Dough & Pastry',
    description: 'Dumpling, spring roll and filled-dough forming machines for frozen food factories.',
  },
];

export function getCategory(id: CategoryId): Category {
  const c = categories.find((x) => x.id === id);
  if (!c) throw new Error(`Unknown category: ${id}`);
  return c;
}
