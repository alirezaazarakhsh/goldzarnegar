import { ArrowDownRight, ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { AppointmentPage } from './components/AppointmentPage';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { GalleryShowcase } from './components/GalleryShowcase';
import { GoldCalculator } from './components/GoldCalculator';
import { GuidePage } from './components/GuidePage';
import { Header } from './components/Header';
import { MarketBoard } from './components/MarketBoard';
import { PieceDetailPage } from './components/PieceDetailPage';
import { GALLERY_PIECES, INITIAL_MARKET_INSTRUMENTS } from './data/goldData';
import { AppPage, AppointmentRequest, JewelryPiece, MarketInstrument } from './types/gold';
import { formatDollar, formatToman, toPersianDigits } from './utils/formatters';

const SAVED_PIECES_STORAGE_KEY = 'zarnegar_saved_pieces_v1';
const APPOINTMENTS_STORAGE_KEY = 'zarnegar_appointments_v1';

interface RouteState {
  page: AppPage;
  pieceCode: string | null;
}

function parseRouteFromLocation(): RouteState {
  if (typeof window === 'undefined') {
    return { page: 'home', pieceCode: null };
  }
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  if (pathname === '/') return { page: 'home', pieceCode: null };
  if (pathname === '/gallery') return { page: 'gallery', pieceCode: null };
  if (pathname === '/market') return { page: 'market', pieceCode: null };
  if (pathname === '/calculator') return { page: 'calculator', pieceCode: null };
  if (pathname === '/guide') return { page: 'guide', pieceCode: null };
  if (pathname === '/contact') return { page: 'contact', pieceCode: null };
  if (pathname === '/appointment') return { page: 'appointment', pieceCode: null };
  if (pathname.startsWith('/piece/')) {
    const code = decodeURIComponent(pathname.slice('/piece/'.length));
    const found = GALLERY_PIECES.find((p) => p.code === code);
    if (found) {
      return { page: 'piece', pieceCode: found.code };
    }
  }
  return { page: 'home', pieceCode: null };
}

function routeToPath(page: AppPage, pieceCode?: string | null): string {
  if (page === 'piece' && pieceCode) {
    return `/piece/${encodeURIComponent(pieceCode)}`;
  }
  if (page === 'home') return '/';
  return `/${page}`;
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseRouteFromLocation());
  const [instruments, setInstruments] = useState<MarketInstrument[]>(INITIAL_MARKET_INSTRUMENTS);
  const [selectedInstrumentId, setSelectedInstrumentId] = useState<string>('gold-18k');
  const [isLiveSimulation, setIsLiveSimulation] = useState<boolean>(true);
  const [lastUpdatedLabel, setLastUpdatedLabel] = useState<string>(() =>
    new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
  );
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  const [savedPieceCodes, setSavedPieceCodes] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_PIECES_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [appointments, setAppointments] = useState<AppointmentRequest[]>(() => {
    try {
      const raw = localStorage.getItem(APPOINTMENTS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as AppointmentRequest[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRouteFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_PIECES_STORAGE_KEY, JSON.stringify(savedPieceCodes));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [savedPieceCodes]);

  useEffect(() => {
    try {
      localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(appointments));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [appointments]);

  const applyMarketTick = useCallback(() => {
    setInstruments((prev) =>
      prev.map((item) => {
        const volatility = item.currency === 'دلار' ? 0.0012 : 0.0022;
        const deltaRatio = (Math.random() - 0.48) * volatility;
        const rawNext = item.price * (1 + deltaRatio);
        const nextPrice =
          item.currency === 'دلار'
            ? Number(rawNext.toFixed(2))
            : Math.round(rawNext / 1000) * 1000;

        const changeAmount =
          item.currency === 'دلار'
            ? Number((nextPrice - item.previousClose).toFixed(2))
            : nextPrice - item.previousClose;
        const changePercent =
          item.previousClose > 0 ? (changeAmount / item.previousClose) * 100 : 0;

        const updated24h = item.series['24h'].map((pt, idx, arr) =>
          idx === arr.length - 1 ? { ...pt, price: nextPrice } : pt,
        );
        const updated7d = item.series['7d'].map((pt, idx, arr) =>
          idx === arr.length - 1 ? { ...pt, price: nextPrice } : pt,
        );
        const updated30d = item.series['30d'].map((pt, idx, arr) =>
          idx === arr.length - 1 ? { ...pt, price: nextPrice } : pt,
        );
        const updated1y = item.series['1y'].map((pt, idx, arr) =>
          idx === arr.length - 1 ? { ...pt, price: nextPrice } : pt,
        );

        return {
          ...item,
          price: nextPrice,
          high24h: Math.max(item.high24h, nextPrice),
          low24h: Math.min(item.low24h, nextPrice),
          changeAmount,
          changePercent,
          series: {
            '24h': updated24h,
            '7d': updated7d,
            '30d': updated30d,
            '1y': updated1y,
          },
        };
      }),
    );

    setLastUpdatedLabel(
      new Date().toLocaleTimeString('fa-IR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
    );
  }, []);

  useEffect(() => {
    if (!isLiveSimulation) return;
    const timer = window.setInterval(applyMarketTick, 4500);
    return () => window.clearInterval(timer);
  }, [isLiveSimulation, applyMarketTick]);

  const navigateTo = useCallback((page: AppPage, pieceCode: string | null = null) => {
    const nextPath = routeToPath(page, pieceCode);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ page, pieceCode }, '', nextPath);
    }
    setRoute({ page, pieceCode });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenPiece = useCallback(
    (piece: JewelryPiece) => {
      navigateTo('piece', piece.code);
    },
    [navigateTo],
  );

  const handleToggleSave = (code: string) => {
    setSavedPieceCodes((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code],
    );
  };

  const handleBookViewingFromPiece = (pieceCode: string) => {
    setSavedPieceCodes((prev) => (prev.includes(pieceCode) ? prev : [...prev, pieceCode]));
    navigateTo('appointment');
  };

  const handleCreateAppointment = (req: Omit<AppointmentRequest, 'id' | 'createdAt'>) => {
    const newAppt: AppointmentRequest = {
      ...req,
      id: `ZN-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
    };
    setAppointments((prev) => [newAppt, ...prev]);
  };

  const gramRate18k =
    instruments.find((item) => item.id === 'gold-18k')?.price ?? 4685000;

  const heroKpis = instruments.filter((item) =>
    ['gold-18k', 'gold-24k', 'coin-emami', 'global-ounce'].includes(item.id),
  );

  const activePiece =
    route.page === 'piece' && route.pieceCode
      ? GALLERY_PIECES.find((p) => p.code === route.pieceCode) ?? GALLERY_PIECES[0]
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#171513]">
      <Header currentPage={route.page} onNavigate={(page) => navigateTo(page)} />

      <main className="flex-1">
        {route.page === 'home' && (
          <>
            {/* 80% Viewport Hero Banner + 4-Column Live Market Strip */}
            <section className="pt-5 pb-12 lg:pt-6 lg:pb-14">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative w-full min-h-[500px] h-[74vh] lg:h-[80vh] max-h-[780px] rounded-2xl overflow-hidden border border-[#E5DFD3] bg-[#171513]">
                  {!heroImageFailed ? (
                    <img
                      src="/src/assets/images/hero_gold_atelier_1797347872575.jpg"
                      alt="نمایشگاه جواهرات دست‌ساز گالری زرنگار"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImageFailed(true)}
                      className="absolute inset-0 w-full h-full object-cover object-center"
                    />
                  ) : null}

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-l from-[#171513]/90 via-[#171513]/55 to-[#171513]/15"
                  />

                  <div className="relative z-10 h-full flex flex-col justify-between p-6 sm:p-10 lg:p-14 max-w-2xl text-[#FAF8F5]">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#E5DFD3]">
                      <span>نمایشگاه دائمی تهران</span>
                      <span aria-hidden="true">·</span>
                      <span>طلای ۱۸ و ۲۴ عیار استاندارد</span>
                      <span aria-hidden="true">·</span>
                      <span>ارزیابی شفاف نرخ لحظه‌ای</span>
                    </div>

                    <div>
                      <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FAF8F5] leading-[1.3] text-balance">
                        هنرِ زرگری اصیل در ترازوی دقت و زیبایی
                      </h1>

                      <p className="text-sm sm:text-base text-[#EAE3D5] mt-5 leading-7 max-w-xl">
                        گالری طلای زرنگار فضایی نمایشگاهی برای تماشای جواهرات دست‌ساز، بررسی شناسنامه عیار و رصد لحظه‌ای نوسانات طلا و سکه است. آثار منتخب خود را بدون واسطه بررسی و برای بازدید حضوری وقت بگیرید.
                      </p>

                      <div className="flex flex-wrap items-center gap-3 mt-7">
                        <button
                          type="button"
                          onClick={() => navigateTo('gallery')}
                          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#D4A64A] text-[#171513] rounded-xl hover:bg-[#E0B760] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>مشاهده گالری آثار</span>
                          <ArrowLeft className="w-4 h-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => navigateTo('market')}
                          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-[#171513]/65 text-[#FAF8F5] border border-[#FAF8F5]/30 rounded-xl hover:bg-[#171513]/85 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>نمودار نرخ و نوسانات</span>
                        </button>
                      </div>
                    </div>

                    <div className="text-xs text-[#D5CEC2]">
                      نمایشگاه حضوری شنبه تا پنج‌شنبه · خیابان فرشته تهران
                    </div>
                  </div>
                </div>

                {/* Full-Width 4-Column Live Market KPI Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                  {heroKpis.map((item) => {
                    const up = item.changePercent >= 0;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSelectedInstrumentId(item.id);
                          navigateTo('market');
                        }}
                        className="text-right bg-white border border-[#E5DFD3] rounded-2xl p-5 hover:border-[#C59B41] transition-colors cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs text-[#6B6257]">
                          <span>{item.name}</span>
                          <span>{item.unit}</span>
                        </div>

                        <div className="mt-3 flex items-baseline justify-between gap-3">
                          <span className="text-lg font-bold text-[#171513] tabular-nums">
                            {item.currency === 'دلار'
                              ? formatDollar(item.price)
                              : formatToman(item.price)}
                          </span>
                        </div>

                        <div
                          className={`mt-2 inline-flex items-center gap-1 text-xs font-medium tabular-nums ${
                            up ? 'text-[#2B6B46]' : 'text-[#A23B32]'
                          }`}
                        >
                          {up ? (
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          ) : (
                            <ArrowDownRight className="w-3.5 h-3.5" />
                          )}
                          <span>
                            {up ? 'افزایش' : 'کاهش'} {toPersianDigits(Math.abs(item.changePercent).toFixed(2))}٪ نسبت به دیروز
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Photos First */}
            <GalleryShowcase
              pieces={GALLERY_PIECES}
              instruments={instruments}
              savedPieceCodes={savedPieceCodes}
              onToggleSave={handleToggleSave}
              onInspectPiece={handleOpenPiece}
            />

            {/* Charts Lower Down */}
            <MarketBoard
              instruments={instruments}
              selectedInstrumentId={selectedInstrumentId}
              onSelectInstrument={setSelectedInstrumentId}
              isLiveSimulation={isLiveSimulation}
              onToggleLiveSimulation={() => setIsLiveSimulation((prev) => !prev)}
              onManualRefresh={applyMarketTick}
              lastUpdatedLabel={lastUpdatedLabel}
            />
          </>
        )}

        {route.page === 'gallery' && (
          <GalleryShowcase
            pieces={GALLERY_PIECES}
            instruments={instruments}
            savedPieceCodes={savedPieceCodes}
            onToggleSave={handleToggleSave}
            onInspectPiece={handleOpenPiece}
            isStandalonePage
          />
        )}

        {route.page === 'market' && (
          <MarketBoard
            instruments={instruments}
            selectedInstrumentId={selectedInstrumentId}
            onSelectInstrument={setSelectedInstrumentId}
            isLiveSimulation={isLiveSimulation}
            onToggleLiveSimulation={() => setIsLiveSimulation((prev) => !prev)}
            onManualRefresh={applyMarketTick}
            lastUpdatedLabel={lastUpdatedLabel}
            isStandalonePage
          />
        )}

        {route.page === 'calculator' && (
          <GoldCalculator gramRate18k={gramRate18k} isStandalonePage />
        )}

        {route.page === 'guide' && <GuidePage />}

        {route.page === 'contact' && (
          <ContactPage onGoToAppointment={() => navigateTo('appointment')} />
        )}

        {route.page === 'appointment' && (
          <AppointmentPage
            pieces={GALLERY_PIECES}
            savedPieceCodes={savedPieceCodes}
            appointments={appointments}
            onCreateAppointment={handleCreateAppointment}
            onOpenPiece={handleOpenPiece}
          />
        )}

        {route.page === 'piece' && activePiece && (
          <PieceDetailPage
            piece={activePiece}
            allPieces={GALLERY_PIECES}
            instruments={instruments}
            isSaved={savedPieceCodes.includes(activePiece.code)}
            onToggleSave={handleToggleSave}
            onBookViewing={handleBookViewingFromPiece}
            onBackToGallery={() => navigateTo('gallery')}
            onOpenPiece={handleOpenPiece}
          />
        )}
      </main>

      <Footer onNavigate={(page) => navigateTo(page)} />
    </div>
  );
}
