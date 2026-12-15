import { Calculator } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CaratGrade } from '../types/gold';
import { calculatePieceShowcasePrice, formatToman, toPersianDigits } from '../utils/formatters';

interface GoldCalculatorProps {
  gramRate18k: number;
  isStandalonePage?: boolean;
}

type CalcMode = 'jewelry' | 'raw';

export function GoldCalculator({
  gramRate18k,
  isStandalonePage = false,
}: GoldCalculatorProps) {
  const [mode, setMode] = useState<CalcMode>('jewelry');
  const [weightInput, setWeightInput] = useState<string>('12.5');
  const [carat, setCarat] = useState<CaratGrade>(18);
  const [makingFeePercent, setMakingFeePercent] = useState<number>(16);
  const [galleryProfitPercent, setGalleryProfitPercent] = useState<number>(7);

  const numericWeight = useMemo(() => {
    const parsed = parseFloat(weightInput);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  }, [weightInput]);

  const breakdown = useMemo(() => {
    return calculatePieceShowcasePrice({
      weightGrams: numericWeight,
      gramRate18k,
      carat,
      makingFeePercent: mode === 'raw' ? 0 : makingFeePercent,
      galleryProfitPercent: mode === 'raw' ? 0 : galleryProfitPercent,
      vatPercent: mode === 'raw' ? 0 : 9,
    });
  }, [numericWeight, gramRate18k, carat, mode, makingFeePercent, galleryProfitPercent]);

  return (
    <section
      className={
        isStandalonePage
          ? 'py-12 lg:py-16'
          : 'py-16 lg:py-20 border-t border-[#E5DFD3] bg-[#F5F1EA]/65'
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#A67C2E] mb-2">
              ابزار شفافیت قیمت‌گذاری
            </p>
            {isStandalonePage ? (
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#171513] text-balance">
                محاسبه‌گر هوشمند ارزش طلا و اجرت ساخت
              </h1>
            ) : (
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#171513] text-balance">
                محاسبه‌گر هوشمند ارزش طلا و اجرت ساخت
              </h2>
            )}
            <p className="text-sm text-[#575046] mt-3 leading-7">
              این محاسبه‌گر به‌طور مستقیم به نرخ لحظه‌ای تابلوی بازار متصل است تا بتوانید پیش از مراجعه به گالری، ارزش دقیق طلای خام، اجرت ساخت، سود عرفی اتحادیه و مالیات بر ارزش افزوده را مشاهده کنید.
            </p>

            <div className="mt-6 p-5 bg-white border border-[#E5DFD3] rounded-2xl space-y-3">
              <div className="flex items-center justify-between text-xs text-[#6B6257]">
                <span>نرخ مرجع هر گرم طلای ۱۸ عیار</span>
                <span className="font-semibold text-[#171513] tabular-nums">
                  {formatToman(gramRate18k)}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-[#6B6257]">
                <span>نرخ معادل عیار انتخاب‌شده ({toPersianDigits(carat)} عیار)</span>
                <span className="font-semibold text-[#171513] tabular-nums">
                  {formatToman(breakdown.adjustedGramRate)}
                </span>
              </div>
              <div className="pt-2 border-t border-[#EFEAE0] text-xs text-[#575046] leading-6">
                طبق دستورالعمل اتحادیه طلا و جواهر، مالیات ۹٪ صرفاً بر مجموع اجرت ساخت و سود فروش اعمال می‌شود و اصل وزن طلا معاف از مالیات است.
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E5DFD3] rounded-2xl p-6 sm:p-8">
            {/* Mode Segmented Control */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#EFEAE0]">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#171513]">
                <Calculator className="w-4 h-4 text-[#A67C2E]" />
                <span>تنظیمات محاسبه</span>
              </div>

              <div className="flex items-center gap-1 p-1 bg-[#F3EFE8] rounded-lg">
                <button
                  type="button"
                  onClick={() => setMode('jewelry')}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    mode === 'jewelry'
                      ? 'bg-white text-[#171513] shadow-xs'
                      : 'text-[#575046] hover:text-[#171513]'
                  }`}
                >
                  مصنوعات با اجرت
                </button>
                <button
                  type="button"
                  onClick={() => setMode('raw')}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    mode === 'raw'
                      ? 'bg-white text-[#171513] shadow-xs'
                      : 'text-[#575046] hover:text-[#171513]'
                  }`}
                >
                  طلای خام / آبشده
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6">
              <div>
                <label
                  htmlFor="calc-weight"
                  className="block text-xs font-medium text-[#575046] mb-2"
                >
                  وزن قطعه (گرم)
                </label>
                <input
                  id="calc-weight"
                  type="number"
                  min="0.1"
                  step="0.1"
                  value={weightInput}
                  onChange={(e) => setWeightInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD3] rounded-xl text-[#171513] tabular-nums focus:outline-none focus:border-[#A67C2E]"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-[#575046] mb-2">
                  عیار طلا
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {([18, 21, 24] as CaratGrade[]).map((grade) => (
                    <button
                      key={grade}
                      type="button"
                      onClick={() => setCarat(grade)}
                      className={`py-2.5 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                        carat === grade
                          ? 'bg-[#171513] text-[#FAF8F5] border-[#171513]'
                          : 'bg-[#FAF8F5] text-[#171513] border-[#E5DFD3] hover:bg-[#F3EFE8]'
                      }`}
                    >
                      {toPersianDigits(grade)} عیار
                    </button>
                  ))}
                </div>
              </div>

              {mode === 'jewelry' && (
                <>
                  <div>
                    <div className="flex items-center justify-between text-xs font-medium text-[#575046] mb-2">
                      <label htmlFor="calc-making">درصد اجرت ساخت</label>
                      <span className="tabular-nums font-semibold text-[#171513]">
                        {toPersianDigits(makingFeePercent)}٪
                      </span>
                    </div>
                    <input
                      id="calc-making"
                      type="range"
                      min="0"
                      max="30"
                      step="1"
                      value={makingFeePercent}
                      onChange={(e) => setMakingFeePercent(Number(e.target.value))}
                      className="w-full accent-[#A67C2E] cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs font-medium text-[#575046] mb-2">
                      <label htmlFor="calc-profit">سود نمایشگاهی</label>
                      <span className="tabular-nums font-semibold text-[#171513]">
                        {toPersianDigits(galleryProfitPercent)}٪
                      </span>
                    </div>
                    <input
                      id="calc-profit"
                      type="range"
                      min="0"
                      max="10"
                      step="1"
                      value={galleryProfitPercent}
                      onChange={(e) => setGalleryProfitPercent(Number(e.target.value))}
                      className="w-full accent-[#A67C2E] cursor-pointer"
                    />
                  </div>
                </>
              )}
            </div>

            {/* Valuation Breakdown */}
            <div className="mt-7 pt-6 border-t border-[#EFEAE0] space-y-3">
              <div className="flex items-center justify-between text-sm text-[#575046]">
                <span>ارزش خالص طلا ({toPersianDigits(numericWeight)} گرم)</span>
                <span className="tabular-nums font-medium text-[#171513]">
                  {formatToman(breakdown.rawGoldValue)}
                </span>
              </div>

              {mode === 'jewelry' && (
                <>
                  <div className="flex items-center justify-between text-sm text-[#575046]">
                    <span>اجرت ساخت ({toPersianDigits(makingFeePercent)}٪)</span>
                    <span className="tabular-nums font-medium text-[#171513]">
                      {formatToman(breakdown.makingFeeValue)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-[#575046]">
                    <span>سود گالری ({toPersianDigits(galleryProfitPercent)}٪)</span>
                    <span className="tabular-nums font-medium text-[#171513]">
                      {formatToman(breakdown.galleryProfitValue)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-[#575046]">
                    <span>مالیات ۹٪ بر اجرت و سود</span>
                    <span className="tabular-nums font-medium text-[#171513]">
                      {formatToman(breakdown.vatValue)}
                    </span>
                  </div>
                </>
              )}

              <div className="pt-4 mt-2 border-t border-[#E5DFD3] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[#171513]">
                  برآورد ارزش نمایشگاهی کل
                </span>
                <span className="font-display text-2xl font-bold text-[#A67C2E] tabular-nums">
                  {formatToman(breakdown.totalValue)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
