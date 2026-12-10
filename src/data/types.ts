/**
 * Domain types for the food-machinery catalogue.
 * Data lives in src/data/*.ts — pages/components must never hard-code
 * machine specs, FAQs or cases (see .agent/skills/food-machinery-web).
 */

export type CategoryId =
  | 'fruit-vegetable'
  | 'meat-processing'
  | 'snack-frying'
  | 'dough-pastry';

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
}

export type CapacityUnit = 'kg/h' | 'pcs/min' | 'kg/batch';

export interface Range {
  min: number;
  max: number;
}

export interface Dimensions {
  /** millimetres */
  length: number;
  width: number;
  height: number;
}

export interface MachineModel {
  model: string;
  capacity: Range & { unit: CapacityUnit };
  /** installed power in kW */
  powerKw: number;
  /** e.g. "380V / 50Hz, 3-Phase" — customisable list below */
  voltage: string;
  material: string;
  dimensions: Dimensions;
  /** net weight in kg */
  weightKg: number;
  /** optional extra rows rendered in the comparison table */
  extra?: Record<string, string>;
}

export interface ProductImage {
  src: string;
  alt: string;
  /** render = white-background machine image (object-contain); photo = on-site photo (object-cover) */
  kind: 'render' | 'photo';
  width: number;
  height: number;
}

/** Icon keys are mapped to Lucide components in src/components/ui/Icon.astro */
export type IconKey =
  | 'droplets'
  | 'scissors'
  | 'gauge'
  | 'shield'
  | 'wrench'
  | 'thermometer'
  | 'zap'
  | 'conveyor'
  | 'cpu'
  | 'sparkles'
  | 'timer'
  | 'layers';

export interface ProcessDetail {
  title: string;
  description: string;
  icon: IconKey;
  image?: ProductImage;
}

export interface Product {
  slug: string;
  name: string;
  /** short series code, used as SKU prefix */
  series: string;
  category: CategoryId;
  /** one-line value proposition */
  tagline: string;
  summary: string;
  images: ProductImage[];
  /** YouTube URL or MP4 path. null = placeholder (video not yet available) */
  videoUrl: string | null;
  videoPoster: string;
  videoDurationLabel?: string;
  /** raw materials / finished products this machine handles */
  applications: string[];
  highlights: string[];
  compliance: string[];
  processDetails: ProcessDetail[];
  models: MachineModel[];
  /** ids from src/data/faqs.ts */
  faqIds: string[];
  featured?: boolean;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
  /** global = shown on home page */
  scope: 'global' | 'product';
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  country: string;
  industry: string;
  summary: string;
  result: { label: string; value: string }[];
  productSlugs: string[];
  image: ProductImage;
}
