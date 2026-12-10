import type { CaseStudy } from './types';

const photo = (src: string, alt: string) => ({ src, alt, kind: 'photo' as const, width: 1200, height: 900 });

export const cases: CaseStudy[] = [
  {
    id: 'salad-plant-mexico',
    title: 'Fresh-cut salad line for a supermarket supplier',
    client: 'Regional fresh-cut processor',
    country: 'Mexico',
    industry: 'Fresh-cut vegetables',
    summary:
      'Replaced manual washing with a 1,000 kg/h FVL line feeding MAP packing, meeting retailer hygiene audits.',
    result: [
      { label: 'Capacity', value: '1,000 kg/h' },
      { label: 'Labour saved', value: '−14 workers' },
      { label: 'Payback', value: '11 months' },
    ],
    productSlugs: ['fruit-vegetable-washing-cutting-line', 'multifunction-vegetable-cutter'],
    image: photo('/images/cases/case-1.svg', 'Fresh-cut salad processing plant in Mexico'),
  },
  {
    id: 'marinating-saudi',
    title: 'Marinated chicken workshop for QSR chain',
    client: 'Poultry processor',
    country: 'Saudi Arabia',
    industry: 'Poultry',
    summary:
      'Three VT-1000 vacuum tumblers with chilling jackets standardised marinade uptake across 40+ restaurants.',
    result: [
      { label: 'Yield gain', value: '+12%' },
      { label: 'Batch size', value: '750 kg' },
      { label: 'Recipes', value: '18 stored' },
    ],
    productSlugs: ['vacuum-tumbler'],
    image: photo('/images/cases/case-2.svg', 'Meat marinating workshop in Saudi Arabia'),
  },
  {
    id: 'dumpling-poland',
    title: 'Frozen pierogi & dumpling factory',
    client: 'Frozen food manufacturer',
    country: 'Poland',
    industry: 'Frozen food',
    summary:
      'Two DP-12000 machines with custom pierogi moulds, linked to a spiral freezer for export production.',
    result: [
      { label: 'Output', value: '24,000 pcs/h' },
      { label: 'Dough waste', value: '−90%' },
      { label: 'Shapes', value: '4 moulds' },
    ],
    productSlugs: ['automatic-dumpling-machine'],
    image: photo('/images/cases/case-3.svg', 'Frozen dumpling factory in Poland'),
  },
];
