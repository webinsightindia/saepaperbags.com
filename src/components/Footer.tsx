interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

const FOOTER_LINKS = [
  { label: 'Home', targetId: 'top' },
  { label: 'Products', targetId: 'products' },
  { label: 'Custom Printing', targetId: 'bags-in-action' },
  { label: 'Contact', targetId: 'quote' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#C2E7C9]/40 border-t border-[#1B2620]/10 py-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-[#4A5951] font-medium">
          © 2025 S.A. Enterprises. All rights reserved.
        </p>
        <nav aria-label="Footer Navigation" className="flex items-center space-x-6">
          {FOOTER_LINKS.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => onNavigate(link.targetId)}
              className="text-xs font-medium uppercase tracking-wider text-[#4A5951] hover:text-[#1B2620] transition-colors whitespace-nowrap cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>
      </div>
    </footer>
  );
}
