export interface Product {
  slug: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
  inStock?: boolean;
}

export const products: Product[] = [
  {
    slug: 'lighthouse-tee',
    name: 'Lighthouse Tee',
    price: 35,
    category: 'Apparel',
    description: 'Classic heavyweight tee with the Lighthouse Church logo. Printed in Boston. 100% cotton, unisex fit. Available in black and white.',
    image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=800&q=80',
    inStock: true,
  },
  {
    slug: 'lighthouse-hoodie',
    name: 'Lighthouse Hoodie',
    price: 65,
    category: 'Apparel',
    description: 'Premium pullover hoodie. Midweight fleece, kangaroo pocket, embroidered logo on chest. The perfect piece for Boston winters.',
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80',
    inStock: true,
  },
  {
    slug: 'lighthouse-mug',
    name: 'Lighthouse Mug',
    price: 18,
    category: 'Accessories',
    description: '15oz ceramic mug. Dishwasher safe. A great way to start your morning in the Word — coffee in one hand, Bible in the other.',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80',
    inStock: true,
  },
  {
    slug: 'boston-crew',
    name: 'Boston Crew Neck',
    price: 55,
    category: 'Apparel',
    description: 'Soft fleece crew neck sweatshirt. Relaxed fit, screen-printed Lighthouse graphic. Inspired by the city we serve.',
    image: 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=800&q=80',
    inStock: true,
  },
  {
    slug: 'lighthouse-cap',
    name: 'Lighthouse Cap',
    price: 28,
    category: 'Accessories',
    description: 'Structured 6-panel cap with embroidered Lighthouse logo. One size fits most, adjustable strap. Clean and minimal.',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=80',
    inStock: true,
  },
  {
    slug: 'lighthouse-tote',
    name: 'Lighthouse Tote Bag',
    price: 22,
    category: 'Accessories',
    description: 'Heavy canvas tote with screen-printed design. Carries your Bible, your notes, and your coffee. For every day that matters.',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&q=80',
    inStock: true,
  },
];

export const retreats = [
  {
    slug: 'spring-retreat-2025',
    title: 'Spring Retreat 2025',
    date: '2025-05-09T09:00:00',
    endDate: '2025-05-11T17:00:00',
    location: 'Camp Spofford, New Hampshire',
    price: 120,
    description: 'A weekend away to rest, reconnect with God, and build deeper community. Worship, prayer, Word, and time in nature. All meals included.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
    capacity: 40,
    soldOut: false,
    ticketUrl: null,
    featured: true,
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getRetreat(slug: string) {
  return retreats.find(r => r.slug === slug);
}
