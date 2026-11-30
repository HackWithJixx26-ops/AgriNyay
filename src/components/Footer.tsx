import { AgriNyayLogo } from './AgriNyayLogo';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0e2609] text-white py-10 border-t border-[#1e4616]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <AgriNyayLogo variant="dark-bg" size="md" />
          <p className="text-xs text-white/70">
            Fair Prices. Prosperous Farmers. Real-time mandi benchmarks &amp; transparent crop
            bidding.
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-6 text-xs font-medium text-white/80">
          {[
            { id: 'home', label: 'Home' },
            { id: 'market-prices', label: 'Market Prices' },
            { id: 'bidding', label: 'Live Bidding' },
            { id: 'rewards', label: 'Rewards' },
            { id: 'about', label: 'About' },
            { id: 'contact', label: 'Contact' },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
              className="hover:text-[#9BE62D] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <p className="text-xs text-white/60">© {new Date().getFullYear()} AgriNyay Marketplace.</p>
      </div>
    </footer>
  );
}
