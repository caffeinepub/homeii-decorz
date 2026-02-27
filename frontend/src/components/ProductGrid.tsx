import ProductCard from './ProductCard';
import { products } from '@/data/products';
import { ShoppingBag } from 'lucide-react';

export default function ProductGrid() {
  return (
    <section id="collections" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-terracotta-400 mb-3">
            Handpicked for You
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-semibold text-foreground mb-4">
            Our Collections
          </h2>
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-12 bg-gold-400/50" />
            <ShoppingBag size={14} className="text-gold-500" />
            <div className="h-px w-12 bg-gold-400/50" />
          </div>
          <p className="font-body text-base text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Discover our carefully curated selection of home décor pieces — each chosen to bring warmth, beauty, and personality to your living spaces.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <p className="font-body text-sm text-muted-foreground mb-4">
            All products are available on Amazon with fast, reliable shipping.
          </p>
          <a
            href="https://www.amazon.com/s?k=home+decor&tag=homeii-20"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-body text-sm font-700 tracking-wider uppercase px-8 py-3.5 border-2 border-terracotta-400 text-terracotta-600 hover:bg-terracotta-500 hover:text-cream-100 hover:border-terracotta-500 transition-all duration-300 rounded-sm"
          >
            <ShoppingBag size={15} />
            Browse All on Amazon
          </a>
        </div>
      </div>
    </section>
  );
}
