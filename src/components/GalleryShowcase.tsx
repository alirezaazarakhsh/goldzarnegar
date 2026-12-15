import { Bookmark, Eye, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CaratGrade, GoldCategory, JewelryPiece, MarketInstrument } from '../types/gold';
import { calculatePieceShowcasePrice, formatToman, toPersianDigits } from '../utils/formatters';
import { PieceArtwork } from './PieceArtwork';

interface GalleryShowcaseProps {
  pieces: JewelryPiece[];
  instruments: MarketInstrument[];
  savedPieceCodes: string[];
  onToggleSave: (code: string) => void;
  onInspectPiece: (piece: JewelryPiece) => void;
  isStandalonePage?: boolean;
}

const CATEGORIES: GoldCategory[] = [
  'همه',
  'گردنبند',
  'دستبند',
  'انگشتر',
  'گوشواره',
  'سرویس عروس',
  'سکه و شمش',
];

export function GalleryShowcase({
  pieces,
  instruments,
  savedPieceCodes,
  onToggleSave,
  onInspectPiece,
  isStandalonePage = false,
}: GalleryShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<GoldCategory>('همه');
  const [selectedCarat, setSelectedCarat] = useState<'all' | CaratGrade>('all');
  const [onlySaved, setOnlySaved] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const gramRate18k =
    instruments.find((item) => item.id === 'gold-18k')?.price ?? 4685000;

  const getEstimatedShowcasePrice = (piece: JewelryPiece): number => {
    if (piece.fixedPriceMode && piece.linkedInstrumentId) {
      const linked = instruments.find((i) => i.id === piece.linkedInstrumentId);
      if (linked) return linked.price;
    }
    return calculatePieceShowcasePrice({
      weightGrams: piece.weightGrams,
      gramRate18k,
      carat: piece.carat,
      makingFeePercent: piece.makingFeePercent,
    }).totalValue;
  };

  const filteredPieces = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return pieces.filter((piece) => {
      if (selectedCategory !== 'همه' && piece.category !== selectedCategory) return false;
      if (selectedCarat !== 'all' && piece.carat !== selectedCarat) return false;
      if (onlySaved && !savedPieceCodes.includes(piece.code)) return false;
      if (query) {
        const matchesTitle = piece.title.toLowerCase().includes(query);
        const matchesCode = piece.code.toLowerCase().includes(query);
        const matchesCraft = piece.craftsmanship.toLowerCase().includes(query);
        if (!matchesTitle && !matchesCode && !matchesCraft) return false;
      }
      return true;
    });
  }, [pieces, selectedCategory, selectedCarat, onlySaved, savedPieceCodes, searchQuery]);

  return (
    <section
      className={
        isStandalonePage
          ? 'py-12 lg:py-16'
          : 'py-16 lg:py-20 border-t border-[#E5DFD3]'
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-medium text-[#A67C2E] mb-2">
              نمایشگاه دائمی گالری زرنگار
            </p>
            {isStandalonePage ? (
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#171513] text-balance">
                کلکسیون منتخب آثار و مصنوعات طلا
              </h1>
            ) : (
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#171513] text-balance">
                کلکسیون منتخب آثار و مصنوعات طلا
              </h2>
            )}
            <p className="text-sm text-[#575046] mt-2 max-w-2xl">
              این بخش صرفاً جهت نمایش آثار، بررسی مشخصات فنی و برآورد لحظه‌ای ارزش بر اساس نرخ روز بازار طراحی شده است. آثار مورد نظر خود را برای بازدید حضوری نشانه‌گذاری کنید.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#6B6257] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجوی نام یا کد اثر..."
                aria-label="جستجوی آثار گالری"
                className="w-56 sm:w-64 pr-9 pl-3 py-2 text-xs bg-white border border-[#E5DFD3] rounded-lg text-[#171513] placeholder:text-[#8A8175] focus:outline-none focus:border-[#A67C2E]"
              />
            </div>

            <button
              type="button"
              onClick={() => setOnlySaved((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                onlySaved
                  ? 'bg-[#171513] text-[#FAF8F5] border-[#171513]'
                  : 'bg-white text-[#171513] border-[#E5DFD3] hover:bg-[#F3EFE8]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>نشان‌شده‌ها ({toPersianDigits(savedPieceCodes.length)})</span>
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[#EFEAE0]">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-[#171513] text-[#FAF8F5]'
                    : 'bg-[#F3EFE8] text-[#575046] hover:text-[#171513]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#F3EFE8] rounded-lg self-start shrink-0">
            {(['all', 18, 21, 24] as const).map((grade) => (
              <button
                key={grade}
                type="button"
                onClick={() => setSelectedCarat(grade)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCarat === grade
                    ? 'bg-white text-[#171513] shadow-xs'
                    : 'text-[#575046] hover:text-[#171513]'
                }`}
              >
                {grade === 'all' ? 'همه عیارها' : `${toPersianDigits(grade)} عیار`}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        {filteredPieces.length === 0 ? (
          <div className="py-16 text-center bg-white border border-[#E5DFD3] rounded-2xl mt-8">
            <p className="text-base font-semibold text-[#171513]">
              اثری با فیلترهای انتخاب‌شده یافت نشد
            </p>
            <p className="text-xs text-[#6B6257] mt-1">
              فیلتر دسته‌بندی یا عبارت جستجو را تغییر دهید.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('همه');
                setSelectedCarat('all');
                setOnlySaved(false);
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 text-xs font-medium bg-[#171513] text-[#FAF8F5] rounded-lg cursor-pointer"
            >
              نمایش همه آثار
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-8">
            {filteredPieces.map((piece) => {
              const isSaved = savedPieceCodes.includes(piece.code);
              const estimatedPrice = getEstimatedShowcasePrice(piece);

              return (
                <article
                  key={piece.id}
                  className="group bg-white border border-[#E5DFD3] rounded-2xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {/* 4:3 Media Frame */}
                  <div
                    onClick={() => onInspectPiece(piece)}
                    className="relative aspect-[4/3] bg-[#F3EFE8] overflow-hidden cursor-pointer"
                  >
                    <PieceArtwork
                      piece={piece}
                      className="transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Card Body: strictly clean unboxed metadata + title + live showcase valuation */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#6B6257]">
                        <div className="flex items-center gap-1.5 truncate">
                          <span>{piece.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>عیار {piece.purityCode}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {toPersianDigits(piece.weightGrams)} گرم
                          </span>
                        </div>
                        <span className="font-mono text-[11px] text-[#8A8175] shrink-0">
                          {piece.code}
                        </span>
                      </div>

                      <h3
                        onClick={() => onInspectPiece(piece)}
                        className="font-display text-lg font-bold text-[#171513] mt-2 cursor-pointer hover:text-[#A67C2E] transition-colors"
                      >
                        {piece.title}
                      </h3>

                      <p className="text-xs text-[#575046] mt-1.5 line-clamp-2 leading-5">
                        {piece.craftsmanship}
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-[#EFEAE0] flex items-center justify-between gap-3">
                      <div className="tabular-nums">
                        <span className="text-[11px] text-[#6B6257] block">
                          برآورد نمایشگاهی امروز
                        </span>
                        <span className="text-sm font-bold text-[#171513]">
                          {formatToman(estimatedPrice)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          aria-label={
                            isSaved ? `حذف ${piece.title} از نشان‌شده‌ها` : `نشانه‌گذاری ${piece.title}`
                          }
                          onClick={() => onToggleSave(piece.code)}
                          className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-colors cursor-pointer ${
                            isSaved
                              ? 'bg-[#F8F3E8] border-[#A67C2E] text-[#A67C2E]'
                              : 'bg-[#FAF8F5] border-[#E5DFD3] text-[#575046] hover:text-[#171513]'
                          }`}
                        >
                          <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-[#A67C2E]' : ''}`} />
                        </button>

                        <button
                          type="button"
                          onClick={() => onInspectPiece(piece)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#171513] text-[#FAF8F5] rounded-lg hover:bg-[#2C2722] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>بررسی اثر</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
