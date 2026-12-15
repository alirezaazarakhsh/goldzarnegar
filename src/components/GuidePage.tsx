import { Ruler, ShieldCheck, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { CARAT_REFERENCES, RING_SIZE_TABLE } from '../data/goldData';

type GuideTab = 'carat' | 'sizing' | 'care';

export function GuidePage() {
  const [activeGuideTab, setActiveGuideTab] = useState<GuideTab>('carat');

  return (
    <section className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b border-[#E5DFD3]">
          <div>
            <p className="text-xs font-medium text-[#A67C2E] mb-2">
              دانش‌نامه و استانداردهای گالری زرنگار
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#171513] text-balance">
              راهنمای عیار، اصالت‌سنجی و انتخاب سایز
            </h1>
            <p className="text-sm text-[#575046] mt-3 max-w-2xl leading-7">
              آشنایی با کدهای استاندارد اتحادیه طلا و جواهر، تبدیل دقیق سایز انگشتر به میلی‌متر و اصول نگهداری بلندمدت از مصنوعات دست‌ساز.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#F3EFE8] rounded-lg self-start shrink-0">
            <button
              type="button"
              onClick={() => setActiveGuideTab('carat')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeGuideTab === 'carat'
                  ? 'bg-white text-[#171513] shadow-xs'
                  : 'text-[#575046] hover:text-[#171513]'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>جدول عیار و انگ</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveGuideTab('sizing')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeGuideTab === 'sizing'
                  ? 'bg-white text-[#171513] shadow-xs'
                  : 'text-[#575046] hover:text-[#171513]'
              }`}
            >
              <Ruler className="w-3.5 h-3.5" />
              <span>سایز انگشتر</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveGuideTab('care')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeGuideTab === 'care'
                  ? 'bg-white text-[#171513] shadow-xs'
                  : 'text-[#575046] hover:text-[#171513]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>نگهداری طلا</span>
            </button>
          </div>
        </div>

        {activeGuideTab === 'carat' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CARAT_REFERENCES.map((item) => (
                <div
                  key={item.carat}
                  className="bg-white border border-[#E5DFD3] rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between pb-4 border-b border-[#EFEAE0]">
                      <span className="font-display text-xl font-bold text-[#171513]">
                        {item.carat}
                      </span>
                      <span className="text-xs font-mono text-[#A67C2E]">
                        کد استاندارد {item.purityCode}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-[#171513] mt-4">
                      {item.goldPercent}
                    </p>
                    <p className="text-xs text-[#575046] mt-2 leading-6">
                      {item.alloyNote}
                    </p>
                  </div>
                  <p className="text-xs text-[#6B6257] mt-4 pt-3 border-t border-[#EFEAE0] leading-5">
                    کاربرد اصلی: {item.recommendedUse}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-white border border-[#E5DFD3] rounded-2xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#171513]">
                چگونه کد اصالت و انگ طلا را بخوانیم؟
              </h2>
              <p className="text-sm text-[#575046] mt-3 leading-7">
                در پشت یا بخش داخلی تمامی آثار ساخته‌شده در ایران، دو شناسه اصلی حک می‌شود: نخست عدد سه‌رقمی عیار (مانند ۷۵۰ برای طلای ۱۸ عیار) و دوم کد کارگاهی که با یک حرف لاتین نشانگر شهر محل ساخت (حرف T برای تهران، حرف E برای اصفهان، حرف M برای مشهد) آغاز می‌شود. در گالری زرنگار تمامی قطعات علاوه بر حک داخلی، دارای برگ تاییدیه آزمایشگاه ری‌گیری نیز هستند.
              </p>
            </div>
          </div>
        )}

        {activeGuideTab === 'sizing' && (
          <div className="space-y-6">
            <div className="bg-white border border-[#E5DFD3] rounded-2xl overflow-hidden">
              <div className="px-6 py-4 bg-[#F6F3EC] border-b border-[#E5DFD3]">
                <p className="text-sm font-semibold text-[#171513]">
                  جدول تبدیل سایز انگشتر بر اساس قطر داخلی و محیط انگشت
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-right text-sm">
                  <thead className="bg-[#FAF8F5] text-xs text-[#6B6257] border-b border-[#EFEAE0]">
                    <tr>
                      <th className="py-3.5 px-6 font-medium">سایز رایج ایران</th>
                      <th className="py-3.5 px-6 font-medium">استاندارد اروپا</th>
                      <th className="py-3.5 px-6 font-medium">قطر داخلی (میلی‌متر)</th>
                      <th className="py-3.5 px-6 font-medium">محیط دور انگشت (میلی‌متر)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFEAE0] tabular-nums">
                    {RING_SIZE_TABLE.map((row) => (
                      <tr key={row.euSize} className="hover:bg-[#FAF8F5]">
                        <td className="py-3.5 px-6 font-semibold text-[#171513]">
                          {row.iranSize}
                        </td>
                        <td className="py-3.5 px-6 text-[#575046]">{row.euSize}</td>
                        <td className="py-3.5 px-6 text-[#575046]">{row.diameterMm}</td>
                        <td className="py-3.5 px-6 text-[#575046]">{row.circumferenceMm}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white border border-[#E5DFD3] rounded-2xl p-6 text-sm text-[#575046] leading-7">
              <strong className="text-[#171513] block mb-1">نکته اندازه‌گیری دقیق:</strong>
              برای اندازه‌گیری در منزل، قطر داخلی یک انگشتر متناسب خود را بدون احتساب ضخامت رکاب با خط‌کش دقیق بر حسب میلی‌متر اندازه بگیرید و از ستون سوم جدول بالا شماره استاندارد خود را پیدا کنید. برای رکاب‌های پهن (بیش از ۷ میلی‌متر) معمولاً نیم تا یک نمره سایز بزرگ‌تر انتخاب می‌شود.
            </div>
          </div>
        )}

        {activeGuideTab === 'care' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-[#E5DFD3] rounded-2xl p-6">
              <h2 className="text-base font-bold text-[#171513]">
                ۰۱. دوری از مواد شیمیایی و عطر
              </h2>
              <p className="text-xs text-[#575046] mt-2 leading-6">
                کلر استخر، مواد شوینده خانگی و الکل عطرها به مرور روی آلیاژ مس و نقره موجود در طلای ۱۸ عیار واکنش داده و جلای سطحی کار را کدر می‌کنند.
              </p>
            </div>
            <div className="bg-white border border-[#E5DFD3] rounded-2xl p-6">
              <h2 className="text-base font-bold text-[#171513]">
                ۰۲. شست‌وشوی اصولی در منزل
              </h2>
              <p className="text-xs text-[#575046] mt-2 leading-6">
                هر ماه یک‌بار جواهرات بدون نگین چسبی را در آب ولرم و چند قطره مایع ملایم به مدت ۱۰ دقیقه قرار داده و با برس بسیار نرم و دستمال میکروفایبر خشک کنید.
              </p>
            </div>
            <div className="bg-white border border-[#E5DFD3] rounded-2xl p-6">
              <h2 className="text-base font-bold text-[#171513]">
                ۰۳. نگهداری مجزا در جعبه مخمل
              </h2>
              <p className="text-xs text-[#575046] mt-2 leading-6">
                برای جلوگیری از خط و خش افتادن روی سطوح آینه‌ای و ساتن، هر قطعه را در محفظه پارچه‌ای جداگانه و دور از قطعات نگین‌دار نگهداری کنید.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
