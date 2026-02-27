import { ShoppingBag, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden aspect-square bg-cream-300">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {product.badge && (
          <div className="absolute top-3 left-3">
            <span className="font-body text-xs font-700 tracking-wider uppercase px-2.5 py-1 bg-terracotta-500 text-cream-100 rounded-sm shadow-xs">
              {product.badge}
            </span>
          </div>
        )}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <span className="font-body text-xs tracking-wider uppercase px-2 py-1 bg-cream-100/90 text-terracotta-600 rounded-sm">
            {product.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-2 leading-snug">
          {product.name}
        </h3>
        <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
          {product.description}
        </p>

        {/* Price & CTA */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
          <span className="font-heading text-xl font-semibold text-terracotta-600">
            {product.price}
          </span>
          <a
            href={product.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-body text-xs font-700 tracking-wider uppercase px-4 py-2.5 bg-terracotta-500 hover:bg-terracotta-600 text-cream-100 rounded-sm transition-all duration-200 shadow-xs hover:shadow-warm group/btn"
            aria-label={`Shop ${product.name} on Amazon`}
          >
            <ShoppingBag size={13} />
            Shop on Amazon
            <ExternalLink size={11} className="opacity-60 group-hover/btn:opacity-100 transition-opacity" />
          </a>
        </div>
      </div>
    </article>
  );
}
