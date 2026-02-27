export default function Hero() {
  const handleScrollToCollections = () => {
    const el = document.querySelector('#collections');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/hero-banner.dim_1920x1080.png"
          alt="Beautiful home decor living room"
          className="w-full h-full object-cover object-center"
        />
        {/* Warm overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/30 via-foreground/20 to-foreground/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-terracotta-900/30 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        {/* Eyebrow */}
        <p className="font-body text-xs tracking-[0.3em] uppercase text-gold-200 mb-4 animate-fade-in">
          Curated Home Décor
        </p>

        {/* Brand Name */}
        <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold text-cream-100 leading-tight mb-4 animate-fade-up">
          Homeii Decorz
        </h1>

        {/* Decorative divider */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="h-px w-16 bg-gold-300/60" />
          <div className="w-1.5 h-1.5 rounded-full bg-gold-300/80" />
          <div className="h-px w-16 bg-gold-300/60" />
        </div>

        {/* Tagline */}
        <p className="font-display text-xl sm:text-2xl md:text-3xl italic font-light text-cream-200/90 mb-10 leading-relaxed animate-fade-up">
          Transform your space into a sanctuary of style & warmth
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-up">
          <button
            onClick={handleScrollToCollections}
            className="font-body text-sm font-700 tracking-[0.15em] uppercase px-8 py-4 bg-terracotta-500 hover:bg-terracotta-400 text-cream-100 transition-all duration-300 shadow-warm hover:shadow-warm-lg hover:-translate-y-0.5 rounded-sm min-w-[180px]"
          >
            Explore Collections
          </button>
          <button
            onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
            className="font-body text-sm font-400 tracking-[0.15em] uppercase px-8 py-4 border border-cream-200/60 text-cream-100 hover:bg-cream-100/10 transition-all duration-300 rounded-sm min-w-[180px]"
          >
            Our Story
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream-200/60">
          <span className="font-body text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-cream-200/60 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}
