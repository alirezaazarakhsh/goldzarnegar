import { Clock, MapPin, Phone } from 'lucide-react';
import { AppPage } from '../types/gold';

interface FooterProps {
  onNavigate: (page: AppPage) => void;
}

const FOOTER_LINKS: { page: AppPage; label: string }[] = [
  { page: 'home', label: 'صفحه اصلی' },
  { page: 'gallery', label: 'کلکسیون آثار' },
  { page: 'market', label: 'تابلوی نرخ و نوسان' },
  { page: 'calculator', label: 'محاسبه‌گر ارزش طلا' },
  { page: 'guide', label: 'راهنمای عیار و سایز' },
  { page: 'appointment', label: 'رزرو بازدید حضوری' },
  { page: 'contact', label: 'شعب و تماس' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#E5DFD3] bg-[#F3EFE8] py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E0D8C8]">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-xl font-bold text-[#171513] cursor-pointer hover:text-[#A67C2E] transition-colors"
            >
              گالری طلای زرنگار
            </button>
            <p className="text-xs text-[#575046] mt-3 leading-6 max-w-md">
              نمایشگاه تخصصی طلا و جواهرات دست‌ساز ایرانی. این وب‌سایت جهت نمایش کلکسیون آثار، رصد شفاف نرخ و نوسانات طلا و هماهنگی بازدید حضوری طراحی شده است و خرید و فروش آنلاین در آن انجام نمی‌شود.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3 text-xs text-[#575046]">
            <h3 className="text-sm font-semibold text-[#171513]">شعب و ساعات بازدید</h3>
            <p className="flex items-start gap-2 leading-5">
              <MapPin className="w-4 h-4 text-[#A67C2E] shrink-0 mt-0.5" />
              <span>تهران، الهیه، خیابان فرشته، پلاک ۴۸، طبقه دوم، سالن نمایش زرنگار</span>
            </p>
            <p className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#A67C2E] shrink-0" />
              <span>شنبه تا پنج‌شنبه · ۱۱:۰۰ الی ۲۰:۰۰ (با هماهنگی قبلی)</span>
            </p>
            <p className="flex items-center gap-2 tabular-nums">
              <Phone className="w-4 h-4 text-[#A67C2E] shrink-0" />
              <span dir="ltr">۰۲۱ - ۲۲۶۴ ۸۹۱۰</span>
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-xs">
            <h3 className="text-sm font-semibold text-[#171513] mb-3">صفحات گالری</h3>
            {FOOTER_LINKS.map((item) => (
              <button
                key={item.page}
                type="button"
                onClick={() => onNavigate(item.page)}
                className="block text-[#575046] hover:text-[#171513] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B6257]">
          <p>© ۱۴۰۴ گالری طلای زرنگار — تمامی حقوق نمایشگاهی محفوظ است.</p>
          <p>نرخ‌ها جهت اطلاع‌رسانی و استعلام نمایشگاهی ارائه می‌شوند.</p>
        </div>
      </div>
    </footer>
  );
}
