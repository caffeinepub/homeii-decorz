export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  affiliateUrl: string;
  imageUrl: string;
  category: string;
  badge?: string;
}

export const products: Product[] = [
  {
    id: 'pillow-001',
    name: 'Terracotta Throw Pillow',
    description: 'Luxuriously soft decorative pillow in warm terracotta tones. Perfect for adding a cozy, earthy touch to any sofa or bed.',
    price: '$34.99',
    affiliateUrl: 'https://www.amazon.com/dp/EXAMPLE1?tag=homeii-20',
    imageUrl: '/assets/generated/product-pillow.dim_600x600.png',
    category: 'Textiles',
    badge: 'Best Seller',
  },
  {
    id: 'vases-002',
    name: 'Ceramic Vase Set',
    description: 'Minimalist ceramic vases in cream and sage green. A stunning trio for shelves, mantels, or dining tables.',
    price: '$49.99',
    affiliateUrl: 'https://www.amazon.com/dp/EXAMPLE2?tag=homeii-20',
    imageUrl: '/assets/generated/product-vases.dim_600x600.png',
    category: 'Décor',
    badge: 'New Arrival',
  },
  {
    id: 'blanket-003',
    name: 'Knit Wool Throw Blanket',
    description: 'Chunky knit blanket in warm beige — the ultimate cozy companion for cool evenings. Drapes beautifully over any chair.',
    price: '$59.99',
    affiliateUrl: 'https://www.amazon.com/dp/EXAMPLE3?tag=homeii-20',
    imageUrl: '/assets/generated/product-blanket.dim_600x600.png',
    category: 'Textiles',
  },
  {
    id: 'candles-004',
    name: 'Botanical Candle Set',
    description: 'Hand-poured scented candles with botanical elements. Fill your home with warm, natural fragrances and soft candlelight.',
    price: '$42.00',
    affiliateUrl: 'https://www.amazon.com/dp/EXAMPLE4?tag=homeii-20',
    imageUrl: '/assets/generated/product-candles.dim_600x600.png',
    category: 'Ambiance',
    badge: 'Fan Favorite',
  },
  {
    id: 'clock-005',
    name: 'Rustic Wall Clock',
    description: 'Artisan wooden wall clock with gold accents. A timeless statement piece that blends rustic charm with modern elegance.',
    price: '$78.00',
    affiliateUrl: 'https://www.amazon.com/dp/EXAMPLE5?tag=homeii-20',
    imageUrl: '/assets/generated/product-clock.dim_600x600.png',
    category: 'Wall Décor',
  },
  {
    id: 'plant-006',
    name: 'Indoor Potted Plant',
    description: 'Lush indoor plant in a handcrafted terracotta pot. Brings life, freshness, and natural beauty to any living space.',
    price: '$29.99',
    affiliateUrl: 'https://www.amazon.com/dp/EXAMPLE6?tag=homeii-20',
    imageUrl: '/assets/generated/product-plant.dim_600x600.png',
    category: 'Botanicals',
    badge: 'Top Pick',
  },
];
