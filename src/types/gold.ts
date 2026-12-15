export type AppPage =
  | 'home'
  | 'gallery'
  | 'market'
  | 'calculator'
  | 'guide'
  | 'contact'
  | 'appointment'
  | 'piece';

export type GoldCategory =
  | 'همه'
  | 'گردنبند'
  | 'دستبند'
  | 'انگشتر'
  | 'گوشواره'
  | 'سرویس عروس'
  | 'سکه و شمش';

export type CaratGrade = 18 | 21 | 24;

export type ChartTimeframe = '24h' | '7d' | '30d' | '1y';

export type CurrencyUnit = 'تومان' | 'دلار';

export interface PricePoint {
  label: string;
  price: number;
}

export interface MarketInstrument {
  id: string;
  name: string;
  subtitle: string;
  unit: string;
  currency: CurrencyUnit;
  price: number;
  previousClose: number;
  high24h: number;
  low24h: number;
  changeAmount: number;
  changePercent: number;
  category: 'طلا' | 'سکه' | 'جهانی';
  series: Record<ChartTimeframe, PricePoint[]>;
}

export interface AssayCertificate {
  labName: string;
  certificateNumber: string;
  hallmarkCode: string;
  masterGoldsmith: string;
  issuedYear: string;
}

export type PieceStatus = 'موجود در ویترین' | 'سفارش ساخت اختصاصی' | 'کلکسیون نمایشگاهی';

export interface PieceSpecRow {
  label: string;
  value: string;
}

export interface JewelryPiece {
  id: string;
  code: string;
  title: string;
  category: Exclude<GoldCategory, 'همه'>;
  carat: CaratGrade;
  purityCode: string;
  weightGrams: number;
  makingFeePercent: number;
  fixedPriceMode?: boolean;
  linkedInstrumentId?: string;
  craftsmanship: string;
  dimensions: string;
  showroomBranch: string;
  status: PieceStatus;
  description: string;
  fullStory: string[];
  craftsmanshipHighlights: string[];
  specifications: PieceSpecRow[];
  presentationIncludes: string[];
  imageSrc?: string;
  svgIllustrationType?: 'coin' | 'bullion';
  assayCertificate: AssayCertificate;
}

export interface AppointmentRequest {
  id: string;
  fullName: string;
  phone: string;
  branch: string;
  preferredDate: string;
  preferredSlot: string;
  requestType: 'بازدید حضوری کلکسیون' | 'مشاوره طراحی و ساخت اختصاصی';
  note: string;
  savedPieceCodes: string[];
  createdAt: string;
}

export interface CaratReference {
  carat: string;
  purityCode: string;
  goldPercent: string;
  alloyNote: string;
  recommendedUse: string;
}

export interface RingSizeRow {
  iranSize: string;
  euSize: string;
  diameterMm: string;
  circumferenceMm: string;
}
