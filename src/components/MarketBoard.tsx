import { ArrowDownRight, ArrowUpRight, Pause, Play, RefreshCw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ChartTimeframe, MarketInstrument } from '../types/gold';
import { formatDollar, formatPersianNumber, formatToman, toPersianDigits } from '../utils/formatters';

interface MarketBoardProps {
  instruments: MarketInstrument[];
  selectedInstrumentId: string;
  onSelectInstrument: (id: string) => void;
  isLiveSimulation: boolean;
  onToggleLiveSimulation: () => void;
  onManualRefresh: () => void;
  lastUpdatedLabel: string;
  isStandalonePage?: boolean;
}

const TIMEFRAMES: { id: ChartTimeframe; label: string }[] = [
  { id: '24h', label: '۲۴ ساعته' },
  { id: '7d', label: '۷ روزه' },
  { id: '30d', label: '۱ ماهه' },
  { id: '1y', label: '۱ ساله' },
];

export function MarketBoard({
  instruments,
  selectedInstrumentId,
  onSelectInstrument,
  isLiveSimulation,
  onToggleLiveSimulation,
  onManualRefresh,
  lastUpdatedLabel,
  isStandalonePage = false,
}: MarketBoardProps) {
  const [timeframe, setTimeframe] = useState<ChartTimeframe>('24h');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const activeInstrument = useMemo(
    () => instruments.find((item) => item.id === selectedInstrumentId) ?? instruments[0],
    [instruments, selectedInstrumentId],
  );

  const series = activeInstrument.series[timeframe];

  const chartStats = useMemo(() => {
    const prices = series.map((pt) => pt.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    const first = prices[0] ?? 0;
    const last = prices[prices.length - 1] ?? 0;
    const diff = last - first;
    const diffPct = first > 0 ? (diff / first) * 100 : 0;
    const range = max - min || 1;
    return { min, max, first, last, diff, diffPct, range };
  }, [series]);

  const width = 640;
  const height = 240;
  const padX = 24;
  const padTop = 20;
  const padBottom = 34;
  const innerWidth = width - padX * 2;
  const innerHeight = height - padTop - padBottom;

  const coordinates = useMemo(() => {
    return series.map((pt, index) => {
      const x =
        series.length > 1
          ? padX + (index / (series.length - 1)) * innerWidth
          : padX + innerWidth / 2;
      const y =
        padTop +
        innerHeight -
        ((pt.price - chartStats.min) / chartStats.range) * innerHeight;
      return { x, y, ...pt };
    });
  }, [series, chartStats.min, chartStats.range, innerWidth, innerHeight]);

  const linePath = useMemo(() => {
    if (coordinates.length === 0) return '';
    return coordinates
      .map((coord, idx) => `${idx === 0 ? 'M' : 'L'} ${coord.x.toFixed(1)} ${coord.y.toFixed(1)}`)
      .join(' ');
  }, [coordinates]);

  const areaPath = useMemo(() => {
    if (coordinates.length === 0) return '';
    const first = coordinates[0];
    const last = coordinates[coordinates.length - 1];
    return `${linePath} L ${last.x.toFixed(1)} ${(padTop + innerHeight).toFixed(1)} L ${first.x.toFixed(1)} ${(padTop + innerHeight).toFixed(1)} Z`;
  }, [linePath, coordinates, innerHeight]);

  const activePoint =
    hoveredIndex !== null && coordinates[hoveredIndex]
      ? coordinates[hoveredIndex]
      : coordinates[coordinates.length - 1];

  const formatValue = (val: number) =>
    activeInstrument.currency === 'دلار' ? formatDollar(val) : formatToman(val);

  const isPositive = activeInstrument.changePercent >= 0;

  return (
    <section
      className={
        isStandalonePage
          ? 'py-12 lg:py-16'
          : 'py-16 lg:py-20 border-t border-[#E5DFD3]'
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-[#A67C2E] mb-2">
              تابلوی شفافیت بازار طلا و سکه
            </p>
            {isStandalonePage ? (
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#171513] text-balance">
                نرخ لحظه‌ای و نمودار نوسانات بازار
              </h1>
            ) : (
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#171513] text-balance">
                نرخ لحظه‌ای و نمودار نوسانات بازار
              </h2>
            )}
            <p className="text-sm text-[#575046] mt-2 max-w-2xl">
              رصد نوسانات روزانه و دوره‌ای طلای ۱۸ عیار، ۲۴ عیار، مثقال و سکه برای برآورد دقیق ارزش آثار پیش از بازدید حضوری.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <span className="text-xs text-[#6B6257] tabular-nums">
              آخرین بروزرسانی: {lastUpdatedLabel}
            </span>
            <button
              type="button"
              onClick={onToggleLiveSimulation}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isLiveSimulation
                  ? 'bg-[#171513] text-[#FAF8F5] border-[#171513]'
                  : 'bg-white text-[#171513] border-[#E5DFD3] hover:bg-[#F3EFE8]'
              }`}
            >
              {isLiveSimulation ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>توقف نوسان خودکار</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>نوسان زنده بازار</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onManualRefresh}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-white text-[#171513] border border-[#E5DFD3] hover:bg-[#F3EFE8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>بروزرسانی نرخ</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Instrument List Selector (5 cols) */}
          <div className="lg:col-span-5 bg-white border border-[#E5DFD3] rounded-2xl overflow-hidden flex flex-col">
            <div className="px-5 py-4 border-b border-[#E5DFD3] flex items-center justify-between bg-[#F6F3EC]">
              <span className="text-sm font-semibold text-[#171513]">شاخص‌های مرجع طلا</span>
              <span className="text-xs text-[#6B6257]">انتخاب برای نمایش نمودار</span>
            </div>

            <div className="divide-y divide-[#EFEAE0] flex-1">
              {instruments.map((item) => {
                const selected = item.id === activeInstrument.id;
                const up = item.changePercent >= 0;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectInstrument(item.id);
                      setHoveredIndex(null);
                    }}
                    className={`w-full text-right px-5 py-4 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                      selected ? 'bg-[#F8F3E8]' : 'hover:bg-[#FAF8F5]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-[#171513] truncate">
                          {item.name}
                        </span>
                      </div>
                      <p className="text-xs text-[#6B6257] mt-0.5 truncate">
                        {item.unit} · کمترین {formatPersianNumber(item.low24h)} / بیشترین{' '}
                        {formatPersianNumber(item.high24h)}
                      </p>
                    </div>

                    <div className="text-left shrink-0 tabular-nums">
                      <div className="text-sm font-bold text-[#171513]">
                        {item.currency === 'دلار'
                          ? `${formatPersianNumber(item.price, 2)} $`
                          : formatToman(item.price)}
                      </div>
                      <div
                        className={`inline-flex items-center gap-1 text-xs font-medium mt-0.5 ${
                          up ? 'text-[#2B6B46]' : 'text-[#A23B32]'
                        }`}
                      >
                        {up ? (
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        ) : (
                          <ArrowDownRight className="w-3.5 h-3.5" />
                        )}
                        <span>
                          {up ? 'رشد' : 'کاهش'} {toPersianDigits(Math.abs(item.changePercent).toFixed(2))}٪
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Fluctuation Chart (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-[#E5DFD3] rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#EFEAE0]">
                <div>
                  <div className="text-xs text-[#6B6257] flex items-center gap-2">
                    <span>{activeInstrument.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeInstrument.subtitle}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#171513] mt-1">
                    {activeInstrument.name}
                  </h3>
                </div>

                {/* Timeframe segmented control */}
                <div className="flex items-center gap-1 p-1 bg-[#F3EFE8] rounded-lg self-start">
                  {TIMEFRAMES.map((tf) => (
                    <button
                      key={tf.id}
                      type="button"
                      onClick={() => {
                        setTimeframe(tf.id);
                        setHoveredIndex(null);
                      }}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        timeframe === tf.id
                          ? 'bg-white text-[#171513] shadow-xs'
                          : 'text-[#575046] hover:text-[#171513]'
                      }`}
                    >
                      {tf.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active point summary */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5">
                <div>
                  <span className="text-xs text-[#6B6257] block">
                    نرخ نقطه انتخابی ({activePoint?.label ?? 'اکنون'})
                  </span>
                  <span className="text-lg font-bold text-[#171513] tabular-nums mt-1 block">
                    {activePoint ? formatValue(activePoint.price) : formatValue(activeInstrument.price)}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-[#6B6257] block">تغییر روزانه</span>
                  <span
                    className={`inline-flex items-center gap-1 text-sm font-semibold tabular-nums mt-1.5 ${
                      isPositive ? 'text-[#2B6B46]' : 'text-[#A23B32]'
                    }`}
                  >
                    {isPositive ? (
                      <ArrowUpRight className="w-4 h-4" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4" />
                    )}
                    <span>
                      {isPositive ? '+' : ''}
                      {formatPersianNumber(activeInstrument.changeAmount)} ({toPersianDigits(activeInstrument.changePercent.toFixed(2))}٪)
                    </span>
                  </span>
                </div>
                <div>
                  <span className="text-xs text-[#6B6257] block">کف بازه</span>
                  <span className="text-sm font-semibold text-[#171513] tabular-nums mt-1.5 block">
                    {formatValue(chartStats.min)}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-[#6B6257] block">سقف بازه</span>
                  <span className="text-sm font-semibold text-[#171513] tabular-nums mt-1.5 block">
                    {formatValue(chartStats.max)}
                  </span>
                </div>
              </div>
            </div>

            {/* SVG Fluctuation Graph */}
            <div className="relative w-full pt-2">
              <svg
                viewBox={`0 0 ${width} ${height}`}
                className="w-full h-56 sm:h-64 overflow-visible select-none"
                role="img"
                aria-label={`نمودار نوسان ${activeInstrument.name}`}
              >
                <defs>
                  <linearGradient id="goldAreaGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C59B41" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#C59B41" stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {/* Horizontal baseline grid */}
                {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
                  const yPos = padTop + ratio * innerHeight;
                  return (
                    <line
                      key={ratio}
                      x1={padX}
                      x2={width - padX}
                      y1={yPos}
                      y2={yPos}
                      stroke="#EFEAE0"
                      strokeWidth="1"
                    />
                  );
                })}

                <path d={areaPath} fill="url(#goldAreaGradient)" />
                <path
                  d={linePath}
                  fill="none"
                  stroke="#A67C2E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {activePoint && (
                  <line
                    x1={activePoint.x}
                    x2={activePoint.x}
                    y1={padTop}
                    y2={padTop + innerHeight}
                    stroke="#A67C2E"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    strokeOpacity="0.55"
                  />
                )}

                {coordinates.map((pt, idx) => {
                  const isActive =
                    hoveredIndex !== null ? hoveredIndex === idx : idx === coordinates.length - 1;
                  return (
                    <g key={pt.label}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isActive ? 5.5 : 3.5}
                        fill={isActive ? '#171513' : '#FAF8F5'}
                        stroke="#A67C2E"
                        strokeWidth={isActive ? 2.5 : 2}
                      />
                      <text
                        x={pt.x}
                        y={height - 8}
                        textAnchor="middle"
                        fill={isActive ? '#171513' : '#6B6257'}
                        fontSize="11"
                        fontWeight={isActive ? '600' : '400'}
                        fontFamily="Vazirmatn, sans-serif"
                      >
                        {pt.label}
                      </text>
                      {/* Invisible generous hit target for hover/click */}
                      <rect
                        x={pt.x - innerWidth / Math.max(series.length * 2, 2)}
                        y={padTop - 10}
                        width={innerWidth / Math.max(series.length, 1)}
                        height={innerHeight + 36}
                        fill="transparent"
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredIndex(idx)}
                        onClick={() => setHoveredIndex(idx)}
                      />
                    </g>
                  );
                })}
              </svg>

              <p className="text-xs text-[#6B6257] mt-3">
                برای مشاهده دقیق نرخ در هر ساعت یا دوره، نشانگر را روی نقاط نمودار حرکت دهید. تغییر دوره:{' '}
                <span className="font-medium text-[#171513]">
                  {chartStats.diff >= 0 ? 'افزایش' : 'کاهش'} {formatPersianNumber(Math.abs(chartStats.diff))}{' '}
                  {activeInstrument.currency} ({toPersianDigits(Math.abs(chartStats.diffPct).toFixed(2))}٪)
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
