import {
  ArrowRight,
  Award,
  Bookmark,
  Calendar,
  Check,
  Eye,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { JewelryPiece, MarketInstrument } from '../types/gold';
import { calculatePieceShowcasePrice, formatToman, toPersianDigits } from '../utils/formatters';
import { PieceArtwork } from './PieceArtwork';

interface PieceDetailPageProps {
  piece: JewelryPiece;
  allPieces: JewelryPiece[];
  instruments: MarketInstrument[];
  isSaved: boolean;
  onToggleSave: (code: string) => void;
  onBookViewing: (pieceCode: string) => void;
  onBackToGallery: () => void;
  onOpenPiece: (piece: JewelryPiece) => void;
}

export function PieceDetailPage({
  piece,
  allPieces,
  instruments,
  isSaved,
  onToggleSave,
  onBookViewing,
  onBackToGallery,
  onOpenPiece,
}: PieceDetailPageProps) {
  const [showCertificate, setShowCertificate] = useState(true);

  const gramRate18k = instruments.find((i) => i.id === 'gold-18k')?.price ?? 4685000;
  const linkedInstrument = piece.linkedInstrumentId
    ? instruments.find((i) => i.id === piece.linkedInstrumentId)
    : undefined;

  const breakdown = calculatePieceShowcasePrice({
    weightGrams: piece.weightGrams,
    gramRate18k,
    carat: piece.carat,
    makingFeePercent: piece.makingFeePercent,
    galleryProfitPercent: piece.fixedPriceMode ? 0 : 7,
    vatPercent: piece.fixedPriceMode ? 0 : 9,
  });

  const displayTotal =
    piece.fixedPriceMode && linkedInstrument ? linkedInstrument.price : breakdown.totalValue;

  const relatedPieces = allPieces
    .filter((item) => item.id !== piece.id)
    .sort((a, b) => (a.category === piece.category ? -1 : b.category === piece.category ? 1 : 0))
    .slice(0, 3);

  return (
    <div className="py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E5DFD3]">
          <button
            type="button"
            onClick={onBackToGallery}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#575046] hover:text-[#171513] transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
            <span>بازگشت به گالری آثار</span>
          </button>

          <div className="flex items-center gap-2 text-xs text-[#6B6257]">
            <span>{piece.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{piece.code}</span>
            <span aria-hidden="true">·</span>
            <span>{piece.status}</span>
          </div>
        </div>

        {/* Main Product Showcase Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-8 items-start">
          {/* Right Column (RTL): Image + Assay Certificate */}
          <div className="lg:col-span-6 space-y-6">
            <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#E5DFD3] bg-[#F3EFE8]">
              <PieceArtwork piece={piece} />
            </div>

            <div className="bg-white border border-[#E5DFD3] rounded-2xl p-5 sm:p-6">
              <button
                type="button"
                onClick={() => setShowCertificate((prev) => !prev)}
                className="w-full flex items-center justify-between text-sm font-semibold text-[#171513] cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#A67C2E]" />
                  <span>شناسنامه دیجیتال و کد عیارسنجی اثر</span>
                </span>
                <span className="text-xs text-[#A67C2E]">
                  {showCertificate ? 'بستن جزئیات' : 'نمایش شناسنامه'}
                </span>
              </button>

              {showCertificate && (
                <div className="mt-4 pt-4 border-t border-[#EFEAE0] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-[#6B6257] block">مرجع تایید و ری‌گیری</span>
                    <span className="font-semibold text-[#171513] mt-1 block">
                      {piece.assayCertificate.labName}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#6B6257] block">شماره گواهی اصالت</span>
                    <span className="font-mono font-semibold text-[#171513] mt-1 block">
                      {piece.assayCertificate.certificateNumber}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#6B6257] block">کد انگ استاندارد</span>
                    <span className="font-mono font-semibold text-[#171513] mt-1 block">
                      {piece.assayCertificate.hallmarkCode}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#6B6257] block">استادکار / سال صدور</span>
                    <span className="font-semibold text-[#171513] mt-1 block">
                      {piece.assayCertificate.masterGoldsmith} ({piece.assayCertificate.issuedYear})
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Left Column (RTL): Complete Info, Live Breakdown & Actions */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#A67C2E]">
                {piece.category} · عیار {piece.purityCode} · کد {piece.code}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#171513] mt-2 text-balance">
                {piece.title}
              </h1>
              <p className="text-sm sm:text-base text-[#575046] mt-4 leading-7">
                {piece.description}
              </p>
            </div>

            {/* Key Stats Grid */}
            <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-5 bg-white border border-[#E5DFD3] rounded-2xl text-xs">
              <div>
                <dt className="text-[#6B6257]">وزن خالص</dt>
                <dd className="text-sm font-bold text-[#171513] mt-1 tabular-nums">
                  {toPersianDigits(piece.weightGrams)} گرم
                </dd>
              </div>
              <div>
                <dt className="text-[#6B6257]">عیار استاندارد</dt>
                <dd className="text-sm font-bold text-[#171513] mt-1">
                  {toPersianDigits(piece.carat)} عیار ({piece.purityCode})
                </dd>
              </div>
              <div>
                <dt className="text-[#6B6257]">اجرت ساخت</dt>
                <dd className="text-sm font-bold text-[#171513] mt-1 tabular-nums">
                  {piece.fixedPriceMode ? 'نرخ ثابت بازار' : `${toPersianDigits(piece.makingFeePercent)}٪`}
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-3 pt-3 border-t border-[#EFEAE0] flex items-center justify-between gap-2">
                <span className="text-[#6B6257]">محل نگهداری نمایشگاهی</span>
                <span className="font-semibold text-[#171513] inline-flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-[#A67C2E]" />
                  <span>{piece.showroomBranch}</span>
                </span>
              </div>
            </dl>

            {/* Live Itemized Valuation Card */}
            <div className="bg-white border border-[#E5DFD3] rounded-2xl p-5 sm:p-6 space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-[#EFEAE0]">
                <span className="text-xs font-semibold text-[#171513]">
                  شفافیت برآورد ارزش نمایشگاهی بر اساس نرخ لحظه‌ای
                </span>
                <span className="text-[11px] text-[#6B6257]">بدون فروش آنلاین</span>
              </div>

              {!piece.fixedPriceMode ? (
                <div className="space-y-2.5 text-xs text-[#575046]">
                  <div className="flex justify-between">
                    <span>ارزش طلای خام ({toPersianDigits(piece.weightGrams)} گرم)</span>
                    <span className="tabular-nums font-medium text-[#171513]">
                      {formatToman(breakdown.rawGoldValue)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>اجرت ساخت ({toPersianDigits(piece.makingFeePercent)}٪)</span>
                    <span className="tabular-nums font-medium text-[#171513]">
                      {formatToman(breakdown.makingFeeValue)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>سود عرفی نمایشگاهی (۷٪)</span>
                    <span className="tabular-nums font-medium text-[#171513]">
                      {formatToman(breakdown.galleryProfitValue)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>مالیات ۹٪ بر اجرت و سود</span>
                    <span className="tabular-nums font-medium text-[#171513]">
                      {formatToman(breakdown.vatValue)}
                    </span>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-[#575046]">
                  ارزش این قطعه مستقیماً مطابق مظنه لحظه‌ای سکه و بازار در تابلوی گالری محاسبه می‌شود.
                </p>
              )}

              <div className="pt-3 border-t border-[#E5DFD3] flex items-center justify-between">
                <span className="text-sm font-semibold text-[#171513]">
                  برآورد کل امروز
                </span>
                <span className="font-display text-2xl font-bold text-[#A67C2E] tabular-nums">
                  {formatToman(displayTotal)}
                </span>
              </div>
            </div>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onBookViewing(piece.code)}
                className="flex-1 min-w-[220px] inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold bg-[#171513] text-[#FAF8F5] rounded-xl hover:bg-[#2C2722] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>رزرو بازدید حضوری این اثر</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleSave(piece.code)}
                className={`inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium rounded-xl border transition-colors whitespace-nowrap cursor-pointer ${
                  isSaved
                    ? 'bg-[#F8F3E8] border-[#A67C2E] text-[#A67C2E]'
                    : 'bg-white border-[#E5DFD3] text-[#171513] hover:bg-[#F3EFE8]'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-[#A67C2E]' : ''}`} />
                <span>{isSaved ? 'نشان‌شده در فهرست' : 'نشانه‌گذاری اثر'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Full Product Narrative, Craftsmanship, Specs & Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12 pt-10 border-t border-[#E5DFD3]">
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white border border-[#E5DFD3] rounded-2xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#171513]">
                معرفی کامل و پیشینه طراحی اثر
              </h2>
              <div className="mt-4 space-y-4 text-sm text-[#575046] leading-8">
                {piece.fullStory.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#E5DFD3] rounded-2xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#171513]">
                ویژگی‌های زرگری و استانداردهای ساخت
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-[#575046]">
                {piece.craftsmanshipHighlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 leading-7">
                    <Check className="w-4 h-4 text-[#A67C2E] shrink-0 mt-1.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white border border-[#E5DFD3] rounded-2xl overflow-hidden">
              <div className="px-6 py-4 bg-[#F6F3EC] border-b border-[#E5DFD3]">
                <h2 className="font-display text-lg font-bold text-[#171513]">
                  جدول مشخصات فنی
                </h2>
              </div>
              <dl className="divide-y divide-[#EFEAE0] text-xs">
                {piece.specifications.map((spec) => (
                  <div key={spec.label} className="px-6 py-3.5 flex items-start justify-between gap-4">
                    <dt className="text-[#6B6257] shrink-0">{spec.label}</dt>
                    <dd className="font-medium text-[#171513] text-left">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="bg-[#F6F3EC] border border-[#E5DFD3] rounded-2xl p-6">
              <h2 className="font-display text-lg font-bold text-[#171513]">
                اقلام و خدمات همراه اثر در گالری
              </h2>
              <ul className="mt-4 space-y-2.5 text-xs text-[#575046] leading-6">
                {piece.presentationIncludes.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#A67C2E] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Related Pieces */}
        <div className="mt-14 pt-10 border-t border-[#E5DFD3]">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#171513]">
              سایر آثار پیشنهادی کلکسیون
            </h2>
            <button
              type="button"
              onClick={onBackToGallery}
              className="text-xs font-medium text-[#A67C2E] hover:text-[#171513] cursor-pointer"
            >
              مشاهده همه آثار
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPieces.map((rel) => {
              const relPrice =
                rel.fixedPriceMode && rel.linkedInstrumentId
                  ? instruments.find((i) => i.id === rel.linkedInstrumentId)?.price ?? 0
                  : calculatePieceShowcasePrice({
                      weightGrams: rel.weightGrams,
                      gramRate18k,
                      carat: rel.carat,
                      makingFeePercent: rel.makingFeePercent,
                    }).totalValue;

              return (
                <article
                  key={rel.id}
                  onClick={() => onOpenPiece(rel)}
                  className="bg-white border border-[#E5DFD3] rounded-2xl overflow-hidden cursor-pointer hover:-translate-y-0.5 transition-transform"
                >
                  <div className="aspect-[4/3] bg-[#F3EFE8] overflow-hidden">
                    <PieceArtwork piece={rel} />
                  </div>
                  <div className="p-4">
                    <div className="text-xs text-[#6B6257]">
                      {rel.category} · عیار {rel.purityCode} · {toPersianDigits(rel.weightGrams)} گرم
                    </div>
                    <h3 className="font-display text-base font-bold text-[#171513] mt-1.5">
                      {rel.title}
                    </h3>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#EFEAE0] text-xs">
                      <span className="font-bold text-[#171513] tabular-nums">
                        {formatToman(relPrice)}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#A67C2E] font-medium">
                        <Eye className="w-3.5 h-3.5" />
                        <span>مشاهده صفحه اثر</span>
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
