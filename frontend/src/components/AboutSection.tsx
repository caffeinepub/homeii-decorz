import { Sparkles, Star, Heart, Leaf } from 'lucide-react';

const features = [
  {
    icon: Sparkles,
    title: 'Curated Selection',
    description:
      'Every item in our collection is hand-picked by our décor experts for quality, style, and the ability to transform any room into a beautiful sanctuary.',
  },
  {
    icon: Star,
    title: 'Quality Products',
    description:
      'We partner with trusted brands and artisans to bring you home décor that is built to last — combining timeless aesthetics with exceptional craftsmanship.',
  },
  {
    icon: Heart,
    title: 'Easy Shopping',
    description:
      'Shop seamlessly through Amazon with trusted reviews, fast delivery, and easy returns. We make finding your perfect piece effortless and enjoyable.',
  },
  {
    icon: Leaf,
    title: 'Sustainable Choices',
    description:
      'We prioritize eco-conscious products made from natural, sustainable materials — so your home can be beautiful and kind to the planet.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-cream-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          {/* Left: Text */}
          <div>
            <p className="font-body text-xs tracking-[0.3em] uppercase text-terracotta-400 mb-3">
              Our Story
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-semibold text-foreground mb-6 leading-tight">
              Bringing Beauty <br />
              <em className="font-display italic font-light text-terracotta-500">Home</em>
            </h2>
            <div className="h-px w-16 bg-gold-400/60 mb-6" />
            <p className="font-body text-base text-muted-foreground leading-relaxed mb-5">
              At <strong className="text-foreground font-semibold">Homeii Decorz</strong>, we believe that your home is a reflection of who you are. Our mission is to help you discover beautiful, high-quality décor pieces that tell your story and create spaces you truly love.
            </p>
            <p className="font-body text-base text-muted-foreground leading-relaxed mb-8">
              From cozy textiles and artisan ceramics to statement wall pieces and lush botanicals — we curate only the finest items, all available through Amazon for your convenience.
            </p>
            <button
              onClick={() => document.querySelector('#collections')?.scrollIntoView({ behavior: 'smooth' })}
              className="font-body text-sm font-700 tracking-wider uppercase px-7 py-3.5 bg-terracotta-500 hover:bg-terracotta-600 text-cream-100 transition-all duration-200 rounded-sm shadow-warm hover:shadow-warm-lg"
            >
              Explore Collections
            </button>
          </div>

          {/* Right: Decorative image grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-3">
              <div className="aspect-[3/4] rounded-xl overflow-hidden shadow-warm">
                <img
                  src="/assets/generated/product-vases.dim_600x600.png"
                  alt="Ceramic vases"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[3/4] rounded-xl overflow-hidden shadow-warm mt-8">
                <img
                  src="/assets/generated/product-candles.dim_600x600.png"
                  alt="Botanical candles"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-card rounded-xl p-4 shadow-warm-lg border border-gold-200">
              <p className="font-heading text-2xl font-semibold text-terracotta-500">500+</p>
              <p className="font-body text-xs text-muted-foreground tracking-wide">Curated Products</p>
            </div>
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="bg-card rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5 border border-gold-100"
              >
                <div className="w-11 h-11 rounded-lg bg-terracotta-50 flex items-center justify-center mb-4">
                  <Icon size={20} className="text-terracotta-500" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
