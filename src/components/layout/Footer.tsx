import Link from 'next/link';

/**
 * Footer with brand info, social links, and navigation
 */

const FOOTER_NAV = {
  shop: [
    { label: 'Fascinators', href: '/catalog/fascinators' },
    { label: 'Boater Hats', href: '/catalog/boater-hats' },
    { label: 'Bridal Fans', href: '/catalog/bridal-fans' },
    { label: 'Custom Pieces', href: '/catalog/custom' },
    { label: 'All Products', href: '/catalog' },
  ],
  support: [
    { label: 'Contact Us', href: '/contact' },
    { label: 'FAQs', href: '/faq' },
    { label: 'Shipping Info', href: '/shipping' },
    { label: 'Returns', href: '/returns' },
    { label: 'Custom Orders', href: '/custom' },
  ],
  company: [
    { label: 'Our Story', href: '/about' },
    { label: 'Sustainability', href: '/sustainability' },
    { label: 'Press', href: '/press' },
    { label: 'Careers', href: '/careers' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
  ],
};

const SOCIAL_LINKS = [
  { name: 'Instagram', href: 'https://instagram.com/abifantasy_', icon: '📷' },
  { name: 'TikTok', href: 'https://tiktok.com/@abifantasybrand', icon: '🎵' },
  { name: 'Email', href: 'mailto:hello@abifantasy.com', icon: '✉️' },
  { name: 'WhatsApp', href: 'https://wa.me/234XXXXXXXXXX', icon: '💬' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal-900 text-cream-100 pt-16 pb-8 md:pt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-12 mb-12">
          {/* Brand column */}
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="font-display text-3xl font-medium tracking-tight mb-4 block">
              ABI<span className="text-gold-400">-</span>FANTASY
            </Link>
            <p className="text-charcoal-300 text-sm leading-relaxed mb-6">
              Ethereal bridal accessories handcrafted in Lagos.
              Fascinators, boater hats, bridal fans & bespoke millinery
              for the modern bride.
            </p>
            <div className="flex gap-4">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="text-charcoal-400 hover:text-gold-400 transition-colors text-lg"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <nav aria-label="Shop">
            <h3 className="font-display text-lg font-medium mb-4">Shop</h3>
            <ul className="space-y-3">
              {FOOTER_NAV.shop.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-charcoal-300 hover:text-gold-400 transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Support */}
          <nav aria-label="Support">
            <h3 className="font-display text-lg font-medium mb-4">Support</h3>
            <ul className="space-y-3">
              {FOOTER_NAV.support.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-charcoal-300 hover:text-gold-400 transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company">
            <h3 className="font-display text-lg font-medium mb-4">Company</h3>
            <ul className="space-y-3">
              {FOOTER_NAV.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-charcoal-300 hover:text-gold-400 transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal */}
          <nav aria-label="Legal">
            <h3 className="font-display text-lg font-medium mb-4">Legal</h3>
            <ul className="space-y-3">
              {FOOTER_NAV.legal.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-charcoal-400 hover:text-charcoal-200 transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Divider */}
        <div className="border-t border-charcoal-700 my-8" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-charcoal-400">
          <p>&copy; {currentYear} ABI-FANTASY. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Made with love in Lagos 🇳🇬</span>
            <span>Shipped worldwide ✈️</span>
          </div>
        </div>
      </div>
    </footer>
  );
}