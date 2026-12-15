import { CaratGrade } from '../types/gold';

const persianDigitsMap = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (digit) => persianDigitsMap[Number(digit)] ?? digit);
}

export function formatPersianNumber(value: number, decimals = 0): string {
  const formatted = new Intl.NumberFormat('fa-IR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
  return formatted;
}

export function formatToman(value: number): string {
  return `${formatPersianNumber(Math.round(value))} تومان`;
}

export function formatDollar(value: number): string {
  return `${formatPersianNumber(value, 2)} دلار`;
}

export interface GoldValuationBreakdown {
  adjustedGramRate: number;
  rawGoldValue: number;
  makingFeeValue: number;
  galleryProfitValue: number;
  vatValue: number;
  totalValue: number;
}

export function calculatePieceShowcasePrice(params: {
  weightGrams: number;
  gramRate18k: number;
  carat: CaratGrade;
  makingFeePercent: number;
  galleryProfitPercent?: number;
  vatPercent?: number;
}): GoldValuationBreakdown {
  const {
    weightGrams,
    gramRate18k,
    carat,
    makingFeePercent,
    galleryProfitPercent = 7,
    vatPercent = 9,
  } = params;

  const safeWeight = Math.max(0, weightGrams);
  const adjustedGramRate = gramRate18k * (carat / 18);
  const rawGoldValue = safeWeight * adjustedGramRate;
  const makingFeeValue = rawGoldValue * (makingFeePercent / 100);
  const galleryProfitValue = (rawGoldValue + makingFeeValue) * (galleryProfitPercent / 100);
  const vatValue = (makingFeeValue + galleryProfitValue) * (vatPercent / 100);
  const totalValue = rawGoldValue + makingFeeValue + galleryProfitValue + vatValue;

  return {
    adjustedGramRate: Math.round(adjustedGramRate),
    rawGoldValue: Math.round(rawGoldValue),
    makingFeeValue: Math.round(makingFeeValue),
    galleryProfitValue: Math.round(galleryProfitValue),
    vatValue: Math.round(vatValue),
    totalValue: Math.round(totalValue),
  };
}
