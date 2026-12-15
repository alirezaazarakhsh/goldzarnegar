import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { AppPage } from '../types/gold';

interface HeaderProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage) => void;
}

const NAV_ITEMS: { page: AppPage; label: string }[] = [
  { page: 'gallery', label: 'گالری آثار' },
  { page: 'market', label: 'نرخ و نوسانات' },
  { page: 'calculator', label: 'محاسبه‌گر طلا' },
  { page: 'guide', label: 'اصالت و سایز' },
  { page: 'contact', label: 'شعب و تماس' },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: AppPage) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#E5DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-display text-xl font-bold text-[#171513] whitespace-nowrap shrink-0 tracking-tight cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A67C2E] rounded-sm"
        >
          گالری زرنگار
        </button>

        {/* Zone 2: 5 concise single-line menu buttons (separate dedicated pages) */}
        <nav
          aria-label="منوی اصلی"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#575046]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              currentPage === item.page ||
              (item.page === 'gallery' && currentPage === 'piece');
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNavClick(item.page)}
                className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A67C2E] ${
                  isActive
                    ? 'text-[#171513] font-semibold border-[#A67C2E]'
                    : 'border-transparent hover:text-[#171513] hover:border-[#A67C2E]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('appointment')}
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A67C2E] ${
              currentPage === 'appointment'
                ? 'bg-[#A67C2E] text-[#FAF8F5]'
                : 'bg-[#171513] text-[#FAF8F5] hover:bg-[#2C2722]'
            }`}
          >
            رزرو بازدید حضوری
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'بستن منو' : 'باز کردن منو'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E5DFD3] text-[#171513] hover:bg-[#F3EFE8] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E5DFD3] bg-[#FAF8F5] px-4 py-4 space-y-2">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className={`w-full text-right block px-3 py-2.5 text-sm font-medium rounded-lg cursor-pointer ${
              currentPage === 'home'
                ? 'bg-[#F3EFE8] text-[#171513] font-semibold'
                : 'text-[#171513] hover:bg-[#F3EFE8]'
            }`}
          >
            صفحه اصلی
          </button>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.page}
              type="button"
              onClick={() => handleNavClick(item.page)}
              className={`w-full text-right block px-3 py-2.5 text-sm font-medium rounded-lg cursor-pointer ${
                currentPage === item.page
                  ? 'bg-[#F3EFE8] text-[#171513] font-semibold'
                  : 'text-[#171513] hover:bg-[#F3EFE8]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNavClick('appointment')}
            className="w-full mt-2 px-4 py-2.5 text-sm font-semibold text-[#FAF8F5] bg-[#171513] rounded-lg hover:bg-[#2C2722] cursor-pointer"
          >
            رزرو بازدید حضوری
          </button>
        </div>
      )}
    </header>
  );
}
