import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/catalog';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { label: 'Home', targetId: 'top' },
  { label: 'Products', targetId: 'products' },
  { label: 'Custom Printing', targetId: 'bags-in-action' },
  { label: 'About Us', targetId: 'testimonials' },
  { label: 'Contact', targetId: 'quote' },
];

export function Header({ onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const handleNavClick = (targetId: string) => {
    setMobileMenuOpen(false);
    onNavigate(targetId);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#F4F6F5]/90 backdrop-blur-md border-b border-[#1B2620]/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-20">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('top')}
            aria-label="S.A. Enterprises Home"
            className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2620] rounded-lg cursor-pointer"
          >
            {!logoError ? (
              <img
                alt="S.A. Enterprises Logo"
                className="h-12 w-auto object-contain mix-blend-multiply"
                src={BRAND_ASSETS.logoUrl}
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
              />
            ) : (
              <span className="text-lg font-bold tracking-tight text-[#1B2620] whitespace-nowrap">
                S.A. Enterprises
              </span>
            )}
          </button>

          {/* Desktop Navigation Links */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center space-x-8">
            {NAV_ITEMS.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.targetId)}
                className={`text-xs uppercase tracking-widest transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2620] rounded px-1 py-1 ${
                  idx === 0
                    ? 'font-semibold text-[#1B2620]'
                    : 'font-medium text-[#4A5951] hover:text-[#1B2620]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Primary Header CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick('quote')}
              className="inline-flex items-center justify-center px-5 sm:px-6 py-2.5 rounded-full bg-[#1B2620] hover:bg-[#2C3E34] text-white text-xs font-semibold uppercase tracking-wider shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2620] focus-visible:ring-offset-2"
            >
              Get a Quote
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#1B2620]/15 bg-white text-[#1B2620] hover:bg-[#C2E7C9] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden pb-5 pt-2 border-t border-[#1B2620]/10 flex flex-col gap-2"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.targetId)}
                className="text-left px-3 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-widest text-[#1B2620] hover:bg-[#C2E7C9]/50 transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
