import type { Category } from './types'

export const categories: Category[] = [
  { id: 1, slug: 'electronics', name: 'Electronics', icon: 'package', description: 'Gadgets and electronic devices' },
  { id: 2, slug: 'fashion', name: 'Fashion', icon: 'tag', description: 'Clothing and everyday style' },
  { id: 3, slug: 'home-living', name: 'Home & Living', icon: 'home', description: 'Essentials for your home' },
  { id: 4, slug: 'sports', name: 'Sports', icon: 'zap', description: 'Fitness and outdoor gear' },
  { id: 5, slug: 'beauty', name: 'Beauty', icon: 'star', description: 'Beauty and personal care' },
  { id: 6, slug: 'accessories', name: 'Accessories', icon: 'gift', description: 'Everyday accessories and more' },
]

const LEGACY_CATEGORY_SLUGS: Record<string, string> = {
  'eletronicos': 'electronics',
  'moda': 'fashion',
  'casa': 'home-living',
  'esportes': 'sports',
  'beleza': 'beauty',
  'acessorios': 'accessories',
}

export function findCategory(slug: string): Category | undefined {
  const canonicalSlug = LEGACY_CATEGORY_SLUGS[slug] ?? slug
  return categories.find((c) => c.slug === canonicalSlug)
}
