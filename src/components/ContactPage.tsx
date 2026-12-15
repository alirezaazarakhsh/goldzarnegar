import { Calendar, Clock, MapPin, Phone, ShieldCheck } from 'lucide-react';

interface ContactPageProps {
  onGoToAppointment: () => void;
}

const BRANCHES = [
  {
    name: 'شعبه مرکزی الهیه (سالن VIP فرشته)',
    address: 'تهران، الهیه، خیابان فرشته، پلاک ۴۸، طبقه دوم، سالن نمایش زرنگار',
    hours: 'شنبه تا پنج‌شنبه · ۱۱:۰۰ الی ۲۰:۰۰',
    phone: '۰۲۱ - ۲۲۶۴ ۸۹۱۰',
    specialty: 'نمایشگاه کلکسیون دست‌ساز، سرویس‌های عروس، شمش ۲۴ عیار و سالن مشاوره اختصاصی',
  },
  {
    name: 'گالری بازار بزرگ تهران (راسته زرگرها)',
    address: 'تهران، بازار بزرگ، سبزه میدان، راسته زرگرها، سرای زرنگار، پلاک ۱۲',
    hours: 'شنبه تا چهارشنبه ۱۰:۰۰ الی ۱۷:۳۰ · پنج‌شنبه ۱۰:۰۰ الی ۱۴:۳۰',
    phone: '۰۲۱ - ۵۵۶۲ ۳۴۱۰',
    specialty: 'ویترین مصنوعات ۱۸ عیار، سکه بانکی وکیوم‌شده و خدمات عیارسنجی حضوری',
  },
];

export function ContactPage({ onGoToAppointment }: ContactPageProps) {
  return (
    <section className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b border-[#E5DFD3]">
          <div>
            <p className="text-xs font-medium text-[#A67C2E] mb-2">
              ارتباط با گالری طلای زرنگار
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#171513] text-balance">
              شعب نمایشگاهی، ساعات بازدید و راه‌های تماس
            </h1>
            <p className="text-sm text-[#575046] mt-3 max-w-2xl leading-7">
              برای مشاهده نزدیک کلکسیون آثار، استعلام حضوری عیار یا گفت‌وگو درباره طراحی و ساخت اختصاصی می‌توانید به یکی از دو شعبه گالری زرنگار در تهران مراجعه کنید.
            </p>
          </div>

          <button
            type="button"
            onClick={onGoToAppointment}
            className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold bg-[#171513] text-[#FAF8F5] rounded-xl hover:bg-[#2C2722] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>ثبت وقت بازدید حضوری</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BRANCHES.map((branch) => (
            <div
              key={branch.name}
              className="bg-white border border-[#E5DFD3] rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6"
            >
              <div>
                <h2 className="font-display text-xl font-bold text-[#171513]">
                  {branch.name}
                </h2>
                <p className="text-xs text-[#6B6257] mt-2 leading-6">
                  {branch.specialty}
                </p>

                <div className="mt-6 pt-5 border-t border-[#EFEAE0] space-y-3.5 text-sm text-[#575046]">
                  <p className="flex items-start gap-2.5 leading-6">
                    <MapPin className="w-4 h-4 text-[#A67C2E] shrink-0 mt-1" />
                    <span>{branch.address}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#A67C2E] shrink-0" />
                    <span>{branch.hours}</span>
                  </p>
                  <p className="flex items-center gap-2.5 tabular-nums">
                    <Phone className="w-4 h-4 text-[#A67C2E] shrink-0" />
                    <span dir="ltr">{branch.phone}</span>
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#EFEAE0] flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#575046]">
                  <ShieldCheck className="w-4 h-4 text-[#A67C2E]" />
                  <span>دارای پروانه رسمی اتحادیه طلا و جواهر تهران</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
