import type { MachineModel, Product } from '@/data/types';

const nf = new Intl.NumberFormat('en-US');
const nf1 = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });

const KG_TO_LB = 2.20462;
const MM_TO_IN = 0.0393701;
const KW_TO_HP = 1.34102;

/** "500–1,000 kg/h" */
export function formatCapacity(c: MachineModel['capacity']): string {
  return `${nf.format(c.min)}–${nf.format(c.max)} ${c.unit}`;
}

/** imperial equivalent for mass-based capacities, e.g. "1,100–2,200 lb/h" */
export function formatCapacityImperial(c: MachineModel['capacity']): string | null {
  if (c.unit === 'pcs/min') return `${nf.format(c.min * 60)}–${nf.format(c.max * 60)} pcs/h`;
  const unit = c.unit === 'kg/h' ? 'lb/h' : 'lb/batch';
  return `${nf.format(Math.round((c.min * KG_TO_LB) / 10) * 10)}–${nf.format(Math.round((c.max * KG_TO_LB) / 10) * 10)} ${unit}`;
}

export const formatPower = (kw: number) => `${nf1.format(kw)} kW`;
export const formatPowerImperial = (kw: number) => `${nf1.format(kw * KW_TO_HP)} hp`;

export const formatDimensions = (d: MachineModel['dimensions']) =>
  `${nf.format(d.length)} × ${nf.format(d.width)} × ${nf.format(d.height)} mm`;
export const formatDimensionsImperial = (d: MachineModel['dimensions']) =>
  `${nf.format(Math.round(d.length * MM_TO_IN))} × ${nf.format(Math.round(d.width * MM_TO_IN))} × ${nf.format(Math.round(d.height * MM_TO_IN))} in`;

export const formatWeight = (kg: number) => `${nf.format(kg)} kg`;
export const formatWeightImperial = (kg: number) => `${nf.format(Math.round(kg * KG_TO_LB))} lb`;

/** overall capacity range across all models of a product (same unit assumed) */
export function productCapacityRange(p: Product): string {
  const unit = p.models[0].capacity.unit;
  const min = Math.min(...p.models.map((m) => m.capacity.min));
  const max = Math.max(...p.models.map((m) => m.capacity.max));
  return formatCapacity({ min, max, unit });
}

export function productPowerRange(p: Product): string {
  const min = Math.min(...p.models.map((m) => m.powerKw));
  const max = Math.max(...p.models.map((m) => m.powerKw));
  return min === max ? formatPower(min) : `${nf1.format(min)}–${nf1.format(max)} kW`;
}
