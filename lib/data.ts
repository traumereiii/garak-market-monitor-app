import type { Product, SummaryData, PriceHistory, PriceComparison, RankingItem } from "./models";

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
  {
    id: "7",
    name: "양파",
    category: "vegetable",
    unit: "kg",
    totalVolume: 320000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 2800, previousPrice: 2700, changePercent: 3.7, volume: 80000 },
      { grade: "high", price: 2200, previousPrice: 2150, changePercent: 2.3, volume: 120000 },
      { grade: "medium", price: 1600, previousPrice: 1650, changePercent: -3.0, volume: 90000 },
      { grade: "low", price: 1000, previousPrice: 980, changePercent: 2.0, volume: 30000 },
    ],
  },
  {
    id: "8",
    name: "감자",
    category: "vegetable",
    unit: "kg",
    totalVolume: 180000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 3500, previousPrice: 3400, changePercent: 2.9, volume: 45000 },
      { grade: "high", price: 2800, previousPrice: 2750, changePercent: 1.8, volume: 70000 },
      { grade: "medium", price: 2100, previousPrice: 2200, changePercent: -4.5, volume: 50000 },
      { grade: "low", price: 1400, previousPrice: 1380, changePercent: 1.4, volume: 15000 },
    ],
  },
  {
    id: "9",
    name: "오이",
    category: "vegetable",
    unit: "kg",
    totalVolume: 75000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 5500, previousPrice: 5200, changePercent: 5.8, volume: 18000 },
      { grade: "high", price: 4200, previousPrice: 4100, changePercent: 2.4, volume: 30000 },
      { grade: "medium", price: 3200, previousPrice: 3300, changePercent: -3.0, volume: 20000 },
      { grade: "low", price: 2000, previousPrice: 1950, changePercent: 2.6, volume: 7000 },
    ],
  },
  {
    id: "10",
    name: "토마토",
    category: "vegetable",
    unit: "kg",
    totalVolume: 110000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 8000, previousPrice: 7600, changePercent: 5.3, volume: 28000 },
      { grade: "high", price: 6200, previousPrice: 6000, changePercent: 3.3, volume: 42000 },
      { grade: "medium", price: 4500, previousPrice: 4600, changePercent: -2.2, volume: 30000 },
      { grade: "low", price: 2800, previousPrice: 2750, changePercent: 1.8, volume: 10000 },
    ],
  },
  {
    id: "11",
    name: "배",
    category: "fruit",
    unit: "kg",
    totalVolume: 88000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 15000, previousPrice: 14500, changePercent: 3.4, volume: 22000 },
      { grade: "high", price: 11500, previousPrice: 11200, changePercent: 2.7, volume: 35000 },
      { grade: "medium", price: 8500, previousPrice: 8800, changePercent: -3.4, volume: 24000 },
      { grade: "low", price: 5500, previousPrice: 5400, changePercent: 1.9, volume: 7000 },
    ],
  },
  {
    id: "12",
    name: "포도",
    category: "fruit",
    unit: "kg",
    totalVolume: 65000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 18500, previousPrice: 17800, changePercent: 3.9, volume: 15000 },
      { grade: "high", price: 14000, previousPrice: 13500, changePercent: 3.7, volume: 25000 },
      { grade: "medium", price: 10500, previousPrice: 10800, changePercent: -2.8, volume: 18000 },
      { grade: "low", price: 6500, previousPrice: 6400, changePercent: 1.6, volume: 7000 },
    ],
  },
  {
    id: "13",
    name: "딸기",
    category: "fruit",
    unit: "kg",
    totalVolume: 52000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 28000, previousPrice: 26500, changePercent: 5.7, volume: 12000 },
      { grade: "high", price: 22000, previousPrice: 21000, changePercent: 4.8, volume: 20000 },
      { grade: "medium", price: 16000, previousPrice: 16500, changePercent: -3.0, volume: 15000 },
      { grade: "low", price: 10000, previousPrice: 9800, changePercent: 2.0, volume: 5000 },
    ],
  },
  {
    id: "14",
    name: "감귤",
    category: "fruit",
    unit: "kg",
    totalVolume: 195000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 6500, previousPrice: 6200, changePercent: 4.8, volume: 48000 },
      { grade: "high", price: 4800, previousPrice: 4650, changePercent: 3.2, volume: 75000 },
      { grade: "medium", price: 3500, previousPrice: 3600, changePercent: -2.8, volume: 55000 },
      { grade: "low", price: 2200, previousPrice: 2150, changePercent: 2.3, volume: 17000 },
    ],
  },
  {
    id: "15",
    name: "수박",
    category: "fruit",
    unit: "kg",
    totalVolume: 42000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 4500, previousPrice: 4300, changePercent: 4.7, volume: 10000 },
      { grade: "high", price: 3500, previousPrice: 3400, changePercent: 2.9, volume: 16000 },
      { grade: "medium", price: 2600, previousPrice: 2700, changePercent: -3.7, volume: 12000 },
      { grade: "low", price: 1800, previousPrice: 1750, changePercent: 2.9, volume: 4000 },
    ],
  },
  {
    id: "16",
    name: "오징어",
    category: "seafood",
    unit: "kg",
    totalVolume: 68000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 25000, previousPrice: 24000, changePercent: 4.2, volume: 15000 },
      { grade: "high", price: 19500, previousPrice: 19000, changePercent: 2.6, volume: 28000 },
      { grade: "medium", price: 14500, previousPrice: 15000, changePercent: -3.3, volume: 18000 },
      { grade: "low", price: 9000, previousPrice: 8800, changePercent: 2.3, volume: 7000 },
    ],
  },
  {
    id: "17",
    name: "갈치",
    category: "seafood",
    unit: "kg",
    totalVolume: 55000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 32000, previousPrice: 30500, changePercent: 4.9, volume: 12000 },
      { grade: "high", price: 24000, previousPrice: 23500, changePercent: 2.1, volume: 22000 },
      { grade: "medium", price: 17500, previousPrice: 18000, changePercent: -2.8, volume: 15000 },
      { grade: "low", price: 11000, previousPrice: 10800, changePercent: 1.9, volume: 6000 },
    ],
  },
  {
    id: "18",
    name: "새우",
    category: "seafood",
    unit: "kg",
    totalVolume: 38000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 45000, previousPrice: 43000, changePercent: 4.7, volume: 8000 },
      { grade: "high", price: 35000, previousPrice: 34000, changePercent: 2.9, volume: 15000 },
      { grade: "medium", price: 26000, previousPrice: 27000, changePercent: -3.7, volume: 11000 },
      { grade: "low", price: 18000, previousPrice: 17500, changePercent: 2.9, volume: 4000 },
    ],
  },
  {
    id: "19",
    name: "꽃게",
    category: "seafood",
    unit: "kg",
    totalVolume: 28000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 55000, previousPrice: 52000, changePercent: 5.8, volume: 6000 },
      { grade: "high", price: 42000, previousPrice: 40500, changePercent: 3.7, volume: 11000 },
      { grade: "medium", price: 30000, previousPrice: 31000, changePercent: -3.2, volume: 8000 },
      { grade: "low", price: 20000, previousPrice: 19500, changePercent: 2.6, volume: 3000 },
    ],
  },
  {
    id: "20",
    name: "삼치",
    category: "seafood",
    unit: "kg",
    totalVolume: 48000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 22000, previousPrice: 21000, changePercent: 4.8, volume: 10000 },
      { grade: "high", price: 17000, previousPrice: 16500, changePercent: 3.0, volume: 20000 },
      { grade: "medium", price: 12500, previousPrice: 13000, changePercent: -3.8, volume: 13000 },
      { grade: "low", price: 8000, previousPrice: 7800, changePercent: 2.6, volume: 5000 },
    ],
  },
  {
    id: "21",
    name: "돼지고기",
    category: "livestock",
    unit: "kg",
    totalVolume: 125000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 18000, previousPrice: 17500, changePercent: 2.9, volume: 30000 },
      { grade: "high", price: 14500, previousPrice: 14200, changePercent: 2.1, volume: 50000 },
      { grade: "medium", price: 11000, previousPrice: 11300, changePercent: -2.7, volume: 35000 },
      { grade: "low", price: 7500, previousPrice: 7400, changePercent: 1.4, volume: 10000 },
    ],
  },
  {
    id: "22",
    name: "닭고기",
    category: "livestock",
    unit: "kg",
    totalVolume: 165000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 8500, previousPrice: 8200, changePercent: 3.7, volume: 40000 },
      { grade: "high", price: 6800, previousPrice: 6600, changePercent: 3.0, volume: 65000 },
      { grade: "medium", price: 5200, previousPrice: 5350, changePercent: -2.8, volume: 45000 },
      { grade: "low", price: 3500, previousPrice: 3450, changePercent: 1.4, volume: 15000 },
    ],
  },
  {
    id: "23",
    name: "계란",
    category: "livestock",
    unit: "30개",
    totalVolume: 250000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 8000, previousPrice: 7700, changePercent: 3.9, volume: 62000 },
      { grade: "high", price: 6500, previousPrice: 6300, changePercent: 3.2, volume: 95000 },
      { grade: "medium", price: 5000, previousPrice: 5150, changePercent: -2.9, volume: 70000 },
      { grade: "low", price: 3800, previousPrice: 3750, changePercent: 1.3, volume: 23000 },
    ],
  },
  {
    id: "24",
    name: "시금치",
    category: "vegetable",
    unit: "kg",
    totalVolume: 62000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 7500, previousPrice: 7100, changePercent: 5.6, volume: 15000 },
      { grade: "high", price: 5800, previousPrice: 5600, changePercent: 3.6, volume: 25000 },
      { grade: "medium", price: 4200, previousPrice: 4350, changePercent: -3.4, volume: 17000 },
      { grade: "low", price: 2800, previousPrice: 2750, changePercent: 1.8, volume: 5000 },
    ],
  },
  {
    id: "25",
    name: "파",
    category: "vegetable",
    unit: "kg",
    totalVolume: 135000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 4800, previousPrice: 4600, changePercent: 4.3, volume: 32000 },
      { grade: "high", price: 3600, previousPrice: 3500, changePercent: 2.9, volume: 55000 },
      { grade: "medium", price: 2700, previousPrice: 2800, changePercent: -3.6, volume: 38000 },
      { grade: "low", price: 1800, previousPrice: 1750, changePercent: 2.9, volume: 10000 },
    ],
  },
  {
    id: "26",
    name: "고구마",
    category: "vegetable",
    unit: "kg",
    totalVolume: 98000,
    tradeDate: "2026-01-22",
    grades: [
      { grade: "special", price: 5500, previousPrice: 5200, changePercent: 5.8, volume: 24000 },
      { grade: "high", price: 4200, previousPrice: 4050, changePercent: 3.7, volume: 40000 },
      { grade: "medium", price: 3100, previousPrice: 3200, changePercent: -3.1, volume: 27000 },
      { grade: "low", price: 2000, previousPrice: 1950, changePercent: 2.6, volume: 7000 },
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

// 거래량 상위 TOP N
export function getVolumeTopRanking(products: Product[], limit: number = 10): RankingItem[] {
  return [...products]
    .sort((a, b) => b.totalVolume - a.totalVolume)
    .slice(0, limit)
    .map((product, index) => ({
      rank: index + 1,
      productId: product.id,
      name: product.name,
      category: product.category,
      value: product.totalVolume,
      subValue: product.grades.find(g => g.grade === "high")?.price ?? 0,
    }));
}

// 거래량 하위 TOP N
export function getVolumeBottomRanking(products: Product[], limit: number = 10): RankingItem[] {
  return [...products]
    .sort((a, b) => a.totalVolume - b.totalVolume)
    .slice(0, limit)
    .map((product, index) => ({
      rank: index + 1,
      productId: product.id,
      name: product.name,
      category: product.category,
      value: product.totalVolume,
      subValue: product.grades.find(g => g.grade === "high")?.price ?? 0,
    }));
}

// 전년 동월 대비 가격 상승 TOP N (샘플 데이터로 시뮬레이션)
export function getPriceUpRanking(products: Product[], limit: number = 10): RankingItem[] {
  // 샘플 데이터이므로 랜덤한 전년 대비 변동률 생성
  const productsWithChange = products.map(product => {
    const currentPrice = product.grades.find(g => g.grade === "high")?.price ?? 0;
    // 전년 동월 가격 시뮬레이션 (현재가의 70~130% 범위)
    const yearAgoPrice = Math.round(currentPrice * (0.7 + Math.random() * 0.6));
    const changePercent = ((currentPrice - yearAgoPrice) / yearAgoPrice) * 100;
    return { product, changePercent, currentPrice };
  });

  return productsWithChange
    .sort((a, b) => b.changePercent - a.changePercent)
    .slice(0, limit)
    .map((item, index) => ({
      rank: index + 1,
      productId: item.product.id,
      name: item.product.name,
      category: item.product.category,
      value: item.changePercent,
      subValue: item.currentPrice,
    }));
}

// 전년 동월 대비 가격 하락 TOP N
export function getPriceDownRanking(products: Product[], limit: number = 10): RankingItem[] {
  const productsWithChange = products.map(product => {
    const currentPrice = product.grades.find(g => g.grade === "high")?.price ?? 0;
    const yearAgoPrice = Math.round(currentPrice * (0.7 + Math.random() * 0.6));
    const changePercent = ((currentPrice - yearAgoPrice) / yearAgoPrice) * 100;
    return { product, changePercent, currentPrice };
  });

  return productsWithChange
    .sort((a, b) => a.changePercent - b.changePercent)
    .slice(0, limit)
    .map((item, index) => ({
      rank: index + 1,
      productId: item.product.id,
      name: item.product.name,
      category: item.product.category,
      value: item.changePercent,
      subValue: item.currentPrice,
    }));
}
