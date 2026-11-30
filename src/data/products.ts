import type { Product } from './types'

const IMG_PRODUCTS = [
  '1523275335684-37898b6baf30', '1491553895911-0055eca6402d', '1542291026-7eec264c27ff',
  '1585386959984-a4155224a1ad', '1560769629-975ec94e6a86', '1608231387042-66d1773070a5',
  '1441986300917-64674bd600d8', '1526170375885-4d8ecf77b99f', '1572635196237-14b3f281503f',
  '1503341504253-dff4815485f1', '1504204267155-aaad8e81290d',
]

function imgHash(s: string): number {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0
  return h
}

function unsplash(id: string, w: number, h: number): string {
  return `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=70&auto=format`
}

const LEGACY_IMAGE_SLUGS: Record<string, string> = {
  'novasound-pro-wireless-headphones': 'fone-novasound-pro',
  'pulse-x2-smartwatch': 'smartwatch-pulse-x2',
  'boomgo-portable-bluetooth-speaker': 'caixa-som-boomgo',
  'keyforge-rgb-mechanical-keyboard': 'teclado-keyforge-rgb',
  'streamcam-4k-webcam': 'webcam-streamcam-4k',
  'essential-cotton-t-shirt': 'camiseta-essential',
  'urbanflow-windbreaker-jacket': 'jaqueta-urbanflow',
  'denim-co-slim-fit-jeans': 'calca-jeans-denim',
  'springline-floral-dress': 'vestido-floral',
  'aurora-led-desk-lamp': 'luminaria-aurora',
  'chef-master-non-stick-cookware-set': 'panelas-chef-master',
  'cozyhome-soft-throw-blanket': 'manta-aconchego',
  'zenair-aroma-diffuser': 'difusor-zenair',
  'speedrun-running-shoes': 'tenis-speedrun',
  'hydrofit-insulated-water-bottle': 'garrafa-hydrofit',
  'powerlift-adjustable-dumbbell-set': 'halteres-powerlift',
  'trail-adventure-30l-backpack': 'mochila-trail-30l',
  'glow-vitamin-c-facial-serum': 'serum-glow-vitc',
  'pure-routine-skincare-set': 'kit-pure-routine',
  'noir-eau-de-parfum-100ml': 'perfume-noir',
  'iondry-professional-hair-dryer': 'secador-iondry',
  'horizon-uv400-sunglasses': 'oculos-horizon',
  'heritage-leather-wallet': 'carteira-heritage',
  'metro-15-inch-laptop-backpack': 'mochila-metro-15',
}

export function productImages(slug: string, count = 4): string[] {
  const imageSlug = LEGACY_IMAGE_SLUGS[slug] ?? slug

  return Array.from({ length: count }, (_, i) =>
    unsplash(IMG_PRODUCTS[imgHash(`${imageSlug}-${i}`) % IMG_PRODUCTS.length], 600, 600)
  )
}

const COLORS = ['#101828', '#465fff', '#f04438', '#12b76a', '#fdb022', '#ffffff']
const SIZES_CLOTHES = ['XS', 'S', 'M', 'L', 'XL']
const SIZES_SHOES = ['38', '39', '40', '41', '42', '43']
const SIZES_NONE: string[] = []

const sampleReviews = (rating: number) => [
  { author: 'Sarah K.', rating: Math.min(5, Math.round(rating)), date: '2026-04-12', comment: 'Excellent product. The quality is impressive and it works exactly as expected.' },
  { author: 'Ahmed R.', rating: Math.max(3, Math.round(rating) - 1), date: '2026-03-28', comment: 'Good value for money. The product arrived in good condition.' },
  { author: 'Ayesha M.', rating: 5, date: '2026-03-02', comment: 'Really happy with this purchase. Nicely packed and worth the price.' },
]

type Seed = {
  name: string
  slug: string
  price: number
  priceOld?: number
  category: string
  brand: string
  rating: number
  reviewsCount: number
  stock: number
  sizes: string[]
  flags?: Partial<Pick<Product, 'featured' | 'bestseller' | 'isNew'>>
}

const seeds: Seed[] = [
  // Electronics
  { name: 'NovaSound Pro Wireless Bluetooth Headphones', slug: 'novasound-pro-wireless-headphones', price: 8999, priceOld: 11999, category: 'electronics', brand: 'NovaSound', rating: 4.7, reviewsCount: 214, stock: 32, sizes: SIZES_NONE, flags: { featured: true, bestseller: true } },
  { name: 'Pulse X2 Smartwatch', slug: 'pulse-x2-smartwatch', price: 12999, priceOld: 15999, category: 'electronics', brand: 'Pulse', rating: 4.5, reviewsCount: 158, stock: 18, sizes: SIZES_NONE, flags: { featured: true, isNew: true } },
  { name: 'BoomGo Portable Bluetooth Speaker', slug: 'boomgo-portable-bluetooth-speaker', price: 5999, category: 'electronics', brand: 'BoomGo', rating: 4.3, reviewsCount: 96, stock: 54, sizes: SIZES_NONE, flags: { bestseller: true } },
  { name: 'KeyForge RGB Mechanical Keyboard', slug: 'keyforge-rgb-mechanical-keyboard', price: 8999, priceOld: 10999, category: 'electronics', brand: 'KeyForge', rating: 4.8, reviewsCount: 312, stock: 7, sizes: SIZES_NONE, flags: { featured: true } },
  { name: 'StreamCam 4K Webcam', slug: 'streamcam-4k-webcam', price: 14999, category: 'electronics', brand: 'StreamCam', rating: 4.2, reviewsCount: 44, stock: 0, sizes: SIZES_NONE },

  // Fashion
  { name: 'Essential Cotton T-Shirt', slug: 'essential-cotton-t-shirt', price: 2499, priceOld: 2999, category: 'fashion', brand: 'Essential', rating: 4.6, reviewsCount: 187, stock: 120, sizes: SIZES_CLOTHES, flags: { bestseller: true } },
  { name: 'UrbanFlow Windbreaker Jacket', slug: 'urbanflow-windbreaker-jacket', price: 6999, priceOld: 8999, category: 'fashion', brand: 'UrbanFlow', rating: 4.4, reviewsCount: 72, stock: 23, sizes: SIZES_CLOTHES, flags: { featured: true } },
  { name: 'Denim Co. Slim-Fit Jeans', slug: 'denim-co-slim-fit-jeans', price: 4999, category: 'fashion', brand: 'Denim Co.', rating: 4.1, reviewsCount: 58, stock: 41, sizes: SIZES_CLOTHES },
  { name: 'Springline Floral Dress', slug: 'springline-floral-dress', price: 5999, priceOld: 7499, category: 'fashion', brand: 'Springline', rating: 4.7, reviewsCount: 134, stock: 16, sizes: SIZES_CLOTHES, flags: { isNew: true } },

  // Home
  { name: 'Aurora LED Desk Lamp', slug: 'aurora-led-desk-lamp', price: 3999, category: 'home-living', brand: 'Aurora', rating: 4.5, reviewsCount: 89, stock: 38, sizes: SIZES_NONE, flags: { featured: true } },
  { name: 'Chef Master Non-Stick Cookware Set', slug: 'chef-master-non-stick-cookware-set', price: 15999, priceOld: 19999, category: 'home-living', brand: 'Chef Master', rating: 4.8, reviewsCount: 203, stock: 12, sizes: SIZES_NONE, flags: { bestseller: true } },
  { name: 'CozyHome Soft Throw Blanket', slug: 'cozyhome-soft-throw-blanket', price: 3499, priceOld: 4499, category: 'home-living', brand: 'CozyHome', rating: 4.6, reviewsCount: 67, stock: 75, sizes: SIZES_NONE },
  { name: 'ZenAir Aroma Diffuser', slug: 'zenair-aroma-diffuser', price: 2999, category: 'home-living', brand: 'ZenAir', rating: 4.3, reviewsCount: 51, stock: 60, sizes: SIZES_NONE, flags: { isNew: true } },

  // Sports
  { name: 'SpeedRun Running Shoes', slug: 'speedrun-running-shoes', price: 11999, priceOld: 14999, category: 'sports', brand: 'SpeedRun', rating: 4.7, reviewsCount: 298, stock: 26, sizes: SIZES_SHOES, flags: { featured: true, bestseller: true } },
  { name: 'HydroFit 1L Insulated Water Bottle', slug: 'hydrofit-insulated-water-bottle', price: 2499, category: 'sports', brand: 'HydroFit', rating: 4.5, reviewsCount: 142, stock: 88, sizes: SIZES_NONE },
  { name: 'PowerLift Adjustable Dumbbell Set', slug: 'powerlift-adjustable-dumbbell-set', price: 24999, priceOld: 29999, category: 'sports', brand: 'PowerLift', rating: 4.8, reviewsCount: 76, stock: 9, sizes: SIZES_NONE, flags: { featured: true } },
  { name: 'Trail Adventure 30L Backpack', slug: 'trail-adventure-30l-backpack', price: 8999, category: 'sports', brand: 'Adventure', rating: 4.4, reviewsCount: 63, stock: 34, sizes: SIZES_NONE, flags: { isNew: true } },

  // Beauty
  { name: 'Glow Vitamin C Facial Serum', slug: 'glow-vitamin-c-facial-serum', price: 3999, priceOld: 4999, category: 'beauty', brand: 'Glow', rating: 4.6, reviewsCount: 221, stock: 47, sizes: SIZES_NONE, flags: { bestseller: true } },
  { name: 'Pure Routine Skincare Set', slug: 'pure-routine-skincare-set', price: 8999, priceOld: 11999, category: 'beauty', brand: 'Pure', rating: 4.7, reviewsCount: 95, stock: 21, sizes: SIZES_NONE, flags: { featured: true } },
  { name: 'Noir Eau de Parfum 100ml', slug: 'noir-eau-de-parfum-100ml', price: 9999, category: 'beauty', brand: 'Essence', rating: 4.5, reviewsCount: 118, stock: 15, sizes: SIZES_NONE },
  { name: 'IonDry Professional Hair Dryer', slug: 'iondry-professional-hair-dryer', price: 7999, priceOld: 9999, category: 'beauty', brand: 'IonDry', rating: 4.3, reviewsCount: 54, stock: 28, sizes: SIZES_NONE, flags: { isNew: true } },

  // Accessories
  { name: 'Horizon UV400 Sunglasses', slug: 'horizon-uv400-sunglasses', price: 3999, priceOld: 4999, category: 'accessories', brand: 'Horizon', rating: 4.4, reviewsCount: 87, stock: 43, sizes: SIZES_NONE, flags: { featured: true } },
  { name: 'Heritage Leather Wallet', slug: 'heritage-leather-wallet', price: 2999, category: 'accessories', brand: 'Heritage', rating: 4.6, reviewsCount: 109, stock: 56, sizes: SIZES_NONE, flags: { bestseller: true } },
  { name: 'Metro 15-Inch Laptop Backpack', slug: 'metro-15-inch-laptop-backpack', price: 6999, priceOld: 8999, category: 'accessories', brand: 'Metro', rating: 4.5, reviewsCount: 132, stock: 30, sizes: SIZES_NONE },
]

export const products: Product[] = seeds.map((s, i) => ({
  id: i + 1,
  name: s.name,
  slug: s.slug,
  price: s.price,
  priceOld: s.priceOld,
  category: s.category,
  brand: s.brand,
  rating: s.rating,
  reviewsCount: s.reviewsCount,
  stock: s.stock,
  description: `${s.name} by ${s.brand}. A quality product designed for everyday use, combining practical features, reliable performance and a clean finish. This is a sample product description for the E-SHOP online store.`,
  variants: {
    colors: COLORS.slice(0, 4),
    sizes: s.sizes,
  },
  specs: [
    { label: 'Brand', value: s.brand },
    { label: 'Warranty', value: '12 months' },
    { label: 'Availability', value: 'In Pakistan' },
    { label: 'SKU', value: `SKU-${1000 + i}` },
  ],
  reviews: sampleReviews(s.rating),
  ...s.flags,
  createdAt: new Date(2026, 0, 1 + i * 3).toISOString(),
}))

export const brands = Array.from(new Set(products.map((p) => p.brand))).sort()

export const priceBounds = {
  min: Math.floor(Math.min(...products.map((p) => p.price))),
  max: Math.ceil(Math.max(...products.map((p) => p.price))),
}

const LEGACY_PRODUCT_SLUGS: Record<string, string> = {
  'fone-novasound-pro': 'novasound-pro-wireless-headphones',
  'smartwatch-pulse-x2': 'pulse-x2-smartwatch',
  'caixa-som-boomgo': 'boomgo-portable-bluetooth-speaker',
  'teclado-keyforge-rgb': 'keyforge-rgb-mechanical-keyboard',
  'webcam-streamcam-4k': 'streamcam-4k-webcam',
  'camiseta-essential': 'essential-cotton-t-shirt',
  'jaqueta-urbanflow': 'urbanflow-windbreaker-jacket',
  'calca-jeans-denim': 'denim-co-slim-fit-jeans',
  'vestido-floral': 'springline-floral-dress',
  'luminaria-aurora': 'aurora-led-desk-lamp',
  'panelas-chef-master': 'chef-master-non-stick-cookware-set',
  'manta-aconchego': 'cozyhome-soft-throw-blanket',
  'difusor-zenair': 'zenair-aroma-diffuser',
  'tenis-speedrun': 'speedrun-running-shoes',
  'garrafa-hydrofit': 'hydrofit-insulated-water-bottle',
  'halteres-powerlift': 'powerlift-adjustable-dumbbell-set',
  'mochila-trail-30l': 'trail-adventure-30l-backpack',
  'serum-glow-vitc': 'glow-vitamin-c-facial-serum',
  'kit-pure-routine': 'pure-routine-skincare-set',
  'perfume-noir': 'noir-eau-de-parfum-100ml',
  'secador-iondry': 'iondry-professional-hair-dryer',
  'oculos-horizon': 'horizon-uv400-sunglasses',
  'carteira-heritage': 'heritage-leather-wallet',
  'mochila-metro-15': 'metro-15-inch-laptop-backpack',
}

export function findProduct(slug: string): Product | undefined {
  const canonicalSlug = LEGACY_PRODUCT_SLUGS[slug] ?? slug
  return products.find((p) => p.slug === canonicalSlug)
}

export function relatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit)
}
