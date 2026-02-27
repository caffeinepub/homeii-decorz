import { SiInstagram, SiFacebook, SiPinterest } from 'react-icons/si';
import { Heart } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Collections', href: '#collections' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { icon: SiInstagram, label: 'Instagram', href: '#' },
  { icon: SiFacebook, label: 'Facebook', href: '#' },
  { icon: SiPinterest, label: 'Pinterest', href: '#' },
];

export default function Footer() {
  const handleNavClick = (href: string) => {
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  const appId = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'homeii-decorz'
  );

  return (
    <footer className="bg-foreground text-cream-200">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <img
              src="/assets/generated/homeii-logo.dim_400x120.png"
              alt="Homeii Decorz"
              className="h-10 w-auto object-contain mb-4 brightness-0 invert opacity-80"
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = 'none';
                const sibling = target.nextElementSibling as HTMLElement;
                if (sibling) sibling.style.display = 'block';
              }}
            />
            <h3
              className="font-heading text-xl font-semibold text-cream-100 mb-4"
              style={{ display: 'none' }}
            >
              Homeii Decorz
            </h3>
            <p className="font-body text-sm text-cream-300/70 leading-relaxed mb-6 max-w-xs">
              Curating beautiful home décor to transform your living spaces into sanctuaries of style and warmth.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-sm bg-cream-100/10 hover:bg-terracotta-500 flex items-center justify-center transition-all duration-200 text-cream-300/70 hover:text-cream-100"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="font-body text-xs tracking-[0.25em] uppercase text-gold-400 mb-5">
              Navigate
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="font-body text-sm text-cream-300/70 hover:text-cream-100 transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Shop Column */}
          <div>
            <h4 className="font-body text-xs tracking-[0.25em] uppercase text-gold-400 mb-5">
              Shop
            </h4>
            <ul className="space-y-3">
              {['Textiles', 'Décor', 'Ambiance', 'Wall Décor', 'Botanicals'].map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => handleNavClick('#collections')}
                    className="font-body text-sm text-cream-300/70 hover:text-cream-100 transition-colors duration-200"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Affiliate Disclosure */}
      <div className="border-t border-cream-100/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="font-body text-xs text-cream-300/50 leading-relaxed text-center mb-4">
            <strong className="text-cream-300/70">Affiliate Disclosure:</strong>{' '}
            Homeii Decorz is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com.
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-cream-100/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-cream-300/40">
            © {new Date().getFullYear()} Homeii Decorz. All rights reserved.
          </p>
          <p className="font-body text-xs text-cream-300/40 flex items-center gap-1">
            Built with{' '}
            <Heart size={11} className="text-terracotta-400 fill-terracotta-400" />{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-terracotta-400 hover:text-terracotta-300 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
