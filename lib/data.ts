import type { Product, SummaryData, PriceHistory, PriceComparison } from "./models";

// 샘플 상품 데이터
export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "배추",
    category: "vegetable",
    unit: "kg",
    totalVolume: 150000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 8500, previousPrice: 8095, changePercent: 5.0, volume: 45000 },
      { grade: "high", price: 6200, previousPrice: 6019, changePercent: 3.0, volume: 55000 },
      { grade: "medium", price: 4800, previousPrice: 4848, changePercent: -1.0, volume: 35000 },
      { grade: "low", price: 3200, previousPrice: 3137, changePercent: 2.0, volume: 15000 },
    ],
  },
  {
    id: "2",
    name: "무",
    category: "vegetable",
    unit: "kg",
    totalVolume: 280000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 3200, previousPrice: 3265, changePercent: -2.0, volume: 70000 },
      { grade: "high", price: 2500, previousPrice: 2475, changePercent: 1.0, volume: 100000 },
      { grade: "medium", price: 1800, previousPrice: 1765, changePercent: 2.0, volume: 80000 },
      { grade: "low", price: 1200, previousPrice: 1212, changePercent: -1.0, volume: 30000 },
    ],
  },
  {
    id: "3",
    name: "사과",
    category: "fruit",
    unit: "kg",
    totalVolume: 120000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 12500, previousPrice: 12000, changePercent: 4.2, volume: 30000 },
      { grade: "high", price: 9800, previousPrice: 9500, changePercent: 3.2, volume: 45000 },
      { grade: "medium", price: 7200, previousPrice: 7200, changePercent: 0, volume: 35000 },
      { grade: "low", price: 4500, previousPrice: 4600, changePercent: -2.2, volume: 10000 },
    ],
  },
  {
    id: "4",
    name: "고등어",
    category: "seafood",
    unit: "kg",
    totalVolume: 85000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 18000, previousPrice: 17500, changePercent: 2.9, volume: 15000 },
      { grade: "high", price: 14500, previousPrice: 14200, changePercent: 2.1, volume: 35000 },
      { grade: "medium", price: 11000, previousPrice: 11200, changePercent: -1.8, volume: 25000 },
      { grade: "low", price: 7500, previousPrice: 7500, changePercent: 0, volume: 10000 },
    ],
  },
  {
    id: "5",
    name: "한우",
    category: "livestock",
    unit: "kg",
    totalVolume: 45000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 85000, previousPrice: 82000, changePercent: 3.7, volume: 8000 },
      { grade: "high", price: 68000, previousPrice: 67000, changePercent: 1.5, volume: 15000 },
      { grade: "medium", price: 52000, previousPrice: 53000, changePercent: -1.9, volume: 15000 },
      { grade: "low", price: 38000, previousPrice: 38500, changePercent: -1.3, volume: 7000 },
    ],
  },
  {
    id: "6",
    name: "당근",
    category: "vegetable",
    unit: "kg",
    totalVolume: 95000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 4200, previousPrice: 4100, changePercent: 2.4, volume: 25000 },
      { grade: "high", price: 3400, previousPrice: 3350, changePercent: 1.5, volume: 35000 },
      { grade: "medium", price: 2600, previousPrice: 2650, changePercent: -1.9, volume: 25000 },
      { grade: "low", price: 1800, previousPrice: 1800, changePercent: 0, volume: 10000 },
    ],
  },
];

// 시장 요약 데이터
export const SAMPLE_SUMMARY: SummaryData = {
  averagePrice: 12500,
  averagePriceChange: 3.2,
  totalVolume: 775000,
  totalVolumeChange: -1.5,
  totalAmount: 9687500000,
  totalAmountChange: 2.8,
  totalItems: 156,
  totalItemsChange: 5,
};

// 상품별 가격 히스토리 생성 (30일 데이터)
export function generatePriceHistory(product: Product): PriceHistory[] {
  const history: PriceHistory[] = [];
  const baseDate = new Date(product.tradeDate);

  // 현재 등급별 가격
  const currentPrices = {
    special: product.grades.find(g => g.grade === "special")?.price ?? 0,
    high: product.grades.find(g => g.grade === "high")?.price ?? 0,
    medium: product.grades.find(g => g.grade === "medium")?.price ?? 0,
    low: product.grades.find(g => g.grade === "low")?.price ?? 0,
  };

  // 30일간의 가격 히스토리 생성 (랜덤 변동)
  for (let i = 29; i >= 0; i--) {
    const date = new Date(baseDate);
    date.setDate(date.getDate() - i);

    // 과거로 갈수록 변동 적용 (±10% 범위)
    const variationFactor = 1 + (Math.random() - 0.5) * 0.2 * (i / 30);

    const special = Math.round(currentPrices.special * variationFactor);
    const high = Math.round(currentPrices.high * variationFactor);
    const medium = Math.round(currentPrices.medium * variationFactor);
    const low = Math.round(currentPrices.low * variationFactor);

    history.push({
      date: date.toISOString().split("T")[0],
      special,
      high,
      medium,
      low,
      averagePrice: Math.round((special + high + medium + low) / 4),
      volume: Math.round(product.totalVolume * (0.8 + Math.random() * 0.4)),
    });
  }

  return history;
}

// 가격 비교 지표 계산
export function calculatePriceComparison(product: Product, history: PriceHistory[]): PriceComparison {
  const currentPrice = product.grades.find(g => g.grade === "high")?.price ?? 0;

  // 전일 가격 (히스토리 마지막에서 두 번째)
  const previousDayPrice = history[history.length - 2]?.high ?? currentPrice;
  const previousDayChange = ((currentPrice - previousDayPrice) / previousDayPrice) * 100;

  // 7일 전 가격
  const weekAgoPrice = history[history.length - 8]?.high ?? currentPrice;
  const weekAgoChange = ((currentPrice - weekAgoPrice) / weekAgoPrice) * 100;

  // 1년 전 가격 (샘플이므로 랜덤 생성)
  const yearAgoPrice = Math.round(currentPrice * (0.85 + Math.random() * 0.3));
  const yearAgoChange = ((currentPrice - yearAgoPrice) / yearAgoPrice) * 100;

  return {
    currentPrice,
    previousDayPrice,
    previousDayChange,
    weekAgoPrice,
    weekAgoChange,
    yearAgoPrice,
    yearAgoChange,
  };
}

// ID로 상품 찾기
export function getProductById(id: string): Product | undefined {
  return SAMPLE_PRODUCTS.find(p => p.id === id);
}
