import type { Faq, Product } from '@/data/types';
import { site } from '@/data/site';
import { getCategory } from '@/data/categories';
import { formatCapacity, formatDimensions, formatPower } from './format';

const abs = (base: URL | string, path: string) => new URL(path, base).toString();

export function organizationJsonLd(base: URL | string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.legalName,
    url: abs(base, '/'),
    email: site.email,
    telephone: site.phone,
    address: { '@type': 'PostalAddress', streetAddress: site.address, addressCountry: 'CN' },
    sameAs: Object.values(site.social),
  };
}

export function productJsonLd(p: Product, base: URL | string) {
  const m = p.models[0];
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    description: p.summary,
    sku: p.models.map((x) => x.model).join(', '),
    mpn: m.model,
    category: getCategory(p.category).name,
    image: p.images.map((i) => abs(base, i.src)),
    url: abs(base, `/products/${p.slug}`),
    brand: { '@type': 'Brand', name: site.shortName },
    manufacturer: { '@type': 'Organization', name: site.legalName },
    material: m.material,
    additionalProperty: [
      ...p.models.map((x) => ({
        '@type': 'PropertyValue',
        name: `${x.model} capacity`,
        value: formatCapacity(x.capacity),
      })),
      { '@type': 'PropertyValue', name: 'Power', value: p.models.map((x) => `${x.model}: ${formatPower(x.powerKw)}`).join('; ') },
      { '@type': 'PropertyValue', name: 'Voltage', value: m.voltage },
      { '@type': 'PropertyValue', name: 'Dimensions', value: formatDimensions(m.dimensions) },
      { '@type': 'PropertyValue', name: 'Applications', value: p.applications.join(', ') },
    ],
    ...(p.videoUrl
      ? {
          subjectOf: {
            '@type': 'VideoObject',
            name: `${p.name} working video`,
            thumbnailUrl: abs(base, p.videoPoster),
            contentUrl: p.videoUrl.startsWith('http') ? p.videoUrl : abs(base, p.videoUrl),
            description: p.tagline,
          },
        }
      : {}),
  };
}

export function faqJsonLd(items: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[], base: URL | string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(base, it.path),
    })),
  };
}
