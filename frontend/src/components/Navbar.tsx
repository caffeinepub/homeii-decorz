import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Collections', href: '#collections' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-cream-200/95 backdrop-blur-md shadow-warm border-b border-gold-200'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('#home')}
            className="flex items-center gap-2 group"
            aria-label="Homeii Decorz - Go to top"
          >
            <img
              src="/assets/generated/homeii-logo.dim_400x120.png"
              alt="Homeii Decorz"
              className="h-10 md:h-12 w-auto object-contain"
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = 'none';
                const sibling = target.nextElementSibling as HTMLElement;
                if (sibling) sibling.style.display = 'flex';
              }}
            />
            <span
              className="hidden font-heading text-xl md:text-2xl font-semibold text-terracotta-600 tracking-wide"
              style={{ display: 'none' }}
            >
              Homeii Decorz
            </span>
          </button>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  className="font-body text-sm font-400 tracking-widest uppercase text-foreground/70 hover:text-terracotta-500 transition-colors duration-200 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-terracotta-400 transition-all duration-300 group-hover:w-full" />
                </button>
              </li>
            ))}
          </ul>

          {/* Shop CTA (desktop) */}
          <div className="hidden md:block">
            <button
              onClick={() => handleNavClick('#collections')}
              className="font-body text-sm font-700 tracking-wider uppercase px-5 py-2 rounded-sm bg-terracotta-500 text-cream-100 hover:bg-terracotta-600 transition-colors duration-200 shadow-xs"
            >
              Shop Now
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-md text-foreground/70 hover:text-terracotta-500 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          mobileOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        } bg-cream-200/98 backdrop-blur-md border-b border-gold-200`}
      >
        <ul className="flex flex-col px-6 py-4 gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNavClick(link.href)}
                className="w-full text-left font-body text-sm tracking-widest uppercase py-3 text-foreground/70 hover:text-terracotta-500 transition-colors border-b border-gold-100 last:border-0"
              >
                {link.label}
              </button>
            </li>
          ))}
          <li className="pt-3">
            <button
              onClick={() => handleNavClick('#collections')}
              className="w-full font-body text-sm font-700 tracking-wider uppercase px-5 py-2.5 rounded-sm bg-terracotta-500 text-cream-100 hover:bg-terracotta-600 transition-colors"
            >
              Shop Now
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
