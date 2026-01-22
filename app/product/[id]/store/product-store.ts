import { create } from "zustand";
import type { Product, PriceHistory, PriceComparison, GradePrice } from "@/lib/models";
import { getProductById, generatePriceHistory, calculatePriceComparison } from "@/lib/data";

// 상세 페이지 상태 인터페이스
interface ProductDetailState {
  // 데이터
  product: Product | null;
  priceHistory: PriceHistory[];
  comparison: PriceComparison | null;
  isLoading: boolean;

  // 날짜 선택
  selectedDate: string;
  availableDates: string[];

  // 선택된 날짜의 등급별 가격
  selectedDateGrades: GradePrice[];

  // 액션
  loadProduct: (id: string) => void;
  setSelectedDate: (date: string) => void;
  reset: () => void;
}

// 초기 상태
const initialState = {
  product: null,
  priceHistory: [] as PriceHistory[],
  comparison: null,
  isLoading: false,
  selectedDate: "",
  availableDates: [] as string[],
  selectedDateGrades: [] as GradePrice[],
};

// 히스토리에서 등급별 가격 생성
function getGradesFromHistory(history: PriceHistory): GradePrice[] {
  return [
    { grade: "special" as const, price: history.special, previousPrice: 0, changePercent: 0, volume: Math.round(history.volume * 0.25) },
    { grade: "high" as const, price: history.high, previousPrice: 0, changePercent: 0, volume: Math.round(history.volume * 0.35) },
    { grade: "medium" as const, price: history.medium, previousPrice: 0, changePercent: 0, volume: Math.round(history.volume * 0.28) },
    { grade: "low" as const, price: history.low, previousPrice: 0, changePercent: 0, volume: Math.round(history.volume * 0.12) },
  ];
}

// 선택된 날짜 기준으로 비교 데이터 생성
function calculateComparisonForDate(
  dateIndex: number,
  priceHistory: PriceHistory[]
): PriceComparison {
  const currentHistory = priceHistory[dateIndex];
  const currentPrice = currentHistory.high;

  // 전일 가격
  const previousDayPrice = dateIndex > 0 ? priceHistory[dateIndex - 1].high : currentPrice;
  const previousDayChange = ((currentPrice - previousDayPrice) / previousDayPrice) * 100;

  // 7일 전 가격
  const weekAgoIndex = dateIndex - 7;
  const weekAgoPrice = weekAgoIndex >= 0 ? priceHistory[weekAgoIndex].high : currentPrice;
  const weekAgoChange = ((currentPrice - weekAgoPrice) / weekAgoPrice) * 100;

  // 1년 전 가격 (샘플 데이터이므로 랜덤 생성)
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

// 상세 페이지 스토어
export const useProductDetailStore = create<ProductDetailState>((set, get) => ({
  ...initialState,

  loadProduct: (id: string) => {
    set({ isLoading: true });

    const product = getProductById(id);
    if (!product) {
      set({ ...initialState, isLoading: false });
      return;
    }

    const priceHistory = generatePriceHistory(product);
    const comparison = calculatePriceComparison(product, priceHistory);
    const availableDates = priceHistory.map(h => h.date);
    const selectedDate = product.tradeDate;

    set({
      product,
      priceHistory,
      comparison,
      isLoading: false,
      selectedDate,
      availableDates,
      selectedDateGrades: product.grades,
    });
  },

  setSelectedDate: (date: string) => {
    const { priceHistory, product } = get();
    if (!product) return;

    const dateIndex = priceHistory.findIndex(h => h.date === date);
    if (dateIndex === -1) return;

    const historyItem = priceHistory[dateIndex];

    // 선택된 날짜 기준 비교 데이터 계산
    const comparison = calculateComparisonForDate(dateIndex, priceHistory);

    // 오늘 날짜인 경우 원본 grades 사용
    if (date === product.tradeDate) {
      set({ selectedDate: date, selectedDateGrades: product.grades, comparison });
      return;
    }

    // 과거 날짜인 경우 히스토리에서 생성
    const grades = getGradesFromHistory(historyItem);

    // 이전 날짜와 비교하여 변동률 계산
    if (dateIndex > 0) {
      const prevHistory = priceHistory[dateIndex - 1];
      grades[0].previousPrice = prevHistory.special;
      grades[0].changePercent = ((grades[0].price - prevHistory.special) / prevHistory.special) * 100;
      grades[1].previousPrice = prevHistory.high;
      grades[1].changePercent = ((grades[1].price - prevHistory.high) / prevHistory.high) * 100;
      grades[2].previousPrice = prevHistory.medium;
      grades[2].changePercent = ((grades[2].price - prevHistory.medium) / prevHistory.medium) * 100;
      grades[3].previousPrice = prevHistory.low;
      grades[3].changePercent = ((grades[3].price - prevHistory.low) / prevHistory.low) * 100;
    }

    set({ selectedDate: date, selectedDateGrades: grades, comparison });
  },

  reset: () => set(initialState),
}));
